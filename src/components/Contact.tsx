import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Trash2, ShieldCheck } from 'lucide-react';
import { personalInfo } from '../data';
import { ContactMessage } from '../types';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isInboxOpen, setIsInboxOpen] = useState(false);

  // Load existing messages on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('viraj_portfolio_messages');
      if (stored) {
        setMessages(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load storage messages', e);
    }
  }, []);

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.name.trim()) errors.name = 'Please provide your name.';
    if (!formData.email.trim()) {
      errors.email = 'Please provide your email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) errors.subject = 'Please enter a message subject.';
    if (!formData.message.trim()) {
      errors.message = 'Please write a message description.';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }
    return errors;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      const result = await response.json();

      if (response.ok && result.status === 'success') {
        const newMessage: ContactMessage = {
          id: `msg-${Date.now()}`,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          timestamp: new Date().toLocaleString(),
        };

        const updated = [newMessage, ...messages];
        setMessages(updated);
        localStorage.setItem('viraj_portfolio_messages', JSON.stringify(updated));

        setIsSubmitting(false);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });

        // Clear success notification after some time
        setTimeout(() => {
          setSubmitStatus('idle');
        }, 8000);
      } else {
        throw new Error(result.error || 'Failed to transmit message through server API.');
      }
    } catch (err: any) {
      console.error('Contact transmission failed:', err);
      setFormErrors({ form: err.message || 'Error transmitting message. Please try again later.' });
      setSubmitStatus('error');
      setIsSubmitting(false);
    }
  };

  const deleteMessage = (id: string) => {
    const updated = messages.filter((m) => m.id !== id);
    setMessages(updated);
    localStorage.setItem('viraj_portfolio_messages', JSON.stringify(updated));
  };

  const clearAllMessages = () => {
    setMessages([]);
    localStorage.removeItem('viraj_portfolio_messages');
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono text-teal-400 uppercase tracking-widest font-semibold"
          >
            Connection
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight"
          >
            Contact Information & Form
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-20 bg-gradient-to-r from-teal-400 to-emerald-400 mx-auto rounded-full"
          />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-display font-bold text-white">
                Let's Build Something Together
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                I am actively seeking software engineering internships, collaborative development opportunities, 
                and innovative open-source contributions. Feel free to leave a direct message via this secured portal.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              {/* Mail Card */}
              <div
                id="contact-info-mail"
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800/80 flex items-center space-x-4"
              >
                <div className="p-3 bg-slate-950 rounded-xl">
                  <Mail className="text-teal-400" size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    Send Direct Email
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm font-semibold text-white hover:text-teal-400 transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div
                id="contact-info-phone"
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800/80 flex items-center space-x-4"
              >
                <div className="p-3 bg-slate-950 rounded-xl">
                  <Phone className="text-teal-400" size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    Call Or WhatsApp
                  </p>
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="text-sm font-semibold text-white hover:text-teal-400 transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div
                id="contact-info-location"
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800/80 flex items-center space-x-4"
              >
                <div className="p-3 bg-slate-950 rounded-xl">
                  <MapPin className="text-teal-400" size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    Hometown Location
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-3xl shadow-2xl relative"
            >
              {/* Secure banner */}
              <div className="absolute top-4 right-4 flex items-center space-x-1 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                <ShieldCheck className="text-emerald-400" size={12} />
                <span className="text-[10px] font-mono text-slate-400 font-medium">Secured Client Vault</span>
              </div>

              <form id="contact-form" onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                      Your Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="e.g. Jane Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full bg-slate-950 border ${
                        formErrors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-800 focus:border-teal-500'
                      } rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors`}
                    />
                    {formErrors.name && (
                      <p className="text-xs text-red-400 font-mono flex items-center space-x-1 pt-1">
                        <AlertCircle size={10} />
                        <span>{formErrors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="e.g. jane@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full bg-slate-950 border ${
                        formErrors.email ? 'border-red-500 focus:border-red-500' : 'border-slate-800 focus:border-teal-500'
                      } rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors`}
                    />
                    {formErrors.email && (
                      <p className="text-xs text-red-400 font-mono flex items-center space-x-1 pt-1">
                        <AlertCircle size={10} />
                        <span>{formErrors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    Message Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="e.g. Internship Opportunity / Collaboration"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-950 border ${
                      formErrors.subject ? 'border-red-500 focus:border-red-500' : 'border-slate-800 focus:border-teal-500'
                      } rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors`}
                  />
                  {formErrors.subject && (
                    <p className="text-xs text-red-400 font-mono flex items-center space-x-1 pt-1">
                      <AlertCircle size={10} />
                      <span>{formErrors.subject}</span>
                    </p>
                  )}
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    Message Content
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Write details here (minimum 10 characters)..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-950 border ${
                      formErrors.message ? 'border-red-500 focus:border-red-500' : 'border-slate-800 focus:border-teal-500'
                      } rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors resize-none`}
                  />
                  {formErrors.message && (
                    <p className="text-xs text-red-400 font-mono flex items-center space-x-1 pt-1">
                      <AlertCircle size={10} />
                      <span>{formErrors.message}</span>
                    </p>
                  )}
                </div>

                {/* Status indicator alerts */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      id="form-success-alert"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm px-4 py-3.5 rounded-xl flex items-center space-x-2"
                    >
                      <CheckCircle size={18} />
                      <span>Message sent successfully through the backend server! Check your email.</span>
                    </motion.div>
                  )}

                  {submitStatus === 'error' && Object.keys(formErrors).length > 0 && (
                    <motion.div
                      id="form-error-alert"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3.5 rounded-xl flex items-center space-x-2"
                    >
                      <AlertCircle size={18} />
                      <span>{formErrors.form || 'Please resolve form errors above before continuing.'}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  id="submit-form-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center space-x-2 px-6 py-4 text-sm font-semibold text-slate-900 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-xl hover:from-teal-300 hover:to-emerald-300 transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-teal-500/5 transform hover:-translate-y-0.5 disabled:pointer-events-none"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center space-x-2">
                      <svg className="animate-spin h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Transmitting Message...</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center space-x-2">
                      <span>Transmit Message</span>
                      <Send size={16} />
                    </span>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Simulated Live Messages Sandbox */}
            {messages.length > 0 && (
              <motion.div
                id="outbox-vault"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 bg-slate-900 border border-slate-800 rounded-3xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <button
                    id="toggle-inbox-btn"
                    onClick={() => setIsInboxOpen(!isInboxOpen)}
                    className="flex items-center space-x-2 text-xs font-mono text-slate-400 hover:text-white cursor-pointer transition-colors"
                  >
                    <span>{isInboxOpen ? 'Collapse' : 'Expand'} Sandbox Outbox ({messages.length})</span>
                  </button>

                  <button
                    id="clear-inbox-btn"
                    onClick={clearAllMessages}
                    className="flex items-center space-x-1.5 text-xs font-mono text-red-400 hover:text-red-300 cursor-pointer transition-colors"
                  >
                    <Trash2 size={12} />
                    <span>Clear Vault</span>
                  </button>
                </div>

                <AnimatePresence>
                  {isInboxOpen && (
                    <motion.div
                      id="inbox-list"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4 max-h-[300px] overflow-y-auto pr-2 pt-2 border-t border-slate-800/60"
                    >
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          id={`msg-${msg.id}`}
                          className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-start gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-bold text-white">{msg.name}</span>
                              <span className="text-[10px] font-mono text-slate-500">({msg.email})</span>
                            </div>
                            <p className="text-xs font-mono text-teal-400 font-bold">{msg.subject}</p>
                            <p className="text-xs text-slate-400 leading-relaxed pt-1">{msg.message}</p>
                            <p className="text-[9px] font-mono text-slate-600 pt-1">{msg.timestamp}</p>
                          </div>
                          <button
                            id={`delete-msg-${msg.id}`}
                            onClick={() => deleteMessage(msg.id)}
                            className="text-slate-600 hover:text-red-400 cursor-pointer transition-colors p-1"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
