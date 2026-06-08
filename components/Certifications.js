import React from 'react';
import { Award } from 'lucide-react';

const certifications = [
  {
    title: "REST API Intermediate Certificate",
    issuer: "HackerRank",
    date: "2023"
  },
  {
    title: "AI Hackathon Runner-up Certificate",
    issuer: "10Pearls",
    date: "2022"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center">Certifications</h2>
        <div className="max-w-3xl mx-auto">
          {certifications.map((cert, index) => (
            <div key={index} className="flex items-start mb-8 bg-gray-50 p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg">
              <div className="mr-4">
                <Award className="h-12 w-12 text-blue-500" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2">{cert.title}</h3>
                <p className="text-gray-600">{cert.issuer} • {cert.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

