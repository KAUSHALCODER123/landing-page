'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      description: "Perfect for small teams and startups.",
      priceMonthly: 49,
      priceAnnual: 39,
      features: ["Up to 5 team members", "Basic analytics", "100 automated workflows", "Community support", "API access"],
      popular: false
    },
    {
      name: "Pro",
      description: "For growing teams that need more power.",
      priceMonthly: 99,
      priceAnnual: 79,
      features: ["Up to 20 team members", "Advanced real-time analytics", "Unlimited workflows", "Priority 24/7 support", "Custom integrations"],
      popular: true
    },
    {
      name: "Enterprise",
      description: "Advanced security and control for large orgs.",
      priceMonthly: 249,
      priceAnnual: 199,
      features: ["Unlimited team members", "Custom reporting", "Dedicated success manager", "SSO & Advanced Security", "On-premise deployment option"],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 relative bg-gray-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Simple, transparent <span className="text-gradient">pricing</span>
          </h2>
          
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-7 rounded-full bg-white/10 border border-white/20 relative flex items-center px-1 transition-colors hover:bg-white/20"
            >
              <motion.div 
                layout
                className="w-5 h-5 rounded-full bg-primary"
                animate={{ x: isAnnual ? 26 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm font-medium ${isAnnual ? 'text-white' : 'text-gray-400'}`}>
              Annually <span className="text-secondary ml-1">(Save 20%)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl glass-card transition-transform duration-300 hover:scale-105 flex flex-col ${
                plan.popular ? 'border-primary/50 shadow-[0_0_30px_rgba(79,70,229,0.15)]' : 'border-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-secondary rounded-full text-xs font-bold text-white uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-400 h-10">{plan.description}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white">
                  ${isAnnual ? plan.priceAnnual : plan.priceMonthly}
                </span>
                <span className="text-gray-400">/mo</span>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-semibold transition-all ${
                plan.popular 
                  ? 'bg-white text-gray-950 hover:bg-gray-100 shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
                  : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
              }`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
