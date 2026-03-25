'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiStar, FiTarget, FiZap } from 'react-icons/fi';
const stats = [
  { icon: FiStar, value: 983, suffix: '', label: 'LeetCode Global Rank — Biweekly Contest 98 (Jan 2024, 21k+ participants)', color: 'from-primary-teal to-cyan-400' },
  { icon: FiTarget, value: 50, suffix: '+', label: 'Top 50 at Binary Blitz Hackathon (Feb 2025, 1.5k+ participants)', color: 'from-secondary-cyan to-violet-400' },
  { icon: FiZap, value: 3, suffix: '+', label: 'Projects Built', color: 'from-accent-gold to-rose-400' },
];

function AnimatedCounter({ value, suffix, inView }) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    let start = 0;
    const duration = 2000;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <span className="text-3xl md:text-4xl font-bold text-[#E6FFFA]">
      {count}{suffix}
    </span>
  );
}

export default function Achievements() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="achievements" className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">07. Achievements</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA]">
            Milestones
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-6 text-center hover:bg-white/5 transition-all duration-300 group"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} mb-4 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300`}>
                <stat.icon className="text-2xl text-[#E6FFFA]" />
              </div>
              <div className="mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={inView} />
              </div>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
