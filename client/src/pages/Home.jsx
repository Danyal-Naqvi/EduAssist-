import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-page" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <section className="hero">
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to EduAssist Tanzania</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Connect with qualified tutors from top universities</p>
        
        {!user ? (
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/login" style={{
              padding: '1rem 2rem',
              backgroundColor: 'white',
              color: '#667eea',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '1.1rem'
            }}>
              Login
            </Link>
            <Link to="/register" style={{
              padding: '1rem 2rem',
              backgroundColor: 'transparent',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '1.1rem',
              border: '2px solid white'
            }}>
              Register
            </Link>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Welcome back, {user.email}!</p>
            <Link to={user.role === 'student' ? '/student/dashboard' : '/tutor/dashboard'} style={{
              padding: '1rem 2rem',
              backgroundColor: 'white',
              color: '#667eea',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '1.1rem',
              display: 'inline-block'
            }}>
              Go to Dashboard
            </Link>
          </div>
        )}
      </section>
      
      <section className="features" style={{ marginTop: '4rem', maxWidth: '1200px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div style={{ padding: '2rem', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>🎓 Quality Tutors</h3>
            <p>Learn from verified students and graduates from top Tanzanian universities</p>
          </div>
          <div style={{ padding: '2rem', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>💰 Fair Pricing</h3>
            <p>Affordable tutoring sessions with transparent pricing and secure escrow payments</p>
          </div>
          <div style={{ padding: '2rem', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>🏆 Competition System</h3>
            <p>Track top tutors and students with monthly rankings and achievement badges</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
