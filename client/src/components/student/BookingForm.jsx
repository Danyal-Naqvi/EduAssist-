import React, { useState } from 'react';

const BookingForm = ({ tutorId, onSubmit }) => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    duration: '',
    subject: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      <h3>Book a Session</h3>
      {/* Form fields */}
    </form>
  );
};

export default BookingForm;
