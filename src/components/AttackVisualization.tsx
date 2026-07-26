import FigureImage from './ui/FigureImage'

const observations = [
  {
    title: 'JPEG Compression',
    body: 'Watermark recovery is near-perfect under JPEG Q=80, with zero mismatched bits in four of the five illustrated scenes. The stronger low-frequency identity signal helps preserve the watermark when JPEG quantization suppresses higher-frequency information.',
  },
  {
    title: 'Rotation',
    body: 'Rotation by 15° is more challenging because geometric transformation changes the alignment of DCT coefficients. The examples show isolated single-bit errors in several scenes while others recover perfectly.',
  },
  {
    title: 'Diffusion Regeneration',
    body: 'At t*=50, all five scenes retain strong watermark recovery with at most one mismatched bit per scene.',
  },
]

export default function AttackVisualization() {
  return (
    <section
      id="attack-visualization"
      className="section-spacing border-t border-border-subtle bg-white"
      aria-labelledby="attack-vis-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto mb-6">
          <h2 id="attack-vis-heading" className="section-heading">
            What Happens to the Watermark Under Attack?
          </h2>

          <p className="body-text">
            The following figure shows watermark recovery across five semantically diverse scenes under three
            attack conditions: JPEG compression at Q=80, geometric rotation by 15°, and diffusion regeneration
            at t*=50. Blue blocks indicate embedded bits, green blocks indicate correctly recovered bits, and
            red blocks indicate mismatches.
          </p>
        </div>

        {/* Large figure — allow click to expand */}
        <div className="max-w-content mx-auto mb-8">
          <FigureImage
            src="/comprehensive_qualitative.png"
            alt="Qualitative watermark recovery across five scenes (coastal sunset, fireworks, cityscape, rooftop pool, rose) under Original, JPEG Q=80, Rotation 15°, and Regeneration t*=50 conditions. Each scene shows the image alongside a bit pattern grid where blue = embedded, green = correctly recovered, red = mismatch. JPEG shows near-perfect recovery across scenes. Rotation shows isolated single-bit errors. Regeneration at t*=50 shows strong recovery with at most one mismatch per scene."
            caption="Qualitative watermark recovery across five semantically diverse scenes. Blue blocks indicate embedded bits, green blocks indicate correctly recovered bits, and red blocks indicate mismatches. The figure is best viewed enlarged — click to expand."
            width={1100}
            height={2600}
          />
        </div>

        {/* Observations */}
        <div className="prose-container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            {observations.map(({ title, body }) => (
              <div key={title} className="border-t-2 border-border-subtle pt-4">
                <h4 className="text-sm font-semibold text-text-primary mb-2">{title}</h4>
                <p className="text-sm text-text-secondary leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <p className="text-sm text-text-tertiary italic">
            Across these examples, mismatches are sparse and appear primarily under rotation or regeneration
            rather than JPEG compression. This qualitative evidence supports the aggregate quantitative results
            but should not be interpreted as exhaustive evidence of general performance.
          </p>
        </div>
      </div>
    </section>
  )
}
