import './App.css'
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import Accueil from './pages/accueil/Accueil.jsx';
import Authentification from './pages/authentification/Authentification';
import Adhesion from './pages/adhesion/Adhesion';
import Profil from "./pages/profil/Profil";
import ModifierProfilWrapper from "./pages/modifier_profil/ModifierProfilWrapper.jsx";
import ModifierProfil from "./pages/modifier_profil/ModifierProfil.jsx";
import ModifierInfoListe from "./pages/modifier_info_liste/ModifierInfoListe";
import AjoutMusiqueArtiste from "./pages/ajouter_musique_page_artiste/AjoutMusiqueArtiste.jsx";
import Confirmation from './pages/confirmation/Confirmation';
import Lecteur from './pages/lecteur/Lecteur';
import Playlist from './pages/playlists/Playlists.jsx';
import Album from './pages/album/Album.jsx';
import ArtistePageWrapper from "./pages/artiste/ArtistePageWrapper";
import CreerAlbum from './pages/creation_album/CreationAlbum'
import 'bootstrap-icons/font/bootstrap-icons.css';

import { recupererProfilUtilisateur } from "./api/utilisateur";
import { appliquerTheme } from "./utils/theme";

function AlbumPageWrapper() {
    const { idAlbum } = useParams();
    return <Album idAlbum={parseInt(idAlbum, 10)} />;
}

function App() {
    const { data } = useQuery({
        queryKey: ["profil_utilisateur"],
        queryFn: recupererProfilUtilisateur,
        staleTime: Infinity,
        cacheTime: Infinity,
    });

    useEffect(() => {
        if (data?.theme) {
            appliquerTheme(data.theme);
        }
    }, [data]);

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Accueil />} />
                <Route path="/lecteur" element={<Lecteur />} />
                <Route path="/authentification" element={<Authentification />} />
                <Route path="/adhesion/confirmer" element={<Confirmation />} />
                <Route path="/adhesion" element={<Adhesion />} />
                <Route path="/profil" element={<Profil />} />
                <Route path="/modifier_profil" element={<ModifierProfilWrapper />} />
                <Route path="/modifier_info_liste/:idListe" element={<ModifierInfoListe />} />
                <Route path="/playlists" element={<Playlist />} />
                <Route path="/album/:idAlbum" element={<AlbumPageWrapper />} />
                <Route path="/ajout_musique_artiste" element={<AjoutMusiqueArtiste />} />
                <Route path="/artiste/:idArtiste" element={<ArtistePageWrapper />} />
                <Route path="/album/nouveau" element={<CreerAlbum />} />
            </Routes>
        </Router>
    );
}

export default App;
