# Doyle_Chronicles
Repo for the game Doyle's Chronicles

## Développement

Prérequis : Node.js `^20.19.0` ou `>=22.12.0` (exigence de Vite 8).

```sh
npm install
npm run dev        # serveur de développement Vite
npm run build      # vérification TypeScript puis build dans dist/
npm run preview    # sert le build de dist/
```

Pile : Phaser 3.90.0, TypeScript 7.0.2, Vite 8.4.4. Résolution logique 480×270, échelle entière (×4 sur 1920×1080), WebGL, `pixelArt` et `roundPixels` activés, logique à pas fixe de 60 Hz.
