import FigureImage from './ui/FigureImage'

function Formula({ children }: { children: React.ReactNode }) {
  return (
    <div className="formula-block my-4 overflow-x-auto">
      <pre className="text-sm leading-relaxed">{children}</pre>
    </div>
  )
}

function SubSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="mb-14">
      <h3 className="subsubsection-heading text-text-primary font-semibold border-b border-border-subtle pb-2 mb-4">
        {title}
      </h3>
      {children}
    </div>
  )
}

export default function Framework() {
  return (
    <section
      id="framework"
      className="section-spacing border-t border-border-subtle bg-white"
      aria-labelledby="framework-heading"
    >
      <div className="section-container">
        <div className="prose-container mx-auto">
          <h2 id="framework-heading" className="section-heading">
            Framework
          </h2>
          <p className="body-text mb-10">
            BiSLW embeds watermark information directly into the latent representation produced by the reverse
            diffusion process, before VAE decoding.
          </p>

          {/* 8.1 Spectral Decomposition */}
          <SubSection id="decomposition" title="Spectral Decomposition">
            <div className="space-y-4 body-text">
              <p>
                The generated latent <span className="formula-inline">z₀</span> is transformed using a
                channel-wise two-dimensional Discrete Cosine Transform. Channel-wise z-score normalization
                compensates for the large magnitude difference between DC and higher-frequency AC coefficients
                before the spectrum is partitioned.
              </p>
              <p>
                The spectral mask radius <span className="formula-inline">r</span> separates the representation
                into low-frequency and high-frequency regions. The decomposition is lossless because the two
                components reconstruct the complete frequency representation.
              </p>
            </div>

            <Formula>{`Z_freq  =  DCT(z₀)

Z_low   =  Z_freq ⊙ M

Z_high  =  Z_freq ⊙ (1 − M)`}</Formula>

            <p className="text-sm text-text-secondary">
              Selected operating point: <span className="formula-inline">r = 0.25</span>
            </p>
          </SubSection>

          {/* 8.2 Bi-Spectral Embedding */}
          <SubSection id="embedding" title="Bi-Spectral Embedding">
            <p className="body-text mb-4">
              The watermark message is injected independently into both bands using lightweight perturbation
              networks <span className="formula-inline">ΔL</span> and <span className="formula-inline">ΔH</span>.
            </p>

            <Formula>{`Z̃_low   =  Z_low  +  αL · ΔL(Z_low,  w)

Z̃_high  =  Z_high +  αH · ΔH(Z_high, w)`}</Formula>

            <p className="body-text mb-3">
              The modified spectral components are recombined and transformed back into latent space using the
              inverse DCT. The resulting latent is then decoded by the frozen VAE.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
              <div className="bg-surface rounded border border-border-subtle p-3">
                <p className="text-xs font-mono text-accent font-semibold mb-1">αL = 0.8</p>
                <p className="text-xs text-text-secondary">
                  Stronger low-frequency embedding — low-frequency perturbations survive common distortions
                  more reliably.
                </p>
              </div>
              <div className="bg-surface rounded border border-border-subtle p-3">
                <p className="text-xs font-mono text-text-tertiary font-semibold mb-1">αH = 0.3</p>
                <p className="text-xs text-text-secondary">
                  Lighter high-frequency signal provides complementary redundancy without unnecessarily
                  affecting fine visual detail.
                </p>
              </div>
            </div>
          </SubSection>

          {/* 8.3 Watermark Extraction */}
          <SubSection id="extraction" title="Watermark Extraction">
            <p className="body-text mb-4">
              A potentially distorted image is encoded back into latent space and decomposed using the same
              spectral transformation. Dedicated low- and high-frequency decoders independently estimate the
              watermark.
            </p>

            <Formula>{`ŵ_L  =  D_L(Z'_low)

ŵ_H  =  D_H(Z'_high)

ŵ   =  ½ (ŵ_L + ŵ_H)`}</Formula>

            <p className="body-text">
              Simple averaging is used to fuse the two estimates, providing a parameter-free consensus between
              the semantic and textural pathways.
            </p>
          </SubSection>

          {/* 8.4 Cross-Band Consistency */}
          <SubSection id="consistency" title="Cross-Band Consistency">
            <p className="body-text mb-4">
              Independent spectral embedding creates the possibility that the two pathways encode inconsistent
              identities. BiSLW addresses this using a cross-band consistency loss that encourages both decoders
              to recover aligned watermark representations.
            </p>

            <Formula>{`ℒ_cons  =  ‖ ŵ_L − ŵ_H ‖²₂`}</Formula>

            <p className="body-text">
              This encourages identity information to remain consistent across both spectral regions.
            </p>
          </SubSection>
        </div>

        {/* Framework Architecture Figure */}
        <div className="max-w-content mx-auto mt-4">
          <FigureImage
            src="/BiSLW_Framework_Architecture.jpg"
            alt="BiSLW training framework showing three phases: Phase 1 (Spectral Watermark Embedding) where the generated latent z₀ undergoes channel-wise DCT decomposition into low-frequency and high-frequency bands, each processed by spectral encoders E_L and E_H conditioned on watermark message w, then recombined via spectral recombination and inverse DCT into watermarked latent z̃₀ decoded by VAE; Phase 2 (Extraction and Robustness) where a watermarked image is attacked then re-encoded by VAE, decomposed by DCT, and processed by dual-band decoders D_L and D_H to produce final estimate ŵ; Phase 3 (Training Losses) showing watermark recovery loss, cross-band consistency loss, latent fidelity loss, and robustness loss."
            caption="BiSLW training framework showing the embedding pipeline (Phase 1), extraction under attack (Phase 2), and the four training objectives (Phase 3)."
            width={1400}
            height={900}
          />
        </div>
      </div>
    </section>
  )
}
