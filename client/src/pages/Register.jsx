import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../../api/api';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'employee'
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/user/register', formData);
      toast.success("Account created successfully!");
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      toast.error(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    /* Uses your 'page-bg' constant */
    <div className="min-h-screen flex items-center justify-center bg-page-bg p-6">
      <div className="bg-white p-10 shadow-2xl w-full max-w-md border border-slate-100 relative rounded-[2rem] overflow-hidden">
        
        {/* Decorative Top Bar using 'brand' */}
        <div className="absolute top-0 left-0 w-full h-2 bg-brand"></div>

        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">
            TaskSync<span className="text-brand">Pro</span>
          </h1>
          <p className="text-slate-500 mt-2 font-medium italic">Mumbai's Finest Workflow Tool</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors" size={20} />
            <input 
              name="name" type='text' placeholder='Full Name' required
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 focus:border-brand focus:ring-4 focus:ring-brand/10 outline-none transition-all"
              value={formData.name} onChange={handleChange} 
            />
          </div>

          <div className="relative group">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors" size={20} />
            <input 
              name="email" type='email' placeholder='Work Email' required
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 focus:border-brand focus:ring-4 focus:ring-brand/10 outline-none transition-all"
              value={formData.email} onChange={handleChange} 
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors" size={20} />
            <input 
              name="password" type='password' placeholder='Password' required
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 focus:border-brand focus:ring-4 focus:ring-brand/10 outline-none transition-all"
              value={formData.password} onChange={handleChange} 
            />
          </div>

          <div className="relative group">
            <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors" size={20} />
            <select 
              name="role" 
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-white focus:border-brand outline-none transition-all appearance-none text-slate-600"
              onChange={handleChange} value={formData.role}
            >
              <option value="manager">Manager</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          {/* Uses 'brand' and 'brand-dark' on hover */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-brand hover:bg-brand-dark disabled:bg-slate-300 text-white font-bold rounded-2xl shadow-xl shadow-brand/20 transition-all flex items-center justify-center gap-2 group active:scale-95"
          >
            {loading ? "Creating Account..." : "Join Now"}
            {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <p className="mt-8 text-center text-slate-500 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-brand font-bold hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;