import React from 'react';
import { Link } from 'react-router-dom';

const TutorCard = ({ tutor }) => {
  return (
    <div className="tutor-card">
      <img src={tutor.avatar || '/default-avatar.png'} alt={tutor.name} />
      <h3>{tutor.name}</h3>
      <p>{tutor.university}</p>
      <div className="tutor-rating">
        <span>⭐ {tutor.rating}</span>
      </div>
      <Link to={`/tutor/${tutor.id}`} className="btn btn-primary">View Profile</Link>
    </div>
  );
};

export default TutorCard;
