import { useEffect, useState } from 'react';
import { Icons } from './icons';
import { profile, cert, links, work, openSource, blog, posts, principles, stack, timeline, projects } from './data';
import photo from './assets/profile.jpg';

const pad = (n) => String(n).padStart(2, '0');

// "Dec 2, 2026". UTC so a midnight-GMT pubDate doesn't slip to the day before in the Americas.
const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const toDate = (d) => { const t = new Date(d); return Number.isNaN(t.getTime()) ? null : t; };

const MAX_POSTS = 4;
const BLOG_ORIGIN = new URL(blog.home).origin;

function parseFeed(xml) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  if (doc.querySelector('parsererror')) return [];
  const text = (item, tag) => item.querySelector(tag)?.textContent.trim() || '';
  return [...doc.querySelectorAll('item')]
    .map((item) => ({
      title: text(item, 'title'),
      description: text(item, 'description'),
      href: text(item, 'link'),
      date: text(item, 'pubDate'),
    }))
    // only links back to the blog itself
    .filter((p) => { try { return p.title && new URL(p.href).origin === BLOG_ORIGIN; } catch { return false; } })
    .slice(0, MAX_POSTS);
}

// Static list first (no empty flash), swapped for the live RSS items once they load.
function useLatestPosts() {
  const [list, setList] = useState(() => posts.slice(0, MAX_POSTS));
  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    fetch(blog.feed, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`feed ${r.status}`))))
      .then((xml) => { const items = parseFeed(xml); if (items.length) setList(items); })
      .catch(() => {}) // keep the static list
      .finally(() => clearTimeout(timer));
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, []);
  return list;
}

function Section({ id, mood, label, title, children }) {
  return (
    <section id={id} data-mood={mood} className="section">
      <header className="section-head reveal">
        <span className="label">{label}</span>
        {title && <h2>{title}</h2>}
      </header>
      {children}
    </section>
  );
}

export default function App() {
  const latest = useLatestPosts();

  // gentle fade-up as things enter
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const email = links.find((l) => l.icon === 'mail');

  return (
    <>
      <nav className="nav">
        <a href="#top" className="brand">Nakulan T</a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#path">Experience</a>
          <a href={blog.home} className="nav-blog">Blog</a>
          <a href="#contact" className="nav-cta">Contact</a>
        </div>
      </nav>

      <main className="page">
        <section id="top" data-mood="hero" className="hero">
          <div className="hero-meta reveal">
            <img src={photo} alt="Nakulan T" className="avatar" width="240" height="240" />
            <div className="hero-who">
              <div className="hero-role">{profile.role} at {profile.company}</div>
              <div className="hero-loc">{profile.location}</div>
            </div>
            <a className="cert" href={cert.href} target="_blank" rel="noreferrer"
                title={`Issued ${cert.issued} · valid until ${cert.expires} · validation number ${cert.validation}`}>
                <span className="cert-check" aria-hidden="true">✓</span>
                {cert.name}
              </a>
          </div>
          <h1 className="hero-title reveal">
            I solve business problems with AI and <em>prove the answer holds</em>.
          </h1>
          <p className="hero-lede reveal">
            I pin down what the business actually needs, test the options against real data and ship what
            holds up: pricing models, agentic GenAI on AWS, LLM observability and real-time computer vision.
          </p>
          <div className="hero-actions reveal">
            <a className="btn btn-dark" href={email.href}>Say hello</a>
            <a className="btn" href="#work">See the work ↓</a>
          </div>
        </section>

        <Section id="work" mood="work" label="Selected work" title="Hard problems I worked out, and what shipped.">
          <ol className="work">
            {work.map((w, i) => (
              <li key={w.id} className="work-item reveal">
                <span className="work-n">{pad(i + 1)}</span>
                <div className="work-main">
                  <div className="work-head">
                    <h3>{w.title}</h3>
                    <Icons list={w.icons} />
                  </div>
                  <div className="work-cols">
                    <div>
                      <span className="mini">Problem</span><p>{w.problem}</p>
                      {w.part && <><span className="mini mini-gap">My part</span><p>{w.part}</p></>}
                    </div>
                    <div><span className="mini">How I solved it</span><p>{w.solution}</p></div>
                  </div>
                  <ul className="tags">{w.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  {w.link && (
                    <a className="work-link" href={w.link.href} target="_blank" rel="noreferrer">{w.link.label} ↗</a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="open-source" mood="oss" label="Open source" title="Tools I've published for others to use.">
          <ul className="oss">
            {openSource.map((o) => (
              <li key={o.name} className="reveal">
                <div className="oss-head">
                  <h3 className="pj-name">{o.name}</h3>
                  <span className="oss-end">
                    <Icons list={o.icons} />
                    <span className="oss-where">{o.where}</span>
                  </span>
                </div>
                {o.pkg && <span className="oss-pkg">{o.pkg}</span>}
                <p className="oss-text">{o.text}</p>
                <div className="oss-links">
                  <a href={o.href} target="_blank" rel="noreferrer">{o.hrefLabel} <span aria-hidden="true">↗</span></a>
                  <a href={o.post}>Read the post <span aria-hidden="true">→</span></a>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="writing" mood="writing" label="Writing" title="Notes on AI agents, CI pipelines and developer tools.">
          {/* one reveal on the list: items swapped in from the feed are new nodes and must not start hidden */}
          <ul className="projects posts reveal">
            {latest.map((p) => {
              const d = toDate(p.date);
              return (
                <li key={p.href}>
                  <a href={p.href}>
                    {d && <time className="pj-stack" dateTime={d.toISOString().slice(0, 10)}>{dateFmt.format(d)}</time>}
                    <span className="pj-name">{p.title}</span>
                    {p.description && <span className="pj-note">{p.description}</span>}
                    <span className="pj-go" aria-hidden="true">→</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a className="more reveal" href={blog.home}>All posts →</a>
        </Section>

        <Section id="method" mood="method" label="How I work">
          <ol className="method">
            {principles.map((p) => (
              <li key={p.title} className="reveal">
                <span className="method-n">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" mood="projects" label="Side projects" title="Things I built to learn.">
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.name} className="reveal">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer">
                    <span className="pj-name">{p.name}</span>
                    <span className="pj-stack">{p.stack}</span>
                    <span className="pj-note">{p.note}</span>
                    <span className="pj-end">
                      <Icons list={p.icons} />
                      <span className="pj-go" aria-hidden="true">↗</span>
                    </span>
                  </a>
                ) : (
                  <div className="pj-row">
                    <span className="pj-name">{p.name}</span>
                    <span className="pj-stack">{p.stack}</span>
                    <span className="pj-note">{p.note}</span>
                    <span className="pj-end"><Icons list={p.icons} /></span>
                  </div>
                )}
                {p.post && (
                  <div className="oss-links pj-links">
                    <a href={p.post}>Read the post →</a>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" mood="stack" label="Toolkit">
          <div className="stack">
            {stack.map((g) => (
              <div key={g.group} className="stack-g reveal">
                <h3>{g.group}</h3>
                <p>{g.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="path" mood="path" label="Experience & education">
          <ol className="path">
            {timeline.map((t) => (
              <li key={t.title} className="reveal">
                <span className="path-when">{t.when}</span>
                <div>
                  <h3>{t.title}</h3>
                  <span className="path-org">{t.org}</span>
                  <p>{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <section id="contact" data-mood="contact" className="contact">
          <span className="label reveal">Contact</span>
          <h2 className="contact-title reveal">Have a problem worth solving? <em>Let's talk.</em></h2>
          <a className="contact-mail reveal" href={email.href}>{email.handle}</a>
          <ul className="contact-links reveal">
            {links.filter((l) => l.icon !== 'mail').map((l) => (
              <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer">{l.label} <span>{l.handle}</span></a></li>
            ))}
          </ul>
        </section>

        <footer className="footer">© {new Date().getFullYear()} Nakulan T · Built with React and Three.js</footer>
      </main>
    </>
  );
}
