class Artiste:

    def __init__(self, id_artiste=-1, nom_artiste=""):
        self.id_artiste = id_artiste
        self.nom_artiste = nom_artiste
    
    def convertir_vers_dictionnaire(self):
        return {
            "id_artiste": self.id_artiste,
            "nom_artiste": self.nom_artiste,
        }