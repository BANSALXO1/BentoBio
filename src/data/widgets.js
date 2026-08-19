// widgets.js
//
// A simple JavaScript array of objects.
// Each object represents one widget card in the Bento grid.
//
// Every widget has:
//   id   — a unique number so React can track each item (.map key)
//   type — decides what kind of card to render (about, social, project, music, image)
//
// Each type also has its own fields.
// For example, a "music" widget has song and artist,
// while a "project" widget has description and linkText.

const widgets = [
  {
    id: 1,
    type: 'about',
    title: 'About',
    text: 'Passionate about design, code, and building beautiful digital experiences that bring ideas to life.',
  },
  {
    id: 2,
    type: 'social',
    title: 'Connect',
    links: ['GitHub', 'LinkedIn', 'Twitter'],
  },
  {
    id: 3,
    type: 'project',
    tag: 'Featured',
    title: 'My Cool Project',
    description:
      'A full-stack web app built with React and Node.js that helps creators manage their content.',
    linkText: 'View project →',
  },
  {
    id: 4,
    type: 'music',
    title: 'Now Playing',
    song: 'Midnight City',
    artist: 'M83',
  },
  {
    id: 5,
    type: 'image',
    title: 'Photo',
  },
];

export default widgets;
