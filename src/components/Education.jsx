'use client';

import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin, FiBookOpen } from 'react-icons/fi';

const timeline = [
  {
    year: '2023 – 2027',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    cgpa: '7.34',
    coursework: ['Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks', 'Machine Learning', 'Software Engineering'],
  },
  {
    year: '2020 – 2022',
    degree: 'Higher Secondary (XII)',
    institution: 'Bright Career School',
    location: 'Purnea, Bihar',
    percentage: '67%',
    coursework: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Physical Education'],
  },
  {
    year: '2020',
    degree: 'Secondary (X)',
    institution: 'Saraswati Vidya Mandir',
    location: 'Purnea, Bihar',
    percentage: '89%',
    coursework: ['Mathematics', 'Science', 'Sanskrit', 'Social Science', 'English'],
  },
];

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">03. Education</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA]">
            Academic Journey
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary-teal/40 to-transparent md:-translate-x-px" />

          {timeline.map((item, i) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15 }}
              className={`relative mb-12 pl-16 md:pl-0 md:w-1/2 ${
                i % 2 === 0
                  ? 'md:pr-12 md:text-right md:ml-0'
                  : 'md:pl-12 md:ml-auto'
              }`}
            >
              {/* Dot */}
              <div
                className={`absolute left-5 md:left-auto top-2 w-3 h-3 rounded-full bg-primary-teal shadow-lg shadow-primary-teal/40 ${
                  i % 2 === 0 ? 'md:right-[-6.5px]' : 'md:left-[-6.5px]'
                }`}
              />

              <div className="glass rounded-2xl p-6 hover:bg-white/5 transition-all duration-300 group">
                <div className={`flex items-center gap-2 text-primary-teal/70 text-xs font-mono mb-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                  <FiCalendar className="text-xs" />
                  {item.year}
                </div>
                <h3 className="text-lg font-bold text-[#E6FFFA] mb-1 group-hover:text-primary-teal transition-colors">
                  {item.degree}
                </h3>
                <p className="text-gray-400 text-sm mb-1">{item.institution}</p>
                <div className={`flex items-center gap-1 text-gray-500 text-xs mb-3 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                  <FiMapPin className="text-xs" />
                  {item.location}
                </div>
                {item.cgpa && (
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary-teal/10 text-primary-teal border border-primary-teal/20`}>
                    CGPA: {item.cgpa}
                  </div>
                )}
                {item.percentage && (
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-secondary-cyan/10 text-secondary-cyan border border-secondary-cyan/20`}>
                    Score: {item.percentage}
                  </div>
                )}
                {item.coursework.length > 0 && (
                  <div className={`mt-4 flex flex-wrap gap-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                    {item.coursework.map((c) => (
                      <span
                        key={c}
                        className="px-2 py-1 text-[10px] rounded-md bg-dark-700 text-gray-400 border border-white/5"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
