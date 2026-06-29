import React from 'react';
import { GitlabIcon as GitHub, Linkedin, Mail, ArrowRight, ArrowDown } from 'lucide-react';

// Tall, portrait-oriented organic shape (viewBox 0 0 400 500) so the full
// head-and-shoulders stays in frame; reused for the mask and the accent shape.
const BLOB =
  'M201,12C266,8,332,30,355,92C378,154,352,224,360,292C368,360,386,420,338,463C290,506,206,498,142,484C84,471,46,438,49,372C52,306,30,238,40,166C50,94,136,16,201,12Z';

const socials = [
  { label: 'GitHub', href: 'https://github.com/waseemshahbaz?tab=repositories', Icon: GitHub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/waseem-shahbaz-0439a5210/', Icon: Linkedin },
  { label: 'Email', href: 'mailto:waseemshahbaz11@gmail.com', Icon: Mail },
];

const facts = ['2.5+ years', 'MERN stack', 'Java Spring Boot'];

const About = () => {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center overflow-hidden bg-background pt-28 pb-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(75%_60%_at_50%_40%,black,transparent)]" />

      <div className="container relative mx-auto px-6 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Text */}
          <div className="max-w-xl">
            <span
              className="inline-flex animate-fade-up items-center gap-2 font-mono text-sm text-muted-foreground"
              style={{ animationDelay: '0ms' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              &gt; available for work
            </span>

            <h1
              className="mt-5 animate-fade-up font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
              style={{ animationDelay: '80ms' }}
            >
              Waseem Shahbaz
            </h1>

            <p
              className="mt-6 max-w-md animate-fade-up text-lg leading-relaxed text-muted-foreground"
              style={{ animationDelay: '160ms' }}
            >
              a <em className="font-medium not-italic text-foreground">software engineer</em> building
              thoughtful, <span className="font-medium text-brand">full-stack</span> web experiences.
            </p>

            <p
              className="mt-4 max-w-md animate-fade-up text-lg leading-relaxed text-muted-foreground"
              style={{ animationDelay: '220ms' }}
            >
              I focus on <em>React</em> and frontend craft, working across the{' '}
              <strong className="font-semibold text-foreground">MERN stack</strong> and{' '}
              <strong className="font-semibold text-foreground">Java Spring Boot</strong> — pairing
              intuitive, responsive interfaces with robust backends.
            </p>

            {/* Facts */}
            <ul
              className="mt-7 flex animate-fade-up flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-muted-foreground"
              style={{ animationDelay: '300ms' }}
            >
              {facts.map((fact) => (
                <li key={fact} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {fact}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div
              className="mt-9 flex animate-fade-up flex-wrap items-center gap-3"
              style={{ animationDelay: '380ms' }}
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground shadow-sm transition-all duration-300 hover:shadow-md hover:shadow-brand/30 hover:brightness-105"
              >
                View my work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <a
                href="mailto:waseemshahbaz11@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-transparent px-6 py-3 text-sm font-medium text-foreground transition-colors duration-300 hover:border-brand hover:text-brand"
              >
                Get in touch
              </a>
            </div>

            {/* Socials */}
            <div
              className="mt-8 flex animate-fade-up items-center gap-1"
              style={{ animationDelay: '460ms' }}
            >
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

          {/* Blob portrait */}
          <div
            className="relative mx-auto animate-fade-up lg:mx-0 lg:justify-self-end"
            style={{ animationDelay: '160ms' }}
          >
            <svg
              viewBox="0 0 400 500"
              role="img"
              aria-label="Portrait of Waseem Shahbaz"
              className="w-60 animate-float overflow-visible sm:w-72 lg:w-[22rem]"
            >
              <defs>
                <clipPath id="heroBlob">
                  <path d={BLOB} />
                </clipPath>
              </defs>
              {/* Accent shape behind, offset to the right so it stays visible */}
              <path transform="translate(120,30) rotate(20 200 256)" d={BLOB} className="fill-brand/25" />
              {/* Photo, cover-cropped into the shape, aligned to the top so the head stays in frame */}
              <image
                href="/waseemshahbaz.png"
                x="0"
                y="0"
                width="400"
                height="500"
                preserveAspectRatio="xMidYMin slice"
                clipPath="url(#heroBlob)"
              />
            </svg>
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#experience"
          className="mt-14 inline-flex items-center gap-2 font-mono text-xs lowercase tracking-wide text-muted-foreground transition-colors hover:text-brand"
        >
          <ArrowDown className="h-4 w-4 animate-bounce" />
          scroll to explore
        </a>
      </div>
    </section>
  );
};

export default About;
