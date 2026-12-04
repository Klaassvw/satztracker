# Satz-Tracker als App

Dieses Repo ist die fertige App (Progressive Web App). Sie läuft komplett offline, alle Trainingsdaten liegen nur im Speicher des Handys. Der Webserver liefert nur die App-Dateien aus und sieht keine Nutzerdaten. Es gibt keine Verbindungen zu Fremddiensten (Schriften liegen lokal bei).

## Veröffentlichen
Die Dateien dieses Repos auf einen beliebigen statischen Webspace mit HTTPS legen, z. B. GitHub Pages, Azure Static Web Apps, Netlify oder einen eigenen Server. HTTPS ist Pflicht, sonst funktioniert die Offline-Installation nicht.

## Installieren
- Android (Chrome): Seite öffnen, Menü ⋮, "App installieren" / "Zum Startbildschirm hinzufügen".
- iPhone (Safari): Seite öffnen, Teilen-Symbol, "Zum Home-Bildschirm".

Danach startet die App wie eine normale App im Vollbild, auch ohne Netz.

## Wichtig zu den Daten
- Die Daten hängen an der Adresse der App. Bei Umzug auf eine andere Adresse vorher im Menü exportieren und danach importieren.
- Deinstalliert man die App oder löscht die Browserdaten, sind die Trainings weg. Deshalb regelmäßig über das Menü exportieren.

## Update ausrollen
1. Prototyp ändern, dann `python3 build.py` (im Projektordner) und `www/` hierher kopieren.
2. In `www/sw.js` die Zeile `const CACHE='satztracker-v1'` hochzählen (v2, v3 ...).
3. Dateien neu hochladen. Die Handys holen sich das Update beim nächsten Start mit Netz.

## Später: echte Store-App
Dieselben Dateien lassen sich mit Capacitor in eine Android- und iOS-App verpacken (Play Store / App Store). Dafür nötig: Android Studio, für iOS ein Mac mit Xcode, Google-Play-Entwicklerkonto (einmalig 25 $) und Apple Developer Program (99 $ pro Jahr).
