import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setExpanded(false);
  };

  return (
    <Navbar 
      expand="lg" 
      fixed="top" 
      expanded={expanded}
      className={`navbar-custom ${scrolled ? 'shadow-sm' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <Container>
        <Navbar.Brand href="#home" className="fw-bold">
          Abdulrhman Alsharif
        </Navbar.Brand>
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav"
          onClick={() => setExpanded(!expanded)}
          className="border-0"
        >
          {expanded ? <X size={24} /> : <Menu size={24} />}
        </Navbar.Toggle>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home" onClick={handleNavClick}>Home</Nav.Link>
            <Nav.Link href="#services" onClick={handleNavClick}>Services</Nav.Link>
            <Nav.Link href="#skills" onClick={handleNavClick}>Skills</Nav.Link>
            <Nav.Link href="#education" onClick={handleNavClick}>Education</Nav.Link>
            <Nav.Link href="#experience" onClick={handleNavClick}>Experience</Nav.Link>
            <Nav.Link href="#projects" onClick={handleNavClick}>Projects</Nav.Link>
            <Nav.Link href="#testimonials" onClick={handleNavClick}>Testimonials</Nav.Link>
            <Nav.Link href="#contact" onClick={handleNavClick}>Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;