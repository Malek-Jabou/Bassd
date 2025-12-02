import datetime
import bcrypt

def inserer_utilisateur(curseur, nom_utilisateur, courriel, role, mot_passe):
    role = (role or "auditeur").strip().lower()
    if role not in ("auditeur", "artiste"):
        role = "auditeur"

    hachage_mot_passe = bcrypt.hashpw(
        mot_passe.encode("utf-8"),
        bcrypt.gensalt(12)
    ).decode("utf-8")

    curseur.execute("""
        INSERT INTO utilisateurs(
            nom_utilisateur, adresse_courriel, role, mot_passe,
            est_profil_actif, date_limite_activation
        )
        VALUES(?, ?, ?, ?, ?, ?) ON CONFLICT(nom_utilisateur) DO NOTHING
    """, (nom_utilisateur, courriel, role, hachage_mot_passe, False, datetime.date.today()))

    id_utilisateur = curseur.lastrowid

    curseur.execute("""
        INSERT INTO profils(id_utilisateur, id_derniere_chanson_jouee, biographie,
                            pays, date_creation_compte)
        VALUES(?, ?, ?, ?, ?) ON CONFLICT(id_utilisateur) DO NOTHING
    """, (id_utilisateur, None, None, None, datetime.date.today()))

    curseur.execute("""
        INSERT INTO preferences(id_utilisateur, volume_principal,
                                theme_application, langue_systeme)
        VALUES(?, ?, ?, ?) ON CONFLICT(id_utilisateur) DO NOTHING
    """, (id_utilisateur, 50, "sombre", "FR"))

    return id_utilisateur

def inserer_album(curseur, id_artiste, titre, type, date_publication, chemin_image):
    curseur.execute("""
        INSERT INTO albums(id_artiste, titre, type, date_publication, chemin_image)
        VALUES(?, ?, ?, ?, ?) ON CONFLICT(id_artiste, titre, type) DO NOTHING
    """, (id_artiste, titre, type, date_publication, chemin_image))

    id_album = curseur.lastrowid

    curseur.execute("""
        INSERT INTO artistes_albums(id_artiste, id_album)
        VALUES(?, ?) ON CONFLICT(id_artiste, id_album) DO NOTHING
    """, (id_artiste, id_album))

    return id_album

def inserer_musique(curseur, id_artiste, id_album, titre, duree, date_publication, paroles, chemin_mp3, genres):
    curseur.execute("""
        INSERT INTO musiques(id_artiste, titre, duree, date_publication, paroles, chemin_mp3)
        VALUES(?, ?, ?, ?, ?, ?) ON CONFLICT(id_artiste, titre) DO NOTHING
    """, (id_artiste, titre, duree, date_publication, paroles, chemin_mp3))

    id_musique = curseur.lastrowid

    curseur.execute("""
        INSERT INTO albums_musiques(id_album, id_musique)
        VALUES(?, ?) ON CONFLICT(id_album, id_musique) DO NOTHING
    """, (id_album, id_musique))

    curseur.execute("""
        INSERT INTO artistes_musiques(id_artiste, id_musique)
        VALUES(?, ?) ON CONFLICT(id_artiste, id_musique) DO NOTHING
    """, (id_artiste, id_musique))

    for genre in genres:
        curseur.execute("""
            INSERT INTO genres_musicaux(nom_genre)
            VALUES(?) ON CONFLICT(nom_genre) DO NOTHING
        """, (genre,))

        id_genre = curseur.lastrowid

        curseur.execute("""
            INSERT INTO musiques_genre(id_musique, id_genre)
            VALUES(?, ?) ON CONFLICT(id_musique, id_genre) DO NOTHING
        """, (id_musique, id_genre))

    return id_musique
