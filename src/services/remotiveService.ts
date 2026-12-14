
interface RemotiveJob {
    id: number;
    url: string;
    title: string;
    company_name: string;
    company_logo: string;
    category: string;
    job_type: string;
    publication_date: string;
    candidate_required_location: string;
    salary: string;
    description: string;
}

interface RemotiveResponse {
    "job-count": number;
    jobs: RemotiveJob[];
}

const REMOTIVE_API_URL = 'https://remotive.com/api/remote-jobs?limit=50';

export const fetchRemotiveJobs = async (): Promise<any[]> => {
    try {
        const response = await fetch(REMOTIVE_API_URL);
        if (!response.ok) {
            throw new Error(`Failed to fetch Remotive jobs: ${response.statusText}`);
        }

        const data: RemotiveResponse = await response.json();

        return data.jobs.map((job) => ({
            id: `remotive-${job.id}`,
            title: job.title,
            description: job.description,
            posted: job.publication_date, // Changed to match Job interface
            type: mapEmploymentType(job.job_type), // Changed to match Job interface
            company: job.company_name, // Changed to match Job interface
            logo: job.company_logo, // Changed to match Job interface
            location: job.candidate_required_location, // Changed to match Job interface
            salary: job.salary || "Not Disclosed", // Changed to match Job interface
            link: job.url,
            isNew: true,
            source: 'remotive'
        }));
    } catch (error) {
        console.error("Error fetching Remotive jobs:", error);
        return [];
    }
};

const mapEmploymentType = (type: string): string => {
    const lowerType = type.toLowerCase();
    if (lowerType.includes('full-time') || lowerType.includes('full time')) return 'Full-time';
    if (lowerType.includes('part-time') || lowerType.includes('part time')) return 'Part-time';
    if (lowerType.includes('contract')) return 'Contract';
    if (lowerType.includes('intern')) return 'Internship';
    if (lowerType.includes('freelance')) return 'Freelance';
    return 'Full-time'; // Default
};
