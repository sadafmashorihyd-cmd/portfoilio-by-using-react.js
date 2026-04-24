import React from 'react';

const About = () => {
  return (
    <div className="page-container">
      <h1>About <span>Me</span></h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', marginTop: '40px' }}>
        
        <div className="about-text">
          <h2 style={{ color: '#00d2ff', marginBottom: '15px' }}>Who am I?</h2>
          <p style={{ color: '#ccc', lineHeight: '1.8' }}>
            Main 11th Class (Sindh Board) ki student hoon aur mera field Computer Science hai. 
            Mera shoq coding aur psychology mein hai, aur main as a psychologist bhi kaam karna chahti hoon. 
            Science aur technology ki duniya mein naye tajurbay karna meri passion hai.
          </p>
        </div>

        <div className="about-info">
          <div className="info-item"><strong>Name:</strong> Sadaf</div>
          <div className="info-item"><strong>Field:</strong> Computer Science</div>
          <div className="info-item"><strong>Interest:</strong> Web Dev, Science, Psychology</div>
          <div className="info-item"><strong>Goal:</strong> Topper in 11th Class</div>
        </div>
      </div>

      <style jsx>{`
        .info-item {
          background: rgba(255, 255, 255, 0.05);
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 10px;
          border-left: 4px solid #9d50bb;
        }
        .info-item strong { color: #00d2ff; margin-right: 10px; }
      `}</style>
    </div>
  );
};

export default About;