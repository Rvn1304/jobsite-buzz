import { supabase } from '@/integrations/supabase/client';
// import { Job as JobModel } from '@/components/JobCard'; // Removed circular dependency

export const GOVT_JOBS_FEED_URL = "https://www.indgovtjobs.in/feeds/posts/default?alt=rss";

import { fetchRemoteOKJobs } from './remoteOkService';
import { fetchRemotiveJobs } from './remotiveService';
import { sampleJobs } from '@/data/sampleJobs';

// Mock Data for Initial Seeding (Fallback)
const MOCK_CENTRAL_GOVT_JOBS = [
    {
        id: 'g_navy_10_2_2026',
        title: '10+2 B.Tech Cadet Entry Scheme',
        company: 'Indian Navy',
        location: 'INA Ezhimala',
        salary: 'Officer Level (Level 10)',
        type: 'Defence',
        tags: ['Navy', 'Cadet', 'B.Tech'],
        deadline: 'Feb 20, 2026',
        link: 'https://joinindiannavy.gov.in',
        logo: '⚓',
        isNew: true
    },
    {
        id: 'g_upsc_cse_2026',
        title: 'Civil Services Examination (CSE) 2026',
        company: 'UPSC',
        location: 'All India',
        salary: 'Level 10 Pay Matrix (₹56,100+)',
        type: 'Central Govt',
        tags: ['IAS', 'IPS', 'IFS', 'Grade A'],
        deadline: 'Feb 03, 2026',
        examDate: 'Prelims: May 24, 2026',
        posted: 'Notification Exp: Jan 14, 2026',
        link: 'https://upsc.gov.in',
        logo: '🏛️',
        isNew: true,
        requirements: {
            age: '21 to 32 years (General)',
            ageRelaxation: 'OBC: 3 years, SC/ST: 5 years',
            education: 'Graduate Degree in any discipline',
            nationality: 'Citizen of India',
            note: 'The most prestigious exam in India. Start prep early.'
        }
    },
    {
        id: 'g_ssc_cgl_2026',
        title: 'Combined Graduate Level (CGL) 2026',
        company: 'SSC',
        location: 'Pan India',
        salary: '₹40k - ₹1.5L PM',
        type: 'Central Govt',
        tags: ['Group B', 'Group C', 'Inspector', 'Auditor'],
        deadline: 'Expected June 2026',
        examDate: 'Tier 1: June-July 2026',
        posted: 'Calendar Update',
        link: 'https://ssc.nic.in',
        logo: '🇮🇳',
        isNew: true,
        requirements: {
            age: '18-27/30/32 years (varies by post)',
            education: 'Bachelor’s Degree',
            nationality: 'Citizen of India',
            note: 'Major recruitment for central ministries.'
        }
    },
    {
        id: 'g_nabard_2026',
        title: 'Assistant Manager (Grade A) 2026',
        company: 'NABARD',
        location: 'Pan India',
        salary: '₹12 Lakhs - ₹15 Lakhs PA',
        type: 'Bank',
        tags: ['Banking', 'Govt', 'Grade A', 'Officer'],
        posted: 'Notification Expected Soon',
        deadline: 'Expected Feb 2026',
        link: 'https://www.nabard.org/careers',
        logo: '🌾',
        isNew: true,
        requirements: {
            age: '21 to 30 years',
            ageRelaxation: 'SC/ST: 5 years, OBC: 3 years',
            education: 'Bachelor’s Degree (60%) OR Master’s (55%)',
            nationality: 'Citizen of India',
            note: 'Prestigious regulatory body job.'
        }
    },
    {
        id: 'g_rrb_2026',
        title: 'Railway Group D Recruitment 2026',
        company: 'Indian Railways',
        location: 'Various Zones',
        salary: 'Level 1 (7th CPC)',
        type: 'Railway',
        tags: ['Group D', 'Trackman', 'Helper'],
        deadline: 'Notification: Late 2026',
        examDate: 'TBA',
        posted: 'Upcoming',
        link: 'https://indianrailways.gov.in',
        logo: '🚂',
        isNew: false
    },
    {
        id: 'g_sameer_proj_2026',
        title: 'Project Engineer & Associate',
        company: 'SAMEER (Govt of India)',
        location: 'Mumbai',
        salary: '₹30,000 - ₹50,000 PM',
        type: 'Central Govt',
        tags: ['Electronics', 'Research', 'Contract'],
        deadline: 'Jan 28, 2026',
        examDate: 'Interview: Feb 2026',
        posted: 'Urgent',
        link: 'https://www.sameer.gov.in',
        logo: '📡',
        isNew: true
    },
    {
        id: 'g_iocl_apprentice_2026',
        title: 'Technical Apprentice',
        company: 'Indian Oil (IOCL)',
        location: 'Pan India',
        salary: 'Stipend as per Act',
        type: 'PSU',
        tags: ['Apprentice', 'Mechanical', 'Electrical'],
        deadline: 'Feb 10, 2026',
        examDate: 'Merit Based',
        posted: '3 days ago',
        link: 'https://iocl.com/apprenticeships',
        logo: '🛢️',
        isNew: true
    },
    {
        id: 'g_hvf_tech_2026',
        title: 'Junior Technician',
        company: 'Heavy Vehicles Factory (HVF)',
        location: 'Chennai (Avadi)',
        salary: 'Level 4 (₹25,500 - ₹81,100)',
        type: 'Defence',
        tags: ['ITI', 'Technician', 'Group C'],
        deadline: 'Feb 13, 2026',
        examDate: 'Written Test: April 2026',
        posted: '1 week ago',
        logo: '🚜',
        isNew: true
    },
    {
        id: 'g_npcil_trainee_2026',
        title: 'Stipendiary Trainee / Sci. Asst',
        company: 'NPCIL',
        location: 'Various Sites',
        salary: '₹44,900 (Initial Pay)',
        type: 'PSU',
        tags: ['Nuclear', 'Science', 'Diploma'],
        deadline: 'Feb 04, 2026',
        examDate: 'June 2026',
        posted: '5 days ago',
        link: 'https://npcilcareers.co.in',
        logo: '⚛️',
        isNew: true
    },
    {
        id: 'g_rbi_attendant_2026',
        title: 'Office Attendant Recruitment 2026',
        company: 'Reserve Bank of India (RBI)',
        location: 'All India',
        salary: '₹28,000+ PM (Gross)',
        type: 'Bank',
        tags: ['Banking', '10th Pass', 'Attendant'],
        deadline: 'Feb 04, 2026',
        examDate: 'Online Test: March 2026',
        posted: 'New Notification',
        link: 'https://rbi.org.in/',
        logo: '🏦',
        isNew: true,
        requirements: {
            age: '18 to 25 years',
            education: '10th Standard (S.S.C./Matriculation)',
            nationality: 'Citizen of India',
            note: 'Great entry-level opportunity in the central bank.'
        }
    },
    {
        id: 'g_navy_ssc_2026',
        title: 'SSC Officer (Executive & Technical)',
        company: 'Indian Navy',
        location: 'Kerala / Pan India',
        salary: 'Level 10 (₹56,100 - ₹1,77,500)',
        type: 'Defence',
        tags: ['Navy', 'Officer', 'Engineering', 'Electrical'],
        deadline: 'Feb 24, 2026',
        examDate: 'SSB Interview: May-July 2026',
        posted: 'Just now',
        link: 'https://www.joinindiannavy.gov.in/',
        logo: '⚓',
        isNew: true,
        requirements: {
            age: 'Born between 02 Jul 2001 & 01 Jan 2007',
            education: 'B.E./B.Tech (60% marks)',
            nationality: 'Citizen of India (Unmarried)',
            note: 'Short Service Commission in various branches.'
        }
    }
];

const MOCK_STATE_GOVT_JOBS = [
    {
        id: 's_1',
        title: 'Sub-Inspector of Police',
        company: 'Uttar Pradesh Police Recruitment Board',
        location: 'Lucknow, UP',
        salary: '₹42,000 - ₹1,12,000',
        type: 'State Govt',
        tags: ['Police', 'Defence', 'State'],
        posted: 'Just now',
        deadline: '2026-02-15',
        logo: '👮'
    },
    {
        id: 's_2',
        title: 'Primary School Teacher',
        company: 'West Bengal Board of Primary Education',
        location: 'Kolkata, WB',
        salary: '₹28,900/mo',
        type: 'State Govt',
        tags: ['Teaching', 'Education', 'TET'],
        posted: '2 days ago',
        deadline: '2026-03-01',
        logo: '📚'
    }
];

const MOCK_PRIVATE_JOBS = [
    {
        id: 'p_visa_bg_2026',
        title: 'Software Engineer - Freshers',
        company: 'VISA',
        location: 'Bangalore',
        salary: '₹12 LPA - ₹18 LPA',
        type: 'MNC',
        tags: ['Java', 'REST API', 'Freshers'],
        posted: '1 day ago',
        link: 'https://www.visa.co.in/careers.html',
        logo: '💳',
        isNew: true
    },
    {
        id: 'p_cgi_bg_2026',
        title: 'Associate Software Engineer',
        company: 'CGI',
        location: 'Bangalore',
        salary: '₹4.5 LPA - ₹6 LPA',
        type: 'MNC',
        tags: ['C++', 'Java', '0-1 Years'],
        posted: '2 days ago',
        link: 'https://www.cgi.com/en/careers',
        logo: '💻',
        isNew: true
    },
    {
        id: 'p_cat_bg_2026',
        title: 'Java Developer (Entry Level)',
        company: 'Caterpillar',
        location: 'Bangalore',
        salary: '₹8 LPA - ₹12 LPA',
        type: 'Product',
        tags: ['Java', 'Backend', 'Spring Boot'],
        posted: 'Just now',
        link: 'https://www.caterpillar.com/en/careers.html',
        logo: '🚜',
        isNew: true
    },
    {
        id: 'micro1_uiux_senior',
        title: 'Senior UI/UX Designer',
        company: 'micro1',
        location: 'Remote',
        salary: 'Competitive',
        type: 'Startup',
        tags: ['UI/UX', 'Figma', 'Product Design'],
        posted: 'Featured',
        link: 'https://jobs.micro1.ai/post/e241a14e-812e-49c0-8ab3-2acecaf9ccf1?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral',
        logo: '🎨',
        isNew: true
    },
    {
        id: 'micro1_psychologist',
        title: 'Psychologist (Ph.D/Psy.D)',
        company: 'micro1',
        location: 'Remote',
        salary: 'Competitive + Contract',
        type: 'Startup',
        tags: ['Psychology', 'Clinical', 'Research', 'AI'],
        posted: 'Featured',
        link: 'https://jobs.micro1.ai/post/a286ddee-a8ec-442a-985f-67d8070a51a7?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral',
        logo: '🧠',
        isNew: true
    },
    {
        id: 'micro1_transaction_expert',
        title: 'Transaction Structuring Expert',
        company: 'micro1',
        location: 'Remote (US/EU)',
        salary: '$140 - $240/hr',
        type: 'Part-time',
        tags: ['Finance', 'Deal Modeling', 'Capital Markets'],
        posted: 'Featured',
        link: 'https://jobs.micro1.ai/post/e140fd99-9eea-4451-9cc3-04aa474045b2?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral',
        logo: '💸',
        isNew: true
    },
    {
        id: 'micro1_financial_modeling',
        title: 'Financial Modeling Specialist',
        company: 'micro1',
        location: 'Remote (US)',
        salary: 'Competitive + Contract',
        type: 'Part-time',
        tags: ['Finance', 'LBO', 'Valuation', 'Private Equity'],
        posted: 'Featured',
        link: 'https://jobs.micro1.ai/post/3497a92f-5afc-4694-abcc-e7ced70d8d3e?referralCode=2791f570-7663-4d0f-a748-f5df32818a5d&utm_source=referral&utm_medium=share&utm_campaign=job_referral',
        logo: '📊',
        isNew: true
    },
    {
        id: 'p_mb_bg_2026',
        title: 'Post Graduate Engineer Trainee',
        company: 'Mercedes-Benz R&D',
        location: 'Bangalore',
        salary: '₹10 LPA+',
        type: 'Automotive',
        tags: ['Embedded', 'Electronics', 'C++'],
        posted: '3 days ago',
        link: 'https://group.mercedes-benz.com/careers/',
        logo: '🚗',
        isNew: true
    },
    {
        id: 't_featured_referral_3',
        title: 'Senior Python & AI Engineer (Remote)',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$120k - $220k USD/Year',
        type: 'Full-time / Contract',
        tags: ['Remote', 'Python', 'AI', 'USD'],
        posted: 'Featured Partner',
        logo: '🤖',
        link: 'https://developers.turing.com/r/8d0ArS60uU',
        isNew: true
    },
    {
        id: 't_featured_referral_2',
        title: 'Cloud Architect & DevOps (Remote)',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$140k - $250k USD/Year',
        type: 'Full-time / Contract',
        tags: ['Remote', 'Cloud', 'AWS', 'USD'],
        posted: 'Featured Partner',
        logo: '☁️',
        link: 'https://developers.turing.com/r/N7uksI32XD',
        isNew: true
    },
    {
        id: 't_featured_referral',
        title: 'Elite Remote Developer Opportunities',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$100k - $250k USD/Year',
        type: 'Full-time / Contract',
        tags: ['Remote', 'Top 1%', 'Global', 'USD'],
        posted: 'Featured Partner',
        logo: '🚀',
        link: 'https://developers.turing.com/r/XZtMtqMY-Y',
        isNew: true
    },
    {
        id: 't_featured',
        title: 'Senior Software Engineer (Frontend/Backend)',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$120k+ USD/Year',
        type: 'Engineering',
        tags: ['Remote', 'React', 'Node', 'Fullstack'],
        posted: 'Featured',
        logo: '💻',
        link: 'https://developers.turing.com/r/ImKTA6IL8r',
        isNew: true
    },
    {
        id: 't_featured_2',
        title: 'AI/ML Engineer & Data Scientist',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$200k+ Potential',
        type: 'Data Science',
        tags: ['Remote', 'Python', 'LLM', 'TensorFlow'],
        posted: 'Featured',
        logo: '🤖',
        link: 'https://developers.turing.com/r/btU29ZAFiV',
        isNew: true
    },
    {
        id: 't_featured_3',
        title: 'Cloud Architect / DevOps Lead',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$140k - $250k',
        type: 'Cloud / DevOps',
        tags: ['Remote', 'AWS', 'Kubernetes', 'Google Cloud'],
        posted: 'Featured',
        logo: '☁️',
        link: 'https://developers.turing.com/r/N7uksI32XD',
        isNew: true
    },
    {
        id: 't_featured_4',
        title: 'Senior Software Engineer (Remote)',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$120k - $200k',
        type: 'Engineering',
        tags: ['Remote', 'React', 'Node.js', 'System Design'],
        posted: 'Featured',
        logo: '💻',
        link: 'https://developers.turing.com/r/DbycwXrZmV',
        isNew: true
    },
    {
        id: 't_featured_5',
        title: 'AI Training for Coders (Javascript/TypeScript)',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$40/hr+',
        type: 'Contract',
        tags: ['Remote', 'AI', 'Training', 'TypeScript'],
        posted: 'Featured',
        logo: '🤖',
        link: 'https://developers.turing.com/r/PbH9Lwmltv',
        isNew: true
    },
    {
        id: 't_featured_6',
        title: 'Full Stack Engineer (Remote)',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$100k - $180k',
        type: 'Engineering',
        tags: ['Remote', 'Python', 'React', 'SQL'],
        posted: 'Featured',
        logo: '🌐',
        link: 'https://developers.turing.com/r/WxQvXonODw',
        isNew: true
    },
    {
        id: 't_featured_7',
        title: 'Senior Backend Developer (Remote)',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$120k - $220k',
        type: 'Engineering',
        tags: ['Remote', 'Java', 'Spring Boot', 'Microservices'],
        posted: 'Featured',
        logo: '☕',
        link: 'https://developers.turing.com/r/daqhrD5FgB',
        isNew: true
    },
    {
        id: 't_featured_8',
        title: 'Lead Software Engineer (Remote)',
        company: 'Turing.com',
        location: 'Remote (Global)',
        salary: '$140k - $230k',
        type: 'Engineering',
        tags: ['Remote', 'Architecture', 'Cloud', 'System Design'],
        posted: 'Featured',
        logo: '🚀',
        link: 'https://developers.turing.com/r/8hImfY9fMW',
        isNew: true
    },
    {
        id: 'p_1',
        title: 'Senior Frontend Engineer',
        company: 'Flipkart',
        location: 'Bengaluru (Hybrid)',
        salary: '₹35L - ₹50L PA',
        type: 'Full-time',
        tags: ['React', 'TypeScript', 'E-commerce'],
        posted: '45 mins ago',
        logo: '🛍️'
    },
    {
        id: 'p_2',
        title: 'Data Analyst',
        company: 'Zoho Corporation',
        location: 'Chennai',
        salary: '₹8L - ₹12L PA',
        type: 'Full-time',
        tags: ['Python', 'SQL', 'Analytics'],
        posted: '3 hours ago',
        logo: '📊'
    },
    {
        id: 'p_genai_startup_2026',
        title: 'Generative AI Engineer',
        company: 'NeuralSync (YC S25)',
        location: 'Remote',
        salary: '$60k - $90k USD',
        type: 'Startup',
        tags: ['LLM', 'LangChain', 'Python', 'Remote'],
        posted: '4 hours ago',
        link: 'https://neuralsync.ai/careers',
        logo: '🧠',
        isNew: true
    },
    {
        id: 'p_cyber_hcl_2026',
        title: 'Cybersecurity Analyst',
        company: 'HCLTech',
        location: 'Noida',
        salary: '₹12 LPA - ₹18 LPA',
        type: 'MNC',
        tags: ['Network Security', 'SOC', 'CISSP'],
        posted: '6 hours ago',
        logo: '🛡️',
        isNew: true
    },
    {
        id: 'p_ds_flipkart_2026',
        title: 'Lead Data Scientist',
        company: 'Flipkart',
        location: 'Bangalore',
        salary: '₹40 LPA - ₹65 LPA',
        type: 'Product',
        tags: ['Machine Learning', 'Python', 'E-commerce'],
        posted: '1 day ago',
        logo: '🛍️',
        isNew: true
    },
    {
        id: 'p_fs_zomato_2026',
        title: 'SDE-2 (Full Stack)',
        company: 'Zomato',
        location: 'Gurugram',
        salary: '₹25 LPA - ₹35 LPA',
        type: 'Product',
        tags: ['React', 'Node.js', 'System Design'],
        posted: '1 day ago',
        logo: '🍅',
        isNew: true
    },
    {
        id: 'p_cloud_wipro_2026',
        title: 'Cloud Engineer (AWS)',
        company: 'Wipro',
        location: 'Hyderabad',
        salary: '₹10 LPA - ₹16 LPA',
        type: 'Service',
        tags: ['AWS', 'Terraform', 'Kubernetes'],
        posted: '2 days ago',
        logo: '☁️',
        isNew: true
    },
    {
        id: 'p_pm_swiggy_2026',
        title: 'Product Manager',
        company: 'Swiggy',
        location: 'Bangalore',
        salary: '₹30 LPA - ₹50 LPA',
        type: 'Product',
        tags: ['Product Management', 'UX', 'Agile'],
        posted: 'Just now',
        logo: '🍱',
        isNew: true
    },
    {
        id: 'p_golang_razorpay_2026',
        title: 'Backend Engineer (Golang)',
        company: 'Razorpay',
        location: 'Bangalore',
        salary: '₹28 LPA - ₹42 LPA',
        type: 'FinTech',
        tags: ['Golang', 'Microservices', 'High Scale'],
        posted: '5 hours ago',
        logo: '💳',
        isNew: true
    },
    {
        id: 'p_devops_paytm_2026',
        title: 'Senior DevOps Engineer',
        company: 'Paytm',
        location: 'Noida',
        salary: '₹20 LPA - ₹35 LPA',
        type: 'FinTech',
        tags: ['Docker', 'Jenkins', 'Azure'],
        posted: '2 days ago',
        logo: '📱',
        isNew: true
    },
    {
        id: 'p_google_cloud_2026',
        title: 'Software Engineer III, Google Cloud',
        company: 'Google',
        location: 'Bengaluru',
        salary: '₹25 LPA - ₹45 LPA',
        type: 'MNC',
        tags: ['GCP', 'Distributed Systems', 'Java/C++'],
        posted: '1 day ago',
        link: 'https://careers.google.com/',
        logo: '🇬',
        isNew: true
    },
    {
        id: 'p_ms_csa_2026',
        title: 'Cloud Solution Architect',
        company: 'Microsoft',
        location: 'Pune',
        salary: '₹22 LPA - ₹40 LPA',
        type: 'MNC',
        tags: ['Azure', 'Cloud Architecture', 'Presales'],
        posted: '2 days ago',
        link: 'https://careers.microsoft.com/',
        logo: 'Mw',
        isNew: true
    },
    {
        id: 'p_fresher_infosys_2026',
        title: 'Systems Engineer Trainee',
        company: 'Infosys',
        location: 'Mysore / Pun India',
        salary: '₹3.6 LPA - ₹5 LPA',
        type: 'MNC',
        tags: ['Freshers', 'Training', 'Java/Python'],
        posted: 'Just now',
        link: 'https://career.infosys.com',
        logo: '🟦',
        isNew: true
    },
    {
        id: 'p_intern_google_2026',
        title: 'Software Engineering Intern, Summer 2026',
        company: 'Google',
        location: 'Bangalore / Hyderabad',
        salary: '₹80,000/mo Stipend',
        type: 'Internship',
        tags: ['Intern', 'DSA', 'C++'],
        posted: '1 day ago',
        link: 'https://careers.google.com/students',
        logo: '🇬',
        isNew: true
    },
    {
        id: 'p_fresher_tcs_2026',
        title: 'TCS Ninja / Digital - Freshers',
        company: 'TCS',
        location: 'Pan India',
        salary: '₹3.36 LPA - ₹7 LPA',
        type: 'MNC',
        tags: ['Freshers', 'Mass Hiring', 'NQT'],
        posted: '2 days ago',
        link: 'https://www.tcs.com/careers',
        logo: '🏢',
        isNew: true
    },
    {
        id: 'p_intern_adobe_2026',
        title: 'Product Intern (MTS)',
        company: 'Adobe',
        location: 'Noida',
        salary: '₹1L/mo Stipend',
        type: 'Internship',
        tags: ['Intern', 'C++', 'Algorithms'],
        posted: '12 hours ago',
        link: 'https://adobe.wd5.myworkdayjobs.com/',
        logo: '🅰️',
        isNew: true
    },
    {
        id: 'p_fresher_accenture_2026',
        title: 'Associate Software Engineer (ASE)',
        company: 'Accenture',
        location: 'Gurugram / Bangalore',
        salary: '₹4.5 LPA',
        type: 'MNC',
        tags: ['Freshers', 'Any Graduate', 'IT'],
        posted: '3 days ago',
        link: 'https://www.accenture.com/in-en/careers',
        logo: '🔷',
        isNew: true
    },
    {
        id: 'p_intern_swiggy_2026',
        title: 'SDE Intern',
        company: 'Swiggy',
        location: 'Remote',
        salary: '₹60,000/mo Stipend',
        type: 'Internship',
        tags: ['Remote', 'Golang', 'Backend'],
        posted: '5 hours ago',
        link: 'https://careers.swiggy.com',
        logo: '🍱',
        isNew: true
    },
    {
        id: 'p_rider_zomato_2026',
        title: 'Delivery Partner (Bike/Cycle)',
        company: 'Zomato',
        location: 'Pan India (Your City)',
        salary: '₹20,000 - ₹35,000 PM',
        type: 'Part-time / Full-time',
        tags: ['Rider', 'Delivery', 'Immediate Joiner'],
        posted: 'Urgent',
        link: 'https://www.zomato.com/delivery',
        logo: '🍅',
        isNew: true
    },
    {
        id: 'p_picker_zepto_2026',
        title: 'Grocery Picker / Packer',
        company: 'Zepto',
        location: 'Mumbai / Bangalore / Delhi',
        salary: '₹18,000 - ₹22,000 PM',
        type: 'Full-time',
        tags: ['Warehouse', 'Picker', 'Night Shift Available'],
        posted: '1 day ago',
        link: 'https://www.zeptonow.com/careers',
        logo: '🟣',
        isNew: true
    },
    {
        id: 'p_rider_swiggy_instamart',
        title: 'Instamart Delivery Executive',
        company: 'Swiggy',
        location: 'Hyderabad / Chennai / Pune',
        salary: 'Up to ₹40,000 PM (Incentives)',
        type: 'Contract',
        tags: ['Rider', 'Grocery', 'Flexible'],
        posted: 'Just now',
        link: 'https://ride.swiggy.com/',
        logo: '🍱',
        isNew: true
    },
    {
        id: 'p_warehouse_amazon_2026',
        title: 'Warehouse Associate (FC)',
        company: 'Amazon',
        location: 'Bhiwandi / Manesar / Hyderabad',
        salary: '₹15,000 - ₹20,000 PM + OT',
        type: 'Contract',
        tags: ['Helper', 'Packer', '10th Pass'],
        posted: '2 days ago',
        link: 'https://www.amazon.jobs/en/teams/global-specialty-fulfillment',
        logo: '📦',
        isNew: true
    },
    {
        id: 'p_picker_blinkit_2026',
        title: 'Store Partner (Picker)',
        company: 'Blinkit',
        location: 'Gurugram / Noida',
        salary: '₹16,000 - ₹21,000 PM',
        type: 'Full-time',
        tags: ['Store Ops', 'Picker', 'Day Shift'],
        posted: '3 hours ago',
        link: 'https://blinkit.com/careers',
        logo: '🟡',
        isNew: true
    },
    {
        id: 'p_rider_rapido_2026',
        title: 'Bike Taxi Captain',
        company: 'Rapido',
        location: 'All Metro Cities',
        salary: 'Daily Payouts (Earn up to ₹1200/day)',
        type: 'Freelance',
        tags: ['Bike Taxi', 'Rider', 'Part-time'],
        posted: 'Ongoing',
        link: 'https://rapido.bike/',
        logo: '🛵',
        isNew: true
    },
    {
        id: "job_001",
        title: "Software Developer",
        company: "TechNova Pvt Ltd",
        location: "Bangalore, India",
        salary: "₹8L - ₹12L",
        type: "Full-time",
        category: "private",
        tags: ["JavaScript", "React", "Node.js"],
        link: "https://careerai.in/apply/job_001",
        apply_url: "https://careerai.in/apply/job_001",
        experience: "0-2 years",
        description: "Develop and maintain web applications using modern JavaScript frameworks.",
        logo: "💻",
        posted: "Today",
        createdAt: new Date().toISOString()
    },
    {
        id: "job_00b01",
        title: "Frontend Developer",
        company: "WebSoft",
        location: "Pune",
        salary: "₹6L - ₹10L",
        type: "Full-time",
        category: "private",
        tags: ["HTML", "CSS", "JS"],
        link: "https://careerai.in/apply/1",
        apply_url: "https://careerai.in/apply/1",
        experience: "1-3 yrs",
        description: "Building responsive and pixel-perfect UIs for client projects.",
        logo: "🎨",
        posted: "1 day ago",
        createdAt: new Date().toISOString()
    },
    {
        id: "job_00b02",
        title: "Backend Developer",
        company: "CodeBase",
        location: "Remote",
        salary: "₹10L - ₹16L",
        type: "Remote",
        category: "private",
        tags: ["Node", "MongoDB"],
        link: "https://careerai.in/apply/2",
        apply_url: "https://careerai.in/apply/2",
        experience: "2-4 yrs",
        description: "Scaling distributed systems and managing cloud databases.",
        logo: "🖥️",
        posted: "Today",
        createdAt: new Date().toISOString()
    },
    {
        id: "job_002",
        title: "Python Developer",
        company: "DataWorks",
        location: "Bangalore",
        salary: "₹7L - ₹11L",
        type: "Full-time",
        category: "private",
        tags: ["Python", "SQL"],
        link: "https://careerai.in/apply/3",
        apply_url: "https://careerai.in/apply/3",
        experience: "0-2 yrs",
        description: "Processing large scale data and building analytical models.",
        logo: "🐍",
        posted: "2 hours ago",
        createdAt: new Date().toISOString()
    },
    {
        id: "job_00b04",
        title: "Java Developer",
        company: "SoftTech",
        location: "Hyderabad",
        salary: "₹9L - ₹14L",
        type: "Full-time",
        category: "private",
        tags: ["Java", "Spring"],
        link: "https://careerai.in/apply/4",
        apply_url: "https://careerai.in/apply/4",
        experience: "2-5 yrs",
        description: "Developing enterprise-grade applications with Spring Boot.",
        logo: "☕",
        posted: "3 days ago",
        createdAt: new Date().toISOString()
    },
    {
        id: "job_00b05",
        title: "Data Analyst",
        company: "InsightCorp",
        location: "Mumbai",
        salary: "₹5L - ₹9L",
        type: "Full-time",
        category: "private",
        tags: ["Excel", "Power BI"],
        link: "https://careerai.in/apply/5",
        apply_url: "https://careerai.in/apply/5",
        experience: "1-3 yrs",
        description: "Turning raw data into actionable business insights.",
        logo: "📊",
        posted: "Today",
        createdAt: new Date().toISOString()
    },
    {
        id: "job_00b06",
        title: "Digital Marketer",
        company: "GrowthHub",
        location: "Delhi",
        salary: "₹4L - ₹8L",
        type: "Full-time",
        category: "private",
        tags: ["SEO", "Ads"],
        link: "https://careerai.in/apply/6",
        apply_url: "https://careerai.in/apply/6",
        experience: "0-2 yrs",
        description: "Driving growth through organic and paid search strategies.",
        logo: "📈",
        posted: "5 days ago",
        createdAt: new Date().toISOString()
    },
    {
        id: "job_00b07",
        title: "DevOps Engineer",
        company: "CloudOps",
        location: "Remote",
        salary: "₹14L - ₹20L",
        type: "Remote",
        category: "private",
        tags: ["AWS", "Docker"],
        link: "https://careerai.in/apply/7",
        apply_url: "https://careerai.in/apply/7",
        experience: "3-5 yrs",
        description: "Automating deployments and managing high-availability infrastructure.",
        logo: "☁️",
        posted: "Just Now",
        createdAt: new Date().toISOString()
    },
    {
        id: "job_00b08",
        title: "UI UX Designer",
        company: "DesignPro",
        location: "Chennai",
        salary: "₹7L - ₹12L",
        type: "Full-time",
        category: "private",
        tags: ["Figma"],
        link: "https://careerai.in/apply/8",
        apply_url: "https://careerai.in/apply/8",
        experience: "1-3 yrs",
        description: "Creating intuitive user journeys and stunning interfaces.",
        logo: "🖌️",
        posted: "4 days ago",
        createdAt: new Date().toISOString()
    },
    {
        id: "job_00b09",
        title: "HR Executive",
        company: "PeopleFirst",
        location: "Pune",
        salary: "₹4L - ₹6L",
        type: "Full-time",
        category: "private",
        tags: ["Recruitment"],
        link: "https://careerai.in/apply/9",
        apply_url: "https://careerai.in/apply/9",
        experience: "1-2 yrs",
        description: "Managing talent acquisition and employee relations.",
        logo: "🤝",
        posted: "1 week ago",
        createdAt: new Date().toISOString()
    },
    {
        id: "job_00b10",
        title: "QA Engineer",
        company: "BugFree",
        location: "Bangalore",
        salary: "₹6L - ₹10L",
        type: "Full-time",
        category: "private",
        tags: ["Testing"],
        link: "https://careerai.in/apply/10",
        apply_url: "https://careerai.in/apply/10",
        experience: "1-3 yrs",
        description: "Ensuring software quality through rigorous manual and automated testing.",
        logo: "🐞",
        posted: "Today",
        createdAt: new Date().toISOString()
    }
];

// Seeding Function



// ... (Lines 1-841 are correct and preserved)

// End of syncDatabase logic - Start of Service Definitions

export interface Job {
    id: string;
    title: string | null;
    company: string | null;
    location: string | null;
    salary: string | null;
    type: string | null;
    tags: string[] | null;
    link: string | null;
    apply_url?: string | null;
    description?: string | null;
    logo: string | null;
    posted: string | null;
    created_at?: string | null;
    isNew?: boolean | null;
    category?: string | null;
    requirements?: any; // JSON
    deadline?: string | null;
    examDate?: string | null;
}

// Job Ingestion (n8n Support) - Normalizes and Stores external jobs


// Simulate n8n Worker - Fetches from external source, Normalizes, and Stores


export const getJobs = async (limit = 20): Promise<Job[]> => {
    const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit);

    if (error) {
        console.error('Error fetching jobs:', error);
        return [];
    }

    return (data || []).map((job: any) => ({
        id: job.id,
        title: job.title,
        company: job.company_name || job.company || 'Unknown',
        location: job.address_locality || job.location || 'Remote',
        salary: job.salary || 'Competitive',
        type: job.employment_type || job.type || 'Full-time',
        description: job.description,
        logo: job.company_logo || job.logo,
        posted: job.created_at,
        link: job.link || '#',
        tags: job.tags || [],
        isNew: false
    }));
};



const getExternalJobs = async (limit = 50): Promise<Job[]> => {
    const { data, error } = await supabase
        .from('external_jobs')
        .select('*')
        .order('posted_at', { ascending: false, nullsFirst: false })
        .limit(limit);

    if (error) {
        console.error('Error fetching external jobs:', error);
        return [];
    }

    return (data || []).map((job: any) => ({
        id: job.external_id || job.id,
        title: job.title,
        company: job.company_name || 'Unknown',
        location: job.location || 'Remote',
        salary: job.salary || null,
        type: job.employment_type || 'Full-time',
        description: job.description,
        logo: null,
        posted: job.posted_at,
        created_at: job.posted_at || job.fetched_at,
        link: job.apply_url || '#',
        apply_url: job.apply_url,
        tags: ['External'],
        isNew: false
    }));
};

// Export the service
export const jobService = {
    // ... existing methods (if any needed to be preserved, or replaced) ...

    /**
     * Fetch all jobs from multiple sources (Supabase, Remotive, Mock)
     */
    async getAllJobs() {
        // Initialize arrays to store jobs
        let remotiveJobs: any[] = [];
        let remoteOkJobs: any[] = [];
        let supabaseJobs: any[] = [];
        let externalJobs: any[] = [];

        // 1. Fetch Remotive Jobs (Safe)
        try {
            remotiveJobs = await fetchRemotiveJobs();
            if (!Array.isArray(remotiveJobs)) remotiveJobs = [];
            console.log(`[JobService] Fetched ${remotiveJobs.length} jobs from Remotive.`);
        } catch (e) {
            console.error("[JobService] Error fetching Remotive jobs:", e);
        }

        // 2. Fetch RemoteOK Jobs (Safe)
        try {
            remoteOkJobs = await fetchRemoteOKJobs();
            if (!Array.isArray(remoteOkJobs)) remoteOkJobs = [];
            console.log(`[JobService] Fetched ${remoteOkJobs.length} jobs from RemoteOK.`);
        } catch (e) {
            console.error("[JobService] Error fetching RemoteOK jobs:", e);
        }

        // 3. Fetch Supabase Jobs (Safe)
        try {
            supabaseJobs = await getJobs();
            if (!Array.isArray(supabaseJobs)) supabaseJobs = [];
            console.log(`[JobService] Fetched ${supabaseJobs.length} jobs from Supabase.`);
        } catch (e) {
            // Only log if it's not simply an empty list
            console.warn("[JobService] Could not fetch Supabase jobs:", e);
        }

        // 4. Fetch External Jobs (from Feeds)
        try {
            externalJobs = await getExternalJobs();
            if (!Array.isArray(externalJobs)) externalJobs = [];
            console.log(`[JobService] Fetched ${externalJobs.length} external jobs from Supabase feeds.`);
        } catch (e) {
            console.warn("[JobService] Could not fetch external jobs:", e);
        }

        // Map sampleJobs to match Job interface safely
        let mappedSampleJobs: any[] = [];
        try {
            if (Array.isArray(sampleJobs)) {
                mappedSampleJobs = sampleJobs.map(job => {
                    if (!job) return null;
                    return {
                        id: job.id,
                        title: job.title || 'Untitled',
                        company: (job.hiringOrganization && job.hiringOrganization.name) || 'Unknown',
                        location: (job.jobLocation && job.jobLocation.addressLocality) || 'Remote',
                        salary: job.baseSalary ? `$${job.baseSalary.minValue?.toLocaleString()} - $${job.baseSalary.maxValue?.toLocaleString()}` : "Competitive",
                        type: job.employmentType ? job.employmentType.replace(/_/g, ' ') : 'Full-time',
                        tags: ['Featured', 'Top Tier'],
                        logo: (job.hiringOrganization && job.hiringOrganization.logo) || '🏢',
                        posted: job.datePosted,
                        created_at: job.datePosted ? new Date(job.datePosted).toISOString() : new Date().toISOString(),
                        link: '#',
                        apply_url: '#',
                        isNew: false,
                        description: job.description || ''
                    };
                }).filter(j => j !== null);
            }
        } catch (e) {
            console.error("[JobService] Error mapping sample jobs:", e);
        }

        const allJobs = [
            ...remotiveJobs,
            ...remoteOkJobs,
            ...mappedSampleJobs,
            ...MOCK_PRIVATE_JOBS,
            ...MOCK_CENTRAL_GOVT_JOBS,
            ...MOCK_STATE_GOVT_JOBS,
            ...supabaseJobs,
            ...externalJobs
        ];

        // Remove duplicates by ID
        const uniqueJobs = Array.from(new Map(allJobs.map(job => [job.id, job])).values());

        return uniqueJobs;
    },

    getMockCentralGovtJobs: () => MOCK_CENTRAL_GOVT_JOBS,
    getMockStateGovtJobs: () => MOCK_STATE_GOVT_JOBS,
    getMockPrivateJobs: () => MOCK_PRIVATE_JOBS,
};

