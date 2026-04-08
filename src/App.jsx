import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import RoomDetail from './pages/RoomDetail'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import './index.css'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/room/:id" element={<RoomDetail />} />
      </Routes>
      <Footer />
      <BackToTop />
    </BrowserRouter>
  )
}
