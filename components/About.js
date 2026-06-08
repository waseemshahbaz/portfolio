import React from 'react';
import { GitlabIcon as GitHub, Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2 text-left">
            <h2 className="text-5xl font-bold mb-4 animate-fade-in">
              <span className="text-emerald-400">Waseem</span> Shahbaz
            </h2>
            <h3 className="text-2xl mb-6 animate-fade-in animation-delay-300 text-emerald-200">
              Software Engineer
            </h3>
            <p className="mb-8 animate-fade-in animation-delay-600 text-gray-300 leading-relaxed">
              Skilled full-stack developer with over 2.5 years of experience, with a passionate focus on React and frontend development. 
              My expertise spans the MERN stack and Java Spring Boot, where I excel at creating engaging user interfaces and responsive designs. 
              I have a keen eye for detail and enjoy crafting beautiful, intuitive web experiences while maintaining robust backend functionality. 
              Beyond technical skills, I'm dedicated to staying current with modern design trends and best practices in frontend development.
            </p>
            <div className="flex space-x-4 animate-fade-in animation-delay-900">
              <a 
                href="https://github.com/waseemshahbaz?tab=repositories" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-emerald-500 hover:bg-emerald-600 p-3 rounded-full transition-all duration-300 transform hover:scale-110"
              >
                <GitHub className="h-6 w-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/waseem-shahbaz-0439a5210/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-emerald-500 hover:bg-emerald-600 p-3 rounded-full transition-all duration-300 transform hover:scale-110"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a 
                href="mailto:waseemshahbaz11@gmail.com" 
                className="bg-emerald-500 hover:bg-emerald-600 p-3 rounded-full transition-all duration-300 transform hover:scale-110"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-emerald-400 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled-RfKSvpHCBxerNnGRCw0rwGNXCUBZoK.jpeg"
                alt="Waseem Shahbaz"
                fill
                style={{ objectFit: 'cover' }}
                className="rounded-full"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

