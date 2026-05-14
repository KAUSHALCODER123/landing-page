'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      title: "Scale your operations without adding headcount",
      description: "Our AI agents handle the repetitive tasks that eat up your team's time, allowing them to focus on high-impact strategic work.",
      points: [
        "Automate data entry and triage",
        "Process documents 100x faster",
        "24/7 intelligent customer routing"
      ],
      stats: { value: "3.5x", label: "Increase in productivity" },
      reversed: false
    },
    {
      title: "Real-time insights that drive better decisions",
      description: "Stop waiting for weekly reports. Get instant visibility into your most important metrics with beautiful, interactive dashboards that update in real-time.",
      points: [
        "Customizable widget layouts",
        "Automated anomaly detection",
        "One-click PDF report generation"
      ],
      stats: { value: "99%", label: "Data accuracy rate" },
      reversed: true
    }
  ];

  return (
    <section className="py-24 relative bg-gray-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {benefits.map((benefit, index) => (
          <div key={index} className={`flex flex-col md:flex-row gap-12 lg:gap-24 items-center ${benefit.reversed ? 'md:flex-row-reverse' : ''}`}>
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: benefit.reversed ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="flex-1 space-y-6"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                {benefit.title}
              </h3>
              <p className="text-lg text-gray-400">
                {benefit.description}
              </p>
              
              <ul className="space-y-4 pt-4">
                {benefit.points.map((point, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-8 border-t border-white/10 mt-8 flex items-center gap-4">
                <div className="text-4xl font-bold text-white">{benefit.stats.value}</div>
                <div className="text-sm text-gray-400 leading-tight w-24 uppercase tracking-wider font-semibold">{benefit.stats.label}</div>
              </div>
            </motion.div>

            {/* Image / Graphic */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex-1 w-full"
            >
              <div className="aspect-[4/3] rounded-2xl glass-card border border-white/10 p-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
                <div className="w-full h-full bg-[#0a0a0a] rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
                   {/* Abstract graphic representation */}
                   {benefit.reversed ? (
                     <div className="w-full h-full p-8 flex flex-col gap-4">
                       <div className="flex gap-4 h-1/2">
                          <div className="flex-1 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-lg border border-secondary/20" />
                          <div className="flex-1 bg-gradient-to-br from-purple-500/20 to-purple-500/5 rounded-lg border border-purple-500/20" />
                       </div>
                       <div className="flex-1 bg-white/5 rounded-lg border border-white/5" />
                     </div>
                   ) : (
                     <div className="w-full h-full relative">
                        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
                        <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
                        <div className="w-full h-full p-8 flex items-center justify-center">
                           <div className="w-64 h-64 border-[10px] border-white/5 rounded-full border-t-primary border-r-secondary rotate-45 animate-[spin_10s_linear_infinite]" />
                        </div>
                     </div>
                   )}
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
