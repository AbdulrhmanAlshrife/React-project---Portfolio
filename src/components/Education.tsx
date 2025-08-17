import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { GraduationCap } from 'lucide-react';

const Education: React.FC = () => {
  const educationData = [
    {
      icon: <GraduationCap size={24} />,
      degree: "Bachelor’s of Artificial Intelligence",
      institution: "Irbid National University University",
      period: "2021 - 2025",
      description: "Specialized in Data Science and Artificial Intelligence."
    },
    
  ];

  return (
    <section id="education" className="bg-light-custom">
      <Container>
        <Row>
          <Col lg={12}>
            <h2 className="section-title">Education</h2>
          </Col>
        </Row>
        <Row>
          <Col lg={12} className="mx-auto">
            <div className="timeline">
              {educationData.map((edu, index) => (
                <article className="timeline-item" key={index}>
                  <div className="timeline-content">
                    <div className="d-flex align-items-center mb-3">
                      <div className="me-3 text-primary">
                        {edu.icon}
                      </div>
                      <div>
                        <h4 className="mb-1">{edu.degree}</h4>
                        <h5 className="text-muted mb-0">{edu.institution}</h5>
                      </div>
                    </div>
                    <p className="text-primary fw-semibold mb-2">{edu.period}</p>
                    <p className="mb-0">{edu.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Education;