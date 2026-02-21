

import React, { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { LeafSVG } from '../constants';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const Contact: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call (e.g., EmailJS)
    setTimeout(() => {
      // For demonstration, we'll just succeed. In a real app, handle success/error from API.
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });

      // Reset to idle after a few seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 2000);
  };
  
  return (
    <section id="contact" className="py-24 bg-[#2d3a32]">
      <div ref={ref} className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-4xl md:text-5xl font-tangerine text-center text-amber-300 mb-12 text-glow-amber">
          Order Your Custom Leaf Art Today
        </h2>
        
        <div className="max-w-2xl mx-auto">
          {status === 'success' ? (
            <div className="text-center bg-green-900/50 border border-green-500 text-green-300 px-4 py-3 rounded relative" role="alert">
              <strong className="font-bold">Thank you!</strong>
              <span className="block sm:inline"> Your message has been sent. We will get back to you shortly.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="w-full p-3 bg-gray-800/50 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400 text-white" />
              <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="w-full p-3 bg-gray-800/50 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400 text-white" />
              <input type="tel" name="phone" placeholder="Your Phone Number" value={formData.phone} onChange={handleChange} className="w-full p-3 bg-gray-800/50 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400 text-white" />
              <textarea name="message" placeholder="Describe your custom order details..." value={formData.message} onChange={handleChange} required rows={5} className="w-full p-3 bg-gray-800/50 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400 text-white"></textarea>
              
              <div className="text-center">
                 <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="relative inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-gray-900 bg-amber-400 rounded-full overflow-hidden transition-all duration-300 hover:bg-amber-300 transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed group"
                  >
                  <span className="relative z-10 flex items-center gap-2">
                    {status === 'submitting' ? 'Sending...' : 'Submit Order'}
                    <LeafSVG className="w-6 h-6 text-gray-900 transition-transform duration-300 group-hover:rotate-y-180 group-hover:scale-110" />
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;