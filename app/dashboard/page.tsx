"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { UserButton, useUser, SignUpButton } from '@clerk/nextjs';

export default function Dashboard() {
  const { isSignedIn, isLoaded, user } = useUser();
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);

  useEffect(() => {
    // Check local storage on mount
    const stored = localStorage.getItem('accessshield_has_scanned');
    if (stored === 'true') {
      setHasScanned(true);
    }
  }, []);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    // 1-Scan Anonymous Limit Logic
    if (isLoaded && !isSignedIn && hasScanned) {
      setShowLimitModal(true);
      return;
    }

    setIsScanning(true);
    setError('');
    setScanResult(null);

    try {
      // Connecting the button directly to the API endpoint
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Passing a mocked websiteId for the Convex schema requirements
        body: JSON.stringify({ url, websiteId: 'website_mock_id' }) 
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to complete audit');
      }

      setScanResult(data.data);
      
      // Mark that they have scanned
      if (isLoaded && !isSignedIn) {
        localStorage.setItem('accessshield_has_scanned', 'true');
        setHasScanned(true);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Navigation */}
      <nav className="w-full border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors">AccessShield</span>
          </Link>
          <div className="flex items-center gap-4">
            {isLoaded && isSignedIn ? (
              <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 pl-4 pr-1.5 py-1.5 rounded-full">
                <div className="flex flex-col items-end mr-2">
                  <span className="text-xs font-semibold text-slate-200 leading-none">{user?.fullName || 'Account'}</span>
                  <span className="text-[10px] text-slate-500">{user?.primaryEmailAddress?.emailAddress}</span>
                </div>
                <UserButton afterSignOutUrl="/" />
              </div>
            ) : (
              <span className="text-sm font-medium text-slate-400 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-md">
                Developer Console
              </span>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 py-16">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">Live Compliance Audit</h1>
          <p className="text-slate-400 text-lg">Enter a target URL to trigger the multimodal vision agent sequence.</p>
        </div>

        {/* Console Workspace Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl shadow-indigo-900/5 mb-10">
          <form onSubmit={handleScan} className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow">
              <label htmlFor="url" className="sr-only">Target URL</label>
              <input 
                id="url"
                type="url" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com" 
                required
                className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-lg rounded-xl px-5 py-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-600 shadow-inner"
              />
            </div>
            <button 
              type="submit" 
              disabled={isScanning || !url}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all shadow-lg shadow-indigo-600/20 whitespace-nowrap flex items-center justify-center"
            >
              {isScanning ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : 'Run ADA Audit'}
            </button>
          </form>
          {error && (
            <div className="mt-4 p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg">
              <p className="text-rose-400 text-sm font-medium flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                {error}
              </p>
            </div>
          )}
        </div>

        {/* Clean Loading Skeleton State */}
        {isScanning && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 flex flex-col items-center justify-center space-y-6 shadow-sm">
            <div className="relative flex items-center justify-center w-16 h-16">
              <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
              <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-indigo-400 animate-pulse">AccessShield Vision Agent is capturing screenshot...</h3>
              <p className="text-slate-500 mt-2 text-sm max-w-md mx-auto">Connecting to the Gemini endpoint and analyzing raw pixel layout geometry against WCAG guidelines.</p>
            </div>
          </div>
        )}

        {/* Results View - Mapped JSON Checklist */}
        {scanResult && !isScanning && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Score Banner */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
              
              <div className="relative flex items-center justify-center shrink-0">
                <svg width="120" height="120" className="transform -rotate-90">
                  <circle cx="60" cy="60" r="46" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-slate-800" />
                  <circle 
                    cx="60" cy="60" r="46" 
                    fill="transparent" 
                    stroke="currentColor" 
                    strokeWidth="8" 
                    strokeDasharray={2 * Math.PI * 46} 
                    strokeDashoffset={(2 * Math.PI * 46) - ((scanResult.score || 0) / 100) * (2 * Math.PI * 46)} 
                    className={`${(scanResult.score || 0) > 80 ? 'text-emerald-500' : (scanResult.score || 0) > 60 ? 'text-amber-500' : 'text-rose-500'} transition-all duration-1000 ease-out`} 
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-white">{scanResult.score || 0}</span>
                </div>
              </div>
              
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-white mb-2">Audit Complete</h2>
                <p className="text-slate-400">
                  Detected <span className="font-semibold text-rose-400">{scanResult.violationsCount || 0} active violations</span> blocking WCAG 2.1 AA compliance.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Visual Preview & Pro-Tip */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Website Preview Component */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-md flex flex-col">
                  {/* Browser Mockup Title Bar */}
                  <div className="bg-slate-950 px-4 py-3 flex items-center gap-3 border-b border-slate-800">
                    <div className="flex gap-1.5 shrink-0">
                      <div className="w-3 h-3 rounded-full bg-rose-500/50"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                    </div>
                    <div className="flex-grow bg-slate-900 text-slate-400 text-xs px-3 py-1.5 rounded-md truncate font-mono border border-slate-800/60 text-center">
                      {url}
                    </div>
                  </div>
                  {/* Mock Screenshot Placeholder */}
                  <div className="relative aspect-video bg-slate-800 flex items-center justify-center">
                    {/* Simulated image gradient wrapper */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-slate-800 to-slate-900"></div>
                    <svg className="w-12 h-12 text-slate-700 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    <span className="absolute bottom-3 right-3 text-xs font-semibold bg-slate-950/80 backdrop-blur text-indigo-300 px-2 py-1 rounded shadow-sm border border-slate-800/50">Live DOM Snapshot</span>
                  </div>
                </div>

                {/* Pro-Tip Box */}
                <div className="bg-indigo-950/40 border border-indigo-500/30 rounded-2xl p-6 shadow-inner relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[40px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
                  <div className="flex gap-4 relative z-10">
                    <div className="shrink-0 mt-0.5">
                      <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1.5">AccessShield Pro-Tip</h4>
                      <p className="text-indigo-200/80 text-sm leading-relaxed">
                        Fix critical color contrast issues first. Over <span className="font-semibold text-indigo-300">70% of digital accessibility lawsuits</span> specifically target text elements that fail the WCAG 4.5:1 contrast ratio benchmark.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Diagnostics List */}
              <div className="lg:col-span-7">
                {scanResult.details?.violations && scanResult.details.violations.length > 0 ? (
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white mb-4">Granular Diagnostics</h3>
                    {scanResult.details.violations.map((violation: any, index: number) => (
                      <div key={index} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors shadow-sm">
                        <div className="flex items-start gap-4">
                          <div className="mt-1 shrink-0">
                            <span className="w-8 h-8 rounded bg-rose-500/10 text-rose-400 flex items-center justify-center font-bold text-sm border border-rose-500/20">
                              {index + 1}
                            </span>
                          </div>
                          <div className="flex-grow space-y-3">
                            <p className="text-slate-200 text-sm leading-relaxed font-medium">
                              {typeof violation === 'string' ? violation : violation.description || 'Violation details not provided.'}
                            </p>
                            {violation.element && (
                              <div>
                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Target Element</span>
                                <code className="bg-slate-950 px-3 py-2 rounded-md text-sm text-indigo-300 font-mono border border-slate-800 block w-full overflow-x-auto shadow-inner">
                                  {violation.element}
                                </code>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-8 text-center mt-2">
                    <svg className="w-12 h-12 text-emerald-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <h3 className="text-emerald-400 font-bold text-xl mb-1">Perfect Score</h3>
                    <p className="text-emerald-500/80 text-sm">No critical violations detected on this property.</p>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}
      </main>

      {/* Limit Modal */}
      {showLimitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setShowLimitModal(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            
            <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center justify-center mb-6 mx-auto border border-indigo-500/20">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
            </div>
            
            <h3 className="text-2xl font-bold text-white text-center mb-2">Scan Limit Reached</h3>
            <p className="text-slate-400 text-center mb-8 leading-relaxed">
              You've used your free scan! Sign up for a free AccessShield account to unlock unlimited scans and detailed project histories.
            </p>
            
            <div className="flex flex-col gap-3">
              <SignUpButton mode="modal">
                <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20">
                  Create Free Account
                </button>
              </SignUpButton>
              <button 
                onClick={() => setShowLimitModal(false)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 rounded-xl transition-all"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
