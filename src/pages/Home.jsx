import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      padding: '2rem',
      backgroundColor: '#f5f5f7',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', color: '#1d1d1f', marginBottom: '1rem' }}>
          UI 參考
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#86868b', maxWidth: '600px', margin: '0 auto' }}>
          展示不同的 UI 設計
        </p>
      </header>

      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '2rem'
      }}>
        <Link to="/projects/yeaby" style={{ textDecoration: 'none' }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            cursor: 'pointer'
          }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
            }}
          >
            <div style={{ height: '200px', background: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 99%, #FECFEF 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '4rem' }}>🐕</span>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <h2 style={{ margin: '0 0 0.5rem 0', color: '#1d1d1f', fontSize: '1.5rem' }}>寵物之家</h2>
              <p style={{ margin: '0', color: '#86868b', lineHeight: '1.5' }}>
                一個關於狗狗的平靜資訊資源。探索品種、照護技巧等。
              </p>
            </div>
          </div>
        </Link>
        <Link to="/projects/shopcart" style={{ textDecoration: 'none' }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            cursor: 'pointer'
          }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
            }}
          >
            <div style={{ height: '200px', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '4rem' }}>🛒</span>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <h2 style={{ margin: '0 0 0.5rem 0', color: '#1d1d1f', fontSize: '1.5rem' }}>電商</h2>
              <p style={{ margin: '0', color: '#86868b', lineHeight: '1.5' }}>
                清新綠色風格的電子商務介面示範。包含商品列表與篩選功能。
              </p>
            </div>
          </div>
        </Link>
        <Link to="/projects/company" style={{ textDecoration: 'none' }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            cursor: 'pointer'
          }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
            }}
          >
            <div style={{ height: '200px', background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '4rem' }}>🏢</span>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <h2 style={{ margin: '0 0 0.5rem 0', color: '#1d1d1f', fontSize: '1.5rem' }}>專業形象官網</h2>
              <p style={{ margin: '0', color: '#86868b', lineHeight: '1.5' }}>
                展示 5 人菁英技術團隊的企業官網。包含專業團隊介紹與服務項目。
              </p>
            </div>
          </div>
        </Link>
      </main>
    </div>
  );
}

export default Home;
