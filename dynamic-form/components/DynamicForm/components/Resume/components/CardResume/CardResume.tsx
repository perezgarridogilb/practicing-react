import React from 'react';
import type { ReactNode } from 'react';

import './CardResume.css';
import { Card } from 'react-bootstrap';

interface CardResumeProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  text?: ReactNode;
}

export function CardResume(props: CardResumeProps) {
const { title, subtitle, text } = props;

  return (
    <Card className="text-center p-2 card-resume">
      <Card.Body>
        <Card.Subtitle>
          <b>{subtitle}</b>
        </Card.Subtitle>
        <Card.Title>{title && title}</Card.Title>
        <Card.Text>{text}</Card.Text>
      </Card.Body>
    </Card>
  );
}