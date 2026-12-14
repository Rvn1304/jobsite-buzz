import React from 'react';
import * as XLSX from 'xlsx';
import { supabase } from '@/integrations/supabase/client';
// Removed firebase imports

interface BulkUploadSectionProps {
    onSuccess: () => void;
    setLoading: (loading: boolean) => void;
}

const BulkUploadSection = ({ onSuccess, setLoading }: BulkUploadSectionProps) => {
    return (
        <div style={{ marginBottom: '1.5rem', background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ marginBottom: '1.2rem' }}>
                <h3 style={{ fontSize: '1.1rem', color: '#e2e8f0', margin: '0 0 0.5rem 0' }}>Bulk Job Upload</h3>
                <p style={{ fontSize: '0.9rem', color: '#94a3b8', margin: 0, lineHeight: '1.5' }}>
                    Post multiple jobs instantly by uploading an Excel sheet.
                    <br />
                    <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Supported formats: .xlsx, .xls, .csv</span>
                </p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                {/* Upload Button */}
                <label style={{
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    color: 'white',
                    padding: '0.8rem 1.5rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
                    transition: 'all 0.2s',
                    border: '1px solid rgba(255,255,255,0.2)'
                } as React.CSSProperties}
                    onMouseOver={e => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 6px 15px rgba(16, 185, 129, 0.4)';
                    }}
                    onMouseOut={e => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
                    }}
                >
                    📂 Upload Excel Sheet
                    <input
                        type="file"
                        accept=".csv, .xlsx, .xls"
                        style={{ display: 'none' }}
                        onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;

                            setLoading(true);
                            try {
                                const { data: { user } } = await supabase.auth.getUser();
                                if (!user) {
                                    alert("You must be logged in to upload jobs.");
                                    setLoading(false);
                                    return;
                                }

                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                let dataRows: any[] = [];

                                if (file.name.endsWith('.csv')) {
                                    const text = await new Promise<string>((resolve, reject) => {
                                        const reader = new FileReader();
                                        reader.onload = (e) => resolve(e.target?.result as string);
                                        reader.onerror = (e) => reject(e);
                                        reader.readAsText(file);
                                    });
                                    dataRows = text.split('\n').slice(1).map(row => row.split(','));
                                } else {
                                    const buffer = await new Promise<ArrayBuffer>((resolve, reject) => {
                                        const reader = new FileReader();
                                        reader.onload = (e) => resolve(e.target?.result as ArrayBuffer);
                                        reader.onerror = (e) => reject(e);
                                        reader.readAsArrayBuffer(file);
                                    });
                                    const workbook = XLSX.read(buffer);
                                    const sheetName = workbook.SheetNames[0];
                                    const sheet = workbook.Sheets[sheetName];
                                    dataRows = XLSX.utils.sheet_to_json(sheet, { header: 1 });
                                    dataRows = dataRows.slice(1);
                                }

                                let count = 0;
                                let skippedCount = 0;
                                for (const cols of dataRows) {
                                    if (!cols || cols.length === 0) continue;

                                    const getVal = (idx: number) => cols[idx] ? String(cols[idx]).trim() : '';

                                    // Map columns based on template structure
                                    const title = getVal(0);
                                    const company = getVal(1);
                                    const location = getVal(2);
                                    const typeRaw = getVal(3) || 'Full-time';
                                    const salary = getVal(4) || 'Not disclosed';
                                    const tagsStr = getVal(5);
                                    const link = getVal(6);
                                    const description = getVal(7);

                                    if (!title || !company) continue;

                                    // Map Employment Type
                                    let employment_type: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "TEMPORARY" | "INTERN" = "FULL_TIME";
                                    const upperType = typeRaw.toUpperCase();
                                    if (upperType.includes("PART")) employment_type = "PART_TIME";
                                    else if (upperType.includes("CONTRACT")) employment_type = "CONTRACTOR";
                                    else if (upperType.includes("TEMP")) employment_type = "TEMPORARY";
                                    else if (upperType.includes("INTERN")) employment_type = "INTERN";

                                    const jobData = {
                                        title,
                                        description: `${description}\n\nSalary: ${salary}\nTags: ${tagsStr}\nApply: ${link}`,
                                        employment_type,
                                        company_name: company,
                                        address_locality: location,
                                        created_by: user.id,
                                        company_website: link,
                                        // salary_min, salary_max - skipped for now as we have a string salary
                                    };

                                    // Check for duplicates (using title + company as proxy since link isn't in DB)
                                    // Or just insert unconditionally for bulk upload to avoid complex checks?
                                    // The original code checked 'link' which doesn't exist on 'jobs'.
                                    // We will skip duplicate check or check title+company
                                    const { data: existing } = await supabase
                                        .from('jobs')
                                        .select('id')
                                        .eq('title', title)
                                        .eq('company_name', company)
                                        .maybeSingle();

                                    if (existing) {
                                        skippedCount++;
                                        continue;
                                    }

                                    const { error } = await supabase.from('jobs').insert(jobData);
                                    if (error) {
                                        console.error("Error inserting job:", error);
                                        continue;
                                    }
                                    count++;
                                }
                                alert(`Successfully posted ${count} jobs! (${skippedCount} duplicates skipped)`);
                                onSuccess();
                            } catch (err) {
                                console.error("Bulk upload error:", err);
                                alert("Error processing file. Please use the downloaded template.");
                            } finally {
                                setLoading(false);
                            }
                        }}
                    />
                </label>

                {/* Download Template Button */}
                <button
                    type="button"
                    onClick={() => {
                        const wb = XLSX.utils.book_new();
                        const headers = ['Title', 'Company', 'Location', 'Type', 'Salary', 'Tags (pipe separated)', 'Apply Link', 'Description'];
                        const sampleRow = ['Senior React Dev', 'Tech Corp', 'Bangalore', 'Full-time', '15LPA', 'React|Node.js', 'https://apply.link', 'Great role...'];
                        const ws = XLSX.utils.aoa_to_sheet([headers, sampleRow]);

                        // Set column widths for better UX
                        ws['!cols'] = [
                            { wch: 20 }, { wch: 15 }, { wch: 15 }, { wch: 10 }, { wch: 10 }, { wch: 25 }, { wch: 20 }, { wch: 30 }
                        ];

                        XLSX.utils.book_append_sheet(wb, ws, "Job Template");
                        XLSX.writeFile(wb, "JobSite_Bulk_Upload_Template.xlsx");
                    }}
                    style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        color: '#e2e8f0',
                        padding: '0.8rem 1.2rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'background 0.2s'
                    } as React.CSSProperties}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                    onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                >
                    ⬇️ Download Template
                </button>
            </div>
        </div>
    );
};

export default BulkUploadSection;
