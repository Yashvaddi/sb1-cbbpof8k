import React from 'react';
import { Users, Award, Clock, Target } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '12+', label: 'Expert Developers' },
    { icon: Award, value: '3+', label: 'Years Experience' },
    { icon: Clock, value: '100+', label: 'Projects Completed' },
    { icon: Target, value: '95%', label: 'Client Satisfaction' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Who We Are</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A passionate team of highly skilled professionals dedicated to pushing the boundaries of technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Innovating at the Intersection of AI and Development
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We are a team of 12 highly skilled AI and ML-driven Full Stack Web & Mobile Developers with over 3 years of experience. Our expertise spans across the MERN & MEAN tech stacks, with strong integration of AI/ML technologies to build intelligent, scalable, and innovative solutions.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We are passionate about delivering seamless user experiences with cutting-edge technology. Every project we undertake is an opportunity to demonstrate our commitment to excellence and innovation in the ever-evolving tech landscape.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">MERN Stack</span>
              <span className="px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">MEAN Stack</span>
              <span className="px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">AI/ML</span>
              <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Mobile Dev</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <stat.icon className="text-blue-600" size={24} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;