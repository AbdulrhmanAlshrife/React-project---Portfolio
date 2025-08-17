import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { Mail, Phone, MapPin, Send, Linkedin, Github, Instagram } from 'lucide-react';

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showAlert, setShowAlert] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setShowAlert(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setShowAlert(false), 5000);
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: "Email",
      content: "abdulrhmanalsharif680@gmail.com",
      link: "abdulrhmanalsharif680@gmail.com"
    },
    {
      icon: <Phone size={24} />,
      title: "Phone",
      content: "+962798096319",
      link: "tel:+962798096319"
    },
    {
      icon: <MapPin size={24} />,
      title: "Location",
      content: "Amman, Jordan",
      link: "#"
    }
  ];

  const socialLinks = [
    {
      icon: <Linkedin size={24} />,
      label: "LinkedIn Profile",
      url: "https://www.linkedin.com/in/abdulrhman-alsharif-22a844317/"
    },
    {
      icon: <Github size={24} />,
      label: "GitHub Profile",
      url: "https://github.com/AbdulrhmanAlshrife"
    },
    {
      icon: <Instagram size={24} />,
      label: "Instagram Profile",
      url: "https://www.instagram.com/a.1_o_o/"
    }
  ];

  return (
    <section id="contact" className="bg-light-custom">
      <Container>
        <Row>
          <Col lg={12}>
            <h2 className="section-title">Get In Touch</h2>
          </Col>
        </Row>
        <Row>
          <Col lg={8} className="mx-auto">
            {showAlert && (
              <Alert variant="success" className="mb-4">
                Thank you for your message! I'll get back to you soon.
              </Alert>
            )}
            <div className="contact-form">
              <Row>
                <Col md={6}>
                  <h3 className="mb-4">Send me a message</h3>
                  <Form onSubmit={handleSubmit}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label htmlFor="name">Full Name</Form.Label>
                          <Form.Control
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="form-control-custom"
                            placeholder="Your full name"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label htmlFor="email">Email Address</Form.Label>
                          <Form.Control
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="form-control-custom"
                            placeholder="your.email@example.com"
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                    <Form.Group className="mb-3">
                      <Form.Label htmlFor="subject">Subject</Form.Label>
                      <Form.Control
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="form-control-custom"
                        placeholder="What's this about?"
                      />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label htmlFor="message">Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        className="form-control-custom"
                        placeholder="Tell me about your project..."
                      />
                    </Form.Group>
                    <Button 
                      type="submit" 
                      className="btn-primary-custom d-inline-flex align-items-center gap-2 w-100"
                    >
                      <Send size={18} />
                      Send Message
                    </Button>
                  </Form>
                </Col>
                <Col md={6}>
                  <h3 className="mb-4">Contact Information</h3>
                  {contactInfo.map((info, index) => (
                    <div key={index} className="d-flex align-items-center mb-4">
                      <div className="text-primary me-3">
                        {info.icon}
                      </div>
                      <div>
                        <h6 className="mb-1">{info.title}</h6>
                        <a 
                          href={info.link}
                          className="text-decoration-none text-muted"
                          aria-label={`Contact via ${info.title}: ${info.content}`}
                        >
                          {info.content}
                        </a>
                      </div>
                    </div>
                  ))}
                  
                  <h4 className="mt-5 mb-3">Follow Me</h4>
                  <div className="d-flex gap-3">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary"
                        aria-label={social.label}
                        style={{ transition: 'transform 0.3s ease' }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactUs;