import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import GallerySlider from './components/GallerySlider';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Ticker />
      <Services />
      <WhyChooseUs />
      <About />
      <GallerySlider />
      <Testimonials />
      <Pricing />
      <BookingForm />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
