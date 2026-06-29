import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Weather Application',
    description: 'A React-based weather application providing real-time weather information.',
    tech: ['React', 'API Integration', 'CSS'],
    github: 'https://github.com/waseemshahbaz/weather-app',
  },
  {
    title: 'Decepti-codes AI',
    description: 'An AI-powered text-based browser extension for an enhanced browsing experience.',
    tech: ['JavaScript', 'AI/ML', 'Browser Extension'],
  },
  {
    title: 'Summarize AI',
    description: 'An AI-based browser extension for summarizing long paragraphs.',
    tech: ['React', 'AI/ML', 'Browser Extension'],
    github: 'https://github.com/waseemshahbaz/react-summary-extension-AI',
  },
  {
    title: 'React Book Store',
    description: 'A full-stack application for managing a book store, built with React and Spring Boot.',
    tech: ['React', 'Spring Boot', 'RESTful API', 'PostgreSQL'],
    github: 'https://github.com/waseemshahbaz/BookStore_frontend',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-background py-24 sm:py-28">
      <div className="container mx-auto max-w-5xl px-6 sm:px-10">
        <p className="font-mono text-sm text-brand">&gt; projects</p>
        <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Projects &amp; personal work
        </h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg hover:shadow-brand/5"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  {project.title}
                </h3>
                <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
              </div>

              <p className="mt-3 flex-grow leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-brand-soft px-3 py-1 font-mono text-xs text-brand"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.github && (
                <div className="mt-6 border-t border-border pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors duration-300 hover:text-brand"
                  >
                    <Github className="h-4 w-4" />
                    View source
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
