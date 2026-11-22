import contentData from '../CONTENT_DATA.json';
import { SectionHeading } from './ui';

const IT_PROJECTS = ['outlook-sync-repair', 'intel-platform-diagnostics', 'homelab-environment', 'custom-pc-build'];
const SOFTWARE_PROJECTS = ['freddo-index', 'interview-help', 'freelance-portfolio-client', 'hjelply'];

// Only years the content already states. The rest stay blank rather than guessed:
// the Analyser shipped in Mar 2026, the home lab runs from 2022, and the Outlook
// fix was at VantageUAV (Sep 2021 to Mar 2022).
const YEARS = {
  'job-application-analyzer': '2026',
  'homelab-environment': 'Since 2022',
  'outlook-sync-repair': '2021 to 2022',
};

const byId = (id) => contentData.projects.find((p) => p.id === id);

function Links({ links }) {
  if (!links || (!links.demo && !links.github)) return null;
  return (
    <span className="flex flex-wrap gap-x-4">
      {links.demo && (
        <a className="inline-link" href={links.demo} target="_blank" rel="noopener noreferrer">
          Open app
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
      {links.github && (
        <a className="inline-link" href={links.github} target="_blank" rel="noopener noreferrer">
          View code
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </span>
  );
}

// The short last sentence of a tagline, like "It wasn't.", sits under it as a dry aside
function splitAside(text) {
  const i = text.lastIndexOf('. ');
  const last = i > -1 ? text.slice(i + 2) : '';
  return last && last.length <= 16 ? [text.slice(0, i + 1), last] : [text, null];
}

// Support work: a loose two-column list, no boxes. Status and year as a small label on top
function Fix({ project }) {
  const { id, title, tagline, status_label: status } = project;
  const year = YEARS[id];
  const [line, aside] = splitAside(tagline);
  return (
    <li id={id}>
      <p className="m-0 text-fine font-semibold uppercase tracking-[0.06em] text-anodised">
        {[status, year].filter(Boolean).join(', ')}
      </p>
      <h3 className="mt-0.5 mb-0 text-[1.1875rem] font-semibold leading-snug text-text">{title}</h3>
      <p className="mt-1.5 mb-0 max-w-[60ch] text-text-2">{line}</p>
      {aside && <p className="mt-2 mb-0 text-note italic text-anodised">{aside}</p>}
    </li>
  );
}

// The other software: name, one line, links, with a hairline between rows
function BuiltRow({ project }) {
  const { id, title, tagline, links } = project;
  return (
    <li id={id} className="border-b border-silver-lo py-4 first:pt-0">
      <h4 className="m-0 text-[1.125rem] font-semibold leading-snug text-text">{title}</h4>
      <p className="mt-1 mb-0 max-w-[60ch] text-text-2">{tagline}</p>
      <Links links={links} />
    </li>
  );
}

function Projects() {
  const flagship = byId('job-application-analyzer');
  return (
    <>
      {/* Support work first, on sage, straight after the hero's hills */}
      <div className="band band-sage">
        <section id="projects" aria-labelledby="projects-title" className="wrap pb-16 lg:pb-20">
          <div className="grid-12 gap-y-8">
            <SectionHeading id="projects-title" title="Support work" intro="The faults I've fixed and the setup I practise on." />
            <ul className="col-span-full m-0 grid list-none gap-x-16 gap-y-10 p-0 lg:grid-cols-2">
              {IT_PROJECTS.map((pid) => <Fix key={pid} project={byId(pid)} />)}
            </ul>
          </div>
        </section>
      </div>
      <div className="band-end" aria-hidden="true" />

      {/* Then the things I've built: the Analyser on the left, the rest as a list beside it */}
      <div className="band">
        <section aria-labelledby="built-title" className="wrap pb-16 lg:pb-20">
          <div className="grid-12 gap-y-8">
            <SectionHeading id="built-title" title="Things I've built" />
            <article id="job-application-analyser" aria-labelledby="flagship-title" className="col-span-full lg:col-span-5">
              <p className="m-0 text-fine font-semibold uppercase tracking-[0.06em] text-anodised">{flagship.status_label}</p>
              <h3 id="flagship-title" className="mt-2 mb-0 text-[1.625rem] font-semibold leading-tight text-text">{flagship.title}</h3>
              <p className="mt-2.5 mb-0 text-text">{flagship.tagline}.</p>
              <p className="mt-3 mb-0 max-w-[52ch] text-text-2">
                Scoring runs in your browser. The cover letter and CV suggestions send your CV details and the job description to Anthropic, using your own API key.
              </p>
              <div className="mt-1"><Links links={flagship.links} /></div>
              {flagship.how_built && (
                <div className="mt-4">
                  <h4 className="m-0 text-note font-semibold text-text">How it was built</h4>
                  {flagship.how_built.split('\n\n').map((para) => (
                    <p key={para.slice(0, 24)} className="mt-1 mb-0 max-w-[60ch] text-note text-text-2">{para}</p>
                  ))}
                </div>
              )}
            </article>
            <ul className="col-span-full m-0 list-none p-0 lg:col-span-7">
              {SOFTWARE_PROJECTS.map((pid) => <BuiltRow key={pid} project={byId(pid)} />)}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}

export default Projects;
