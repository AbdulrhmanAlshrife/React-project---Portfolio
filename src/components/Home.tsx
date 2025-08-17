import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { ArrowDown, Download, Mail } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center min-vh-100">
          <Col lg={8} className="hero-content">
            <h1 className="hero-title">
              Hello, I'm <span className="text-warning">Abdulrhman Alsharif</span>
            </h1>
            <h2 className="hero-subtitle">Full Stack Developer </h2>
            <p className="hero-description">
              I create beautiful, responsive websites and applications that provide
              exceptional user experiences. With expertise in modern web technologies
              and a passion for clean, efficient code.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <Button
                href="#contact"
                className="btn-primary-custom d-inline-flex align-items-center gap-2"
                aria-label="Get in touch with me"
              >
                <Mail size={18} />
                Get In Touch
              </Button>



              {
                <Button
                  as="a" href="/files/2-AbdulrahmanAlsharif-CV-Jul-2025.pdf" download
                  target="_blank"
                  className="btn-outline-custom d-inline-flex align-items-center gap-2"
                  aria-label="Download my resume">

                  <Download size={18} />
                  Download CV
                </Button>}

            </div>
          </Col>
          <Col lg={4} className="text-center">
            <div className="hero-image">
              <img
                src="https://i.postimg.cc/65KX6wr0/Adobe-Express-file.jpg"
                alt="Abdulrhman  - Professional headshot"
                className="img-fluid rounded-circle shadow-lg"
                style={{ width: '300px', height: '300px', objectFit: 'cover' }}
              />
            </div>
          </Col>
        </Row>
        <div className="text-center position-absolute bottom-0 start-50 translate-middle-x pb-4">
          <ArrowDown size={24} className="animate-bounce" />
        </div>
      </Container>
    </section>
  );
};

export default Home;