import React from 'react';

import './Resume.css';
import { Button, CardGroup, Modal } from 'react-bootstrap';
import { CardResume, CardResumeHobbies } from './components';
 
export function Resume({ showModal, onHide }) {
  const favouriteFruit = localStorage.getItem("fruitName");
const fruitIcon = localStorage.getItem('iconFruit');
const hobbiesStorage = JSON.parse(localStorage.getItem('hobbies'));
const commentStorage = localStorage.getItem('comment');
const additionalHobbie = localStorage.getItem('adittionalHobbie') ?? '';
console.log(hobbiesStorage);
console.log(additionalHobbie);

  return (
    <Modal
      show={showModal}
      onHide={onHide}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
  <Modal.Title>Congratulations! 🥳🎉</Modal.Title>
</Modal.Header>
<Modal.Body>
  <h4>Here you are your resume</h4>
  <CardGroup className="mt-4">
    {favouriteFruit && fruitIcon && (
      <CardResume
        title={fruitIcon}
        subtitle="Your favourite fruit is"
        text={favouriteFruit}
      />
    )}
    {hobbiesStorage && (
      <CardResumeHobbies
        subtitle="Your hobbies"
        text={additionalHobbie}
        hobbiesStorage={hobbiesStorage}
      />
    )}
    {commentStorage && (
      <CardResume
        subtitle="Your comment is"
        text={commentStorage}
      />
    )}
  </CardGroup>
</Modal.Body>
<Modal.Footer>
  <Button
    onClick={() => console.log("close button")}
    variant="outline-dark"
  >
    Exit and clear form
  </Button>
</Modal.Footer>
    </Modal>
  );
}
