import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import '../styles/components/booking.css';

export default function BookingPage() {
  const { tutorId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    sessionType: 'full_session',
    mode: 'online',
    scheduledDate: '',
    scheduledTime: '',
    notes: ''
  });

  const SESSION_TYPES = {
    quick_question: { duration: 30, price: 5000 },
    full_session: { duration: 120, price: 15000 },
    group_revision: { duration: 180, price: 20000 }
  };

  useEffect(() => {
    loadTutorData();
  }, [tutorId]);

  const loadTutorData = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/tutors/${tutorId}`);
      setTutor(response.data.tutor);
    } catch (error) {
      console.error('Error loading tutor:', error);
      setError('Failed to load tutor information');
    } finally {
      setLoading(false);
    }
  };

  const calculateAmount = () => {
    const sessionType = SESSION_TYPES[formData.sessionType];
    const baseAmount = tutor?.hourlyRate || sessionType.price;
    const duration = sessionType.duration;
    return Math.round((baseAmount / 60) * duration);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const bookingData = {
        tutorId: parseInt(tutorId),
        sessionType: formData.sessionType,
        mode: formData.mode,
        scheduledDate: formData.scheduledDate,
        scheduledTime: formData.scheduledTime,
        notes: formData.notes,
        amount: calculateAmount()
      };

      await api.post('/sessions', bookingData);
      setSuccess(true);
      
      // Redirect to student dashboard after 2 seconds
      setTimeout(() => {
        navigate('/student/dashboard');
      }, 2000);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to book session');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return (
      <div className="booking-page">
        <div className="loading">Loading tutor information...</div>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="booking-page">
        <div className="error-message">Tutor not found</div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="booking-page">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h2>Session Booked Successfully!</h2>
          <p>Your session request has been sent to the tutor.</p>
          <p>You will be notified once they accept.</p>
          <button className="btn-primary" onClick={() => navigate('/student/dashboard')}>
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <div className="booking-header">
          <button className="btn-back" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <h1>Book a Session</h1>
        </div>

        <div className="booking-content">
          {/* Tutor Info Card */}
          <div className="tutor-info-card">
            <div className="tutor-avatar-large">
              {tutor.name?.charAt(0) || 'T'}
            </div>
            <h2>{tutor.name}</h2>
            <p className="tutor-bio">{tutor.bio}</p>
            <div className="tutor-stats-list">
              <div className="stat-item">
                <span className="stat-label">Rating</span>
                <span className="stat-value">⭐ {tutor.averageRating || 'N/A'}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Hourly Rate</span>
                <span className="stat-value">{tutor.hourlyRate || 'N/A'} TSh</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Sessions</span>
                <span className="stat-value">{tutor.sessionsCompleted || 0}</span>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="booking-form-card">
            <h3>Session Details</h3>
            
            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Session Type */}
              <div className="form-group">
                <label>Session Type</label>
                <select 
                  name="sessionType"
                  value={formData.sessionType}
                  onChange={handleChange}
                  className="form-input"
                  required
                >
                  <option value="quick_question">Quick Question (30 min)</option>
                  <option value="full_session">Full Session (2 hours)</option>
                  <option value="group_revision">Group Revision (3 hours)</option>
                </select>
                <small className="form-hint">
                  Duration: {SESSION_TYPES[formData.sessionType].duration} minutes
                </small>
              </div>

              {/* Mode */}
              <div className="form-group">
                <label>Mode</label>
                <div className="radio-group">
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="mode"
                      value="online"
                      checked={formData.mode === 'online'}
                      onChange={handleChange}
                    />
                    <span>💻 Online (Zoom)</span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="mode"
                      value="physical"
                      checked={formData.mode === 'physical'}
                      onChange={handleChange}
                    />
                    <span>🏫 Physical Meeting</span>
                  </label>
                </div>
              </div>

              {/* Date */}
              <div className="form-group">
                <label>Preferred Date</label>
                <input
                  type="date"
                  name="scheduledDate"
                  value={formData.scheduledDate}
                  onChange={handleChange}
                  className="form-input"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              {/* Time */}
              <div className="form-group">
                <label>Preferred Time</label>
                <input
                  type="time"
                  name="scheduledTime"
                  value={formData.scheduledTime}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              {/* Notes */}
              <div className="form-group">
                <label>Additional Notes (Optional)</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  className="form-input"
                  rows="4"
                  placeholder="Any specific topics you want to cover?"
                />
              </div>

              {/* Price Summary */}
              <div className="price-summary">
                <div className="price-row">
                  <span>Session Cost</span>
                  <span>{calculateAmount().toLocaleString()} TSh</span>
                </div>
                <div className="price-row total">
                  <span>Total Amount</span>
                  <span>{calculateAmount().toLocaleString()} TSh</span>
                </div>
                <small className="price-note">
                  Payment will be held in escrow until session completion
                </small>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn-primary btn-block btn-large"
                disabled={submitting}
              >
                {submitting ? 'Booking...' : 'Confirm Booking'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
