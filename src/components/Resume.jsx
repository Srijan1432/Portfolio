'use client';

import { motion } from 'framer-motion';
import { FiDownload, FiAward, FiBriefcase, FiBook, FiCode } from 'react-icons/fi';

const highlights = [
  { icon: FiBook, value: 'B.Tech CSE', label: 'Education', color: 'text-primary-teal' },
  { icon: FiCode, value: '3+', label: 'Projects Built', color: 'text-secondary-cyan' },
  { icon: FiBriefcase, value: '1', label: 'Training', color: 'text-accent-gold' },
  { icon: FiAward, value: '5+', label: 'Certifications', color: 'text-emerald-400' },
];

export default function Resume() {
  return (
    <section id="resume" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">02. Resume</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA] mb-6">
            My Qualifications
          </h2>
        </motion.div>

        {/* Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center hover:bg-white/5 transition-all duration-300 group"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-dark-700 mb-4 ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="text-xl" />
              </div>
              <p className="text-2xl font-bold text-[#E6FFFA] mb-1">{item.value}</p>
              <p className="text-xs text-gray-500">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
