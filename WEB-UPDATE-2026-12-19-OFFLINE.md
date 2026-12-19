# Web 1.1.31 – Offline-Download, 19. Dezember 2026

Ausgangsproblem: Live-Infobox meldete einen unvollständigen Offline-Download. Der alte Service Worker machte die Installation von allen 371 Einträgen (rund 66 MB) in einem einzigen Installationsereignis abhängig und gab nur eine generische Fehlermeldung. Ein einmaliger Datei-/Netz-/Speicherfehler ließ den gesamten Worker scheitern. Die genaue Ursache am betroffenen Gerät war aus dieser Meldung nicht ablesbar.

Korrektur: Kleines Grundpaket vor Aktivierung, weitere Offline-Dateien in fortsetzbaren Gruppen von 16. Bereits gespeicherte Dateien und Spielstände bleiben erhalten. Fehler zeigen Datei und Ursache, und ein Fortsetzen-Knopf ist verfügbar. Frühere kompatible Cache-Pakete bleiben bis zur vollständigen neuen Offline-Version verfügbar. Der leere GitHub-Deploymentmarker .nojekyll ist nicht Teil des Offline-Spiels. Kein Ändern der eigentlichen Spiele.

Web-Version 1.1.31; Android 1.1.30 bleibt unverändert. Browser- und Unit-Test prüfen Neuinstallation, simulierten HTTP-Fehler, Wiederaufnahme und Offline-Start.
