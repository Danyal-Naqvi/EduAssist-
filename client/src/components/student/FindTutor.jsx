import React, { useState } from 'react';

const FindTutor = () => {
  const [searchParams, setSearchParams] = useState({
    subject: '',
    university: '',
    availability: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    // Search logic
  };

  return (
    <div className="find-tutor">
      <h2>Find a Tutor</h2>
      <form onSubmit={handleSearch}>
        {/* Search form */}
      </form>
    </div>
  );
};

export default FindTutor;
