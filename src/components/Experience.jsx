'use client';

import { motion } from 'framer-motion';
import { FiCalendar, FiBriefcase, FiMapPin } from 'react-icons/fi';

const experiences = [
  {
    title: 'Java Maestro Training Program',
    company: 'Lovely Professional University',
    location: 'Punjab, India',
    duration: 'Jun 2025 – Jul 2025',
    contributions: [
      'Completed an intensive training program focused on Java GUI development using Swing and AWT',
      'Emphasized event-driven programming and user interface design principles',
      'Implemented interactive desktop applications applying object-oriented principles',
      'Applied layout management and event handling to create responsive, user-friendly interfaces',
      'Tech stacks used: Java, Swing, AWT, Event Handling, Timer Utility, VS Code',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">08. Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA]">
            Work Experience
          </h2>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title + exp.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-6 md:p-8 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#E6FFFA] group-hover:text-primary-teal transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-secondary-cyan text-sm flex items-center gap-1">
                    <FiBriefcase className="text-xs" />
                    {exp.company}
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-2 md:mt-0 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <FiCalendar className="text-xs" />
                    {exp.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiMapPin className="text-xs" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="space-y-2">
                {exp.contributions.map((c, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + j * 0.08 }}
                    className="text-sm text-gray-400 flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-teal/60 mt-1.5 flex-shrink-0" />
                    {c}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
