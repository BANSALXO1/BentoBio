// widgets.js
//
// A simple JavaScript array of objects.
// Each object represents one widget card in the Bento grid.
//
// Every widget has:
//   id   — a unique number so React can track each item (.map key)
//   type — decides what kind of card to render (about, social, project, music, image)
//   size — decides how much space the card takes in the Bento grid:
//          'small'  → 1 column x 1 row
//          'medium' → 2 columns x 1 row
//          'wide'   → 2 columns x 2 rows
//          'tall'   → 1 column x 2 rows
//
// So type controls the CONTENT of a card,
// and size controls the LAYOUT of a card.
//
// Each type also has its own fields.
// For example, a "music" widget has song and artist,
// while a "project" widget has description and linkText.
//
// A "social" widget has a links array. Each link is a small object
// with a name and a url, so the card can render real clickable links.
// An "image" widget has an imageUrl. When it is empty the card
// shows a placeholder instead of a picture.

const widgets = [
  {
    id: 1,
    type: 'about',
    size: 'medium',
    title: 'About',
    text: 'Passionate about design, code, and building beautiful digital experiences that bring ideas to life.',
  },
  {
    id: 2,
    type: 'social',
    size: 'small',
    title: 'Connect',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/',
      },
      {
        name: 'LinkedIn',
        url: 'https://linkedin.com/',
      },
      {
        name: 'Instagram',
        url: 'https://instagram.com/',
      },
    ],
  },
  {
    id: 3,
    type: 'project',
    size: 'medium',
    tag: 'Featured',
    title: 'My Cool Project',
    description:
      'A full-stack web app built with React and Node.js that helps creators manage their content.',
    linkText: 'View project →',
  },
  {
    id: 4,
    type: 'music',
    size: 'small',
    title: 'Now Playing',
    song: 'Midnight City',
    artist: 'M83',
  },
  {
    id: 5,
    type: 'image',
    size: 'small',
    title: 'Photo',
    imageUrl: '',
  },
];

export default widgets;
