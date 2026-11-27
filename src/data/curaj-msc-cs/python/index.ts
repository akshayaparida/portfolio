import { LearningModule } from "@/types/learning";
import { pythonUnit1DecisionSelectionModule } from "./01-unit-1-decision-making-selection";
import { pythonUnit1StringsListsTuplesSetsModule } from "./02-unit-1-strings-lists-tuples-sets";
import { pythonUnit1FunctionsModule } from "./03-unit-1-functions-recursion";
import { pythonUnit2And4OopModulesModule } from "./04-unit-2-4-oop-modules-packages";
import { pythonUnit5DatabasesModule } from "./05-unit-5-databases-sqlite-mysql";
import { pythonUnit5And6GuiDataModule } from "./06-unit-5-6-gui-tkinter-data-analysis";

export const pythonModules: LearningModule[] = [
  pythonUnit1DecisionSelectionModule,
  pythonUnit1StringsListsTuplesSetsModule,
  pythonUnit1FunctionsModule,
  pythonUnit2And4OopModulesModule,
  pythonUnit5DatabasesModule,
  pythonUnit5And6GuiDataModule,
];

export const sidebarPythonModules: LearningModule[] = pythonModules;

export {
  pythonUnit1DecisionSelectionModule,
  pythonUnit1StringsListsTuplesSetsModule,
  pythonUnit1FunctionsModule,
  pythonUnit2And4OopModulesModule,
  pythonUnit5DatabasesModule,
  pythonUnit5And6GuiDataModule,
};
