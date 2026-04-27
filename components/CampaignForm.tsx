'use client';

import { useState } from 'react';
import { GeneratedEmail, Lead } from '@/app/page';

const EXAMPLE_LEADS = `name,company,email,role
Sarah Johnson,Acme Corp,sarah@acmecorp.com,CEO
Mike Chen,TechStart,mike@techstart.io,Founder
Lisa Park,GrowthCo,lisa@growthco.com,Head of Marketing`;

interface Props {
  onGenerated: (emails: GeneratedEmail[]) => void;
  credits: number;
}

export default function CampaignForm({ onGenerated, credits }: Props) {
  const [leads, setLeads] = useState(EXAMPLE_LEADS);
  const [product, setProduct] = useState('');
  const [tone, setTone] = useState<'professional' | 'casual' | 'bold'>('professional');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const parseLeads = (csv: string): Lead[] => {
    const lines = csv.trim().split('\n');
    const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
    return lines.slice(1).map((line) => {
      const vals = line.split(',').map((v) => v.trim());
      const obj: Record<string, string> = {};
      headers.forEach((h, i) => (obj[h] = vals[i] || ''));
      return {
        name: obj.name || 'there',
        company: obj.company || 'your company',
        email: obj.email || '',
        role: obj.role || '',
      };
    }).filter((l) => l.email);
  };

  const handleGenerate = async () => {
    setError('');
    const parsedLeads = parseLeads(leads);
    if (!parsedLeads.length) return setError('No valid leads found. Make sure emails are included.');
    if (!product.trim()) return setError('Please describe your product/service.');
    if (parsedLeads.length > credits) return setError(`Not enough credits. You have ${credits}, need ${parsedLeads.length}.`);

    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leads: parsedLeads, product, tone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      onGenerated(data.emails);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const leadCount = parseLeads(leads).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-1 text-black">New Campaign</h1>
        <p className="text-gray-500 text-sm">Paste your leads, describe your offer, send AI-written emails.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">What are you selling / offering?</label>
        <textarea
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          rows={3}
          placeholder="e.g. A SaaS tool that automates cold outreach for B2B sales teams..."
          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-black placeholder-gray-300 focus:outline-none focus:border-black resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Email tone</label>
        <div className="flex gap-2">
          {(['professional', 'casual', 'bold'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTone(t)}
              className={`px-4 py-1.5 rounded-lg text-sm capitalize transition-colors border ${
                tone === t
                  ? 'bg-black border-black text-white'
                  : 'bg-white border-gray-200 text-gray-500 hover:border-gray-400'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Leads <span className="text-gray-400 font-normal">(CSV: name, company, email, role)</span>
        </label>
        <textarea
          value={leads}
          onChange={(e) => setLeads(e.target.value)}
          rows={8}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-black font-mono placeholder-gray-300 focus:outline-none focus:border-black resize-none"
          spellCheck={false}
        />
        <div className="flex justify-between mt-1">
          <span className="text-xs text-gray-400">{leadCount} lead{leadCount !== 1 ? 's' : ''} detected</span>
          <span className="text-xs text-gray-400">{leadCount} credit{leadCount !== 1 ? 's' : ''} will be used</span>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2 rounded-lg">
          {error}
        </div>
      )}

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full bg-black hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors text-sm"
      >
        {loading ? 'Writing emails with AI...' : `Generate ${leadCount} Email${leadCount !== 1 ? 's' : ''} →`}
      </button>
    </div>
  );
}
