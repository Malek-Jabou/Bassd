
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
        return self.identifiant

    def obtenir_identifiant_artiste(self):
        return self.identifiant_artiste

    def obtenir_titre(self):
        return self.titre

    def obtenir_duree(self):
        return self.duree

    def obtenir_date_publication(self):
        return self.date_publication

    def obtenir_paroles(self):
        return self.paroles

    def obtenir_chemin(self):
        return self.chemin

