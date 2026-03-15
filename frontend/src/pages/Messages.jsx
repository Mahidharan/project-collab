import React, { useState } from 'react';
import { Send, Paperclip, Smile, MoreVertical, Search, Phone, Video } from 'lucide-react';

const mockChats = [
  { id: 1, name: 'Project Alpha', type: 'group', lastMsg: 'I have updated the design docs.', time: '10:30 AM', unread: 3, avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=PA' },
  { id: 2, name: 'Sarah Chen', type: 'direct', lastMsg: 'The API is ready for testing.', time: 'Yesterday', unread: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 3, name: 'Michael Ross', type: 'direct', lastMsg: 'Do you have the latest assets?', time: 'Yesterday', unread: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
  { id: 4, name: 'Dev Team', type: 'group', lastMsg: 'Standup in 5 minutes.', time: 'Monday', unread: 0, avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=DT' },
];

const mockMessages = [
  { id: 1, sender: 'Sarah Chen', content: 'Hey team, I just pushed the new auth flow.', time: '10:00 AM', isMe: false, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 2, sender: 'Me', content: 'Great! I will check it out and let you know.', time: '10:05 AM', isMe: true },
  { id: 3, sender: 'Sarah Chen', content: 'Also, make sure to update your local .env file.', time: '10:06 AM', isMe: false, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 4, sender: 'Me', content: 'Got it. Already on it.', time: '10:10 AM', isMe: true },
  { id: 5, sender: 'Sarah Chen', content: 'Perfect. Thanks!', time: '10:12 AM', isMe: false, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
];

const Messages = () => {
  const [activeChat, setActiveChat] = useState(mockChats[0]);
  const [message, setMessage] = useState('');

  return (
    <div className="h-[calc(100vh-12rem)] flex bg-surfaceDark rounded-2xl border border-gray-800 overflow-hidden">
      {/* Sidebar - Chat List */}
      <div className="w-80 border-r border-gray-800 flex flex-col bg-gray-900/50">
        <div className="p-4 border-b border-gray-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary/50"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {mockChats.map(chat => (
            <button 
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`w-full p-4 flex gap-3 hover:bg-gray-800 transition-colors border-l-4 ${activeChat.id === chat.id ? 'bg-gray-800 border-primary' : 'border-transparent'}`}
            >
              <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full border border-gray-700 bg-gray-800" />
              <div className="flex-1 text-left min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-sm truncate text-gray-100">{chat.name}</h4>
                  <span className="text-[10px] text-gray-500">{chat.time}</span>
                </div>
                <p className="text-xs text-gray-400 truncate">{chat.lastMsg}</p>
              </div>
              {chat.unread > 0 && (
                <div className="mt-1 w-5 h-5 bg-primary text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {chat.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-800 flex items-center justify-between bg-gray-900/20 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <img src={activeChat.avatar} alt={activeChat.name} className="w-10 h-10 rounded-full border border-gray-700 bg-gray-800" />
            <div>
              <h3 className="font-bold text-gray-100">{activeChat.name}</h3>
              <p className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span> Online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-100 hover:bg-gray-800 rounded-lg transition-colors"><Phone size={18} /></button>
            <button className="p-2 text-gray-400 hover:text-gray-100 hover:bg-gray-800 rounded-lg transition-colors"><Video size={18} /></button>
            <button className="p-2 text-gray-400 hover:text-gray-100 hover:bg-gray-800 rounded-lg transition-colors"><MoreVertical size={18} /></button>
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]">
          {mockMessages.map(msg => (
            <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
              <div className={`flex gap-3 max-w-[70%] ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                {!msg.isMe && <img src={msg.avatar} alt={msg.sender} className="w-8 h-8 rounded-full self-end border border-gray-700 bg-gray-800" />}
                <div className="flex flex-col">
                  {!msg.isMe && <span className="text-[10px] text-gray-500 mb-1 ml-1">{msg.sender}</span>}
                  <div className={`p-3 rounded-2xl text-sm ${msg.isMe ? 'bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20' : 'bg-gray-800 text-gray-100 rounded-tl-none border border-gray-700'}`}>
                    {msg.content}
                  </div>
                  <span className={`text-[9px] text-gray-500 mt-1 ${msg.isMe ? 'text-right mr-1' : 'ml-1'}`}>{msg.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-gray-800 bg-gray-900/40">
          <form className="flex items-center gap-3" onSubmit={(e) => e.preventDefault()}>
            <button type="button" className="p-2 text-gray-400 hover:text-primary transition-colors"><Paperclip size={20} /></button>
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..." 
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50"
              />
              <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-amber-400 transition-colors">
                <Smile size={20} />
              </button>
            </div>
            <button type="submit" className="p-3 bg-primary text-white rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Messages;
