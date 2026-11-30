import { notFound } from "next/navigation";
import { dsaModules } from "@/data/dsa";
import ModuleViewer from "@/components/ModuleViewer";
import { toModuleNavSummary } from "@/lib/moduleNav";
import { createModuleMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const SUBJECT_NAME = "Data Structures & Algorithms";
const SUBJECT_SLUG = "dsa";

export function generateStaticParams() {
  return dsaModules.map((module) => ({
    moduleId: module.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}): Promise<Metadata> {
  const { moduleId } = await params;
  const currentModule = dsaModules.find((m) => m.id === moduleId);

  if (!currentModule) {
    return {
      title: "Module Not Found",
    };
  }

  return createModuleMetadata({
    module: currentModule,
    subjectName: SUBJECT_NAME,
    subjectSlug: SUBJECT_SLUG,
  });
}

export default async function DSAModulePage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;
  const currentModule = dsaModules.find((m) => m.id === moduleId);

  if (!currentModule) {
    notFound();
  }

  const index = dsaModules.findIndex((m) => m.id === moduleId);
  const prevModule = index > 0 ? dsaModules[index - 1] : undefined;
  const nextModule =
    index < dsaModules.length - 1 ? dsaModules[index + 1] : undefined;

  return (
    <ModuleViewer
      module={currentModule}
      index={index}
      subjectName={SUBJECT_NAME}
      subjectSlug={SUBJECT_SLUG}
      prevModule={toModuleNavSummary(prevModule)}
      nextModule={toModuleNavSummary(nextModule)}
    />
  );
}
