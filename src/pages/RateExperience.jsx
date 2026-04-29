import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import './RateExperience.css';

const RateExperience = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0); // حالة لتخزين التقييم (النجوم)

  return (
    <div className="rate-container py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-1">Rate Your Experience</h2>
        <p className="text-muted mb-4">Share your feedback about Sarah Johnson</p>

        <div className="rate-card text-center shadow-sm">
          {/* Avatar & Info */}
          <div className="avatar-blue">SJ</div>
          <h5 className="fw-bold mb-0">Sarah Johnson</h5>
          <p className="text-muted small mb-4">Photography Teacher</p>

          <p className="fw-bold small mb-2">How would you rate your skill exchange experience?</p>
          
          {/* Star Rating Section */}
          <div className="d-flex justify-content-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={40}
                className={`star-rating ${rating >= star ? 'active' : ''}`}
                onClick={() => setRating(star)}
                fill={rating >= star ? "currentColor" : "none"}
              />
            ))}
          </div>

          {/* Feedback Form */}
          <div className="text-start mb-4">
            <label className="fw-bold small mb-2">Your Feedback (Optional)</label>
            <textarea 
              className="form-control feedback-area" 
              rows="5" 
              placeholder="Share your experience with this skill exchange. What did you learn? How was the teaching style?"
            ></textarea>
          </div>

          {/* Buttons Row */}
          <div className="row g-3">
            <div className="col-6">
              <button onClick={() => navigate(-1)} className="btn-cancel w-100">Cancel</button>
            </div>
            <div className="col-6">
              <button 
                onClick={() => navigate('/profile')} 
                className="btn-submit-review w-100"
                style={{ backgroundColor: rating > 0 ? '#2563eb' : '#93c5fd' }} // يتغير اللون عند اختيار تقييم
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
        
        <p className="small text-muted mt-4">
          Your feedback helps build a trustworthy learning community
        </p>
      </div>
    </div>
  );
};

export default RateExperience;
