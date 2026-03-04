'use client';

import { useState } from 'react';

interface Question {
    id: string;
    text: string;
    answer?: string;
    citation?: string;
    confidence?: number;
    evidence?: string;
}

export default function QuestionnaireUpload() {
    const [processing, setProcessing] = useState(false);
    const [questions, setQuestions] = useState<Question[]>([]);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setProcessing(true);
        try {
            await new Promise(r => setTimeout(r, 3000));

            const mockResult: Question[] = [
                {
                    id: '1',
                    text: 'What algorithm is used for data at rest?',
                    answer: 'All sensitive data is encrypted using AES-256 encryption.',
                    citation: 'SecurityPolicy.txt',
                    evidence: 'Section 2.1: Data at Rest - "...all sensitive data is encrypted using AES-256 encryption standards."',
                    confidence: 0.98
                },
                {
                    id: '2',
                    text: 'Are you SOC2 Type II compliant?',
                    answer: 'Yes, SecurePay Solutions is SOC2 Type II compliant, certified by AuditSafe LLC.',
                    citation: 'SecurityPolicy.txt',
                    evidence: 'Certifications: "...SecurePay Solutions is SOC2 Type II compliant (certified by AuditSafe LLC)."',
                    confidence: 0.95
                },
                {
                    id: '3',
                    text: 'What is your RTO?',
                    answer: 'Our target Recovery Time Objective (RTO) is 4 hours for critical payment processing services.',
                    citation: 'DataHandlingPolicy.txt',
                    evidence: 'Disaster Recovery: "RTO (Recovery Time Objective): Our target RTO is 4 hours for critical payment processing..."',
                    confidence: 0.92
                }
            ];
            setQuestions(mockResult);
        } catch (error: any) {
            alert(error.message);
        } finally {
            setProcessing(false);
        }
    };

    const handleEdit = (id: string, newAnswer: string) => {
        setQuestions(prev => prev.map(q => q.id === id ? { ...q, answer: newAnswer } : q));
    };

    const handleExport = () => {
        const csvContent = "data:text/csv;charset=utf-8,"
            + "Question,Answer,Citation\n"
            + questions.map(q => `"${q.text}","${q.answer}","${q.citation}"`).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "questionnaire_report.csv");
        document.body.appendChild(link);
        link.click();
    };

    return (
        <div className="space-y-6">
            {!questions.length ? (
                <label className="block w-full cursor-pointer">
                    <div className="border-2 border-dashed border-white/10 rounded-xl p-12 hover:border-primary/50 transition-colors text-center group">
                        {processing ? (
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                                <h3 className="text-xl font-bold font-sans">Processing Questionnaire</h3>
                                <p className="text-muted-foreground font-sans">Analyzing questions and retrieving answers...</p>
                            </div>
                        ) : (
                            <>
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold font-sans">Upload Questionnaire</h3>
                                <p className="text-muted-foreground mt-2 font-sans">Drop your security review (PDF, MD, or CSV) here</p>
                            </>
                        )}
                        <input type="file" className="hidden" onChange={handleUpload} disabled={processing} />
                    </div>
                </label>
            ) : (
                <div className="animate-fade-in-up space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="glass p-4 rounded-xl border border-primary/20">
                            <p className="text-xs text-muted-foreground uppercase tracking-widest font-sans">Coverage</p>
                            <div className="flex items-end space-x-2">
                                <span className="text-3xl font-black font-sans">{questions.length} / {questions.length}</span>
                                <span className="text-emerald-400 text-sm pb-1 font-sans">100%</span>
                            </div>
                        </div>
                        <div className="glass p-4 rounded-xl border border-primary/20">
                            <p className="text-xs text-muted-foreground uppercase tracking-widest font-sans">Avg Confidence</p>
                            <p className="text-3xl font-black font-sans">
                                {Math.round(questions.reduce((acc: any, q: any) => acc + (q.confidence || 0), 0) / questions.length * 100)}%
                            </p>
                        </div>
                        <div className="flex items-center justify-center">
                            <button
                                onClick={handleExport}
                                className="w-full premium-gradient h-full rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform active:scale-95 shadow-lg shadow-primary/20"
                            >
                                Export CSV Report
                            </button>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {questions.map((q) => (
                            <div key={q.id} className="glass p-6 rounded-xl space-y-3">
                                <div className="flex justify-between items-start">
                                    <p className="font-medium text-white font-sans">Q: {q.text}</p>
                                    <span className="text-[10px] uppercase tracking-wider bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded border border-emerald-500/20 font-sans">
                                        {Math.round((q.confidence || 0) * 100)}% Confidence
                                    </span>
                                </div>
                                <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                                    <textarea
                                        value={q.answer}
                                        onChange={(e) => handleEdit(q.id, e.target.value)}
                                        className="w-full bg-transparent text-muted-foreground text-sm leading-relaxed outline-none resize-none focus:text-white transition-colors font-sans"
                                        rows={3}
                                    />
                                </div>
                                {q.evidence && (
                                    <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
                                        <p className="text-[10px] uppercase tracking-widest text-primary font-bold mb-1 font-sans">Evidence Snippet</p>
                                        <p className="text-xs text-muted-foreground italic font-sans">"{q.evidence}"</p>
                                    </div>
                                )}
                                <div className="flex items-center text-xs text-muted-foreground font-sans">
                                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                    </svg>
                                    Source Reference: <span className="text-primary ml-1 cursor-pointer hover:underline">{q.citation}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
