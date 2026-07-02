import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Mail, FileText, Download } from 'lucide-react';
import { personalInfo } from '../data';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    'Full Stack Developer',
    'Information Technology Student',
    'MERN Stack Specialist',
    'Continuous Learner',
  ];

  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseDuration = 2000;

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleType = () => {
      const currentTitle = titles[titleIndex];

      if (!isDeleting) {
        setTypedText(currentTitle.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);

        if (charIndex + 1 === currentTitle.length) {
          timer = setTimeout(() => setIsDeleting(true), pauseDuration);
          return;
        }
      } else {
        setTypedText(currentTitle.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);

        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }

      const nextSpeed = isDeleting ? deletingSpeed : typingSpeed;
      timer = setTimeout(handleType, nextSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, titleIndex]);

  const handleScrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden pt-20"
    >
      {/* Abstract Background Accents */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl filter animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl filter animate-pulse" style={{ animationDelay: '2s' }} />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Main Info */}
          <div className="md:col-span-7 flex flex-col justify-center text-center md:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-slate-900/80 border border-slate-800 px-3 py-1 rounded-full self-center md:self-start"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono text-slate-300 font-medium">Available for Internships & Projects</span>
            </motion.div>

            <div className="space-y-2">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-sm sm:text-base font-mono text-teal-400 font-semibold"
              >
                Hi, my name is
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-none"
              >
                {personalInfo.name}
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-xl sm:text-2xl lg:text-3xl font-display font-semibold text-slate-300 h-10 flex items-center justify-center md:justify-start"
              >
                <span>I'm a&nbsp;</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400 font-bold border-r-2 border-teal-400 animate-caret">
                  {typedText}
                </span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto md:mx-0 font-sans leading-relaxed"
            >
              {personalInfo.bio}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-4"
            >
              <button
                id="hero-contact-button"
                onClick={handleScrollToContact}
                className="inline-flex items-center space-x-2 px-6 py-3.5 text-sm font-semibold text-slate-900 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-xl shadow-lg shadow-teal-500/10 hover:from-teal-300 hover:to-emerald-300 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <span>Get In Touch</span>
                <ArrowRight size={16} />
              </button>

              <a
                id="hero-github-button"
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3.5 text-sm font-semibold text-slate-300 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 hover:text-white transition-all transform hover:-translate-y-0.5"
              >
                <Github size={18} />
                <span>My GitHub</span>
              </a>
            </motion.div>

            {/* Micro Social Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="pt-6 flex items-center justify-center md:justify-start space-x-4 text-slate-500"
            >
              <span className="text-xs font-mono uppercase tracking-wider">Connect:</span>
              <a
                id="hero-social-link-github"
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-400 transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                id="hero-social-link-linkedin"
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-400 transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                id="hero-social-link-mail"
                href={`mailto:${personalInfo.email}`}
                className="hover:text-teal-400 transition-colors"
              >
                <Mail size={18} />
              </a>
            </motion.div>
          </div>

          {/* Avatar Area */}
          <div className="md:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative group w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80"
            >
              {/* Outer decorative ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-teal-500 to-emerald-500 opacity-20 blur-xl group-hover:opacity-45 transition-all duration-500" />
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-teal-400 to-emerald-400 opacity-30 group-hover:opacity-100 transition-all duration-500 blur-sm" />

              {/* Avatar Frame */}
              <div className="absolute inset-0 rounded-3xl bg-slate-900 border-2 border-slate-800 overflow-hidden shadow-2xl flex items-center justify-center">
                <img
                  id="hero-avatar"
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform scale-105 hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback to random picsum avatar if the image is missing or doesn't resolve
                    const img = e.currentTarget;
                    img.src = `https://picsum.photos/seed/viraj/500/500`;
                  }}
                />
              </div>

              {/* Micro badge indicator */}
              <div className="absolute bottom-4 -right-2 bg-slate-900/90 border border-slate-700 px-3 py-1.5 rounded-xl shadow-lg backdrop-blur-md">
                <p className="text-[10px] font-mono text-teal-400 font-bold uppercase tracking-widest">
                  Web & Mobile
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
