import React from 'react';
import { motion } from 'motion/react';
import { Award, BookOpen, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data';

export default function About() {
  const highlights = [
    {
      icon: <GraduationCap className="text-teal-400" size={24} />,
      title: 'Education',
      desc: 'BE in Information Technology (2024-2027) & Diploma in CSE',
    },
    {
      icon: <Briefcase className="text-teal-400" size={24} />,
      title: 'Current Role',
      desc: 'Full Stack Developer at ZupraTech',
    },
    {
      icon: <MapPin className="text-teal-400" size={24} />,
      title: 'Location',
      desc: 'Based in Pune, Maharashtra, India',
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-500 rounded-full blur-3xl filter" />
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
            Get to Know Me
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight"
          >
            About My Professional Journey
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-20 bg-gradient-to-r from-teal-400 to-emerald-400 mx-auto rounded-full"
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Cards Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                id={`about-highlight-${index}`}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4, borderColor: '#14b8a6' }}
                className="p-6 rounded-2xl bg-slate-950 border border-slate-800 transition-all shadow-md flex items-start space-x-4"
              >
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base font-display font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Bio & Objective */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-slate-950/50 border border-slate-800/80 p-8 rounded-3xl"
            >
              <h3 className="text-lg font-display font-semibold text-teal-400 font-mono mb-4">
                Career Objective
              </h3>
              <p className="text-slate-300 leading-relaxed text-base">
                Aspiring Full Stack Developer with a strong foundation in front-end and back-end technologies. 
                I focus on building highly scalable, modular, and user-centric web systems while leveraging robust 
                engineering patterns to contribute to impactful software development projects in active, dynamic product environments.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-display font-semibold text-white">
                Work Ethic & Growth
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Throughout my academic career and hands-on web development experience, I have dedicated myself 
                to writing highly maintainable, optimized code. Whether implementing modular state machines on 
                the React client or engineering Express backend routers, I maintain a rigorous focus on quality, 
                clean styling with Tailwind CSS, and system responsiveness.
              </p>
              
              <div className="pt-4 grid grid-cols-2 gap-4">
                <div className="border-l-2 border-teal-500 pl-4">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Core Focus
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    Full Stack Architectures
                  </p>
                </div>
                <div className="border-l-2 border-teal-500 pl-4">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Optimization
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    SEO & Performance Tuning
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
