import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Resumegenerator from './pages/Resumegenerator'
import Form from './pages/Form'
import History from './pages/History'
import Pnf from './pages/Pnf'
import Landingpage from './pages/Landingpage'
import Preview from './components/Preview'

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/resume-generator" element={<Resumegenerator />} />
        <Route path="/form" element={<Form />} />
        <Route path="/history" element={<History />} />
        <Route path="*" element={<Pnf />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
