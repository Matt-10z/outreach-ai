'use client';

import { useState } from 'react';
import CampaignForm from '@/components/CampaignForm';
import EmailPreview from '@/components/EmailPreview';
import Dashboard from '@/components/Dashboard';

export type Lead = {
  name: string;
  company: string;
  email: string;
  role?: string;
};

export type GeneratedEmail = {
  lead: Lead;
  subject: string;
  body: string;
  status: 'pending' | 'sending' | 'sent' | 'failed';
};

export default function Home() {
  const [tab, setTab] = useState<'campaign' | 'dashboard'>('campaign');
  const [generatedEmails, setGeneratedEmails] = useState<GeneratedEmail[]>([]);
  const [credits, setCredits] = useState(50);

  return (
    <main className="min-h-screen bg-white text-black">
      <nav className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-black flex items-center justify-center text-xs font-bold text-white">O</div>
          <span className="font-bold text-lg tracking-tight text-black">OutreachAI</span>
          <span className="ml-1 text-xs bg-gray-100 text-gray-500 border border-gray-200 px-2 py-0.5 rounded-full">beta</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-500">
            Credits: <span className="text-black font-bold">{credits}</span>
          </div>
          <button className="bg-black hover:bg-gray-800 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors">
            Buy credits
          </button>
        </div>
      </nav>

      <div className="border-b border-gray-200 px-6">
        <div className="flex gap-6">
          {(['campaign', 'dashboard'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors capitalize ${
                tab === t
                  ? 'border-black text-black'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              {t === 'campaign' ? 'New Campaign' : 'Dashboard'}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {tab === 'campaign' ? (
          <div className="grid lg:grid-cols-2 gap-8">
            <CampaignForm
              onGenerated={(emails) => {
                setGeneratedEmails(emails);
                setCredits((c) => c - emails.length);
              }}
              credits={credits}
            />
            <EmailPreview emails={generatedEmails} />
          </div>
        ) : (
          <Dashboard emails={generatedEmails} />
        )}
      </div>
    </main>
  );
}
