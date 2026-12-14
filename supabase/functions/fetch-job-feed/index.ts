import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface ExternalJob {
    external_id: string;
    title: string;
    company_name: string | null;
    description: string | null;
    location: string | null;
    apply_url: string | null;
    posted_at: string | null;
    salary: string | null;
    employment_type: string | null;
}

// Parse RSS/Atom feed
function parseRSSFeed(xmlText: string): ExternalJob[] {
    const jobs: ExternalJob[] = [];

    // Simple XML parsing for RSS items
    const itemMatches = xmlText.match(/<item>([\s\S]*?)<\/item>/gi) ||
        xmlText.match(/<entry>([\s\S]*?)<\/entry>/gi) || [];

    for (const item of itemMatches) {
        const getTagContent = (tag: string): string | null => {
            const match = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
            if (match) {
                // Remove CDATA wrapper if present
                let content = match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
                // Decode HTML entities
                content = content.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
                return content.trim();
            }
            return null;
        };

        const title = getTagContent('title');
        if (!title) continue;

        const guid = getTagContent('guid') || getTagContent('id') || title;
        const link = getTagContent('link') || item.match(/href="([^"]+)"/)?.[1] || null;
        const description = getTagContent('description') || getTagContent('content') || getTagContent('summary');
        const pubDate = getTagContent('pubDate') || getTagContent('published') || getTagContent('updated');

        // Try to extract company from title or description
        let company: string | null = null;
        const companyMatch = title.match(/at\s+(.+?)(?:\s*[-–|]|$)/i) ||
            title.match(/[-–|]\s*(.+?)$/);
        if (companyMatch) {
            company = companyMatch[1].trim();
        }

        // Try to extract location
        let location: string | null = null;
        const locationMatch = description?.match(/location[:\s]+([^<\n]+)/i) ||
            description?.match(/(?:in|at)\s+([A-Za-z\s,]+(?:,\s*[A-Z]{2})?)/i);
        if (locationMatch) {
            location = locationMatch[1].trim();
        }

        jobs.push({
            external_id: guid,
            title: title.replace(/\s+at\s+.+$/, '').replace(/\s*[-–|]\s*.+$/, '').trim(),
            company_name: company,
            description: description,
            location: location,
            apply_url: link,
            posted_at: pubDate ? new Date(pubDate).toISOString() : null,
            salary: null,
            employment_type: null,
        });
    }

    return jobs;
}

// Parse JSON feed (common API format)
function parseJSONFeed(jsonData: any): ExternalJob[] {
    const jobs: ExternalJob[] = [];

    // Handle different JSON structures
    const items = Array.isArray(jsonData)
        ? jsonData
        : jsonData.jobs || jsonData.items || jsonData.results || jsonData.data || [];

    for (const item of items) {
        console.log('Hiring Organization:', item.hiringOrganization);
        const title = item.title || item.job_title || item.name;
        if (!title) continue;

        jobs.push({
            external_id: String(item.id || item.job_id || item.guid || title),
            title: title,
            company_name: item.company || item.company_name || item.employer || item.organization || null,
            description: item.description || item.body || item.content || item.summary || null,
            location: item.location || item.city || item.candidate_required_location ||
                (item.locations ? item.locations.join(', ') : null) ||
                [item.city, item.state, item.country].filter(Boolean).join(', ') || null,
            apply_url: item.url || item.apply_url || item.link || item.application_url || null,
            posted_at: item.posted_at || item.date_posted || item.created_at || item.pubDate || item.publication_date || null,
            salary: item.salary || item.salary_range ||
                (item.salary_min && item.salary_max ? `$${item.salary_min} - $${item.salary_max}` : null) || null,
            employment_type: item.employment_type || item.job_type || item.type || null,
        });
    }

    return jobs;
}

// Parse XML feed (Indeed/Adzuna style)
function parseXMLFeed(xmlText: string): ExternalJob[] {
    const jobs: ExternalJob[] = [];

    // Match job elements
    const jobMatches = xmlText.match(/<job>([\s\S]*?)<\/job>/gi) ||
        xmlText.match(/<listing>([\s\S]*?)<\/listing>/gi) ||
        xmlText.match(/<position>([\s\S]*?)<\/position>/gi) || [];

    for (const job of jobMatches) {
        const getTagContent = (tags: string[]): string | null => {
            for (const tag of tags) {
                const match = job.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
                if (match) {
                    let content = match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
                    content = content.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
                    return content.trim();
                }
            }
            return null;
        };

        const title = getTagContent(['title', 'jobtitle', 'job_title', 'position_title']);
        if (!title) continue;

        jobs.push({
            external_id: getTagContent(['id', 'jobkey', 'job_id', 'reference']) || title,
            title: title,
            company_name: getTagContent(['company', 'employer', 'company_name', 'organization']),
            description: getTagContent(['description', 'snippet', 'summary', 'body']),
            location: getTagContent(['location', 'city', 'formattedLocation', 'job_location']) ||
                [getTagContent(['city']), getTagContent(['state']), getTagContent(['country'])].filter(Boolean).join(', ') || null,
            apply_url: getTagContent(['url', 'link', 'apply_url', 'application_url']),
            posted_at: getTagContent(['date', 'posted_date', 'datePosted', 'pubDate']),
            salary: getTagContent(['salary', 'salary_range', 'compensation']),
            employment_type: getTagContent(['type', 'employment_type', 'job_type']),
        });
    }

    // Fallback to RSS parsing if no job elements found
    if (jobs.length === 0) {
        return parseRSSFeed(xmlText);
    }

    return jobs;
}

serve(async (req) => {
    // Handle CORS preflight
    if (req.method === "OPTIONS") {
        return new Response(null, { headers: corsHeaders });
    }

    try {
        const supabaseUrl = Deno.env.get("SUPABASE_URL");
        const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

        if (!supabaseUrl || !supabaseServiceKey) {
            throw new Error("Missing Supabase configuration");
        }

        const supabase = createClient(supabaseUrl, supabaseServiceKey);

        // Get request body
        const { feed_id } = await req.json();

        if (!feed_id) {
            throw new Error("feed_id is required");
        }

        // Get feed configuration
        const { data: feed, error: feedError } = await supabase
            .from("job_feeds")
            .select("*")
            .eq("id", feed_id)
            .single();

        if (feedError || !feed) {
            throw new Error(`Feed not found: ${feedError?.message || "Unknown error"}`);
        }

        console.log(`Fetching jobs from feed: ${feed.name} (${feed.feed_url})`);

        // Fetch the feed
        const response = await fetch(feed.feed_url, {
            headers: {
                "User-Agent": "JobSiteBuzz/1.0 (Job Aggregator)",
                "Accept": "application/json, application/xml, application/rss+xml, text/xml, */*",
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch feed: ${response.status} ${response.statusText}`);
        }

        const contentType = response.headers.get("content-type") || "";
        const text = await response.text();

        let jobs: ExternalJob[] = [];

        // Parse based on feed type or content type
        if (feed.feed_type === "json" || contentType.includes("json")) {
            const jsonData = JSON.parse(text);
            jobs = parseJSONFeed(jsonData);
        } else if (feed.feed_type === "rss" || contentType.includes("rss") || contentType.includes("atom")) {
            jobs = parseRSSFeed(text);
        } else if (feed.feed_type === "xml" || contentType.includes("xml")) {
            jobs = parseXMLFeed(text);
        } else {
            // Try to detect format
            if (text.trim().startsWith("{") || text.trim().startsWith("[")) {
                const jsonData = JSON.parse(text);
                jobs = parseJSONFeed(jsonData);
            } else {
                jobs = parseXMLFeed(text);
            }
        }

        console.log(`Parsed ${jobs.length} jobs from feed`);

        // Upsert jobs into database
        let inserted = 0;
        let updated = 0;
        let errors: string[] = [];

        for (const job of jobs) {
            const { error } = await supabase
                .from("external_jobs")
                .upsert(
                    {
                        feed_id: feed_id,
                        external_id: job.external_id,
                        title: job.title,
                        company_name: job.company_name,
                        description: job.description?.substring(0, 10000), // Limit description length
                        location: job.location,
                        apply_url: job.apply_url,
                        posted_at: job.posted_at,
                        salary: job.salary,
                        employment_type: job.employment_type,
                        fetched_at: new Date().toISOString(),
                    },
                    { onConflict: "feed_id,external_id" }
                );

            if (error) {
                errors.push(`Failed to save "${job.title}": ${error.message}`);
            } else {
                inserted++;
            }
        }

        // Update feed metadata
        await supabase
            .from("job_feeds")
            .update({
                last_fetched_at: new Date().toISOString(),
                jobs_count: jobs.length,
            })
            .eq("id", feed_id);

        return new Response(
            JSON.stringify({
                success: true,
                feed_name: feed.name,
                total_parsed: jobs.length,
                saved: inserted,
                errors: errors.slice(0, 10),
            }),
            {
                headers: { ...corsHeaders, "Content-Type": "application/json" },
                status: 200,
            }
        );
    } catch (error: unknown) {
        console.error("Error fetching job feed:", error);
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        return new Response(
            JSON.stringify({ success: false, error: errorMessage }),
            {
                headers: { ...corsHeaders, "Content-Type": "application/json" },
                status: 500,
            }
        );
    }
});
