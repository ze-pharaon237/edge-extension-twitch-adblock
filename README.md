# NgBlays - Twitch Adblock

Petit bloqueur de publicités **léger** pour Twitch, en extension Microsoft Edge (Manifest V3).

- Sur `twitch.tv`, le content script injecte `twitch-videoad.js` dans la page, qui remplace le flux vidéo pendant les pubs.
- La popup permet d'activer / désactiver le blocage.

## Crédits

Le bloqueur lui-même (`twitch-videoad.js`) **n'est pas mon travail** : il vient du projet
[**pixeltris/TwitchAdSolutions**](https://github.com/pixeltris/TwitchAdSolutions)
(script `video-swap-new`, version indiquée en tête du fichier), sous licence MIT
(voir [LICENSE-TwitchAdSolutions](LICENSE-TwitchAdSolutions)).
Seule modification : une ligne de log à l'activation.

Cette extension n'en est qu'un emballage : injection du script, popup on/off, icônes.
