import React from 'react';

function Header({ role, setRole }) {
  const handleRoleChange = (event) => {
    setRole(event.target.value);
  };

  return (
    <header className="header">
      <div className="header-titles">
        <h1 style={{ fontSize: '24px', margin: 0 }}>Overview</h1>
        <p style={{ color: 'gray', margin: 0 }}>Here is what's happening with your money.</p>
      </div>
      
      <div className="role-switcher card">
        <span>Current Role:</span>
        <select value={role} onChange={handleRoleChange}>
          <option value="Admin">Admin (Can Edit)</option>
          <option value="Viewer">Viewer (Read Only)</option>
        </select>
      </div>
    </header>
  );
}

export default Header;
