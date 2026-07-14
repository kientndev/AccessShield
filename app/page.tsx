import React from 'react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30 flex flex-col">
      
      {/* Navigation */}
      <nav className="w-full border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-white">AccessShield</span>
          </div>
          <Link 
            href="/dashboard" 
            className="text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 transition-colors px-4 py-2 rounded-lg border border-slate-700 shadow-sm"
          >
            Console Login
          </Link>
        </div>
      </nav>

      <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col">
        {/* Hero Unit */}
        <section className="relative py-20 md:py-32 flex flex-col items-center text-center">
          {/* Abstract Glow Backgrounds */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="relative z-10 max-w-4xl flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold mb-8 uppercase tracking-widest shadow-inner">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
              AI-Powered Compliance
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-400 tracking-tight mb-6 drop-shadow-sm">
              Continuous AI-Driven <br className="hidden md:block"/> ADA Compliance Auditing
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              Mitigate the financial risk of predatory lawsuits with next-generation multimodal vision agents. We proactively monitor your dynamic DOM to catch WCAG 2.1 AA violations before they reach production.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <Link 
                href="/dashboard" 
                className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold transition-colors shadow-lg shadow-indigo-600/20 flex items-center justify-center"
              >
                Launch Console
              </Link>
              <button 
                className="w-full sm:w-auto px-6 py-3 bg-slate-900 border border-slate-700 hover:border-slate-500 hover:bg-slate-800 text-slate-300 rounded-lg font-bold transition-colors shadow-sm flex items-center justify-center"
              >
                View Documentation
              </button>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-12 md:py-24 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">Beyond Static Code Checkers</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Traditional tools miss dynamic state changes. Our vision agents see your website exactly as your users do, catching visual contrast and layout issues instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Multimodal Vision Agents', 
                desc: 'Analyzes rendered pixel data and DOM structure simultaneously to find deeply hidden accessibility blockers that headless scrapers miss.', 
                icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' 
              },
              { 
                title: 'Real-time Dashboards', 
                desc: 'Track your compliance score longitudinally. Pinpoint exact HTML elements that fail WCAG standards in a centralized developer workspace.', 
                icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002-2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' 
              },
              { 
                title: 'Developer-First Remediation', 
                desc: 'Get actionable descriptions and raw code snippets detailing exactly why an element fails and the precise remediation steps to fix it.', 
                icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' 
              },
            ].map((feat, i) => (
              <div 
                key={i} 
                className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:bg-slate-800/80 hover:border-indigo-500/40 transition-all group shadow-sm flex flex-col items-start"
              >
                <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-lg flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-colors border border-indigo-500/20 shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feat.icon}></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{feat.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm flex-grow">{feat.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      
    </div>
  );
}
