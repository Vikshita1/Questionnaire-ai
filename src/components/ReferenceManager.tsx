'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function ReferenceManager() {
    const [uploading, setUploading] = useState(false);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            // In a real app, we would:
            // 1. Upload to Supabase Storage
            // 2. Parse text
            // 3. Generate embeddings
            // 4. Save to reference_documents table

            // For this demo, we'll simulate the process
            await new Promise(r => setTimeout(r, 2000));
            alert(`Uploaded and indexed: ${file.name}`);
        } catch (error: any) {
            alert(error.message);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4">Reference Knowledge</h3>
            <div className="space-y-4">
                <label className="block w-full cursor-pointer">
                    <div className="border-2 border-dashed border-white/10 rounded-xl p-8 hover:border-primary/50 transition-colors text-center">
                        {uploading ? (
                            <div className="flex flex-col items-center">
                                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mb-2"></div>
                                <p className="text-sm text-muted-foreground">Indexing document...</p>
                            </div>
                        ) : (
                            <>
                                <p className="font-medium">Upload Reference Doc</p>
                                <p className="text-xs text-muted-foreground mt-1">PDF, TXT, or MD</p>
                            </>
                        )}
                        <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
                    </div>
                </label>

                <div className="space-y-2">
                    {['SecurityPolicy.txt', 'DataHandling.txt'].map((doc) => (
                        <div key={doc} className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5 text-sm">
                            <span>{doc}</span>
                            <span className="text-xs text-emerald-400">Indexed</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
