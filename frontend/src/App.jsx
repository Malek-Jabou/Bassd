import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Accueil from './pages/accueil/Accueil.jsx';
import Authentification from './pages/authentification/Authentification';
import Adhesion from './pages/adhesion/Adhesion';
import Confirmation from './pages/confirmation/Confirmation';
import 'bootstrap-icons/font/bootstrap-icons.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/authentification" element={<Authentification />} />
        <Route path="/adhesion/confirmer" element={< Confirmation/>} />
        <Route path="/adhesion" element={<Adhesion />} />
      </Routes>
    </Router>
  );
}

export default App
