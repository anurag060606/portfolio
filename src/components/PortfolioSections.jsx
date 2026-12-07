import { ARTICLES, JOBS, PROJECTS, VOLUNTEERING, PUBLICATIONS } from "../data.js";

export function Panel({ src, label = "Your image here" }) {
  return (
    <div className="holder">
      {src ? <img src={src} alt="" /> : <div className="ph">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="1.7" /><path d="M4 18l5.5-5.5L13 16l3-3 4 4" />
        </svg>
        <span>{label}</span>
      </div>}
    </div>
  );
}

export function Projects({ limit }) {
  const items = limit ? PROJECTS.slice(0, limit) : PROJECTS;

  return (
    <div className="rows">
      {items.map((project) => {
        const content = <>
          <Panel src={project.cover} />
          <div>
            <span className="t">{project.t}</span>
            <p className="d">{project.d}</p>
            <p className="m">{project.m}</p>
          </div>
        </>;

        return project.hasDetail === false ? (
          <div className="row" key={project.slug}>
            {content}
          </div>
        ) : (
          <a
            href={`#project/${project.slug}`}
            className="row"
            key={project.slug}
          >
            {content}
          </a>
        );
      })}
    </div>
  );
}

export function Articles({ limit }) {
  const items = limit ? ARTICLES.slice(0, limit) : ARTICLES;

  return <div className="grid3">
    {items.map((article) => (
      <a href={`#article/${article.slug}`} key={article.slug}>
        <Panel src={article.cover} />
        <span className="t">{article.t}</span>
        <p className="d">{article.d}</p>
        <p className="m">{article.m}</p>
      </a>
    ))}
  </div>;
}

export function Jobs() {
  return <div className="exp">{JOBS.map((job, index) => (
    <div className="job" key={`${job.org}-${index}`}>
      <div className="logo">
        {job.img && <img src={job.img} alt={job.org} />}
      </div>
      <div><h3>{job.org}</h3>
      {job.roles.map(([role, date], roleIndex) => <div className="r" key={`${role}-${roleIndex}`}>{role}<span>{date}</span></div>)}
    </div></div>
  ))}</div>;
}

export function Volunteering() {
  return <div className="exp">
    {VOLUNTEERING.map((item, index) => (
      <div className="job" key={`${item.org}-${index}`}>
        <div className="logo">
          {item.img && <img src={item.img} alt={item.org} />}
        </div>
        <div>
          <h3>{item.org}</h3>
          {item.roles.map(([role, date], roleIndex) => (
            <div className="r" key={`${role}-${roleIndex}`}>
              {role}<span>{date}</span>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>;
}


export function Publications() {
  return (
    <div className="rows">
      {PUBLICATIONS.map((paper) => (
        <div className="row" key={paper.slug}>
          <div>
            <span className="t">{paper.t}</span>
            <p className="d">{paper.d}</p>
            <p className="m">{paper.m}</p>

            <p className="d">
              <strong>Authors:</strong> {paper.authors.join(", ")}
            </p>

            <p className="d">
              <strong>Venue:</strong> {paper.venue}
            </p>

            <p className="m">{paper.status}</p>

            <div className="paper-links">
              {paper.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}



export function Button({ href, children }) { return <a className="btn" href={href}>{children}</a>; }
export function SimplePage({ title, children }) { return <section><h1 className="page-h">{title}</h1>{children}</section>; }
