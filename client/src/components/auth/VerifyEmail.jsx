import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';

const VerifyEmail = () => {
  const { token } = useParams();

  useEffect(() => {
    // Verify email logic
  }, [token]);

  return (
    <div className="verify-email">
      <h2>Email Verification</h2>
      <p>Verifying your email...</p>
    </div>
  );
};

export default VerifyEmail;
