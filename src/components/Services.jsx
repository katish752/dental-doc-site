import React from 'react';
import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Sparkles, 
  Layers, 
  AlignCenter, 
  Activity, 
  Baby, 
  Zap, 
  ShieldAlert 
} from 'lucide-react';

const services = [
  {
    title: 'General Dentistry',
    description: 'Routine check-ups, cleanings, and oral health maintenance for a healthy life.',
    icon: Stethoscope,
    color: 'bg-blue-500/10'
  },
  {
    title: 'Teeth Whitening',
    description: 'Professional whitening treatments for a brighter, more confident smile quickly.',
    icon: Sparkles,
    color: 'bg-amber-500/10'
  },
  {
    title: 'Dental Implants',
    description: 'Long-lasting solutions for missing teeth with a natural look and feel.',
    icon: Layers,
    color: 'bg-green-500/10'
  },
  {
    title: 'Invisible Aligners',
    description: 'Straighten your teeth discreetly with our modern aligner technology.',
    icon: AlignCenter,
    color: 'bg-purple-500/10'
  },
  {
    title: 'Root Canal Treatment',
    description: 'Pain-free restorative procedures to save your natural teeth and relieve pain.',
    icon: Activity,
    color: 'bg-red-500/10'
  },
  {
    title: 'Pediatric Dentistry',
    description: 'Specialized dental care designed specifically for children in a friendly environment.',
    icon: Baby,
    color: 'bg-pink-500/10'
  },
  {
    title: 'Cosmetic Dentistry',
    description: 'Complete smile makeovers tailored to your aesthetic goals and personality.',
    icon: Zap,
    color: 'bg-indigo-500/10'
  },
  {
    title: 'Emergency Care',
    description: '24/7 urgent care for unexpected dental problems and acute pain relief.',
    icon: ShieldAlert,
    color: 'bg-orange-500/10'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Professional Solutions</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6">Our Professional Services</h3>
            <p className="text-slate-600 text-lg">
              Comprehensive care for your family's dental health. We offer a wide range of treatments 
              using the latest technology and techniques.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <button className="text-primary font-bold flex items-center space-x-2 text-sm hover:space-x-4 transition-all">
                <span>Learn More</span>
                <span className="w-5 h-[1px] bg-primary group-hover:bg-accent" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
