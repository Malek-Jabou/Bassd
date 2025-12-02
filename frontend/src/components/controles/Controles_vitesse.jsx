import "./Controles_vitesse.css";
import Vitesse from "../../assets/vitesse.svg?react";
import Crochet from "../../assets/crochet.svg?react";

export default function Controles_vitesse({ speed, setSpeed }) {
 
  return (
    <div className="dropdown">
      <Vitesse 
        className="dropdown-toggle icone-profil bouton-vitesse"
        data-bs-toggle="dropdown" aria-expanded="false"
      />

    <ul className="dropdown-menu options-vitesse">
      <li>
        <button 
          type="button" 
          className="dropdown-item" 
          onClick={() => setSpeed(0.75)}>0.75x {speed === 0.75 && <Crochet className="vitesse-crochet"/>}
        </button>
      </li>

      <li>
        <button 
          type="button" 
          className="dropdown-item" 
          onClick={() => setSpeed(1.00)}>1.00x {speed === 1.00 && <Crochet className="vitesse-crochet"/>}
        </button>
      </li>

      <li>
        <button 
          type="button" 
          className="dropdown-item" 
          onClick={() => setSpeed(1.25)}>1.25x {speed === 1.25 && <Crochet className="vitesse-crochet"/>}
        </button>
      </li>

    </ul>

    </div>
  );
}


