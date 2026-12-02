import './FirstStep.css';
import React, { useState } from 'react';

import { Container, Row } from 'react-bootstrap';
import CardFruit from './CardFruit.jsx';

export const fruits = [
  {
    id: 1,
    icon: "🍅",
    name: "Tomato",
    description:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 2,
    icon: "🫐",
    name: "Blueberries",
    description:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 3,
    icon: "🍌",
    name: "Banana",
    description:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
];



export function FirstStep({ prop = 'default value' }) {
  const [selectedCard, setSelectedCard] = useState(null);
  const clickCard = (fruit) => {
  //   debugger;
  // console.log(fruit);
  setSelectedCard
(fruit.id) ; localStorage.setItem("fruitName", fruit.name);
  localStorage.setItem("iconFruit", fruit.icon);
};
console.log(selectedCard);

  return (
    <div>
      <h2>Choose your favorite fruit</h2>
      <h2>Select your fruit and then click the button &apos;Next step&apos;</h2>
      <Container className="p-3 text-center">
        <Row>
          {fruits.map((fruit) => (
            <CardFruit fruit={fruit} key={fruit.id} clickCard={clickCard} selectedCard={selectedCard} />
          ))}
        </Row>
      </Container>
    </div>
  );
}