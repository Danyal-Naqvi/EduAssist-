import React from 'react';

const SessionHistory = ({ sessions }) => {
  return (
    <div className="session-history">
      <h2>Session History</h2>
      <div className="sessions-list">
        {sessions?.map(session => (
          <div key={session.id} className="session-item">
            <p><strong>Tutor:</strong> {session.tutorName}</p>
            <p><strong>Date:</strong> {session.date}</p>
            <p><strong>Status:</strong> {session.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SessionHistory;
