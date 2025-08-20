import React from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'AI-Powered eCommerce Recommendations',
      description: 'Advanced machine learning recommendation engine that increased conversion rates by 35% for a major retailer. Built with TensorFlow and React.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['React', 'Node.js', 'TensorFlow', 'MongoDB', 'AWS'],
      category: 'AI/ML',
      impact: '35% increase in conversions'
    },
    {
      title: 'Real-Time Traffic Prediction System',
      description: 'Smart traffic management system using deep learning to predict and optimize traffic flow in urban areas.',
      image: 'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Python', 'PyTorch', 'Angular', 'PostgreSQL', 'Docker'],
      category: 'AI/ML',
      impact: '25% reduction in traffic delays'
    },
    {
      title: 'Custom AI Chatbot for Healthcare',
      description: 'HIPAA-compliant intelligent chatbot that provides medical assistance and appointment scheduling for healthcare providers.',
      image: 'https://images.pexels.com/photos/4154619/pexels-photo-4154619.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Node.js', 'NLP', 'React', 'WebSocket', 'Azure'],
      category: 'AI/ML',
      impact: '60% reduction in call volume'
    },
    {
      title: 'Smart Personal Finance Mobile App',
      description: 'Cross-platform mobile application with AI-driven financial insights and automated expense categorization.',
      image: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['React Native', 'Firebase', 'ML Kit', 'Redux'],
      category: 'Mobile',
      impact: '50K+ downloads'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Work</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing innovative solutions that combine cutting-edge AI/ML with robust full-stack development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:scale-105">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors duration-200">
                    <ExternalLink size={16} className="text-gray-700" />
                  </button>
                  <button className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors duration-200">
                    <Github size={16} className="text-gray-700" />
                  </button>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    {project.impact}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button className="flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-200">
                  Learn More
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;