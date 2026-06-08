import React from 'react';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center">Professional Experience</h2>
        <div className="max-w-3xl mx-auto">
          <div className="relative pl-8 pb-12 border-l-2 border-blue-500">
            <Briefcase className="absolute -left-3 top-0 bg-white text-blue-500" />
            <h3 className="text-2xl font-semibold mb-2">Software Engineer</h3>
            <h4 className="text-xl text-gray-600 mb-2">10Pearls</h4>
            <p className="text-gray-700 mb-4">2.5+ years</p>
            <ul className="list-none text-gray-700 space-y-2">
              {[
                "Specialized in full-stack development and backend engineering using MERN stack and Java Spring Boot",
                "Crafted robust APIs and integrated third-party services",
                "Automated deployments using CDKTF on AWS",
                "Contributed to transaction management systems integrated with PayTrace APIs",
                "Developed DNS-based Java applications, handling domains and IP assignments",
                "Optimized databases using MongoDB and PostgreSQL"
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2 mt-2"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

