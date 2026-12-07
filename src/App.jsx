import { useEffect, useState } from "react";
import { ARTICLES, BACKGROUND, NAV, PROJECTS, VOLUNTEERING, JOBS, PUBLICATIONS } from "./data.js";
import { Articles, Button, Jobs, Projects, SimplePage, Volunteering, Publications } from "./components/PortfolioSections.jsx";

function useRoute() {
  const getRoute = () => window.location.hash.replace(/^#/, "");
  const [route, setRoute] = useState(getRoute);
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);
  return route;
}

function Clock() {
  const formatTime = () => new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata",
  }).format(new Date());
  const [time, setTime] = useState(formatTime);
  useEffect(() => {
    const intervalId = window.setInterval(() => setTime(formatTime()), 15000);
    return () => window.clearInterval(intervalId);
  }, []);
  return <span>{time} IST</span>;
}


function Home() {
  return <>
    <div className="hero">
      <div className="hero-text">
        <h1>
          <span className="yellow-highlight">Yello ...</span>
        </h1>

        <p>
          I am <strong>Anurag Sinha</strong>, a student working on ML,
          software-hardware co-design and parallel computing, pursuing
          a UG degree in Electronics and Communication Engineering
          at NIT Jalandhar.
        </p>

        <p className="it">
          Currently exploring efficient computing architectures and
          low level systems.
        </p>
      </div>
    </div>

    <section>
      <h2><u>Selected Projects</u></h2>
      <Projects limit={3}/>
      <div className="more">
        <a className="pill" href="#projects">
          See all projects <i>→</i>
        </a>
      </div>
    </section>

    <section>
      <h2><u>Experience</u></h2>
      <Jobs />
    </section>

    <section>
      <h2><u>Selected Articles</u></h2>
      <Articles limit={3}/>
      <div className="more">
        <a className="pill" href="#articles">
          See all articles <i>→</i>
        </a>
      </div>
    </section>

    <section>
      <h2><u>Background</u></h2>
      <div className="bg-list">
        {BACKGROUND.map((item) => (
          <div className="bg-row" key={item.year}>
            <div className="bg-logo">
              <img src={item.img} alt={`${item.name} logo`} />
            </div>

            <div className="bg-info">
              <div className="bg-n">{item.name}</div>
              <div className="bg-y">{item.year}</div>
              <div className="bg-s">{item.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </>;
}


function DetailBack({ href, children }) {
  return <a className="detail-back" href={href}>← {children}</a>;
}

function ProjectDetail({ project }) {
  return <article className="detail-page project-detail">
    <DetailBack href="#projects">All projects</DetailBack>
    <div className="detail-kicker">{project.category || "PROJECT"}</div>
    <h1 className="detail-title">{project.t}</h1>
    <p className="detail-lede">{project.d}</p>
    <div className="detail-meta">{project.m}</div>
    {project.cover && <figure className="detail-cover"><img src={project.cover} alt={`${project.t} cover`} /></figure>}
    <section className="detail-section"><h2>Overview</h2><p>{project.overview}</p></section>
    {project.role && <section className="detail-section"><h2>My contribution</h2><p>{project.role}</p></section>}
    {(project.sections || []).map((section, index) => <section className="detail-section" key={`${section.heading}-${index}`}>
      <h2>{section.heading}</h2><p>{section.body}</p>
    </section>)}
    {project.images?.length > 0 && <section className="detail-section"><h2>Gallery</h2><div className="detail-gallery">{project.images.map((image, index) => {
      const src = typeof image === "string" ? image : image.src;
      const caption = typeof image === "string" ? "" : image.caption;
      return <figure key={`${src}-${index}`}><img src={src} alt={caption || `${project.t} image ${index + 1}`} />{caption && <figcaption>{caption}</figcaption>}</figure>;
    })}</div></section>}
    {project.stack?.length > 0 && <section className="detail-section"><h2>Tools and technologies</h2><div className="tech-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></section>}
    {project.links?.length > 0 && <section className="detail-section"><h2>Links</h2><div className="detail-links">{project.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div></section>}
  </article>;
}

function ArticleBlock({ block, index }) {
  switch (block.type) {
    case "heading": return <h2 key={index}>{block.text}</h2>;
    case "list": return <ul key={index}>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
    case "image": return <figure className="article-image" key={index}><img src={block.src} alt={block.alt || ""} />{block.caption && <figcaption>{block.caption}</figcaption>}</figure>;
    case "code": return <pre key={index}><code>{block.text}</code></pre>;
    default: return <p key={index}>{block.text}</p>;
  }
}

function ArticleDetail({ article }) {
  return <article className="detail-page article-detail">
    <DetailBack href="#articles">All articles</DetailBack>
    <div className="detail-kicker">ARTICLE</div>
    <h1 className="detail-title">{article.t}</h1>
    <p className="detail-lede">{article.d}</p>
    <div className="detail-meta">{article.m}{article.readTime ? ` · ${article.readTime}` : ""}</div>
    {article.cover && <figure className="detail-cover"><img src={article.cover} alt={`${article.t} cover`} /></figure>}
    <div className="article-body">{(article.content || []).map((block, index) => <ArticleBlock block={block} index={index} key={index} />)}</div>
  </article>;
}

function Page({ route }) {
  const [kind, slug] = route.split("/");
  if (kind === "project" && slug) {
    const project = PROJECTS.find((item) => item.slug === slug);
    return project ? <ProjectDetail project={project} /> : <SimplePage title="Project not found"><p className="d">This project may have been moved or removed.</p><DetailBack href="#projects">Back to projects</DetailBack></SimplePage>;
  }
  if (kind === "article" && slug) {
    const article = ARTICLES.find((item) => item.slug === slug);
    return article ? <ArticleDetail article={article} /> : <SimplePage title="Article not found"><p className="d">This article may have been moved or removed.</p><DetailBack href="#articles">Back to articles</DetailBack></SimplePage>;
  }
  switch (route) {
    case "projects": return <SimplePage title="Projects"><Projects /></SimplePage>;
    case "experience": return (<SimplePage title="Experience"><Jobs /></SimplePage>);
    case "articles": return <SimplePage title="Articles"><Articles /></SimplePage>;
    case "publications": return (<SimplePage title="Publications"><Publications /></SimplePage>);
    case "volunteering": return <SimplePage title="Volunteering"><Volunteering /></SimplePage>;
    case "resume":
      return (
        <SimplePage title="Resume">
          <div className="resume-actions">
            <a
              className="btn"
              href={`${import.meta.env.BASE_URL}assets/resume.pdf`}
              download="Anurag_Sinha_Resume.pdf"
            >
              Download Resume ↓
            </a>

            <a
              className="resume-open"
              href={`${import.meta.env.BASE_URL}assets/resume.pdf`}
              target="_blank"
              rel="noreferrer"
            >
              Open in new tab ↗
            </a>
          </div>

          <div className="resume-viewer">
            <iframe
              src={`${import.meta.env.BASE_URL}assets/resume.pdf`}
              title="Anurag Sinha Resume"
              width="100%"
              height="900"
            />
          </div>
        </SimplePage>
      );
    default: return <Home />;
  }
}

function Footer() {
  return <footer><div className="wrap">
    <div className="ft-grid"><div className="ft-label">Let&apos;s talk<br />engineering</div><div className="ft-heading"><h2 className="ft-h">Got something for me?</h2><a className="ft-btn" href="mailto:anuragofficial059@gmail.com">SMTP("Hello!")</a></div></div>
    <div className="ft-grid ft-links"><div><a href="#resume">CV ↗</a><a href="mailto:anuragofficial059@gmail.com">Contact ↗</a><a href="https://www.linkedin.com/in/anuragsinha6/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div><div><a href="#">Main</a><a href="#projects">Projects</a><a href="#articles">Articles</a></div><div><span>Ahmedabad, India</span><Clock /><a href="#" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a></div></div>
    <div className="ft-big" aria-hidden="true">anurag</div>
  </div></footer>;
}

export default function App() {
  const route = useRoute();
  const isDetail = route.startsWith("project/") || route.startsWith("article/");
  return <>
    <header><div className="wrap header-inner"><a className="brand" href="#">Anurag</a><nav aria-label="Main navigation">{NAV.map(([key, label]) => <a key={key} href={`#${key}`} className={route === key ? "on" : ""}>{label}</a>)}</nav></div></header>
    <main className={`wrap ${isDetail ? "detail-main" : ""}`}><Page route={route} /></main>
    <Footer />
  </>;
}
