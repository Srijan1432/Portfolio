'use client';

import { motion } from 'framer-motion';
import { FiCode, FiTrendingUp, FiAward } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank, SiCodeforces, SiKaggle } from 'react-icons/si';

const platforms = [
  {
    name: 'LeetCode',
    icon: SiLeetcode,
    rating: 'Global Rank 983',
    solved: 'Biweekly Contest 98',
    rank: 'Top in 21k+ participants',
    color: 'from-amber-400 to-orange-500',
    link: 'https://leetcode.com/u/SrijanKumar-45/',
  },
  {
    name: 'HackerRank',
    icon: SiHackerrank,
    rating: '5★ C++  |  4★ Java',
    solved: 'DSA Focus',
    rank: 'Java, C++ — Top Skills',
    color: 'from-emerald-400 to-green-500',
    link: 'https://www.hackerrank.com/profile/srijankumarmish1',
  },
  {
    name: 'Binary Blitz',
    icon: FiCode,
    rating: 'Top 50',
    solved: 'Feb 2025',
    rank: 'Among 1.5k+ participants',
    color: 'from-secondary-cyan to-violet-500',
    link: '#',
  },
  {
    name: 'Kaggle',
    icon: SiKaggle,
    rating: 'Contributor',
    solved: '10+ Notebooks',
    rank: 'Data Science',
    color: 'from-cyan-400 to-blue-400',
    link: 'https://kaggle.com/srijan',
  },
];

const hackerRankHighlights = [
  { label: 'C++ Stars', value: '5 ⭐', sub: 'HackerRank' },
  { label: 'Java Stars', value: '4 ⭐', sub: 'HackerRank' },
  { label: 'Focus', value: 'DSA', sub: 'Data Structures & Algorithms' },
  { label: 'Top Skills', value: 'Java, C++', sub: 'Competitive Focus' },
];

export default function Competitive() {
  return (
    <section id="competitive" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">09. Competitive Programming</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA]">
            Coding Profiles &amp; Highlights
          </h2>
        </motion.div>

        {/* Platforms */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {platforms.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass rounded-xl p-5 group hover:bg-white/5 transition-all duration-300 block"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-4 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300`}>
                <p.icon className="text-xl text-[#E6FFFA]" />
              </div>
              <h3 className="text-base font-bold text-[#E6FFFA] mb-3">{p.name}</h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-gray-400">
                  <FiTrendingUp className="text-primary-teal text-xs flex-shrink-0" />
                  <span className="text-[#E6FFFA]">{p.rating}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <FiCode className="text-secondary-cyan text-xs flex-shrink-0" />
                  <span>{p.solved}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <FiAward className="text-accent-gold text-xs flex-shrink-0" />
                  <span>{p.rank}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* HackerRank Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-5">
            <SiHackerrank className="text-emerald-400 text-lg" />
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">// Highlights</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {hackerRankHighlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-dark-800/60 rounded-xl p-4 text-center border border-white/5 hover:border-emerald-400/30 transition-colors"
              >
                <p className="text-xl font-bold text-emerald-400 mb-1">{h.value}</p>
                <p className="text-xs font-semibold text-[#E6FFFA] mb-1">{h.label}</p>
                <p className="text-[10px] text-gray-500">{h.sub}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
