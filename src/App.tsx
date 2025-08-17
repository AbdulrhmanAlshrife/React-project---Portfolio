import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Services from './components/Services';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navigation />
      <main>
        <Home />
        <Services />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Testimonials />
        <ContactUs />
      </main>
      <Footer />
    </>
  );
}

export default App;