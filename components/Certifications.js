import React from 'react';
import { Award } from 'lucide-react';

const certifications = [
  {
    title: 'REST API Intermediate Certificate',
    issuer: 'HackerRank',
    date: '2023',
  },
  {
    title: 'AI Hackathon Runner-up Certificate',
    issuer: '10Pearls',
    date: '2022',
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="bg-background py-24 sm:py-28">
      <div className="container mx-auto max-w-3xl px-6 sm:px-10">
        <p className="font-mono text-sm text-brand">&gt; certifications</p>
        <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Certifications &amp; awards
        </h2>

        <div className="mt-14 space-y-4">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-brand/50 hover:shadow-lg hover:shadow-brand/5"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Award className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-sm text-muted-foreground">
                  {cert.issuer} <span className="text-brand">·</span> {cert.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
