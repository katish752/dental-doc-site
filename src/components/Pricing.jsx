import React from 'react';
import { Check, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: 'Basic',
    price: '₹999',
    description: 'Perfect for regular maintenance and checkups.',
    features: [
      'Digital Dental Consultation',
      'Professional Scaling',
      'High-Resolution X-Rays',
      'Oral Health Education',
      '10% Discount on Fillings'
    ],
    highlight: false
  },
  {
    name: 'Standard',
    price: '₹2,499',
    description: 'Our most popular comprehensive smile package.',
    features: [
      'All Basic Plan Features',
      'Professional Polishing',
      'Sensitive Care Treatment',
      'Gum Health Assessment',
      '20% Discount on Whitening',
      'Free Emergency Consult'
    ],
    highlight: true
  },
  {
    name: 'Premium',
    price: '₹5,999',
    description: 'Ultimate care for full restorative goals.',
    features: [
      'All Standard Plan Features',
      'Oral Cancer Screening',
      'Home Whitening Kit',
      'Full Mouth 3D Scan',
      'Priority Booking Slot',
      'Family Discount (Up to 3)'
    ],
    highlight: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Pricing Plans</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6">Affordable Dental Care</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Transparent pricing with no hidden costs. We provide flexible payment options 
            and insurance support to make your smile goals achievable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative p-10 rounded-[2.5rem] border ${
                plan.highlight 
                  ? 'bg-primary border-primary shadow-2xl scale-105 z-10' 
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h4 className={`text-xl font-bold mb-2 ${plan.highlight ? 'text-white' : 'text-primary'}`}>{plan.name}</h4>
                <div className="flex items-baseline space-x-1">
                  <span className={`text-4xl font-black ${plan.highlight ? 'text-white' : 'text-primary'}`}>{plan.price}</span>
                  <span className={plan.highlight ? 'text-slate-400' : 'text-slate-500'}>/ visit</span>
                </div>
                <p className={`mt-4 text-sm leading-relaxed ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-center space-x-3 text-sm">
                    <div className={`p-0.5 rounded-full ${plan.highlight ? 'bg-accent/20 text-accent' : 'bg-green-100 text-green-600'}`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className={plan.highlight ? 'text-slate-300' : 'text-slate-600'}>{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-full font-bold transition-all ${
                plan.highlight 
                  ? 'bg-accent text-white hover:bg-amber-600 shadow-lg shadow-amber-500/30' 
                  : 'bg-slate-100 text-primary hover:bg-slate-200'
              }`}>
                Select Package
              </button>

              <div className={`mt-6 flex items-center justify-center space-x-2 text-xs ${plan.highlight ? 'text-slate-500' : 'text-slate-400'}`}>
                <Info className="w-3.5 h-3.5" />
                <span>GST as applicable</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
