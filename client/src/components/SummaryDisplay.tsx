import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkBreaks from 'remark-breaks';
import { BookOpen, Copy, Check } from 'lucide-react';

interface SummaryDisplayProps {
    content: string;
}

export const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ content }) => {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="w-full max-w-4xl mx-auto bg-gray-900/80 backdrop-blur-sm rounded-xl p-8 shadow-2xl border border-gray-800">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-800">
                <h2 className="text-2xl font-bold flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                    <BookOpen className="text-emerald-400" /> Study Notes
                </h2>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded-md text-sm"
                >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? 'Copied' : 'Copy MD'}
                </button>
            </div>

            <div className="prose prose-invert max-w-none prose-headings:text-gray-100 prose-p:text-gray-300 prose-strong:text-white prose-code:text-pink-300 prose-pre:bg-gray-950 prose-pre:border prose-pre:border-gray-800">
                <ReactMarkdown remarkPlugins={[remarkBreaks]}>{content}</ReactMarkdown>
            </div>
        </div>
    );
};
