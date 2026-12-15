import { useEffect, useState } from "react";
import { content, dataSourceUrl, repositoryUrl, type Language } from "./content";
import { screenshots, snippets, videos } from "./media";

const storageKey = "portfolio-language";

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
                <a href={stage.href}>{stage.link}</a>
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
                <a href={__EMBED_URL__} target="_blank" rel="noreferrer">
                  {text.openReport}
                </a>
              </p>
            </>
          ) : (
            <div className="empty">
              <p>{text.noReport}</p>
              <a href={repositoryUrl}>{text.followWork}</a>
            </div>
          )}
        </section>

        {screenshots.length > 0 && (
          <section>
            <h2>{text.screenshots}</h2>
            <div className="gallery">
              {screenshots.map((image) => (
                <figure key={image.path}>
                  <a href={image.value}>
                    <img src={image.value} alt={image.title} loading="lazy" />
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
                <a href={`${repositoryUrl}/blob/main/docs/decisions/${decision.file}`}>
                  {decision.title}
                </a>
                <p>{decision.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="wrap">
        <a href={repositoryUrl}>{text.source}</a>
        {(__EVIDENCE__.model > 0 || __EVIDENCE__.report > 0) && (
          <a href={`${repositoryUrl}/releases`}>{text.download}</a>
        )}
      </footer>
    </>
  );
}
