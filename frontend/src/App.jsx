import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Accueil from './pages/accueil/Accueil';
import Authentification from './pages/authentification/Authentification';
import Adhesion from './pages/adhesion/Adhesion';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/authentification" element={<Authentification />} />
        <Route path="/adhesion" element={<Adhesion />} />
      </Routes>
    </Router>
  );
}

export default App
