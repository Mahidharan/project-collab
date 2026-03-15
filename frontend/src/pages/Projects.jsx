import React, { useState } from 'react';
import { Plus, Users, Clock, MoreVertical } from 'lucide-react';

const mockProjects = [
  { id: 1, name: 'Alpha Redesign', description: 'Revamping the main marketing website.', members: 4, progress: 75, status: 'Active', updated: '2h ago' },
  { id: 2, name: 'Beta API', description: 'Building the new GraphQL endpoints.', members: 3, progress: 40, status: 'In Progress', updated: '5h ago' },
  { id: 3, name: 'Mobile App V2', description: 'React Native migration for iOS/Android.', members: 6, progress: 15, status: 'Planning', updated: '1d ago' },
  { id: 4, name: 'Data Pipeline', description: 'Snowflake integration and analytics.', members: 2, progress: 90, status: 'Active', updated: '3d ago' },
];

const Projects = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-gray-400 mt-1">Manage and track all your team's ongoing work.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockProjects.map(project => (
          <div key={project.id} className="card p-6 flex flex-col hover:border-primary/50 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-gray-100">{project.name}</h3>
              <button className="text-gray-500 hover:text-gray-300">
                <MoreVertical size={18} />
              </button>
            </div>
            
            <p className="text-sm text-gray-400 flex-1 mb-6">{project.description}</p>
            
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-400 mb-2 mt-auto">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex justify-between items-center pt-4 border-t border-gray-800 text-gray-400 text-xs">
              <div className="flex items-center gap-2">
                <Users size={14} /> {project.members} members
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} /> {project.updated}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Placeholder */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
            <h2 className="text-xl font-bold mb-4">Create New Project</h2>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowModal(false); }}>
              <div>
                <label className="label-text">Project Name</label>
                <input type="text" className="input-field" placeholder="e.g. Website Redesign" />
              </div>
              <div>
                <label className="label-text">Description</label>
                <textarea className="input-field h-24 resize-none" placeholder="Briefly describe the project..."></textarea>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
