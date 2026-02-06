import React from 'react';
/* Note: Using absolute paths for images after they are moved to public or imported. 
   For now assuming they will be in src/assets or public. 
   I will use placeholders or assume the artifact path is handled later. 
   Actually, generated images need to be moved to the project. 
   For this step, I'll assume they are in 'src/assets' and I'll move them in the next step. */

const Hero = ({ heroImage }) => {
  return (
    <section className="hero container">
      <div className="hero-content">
        <h1 className="hero-title">
          探索狗狗的 <br />
          <span className="ampersand">&</span> 奇妙世界
        </h1>
        <p className="hero-desc">
          了解各種品種的個性、飼養方式與行為訓練，成為最懂牠的好主人。
        </p>

        <div className="hero-cta">
          <button className="btn btn-primary">認識品種</button>
          <button className="btn btn-outline">新手指南</button>
        </div>

        <div className="social-proof">
          <div className="avatars">
            {/* Simple CSS avatars for proof */}
            <span className="avatar" style={{ background: '#ddd' }}></span>
            <span className="avatar" style={{ background: '#ccc' }}></span>
            <span className="avatar" style={{ background: '#bbb' }}></span>
          </div>
          <div className="reviews-text">
            <strong>24.5k+</strong> 愛狗人士加入
          </div>
        </div>
      </div>

      <div className="hero-visuals">


        {/* Main Dog Image */}
        <div className="main-image-container">
          <img src={heroImage} alt="Happy Dog" className="hero-dog-img" />
        </div>
      </div>

      <style>{`
        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          padding-bottom: 2rem;
          min-height: 80vh;
        }

        .hero-title {
          font-family: var(--font-heading);
          font-size: 5rem;
          line-height: 1.1;
          color: var(--text-dark);
          margin-bottom: 1.5rem;
        }
        
        .ampersand {
          font-style: italic;
          font-weight: 400;
        }

        .hero-desc {
          font-size: 1.1rem;
          color: var(--text-gray);
          max-width: 450px;
          margin-bottom: 2.5rem;
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        .social-proof {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .avatars {
          display: flex;
        }
        
        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 2px solid white;
          margin-left: -10px;
        }
        .avatar:first-child { margin-left: 0; }

        .reviews-text {
          font-size: 1rem;
          color: var(--text-dark);
        }
        
        .hero-visuals {
          position: relative;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero-dog-img {
            max-height: 600px;
            object-fit: contain;
            z-index: 2;
        }
        
        /* Decorative circle behind */
        .center-circle {
          position: absolute;
          left: 10%;
          top: 50%;
          transform: translateY(-50%);
          width: 300px;
          height: 400px;
          border: 2px solid var(--primary-color);
          border-radius: 50% 50% 40% 60% / 50% 60% 40% 50%;
          z-index: 1;
        }

        @media (max-width: 968px) {
          .hero {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-title { font-size: 3.5rem; }
          .hero-desc { margin: 0 auto 2rem; }
          .hero-cta { justify-content: center; }
          .social-proof { justify-content: center; }
          .hero-visuals { margin-top: 3rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
