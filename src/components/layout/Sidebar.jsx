import React from 'react';
import { LayoutDashboard, ArrowRightLeft, Settings, User } from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div style={{fontWeight: 'bold', fontSize: '22px'}}>Zorvyn Dash</div>
      </div>
      
      <div className="nav-links">
        <div className="nav-item active">
          <LayoutDashboard size={18} />
          Dashboard
        </div>
        <div className="nav-item">
          <ArrowRightLeft size={18} />
          History
        </div>
        <div style={{ flex: 1 }}></div>
        <div className="nav-item">
          <Settings size={18} />
          Preferences
        </div>
        <div className="nav-item">
          <User size={18} />
          Profile
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
