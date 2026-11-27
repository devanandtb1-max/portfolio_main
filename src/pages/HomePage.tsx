import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import About from '../components/About';
import SelectedWork from '../components/SelectedWork';
import Expertise from '../components/Expertise';
import Contact from '../components/Contact';

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Devanand T.B — AI, ML & Software Engineering Portfolio';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Devanand T.B — Computer Science and Engineering graduate specializing in Artificial Intelligence and Machine Learning. Projects in forecasting, legal NLP, data analytics, and software engineering.',
      );
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <About />
      <SelectedWork />
      <Expertise />
      <Contact />
    </>
  );
}
