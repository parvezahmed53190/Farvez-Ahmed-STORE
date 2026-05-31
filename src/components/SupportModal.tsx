import React, { useState } from 'react';
import { X, Mail, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SupportModal({ isOpen, onClose }: SupportModalProps) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          onClose();
          setSuccess(false);
          setFormData({ name: '', email: '', subject: '', message: '' });
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative bg-luxury-black border border-white/10 p-8 w-full max-w-md shadow-2xl">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white"><X size={20} /></button>
            <h2 className="text-2xl font-serif font-bold mb-6 text-white">Support Request</h2>
            
            {success ? (
              <div className="text-center py-12 text-gold font-bold">Message sent successfully!</div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Full Name" required className="w-full bg-black/50 border border-white/10 p-3 text-white" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                <input type="email" placeholder="Email Address" required className="w-full bg-black/50 border border-white/10 p-3 text-white" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                <input type="text" placeholder="Subject" required className="w-full bg-black/50 border border-white/10 p-3 text-white" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} />
                <textarea placeholder="Message" required className="w-full bg-black/50 border border-white/10 p-3 text-white h-32" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
                <button type="submit" disabled={loading} className="w-full gold-gradient py-3 font-bold text-black flex items-center justify-center">
                  {loading ? 'Sending...' : 'Send Message'} <Send size={16} className="ml-2" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
