// Central metadata configuration for BiSLW project page
// Update this file when paper/arXiv/supplementary URLs become available

export const paper = {
  shortName: 'BiSLW',
  title: 'BiSLW: Bi-Spectral Latent Watermarking for Generative Diffusion Models',
  conference: 'ECCV',
  year: 2026,
  authors: [
    {
      name: 'Aryan Pandit',
      url: null, // set to author website URL when available
      email: '23bec023@iiitdmj.ac.in',
    },
  ],
  affiliation: 'PDPM Indian Institute of Information Technology, Jabalpur, India',
  affiliationShort: 'PDPM IIITDM Jabalpur',

  // Resource links — set to null when unavailable to show as disabled
  arxivUrl: 'https://arxiv.org/abs/2607.02643',
  codeUrl: 'https://github.com/OVER-CODER/BiSLW',
  datasetUrl: 'https://press.liacs.nl/mirflickr/',
  bibtexUrl: 'https://github.com/OVER-CODER/BiSLW#j-citation',
  supplementaryUrl: null, // e.g. '/supplementary.pdf'

  // One-line abstract shown in hero
  oneLiner:
    'BiSLW embeds a shared watermark identity across complementary semantic and textural frequency bands of diffusion latents, improving robustness to regeneration and common distortions while preserving high visual fidelity.',

  // BibTeX entry — update with final proceedings metadata once published
  bibtex: `@inproceedings{pandit2026bislw,
  title     = {BiSLW: Bi-Spectral Latent Watermarking for Generative Diffusion Models},
  author    = {Pandit, Aryan},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2026}
}`,
} as const
