import './Templates.css';

const templates = [
  {
    name: 'Creative portfolio',
    description: 'A balanced page for showing work, personality, and places to connect.',
    accent: 'templates__visual--violet',
    blocks: ['templates__block--large', 'templates__block--small', 'templates__block--wide'],
  },
  {
    name: 'Developer profile',
    description: 'A focused structure for featured projects, skills, and open-source links.',
    accent: 'templates__visual--teal',
    blocks: ['templates__block--small', 'templates__block--large', 'templates__block--wide'],
  },
  {
    name: 'Social hub',
    description: 'A simple, link-forward layout for sharing your work and online presence.',
    accent: 'templates__visual--coral',
    blocks: ['templates__block--wide', 'templates__block--small', 'templates__block--small'],
  },
];

function Templates() {
  return (
    <section className="templates">
      <header className="templates__header">
        <p className="templates__eyebrow">Page structures</p>
        <h1>Templates for the next version of your Bento.</h1>
        <p>
          These layout directions are ready for the builder workflow. Applying
          a template is a planned future Builder capability.
        </p>
      </header>

      <div className="templates__grid">
        {templates.map((template) => (
          <article className="templates__card" key={template.name}>
            <div className={`templates__visual ${template.accent}`} aria-hidden="true">
              {template.blocks.map((block, index) => (
                <span className={`templates__block ${block}`} key={`${template.name}-${index}`} />
              ))}
            </div>
            <div className="templates__card-content">
              <span className="templates__coming-soon">Structure preview</span>
              <h2>{template.name}</h2>
              <p>{template.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Templates;
