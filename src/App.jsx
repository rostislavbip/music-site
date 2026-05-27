import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import RainEffect from './components/RainEffect'

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-black grain-overlay">
        <RainEffect />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}
