import React, { useState, useEffect, useCallback } from 'react';
import { Plus, LayoutGrid, Loader2, Trash2, CheckCircle, Clock, AlertCircle, TrendingUp } from 'lucide-react';
import API from '../../api/api';
import CreateTaskModal from './CreateTaskModal';

const ManagerView = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState([]);
  const [performance, setPerformance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

 const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      // Firing parallel requests to the specific endpoints we defined above
      const [taskRes, statsRes, perfRes] = await Promise.all([
        API.get('/tasks/getAllTask'),
        API.get('/tasks/getTaskStats'),
        API.get('/tasks/empPerformance')
      ]);
     console.log(taskRes.data?.data ,"task")
      console.log(statsRes.data?.data ,"stats" )
      setTasks(taskRes.data?.data || []);
      setStats(statsRes.data?.data || []);
      setPerformance(perfRes.data?.data || []);
    } catch (err) {
      console.error("Dashboard Sync Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Archive this task?")) {
      try {
        // Changed to .delete method and /deleteTask/ path
        await API.delete(`/tasks/deleteTask/${id}`); 
        fetchData(); // Refresh data after delete
      } catch (err) {
        alert("Delete failed: Check permissions");
      }
    }
  };
  useEffect(() => {
    fetchData();
  }, [fetchData]);

 
  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.assignedTo?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* --- SECTION 1: ACTION CARDS --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <button 
          onClick={() => setIsModalOpen(true)}
          className="lg:col-span-1 bg-brand p-8 rounded-[2.5rem] text-white shadow-xl shadow-brand/20 hover:scale-[1.02] transition-all flex flex-col justify-between group"
        >
          <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center group-hover:rotate-90 transition-transform">
            <Plus size={28} />
          </div>
          <div className="text-left mt-8">
            <h3 className="text-xl font-black">Create Task</h3>
            <p className="text-white/60 text-sm font-medium">Assign new goals to the team</p>
          </div>
        </button>

        {/* Dynamic Stats from getTaskStats */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm grid grid-cols-2 md:grid-cols-3 gap-4">
          {stats.map((s) => (
            <div key={s._id} className="p-4 rounded-3xl bg-slate-50 border border-slate-100">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{s._id}</p>
              <h4 className="text-2xl font-black text-slate-800">{s.count}</h4>
            </div>
          ))}
          {stats.length === 0 && <p className="text-slate-400 text-sm italic">No stats yet...</p>}
        </div>
      </div>

      {/* --- SECTION 2: LEADERBOARD --- */}
      <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="text-emerald-400" />
          <h2 className="text-xl font-bold">Top Performers</h2>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-hide">
          {performance.map((emp, index) => (
            <div key={emp._id} className="flex-shrink-0 flex items-center gap-4 bg-white/10 px-6 py-4 rounded-2xl border border-white/10">
              <div className="text-2xl font-black text-emerald-400">#{index + 1}</div>
              <div>
                <p className="font-bold text-sm">User ID: {emp._id.slice(-4)}</p>
                <p className="text-xs text-white/50">{emp.totalCompleted} Tasks Finished</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- SECTION 3: TASK TABLE --- */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-xl font-bold text-slate-800">Live Pipeline</h2>
          <input 
            type="text"
            placeholder="Search tasks or people..."
            className="bg-slate-50 border border-slate-100 px-6 py-3 rounded-2xl text-sm focus:ring-2 focus:ring-brand/20 outline-none w-full md:w-72"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="p-4 overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-3">
            <thead>
              <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-6">Information</th>
                <th className="px-6">Assignee</th>
                <th className="px-6">Status</th>
                <th className="px-6">Deadline</th>
                <th className="px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => {
                const isOverdue = new Date(task.deadline) < new Date() && task.status !== 'Complete';
                return (
                  <tr key={task._id} className="bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
                    <td className="px-6 py-6 rounded-l-[2rem]">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-700">{task.title}</span>
                        {isOverdue && <AlertCircle size={14} className="text-rose-500 animate-pulse" />}
                      </div>
                      <span className="text-[10px] font-black text-brand uppercase">{task.priority} Priority</span>
                    </td>
                    <td className="px-6 py-6 text-slate-500 font-medium">{task.assignedTo?.[0]?.name || "Unassigned"}</td>
                    <td className="px-6 py-6">
                      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${
                        task.status === 'Complete' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                      }`}>
                        <div className={`h-1.5 w-1.5 rounded-full ${task.status === 'Complete' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        {task.status}
                      </div>
                    </td>
                    <td className="px-6 py-6 text-slate-400 font-medium text-sm">
                      {new Date(task.deadline).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-6 rounded-r-[2rem] text-center">
                      <button 
                        onClick={() => handleDelete(task._id)}
                        className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {loading && <div className="p-20 flex justify-center"><Loader2 className="animate-spin text-brand" size={40} /></div>}
        </div>
      </div>

      {isModalOpen && <CreateTaskModal onClose={() => setIsModalOpen(false)} onSuccess={fetchData} />}
    </div>
  );
};

export default ManagerView;