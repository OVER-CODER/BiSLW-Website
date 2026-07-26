export default function Conclusion() {
  return (
    <section
      id="conclusion"
      className="section-spacing border-t border-border-subtle bg-white"
      aria-labelledby="conclusion-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto">
          <h2 id="conclusion-heading" className="section-heading">
            Conclusion
          </h2>

          <div className="space-y-5 body-text">
            <p>
              BiSLW approaches diffusion watermarking as a representation problem: instead of embedding
              identity into a single spatial or spectral location, it distributes the same watermark across
              complementary semantic and textural structures of latent space.
            </p>

            <p>
              The resulting bi-spectral representation combines learned dual-band embedding, cross-band
              consistency, and attack-conditioned extraction to improve robustness against common distortions
              and diffusion regeneration while preserving high perceptual and generative fidelity.
            </p>

            <p>
              Experiments and ablations further show that the performance gains arise from complementary
              spectral redundancy, with controllable trade-offs through the spectral partition, embedding
              strengths, payload size, and latent fidelity objective.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
