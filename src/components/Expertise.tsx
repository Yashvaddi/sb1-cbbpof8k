import React from 'react';
import { Code, Brain, Smartphone, Cloud, Palette, Cog } from 'lucide-react';

const Expertise = () => {
  const expertise = [
    {
      icon: Code,
      title: 'Full Stack Development',
      description: 'MERN & MEAN',
      skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Angular', 'Vue.js']
    },
    {
      icon: Brain,
      title: 'AI & ML Integration',
      description: 'Intelligent Solutions',
      skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP', 'Deep Learning', 'Computer Vision']
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Cross-Platform',
      skills: ['React Native', 'Flutter', 'iOS Native', 'Android Native', 'Ionic', 'Cordova']
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      description: 'Scalable Infrastructure',
      skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD']
    },
    {
      icon: Palette,
      title: 'UX/UI Design',
      description: 'User-Centered Design',
      skills: ['Figma', 'Adobe XD', 'Tailwind CSS', 'Bootstrap', 'Material-UI', 'Responsive Design']
    },
    {
      icon: Cog,
      title: 'Backend Systems',
      description: 'Robust Architecture',
      skills: ['REST APIs', 'GraphQL', 'Microservices', 'Database Design', 'Redis', 'PostgreSQL']
    },
  ];

  return (
    <section id="expertise" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Technologies & Expertise</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive skill set spans the entire technology stack, from AI algorithms to user interfaces
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertise.map((item, index) => (
            <div key={index} className="group p-8 bg-white border border-gray-200 rounded-xl hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="text-white" size={24} />
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                  <p className="text-gray-500">{item.description}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;