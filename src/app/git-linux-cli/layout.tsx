import BlogPageHeader from "@/components/BlogPageHeader";
import ModuleSidebar from "@/components/ModuleSidebar";
import { toSidebarModules } from "@/lib/moduleNav";
import PageFooter from "@/components/PageFooter";
import { gitLinuxCliModules } from "@/data/git-linux-cli";
import "@/styles/module-page.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Git, GitHub & Linux CLI — All-in-One | Akshaya Parida",
  description:
    "All-in-one daily command handbook for Git workflows, undo & reflog recovery, GitHub SSH & gh CLI, and Linux terminal commands.",
  keywords: [
    "Git commands",
    "GitHub CLI",
    "Linux commands",
    "Bash cheat sheet",
    "CLI daily workflow",
    "Akshaya Parida",
  ],
  alternates: {
    canonical: "/git-linux-cli",
  },
  openGraph: {
    title: "Git, GitHub & Linux CLI — All-in-One | Akshaya Parida",
    description:
      "All-in-one daily command handbook for Git, GitHub CLI, and Linux terminal workflows.",
    url: "https://akshayaparida.vercel.app/git-linux-cli",
    type: "website",
  },
};

export default function GitLinuxCliLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="module-page-container">
      <BlogPageHeader
        title="Git, GitHub & Linux CLI"
        backLink="/learning-journey"
        backTitle="My Journey"
      />

      <div className="module-page-layout">
        <ModuleSidebar
          modules={toSidebarModules(gitLinuxCliModules)}
          basePath="/git-linux-cli"
        />
        <main className="module-content-area">{children}</main>
      </div>

      <PageFooter
        moduleName="Git, GitHub & Linux CLI"
        issueLabel="git-linux-cli"
      />
    </div>
  );
}
