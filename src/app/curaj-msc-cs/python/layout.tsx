import BlogPageHeader from "@/components/BlogPageHeader";
import ModuleSidebar from "@/components/ModuleSidebar";
import { toSidebarModules } from "@/lib/moduleNav";
import PageFooter from "@/components/PageFooter";
import { sidebarPythonModules } from "@/data/curaj-msc-cs/python";
import "@/styles/module-page.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "CURAJ M.Sc. CS — Advanced Python Programming (6.0CSC03) Lab Solutions & Study Modules | Akshaya Parida",
  description:
    "Complete 133-question lab practical study guide for CURAJ M.Sc. Computer Science (6.0CSC03 Advanced Python Programming): Decision Making, Strings/Lists/Tuples/Sets, Functions & Recursion, OOP, Modules & Packages, SQLite & MySQL, Tkinter GUI, and NumPy/Pandas/Matplotlib — with runnable code, syntax breakdown, and exam logic.",
  keywords: [
    "CURAJ Advanced Python Programming",
    "6.0CSC03",
    "Python Lab Practical",
    "Python Decision Making",
    "Python OOP Lab",
    "Python Modules and Packages",
    "Python SQLite MySQL",
    "Tkinter GUI Events",
    "NumPy Pandas Matplotlib Lab",
    "Akshaya Parida",
  ],
  alternates: {
    canonical: "/curaj-msc-cs/python",
  },
  openGraph: {
    title:
      "CURAJ MSc CS — Advanced Python Programming (6.0CSC03) Lab Study Modules | Akshaya Parida",
    description:
      "133 step-by-step Python lab practical programs with syntax explanations, exam logic, and interactive quizzes for Units 1–6.",
    url: "https://akshayaparida.vercel.app/curaj-msc-cs/python",
    type: "website",
  },
};

export default function CurajPythonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="module-page-container">
      <BlogPageHeader
        title="CURAJ MSc CS — Advanced Python Programming (6.0CSC03)"
        backLink="/curaj-msc-cs"
        backTitle="CURAJ Syllabus"
      />

      <div className="module-page-layout">
        <ModuleSidebar
          modules={toSidebarModules(sidebarPythonModules)}
          basePath="/curaj-msc-cs/python"
        />
        <main className="module-content-area">{children}</main>
      </div>

      <PageFooter
        moduleName="CURAJ Advanced Python Programming (6.0CSC03)"
        issueLabel="curaj-msc-cs"
      />
    </div>
  );
}
