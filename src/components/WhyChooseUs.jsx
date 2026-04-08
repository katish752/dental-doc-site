import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, HeartPulse, Clock, CreditCard } from 'lucide-react';

const features = [
  {
    title: 'Advanced Technology',
    desc: 'Modern equipment for precise diagnoses and more effective treatments.',
    icon: Cpu
  },
  {
    title: 'Pain-Free treatments',
    desc: 'Comfort-first approach to all procedures, ensuring a stress-free experience.',
    icon: HeartPulse
  },
  {
    title: 'Flexible Hours',
    desc: 'Opening late and on weekends for your convenience and busy schedule.',
    icon: Clock
  },
  {
    title: 'Easy Payment',
    desc: 'Multiple insurance partners and monthly plans with no interest fees.',
    icon: CreditCard
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
              We Provide The Best Dental <br /> Care For Your Family
            </h3>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Our clinic focuses on patient comfort and high-quality outcomes. We've been 
              serving the community for over 15 years with a team of dedicated specialists. 
              Our mission is to help you achieve the perfect smile while keeping the experience pleasant.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {['Highest Quality Materials', 'Certified Dental Experts', 'Emergency Support 24/7', 'Modern Treatment Tech'].map((item, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="bg-green-100 p-1 rounded-full">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-semibold text-primary">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 bg-slate-50 rounded-3xl border border-slate-200 hover:border-accent/30 hover:bg-white hover:shadow-xl transition-all duration-300"
              >
                <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">{feature.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
