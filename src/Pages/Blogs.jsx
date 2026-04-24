import React from 'react';

const Blogs = () => {
  const blogPosts = [
    { title: "The Mystery of Consciousness", date: "April 2026", read: "5 min read" },
    { title: "Dark Matter & Dark Energy", date: "March 2026", read: "8 min read" },
    { title: "Biological Immortality", date: "Feb 2026", read: "10 min read" }
  ];

  return (
    <div className="page-container">
      <h1>My <span>Blogs</span></h1>
      <div className="blog-list" style={{ marginTop: '40px' }}>
        {blogPosts.map((post, index) => (
          <div key={index} className="blog-item">
            <div className="blog-meta">
              <span>{post.date}</span> • <span>{post.read}</span>
            </div>
            <h2>{post.title}</h2>
            <p>Exploring the deep questions of science and the human mind...</p>
            <button className="read-more">Read Full Post →</button>
          </div>
        ))}
      </div>

      <style jsx>{`
        .blog-item {
          padding: 30px;
          background: rgba(255, 255, 255, 0.03);
          border-left: 5px solid #9d50bb;
          margin-bottom: 20px;
          border-radius: 0 15px 15px 0;
          transition: 0.3s;
        }
        .blog-item:hover { background: rgba(255, 255, 255, 0.07); transform: translateX(10px); }
        .blog-meta { font-size: 13px; color: #00d2ff; margin-bottom: 10px; }
        .blog-item h2 { margin-bottom: 10px; font-size: 1.5rem; }
        .blog-item p { color: #bbb; margin-bottom: 15px; }
        .read-more { background: transparent; border: none; color: #00d2ff; cursor: pointer; font-weight: bold; }
      `}</style>
    </div>
  );
};

export default Blogs;