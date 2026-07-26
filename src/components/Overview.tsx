import FigureImage from './ui/FigureImage'

const contributions = [
  {
    number: '01',
    title: 'Bi-Spectral Latent Watermarking',
    body: 'BiSLW jointly embeds a watermark across low-frequency semantic and high-frequency textural components of diffusion latents using learned spectral encoders and decoders.',
  },
  {
    number: '02',
    title: 'Cross-Band Identity Binding',
    body: 'A consistency objective aligns watermark representations recovered from both spectral pathways, creating redundancy across complementary latent structures.',
  },
  {
    number: '03',
    title: 'Robustness with Minimal Overhead',
    body: 'BiSLW improves robustness to common distortions and diffusion regeneration while preserving high perceptual fidelity and introducing approximately 1 ms of embedding overhead.',
  },
]

export default function Overview() {
  return (
    <section
      id="overview"
      className="section-spacing border-t border-border-subtle"
      aria-labelledby="overview-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto">
          <h2 id="overview-heading" className="section-heading">
            Overview
          </h2>

          <div className="space-y-5 body-text">
            <p>
              Diffusion models have made synthetic imagery increasingly realistic, creating a growing need for
              reliable provenance and attribution mechanisms. Invisible watermarking offers one approach, but
              existing methods often operate after image generation, treat latent representations primarily as
              spatial feature maps, or rely on fixed frequency-domain patterns. These signals can weaken when
              generated images undergo compression, geometric transformations, or diffusion-based regeneration.
            </p>

            <p>
              BiSLW introduces a trainable bi-spectral latent watermarking framework that explicitly uses the
              internal frequency structure of diffusion latents. A channel-wise Discrete Cosine Transform
              separates the latent representation into complementary low-frequency and high-frequency components.
              The low-frequency band captures coarse semantic structure, while the high-frequency band represents
              finer textural information.
            </p>

            <p>
              A shared watermark message is independently embedded into both spectral regions using lightweight
              learned networks. Dual spectral decoders recover the identity from both pathways, while a
              cross-band consistency objective encourages the two representations to encode the same watermark.
              This creates structured redundancy across complementary generative modes.
            </p>
          </div>

          {/* Key Contributions */}
          <div className="mt-12">
            <h3 className="subsubsection-heading text-text-primary font-semibold mb-6">
              Key Contributions
            </h3>

            <div className="space-y-6">
              {contributions.map((item) => (
                <div key={item.number} className="contribution-item">
                  <span className="contribution-number">{item.number}</span>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">{item.title}</h4>
                    <p className="body-text text-base">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Frequency interpretation figure */}
        <div className="max-w-content mx-auto mt-16">
          <h3 className="text-h2 font-semibold text-text-primary tracking-tight mb-4 text-center">
            One Identity, Two Spectral Anchors
          </h3>

          <p className="body-text max-w-prose mx-auto text-center mb-8">
            BiSLW is motivated by the frequency hierarchy of diffusion latents. Low-frequency coefficients
            encode broad semantic structure, while higher-frequency coefficients capture local texture and detail.
            Instead of storing the watermark in only one representational mode, BiSLW anchors the same identity
            in both.
          </p>

          <FigureImage
            src="/spectral_decomposition_latent_space.jpg"
            alt="Spectral decomposition of diffusion latents: a stacked feature maps tensor (H×W×C) is transformed via DCT into a frequency domain representation. The low-frequency region (global semantics) and high-frequency region (texture details) are both connected to the shared watermark message w via separate injection pathways."
            caption="The DCT frequency domain of diffusion latents contains a low-frequency region encoding global semantics and a high-frequency region capturing texture details. BiSLW injects the same watermark into both via independent spectral pathways."
            width={1400}
            height={700}
          />

          {/* Band labels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 max-w-2xl mx-auto">
            <div className="border-l-2 border-accent pl-4">
              <p className="band-label text-accent mb-1">LOW FREQUENCY</p>
              <p className="text-sm text-text-secondary">Global semantics · stronger distortion survival</p>
            </div>
            <div className="border-l-2 border-text-tertiary pl-4">
              <p className="band-label text-text-tertiary mb-1">HIGH FREQUENCY</p>
              <p className="text-sm text-text-secondary">Fine texture · complementary identity signal</p>
            </div>
          </div>

          <p className="body-text text-center mt-6 max-w-prose mx-auto text-sm">
            The two bands act as complementary anchors: if an attack disrupts one spectral region more strongly,
            the second pathway retains additional identity evidence.
          </p>
        </div>
      </div>
    </section>
  )
}
