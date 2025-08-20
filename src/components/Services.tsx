import React from 'react';
import { Brain, Code, Smartphone, MessageCircle, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Brain,
      title: 'AI & Machine Learning Solutions',
      description: 'Transform your business with intelligent automation and data-driven insights',
      features: [
        'Predictive analytics and forecasting',
        'Recommendation systems',
        'Computer vision applications',
        'Natural Language Processing',
        'Custom AI model development',
        'ML pipeline optimization'
      ],
      price: 'Starting from $15,000'
    },
    {
      icon: Code,
      title: 'Full Stack Development',
      description: 'Scalable web applications built with modern MERN & MEAN stacks',
      features: [
        'React.js & Angular applications',
        'Node.js backend development',
        'Database design & optimization',
        'API development & integration',
        'Cloud deployment & scaling',
        'Performance optimization'
      ],
      price: 'Starting from $10,000'
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Cross-platform mobile solutions that deliver exceptional user experiences',
      features: [
        'React Native development',
        'Flutter applications',
        'Native iOS & Android',
        'App Store optimization',
        'Push notifications',
        'Offline functionality'
      ],
      price: 'Starting from $12,000'
    },
    {
      icon: MessageCircle,
      title: 'AI Consulting & Strategy',
      description: 'Expert guidance to integrate AI/ML technologies into your existing systems',
      features: [
        'AI readiness assessment',
        'Technology stack consulting',
        'Implementation roadmap',
        'Team training & support',
        'Performance monitoring',
        'Ongoing optimization'
      ],
      price: 'Starting from $5,000'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Services We Offer</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology solutions tailored to your business needs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 border border-gray-100">
              <div className="flex items-start mb-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">
                  <service.icon className="text-white" size={28} />
                </div>
                <div className="ml-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">What's Included:</h4>
                <div className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <CheckCircle className="text-green-500 flex-shrink-0 mr-3" size={16} />
                      <span className="text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
                  Get Quote
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Custom Solutions Available</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Need something specific? We specialize in creating tailored solutions that perfectly match your unique requirements and business objectives.
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:transform hover:scale-105">
              Discuss Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;