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

    const handleScroll = () => {
      const sections = [
        { id: 'contact', title: 'Contact — Tanmay Shinde' },
        { id: 'education', title: 'Education — Tanmay Shinde' },
        { id: 'archive', title: 'Archive — Tanmay Shinde' },
        { id: 'activity', title: 'Activity — Tanmay Shinde' },
        { id: 'projects', title: 'Projects — Tanmay Shinde' },
        { id: 'skills', title: 'Skills — Tanmay Shinde' },
        { id: 'about', title: 'About — Tanmay Shinde' },
      ];

      const scrollPos = window.scrollY + 240;
      let matched = 'Tanmay Shinde — Full Stack Engineer';

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && scrollPos >= el.offsetTop) {
          matched = section.title;
          break;
        }
      }

      document.title = matched;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
