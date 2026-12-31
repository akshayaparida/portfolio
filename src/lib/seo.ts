import type { Metadata } from "next";
import { LearningModule } from "@/types/learning";

export const SITE_URL = "https://akshayaparida.vercel.app";

/** Canonical landing targets for subject root URLs that redirect to their first module. */
export const SUBJECT_LANDING_ROUTES: Record<string, string> = {
  algorithms: "/algorithms/00-algorithm-introduction",
  aws: "/aws/cloud-foundations",
  "c-programming": "/c-programming/01-types-operators-precedence",
  "curaj-msc-cs/advanced-algorithms":
    "/curaj-msc-cs/advanced-algorithms/unit-1-analysis-divide-conquer",
  "curaj-msc-cs/ai": "/curaj-msc-cs/ai/unit-1-uninformed-search",
  "curaj-msc-cs/python":
    "/curaj-msc-cs/python/unit-1-decision-making-selection",
  "data-structures": "/data-structures/00-definition-ds",
  dbms: "/dbms/database-fundamentals",
  "digital-fundamentals": "/digital-fundamentals/number-systems",
  dsa: "/data-structures/00-definition-ds",
  "git-linux-cli": "/git-linux-cli/all-in-one-daily-commands",
  mathematics: "/mathematics/basic-math",
  mlops: "/mlops/data-exploration",
  networks: "/networks/network-basics",
  "open-source": "/open-source/ideation-and-architecture",
  os: "/os/process-management",
  reasoning: "/reasoning/number-series",
};

/** Maps shared duplicate module paths to their single canonical home URL. */
export const DUPLICATE_CANONICAL_ROUTES: Record<string, string> = {
  "reasoning/number-systems": "/digital-fundamentals/number-systems",
  "reasoning/logic-gates-boolean": "/digital-fundamentals/logic-gates-boolean",
  "dsa/00-algorithmic-complexity": "/algorithms/01-asymptotic-analysis",
  "dsa/00b-ds-introduction": "/data-structures/00-definition-ds",
  "dsa/01-arrays-strings": "/data-structures/01-memory-arrays",
  "dsa/02-linked-lists": "/data-structures/02-linked-lists",
  "dsa/03-stacks-queues": "/data-structures/03-stacks",
  "dsa/04-hashing": "/data-structures/08-hashing",
  "dsa/05-trees": "/data-structures/05-trees-binary-trees",
  "dsa/06-heaps": "/data-structures/07-heaps-priority-queues",
  "dsa/07-graphs": "/data-structures/09-graphs-representation",
  "dsa/08-searching-sorting": "/algorithms/03-sorting",
  "dsa/09-advanced-algorithms": "/algorithms/06-dynamic-programming",
  "dsa/10-trie-advanced-ds": "/data-structures/10-advanced-ds",
  "dsa/11-pyq-revision": "/gate-cs",
};

export function getSubjectLandingPath(subjectSlug: string): string {
  return SUBJECT_LANDING_ROUTES[subjectSlug] ?? `/${subjectSlug}`;
}

export interface ModuleMetaParams {
  module: LearningModule;
  subjectName: string;
  subjectSlug: string;
}

/**
 * Builds search-optimized metadata for any learning module page.
 */
export function createModuleMetadata({
  module,
  subjectName,
  subjectSlug,
}: ModuleMetaParams): Metadata {
  const routeKey = `${subjectSlug}/${module.id}`;
  const canonicalPath = DUPLICATE_CANONICAL_ROUTES[routeKey] ?? `/${routeKey}`;
  const url = `${SITE_URL}${canonicalPath}`;

  const keywords: string[] = [
    module.title,
    `${module.title} notes`,
    `${module.title} tutorial`,
    `${module.title} practice questions`,
    subjectName,
    `${subjectName} notes`,
    `${subjectName} syllabus`,
    "GATE CS",
    "GATE Computer Science",
    "UGC NET Computer Science",
    "MSc Computer Science",
    "Computer Science Engineering",
    "Software Engineering Notes",
    "Akshaya Parida",
    ...(module.tags || []),
    ...(module.skills || []),
  ];

  const pageTitle = `${module.title} — ${subjectName} Notes | GATE CS & UGC NET`;
  const description = `${module.description} In-depth study notes, architectural diagrams, mathematical formulations, and step-by-step practice questions for ${subjectName}.`;

  return {
    title: pageTitle,
    description,
    keywords,
    authors: [{ name: "Akshaya Parida", url: SITE_URL }],
    creator: "Akshaya Parida",
    publisher: "Akshaya Parida",
    alternates: {
      canonical: canonicalPath,
    },
    ...(module.status === "not-started"
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    openGraph: {
      title: `${module.title} | ${subjectName} | Akshaya Parida`,
      description,
      url,
      siteName: "Akshaya Parida Portfolio",
      type: "article",
      locale: "en_US",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${module.title} - ${subjectName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${module.title} | ${subjectName}`,
      description,
      images: ["/og-image.jpg"],
      creator: "@akshaya_parida_",
    },
  };
}

/**
 * Generates Schema.org JSON-LD structured data (TechArticle, BreadcrumbList, FAQPage)
 * for enhanced Google Search rich snippets.
 */
export function createModuleJsonLd({
  module,
  subjectName,
  subjectSlug,
}: ModuleMetaParams) {
  const routeKey = `${subjectSlug}/${module.id}`;
  const canonicalPath = DUPLICATE_CANONICAL_ROUTES[routeKey] ?? `/${routeKey}`;
  const url = `${SITE_URL}${canonicalPath}`;

  const schemas: Record<string, unknown>[] = [
    // 1. TechArticle Schema
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: module.title,
      description: module.description,
      url,
      mainEntityOfPage: url,
      inLanguage: "en-US",
      author: {
        "@type": "Person",
        name: "Akshaya Parida",
        url: SITE_URL,
      },
      publisher: {
        "@type": "Person",
        name: "Akshaya Parida",
        url: SITE_URL,
      },
      articleSection: subjectName,
      keywords: (module.tags || [subjectName, "Computer Science"]).join(", "),
      learningResourceType: "Study Guide",
      educationalLevel: "Advanced",
      about: [
        {
          "@type": "Thing",
          name: module.title,
        },
        {
          "@type": "Thing",
          name: subjectName,
        },
      ],
    },

    // 2. BreadcrumbList Schema
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: subjectName,
          item: `${SITE_URL}${getSubjectLandingPath(subjectSlug)}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: module.title,
          item: url,
        },
      ],
    },
  ];

  // 3. FAQPage Schema for Practice Quiz Questions (Google Rich Results)
  if (module.practiceQuiz && module.practiceQuiz.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: module.practiceQuiz.map((q) => {
        let answerText = q.explanation || "";
        if (
          !answerText &&
          typeof q.correctAnswer === "number" &&
          q.options[q.correctAnswer]
        ) {
          answerText = `Correct answer: ${q.options[q.correctAnswer]}`;
        }
        return {
          "@type": "Question",
          name: q.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              answerText ||
              "Refer to the module study guide for full solution details.",
          },
        };
      }),
    });
  }

  return schemas;
}
