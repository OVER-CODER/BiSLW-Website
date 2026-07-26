'use client'

import Image from 'next/image'
import { useState, useEffect, useCallback } from 'react'

interface FigureImageProps {
  src: string
  alt: string
  caption?: string
  priority?: boolean
  className?: string
  width?: number
  height?: number
}

export default function FigureImage({
  src,
  alt,
  caption,
  priority = false,
  className = '',
  width,
  height,
}: FigureImageProps) {
  const [open, setOpen] = useState(false)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close])

  return (
    <figure className={`figure-wrapper ${className}`}>
      <button
        onClick={() => setOpen(true)}
        className="w-full cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-accent rounded overflow-hidden group"
        aria-label={`Enlarge figure: ${alt}`}
        type="button"
      >
        <div className="relative w-full overflow-hidden rounded border border-border-subtle bg-white">
          <Image
            src={src}
            alt={alt}
            width={width ?? 1200}
            height={height ?? 600}
            className="w-full h-auto object-contain group-hover:opacity-95 transition-opacity"
            priority={priority}
            unoptimized
          />
        </div>
      </button>

      {caption && (
        <figcaption className="figure-caption">
          {caption}
        </figcaption>
      )}

      {/* Lightbox */}
      {open && (
        <div
          className="lightbox-backdrop"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged view: ${alt}`}
        >
          <div className="relative max-w-7xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={close}
              className="absolute -top-10 right-0 text-white/80 hover:text-white text-sm font-medium focus:outline-none"
              aria-label="Close lightbox"
            >
              ✕ Close
            </button>
            <Image
              src={src}
              alt={alt}
              width={1600}
              height={900}
              className="w-full h-auto max-h-[90vh] object-contain rounded"
              unoptimized
            />
            {caption && (
              <p className="mt-3 text-xs text-white/60 text-center">{caption}</p>
            )}
          </div>
        </div>
      )}
    </figure>
  )
}
