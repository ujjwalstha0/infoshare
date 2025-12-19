import React, { useEffect, useState } from 'react';


const SplashScreen = ({ onComplete }) => {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Start fade-out animation after 4.5 seconds
    const fadeTimer = setTimeout(() => {
      setFade(true);
    }, 4500);

    // Call onComplete (unmount) after 5 seconds
    const removeTimer = setTimeout(() => {
      onComplete();
    }, 5000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [onComplete]);

  return (
    <div className={`custom-splash-screen ${fade ? 'splash-fade-out' : ''}`}>
      <div className="custom-splash-content">
        
        {/* Image Container */}
        <div className="custom-splash-image-wrapper">
           <img 
             src="https://user-gen-media-assets.s3.amazonaws.com/gemini_images/2ade6dc9-6bde-4830-b8f7-af76ed569347.png" 
             alt="Namaste" 
             className="custom-namaste-image" 
           />
        </div>

        <h1 className="custom-namaste-text">Namaste <span className="custom-hands">🙏</span></h1>
        <p className="custom-welcome-text">Welcome to InfoShare</p>
        
        <div className="custom-splash-loader">
          <div className="custom-loader-fill"></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
