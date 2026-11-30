"use client";

import React from "react";
import dynamic from "next/dynamic";
import ModuleViewer from "@/components/ModuleViewer";
import { LearningModule } from "@/types/learning";
import type { ModuleNavSummary } from "@/lib/moduleNav";

const demoComponents: Record<string, React.ComponentType> = {
  vectors: dynamic(
    () => import("@/components/math-visualizations/VectorSpace2D"),
  ),
  matrices: dynamic(
    () => import("@/components/math-visualizations/MatrixMultiplication"),
  ),
  pca: dynamic(
    () => import("@/components/math-visualizations/PCAVisualization"),
  ),
  "gradient-descent": dynamic(
    () => import("@/components/math-visualizations/GradientDescentPlayground"),
  ),
  activations: dynamic(
    () => import("@/components/math-visualizations/ActivationFunctions"),
  ),
  "scalar-mult": dynamic(
    () => import("@/components/math-visualizations/ScalarMultiplication"),
  ),
};

export default function MathModuleClient({
  module,
  index,
  subjectName,
  subjectSlug,
  prevModule,
  nextModule,
}: {
  module: LearningModule;
  index: number;
  subjectName?: string;
  subjectSlug?: string;
  prevModule?: ModuleNavSummary;
  nextModule?: ModuleNavSummary;
}) {
  return (
    <ModuleViewer
      module={module}
      index={index}
      subjectName={subjectName}
      subjectSlug={subjectSlug}
      prevModule={prevModule}
      nextModule={nextModule}
      demoComponents={demoComponents}
    />
  );
}
