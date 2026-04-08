import React from 'react';
import { motion } from 'framer-motion';
import doctorImg from '../assets/doctor.png';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl skew-y-2 hover:skew-y-0 transition-transform duration-500">
              <img 
                src={doctorImg} 
                alt="Dr. Anjali Sharma" 
                className="w-full h-auto object-cover transform scale-110 hover:scale-100 transition-transform duration-700" 
              />
            </div>
            {/* Decriptive Stats Overlays */}
            <div className="absolute -bottom-8 -right-8 z-20 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hidden md:block animate-bounce-slow">
              <span className="text-4xl font-bold text-accent block mb-1">15+</span>
              <span className="text-primary font-bold">Years Experience</span>
            </div>
            <div className="absolute top-12 -left-8 z-20 bg-primary p-6 rounded-3xl shadow-xl hidden md:block">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-white font-bold">98% Success Rate</span>
              </div>
              <span className="text-slate-400 text-xs">Patient Satisfaction</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h2 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Meet Our Specialist</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
              Dr. Anjali Sharma <br />
              <span className="text-slate-500 text-2xl font-medium">BDS, MDS — Chief Dental Surgeon</span>
            </h3>
            
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Dr. Anjali Sharma is a highly skilled dental surgeon with over 15 years of experience 
              in providing comprehensive oral care. Having graduated and post-graduated from the 
              Top Medical Institutes, she specializes in advanced cosmetic and restorative procedures.
            </p>

            <div className="space-y-6 mb-10">
              {[
                { title: 'Educational Excellence', desc: 'MDS from prestigious national institutes.' },
                { title: 'Expert in Cosmetic Surgery', desc: 'Specialized in smile makeovers and veneers.' },
                { title: 'Member of Dental Association', desc: 'Active contributor to dental health research.' }
              ].map((point, i) => (
                <div key={i} className="flex space-x-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-accent font-bold">{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-primary font-bold mb-1">{point.title}</h4>
                    <p className="text-slate-500 text-sm">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-primary">Learn More About Dr. Anjali</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
