# SHADOW GRID — iPad & Web-Demo

Komplett eigenständige, offline-fähige Web-App (ohne externe CDNs) für das psychologische Hidden-Movement-Brettspiel **SHADOW GRID** (1–2 Spieler, optimiert für iPad Pass & Play).

## Enthaltene Dateien
- `index.html` — Vollständiges Spiel (HTML + CSS + JS in einer Datei)
- `manifest.json` & `icon.svg` — iPad Home-Bildschirm / Vollbild-App-Konfiguration
- `sw.js` — Service Worker: lädt mit Internet immer die neueste Version, ohne Internet die gespeicherte. Bei jeder neuen Version die Nummer in `CACHE` erhöhen
- `.nojekyll` — Deaktiviert Jekyll auf GitHub Pages für schnelles, direktes Ausliefern

---

## 1. Auf GitHub hochladen & GitHub Pages aktivieren

1. Erstelle auf GitHub ein neues Repository (z. B. `shadow-grid`, Sichtbarkeit **Public**).
2. Entpacke diese ZIP-Datei und lade **alle enthaltenen Dateien** direkt ins Hauptverzeichnis (`root`) des Repositories hoch (per **Add file → Upload files** oder `git push`).
3. Gehe im Repository zu **Settings → Pages**.
4. Wähle unter **Build and deployment → Source** `Deploy from a branch`, dann Branch **`main`** und Ordner **`/ (root)`** → **Save**.

---

## 2. Eigene Subdomain verknüpfen (z. B. `spiel.deinedomain.de`)

### Schritt A: DNS-Eintrag bei deinem Domain-Anbieter anlegen
Lege bei deinem Domain-Provider (z. B. IONOS, Strato, All-Inkl, Cloudflare, Hetzner) einen **CNAME-Eintrag** an:

| Typ | Name / Host | Wert / Ziel |
| :--- | :--- | :--- |
| `CNAME` | `spiel` *(dein gewünschter Subdomain-Name)* | `<dein-github-benutzername>.github.io` |

*(Bei Cloudflare bitte für die Einrichtung kurz auf "Nur DNS / graue Wolke" stellen, damit GitHub das SSL-Zertifikat ausstellen kann.)*

### Schritt B: Subdomain in GitHub Pages eintragen
1. Gehe in deinem Repository wieder zu **Settings → Pages**.
2. Trage unter **Custom domain** deine komplette Subdomain ein (z. B. `spiel.deinedomain.de`) und klicke auf **Save**.
   *(GitHub legt dadurch automatisch die `CNAME`-Datei im Repository an.)*
3. Sobald der DNS-Check grün ist (dauert meist 2–15 Minuten), setze den Haken bei **Enforce HTTPS**.

---

## 3. Auf dem iPad wie eine native App spielen

1. Öffne deine Subdomain (z. B. `https://spiel.deinedomain.de`) in **Safari** auf dem iPad.
2. Tippe oben rechts auf **Teilen** (Quadrat mit Pfeil) → **Zum Home-Bildschirm**.
3. Starte **SHADOW GRID** über das neue App-Icon: Es läuft im Vollbild ohne Safari-Leiste und funktioniert danach dank Service Worker sogar **komplett offline**.
