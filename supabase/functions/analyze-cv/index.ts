import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { resumeText, jobDescription, mode } = await req.json();

    if (!resumeText || resumeText.trim().length < 50) {
      return new Response(JSON.stringify({ error: "Please provide at least 50 characters of resume content." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    // Determine which analysis to run
    const isRoadmap = mode === "roadmap";

    const systemPrompt = isRoadmap
      ? `You are an expert career coach and skills analyst. Analyze the resume against the job description (if provided) to identify skill gaps and generate a personalized career development roadmap. Return a JSON response using the tool provided.

${jobDescription ? `Target job description:\n${jobDescription}` : "Analyze for general career growth in the candidate's field."}

Provide:
1. Current skill level assessment
2. Identified skill gaps (technical and soft skills)
3. A prioritized learning roadmap with timeline
4. Recommended resources and certifications
5. Short-term (1-3 months), medium-term (3-6 months), and long-term (6-12 months) goals`
      : `You are an expert ATS (Applicant Tracking System) resume analyzer. Analyze the resume and return a JSON response using the tool provided. Score each category from 0-100 and provide actionable feedback.

Categories to evaluate:
1. **Overall Score** - Holistic ATS compatibility score
2. **Keyword Optimization** - Relevant industry keywords and skills presence
3. **Formatting** - Clean structure, proper sections, readability
4. **Experience Relevance** - Quality and relevance of work experience
5. **Education & Certifications** - Academic qualifications and certifications
6. **Quantifiable Achievements** - Use of metrics, numbers, and measurable results
7. **Action Verbs** - Strong, active language usage

${jobDescription ? `Compare the resume against this job description:\n${jobDescription}` : "Analyze the resume for general ATS compatibility across common industries."}`;

    const tools = isRoadmap
      ? [
          {
            type: "function",
            function: {
              name: "return_roadmap",
              description: "Return the structured skill gap analysis and career roadmap",
              parameters: {
                type: "object",
                properties: {
                  currentLevel: { type: "string", description: "Current career level assessment (Junior/Mid/Senior/Lead)" },
                  matchPercentage: { type: "number", description: "How well the resume matches the target role (0-100)" },
                  summary: { type: "string", description: "2-3 sentence summary of the candidate's position relative to their dream role" },
                  existingSkills: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        level: { type: "string", enum: ["beginner", "intermediate", "advanced", "expert"] },
                      },
                      required: ["name", "level"],
                    },
                    description: "Skills the candidate currently has",
                  },
                  skillGaps: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        skill: { type: "string" },
                        importance: { type: "string", enum: ["critical", "important", "nice-to-have"] },
                        currentLevel: { type: "string", enum: ["none", "beginner", "intermediate"] },
                        targetLevel: { type: "string", enum: ["intermediate", "advanced", "expert"] },
                        description: { type: "string", description: "Why this skill matters for the target role" },
                      },
                      required: ["skill", "importance", "currentLevel", "targetLevel", "description"],
                    },
                  },
                  roadmap: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        phase: { type: "string", enum: ["short-term", "medium-term", "long-term"] },
                        timeframe: { type: "string", description: "e.g. '1-3 months'" },
                        title: { type: "string" },
                        goals: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              goal: { type: "string" },
                              actions: { type: "array", items: { type: "string" } },
                              resources: { type: "array", items: { type: "string" } },
                            },
                            required: ["goal", "actions"],
                          },
                        },
                      },
                      required: ["phase", "timeframe", "title", "goals"],
                    },
                  },
                  certifications: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        provider: { type: "string" },
                        priority: { type: "string", enum: ["high", "medium", "low"] },
                        estimatedTime: { type: "string" },
                      },
                      required: ["name", "provider", "priority"],
                    },
                    description: "Recommended certifications",
                  },
                },
                required: ["currentLevel", "matchPercentage", "summary", "existingSkills", "skillGaps", "roadmap", "certifications"],
              },
            },
          },
        ]
      : [
          {
            type: "function",
            function: {
              name: "return_analysis",
              description: "Return the structured ATS analysis results",
              parameters: {
                type: "object",
                properties: {
                  overallScore: { type: "number", description: "Overall ATS score 0-100" },
                  summary: { type: "string", description: "2-3 sentence executive summary of the resume strength" },
                  categories: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        score: { type: "number" },
                        feedback: { type: "string", description: "Specific actionable feedback for this category" },
                      },
                      required: ["name", "score", "feedback"],
                    },
                  },
                  strengths: {
                    type: "array",
                    items: { type: "string" },
                    description: "Top 3-5 strengths of the resume",
                  },
                  improvements: {
                    type: "array",
                    items: { type: "string" },
                    description: "Top 3-5 suggested improvements",
                  },
                  missingKeywords: {
                    type: "array",
                    items: { type: "string" },
                    description: "Important keywords that are missing from the resume",
                  },
                },
                required: ["overallScore", "summary", "categories", "strengths", "improvements", "missingKeywords"],
              },
            },
          },
        ];

    const toolChoice = isRoadmap
      ? { type: "function", function: { name: "return_roadmap" } }
      : { type: "function", function: { name: "return_analysis" } };

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Analyze this resume:\n\n${resumeText}` },
        ],
        tools,
        tool_choice: toolChoice,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      throw new Error("AI analysis failed");
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error("No analysis returned from AI");

    const analysis = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(analysis), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("analyze-cv error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Analysis failed" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
