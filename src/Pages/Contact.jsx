import React from 'react';

const Contact = () => {
  return (
    <div className="page-container">
      <h1>Contact <span>Me</span></h1>
      <div className="contact-wrapper">
        <div className="contact-form">
          <input type="text" placeholder="Full Name" className="c-input" />
          <input type="email" placeholder="Email Address" className="c-input" />
          <textarea placeholder="Your Message" className="c-input" style={{ height: '120px' }}></textarea>
          <button className="c-btn">Send Message</button>
        </div>
      </div>

      <style jsx>{`
        .contact-wrapper { margin-top: 40px; max-width: 500px; }
        .c-input {
          width: 100%; padding: 15px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px; color: white;
          margin-bottom: 15px; outline: none;
        }
        .c-input:focus { border-color: #00d2ff; }
        .c-btn {
          width: 100%; padding: 15px;
          background: linear-gradient(90deg, #00d2ff, #9d50bb);
          border: none; color: white; font-weight: bold;
          border-radius: 10px; cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default Contact;