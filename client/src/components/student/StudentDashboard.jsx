import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import '../../styles/components/dashboard.css';

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('browse');
  const [tutors, setTutors] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    module: '',
    minRate: '',
    maxRate: ''
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load tutors
      const tutorsResponse = await api.get('/tutors');
      setTutors(tutorsResponse.data.tutors || []);
      
      // Load student's sessions
      const sessionsResponse = await api.get('/sessions/student');
      setSessions(sessionsResponse.data.sessions || []);
      
      // Load notifications
      const notificationsResponse = await api.get('/notifications');
      setNotifications(notificationsResponse.data.notifications || []);
      
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const filteredTutors = tutors.filter(tutor => {
    if (filters.search && !tutor.name?.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    if (filters.minRate && tutor.hourlyRate < Number(filters.minRate)) {
      return false;
    }
    if (filters.maxRate && tutor.hourlyRate > Number(filters.maxRate)) {
      return false;
    }
    return true;
  });

  const upcomingSessions = sessions.filter(s => s.status === 'confirmed' || s.status === 'pending');
  const pastSessions = sessions.filter(s => s.status === 'completed' || s.status === 'cancelled');

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1>Student Dashboard</h1>
            <p>Welcome back, {user?.email}</p>
          </div>
          <div className="header-right">
            <button className="btn-icon" onClick={() => setActiveTab('notifications')}>
              🔔
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="notification-badge">{notifications.filter(n => !n.read).length}</span>
              )}
            </button>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="dashboard-nav">
        <button 
          className={`nav-tab ${activeTab === 'browse' ? 'active' : ''}`}
          onClick={() => setActiveTab('browse')}
        >
          📚 Browse Tutors
        </button>
        <button 
          className={`nav-tab ${activeTab === 'sessions' ? 'active' : ''}`}
          onClick={() => setActiveTab('sessions')}
        >
          📅 My Sessions
        </button>
        <button 
          className={`nav-tab ${activeTab === 'leaderboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('leaderboard')}
        >
          🏆 Leaderboard
        </button>
        <button 
          className={`nav-tab ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          🔔 Notifications
        </button>
      </nav>

      {/* Main Content */}
      <main className="dashboard-content">
        
        {/* Browse Tutors Tab */}
        {activeTab === 'browse' && (
          <div className="tab-content">
            <div className="content-header">
              <h2>Available Tutors</h2>
              <button className="btn-primary" onClick={() => navigate('/tutors/search')}>
                Advanced Search
              </button>
            </div>

            {/* Filters */}
            <div className="filters-bar">
              <input
                type="text"
                placeholder="Search by name..."
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                className="filter-input"
              />
              <input
                type="number"
                placeholder="Min Rate (TSh)"
                value={filters.minRate}
                onChange={(e) => setFilters({...filters, minRate: e.target.value})}
                className="filter-input"
              />
              <input
                type="number"
                placeholder="Max Rate (TSh)"
                value={filters.maxRate}
                onChange={(e) => setFilters({...filters, maxRate: e.target.value})}
                className="filter-input"
              />
              <button 
                className="btn-secondary"
                onClick={() => setFilters({search: '', module: '', minRate: '', maxRate: ''})}
              >
                Clear Filters
              </button>
            </div>

            {/* Tutors Grid */}
            <div className="tutors-grid">
              {filteredTutors.length === 0 ? (
                <div className="empty-state">
                  <p>No tutors found. Try adjusting your filters.</p>
                </div>
              ) : (
                filteredTutors.map(tutor => (
                  <div key={tutor.id} className="tutor-card">
                    <div className="tutor-avatar">
                      {tutor.name?.charAt(0) || 'T'}
                    </div>
                    <div className="tutor-info">
                      <h3>{tutor.name || 'Tutor'}</h3>
                      <p className="tutor-bio">{tutor.bio || 'No bio available'}</p>
                      <div className="tutor-stats">
                        <span className="stat">⭐ {tutor.averageRating || 'N/A'}</span>
                        <span className="stat">💰 {tutor.hourlyRate || 'N/A'} TSh/hr</span>
                        <span className="stat">📚 {tutor.sessionsCompleted || 0} sessions</span>
                      </div>
                    </div>
                    <button 
                      className="btn-primary btn-block"
                      onClick={() => navigate(`/booking/${tutor.id}`)}
                    >
                      Book Session
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* My Sessions Tab */}
        {activeTab === 'sessions' && (
          <div className="tab-content">
            <h2>My Sessions</h2>
            
            {/* Upcoming Sessions */}
            <div className="sessions-section">
              <h3>Upcoming Sessions ({upcomingSessions.length})</h3>
              {upcomingSessions.length === 0 ? (
                <div className="empty-state">
                  <p>No upcoming sessions. Browse tutors to book a session!</p>
                  <button className="btn-primary" onClick={() => setActiveTab('browse')}>
                    Browse Tutors
                  </button>
                </div>
              ) : (
                <div className="sessions-list">
                  {upcomingSessions.map(session => (
                    <div key={session.id} className="session-card">
                      <div className="session-info">
                        <h4>{session.tutorName || 'Tutor'}</h4>
                        <p>📅 {new Date(session.scheduledDate).toLocaleDateString()}</p>
                        <p>🕐 {session.scheduledTime}</p>
                        <p>📍 {session.mode === 'online' ? '💻 Online (Zoom)' : '🏫 Physical'}</p>
                        <span className={`status-badge status-${session.status}`}>
                          {session.status}
                        </span>
                      </div>
                      <div className="session-actions">
                        {session.mode === 'online' && session.zoomLink && (
                          <a href={session.zoomLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                            Join Zoom
                          </a>
                        )}
                        {session.status === 'pending' && (
                          <button className="btn-danger">Cancel</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Past Sessions */}
            <div className="sessions-section">
              <h3>Past Sessions ({pastSessions.length})</h3>
              {pastSessions.length === 0 ? (
                <div className="empty-state">
                  <p>No past sessions yet.</p>
                </div>
              ) : (
                <div className="sessions-list">
                  {pastSessions.map(session => (
                    <div key={session.id} className="session-card">
                      <div className="session-info">
                        <h4>{session.tutorName || 'Tutor'}</h4>
                        <p>📅 {new Date(session.scheduledDate).toLocaleDateString()}</p>
                        <p>💰 {session.amount} TSh</p>
                        <span className={`status-badge status-${session.status}`}>
                          {session.status}
                        </span>
                      </div>
                      <div className="session-actions">
                        {session.status === 'completed' && !session.rated && (
                          <button className="btn-primary">Rate Session</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === 'leaderboard' && (
          <div className="tab-content">
            <h2>🏆 Competition Leaderboard</h2>
            <p className="subtitle">Top tutors across different categories</p>
            
            <div className="leaderboard-categories">
              <div className="category-card">
                <h3>📚 Most Sessions</h3>
                <p className="coming-soon">Coming soon...</p>
              </div>
              <div className="category-card">
                <h3>⭐ Highest Rated</h3>
                <p className="coming-soon">Coming soon...</p>
              </div>
              <div className="category-card">
                <h3>💰 Top Earners</h3>
                <p className="coming-soon">Coming soon...</p>
              </div>
              <div className="category-card">
                <h3>🎯 Most Consistent</h3>
                <p className="coming-soon">Coming soon...</p>
              </div>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="tab-content">
            <h2>🔔 Notifications</h2>
            {notifications.length === 0 ? (
              <div className="empty-state">
                <p>No notifications yet.</p>
              </div>
            ) : (
              <div className="notifications-list">
                {notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                  >
                    <div className="notification-icon">
                      {notification.type === 'session' ? '📅' : 
                       notification.type === 'payment' ? '💰' : 'ℹ️'}
                    </div>
                    <div className="notification-content">
                      <h4>{notification.title}</h4>
                      <p>{notification.message}</p>
                      <span className="notification-time">
                        {new Date(notification.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
