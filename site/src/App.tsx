import { useEffect, useState, type ReactNode } from "react";
import { content, dataSourceUrl, repositoryUrl, type Language } from "./content";
import { screenshots, snippets, videos } from "./media";

const storageKey = "portfolio-language";

/** Links to other pages open in a new tab; in-page anchors stay in place. */
function Link({ href, newTabLabel, children }: { href: string; newTabLabel: string; children: ReactNode }) {
  if (!/^https?:/.test(href)) return <a href={href}>{children}</a>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> ({newTabLabel})</span>
    </a>
  );
}

function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "en" || saved === "es") return saved;
  } catch {
    // Storage can be unavailable; fall back to the browser language.
  }
  return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
}

export function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const text = content[language];
  const newTab = text.newTab;
  const hasReport = __EMBED_URL__ !== "";

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = text.documentTitle;
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // Remembering the choice is optional.
    }
  }, [language, text]);

  const stages = [
    { ...text.stages.source, ready: true, href: dataSourceUrl },
    { ...text.stages.sql, ready: __EVIDENCE__.sql > 0, href: `${repositoryUrl}/tree/main/sql` },
    {
      ...text.stages.model,
      ready: __EVIDENCE__.model > 0,
      href: `${repositoryUrl}/tree/main/powerbi`,
    },
    { ...text.stages.report, ready: hasReport || __EVIDENCE__.report > 0, href: "#report" },
  ];

  return (
    <>
      <header className="hero">
        <div className="wrap">
          <nav className="top" aria-label="Language">
            {(["en", "es"] as const).map((option) => (
              <button
                key={option}
                type="button"
                lang={option}
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
              >
                {option === "en" ? "English" : "Español"}
              </button>
            ))}
          </nav>
          <h1>{text.title}</h1>
          <p className="intro">{text.intro}</p>

          <h2 className="visually-hidden">{text.lineage}</h2>
          <ol className="lineage">
            {stages.map((stage) => (
              <li key={stage.name} data-ready={stage.ready}>
                <h3>{stage.name}</h3>
                <p className="status">{stage.ready ? text.available : text.inProgress}</p>
                <p>{stage.text}</p>
                <Link href={stage.href} newTabLabel={newTab}>
                  {stage.link}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </header>

      <main className="wrap">
        <section id="report">
          <h2>{text.reportTitle}</h2>
          {hasReport ? (
            <>
              <iframe
                className="report"
                src={__EMBED_URL__}
                title={text.reportFrame}
                loading="lazy"
                allowFullScreen
              />
              <p>
                <Link href={__EMBED_URL__} newTabLabel={newTab}>
                  {text.openReport}
                </Link>
              </p>
            </>
          ) : (
            <div className="empty">
              <p>{text.noReport}</p>
              <Link href={repositoryUrl} newTabLabel={newTab}>
                {text.followWork}
              </Link>
            </div>
          )}
        </section>

        {screenshots.length > 0 && (
          <section>
            <h2>{text.screenshots}</h2>
            <div className="gallery">
              {screenshots.map((image) => (
                <figure key={image.path}>
                  <a href={image.value} target="_blank" rel="noopener noreferrer">
                    <img src={image.value} alt={`${image.title} (${newTab})`} loading="lazy" />
                  </a>
                  <figcaption>{image.title}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {videos.length > 0 && (
          <section>
            <h2>{text.videos}</h2>
            <div className="gallery">
              {videos.map((video) => (
                <figure key={video.path}>
                  <video src={video.value} controls preload="metadata" aria-label={video.title} />
                  <figcaption>{video.title}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {snippets.length > 0 && (
          <section>
            <h2>{text.code}</h2>
            {snippets.map((snippet) => (
              <details key={snippet.path}>
                <summary>{snippet.title}</summary>
                <pre>
                  <code>{snippet.value}</code>
                </pre>
              </details>
            ))}
          </section>
        )}

        <section>
          <h2>{text.decisions}</h2>
          <ul className="decisions">
            {text.decisionList.map((decision) => (
              <li key={decision.file}>
                <Link href={`${repositoryUrl}/blob/main/docs/decisions/${decision.file}`} newTabLabel={newTab}>
                  {decision.title}
                </Link>
                <p>{decision.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="wrap">
        <Link href={repositoryUrl} newTabLabel={newTab}>
          {text.source}
        </Link>
        {(__EVIDENCE__.model > 0 || __EVIDENCE__.report > 0) && (
          <Link href={`${repositoryUrl}/releases`} newTabLabel={newTab}>
            {text.download}
          </Link>
        )}
      </footer>
    </>
  );
}
