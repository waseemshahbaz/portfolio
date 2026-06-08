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
      <div className="fixed inset-0 bg-gray-900 flex items-center justify-center">
        <div className="text-4xl font-bold text-white animate-pulse">WS</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <Cursor />
      <Header />
      <main className="container mx-auto px-4 py-8">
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

