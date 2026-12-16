import {
  buildWorkEngagementsFromManifest,
  type CardSize,
  type WorkCategory,
  type WorkEngagement,
  type WorkMetric,
} from "./engagements.manifest";

export type { CardSize, WorkCategory, WorkEngagement, WorkMetric };


export const WORK_ENGAGEMENTS: WorkEngagement[] = buildWorkEngagementsFromManifest();
