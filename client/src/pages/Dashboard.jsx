import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import ManagerView from './ManagerView';
import EmployeeView from './EmployeeView';
// Import other pages as you create them
// import AnalyticsPage from './AnalyticsPage';
// import TeamPage from './TeamPage';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Mock User - replace this with your actual Auth state/context
  const user = { name: "Kalpita", role: "Manager" }; 

  const handleLogout = () => {
    // Your logout logic here (clear token, redirect, etc.)
    console.log("Logged out");
  };

  // Logic to switch between components
  const renderPage = () => {
    switch (activeTab) {
      case 'overview':
        return user.role === 'Manager' ? <ManagerView /> : <EmployeeView />;
      case 'tasks':
        return <EmployeeView />;
      case 'analytics':
        return <div className="p-10 bg-white rounded-[3rem] shadow-sm">📊 Analytics Charts coming soon...</div>;
      case 'team':
        return <div className="p-10 bg-white rounded-[3rem] shadow-sm">👥 Team Management coming soon...</div>;
      case 'settings':
        return <div className="p-10 bg-white rounded-[3rem] shadow-sm">⚙️ Profile Settings</div>;
      default:
        return <ManagerView />;
    }
  };

  return (
    <div className="flex bg-[#F8FAFC] min-h-screen">
      {/* SIDEBAR */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        handleLogout={handleLogout}
        userRole={user.role} 
      />

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-8">
        {/* Top bar with User info */}
        <header className="flex justify-between items-center mb-8 px-4">
          <h2 className="text-2xl font-black text-slate-800 capitalize">
            {activeTab.replace('-', ' ')}
          </h2>
          <div className="bg-white px-4 py-2 rounded-2xl border border-slate-100 flex items-center gap-3">
            <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center text-white text-xs font-bold">
              {user.name.charAt(0)}
            </div>
            <span className="text-sm font-bold text-slate-700">{user.name} ({user.role})</span>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;