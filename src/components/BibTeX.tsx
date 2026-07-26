'use client'

import { useState } from 'react'
import { paper } from '@/lib/paper'

export default function BibTeX() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(paper.bibtex)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for environments without clipboard API
      const el = document.createElement('textarea')
      el.value = paper.bibtex
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section
      id="bibtex"
      className="section-spacing border-t border-border-subtle"
      aria-labelledby="bibtex-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto">
          <h2 id="bibtex-heading" className="section-heading">
            BibTeX
          </h2>

          <p className="body-text text-sm mb-4">
            <a
              href={paper.bibtexUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-primary underline decoration-border-subtle underline-offset-4 hover:text-accent transition-colors"
            >
              View the citation entry on GitHub
            </a>
          </p>

          <div className="relative">
            <div className="absolute right-3 top-3 z-10">
              <button
                onClick={handleCopy}
                className="copy-btn"
                aria-label={copied ? 'Copied to clipboard' : 'Copy BibTeX to clipboard'}
              >
                {copied ? (
                  <>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Copied
                  </>
                ) : (
                  <>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M8 4V2.5A.5.5 0 007.5 2h-6a.5.5 0 00-.5.5v6a.5.5 0 00.5.5H3" stroke="currentColor" strokeWidth="1.2"/>
                    </svg>
                    Copy
                  </>
                )}
              </button>
            </div>

            <pre
              className="bibtex-block bg-white border border-border-subtle rounded p-4 pr-16 text-sm font-mono text-text-primary overflow-x-auto leading-relaxed"
              aria-label="BibTeX citation"
            >
              {paper.bibtex}
            </pre>
          </div>

          <p className="text-sm text-text-tertiary mt-3">
            Please update with the final proceedings metadata once available. Do not fabricate DOI,
            volume, pages, or publisher metadata until the final publication record is issued.
          </p>
        </div>
      </div>
    </section>
  )
}
