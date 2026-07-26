import ResearchTable from './ui/ResearchTable'

const mainComparisonHeaders = [
  'Method', 'PSNR ↑', 'SSIM ↑', 'Embed Time', 'Clean Acc. ↑', 'Combined Acc. ↑',
]

const mainComparisonRows = [
  ['DCT-DWT', '39.47', '0.97', '139 ms', '0.91', '0.51'],
  ['HiDDeN', '32.59', '0.95', '17 ms', '0.91', '0.59'],
  ['SSL', '33.23', '0.89', '870 ms', '1.00', '0.85'],
  ['RoSteALS', '29.31', '0.93', '144 ms', '1.00', '0.50'],
  ['RivaGAN', '40.53', '0.98', '57 ms', '0.99', '0.93'],
  ['Tree-Ring', '33.64', '0.90', '46 ms', '0.88', '0.81'],
  ['LaWa*', '34.25', '0.89', '1 ms', '1.00', '0.97'],
  ['BiSLW*', '37.40', '0.91', '1 ms', '1.00', '0.98'],
]

const extendedHeaders = [
  'Method', 'None', 'C-Crop', 'R-Crop', 'Resize', 'Rotation', 'Blur', 'Contrast', 'Brightness', 'JPEG', 'Combined',
]

const extendedRows = [
  ['HiDDeN', '0.91', '0.91', '0.91', '0.82', '0.79', '0.76', '0.75', '0.74', '0.53', '0.59'],
  ['SSL', '1.00', '0.74', '0.72', '0.99', '0.99', '1.00', '0.96', '0.95', '0.99', '0.85'],
  ['Stable Signature', '0.99', '0.95', '0.93', '0.96', '0.81', '0.78', '0.97', '0.96', '0.92', '0.92'],
  ['LaWa', '1.00', '0.95', '0.91', '0.99', '0.96', '0.99', '1.00', '1.00', '1.00', '0.97'],
  ['BiSLW', '1.00', '0.96', '0.90', '0.98', '0.97', '0.99', '1.00', '1.00', '1.00', '0.98'],
]

const generativeHeaders = [
  'Method', 'FID ↓', 'CLIP ↑', 'PSNR ↑', 'KL Shift ↓', 'Latent Shift ↓', 'Regen. 250 ↑', 'Regen. 500 ↑',
]

const generativeRows = [
  ['Vanilla SD', '8.7', '0.312', '—', '—', '—', '—', '—'],
  ['LaWa*', '9.8', '0.307', '34.25', '0.021', '0.014', '0.94', '0.89'],
  ['Tree-Ring', '9.9', '0.302', '33.64', '0.024', '0.018', '0.88', '0.81'],
  ['BiSLW*', '9.0', '0.311', '37.40', '0.018', '0.011', '0.96', '0.92'],
]

export default function Results() {
  return (
    <section
      id="results"
      className="section-spacing border-t border-border-subtle"
      aria-labelledby="results-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto mb-10">
          <h2 id="results-heading" className="section-heading">
            Results
          </h2>
          <p className="body-text">
            BiSLW achieves a strong balance between perceptual fidelity, watermark robustness, generative quality,
            and computational efficiency.
          </p>
        </div>

        {/* Headline metrics */}
        <div className="max-w-prose mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-t border-b border-border-subtle mb-12">
            {[
              { value: '37.40 dB', label: 'PSNR', sub: '32-bit · AI-generated' },
              { value: '0.98', label: 'Combined Attack Acc.', sub: 'AI-generated images' },
              { value: '0.96', label: 'Regeneration Acc.', sub: 't* = 250' },
              { value: '~1 ms', label: 'Embedding Overhead', sub: 'In-generation variant' },
            ].map(({ value, label, sub }) => (
              <div key={label} className="metric-item">
                <div className="metric-value text-2xl sm:text-3xl">{value}</div>
                <div className="metric-label">{label}</div>
                <div className="metric-sublabel">{sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main comparison table */}
        <div className="max-w-content mx-auto mb-12">
          <h3 className="subsection-heading mb-2">
            Comparison with Existing Methods
          </h3>
          <p className="text-sm text-text-tertiary mb-1">
            32-bit watermark · AI-generated images
          </p>
          <p className="text-xs text-text-tertiary mb-4">
            * In-generation variant (1 ms embedding)
          </p>

          <ResearchTable
            headers={mainComparisonHeaders}
            rows={mainComparisonRows}
            highlightRow={7}
            className="mb-4"
          />

          <p className="body-text text-sm mt-4">
            BiSLW reaches 37.40 dB PSNR while maintaining 0.98 bit accuracy under the combined attack.
            Compared with LaWa, BiSLW improves perceptual quality by more than 3 dB while retaining strong
            robustness and the same approximately 1 ms in-generation embedding overhead. Note that RivaGAN
            reports higher PSNR (40.53 dB) but substantially lower combined-attack accuracy (0.93).
          </p>
        </div>

        {/* Extended 48-bit robustness */}
        <div className="max-w-content mx-auto mb-12">
          <h3 className="subsection-heading mb-2">
            Robust Across Diverse Distortions
          </h3>
          <p className="text-sm text-text-tertiary mb-4">
            48-bit watermark · AI-generated images
          </p>

          <ResearchTable
            headers={extendedHeaders}
            rows={extendedRows}
            highlightRow={4}
            className="mb-4"
          />

          <p className="body-text text-sm mt-4">
            BiSLW achieves the highest or joint-highest accuracy across the evaluated distortions and reaches
            0.98 accuracy under the combined attack. JPEG, contrast, and brightness transformations retain
            perfect bit accuracy in this evaluation. LaWa performs slightly better than BiSLW on random crop
            (0.91 vs 0.90) and resize (0.99 vs 0.98) individually — the strength of BiSLW lies in the overall
            robustness–fidelity trade-off rather than dominance on every individual distortion.
          </p>
        </div>

        {/* Generative quality */}
        <div className="max-w-content mx-auto">
          <h3 className="subsection-heading mb-2">
            Preserving the Generative Distribution
          </h3>
          <p className="text-sm text-text-tertiary mb-4">
            Comparison of generation quality and distribution fidelity
          </p>

          <ResearchTable
            headers={generativeHeaders}
            rows={generativeRows}
            highlightRow={3}
            className="mb-4"
          />

          <p className="body-text text-sm mt-4">
            BiSLW&apos;s FID of 9.0 remains close to vanilla Stable Diffusion at 8.7, while its CLIP similarity
            reaches 0.311. The comparatively small KL and latent shifts indicate that watermark embedding
            preserves the underlying latent distribution.
          </p>
        </div>
      </div>
    </section>
  )
}
