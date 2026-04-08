import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Quote, Star } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import patientsImg from '../assets/patients.png';

const testimonials = [
  {
    name: 'Rahul Mehta',
    role: 'Painless Smile Makeover',
    content: "The experience was absolutely amazing. I was terrified of dental work, but Dr. Anjali made me feel so comfortable. My new veneers look completely natural!",
    rating: 5
  },
  {
    name: 'Priya Singh',
    role: 'Invisalign Treatment',
    content: "Professional staff and state-of-the-art facility. My aligner treatment was smooth, and the results exceeded my expectations. Highly recommended!",
    rating: 5
  },
  {
    name: 'Amit Verma',
    role: 'Dental Implants',
    content: "The best dental clinic I've ever visited. The technology they use is top-notch, and the pain-management was incredible throughout my implant procedure.",
    rating: 5
  },
  {
    name: 'Sneha Kapur',
    role: 'Pediatric Care',
    content: "My kids actually look forward to visiting the dentist now! The pediatric section is so welcoming and friendly. Thank you Dental Doc team!",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <Quote className="absolute top-10 right-10 w-64 h-64 text-white" />
        <Quote className="absolute bottom-10 left-10 w-64 h-64 text-white rotate-180" />
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Patients Say</h3>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          className="pb-16"
        >
          {testimonials.map((testimonial, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/20 h-full flex flex-col">
                <div className="flex items-center space-x-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-slate-300 text-lg italic leading-relaxed mb-8 flex-grow">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-accent">
                    {/* Using a single image with different object positions for pseudo-avatars */}
                    <img 
                      src={patientsImg} 
                      alt={testimonial.name} 
                      className="w-full h-full object-cover" 
                      style={{ objectPosition: `${idx * 25}% center` }}
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                    <span className="text-slate-400 text-sm">{testimonial.role}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
