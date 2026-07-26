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
          <p className="body-text text-sm mb-12">
            These two ablations capture the main design choices: a balanced low/high spectral split and a mask
            radius of r = 0.25. The remaining supplementary curves are omitted here to keep the page focused on
            the core method and headline results.
          </p>
        </div>
      </div>
    </section>
  )
}
