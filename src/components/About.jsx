'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiCode, FiCpu, FiGlobe, FiDatabase } from 'react-icons/fi';

const interests = [
  { icon: FiCode, label: 'DSA & Algorithms', color: 'from-primary-teal/80 to-primary-teal/20' },
  { icon: FiGlobe, label: 'Web Development', color: 'from-secondary-cyan/80 to-secondary-cyan/20' },
  { icon: FiCpu, label: 'Artificial Intelligence', color: 'from-accent-gold/80 to-accent-gold/20' },
  { icon: FiDatabase, label: 'System Design', color: 'from-emerald-400 to-teal-400' },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">01. About Me</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA]">
            Who Am I?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-64 md:w-80 aspect-[2/3] rounded-2xl glass gradient-border overflow-hidden animate-float relative">
                <Image
                  src="/profile-pic.jpg"
                  alt="Srijan Kumar"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 pointer-events-none">
                  <p className="text-[#E6FFFA] font-bold text-xl mb-0.5">Srijan Kumar</p>
                  <p className="text-primary-teal text-xs font-mono uppercase tracking-wider">B.Tech CSE</p>
                </div>
              </div>
              {/* Decorative floating dots */}
              <div className="absolute -top-4 -right-4 w-3 h-3 rounded-full bg-primary-teal/20 animate-pulse" />
              <div className="absolute -bottom-3 -left-3 w-4 h-4 rounded-full bg-secondary-cyan/20 animate-pulse" style={{ animationDelay: '1s' }} />
              <div className="absolute top-1/2 -right-8 w-2 h-2 rounded-full bg-accent-gold/20 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>
          </motion.div>

          {/* Right - Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-gray-300 leading-relaxed mb-6">
              I&apos;m an aspiring <span className="text-primary-teal font-medium">Data Scientist</span> and{' '}
              <span className="text-primary-teal font-medium">B.Tech CSE</span> student with strong skills in{' '}
              <span className="text-secondary-cyan">Python</span>, Data Structures, and Machine Learning.
              My journey in tech started with curiosity and evolved into a passion for building
              efficient, impactful solutions.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              I thrive at the intersection of <span className="text-secondary-cyan">data-driven development</span> and{' '}
              <span className="text-primary-teal">problem-solving</span>. Whether it&apos;s crafting web
              applications, building ML models, or optimizing algorithms with DSA, I&apos;m always eager
              to learn and grow. My goal is to build technology that makes a difference.
            </p>

            {/* Interests */}
            <div className="grid grid-cols-2 gap-3">
              {interests.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="glass rounded-xl p-3 flex items-center gap-3 hover:bg-white/5 transition-all duration-300 group"
                >
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`}>
                    <item.icon className="text-[#E6FFFA] text-sm" />
                  </div>
                  <span className="text-xs text-gray-400 group-hover:text-gray-200 transition-colors">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
