import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { resolve } from 'path';
import { readFileSync } from 'fs';

// Helper to manually parse .env
const envPath = resolve(process.cwd(), '.env');
const envConfig = dotenv.parse(readFileSync(envPath));

const SUPABASE_URL = envConfig.VITE_SUPABASE_URL;
const SUPABASE_KEY = envConfig.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Missing Supabase credentials in .env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export const DUBAI_CURATED_JOBS = [
  {
    title: "Customer Service & Airport Operations Agent (Walk-In Interview / Freshers)",
    company_name: "Emirates Airline",
    company_website: "https://emiratesgroupcareers.com",
    address_locality: "Dubai International Airport (DXB)",
    address_country: "United Arab Emirates",
    employment_type: "FULL_TIME",
    is_remote: false,
    salary_currency: "AED",
    salary_min: 4500,
    salary_max: 7000,
    salary_unit: "MONTH",
    description: `[WALK-IN INTERVIEW & AGGRESSIVE CURATION]
Company: Emirates Airline
Location: Dubai International Airport (DXB), United Arab Emirates
Role Type: Airport Operations / Customer Service Specialist
Experience: Zero Experience / Entry-Level / Freshers Welcome

Overview:
Emirates Airline is conducting high-volume recruitment for Customer Service & Airport Operations Agents at Dubai International Airport. This role is ideal for freshers and candidates seeking entry-level opportunities in Dubai's thriving aviation sector.

Key Responsibilities:
- Assist passenger check-in, boarding gates, and lounge services.
- Provide world-class hospitality and travel guidance to global passengers.
- Manage baggage inquiries, boarding pass validation, and special service requests.
- Coordinate with flight operations and ground handling teams.

Walk-In Interview Details:
- Venue: Emirates Aviation College, Academic City, Dubai, UAE
- Timing: Mon-Wed, 9:00 AM - 2:00 PM GST
- Bring: Updated CV, Passport Copy, 2 Passport Size Photographs.

Benefits:
- Tax-free salary: AED 4,500 - AED 7,000 per month
- Free shared accommodation or housing allowance
- Discounted flight tickets (concessional travel for self & family)
- Medical insurance and end-of-service gratuity

Apply URL: https://emiratesgroupcareers.com`
  },
  {
    title: "Senior Full-Stack Cloud Engineer (Node.js / React / AWS)",
    company_name: "Emirates Group IT",
    company_website: "https://emiratesgroupcareers.com",
    address_locality: "Emirates Group HQ, Garhoud",
    address_country: "United Arab Emirates",
    employment_type: "FULL_TIME",
    is_remote: false,
    salary_currency: "AED",
    salary_min: 22000,
    salary_max: 32000,
    salary_unit: "MONTH",
    description: `Company: Emirates Group IT
Location: Dubai, United Arab Emirates (Garhoud HQ)
Sector: IT / Software Engineering

Role Overview:
Join Emirates Group IT to architect scalable, high-throughput digital platforms powering global airline ticketing, cargo logistics, and loyalty systems.

Key Responsibilities:
- Build resilient microservices using Node.js, TypeScript, React, and GraphQL.
- Optimize cloud-native infrastructure on AWS (EKS, Lambda, DynamoDB).
- Collaborate with AI/ML teams for predictive flight maintenance and dynamic pricing models.
- Ensure high availability (99.99%) and top-tier security standards.

Requirements:
- 4+ years software engineering experience.
- Strong mastery of modern JS/TS, React, Node.js, and CI/CD pipelines.

Package:
- Tax-Free Salary: AED 22,000 - AED 32,000 / month
- Relocation allowance, annual flight tickets, family health insurance.

Apply URL: https://emiratesgroupcareers.com`
  },
  {
    title: "Real Estate & Automotive Sales Executive (Zero Experience / High Commission)",
    company_name: "Al Futtaim Group",
    company_website: "https://afg.careers.alcazar.com",
    address_locality: "Dubai Festival City",
    address_country: "United Arab Emirates",
    employment_type: "FULL_TIME",
    is_remote: false,
    salary_currency: "AED",
    salary_min: 6000,
    salary_max: 14000,
    salary_unit: "MONTH",
    description: `[ZERO EXPERIENCE / FRESHERS WELCOME]
Company: Al Futtaim Group
Location: Dubai Festival City, UAE
Sector: Sales / Real Estate / Automotive

Role Overview:
Al Futtaim Group is hiring motivated Sales Executives to represent premium automotive brands (Toyota, Lexus, Honda) and residential property portfolios across Dubai. Zero prior sales experience is required—full paid training provided!

Key Responsibilities:
- Engage prospective buyers at flagship showrooms and property expos.
- Present vehicle models, financing packages, and real estate units.
- Negotiate closing terms and build long-term customer relationships.

Requirements:
- Excellent English communication skills (Arabic or Hindi is a plus).
- Driven, target-oriented mindset with high energy.
- Open to fresh graduates and candidates relocating to Dubai.

Benefits:
- Salary: AED 6,000 base + uncapped monthly commissions (Potential AED 14,000+ total).
- Company car allowance, visa sponsorship, and health insurance.

Apply URL: https://afg.careers.alcazar.com`
  },
  {
    title: "Retail Guest Associate & Sales Consultant (Walk-In Interview)",
    company_name: "Al Futtaim Retail (IKEA / Marks & Spencer)",
    company_website: "https://afg.careers.alcazar.com",
    address_locality: "Dubai Mall & Festival City",
    address_country: "United Arab Emirates",
    employment_type: "FULL_TIME",
    is_remote: false,
    salary_currency: "AED",
    salary_min: 4000,
    salary_max: 6000,
    salary_unit: "MONTH",
    description: `[WALK-IN INTERVIEW - IMMEDIATE JOINING]
Company: Al Futtaim Retail
Locations: Dubai Mall, Mall of the Emirates, Dubai Festival City
Sector: Retail & Customer Support

Key Responsibilities:
- Deliver exceptional customer support on the retail floor.
- Assist customers with product recommendations, inventory checks, and checkout.
- Maintain store aesthetics and visual merchandising.

Walk-In Interview Schedule:
- Location: Al Futtaim HR Center, Festival Tower, 4th Floor, Dubai Festival City
- Every Thursday, 10:00 AM - 1:00 PM GST
- Immediate joining visas available for successful candidates!

Salary: AED 4,000 - AED 6,000 / month + annual flight allowance.

Apply URL: https://afg.careers.alcazar.com`
  },
  {
    title: "Graduate Site Civil Engineer (Zero Experience Trainee)",
    company_name: "Sobha Realty",
    company_website: "https://careers.sobharealty.com",
    address_locality: "Sobha Hartland, Meydan",
    address_country: "United Arab Emirates",
    employment_type: "FULL_TIME",
    is_remote: false,
    salary_currency: "AED",
    salary_min: 7000,
    salary_max: 10000,
    salary_unit: "MONTH",
    description: `[ZERO EXPERIENCE / GRADUATE ENGINEEER TRAINEE]
Company: Sobha Realty
Location: Sobha Hartland, Meydan, Dubai, UAE
Sector: Construction Engineering / Real Estate Development

Role Overview:
Sobha Realty is launching its 2026 Graduate Engineer Trainee program for Civil & Structural Engineering freshers. Work directly under senior project managers on iconic luxury high-rise residential towers in Dubai.

Key Responsibilities:
- Inspect daily site construction works, reinforced concrete pouring, and structural framing.
- Ensure strict adherence to safety, quality control, and Dubai Municipality standards.
- Prepare daily site progress reports and coordinate with subcontractors.

Requirements:
- Bachelor's Degree in Civil Engineering (Graduated 2024-2026).
- Zero experience required; eagerness to learn on mega construction sites.

Package:
- Salary: AED 7,000 - AED 10,000 / month
- Accommodation & transportation provided, UAE Employment Visa.

Apply URL: https://careers.sobharealty.com`
  },
  {
    title: "Luxury Real Estate Sales Consultant (Walk-In Interview - Open House)",
    company_name: "Sobha Realty",
    company_website: "https://careers.sobharealty.com",
    address_locality: "Sobha Sales Gallery, Business Bay",
    address_country: "United Arab Emirates",
    employment_type: "FULL_TIME",
    is_remote: false,
    salary_currency: "AED",
    salary_min: 8000,
    salary_max: 25000,
    salary_unit: "MONTH",
    description: `[WALK-IN INTERVIEW / HIGH VOLUME HIRING]
Company: Sobha Realty
Location: Business Bay, Dubai, UAE
Sector: Sales / Real Estate

Sobha Realty invites top sales talent and energetic freshers for walk-in interviews for our luxury residential portfolio in Dubai (Sobha Hartland, Dubai Marina, Downtown).

Walk-In Interview Details:
- Venue: Sobha Sales Gallery, Business Bay, Dubai
- Date: Every Tuesday & Saturday, 10:00 AM - 3:00 PM GST
- Bring: 2 copies of CV, passport copy, smart business attire.

Salary & Earnings:
- AED 8,000 Base Salary + Up to 4% Uncapped Commission per unit (Top performers earn AED 30,000+ monthly).

Apply URL: https://careers.sobharealty.com`
  },
  {
    title: "Property Consultant & Real Estate Agent (Walk-In Interview)",
    company_name: "DAMAC Properties",
    company_website: "https://careers.damacproperties.com",
    address_locality: "DAMAC Executive Heights, Barsha Heights",
    address_country: "United Arab Emirates",
    employment_type: "FULL_TIME",
    is_remote: false,
    salary_currency: "AED",
    salary_min: 8000,
    salary_max: 20000,
    salary_unit: "MONTH",
    description: `[WALK-IN INTERVIEW - HIGH VOLUME HIRING]
Company: DAMAC Properties
Location: Barsha Heights / Dubai Marina, Dubai, UAE
Sector: Real Estate & Sales

Join Dubai's premier luxury real estate developer. DAMAC is recruiting over 50 Property Consultants to sell off-plan and ready luxury villas and apartments.

Walk-In Drive Info:
- Location: DAMAC Corporate HQ, Executive Heights, Barsha Heights, Dubai
- Timings: Mon & Thu, 11:00 AM - 4:00 PM
- Fast-track selection & instant visa processing!

Requirements:
- Strong communication in English; additional languages (Hindi, Urdu, Russian, French) preferred.
- Open to candidates with sales experience or fresh graduates with high confidence.

Comp: AED 8,000 Base + Uncapped High Commissions.

Apply URL: https://careers.damacproperties.com`
  },
  {
    title: "MEP Project Engineer (Mechanical / Electrical)",
    company_name: "DAMAC Properties",
    company_website: "https://careers.damacproperties.com",
    address_locality: "DAMAC Lagoons Site Office",
    address_country: "United Arab Emirates",
    employment_type: "FULL_TIME",
    is_remote: false,
    salary_currency: "AED",
    salary_min: 14000,
    salary_max: 22000,
    salary_unit: "MONTH",
    description: `Company: DAMAC Properties
Location: Dubai, UAE (DAMAC Lagoons & Hills Projects)
Sector: Construction & MEP Engineering

Responsibilities:
- Manage mechanical, electrical, and plumbing (MEP) execution across luxury villa communities.
- Review shop drawings, HVAC design, electrical load calculations, and DEWA approvals.
- Oversee MEP subcontractors, testing, commissioning, and handover.

Requirements:
- Degree in Mechanical or Electrical Engineering.
- 3+ years experience in UAE construction projects.

Package: AED 14,000 - AED 22,000 / month + health coverage & flight tickets.

Apply URL: https://careers.damacproperties.com`
  },
  {
    title: "Front Desk & Guest Experience Agent (Zero Experience / Accomodation Provided)",
    company_name: "Jumeirah Hotels & Resorts",
    company_website: "https://careers.jumeirah.com",
    address_locality: "Burj Al Arab & Madinat Jumeirah",
    address_country: "United Arab Emirates",
    employment_type: "FULL_TIME",
    is_remote: false,
    salary_currency: "AED",
    salary_min: 3800,
    salary_max: 5500,
    salary_unit: "MONTH",
    description: `[ZERO EXPERIENCE / HOTEL FRESHERS]
Company: Jumeirah Hotels & Resorts (Burj Al Arab / Madinat Jumeirah)
Location: Jumeirah Beach Road, Dubai, UAE
Sector: Hospitality & Customer Service

Role Overview:
Join the iconic 7-star hospitality brand! Jumeirah is hiring Front Desk Agents and Guest Experience Associates for fresh graduates and hospitality passionate candidates.

Responsibilities:
- Welcome international guests, handle check-in / check-out processes smoothly.
- Address guest inquiries, coordinate room service, butler services, and resort tours.
- Maintain luxury service standards.

Benefits:
- Salary: AED 3,800 - AED 5,500 / month
- FREE fully furnished staff accommodation in Dubai
- FREE meals, transport, flight tickets, medical care, and laundry services!

Apply URL: https://careers.jumeirah.com`
  },
  {
    title: "Registered Staff Nurse & Medical Assistant (Walk-In Interview)",
    company_name: "Aster DM Healthcare",
    company_website: "https://asterdmhealthcare.com/careers",
    address_locality: "Aster Hospital, Mankhool & Al Qusais",
    address_country: "United Arab Emirates",
    employment_type: "FULL_TIME",
    is_remote: false,
    salary_currency: "AED",
    salary_min: 7500,
    salary_max: 13000,
    salary_unit: "MONTH",
    description: `[WALK-IN INTERVIEW - HEALTHCARE]
Company: Aster DM Healthcare
Location: Dubai, UAE (Aster Hospitals & Clinics)
Sector: Healthcare & Medical Support

Aster DM Healthcare is organizing a massive Walk-In recruitment drive for Registered Nurses (OPD, Emergency, ICU, OT) and Medical Assistants in Dubai.

Walk-In Interview Details:
- Location: Aster Hospital Mankhool, 4th Floor Auditorium, Dubai
- Timing: Saturday, 9:30 AM - 3:00 PM GST
- Candidates with DHA License, MOH, or DHA Eligibility letter will receive ON-THE-SPOT offer letters. Fresh B.Sc Nursing graduates can apply for Assistant roles!

Salary & Benefits:
- AED 7,500 - AED 13,000 / month
- UAE Residence Visa, Malpractice Insurance, Airfare Allowances.

Apply URL: https://asterdmhealthcare.com/careers`
  }
];

async function main() {
  const email = 'temp_job_loader@jobsite.buzz';
  const password = 'TempPassword123!';

  console.log(`Authenticating for Dubai jobs insertion as ${email}...`);

  let { data: { user }, error: authError } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (authError || !user) {
    console.log("Sign in failed, creating temp user...", authError?.message);
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: "Dubai Job Curation System",
          role: "recruiter"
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
    console.error("Could not obtain user session.");
    return;
  }

  // Ensure recruiter role is registered in profiles & user_roles for RLS
  await supabase.from('profiles').upsert({
    id: user.id,
    email,
    full_name: "Dubai Job Curation System",
    role: 'recruiter'
  });

  await supabase.from('user_roles').upsert({
    user_id: user.id,
    role: 'recruiter'
  });

  console.log(`Authenticated as recruiter (ID: ${user.id}). Inserting ${DUBAI_CURATED_JOBS.length} hot Dubai jobs...`);

  for (const job of DUBAI_CURATED_JOBS) {
    console.log(`Inserting: ${job.title} at ${job.company_name}...`);

    const { error } = await supabase
      .from('jobs')
      .insert({
        title: job.title,
        company_name: job.company_name,
        company_website: job.company_website,
        description: job.description,
        address_locality: job.address_locality,
        address_country: job.address_country,
        employment_type: job.employment_type as any,
        is_remote: job.is_remote,
        salary_currency: job.salary_currency,
        salary_min: job.salary_min,
        salary_max: job.salary_max,
        salary_unit: job.salary_unit,
        created_by: user.id
      });

    if (error) {
      console.error(`Error inserting ${job.title}:`, error.message);
    } else {
      console.log(`✓ Inserted ${job.title}`);
    }
  }
}

main().catch(console.error);
