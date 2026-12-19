# Android / Web 1.1.30 – 19. Dezember 2026

- „Weitere Spiele der Entwicklerin (Google Play)“ verlinkt die ausdrücklich vorgegebene Entwicklerseite. Die Website, das lokale Impressum, der Datenschutz und E-Mail-Kontakt bleiben erhalten.
- „Für Erwachsene“ ist im Startmenü und auf allen drei Spielauswahlseiten verfügbar. Während eines Spiels oder Kategorie-Intros bleibt die Schaltfläche ausgeblendet: Damit werden Kinder nicht abgelenkt und laufende Spielstände nicht versehentlich zurückgesetzt. Aus dem Spiel führt die Spielauswahl dorthin.
- Gemeinsames Home-Markup für Web und Android; Android-Paketprüfung erlaubt ausschließlich die genaue zusätzliche Link-Adresse, einschließlich Query. Keine externe Ressource wird automatisch geladen.
- Web-Cache aktualisiert; Android 1.1.30, Versionscode 32. Die CI erstellt eine separate Test-APK und ein unsigniertes AAB. Kein Play-Store-Upload beauftragt.

Status: Quelländerungen; Build- und Veröffentlichungsergebnis sind in GitHub Actions nachzuweisen. Gerätetest erst nach überprüfter Veröffentlichung der Webfassung bzw. fertig gebauter Test-APK.

Web-Nachbesserung: Die Live-Prüfung bestätigte den Link, zeigte aber teilweise alte gecachte Menüskripte. Die Webfassung bindet daher die beiden gemeinsam versionierten Skripte über eindeutige Dateinamen ein. Bei der Android-Erzeugung werden diese URLs auf den ursprünglichen lokalen Bundle-Namen zurückgeführt bzw. entfernt; das native Home-Markup bleibt gleich. Der Offline-Cache nutzt vorhandene gleichwertige Vorgängercaches und wiederholt vorübergehend fehlgeschlagene Downloads.
