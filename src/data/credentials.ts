export interface ExternalProfile {
  readonly label: string;
  readonly shortLabel: string;
  readonly url: string;
}

export interface GoogleCredential {
  readonly id: string;
  readonly title: string;
  readonly kind: string;
  readonly issuer: string;
  readonly date: string;
  readonly summary: string;
  readonly platform: string;
  readonly url: string;
  readonly icon: string;
}

export interface ContinuingEducationItem {
  readonly title: string;
  readonly issuer: string;
  readonly year: string;
}

/** Canonical Master CV PDF artifact published in /public. */
export const MASTER_CV_PDF = {
  href: '/cv-felipe-riquelme.pdf',
  downloadName: 'CV-Felipe-Riquelme-Salvo.pdf',
  sizeLabel: '7.2 KB',
  updatedLabel: 'Dic. 2026'
} as const;

/** Verified public credential profiles referenced in the Master CV. */
export const GOOGLE_PROFILES = {
  googleSkills: {
    label: 'Google Cloud Skills',
    shortLabel: 'Google Skills',
    url: 'https://www.skills.google/public_profiles/7f70f56d-d424-416a-b5eb-fb43c4c79ab5'
  },
  credly: {
    label: 'Credly (Insignias)',
    shortLabel: 'Credly',
    url: 'https://www.credly.com/users/felipe-riquelme.467a7c6d'
  }
} as const satisfies Record<'googleSkills' | 'credly', ExternalProfile>;

/** Official Google Cloud credentials and Skill Badges. */
export const GOOGLE_CREDENTIALS: readonly GoogleCredential[] = [
  {
    id: 'adk-skill-badge',
    title: 'Engineer AI Agents with Agent Development Kit (ADK)',
    kind: 'Skill Badge',
    issuer: 'Google Cloud / Credly',
    date: 'Nov. 2026',
    summary:
      'Construcción y configuración de agentes con grounding (Google Search) y esquemas estructurados Pydantic en Vertex AI / Agent Platform.',
    platform: 'Credly',
    url: GOOGLE_PROFILES.credly.url,
    icon: 'patch-check'
  },
  {
    id: 'genai-leader-path',
    title: 'Generative AI Leader',
    kind: 'Ruta completada',
    issuer: 'Google Cloud Skills',
    date: 'Nov. 2026',
    summary:
      'Fundamentos, arquitectura, gobernanza y adopción estratégica de soluciones de IA generativa en Google Cloud.',
    platform: 'Google Cloud Skills',
    url: GOOGLE_PROFILES.googleSkills.url,
    icon: 'cloud-check'
  }
];

/** Complementary verified courses and certifications. */
export const CONTINUING_EDUCATION: readonly ContinuingEducationItem[] = [
  {
    title: 'Fundamentos de IA & Machine Learning',
    issuer: 'LinkedIn Learning',
    year: '2025'
  },
  {
    title: 'Habilidades de Liderazgo y Resolución de Conflictos',
    issuer: 'SENCE',
    year: '2025'
  }
];
