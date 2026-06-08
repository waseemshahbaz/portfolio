import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "Weather Application",
    description: "A React-based weather application providing real-time weather information.",
    tech: ["React", "API Integration", "CSS"],
    github: "https://github.com/waseemshahbaz/weather-app"
  },
  {
    title: "Decepti-codes AI",
    description: "An AI-powered text-based browser extension for enhanced browsing experience.",
    tech: ["JavaScript", "AI/ML", "Browser Extension"]
  },
  {
    title: "Summarize AI",
    description: "An AI-based browser extension for summarizing long paragraphs.",
    tech: ["React", "AI/ML", "Browser Extension"],
    github: "https://github.com/waseemshahbaz/react-summary-extension-AI"
  },
  {
    title: "React Book Store",
    description: "A full-stack application for managing a book store, built with React and Spring Boot.",
    tech: ["React", "Spring Boot", "RESTful API", "PostgreSQL"],
    github: "https://github.com/waseemshahbaz/BookStore_frontend"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl transform hover:-translate-y-2">
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">{tech}</span>
                  ))}
                </div>
                <div className="flex justify-between">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-blue-500 transition-colors duration-300">
                      <Github className="h-5 w-5 mr-1" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

