import React from 'react';
import { GitlabIcon as GitHub, Linkedin, Mail } from 'lucide-react';

const navItems = ['About', 'Experience', 'Projects', 'Certifications'];

const socials = [
  { label: 'GitHub', href: 'https://github.com/waseemshahbaz?tab=repositories', Icon: GitHub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/waseem-shahbaz-0439a5210/', Icon: Linkedin },
  { label: 'Email', href: 'mailto:waseemshahbaz11@gmail.com', Icon: Mail },
];

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto max-w-5xl px-6 py-14 sm:px-10">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <a href="#about" className="font-serif text-2xl font-semibold text-foreground">
              Waseem Shahbaz<span className="text-brand">.</span>
            </a>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Software engineer crafting thoughtful, full-stack web experiences.
            </p>
            <div className="mt-5 flex items-center gap-1">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="rounded-full p-2.5 text-muted-foreground transition-colors duration-300 hover:bg-secondary hover:text-brand"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <nav className="flex flex-col gap-3">
            <p className="font-mono text-sm text-brand">&gt; navigate</p>
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-muted-foreground transition-colors duration-300 hover:text-brand"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Waseem Shahbaz. All rights reserved.</p>
          <p>Crafted with React &amp; <span className="text-brand">♥</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
