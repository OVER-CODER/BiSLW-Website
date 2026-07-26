const hyperparams = [
  ['Training epochs', '40'],
  ['Optimizer', 'AdamW'],
  ['Learning rate', '6 × 10⁻⁵'],
  ['Batch size', '8'],
  ['λw (watermark)', '1.0'],
  ['λcons (consistency)', '0.5'],
  ['λz (fidelity)', '2.0'],
  ['λrob (robustness)', '1.0'],
  ['Mask radius r', '0.25'],
  ['αL (low-freq strength)', '0.8'],
  ['αH (high-freq strength)', '0.3'],
  ['Hardware', 'Single NVIDIA A100'],
]

export default function Architecture() {
  return (
    <section
      id="architecture"
      className="section-spacing border-t border-border-subtle"
      aria-labelledby="arch-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto">
          <h2 id="arch-heading" className="section-heading">
            Lightweight by Design
          </h2>

          <div className="space-y-5 body-text mb-10">
            <p>
              The embedding modules <span className="font-mono text-sm bg-white border border-border-subtle rounded px-1.5 py-0.5">ΔL</span> and{' '}
              <span className="font-mono text-sm bg-white border border-border-subtle rounded px-1.5 py-0.5">ΔH</span> are lightweight
              convolutional encoder–decoder networks with residual connections. Each contains three convolutional
              blocks using 3×3 kernels and ReLU activations, with fewer than 2M parameters per module.
            </p>

            <p>
              Watermark conditioning is implemented through Feature-wise Linear Modulation (FiLM). The binary
              watermark message is projected to per-channel scaling and bias parameters, allowing a single
              network to adapt its perturbation pattern to different watermark identities.
            </p>

            <p>
              The extraction networks <span className="font-mono text-sm bg-white border border-border-subtle rounded px-1.5 py-0.5">DL</span> and{' '}
              <span className="font-mono text-sm bg-white border border-border-subtle rounded px-1.5 py-0.5">DH</span> use three convolutional
              blocks followed by global average pooling and a fully connected layer that predicts the watermark
              vector.
            </p>
          </div>

          {/* Hyperparameter grid */}
          <h3 className="subsubsection-heading font-semibold text-text-primary mb-4">Training Configuration</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-border-subtle rounded overflow-hidden bg-white">
            {hyperparams.map(([label, value], i) => (
              <div
                key={label}
                className={`flex items-center justify-between px-4 py-2.5 border-b border-border-subtle last:border-b-0 text-sm
                  ${i % 2 === 0 ? 'sm:border-r' : ''}`}
              >
                <span className="text-text-secondary">{label}</span>
                <span className="font-mono text-text-primary font-medium text-xs">{value}</span>
              </div>
            ))}
          </div>

          <p className="body-text mt-6 text-sm">
            The diffusion backbone and VAE remain fully frozen. Only the four watermark embedding and extraction
            modules are optimized.
          </p>
        </div>
      </div>
    </section>
  )
}
