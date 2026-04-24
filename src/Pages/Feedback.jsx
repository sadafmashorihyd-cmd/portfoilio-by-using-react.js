import React from 'react';

const Feedback = () => {
  return (
    <div className="page-container">
      <h1>User <span>Feedback</span></h1>
      <div className="feedback-box">
        <textarea placeholder="Write your feedback here..." className="fb-input"></textarea>
        <button className="fb-btn">Submit Feedback</button>
      </div>

      <style jsx>{`
        .feedback-box { margin-top: 40px; max-width: 600px; }
        .fb-input {
          width: 100%; height: 150px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 15px;
          color: white; padding: 20px;
          font-size: 16px; outline: none; margin-bottom: 20px;
        }
        .fb-btn {
          padding: 12px 40px; background: #9d50bb;
          border: none; color: white; border-radius: 50px;
          font-weight: bold; cursor: pointer; transition: 0.3s;
        }
        .fb-btn:hover { background: #00d2ff; color: #000; }
      `}</style>
    </div>
  );
};

export default Feedback;