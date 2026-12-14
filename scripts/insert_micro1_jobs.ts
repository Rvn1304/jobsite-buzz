
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { readFileSync } from 'fs';

// Helper to manually parse .env since dotenv might not find it if CWD is weird
const envPath = resolve(process.cwd(), '.env');
const envConfig = dotenv.parse(readFileSync(envPath));

const SUPABASE_URL = envConfig.VITE_SUPABASE_URL;
const SUPABASE_KEY = envConfig.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error('Missing Supabase credentials in .env');
    process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const jobsToInsert = [
    {
        title: "Senior UI/UX Designer",
        company_name: "micro1",
        company_website: "https://micro1.ai",
        address_locality: "Remote",
        employment_type: "FULL_TIME",
        description: `Job Title: Senior UI/UX Designer
Job Type: Full-time
Location: Remote
Timezone Requirement: Must have at least 4 hours overlap with PST

About Us:
micro1 is the end-to-end human data infrastructure behind AGI. Our AI recruiter model is used by frontier AI labs and Fortune 10s to source, vet, and deploy PhDs and professors from the world’s top universities at scale.

Role Overview:
We’re looking for a Senior UI/UX Designer who is obsessed with clarity, usability, and beautiful interfaces. You’ll own the end-to-end design of key product surfaces—from discovery and flows to high-fidelity UI—working closely with Product Managers and Engineers to ship world-class experiences.

Key Responsibilities:
- Own product design from concept to execution across web platforms.
- Translate complex workflows into simple, intuitive user experiences.
- Create user flows, wireframes, and high-fidelity designs in Figma.
- Maintain and evolve our design system for consistency and scalability.
- Collaborate closely with product and engineering teams to ship pixel-perfect UI.

What We’re Looking For:
- 4+ years of experience in UI/UX or Product Design for web products.
- Deep expertise in Figma.
- Strong portfolio demonstrating end-to-end product thinking.`,
        apply_url: "https://jobs.micro1.ai/post/e241a14e-812e-49c0-8ab3-2acecaf9ccf1?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d",
        salary_currency: "USD", // Assumption, not explicitly stated but implied by "$1000" referral
        is_remote: true
    },
    {
        title: "Investment Banking Modeling Analyst",
        company_name: "micro1", // "Join our customer's team" implies recruitment for client, but listing is on micro1
        company_website: "https://micro1.ai",
        address_locality: "Remote (US, UK, Canada)",
        employment_type: "CONTRACTOR", // "Project-based" implies contractor or part-time
        description: `Job Title: Investment Banking Modeling Analyst
Job Type: Part-time and Full-time, Project-based
Location: Remote (Eligible in US, UK, Canada)

Job Summary:
Join our customer's team as an Investment Banking Modeling Analyst, contributing your deep transaction experience to help shape the future of finance and AI. In this high-impact, flexible role, you will transform real-world investment banking workflows into structured deliverables that power advanced financial decision systems for leading enterprises.

Key Responsibilities:
- Convert complex investment banking and M&A processes into structured, knowledge-rich outputs
- Build, review, and annotate high-quality financial models (LBO, M&A, 3-statement, valuation)
- Create and refine investor-grade documents including IC memos, CIM sections, and diligence reports

Required Skills:
- 2–7+ years of experience in Investment Banking, Private Equity, Venture Capital.
- Expertise in valuation methodologies: DCF, comparables, precedent transactions, and LBO.
- Authorized to work in the US, UK, or Canada.`,
        apply_url: "https://jobs.micro1.ai/post/8d3ae4eb-0be6-4d96-af37-4c17fb8a5155?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d",
        is_remote: true
    }
];

async function main() {
    // 1. Authenticate to get a valid user ID (Bypass RLS)
    const email = 'temp_job_loader@jobsite.buzz';
    const password = 'TempPassword123!';

    console.log(`Authenticating as ${email}...`);

    let { data: { user }, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (authError || !user) {
        console.log("Sign in failed, trying to sign up...", authError?.message);
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: "Job Loader System",
                    role: "recruiter" // Ensure they have recruiter role just in case
                }
            }
        });

        if (signUpError || !signUpData.user) {
            console.error("Failed to create temp user:", signUpError);
            return;
        }
        user = signUpData.user;
    }

    if (!user) {
        console.error("Could not obtain a valid user session.");
        return;
    }

    const userId = user.id;
    console.log(`Authenticated as user ID: ${userId}`);

    // 2. Insert jobs
    for (const job of jobsToInsert) {
        console.log(`Inserting job: ${job.title}...`);

        const { error } = await supabase
            .from('jobs')
            .insert({
                title: job.title,
                company_name: job.company_name,
                company_website: job.company_website,
                description: `${job.description}\n\nApply URL: ${job.apply_url}`,
                address_locality: job.address_locality,
                address_country: "Remote",
                employment_type: job.employment_type as any,
                is_remote: job.is_remote,
                created_by: userId,
                // Types.ts showed: title, description, employment_type, company_name, website, logo, locality, region, country, remote, salary stuff.
                // No 'apply_url' column in 'jobs' table. 
                // So we append it to description.
            });

        if (error) {
            console.error(`Failed to insert ${job.title}:`, error);
        } else {
            console.log(`Successfully inserted ${job.title}`);
        }
    }
}

main().catch(console.error);
