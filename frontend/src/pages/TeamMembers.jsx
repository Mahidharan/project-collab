import React, { useState } from 'react';
import { UserPlus, Mail, Shield, MoreHorizontal } from 'lucide-react';

const mockMembers = [
  { id: 1, name: 'Alex Thompson', role: 'Project Manager', email: 'alex@example.com', projects: 5, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { id: 2, name: 'Sarah Chen', role: 'Lead Developer', email: 'sarah@example.com', projects: 3, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 3, name: 'Michael Ross', role: 'UI/UX Designer', email: 'michael@example.com', projects: 4, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
  { id: 4, name: 'Emily Watts', role: 'Backend Engineer', email: 'emily@example.com', projects: 2, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
  { id: 5, name: 'David Kim', role: 'QA Tester', email: 'david@example.com', projects: 6, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David' },
];

const TeamMembers = () => {
  const [showInviteModal, setShowInviteModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Team Members</h1>
          <p className="text-gray-400 mt-1">Manage your team and their assigned roles.</p>
        </div>
        <button 
          onClick={() => setShowInviteModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <UserPlus size={18} /> Invite Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockMembers.map(member => (
          <div key={member.id} className="card p-6 flex flex-col items-center text-center hover:border-primary/50 transition-colors relative">
            <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-300">
              <MoreHorizontal size={18} />
            </button>
            
            <img 
              src={member.avatar} 
              alt={member.name} 
              className="w-20 h-20 rounded-full border-4 border-surfaceDark shadow-xl bg-gray-800 mb-4"
            />
            
            <h3 className="text-lg font-bold text-gray-100">{member.name}</h3>
            <p className="text-primary text-sm font-medium mb-4">{member.role}</p>
            
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
              <Mail size={14} />
              <span>{member.email}</span>
            </div>
            
            <div className="w-full flex justify-between items-center py-4 border-t border-gray-800">
              <div className="text-left">
                <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Projects</p>
                <p className="text-lg font-bold text-gray-200">{member.projects}</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-emerald-400 font-medium bg-emerald-400/10 px-2 py-1 rounded">
                <Shield size={12} /> Active
              </div>
            </div>
          </div>
        ))}
      </div>

      {showInviteModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
            <h2 className="text-xl font-bold mb-4">Invite Team Member</h2>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowInviteModal(false); }}>
              <div>
                <label className="label-text">Email Address</label>
                <input type="email" className="input-field" placeholder="colleague@example.com" required />
              </div>
              <div>
                <label className="label-text">Role</label>
                <select className="input-field">
                  <option>Developer</option>
                  <option>Designer</option>
                  <option>Project Manager</option>
                  <option>QA Engineer</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowInviteModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Send Invite</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamMembers;
