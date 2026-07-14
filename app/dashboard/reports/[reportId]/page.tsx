import React from 'react';
import Link from 'next/link';

export default async function ReportDetail({ params }: { params: Promise<{ reportId: string }> }) {
  const resolvedParams = await params;
  
  // Mock Data mapped closely to convex/schema.ts audit_reports table
  const mockReport = {
    websiteId: resolvedParams.reportId,
    score: 72,
    violationsCount: 3,
    details: {
      violations: [
        { id: 1, tier: 'Critical Blocker', element: '<button id="submit">', description: 'Missing aria-label or text content indicating button purpose. Violates WCAG 2.1 AA 4.1.2.' },
        { id: 2, tier: 'Moderate Risk', element: '<div class="banner">', description: 'Contrast ratio of background to text falls below 4.5:1 requirement.' },
        { id: 3, tier: 'Warning', element: '<img src="/hero.png">', description: 'Image lacks alt attribute.' },
      ]
    }
  };

  // Dynamic visual logic based on score
  const scoreColor = mockReport.score > 80 ? 'text-emerald-400' : mockReport.score > 60 ? 'text-amber-400' : 'text-rose-400';
  const strokeColor = mockReport.score > 80 ? 'stroke-emerald-500' : mockReport.score > 60 ? 'stroke-amber-500' : 'stroke-rose-500';
  
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (mockReport.score / 100) * circumference;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        
        {/* Navigation / Breadcrumb */}
        <nav className="flex items-center text-sm font-medium text-slate-500 mb-2">
          <Link href="/dashboard" className="hover:text-indigo-400 transition-colors">Dashboard</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-300">Report Overview</span>
        </nav>

        {/* Score Banner */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-10 shadow-sm relative overflow-hidden">
          {/* Subtle glow background */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
          
          <div className="relative flex items-center justify-center shrink-0">
            <svg width="140" height="140" className="transform -rotate-90 drop-shadow-lg">
              <circle cx="70" cy="70" r={radius} fill="transparent" stroke="currentColor" strokeWidth="10" className="text-slate-800" />
              <circle 
                cx="70" 
                cy="70" 
                r={radius} 
                fill="transparent" 
                stroke="currentColor" 
                strokeWidth="10" 
                strokeDasharray={circumference} 
                strokeDashoffset={strokeDashoffset} 
                className={`${strokeColor} transition-all duration-1000 ease-out drop-shadow-md`} 
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className={`text-4xl font-extrabold ${scoreColor}`}>{mockReport.score}</span>
            </div>
          </div>
          
          <div className="text-center md:text-left z-10">
            <h1 className="text-3xl font-bold text-white mb-3">Accessibility Report</h1>
            <p className="text-slate-400 max-w-xl leading-relaxed text-lg">
              Based on the multimodal AI audit, this page scored a <span className="font-semibold text-slate-200">{mockReport.score}/100</span>. There are <span className="font-semibold text-rose-400">{mockReport.violationsCount} active violations</span> that require developer attention to meet WCAG 2.1 AA compliance standards.
            </p>
          </div>
        </section>

        {/* Granular Violation Diagnostics */}
        <section>
          <h2 className="text-2xl font-bold mb-6 text-white tracking-tight">Granular Violation Diagnostics</h2>
          <div className="space-y-6">
            {mockReport.details.violations.map((violation) => {
              // Impact tier dynamic styling
              const isCritical = violation.tier === 'Critical Blocker';
              const isModerate = violation.tier === 'Moderate Risk';
              
              const tierStyles = isCritical 
                ? 'border-rose-500/30 bg-rose-500/10 text-rose-400' 
                : isModerate 
                ? 'border-amber-500/30 bg-amber-500/10 text-amber-400' 
                : 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400';

              return (
                <div key={violation.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row gap-8 shadow-sm hover:border-slate-700 transition-colors">
                  
                  {/* Left Column: Visual Placeholder & Tier */}
                  <div className="md:w-1/3 flex flex-col gap-4">
                    <span className={`px-3 py-1 text-xs font-bold rounded-md border inline-flex items-center justify-center w-max uppercase tracking-wider ${tierStyles}`}>
                      {violation.tier}
                    </span>
                    
                    {/* Inspector Frame Preview */}
                    <div className="w-full aspect-video bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-center relative overflow-hidden group shadow-inner">
                      <span className="text-slate-600 text-sm font-medium group-hover:opacity-0 transition-opacity flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        DOM Preview
                      </span>
                      {/* Hover effect to simulate 'Inspector' active state */}
                      <div className="absolute inset-0 bg-indigo-500/10 border-2 border-indigo-500/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-indigo-400 text-xs font-mono px-2 py-1 bg-slate-900 rounded shadow-md border border-indigo-500/30">Highlight Active</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right Column: Descriptions */}
                  <div className="md:w-2/3 flex flex-col justify-center space-y-5">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Target Element</h3>
                      <code className="bg-slate-950 px-4 py-2 rounded-lg text-sm text-indigo-300 font-mono border border-slate-800 block w-full overflow-x-auto shadow-inner">
                        {violation.element}
                      </code>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Compliance Issue</h3>
                      <p className="text-slate-200 leading-relaxed">
                        {violation.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
