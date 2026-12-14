import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, FileText, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import * as pdfjsLib from "pdfjs-dist";

// Use the worker from the same version as the installed package (5.4.530) to avoid version mismatch errors
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@5.4.530/build/pdf.worker.min.mjs`;

interface FileUploadProps {
    onTextExtracted: (text: string) => void;
}

export default function FileUpload({ onTextExtracted }: FileUploadProps) {
    const [file, setFile] = useState<File | null>(null);
    const [extracting, setExtracting] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const extractTextFromPDF = async (arrayBuffer: ArrayBuffer): Promise<string> => {
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const pages: string[] = [];
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            pages.push(content.items.map((item: any) => item.str).join(" "));
        }
        return pages.join("\n\n");
    };

    const handleFile = async (selectedFile: File) => {
        const ext = selectedFile.name.split(".").pop()?.toLowerCase();
        const allowedTypes = ["pdf", "txt", "text"];

        if (!ext || !allowedTypes.includes(ext)) {
            toast.error("Please upload a PDF or TXT file.");
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            toast.error("File must be under 5MB.");
            return;
        }

        setFile(selectedFile);
        setExtracting(true);

        try {
            let text = "";
            if (ext === "pdf") {
                const buffer = await selectedFile.arrayBuffer();
                text = await extractTextFromPDF(buffer);
            } else {
                text = await selectedFile.text();
            }

            if (text.trim().length < 50) {
                toast.error("Could not extract enough text from the file. Try pasting manually.");
                setFile(null);
            } else {
                onTextExtracted(text);
                toast.success(`Extracted ${text.length} characters from ${selectedFile.name}`);
            }
        } catch (err) {
            console.error("File extraction error:", err);
            toast.error("Failed to extract text from file. Try pasting manually.");
            setFile(null);
        } finally {
            setExtracting(false);
        }
    };

    const clearFile = () => {
        setFile(null);
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <div className="space-y-3">
            <input
                ref={inputRef}
                type="file"
                accept=".pdf,.txt"
                className="hidden"
                onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                }}
            />

            {!file ? (
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="w-full border-2 border-dashed border-muted-foreground/30 rounded-lg p-6 flex flex-col items-center gap-2 hover:border-primary/50 hover:bg-primary/5 transition-colors cursor-pointer"
                >
                    <Upload className="w-8 h-8 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">Upload your CV</span>
                    <span className="text-xs text-muted-foreground">PDF or TXT (max 5MB)</span>
                </button>
            ) : (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border">
                    <FileText className="w-5 h-5 text-primary shrink-0" />
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                            {extracting ? "Extracting text..." : "Text extracted successfully"}
                        </p>
                    </div>
                    {extracting ? (
                        <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                    ) : (
                        <Button variant="ghost" size="icon" onClick={clearFile} className="shrink-0">
                            <X className="w-4 h-4" />
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
}
