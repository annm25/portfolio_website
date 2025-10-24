import React from 'react';
import { ArrowDown } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Hero = () => {
  const { hero } = portfolioData;

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${hero.image})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/90 via-[#0a0a0a]/80 to-[#0a0a0a]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center">
        <div className="space-y-6 animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white">
            {hero.name}
          </h1>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-emerald-400">
            {hero.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mt-6">
            {hero.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <button
              onClick={scrollToProjects}
              className="px-8 py-3.5 bg-emerald-500 text-black rounded-full hover:bg-emerald-400 transition-all hover:scale-105 text-sm font-semibold"
            >
              View My Work
            </button>
            <button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 border border-emerald-500 text-emerald-400 rounded-full hover:bg-emerald-500 hover:text-black transition-all hover:scale-105 text-sm font-semibold"
            >
              Get In Touch
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToProjects}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <ArrowDown className="text-emerald-400" size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;