import React from 'react';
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

            <div className="max-w-none text-gray-300 text-base leading-relaxed">
                {renderMarkdown(content)}
            </div>
        </div>
    );
};

function renderMarkdown(md: string): React.ReactElement {
    const lines = md.split(/\r?\n/);
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeBuffer: string[] = [];
    let listBuffer: string[] = [];
    lines.forEach((line, idx) => {
        // Code block start/end
        if (line.trim().startsWith('```')) {
            if (!inCodeBlock) {
                inCodeBlock = true;
                codeBuffer = [];
            } else {
                inCodeBlock = false;
                elements.push(
                    <pre key={"code-" + idx} className="bg-gray-950 border border-gray-800 rounded-md p-4 my-4 overflow-x-auto text-pink-300 text-sm">
                        <code>{codeBuffer.join('\n')}</code>
                    </pre>
                );
                codeBuffer = [];
            }
            return;
        }
        if (inCodeBlock) {
            codeBuffer.push(line);
            return;
        }
        // Horizontal rule
        if (/^\s*-{3,}\s*$/.test(line)) {
            elements.push(<hr key={"hr-" + idx} className="my-6 border-gray-700" />);
            return;
        }
        // H1, H2, H3
        if (line.startsWith('# ')) {
            elements.push(<h1 key={"h1-" + idx} className="text-3xl font-bold text-gray-100 mt-8 mb-4">{line.replace(/^# /, '')}</h1>);
            return;
        }
        if (line.startsWith('## ')) {
            elements.push(<h2 key={"h2-" + idx} className="text-2xl font-bold text-gray-100 mt-6 mb-3">{line.replace(/^## /, '')}</h2>);
            return;
        }
        if (line.startsWith('### ')) {
            elements.push(<h3 key={"h3-" + idx} className="text-xl font-semibold text-gray-100 mt-4 mb-2">{line.replace(/^### /, '')}</h3>);
            return;
        }
        // Bullet points (group into <ul>)
        if (/^\s*[-*] /.test(line)) {
            listBuffer.push(line.replace(/^\s*[-*] /, ''));
            // If next line is not a bullet or end of lines, flush the list
            if (idx === lines.length - 1 || !/^\s*[-*] /.test(lines[idx + 1])) {
                elements.push(
                    <ul key={"ul-" + idx} className="ml-6 list-disc mb-3">
                        {listBuffer.map((item, i) => <li key={"li-" + i}>{item}</li>)}
                    </ul>
                );
                listBuffer = [];
            }
            return;
        }
        // Bold text (simple **text**)
        if (/\*\*(.+)\*\*/.test(line)) {
            const parts = line.split(/(\*\*[^*]+\*\*)/);
            elements.push(<p key={"bold-" + idx}>{parts.map((part, i) => part.startsWith('**') && part.endsWith('**') ? <strong key={i} className="text-white font-bold">{part.slice(2, -2)}</strong> : part)}</p>);
            return;
        }
        // Paragraphs
        if (line.trim() !== '') {
            elements.push(<p key={"p-" + idx} className="mb-3">{line}</p>);
        }
    });
    return <div>{elements}</div>;
}
