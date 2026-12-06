// VIDÉOS — pas un jeu à deux : une page de recherche YouTube (tout se passe dans index.html).
// Les vidéos s'ouvrent sur www.yout-ube.com. Cette fiche sert seulement à faire apparaître la carte sur l'accueil.

module.exports = {
  name: 'Vidéos',
  emoji: '📺',
  description: 'Cherche une vidéo YouTube et regarde-la sur yout-ube.com.',
  color: '#e62117',
  maxPlayers: 1,
  init: () => ({}),
  onMessage: () => false,
  view: () => ({}),
};
