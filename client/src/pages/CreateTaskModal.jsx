import React, { useState, useEffect } from 'react';
import { X, Send, Loader2 } from 'lucide-react';
import API from '../../api/api';

const CreateTaskModal = ({ onClose, onSuccess }) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: "",
    priority: "Low",
    deadline: "",
    status: "Pending" 
  });

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        // Changed to a general employee route instead of performance
        const res = await API.get('/user/employees'); 
        if (res.data.success) {
          setEmployees(res.data.data);
        }
      } catch (err) {
        console.error("Error fetching employees:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/tasks/create', formData);
      if (res.data.success) {
        onSuccess(); 
        onClose();   
      }
    } catch (err) {
      alert("Error: " + (err.response?.data?.error || "Creation failed"));
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-lg rounded-[3.5rem] p-10 shadow-2xl animate-in zoom-in duration-300">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black text-slate-800">New Assignment</h2>
          <button onClick={onClose} className="p-2 bg-slate-100 rounded-full hover:bg-rose-50 hover:text-rose-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-4 tracking-widest">Task Title</label>
            <input 
              required
              className="w-full bg-slate-50 border-2 border-transparent focus:border-brand/20 focus:bg-white rounded-[1.5rem] p-5 outline-none transition-all font-medium"
              placeholder="e.g. Write Jest Tests"
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>

          {/* Employee Dropdown */}
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-4 tracking-widest">Developer</label>
            <div className="relative">
              <select 
                required
                className="w-full bg-slate-50 border-2 border-transparent focus:border-brand/20 focus:bg-white rounded-[1.5rem] p-5 outline-none transition-all font-medium appearance-none disabled:opacity-50"
                onChange={(e) => setFormData({...formData, assignedTo: e.target.value})}
                disabled={loading}
              >
                <option value="">{loading ? "Loading Team..." : "Select a team member..."}</option>
                {employees.map(emp => (
                  <option key={emp._id} value={emp._id}>{emp.name}</option>
                ))}
              </select>
              {loading && <Loader2 className="absolute right-5 top-5 animate-spin text-slate-400" size={20}/>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-4 tracking-widest">Priority</label>
              <select 
                className="w-full bg-slate-50 border-2 border-transparent focus:border-brand/20 focus:bg-white rounded-[1.5rem] p-5 outline-none transition-all font-bold"
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-4 tracking-widest">Deadline</label>
              <input 
                type="date"
                required
                className="w-full bg-slate-50 border-2 border-transparent focus:border-brand/20 focus:bg-white rounded-[1.5rem] p-5 outline-none transition-all font-bold"
                onChange={(e) => setFormData({...formData, deadline: e.target.value})}
              />
            </div>
          </div>

          <button className="w-full bg-brand text-white font-black py-6 rounded-[2rem] shadow-xl shadow-brand/30 hover:shadow-brand/50 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 mt-4">
            <Send size={20} /> Deploy Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;