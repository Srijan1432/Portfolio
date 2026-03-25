'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { FiArrowDown, FiGithub, FiFileText } from 'react-icons/fi';

const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false });

const titles = [
  'Data Scientist',
  'Machine Learning Engineer',
  'Problem Solver',
  'Data Analyst',
  'DSA Enthusiast',
  'AI Explorer',
];

function useTypewriter(texts, typingSpeed = 80, deletingSpeed = 40, pauseTime = 2000) {
  const [displayed, setDisplayed] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    let timeout;

    if (!isDeleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, typingSpeed);
    } else if (!isDeleting && charIndex === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, deletingSpeed);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((textIndex + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseTime]);

  return displayed;
}

export default function Hero() {
  const typed = useTypewriter(titles);

  const handleScroll = (e, target) => {
    e.preventDefault();
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 via-transparent to-dark-900" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.4 }}
        >
          <p className="text-primary-teal/80 text-sm md:text-base font-mono tracking-wider mb-4">
            &lt; Hello World /&gt;
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.6 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4"
        >
          <span className="text-[#E6FFFA]">Hi, I&apos;m </span>
          <span className="bg-gradient-to-r from-primary-teal to-secondary-cyan bg-clip-text text-transparent">
            Srijan Kumar
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.8 }}
          className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-6 h-10"
        >
          <span>{typed}</span>
          <span className="inline-block w-0.5 h-7 bg-primary-teal animate-pulse ml-1 align-middle" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.0 }}
          className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Aspiring Data Scientist with strong skills in Python, Data Structures, and Machine
          Learning. Experienced in building web applications and data-driven projects.
          Passionate about problem solving and developing efficient solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => handleScroll(e, '#projects')}
            className="group relative px-8 py-3 rounded-full font-medium text-sm overflow-hidden transition-all duration-300 bg-primary-teal text-[#0A0F14] hover:bg-hover-gold hover:shadow-lg hover:shadow-accent-gold/20"
          >
            <span className="relative z-10 flex items-center gap-2">
              <FiGithub className="text-lg" />
              View Projects
            </span>
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-3 rounded-full font-medium text-sm glass hover:bg-hover-gold hover:text-[#0A0F14] hover:border-hover-gold transition-all duration-300 flex items-center gap-2 text-[#E6FFFA] border border-primary-teal/50"
          >
            <FiFileText className="text-lg" />
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#about"
          onClick={(e) => handleScroll(e, '#about')}
          className="flex flex-col items-center gap-2 text-gray-500 hover:text-primary-teal transition-colors"
        >
          <span className="text-xs font-mono">Scroll Down</span>
          <FiArrowDown className="animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
