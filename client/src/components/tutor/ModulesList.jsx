import React from 'react';

const ModulesList = ({ modules, onAdd, onRemove }) => {
  return (
    <div className="modules-list">
      <h3>My Modules</h3>
      <div className="modules-grid">
        {modules?.map(module => (
          <div key={module.id} className="module-item">
            <h4>{module.name}</h4>
            <p>{module.code}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModulesList;
