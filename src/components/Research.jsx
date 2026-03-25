'use client';

import { motion } from 'framer-motion';
import { FiFileText, FiExternalLink } from 'react-icons/fi';

const publications = [
  {
    title: 'Deep Learning Approaches for Natural Language Processing in Low-Resource Languages',
    abstract:
      'This paper proposes a novel transfer learning framework for NLP tasks in low-resource Indian languages, achieving state-of-the-art results on multiple benchmarks.',
    venue: 'International Conference on AI & ML (2024)',
    link: '#',
  },
  {
    title: 'Optimizing Graph Algorithms for Large-Scale Social Network Analysis',
    abstract:
      'A study on optimizing Dijkstra and A* algorithms for social graph traversal, introducing a hybrid approach that reduces computation time by 45%.',
    venue: 'Journal of Computer Science Research (2023)',
    link: '#',
  },
];

export default function Research() {
  return (
    <section id="research" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">10. Research</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA]">
            Research & Publications
          </h2>
        </motion.div>

        <div className="space-y-6">
          {publications.map((pub, i) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-6 md:p-8 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-teal/20 to-secondary-cyan/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <FiFileText className="text-primary-teal text-lg" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-[#E6FFFA] mb-2 group-hover:text-primary-teal transition-colors leading-relaxed">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-secondary-cyan/70 mb-3">{pub.venue}</p>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    {pub.abstract}
                  </p>
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary-teal hover:text-secondary-cyan transition-colors"
                  >
                    Read Paper <FiExternalLink className="text-[10px]" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
