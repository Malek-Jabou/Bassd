import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/authentification" element={<Authentification />} />
      </Routes>
    </Router>
  );
}

export default App
