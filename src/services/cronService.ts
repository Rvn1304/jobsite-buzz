// import { fetchExternalJobsAndIngest } from './jobService';

const JOB_POLLING_INTERVAL = 300000;

interface LogEntry {
    timestamp: string;
    message: string;
    type: 'info' | 'success' | 'warn' | 'error';
}

class CronService {
    private intervalId: NodeJS.Timeout | null;
    public isRunning: boolean;
    public lastRun: Date | null;
    public logs: LogEntry[];

    constructor() {
        this.intervalId = null;
        this.isRunning = false;
        this.lastRun = null;
        this.logs = [];
    }

    log(message: string, type: LogEntry['type'] = 'info') {
        const timestamp = new Date().toLocaleString();
        const logEntry: LogEntry = { timestamp, message, type };
        this.logs.unshift(logEntry);
        if (this.logs.length > 50) this.logs.pop();

        console.log(`[CRON ${type.toUpperCase()}] ${timestamp}: ${message}`);

        window.dispatchEvent(new CustomEvent('cron-log', { detail: logEntry }));
    }

    async runTask() {
        if (this.isRunning) return;

        this.isRunning = true;
        this.log('Fetching External Jobs from API Feed...', 'info');

        try {
            // const count = await fetchExternalJobsAndIngest();
            const count = 0;
            this.lastRun = new Date();

            if (count > 0) {
                this.log(`Successfully fetched and normalized ${count} new jobs to Firestore.`, 'success');
            } else {
                this.log('Cron check completed. Using Supabase Edge Functions for ingestion now.', 'info');
            }
        } catch (error: any) {
            this.log(`Cron Task Failed: ${error.message}`, 'error');
        } finally {
            this.isRunning = false;
        }
    }

    start() {
        if (this.intervalId) return;

        this.log('Starting JobSite Cron Service...', 'info');
        this.runTask();

        this.intervalId = setInterval(() => {
            this.runTask();
        }, JOB_POLLING_INTERVAL);
    }

    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
            this.log('JobSite Cron Service Stopped.', 'warn');
        }
    }

    getStatus() {
        return {
            isRunning: !!this.intervalId,
            isProcessing: this.isRunning,
            lastRun: this.lastRun,
            logs: this.logs
        };
    }
}

const cronService = new CronService();
export default cronService;
