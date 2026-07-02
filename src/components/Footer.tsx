import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand/Signature */}
          <div className="text-center md:text-left space-y-1">
            <span className="text-lg font-display font-bold bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              Viraj Turakane
            </span>
            <p className="text-xs text-slate-500 font-mono">
              Full Stack Software Developer &bull; Pune, India
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center space-x-6">
            <a
              id="footer-github"
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              id="footer-linkedin"
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              id="footer-mail"
              href={`mailto:${personalInfo.email}`}
              className="text-slate-500 hover:text-white transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Back to top scroll button */}
          <button
            id="scroll-to-top-btn"
            onClick={scrollToTop}
            className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all cursor-pointer transform hover:-translate-y-1 hover:border-teal-500/40"
          >
            <ArrowUp size={16} />
          </button>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-8 pt-8 border-t border-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600 font-sans">
            &copy; {new Date().getFullYear()} Viraj Turakane. All rights reserved.
          </p>
          <div className="flex space-x-6 text-[10px] font-mono text-slate-600">
            <span>Built with React 19</span>
            <span>Tailwind CSS</span>
            <span>Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
