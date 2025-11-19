import React, { useState } from 'react';
import Modal from '../common/Modal';

const RatingModal = ({ isOpen, onClose, sessionId, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    onSubmit({ sessionId, rating, comment });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rate This Session">
      <div className="rating-modal">
        <div className="star-rating">
          {[1, 2, 3, 4, 5].map(star => (
            <span 
              key={star} 
              onClick={() => setRating(star)}
              className={star <= rating ? 'star-filled' : 'star-empty'}
            >
              ★
            </span>
          ))}
        </div>
        <textarea
          placeholder="Leave a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button onClick={handleSubmit} className="btn btn-primary">Submit Rating</button>
      </div>
    </Modal>
  );
};

export default RatingModal;
