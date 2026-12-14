# n8n Job Ingestion Workflow Logic

This document outlines the 4-step workflow for automating job fetching and indexing on **JobSite.buzz**.

## 1. Cron Trigger
- **Node**: `Schedule` (Cron)
- **Settings**: Run every 1 hour or 6 hours.
- **Purpose**: Initiates the automation cycle.

## 2. HTTP Request (Fetch Jobs)
- **Node**: `HTTP Request`
- **Method**: `GET`
- **URL**: Target Job Feed URL (e.g., `https://api.github.com/positions` or a custom RSS feed).
- **Authentication**: As required by the source.

## 3. Function (Normalize Data)
- **Node**: `Code` (Javascript)
- **Purpose**: Transform raw external data into the JobSite schema.
- **Mapping Code**:
```javascript
const items = $input.all();
const normalized = items.map(item => ({
  title: item.json.title || 'Unknown Role',
  company: item.json.company_name,
  location: item.json.location,
  salary: item.json.salary_range || 'Competitive',
  type: item.json.job_type || 'Full-time',
  category: 'private', // or 'govt'
  tags: item.json.tags ? item.json.tags.split(',') : [],
  link: item.json.url,
  logo: '🏢',
  source: 'n8n-automation'
}));
return normalized.map(n => ({ json: n }));
```

## 4. HTTP Request (Save to Firestore)
- **Node**: `HTTP Request`
- **Method**: `POST`
- **URL**: `https://jobsite.buzz/api/jobs/ingest` (Virtual Endpoint)
- **Body Content Type**: `JSON`
- **Body**: Sending the array of normalized jobs.
- **Purpose**: Persist the jobs to the Firebase database and update the live feed.

---

### Internal Implementation Reference
The code supporting this workflow is implemented in:
- `src/services/jobService.js`: `ingestJobs()` (Handles normalization logic and deduplication).
- `src/services/api.js`: `jobApi.ingest()` (The virtual HTTP endpoint n8n talks to).
