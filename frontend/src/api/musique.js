export function telechargerMusique(id_musique) {
    window.location.href = `http://localhost:8000/musiques/telecharger/${id_musique}`;
}