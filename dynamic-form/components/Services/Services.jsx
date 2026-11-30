import React from 'react';

import "./Services.css";
import imgCourse1 from "../../src/assets/img/hbo.jpeg";
import imgCourse2 from "../../src/assets/img/netflix.jpeg";
import imgCourse3 from "../../src/assets/img/prime.jpeg";
import { Col, Container, Row } from 'react-bootstrap';
import CardService from './CardService/CardService';

export default function Services() {

  const servicesArray = [
  {
    title: "Wordpress Course",
    subtitle: "Lear all about this great CMS",
    image: imgCourse1,
    footer: "Go to the course ➡️",
    link: "#!",
  },
  {
    title: "Prestashop Course",
    subtitle: "Lear all about this great CMS",
    image: imgCourse2,
    footer: "Go to the course ➡️",
    link: "#!",
  },
  {
    title: "React Course",
    subtitle: "Lear all about this great CMS",
    image: imgCourse3,
    footer: "Go to the course ➡️",
    link: "#!",
  },
];

  return (
    <div className="services p-4 mt-5">
      <Container fluid>
        <Row className="justify-content-md-center">
          <Col xs={12} md={8}>
            <h2 className="text-center">Services</h2>
            <h4 className='pb-3 text-center'>Check my services</h4>
            <Row className="g-4 mt-4">
              {servicesArray.map((service) => (
                <CardService key={service.title} service={service} />
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
;
