# Cookie Viewer

Estensione Safari per iPhone che mostra, copia (JSON) ed elimina i cookie del sito aperto, inclusi quelli HttpOnly.

- `extension/` — codice dell'estensione (Manifest V3)
- `Cookie Viewer/` — progetto Xcode dell'app iOS che la contiene

## Installazione
1. Apri `Cookie Viewer/Cookie Viewer.xcodeproj` in Xcode e scegli il tuo Team in *Signing & Capabilities* (app ed estensione) e sostituisci `com.example.cookieviewer` con un bundle ID tuo (l'estensione deve restare `<tuo-id>.Extension`).
2. Collega l'iPhone e premi ▶︎.
3. Impostazioni → App → Safari → Estensioni → Cookie Viewer: attivala e consenti "Altri siti web".
