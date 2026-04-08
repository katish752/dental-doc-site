import React, { useState } from 'react';
import { motion } from 'framer-motion';
import gallery1 from '../assets/gallery1.png';

const GallerySlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isResizing, setIsResizing] = useState(false);

  const handleMouseMove = (e) => {
    if (!isResizing) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const position = (x / rect.width) * 100;
    if (position >= 0 && position <= 100) {
      setSliderPosition(position);
    }
  };

  const cases = [
    { title: 'Smile Makeover', category: 'Veneers' },
    { title: 'Teeth Alignment', category: 'Invisalign' },
    { title: 'Full Restoration', category: 'Implants' }
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Case Studies</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6">Real Transformations</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            See the life-changing results of our specialized treatments. 
            All images are actual transformations performed by our dental experts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Comparison Slider */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden shadow-2xl cursor-col-resize select-none"
            onMouseMove={handleMouseMove}
            onMouseDown={() => setIsResizing(true)}
            onMouseUp={() => setIsResizing(false)}
            onMouseLeave={() => setIsResizing(false)}
          >
            {/* After Image */}
            <div className="absolute inset-0 w-full h-full">
              <img src={gallery1} alt="After" className="w-full h-full object-cover" />
              <div className="absolute bottom-6 right-6 bg-white/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 text-white font-bold text-sm">
                AFTER
              </div>
            </div>

            {/* Before Image (Clipped) */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden" 
              style={{ width: `${sliderPosition}%` }}
            >
              {/* Force the image to stay at 100% width of the parent container to keep perspective fixed */}
              <img 
                src={gallery1} 
                alt="Before" 
                className="absolute inset-0 h-full object-cover grayscale brightness-90" 
                style={{ width: '100vw', maxWidth: 'unset' }} 
              />
              <div className="absolute bottom-6 left-6 bg-primary/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-white font-bold text-sm">
                BEFORE
              </div>
            </div>

            {/* Slider Divider */}
            <div 
              className="absolute inset-y-0 w-1 bg-white shadow-xl z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center">
                <div className="flex space-x-1">
                  <div className="w-1 h-3 bg-slate-300 rounded-full" />
                  <div className="w-1 h-3 bg-slate-300 rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Side Content */}
          <div className="space-y-8">
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-200">
              <h4 className="text-2xl font-bold text-primary mb-4">Patient Transformation</h4>
              <p className="text-slate-600 mb-6 leading-relaxed">
                This patient underwent a full smile makeover using 8 porcelain veneers 
                to correct spacing and discoloration. The procedure was completed in just 
                two visits over 10 days.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="bg-white px-4 py-2 rounded-xl text-primary font-bold text-sm border border-slate-200">8 Veneers</span>
                <span className="bg-white px-4 py-2 rounded-xl text-primary font-bold text-sm border border-slate-200">10 Days Treatment</span>
                <span className="bg-white px-4 py-2 rounded-xl text-primary font-bold text-sm border border-slate-200">Painless Procedure</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cases.map((cse, i) => (
                <div key={i} className="group p-6 bg-white border border-slate-100 rounded-2xl hover:border-accent/30 hover:shadow-lg transition-all cursor-pointer">
                  <span className="text-xs text-accent font-bold uppercase tracking-wider">{cse.category}</span>
                  <h5 className="text-lg font-bold text-primary mt-1">{cse.title}</h5>
                </div>
              ))}
            </div>

            <button className="btn-primary w-full md:w-auto">View Full Gallery</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySlider;
