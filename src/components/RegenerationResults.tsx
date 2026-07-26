import FigureImage from './ui/FigureImage'

export default function RegenerationResults() {
  return (
    <section
      id="regeneration"
      className="section-spacing border-t border-border-subtle bg-white"
      aria-labelledby="regen-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto mb-8">
          <h2 id="regen-heading" className="section-heading">
            Surviving Diffusion Regeneration
          </h2>

          <p className="body-text">
            Diffusion regeneration is particularly challenging because the image is re-encoded, perturbed
            with noise, and denoised again, potentially destroying embedded information. BiSLW degrades
            gradually as regeneration strength increases, outperforming representative watermarking baselines
            across the evaluated regeneration timesteps.
          </p>
        </div>

        <div className="max-w-content mx-auto">
          <FigureImage
            src="/regeneration_robustness.png"
            alt="Line plot showing bit accuracy (%) versus regeneration timestep (50–500) for four methods: LaWa (purple dashed), HiDDeN (red dash-dot), Stable Signature (green dotted), and BiSLW Ours (blue solid). BiSLW consistently outperforms the baselines across all timesteps, remaining above 96% through timestep 250 and reaching approximately 92% at timestep 500. HiDDeN degrades most sharply, falling to below 60% at timestep 500."
            caption="Bit accuracy as regeneration strength increases. BiSLW remains above 96% through t* = 250 and reaches 92% at t* = 500, outperforming LaWa, Stable Signature, and HiDDeN across all evaluated timesteps."
            width={900}
            height={560}
          />

          <p className="body-text text-sm mt-4 max-w-prose mx-auto">
            The result supports the use of complementary semantic and textural anchors rather than relying on
            a single latent representation. Low-frequency components are more resilient to the diffusion
            re-noising process, while high-frequency components contribute complementary evidence where the
            semantic signal is partially disrupted.
          </p>
        </div>
      </div>
    </section>
  )
}
