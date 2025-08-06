import React, { useState } from 'react';
import { Copy, Wand2, Sparkles, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface PromptHistory {
  id: string;
  original: string;
  improved: string;
  tone: string;
  timestamp: Date;
}

const toneOptions = [
  { value: 'simple', label: 'Simple & Clear', description: 'Easy to understand, beginner-friendly' },
  { value: 'expert', label: 'Expert Level', description: 'Technical, detailed, professional' },
  { value: 'fun', label: 'Fun & Engaging', description: 'Creative, entertaining, conversational' },
  { value: 'professional', label: 'Professional', description: 'Formal, business-appropriate' },
  { value: 'creative', label: 'Creative', description: 'Imaginative, artistic, innovative' },
];

const examplePrompts = [
  {
    input: "Tell me about rockets",
    output: "Act as an aerospace engineer and explain rocket propulsion systems, including chemical rockets, ion drives, and future propulsion technologies. Include real-world examples from SpaceX, NASA, and other space agencies. Make it engaging for someone curious about space exploration."
  },
  {
    input: "I want info about time travel",
    output: "Act like a science fiction writer with expertise in theoretical physics. Explain time travel theories including wormholes, paradoxes, and time dilation, in an engaging and simple way. Reference popular movies and books to make complex concepts accessible."
  },
  {
    input: "How to cook pasta",
    output: "You are an Italian chef with 20 years of experience. Provide a step-by-step guide to cooking perfect pasta, including water temperature, salt ratios, timing, and sauce pairing. Include tips for different pasta shapes and common mistakes to avoid."
  }
];

function App() {
  const [userPrompt, setUserPrompt] = useState('');
  const [improvedPrompt, setImprovedPrompt] = useState('');
  const [selectedTone, setSelectedTone] = useState('simple');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<PromptHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [error, setError] = useState('');

  const generatePrompt = async () => {
    if (!userPrompt.trim()) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock improved prompt based on tone
      const toneInstructions = {
        simple: "Act as a helpful assistant. Explain this topic in simple, clear terms that anyone can understand.",
        expert: "You are an expert in this field. Provide a comprehensive, technical analysis with specific details and examples.",
        fun: "You are an enthusiastic teacher who makes learning fun. Use analogies, humor, and engaging examples.",
        professional: "You are a professional consultant. Provide a structured, formal response with actionable insights.",
        creative: "You are a creative storyteller. Approach this topic with imagination and unique perspectives."
      };
      
      const mockImproved = `${toneInstructions[selectedTone as keyof typeof toneInstructions]} ${userPrompt}. Structure your response with clear sections, provide specific examples, and ensure the information is accurate and helpful.`;
      
      setImprovedPrompt(mockImproved);
      
      // Add to history
      const newEntry: PromptHistory = {
        id: Date.now().toString(),
        original: userPrompt,
        improved: mockImproved,
        tone: selectedTone,
        timestamp: new Date()
      };
      
      setHistory(prev => [newEntry, ...prev.slice(0, 9)]); // Keep last 10
      
    } catch (err) {
      setError('Failed to generate improved prompt. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text');
    }
  };

  const useExample = (example: typeof examplePrompts[0]) => {
    setUserPrompt(example.input);
    setImprovedPrompt(example.output);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                GetPrompt
              </h1>
            </div>
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center space-x-2 px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
            >
              <Clock className="w-4 h-4" />
              <span>History</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transform Your
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> Prompts </span>
            Into Gold
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Turn vague ideas into powerful, specific prompts that get amazing results from AI assistants
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Input Section */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Original Prompt
                </label>
                <div className="relative">
                  <textarea
                    value={userPrompt}
                    onChange={(e) => setUserPrompt(e.target.value)}
                    placeholder="Enter your simple prompt here... (e.g., 'Tell me about rockets')"
                    className="w-full h-32 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-gray-700"
                  />
                  <div className="absolute bottom-3 right-3 text-xs text-gray-400">
                    {userPrompt.length}/500
                  </div>
                </div>
              </div>

              {/* Tone Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select Tone
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {toneOptions.map((tone) => (
                    <button
                      key={tone.value}
                      onClick={() => setSelectedTone(tone.value)}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        selectedTone === tone.value
                          ? 'border-purple-500 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-purple-300 hover:bg-purple-25'
                      }`}
                    >
                      <div className="font-medium text-sm">{tone.label}</div>
                      <div className="text-xs text-gray-500 mt-1">{tone.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={generatePrompt}
                disabled={isLoading || !userPrompt.trim()}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Enhancing Prompt...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    <span>Enhance Prompt</span>
                  </>
                )}
              </button>

              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2 text-red-700">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">{error}</span>
                </div>
              )}
            </div>

            {/* Result Section */}
            {improvedPrompt && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Enhanced Prompt</h3>
                  <button
                    onClick={() => copyToClipboard(improvedPrompt)}
                    className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-purple-500">
                  <p className="text-gray-800 leading-relaxed">{improvedPrompt}</p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            {showHistory && history.length > 0 ? (
              /* History */
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent History</h3>
                <div className="space-y-4">
                  {history.map((item) => (
                    <div key={item.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="text-xs text-gray-500 mb-2">
                        {item.timestamp.toLocaleDateString()} • {item.tone}
                      </div>
                      <div className="text-sm text-gray-600 mb-2 line-clamp-2">
                        <strong>Original:</strong> {item.original}
                      </div>
                      <button
                        onClick={() => {
                          setUserPrompt(item.original);
                          setImprovedPrompt(item.improved);
                          setSelectedTone(item.tone);
                        }}
                        className="text-xs text-purple-600 hover:text-purple-700"
                      >
                        Use this prompt
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Examples */
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Example Transformations</h3>
                <div className="space-y-6">
                  {examplePrompts.map((example, index) => (
                    <div key={index} className="border border-gray-100 rounded-lg p-4">
                      <div className="mb-3">
                        <div className="text-xs font-medium text-red-500 mb-1">BEFORE</div>
                        <div className="text-sm text-gray-600 italic">"{example.input}"</div>
                      </div>
                      <div className="mb-3">
                        <div className="text-xs font-medium text-green-500 mb-1">AFTER</div>
                        <div className="text-sm text-gray-800 line-clamp-3">"{example.output}"</div>
                      </div>
                      <button
                        onClick={() => useExample(example)}
                        className="text-xs text-purple-600 hover:text-purple-700 font-medium"
                      >
                        Try this example →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Why Use GetPrompt?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">AI-Powered Enhancement</h4>
              <p className="text-gray-600 text-sm">Transform simple prompts into detailed, specific instructions that get better AI responses.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Wand2 className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Multiple Tones</h4>
              <p className="text-gray-600 text-sm">Choose from different tones and styles to match your specific needs and audience.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Copy className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Easy to Use</h4>
              <p className="text-gray-600 text-sm">One-click copying and a clean interface make it simple to enhance and use your prompts.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;