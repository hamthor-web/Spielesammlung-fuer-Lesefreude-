# Web 1.1.31 – Offline-Download, 19. Dezember 2026

Ausgangsproblem: Live-Infobox meldete einen unvollständigen Offline-Download. Der alte Service Worker machte die Installation von allen 371 Einträgen (rund 66 MB) in einem einzigen Installationsereignis abhängig und gab nur eine generische Fehlermeldung. Ein einmaliger Datei-/Netz-/Speicherfehler ließ den gesamten Worker scheitern. Die genaue Ursache am betroffenen Gerät war aus dieser Meldung nicht ablesbar.

Korrektur: Kleines Grundpaket vor Aktivierung, weitere Offline-Dateien in fortsetzbaren Gruppen von 16. Bereits gespeicherte Dateien und Spielstände bleiben erhalten. Fehler zeigen Datei und Ursache, und ein Fortsetzen-Knopf ist verfügbar. Frühere kompatible Cache-Pakete bleiben bis zur vollständigen neuen Offline-Version verfügbar. Der leere GitHub-Deploymentmarker .nojekyll ist nicht Teil des Offline-Spiels. Kein Ändern der eigentlichen Spiele.

Web-Version 1.1.31; Android 1.1.30 bleibt unverändert. Browser- und Unit-Test prüfen Neuinstallation, simulierten HTTP-Fehler, Wiederaufnahme und Offline-Start.

## Web 1.1.32 – konkrete Live-Diagnose und Speicher-Korrektur

Live-Browser meldete in Version 1.1.31 QuotaExceededError (zu wenig Offline-Speicher) beim Laden von `native-runtime-1.1.30.js`. Die öffentliche Datei selbst war vorhanden. Neue Worker-Aktivierung ohne zusätzlichen Paketdownload, Deduplizierung redundanter Cache-Einträge nur innerhalb dieser App-URL, unveränderte Dateien direkt aus kompatiblen Vorgängercaches nutzen. Änderungsdateien zählen nur aus dem aktuellen Cache; keine falsche Fertigmeldung. Profile und Spielstände bleiben vollständig unangetastet. Bei weiterhin zu geringem Speicher zeigt die App, wenn vom Browser unterstützt, die belegte und zugelassene Speichermenge an. Browser-Test simuliert doppelte Vorgängercaches, echte Offline-Navigation und einen unterbrochenen Download; zusätzlicher Unit-Test begrenzt den Cache-Speicher künstlich.

## Web 1.1.33 – verlustfreie Speicheroptimierung

Live-Test mit 1.1.32 erreichte bei rund 64 MB Cachebelegung erneut QuotaExceededError. Cacheeinträge werden nun soweit sinnvoll verlustfrei gzip-komprimiert, beim Abruf durch den Worker exakt wiederhergestellt. Bestehende kompatible Cachedateien werden vor dem Fortsetzen nach Möglichkeit ebenfalls komprimiert. Browser ohne CompressionStream verwenden weiterhin unkomprimierte Einträge. Keine Bildqualität, Inhalte oder Profile geändert. Browser-Test vergleicht bei ausgeschaltetem Netzwerk die SHA-256-Prüfsumme jeder einzelnen Datei mit dem Repository und misst die gespeicherte Größe.

## Web 1.1.34 – alternativer Offline-Speicher

Live 1.1.33: Browser meldet trotz komprimierten Daten weiterhin QuotaExceededError bei etwa 63 MB Belegung. Ein eigener, auf diese App-URL begrenzter IndexedDB-Speicher übernimmt Dateien, die nicht mehr in CacheStorage passen. Der Worker liest beide Speicher und berücksichtigt sie in der Vollständigkeitsprüfung. Bei einem tatsächlich originweiten Speicherlimit kann auch der alternative Speicher scheitern; die App zeigt dies an und lässt die Fortsetzung zu. Der Browser-Test erzwingt QuotaExceededError für eine große Spieldatei und verifiziert den echten IndexedDB-Abruf offline per SHA-256.

## Web 1.1.35 – verlustfreie Bilddateien

Live 1.1.34: Auch IndexedDB teilt offenbar die ungewöhnlich niedrige Speichergrenze des Cloud-Browsers. Zwei große PNG-Dateien werden ausschließlich für den Offline-Cache durch lossless WebP ersetzt; Originale und Darstellungen in der App bleiben erhalten. Für beide Varianten stimmen sämtliche RGBA-Pixel und Abmessungen überein. Märchen-Spielfeld 4.178.888 → 2.606.524 Bytes; Vogelflug-Atlas 723.678 → 199.598 Bytes. Zusammen 2.096.444 Bytes eingespart. Andere Dateien bleiben unverändert. Browser-Test prüft Pixelgleichheit, Offline-Prüfsummen, bestehende Cache-Migration und Ersatzspeicher.
