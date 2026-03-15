import React from 'react';
import { 
  PlusCircle, 
  CheckCircle2, 
  FileUp, 
  UserPlus, 
  MessageCircle, 
  AlertTriangle,
  History
} from 'lucide-react';

const mockActivity = [
  { id: 1, type: 'task_created', user: 'Alex Thompson', target: 'Design Auth Flow', time: '2 hours ago', icon: PlusCircle, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
  { id: 2, type: 'task_completed', user: 'Sarah Chen', target: 'API Endpoint Refactoring', time: '4 hours ago', icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  { id: 3, type: 'file_uploaded', user: 'Michael Ross', target: 'v2-landing-mockup.fig', time: 'Yesterday', icon: FileUp, color: 'text-primary', bg: 'bg-primary/10' },
  { id: 4, type: 'member_joined', user: 'David Kim', target: 'added to development team', time: 'Yesterday', icon: UserPlus, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  { id: 5, type: 'message_sent', user: 'Sarah Chen', target: 'Project Alpha channel', time: '2 days ago', icon: MessageCircle, color: 'text-secondary', bg: 'bg-secondary/10' },
  { id: 6, type: 'issue_reported', user: 'Emily Watts', target: 'production server latency', time: '2 days ago', icon: AlertTriangle, color: 'text-rose-400', bg: 'bg-rose-400/10' },
];

const ActivityLogs = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Activity Log</h1>
          <p className="text-gray-400 mt-1">A real-time feed of all project updates and team actions.</p>
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <History size={18} /> Export Log
        </button>
      </div>

      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-800"></div>
        
        <div className="space-y-8">
          {mockActivity.map((item) => (
            <div key={item.id} className="relative flex items-start gap-6 pl-2 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className={`relative z-10 w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center border border-gray-800`}>
                <item.icon size={22} />
              </div>
              
              <div className="card flex-1 p-4 hover:border-gray-700 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-gray-100">{item.user}</span>
                    <span className="text-gray-400 mx-1.5 font-medium">
                      {item.type.split('_').join(' ')}
                    </span>
                    <span className="text-primary font-semibold">{item.target}</span>
                  </div>
                  <span className="text-xs text-gray-500 font-medium">{item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="text-center pt-8">
        <button className="text-gray-400 hover:text-gray-200 text-sm font-medium">Load More Activity</button>
      </div>
    </div>
  );
};

export default ActivityLogs;
