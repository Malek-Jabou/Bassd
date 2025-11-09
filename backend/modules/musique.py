
class Musique:

    def __init__(self, id, id_artiste, titre, duree, date_publication, paroles, chemin):
        self.__identifiant = id
        self.__identifiant_artiste = id_artiste
        self.__titre = titre
        self.__duree = duree
        self.__date_publication = date_publication
        self.__paroles = paroles
        self.__chemin = chemin
    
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
    
    def convertir_vers_dictionnaire(self):
        return {
            "id_musique": self.id_musique,
            "titre": self.titre,
            "artiste": self.artiste,
            "chemin_fichier": self.chemin_fichier
        }
