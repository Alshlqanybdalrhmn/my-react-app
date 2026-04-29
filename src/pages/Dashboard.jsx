import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  Star, 
  Search, 
  UserCircle, 
  ArrowUpRight 
} from 'lucide-react'; 
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  // بيانات الإحصائيات العلويّة
  const stats = [
    { label: 'Skills Offered', value: '5', icon: <TrendingUp size={20} />, color: 'text-primary' },
    { label: 'Active Matches', value: '12', icon: <Users size={20} />, color: 'text-success' },
    { label: 'Messages', value: '8', icon: <MessageSquare size={20} />, color: 'text-info' },
    { label: 'Average Rating', value: '4.8', icon: <Star size={20} />, color: 'text-warning' }
  ];

  // بيانات المختصر للماتشيز الأخيرة
  const recentMatches = [
    { name: 'Sarah Johnson', skill: 'Photography', match: '95%', color: '#2563eb', initials: 'SJ' },
    { name: 'Mike Chen', skill: 'Public Speaking', match: '88%', color: '#7c3aed', initials: 'MC' },
    { name: 'Emily Davis', skill: 'Data Analysis', match: '82%', color: '#db2777', initials: 'ED' }
  ];

  return (
    <div className="dashboard-container py-5">
      <div className="container">
        {/* الترحيب */}
        <header className="mb-5">
          <h2 className="fw-bold mb-1">Welcome back, Alex!</h2>
          <p className="text-muted">Ready to exchange some skills today?</p>
        </header>

        {/* كروت الإحصائيات */}
        <div className="row g-4 mb-5">
          {stats.map((stat, idx) => (
            <div key={idx} className="col-md-3">
              <div className="stat-card shadow-sm border-0 bg-white p-4 rounded-4">
                <div className="d-flex justify-content-between text-muted small mb-2">
                  <span className="fw-semibold">{stat.label}</span>
                  <span className={stat.color}>{stat.icon}</span>
                </div>
                <h3 className="fw-bold m-0">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-4">
          {/* قسم Recent Matches */}
          <div className="col-md-7">
            <div className="bg-white p-4 rounded-4 shadow-sm border h-100">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold m-0">Recent Matches</h5>
                {/* زر View All الذي ينقلك لصفحة Find Skill Matches */}
                <button 
                  onClick={() => navigate('/matches')} 
                  className="btn btn-link text-primary text-decoration-none small fw-bold p-0"
                >
                  View All
                </button>
              </div>
              
              {recentMatches.map((item, index) => (
                <div 
                  key={index} 
                  className="match-item d-flex align-items-center mb-3 p-2 rounded" 
                  style={{cursor: 'pointer'}} 
                  onClick={() => navigate('/profile')}
                >
                  <div className="avatar-circle me-3" style={{ backgroundColor: item.color, width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', borderRadius: '50%', fontWeight: 'bold', fontSize: '0.8rem' }}>
                    {item.initials}
                  </div>
                  <div>
                    <div className="fw-bold small">{item.name}</div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>{item.skill}</div>
                  </div>
                  <div className="ms-auto text-end">
                    <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill" style={{ fontSize: '0.7rem' }}>
                      {item.match} Match
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* قسم Quick Actions */}
          <div className="col-md-5">
            <div className="bg-white p-4 rounded-4 shadow-sm border h-100">
              <h5 className="fw-bold mb-4">Quick Actions</h5>
              
              {/* كرت البحث عن مهارات */}
              <div 
                className="action-card mb-3 d-flex align-items-center gap-3 p-3 border rounded-3" 
                style={{cursor: 'pointer'}} 
                onClick={() => navigate('/matches')}
              >
                <div className="p-2 bg-primary-subtle rounded text-primary d-flex align-items-center justify-content-center">
                  <Search size={20} />
                </div>
                <div className="flex-grow-1">
                  <div className="fw-bold small">Find New Matches</div>
                  <div className="text-muted small" style={{fontSize: '0.75rem'}}>Discover people for skill exchange</div>
                </div>
                <ArrowUpRight size={16} className="text-muted" />
              </div>

              {/* كرت الرسائل */}
              <div className="action-card mb-3 d-flex align-items-center gap-3 p-3 border rounded-3" style={{cursor: 'pointer'}}>
                <div className="p-2 bg-info-subtle rounded text-info d-flex align-items-center justify-content-center">
                  <MessageSquare size={20} />
                </div>
                <div className="flex-grow-1">
                  <div className="fw-bold small">View Messages</div>
                  <div className="text-muted small" style={{fontSize: '0.75rem'}}>Continue your chats</div>
                </div>
                <ArrowUpRight size={16} className="text-muted" />
              </div>

              {/* كرت البروفايل */}
              <div 
                className="action-card d-flex align-items-center gap-3 p-3 border rounded-3" 
                style={{cursor: 'pointer'}} 
                onClick={() => navigate('/profile')}
              >
                <div className="p-2 bg-warning-subtle rounded text-warning d-flex align-items-center justify-content-center">
                  <UserCircle size={20} />
                </div>
                <div className="flex-grow-1">
                  <div className="fw-bold small">Update Profile</div>
                  <div className="text-muted small" style={{fontSize: '0.75rem'}}>Manage your skills and bio</div>
                </div>
                <ArrowUpRight size={16} className="text-muted" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
