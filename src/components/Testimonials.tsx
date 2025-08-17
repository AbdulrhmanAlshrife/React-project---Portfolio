import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "CEO, TechStart",
      avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Abdulrhman delivered exceptional work on our e-commerce platform. His attention to detail and technical expertise made our project a huge success.",
      rating: 5
    },
    {
      name: "Michael Chen",
      position: "Product Manager, InnovateCorp",
      avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Working with abdulrhman was a pleasure. He understood our requirements perfectly and delivered beyond our expectations. Highly recommended!",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      position: "Founder, Creative Solutions",
      avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Abdulrhman expertise in both frontend and backend development helped us launch our product faster than expected. Great communication throughout.",
      rating: 5
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={20}
        className={index < rating ? 'text-warning' : 'text-muted'}
        fill={index < rating ? 'currentColor' : 'none'}
      />
    ));
  };

  return (
    <section id="testimonials">
      <Container>
        <Row>
          <Col lg={12}>
            <h2 className="section-title">What Clients Say</h2>
          </Col>
        </Row>
        <Row>
          {testimonials.map((testimonial, index) => (
            <Col lg={4} md={6} className="mb-4" key={index}>
              <article className="testimonial-card">
                <div className="mb-3" role="img" aria-label={`${testimonial.rating} star rating`}>
                  {renderStars(testimonial.rating)}
                </div>
                <blockquote className="mb-4">
                  <p className="fst-italic">{testimonial.text}</p>
                </blockquote>
                <div className="d-flex align-items-center">
                  <img
                    src={testimonial.avatar}
                    alt={`${testimonial.name} profile picture`}
                    className="testimonial-avatar me-3"
                  />
                  <div>
                    <h5 className="mb-0">{testimonial.name}</h5>
                    <small className="text-muted">{testimonial.position}</small>
                  </div>
                </div>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;