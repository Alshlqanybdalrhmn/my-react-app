import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Users, 
  LayoutDashboard, 
  MessageCircle, 
  UserCircle, 
  LogOut 
} from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ تعريف الدالة التي كانت تسبب الخطأ
  const getBtnStyle = (path) => {
    const isActive = location.pathname === path;
    return {
      color: isActive ? '#2563eb' : '#64748b',
      fontWeight: isActive ? '600' : '500',
      fontSize: '0.9rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      border: 'none',
      background: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    };
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom py-2 px-4 sticky-top shadow-sm">
      <div className="container-fluid d-flex align-items-center">
        
        {/* الجزء الأيسر: اللوجو */}
        <div 
          className="d-flex align-items-center gap-2 me-auto" 
          onClick={() => navigate('/dashboard')} 
          style={{ cursor: 'pointer' }}
        >
          <div className="bg-primary text-white p-2 rounded-3 shadow-sm">
            <Users size={22} />
          </div>
          <span className="fw-bold fs-5 text-dark" style={{ letterSpacing: '-0.5px' }}>
            SkillSwap
          </span>
        </div>

        {/* الجزء الأوسط: روابط التنقل (استخدام getBtnStyle) */}
        <div className="d-none d-md-flex align-items-center gap-4">
          <button onClick={() => navigate('/dashboard')} style={getBtnStyle('/dashboard')}>
            <LayoutDashboard size={18} /> Dashboard
          </button>

          <button onClick={() => navigate('/matches')} style={getBtnStyle('/matches')}>
            <Users size={18} /> Find Matches
          </button>

          <button onClick={() => navigate('/messages')} style={getBtnStyle('/messages')}>
            <MessageCircle size={18} /> Messages
          </button>

          <button onClick={() => navigate('/profile')} style={getBtnStyle('/profile')}>
            <UserCircle size={18} /> Profile
          </button>
        </div>

        {/* الجزء الأيمن: زر Logout */}
        <div className="ms-auto">
          <button 
            onClick={() => navigate('/')} 
            className="btn btn-outline-secondary d-flex align-items-center gap-2 px-3 py-1 border rounded-3 text-dark fw-medium shadow-sm transition-all"
            style={{ fontSize: '0.85rem' }}
          >
            <LogOut size={16} /> Logout
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
