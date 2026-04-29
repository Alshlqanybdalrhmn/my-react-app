import React from 'react';
import { Search, Send, User } from 'lucide-react';
import './Messages.css';

const Messages = () => {
  const conversations = [
    { id: 1, name: 'Sarah Johnson', lastMsg: 'That sounds great! When...', time: '2 min ago', active: true, unread: 2, initials: 'SJ' },
    { id: 2, name: 'Mike Chen', lastMsg: 'Thanks for the UI/UX tips!', time: '1 hour ago', initials: 'MC' },
    { id: 3, name: 'Emma Williams', lastMsg: 'Looking forward to...', time: '3 hours ago', unread: 1, initials: 'EW' },
    { id: 4, name: 'David Brown', lastMsg: 'The Python tutorial was...', time: 'Yesterday', initials: 'DB' }
  ];

  return (
    <div className="messages-page p-4">
      <div className="container-fluid h-100">
        <h2 className="fw-bold mb-4">Messages</h2>
        
        <div className="messages-card d-flex shadow-sm">
          {/* قائمة المحادثات (يسار) */}
          <div className="col-md-4 conv-list p-3">
            <h6 className="fw-bold mb-3">Conversations</h6>
            <div className="position-relative mb-4">
              <Search className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={16} />
              <input type="text" className="form-control ps-5 bg-light border-0" placeholder="Search messages..." />
            </div>
            
            {conversations.map(conv => (
              <div key={conv.id} className={`conv-item d-flex align-items-center mb-2 ${conv.active ? 'active' : ''}`}>
                <div className="avatar-circle me-3 bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style={{width:'40px', height:'40px', borderRadius:'50%'}}>{conv.initials}</div>
                <div className="flex-grow-1 overflow-hidden">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-bold small">{conv.name}</span>
                    <span className="text-muted" style={{fontSize: '0.7rem'}}>{conv.time}</span>
                  </div>
                  <div className="text-muted small text-truncate">{conv.lastMsg}</div>
                </div>
                {conv.unread && <span className="badge rounded-pill bg-primary ms-2" style={{fontSize:'0.6rem'}}>{conv.unread}</span>}
              </div>
            ))}
          </div>

          {/* منطقة الشات (يمين) */}
          <div className="col-md-8 d-flex flex-column">
            {/* Header */}
            <div className="p-3 border-bottom d-flex align-items-center gap-3">
               <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{width:'40px', height:'40px'}}>SJ</div>
               <div>
                  <div className="fw-bold">Sarah Johnson</div>
                  <div className="text-success small d-flex align-items-center gap-1">● <span className="text-muted">Online</span></div>
               </div>
            </div>

            {/* Messages Body */}
            <div className="flex-grow-1 p-4 overflow-y-auto bg-white d-flex flex-column gap-4">
               <div className="chat-bubble bubble-other align-self-start">
                  Hi! I saw you want to learn Spanish. I can help you with that!
                  <div className="text-muted mt-1" style={{fontSize:'0.7rem'}}>10:30 AM</div>
               </div>
               <div className="chat-bubble bubble-me align-self-end">
                  That would be amazing! I've been wanting to learn for a while.
                  <div className="text-white-50 mt-1" style={{fontSize:'0.7rem'}}>10:32 AM</div>
               </div>
               <div className="chat-bubble bubble-other align-self-start">
                  Great! I can teach you Spanish, and I'd love to learn web development from you.
                  <div className="text-muted mt-1" style={{fontSize:'0.7rem'}}>10:35 AM</div>
               </div>
               <div className="chat-bubble bubble-me align-self-end">
                  Perfect! I'm happy to teach web development. Should we set up a schedule?
                  <div className="text-white-50 mt-1" style={{fontSize:'0.7rem'}}>10:38 AM</div>
               </div>
            </div>

            {/* Input Footer */}
            <div className="chat-input-container">
              <div className="input-group">
                <input type="text" className="form-control border-0 bg-white" placeholder="Type your message..." />
                <button className="btn btn-dark px-4 d-flex align-items-center gap-2">
                   <Send size={18} /> Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
