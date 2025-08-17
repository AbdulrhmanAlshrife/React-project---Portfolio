import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-4">
      <Container>
        <Row>
          <Col lg={12} className="text-center">
            <p className="mb-2">
              Made with <Heart size={16} className="text-danger mx-1" fill="currentColor" /> by Abdulrhman Alsharif
            </p>
            <p className="mb-0 text-muted">
              &copy; {currentYear} All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;