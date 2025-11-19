import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import '../../styles/components/dashboard.css';

export default function TutorDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sessions, setSessions] = useState([]);
  const [earnings, setEarnings] = useState({ total: 0, pending: 0, completed: 0 });
  const [stats, setStats] = useState({ totalSessions: 0, averageRating: 0, completionRate: 0 });
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load tutor's sessions
      const sessionsResponse = await api.get('/sessions/tutor');
      setSessions(sessionsResponse.data.sessions || []);
      
      // Load earnings
      const earningsResponse = await api.get('/payments/tutor/earnings');
      setEarnings(earningsResponse.data.earnings || { total: 0, pending: 0, completed: 0 });
      
      // Load stats
      const statsResponse = await api.get('/tutors/stats');
      setStats(statsResponse.data.stats || { totalSessions: 0, averageRating: 0, completionRate: 0 });
      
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

  const handleAcceptSession = async (sessionId) => {
    try {
      await api.post(`/sessions/${sessionId}/accept`);
      loadDashboardData();
    } catch (error) {
      console.error('Error accepting session:', error);
    }
  };

  const handleDeclineSession = async (sessionId) => {
    try {
      await api.post(`/sessions/${sessionId}/decline`);
      loadDashboardData();
    } catch (error) {
      console.error('Error declining session:', error);
    }
  };

  const pendingSessions = sessions.filter(s => s.status === 'pending');
  const upcomingSessions = sessions.filter(s => s.status === 'confirmed');
  const completedSessions = sessions.filter(s => s.status === 'completed');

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
            <h1>Tutor Dashboard</h1>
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
          className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`nav-tab ${activeTab === 'sessions' ? 'active' : ''}`}
          onClick={() => setActiveTab('sessions')}
        >
          📅 Sessions
        </button>
        <button 
          className={`nav-tab ${activeTab === 'earnings' ? 'active' : ''}`}
          onClick={() => setActiveTab('earnings')}
        >
          💰 Earnings
        </button>
        <button 
          className={`nav-tab ${activeTab === 'competition' ? 'active' : ''}`}
          onClick={() => setActiveTab('competition')}
        >
          🏆 Competition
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
        
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="tab-content">
            <h2>Overview</h2>
            
            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📚</div>
                <div className="stat-info">
                  <h3>{stats.totalSessions}</h3>
                  <p>Total Sessions</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-info">
                  <h3>{stats.averageRating.toFixed(1)}</h3>
                  <p>Average Rating</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <h3>{earnings.total.toLocaleString()} TSh</h3>
                  <p>Total Earnings</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📈</div>
                <div className="stat-info">
                  <h3>{stats.completionRate}%</h3>
                  <p>Completion Rate</p>
                </div>
              </div>
            </div>

            {/* Pending Session Requests */}
            {pendingSessions.length > 0 && (
              <div className="alert alert-info">
                <h3>⚠️ Pending Session Requests ({pendingSessions.length})</h3>
                <div className="sessions-list">
                  {pendingSessions.map(session => (
                    <div key={session.id} className="session-card">
                      <div className="session-info">
                        <h4>New session request from {session.studentName}</h4>
                        <p>📅 {new Date(session.scheduledDate).toLocaleDateString()}</p>
                        <p>🕐 {session.scheduledTime}</p>
                        <p>📍 {session.mode === 'online' ? '💻 Online (Zoom)' : '🏫 Physical'}</p>
                        <p>💰 {session.amount} TSh</p>
                      </div>
                      <div className="session-actions">
                        <button 
                          className="btn-primary"
                          onClick={() => handleAcceptSession(session.id)}
                        >
                          Accept
                        </button>
                        <button 
                          className="btn-danger"
                          onClick={() => handleDeclineSession(session.id)}
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Activity */}
            <div className="recent-activity">
              <h3>Recent Activity</h3>
              <p className="coming-soon">Coming soon...</p>
            </div>
          </div>
        )}

        {/* Sessions Tab */}
        {activeTab === 'sessions' && (
          <div className="tab-content">
            <h2>My Sessions</h2>
            
            {/* Upcoming Sessions */}
            <div className="sessions-section">
              <h3>Upcoming Sessions ({upcomingSessions.length})</h3>
              {upcomingSessions.length === 0 ? (
                <div className="empty-state">
                  <p>No upcoming sessions.</p>
                </div>
              ) : (
                <div className="sessions-list">
                  {upcomingSessions.map(session => (
                    <div key={session.id} className="session-card">
                      <div className="session-info">
                        <h4>Session with {session.studentName}</h4>
                        <p>📅 {new Date(session.scheduledDate).toLocaleDateString()}</p>
                        <p>🕐 {session.scheduledTime}</p>
                        <p>📍 {session.mode === 'online' ? '💻 Online (Zoom)' : '🏫 Physical'}</p>
                        <p>💰 {session.amount} TSh</p>
                        <span className={`status-badge status-${session.status}`}>
                          {session.status}
                        </span>
                      </div>
                      <div className="session-actions">
                        {session.mode === 'online' && session.zoomLink && (
                          <a href={session.zoomLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                            Start Zoom
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Completed Sessions */}
            <div className="sessions-section">
              <h3>Completed Sessions ({completedSessions.length})</h3>
              {completedSessions.length === 0 ? (
                <div className="empty-state">
                  <p>No completed sessions yet.</p>
                </div>
              ) : (
                <div className="sessions-list">
                  {completedSessions.map(session => (
                    <div key={session.id} className="session-card">
                      <div className="session-info">
                        <h4>{session.studentName}</h4>
                        <p>📅 {new Date(session.scheduledDate).toLocaleDateString()}</p>
                        <p>💰 {session.amount} TSh</p>
                        {session.rating && (
                          <p>⭐ Rating: {session.rating}/5</p>
                        )}
                        <span className={`status-badge status-${session.status}`}>
                          {session.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Earnings Tab */}
        {activeTab === 'earnings' && (
          <div className="tab-content">
            <h2>💰 Earnings Overview</h2>
            
            <div className="earnings-summary">
              <div className="earning-card">
                <h3>{earnings.total.toLocaleString()} TSh</h3>
                <p>Total Earnings</p>
              </div>
              <div className="earning-card">
                <h3>{earnings.pending.toLocaleString()} TSh</h3>
                <p>Pending</p>
              </div>
              <div className="earning-card">
                <h3>{earnings.completed.toLocaleString()} TSh</h3>
                <p>Completed</p>
              </div>
            </div>

            <div className="earnings-info">
              <h3>💡 How It Works</h3>
              <ul>
                <li>You earn <strong>85%</strong> of each session payment</li>
                <li>Platform takes <strong>15%</strong> commission</li>
                <li>Payments are held in escrow until session completion</li>
                <li>Funds released within 24 hours after session</li>
              </ul>
            </div>

            <div className="payment-history">
              <h3>Payment History</h3>
              <p className="coming-soon">Detailed payment history coming soon...</p>
            </div>
          </div>
        )}

        {/* Competition Tab */}
        {activeTab === 'competition' && (
          <div className="tab-content">
            <h2>🏆 Competition & Rankings</h2>
            <p className="subtitle">Track your performance and compete with other tutors</p>
            
            <div className="competition-grid">
              <div className="competition-card">
                <h3>📚 Sessions This Month</h3>
                <div className="competition-stat">{stats.totalSessions}</div>
                <p>Your Rank: Coming soon</p>
              </div>
              <div className="competition-card">
                <h3>⭐ Average Rating</h3>
                <div className="competition-stat">{stats.averageRating.toFixed(1)}</div>
                <p>Your Rank: Coming soon</p>
              </div>
              <div className="competition-card">
                <h3>💰 Monthly Earnings</h3>
                <div className="competition-stat">{earnings.total} TSh</div>
                <p>Your Rank: Coming soon</p>
              </div>
              <div className="competition-card">
                <h3>🎯 Completion Rate</h3>
                <div className="competition-stat">{stats.completionRate}%</div>
                <p>Your Rank: Coming soon</p>
              </div>
            </div>

            <div className="badges-section">
              <h3>🏅 Your Badges</h3>
              <p className="coming-soon">Badge system coming soon...</p>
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
