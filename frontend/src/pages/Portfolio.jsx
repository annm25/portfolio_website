import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProjectGallery from '../components/ProjectGallery';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <ProjectGallery />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Portfolio;