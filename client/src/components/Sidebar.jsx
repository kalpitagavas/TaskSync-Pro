import React from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut,
  Zap
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, handleLogout, userRole }) => {
  // Define menu items dynamically based on role
  const menuItems = [
    { id: 'overview', icon: <LayoutDashboard size={20} />, label: 'Overview' },
    { id: 'tasks', icon: <CheckSquare size={20} />, label: 'My Tasks' },
  ];

  // Only Managers see these tabs
  if (userRole === 'Manager') {
    menuItems.push(
      { id: 'analytics', icon: <BarChart3 size={20} />, label: 'Performance' },
      { id: 'team', icon: <Users size={20} />, label: 'Team Members' }
    );
  }

  return (
    <div className="h-screen w-72 bg-white border-r border-slate-100 flex flex-col p-6 sticky top-0 left-0">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 px-4 mb-12">
        <div className="bg-brand p-2 rounded-2xl shadow-lg shadow-brand/20">
          <Zap size={24} className="text-white fill-white" />
        </div>
        <h1 className="text-2xl font-black text-slate-800 tracking-tight">TaskSync</h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 mb-4">Main Menu</p>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-6 py-4 rounded-[1.5rem] font-bold transition-all ${
              activeTab === item.id 
                ? 'bg-brand/10 text-brand shadow-sm' 
                : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="pt-6 border-t border-slate-100 space-y-2">
        <button 
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-4 px-6 py-4 font-bold rounded-[1.5rem] transition-all ${
            activeTab === 'settings' ? 'bg-slate-100 text-slate-800' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Settings size={20} />
          <span>Settings</span>
        </button>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-6 py-4 text-rose-400 font-bold hover:bg-rose-50 hover:text-rose-600 rounded-[1.5rem] transition-all"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;