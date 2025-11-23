
class Musique:

    URL_FICHIER_MP3 = "http://localhost:8000/fichiers_mp3/"

    def __init__(self, id, id_artiste, titre, duree, date_publication, paroles, chemin, nom_artiste=None):
        self.__identifiant = id
        self.__identifiant_artiste = id_artiste
        self.__titre = titre
        self.__duree = duree
        self.__date_publication = date_publication
        self.__paroles = paroles
        self.__chemin = self.__construire_chemin(chemin)
        self.nom_artiste = nom_artiste
    
    def obtenir_identifiant(self):
        return self.__identifiant

    def obtenir_identifiant_artiste(self):
        return self.__identifiant_artiste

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
        return self.nom_artiste
    
    def convertir_vers_dictionnaire(self):
        return {
            "id_musique": self.obtenir_identifiant(),
            "artiste": self.obtenir_identifiant_artiste(), #TODO Changer pour mettre le nom de l'artiste
            "titre": self.obtenir_titre(),
            "duree": self.obtenir_duree(),
            "date_publication": self.obtenir_date_publication(),
            "paroles": self.obtenir_paroles(),
            "chemin_fichier": self.obtenir_chemin(),
            "nom_artiste": self.obtenir_artiste()
        }

    def __construire_chemin(self, chemin):
        if chemin is None:
            return ""
        pos = chemin.find("fichiers_mp3/")
        if pos != -1:
            return self.URL_FICHIER_MP3 + chemin[pos + len("fichiers_mp3/"):] 
        else:
            return chemin
