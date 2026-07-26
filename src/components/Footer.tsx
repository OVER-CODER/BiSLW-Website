import { paper } from '@/lib/paper'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    paper.arxivUrl && { label: 'arXiv', href: paper.arxivUrl },
    paper.bibtexUrl && { label: 'BibTeX', href: paper.bibtexUrl },
    { label: 'Code', href: paper.codeUrl },
    paper.datasetUrl && { label: 'Dataset', href: paper.datasetUrl },
  ].filter(Boolean) as { label: string; href: string }[]

  return (
    <footer
      className="border-t border-border-subtle py-8"
      role="contentinfo"
    >
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-text-tertiary">
          <div>
            <p className="font-medium text-text-secondary">
              {paper.shortName} &middot; {paper.conference} {paper.year}
            </p>
            <p className="mt-0.5">
              {paper.authors[0].url ? (
                <a
                  href={paper.authors[0].url ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-secondary transition-colors focus:outline-none focus:underline"
                >
                  {paper.authors[0].name}
                </a>
              ) : (
                paper.authors.map((a) => a.name).join(', ')
              )}{' '}
              &mdash; {paper.affiliationShort}
            </p>
          </div>

          {footerLinks.length > 0 && (
            <nav aria-label="Footer links">
              <ul className="flex items-center gap-4" role="list">
                {footerLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="hover:text-text-secondary transition-colors focus:outline-none focus:underline"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </footer>
  )
}
