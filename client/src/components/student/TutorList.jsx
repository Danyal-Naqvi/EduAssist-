import React from 'react';
import TutorCard from './TutorCard';

const TutorList = ({ tutors }) => {
  return (
    <div className="tutor-list">
      {tutors?.map(tutor => (
        <TutorCard key={tutor.id} tutor={tutor} />
      ))}
    </div>
  );
};

export default TutorList;
