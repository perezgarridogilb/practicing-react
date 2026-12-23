import React from 'react';
import { Card } from 'react-bootstrap';

export function CardResumeHobbies(props) {
  const { subtitle, hobbiesStorage, text } = props;
  const hobbies = Array.isArray(hobbiesStorage) ? hobbiesStorage : [];

  return (
    <div>
      <Card className="text-center p-2 card-resume">
        <Card.Body>
          <Card.Subtitle>
            <b>{subtitle}</b>
          </Card.Subtitle>
          <ul>
            {hobbies.map((hobbie, index) => (
              <li key={index}>{hobbie.label ?? hobbie.value ?? hobbie}</li>
            ))}
          </ul>
        </Card.Body>
      </Card>
      {text && (
        <Card className="text-center p-2 card-resume">
          <Card.Body>
            <Card.Subtitle>
              <b>Your additional hobbie is:</b>
            </Card.Subtitle>
            <Card.Text>{text}</Card.Text>
          </Card.Body>
        </Card>
      )}
    </div>
  );
}
