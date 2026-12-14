
interface RemoteOKJob {
    id: string;
    slug: string;
    epoch: string;
    date: string;
    company: string;
    company_logo: string;
    position: string;
    tags: string[];
    description: string;
    location: string;
    url: string;
    apply_url: string;
}

export const fetchRemoteOKJobs = async () => {
    try {
        const response = await fetch('https://remoteok.com/api');
        if (!response.ok) {
            throw new Error(`Failed to fetch RemoteOK jobs: ${response.statusText}`);
        }
        const data = await response.json();

        // The API returns metadata as the first element often, or just an array. 
        // We filter for objects that have a 'position' (title) field.
        return data.filter((job: any) => job.position).map((job: any) => {
            // Safe Date Parsing
            let postedDate = new Date().toISOString();
            if (job.epoch) {
                try {
                    const epochInfo = parseInt(job.epoch);
                    if (!isNaN(epochInfo)) {
                        postedDate = new Date(epochInfo * 1000).toISOString();
                    }
                } catch (e) {
                    console.warn(`[RemoteOK] Invalid date for job ${job.id}`, e);
                }
            }

            return {
                id: `remoteok-${job.id || Math.random().toString(36).substr(2, 9)}`,
                title: job.position,
                company: job.company || 'Remote Company',
                location: job.location || 'Remote',
                salary: job.salary_min ? `$${job.salary_min} - $${job.salary_max}` : 'Competitive',
                type: 'Full-time',
                description: job.description || '',
                logo: job.company_logo || '',
                posted: postedDate,
                link: job.url || '#',
                apply_url: job.apply_url || job.url || '#',
                tags: job.tags || [],
                isNew: true,
                source: 'remoteok'
            };
        });
    } catch (error) {
        console.error("Error fetching RemoteOK jobs:", error);
        return [];
    }
};
