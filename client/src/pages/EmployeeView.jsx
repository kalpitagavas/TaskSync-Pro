import React, { useState, useEffect } from 'react';
import API from '../../api/api';
import { CheckCircle2, ArrowRightCircle, Loader2, Clock, AlertTriangle, X } from 'lucide-react';

const EmployeeView = () => {
  const [tasks, setTasks] = useState([]);
  const [updatingId, setUpdatingId] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get('/tasks/my-tasks');
      setTasks(res.data.data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  // 1. Initial Click Handler
  const handleStatusChangeRequest = (task) => {
    // If it's already complete, do nothing
    if (task.status === 'Complete') return;

    // If it's going to be "Complete", show the popup first
    if (task.status === 'In Progress') {
      setSelectedTask(task);
      setShowConfirm(true);
    } else {
      // If just starting (Pending -> In Progress), no popup needed
      processStatusChange(task._id, 'In Progress');
    }
  };

  // 2. The Actual API Call
  const processStatusChange = async (id, nextStatus) => {
    setUpdatingId(id);
    setShowConfirm(false); // Close modal if open
    try {
      await API.put(`/tasks/updateTask/${id}`, { status: nextStatus });
      await fetchTasks(); 
    } catch (err) {
      console.error("Update failed", err);
      alert("Status update failed.");
    } finally {
      setUpdatingId(null);
      setSelectedTask(null);
    }
  };

  return (
    <div className="relative min-h-screen p-6 space-y-6 bg-slate-50/50">
      
      {/* --- CONFIRMATION MODAL --- */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl scale-in-center">
            <div className="flex justify-between items-start mb-6">
              <div className="bg-amber-100 p-3 rounded-2xl text-amber-600">
                <AlertTriangle size={28} />
              </div>
              <button onClick={() => setShowConfirm(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            
            <h3 className="text-2xl font-black text-slate-800 mb-2">Finish Task?</h3>
            <p className="text-slate-500 font-medium leading-relaxed mb-8">
              Are you sure you want to mark <span className="text-slate-900 font-bold">"{selectedTask?.title}"</span> as complete? 
              This action lets your manager know the project is finished.
            </p>

            <div className="flex gap-3">
              <button 
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-4 rounded-2xl font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 transition-all"
              >
                Not yet
              </button>
              <button 
                onClick={() => processStatusChange(selectedTask._id, 'Complete')}
                className="flex-1 py-4 rounded-2xl font-bold text-white bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-200 transition-all"
              >
                Yes, Finish it!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- TASK LIST SECTION --- */}
      <h3 className="text-2xl font-black text-slate-800 tracking-tight">My Task Pipeline</h3>
      
      <div className="grid grid-cols-1 gap-4">
        {tasks.map((task) => {
          const isComplete = task.status === 'Complete';
          const isLoading = updatingId === task._id;

          return (
            <div key={task._id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center group hover:border-brand/20 transition-all">
              <div className="text-center md:text-left">
                <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                    task.priority === 'High' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {task.priority} Priority
                  </span>
                  {task.status === 'In Progress' && <span className="flex items-center gap-1 text-[10px] font-black text-amber-500 uppercase"><Clock size={12} /> In Progress</span>}
                </div>
                <h4 className="text-xl font-bold text-slate-800">{task.title}</h4>
                <p className="text-slate-400 text-sm">By: <span className="font-bold text-slate-600">{task.assignedBy?.name}</span></p>
              </div>
              
              <div className="flex items-center gap-6 mt-4 md:mt-0">
                <button 
                  disabled={isComplete || isLoading}
                  onClick={() => handleStatusChangeRequest(task)}
                  className={`min-w-[160px] flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-sm transition-all shadow-lg active:scale-95 ${
                    isComplete 
                      ? 'bg-emerald-500 text-white cursor-default shadow-emerald-100' 
                      : 'bg-slate-900 text-white hover:bg-black shadow-slate-200'
                  } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : isComplete ? (
                    <><CheckCircle2 size={18} /> Finished</>
                  ) : (
                    <>{task.status === 'Pending' ? 'Start Task' : 'Complete Project'} <ArrowRightCircle size={18} /></>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EmployeeView;