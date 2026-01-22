import React, { useState } from 'react';
import { downloadFile } from '../services/api';

const SingleDownloader = () => {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);

    const handleDownload = async (e) => {
        e.preventDefault();
        if (!url) return;

        setLoading(true);
        try {
            await downloadFile(url);
        } catch (error) {
            console.error("Download failed", error);
            alert("Failed to download file");
        } finally {
            setLoading(false);
            setUrl('');
        }
    };

    return (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 max-w-md w-full mx-auto my-6">
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Single Download
            </h2>
            <form onSubmit={handleDownload} className="flex flex-col gap-4">
                <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste URL here..."
                    className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 font-semibold transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transform active:scale-95"
                >
                    {loading ? 'Downloading...' : 'Download File'}
                </button>
            </form>
        </div>
    );
};

export default SingleDownloader;
