'use client';

import { GeneratedEmail } from '@/app/page';

interface Props {
  emails: GeneratedEmail[];
}

export default function Dashboard({ emails }: Props) {
  const sent = emails.filter((e) => e.status === 'sent').length;
  const total = emails.length;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-1 text-black">Dashboard</h2>
        <p className="text-gray-500 text-sm">Track your campaign performance.</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Emails Generated', value: total },
          { label: 'Emails Sent', value: sent },
          { label: 'Est. Revenue', value: `$${(total * 0.15).toFixed(2)}` },
        ].map((s) => (
          <div key={s.label} className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
            <div className="text-gray-400 text-xs mb-2">{s.label}</div>
            <div className="text-3xl font-bold text-black">{s.value}</div>
          </div>
        ))}
      </div>

      {emails.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-400 mb-3">Email Log</h3>
          <div className="space-y-2">
            {emails.map((e, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl px-5 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-black">{e.lead.name} · {e.lead.company}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{e.subject}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-lg border ${
                  e.status === 'sent'
                    ? 'bg-green-50 border-green-200 text-green-600'
                    : e.status === 'failed'
                    ? 'bg-red-50 border-red-200 text-red-500'
                    : 'bg-gray-50 border-gray-200 text-gray-400'
                }`}>
                  {e.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {emails.length === 0 && (
        <div className="text-center py-20 text-gray-300">
          <p className="text-4xl mb-3">◈</p>
          <p className="text-sm">No campaigns yet. Create one to see stats here.</p>
        </div>
      )}
    </div>
  );
}
