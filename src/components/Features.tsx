'use client';

import { motion } from 'framer-motion';
import { Bot, LineChart, Users, Shield, Zap, Blocks } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Bot className="w-6 h-6 text-primary" />,
      title: "AI Automation",
      description: "Automate repetitive tasks with smart agents that learn from your team's behavior."
    },
    {
      icon: <LineChart className="w-6 h-6 text-secondary" />,
      title: "Real-time Analytics",
      description: "Get actionable insights instantly with beautiful, interactive dashboards."
    },
    {
      icon: <Users className="w-6 h-6 text-purple-400" />,
      title: "Team Collaboration",
      description: "Work seamlessly together with shared workspaces and real-time multiplayer editing."
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-400" />,
      title: "Secure Infrastructure",
      description: "Bank-grade encryption and compliance with SOC2, GDPR, and HIPAA standards."
    },
    {
      icon: <Blocks className="w-6 h-6 text-pink-400" />,
      title: "Workflow Builder",
      description: "Drag-and-drop visual builder to create complex logic without writing a single line of code."
    },
    {
      icon: <Zap className="w-6 h-6 text-yellow-400" />,
      title: "API Integrations",
      description: "Connect with over 500+ tools you already use with our powerful API and webhooks."
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Everything you need to <span className="text-gradient">scale faster</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Powerful features designed to help your team ship better products, automate tedious work, and focus on what matters most.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl glass border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all duration-500" />
              
              <div className="w-12 h-12 rounded-xl bg-gray-900/50 border border-white/10 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 relative z-10">{feature.title}</h3>
              <p className="text-gray-400 relative z-10 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
