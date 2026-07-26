import Image from 'next/image'
import FigureImage from './ui/FigureImage'

const samples = [
  {
    id: 1,
    original: '/sample_1_original.png',
    bislw: '/sample_1_bislw.png',
    residual: '/sample_1_residual_x10.png',
    metrics: '40.24 / 0.98',
    alt: 'Sample 1 — cityscape aerial view with golden hour lighting',
  },
  {
    id: 2,
    original: '/sample_2_original.png',
    bislw: '/sample_2_bislw.png',
    residual: '/sample_2_residual_x10.png',
    metrics: '38.35 / 0.96',
    alt: 'Sample 2',
  },
  {
    id: 3,
    original: '/sample_3_original.png',
    bislw: '/sample_3_bislw.png',
    residual: '/sample_3_residual_x10.png',
    metrics: '39.11 / 0.96',
    alt: 'Sample 3',
  },
  {
    id: 4,
    original: '/sample_4_original.png',
    bislw: '/sample_4_bislw.png',
    residual: '/sample_4_residual_x10.png',
    metrics: '36.74 / 0.93',
    alt: 'Sample 4',
  },
]

function SampleRow({ sample }: { sample: typeof samples[0] }) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
      {[
        { src: sample.original, label: 'Original', alt: `Original generation — ${sample.alt}` },
        { src: sample.bislw, label: 'BiSLW', alt: `BiSLW watermarked generation — ${sample.alt}` },
        { src: sample.residual, label: 'Residual ×10', alt: `Residual map amplified ×10 revealing the embedded watermark perturbation — ${sample.alt}` },
      ].map(({ src, label, alt }) => (
        <div key={label}>
          <div className="relative rounded border border-border-subtle overflow-hidden bg-white aspect-square">
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <p className="text-xs text-text-tertiary text-center mt-1">{label}</p>
        </div>
      ))}
      <p className="col-span-3 text-xs text-text-tertiary text-right font-mono">{sample.metrics}</p>
    </div>
  )
}

export default function QualitativeResults() {
  return (
    <section
      id="qualitative"
      className="section-spacing border-t border-border-subtle"
      aria-labelledby="qual-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto">
          <h2 id="qual-heading" className="section-heading">
            Invisible to the Eye, Recoverable After Attack
          </h2>

          <p className="body-text mb-8">
            Across representative scenes, BiSLW preserves high visual fidelity. Residual maps amplified by
            ×10 reveal the embedded perturbation, while the corresponding watermarked generations remain
            visually consistent with the originals.
          </p>

          <div className="mb-3">
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-1">
              {['Original Generation', 'BiSLW Generation', 'Residual ×10'].map((h) => (
                <p key={h} className="text-xs font-semibold text-text-secondary text-center">{h}</p>
              ))}
            </div>
            <p className="text-xs text-text-tertiary text-right font-mono mb-3">PSNR (dB) / SSIM</p>
          </div>

          <div>
            {samples.map((s) => (
              <SampleRow key={s.id} sample={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
