import { useEffect, useMemo, useState } from 'react';
import {
  Bot,
  BrainCircuit,
  FileText,
  BarChart3,
  Workflow,
  Sparkles,
  MoonStar,
  SunMedium,
  Send,
  Upload,
  BadgeCheck,
  BookOpen,
  ShieldCheck,
  Mic,
  ArrowRight
} from 'lucide-react';

const tabs = ['Dashboard', 'Chat', 'Documents', 'Analytics', 'Workflow', 'Learning'];

const starterCards = [
  {
    title: 'AI Employee Copilot',
    desc: 'Summarize work, draft replies, and accelerate engineering delivery.',
    icon: Bot
  },
  {
    title: 'Knowledge Assistant',
    desc: 'Ground answers in your own documents with RAG-powered retrieval.',
    icon: BrainCircuit
  },
  {
    title: 'Workflow Agent',
    desc: 'Automate reminders, task tracking, and meeting follow-ups.',
    icon: Workflow
  }
];

const features = [
  'Upload PDFs, DOCX, PPT, and CSV files',
  'Generate technical reports, resumes, question papers, and emails',
  'Code debugging and explanation for Python, Java, C++, SQL, and JavaScript',
  'CSV analytics, trends, and visual summaries',
  'Personalized recommendations and secure chat history'
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [darkMode, setDarkMode] = useState(true);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Welcome back. I can help review documents, draft engineering content, debug code, and automate your workflow.' }
  ]);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('Connecting to backend...');

  const renderedTab = useMemo(() => {
    if (activeTab === 'Chat') return 'Chat';
    if (activeTab === 'Documents') return 'Documents';
    if (activeTab === 'Analytics') return 'Analytics';
    if (activeTab === 'Workflow') return 'Workflow';
    if (activeTab === 'Learning') return 'Learning';
    return 'Dashboard';
  }, [activeTab]);

  useEffect(() => {
    fetch('/api/health').then((response) => response.json()).then((data) => setStatus(data.status === 'ok' ? 'Backend connected' : 'Backend unavailable')).catch(() => setStatus('Backend unavailable'));
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const content = input.trim();
    setMessages((prev) => [...prev, { role: 'user', text: content }]);
    setInput('');
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content })
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'The backend is currently unavailable. Please start the API service.' }]);
    }
  };

  return (
    <div className={darkMode ? 'min-h-screen bg-slate-950 text-slate-100' : 'min-h-screen bg-slate-50 text-slate-900'}>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:px-8">
        <header className={darkMode ? 'rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-cyan-950/20' : 'rounded-3xl border border-slate-200 bg-white p-5 shadow-lg'}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-cyan-500/20 p-3 text-cyan-400"><Sparkles size={24} /></div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">EngineerAI Copilot</p>
                  <h1 className="text-2xl font-semibold">AI-powered engineering workspace</h1>
                </div>
              </div>
              <p className={darkMode ? 'mt-2 text-sm text-slate-400' : 'mt-2 text-sm text-slate-600'}>Built for document intelligence, coding assistance, analytics, and autonomous delivery workflows.</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setDarkMode(!darkMode)} className={darkMode ? 'rounded-full border border-slate-700 bg-slate-800 p-2' : 'rounded-full border border-slate-200 bg-slate-100 p-2'}>
                {darkMode ? <SunMedium size={18} /> : <MoonStar size={18} />}
              </button>
              <button className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">Launch workspace</button>
            </div>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[260px,1fr]">
          <aside className={darkMode ? 'rounded-3xl border border-slate-800 bg-slate-900/80 p-4 shadow-2xl shadow-cyan-950/20' : 'rounded-3xl border border-slate-200 bg-white p-4 shadow-lg'}>
            <div className="flex items-center gap-2 rounded-2xl bg-cyan-500/10 p-3 text-cyan-400">
              <BadgeCheck size={18} />
              <span className="text-sm font-medium">Secure, enterprise-ready experience</span>
            </div>
            <nav className="mt-6 space-y-2">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-sm font-medium transition ${activeTab === tab ? 'bg-cyan-500/15 text-cyan-300' : darkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'}`}>
                  <span>{tab}</span>
                  <ArrowRight size={16} />
                </button>
              ))}
            </nav>
            <div className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-300">
              <div className="flex items-center gap-2"><ShieldCheck size={16} /> Secure auth enabled</div>
              <p className="mt-2 text-xs text-emerald-200">JWT-backed auth, encrypted history, and role-based access ready.</p>
            </div>
          </aside>

          <main className="space-y-6">
            <section className="grid gap-4 md:grid-cols-3">
              {starterCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className={darkMode ? 'rounded-3xl border border-slate-800 bg-slate-900/70 p-4' : 'rounded-3xl border border-slate-200 bg-white p-4'}>
                    <div className="mb-3 inline-flex rounded-2xl bg-cyan-500/10 p-2 text-cyan-400"><Icon size={20} /></div>
                    <h3 className="text-lg font-semibold">{card.title}</h3>
                    <p className={darkMode ? 'mt-2 text-sm text-slate-400' : 'mt-2 text-sm text-slate-600'}>{card.desc}</p>
                  </div>
                );
              })}
            </section>

            <section className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
              <div className={darkMode ? 'rounded-3xl border border-slate-800 bg-slate-900/80 p-5' : 'rounded-3xl border border-slate-200 bg-white p-5'}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">{renderedTab}</p>
                    <h2 className="text-xl font-semibold">Premium engineering copilot experience</h2>
                  </div>
                  <div className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-400">Live</div>
                </div>
                <div className="mt-5 grid gap-3">
                  {features.map((feature) => (
                    <div key={feature} className={darkMode ? 'flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-800/50 p-3' : 'flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3'}>
                      <div className="mt-0.5 rounded-full bg-cyan-500/10 p-2 text-cyan-400"><Sparkles size={14} /></div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={darkMode ? 'rounded-3xl border border-slate-800 bg-slate-900/80 p-5' : 'rounded-3xl border border-slate-200 bg-white p-5'}>
                <div className="flex items-center gap-2 text-cyan-400"><BookOpen size={18} /> Learning overview</div>
                <div className="mt-4 space-y-3">
                  {[
                    ['Next milestone', 'Build a RAG document assistant'],
                    ['Recommended project', 'AI workflow automation dashboard'],
                    ['Weekly goal', 'Solve 5 coding problems in Python and SQL']
                  ].map(([label, value]) => (
                    <div key={label} className={darkMode ? 'rounded-2xl border border-slate-800 bg-slate-800/60 p-3' : 'rounded-2xl border border-slate-200 bg-slate-50 p-3'}>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{label}</p>
                      <p className="mt-1 font-medium">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className={darkMode ? 'rounded-3xl border border-slate-800 bg-slate-900/80 p-5' : 'rounded-3xl border border-slate-200 bg-white p-5'}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">AI chat</p>
                  <h3 className="text-xl font-semibold">Ask anything about documents, code, analytics, or work</h3>
                </div>
                <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">{status}</div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
                  <Mic size={14} /> Voice-ready
                </div>
              </div>
              <div className="mt-4 space-y-3 rounded-3xl border border-slate-800 bg-slate-950/70 p-4">
                {messages.map((message, index) => (
                  <div key={`${message.role}-${index}`} className={`max-w-3xl rounded-2xl px-4 py-3 ${message.role === 'assistant' ? 'bg-slate-800 text-slate-100' : 'ml-auto bg-cyan-500 text-slate-950'}`}>
                    {message.text}
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-3 md:flex-row">
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask for a report, debug code, or summarize a document..." className={darkMode ? 'flex-1 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none' : 'flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none'} />
                <div className="flex gap-2">
                  <button className={darkMode ? 'rounded-2xl border border-slate-700 bg-slate-800 p-3' : 'rounded-2xl border border-slate-200 bg-slate-100 p-3'}><Upload size={18} /></button>
                  <button onClick={sendMessage} className="rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950"><Send size={18} /></button>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
