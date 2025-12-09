import { useState } from 'react';
import axios from 'axios';
import { URLInput } from './components/URLInput';
import { SummaryDisplay } from './components/SummaryDisplay';


function App() {
  const [notes, setNotes] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [model, setModel] = useState<string>("gemini-2.5-flash");

  const handleGenerate = async (url: string) => {
    setLoading(true);
    setError(null);
    setNotes(null);

    try {
      const response = await axios.post('http://localhost:3000/api/generate', { url, model });
      setNotes(response.data.notes);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to generate notes. Please check the URL and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1117] text-gray-100 selection:bg-pink-500/30">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-200 to-gray-400 mb-4 tracking-tight">
            YouTube Study Notes
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Transform educational videos into concise summaries and structured study notes in seconds with AI.
          </p>
        </div>


        {/* Model Selection */}
        <div className="max-w-2xl mx-auto mb-6 flex items-center gap-4 justify-center">
          <label htmlFor="model-select" className="text-gray-300 font-medium">Model:</label>
          <select
            id="model-select"
            value={model}
            onChange={e => setModel(e.target.value)}
            className="bg-gray-900 border border-gray-700 rounded-md px-4 py-2 text-white font-semibold focus:outline-none"
          >
            <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
            <option value="gpt-5-mini">GPT5 Mini</option>
          </select>
        </div>

        {/* Input Section */}
        <URLInput onSubmit={handleGenerate} isLoading={loading} />

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-center">
            {error}
          </div>
        )}

        {/* Results Section */}
        {notes && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <SummaryDisplay content={notes} />
          </div>
        )}

      </div>

      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl opacity-30 mix-blend-screen animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl opacity-30 mix-blend-screen animate-pulse delay-1000"></div>
      </div>
    </div>
  );
}

export default App;
