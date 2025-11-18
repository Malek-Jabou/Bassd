REPERTOIRE_RESSOURCES_BD=ressources_bd
SCRIPT_INSTALLATION=script_installation_bd.py
CHEMIN_SCRIPT_REMPLISSAGE=configuration.script_remplissage_bd
VENV=.venv
VENV_PYTHON=$(VENV)/bin/python3 -m
VENV_NPM=$(VENV)/bin/npm
CHEMIN_REQUIREMENTS=backend/requirements.txt
CHEMIN_BACKEND=backend/
CHEMIN_FRONTEND=frontend/

.PHONY: run all configuration remplissage clean

run:
	. $(VENV)/bin/activate && $(VENV_NPM) run dev --prefix $(CHEMIN_FRONTEND)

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
		$(VENV_PYTHON) nodeenv -p; \
		$(VENV_NPM) install --prefix $(CHEMIN_FRONTEND); \
	fi

clean:
	rm -rf $(REPERTOIRE_RESSOURCES_BD)
	rm -rf $(VENV)
