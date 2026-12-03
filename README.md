# Cookie Viewer

**English** · [Italiano](#italiano)

Safari extension for iPhone that shows, copies (as JSON) and deletes the cookies of the open site, HttpOnly cookies included. Available in English and Italian (follows the iPhone's language).

- `extension/` — extension source (Manifest V3)
- `Cookie Viewer/` — Xcode project of the iOS app that contains it

## Install
1. Open `Cookie Viewer/Cookie Viewer.xcodeproj` in Xcode, pick your Team in *Signing & Capabilities* (app and extension) and replace `com.example.cookieviewer` with your own bundle ID (the extension must stay `<your-id>.Extension`).
2. Connect your iPhone and press ▶︎.
3. Settings → Apps → Safari → Extensions → Cookie Viewer: turn it on and allow "Other Websites".

---

## Italiano

Estensione Safari per iPhone che mostra, copia (JSON) ed elimina i cookie del sito aperto, inclusi quelli HttpOnly. Disponibile in italiano e inglese (segue la lingua dell'iPhone).

- `extension/` — codice dell'estensione (Manifest V3)
- `Cookie Viewer/` — progetto Xcode dell'app iOS che la contiene

## Installazione
1. Apri `Cookie Viewer/Cookie Viewer.xcodeproj` in Xcode, scegli il tuo Team in *Signing & Capabilities* (app ed estensione) e sostituisci `com.example.cookieviewer` con un bundle ID tuo (l'estensione deve restare `<tuo-id>.Extension`).
2. Collega l'iPhone e premi ▶︎.
3. Impostazioni → App → Safari → Estensioni → Cookie Viewer: attivala e consenti "Altri siti web".
