// Starting widgets for the builder.
// type = what the card renders, size = how much grid space it takes.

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
