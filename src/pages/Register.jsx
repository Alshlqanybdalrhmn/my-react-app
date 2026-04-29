import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Users } from 'lucide-react';
import './Login.css'; // نستخدم نفس ملف التصميم لتوحيد الشكل

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/complete-profile');
  };

  return (
    <div className="auth-wrapper">
      <div className="text-center w-100">
        <div className="mb-4 d-flex align-items-center justify-content-center gap-2">
            <div className="bg-primary text-white p-2 rounded-3 fw-bold shadow-sm d-flex align-items-center">
                <Users size={24} />
            </div>
            <h2 className="fw-bold m-0 text-primary">SkillSwap</h2>
        </div>
        <p className="text-muted mb-4 fw-medium">Start your skill-sharing journey</p>

        <div className="auth-card mx-auto text-start">
          <div className="auth-tabs">
            <button className="auth-tab text-secondary" onClick={() => navigate('/login')}>Login</button>
            <button className="auth-tab active">Register</button>
          </div>

          <form onSubmit={handleRegister}>
            <div className="mb-3">
              <label className="form-label small fw-bold">Full Name</label>
              <div className="input-group-custom">
                <User className="input-icon" size={18} />
                <input type="text" className="input-custom" placeholder="John Doe" required />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-bold">Email Address</label>
              <div className="input-group-custom">
                <Mail className="input-icon" size={18} />
                <input type="email" className="input-custom" placeholder="you@example.com" required />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label small fw-bold">Create Password</label>
              <div className="input-group-custom">
                <Lock className="input-icon" size={18} />
                <input type="password" className="input-custom" placeholder="••••••••" required />
              </div>
            </div>

            <button type="submit" className="btn-auth-submit shadow-sm">
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
