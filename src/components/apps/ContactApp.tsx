import { useState } from 'react';
import { Mail, Shield, Key, Send, CheckCircle, RefreshCw } from 'lucide-react';

export const ContactApp = () => {
  const [tab, setTab] = useState<'compose' | 'socials' | 'keys'>('compose');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    setTimeout(() => { setStatus('done'); setForm({ name: '', email: '', subject: '', message: '' }); }, 1500);
  };

  const tabs = [
    { id: 'compose' as const, icon: Mail, label: 'Send Message' },
    { id: 'socials' as const, icon: Shield, label: 'Accounts' },
    { id: 'keys' as const, icon: Key, label: 'Security' },
  ];

  return (
    <div className="h-full flex text-white/90 bg-[#1c1c1e] overflow-hidden">
      {/* Sidebar */}
      <div className="w-[160px] bg-[#252528] border-r border-white/5 flex flex-col p-2 gap-0.5 text-[12px] font-medium shrink-0">
        <span className="text-[9px] text-white/30 font-bold uppercase tracking-wider px-2 py-1.5">Channels</span>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left transition-all cursor-pointer ${
              tab === t.id ? 'bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white' : 'hover:bg-white/5 text-white/65'
            }`}>
            <t.icon size={13} /><span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-5">
        {tab === 'compose' && (
          <div className="max-w-[380px] mx-auto flex flex-col gap-3.5">
            <div>
              <h2 className="text-[15px] font-bold text-white">Compose Message</h2>
              <p className="text-[11px] text-white/40">Send a direct message to Sudarshan's inbox.</p>
            </div>

            {status === 'done' ? (
              <div className="flex flex-col items-center py-8 gap-3 liquid-glass-subtle rounded-2xl">
                <CheckCircle size={36} className="text-[#34C759]" />
                <h4 className="text-[13px] font-bold">Message Sent!</h4>
                <p className="text-[11px] text-white/45 px-6 text-center">Thank you for reaching out. I'll respond shortly.</p>
                <button onClick={() => setStatus('idle')} className="mt-1 px-3 py-1 text-[10px] font-semibold liquid-glass-subtle rounded-lg cursor-pointer hover:bg-white/8 text-white/70">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3 select-text">
                {[
                  { key: 'name', label: 'Full Name', type: 'text', ph: 'John Doe', req: true },
                  { key: 'email', label: 'Email', type: 'email', ph: 'john@example.com', req: true },
                  { key: 'subject', label: 'Subject', type: 'text', ph: 'Collaboration proposal', req: false },
                ].map(f => (
                  <div key={f.key} className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-white/45">{f.label}</label>
                    <input type={f.type} required={f.req} placeholder={f.ph}
                      value={(form as any)[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      disabled={status === 'sending'}
                      className="w-full bg-[#2c2c2e] border border-white/8 rounded-lg px-3 py-2 text-[12px] text-white outline-none focus:border-[#007AFF] focus:ring-1 focus:ring-[#007AFF]/30 transition-all placeholder-white/25" />
                  </div>
                ))}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-white/45">Message</label>
                  <textarea required rows={3} placeholder="Write your message..."
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    disabled={status === 'sending'}
                    className="w-full bg-[#2c2c2e] border border-white/8 rounded-lg px-3 py-2 text-[12px] text-white outline-none focus:border-[#007AFF] focus:ring-1 focus:ring-[#007AFF]/30 transition-all resize-none placeholder-white/25" />
                </div>
                <button type="submit" disabled={status === 'sending'}
                  className="w-full py-2 mt-1 rounded-lg bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white text-[11px] font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 hover:brightness-110">
                  {status === 'sending' ? <><RefreshCw size={12} className="animate-spin" />Sending...</> : <><Send size={12} />Send Mail</>}
                </button>
              </form>
            )}
          </div>
        )}

        {tab === 'socials' && (
          <div className="max-w-[380px] mx-auto flex flex-col gap-3">
            <h2 className="text-[15px] font-bold text-white">Connected Accounts</h2>
            {[
              { name: 'LinkedIn', handle: '/in/sudarshan-date', url: 'https://linkedin.com/in/sudarshan-date', color: 'text-[#0A66C2]' },
              { name: 'GitHub', handle: '@SudarshanProCoder', url: 'https://github.com/SudarshanProCoder', color: 'text-white' },
              { name: 'LeetCode', handle: '@sudarshandate', url: 'https://leetcode.com/sudarshandate', color: 'text-[#FFA116]' },
            ].map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between p-3 liquid-glass-subtle rounded-xl hover:bg-white/5 transition-all cursor-pointer">
                <span className="text-[12px] font-semibold">{s.name}</span>
                <span className={`text-[10px] font-mono ${s.color}`}>{s.handle}</span>
              </a>
            ))}
          </div>
        )}

        {tab === 'keys' && (
          <div className="max-w-[380px] mx-auto flex flex-col gap-3">
            <h2 className="text-[15px] font-bold text-white">Contact Information</h2>
            <div className="liquid-glass-subtle rounded-xl p-3 font-mono text-[11px] text-[#34C759] select-text whitespace-pre">
{`Email: sudarshandate21@gmail.com
Phone: +91-8329375636
Location: Mumbai, Maharashtra, India
Availability: Open to opportunities`}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
