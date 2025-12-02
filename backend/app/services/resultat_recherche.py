class ResultatRecherche:

    def __init__(self, chansons=[], artistes=[]):
        self.chansons = chansons
        self.artistes = artistes

    def convertir_vers_dictionnaire(self):
        return {
            "chansons": [c.convertir_vers_dictionnaire() for c in self.chansons],
            "artistes": [a.convertir_vers_dictionnaire() for a in self.artistes]
        }