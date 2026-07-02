import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data';
import { Project } from '../types';
import { ExternalLink, Github, ArrowRight, X, Calendar, CheckCircle } from 'lucide-react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-15">
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono text-teal-400 uppercase tracking-widest font-semibold"
          >
            My Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight"
          >
            Featured Engineering Projects
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-20 bg-gradient-to-r from-teal-400 to-emerald-400 mx-auto rounded-full"
          />
        </div>

        {/* Project Grid */}
        <div id="projects-list-container" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              id={`project-card-${project.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col justify-between p-8 rounded-3xl bg-slate-950 border border-slate-800 hover:border-slate-700/80 transition-all duration-300 shadow-xl overflow-hidden h-full"
            >
              {/* Decorative light line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-500 to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center space-x-2 text-xs text-teal-400 font-mono">
                    <Calendar size={12} />
                    <span>{project.period}</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-teal-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-400 mt-4 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-mono bg-slate-900 text-slate-300 rounded-lg border border-slate-800/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-900">
                <a
                  id={`project-github-link-${project.id}`}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                >
                  <Github size={16} />
                  <span>Repository</span>
                </a>

                <button
                  id={`project-details-btn-${project.id}`}
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-teal-400 hover:text-teal-300 transition-colors cursor-pointer group/btn"
                >
                  <span>Learn More</span>
                  <ArrowRight size={14} className="transform group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal Detail Box */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              id="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              id="project-modal-box"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Top border glowing */}
              <div className="h-1.5 w-full bg-gradient-to-r from-teal-400 to-emerald-400" />

              {/* Header */}
              <div className="p-6 sm:p-8 flex items-start justify-between border-b border-slate-800/80">
                <div>
                  <div className="inline-flex items-center space-x-2 text-xs text-teal-400 font-mono mb-2">
                    <Calendar size={12} />
                    <span>{selectedProject.period}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  id="close-modal-btn"
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
                <div className="space-y-2">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    Description
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    Core Functional Features
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-2.5 text-sm text-slate-300">
                        <CheckCircle className="text-teal-400 shrink-0 mt-0.5" size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    Technologies Implemented
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-mono bg-slate-950 text-teal-400 rounded-lg border border-teal-500/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="p-6 sm:p-8 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between">
                <a
                  id="modal-github-link"
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-sm text-white rounded-xl transition-all cursor-pointer"
                >
                  <Github size={16} />
                  <span>Source Code</span>
                </a>

                <button
                  id="modal-close-action"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 text-xs font-semibold text-slate-900 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-xl hover:from-teal-300 hover:to-emerald-300 transition-colors cursor-pointer"
                >
                  Close View
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
