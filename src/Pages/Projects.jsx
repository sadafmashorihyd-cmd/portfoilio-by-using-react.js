import React from 'react';

const Projects = () => {
  const myProjects = [
    { title: "Photography Portfolio", desc: "A visual treat for photography lovers.", link: "#" },
    { title: "Medical Database", desc: "JS based anatomical terms database.", link: "#" },
    { title: "Scientific Calculator", desc: "Advanced math operations tool.", link: "#" }
  ];

  return (
    <div className="page-container">
      <h1>My <span>Projects</span></h1>
      <div className="project-grid">
        {myProjects.map((p, index) => (
          <div key={index} className="project-card">
            <div className="card-icon">🚀</div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a href={p.link} className="card-btn">Live Demo</a>
          </div>
        ))}
      </div>

      <style jsx>{`
        .project-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
          margin-top: 40px;
        }
        .project-card {
          background: rgba(255, 255, 255, 0.05);
          padding: 30px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: 0.4s ease;
          text-align: center;
        }
        .project-card:hover {
          transform: translateY(-10px);
          background: rgba(0, 210, 255, 0.05);
          border-color: #00d2ff;
        }
        .card-icon { font-size: 40px; margin-bottom: 15px; }
        .project-card h3 { color: #00d2ff; margin-bottom: 10px; }
        .project-card p { color: #ccc; font-size: 14px; margin-bottom: 20px; }
        .card-btn {
          text-decoration: none;
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          border: 1px solid #9d50bb;
          padding: 8px 20px;
          border-radius: 20px;
        }
      `}</style>
    </div>
  );
};

export default Projects;