import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { 
  FolderKanban, 
  CheckCircle2, 
  Clock, 
  Users 
} from 'lucide-react';

const data = [
  { name: 'Mon', completed: 4, new: 2 },
  { name: 'Tue', completed: 3, new: 5 },
  { name: 'Wed', completed: 7, new: 3 },
  { name: 'Thu', completed: 5, new: 8 },
  { name: 'Fri', completed: 8, new: 4 },
  { name: 'Sat', completed: 2, new: 1 },
  { name: 'Sun', completed: 1, new: 0 },
];

const progressData = [
  { name: 'Week 1', progress: 20 },
  { name: 'Week 2', progress: 45 },
  { name: 'Week 3', progress: 60 },
  { name: 'Week 4', progress: 85 },
];

const StatCard = ({ title, value, icon: Icon, trend, colorClass }) => (
  <div className="card p-6 flex flex-col justify-between">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-gray-400 font-medium text-sm">{title}</p>
        <h3 className="text-3xl font-bold mt-2">{value}</h3>
      </div>
      <div className={`p-3 rounded-lg ${colorClass}`}>
        <Icon size={24} />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span className="text-emerald-400 font-medium">{trend}</span>
      <span className="text-gray-500 ml-2">vs last week</span>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-gray-400 mt-1">Here's what's happening in your workspace today.</p>
        </div>
        <button className="btn-primary">Generate Report</button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Projects" value="12" icon={FolderKanban} trend="+2.5%" colorClass="bg-indigo-500/10 text-indigo-400" />
        <StatCard title="Tasks Completed" value="148" icon={CheckCircle2} trend="+14.2%" colorClass="bg-emerald-500/10 text-emerald-400" />
        <StatCard title="Pending Tasks" value="34" icon={Clock} trend="-4.1%" colorClass="bg-amber-500/10 text-amber-400" />
        <StatCard title="Team Members" value="24" icon={Users} trend="+2" colorClass="bg-blue-500/10 text-blue-400" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="card p-6">
          <h3 className="text-lg font-bold mb-6">Task Completion Trends</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Bar dataKey="completed" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Completed" />
                <Bar dataKey="new" fill="#3b82f6" radius={[4, 4, 0, 0]} name="New Tasks" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-bold mb-6">Project Progress Overview</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="progress" stroke="#9333ea" strokeWidth={3} dot={{ r: 4, fill: '#9333ea' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
