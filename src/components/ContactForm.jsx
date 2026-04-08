import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

const ContactForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'General Dentistry',
    date: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', phone: '', service: 'General Dentistry', date: '', message: '' });
    }, 1500);
  };

  const contactInfo = [
    { icon: MapPin, title: 'Our Location', content: '123, Health Avenue, Medical Square, New Delhi - 110001' },
    { icon: Phone, title: 'Phone Number', content: '+91 98765 43210' },
    { icon: Mail, title: 'Email Address', content: 'hello@dentaldoc.com' },
    { icon: Clock, title: 'Opening Hours', content: 'Mon-Sat: 09:00 AM - 08:00 PM' }
  ];

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left Side: Info */}
          <div className="flex-1">
            <h2 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Contact Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
              Ready to Transform <br /> Your Smile?
            </h3>
            <p className="text-slate-600 text-lg mb-12">
              Book your free consultation today or drop by our clinic. 
              Our friendly team is always here to answer your questions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {contactInfo.map((info, i) => (
                <div key={i} className="flex flex-col">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 border border-slate-100 shadow-sm">
                    <info.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="text-primary font-bold mb-1">{info.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{info.content}</p>
                </div>
              ))}
            </div>

            {/* Social Links placeholder */}
            <div className="mt-12 pt-12 border-t border-slate-100">
              <h5 className="text-primary font-bold mb-6">Follow Us On Social Media</h5>
              <div className="flex space-x-4">
                {['FB', 'IG', 'TW', 'LI'].map((social) => (
                  <div key={social} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-400 hover:bg-primary hover:text-white transition-all cursor-pointer">
                    {social}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="flex-1">
            <div className="bg-slate-50 p-10 md:p-12 rounded-[3rem] border border-slate-200 shadow-xl relative min-h-[600px] flex flex-col">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6 flex-grow"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary ml-1">Full Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="John Doe" 
                          className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-primary ml-1">Phone Number</label>
                        <input 
                          required
                          type="tel" 
                          placeholder="+91 XXXXX XXXXX" 
                          className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary ml-1">Select Service</label>
                      <select 
                        className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                      >
                        <option>General Dentistry</option>
                        <option>Teeth Whitening</option>
                        <option>Dental Implants</option>
                        <option>Invisalign</option>
                        <option>Root Canal</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary ml-1">Preferred Date</label>
                      <input 
                        required
                        type="date" 
                        className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary ml-1">Message (Optional)</label>
                      <textarea 
                        rows="4" 
                        placeholder="Tell us about your concern..." 
                        className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-5 bg-accent text-white rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-amber-600 transition-all shadow-xl shadow-amber-500/20 group"
                    >
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      <span>Confirm Appointment Booking</span>
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-20"
                  >
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8">
                      <CheckCircle2 className="w-12 h-12 text-green-600" />
                    </div>
                    <h4 className="text-3xl font-bold text-primary mb-4">Request Received!</h4>
                    <p className="text-slate-600 max-w-xs mx-auto mb-10">
                      Thank you for choosing Dental Doc. Our team will contact you within 24 hours to confirm your slot.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="px-8 py-3 bg-primary text-white rounded-full font-bold hover:bg-slate-800 transition-all"
                    >
                      Send Another Request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
