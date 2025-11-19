import React from 'react';

const EarningsOverview = ({ earnings }) => {
  return (
    <div className="earnings-overview">
      <h3>Earnings Overview</h3>
      <div className="earnings-stats">
        <div className="stat-card">
          <h4>Total Earnings</h4>
          <p className="amount">TZS {earnings?.total || 0}</p>
        </div>
        <div className="stat-card">
          <h4>This Month</h4>
          <p className="amount">TZS {earnings?.thisMonth || 0}</p>
        </div>
      </div>
    </div>
  );
};

export default EarningsOverview;
