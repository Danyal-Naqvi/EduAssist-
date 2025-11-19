import React from 'react';

const SessionRequests = ({ requests, onAccept, onReject }) => {
  return (
    <div className="session-requests">
      <h3>Session Requests</h3>
      <div className="requests-list">
        {requests?.map(request => (
          <div key={request.id} className="request-item">
            <p><strong>Student:</strong> {request.studentName}</p>
            <p><strong>Date:</strong> {request.date}</p>
            <div className="request-actions">
              <button onClick={() => onAccept(request.id)} className="btn btn-success">Accept</button>
              <button onClick={() => onReject(request.id)} className="btn btn-danger">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SessionRequests;
