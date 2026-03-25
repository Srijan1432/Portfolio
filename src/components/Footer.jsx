'use client';

import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiHeart, FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5">
      {/* Top decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-teal/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <p className="text-xl font-bold bg-gradient-to-r from-primary-teal to-secondary-cyan bg-clip-text text-transparent mb-1">
              &lt;Srijan Kumar /&gt;
            </p>
            <p className="text-xs text-gray-600">Data Scientist & Problem Solver</p>
          </motion.div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[
              { icon: FiGithub, href: 'https://github.com/Srijan1432', label: 'GitHub' },
              { icon: FiLinkedin, href: 'https://www.linkedin.com/in/srijan-kumar-268629295', label: 'LinkedIn' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-10 h-10 rounded-lg bg-dark-700/50 flex items-center justify-center text-gray-500 hover:text-primary-teal hover:bg-dark-600 transition-all duration-300 border border-white/5"
              >
                <s.icon className="text-base" />
              </a>
            ))}
          </div>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary-teal/10 to-secondary-cyan/10 flex items-center justify-center text-primary-teal hover:from-primary-teal/20 hover:to-secondary-cyan/20 transition-all duration-300 border border-primary-teal/20"
            aria-label="Back to top"
          >
            <FiArrowUp />
          </motion.button>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-gray-600 flex items-center justify-center gap-1">
            Built with <FiHeart className="text-accent-gold text-[10px]" /> by Srijan Kumar · © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
