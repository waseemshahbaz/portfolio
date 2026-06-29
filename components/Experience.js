import React from 'react';
import { Briefcase } from 'lucide-react';

const roles = [
  {
    title: 'Software Engineer',
    company: '10Pearls',
    period: '2.5+ years',
    points: [
      'Specialized in full-stack development and backend engineering using the MERN stack and Java Spring Boot',
      'Crafted robust APIs and integrated third-party services',
      'Automated deployments using CDKTF on AWS',
      'Contributed to transaction management systems integrated with PayTrace APIs',
      'Developed DNS-based Java applications, handling domains and IP assignments',
      'Optimized databases using MongoDB and PostgreSQL',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="bg-background py-24 sm:py-28">
      <div className="container mx-auto max-w-3xl px-6 sm:px-10">
        <p className="font-mono text-sm text-brand">&gt; experience</p>
        <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Professional Experience
        </h2>

        <div className="mt-14 space-y-12">
          {roles.map((role) => (
            <div key={role.company} className="relative border-l-2 border-border pl-8">
              <span className="absolute -left-[1.15rem] top-0 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-brand-soft text-brand">
                <Briefcase className="h-4 w-4" />
              </span>

              <h3 className="font-serif text-2xl font-semibold text-foreground">
                {role.title}
              </h3>
              <p className="mt-1 font-mono text-sm text-muted-foreground">
                {role.company} <span className="text-brand">·</span> {role.period}
              </p>

              <ul className="mt-5 space-y-3">
                {role.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
