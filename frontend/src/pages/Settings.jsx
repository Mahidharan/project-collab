import React from 'react';
import { User, Lock, Bell, Globe, Palette, ShieldCheck, Save } from 'lucide-react';

const SettingsOption = ({ icon: Icon, title, description, badge }) => (
  <div className="flex items-center justify-between p-4 bg-gray-900/40 rounded-xl border border-gray-800 hover:bg-gray-800/40 transition-colors cursor-pointer group">
    <div className="flex items-center gap-4">
      <div className="p-2 rounded-lg bg-gray-800 text-gray-400 group-hover:text-primary transition-colors">
        <Icon size={20} />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <h4 className="font-bold text-gray-200">{title}</h4>
          {badge && <span className="bg-primary/20 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">{badge}</span>}
        </div>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
    </div>
    <div className="w-8 h-8 rounded-full flex items-center justify-center text-gray-600 group-hover:text-gray-300">
      <Save size={16} />
    </div>
  </div>
);

const Settings = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-gray-400 mt-1">Configure your personal preferences and account security.</p>
      </div>

      {/* Profile Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <User size={18} />
          <h2 className="text-lg font-bold uppercase tracking-widest text-xs">Profile Settings</h2>
        </div>
        <div className="card p-8">
          <div className="flex flex-col md:flex-row gap-8 items-center border-b border-gray-800 pb-8 mb-8">
            <div className="relative">
              <img 
                src="https://api.dicebear.com/7.x/initials/svg?seed=user" 
                alt="Profile" 
                className="w-24 h-24 rounded-full border-2 border-primary" 
              />
              <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full border-2 border-bgDark">
                <Palette size={14} />
              </button>
            </div>
            <div className="flex-1 space-y-4 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Full Name</label>
                  <input type="text" className="input-field" defaultValue="John Doe" />
                </div>
                <div>
                  <label className="label-text">Email Address</label>
                  <input type="email" className="input-field" defaultValue="john@example.com" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <button className="btn-primary">Save Profile Changes</button>
          </div>
        </div>
      </section>

      {/* Preferences Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <Palette size={18} />
          <h2 className="text-lg font-bold uppercase tracking-widest text-xs">Preferences</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SettingsOption icon={Lock} title="Security" description="Password, 2FA, and sessions" badge="Critical" />
          <SettingsOption icon={Bell} title="Notifications" description="Email and push preferences" />
          <SettingsOption icon={Globe} title="Language & Region" description="Manage your locale settings" />
          <SettingsOption icon={ShieldCheck} title="Privacy" description="Who can see your profile" />
        </div>
      </section>
      
      {/* Danger Zone */}
      <section className="pt-8 border-t border-gray-800">
        <h2 className="text-rose-500 font-bold mb-4 uppercase tracking-widest text-xs">Danger Zone</h2>
        <div className="card border-rose-500/20 bg-rose-500/5 p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h4 className="font-bold text-gray-100">Delete Account</h4>
            <p className="text-xs text-gray-500">Permanently remove your account and all associated data.</p>
          </div>
          <button className="px-4 py-2 border border-rose-500/30 text-rose-500 hover:bg-rose-500 hover:text-white rounded-lg transition-all text-sm font-bold">
            Delete Forever
          </button>
        </div>
      </section>
    </div>
  );
};

export default Settings;
