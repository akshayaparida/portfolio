import { LearningModule } from "@/types/learning";

export type ModuleNavSummary = Pick<LearningModule, "id" | "title">;

export function toSidebarModules(
  modules: Pick<LearningModule, "id" | "title">[],
): ModuleNavSummary[] {
  return modules.map(({ id, title }) => ({ id, title }));
}

export function toModuleNavSummary(
  module?: Pick<LearningModule, "id" | "title">,
): ModuleNavSummary | undefined {
  return module ? { id: module.id, title: module.title } : undefined;
}
