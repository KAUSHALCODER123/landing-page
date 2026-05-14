'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ["Analytics", "Workflows", "Integrations", "Security"];

  return (
    <section id="solutions" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            A complete operating system for your <span className="text-gradient">data</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12 overflow-x-auto pb-4 no-scrollbar">
          <div className="flex bg-white/5 p-1 rounded-xl backdrop-blur-sm border border-white/10">
            {tabs.map((tab, idx) => (
              <button
                key={tab}
                onClick={() => setActiveTab(idx)}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 relative ${
                  activeTab === idx ? "text-white" : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {activeTab === idx && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary/20 border border-primary/50 rounded-lg"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content (Mockup) */}
        <div className="relative mx-auto max-w-5xl h-[500px] md:h-[600px] rounded-2xl border border-white/10 bg-gray-900/40 backdrop-blur-xl overflow-hidden glass-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 p-6 flex flex-col"
            >
              <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-4">
                <div className="h-6 w-32 bg-white/10 rounded" />
                <div className="h-6 w-24 bg-white/5 rounded" />
                <div className="ml-auto h-8 w-24 bg-primary rounded-lg flex items-center justify-center">
                   <div className="h-2 w-12 bg-white/50 rounded-full" />
                </div>
              </div>

              {activeTab === 0 && (
                <div className="flex-1 flex gap-6">
                  {/* Sidebar */}
                  <div className="w-1/4 h-full bg-white/5 rounded-xl p-4 flex flex-col gap-3">
                    <div className="h-4 w-1/2 bg-white/10 rounded mb-4" />
                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-8 w-full bg-white/5 rounded-md" />)}
                  </div>
                  {/* Main Chart area */}
                  <div className="w-3/4 flex flex-col gap-6">
                     <div className="flex gap-4">
                       {[1, 2, 3].map(i => (
                         <div key={i} className="flex-1 h-24 bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col justify-end">
                            <div className="h-8 w-16 bg-white/10 rounded" />
                         </div>
                       ))}
                     </div>
                     <div className="flex-1 bg-white/5 rounded-xl border border-white/5 p-4 flex items-end justify-between gap-2">
                        {[40, 50, 30, 70, 80, 45, 90, 100, 60, 85].map((h, idx) => (
                           <div key={idx} className="w-full bg-gradient-to-t from-primary/80 to-secondary/80 rounded-t-sm transition-all hover:brightness-125" style={{ height: `${h}%` }} />
                        ))}
                     </div>
                  </div>
                </div>
              )}

              {activeTab === 1 && (
                <div className="flex-1 flex items-center justify-center bg-[#0a0a0a] rounded-xl relative overflow-hidden">
                  {/* Node based workflow mockup */}
                  <div className="absolute top-1/4 left-1/4 w-32 h-20 bg-gray-800 border border-white/10 rounded-lg shadow-lg flex items-center justify-center">Trigger</div>
                  <div className="absolute top-1/4 left-1/2 w-32 h-20 bg-gray-800 border border-primary/50 rounded-lg shadow-lg flex items-center justify-center shadow-primary/20">Process Data</div>
                  <div className="absolute bottom-1/4 left-1/2 w-32 h-20 bg-gray-800 border border-white/10 rounded-lg shadow-lg flex items-center justify-center">Send Email</div>
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                    <path d="M 330 180 L 460 180" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none" />
                    <path d="M 520 220 L 520 330" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none" />
                  </svg>
                </div>
              )}

              {activeTab === 2 && (
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-4">
                  {Array.from({ length: 12 }).map((_, i) => (
                     <div key={i} className="bg-white/5 border border-white/5 rounded-xl flex items-center justify-center p-6 hover:bg-white/10 transition-colors cursor-pointer">
                        <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center border border-white/10">
                           <div className="w-6 h-6 bg-white/20 rounded-sm" />
                        </div>
                     </div>
                  ))}
                </div>
              )}

              {activeTab === 3 && (
                <div className="flex-1 flex gap-6">
                  <div className="w-1/3 flex flex-col gap-4">
                     <div className="h-32 bg-green-500/10 border border-green-500/20 rounded-xl p-6 flex flex-col justify-center gap-2">
                        <div className="text-green-400 font-bold">System Secure</div>
                        <div className="h-2 w-full bg-green-500/20 rounded-full overflow-hidden">
                           <div className="h-full w-full bg-green-500" />
                        </div>
                     </div>
                     <div className="flex-1 bg-white/5 rounded-xl border border-white/5" />
                  </div>
                  <div className="w-2/3 bg-[#0a0a0a] rounded-xl border border-white/5 font-mono text-xs p-6 text-gray-400 overflow-hidden">
                     {`> Analyzing security protocols...
> Checking firewall rules... [OK]
> Verifying SSL certificates... [OK]
> Scanning for vulnerabilities... [NONE FOUND]
> 
> System is fully optimized and secured.
> SOC2 compliance verified.
> GDPR data residency rules active.`}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
