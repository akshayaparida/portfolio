import { notFound } from "next/navigation";
import { pythonModules } from "@/data/curaj-msc-cs/python";
import ModuleViewer from "@/components/ModuleViewer";
import { toModuleNavSummary } from "@/lib/moduleNav";
import { createModuleMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const SUBJECT_NAME = "CURAJ MSc CS - Advanced Python Programming";
const SUBJECT_SLUG = "curaj-msc-cs/python";

export function generateStaticParams() {
  return pythonModules.map((module) => ({
    moduleId: module.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}): Promise<Metadata> {
  const { moduleId } = await params;
  const currentModule = pythonModules.find((m) => m.id === moduleId);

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

export default async function CurajPythonModulePage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;
  const currentModule = pythonModules.find((m) => m.id === moduleId);

  if (!currentModule) {
    notFound();
  }

  const index = pythonModules.findIndex((m) => m.id === moduleId);
  const prevModule = index > 0 ? pythonModules[index - 1] : undefined;
  const nextModule =
    index < pythonModules.length - 1 ? pythonModules[index + 1] : undefined;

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
