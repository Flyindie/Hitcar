import React from 'react';
// import './BackgroundVideo.css'; // แยกไฟล์ CSS ไว้จัดสไตล์

const BackgroundVideo = () => {
  return (
    <div className="video-container">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="background-video"
      >
        <source src="/videos/carv.mp4" type="video/mp4" />
        
        Your browser does not support the video tag.
      </video>

      <div className="content">
        <h1>Welcome to My Page</h1>
        <p>Luxury in Motion</p>
      </div>
    </div>
  );
};

export default BackgroundVideo;
