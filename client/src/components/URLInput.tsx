import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface URLInputProps {
    onSubmit: (url: string) => void;
    isLoading: boolean;
    model?: string;
}


export const URLInput: React.FC<URLInputProps> = ({ onSubmit, isLoading }) => {
    const [url, setUrl] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (url.trim()) {
            onSubmit(url);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-8">
            <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-gray-900 rounded-lg p-1.5 shadow-xl">
                    <div className="pl-4 text-gray-400">
                        <Search size={20} />
                    </div>
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Paste YouTube Video URL here..."
                        className="w-full bg-transparent text-white p-3 focus:outline-none placeholder-gray-500 font-medium"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !url.trim()}
                        className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-md font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                        {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Generate'}
                    </button>
                </div>
            </div>
        </form>
    );
};
