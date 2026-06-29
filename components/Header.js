import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = ['About', 'Experience', 'Projects', 'Certifications'];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-border bg-background/85 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4 sm:px-10">
        <a
          href="#about"
          className="font-serif text-xl font-semibold tracking-tight text-foreground"
        >
          Waseem Shahbaz<span className="text-brand">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="group relative text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              {item}
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <a
            href="mailto:waseemshahbaz11@gmail.com"
            className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-all duration-300 hover:brightness-105"
          >
            Contact
          </a>
        </nav>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          className="text-foreground md:hidden"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="border-t border-border bg-background/95 backdrop-blur-md md:hidden">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-brand"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="mailto:waseemshahbaz11@gmail.com"
            className="block px-6 py-3 text-sm font-medium text-brand"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
