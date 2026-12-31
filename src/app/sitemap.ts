import { MetadataRoute } from "next";
import { mathematicsModules } from "@/data/mathematics";
import { dbmsModules } from "@/data/dbms";
import { osModules } from "@/data/os";
import { dsaModules } from "@/data/dsa";
import { cProgrammingModules } from "@/data/c-programming";
import { dataStructuresModules } from "@/data/data-structures";
import { algorithmsModules } from "@/data/algorithms";
import { networksModules } from "@/data/networks";
import { awsModules } from "@/data/aws";
import { mlopsModules } from "@/data/mlops";
import { openSourceModules } from "@/data/open-source";
import { gitLinuxCliModules } from "@/data/git-linux-cli";
import { digitalFundamentalsModules } from "@/data/digital-fundamentals";
import { reasoningModules } from "@/data/reasoning";
import { aiModules } from "@/data/curaj-msc-cs/ai";
import { advancedAlgorithmsModules } from "@/data/curaj-msc-cs/advanced-algorithms";
import { pythonModules } from "@/data/curaj-msc-cs/python";
import { professionalCommunicationModules } from "@/data/curaj-msc-cs/professional-communication";
import { DUPLICATE_CANONICAL_ROUTES, SITE_URL } from "@/lib/seo";
import { LearningModule } from "@/types/learning";

export const dynamic = "force-static";

/**
 * Generates clean HTTP-200 sitemap entries, excluding `not-started` stub pages
 * and duplicate module paths whose canonical points elsewhere.
 */
function buildModuleEntries(
  modules: LearningModule[] | undefined,
  subjectSlug: string,
  priority: number,
  lastModified: string,
): MetadataRoute.Sitemap {
  return (modules || [])
    .filter(
      (m) =>
        m.status !== "not-started" &&
        !(`${subjectSlug}/${m.id}` in DUPLICATE_CANONICAL_ROUTES),
    )
    .map((m) => ({
      url: `${SITE_URL}/${subjectSlug}/${m.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
    }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  // Only non-redirecting standalone HTTP 200 static routes belong in the sitemap
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/learning-journey`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/internships-and-jobs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/research`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/gate-cs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ugc-net-jrf`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/curaj-msc-cs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/curaj-msc-cs/assessments`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/curaj-msc-cs/pyqs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ai-engineering`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/engineering-blogs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/politics-and-geopolitics`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/professional-communication`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const moduleGroups: [LearningModule[] | undefined, string, number][] = [
    [mathematicsModules, "mathematics", 0.8],
    [dbmsModules, "dbms", 0.8],
    [osModules, "os", 0.8],
    [cProgrammingModules, "c-programming", 0.8],
    [dataStructuresModules, "data-structures", 0.8],
    [algorithmsModules, "algorithms", 0.8],
    [dsaModules, "dsa", 0.8],
    [networksModules, "networks", 0.8],
    [awsModules, "aws", 0.8],
    [mlopsModules, "mlops", 0.8],
    [openSourceModules, "open-source", 0.85],
    [gitLinuxCliModules, "git-linux-cli", 0.85],
    [digitalFundamentalsModules, "digital-fundamentals", 0.8],
    [reasoningModules, "reasoning", 0.8],
    [aiModules, "curaj-msc-cs/ai", 0.85],
    [advancedAlgorithmsModules, "curaj-msc-cs/advanced-algorithms", 0.85],
    [pythonModules, "curaj-msc-cs/python", 0.85],
    [professionalCommunicationModules, "professional-communication", 0.8],
  ];

  return [
    ...staticPages,
    ...moduleGroups.flatMap(([mods, slug, priority]) =>
      buildModuleEntries(mods, slug, priority, now),
    ),
  ];
}
