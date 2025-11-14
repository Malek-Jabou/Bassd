REPERTOIRE_RESSOURCES_BD=ressources_bd
SCRIPT_INSTALLATION=script_installation_bd.py
CHEMIN_SCRIPT_REMPLISSAGE=configuration.script_remplissage_bd
VENV=.venv
VENV_PYTHON=$(VENV)/bin/python3 -m
CHEMIN_REQUIREMENTS=backend/requirements.txt

.PHONY: configuration remplissage clean all

all: clean configuration remplissage venv

configuration:
	cd configuration/ && python3 $(SCRIPT_INSTALLATION)

remplissage:
	python3 -m $(CHEMIN_SCRIPT_REMPLISSAGE)

venv:
	@if [ -d $(VENV) ]; then \
		echo "Env virtuel déjà installé"; \
	else \
		python3 -m venv $(VENV); \
		$(VENV_PYTHON) pip install -r $(CHEMIN_REQUIREMENTS); \
	fi

clean:
	rm -rf $(REPERTOIRE_RESSOURCES_BD)
	rm -rf $(VENV)
