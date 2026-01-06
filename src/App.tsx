import './App.css';
import Login from './pages/login';
import About from './pages/about';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {

  return (
    <Router>

  <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/about" element={<About />} />
    </Routes>
    </Router>
  )
}

export default App
