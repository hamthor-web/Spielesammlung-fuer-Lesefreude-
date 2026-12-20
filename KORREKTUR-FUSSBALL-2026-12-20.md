# Verrücktes Fußballspiel – Pflichtsuche (20.12.2026)

- Finn (ID 1): Beide verschiedenen Schuhe müssen gefunden worden sein.
- Schiedsrichter (ID 3): Schwarzes Shirt muss gefunden worden sein.
- „Fertig“ bleibt bis zum Abschluss der Zusatzsuche deaktiviert; der Klickhandler kontrolliert die Pflichtziele zusätzlich.
- Andere Geschichten bleiben unverändert. Mehrfachklick auf dasselbe Ziel zählt nicht; Aufgabenwechsel und Wiederholung setzen die Suche zurück.
- Die Android-Buildskripte verwenden dieselbe HTML-Quelldatei wie die Webversion. Der Offline-Cache behandelt sie als aktualisierte Datei.
- Lokale Chromium-Tests erfolgreich: alle 15 Geschichten, Maus und mobile Touch-Simulation, doppelte Zielklicks, Aufgabenwechsel, Wiederholung, direkte Suche im Feld sowie blockierter synthetischer Abschlussklick.
- Android 1.1.31, Code 33: Build über CI, kein automatischer Play-Store-Upload. Geräte-/Live-Tests separat nachweisen.
