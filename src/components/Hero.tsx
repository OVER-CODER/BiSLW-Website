import Image from 'next/image'
import { paper } from '@/lib/paper'

// Resource link button types
type LinkConfig = {
  label: string
  href: string | null
  icon: string
  ariaLabel: string
}

const ICONS: Record<string, string> = {
  arxiv: '📋',
  bibtex: '{}',
  code: '⌨',
  dataset: '🗂',
}

function ResourceButton({ label, href, icon, ariaLabel }: LinkConfig) {
  if (!href) {
    return (
      <span className="resource-btn-disabled" aria-disabled="true" title="Coming soon">
        <span aria-hidden="true">{icon}</span>
        {label}
      </span>
    )
  }
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="resource-btn"
      aria-label={ariaLabel}
    >
      <span aria-hidden="true">{icon}</span>
      {label}
    </a>
  )
}

export default function Hero() {
  const author = paper.authors[0]

  const resourceLinks: LinkConfig[] = [
    {
      label: 'arXiv',
      href: paper.arxivUrl,
      icon: ICONS.arxiv,
      ariaLabel: 'View on arXiv',
    },
    {
      label: 'BibTeX',
      href: paper.bibtexUrl,
      icon: ICONS.bibtex,
      ariaLabel: 'Open the BibTeX citation entry',
    },
    {
      label: 'Code',
      href: paper.codeUrl,
      icon: ICONS.code,
      ariaLabel: 'View code on GitHub',
    },
    {
      label: 'Dataset',
      href: paper.datasetUrl,
      icon: ICONS.dataset,
      ariaLabel: 'View the MIRFLICKR-1M dataset',
    },
  ]

  return (
    <section
      id="hero"
      className="pt-28 pb-16 sm:pt-32 sm:pb-20"
      aria-labelledby="hero-title"
    >
      <div className="section-container">
        <div className="max-w-hero mx-auto text-center">
          {/* Conference badge */}
          <div className="mb-5">
            <span className="inline-block border border-border-subtle rounded-full px-3 py-1 text-xs font-medium text-text-secondary tracking-wide uppercase bg-white">
              {paper.conference} {paper.year}
            </span>
          </div>

          {/* Title */}
          <h1
            id="hero-title"
            className="text-display font-semibold text-text-primary tracking-tight mb-6 leading-tight"
          >
            {paper.title}
          </h1>

          {/* Author */}
          <div className="mb-4">
            {author.url ? (
              <a
                href={author.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium text-text-primary hover:text-accent transition-colors"
              >
                {author.name}
              </a>
            ) : (
              <span className="text-lg font-medium text-text-primary">{author.name}</span>
            )}
          </div>

          {/* Affiliation */}
          <p className="text-body text-text-secondary mb-1">{paper.affiliation}</p>

          {/* Contact email — understated */}
          <p className="text-sm text-text-tertiary mb-8">
            <a
              href={`mailto:${author.email}`}
              className="hover:text-text-secondary transition-colors focus:outline-none focus:underline"
            >
              {author.email}
            </a>
          </p>

          {/* Resource buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            {resourceLinks.map((link) => (
              <ResourceButton key={link.label} {...link} />
            ))}
          </div>

          {/* One-liner abstract */}
          <p className="text-body-lg text-text-secondary leading-relaxed max-w-2xl mx-auto mb-10">
            {paper.oneLiner}
          </p>
        </div>

        {/* Pipeline figure — wider than prose */}
        <div className="max-w-content mx-auto">
          <div className="figure-wrapper">
            <div className="relative w-full rounded border border-border-subtle bg-white overflow-hidden">
              <Image
                src="/bislw_watermarking_pipeline_diagram.jpg"
                alt="BiSLW architecture showing the full pipeline: prompt and random noise enter a Latent Diffusion Model, the generated latent z₀ undergoes channel-wise DCT decomposition into low-frequency semantic and high-frequency textural bands, a shared watermark message w is embedded into both via spectral encoders E_L and E_H, the bands are recombined via spectral recombination and inverse DCT, and the watermarked latent z̃₀ is decoded by the VAE into the final watermarked image."
                width={1400}
                height={560}
                className="w-full h-auto object-contain"
                priority
                unoptimized
              />
            </div>
            <figcaption className="figure-caption">
              BiSLW decomposes diffusion latents into low-frequency semantic and high-frequency textural
              components, embeds the same watermark identity into both, and recombines them before VAE decoding.
            </figcaption>
          </div>
        </div>
      </div>
    </section>
  )
}
