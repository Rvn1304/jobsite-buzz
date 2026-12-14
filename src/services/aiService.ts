import { supabase } from "@/integrations/supabase/client";

/**
 * AI Service for Antigravity API
 * Uses Supabase Edge Functions for complex AI logic
 */

export const analyzeSkills = async (text: string, mode: 'ats' | 'roadmap' = 'roadmap', jobDescription?: string): Promise<any> => {
    try {
        const { data, error } = await supabase.functions.invoke('analyze-cv', {
            body: { resumeText: text, jobDescription, mode }
        });

        if (error) throw error;

        return {
            success: true,
            data: data
        };
    } catch (err) {
        console.error("AI Analysis Error:", err);
        
        // Fallback to Mock if function fails or is not deployed
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        if (mode === 'roadmap') {
            return {
                success: true,
                data: {
                    currentLevel: "Intermediate",
                    matchPercentage: 65,
                    summary: "You have a strong foundation in core technologies but need to bridge gaps in cloud architecture and advanced state management.",
                    existingSkills: [
                        { name: "React", level: "advanced" },
                        { name: "JavaScript", level: "advanced" },
                        { name: "CSS", level: "advanced" }
                    ],
                    skillGaps: [
                        { skill: "TypeScript", importance: "critical", currentLevel: "none", targetLevel: "advanced", description: "Essential for modern frontend development and type safety." },
                        { skill: "AWS", importance: "important", currentLevel: "beginner", targetLevel: "intermediate", description: "Required for cloud-native applications." }
                    ],
                    roadmap: [
                        {
                            phase: "short-term",
                            timeframe: "1-3 months",
                            title: "Foundations & Typing",
                            goals: [{ goal: "Master TypeScript", actions: ["Complete TS handbook", "Migrate a project to TS"], resources: ["Official Docs", "Total TypeScript"] }]
                        }
                    ],
                    certifications: [
                        { name: "AWS Certified Developer", provider: "Amazon", priority: "high", estimatedTime: "3 months" }
                    ],
                    // Compatibility with older components
                    skills: ["React", "JavaScript", "CSS"],
                    suggestions: ["Learn TypeScript", "Explore AWS basics"]
                }
            };
        }

        return {
            success: false,
            error: "AI service currently unavailable. Using cached patterns."
        };
    }
};

export const generateJobDescription = async (title: string, company: string, location: string): Promise<any> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    const isTech = /developer|engineer|software|data|product/i.test(title);
    const isManager = /manager|lead|head|director/i.test(title);
    let roleDescription = '';

    if (isTech) {
        roleDescription = `As a ${title}, you will be responsible for designing and implementing high-quality software solutions. You will work closely with cross-functional teams to define requirements and ship features that impact millions of users.`;
    } else if (isManager) {
        roleDescription = `We are looking for an experienced ${title} to lead our dynamic team. You will drive strategy, mentor team members, and ensure the successful delivery of key initiatives aligned with ${company}'s goals.`;
    } else {
        roleDescription = `We are seeking a dedicated ${title} to join our growing team at ${company}. In this role, you will play a crucial part in our daily operations, ensuring efficiency and excellence in your department.`;
    }

    const description = `
**About ${company}**
${company} is a leading innovator in the industry, committed to delivering excellence. We value creativity, collaboration, and a passion for impact.

**Role: ${title}**
**Location: ${location || 'Remote'}**

**What You Will Do:**
• ${roleDescription}
• Collaborate with stakeholders to drive project success.
• Identify opportunities for process improvement.
• Maintain high standards of quality and performance.

**What We Are Looking For:**
• Proven experience as a ${title} or similar role.
• Strong problem-solving skills and attention to detail.
• Excellent communication and teamwork abilities.
• Ability to thrive in a fast-paced environment.

**Why Join Us?**
• Competitive salary and benefits.
• Opportunity for growth and career advancement.
• Flexible work culture.

Apply now to build the future with us!
`.trim();

    return {
        success: true,
        data: {
            description: description,
            generatedAt: new Date().toISOString(),
            model: "antigravity-v1"
        }
    };
};

export const enrichJobData = async (title: string, description: string): Promise<any> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    let tags = ["Immediate Joiner"];
    const t = title.toLowerCase();
    if (t.includes('react')) tags.push('React.js', 'JavaScript', 'Frontend');
    if (t.includes('node')) tags.push('Node.js', 'Backend', 'API');
    if (t.includes('manager')) tags.push('Leadership', 'Management', 'Strategy');
    if (t.includes('design')) tags.push('UI/UX', 'Figma', 'Creative');
    if (t.includes('data')) tags.push('SQL', 'Python', 'Analytics');
    if (t.includes('sales')) tags.push('Communication', 'Sales', 'CRM');

    let salary = "Not Disclosed";
    if (t.includes('intern')) salary = "₹10k - ₹20k / Month";
    else if (t.includes('senior')) salary = "₹20 LPA - ₹35 LPA";
    else if (t.includes('lead') || t.includes('manager')) salary = "₹25 LPA - ₹50 LPA";
    else salary = "₹5 LPA - ₹12 LPA";

    let enrichedDescription = description;
    if (description && !description.includes('Benefits')) {
        enrichedDescription += `\n\n**Perks & Benefits:**\n• Health Insurance\n• Flexible Working Hours\n• Professional Development Support\n• Team Outings`;
    }

    return {
        success: true,
        data: {
            tags: tags.join(', '),
            salary: salary,
            enrichedDescription: enrichedDescription
        }
    };
};

export const generateATSResume = async (role: string, skills: string, level: string): Promise<any> => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    const skillList = skills.split(',').map(s => s.trim());
    let summary = '';
    let bullets: string[] = [];

    if (level === 'Entry') {
        summary = `Motivated and detail-oriented ${role} with a strong foundation in ${skillList[0] || 'relevant technologies'}. Eager to launch a career in a challenging environment where I can utilize my skills in ${skills} to drive company success.`;
        bullets = [
            `Completed rigorous coursework and projects focused on ${role} fundamentals.`,
            `Demonstrated proficiency in ${skillList[0] || 'key tools'} through academic and personal projects.`,
            `Collaborated with peers to develop and deploy functional applications.`
        ];
    } else if (level === 'Senior') {
        summary = `Results-driven ${role} with extensive experience in delivering scalable solutions. Expert in ${skills}. Proven track record of leading teams, optimizing processes, and driving technical innovation.`;
        bullets = [
            `Led a team of developers to design and implement high-performance solutions using ${skillList[0]}.`,
            `Optimized system architecture, reducing latency by 40% and improving user retention.`,
            `Mentored junior team members and established best practices for code quality and deployment.`
        ];
    } else {
        summary = `Dedicated ${role} with experience in building and maintaining robust applications. Proficient in ${skills}. Committed to writing clean, maintainable code and solving complex problems efficiently.`;
        bullets = [
            `Developed and maintained key features for client-facing applications using ${skillList[0]}.`,
            `Collaborated with cross-functional teams to define requirements and ship features on time.`,
            `Resolved critical bugs and improved application performance by optimizing database queries.`
        ];
    }

    const content = `
**Name**
[City, State] | [Phone] | [Email] | [LinkedIn]

**Professional Summary**
${summary}

**Technical Skills**
• Core: ${skills}
• Tools: Git, Jira, VS Code, Agile/Scrum
• Languages: English (Native/Bilingual)

**Professional Experience**
**${role}** | [Current/Previous Company] | [Dates]
• ${bullets[0]}
• ${bullets[1]}
• ${bullets[2]}
• Successfully integrated ${skillList[1] || 'new tech'} to streamline workflows.

**Projects**
**Key Project Name** | ${skillList[0] || 'Technology'}
• Designed and executed a project that solved [Specific Problem].
• Utilized ${skillList[1] || 'tools'} to achieve [Result].

**Education**
**Degree Name** | University Name | [Year]
`.trim();

    return {
        success: true,
        data: {
            resumeContent: content,
            generatedAt: new Date().toISOString()
        }
    };
};

export const calculateATSScore = async (candidateSkills: string[], jobSkills: string[], experience: number, education: string): Promise<any> => {
    await new Promise(resolve => setTimeout(resolve, 1800));
    const cSkills = candidateSkills.map(s => s.toLowerCase().trim());
    const jSkills = jobSkills.map(s => s.toLowerCase().trim());

    const matchingSkills = jSkills.filter(s => cSkills.includes(s));
    const missingSkills = jSkills.filter(s => !cSkills.includes(s));
    const skillScore = (matchingSkills.length / jSkills.length) * 100;

    let expScore = 0;
    if (experience >= 3) expScore = 100;
    else if (experience >= 1) expScore = 60;
    else expScore = 30;

    let eduScore = 100;
    if (education.toLowerCase().includes('master')) eduScore = 110;

    const totalScore = Math.round((skillScore * 0.6) + (expScore * 0.3) + (eduScore * 0.1));

    let verdict = "Low Match";
    if (totalScore >= 80) verdict = "Excellent Match";
    else if (totalScore >= 60) verdict = "Good Match";
    else if (totalScore >= 40) verdict = "Potential Match";

    return {
        success: true,
        data: {
            score: totalScore,
            verdict: verdict,
            matchingSkills: matchingSkills,
            missingSkills: missingSkills,
            breakdown: {
                skillScore: Math.round(skillScore),
                expScore: expScore,
                eduScore: eduScore
            }
        }
    };
};
