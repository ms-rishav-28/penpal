"use client";

import { useState } from 'react';
import { Upload, FileText, Download, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

export default function ImportPage() {
    const [importing, setImporting] = useState(false);
    const [importResult, setImportResult] = useState<any>(null);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'text/csv': ['.csv']
        },
        maxFiles: 1,
        onDrop: async (acceptedFiles) => {
            if (acceptedFiles.length === 0) return;

            setImporting(true);
            const formData = new FormData();
            formData.append('file', acceptedFiles[0]);

            try {
                // Simulated upload - replace with actual API call
                await new Promise(resolve => setTimeout(resolve, 3000));

                setImportResult({
                    total: 150,
                    imported: 142,
                    skipped: 8,
                    errors: [
                        { title: 'Unknown Book 1', error: 'Book not found' },
                        { title: 'Unknown Book 2', error: 'ISBN invalid' }
                    ]
                });
            } catch (error) {
                console.error('Import failed:', error);
            } finally {
                setImporting(false);
            }
        }
    });

    const downloadTemplate = () => {
        // In real implementation, fetch from /api/import/template
        const csvContent = `Book Id,Title,Author,ISBN13,My Rating,Date Read,Exclusive Shelf,My Review
123456,The Great Gatsby,F. Scott Fitzgerald,9780743273565,4,2024/01/15,read,Amazing book about the American Dream.`;

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'goodreads-template.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    };

    return (
        <div className="min-h-screen bg-background py-8">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-display font-bold text-foreground mb-2">
                        📥 Import Library
                    </h1>
                    <p className="text-muted-foreground">
                        Import your books from Goodreads or other platforms
                    </p>
                </div>

                {/* Instruction Cards */}
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-card/80 backdrop-blur-xl rounded-2xl p-6 text-center border border-border/50">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-2xl">1️⃣</span>
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">Export from Goodreads</h3>
                        <p className="text-sm text-muted-foreground">
                            Go to My Books → Import/Export → Export Library
                        </p>
                    </div>

                    <div className="bg-card/80 backdrop-blur-xl rounded-2xl p-6 text-center border border-border/50">
                        <div className="w-12 h-12 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-2xl">2️⃣</span>
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">Download CSV</h3>
                        <p className="text-sm text-muted-foreground">
                            Wait for email with your exported library
                        </p>
                    </div>

                    <div className="bg-card/80 backdrop-blur-xl rounded-2xl p-6 text-center border border-border/50">
                        <div className="w-12 h-12 bg-chart-3/10 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-2xl">3️⃣</span>
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">Upload Here</h3>
                        <p className="text-sm text-muted-foreground">
                            Drag and drop or click to upload
                        </p>
                    </div>
                </div>

                {/* Upload Area */}
                <div className="bg-card/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 mb-6 border border-border/50">
                    <div
                        {...getRootProps()}
                        className={`border-4 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${isDragActive
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50 hover:bg-muted/50'
                            }`}
                    >
                        <input {...getInputProps()} />

                        {importing ? (
                            <div className="flex flex-col items-center gap-4">
                                <Loader className="w-16 h-16 text-primary animate-spin" />
                                <div className="text-xl font-semibold text-foreground">
                                    Importing your library...
                                </div>
                                <div className="text-muted-foreground">
                                    This may take a few minutes
                                </div>
                            </div>
                        ) : (
                            <>
                                <Upload className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                                <div className="text-xl font-semibold text-foreground mb-2">
                                    {isDragActive ? 'Drop your CSV file here' : 'Drag & drop your Goodreads CSV'}
                                </div>
                                <div className="text-muted-foreground mb-4">
                                    or click to browse files
                                </div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm">
                                    <FileText className="w-4 h-4" />
                                    Accepts .csv files only
                                </div>
                            </>
                        )}
                    </div>

                    {/* Download Template Button */}
                    <div className="mt-6 text-center">
                        <button
                            onClick={downloadTemplate}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                        >
                            <Download className="w-5 h-5" />
                            Download Sample Template
                        </button>
                    </div>
                </div>

                {/* Import Results */}
                {importResult && (
                    <div className="bg-card/80 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-border/50">
                        <div className="flex items-center gap-3 mb-6">
                            <CheckCircle className="w-8 h-8 text-emerald-600" />
                            <div>
                                <h3 className="text-xl font-bold text-foreground">
                                    Import Complete!
                                </h3>
                                <p className="text-muted-foreground">
                                    Your library has been imported successfully
                                </p>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="bg-emerald-500/10 rounded-xl p-4 text-center">
                                <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                                    {importResult.imported}
                                </div>
                                <div className="text-sm text-muted-foreground">Imported</div>
                            </div>
                            <div className="bg-yellow-500/10 rounded-xl p-4 text-center">
                                <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                                    {importResult.skipped}
                                </div>
                                <div className="text-sm text-muted-foreground">Skipped</div>
                            </div>
                            <div className="bg-muted rounded-xl p-4 text-center">
                                <div className="text-3xl font-bold text-muted-foreground">
                                    {importResult.total}
                                </div>
                                <div className="text-sm text-muted-foreground">Total</div>
                            </div>
                        </div>

                        {/* Errors */}
                        {importResult.errors.length > 0 && (
                            <div className="border-t border-border pt-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                                    <h4 className="font-semibold text-foreground">
                                        Skipped Items ({importResult.errors.length})
                                    </h4>
                                </div>
                                <div className="space-y-2 max-h-48 overflow-y-auto">
                                    {importResult.errors.map((error: any, i: number) => (
                                        <div
                                            key={i}
                                            className="flex items-start gap-2 p-3 bg-yellow-500/10 rounded-lg text-sm"
                                        >
                                            <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <div className="font-medium text-foreground">
                                                    {error.title}
                                                </div>
                                                <div className="text-muted-foreground">{error.error}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Supported Formats */}
                <div className="mt-8 p-6 bg-primary/5 rounded-2xl border border-primary/20">
                    <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        Supported Platforms
                    </h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            Goodreads CSV Export
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            StoryGraph Export (coming soon)
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            LibraryThing Export (coming soon)
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
