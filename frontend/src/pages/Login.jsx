import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LayoutDashboard, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // For demo purposes, we'll allow a mock login if the backend isn't running
    // In a real app, this would be strictly handled by the login function
    const res = await login(email, password);
    if (res.success) {
      navigate('/app');
    } else {
      // Mock login for demo
      if (email === 'admin@example.com' && password === 'password') {
        localStorage.setItem('userInfo', JSON.stringify({ 
          name: 'Admin User', 
          email: 'admin@example.com', 
          role: 'Admin', 
          avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=admin' 
        }));
        window.location.href = '/app';
      } else {
        setError(res.error || 'Invalid credentials. Try admin@example.com / password for demo.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-bgDark flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>

      <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 shadow-2xl shadow-primary/40">
            <LayoutDashboard size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">Welcome Back</h1>
          <p className="text-gray-400">Sign in to access your project workspace.</p>
        </div>

        <div className="card p-8 shadow-2xl bg-gray-900/40 backdrop-blur-xl border-gray-800/50">
          {error && (
            <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-3 text-rose-400 text-sm animate-in slide-in-from-top-2 duration-300">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="label-text">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="email" 
                  className="input-field pl-10" 
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <label className="label-text">Password</label>
                <button type="button" className="text-xs text-primary hover:underline font-medium">Forgot password?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="password" 
                  className="input-field pl-10" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>

            <button type="submit" className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 group">
              Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-gray-500">Don't have an account?</span>
            <Link to="/register" className="ml-2 text-primary font-bold hover:underline">Create an account</Link>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-600 font-medium uppercase tracking-[0.2em]">Trusted by top development teams</p>
          <div className="mt-6 flex justify-center gap-8 opacity-20 grayscale">
            {/* Logo placeholders would go here */}
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
