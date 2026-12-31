import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { publications } from '../data';

export default function Publications() {
  return (
    <section id="publications" className="py-14 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 z-10 relative">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-extrabold mb-10 md:mb-20 text-center bg-gradient-to-r from-pink-400 to-rose-500 text-transparent bg-clip-text"
        >
          Research Publications
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-5 md:gap-8 max-w-6xl mx-auto">
          {publications.map((pub, index) => (
            <motion.article
              key={pub.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-5 md:p-8 shadow-2xl hover:border-pink-500/50 transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="p-3 bg-pink-500/10 border border-pink-500/20 rounded-xl text-pink-400">
                  <BookOpen size={24} />
                </div>
                <span className="text-sm bg-white/5 px-3 py-1 rounded-full text-gray-300 border border-white/5">{pub.date}</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-100 leading-snug mb-3">{pub.title}</h3>
              <p className="text-sm text-gray-300 mb-1">{pub.authors}</p>
              <p className="text-sm text-pink-400 font-medium">{pub.journal}</p>
              <p className="text-sm text-gray-400 mb-4">{pub.issue}</p>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6 flex-1">{pub.summary}</p>
              <a
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read paper: ${pub.title}`}
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl transition-colors font-medium text-sm"
              >
                Read Paper <ExternalLink size={16} />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
