import { notFound } from "next/navigation";
import { gitLinuxCliModules } from "@/data/git-linux-cli";
import ModuleViewer from "@/components/ModuleViewer";
import { toModuleNavSummary } from "@/lib/moduleNav";
import { createModuleMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const SUBJECT_NAME = "Git, GitHub & Linux CLI";
const SUBJECT_SLUG = "git-linux-cli";

export function generateStaticParams() {
  return gitLinuxCliModules.map((module) => ({
    moduleId: module.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}): Promise<Metadata> {
  const { moduleId } = await params;
  const currentModule = gitLinuxCliModules.find((m) => m.id === moduleId);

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

export default async function GitLinuxCliModulePage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;
  const currentModule = gitLinuxCliModules.find((m) => m.id === moduleId);

  if (!currentModule) {
    notFound();
  }

  const index = gitLinuxCliModules.findIndex((m) => m.id === moduleId);
  const prevModule = index > 0 ? gitLinuxCliModules[index - 1] : undefined;
  const nextModule =
    index < gitLinuxCliModules.length - 1
      ? gitLinuxCliModules[index + 1]
      : undefined;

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
