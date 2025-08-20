import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: 'John Doe',
      role: 'Team Lead & Full Stack Architect',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      expertise: 'React, Node.js, System Architecture',
      experience: '5+ years',
      description: 'Expert in React, Node.js, and NLP. Over 5 years of experience in building end-to-end full-stack solutions.'
    },
    {
      name: 'Jane Smith',
      role: 'AI/ML Specialist',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      expertise: 'Deep Learning, NLP, Computer Vision',
      experience: '4+ years',
      description: 'Specialized in AI, Deep Learning, and NLP. Led projects in predictive analytics and recommendation systems.'
    },
    {
      name: 'Mike Johnson',
      role: 'Mobile Development Lead',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      expertise: 'React Native, Flutter, iOS/Android',
      experience: '4+ years',
      description: 'Cross-platform mobile expert with extensive experience in React Native and Flutter development.'
    },
    {
      name: 'Sarah Wilson',
      role: 'DevOps & Cloud Architect',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      expertise: 'AWS, Docker, Kubernetes, CI/CD',
      experience: '4+ years',
      description: 'Cloud infrastructure expert specializing in scalable, secure, and automated deployment solutions.'
    },
    {
      name: 'David Brown',
      role: 'MEAN Stack Developer',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
      expertise: 'Angular, Node.js, MongoDB',
      experience: '3+ years',
      description: 'Specialized in MEAN stack development with focus on scalable web applications and APIs.'
    },
    {
      name: 'Emily Davis',
      role: 'UX/UI Designer',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400',
      expertise: 'Figma, Adobe XD, User Research',
      experience: '3+ years',
      description: 'Creative designer focused on user-centered design and creating intuitive digital experiences.'
    }
  ];

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet the Team</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our diverse team of experts brings together years of experience in cutting-edge technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 border border-gray-100">
              <div className="relative mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-gray-500 mb-3">{member.experience} experience</p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{member.description}</p>
                
                <div className="mb-6">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Expertise</p>
                  <p className="text-sm font-medium text-gray-700">{member.expertise}</p>
                </div>

                <div className="flex justify-center space-x-4">
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors duration-200">
                    <Linkedin size={20} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors duration-200">
                    <Github size={20} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-green-600 transition-colors duration-200">
                    <Mail size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Plus 6 more talented developers working behind the scenes</p>
          <div className="inline-flex items-center space-x-2 text-sm text-gray-500">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            <span>Full team of 12+ professionals</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;