import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Activity from './components/Activity';
import Archive from './components/Archive';
import Education from './components/Education';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  useEffect(() => {
    if (localStorage.getItem('portfolio_font') === 'comic') {
      document.documentElement.dataset.font = 'comic';
    }
    document.title = 'Tanmay Shinde';
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5]">
      <Navbar />
      <main>
        <ErrorBoundary>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Activity />
          <Archive />
          <Education />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
