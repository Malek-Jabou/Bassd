from app.services import constructeur_chemin as cc

class Musique:

    URL_FICHIER_MP3 = "http://localhost:8000/fichiers_mp3/"

    def __init__(self, id_musique=-1, nom_artiste="", titre="", duree=1, date_publication="", paroles="", chemin_fichier="", id_album=0, nom_album="", id_artiste=None,):
        self.__identifiant = id_musique
        self.__titre = titre
        self.__duree = duree
        self.__date_publication = date_publication
        self.__paroles = paroles
        self.__chemin = cc.construire_chemin(chemin_fichier, cc.URL_FICHIER_MP3, cc.NOM_REP_MP3)
        self.__nom_album = nom_album
        self.__nom_artiste = nom_artiste
        self.__id_artiste = id_artiste
        self.__id_album = id_album
        self.__nom_album = nom_album
        self.__chemin_image = cc.construire_chemin(chemin_image, cc.URL_FICHIER_PNG, cc.NOM_REP_PNG)
    
    def obtenir_identifiant(self):
        return self.__identifiant

    def obtenir_titre(self):
        return self.__titre

    def obtenir_duree(self):
        return self.__duree

    def obtenir_date_publication(self):
        return self.__date_publication

    def obtenir_paroles(self):
        return self.__paroles

    def obtenir_chemin(self):
        return self.__chemin

    def obtenir_artiste(self):
        return self.__nom_artiste

    def obtenir_id_artiste(self):
            return self.__id_artiste

    def obtenir_id_album(self):
        return self.__id_album

    def obtenir_nom_album(self):
        return self.__nom_album
    
    def obtenir_chemin_image(self):
        return self.__chemin_image
    
    def convertir_vers_dictionnaire(self):
        return {
            "id_musique": self.obtenir_identifiant(),
            "id_artiste": self.obtenir_id_artiste(),
            "titre": self.obtenir_titre(),
            "duree": self.obtenir_duree(),
            "date_publication": self.obtenir_date_publication(),
            "paroles": self.obtenir_paroles(),
            "chemin_fichier": self.obtenir_chemin(),
            "nom_artiste": self.obtenir_artiste(),
            "id_album": self.obtenir_id_album(),
            "nom_album": self.obtenir_nom_album(),
            "chemin_image": self.obtenir_chemin_image(),
        }
