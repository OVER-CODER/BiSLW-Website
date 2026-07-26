import type { Metadata } from 'next'
import '../styles/globals.css'
import { paper } from '@/lib/paper'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: `${paper.shortName} | Bi-Spectral Latent Watermarking for Generative Diffusion Models`,
  description:
    'BiSLW is an ECCV 2026 framework for robust watermarking of generative diffusion models using learned bi-spectral embedding across semantic and textural latent frequency bands.',
  keywords: [
    'BiSLW',
    'ECCV 2026',
    'diffusion watermarking',
    'latent diffusion',
    'image watermarking',
    'generative AI',
    'responsible AI',
    'spectral watermarking',
    'DCT',
    'image provenance',
    'generative model security',
  ],
  authors: [{ name: 'Aryan Pandit' }],
  openGraph: {
    title: 'BiSLW: Bi-Spectral Latent Watermarking for Generative Diffusion Models',
    description:
      'BiSLW is an ECCV 2026 framework for robust watermarking of generative diffusion models using learned bi-spectral embedding across semantic and textural latent frequency bands.',
    type: 'website',
    images: [
      {
        url: '/bislw_watermarking_pipeline_diagram.jpg',
        width: 1200,
        height: 600,
        alt: 'BiSLW pipeline overview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BiSLW: Bi-Spectral Latent Watermarking for Generative Diffusion Models',
    description:
      'BiSLW is an ECCV 2026 framework for robust watermarking of generative diffusion models.',
    images: ['/bislw_watermarking_pipeline_diagram.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-surface antialiased">{children}</body>
    </html>
  )
}
