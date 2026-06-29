import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="font-serif text-5xl font-semibold text-brand animate-pulse">WS</div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Coral editorial frame */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-50 border-[6px] border-brand md:border-8"
      />
      <Cursor />
      <Header />
      <main>
        <About />
        <Experience />
        <Projects />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
};

export default App;

