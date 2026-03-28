import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, LayoutDashboard } from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../../api/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Connect to your MERN Backend
   const response = await API.post('/user/login', { email, password });

// Check for response.data.data because of your backend structure
if (response.data.success && response.data.data.token) {
    
    // Save the Token
    localStorage.setItem('token', response.data.data.token);
    
    // Save the User Object (This is what the Dashboard reads)
    localStorage.setItem('user', JSON.stringify(response.data.data.user));

    toast.success(response.data.message || 'Login Successful!');
    setTimeout(() => navigate('/dashboard'), 1000);
}
    } catch (err) {
      // Catch the 401 errors from your controller
      const errorMsg = err.response?.data?.message || "Invalid Email or Password";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-page-bg p-6">
      
      {/* glass-card uses the Indigo shadow from your index.css */}
      <div className="bg-white p-10 shadow-2xl w-full max-w-md border border-slate-100 rounded-[2.5rem] relative overflow-hidden">
        
        {/* Decorative Indigo Top Bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand to-brand-dark"></div>

        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-brand/10 rounded-2xl mb-4">
            <LayoutDashboard className="text-brand" size={24} />
          </div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">
            TaskSync<span className="text-brand">Pro</span>
          </h1>
          <p className="text-slate-500 mt-2 font-medium italic">Secure Workspace Access</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Email Input */}
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors" size={18} />
            <input 
              type="email" 
              placeholder='Email Address' 
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-brand focus:ring-4 focus:ring-brand/10 outline-none transition-all bg-slate-50/50 focus:bg-white text-slate-700" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password Input */}
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors" size={18} />
            <input 
              type="password" 
              placeholder='Password' 
              required
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-brand focus:ring-4 focus:ring-brand/10 outline-none transition-all bg-slate-50/50 focus:bg-white text-slate-700" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Submit Button using --color-brand from index.css */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-brand hover:bg-brand-dark text-white font-bold rounded-2xl shadow-xl shadow-brand/20 transition-all flex items-center justify-center gap-2 group active:scale-95 disabled:opacity-70"
          >
            {loading ? "Authenticating..." : "Sign In"}
            {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <p className="mt-8 text-center text-slate-500 font-medium">
          Don't have an account?{' '}
          <Link to="/register" className="text-brand font-bold hover:underline">Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;