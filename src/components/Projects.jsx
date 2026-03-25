'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiGithub, FiExternalLink, FiStar } from 'react-icons/fi';

const projects = [
  {
    title: 'Fake News Detection System',
    description:
      'A machine learning-driven web application to classify news articles as real or fake using NLP preprocessing and supervised ML algorithms. Built a Django-based interface enabling users to input text and receive immediate classification results.',
    technologies: ['Python', 'Django', 'Scikit-learn', 'Pandas', 'NumPy', 'TF-IDF', 'NLP'],
    role: 'Full-Stack Developer',
    challenges: 'Implemented TF-IDF vectorization and Logistic Regression / Naïve Bayes models with evaluation metrics.',
    outcomes: 'Built a user-friendly web interface for instant real/fake predictions with reliable accuracy.',
    github: 'https://github.com/Srijan1432',
    demo: '#',
    featured: true,
  },
  {
    title: 'Crime Analysis Dashboard',
    description:
      'An interactive dashboard to analyze crime data by location, type, month, and severity, enabling better pattern recognition and insights. Automated data cleaning and transformation to ensure accurate and dynamic reporting.',
    technologies: ['Microsoft Excel', 'PivotTables', 'Pivot Charts', 'Slicers', 'Power Query', 'Conditional Formatting'],
    role: 'Data Analyst',
    challenges: 'Utilized PivotTables, Pivot Charts, slicers, and conditional formatting to visualize crime hotspots and trends.',
    outcomes: 'Automated data cleaning with Excel formulas and Power Query for accurate dynamic reports.',
    github: 'https://github.com/Srijan1432',
    demo: '#',
    featured: true,
  },
  {
    title: 'Quiz Application',
    description:
      'A desktop-based quiz application using Java Swing with an interactive GUI for multiple-choice questions. Integrated a timer-based system (10 seconds per question) using Java Timer class to enforce time-bound responses.',
    technologies: ['Java', 'Swing', 'AWT', 'Event Handling', 'OOP'],
    role: 'Developer',
    challenges: 'Designed logic for question management, score calculation, and result display with percentage and correct answers.',
    outcomes: 'Built a structured UI using JFrame, JButton, JLabel, JTextArea for clear question display and user interaction.',
    github: 'https://github.com/Srijan1432',
    demo: '#',
    featured: true,
  },
];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-8, 8]), { stiffness: 300, damping: 30 });

  function handleMouse(e) {
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className={`glass rounded-2xl overflow-hidden hover:bg-white/5 transition-all duration-300 group ${
        project.featured ? 'md:col-span-1' : ''
      }`}
    >
      {/* Top accent */}
      <div className="h-1 bg-gradient-to-r from-primary-teal to-secondary-cyan" />

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] bg-primary-teal/10 text-primary-teal border border-primary-teal/20">
                <FiStar className="text-[8px]" /> Featured
              </span>
            )}
          </div>
          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-primary-teal transition-colors"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-secondary-cyan transition-colors"
              aria-label="Live Demo"
            >
              <FiExternalLink />
            </a>
          </div>
        </div>

        <h3 className="text-lg font-bold text-[#E6FFFA] mb-2 group-hover:text-primary-teal transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="mb-3">
          <p className="text-[10px] uppercase tracking-wider text-gray-600 mb-1">Role</p>
          <p className="text-xs text-secondary-cyan">{project.role}</p>
        </div>

        <div className="mb-3">
          <p className="text-[10px] uppercase tracking-wider text-gray-600 mb-1">Challenges & Outcomes</p>
          <p className="text-xs text-gray-500 leading-relaxed">{project.challenges} {project.outcomes}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[10px] rounded-md bg-dark-700 text-gray-400 border border-white/5 group-hover:border-primary-teal/20 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">05. Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA]">
            Things I&apos;ve Built
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: '1000px' }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
