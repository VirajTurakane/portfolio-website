import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { skills } from '../data';
import { Code, Server, Database, Settings, Sparkles } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'all' | 'frontend' | 'backend' | 'database' | 'tools'>('all');

  const categories = [
    { id: 'all', label: 'All Tech', icon: <Sparkles size={16} /> },
    { id: 'frontend', label: 'Frontend', icon: <Code size={16} /> },
    { id: 'backend', label: 'Backend', icon: <Server size={16} /> },
    { id: 'database', label: 'Database & ORM', icon: <Database size={16} /> },
    { id: 'tools', label: 'Tools & Others', icon: <Settings size={16} /> },
  ];

  const filteredSkills = activeTab === 'all'
    ? skills
    : skills.filter(skill => skill.category === activeTab);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'frontend': return <Code className="text-teal-400" size={18} />;
      case 'backend': return <Server className="text-emerald-400" size={18} />;
      case 'database': return <Database className="text-blue-400" size={18} />;
      default: return <Settings className="text-amber-400" size={18} />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono text-teal-400 uppercase tracking-widest font-semibold"
          >
            Capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight"
          >
            Technical Skillset
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-20 bg-gradient-to-r from-teal-400 to-emerald-400 mx-auto rounded-full"
          />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                id={`skill-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id as any)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-teal-500/20 to-emerald-500/20 text-teal-400 border border-teal-500/30'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          id="skills-grid"
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                id={`skill-card-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4, borderColor: '#334155' }}
                className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:bg-slate-900 transition-all shadow-md group"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-slate-950 rounded-lg group-hover:bg-slate-900 transition-colors">
                      {getCategoryIcon(skill.category)}
                    </div>
                    <h3 className="text-base font-display font-semibold text-white">
                      {skill.name}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded-full font-bold">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800/50">
                  <motion.div
                    className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
