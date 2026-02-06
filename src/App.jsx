import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Yeaby from './projects/yeaby/Yeaby'
import Shopcart from './projects/shopcart/Shopcart'
import Company from './projects/company/Company'
import './index.css' // Global styles if needed, or we can rely on component styles

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/yeaby" element={<Yeaby />} />
        <Route path="/projects/shopcart" element={<Shopcart />} />
        <Route path="/projects/company" element={<Company />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
