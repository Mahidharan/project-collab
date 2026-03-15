import React, { useState, useRef } from 'react';
import { FileUp, File, Download, Trash2, Eye, MoreVertical, HardDrive, FileText, FileImage, FileCode } from 'lucide-react';

const mockFiles = [
  { id: 1, name: 'Brand_Guidelines.pdf', type: 'PDF', size: '2.4 MB', owner: 'Michael Ross', date: 'Oct 12, 2023', icon: FileText, color: 'text-rose-400' },
  { id: 2, name: 'Landing_Mockup.fig', type: 'Figma', size: '15.8 MB', owner: 'Michael Ross', date: 'Oct 14, 2023', icon: FileImage, color: 'text-indigo-400' },
  { id: 3, name: 'server_v1_config.js', type: 'JavaScript', size: '12 KB', owner: 'Sarah Chen', date: 'Oct 15, 2023', icon: FileCode, color: 'text-amber-400' },
  { id: 4, name: 'Project_Assets.zip', type: 'Archive', size: '45.2 MB', owner: 'Alex Thompson', date: 'Oct 16, 2023', icon: File, color: 'text-gray-400' },
];

const Files = () => {
  const [files, setFiles] = useState(mockFiles);
  const fileInputRef = React.useRef(null);

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const newFile = {
      id: Date.now(),
      name: file.name,
      type: file.name.split('.').pop().toUpperCase(),
      size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
      owner: 'Admin User',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      icon: getIconForType(file.name.split('.').pop()),
      color: getColorForType(file.name.split('.').pop()),
    };

    setFiles([newFile, ...files]);
  };

  const handleDelete = (id) => {
    setFiles(files.filter(f => f.id !== id));
  };

  const getIconForType = (ext) => {
    switch(ext.toLowerCase()) {
      case 'pdf': return FileText;
      case 'js': case 'jsx': case 'ts': case 'html': return FileCode;
      case 'jpg': case 'png': case 'svg': case 'fig': return FileImage;
      default: return File;
    }
  };

  const getColorForType = (ext) => {
    switch(ext.toLowerCase()) {
      case 'pdf': return 'text-rose-400';
      case 'js': case 'jsx': return 'text-amber-400';
      case 'fig': case 'png': return 'text-indigo-400';
      default: return 'text-gray-400';
    }
  };

  // Calculate storage (Mock calculation based on state)
  const totalUsedMB = files.reduce((acc, file) => acc + parseFloat(file.size), 0);
  const totalCapacityMB = 50 * 1024; // 50GB
  const usagePercentage = Math.min(100, (totalUsedMB / totalCapacityMB) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Project Files</h1>
          <p className="text-gray-400 mt-1">Shared assets and documentation for your projects.</p>
        </div>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
        />
        <button 
          onClick={handleUploadClick}
          className="btn-primary flex items-center gap-2"
        >
          <FileUp size={18} /> Upload File
        </button>
      </div>

      {/* Storage Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <HardDrive size={20} />
            </div>
            <h3 className="font-bold">Total Storage</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">{(totalUsedMB / 1024).toFixed(2)} GB of 50 GB used</span>
              <span className="text-gray-200 font-medium">{usagePercentage}%</span>
            </div>
            <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500" 
                style={{ width: `${usagePercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* File List Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-900/50 border-b border-gray-800">
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">File Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Size</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Owner</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {files.map(file => (
                <tr key={file.id} className="hover:bg-gray-800/30 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <file.icon className={file.color} size={20} />
                      <span className="text-sm font-medium text-gray-100">{file.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{file.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{file.size}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-[10px] text-white">
                         {file.owner.split(' ').map(n=>n[0]).join('')}
                       </div>
                       {file.owner}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{file.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-gray-500 hover:text-primary transition-colors" title="View"><Eye size={16} /></button>
                      <button className="p-2 text-gray-500 hover:text-emerald-400 transition-colors" title="Download"><Download size={16} /></button>
                      <button 
                        onClick={() => handleDelete(file.id)}
                        className="p-2 text-gray-500 hover:text-rose-400 transition-colors" 
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-gray-300 transition-colors"><MoreVertical size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {files.length === 0 && (
            <div className="p-12 text-center text-gray-500">
              No files uploaded yet. Click "Upload File" to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Files;
