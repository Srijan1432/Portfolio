'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAward, FiEye, FiX } from 'react-icons/fi';

// Hardcoded initial data from CV
const initialCertificates = [
  {
    name: 'Get Started with Python',
    platform: 'Coursera',
    date: 'February 2024',
    pdfFile: 'Coursera Python certificate.pdf',
  },
  {
    name: 'Peer-to-Peer Protocols and Local Area Networks',
    platform: 'University of Colorado',
    date: 'October 2024',
    pdfFile: 'Computer Network 2.pdf',
  },
  {
    name: 'ChatGPT Made Easy: AI Essentials For Beginners',
    platform: 'Udemy',
    date: 'August 2025',
    pdfFile: 'Gpt 1.pdf',
  },
  {
    name: 'ChatGPT Made Easy: Prompt Engineering',
    platform: 'Udemy',
    date: 'August 2025',
    pdfFile: 'Gpt 2.pdf',
  },
  {
    name: 'ChatGPT Made Easy: Advanced Workflows',
    platform: 'Udemy',
    date: 'August 2025',
    pdfFile: 'Gpt 3.pdf',
  },
  {
    name: 'Computational Theory: Language Principle & Finite Automata Theory',
    platform: 'Infosys',
    date: 'August 2025',
    pdfFile: 'computer networks.pdf',
  },
  {
    name: 'Java Maestro: Hands-on Training on Developing GUI Applications',
    platform: 'Lovely Professional University',
    date: 'July 2025',
    pdfFile: 'JAVA-GUI.pdf',
  },
  {
    name: 'Soft Skills Training',
    platform: 'TCS iON',
    date: '2024',
    pdfFile: 'softSkillThree.pdf',
  },
];

export default function Certificates() {
  const [certs, setCerts] = useState(initialCertificates);
  const [selectedPdf, setSelectedPdf] = useState(null);

  useEffect(() => {
    // Fetch dynamically uploaded PDFs
    fetch('/api/certificates')
      .then(res => res.json())
      .then(data => {
        if (data.files && data.files.length > 0) {
          const fetchedFiles = data.files;
          const merged = [...initialCertificates];
          
          fetchedFiles.forEach(file => {
            // Check if this file is already mapped to an initial certificate
            const exists = merged.find(c => c.pdfFile === file);
            if (!exists) {
              // Create a clean title from the filename
              const title = file.replace('.pdf', '').replace(/-/g, ' ');
              merged.push({
                name: title,
                platform: 'Unknown Issuer',
                date: 'Recently Uploaded',
                pdfFile: file
              });
            }
          });
          setCerts(merged);
        }
      })
      .catch(err => console.error('Failed to load certificates:', err));
  }, []);

  return (
    <section id="certificates" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-teal font-mono text-sm mb-2">06. Certificates</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E6FFFA]">
            Certifications
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.name + i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="glass rounded-xl p-6 group flex flex-col h-full bg-[#111827] border border-accent-gold/40 hover:border-accent-gold hover:shadow-lg hover:shadow-accent-gold/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-dark-700/50 flex items-center justify-center border border-white/5">
                  <FiAward className="text-primary-teal text-xl" />
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-base font-bold text-[#E6FFFA] mb-2 leading-relaxed">
                  {cert.name}
                </h3>
                <p className="text-sm border-l-2 border-secondary-cyan/50 pl-2 text-gray-400 mb-1">{cert.platform}</p>
                <p className="text-xs text-gray-500">{cert.date}</p>
              </div>

              {cert.pdfFile ? (
                <button
                  onClick={() => setSelectedPdf(`/certificates/${encodeURIComponent(cert.pdfFile)}`)}
                  className="mt-6 w-full py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium bg-primary-teal text-[#0A0F14] hover:bg-hover-gold hover:shadow-md hover:shadow-accent-gold/20 transition-all duration-300"
                >
                  <FiEye /> View Certificate
                </button>
              ) : (
                <div className="mt-6 w-full py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium bg-dark-600/50 text-gray-500 cursor-not-allowed border border-white/5">
                  File Unavailable
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Popup Viewer */}
      <AnimatePresence>
        {selectedPdf && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-[#0A0F14]/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-5xl h-[90vh] bg-[#111827] rounded-2xl border border-accent-gold/30 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0A0F14]">
                <h3 className="text-[#E6FFFA] font-medium flex items-center gap-2">
                  <FiAward className="text-primary-teal" /> Certificate Viewer
                </h3>
                <button
                  onClick={() => setSelectedPdf(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 text-gray-400 hover:text-accent-gold transition-colors"
                >
                  <FiX className="text-xl" />
                </button>
              </div>
              <div className="flex-1 w-full bg-[#0A0F14]">
                <iframe
                  src={`${selectedPdf}#toolbar=0&navpanes=0&scrollbar=1`}
                  className="w-full h-full border-none"
                  title="Certificate PDF Viewer"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
