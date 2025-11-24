import useAlbum from "../../hooks/useAlbum";
import MenuNavigation from "../../components/MenuNavigation";
import "./Album.css";

export default function Album({ idAlbum }) {
  const { album, loading } = useAlbum(idAlbum);

  if (loading) return <div className="loading">Chargement...</div>;
  if (!album) return <div className="error">Album introuvable</div>;

  return (
    <div className="album-page">
      <MenuNavigation />

      <div className="container-fluid">
        <div className="album-container container p-5 background-form rounded border border-dark">
          <div className="d-flex flex-column gap-4">
            <div className="d-flex flex-column align-items-center gap-2">
              <img
                src={album.chemin_image}
                alt={album.titre}
                className="album-cover rounded"
              />
              <h1 className="fs-2 gris">{album.titre}</h1>
              <p className="fs-6 violet">{album.type} • {album.date_publication}</p>
            </div>

            <h2 className="fs-4 violet">Musiques</h2>
            <ul className="tracks-list list-unstyled">
              {album.musiques.map((m) => (
                <li key={m.id_musique} className="track-item d-flex justify-content-between p-2 rounded mb-2">
                  <div>
                    <span className="track-title">{m.titre}</span>
                    <span className="track-artist gris"> • {m.nom_artiste}</span>
                  </div>
                  <span className="track-duration">{(m.duree / 60).toFixed(2)} min</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
