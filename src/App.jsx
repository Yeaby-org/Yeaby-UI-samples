import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Yeaby from './projects/yeaby/Yeaby'
import './index.css' // Global styles if needed, or we can rely on component styles

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/yeaby" element={<Yeaby />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
