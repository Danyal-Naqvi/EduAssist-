import React from 'react';

const CompetitionRank = ({ rank, points }) => {
  return (
    <div className="competition-rank">
      <h3>Competition Ranking</h3>
      <div className="rank-display">
        <p className="rank-number">#{rank}</p>
        <p className="points">{points} points</p>
      </div>
    </div>
  );
};

export default CompetitionRank;
