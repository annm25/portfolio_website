import React from 'react';
import { portfolioData } from '../data/mock';
import { Progress } from './ui/progress';
import { Briefcase } from 'lucide-react';

const About = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-24 px-6 lg:px-8 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {about.title}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get to know more about my background and expertise
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image and Bio */}
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-gray-800">
              <img
                src={about.image}
                alt="About"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-4">
              <p className="text-gray-300 leading-relaxed">
                {about.bio}
              </p>
            </div>
          </div>

          {/* Right Column - Skills and Experience */}
          <div className="space-y-8">
            {/* Skills */}
            <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-gray-800">
              <h3 className="text-2xl font-bold text-white mb-6">
                Technical Skills
              </h3>
              <div className="space-y-6">
                {about.skills.map(skill => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-emerald-400 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-gray-800">
              <h3 className="text-2xl font-bold text-white mb-6">
                Work Experience
              </h3>
              <div className="space-y-6">
                {about.experience.map((exp, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <Briefcase className="text-emerald-400" size={20} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold">{exp.role}</h4>
                      <p className="text-emerald-400 text-sm font-medium">{exp.company}</p>
                      <p className="text-gray-500 text-sm mt-1">{exp.period}</p>
                      <p className="text-gray-400 text-sm mt-2">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;