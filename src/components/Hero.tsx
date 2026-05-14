'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-screen">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
        >
          <Sparkles className="w-4 h-4 text-secondary" />
          <span className="text-sm font-medium text-gray-300">Introducing the next generation AI</span>
        </motion.div>

        {/* Headlines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Build Smarter AI Workflows <br className="hidden md:block" />
            <span className="text-gradient">Without Complexity</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Automate operations, analyze data, and deploy intelligent systems faster with our next-generation AI platform. Built for modern teams.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-950 rounded-xl font-medium text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-medium text-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2 backdrop-blur-sm">
            <Play className="w-5 h-5" />
            Watch Demo
          </button>
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 relative mx-auto max-w-5xl"
        >
          <div className="relative rounded-2xl border border-white/10 bg-gray-900/50 backdrop-blur-xl shadow-2xl overflow-hidden p-2">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-50" />
            <div className="rounded-xl overflow-hidden border border-white/5 bg-gray-950/80 relative">
              {/* Fake browser bar */}
              <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2 bg-gray-900/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
              </div>
              {/* Fake dashboard content */}
              <div className="aspect-[16/9] w-full flex items-center justify-center bg-[#0a0a0a]">
                <div className="w-full h-full p-6 flex gap-6">
                  {/* Sidebar */}
                  <div className="w-48 h-full rounded-lg bg-white/5 flex flex-col gap-3 p-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-6 w-full rounded bg-white/5" />
                    ))}
                  </div>
                  {/* Main Content */}
                  <div className="flex-1 h-full flex flex-col gap-6">
                    <div className="h-24 w-full rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 border border-white/5" />
                    <div className="flex-1 flex gap-6">
                      <div className="flex-[2] h-full rounded-lg bg-white/5 p-4 flex flex-col gap-4">
                         <div className="h-4 w-32 bg-white/10 rounded" />
                         <div className="flex-1 w-full border-b border-l border-white/10 flex items-end gap-2 p-2">
                            {[40, 70, 45, 90, 65, 85].map((h, i) => (
                              <div key={i} className="flex-1 bg-primary/40 rounded-t-sm" style={{ height: `${h}%` }} />
                            ))}
                         </div>
                      </div>
                      <div className="flex-1 h-full rounded-lg bg-white/5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -left-12 top-1/4 p-4 rounded-xl glass-card hidden lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">System Active</p>
                <p className="text-xs text-gray-400">99.99% Uptime</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute -right-8 bottom-1/4 p-4 rounded-xl glass-card hidden lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary font-bold">
                AI
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Optimization Complete</p>
                <p className="text-xs text-gray-400">+24% Efficiency</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
