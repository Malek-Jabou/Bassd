REPERTOIRE_RESSOURCES_BD=ressources_bd
SCRIPT_INSTALLATION=script_installation_bd.py
CHEMIN_SCRIPT_REMPLISSAGE=configuration.script_remplissage_bd

.PHONY: configuration remplissage clean all

all: clean configuration remplissage

configuration:
	cd configuration/ && python3 $(SCRIPT_INSTALLATION)

remplissage:
	python3 -m $(CHEMIN_SCRIPT_REMPLISSAGE)

clean:
	rm -rf $(REPERTOIRE_RESSOURCES_BD)
	