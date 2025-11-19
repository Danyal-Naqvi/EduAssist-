import React from 'react';
import { useParams } from 'react-router-dom';

const TutorProfilePage = () => {
  const { id } = useParams();

  return (
    <div className="tutor-profile-page">
      <h1>Tutor Profile</h1>
      {/* Profile content */}
    </div>
  );
};

export default TutorProfilePage;
