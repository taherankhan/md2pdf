import { FC, useLayoutEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { hideSplashScreen } from '../../../utils/hideSplashScreen';
import SeoHead from '../../../shared/components/SeoHead';
import NotFoundPage from '../errors/NotFoundPage';
import { GUIDES, getGuideBySlug } from './guidesData';
import './GuidePages.css';

const GuidePage: FC = () => {
  const { slug } = useParams<{ slug: string }>();

  useLayoutEffect(() => {
    hideSplashScreen();
  }, []);

  const guide = slug ? getGuideBySlug(slug) : undefined;
  if (!guide) {
    return <NotFoundPage />;
  }

  const canonicalPath = `/guides/${guide.slug}`;

  return (
    <div className="guide-page">
      <SeoHead
        title={guide.seoTitle}
        description={guide.description}
        canonicalPath={canonicalPath}
      />

      <article className="guide-page-inner">
        <Link to="/" className="guide-back">
          <i className="bi bi-arrow-left" aria-hidden="true" />
          Back to MD2PDFX
        </Link>

        <span className="guide-kicker">{guide.kicker}</span>
        <h1>{guide.title}</h1>

        <div className="guide-answer-box" role="region" aria-label="Quick answer">
          <p>{guide.directAnswer}</p>
        </div>

        {guide.sections.map((sec) => (
          <section key={sec.heading} className="guide-section">
            <h2>{sec.heading}</h2>
            <p>{sec.answer}</p>

            {sec.bullets && (
              <ul>
                {sec.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            {sec.table && (
              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      {sec.table.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map((row, idx) => (
                      <tr key={idx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        <div className="guide-cta">
          <div>
            <h3>Try MD2PDFX free — no signup required</h3>
            <p>Convert Markdown to crisp vector PDF with Mermaid.js v11 and 6 print themes.</p>
          </div>
          <Link to="/editor" className="guide-cta-btn">
            Open Editor
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        </div>

        <nav className="guide-footer-links" aria-label="Related guides">
          <Link to="/">Home</Link>
          <Link to="/editor">Editor</Link>
          {GUIDES.filter((g) => g.slug !== guide.slug).map((g) => (
            <Link key={g.slug} to={`/guides/${g.slug}`}>
              {g.kicker}
            </Link>
          ))}
        </nav>
      </article>
    </div>
  );
};

export default GuidePage;
