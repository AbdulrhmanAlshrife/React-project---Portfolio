import React, { useEffect, useState } from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const skills = [
    { name: "JavaScript", level: 95 },
    { name: "React.js", level: 90 },
    { name: "HTML", level: 98 },
    { name: "Python", level: 80 },
    { name: "CSS", level: 92 },
    { name: "C++", level: 82 },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('skills');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills">
      <Container>
        <Row>
          <Col lg={12}>
            <h2 className="section-title">Technical Skills</h2>
          </Col>
        </Row>
        <Row className="align-items-center">
          <Col lg={6}>
            <h3>Frontend  Technologies</h3>
            <p>
             I am learn frontend development and have experience with HTML, CSS, and JavaScript to create responsive and user-friendly web pages.
            </p>
          </Col>
          <Col lg={6}>
            {skills.map((skill, index) => (
              <div className="mb-4" key={index}>
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <ProgressBar
                  now={isVisible ? skill.level : 0}
                  className="progress-custom"
                  aria-label={`${skill.name} skill level: ${skill.level}%`}
                >
                  <ProgressBar 
                    now={isVisible ? skill.level : 0} 
                    className="progress-bar-custom"
                  />
                </ProgressBar>
              </div>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Skills;