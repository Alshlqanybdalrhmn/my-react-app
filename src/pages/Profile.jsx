import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, MessageSquare, UserCircle, Settings, Star, MessageCircle, Calendar } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();

  const reviews = [
    { id: 1, name: 'Mike Chen', rating: 5, date: 'April 15, 2026', text: 'Excellent teacher! Sarah made photography concepts easy to understand.', initials: 'MC', color: '#2563eb' },
    { id: 2, name: 'Emily Davis', rating: 5, date: 'April 10, 2026', text: 'Very patient and knowledgeable. Learned so much.', initials: 'ED', color: '#db2777' }
  ];

  return (
    <div className="profile-page">
      <div className="container py-5">
        <div className="profile-header-card shadow-sm mb-4">
          <div className="row align-items-center">
            <div className="col-md-2 text-center text-md-start">
              <div className="avatar-xl mx-auto mx-md-0 mb-3 mb-md-0">SJ</div>
            </div>
            <div className="col-md-7 text-center text-md-start">
              <h3 className="fw-bold mb-1">Sarah Johnson</h3>
              <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-3 text-muted small mb-3">
                <span className="text-warning d-flex align-items-center gap-1">
                  <Star size={14} fill="currentColor" /> 4.9 (23 reviews)
                </span>
                <span className="d-flex align-items-center gap-1">
                  <Calendar size={14} /> Joined Jan 2025
                </span>
              </div>
              <p className="text-muted small">Professional photographer looking to exchange skills.</p>
            </div>
            <div className="col-md-3 text-md-end text-center mt-3 mt-md-0">
              <button className="btn btn-primary d-flex align-items-center gap-2 ms-auto">
                <MessageCircle size={18} /> Message
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-4 shadow-sm border">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold m-0">Reviews & Feedback</h5>
            {/* التعديل هنا: الزر ينقلك لصفحة التقييم */}
            <button 
              className="btn btn-outline-primary btn-sm px-3 fw-bold" 
              onClick={() => navigate('/rate')}
            >
              Leave Review
            </button>
          </div>
          
          {reviews.map(rev => (
            <div key={rev.id} className="review-item border-bottom py-3">
              <div className="d-flex justify-content-between mb-2">
                <div className="d-flex align-items-center gap-3">
                  <div className="avatar-sm rounded-circle p-2 text-white d-flex align-items-center justify-content-center" style={{backgroundColor: rev.color, width:'35px', height:'35px'}}>{rev.initials}</div>
                  <div>
                    <div className="fw-bold small">{rev.name}</div>
                    <div className="text-warning d-flex gap-1">
                      {[...Array(rev.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                  </div>
                </div>
                <div className="text-muted small">{rev.date}</div>
              </div>
              <p className="text-muted small mb-0 ms-5">{rev.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
