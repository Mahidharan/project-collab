import React, { useState } from 'react';
import { Plus, MoreHorizontal, Calendar, AlertCircle } from 'lucide-react';

const initialTasks = {
  'To Do': [
    { id: 't1', title: 'Design Database Schema', priority: 'High', date: 'Oct 24', assignee: 'JD' },
    { id: 't2', title: 'Setup CI/CD Pipeline', priority: 'Medium', date: 'Oct 26', assignee: 'AS' },
  ],
  'In Progress': [
    { id: 't3', title: 'Implement Auth API', priority: 'High', date: 'Oct 23', assignee: 'MK' },
  ],
  'Completed': [
    { id: 't4', title: 'Project Initialization', priority: 'Low', date: 'Oct 20', assignee: 'JD' },
  ]
};

const getPriorityColor = (priority) => {
  switch(priority) {
    case 'High': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
    case 'Medium': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    case 'Low': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    default: return 'text-gray-400 bg-gray-400/10';
  }
};

const Tasks = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [draggedTask, setDraggedTask] = useState(null);
  const [draggedFromColumn, setDraggedFromColumn] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', priority: 'Medium', date: 'Oct 25', assignee: 'JD' });

  const handleDragStart = (e, task, column) => {
    setDraggedTask(task);
    setDraggedFromColumn(column);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetColumn) => {
    e.preventDefault();
    if (draggedFromColumn === targetColumn || !draggedTask) return;

    setTasks(prev => {
      const newTasks = { ...prev };
      newTasks[draggedFromColumn] = newTasks[draggedFromColumn].filter(t => t.id !== draggedTask.id);
      newTasks[targetColumn] = [...newTasks[targetColumn], draggedTask];
      return newTasks;
    });

    setDraggedTask(null);
    setDraggedFromColumn(null);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    const id = `t${Math.random().toString(36).substr(2, 9)}`;
    const taskToAdd = { ...newTask, id };
    
    setTasks(prev => ({
      ...prev,
      'To Do': [...prev['To Do'], taskToAdd]
    }));
    
    setShowModal(false);
    setNewTask({ title: '', priority: 'Medium', date: 'Oct 25', assignee: 'JD' });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Task Board</h1>
          <p className="text-gray-400 mt-1">Organize priorities with the Kanban board.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Add Task
        </button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-6 min-w-max h-full pb-4">
          {Object.entries(tasks).map(([columnName, columnTasks]) => (
            <div 
              key={columnName} 
              className="w-80 flex flex-col bg-surfaceDark/50 rounded-xl p-4 border border-gray-800/50"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, columnName)}
            >
              <div className="flex justify-between items-center mb-4 px-2">
                <h3 className="font-semibold text-gray-200">{columnName}</h3>
                <span className="bg-gray-800 text-gray-400 text-xs px-2 py-1 rounded-full">{columnTasks.length}</span>
              </div>

              <div className="flex-1 flex flex-col gap-3 overflow-y-auto">
                {columnTasks.map(task => (
                  <div 
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task, columnName)}
                    className="card p-4 cursor-grab active:cursor-grabbing hover:border-primary/50 border border-gray-700/50 bg-gray-900/80 shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <button className="text-gray-500 hover:text-gray-300">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                    
                    <h4 className="font-medium text-gray-100 text-sm mb-4 leading-snug">{task.title}</h4>
                    
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} /> {task.date}
                      </div>
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[10px] text-white font-bold shadow-sm">
                        {task.assignee}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
            <h2 className="text-xl font-bold mb-4">Add New Task</h2>
            <form className="space-y-4" onSubmit={handleAddTask}>
              <div>
                <label className="label-text">Task Title</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="e.g. Design User Flow" 
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  required 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Priority</label>
                  <select 
                    className="input-field"
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
                <div>
                  <label className="label-text">Assignee</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="Initials (e.g. JD)" 
                    value={newTask.assignee}
                    onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
