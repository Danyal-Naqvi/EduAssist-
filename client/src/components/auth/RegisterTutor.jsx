import React, { useState } from 'react';

const RegisterTutor = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    university: '',
    expertise: []
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Registration logic
  };

  return (
    <div className="register-form">
      <h2>Register as Tutor</h2>
      <form onSubmit={handleSubmit}>
        {/* Form fields */}
      </form>
    </div>
  );
};

export default RegisterTutor;
