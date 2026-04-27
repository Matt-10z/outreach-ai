'use client';

import { useState } from 'react';
import { GeneratedEmail } from '@/app/page';

interface Props {
  emails: GeneratedEmail[];
}

export default function EmailPreview({ emails }: Props) {
  const [selected, setSelected] = useState(0);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [statuses, setStatuses] = useState<Record<number, string>>({});

  if (!emails.length) {
    return (
      <div className="border border-gray-200 rounded-2xl flex items-center justify-center h-96 bg-gray-50">
        <div className="text-center text-gray-400">
          <div className="text-4xl mb-3">✉</div>
          <p className="text-sm">Generated emails will appear here</p>
        </div>
      </div>
    );
  }

  const current = emails[selected];

  const handleSendAll = async () => {
    setSending(true);
    for (let i = 0; i < emails.length; i++) {
      setStatuses((s) => ({ ...s, [i]: 'sending' }));
      try {
        const res = await fetch('/api/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emails[i] }),
        });
        setStatuses((s) => ({ ...s, [i]: res.ok ? 'sent' : 'failed' }));
      } catch {
        setStatuses((s) => ({ ...s, [i]: 'failed' }));
      }
      await new Promise((r) => setTimeout(r, 400));
    }
    setSending(false);
    setSent(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-black">{emails.length} emails ready</h2>
        <button
          onClick={handleSendAll}
          disabled={sending || sent}
          className="bg-black hover:bg-gray-800 disabled:opacity-50 text-white text-sm font-bold px-5 py-2 rounded-xl transition-colors"
        >
          {sending ? 'Sending...' : sent ? '✓ All Sent!' : 'Send All →'}
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {emails.map((e, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-colors flex items-center gap-1.5 ${
              selected === i
                ? 'bg-black border-black text-white'
                : 'bg-white border-gray-200 text-gray-500 hover:border-gray-400'
            }`}
          >
            {e.lead.name.split(' ')[0]}
            {statuses[i] === 'sent' && <span className="text-green-500">✓</span>}
            {statuses[i] === 'sending' && <span className="animate-pulse text-yellow-500">•</span>}
            {statuses[i] === 'failed' && <span className="text-red-500">✗</span>}
          </button>
        ))}
      </div>

      <div className="border border-gray-200 rounded-2xl overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-200 px-5 py-3 space-y-1.5">
          <div className="flex gap-2 text-sm">
            <span className="text-gray-400 w-14">To:</span>
            <span className="text-black">{current.lead.name} &lt;{current.lead.email}&gt;</span>
          </div>
          <div className="flex gap-2 text-sm">
            <span className="text-gray-400 w-14">Subject:</span>
            <span className="text-black font-semibold">{current.subject}</span>
          </div>
        </div>
        <div className="bg-white px-5 py-5">
          <p className="text-sm text-black leading-relaxed whitespace-pre-wrap">{current.body}</p>
        </div>
      </div>
    </div>
  );
}
