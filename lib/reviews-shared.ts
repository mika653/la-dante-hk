// Review type + seed, shared by the client hook, admin page, and server actions.
import { testimonials } from "@/lib/data";

// Optional 繁中 translation of a review's text, filled by the feed (MT) for /zh.
export type ReviewZh = { quote?: string; level?: string };
export const REVIEW_ZH_FIELDS = ["quote", "level"] as const;

export type Review = {
  id: string;
  quote: string;
  name: string;
  level: string;
  year: number;
  published: boolean;
  zh?: ReviewZh | null;
};

export const seedReviews: Review[] = testimonials.map((t, i) => ({
  ...t, id: `seed-r-${i}`, published: true,
}));
