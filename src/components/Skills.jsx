'use client';

import { motion } from 'framer-motion';
import {
  SiCplusplus, SiC, SiPython,
  SiHtml5, SiCss, SiJavascript,
  SiPandas, SiScikitlearn,
  SiMysql, SiGit, SiGithub, SiJupyter,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { FiCpu, FiDatabase, FiLayers } from 'react-icons/fi';

const skillCategories = [
  {
    title: 'Programming Languages',
    color: 'from-primary-teal/80 to-primary-teal/20',
    skills: [
      { name: 'C++', level: 85, Icon: SiCplusplus },
      { name: 'Java', level: 88, Icon: FaJava },
      { name: 'C', level: 80, Icon: SiC },
      { name: 'Python', level: 90, Icon: SiPython },
    ],
  },
  {
    title: 'Web Technologies',
    color: 'from-secondary-cyan/80 to-secondary-cyan/20',
    skills: [
      { name: 'HTML', level: 88, Icon: SiHtml5 },
      { name: 'CSS', level: 85, Icon: SiCss },
      { name: 'JavaScript', level: 80, Icon: SiJavascript },
    ],
  },
  {
    title: 'Data & Analytics',
    color: 'from-accent-gold/80 to-accent-gold/20',
    skills: [
      { name: 'Pandas', level: 82, Icon: SiPandas },
      { name: 'Matplotlib', level: 78, Icon: FiCpu },
      { name: 'Machine Learning', level: 75, Icon: SiScikitlearn },
      { name: 'EDA', level: 80, Icon: FiLayers },
    ],
  },
  {
    title: 'Core CS & Tools',
    color: 'from-emerald-400 to-teal-400',
    skills: [
      { name: 'DSA', level: 88, Icon: FiCpu },
      { name: 'OOP', level: 85, Icon: FiLayers },
      { name: 'MySQL', level: 78, Icon: SiMysql },
      { name: 'Git', level: 90, Icon: SiGit },
      { name: 'GitHub', level: 90, Icon: SiGithub },
      { name: 'Jupyter', level: 80, Icon: SiJupyter },
    ],
  },
];

function SkillRing({ name, level, delay, Icon }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (level / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col items-center gap-2 group"
    >
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="6"
          />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={`url(#gradient-${name.replace(/\s+/g, '')})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.3, duration: 1.2, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id={`gradient-${name.replace(/\s+/g, '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d4ff" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          {Icon && <Icon className="text-2xl text-[#E6FFFA]/80 group-hover:text-[#E6FFFA] transition-colors" />}
        </div>
      </div>
      <span className="text-xs text-gray-400 text-center group-hover:text-[#E6FFFA] transition-colors">
        {name}
      </span>
      <span className="text-[10px] text-primary-teal/70">{level}%</span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">04. Skills</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA]">
            Technical Arsenal
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              className="glass rounded-2xl p-6 hover:bg-white/5 transition-all duration-300"
            >
              <h3 className={`text-lg font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-6">
                {category.skills.map((skill, si) => (
                  <SkillRing
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={ci * 0.1 + si * 0.08}
                    Icon={skill.Icon}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
