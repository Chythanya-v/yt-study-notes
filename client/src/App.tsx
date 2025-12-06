import { useState } from 'react';
import axios from 'axios';
import { URLInput } from './components/URLInput';
import { SummaryDisplay } from './components/SummaryDisplay';
import { Sparkles } from 'lucide-react';

function App() {
  const [notes, setNotes] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (url: string) => {
    setLoading(true);
    setError(null);
    setNotes(null);

    try {
      const response = await axios.post('http://localhost:3000/api/generate', { url });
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
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gray-800 rounded-2xl shadow-lg border border-gray-700">
              <Sparkles className="w-8 h-8 text-pink-400" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-200 to-gray-400 mb-4 tracking-tight">
            YouTube Study Notes
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Transform educational videos into concise summaries and structured study notes in seconds with AI.
          </p>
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
