import React from 'react';
// Check this path: is your image named 'me.png' in the assets folder?
import myProfileImg from '../assets/me.png'; 

const Home = () => {
  return (
    <div className="page-container hero-wrapper">
      
      {/* --- Left Side: Text Content --- */}
      <div className="hero-content">
        <h3 className="hero-welcome">HELLO, WELCOME!</h3>
        <h1 className="hero-title">I'm <span>Sadaf</span></h1>
        <h2 className="hero-subtitle">Creative Web Developer & Future Scientist</h2>
        <p className="hero-desc">
          My mission is to merge technology and science to create something extraordinary. 
          I build modern web applications that are fast, efficient, and visually stunning.
        </p>
        <div className="hero-btns">
          <button className="main-btn">Download CV</button>
          <button className="outline-btn">My Projects</button>
        </div>
      </div>

      {/* --- Right Side: Image Content (THIS PART) --- */}
      <div className="hero-image-container">
        <div className="image-frame">
           <img 
            src={myProfileImg} 
            alt="Sadaf's Profile" 
            className="hero-image"
          />
        </div>
      </div>

      {/* --- CSS Section --- */}
      <style jsx>{`
        .hero-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 90vh;
          padding: 0 10%;
          gap: 20px;
        }

        .hero-content {
          flex: 1;
          text-align: left; /* English alignment fixed to left */
        }

        .hero-welcome { 
          color: #00d2ff; 
          letter-spacing: 2px; 
          margin-bottom: 10px; 
          font-weight: 600; 
          font-size: 1.1rem; 
        }

        .hero-title { font-size: 3.5rem; margin-bottom: 10px; }
        
        .hero-subtitle { 
          font-size: 1.8rem; 
          margin: 15px 0; 
          color: #eee; 
          font-weight: 500;
        }

        .hero-desc { 
          max-width: 550px; 
          color: #bbb; 
          line-height: 1.6; 
          margin-bottom: 35px; 
          font-size: 1.05rem; 
        }
        
        .hero-btns {
          display: flex;
          gap: 15px;
        }

        .main-btn {
          padding: 12px 35px;
          background: linear-gradient(90deg, #00d2ff, #9d50bb);
          border: none; color: white; font-weight: 600;
          border-radius: 50px; cursor: pointer;
          transition: 0.3s;
        }

        .outline-btn {
          padding: 12px 35px; background: transparent;
          border: 2px solid #00d2ff; color: #00d2ff;
          font-weight: 600; border-radius: 50px; cursor: pointer;
          transition: 0.3s;
        }

        .main-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,210,255,0.3); }
        .outline-btn:hover { background: #00d2ff; color: #000; transform: translateY(-3px); }

        .hero-image-container {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .image-frame {
          width: 350px;
          height: 350px;
          border-radius: 50%;
          padding: 10px;
          background: linear-gradient(45deg, #00d2ff, #9d50bb);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* Yeh line face ko center karne mein madad karegi */
  object-position: top center; 
  border-radius: 50%;
  border: 4px solid #0a0a0a;
  transition: 0.5s;
}
        .hero-image:hover { transform: scale(1.05); }

        /* --- Media Query for Mobile --- */
        @media (max-width: 992px) {
          .hero-wrapper { 
            flex-direction: column-reverse; 
            text-align: center; 
            padding: 80px 5%; 
            justify-content: center;
          }
          .hero-content { 
            text-align: center; 
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-btns { justify-content: center; }
          .hero-title { font-size: 2.8rem; }
          .image-frame { width: 250px; height: 250px; }
        }
      `}</style>
    </div>
  );
};

export default Home;