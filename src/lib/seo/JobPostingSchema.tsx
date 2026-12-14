import React from 'react';

export interface JobPosting {
    id: string;
    title: string;
    description: string;
    datePosted: string;
    validThrough?: string;
    employmentType: string;
    hiringOrganization: {
        name: string;
        sameAs?: string;
        logo?: string;
    };
    jobLocation: {
        type?: string;
        streetAddress?: string; // Optional if remote
        addressLocality?: string;
        addressRegion?: string;
        postalCode?: string;
        addressCountry: string;
    };
    baseSalary?: {
        currency: string;
        minValue?: number;
        maxValue?: number;
        unitText?: string;
    };
    directApply?: boolean;
    applyUrl?: string;
    isRemote?: boolean;
}

interface JobPostingSchemaProps {
    job: JobPosting;
}

export const JobPostingSchema: React.FC<JobPostingSchemaProps> = ({ job }) => {
    if (!job) return null;

    const schema = {
        "@context": "https://schema.org",
        "@type": "JobPosting",
        "title": job.title,
        "description": job.description,
        "datePosted": job.datePosted,
        "validThrough": job.validThrough,
        "employmentType": job.employmentType,
        "hiringOrganization": {
            "@type": "Organization",
            "name": job.hiringOrganization.name,
            "sameAs": job.hiringOrganization.sameAs,
            "logo": job.hiringOrganization.logo
        },
        "jobLocation": job.isRemote ? {
            "@type": "Place",
            "jobLocationType": "TELECOMMUTE"
        } : {
            "@type": "Place",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": job.jobLocation.addressLocality,
                "addressRegion": job.jobLocation.addressRegion,
                "addressCountry": job.jobLocation.addressCountry
            }
        },
        "baseSalary": job.baseSalary ? {
            "@type": "MonetaryAmount",
            "currency": job.baseSalary.currency,
            "value": {
                "@type": "QuantitativeValue",
                "minValue": job.baseSalary.minValue,
                "maxValue": job.baseSalary.maxValue,
                "unitText": job.baseSalary.unitText
            }
        } : undefined,
        "directApply": job.directApply,
        "url": job.applyUrl
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};


export const WebsiteSchema = () => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "JobSite",
        "url": "https://jobsite.buzz",
        "potentialAction": {
            "@type": "SearchAction",
            "target": "https://jobsite.buzz/jobs?q={search_term_string}",
            "query-input": "required name=search_term_string"
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

export const OrganizationSchema = () => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "JobSite",
        "url": "https://jobsite.buzz",
        "logo": "https://jobsite.buzz/logo.png",
        "sameAs": [
            "https://www.facebook.com/jobsite",
            "https://twitter.com/jobsite",
            "https://www.linkedin.com/company/jobsite"
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

interface MultipleJobPostingsSchemaProps {
    jobs: JobPosting[];
}

export const MultipleJobPostingsSchema: React.FC<MultipleJobPostingsSchemaProps> = ({ jobs }) => {
    if (!jobs || jobs.length === 0) return null;

    const schema = {
        "@context": "https://schema.org",
        "@graph": jobs.map(job => ({
            "@type": "JobPosting",
            "title": job.title,
            "description": job.description,
            "datePosted": job.datePosted,
            "validThrough": job.validThrough,
            "employmentType": job.employmentType,
            "hiringOrganization": {
                "@type": "Organization",
                "name": job.hiringOrganization.name,
                "sameAs": job.hiringOrganization.sameAs,
                "logo": job.hiringOrganization.logo
            },
            "jobLocation": job.isRemote ? {
                "@type": "Place",
                "jobLocationType": "TELECOMMUTE"
            } : {
                "@type": "Place",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": job.jobLocation.streetAddress,
                    "addressLocality": job.jobLocation.addressLocality,
                    "addressRegion": job.jobLocation.addressRegion,
                    "postalCode": job.jobLocation.postalCode,
                    "addressCountry": job.jobLocation.addressCountry
                }
            },
            "baseSalary": job.baseSalary ? {
                "@type": "MonetaryAmount",
                "currency": job.baseSalary.currency,
                "value": {
                    "@type": "QuantitativeValue",
                    "minValue": job.baseSalary.minValue,
                    "maxValue": job.baseSalary.maxValue,
                    "unitText": job.baseSalary.unitText
                }
            } : undefined,
            "directApply": job.directApply
        }))
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};
