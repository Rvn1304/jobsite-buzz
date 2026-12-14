import type { JobPosting } from "@/lib/seo/JobPostingSchema";

// Sample job data for demonstration
// In production, this would come from your database
export const sampleJobs: JobPosting[] = [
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


