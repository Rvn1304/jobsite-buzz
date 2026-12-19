import type { JobPosting } from "@/lib/seo/JobPostingSchema";

// Sample job data for demonstration
// In production, this would come from your database
export const sampleJobs: JobPosting[] = [
    // --- WAPCOS RECRUITMENT OPPORTUNITIES (DEC 2026) ---
    {
        id: "JB-WAPCOS-TPI-RDSS-2026-12",
        title: "Technical Manpower – Field Engineers, Supervisors & Team Leaders (184 Posts)",
        description: `<p><strong>[GOVT OF INDIA PSU RECRUITMENT – WAPCOS LIMITED]</strong></p>
      <p><strong>Organization:</strong> WAPCOS Limited (A Mini Ratna-I PSU under Ministry of Jal Shakti, Govt. of India)</p>
      <p><strong>Advertisement No.:</strong> WAPCOS/HR/TPI &amp; RDSS/TECH/2026</p>
      <p><strong>Total Vacancies:</strong> 184 Posts (Temporary Consultant basis, initially 1 year, extendable)</p>
      <p><strong>Key Roles:</strong></p>
      <ul>
        <li>Team Leaders &amp; Technical Experts (IT, Cyber Security, Smart Metering, SCADA, Distribution)</li>
        <li>Field Engineers &amp; Junior Engineers</li>
        <li>Field Supervisors</li>
      </ul>
      <p><strong>Project Locations:</strong> Uttar Pradesh, Chhattisgarh, Nagaland, Arunachal Pradesh, Gujarat, Haryana, Ladakh, and other states across India (TPI &amp; RDSS projects).</p>
      <p><strong>Eligibility:</strong> Diploma, B.E./B.Tech. (Civil, Electrical, Mechanical, IT, etc.), MCA, MBA, CA, ICWA, or CMA with 2–18 years of relevant post-qualification experience depending on role. Maximum age: 58 years (as on 01.12.2026).</p>
      <p><strong>Remuneration:</strong> ₹18,000 – ₹1,45,000 per month (consolidated, post-dependent).</p>
      <p><strong>Important Dates:</strong> Opened 14 December 2026 | Last Date to Apply Online: <strong>3 January 2027</strong>.</p>
      <p><strong>How to Apply:</strong> Register via mobile OTP and submit online at <a href="https://rep.wapcos.co.in" target="_blank" rel="noopener noreferrer">rep.wapcos.co.in</a> or check <a href="https://www.wapcos.co.in" target="_blank" rel="noopener noreferrer">www.wapcos.co.in</a>.</p>`,
        datePosted: "2026-12-14",
        validThrough: "2027-01-03",
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "WAPCOS Limited (Govt. of India PSU)",
            sameAs: "https://www.wapcos.co.in",
            logo: "🏛️",
        },
        jobLocation: {
            addressLocality: "Pan India (UP, Chhattisgarh, Nagaland, Arunachal Pradesh, Gujarat, Haryana)",
            addressRegion: "All India",
            addressCountry: "India",
        },
        baseSalary: {
            currency: "INR",
            minValue: 18000,
            maxValue: 145000,
            unitText: "MONTH",
        },
        isRemote: false,
        directApply: false,
        applyUrl: "https://rep.wapcos.co.in"
    },
    {
        id: "JB-WAPCOS-QAQC-EXPERTS-2026-12",
        title: "Empanelment of Retired Experts – Independent QA/QC Inspection",
        description: `<p><strong>[GOVT OF INDIA PSU EMPANELMENT – WAPCOS LIMITED]</strong></p>
      <p><strong>Organization:</strong> WAPCOS Limited (Ministry of Jal Shakti, Govt. of India)</p>
      <p><strong>Advertisement No.:</strong> WAP/HR/Empt./Advt./2026-02</p>
      <p><strong>Role Overview:</strong> Empanelment of Retired Experts for Independent Quality Assurance / Quality Control (QA/QC) Inspection of WAPCOS engineering and infrastructure projects.</p>
      <p><strong>Closing Date:</strong> <strong>4 January 2027</strong></p>
      <p><strong>How to Apply:</strong> View notification details on <a href="https://www.wapcos.co.in" target="_blank" rel="noopener noreferrer">www.wapcos.co.in</a> and apply via <a href="https://rep.wapcos.co.in" target="_blank" rel="noopener noreferrer">rep.wapcos.co.in</a>.</p>`,
        datePosted: "2026-12-14",
        validThrough: "2027-01-04",
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "WAPCOS Limited (Govt. of India PSU)",
            sameAs: "https://www.wapcos.co.in",
            logo: "🏛️",
        },
        jobLocation: {
            addressLocality: "Pan India",
            addressRegion: "All India",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: false,
        applyUrl: "https://rep.wapcos.co.in"
    },
    {
        id: "JB-WAPCOS-EXPERT-DATABANK-2026",
        title: "Expert Databank 2026 – Technical & Domain Specialists Empanelment",
        description: `<p><strong>[GOVT OF INDIA PSU – CONTINUOUS EMPANELMENT]</strong></p>
      <p><strong>Organization:</strong> WAPCOS Limited (Ministry of Jal Shakti, Govt. of India)</p>
      <p><strong>Advertisement No.:</strong> EXPERT-DATABANK-2026</p>
      <p><strong>Role Overview:</strong> Continuous empanelment into the WAPCOS Expert Databank 2026 across water resources, power, infrastructure, environmental, and management specializations.</p>
      <p><strong>Closing Date:</strong> <strong>31 March 2027</strong></p>
      <p><strong>How to Apply:</strong> Register and submit your profile online at <a href="https://rep.wapcos.co.in" target="_blank" rel="noopener noreferrer">rep.wapcos.co.in</a> or <a href="https://www.wapcos.co.in" target="_blank" rel="noopener noreferrer">www.wapcos.co.in</a>.</p>`,
        datePosted: "2026-12-14",
        validThrough: "2027-03-31",
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "WAPCOS Limited (Govt. of India PSU)",
            sameAs: "https://www.wapcos.co.in",
            logo: "🏛️",
        },
        jobLocation: {
            addressLocality: "Pan India",
            addressRegion: "All India",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: false,
        applyUrl: "https://rep.wapcos.co.in"
    },

    // --- FACEBOOK JOB UPDATES (15 DEC 2026) ---
    {
        id: "JB-FB-AMTRON-2026-12",
        title: "DevOps, Cloud, Network & Trainee Software Engineer (5 Posts)",
        description: `<p><strong>[GOVT OF ASSAM UNDERTAKING - WALK-IN INTERVIEW]</strong></p>
      <p><strong>Organization:</strong> Assam Electronics Development Corporation Ltd. (AMTRON)</p>
      <p><strong>Location:</strong> Industrial Estate, Bamunimaidan, Guwahati-781021, Assam</p>
      <p><strong>Advt. No.:</strong> AEDC/HRD/ADV/661(A), Dtd: 08.12.2026</p>
      <p><strong>Open Positions (Contractual):</strong></p>
      <ul>
        <li>DevOps &amp; Cloud Specialist (1 post)</li>
        <li>Storage &amp; DR Expert (1 post)</li>
        <li>Network &amp; Security Expert / Specialist (1 post)</li>
        <li>Trainee Software Engineer (2 posts)</li>
      </ul>
      <p><strong>Important Dates &amp; Instructions:</strong></p>
      <ul>
        <li><strong>Pre-Registration Last Date:</strong> 31.12.2026 at <a href="https://recruitment.amtron.in" target="_blank" rel="noopener noreferrer">recruitment.amtron.in</a></li>
        <li><strong>Walk-In Interview Date:</strong> 05.01.2027 at Guwahati (reporting time &amp; venue notified on website).</li>
        <li>Bring registration acknowledgement, CV, original certificates, and one set of self-attested copies.</li>
      </ul>`,
        datePosted: "2026-12-15",
        validThrough: "2026-12-31",
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "AMTRON (Assam Electronics Development Corp. Ltd.)",
            sameAs: "https://recruitment.amtron.in",
            logo: "💻",
        },
        jobLocation: {
            addressLocality: "Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: false,
        applyUrl: "https://recruitment.amtron.in"
    },
    {
        id: "JB-FB-AITEC-2026-12",
        title: "Contract Management Specialist (CMS)",
        description: `<p><strong>[GOVT OF ASSAM AUTONOMOUS BODY]</strong></p>
      <p><strong>Organization:</strong> Assam Information Technology, Electronic &amp; Communication and Citizen Service Delivery Society (AITEC &amp; CSD Society)</p>
      <p><strong>Location:</strong> Dispur, Guwahati-781006, Assam</p>
      <p><strong>Reference:</strong> DIPR/DF/AT/1324/13-Dec-26</p>
      <p><strong>Details:</strong> 1 post (purely contractual under AGSDP). Full eligibility, salary, and Terms of Reference (ToR) are available on <a href="https://aiteccsds.assam.gov.in" target="_blank" rel="noopener noreferrer">aiteccsds.assam.gov.in</a>.</p>
      <p><strong>How to Apply:</strong> Apply in prescribed format via email only as instructed on the official website by <strong>4th January 2027</strong>.</p>`,
        datePosted: "2026-12-15",
        validThrough: "2027-01-04",
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "AITEC & CSD Society (Govt. of Assam)",
            sameAs: "https://aiteccsds.assam.gov.in",
            logo: "🏛️",
        },
        jobLocation: {
            addressLocality: "Dispur, Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: false,
        applyUrl: "https://aiteccsds.assam.gov.in"
    },
    {
        id: "JB-FB-BEL-2026-12",
        title: "Trainee Engineer-I & Trainee Officer-I (155 Posts)",
        description: `<p><strong>[PSU RECRUITMENT - WALK-IN SELECTION]</strong></p>
      <p><strong>Company:</strong> Bharat Electronics Limited (BEL)</p>
      <p><strong>Vacancies (Temporary):</strong></p>
      <ul>
        <li><strong>Engineering:</strong> Electronics (110), Mechanical (32), Computer Science (2), Electrical (2) — Anywhere in India (J&amp;K, Shillong, Port Blair, Leh Ladakh, Kolkata, Delhi-NCR, etc.)</li>
        <li><strong>Officers:</strong> Finance (5), HR (2), Hindi (1), MSW (1) — Delhi-NCR only</li>
      </ul>
      <p><strong>Eligibility:</strong> 4-year B.E./B.Tech./B.Sc. Engineering for Engineering roles; MBA Finance / MBA HR / MA Hindi / MSW for Officer roles. Upper age limit: 28 years as on 01.12.2026 (UR/EWS).</p>
      <p><strong>Walk-In Selection:</strong> Pre-Registered Walk-In Selection on <strong>27.12.2026</strong>. Visit the Careers section on <a href="https://www.bel-india.in" target="_blank" rel="noopener noreferrer">www.bel-india.in</a>.</p>`,
        datePosted: "2026-12-15",
        validThrough: "2026-12-27",
        employmentType: "TEMPORARY",
        hiringOrganization: {
            name: "Bharat Electronics Limited (BEL)",
            sameAs: "https://www.bel-india.in",
            logo: "🛰️",
        },
        jobLocation: {
            addressLocality: "Pan India (Shillong, Kolkata, Delhi-NCR)",
            addressRegion: "All India",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: false,
        applyUrl: "https://www.bel-india.in"
    },
    {
        id: "JB-FB-RGU-2026-12",
        title: "Research Associate-III (DHR-Funded Technical Resource Centre)",
        description: `<p><strong>[UNIVERSITY RESEARCH POSITION]</strong></p>
      <p><strong>Institution:</strong> The Assam Royal Global University</p>
      <p><strong>Location:</strong> Guwahati, Assam</p>
      <p><strong>Posts:</strong> 1 Post (DHR-funded Technical Resource Centre)</p>
      <p><strong>Remuneration:</strong> ₹67,000 + ₹13,400 HRA per month</p>
      <p><strong>Eligibility:</strong> Postgraduate degree with 3 years research experience and at least one SCI paper, OR Ph.D. in Biotechnology, Public Health, Life Sciences, Pharmacy, or allied fields. Desirable: experience in systematic reviews and meta-analyses. Age limit: 35 years.</p>
      <p><strong>Important Dates:</strong> Last date to apply: 16 December 2026 | Interview: 18 December 2026.</p>
      <p><strong>Contact:</strong> Dr. Rupesh Kumar (PI) at <a href="mailto:rkumar@rgu.ac">rkumar@rgu.ac</a></p>`,
        datePosted: "2026-12-15",
        validThrough: "2026-12-16",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "The Assam Royal Global University",
            sameAs: "https://www.rgu.ac",
            logo: "🎓",
        },
        jobLocation: {
            addressLocality: "Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        baseSalary: {
            currency: "INR",
            minValue: 67000,
            maxValue: 80400,
            unitText: "MONTH",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:rkumar@rgu.ac"
    },
    {
        id: "JB-FB-NECHRI-2026-12",
        title: "General Surgeon (MS/DNB) & Receptionist (Female)",
        description: `<p><strong>[HEALTHCARE RECRUITMENT]</strong></p>
      <p><strong>Organization:</strong> North East Cancer Hospital and Research Institute</p>
      <p><strong>Location:</strong> 11th Mile, Jorabat, Guwahati-23, Assam</p>
      <p><strong>Open Roles:</strong></p>
      <ul>
        <li><strong>General Surgeon (1 No.):</strong> Qualification MS / DNB (experienced preferred)</li>
        <li><strong>Receptionist (Female):</strong> Minimum Graduate (experienced preferred)</li>
      </ul>
      <p><strong>Salary:</strong> As per norms (Immediate recruitment).</p>
      <p><strong>How to Apply:</strong> Email <a href="mailto:nechrighy@gmail.com">nechrighy@gmail.com</a> or call <strong>+91 9864070411</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "North East Cancer Hospital & Research Institute",
            logo: "🏥",
        },
        jobLocation: {
            addressLocality: "Jorabat, Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:nechrighy@gmail.com"
    },
    {
        id: "JB-FB-APOLLO-UPCOMING-2026-12",
        title: "Centre Manager, Nursing Staff, Technicians, Marketing & Front Office (13 Posts)",
        description: `<p><strong>[UPCOMING HOSPITAL / CLINIC LAUNCH - GUWAHATI]</strong></p>
      <p><strong>Organization:</strong> Upcoming Apollo Clinic, Guwahati</p>
      <p><strong>Vacancies:</strong></p>
      <ul>
        <li>Centre Manager (1 post) — 5+ yrs exp in healthcare operations &amp; marketing</li>
        <li>Technicians – Lab / Radiology (1 post) — Technical qualification &amp; 4+ yrs exp</li>
        <li>Nursing Staff (2 posts) — ANM/GNM with 0–5 yrs exp</li>
        <li>Marketing Executive (2 posts) — 0–5 yrs exp</li>
        <li>Front Office Executive (2 posts) — 0–5 yrs exp</li>
        <li>Digital Marketing Executive (1 post) — 0–2 yrs exp</li>
        <li>Telecallers (2 posts) — 0–2 yrs exp</li>
        <li>Phlebotomist (1 post) — 0–2 yrs exp</li>
        <li>Accounts Executive (1 post) — 5 yrs exp with Tally</li>
      </ul>
      <p><strong>How to Apply:</strong> Send CV to <a href="mailto:drhealthcareguwahati@gmail.com">drhealthcareguwahati@gmail.com</a> or WhatsApp only at <strong>9954050268</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Apollo Clinic (Upcoming), Guwahati",
            logo: "🏥",
        },
        jobLocation: {
            addressLocality: "Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:drhealthcareguwahati@gmail.com"
    },
    {
        id: "JB-FB-APOLLO-JYOTIKUCHI-2026-12",
        title: "Receptionist, Lab Technician & GNM Nurse",
        description: `<p><strong>[URGENT HEALTHCARE HIRING]</strong></p>
      <p><strong>Organization:</strong> Apollo Clinic, Jyotikuchi, Lalganesh</p>
      <p><strong>Location:</strong> Jyotikuchi, Lalganesh, Guwahati, Assam</p>
      <p><strong>Roles &amp; Experience:</strong></p>
      <ul>
        <li><strong>Receptionist:</strong> 3 years experience in medical field</li>
        <li><strong>Lab Technician:</strong> At least 3 years experience</li>
        <li><strong>GNM Nurse:</strong> At least 1 year experience</li>
      </ul>
      <p><strong>How to Apply:</strong> Send Bio-Data to <strong>9864738130</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Apollo Clinic, Jyotikuchi",
            logo: "🩺",
        },
        jobLocation: {
            addressLocality: "Jyotikuchi, Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "tel:+919864738130"
    },
    {
        id: "JB-FB-FORCE-MOTORS-2026-12",
        title: "Dealer Sales Manager / AGM / DGM (Sales) & GM – Service",
        description: `<p><strong>[AUTOMOTIVE LEADERSHIP ROLES]</strong></p>
      <p><strong>Company:</strong> Force Motors Dealership</p>
      <p><strong>Openings:</strong></p>
      <ul>
        <li><strong>Dealer Sales Manager / AGM / DGM (Sales):</strong> Graduate with 10+ years in automobile sales (commercial vehicles preferred), experience leading a team of 15–20, good knowledge of MS Office &amp; CRM.</li>
        <li><strong>General Manager – Service:</strong> Relevant automobile industry experience and proven leadership skills.</li>
      </ul>
      <p><strong>How to Apply:</strong> Send CV to <a href="mailto:hr.sohaniforce@gmail.com">hr.sohaniforce@gmail.com</a> or contact <strong>99540 49176</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Force Motors Dealership",
            logo: "🚙",
        },
        jobLocation: {
            addressLocality: "Guwahati / Assam",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:hr.sohaniforce@gmail.com"
    },
    {
        id: "JB-FB-ARKWELL-2026-12",
        title: "Area Sales Manager – Assam",
        description: `<p><strong>Company:</strong> Arkwell Pipe Fitting</p>
      <p><strong>Location:</strong> Across Assam</p>
      <p><strong>Eligibility:</strong> Graduate (any stream), 1–3 years sales experience (pipe fittings / building materials preferred), good communication &amp; interpersonal skills, willing to travel across Assam.</p>
      <p><strong>Website:</strong> <a href="https://www.arkwellpipefitting.com" target="_blank" rel="noopener noreferrer">www.arkwellpipefitting.com</a> | <strong>Contact:</strong> 7069167855</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Arkwell Pipe Fitting",
            sameAs: "https://www.arkwellpipefitting.com",
            logo: "🔧",
        },
        jobLocation: {
            addressLocality: "Across Assam",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: false,
        applyUrl: "https://www.arkwellpipefitting.com"
    },
    {
        id: "JB-FB-PEWS-2026-12",
        title: "Marketing Executive cum Admission Coordinator",
        description: `<p><strong>Organization:</strong> PEWS Group of Institutions (Amgaon, Bonda, Guwahati-26)</p>
      <p><strong>Locations:</strong> Tura, Shillong, Itanagar, Imphal, Jorhat, Barpeta</p>
      <p><strong>Eligibility:</strong> Any graduate with good communication skills (preferably experienced). Must have own easy and accessible space to set up an office for counselling.</p>
      <p><strong>Contact:</strong> Call <strong>8811099994</strong> / <strong>8811183573</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "PEWS Group of Institutions",
            logo: "🎓",
        },
        jobLocation: {
            addressLocality: "Tura, Shillong, Itanagar, Imphal, Jorhat, Barpeta",
            addressRegion: "North East India",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "tel:+918811099994"
    },
    {
        id: "JB-FB-IAS-BONGAIGAON-2026-12",
        title: "Teaching Faculty (Hindi TGT/PGT, Maths TGT, Physics PGT)",
        description: `<p><strong>School:</strong> International Academy of Scholars</p>
      <p><strong>Location:</strong> Bongaigaon, Assam</p>
      <p><strong>Open Positions:</strong></p>
      <ul>
        <li>Hindi – TGT / PGT (1 post)</li>
        <li>Mathematics – TGT (1 post)</li>
        <li>Physics – PGT (1 post)</li>
      </ul>
      <p><strong>Salary:</strong> Negotiable</p>
      <p><strong>How to Apply:</strong> Submit CV to <a href="mailto:principaliasbng@gmail.com">principaliasbng@gmail.com</a>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "International Academy of Scholars",
            logo: "📚",
        },
        jobLocation: {
            addressLocality: "Bongaigaon",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:principaliasbng@gmail.com"
    },
    {
        id: "JB-FB-TINSUKIA-SCHOOL-2026-12",
        title: "Subject Teachers (English, Hindi, Maths, Science, Social Science & Accountancy)",
        description: `<p><strong>Organization:</strong> English Medium School, Tinsukia</p>
      <p><strong>Location:</strong> Tinsukia, Assam</p>
      <p><strong>Subjects:</strong> English, Hindi, Mathematics, Science, Social Science &amp; Accountancy</p>
      <p><strong>Gross Salary:</strong> ₹14,000 / ₹16,000 / ₹18,000 per month (based on qualification &amp; experience)</p>
      <p><strong>Eligibility:</strong> Qualified and experienced teachers.</p>
      <p><strong>How to Apply:</strong> Apply via WhatsApp only at <strong>7663943889</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "English Medium School, Tinsukia",
            logo: "🏫",
        },
        jobLocation: {
            addressLocality: "Tinsukia",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        baseSalary: {
            currency: "INR",
            minValue: 14000,
            maxValue: 18000,
            unitText: "MONTH",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "https://wa.me/917663943889"
    },
    {
        id: "JB-FB-NE-HERITAGE-2026-12",
        title: "Hospitality Staff (Housekeeping, F&B Room Service & Cook)",
        description: `<p><strong>Organization:</strong> NE Heritage Residency</p>
      <p><strong>Location:</strong> Paltan Bazar, Guwahati, Assam</p>
      <p><strong>Roles (Minimum 1 Year Experience Each):</strong></p>
      <ul>
        <li>Housekeeping</li>
        <li>F&amp;B Cum Room Service</li>
        <li>Dishwasher / Utility Chef / Cook (Indian &amp; Chinese)</li>
      </ul>
      <p><strong>Contact:</strong> Email <a href="mailto:neheritageresidency@gmail.com">neheritageresidency@gmail.com</a> or call <strong>+91 7099977944</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "NE Heritage Residency",
            logo: "🏨",
        },
        jobLocation: {
            addressLocality: "Paltan Bazar, Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:neheritageresidency@gmail.com"
    },
    {
        id: "JB-FB-REAL-ESTATE-BDM-2026-12",
        title: "Business Development Manager – Real Estate",
        description: `<p><strong>Company:</strong> Guwahati-Based Real Estate Company</p>
      <p><strong>Location:</strong> Guwahati, Assam</p>
      <p><strong>Eligibility:</strong> At least 10 years of experience in lead generation and selling residential flats.</p>
      <p><strong>How to Apply:</strong> Mail CV to <a href="mailto:discoveryvilla2020@rediffmail.com">discoveryvilla2020@rediffmail.com</a>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Discovery Villa / Guwahati Real Estate",
            logo: "🏢",
        },
        jobLocation: {
            addressLocality: "Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:discoveryvilla2020@rediffmail.com"
    },
    {
        id: "JB-FB-LOTUS-TRADERS-2026-12",
        title: "Sales Executives (Machinery & Construction Equipment)",
        description: `<p><strong>Company:</strong> Lotus Traders</p>
      <p><strong>Location:</strong> Guwahati, Assam</p>
      <p><strong>Eligibility:</strong> Experienced Sales Executives; proven sales experience in machinery or construction equipment preferred.</p>
      <p><strong>How to Apply:</strong> Send resume to <a href="mailto:lotustraders123@gmail.com">lotustraders123@gmail.com</a> or WhatsApp/Call <strong>7099077035</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Lotus Traders",
            logo: "🚜",
        },
        jobLocation: {
            addressLocality: "Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:lotustraders123@gmail.com"
    },
    {
        id: "JB-FB-AGRO-MARKETING-2026-12",
        title: "Agro-Chemical Marketing Executive (Agriculture Graduates)",
        description: `<p><strong>Locations:</strong> Jorhat, Sivasagar, Makum, Sonari, Doom Dooma, Golaghat (Assam)</p>
      <p><strong>Eligibility:</strong> B.Sc. Agriculture (with 3+ years experience) or M.Sc. Agriculture.</p>
      <p><strong>How to Apply:</strong> Send CV to <a href="mailto:gassin.cv@gmail.com">gassin.cv@gmail.com</a> or contact <strong>8961753840</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Agro-Chemical Marketing (Assam)",
            logo: "🌱",
        },
        jobLocation: {
            addressLocality: "Jorhat, Sivasagar, Golaghat",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:gassin.cv@gmail.com"
    },
    {
        id: "JB-FB-CIVIL-GHY-2026-12",
        title: "Civil Engineer (Buildings – AutoCAD)",
        description: `<p><strong>Company:</strong> Construction Company based in Guwahati</p>
      <p><strong>Location:</strong> Guwahati, Assam</p>
      <p><strong>Eligibility:</strong> Must know AutoCAD and have 5 years of experience in building construction.</p>
      <p><strong>Contact:</strong> Call <strong>9085006000</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Guwahati Construction Co.",
            logo: "🏗️",
        },
        jobLocation: {
            addressLocality: "Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "tel:+919085006000"
    },
    {
        id: "JB-FB-CIVIL-TURA-2026-12",
        title: "Civil Engineers (2 Posts)",
        description: `<p><strong>Location:</strong> Tura, Meghalaya</p>
      <p><strong>Vacancies:</strong> 2 Posts</p>
      <p><strong>Eligibility:</strong> 3–5 years of relevant work experience in civil engineering.</p>
      <p><strong>Contact:</strong> Call <strong>7005174705</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Tura Civil Engineering Project",
            logo: "🏗️",
        },
        jobLocation: {
            addressLocality: "Tura",
            addressRegion: "Meghalaya",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "tel:+917005174705"
    },
    {
        id: "JB-FB-BORJHAR-TALLY-2026-12",
        title: "Accounts / Tally Executive (Fresher or Experienced)",
        description: `<p><strong>Location:</strong> Near SOS Road, Borjhar, Kamrup, Assam</p>
      <p><strong>Eligibility:</strong> Male or female candidates (experienced or fresher) with Accounts / Tally knowledge.</p>
      <p><strong>How to Apply:</strong> Send resume to <a href="mailto:milltd47@gmail.com">milltd47@gmail.com</a> or contact <strong>+91-8473894751</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Borjhar Commercial Firm",
            logo: "📊",
        },
        jobLocation: {
            addressLocality: "Borjhar, Kamrup",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:milltd47@gmail.com"
    },
    {
        id: "JB-FB-COMPUTER-TEACHER-2026-12",
        title: "Computer Teacher (DTP, TallyERP9, C++, Java)",
        description: `<p><strong>Organization:</strong> Guwahati-Based Institute</p>
      <p><strong>Location:</strong> Guwahati, Assam</p>
      <p><strong>Eligibility:</strong> Sound knowledge of DTP, TallyERP9, C++, and Java.</p>
      <p><strong>Contact:</strong> Call <strong>9864598734</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Guwahati Computer Institute",
            logo: "🖥️",
        },
        jobLocation: {
            addressLocality: "Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "tel:+919864598734"
    },
    {
        id: "JB-FB-NGO-TI-2026-12",
        title: "Project Manager & M&E Cum Accountant (Targeted Intervention Project)",
        description: `<p><strong>[PUBLIC HEALTH NGO RECRUITMENT]</strong></p>
      <p><strong>Openings:</strong></p>
      <ul>
        <li><strong>Project Manager (1 post):</strong> Post Graduate with 2–3 years experience in Public Health (preferably HIV/AIDS project).</li>
        <li><strong>M&amp;E Cum Accountant (1 post):</strong> Post Graduate in Commerce with knowledge of Excel &amp; Tally and minimum 1 year experience in Public Health (preferably HIV/AIDS project).</li>
      </ul>
      <p><strong>Salary:</strong> As per NACO guidelines.</p>
      <p><strong>How to Apply:</strong> Mail CV to <a href="mailto:vhaofassam2@gmail.com">vhaofassam2@gmail.com</a> by <strong>20 December 2026</strong>.</p>`,
        datePosted: "2026-12-15",
        validThrough: "2026-12-20",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Voluntary Health NGO (Assam TI Project)",
            logo: "🤝",
        },
        jobLocation: {
            addressLocality: "Guwahati / Assam",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "mailto:vhaofassam2@gmail.com"
    },
    {
        id: "JB-FB-OFFICE-ASST-2026-12",
        title: "Office Assistant (PGDCA)",
        description: `<p><strong>Organization:</strong> Automotive / Commercial Dealership</p>
      <p><strong>Eligibility:</strong> PGDCA qualification required.</p>
      <p><strong>Contact:</strong> Call <strong>9706076994</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Assam Dealership",
            logo: "📋",
        },
        jobLocation: {
            addressLocality: "Guwahati / Assam",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "tel:+919706076994"
    },
    {
        id: "JB-FB-PETSHOP-SALES-2026-12",
        title: "Salesman / Salesgirl (Pet Shop & Veterinary Clinic)",
        description: `<p><strong>Locations:</strong> Maligaon 3 No. Gate &amp; Dispur Lastgate, Guwahati, Assam</p>
      <p><strong>Role:</strong> Salesman / Salesgirl at Pet Shop &amp; Veterinary Clinic.</p>
      <p><strong>Contact:</strong> Phone <strong>9864064417</strong>.</p>`,
        datePosted: "2026-12-15",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Pet Shop & Veterinary Clinic, Guwahati",
            logo: "🐾",
        },
        jobLocation: {
            addressLocality: "Maligaon & Dispur, Guwahati",
            addressRegion: "Assam",
            addressCountry: "India",
        },
        isRemote: false,
        directApply: true,
        applyUrl: "tel:+919864064417"
    },

    // --- EXISTING CURATED JOBS ---
    {
        id: "JB-MICRO1-GROWTH-EQUITY",
        title: "Growth Equity & Venture Financial Modeling Expert",
        description: `<p><strong>Job Summary:</strong></p>
      <p>Join our customer’s team as a Financial Modeling Expert and shape the future of AI-driven financial analysis. In this high-impact, part-time role, you will leverage deep transaction experience to design institutional-grade financial modeling tasks that train cutting-edge AI systems for one of the world’s largest companies.</p>
      <p><strong>Key Responsibilities:</strong></p>
      <ul>
        <li>Design and develop institutional-quality financial modeling tasks based on real-world investment banking and private equity scenarios.</li>
        <li>Create comprehensive prompts and execution plans, challenging AI systems to build financial models from scratch rather than templates.</li>
        <li>Develop gold-standard reference models and objective evaluation rubrics to assess AI-generated outputs for accuracy, structure, and sound financial logic.</li>
        <li>Build and review advanced transaction-oriented models, including integrated 3-statement models, DCFs (including WACC and sensitivity analysis), LBOs, M&A models, and growth equity frameworks.</li>
        <li>Construct tasks that span specialized deal types such as recapitalizations, carve-outs, and bespoke structures.</li>
        <li>Lead and document in-depth diligence analyses, including unit economics, cohort analysis, and margin driver assessment.</li>
      </ul>
      <p><strong>Required Skills:</strong></p>
      <ul>
        <li>At least 5 years of recent, hands-on experience in investment banking, private equity, growth equity, hedge funds, Growth Venture Capital or similar corporate development roles.</li>
        <li>Demonstrated expertise in independently building complex financial models from scratch—no templates.</li>
        <li>Mastery of integrated 3-statement modeling, DCFs, LBOs, and advanced transaction modeling.</li>
      </ul>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "Micro1",
            sameAs: "https://www.micro1.ai/",
            logo: "https://cdn.prod.website-files.com/657788ba883ef0fa3b48fcc1/65805562d980f83dbedcc876_micro1-logo.svg",
        },
        jobLocation: {
            addressLocality: "Remote",
            addressRegion: "US, UK, Canada",
            addressCountry: "Remote",
        },
        isRemote: true,
        directApply: false,
        applyUrl: "https://jobs.micro1.ai/post/32e0a894-3f5f-45c1-9ed3-e5fe11001f5e?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral"
    },
    {
        id: "JB-MICRO1-STRIDE",
        title: "Game Developer (Stride – Xenko)",
        description: `<p><strong>Job Summary:</strong></p>
      <p>Join our customer's innovative team as a Game Developer (Stride – Xenko), driving the creation of compelling 2D and 3D gaming experiences. You will leverage the power of Stride (formerly Xenko) and C# to deliver cutting-edge, cross-platform games with high visual fidelity. Work within a flexible, data-driven architecture while collaborating across the development cycle to bring imaginative ideas to life for desktop and console audiences.</p>
      <p><strong>Key Responsibilities:</strong></p>
      <ul>
        <li>Design, develop, and implement cross-platform 2D and 3D games utilizing Stride/Xenko technology and C#.</li>
        <li>Leverage Stride’s real-time rendering capabilities to create visually polished and responsive gaming experiences.</li>
        <li>Collaborate with artists, designers, and other developers to translate creative concepts into robust, playable products.</li>
        <li>Architect flexible and data-driven game frameworks to maximize scalability and ease of content iteration.</li>
        <li>Debug, optimize, and profile code to ensure top performance across various desktop and console platforms.</li>
      </ul>
      <p><strong>Required Skills:</strong></p>
      <ul>
        <li>Proven hands-on experience developing games using Stride (Xenko) and C#.</li>
        <li>Strong understanding of real-time rendering, lighting, and graphics pipelines.</li>
        <li>Demonstrated ability to build games for both 2D and 3D environments.</li>
        <li>Experience creating modular, data-driven architectures within game projects.</li>
      </ul>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "Micro1",
            sameAs: "https://www.micro1.ai/",
            logo: "https://cdn.prod.website-files.com/657788ba883ef0fa3b48fcc1/65805562d980f83dbedcc876_micro1-logo.svg",
        },
        jobLocation: {
            addressLocality: "Remote",
            addressRegion: "",
            addressCountry: "Remote",
        },
        isRemote: true,
        directApply: false,
        applyUrl: "https://jobs.micro1.ai/post/21da4a68-3e5d-4e25-ab23-bd2d97ebfb3c?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral"
    },
    {
        id: "JB-MICRO1-DEVOPS",
        title: "DevOps Engineer",
        description: `<p><strong>Job Summary:</strong></p>
      <p>Join our team as a DevOps Engineer and play a pivotal role in shaping scalable, resilient infrastructure. You will drive the automation and optimization of CI/CD pipelines, leveraging cutting-edge technologies and cloud platforms. If you thrive in a dynamic environment and have a passion for enabling innovation while ensuring operational excellence, we want to hear from you.</p>
      <p><strong>Key Responsibilities:</strong></p>
      <ul>
        <li>Design, implement, and maintain CI/CD pipelines using tools such as Jenkins, GitHub Actions, and Terraform.</li>
        <li>Build, deploy, and manage containerized applications with Docker and Kubernetes in cloud-native environments (AWS/GCP).</li>
        <li>Collaborate closely with developers, architects, and stakeholders to improve infrastructure reliability, scalability, and performance.</li>
        <li>Automate infrastructure provisioning, configuration, and monitoring to support continuous delivery.</li>
      </ul>
      <p><strong>Required Skills:</strong></p>
      <ul>
        <li>5+ years of hands-on experience in DevOps or related engineering roles.</li>
        <li>Expertise in Docker, Kubernetes, AWS, and related container/cloud technologies.</li>
        <li>Strong proficiency with DevOps automation tools (Terraform, GitHub, GitHub Actions) and version control systems.</li>
      </ul>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Micro1",
            sameAs: "https://www.micro1.ai/",
            logo: "https://cdn.prod.website-files.com/657788ba883ef0fa3b48fcc1/65805562d980f83dbedcc876_micro1-logo.svg",
        },
        jobLocation: {
            addressLocality: "Remote",
            addressRegion: "",
            addressCountry: "Remote",
        },
        baseSalary: {
            currency: "USD",
            minValue: 140000,
            maxValue: 180000,
            unitText: "YEAR",
        },
        isRemote: true,
        directApply: false,
        applyUrl: "https://jobs.micro1.ai/post/74534037-107d-4fdb-a1a1-502a2a123dcc?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral"
    },
    {
        id: "JB-MICRO1-DIGITAL",
        title: "Digital Content Editor (Olive Video Editor)",
        description: `<p><strong>Job Summary:</strong></p>
      <p>Join our customer's team as a Digital Content Editor specializing in Olive Video Editor, where your expertise in node-based editing and creative storytelling will help shape dynamic digital content. You will collaborate remotely with creative professionals to deliver polished video productions while optimizing lightweight workflows and ensuring top-tier quality across all media projects.</p>
      <p><strong>Key Responsibilities:</strong></p>
      <ul>
        <li>Edit and assemble high-quality video content using Olive Video Editor, ensuring seamless transitions and precise keyframing.</li>
        <li>Leverage node-based workflows for advanced editing, effects layering, and creative compositing.</li>
        <li>Implement transitions, effects, and audio enhancements for polished, professional results.</li>
        <li>Manage media assets efficiently, maintaining organized project files for streamlined production.</li>
      </ul>
      <p><strong>Required Skills:</strong></p>
      <ul>
        <li>Proven expertise in Olive Video Editor, especially with node-based editing, keyframing, and effects management.</li>
        <li>Strong understanding of transitions, layered effects, and digital storytelling techniques.</li>
        <li>Demonstrated ability to manage and organize media in lightweight, remote production environments.</li>
      </ul>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "Micro1",
            sameAs: "https://www.micro1.ai/",
            logo: "https://cdn.prod.website-files.com/657788ba883ef0fa3b48fcc1/65805562d980f83dbedcc876_micro1-logo.svg",
        },
        jobLocation: {
            addressLocality: "Remote",
            addressRegion: "",
            addressCountry: "Remote",
        },
        isRemote: true,
        directApply: false,
        applyUrl: "https://jobs.micro1.ai/post/2fa85783-5a94-463e-8487-4d207b502304?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral"
    },
    {
        id: "JB-MICRO1-GODOT",
        title: "Godot Game Engine Expert",
        description: `<p><strong>Job Summary:</strong></p>
      <p>Join our customer's team as a Godot Game Engine expert, where you will have the opportunity to work on cutting-edge interactive experiences in a dynamic and collaborative environment. You will leverage your deep knowledge of Godot to drive the technical direction of game projects, ensuring robust architecture and seamless gameplay. This position is ideal for professionals passionate about creating high-quality games and excelling in both communication and technical domains.</p>
      <p><strong>Key Responsibilities:</strong></p>
      <ul>
        <li>Design, implement, and optimize gameplay systems and features using the Godot Game Engine.</li>
        <li>Collaborate closely with designers, artists, and other developers to deliver polished and engaging player experiences.</li>
        <li>Architect and maintain clean, scalable, and well-documented codebases.</li>
        <li>Troubleshoot and resolve complex technical issues throughout the development lifecycle.</li>
        <li>Contribute to the evaluation and selection of technical solutions and tools related to the Godot ecosystem.</li>
        <li>Mentor and support team members in best practices, Godot workflows, and robust coding standards.</li>
        <li>Participate actively in sprint planning, code reviews, and quality assurance processes.</li>
      </ul>
      <p><strong>Required Skills and Qualifications:</strong></p>
      <ul>
        <li>Deep expertise with the Godot Game Engine (GDScript, C#, or VisualScript).</li>
        <li>Proven track record of shipping commercial or high-quality independent titles using Godot.</li>
        <li>Strong understanding of 2D/3D game development pipelines, asset integration, and performance optimization.</li>
        <li>Ability to communicate complex technical concepts clearly in both written and verbal form.</li>
        <li>Experience collaborating in a remote, distributed team environment.</li>
        <li>Solid problem-solving abilities and passion for learning new technologies.</li>
        <li>Demonstrated ability to produce clean, maintainable, and efficient code.</li>
      </ul>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "Micro1",
            sameAs: "https://www.micro1.ai/",
            logo: "https://cdn.prod.website-files.com/657788ba883ef0fa3b48fcc1/65805562d980f83dbedcc876_micro1-logo.svg",
        },
        jobLocation: {
            addressLocality: "Remote",
            addressRegion: "",
            addressCountry: "Remote",
        },
        isRemote: true,
        directApply: false,
        applyUrl: "https://jobs.micro1.ai/post/cdd76757-0960-4f20-91a9-4398fab9648d?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral"
    },
    {
        id: "JB-MICRO1-AUTOCAD",
        title: "AutoCAD Expert",
        description: `<p><strong>Job Summary:</strong></p>
      <p>Join our customer's team as an AutoCAD Expert and play a pivotal role in transforming design visions into reality. You will use your mastery of AutoCAD to develop innovative solutions, collaborate on diverse projects, and drive excellence in drafting and design documentation. If you have a keen eye for detail and a passion for clear communication, this is the perfect opportunity to make a significant impact.</p>
      <p><strong>Key Responsibilities:</strong></p>
      <ul>
        <li>Create, modify, and optimize detailed AutoCAD drawings for a variety of projects.</li>
        <li>Collaborate with multidisciplinary teams to understand project requirements and deliver precise technical documentation.</li>
        <li>Interpret architectural and engineering sketches, notes, and specifications to produce accurate CAD outputs.</li>
        <li>Maintain version control and ensure all drawings adhere to project standards and quality benchmarks.</li>
        <li>Identify and resolve potential design conflicts or discrepancies efficiently.</li>
        <li>Participate in project reviews, offering constructive feedback and suggestions for improvement.</li>
        <li>Document processes and update relevant stakeholders via clear, professional written and verbal communication.</li>
      </ul>
      <p><strong>Required Skills and Qualifications:</strong></p>
      <ul>
        <li>Expert-level proficiency in AutoCAD, with a portfolio demonstrating complex drafting and design work.</li>
        <li>Exceptional written and verbal communication skills, ensuring clarity within a remote work environment.</li>
        <li>Strong attention to detail and commitment to producing high-quality deliverables.</li>
        <li>Proven ability to manage multiple tasks and meet deadlines independently.</li>
        <li>Solid understanding of architectural and engineering terminology and standards.</li>
        <li>Experience collaborating with diverse teams and adapting to dynamic project needs.</li>
        <li>A proactive and solution-oriented approach to technical challenges.</li>
      </ul>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "Micro1",
            sameAs: "https://www.micro1.ai/",
            logo: "https://cdn.prod.website-files.com/657788ba883ef0fa3b48fcc1/65805562d980f83dbedcc876_micro1-logo.svg",
        },
        jobLocation: {
            addressLocality: "Remote",
            addressRegion: "",
            addressCountry: "Remote",
        },
        isRemote: true,
        directApply: false,
        applyUrl: "https://jobs.micro1.ai/post/70f19c7e-f056-4f8d-8b18-b611aaca0f40?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral"
    },
    {
        id: "JB-MICRO1",
        title: "M&A Financial Strategy Expert",
        description: `<p><strong>Job Summary:</strong></p>
      <p>Join our customer's team as a M&A Financial Strategy Expert, where you will provide critical financial modeling and strategic analysis to drive key decisions on mergers, acquisitions, and related initiatives. This role offers the opportunity to have a significant impact on high-stakes deals, leveraging your expertise in valuation, transaction structuring, and financial insight in a dynamic, fully remote environment.</p>
      <p><strong>Key Responsibilities:</strong></p>
      <ul>
        <li>Develop and evaluate sophisticated M&A models, including merger models and accretion/dilution analyses, to support deal structuring and scenario planning.</li>
        <li>Perform comprehensive valuation analysis using DCF, trading comparables, and precedent transactions to inform negotiation strategies and investment decisions.</li>
        <li>Analyze strategic transactions such as acquisitions, divestitures, and carve-outs, assessing financial and operational outcomes.</li>
        <li>Review and challenge key deal assumptions, quantifying synergies, risks, and value drivers to strengthen transaction cases.</li>
        <li>Build integrated operating models and conduct detailed transaction-related financial analysis for optimal decision-making.</li>
        <li>Lead or support financial due diligence by dissecting business performance, operating metrics, and cost structures.</li>
        <li>Present clear, actionable recommendations and findings through high-quality written summaries and presentations for senior stakeholders.</li>
      </ul>
      <p><strong>Required Skills and Qualifications:</strong></p>
      <ul>
        <li>Minimum of 3 years in investment banking, M&A advisory, corporate development, or similar transaction-heavy finance roles.</li>
        <li>Deep expertise in merger modeling, advanced valuation methods, and financial statement analysis.</li>
        <li>Proven experience evaluating acquisitions, strategic transactions, or other complex financial initiatives.</li>
        <li>Strong ability to synthesize financial mechanics with broader strategic imperatives.</li>
        <li>Exceptional Excel modeling and analytical problem-solving capabilities.</li>
        <li>Outstanding written and verbal communication skills, with a focus on clarity and impact in high-stakes environments.</li>
        <li>Self-motivated and disciplined to consistently deliver top-tier results in a remote work setting.</li>
      </ul>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "CONTRACTOR",
        hiringOrganization: {
            name: "Micro1",
            sameAs: "https://www.micro1.ai/",
            logo: "https://cdn.prod.website-files.com/657788ba883ef0fa3b48fcc1/65805562d980f83dbedcc876_micro1-logo.svg",
        },
        jobLocation: {
            addressLocality: "Remote",
            addressRegion: "Canada, US, and Europe",
            addressCountry: "Remote",
        },
        isRemote: true,
        directApply: false,
        applyUrl: "https://jobs.micro1.ai/post/cb30bd39-d6eb-445d-949b-e885ff6d4d20?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral"
    },
    {
        id: "JB-001",
        title: "Senior Software Engineer",
        description: `<p><strong>About the Role:</strong></p>
      <p>We are seeking a talented Senior Software Engineer to join our engineering team. You will be responsible for designing and implementing scalable web applications using modern technologies.</p>
      <p><strong>Responsibilities:</strong></p>
      <ul>
        <li>Design and develop high-quality software solutions</li>
        <li>Collaborate with cross-functional teams</li>
        <li>Mentor junior developers</li>
        <li>Participate in code reviews</li>
      </ul>
      <p><strong>Requirements:</strong></p>
      <ul>
        <li>5+ years of experience in software development</li>
        <li>Proficiency in React, TypeScript, and Node.js</li>
        <li>Experience with cloud platforms (AWS, GCP)</li>
        <li>Strong problem-solving skills</li>
      </ul>`,
        datePosted: "2024-01-28",
        validThrough: "2024-03-28",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "TechCorp Inc.",
            sameAs: "https://techcorp.example.com",
            logo: "https://techcorp.example.com/logo.png",
        },
        jobLocation: {
            streetAddress: "100 Technology Drive",
            addressLocality: "San Francisco",
            addressRegion: "CA",
            postalCode: "94105",
            addressCountry: "US",
        },
        baseSalary: {
            currency: "USD",
            minValue: 150000,
            maxValue: 200000,
            unitText: "YEAR",
        },
        directApply: true,
    },
    {
        id: "JB-002",
        title: "Product Designer",
        description: `<p><strong>About the Role:</strong></p>
      <p>Join our design team as a Product Designer to create beautiful, intuitive user experiences for our digital products.</p>
      <p><strong>Responsibilities:</strong></p>
      <ul>
        <li>Create user flows, wireframes, and prototypes</li>
        <li>Conduct user research and usability testing</li>
        <li>Collaborate with product managers and engineers</li>
        <li>Maintain and evolve our design system</li>
      </ul>
      <p><strong>Requirements:</strong></p>
      <ul>
        <li>3+ years of product design experience</li>
        <li>Proficiency in Figma and prototyping tools</li>
        <li>Strong portfolio demonstrating UX/UI skills</li>
        <li>Understanding of accessibility standards</li>
      </ul>`,
        datePosted: "2024-01-25",
        validThrough: "2024-03-25",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "DesignHub Studios",
            sameAs: "https://designhub.example.com",
            logo: "https://designhub.example.com/logo.png",
        },
        jobLocation: {
            addressLocality: "New York",
            addressRegion: "NY",
            postalCode: "10001",
            addressCountry: "US",
        },
        baseSalary: {
            currency: "USD",
            minValue: 120000,
            maxValue: 160000,
            unitText: "YEAR",
        },
        directApply: true,
    },
    {
        id: "JB-003",
        title: "Remote Frontend Developer",
        description: `<p><strong>About the Role:</strong></p>
      <p>We're looking for a Frontend Developer to join our fully remote team. Build modern web applications with React and TypeScript.</p>
      <p><strong>Responsibilities:</strong></p>
      <ul>
        <li>Develop responsive web applications</li>
        <li>Optimize applications for performance</li>
        <li>Write clean, maintainable code</li>
        <li>Collaborate with backend developers</li>
      </ul>
      <p><strong>Requirements:</strong></p>
      <ul>
        <li>3+ years of frontend development experience</li>
        <li>Expert in React, TypeScript, and CSS</li>
        <li>Experience with state management libraries</li>
        <li>Excellent communication skills for remote work</li>
      </ul>`,
        datePosted: "2024-01-27",
        validThrough: "2024-03-27",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "RemoteFirst Co.",
            sameAs: "https://remotefirst.example.com",
            logo: "https://remotefirst.example.com/logo.png",
        },
        jobLocation: {
            addressLocality: "Remote",
            addressRegion: "",
            addressCountry: "US",
        },
        isRemote: true,
        baseSalary: {
            currency: "USD",
            minValue: 100000,
            maxValue: 140000,
            unitText: "YEAR",
        },
        directApply: true,
    },
    {
        id: "JB-004",
        title: "Marketing Manager",
        description: `<p><strong>About the Role:</strong></p>
      <p>Lead our marketing initiatives and drive growth for our B2B SaaS platform.</p>
      <p><strong>Responsibilities:</strong></p>
      <ul>
        <li>Develop and execute marketing strategies</li>
        <li>Manage digital marketing campaigns</li>
        <li>Analyze marketing metrics and ROI</li>
        <li>Lead a team of marketing specialists</li>
      </ul>
      <p><strong>Requirements:</strong></p>
      <ul>
        <li>5+ years of B2B marketing experience</li>
        <li>Experience with marketing automation tools</li>
        <li>Strong analytical and leadership skills</li>
        <li>MBA preferred</li>
      </ul>`,
        datePosted: "2024-01-26",
        validThrough: "2024-03-26",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "GrowthTech Solutions",
            sameAs: "https://growthtech.example.com",
            logo: "https://growthtech.example.com/logo.png",
        },
        jobLocation: {
            streetAddress: "200 Market Street",
            addressLocality: "Chicago",
            addressRegion: "IL",
            postalCode: "60601",
            addressCountry: "US",
        },
        baseSalary: {
            currency: "USD",
            minValue: 110000,
            maxValue: 150000,
            unitText: "YEAR",
        },
        directApply: true,
    },
    {
        id: "JB-005",
        title: "Data Analyst",
        description: `<p><strong>About the Role:</strong></p>
      <p>Join our analytics team to transform data into actionable insights that drive business decisions.</p>
      <p><strong>Responsibilities:</strong></p>
      <ul>
        <li>Analyze large datasets to identify trends</li>
        <li>Create dashboards and visualizations</li>
        <li>Collaborate with stakeholders on data needs</li>
        <li>Develop and maintain data pipelines</li>
      </ul>
      <p><strong>Requirements:</strong></p>
      <ul>
        <li>2+ years of data analysis experience</li>
        <li>Proficiency in SQL and Python</li>
        <li>Experience with BI tools (Tableau, Power BI)</li>
        <li>Strong statistical analysis skills</li>
      </ul>`,
        datePosted: "2024-01-29",
        validThrough: "2024-03-29",
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "DataDriven Inc.",
            sameAs: "https://datadriven.example.com",
            logo: "https://datadriven.example.com/logo.png",
        },
        jobLocation: {
            addressLocality: "Austin",
            addressRegion: "TX",
            postalCode: "78701",
            addressCountry: "US",
        },
        baseSalary: {
            currency: "USD",
            minValue: 80000,
            maxValue: 110000,
            unitText: "YEAR",
        },
        directApply: true,
    },
    {
        id: "JB-DXB-EMIRATES-01",
        title: "Customer Service & Airport Operations Agent (Walk-In Interview / Freshers)",
        description: `<p><strong>[WALK-IN INTERVIEW & AGGRESSIVE CURATION]</strong></p>
      <p><strong>Company:</strong> Emirates Airline</p>
      <p><strong>Location:</strong> Dubai International Airport (DXB), UAE</p>
      <p><strong>Experience:</strong> Zero Experience / Entry Level / Freshers Welcome</p>
      <p><strong>Overview:</strong> Emirates Airline is conducting high-volume recruitment for Customer Service & Airport Operations Agents at Dubai International Airport. Ideal for freshers and candidates seeking entry-level opportunities in Dubai's aviation sector.</p>
      <p><strong>Walk-In Interview Details:</strong></p>
      <ul>
        <li><strong>Venue:</strong> Emirates Aviation College, Academic City, Dubai, UAE</li>
        <li><strong>Timing:</strong> Mon-Wed, 9:00 AM - 2:00 PM GST</li>
        <li><strong>Bring:</strong> Updated CV, Passport Copy, 2 Passport Photographs</li>
      </ul>
      <p><strong>Benefits:</strong> Tax-free salary AED 4,500 - 7,000 / month, Free Accommodation, Discounted Flight Tickets.</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Emirates Airline",
            sameAs: "https://emiratesgroupcareers.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Emirates_logo.svg",
        },
        jobLocation: {
            addressLocality: "Dubai International Airport",
            addressRegion: "Dubai",
            addressCountry: "United Arab Emirates",
        },
        baseSalary: {
            currency: "AED",
            minValue: 4500,
            maxValue: 7000,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://emiratesgroupcareers.com"
    },
    {
        id: "JB-DXB-ALFUTTAIM-01",
        title: "Real Estate & Automotive Sales Executive (Zero Experience / High Commission)",
        description: `<p><strong>[ZERO EXPERIENCE / FRESHERS WELCOME]</strong></p>
      <p><strong>Company:</strong> Al Futtaim Group</p>
      <p><strong>Location:</strong> Dubai Festival City, UAE</p>
      <p><strong>Sector:</strong> Sales / Real Estate / Automotive</p>
      <p><strong>Overview:</strong> Al Futtaim Group is hiring motivated Sales Executives to represent premium automotive brands (Toyota, Lexus, Honda) and residential property portfolios across Dubai. Zero prior sales experience required—full paid training provided!</p>
      <p><strong>Key Responsibilities:</strong></p>
      <ul>
        <li>Engage prospective buyers at flagship showrooms and property expos.</li>
        <li>Present vehicle models, financing packages, and real estate units.</li>
        <li>Negotiate closing terms and build customer relationships.</li>
      </ul>
      <p><strong>Earnings:</strong> AED 6,000 base + uncapped monthly commissions (AED 14,000+ total potential).</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Al Futtaim Group",
            sameAs: "https://afg.careers.alcazar.com",
            logo: "https://afg.careers.alcazar.com/logo.png",
        },
        jobLocation: {
            addressLocality: "Dubai Festival City",
            addressRegion: "Dubai",
            addressCountry: "United Arab Emirates",
        },
        baseSalary: {
            currency: "AED",
            minValue: 6000,
            maxValue: 14000,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://afg.careers.alcazar.com"
    },
    {
        id: "JB-DXB-SOBHA-01",
        title: "Graduate Site Civil Engineer (Zero Experience Trainee)",
        description: `<p><strong>[ZERO EXPERIENCE / GRADUATE ENGINEER TRAINEE]</strong></p>
      <p><strong>Company:</strong> Sobha Realty</p>
      <p><strong>Location:</strong> Sobha Hartland, Meydan, Dubai, UAE</p>
      <p><strong>Sector:</strong> Construction Engineering / Real Estate Development</p>
      <p><strong>Overview:</strong> Sobha Realty is launching its 2026 Graduate Engineer Trainee program for Civil Engineering freshers. Work directly under senior project managers on iconic luxury high-rise residential towers in Dubai.</p>
      <p><strong>Requirements:</strong> Bachelor's Degree in Civil Engineering (Graduated 2024-2026). Zero experience required.</p>
      <p><strong>Package:</strong> AED 7,000 - 10,000 / month + Accommodation & Transportation Provided.</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Sobha Realty",
            sameAs: "https://careers.sobharealty.com",
            logo: "https://careers.sobharealty.com/logo.png",
        },
        jobLocation: {
            addressLocality: "Sobha Hartland, Meydan",
            addressRegion: "Dubai",
            addressCountry: "United Arab Emirates",
        },
        baseSalary: {
            currency: "AED",
            minValue: 7000,
            maxValue: 10000,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://careers.sobharealty.com"
    },
    {
        id: "JB-DXB-DAMAC-01",
        title: "Property Consultant & Real Estate Agent (Walk-In Interview)",
        description: `<p><strong>[WALK-IN INTERVIEW - HIGH VOLUME HIRING]</strong></p>
      <p><strong>Company:</strong> DAMAC Properties</p>
      <p><strong>Location:</strong> Barsha Heights / Dubai Marina, Dubai, UAE</p>
      <p><strong>Sector:</strong> Real Estate & Sales</p>
      <p><strong>Overview:</strong> Join Dubai's premier luxury real estate developer. DAMAC is recruiting 50+ Property Consultants to sell off-plan and ready luxury villas and apartments.</p>
      <p><strong>Walk-In Drive Info:</strong></p>
      <ul>
        <li><strong>Location:</strong> DAMAC Corporate HQ, Executive Heights, Barsha Heights, Dubai</li>
        <li><strong>Timings:</strong> Mon & Thu, 11:00 AM - 4:00 PM</li>
        <li><strong>Perks:</strong> On-the-spot selection & instant visa processing!</li>
      </ul>
      <p><strong>Earnings:</strong> AED 8,000 Base + Uncapped High Commissions (Potential AED 20,000+).</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "DAMAC Properties",
            sameAs: "https://careers.damacproperties.com",
            logo: "https://careers.damacproperties.com/logo.png",
        },
        jobLocation: {
            addressLocality: "Barsha Heights",
            addressRegion: "Dubai",
            addressCountry: "United Arab Emirates",
        },
        baseSalary: {
            currency: "AED",
            minValue: 8000,
            maxValue: 20000,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://careers.damacproperties.com"
    },
    {
        id: "JB-DXB-JUMEIRAH-01",
        title: "Front Desk & Guest Experience Agent (Zero Experience / Accommodation Included)",
        description: `<p><strong>[ZERO EXPERIENCE / HOTEL FRESHERS]</strong></p>
      <p><strong>Company:</strong> Jumeirah Hotels & Resorts</p>
      <p><strong>Location:</strong> Burj Al Arab & Madinat Jumeirah, Dubai, UAE</p>
      <p><strong>Sector:</strong> Hospitality & Guest Relations</p>
      <p><strong>Overview:</strong> Join the iconic 7-star hospitality brand! Jumeirah is hiring Front Desk Agents and Guest Experience Associates for fresh graduates and hospitality passionate candidates.</p>
      <p><strong>Benefits:</strong> AED 3,800 - 5,500 / month + FREE Fully Furnished Staff Accommodation + FREE Meals, Transport & Flight Tickets!</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Jumeirah Hotels & Resorts",
            sameAs: "https://careers.jumeirah.com",
            logo: "https://careers.jumeirah.com/logo.png",
        },
        jobLocation: {
            addressLocality: "Jumeirah Beach Road",
            addressRegion: "Dubai",
            addressCountry: "United Arab Emirates",
        },
        baseSalary: {
            currency: "AED",
            minValue: 3800,
            maxValue: 5500,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://careers.jumeirah.com"
    },
    {
        id: "JB-DXB-ASTER-01",
        title: "Registered Staff Nurse & Medical Assistant (Walk-In Interview)",
        description: `<p><strong>[WALK-IN INTERVIEW - HEALTHCARE]</strong></p>
      <p><strong>Company:</strong> Aster DM Healthcare</p>
      <p><strong>Location:</strong> Aster Hospital Mankhool & Al Qusais, Dubai, UAE</p>
      <p><strong>Sector:</strong> Healthcare & Medical Support</p>
      <p><strong>Walk-In Interview Details:</strong></p>
      <ul>
        <li><strong>Location:</strong> Aster Hospital Mankhool, 4th Floor Auditorium, Dubai</li>
        <li><strong>Timing:</strong> Saturday, 9:30 AM - 3:00 PM GST</li>
        <li>Candidates with DHA License, MOH, or DHA Eligibility letter will receive ON-THE-SPOT offer letters. Fresh B.Sc Nursing graduates can apply for Assistant roles!</li>
      </ul>
      <p><strong>Salary & Benefits:</strong> AED 7,500 - 13,000 / month + UAE Residence Visa & Airfare Allowances.</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Aster DM Healthcare",
            sameAs: "https://asterdmhealthcare.com/careers",
            logo: "https://asterdmhealthcare.com/logo.png",
        },
        jobLocation: {
            addressLocality: "Mankhool",
            addressRegion: "Dubai",
            addressCountry: "United Arab Emirates",
        },
        baseSalary: {
            currency: "AED",
            minValue: 7500,
            maxValue: 13000,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://asterdmhealthcare.com/careers"
    },
    // --- GOVERNMENT JOBS (INDIA) ---
    {
        id: "JB-GOVT-UPSC-2026",
        title: "UPSC Civil Services Examination (CSE) 2026 - IAS, IPS, IFS Officers",
        description: `<p><strong>[CENTRAL GOVERNMENT JOB - FREE APPLY]</strong></p>
      <p><strong>Organization:</strong> Union Public Service Commission (UPSC)</p>
      <p><strong>Posts:</strong> IAS, IPS, IFS, IRS, Group A & B Officers</p>
      <p><strong>Eligibility:</strong> Bachelor's Degree in any discipline from a recognized University.</p>
      <p><strong>Age Limit:</strong> 21 to 32 years (Age relaxation applicable for OBC/SC/ST/PwD).</p>
      <p><strong>Salary:</strong> Level 10 Pay Matrix (₹56,100 - ₹2,50,000 / month + DA, HRA, Transport Allowance).</p>
      <p><strong>Selection Process:</strong> Preliminary Exam, Mains Exam & Personal Interview.</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Union Public Service Commission (UPSC)",
            sameAs: "https://upsc.gov.in",
            logo: "https://upsc.gov.in/sites/default/files/upsc-logo.png",
        },
        jobLocation: {
            addressLocality: "All India Posting",
            addressRegion: "New Delhi",
            addressCountry: "India",
        },
        baseSalary: {
            currency: "INR",
            minValue: 56100,
            maxValue: 250000,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://upsconline.nic.in"
    },
    {
        id: "JB-GOVT-SSC-CGL-2026",
        title: "SSC Combined Graduate Level (CGL) 2026 - Inspector & Assistant Section Officer",
        description: `<p><strong>[CENTRAL GOVERNMENT RECRUITMENT]</strong></p>
      <p><strong>Organization:</strong> Staff Selection Commission (SSC)</p>
      <p><strong>Posts:</strong> Income Tax Inspector, Excise Inspector, ASO in MEA/CSS, Assistant Audit Officer</p>
      <p><strong>Vacancies:</strong> 14,000+ Expected Posts</p>
      <p><strong>Qualification:</strong> Graduate Degree in any stream.</p>
      <p><strong>Pay Scale:</strong> ₹44,900 - ₹1,42,400 (Pay Level 7) plus government perks.</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Staff Selection Commission (SSC)",
            sameAs: "https://ssc.gov.in",
            logo: "https://ssc.gov.in/assets/images/emblem-dark.png",
        },
        jobLocation: {
            addressLocality: "Pan India",
            addressRegion: "Delhi / All States",
            addressCountry: "India",
        },
        baseSalary: {
            currency: "INR",
            minValue: 44900,
            maxValue: 142400,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://ssc.gov.in"
    },
    {
        id: "JB-GOVT-RRB-NTPC-2026",
        title: "Railway Recruitment Board (RRB) NTPC & Station Master Posts 2026",
        description: `<p><strong>[INDIAN RAILWAYS RECRUITMENT]</strong></p>
      <p><strong>Organization:</strong> Railway Recruitment Board (RRB)</p>
      <p><strong>Roles:</strong> Station Master, Goods Train Manager, Commercial Apprentice, Senior Clerk</p>
      <p><strong>Eligibility:</strong> 12th Pass / Graduate Degree (Varies by post).</p>
      <p><strong>Selection:</strong> Computer Based Test (CBT 1 & 2) + Skill Test / Medical Standard.</p>
      <p><strong>Pay Scale:</strong> Level 2 to Level 6 Pay Matrix (₹19,900 - ₹63,200 / month + Railway Allowances).</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Indian Railways (RRB)",
            sameAs: "https://indianrailways.gov.in",
            logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Indian_Railways_logo.svg",
        },
        jobLocation: {
            addressLocality: "Pan India Zones",
            addressRegion: "All Railway Zones",
            addressCountry: "India",
        },
        baseSalary: {
            currency: "INR",
            minValue: 29200,
            maxValue: 63200,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://rrbapply.gov.in"
    },
    {
        id: "JB-GOVT-SBI-PO-2026",
        title: "SBI Probationary Officer (PO) Recruitment 2026",
        description: `<p><strong>[BANKING GOVERNMENT JOB]</strong></p>
      <p><strong>Organization:</strong> State Bank of India (SBI)</p>
      <p><strong>Role:</strong> Probationary Officer (PO)</p>
      <p><strong>Eligibility:</strong> Graduation in any discipline from a recognized University.</p>
      <p><strong>Salary:</strong> Basic Pay ₹41,960 + 4 advance increments (Total CTC ₹18.0 Lakhs PA including Lease Accommodation & Medical Benefits).</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "State Bank of India (SBI)",
            sameAs: "https://sbi.co.in/web/careers",
            logo: "https://sbi.co.in/o/SBI-Theme/images/custom/logo.png",
        },
        jobLocation: {
            addressLocality: "All India Bank Branches",
            addressRegion: "Pan India",
            addressCountry: "India",
        },
        baseSalary: {
            currency: "INR",
            minValue: 52000,
            maxValue: 75000,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://sbi.co.in/web/careers"
    },

    // --- PRIVATE & CORPORATE JOBS ---
    {
        id: "JB-PRIV-TCS-DEVELOPER-2026",
        title: "TCS Software Developer & Systems Engineer (Freshers Batch 2025/2026)",
        description: `<p><strong>[IT / PRIVATE CORPORATE RECRUITMENT]</strong></p>
      <p><strong>Company:</strong> Tata Consultancy Services (TCS)</p>
      <p><strong>Roles:</strong> Ninja Engineer & Digital Developer Track</p>
      <p><strong>Experience:</strong> Freshers (2024 / 2025 / 2026 Passing Out Batch)</p>
      <p><strong>Technologies:</strong> Java, Python, C++, Web Development, Cloud Basics</p>
      <p><strong>Package:</strong> ₹3.36 LPA - ₹7.00 LPA + Joining Bonus & Performance Incentives.</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Tata Consultancy Services (TCS)",
            sameAs: "https://www.tcs.com/careers",
            logo: "https://upload.wikimedia.org/wikipedia/commons/b/b1/TATAConsultancyServices_Logo.svg",
        },
        jobLocation: {
            addressLocality: "Bangalore, Hyderabad, Pune, Chennai",
            addressRegion: "Karnataka / Telangana",
            addressCountry: "India",
        },
        baseSalary: {
            currency: "INR",
            minValue: 336000,
            maxValue: 700000,
            unitText: "YEAR",
        },
        directApply: false,
        applyUrl: "https://nextstep.tcs.com"
    },
    {
        id: "JB-PRIV-INFOSYS-PROGRAMMER",
        title: "Infosys Specialist Programmer & Cloud Solutions Associate",
        description: `<p><strong>[PRIVATE IT & SOFTWARE JOB]</strong></p>
      <p><strong>Company:</strong> Infosys Limited</p>
      <p><strong>Role:</strong> Specialist Programmer / Systems Engineer Specialist</p>
      <p><strong>Skills Required:</strong> Data Structures, Algorithms, Python / Java / React, Cloud Architecture.</p>
      <p><strong>Eligibility:</strong> BE / B.Tech / ME / M.Tech / MCA freshers or up to 2 years experience.</p>
      <p><strong>Salary Package:</strong> ₹6.25 LPA - ₹9.50 LPA.</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Infosys",
            sameAs: "https://www.infosys.com/careers.html",
            logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
        },
        jobLocation: {
            addressLocality: "Electronic City, Bangalore",
            addressRegion: "Karnataka",
            addressCountry: "India",
        },
        baseSalary: {
            currency: "INR",
            minValue: 625000,
            maxValue: 950000,
            unitText: "YEAR",
        },
        directApply: false,
        applyUrl: "https://www.infosys.com/careers.html"
    },
    {
        id: "JB-PRIV-GOOGLE-SDE",
        title: "Google University Graduate Software Engineer 2026",
        description: `<p><strong>[TIER-1 PRIVATE TECH RECRUITMENT]</strong></p>
      <p><strong>Company:</strong> Google India</p>
      <p><strong>Role:</strong> Software Engineer (University Graduate)</p>
      <p><strong>Location:</strong> Bangalore / Hyderabad, India</p>
      <p><strong>Responsibilities:</strong> Build distributed cloud services, Android/Web applications, search algorithms, and machine learning infrastructure at massive global scale.</p>
      <p><strong>Package:</strong> ₹18.0 - ₹28.0 LPA + RSUs + Relocation Benefits.</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Google",
            sameAs: "https://careers.google.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
        },
        jobLocation: {
            addressLocality: "Bangalore",
            addressRegion: "Karnataka",
            addressCountry: "India",
        },
        baseSalary: {
            currency: "INR",
            minValue: 1800000,
            maxValue: 2800000,
            unitText: "YEAR",
        },
        directApply: false,
        applyUrl: "https://careers.google.com"
    },

    // --- ADDITIONAL UAE / GULF JOBS ---
    {
        id: "JB-UAE-ETIHAD-01",
        title: "Etihad Airways Cabin Crew & Flight Attendant (Walk-In Assessment - Abu Dhabi)",
        description: `<p><strong>[WALK-IN INTERVIEW - ABU DHABI UAE]</strong></p>
      <p><strong>Company:</strong> Etihad Airways</p>
      <p><strong>Location:</strong> Abu Dhabi International Airport (AUH), UAE</p>
      <p><strong>Role:</strong> Flight Attendant & Cabin Crew Associate</p>
      <p><strong>Walk-In Interview Schedule:</strong></p>
      <ul>
        <li><strong>Venue:</strong> Etihad Training Academy, Khalifa City, Abu Dhabi, UAE</li>
        <li><strong>Timing:</strong> Every Wednesday, 8:00 AM - 1:00 PM GST</li>
        <li><strong>Requirements:</strong> Min age 21, fluent English, high school degree, warm personality. Zero experience required—full paid training provided!</li>
      </ul>
      <p><strong>Benefits:</strong> Tax-free salary AED 5,000 - 9,500 / month + Free Fully Furnished Luxury Accommodation in Abu Dhabi + Free Worldwide Flight Allowances.</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Etihad Airways",
            sameAs: "https://careers.etihad.com",
            logo: "https://careers.etihad.com/logo.png",
        },
        jobLocation: {
            addressLocality: "Abu Dhabi",
            addressRegion: "Abu Dhabi Emirate",
            addressCountry: "United Arab Emirates",
        },
        baseSalary: {
            currency: "AED",
            minValue: 5000,
            maxValue: 9500,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://careers.etihad.com"
    },
    {
        id: "JB-UAE-EMAAR-01",
        title: "Emaar Luxury Property Consultant (Zero Experience / Open House Walk-In)",
        description: `<p><strong>[ZERO EXPERIENCE / HIGH COMMISSION RECRUITMENT]</strong></p>
      <p><strong>Company:</strong> Emaar Properties</p>
      <p><strong>Location:</strong> Downtown Dubai (Burj Khalifa Precinct), UAE</p>
      <p><strong>Role:</strong> Property Consultant & Sales Specialist</p>
      <p><strong>Overview:</strong> Emaar is hiring ambitious sales consultants to market premier residential developments in Downtown Dubai, Dubai Marina, and Dubai Hills Estate.</p>
      <p><strong>Earnings:</strong> AED 8,000 Base Salary + Uncapped Sales Commission (Top Consultants earn AED 25,000+ monthly).</p>`,
        datePosted: new Date().toISOString().split('T')[0],
        employmentType: "FULL_TIME",
        hiringOrganization: {
            name: "Emaar Properties",
            sameAs: "https://www.emaar.com/en/careers",
            logo: "https://www.emaar.com/logo.png",
        },
        jobLocation: {
            addressLocality: "Downtown Dubai",
            addressRegion: "Dubai",
            addressCountry: "United Arab Emirates",
        },
        baseSalary: {
            currency: "AED",
            minValue: 8000,
            maxValue: 25000,
            unitText: "MONTH",
        },
        directApply: false,
        applyUrl: "https://www.emaar.com/en/careers"
    }
];


