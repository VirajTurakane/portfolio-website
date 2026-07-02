import React from 'react';
import { motion } from 'motion/react';
import { educations, trainings } from '../data';
import { GraduationCap, Award, BookOpen, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono text-teal-400 uppercase tracking-widest font-semibold"
          >
            Qualifications
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight"
          >
            Education & Certifications
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-20 bg-gradient-to-r from-teal-400 to-emerald-400 mx-auto rounded-full"
          />
        </div>

        {/* Combined Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Academic Education */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-slate-950 rounded-xl border border-slate-800">
                <GraduationCap className="text-teal-400" size={22} />
              </div>
              <h3 className="text-xl font-display font-bold text-white">
                Academic Background
              </h3>
            </div>

            <div className="space-y-6">
              {educations.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  id={`education-card-${edu.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700/80 transition-all shadow-lg space-y-4"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="text-lg font-display font-bold text-white leading-snug">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-slate-400 mt-1">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-teal-400 bg-teal-400/10 px-2.5 py-1 rounded-full font-bold shrink-0">
                      {edu.period}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-900 flex justify-between items-center text-xs font-mono text-slate-400">
                    <span className="flex items-center space-x-1">
                      <BookOpen size={12} className="text-teal-400" />
                      <span>IT / Computer Science</span>
                    </span>
                    <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2.5 py-1 rounded-lg">
                      {edu.score}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Trainings & Certifications */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-slate-950 rounded-xl border border-slate-800">
                <Award className="text-teal-400" size={22} />
              </div>
              <h3 className="text-xl font-display font-bold text-white">
                Trainings & Certifications
              </h3>
            </div>

            <div className="space-y-6">
              {trainings.map((train, index) => (
                <motion.div
                  key={train.id}
                  id={`training-card-${train.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700/80 transition-all shadow-lg space-y-4"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest font-bold">
                        Professional Development
                      </span>
                      <h4 className="text-lg font-display font-bold text-white leading-snug mt-1">
                        {train.title}
                      </h4>
                      <p className="text-sm text-slate-400 mt-1">
                        {train.company}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-teal-400 bg-teal-400/10 px-2.5 py-1 rounded-full font-bold shrink-0">
                      {train.period}
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed font-sans">
                    {train.description}
                  </p>

                  {train.bulletPoints && (
                    <div className="pt-2 border-t border-slate-900 space-y-2">
                      <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
                        Gained Expertise
                      </p>
                      <ul className="space-y-1.5">
                        {train.bulletPoints.map((bp, i) => (
                          <li key={i} className="flex items-start space-x-2 text-xs text-slate-300">
                            <CheckCircle2 className="text-teal-400 shrink-0 mt-0.5" size={12} />
                            <span>{bp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
