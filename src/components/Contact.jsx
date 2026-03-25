'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiSend, FiLinkedin, FiGithub, FiMapPin } from 'react-icons/fi';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  const socials = [
    { icon: FiGithub, label: 'GitHub', href: 'https://github.com/Srijan1432', color: 'hover:text-[#E6FFFA]' },
    { icon: FiLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/srijan-kumar-268629295', color: 'hover:text-blue-400' },
    { icon: FiMail, label: 'Email', href: 'mailto:srijankumarmishra80@gmail.com', color: 'hover:text-primary-teal' },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">11. Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA] mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            I&apos;m always open to new opportunities, collaborations, or just a friendly conversation about tech.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-8 space-y-5">
              <div>
                <label htmlFor="contact-name" className="text-xs text-gray-400 mb-1.5 block">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/5 text-sm text-[#E6FFFA] placeholder-gray-600 focus:outline-none focus:border-primary-teal/40 focus:ring-1 focus:ring-primary-teal/20 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="text-xs text-gray-400 mb-1.5 block">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/5 text-sm text-[#E6FFFA] placeholder-gray-600 focus:outline-none focus:border-primary-teal/40 focus:ring-1 focus:ring-primary-teal/20 transition-all"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="text-xs text-gray-400 mb-1.5 block">Message</label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/5 text-sm text-[#E6FFFA] placeholder-gray-600 focus:outline-none focus:border-primary-teal/40 focus:ring-1 focus:ring-primary-teal/20 transition-all resize-none"
                  placeholder="What's on your mind?"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                  submitted
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-primary-teal text-[#0A0F14] hover:bg-hover-gold hover:shadow-lg hover:shadow-accent-gold/20'
                }`}
                disabled={submitted}
              >
                {submitted ? (
                  <>✓ Message Sent!</>
                ) : (
                  <>
                    <FiSend /> Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col justify-between"
          >
            <div className="glass rounded-2xl p-6 md:p-8 mb-6">
              <h3 className="text-lg font-bold text-[#E6FFFA] mb-4">Let&apos;s Connect</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <FiMail className="text-primary-teal" />
                  <span>srijankumarmishra80@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <FiMapPin className="text-secondary-cyan" />
                  <span>India</span>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 md:p-8">
              <h3 className="text-lg font-bold text-[#E6FFFA] mb-4">Social Links</h3>
              <div className="flex gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`w-12 h-12 rounded-xl bg-dark-700 flex items-center justify-center text-gray-500 ${s.color} transition-all duration-300 hover:scale-110 hover:bg-dark-600 border border-white/5`}
                  >
                    <s.icon className="text-lg" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
