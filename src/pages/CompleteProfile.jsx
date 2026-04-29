import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. استيراد أداة التنقل
import './CompleteProfile.css';

const CompleteProfile = () => {
  const navigate = useNavigate(); // 2. تعريف دالة التنقل

  const handleComplete = (e) => {
    e.preventDefault();
    // هنا مستقبلاً سنقوم بحفظ البيانات في قاعدة البيانات
    navigate('/dashboard'); // 3. الانتقال للداشبورد عند الضغط على الزر
  };

  return (
    <div className="profile-container text-center">
      <h2 className="fw-bold mb-1">Complete Your Profile</h2>
      <p className="text-muted mb-4">Tell us about yourself and your skills</p>

      <div className="profile-card text-start">
        {/* قسم رفع الصورة */}
        <div className="text-center mb-4">
          <div className="upload-circle">📤</div>
          <button className="btn-upload">Upload Photo</button>
        </div>

        <form onSubmit={handleComplete}>
          <div className="mb-3">
            <label className="form-label fw-bold small">Display Name</label>
            <input type="text" className="form-control" placeholder="How should others see you?" required />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold small">Bio</label>
            <textarea className="form-control" rows="4" placeholder="Tell us about yourself..." required></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold small">Skills You Can Teach</label>
            <div className="d-flex gap-2">
              <input type="text" className="form-control" placeholder="e.g., Web Development" />
              <button type="button" className="add-btn">+</button>
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold small">Skills You Want to Learn</label>
            <div className="d-flex gap-2">
              <input type="text" className="form-control" placeholder="e.g., Photography" />
              <button type="button" className="add-btn">+</button>
            </div>
          </div>

          {/* الزر الذي سينقلك للداشبورد */}
          <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">
            Complete Setup
          </button>
        </form>
      </div>
    </div>
  );
};

export default CompleteProfile;
