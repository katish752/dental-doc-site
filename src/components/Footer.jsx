import { Heart, Instagram, Twitter, Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialIcons = [
    { Icon: Instagram, name: 'Instagram' },
    { Icon: Twitter, name: 'Twitter' },
    { Icon: Linkedin, name: 'Linkedin' }
  ];

  return (
    <footer className="bg-primary pt-24 pb-12 overflow-hidden relative">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center space-x-2">
              <div className="bg-accent p-2 rounded-lg">
                <Heart className="w-6 h-6 text-white fill-current" />
              </div>
              <span className="text-2xl font-bold text-white">Dental Doc</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Providing world-class dental care with a gentle touch. 
              Our clinic combines advanced technology with patient-centered treatment 
              to give you the perfect smile you've always dreamed of.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map(({ Icon, name }, i) => (
                <a key={i} href="#" aria-label={name} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Our Services', 'Case Studies', 'Testimonials', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-slate-400 hover:text-accent transition-colors flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/30" />
                    <span>{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8">Specialties</h4>
            <ul className="space-y-4">
              {['Teeth Whitening', 'Dental Implants', 'Invisalign', 'Root Canal', 'Cosmetic Surgery', 'Child Dentistry'].map((service) => (
                <li key={service} className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="bg-white/5 backdrop-blur-md p-8 rounded-[2rem] border border-white/10">
            <h4 className="text-white font-bold text-lg mb-6">Contact Details</h4>
            <div className="space-y-4">
              <p className="text-slate-400 text-sm leading-relaxed">
                <span className="text-white font-bold block mb-1">Clinic Address:</span>
                123, Health Avenue, Medical Square, New Delhi - 110001
              </p>
              <p className="text-slate-400 text-sm">
                <span className="text-white font-bold block mb-1">Direct Phone:</span>
                +91 98765 43210
              </p>
              <p className="text-slate-400 text-sm">
                <span className="text-white font-bold block mb-1">Email Support:</span>
                hello@dentaldoc.com
              </p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © 2026 Dental Doc Clinic. All rights reserved. Designed for excellence.
          </p>
          <div className="flex space-x-6 text-slate-500 text-sm">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
          </div>
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white shadow-xl hover:bg-amber-600 transition-all hover:-translate-y-1"
          >
            <ArrowUp className="w-6 h-6" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
