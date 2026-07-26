import { paper } from '@/lib/paper'

const attacks = [
  'Center crop', 'Random crop', 'Resize', '15° rotation',
  'Gaussian blur', 'Contrast adjustment', 'Brightness adjustment',
  'JPEG compression', 'Combined distortions', 'Diffusion regeneration',
]

export default function DatasetSetup() {
  return (
    <section
      id="dataset"
      className="section-spacing border-t border-border-subtle bg-white"
      aria-labelledby="dataset-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto">
          <h2 id="dataset-heading" className="section-heading">
            Dataset &amp; Evaluation
          </h2>

          <p className="body-text mb-8">
            BiSLW is trained using 100,000 images from{' '}
            <a
              href={paper.datasetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-primary underline decoration-border-subtle underline-offset-4 hover:text-accent transition-colors"
            >
              MIRFLICKR-1M
            </a>
            , a diverse collection of real-world photographs sourced from Flickr under Creative Commons
            licenses.
          </p>

          {/* Dataset stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-10 py-6 border-t border-b border-border-subtle">
            {[
              { value: '100,000', label: 'Training Images', sub: 'MIRFLICKR-1M' },
              { value: '256×256', label: 'Training Resolution', sub: '' },
              { value: '40', label: 'Training Epochs', sub: '' },
              { value: '48-bit', label: 'Extended Evaluation', sub: 'Primary 32 & 48 bit' },
            ].map(({ value, label, sub }) => (
              <div key={label} className="metric-item">
                <div className="metric-value text-2xl">{value}</div>
                <div className="metric-label text-xs">{label}</div>
                {sub && <div className="metric-sublabel">{sub}</div>}
              </div>
            ))}
          </div>

          {/* Evaluation attacks */}
          <h3 className="subsubsection-heading font-semibold text-text-primary mb-3">
            Evaluation Attacks
          </h3>

          <p className="body-text mb-4">
            Robustness is evaluated against ten attack categories, including both common image distortions and
            diffusion-based regeneration:
          </p>

          <div className="flex flex-wrap gap-2">
            {attacks.map((attack) => (
              <span key={attack} className="attack-chip">
                {attack}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
