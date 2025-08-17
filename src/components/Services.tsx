import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Code, Palette, Database } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Code size={32} />,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies and best practices for optimal performance."
    },
    {
      icon: <Palette size={32} />,
      title: "UI/UX Design",
      description: "Beautiful, intuitive user interfaces that provide exceptional user experiences across all devices and platforms."
    },
   
   
    {
      icon: <Database size={32} />,
      title: "SQL",
      description: "Efficient database architecture and optimization for scalable and reliable data management."
    },
   
  ];

  return (
    <section id="services" className="bg-light-custom">
      <Container>
        <Row>
          <Col lg={12}>
            <h2 className="section-title">My Services</h2>
          </Col>
        </Row>
        <Row>
          {services.map((service, index) => (
            <Col lg={4} md={6} className="mb-4" key={index}>
              <Card className="card-custom">
                <Card.Body className="text-center p-4">
                  <div className="card-icon" role="img" aria-label={service.title}>
                    {service.icon}
                  </div>
                  <Card.Title as="h3">{service.title}</Card.Title>
                  <Card.Text>{service.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Services;