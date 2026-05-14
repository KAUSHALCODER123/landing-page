'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How difficult is it to integrate with our existing tools?",
      answer: "Not difficult at all. We offer out-of-the-box integrations with over 500 popular tools including Slack, Jira, GitHub, and Salesforce. Our REST API is thoroughly documented for custom integrations."
    },
    {
      question: "Do you offer custom pricing for enterprise teams?",
      answer: "Yes! For teams over 50 users or those requiring custom SLA, dedicated support, and on-premise deployment options, please contact our sales team for a custom quote."
    },
    {
      question: "How secure is my data on your platform?",
      answer: "Security is our top priority. We are SOC2 Type II compliant, GDPR ready, and use AES-256 encryption for data at rest and TLS 1.3 for data in transit. We also offer regular penetration testing reports."
    },
    {
      question: "Can I try before I buy?",
      answer: "Absolutely. Every plan comes with a 14-day free trial, no credit card required. You get full access to all features to ensure it's the right fit for your team."
    },
    {
      question: "What kind of support do you provide?",
      answer: "Starter plans include community support and email support within 24h. Pro plans get priority email support within 4h. Enterprise customers get 24/7 phone support and a dedicated success manager."
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-white/10 bg-white/[0.02] rounded-2xl overflow-hidden backdrop-blur-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-lg font-medium text-white">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
