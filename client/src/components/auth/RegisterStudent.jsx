import React, { useState } from 'react';

const RegisterStudent = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    university: '',
    course: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Registration logic
  };

  return (
    <div className="register-form">
      <h2>Register as Student</h2>
      <form onSubmit={handleSubmit}>
        {/* Form fields */}
      </form>
    </div>
  );
};

export default RegisterStudent;
