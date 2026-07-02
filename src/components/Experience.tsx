import React from 'react';
import { motion } from 'motion/react';
import { experiences } from '../data';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono text-teal-400 uppercase tracking-widest font-semibold"
          >
            Employment
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight"
          >
            Work Experience
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-20 bg-gradient-to-r from-teal-400 to-emerald-400 mx-auto rounded-full"
          />
        </div>

        {/* Timeline Layout */}
        <div className="max-w-3xl mx-auto relative pl-6 border-l-2 border-slate-800 space-y-12 py-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              id={`experience-block-${exp.id}`}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Timeline circle badge */}
              <div className="absolute -left-[33px] top-1.5 bg-slate-950 p-1 rounded-full border-2 border-teal-400 group-hover:bg-teal-400 transition-colors duration-300">
                <Briefcase size={12} className="text-teal-400 group-hover:text-slate-950 transition-colors duration-300" />
              </div>

              {/* Experience Card */}
              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-700/80 transition-all shadow-xl space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="inline-flex items-center space-x-1 text-xs font-mono text-teal-400 bg-teal-400/10 px-2.5 py-1 rounded-full font-bold">
                      {exp.company}
                    </span>
                    <h3 className="text-xl font-display font-bold text-white pt-2">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col sm:items-end text-slate-400 font-mono text-xs space-y-1.5">
                    <span className="flex items-center sm:justify-end space-x-1">
                      <Calendar size={12} />
                      <span>{exp.period}</span>
                    </span>
                    <span className="flex items-center sm:justify-end space-x-1">
                      <MapPin size={12} />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 font-medium leading-relaxed italic border-l-2 border-teal-500/40 pl-3">
                  {exp.description}
                </p>

                {/* Accomplishments */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    Key Deliverables & Milestones
                  </h4>
                  <ul className="space-y-2">
                    {exp.bulletPoints.map((point, i) => (
                      <li key={i} className="flex items-start space-x-3 text-sm text-slate-300 leading-relaxed">
                        <CheckCircle2 className="text-teal-400 shrink-0 mt-0.5" size={16} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
