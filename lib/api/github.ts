import { z } from "zod";
import { site } from "@/lib/site";

const activitySchema = z.object({
  total: z.object({ lastYear: z.number() }),
  contributions: z
    .array(z.object({ date: z.iso.date(), count: z.number(), level: z.number().int().min(0).max(4) }))
    .min(1),
});

export type Activity = z.infer<typeof activitySchema>;

/** The last year of GitHub contributions, or null when the service cannot be reached. */
export async function getActivity(): Promise<Activity | null> {
  const user = process.env.GITHUB_CONTRIBUTIONS_USER?.trim() || site.githubUser;
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return null;
    return activitySchema.parse(await response.json());
  } catch {
    return null;
  }
}
