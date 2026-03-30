'use client';
import { useState } from 'react';

const COUNTRIES = [
  'Japan', 'China', 'South Korea', 'Germany', 'France', 'United Kingdom',
  'Brazil', 'India', 'Saudi Arabia', 'United Arab Emirates', 'Russia',
  'Mexico', 'Italy', 'Spain', 'Australia', 'Singapore', 'Netherlands', 'Other'
];

const BUSINESS_CONTEXTS = ['General Business Meeting', 'Negotiation & Contracts', 'Networking Event', 'Corporate Dinner', 'Trade Show', 'Joint Venture', 'Client Entertainment', 'Email & Written Communication'];

export default function BusinessEtiquette() {
  const [country, setCountry] = useState('');
  const [context, setContext] = useState('');
  const [industry, setIndustry] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!country || !context) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are an expert in international business culture and etiquette. Generate a comprehensive business etiquette guide.

**Target Country:** ${country}
**Business Context:** ${context}
**Industry (optional):** ${industry || 'General Business'}

Provide a detailed guide in markdown format with these sections:

## 🤝 First Impressions & Greetings
How to properly greet business partners in ${country}, including:
- Formal vs. informal greeting styles
- Business card exchange protocol
- Physical gestures and body language
- Eye contact expectations

## 💬 Communication Style
Communication norms for ${country} in ${context}:
- Direct vs. indirect communication patterns
- Negotiation language and tone
- Small talk topics and taboos
- Email etiquette and response times

## 🕐 Punctuality & Scheduling
Time culture in ${country} business settings:
- Meeting start time expectations
- How lateness is perceived
- Scheduling lead time norms
- Back-to-back meeting customs

## 🍽️ Dining & Entertainment
Business dining customs in ${country}:
- Seating arrangements
- Toasting customs
- Paying for meals
- Alcohol customs
- Gift etiquette during meals

## 🎁 Gift-Giving Protocol
Gift customs for ${country} business settings:
- Appropriate gift types
- Gift wrapping and presentation
- When gifts are expected vs. inappropriate
- Price ranges and customs restrictions

## ⚠️ Cultural Taboos & Mistakes to Avoid
Top 10 critical etiquette mistakes foreigners make in ${country} business settings

## 📊 Hierarchy & Decision-Making
Business culture nuances:
- Addressing senior executives
- Decision-making hierarchies
- Consensus vs. top-down styles
- Building long-term relationships

Format with clear markdown headers, bullet points, and emoji. Be culturally specific and actionable.`
        })
      });
      const data = await res.json();
      setOutput(data.output || 'No output generated.');
    } catch (e) {
      setOutput('Error generating report. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">🌍</div>
          <h1 className="text-3xl font-bold text-yellow-400 mb-2">AI International Business Etiquette Guide</h1>
          <p className="text-gray-400">Navigate cross-cultural business interactions with confidence</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-yellow-300">📋 Your Scenario</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Country</label>
              <select value={country} onChange={e => setCountry(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500">
                <option value="">Select country...</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Business Context</label>
              <select value={context} onChange={e => setContext(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500">
                <option value="">Select context...</option>
                {BUSINESS_CONTEXTS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Industry (optional)</label>
              <input type="text" value={industry} onChange={e => setIndustry(e.target.value)} placeholder="e.g., Technology, Finance, Manufacturing"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500" />
            </div>

            <button onClick={generate} disabled={loading || !country || !context}
              className="w-full bg-yellow-600 hover:bg-yellow-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? '⏳ Generating...' : '🌍 Generate Etiquette Guide'}
            </button>
          </div>

          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-yellow-300 mb-4">📄 Generated Guide</h2>
            {loading && (
              <div className="flex items-center justify-center h-64 text-gray-400">
                <div className="text-center">
                  <div className="animate-spin text-3xl mb-3">⚙️</div>
                  <p>Generating your etiquette guide...</p>
                </div>
              </div>
            )}
            {!loading && !output && (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <p>Your etiquette guide will appear here</p>
              </div>
            )}
            {output && (
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {output}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
