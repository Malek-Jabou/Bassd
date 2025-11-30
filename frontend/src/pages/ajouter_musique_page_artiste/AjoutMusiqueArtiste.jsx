import { useState, useEffect } from "react";
import "./AjoutMusiqueArtiste.css";

export default function AjoutMusiqueArtiste() {
  const [titre, setTitre] = useState("");
  const [album, setAlbum] = useState("");
  const [annee, setAnnee] = useState("");
  const [albumsDisponibles, setAlbumsDisponibles] = useState([]);
  const [fichier, setFichier] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    async function fetchAlbums() {
      try {
        const res = await fetch("http://localhost:8000/utilisateur_courant", {
          credentials: "include", // im not getting tricked by this again cause cookies
        });

        if (!res.ok) throw new Error("fetch user no bueno");

        const data = await res.json();

        // Check si user est artiste
        if (data.role === "artiste" && Array.isArray(data.albums)) {
          // Conversion pour le dropdown
          const albumsFormattee = data.albums.map((a) => ({
            id: a.id_album,
            nom: a.titre,
          }));
          setAlbumsDisponibles(albumsFormattee);
        } else {
          setAlbumsDisponibles([]); // Si 0 album ou user n'est pas une artiste (donc pas d'Album), pas d'album
        }

      } catch (error) {
        console.error("Fetch no bueno:", error);
      }
    }

    fetchAlbums();
  }, []);


  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur(null);
    setMessage(null);

    try {
      const formulaireData = new FormData();
      formulaireData.append("id_artiste", 1);
      formulaireData.append("id_album", album);
      formulaireData.append("titre", titre);
      formulaireData.append("duree", 100);
      formulaireData.append("date_publication", `${annee}-01-01`);
      formulaireData.append("paroles", "");
      formulaireData.append("genres", "");
      formulaireData.append("fichier", fichier);

      const res = await fetch("http://localhost:8000/ajouter-musique", {
        method: "POST",
        body: formulaireData,
      });

      if (!res.ok) throw new Error("Envoie kapput");

      setMessage("Musique ajoutée avec succès !");
      setTitre("");
      setAlbum("");
      setAnnee("");
      setDuree("");
      setFichier(null);
    } catch (error) {
      setErreur(error.message);
    }
  };


  return (
    <div className="ajout-musique-container">
      <h2>Ajouter une musique à un album</h2>

      <form onSubmit={handleSubmit}>
        {/* Titre de la musique*/}
        <div>
          <label>Titre</label>
          <input
            type="text"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            required
            onInvalid={(e) => e.target.setCustomValidity("Veuillez entrer le titre")}
            onInput={(e) => e.target.setCustomValidity("")}
          />
        </div>

        {/* Année */}
        <div>
          <label>Année</label>
          <input
            type="number"
            min="1900"
            max={new Date().getFullYear()}
            value={annee}
            onChange={(e) => setAnnee(e.target.value)}
            required
            onInvalid={(e) => e.target.setCustomValidity("Veuillez entrer une année valide")}
            onInput={(e) => e.target.setCustomValidity("")}
          />
        </div>

        {/* Albums */}
        <div>
          <label>Votre album</label>
          <select
            value={album}
            onChange={(e) => setAlbum(e.target.value)}
            required
            onInvalid={(e) => e.target.setCustomValidity("Veuillez choisir un album")}
            onInput={(e) => e.target.setCustomValidity("")} 
          >
            <option value="">-- Choisir un album --</option>
            {albumsDisponibles.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nom}
              </option>
            ))}
          </select>
        </div>

        {/* Importation d e la musique */}
        <div>
          <label>Fichier audio</label>
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => setFichier(e.target.files[0])}
            required
            onInvalid={(e) => e.target.setCustomValidity("Veuillez sélectionner un fichier audio")}
            onInput={(e) => e.target.setCustomValidity("")} 
          />
        </div>

        <button type="submit">Ajouter</button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}
    </div>
  );
}
