import React from 'react';

const Hero = () => {
  return (
    <section className="sc-hero">
      <div className="sc-hero-content">
        <h1>精選耳機<br />限時優惠 5 折起</h1>
        <button className="sc-btn sc-btn-primary">立即購買</button>
      </div>
      <div className="sc-hero-image">
        <div className="img-placeholder">
          {/* Placeholder for the person listening to music */}
          <span style={{ fontSize: '5rem' }}>🎧</span>
        </div>
      </div>

      <style>{`
                .sc-hero {
                    background-color: var(--light-bg);
                    padding: 4rem 2rem;
                    margin: 2rem auto;
                    max-width: 1200px;
                    border-radius: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    overflow: hidden; 
                    /* In a real app, use a real image background or side image */
                }
                
                .sc-hero-content {
                    flex: 1;
                    padding-left: 2rem;
                }

                .sc-hero-content h1 {
                    font-size: 3rem;
                    color: var(--primary-green);
                    margin-bottom: 2rem;
                    line-height: 1.2;
                }
                
                .sc-hero-image {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                }
                
                .img-placeholder {
                    width: 300px;
                    height: 300px;
                    background: #f0ebe6;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
            `}</style>
    </section>
  );
};

export default Hero;
