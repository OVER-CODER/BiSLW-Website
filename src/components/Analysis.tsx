import ResearchTable from './ui/ResearchTable'
import FigureImage from './ui/FigureImage'

// ──────────────────────────────
// Spectral Band Ablation
// ──────────────────────────────
const bandAblationHeaders = ['Embedding Strategy', 'PSNR ↑', 'SSIM ↑', 'Combined Attack Acc. ↑']
const bandAblationRows = [
  ['Low-frequency only', '38.96', '0.92', '0.88'],
  ['High-frequency only', '37.12', '0.89', '0.90'],
  ['BiSLW (Low + High)', '37.71', '0.89', '0.93'],
]

// ──────────────────────────────
// Mask Radius Ablation
// ──────────────────────────────
const maskRadiusHeaders = ['Radius r', 'PSNR ↑', 'SSIM ↑', 'Combined Acc. ↑']
const maskRadiusRows = [
  ['0.15', '36.94', '0.87', '0.89'],
  ['0.20', '37.33', '0.88', '0.91'],
  ['0.25', '37.71', '0.89', '0.93'],
  ['0.30', '37.60', '0.89', '0.92'],
  ['0.35', '37.42', '0.88', '0.90'],
]

// ──────────────────────────────
// Embedding Strength
// ──────────────────────────────
const embStrengthHeaders = ['αL', 'αH', 'PSNR ↑', 'Combined Acc. ↑']
const embStrengthRows = [
  ['0.6', '0.2', '38.20', '0.89'],
  ['0.7', '0.3', '37.96', '0.91'],
  ['0.8', '0.3', '37.71', '0.93'],
  ['0.9', '0.4', '37.40', '0.94'],
  ['1.0', '0.5', '36.95', '0.95'],
]

// ──────────────────────────────
// Decoder Fusion Ablation
// ──────────────────────────────
const fusionHeaders = ['Fusion Strategy', 'Clean Acc. ↑', 'Combined Acc. ↑']
const fusionRows = [
  ['Low-band only', '0.99', '0.88'],
  ['High-band only', '0.98', '0.90'],
  ['Max fusion', '1.00', '0.92'],
  ['Weighted fusion', '1.00', '0.93'],
  ['Average fusion (BiSLW)', '1.00', '0.93'],
]

// ──────────────────────────────
// Payload Scalability
// ──────────────────────────────
const payloadHeaders = ['Bits', 'PSNR ↑', 'SSIM ↑', 'Clean ↑', 'C-Crop ↑', 'Contrast ↑', 'Rotation ↑', 'JPEG ↑', 'Combined ↑']
const payloadRows = [
  ['32', '38.82', '0.91', '1.00', '1.00', '1.00', '1.00', '1.00', '0.98'],
  ['48', '38.47', '0.89', '1.00', '0.95', '1.00', '0.97', '1.00', '0.94'],
  ['64', '37.70', '0.87', '0.99', '0.92', '0.97', '0.96', '0.99', '0.93'],
  ['96', '36.88', '0.86', '0.99', '0.87', '0.96', '0.77', '0.94', '0.91'],
  ['128', '36.34', '0.85', '0.97', '0.94', '0.96', '0.82', '0.90', '0.87'],
]

// ──────────────────────────────
// Latent Fidelity Ablation
// ──────────────────────────────
const fidelityHeaders = ['λz', 'PSNR ↑', 'SSIM ↑', 'Clean Acc. ↑', 'Combined Acc. ↑']
const fidelityRows = [
  ['0.5', '36.85', '0.86', '1.00', '0.96'],
  ['2.0', '37.71', '0.89', '0.99', '0.93'],
  ['5.0', '38.53', '0.91', '0.98', '0.91'],
  ['10.0', '39.14', '0.92', '0.98', '0.89'],
  ['20.0', '39.59', '0.92', '0.97', '0.88'],
]

// ──────────────────────────────
// Computational Efficiency
// ──────────────────────────────
const timingHeaders = ['Component', 'Time']
const timingRows = [
  ['DCT transform', '0.21 ms'],
  ['Spectral encoder ΔL', '0.18 ms'],
  ['Spectral encoder ΔH', '0.17 ms'],
  ['Spectral decoder DL', '0.20 ms'],
  ['Spectral decoder DH', '0.19 ms'],
  ['Inverse DCT', '0.15 ms'],
  ['Total', '1.10 ms'],
]

// ──────────────────────────────
// Reproducibility
// ──────────────────────────────
const reproHeaders = ['Seed', 'PSNR ↑', 'SSIM ↑', 'Combined Acc. ↑']
const reproRows = [
  ['1', '37.71', '0.89', '0.93'],
  ['2', '37.66', '0.89', '0.94'],
  ['3', '37.74', '0.90', '0.93'],
]

function SubHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="subsection-heading mb-3 mt-12 first:mt-0">
      {children}
    </h3>
  )
}

export default function Analysis() {
  return (
    <section
      id="analysis"
      className="section-spacing border-t border-border-subtle"
      aria-labelledby="analysis-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto mb-10">
          <h2 id="analysis-heading" className="section-heading">
            Analysis &amp; Ablations
          </h2>
          <p className="body-text">
            Beyond aggregate accuracy, the experiments examine why the bi-spectral design works and how its
            key parameters influence the quality–robustness trade-off.
          </p>
        </div>

        {/* ─── Spectral Band Ablation ─── */}
        <div className="max-w-content mx-auto">
          <SubHeading id="band-ablation">Why Use Both Frequency Bands?</SubHeading>

          <ResearchTable
            headers={bandAblationHeaders}
            rows={bandAblationRows}
            highlightRow={2}
            className="mb-4"
          />

          <p className="body-text text-sm mb-12">
            Low-frequency-only embedding provides the highest image quality but weaker combined-attack
            robustness. High-frequency-only embedding improves robustness slightly but reduces perceptual
            quality. Combining both bands reaches the strongest combined-attack accuracy, supporting the
            central hypothesis that semantic and textural pathways provide complementary identity information.
          </p>

          {/* ─── Mask Radius Ablation ─── */}
          <SubHeading id="mask-radius">Finding the Spectral Split</SubHeading>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4 items-start">
            <div>
              <ResearchTable
                headers={maskRadiusHeaders}
                rows={maskRadiusRows}
                highlightRow={2}
                className="mb-2"
              />
              <p className="text-xs text-text-tertiary text-center">
                Highlighted: selected r = 0.25
              </p>
            </div>
            <FigureImage
              src="/mask_radius_accuracy.png"
              alt="Line plot showing watermark accuracy versus mask radius. The curve peaks at r=0.25 with 93% accuracy, decreasing on both sides toward 89% at r=0.15 and 90% at r=0.35."
              caption="Bit accuracy vs. mask radius. Accuracy peaks at r=0.25."
              width={800}
              height={560}
            />
          </div>

          <p className="body-text text-sm mb-2">
            The spectral mask controls how much of the DCT representation belongs to the semantic low-frequency
            pathway versus the textural high-frequency pathway. Combined-attack accuracy peaks at r=0.25.
          </p>
          <p className="body-text text-sm mb-12">
            An overly narrow low-frequency region provides insufficient semantic coverage, while an overly
            broad region reduces the capacity available to the high-frequency pathway. The intermediate split
            provides the best measured balance.
          </p>

          {/* ─── Embedding Strength ─── */}
          <SubHeading id="embedding-strength">Quality vs. Robustness</SubHeading>

          <ResearchTable
            headers={embStrengthHeaders}
            rows={embStrengthRows}
            highlightRow={2}
            className="mb-3"
          />

          <div className="flex items-center gap-2 text-xs text-text-tertiary mb-3 font-mono">
            <span>← Quality</span>
            <div className="flex-1 h-px bg-gradient-to-r from-accent to-text-tertiary" />
            <span>Robustness →</span>
          </div>

          <p className="body-text text-sm mb-12">
            Increasing embedding strength improves robustness but gradually lowers perceptual quality.
            The selected configuration of αL=0.8 and αH=0.3 provides the operating point used throughout
            the main experiments, balancing quality above 37 dB with strong combined-attack robustness.
          </p>

          {/* ─── Decoder Fusion Ablation ─── */}
          <SubHeading id="decoder-fusion">Combining the Two Predictions</SubHeading>

          <ResearchTable
            headers={fusionHeaders}
            rows={fusionRows}
            highlightRow={4}
            className="mb-4"
          />

          <p className="body-text text-sm mb-12">
            Using either band alone produces weaker robustness, reinforcing the importance of bi-spectral
            redundancy. Average fusion matches the combined-attack performance of learned weighted fusion
            without introducing additional parameters, motivating its use as the default extraction strategy.
          </p>

          {/* ─── Spectral Energy Analysis ─── */}
          <SubHeading id="spectral-analysis">Preserving the Latent Spectrum</SubHeading>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6 items-start">
            <div>
              <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
                DCT Energy Distribution
              </p>
              <FigureImage
                src="/dct_energy_distribution.png"
                alt="Log₁₀ energy vs. normalized frequency plot comparing original (blue solid) and watermarked (red dashed) DCT energy profiles from DC through Nyquist. The two curves are nearly indistinguishable across all frequency bands, indicating that watermark embedding preserves the natural spectral statistics."
                caption="Original and watermarked DCT energy profiles remain nearly indistinguishable across frequency bands."
                width={700}
                height={560}
              />
              <p className="text-sm text-text-secondary mt-3 leading-relaxed">
                The original and watermarked DCT energy profiles remain nearly indistinguishable across
                frequency bands, indicating that watermark embedding preserves the natural spectral statistics
                of the latent representation.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
                Watermark Energy Perturbation
              </p>
              <FigureImage
                src="/dct_energy_perturbation.png"
                alt="Bar chart showing energy change (%) vs. normalized frequency. Bars are largest (around −19%) near DC and low frequencies, gradually decreasing in magnitude toward the Nyquist frequency where they are below −5%. This reflects the design choice αL > αH."
                caption="The watermark introduces stronger perturbations in low-frequency components, reflecting αL > αH."
                width={700}
                height={560}
              />
              <p className="text-sm text-text-secondary mt-3 leading-relaxed">
                The watermark introduces stronger perturbations in low-frequency components and progressively
                smaller changes toward higher frequencies, reflecting the design choice αL &gt; αH.
                The per-band energy change reaches roughly 19% near the strongest low-frequency components
                and remains below 10% across much of the mid- and high-frequency spectrum.
              </p>
              <p className="text-xs text-text-tertiary mt-2 italic">
                Note: energy change is measured in the latent frequency domain, not in image-space perceptual
                terms.
              </p>
            </div>
          </div>

          <p className="body-text text-sm mb-12">
            Together, these results show that BiSLW introduces structured spectral perturbations while
            maintaining the overall frequency-energy profile of the latent representation.
          </p>

          {/* ─── Payload Scalability ─── */}
          <SubHeading id="payload">Scaling the Watermark Payload</SubHeading>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4 items-start">
            <FigureImage
              src="/bit_psnr_tradeoff.png"
              alt="Line plot showing PSNR (dB) vs. bit length (32–128 bits). PSNR decreases from 38.82 dB at 32 bits to 36.34 dB at 128 bits, a gradual decline of 2.48 dB over a 4× increase in payload."
              caption="Image quality vs. watermark payload. PSNR decreases by 2.48 dB from 32 to 128 bits."
              width={700}
              height={560}
            />
            <FigureImage
              src="/bit_accuracy_tradeoff.png"
              alt="Line plot showing bit accuracy (%) vs. bit length (32–128 bits). Accuracy decreases from 98% at 32 bits to 87% at 128 bits, remaining above 91% up to 64 bits."
              caption="Combined-attack accuracy vs. watermark payload. Accuracy declines gradually from 98% to 87%."
              width={700}
              height={560}
            />
          </div>

          <ResearchTable
            headers={payloadHeaders}
            rows={payloadRows}
            highlightRow={0}
            className="mb-4"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-4 text-center">
            {[
              { from: '32 → 128 bits', label: '4× payload increase' },
              { from: '38.82 → 36.34 dB', label: '−2.48 dB PSNR' },
              { from: '0.98 → 0.87', label: 'Combined attack accuracy' },
            ].map(({ from, label }) => (
              <div key={label} className="border border-border-subtle rounded p-3 bg-white">
                <p className="font-mono text-sm text-text-primary font-medium">{from}</p>
                <p className="text-xs text-text-tertiary mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          <p className="body-text text-sm mb-2">
            Quality and robustness degrade gradually rather than collapsing as payload increases. Increasing
            the watermark from 32 to 128 bits produces a 2.48 dB PSNR decrease while combined-attack accuracy
            falls from 0.98 to 0.87.
          </p>
          <p className="body-text text-sm mb-12">
            Even at 128 bits, the reported combined-attack accuracy remains higher than several compared
            baselines evaluated at substantially smaller payloads.
          </p>

          {/* ─── Latent Fidelity Ablation ─── */}
          <SubHeading id="fidelity">Controlling Fidelity with λz</SubHeading>

          <ResearchTable
            headers={fidelityHeaders}
            rows={fidelityRows}
            highlightRow={1}
            className="mb-4"
          />

          <p className="body-text text-sm mb-12">
            The latent fidelity loss provides another controllable quality–robustness trade-off. Larger λz
            values constrain watermark perturbations more strongly, improving PSNR while gradually reducing
            robustness under combined attacks. The experiments use λz=2.0 as a balanced operating point.
          </p>

          {/* ─── Computational Efficiency ─── */}
          <SubHeading id="efficiency">1 ms of Additional Work</SubHeading>

          <ResearchTable
            headers={timingHeaders}
            rows={timingRows}
            highlightRow={6}
            className="mb-4 max-w-sm"
            centerFrom={1}
          />

          <p className="body-text text-sm mb-2">
            The supplementary timing breakdown measures all listed spectral embedding and decoding components
            and totals 1.10 ms per image on a single NVIDIA A100.
          </p>
          <p className="body-text text-sm mb-12">
            The DCT and inverse DCT together contribute only 0.36 ms, showing that the frequency-domain
            transformation itself adds little computational cost. This figure represents BiSLW component
            overhead and should not be compared to full diffusion generation time.
          </p>

          {/* ─── Training Convergence ─── */}
          <SubHeading id="convergence">Stable Training</SubHeading>

              <FigureImage
            src="/training_convergence.png"
            alt="Training convergence plot showing three loss curves over 200 epochs: watermark recovery loss ℒ_w (blue solid), cross-band consistency loss ℒ_cons (red dashed), and latent fidelity loss ℒ_z (green dash-dot). All three decrease stably. ℒ_z converges fastest, plateauing around epoch 25. ℒ_w converges more gradually."
            caption="Training loss curves extended to 200 epochs to visualize long-term plateau behavior. Main experimental results use the epoch-40 checkpoint."
                width={800}
                height={500}
                className="mb-4 max-w-4xl mx-auto"
          />

          <p className="body-text text-sm mb-2">
            The watermark recovery, cross-band consistency, and latent fidelity objectives all show stable
            decreasing trends during training.
          </p>
          <p className="body-text text-sm mb-2">
            The latent fidelity objective converges fastest, reaching a near-plateau around epoch 25, while
            watermark recovery converges more gradually as the model learns to remain robust across the attack
            distribution.
          </p>
          <div className="bg-surface border border-border-subtle rounded p-3 mb-12">
            <p className="text-sm text-text-secondary">
              <span className="font-semibold text-text-primary">Note:</span> The curves are extended to
              200 epochs to visualize long-term plateau behavior. Main experimental results use the
              epoch-40 checkpoint, where the losses are already within approximately 5% of their final
              values. The model was <em>not</em> trained for 200 epochs for the reported results.
            </p>
          </div>

          {/* ─── Reproducibility ─── */}
          <SubHeading id="reproducibility">Consistent Across Random Seeds</SubHeading>

          <ResearchTable
            headers={reproHeaders}
            rows={reproRows}
            className="mb-4 max-w-lg"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-4 text-center">
            {[
              { value: '37.70 ± 0.03 dB', label: 'PSNR mean ± std' },
              { value: '0.89 ± 0.01', label: 'SSIM mean ± std' },
              { value: '0.933 ± 0.005', label: 'Combined Acc. mean ± std' },
            ].map(({ value, label }) => (
              <div key={label} className="border border-border-subtle rounded p-3 bg-white">
                <p className="font-mono text-sm text-text-primary font-medium">{value}</p>
                <p className="text-xs text-text-tertiary mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          <p className="body-text text-sm">
            Across three independent training runs, BiSLW exhibits very small variation in perceptual quality
            and robustness. The low standard deviation indicates that the reported performance is stable across
            the evaluated random initializations.
          </p>
        </div>
      </div>
    </section>
  )
}
