import React from 'react';

const Skills = () => {
  const skillsList = [
    { name: "HTML/CSS", level: "90%" },
    { name: "React JS", level: "75%" },
    { name: "JavaScript", level: "80%" },
    { name: "Python/CS", level: "70%" }
  ];

  return (
    <div className="page-container">
      <h1>Technical <span>Skills</span></h1>
      <div className="skills-wrapper" style={{ marginTop: '40px', maxWidth: '700px' }}>
        {skillsList.map((skill, index) => (
          <div key={index} className="skill-box" style={{ marginBottom: '25px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>{skill.name}</span>
              <span style={{ color: '#00d2ff' }}>{skill.level}</span>
            </div>
            <div className="bar-container">
              <div className="bar-fill" style={{ width: skill.level }}></div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .bar-container {
          width: 100%;
          height: 10px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          overflow: hidden;
        }
        .bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #00d2ff, #9d50bb);
          border-radius: 10px;
          animation: load 1.5s ease-out;
        }
        @keyframes load {
          from { width: 0; }
        }
      `}</style>
    </div>
  );
};

export default Skills;