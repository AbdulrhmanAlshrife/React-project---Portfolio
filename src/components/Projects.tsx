import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Github } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "To-Do-List",
      description: "A web-based To-Do List application that allows users to add, edit, complete, and delete tasks",
      image: "https://imageio.forbes.com/specials-images/dam/imageserve/1092571024/960x0.jpg?height=474&width=711&fit=bounds",
      technologies: ["HTML", "CSS", "JS"],
      githubUrl: "https://github.com/AbdulrhmanAlshrife/To-Do-List"
    },
    {
      title: "Newspaper",
      image: "https://thesoutherneronline.com/wp-content/uploads/2022/11/newspaper-900x619.jpeg",
      technologies: ["HTML"],
      githubUrl: "https://github.com/AbdulrhmanAlshrife/Capstone-Project-Newspaper-"
    },
    {
      title: "Portfolio",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKuGReWOpOI3I1q_vlS6uhPy7lo-EwwZ9O0A&s",
      technologies: ["CSS", "HTML"],
      githubUrl: "https://github.com/AbdulrhmanAlshrife/Portfolio"
    },
  ];

  return (
    <section id="projects" className="bg-light-custom">
      <Container>
        <Row>
          <Col lg={12}>
            <h2 className="section-title">Featured Projects</h2>
          </Col>
        </Row>
        <Row>
          {projects.map((project, index) => (
            <Col lg={4} md={6} className="mb-4" key={index}>
              <Card className="project-card border-0 shadow-sm h-100">
                <div className="position-relative overflow-hidden">
                  <Card.Img 
                    variant="top" 
                    src={project.image} 
                    alt={`${project.title} project screenshot`}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <div className="project-overlay">
                    <h5 className="text-white mb-3">{project.title}</h5>
                    <div className="d-flex gap-2">
                     
                      <Button 
                        href={project.githubUrl}
                        target="_blank"
                        variant="outline-light"
                        size="sm"
                        className="d-flex align-items-center gap-1"
                        aria-label={`View ${project.title} source code on GitHub`}
                      >
                        <Github size={16} />
                        GitHub
                      </Button>
                    </div>
                  </div>
                </div>
                <Card.Body>
                  <Card.Title as="h3">{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  <div className="d-flex flex-wrap gap-1">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="badge bg-primary rounded-pill px-2 py-1 small"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;