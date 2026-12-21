import React from 'react';

import './Resume.css';
import { CardGroup, Modal } from 'react-bootstrap';
 
export function Resume({ showModal, onHide }) {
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
    <p>Hola hola </p>
  </CardGroup>
</Modal.Body>
    </Modal>
  );
}
