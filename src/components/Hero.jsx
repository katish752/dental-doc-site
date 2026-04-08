import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, Users, Award, Smile, ShieldCheck } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const stats = [
    { label: 'Patients Treated', value: '4,200+', icon: Users },
    { label: 'Years Experience', value: '15+', icon: Award },
    { label: 'Satisfaction Rate', value: '98%', icon: Smile },
    { label: 'Dental Specialists', value: '12', icon: ShieldCheck },
  ];

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-primary overflow-hidden">
      {/* Background Abstract Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-amber-500 blur-[100px]" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-8">
            <div className="flex -space-x-1">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-6 h-6 rounded-full border-2 border-primary bg-slate-300" />
              ))}
            </div>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-amber-400 fill-current" />
              <span className="text-white text-sm font-medium">5.0 Rating on Google — 320 Reviews</span>
            </div>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Your Perfect Smile <br />
            <span className="text-accent italic">Starts Here</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
            Dental Doc — Advanced Dental Care with a Gentle Touch. Experience premium dentistry 
            with world-class technology and a patient-first approach.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
            <button className="w-full sm:w-auto px-8 py-4 bg-accent text-white rounded-full font-bold flex items-center justify-center space-x-2 hover:bg-amber-600 transition-all shadow-xl shadow-amber-500/20 group">
              <span>Book Free Consultation</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white rounded-full font-bold flex items-center justify-center space-x-2 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all">
              <div className="bg-white text-primary p-1 rounded-full">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
              <span>Watch Our Story</span>
            </button>
          </motion.div>

          {/* Floating Stats */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center lg:items-start space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-accent/20 rounded-lg">
                    <stat.icon className="w-6 h-6 text-accent" />
                  </div>
                  <span className="text-3xl font-bold text-white tracking-tight">{stat.value}</span>
                </div>
                <span className="text-slate-400 text-sm font-medium">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
