import sitemap from "@/app/sitemap";
import {
  createModuleJsonLd,
  createModuleMetadata,
  DUPLICATE_CANONICAL_ROUTES,
  getSubjectLandingPath,
  SITE_URL,
  SUBJECT_LANDING_ROUTES,
} from "@/lib/seo";
import { LearningModule } from "@/types/learning";

const sampleCompletedModule: LearningModule = {
  id: "unit-1-uninformed-search",
  title: "Unit 1: Uninformed Search",
  description: "BFS, DFS, IDDFS, and UCS.",
  status: "completed",
  detailedContent: "# Unit 1",
};

const sampleStubModule: LearningModule = {
  id: "unit-3-adversarial-search",
  title: "Unit 3: Adversarial Search",
  description: "Minimax and Alpha-Beta outline.",
  status: "not-started",
  detailedContent: "# Outline",
};

describe("SEO & Google Search Console hygiene", () => {
  it("excludes redirecting subject roots, not-started stubs, and duplicates from sitemap", () => {
    const entries = sitemap();
    const urls = new Set(entries.map((e) => e.url));

    for (const rootSlug of Object.keys(SUBJECT_LANDING_ROUTES)) {
      expect(urls.has(`${SITE_URL}/${rootSlug}`)).toBe(false);
    }

    for (const dupSlug of Object.keys(DUPLICATE_CANONICAL_ROUTES)) {
      expect(urls.has(`${SITE_URL}/${dupSlug}`)).toBe(false);
    }

    expect(urls.has(`${SITE_URL}/digital-fundamentals/number-systems`)).toBe(
      true,
    );
    expect(
      urls.has(`${SITE_URL}/curaj-msc-cs/ai/unit-1-uninformed-search`),
    ).toBe(true);
    expect(
      urls.has(`${SITE_URL}/curaj-msc-cs/ai/unit-3-adversarial-search`),
    ).toBe(false);
    expect(
      urls.has(`${SITE_URL}/professional-communication/cia1-2026-paper`),
    ).toBe(true);
  });

  it("assigns canonical override for duplicate modules across subjects", () => {
    const meta = createModuleMetadata({
      module: {
        ...sampleCompletedModule,
        id: "number-systems",
        title: "6. Number Systems",
      },
      subjectName: "Reasoning & Quantitative Aptitude",
      subjectSlug: "reasoning",
    });

    expect(meta.alternates?.canonical).toBe(
      "/digital-fundamentals/number-systems",
    );

    const dsaLinkedListsMeta = createModuleMetadata({
      module: {
        ...sampleCompletedModule,
        id: "02-linked-lists",
        title: "2. Linked Lists",
      },
      subjectName: "Data Structures & Algorithms",
      subjectSlug: "dsa",
    });

    expect(dsaLinkedListsMeta.alternates?.canonical).toBe(
      "/data-structures/02-linked-lists",
    );
  });

  it("marks not-started placeholder modules as noindex while allowing link following", () => {
    const meta = createModuleMetadata({
      module: sampleStubModule,
      subjectName: "Introduction to Artificial Intelligence",
      subjectSlug: "curaj-msc-cs/ai",
    });

    expect(meta.robots).toEqual({ index: false, follow: true });
  });

  it("points module BreadcrumbList JSON-LD directly to non-redirecting landing path", () => {
    const schemas = createModuleJsonLd({
      module: sampleCompletedModule,
      subjectName: "Introduction to Artificial Intelligence",
      subjectSlug: "curaj-msc-cs/ai",
    });
    const breadcrumb = schemas[1] as {
      itemListElement: Array<{ position: number; item: string }>;
    };

    expect(breadcrumb.itemListElement[1].item).toBe(
      `${SITE_URL}${getSubjectLandingPath("curaj-msc-cs/ai")}`,
    );
  });
});
