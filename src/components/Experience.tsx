import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { TrendingUp } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      icon: <TrendingUp size={24} />,
      position: "Internship Full Stack Developer",
      company: "Jordan Youth Innovation Forum",
      period: "2025 - Present",
      description: "internship as a Full-stack Developer at Jordan Youth Innovation Forum!"
    },
   
  ];

  return (
    <section id="experience">
      <Container>
        <Row>
          <Col lg={12}>
            <h2 className="section-title">Work Experience</h2>
          </Col>
        </Row>
        <Row>
          <Col lg={8} className="mx-auto">
            <div className="timeline">
              {experiences.map((exp, index) => (
                <article className="timeline-item" key={index}>
                  <div className="timeline-content">
                    <div className="d-flex align-items-center mb-3">
                      <div className="me-3 text-primary">
                        {exp.icon}
                      </div>
                      <div>
                        <h4 className="mb-1">{exp.position}</h4>
                        <h5 className="text-muted mb-0">{exp.company}</h5>
                      </div>
                    </div>
                    <p className="text-primary fw-semibold mb-2">{exp.period}</p>
                    <p className="mb-0">{exp.description}</p>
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

export default Experience;