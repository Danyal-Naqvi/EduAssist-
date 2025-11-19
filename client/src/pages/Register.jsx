import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/auth.css';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // User info
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    
    // Profile info
    name: '',
    phoneNumber: '',
    universityId: '',
    courseId: '',
    yearOfStudy: '',
    registrationNumber: '',
    
    // Tutor specific
    bio: '',
    hourlyRate: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Convert yearOfStudy to number
    const finalValue = name === 'yearOfStudy' && value !== '' 
      ? parseInt(value) 
      : value;
    
    setFormData({
      ...formData,
      [name]: finalValue
    });
    setError('');
  };

  const handleRoleChange = (role) => {
    setFormData({
      ...formData,
      role
    });
    setError('');
  };

  const handleNext = () => {
    // Validate step 1
    if (!formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setError('');
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validate step 2
    if (!formData.name || !formData.phoneNumber || !formData.universityId || !formData.yearOfStudy) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (formData.role === 'tutor' && (!formData.bio || !formData.hourlyRate)) {
      setError('Please fill in tutor details');
      setLoading(false);
      return;
    }

    try {
      const response = await register(formData);
      // Show success message and redirect to login
      alert(response.message || 'Registration successful! Please check your email to verify your account.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card auth-card-wide">
        <div className="auth-header">
          <h1>Join EduAssist</h1>
          <p>Create your account and start learning or teaching</p>
        </div>

        {/* Progress Indicator */}
        <div className="progress-steps">
          <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Account</div>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Profile</div>
          </div>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {step === 1 && (
          <form className="auth-form">
            {/* Role Selection */}
            <div className="form-group">
              <label>I want to</label>
              <div className="role-selector">
                <button
                  type="button"
                  className={`role-option ${formData.role === 'student' ? 'active' : ''}`}
                  onClick={() => handleRoleChange('student')}
                >
                  <span className="role-icon">🎓</span>
                  <span className="role-title">Learn</span>
                  <span className="role-desc">Find tutors and book sessions</span>
                </button>
                <button
                  type="button"
                  className={`role-option ${formData.role === 'tutor' ? 'active' : ''}`}
                  onClick={() => handleRoleChange('tutor')}
                >
                  <span className="role-icon">👨‍🏫</span>
                  <span className="role-title">Teach</span>
                  <span className="role-desc">Become a tutor and earn money</span>
                </button>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                  required
                  autoComplete="new-password"
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  required
                  autoComplete="new-password"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="btn btn-primary btn-block"
            >
              Continue
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number *</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="+255712345678"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="universityId">University *</label>
                <select
                  id="universityId"
                  name="universityId"
                  value={formData.universityId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select University</option>
                  <option value="4a188615-a7ae-445a-867c-5a62aea3b2c0">Ardhi University</option>
                  <option value="b20ddc40-046e-4dd4-afeb-81c762d54981">Muhimbili University of Health and Allied Sciences</option>
                  <option value="42a7714e-edcf-4307-8b33-7353c2176212">Mzumbe University</option>
                  <option value="d2ad6709-f45a-4c6f-b201-32db5e8e9b67">Sokoine University of Agriculture</option>
                  <option value="1d75021e-3801-46cc-b9da-9ed06b99be1b">University of Dar es Salaam</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="yearOfStudy">Year of Study *</label>
                <select
                  id="yearOfStudy"
                  name="yearOfStudy"
                  value={formData.yearOfStudy}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Year</option>
                  <option value={1}>Year 1</option>
                  <option value={2}>Year 2</option>
                  <option value={3}>Year 3</option>
                  <option value={4}>Year 4</option>
                  <option value={5}>Year 5</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="registrationNumber">Registration Number</label>
              <input
                type="text"
                id="registrationNumber"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                placeholder="e.g., UDSM/2023/12345"
              />
            </div>

            {formData.role === 'tutor' && (
              <>
                <div className="form-group">
                  <label htmlFor="bio">Bio (Tell students about yourself) *</label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Share your experience, expertise, and teaching style..."
                    rows="4"
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="hourlyRate">Hourly Rate (TZS) *</label>
                  <input
                    type="number"
                    id="hourlyRate"
                    name="hourlyRate"
                    value={formData.hourlyRate}
                    onChange={handleChange}
                    placeholder="e.g., 10000"
                    min="5000"
                    step="1000"
                    required
                  />
                  <small className="form-hint">Platform takes 15% commission</small>
                </div>
              </>
            )}

            <div className="form-actions">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn btn-secondary"
              >
                Back
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </div>
          </form>
        )}

        <div className="auth-footer">
          <p>
            Already have an account?{' '}
            <Link to="/login" className="link">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
