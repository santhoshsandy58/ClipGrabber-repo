import React, { useState } from 'react';
import { downloadFile } from '../services/api';

const BulkDownloader = () => {
    const [urls, setUrls] = useState([]);
    const [downloading, setDownloading] = useState(false);
    const [progress, setProgress] = useState(0);

    const getClipboardContent = async () => {
        try {
            const text = await navigator.clipboard.readText();
            // Split by whitespace or newlines and filter valid URLs
            // Simple regex for URL
            const urlRegex = /(https?:\/\/[^\s]+)/g;
            const matches = text.match(urlRegex) || [];
            if (matches.length > 0) {
                setUrls(matches);
            } else {
                alert("No URLs found in clipboard");
            }
        } catch (err) {
            console.error('Failed to read clipboard contents: ', err);
            alert("Failed to access clipboard. Please allow permission.");
        }
    };

    const handleBulkDownload = async () => {
        if (urls.length === 0) return;

        setDownloading(true);
        setProgress(0);

        for (let i = 0; i < urls.length; i++) {
            try {
                await downloadFile(urls[i]);
            } catch (error) {
                console.error(`Failed to download ${urls[i]}`, error);
            }
            setProgress(prev => prev + 1);
        }

        setDownloading(false);
        // Optional: Clear URLs after download?
        // setUrls([]); 
    };

    return (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 max-w-md w-full mx-auto my-6">
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-400 to-teal-500 bg-clip-text text-transparent">
                Bulk Download
            </h2>

            <div className="flex flex-col gap-4">
                <button
                    onClick={getClipboardContent}
                    className="w-full px-4 py-3 rounded-lg border-2 border-dashed border-gray-600 hover:border-green-500 hover:bg-gray-700/50 transition-all font-medium text-gray-300 hover:text-green-400"
                >
                    📋 Scan Clipboard for URLs
                </button>

                {urls.length > 0 && (
                    <div className="bg-gray-900/50 rounded-lg p-3 max-h-40 overflow-y-auto border border-gray-700">
                        <p className="text-xs text-gray-400 mb-2 sticky top-0 bg-gray-900/90 py-1">Found {urls.length} links:</p>
                        {urls.map((url, idx) => (
                            <div key={idx} className="text-sm truncate text-gray-300 py-1 border-b border-gray-800 last:border-0">
                                {url}
                            </div>
                        ))}
                    </div>
                )}

                {urls.length > 0 && (
                    <div className="space-y-2">
                        <button
                            onClick={handleBulkDownload}
                            disabled={downloading}
                            className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-500 hover:to-teal-500 font-semibold transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transform active:scale-95"
                        >
                            {downloading ? `Downloading ${progress}/${urls.length}...` : 'Download All Files'}
                        </button>

                        {downloading && (
                            <div className="w-full bg-gray-700 rounded-full h-2">
                                <div
                                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${(progress / urls.length) * 100}%` }}
                                ></div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BulkDownloader;
