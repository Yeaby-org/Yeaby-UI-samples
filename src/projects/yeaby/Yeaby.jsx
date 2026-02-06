import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Collections from './components/Collections'
import './Yeaby.css'

import dogImage from '../../assets/dog.png'

// Fallback images since generation failed
const assets = {
  hero: dogImage, // Great looking dog
  collections: {
    dog: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=600&auto=format&fit=crop",
    cat: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=600&auto=format&fit=crop",
    bird: "https://images.unsplash.com/photo-1552728089-57bdde30ebd1?q=80&w=600&auto=format&fit=crop"
  }
}

function Yeaby() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero heroImage={assets.hero} />
        <Collections images={assets.collections} />
      </main>

      <footer style={{ padding: '2rem', textAlign: 'center', color: '#666', borderTop: '1px solid #eee', marginTop: 'auto' }}>
        <p>© 2026 Yeaby. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Yeaby
