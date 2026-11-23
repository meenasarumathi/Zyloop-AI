import { Link } from 'react-router-dom'
import { Container } from '../components/Grid'
import Seo from '../components/Seo'
import { breadcrumbJsonLd } from '../data/seo'

export default function LegalPage({ policy }) {
  const { path, title, effectiveDate, intro, sections } = policy

  return (
    <main className="legal-page">
      <Seo
        title={`${title} | ZYLOOP AI`}
        description={intro}
        path={path}
        jsonLd={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: title, path },
        ])}
      />
      <section className="legal-hero">
        <Container>
          <h1 className="legal-hero-title">{title}</h1>
          {effectiveDate && <p className="legal-effective">Effective Date: {effectiveDate}</p>}
        </Container>
      </section>

      <section className="legal-body">
        <Container>
          <article className="legal-card">
            <p className="legal-intro">{intro}</p>
            {sections.map((section, i) => (
              <div className="legal-section" key={section.heading}>
                <h2>
                  <span className="legal-num">{i + 1}.</span> {section.heading}
                </h2>
                {section.text?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.after?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.contactLink && (
                  <p>
                    <Link to="/#contact" className="legal-contact-link">
                      Go to Contact Us →
                    </Link>
                  </p>
                )}
              </div>
            ))}
          </article>
        </Container>
      </section>
    </main>
  )
}
