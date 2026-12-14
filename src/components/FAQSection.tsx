import React from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

const FAQSection = () => {
    const faqs = [
        {
            q: "How does the AI Skill Analyzer work?",
            a: "Our AI model parses your CV to extract core competencies and compares them against millions of live job descriptions. It then identifies specific keywords and certifications you're missing to rank higher in recruiter portals."
        },
        {
            q: "Is the job indexing really real-time?",
            a: "Yes! We use advanced crawlers and direct API integrations with major company career pages. Most jobs appear on our platform minutes after being published on official company sites."
        },
        {
            q: "What is an ATS-optimized resume?",
            a: "Applicant Tracking Systems (ATS) are used by most companies to filter resumes. We help you format your resume so these systems can easily read your skills, ensuring you don't get filtered out before a human even sees your profile."
        },
        {
            q: "Can I use the AI roadmaps for free?",
            a: "Every new user gets 3 free AI career roadmaps. Premium users get unlimited deep-dives into skill building, including personalized learning links and interview prep questions."
        }
    ];

    return (
        <section id="faq" style={{ padding: '8rem 5%', textAlign: 'center', background: 'rgba(0,0,0,0.3)' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'white' }}>Frequently Asked Questions</h2>
            <p style={{ color: '#94a3b8', marginBottom: '5rem', fontSize: '1.1rem' }}>Everything you need to know about the jobsite.buzz platform.</p>

            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
                <Accordion type="single" collapsible defaultValue="item-0">
                    {faqs.map((faq, i) => (
                        <AccordionItem key={i} value={`item-${i}`}>
                            <AccordionTrigger>{faq.q}</AccordionTrigger>
                            <AccordionContent>
                                {faq.a}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
};

export default FAQSection;
