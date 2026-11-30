import React from 'react';
import { Card, Col } from 'react-bootstrap';

import './CardService.css';

export default function CardService({ servicesArray }) {
  return (
    <>
      {servicesArray.map((service) => (
        <Col key={service.title}>
          <Card className="CardService h-100">
            <Card.Img variant="top" src={service.image} alt={service.title} />
            <Card.Body>
              <Card.Title>{service.title}</Card.Title>
              <Card.Text>{service.subtitle}</Card.Text>
              <Card.Link href={service.link}>{service.footer}</Card.Link>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </>
  );
}
