import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Activity, Users, LayoutDashboard } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-bgDark text-gray-100 flex flex-col font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <LayoutDashboard size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">Nexus</span>
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="btn-secondary">Log In</Link>
          <Link to="/register" className="btn-primary">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl leading-tight mb-6">
          <span className="bg-gradient-to-r from-primary via-indigo-400 to-secondary bg-clip-text text-transparent">Collaborate, Manage,</span><br />
          and Deliver Projects Faster
        </h1>
        
        <p className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
          A powerful platform that helps teams organize projects, communicate efficiently, and track progress in real time with a stunning modern interface.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link to="/register" className="btn-primary flex items-center justify-center gap-2 text-lg px-8 py-4">
            Create Project <ArrowRight size={20} />
          </Link>
          <button className="btn-secondary text-lg px-8 py-4">
            View Features
          </button>
        </div>

        {/* Feature Highlights */}
        <div className="mt-24 grid md:grid-cols-3 gap-8 max-w-6xl w-full px-4 text-left">
          <div className="card p-8 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
              <LayoutDashboard size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Intuitive Dashboard</h3>
            <p className="text-gray-400">Get a bird's-eye view of all your projects, tasks, and team activity in one beautiful, centralized location.</p>
          </div>
          
          <div className="card p-8 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-6">
              <Users size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Real-time Collab</h3>
            <p className="text-gray-400">Chat with team members, share files, and update task statuses instantly using WebSockets.</p>
          </div>

          <div className="card p-8 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6">
              <Activity size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Progress Tracking</h3>
            <p className="text-gray-400">Visualize your team's productivity with interactive charts, Kanban boards, and milestone tracking.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Landing;
