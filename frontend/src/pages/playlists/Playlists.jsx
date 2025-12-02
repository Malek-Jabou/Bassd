import { useQuery } from "@tanstack/react-query";
import { recupererListeComplete, recupererMetadonneesListe } from "../../api/liste_lecture";
import { useEffect, useState } from "react";
import { MOCK_METADONNEES, MOCK_PLAYLIST_COMPLETE, MOCK_PLAYLIST_CHILL } from "../../mocks/playliste_mock";

import NavigationDashBoard from "./NavigationDashboard";
import Joueur_musique from "../../components/controles/Joueur_musique";
import PlaylistSidebar from "./PlaylistSidebar";
import PlaylistContent from "./PlaylistContent";
import ResultatsRecherche from "./ResultatsRecherche";
import Paroles from "./Paroles";

import "./Playlists.css";

export default function Playlist() {

    const [resultatsRecherche, setResultatsRecherche] = useState({});


    const [estModalOuvert, setEstModalOuvert] = useState(false);
    const [idListe, setIdListe] = useState([]);
    const [musiqueAjout, setMusiqueAjout] = useState(0);


    const mockMode = false;

    const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
    const [selectedTrackId, setSelectedTrackId] = useState(null);
    const [queue, setQueue] = useState([]);
    const [currentlyPlayingQueue, setCurrentlyPlayingQueue] = useState([]);

    const [isShuffled, setIsShuffled] = useState(false);
    const [sortBy, setSortBy] = useState("custom");
    const [sortOrder, setSortOrder] = useState("asc");
    const [isPlaying, setIsPlaying] = useState(false);

    const [musicListIndex, setMusicListIndex] = useState(0);
    const [lastPlayedPlaylistId, setLastPlayedPlaylistId] = useState(null);
    const [lyricsVisible, setLyricsVisible] = useState(false);


    function getMockPlaylist(id) {
        if (id === 1) return MOCK_PLAYLIST_COMPLETE;
        if (id === 2) return MOCK_PLAYLIST_CHILL;
        return MOCK_PLAYLIST_COMPLETE;
    }

    // Custom wrapper: mock or API
    const useMockableQuery = (queryKey, apiFn, mockValue, enabled = true) => {
        const { data, error, isLoading } = useQuery({
            queryKey,
            queryFn: apiFn,
            enabled: enabled && !mockMode,
            retry: mockMode ? false : 1,
        });

        return {
            data: mockMode ? mockValue : data ?? mockValue,
            isLoading,
            error,
        };
    };

    const { data: playlists } = useMockableQuery(
        ["metadonnees_liste"],
        recupererMetadonneesListe,
        MOCK_METADONNEES
    );

    useEffect(() => {
        if (playlists.length > 0) {
            setSelectedPlaylistId(playlists[0].id_liste);
        }
    }, [playlists]);

    const { data: selectedPlaylist } = useMockableQuery(
        ["liste_complete", selectedPlaylistId],
        () => recupererListeComplete(selectedPlaylistId),
        getMockPlaylist(selectedPlaylistId),
        !!selectedPlaylistId
    );

    useEffect(() => {
        if (selectedPlaylist?.musiques?.length > 0) {
            setSelectedTrackId(selectedPlaylist.musiques[0].id_musique);
        }
    }, [selectedPlaylist]);

    // Sorting logic
    function getSortedTracks(tracks) {
        if (!tracks) return [];
        let sorted = [...tracks];

        if (isShuffled) return sorted.sort(() => Math.random() - 0.5);

        const factor = sortOrder === "asc" ? 1 : -1;

        switch (sortBy) {
            case "title":
                sorted.sort((a, b) => factor * a.titre.localeCompare(b.titre));
                break;
            case "artist":
                sorted.sort((a, b) => factor * a.nom_artiste.localeCompare(b.nom_artiste));
                break;
            case "album":
                sorted.sort((a, b) => factor * a.nom_album.localeCompare(b.nom_album));
                break;
        }
        return sorted;
    }

    function handleSelectPlaylist(id) {
        setSelectedPlaylistId(id);
        if (selectedPlaylist?.musiques?.length) {
            setSelectedTrackId(selectedPlaylist.musiques[0].id_musique);
        }
    }

    function handleShuffle() {
        if (queue.length === 0) return;
        setIsShuffled(prev => !prev);
        if (!isShuffled) {
            const first = queue[0];
            queue.splice(0,1);
            let tempshuffle = queue.sort(() => Math.random() - 0.5);
            tempshuffle.splice(0,0,first);
            setQueue(tempshuffle);
            setCurrentlyPlayingQueue(tempshuffle);
        } 
        else {
            let tempUnShuffle = selectedPlaylist.musiques;
            setQueue(tempUnShuffle);
            setCurrentlyPlayingQueue(tempUnShuffle);
        }

    }

    function handleSort(field) {
        if (sortBy === field) {
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
        } else {
            setSortBy(field);
            setSortOrder("asc");
        }
    }

    function handlePlayPlaylist() {
        if (!selectedPlaylist) return;

        const tracks = selectedPlaylist.musiques;

        if (selectedPlaylist.id_liste !== lastPlayedPlaylistId) {
            setQueue(tracks);
            setCurrentlyPlayingQueue(tracks);
            setSelectedTrackId(tracks[0]?.id_musique);
            setLastPlayedPlaylistId(selectedPlaylist.id_liste);
            setIsPlaying(true);
            return;
        }

        setIsPlaying(prev => !prev);
    }

    function handlePlayTrack(trackId) {
        if (!selectedPlaylist?.musiques) return;

        const tracks = selectedPlaylist.musiques;
        const index = tracks.findIndex(t => t.id_musique === trackId);

        if (index === -1) return;

        const rotatedQueue = [
            ...tracks.slice(index),
            ...tracks.slice(0, index)
        ];

        setQueue(rotatedQueue);
        setCurrentlyPlayingQueue(rotatedQueue);
        setSelectedTrackId(trackId);
        setMusicListIndex(0);
        setIsPlaying(true);
        setLastPlayedPlaylistId(selectedPlaylist.id_liste);
    }


    // États possible de la vue principale du dashboard
    // Pour l'instant seulement playlist et search
    const [vueActuelle, setVueActuelle] = useState("playlist");

    const composantesVuePrincipale = {
        playlist:
            <PlaylistContent
                playlists={playlists}
                selectedPlaylist={selectedPlaylist}
                selectedTrackId={selectedTrackId}
                isPlaying={isPlaying}
                handlePlayPlaylist={handlePlayPlaylist}
                handleSort={handleSort}
                isShuffled={isShuffled}
                handleShuffle={handleShuffle}
                sortBy={sortBy}
                sortOrder={sortOrder}
                displayedTracks={getSortedTracks(selectedPlaylist?.musiques)}
                handlePlayTrack={handlePlayTrack}
                queue={queue}
                setQueue={setQueue}
                setSelectedTrackId={setSelectedTrackId}
                setMusicListIndex={setMusicListIndex}
                estModalOuvert={estModalOuvert}
                setEstModalOuvert={setEstModalOuvert}
                idListe={idListe}
                setIdListe={setIdListe}
                musiqueAjout={musiqueAjout}
                setMusiqueAjout={setMusiqueAjout}
                setIsPlaying={setIsPlaying}

            />,
        search: 
            <ResultatsRecherche 
                resultatsRecherche={resultatsRecherche}
                estModalOuvert={estModalOuvert}
                setEstModalOuvert={setEstModalOuvert}
                playlists={playlists} 
                idListe={idListe}
                setIdListe={setIdListe}
                musiqueAjout={musiqueAjout}
                setMusiqueAjout={setMusiqueAjout}
            />,
    };

    return (
        <div className="dashboard">

            <div className="dashboard-top-part">
                <div className="dashboard-sidebar">
                    <PlaylistSidebar
                        playlists={playlists}
                        selectedPlaylistId={selectedPlaylistId}
                        setSelectedPlaylistId={setSelectedPlaylistId}
                        onSelectPlaylist={handleSelectPlaylist}
                        setVueActuelle={setVueActuelle}
                    />
                </div>

                <div class="dashboard-container sidebar-visible">
                    <div className="dashboard-main-content">

                    <NavigationDashBoard setVueActuelle={setVueActuelle} setResultatsRecherche={setResultatsRecherche}/>

                        {composantesVuePrincipale[vueActuelle]}
                    </div>

                    <Paroles
                        trackId={selectedTrackId}
                        visible={lyricsVisible}
                        onToggle={() => setLyricsVisible(v => !v)}
                    />
                </div>
            </div>

            {selectedPlaylist && (
                <Joueur_musique
                    listeEcoutee={queue}
                    setQueue={setQueue}
                    queueComplete={currentlyPlayingQueue}
                    indiceChansonJouee={0}
                    isShuffled={isShuffled}
                    handleShuffle={handleShuffle}
                    onNextTrack={(id, idx) => {
                        setSelectedTrackId(id);
                        setMusicListIndex(idx);
                    }}
                    onPrevTrack={(id, idx) => {
                        setSelectedTrackId(id);
                        setMusicListIndex(idx);
                    }}
                    isPlaying={isPlaying}
                    setIsPlaying={setIsPlaying}
                />
            )}

        </div >
    );
}
