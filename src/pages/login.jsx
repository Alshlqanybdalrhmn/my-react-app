import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Users } from 'lucide-react';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 600);
  };

  return (
    <div className="auth-wrapper">
      <div className="text-center w-100">
        {/* Logo - الشعار العلوي */}
        <div className="mb-4 d-flex align-items-center justify-content-center gap-2" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
            <div className="bg-primary text-white p-2 rounded-3 shadow-sm d-flex align-items-center">
                <Users size={24} />
            </div>
            <h2 className="fw-bold m-0 text-primary">SkillSwap</h2>
        </div>

        <div className="auth-card mx-auto text-start shadow-sm">
          {/* Tabs - التبويبات التي كانت مفقودة */}
          <div className="auth-tabs mb-4">
            <button className="auth-tab active border-0">Login</button>
            <button 
              className="auth-tab text-secondary border-0 bg-transparent" 
              onClick={() => navigate('/register')}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleLogin}>
            {/* Email Field */}
            <div className="mb-3">
              <label className="form-label small fw-bold">Email Address</label>
              <div className="input-group-custom">
                <Mail className="input-icon" size={18} />
                <input type="email" className="input-custom" placeholder="you@example.com" required />
              </div>
            </div>

            {/* Password Field */}
            <div className="mb-3">
              <label className="form-label small fw-bold">Password</label>
              <div className="input-group-custom">
                <Lock className="input-icon" size={18} />
                <input type="password" className="input-custom" placeholder="••••••••" required />
              </div>
            </div>

            {/* Remember Me & Forgot Password - الإضافة الجديدة */}
            <div className="d-flex justify-content-between align-items-center mb-4 px-1">
              <div className="form-check d-flex align-items-center gap-2 p-0">
                <input 
                  type="checkbox" 
                  className="form-check-input shadow-none cursor-pointer" 
                  id="rememberMe" 
                  style={{ width: '16px', height: '16px', margin: 0 }}
                />
                <label className="form-check-label small fw-medium text-muted cursor-pointer" htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              <a href="#" className="small text-primary text-decoration-none fw-medium" onClick={(e) => e.preventDefault()}>
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button type="submit" className="btn-auth-submit w-100" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
