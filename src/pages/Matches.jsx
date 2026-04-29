import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Star, MessageSquare, User } from 'lucide-react';
import './Matches.css';

const Matches = () => {
  const navigate = useNavigate();

  // بيانات المستخدمين كما تظهر في الصورة
  const users = [
    { id: 1, name: 'Sarah Johnson', match: '95%', rating: '4.9', bio: 'Language teacher and photographer looking to learn web development', offers: ['Spanish', 'Photography', 'Guitar'], wants: ['Web Dev', 'UI/UX Design'], color: '#2563eb', initials: 'SJ' },
    { id: 2, name: 'Mike Chen', match: '88%', rating: '4.7', bio: 'Marketing professional interested in expanding tech skills', offers: ['Public Speaking', 'Marketing', 'Business Strategy'], wants: ['JavaScript', 'UI/UX Design', 'Mobile Dev'], color: '#4f46e5', initials: 'MC' },
    { id: 3, name: 'Emma Williams', match: '85%', rating: '4.8', bio: 'Creative professional eager to learn programming', offers: ['Photography', 'Video Editing', 'Graphic Design'], wants: ['Web Dev', 'Python'], color: '#db2777', initials: 'EW' },
    { id: 4, name: 'David Brown', match: '75%', rating: '4.6', bio: 'Data scientist looking to improve soft skills', offers: ['Machine Learning', 'Python', 'Data Science'], wants: ['Public Speaking', 'Business Strategy'], color: '#0d9488', initials: 'DB' },
    { id: 5, name: 'Lisa Anderson', match: '70%', rating: '4.9', bio: 'Music teacher interested in creative design', offers: ['French Language', 'Music', 'Music Theory'], wants: ['Graphic Design', 'Photography'], color: '#2563eb', initials: 'LA' }
  ];

  return (
    <div className="matches-page py-5 bg-light min-vh-100">
      <div className="container" style={{ maxWidth: '1000px' }}>
        <h2 className="fw-bold mb-1">Find Skill Matches</h2>
        <p className="text-muted mb-4 small">Discover users who can teach you new skills</p>

        {/* شريط البحث */}
        <div className="row g-2 mb-5">
          <div className="col-md-8 position-relative">
            <Search className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={18} />
            <input type="text" className="form-control ps-5 py-2 border-0 shadow-sm" placeholder="Search by name or skill..." />
          </div>
          <div className="col-md-4">
            <select className="form-select py-2 border-0 shadow-sm text-muted">
              <option>Filter by skill...</option>
            </select>
          </div>
        </div>

        {/* قائمة النتائج */}
        {users.map(user => (
          <div key={user.id} className="match-card-horizontal shadow-sm bg-white p-4 rounded-4 mb-3 border">
            <div className="row align-items-start">
              {/* الصورة الرمزية */}
              <div className="col-auto">
                <div className="avatar-circle" style={{ backgroundColor: user.color, width: '50px', height: '50px', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {user.initials}
                </div>
              </div>

              {/* المعلومات الأساسية */}
              <div className="col">
                <div className="d-flex align-items-center gap-2 mb-1">
                  <h5 className="fw-bold m-0">{user.name}</h5>
                  <span className="badge bg-success-subtle text-success border border-success-subtle px-2">{user.match} Match</span>
                </div>
                
                <div className="d-flex align-items-center gap-1 text-warning small mb-2">
                  <Star size={14} fill="currentColor" />
                  <span className="fw-bold">{user.rating}</span>
                  <span className="text-muted">(12 reviews)</span>
                </div>

                <p className="text-muted small mb-3">{user.bio}</p>

                {/* المهارات */}
                <div className="mb-2">
                  <span className="small text-muted me-2">Offers:</span>
                  {user.offers.map(skill => (
                    <span key={skill} className="skill-tag-mini offers me-1">{skill}</span>
                  ))}
                </div>
                <div>
                  <span className="small text-muted me-2">Wants:</span>
                  {user.wants.map(skill => (
                    <span key={skill} className="skill-tag-mini wants me-1">{skill}</span>
                  ))}
                </div>
              </div>

              {/* الأزرار الجانبية */}
              <div className="col-md-3 text-end d-flex flex-column gap-2">
                <button 
                  className="btn btn-outline-dark btn-sm fw-bold border-secondary" 
                  onClick={() => navigate('/profile')}
                >
                  View Profile
                </button>
                <button className="btn btn-dark btn-sm fw-bold py-2">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Matches;
