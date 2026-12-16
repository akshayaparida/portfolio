"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import CodeBlock from "@/components/CodeBlock";
import ErrorBoundary from "@/components/ErrorBoundary";
import MathErrorFallback from "@/components/MathErrorFallback";
import PracticeQuiz from "@/components/PracticeQuiz";
import TableOfContents, { slugify } from "@/components/TableOfContents";
import AudioReader from "@/components/AudioReader";
import { LearningModule } from "@/types/learning";
import type { ModuleNavSummary } from "@/lib/moduleNav";
import { createModuleJsonLd, getSubjectLandingPath } from "@/lib/seo";
import type { Root as MdastRoot, RootContent } from "mdast";
import "katex/dist/katex.min.css";

interface ModuleViewerProps {
  module: LearningModule;
  index: number;
  subjectName?: string;
  subjectSlug?: string;
  prevModule?: ModuleNavSummary;
  nextModule?: ModuleNavSummary;
  demoComponents?: Record<string, React.ComponentType>;
}

const Pre = ({
  children,
  ...props
}: React.HTMLAttributes<HTMLPreElement> & { children?: React.ReactNode }) => {
  if (React.isValidElement<{ isBlockCode?: boolean }>(children)) {
    return React.cloneElement(children, {
      isBlockCode: true,
    });
  }
  return <pre {...props}>{children}</pre>;
};

const sanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    "*": [
      ...(defaultSchema.attributes?.["*"] || []),
      "className",
      "id",
      "style",
    ],
    a: [...(defaultSchema.attributes?.a || []), "target", "rel", "href"],
  },
};

const ExternalLink = ({
  href,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
    {children}
  </a>
);

const ExamImage = ({
  src,
  alt,
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) => (
  <figure className="exam-image-container">
    <div className="exam-image-frame">
      <img
        src={src}
        alt={alt || "Exam Paper Reference"}
        className="exam-paper-img"
        loading="lazy"
        {...props}
      />
    </div>
    <figcaption className="exam-image-caption">
      <span className="exam-image-caption-text">
        <i
          className="fa-solid fa-file-invoice"
          style={{ marginRight: 8, color: "#3b82f6" }}
        />
        {alt || "Official Examination Question Paper"}
      </span>
      {typeof src === "string" && (
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="exam-image-open-btn"
          title="Open high-resolution image in new tab"
        >
          <span>Open Full Paper</span>
          <i className="fa-solid fa-arrow-up-right-from-square" />
        </a>
      )}
    </figcaption>
  </figure>
);

function getNodeText(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) {
    return children.map(getNodeText).join("");
  }
  if (
    React.isValidElement<{
      children?: React.ReactNode;
      className?: string;
    }>(children)
  ) {
    const className = String(children.props?.className || "");
    // Ignore KaTeX MathML so we do not duplicate math characters
    if (className.includes("katex-mathml")) {
      return "";
    }
    if (children.props?.children) {
      return getNodeText(children.props.children);
    }
  }
  return "";
}

// Suppress duplicate markdown h1 that repeats the module title
const Heading1 = () => null;

// Reusable Listen Button with Live State Feedback
const SectionListenButton = ({
  headingText,
  compact = false,
}: {
  headingText: string;
  compact?: boolean;
}) => {
  const [speechState, setSpeechState] = useState<{
    isActive: boolean;
    isPlaying: boolean;
    isPaused: boolean;
  }>({ isActive: false, isPlaying: false, isPaused: false });

  useEffect(() => {
    const handleSpeechState = (e: Event) => {
      const detail = (
        e as CustomEvent<{
          activeSection: string | null;
          isPlaying: boolean;
          isPaused: boolean;
        }>
      ).detail;
      if (!detail) return;
      const isActive =
        Boolean(detail.activeSection) &&
        detail.activeSection?.toLowerCase().trim() ===
          headingText.toLowerCase().trim();
      setSpeechState({
        isActive,
        isPlaying: isActive && detail.isPlaying,
        isPaused: isActive && detail.isPaused,
      });
    };

    window.addEventListener("study-speech-state", handleSpeechState);
    return () => {
      window.removeEventListener("study-speech-state", handleSpeechState);
    };
  }, [headingText]);

  const handleListen = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("study-listen-section", {
          detail: { heading: headingText },
        }),
      );
    }
  };

  const isCurrentlyPlaying =
    speechState.isActive && speechState.isPlaying && !speechState.isPaused;
  const isCurrentlyPaused = speechState.isActive && speechState.isPaused;

  return (
    <button
      type="button"
      onClick={handleListen}
      className={`heading-audio-listen-btn ${compact ? "compact" : ""} ${speechState.isActive ? "is-active" : ""}`}
      title={
        isCurrentlyPlaying
          ? `Pause listening: ${headingText}`
          : isCurrentlyPaused
            ? `Resume listening: ${headingText}`
            : `Listen to: ${headingText}`
      }
      aria-label={`Listen to: ${headingText}`}
    >
      {isCurrentlyPlaying ? (
        <i className="fa-solid fa-pause"></i>
      ) : isCurrentlyPaused ? (
        <i className="fa-solid fa-play"></i>
      ) : (
        <i className="fa-solid fa-volume-high"></i>
      )}
      {!compact && (
        <span className="listen-btn-text">
          {isCurrentlyPlaying
            ? "Playing"
            : isCurrentlyPaused
              ? "Paused"
              : "Listen"}
        </span>
      )}
    </button>
  );
};

// Custom Headings with Auto-Generated IDs & Clean Hover Anchors
const Heading2 = ({
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => {
  const text = getNodeText(children);
  const id = slugify(text);

  return (
    <h2 id={id} className="heading-with-anchor heading-h2 group" {...props}>
      <span className="heading-text">{children}</span>
      <div className="heading-actions-bar">
        <SectionListenButton headingText={text} />
        <a
          href={`#${id}`}
          className="heading-anchor-link"
          aria-label={`Link to section: ${text}`}
          title="Direct section link"
        >
          #
        </a>
      </div>
    </h2>
  );
};

const Heading3 = ({
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => {
  const text = getNodeText(children);
  const id = slugify(text);

  return (
    <h3 id={id} className="heading-with-anchor heading-h3 group" {...props}>
      <span className="heading-text">{children}</span>
      <div className="heading-actions-bar">
        <SectionListenButton headingText={text} compact />
        <a
          href={`#${id}`}
          className="heading-anchor-link"
          aria-label={`Link to subtopic: ${text}`}
          title="Direct section link"
        >
          #
        </a>
      </div>
    </h3>
  );
};

const Heading4 = ({
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => {
  const text = getNodeText(children);
  const id = slugify(text);
  return (
    <h4 id={id} className="heading-with-anchor heading-h4 group" {...props}>
      <span className="heading-text">{children}</span>
      <div className="heading-actions-bar">
        <SectionListenButton headingText={text} compact />
        <a
          href={`#${id}`}
          className="heading-anchor-link"
          aria-label={`Link to subtopic: ${text}`}
          title="Direct section link"
        >
          #
        </a>
      </div>
    </h4>
  );
};

const Heading5 = ({
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => {
  const text = getNodeText(children);
  const id = slugify(text);
  return (
    <h5 id={id} className="heading-with-anchor heading-h5 group" {...props}>
      <span className="heading-text">{children}</span>
      <a
        href={`#${id}`}
        className="heading-anchor-link"
        aria-label={`Link to concept: ${text}`}
        title="Direct section link"
      >
        #
      </a>
    </h5>
  );
};

function cleanAlertChildren(node: React.ReactNode): React.ReactNode {
  if (typeof node === "string") {
    return node.replace(
      /^\s*(\[!?(?:TIP|NOTE|WARNING|CAUTION|IMPORTANT|QUESTION|LOGIC|ANSWER|SOLUTION|BLOG|DEEPDIVE|EXAM SHORTCUT|EXAM TIP|LAB QUESTION|SYNTAX & LOGIC)\]?:?)\s*/i,
      "",
    );
  }
  if (Array.isArray(node)) {
    if (node.length === 0) return node;
    let removed = false;
    return node.map((child) => {
      if (removed) return child;
      const cleaned = cleanAlertChildren(child);
      if (typeof child === "string" && cleaned !== child) {
        removed = true;
        return cleaned;
      }
      if (
        React.isValidElement(child) &&
        getNodeText(cleaned) !== getNodeText(child)
      ) {
        removed = true;
        return cleaned;
      }
      return cleaned;
    });
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return React.cloneElement(node, {
      ...node.props,
      children: cleanAlertChildren(node.props.children),
    });
  }
  return node;
}

const CollapsibleCallout = ({
  children,
  variant,
  showLabel,
  hideLabel,
  showIcon,
  hideIcon,
}: {
  children: React.ReactNode;
  variant: "answer" | "blog";
  showLabel: string;
  hideLabel: string;
  showIcon: string;
  hideIcon: string;
}) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className={`callout-box callout-${variant}`}>
      <button
        type="button"
        className={`callout-${variant}-toggle`}
        aria-expanded={revealed}
        onClick={() => setRevealed((prev) => !prev)}
      >
        <span className={`callout-${variant}-toggle-label`}>
          <i
            className={`fa-solid ${revealed ? hideIcon : showIcon} callout-icon-glyph`}
          ></i>
          <span>{revealed ? hideLabel : showLabel}</span>
        </span>
        <i
          className={`fa-solid ${revealed ? "fa-chevron-up" : "fa-chevron-down"}`}
          aria-hidden="true"
        ></i>
      </button>
      {revealed && <div className="callout-content-body">{children}</div>}
    </div>
  );
};

// Custom Blockquote Renderer for Rich Alert Callouts
const Blockquote = ({
  children,
  ...props
}: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => {
  const text = getNodeText(children);
  const trimmed = text.trim();

  if (/^(\[!ANSWER\]|\[!SOLUTION\]|ANSWER:|SOLUTION:)/i.test(trimmed)) {
    return (
      <CollapsibleCallout
        variant="answer"
        showLabel="Show Answer & Reasoning"
        hideLabel="Hide Answer & Reasoning"
        showIcon="fa-eye"
        hideIcon="fa-eye-slash"
      >
        {cleanAlertChildren(children)}
      </CollapsibleCallout>
    );
  }

  if (/^(\[!BLOG\]|\[!DEEPDIVE\]|BLOG:)/i.test(trimmed)) {
    return (
      <CollapsibleCallout
        variant="blog"
        showLabel="Read Blog Deep-Dive"
        hideLabel="Hide Blog Deep-Dive"
        showIcon="fa-book-open"
        hideIcon="fa-book-open"
      >
        {cleanAlertChildren(children)}
      </CollapsibleCallout>
    );
  }

  let type = "default";
  let icon = "fa-quote-left";
  let label = "Note";

  if (/^(\[!TIP\]|TIP:)/i.test(trimmed)) {
    type = "tip";
    icon = "fa-lightbulb";
    label = "Tip";
  } else if (/^(\[!NOTE\]|NOTE:)/i.test(trimmed)) {
    type = "note";
    icon = "fa-circle-info";
    label = "Note";
  } else if (/^(\[!WARNING\]|WARNING:|CAUTION:|\[!CAUTION\])/i.test(trimmed)) {
    type = "warning";
    icon = "fa-triangle-exclamation";
    label = "Warning";
  } else if (/^(\[!IMPORTANT\]|IMPORTANT:)/i.test(trimmed)) {
    type = "important";
    icon = "fa-star";
    label = "Important";
  } else if (/^(\[!QUESTION\]|QUESTION:|LAB QUESTION:)/i.test(trimmed)) {
    type = "question";
    icon = "fa-circle-question";
    label = "Lab Question";
  } else if (/^(\[!LOGIC\]|SYNTAX & LOGIC:)/i.test(trimmed)) {
    type = "logic";
    icon = "fa-brain";
    label = "Syntax & Logic Reason";
  } else if (/^(Exam Shortcut|EXAM SHORTCUT|Exam Tip):/i.test(trimmed)) {
    type = "exam";
    icon = "fa-bolt";
    label = "Exam Shortcut";
  }

  if (type !== "default") {
    return (
      <div className={`callout-box callout-${type}`}>
        <div className="callout-header-bar">
          <i className={`fa-solid ${icon} callout-icon-glyph`}></i>
          <span className="callout-badge-title">{label}</span>
        </div>
        <div className="callout-content-body">
          {cleanAlertChildren(children)}
        </div>
      </div>
    );
  }

  return (
    <blockquote className="custom-standard-blockquote" {...props}>
      {children}
    </blockquote>
  );
};

// Estimate reading time based on word count
function getReadingTime(text?: string): number {
  if (!text) return 3;
  const words = text.trim().split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 180));
}

// ─── Remark plugin: merge consecutive language implementation blocks into tabs ───
function remarkCodeTabs() {
  return (tree: MdastRoot) => {
    if (!tree || !tree.children) return;
    const children = tree.children;
    const newChildren: RootContent[] = [];
    let i = 0;

    const parseLangHeading = (node: RootContent) => {
      if (!node || node.type !== "heading") return null;
      const text = (node.children || [])
        .map((c) => ("value" in c ? (c.value as string) : ""))
        .join("")
        .trim();
      const m =
        /^(C\+\+|C|Python|Java|JavaScript|TypeScript|Go|Rust)\s+Implementation(?:\s*\((.*?)\))?/i.exec(
          text,
        );
      if (m) {
        return {
          langLabel: m[1],
          langKey: m[1].toLowerCase() === "c++" ? "cpp" : m[1].toLowerCase(),
          subtitle: m[2] || "",
        };
      }
      return null;
    };

    while (i < children.length) {
      const node = children[i];
      const headingInfo = parseLangHeading(node);
      const nextNode = children[i + 1];

      if (headingInfo && nextNode && nextNode.type === "code") {
        const tabs: {
          lang: string;
          label: string;
          title: string;
          code: string;
        }[] = [];
        let cursor = i;

        while (cursor < children.length) {
          const h = parseLangHeading(children[cursor]);
          const codeNode = children[cursor + 1];
          if (h && codeNode && codeNode.type === "code") {
            tabs.push({
              lang: codeNode.lang || h.langKey,
              label: h.langLabel,
              title: h.subtitle,
              code: codeNode.value,
            });
            cursor += 2;
            // Skip thematic breaks between implementations
            if (children[cursor] && children[cursor].type === "thematicBreak") {
              cursor++;
            }
          } else {
            break;
          }
        }

        if (tabs.length >= 2) {
          newChildren.push({
            type: "code",
            lang: "multilang",
            value: JSON.stringify(tabs),
          });
          i = cursor;
          continue;
        }
      }

      newChildren.push(node);
      i++;
    }

    tree.children = newChildren;
  };
}

export default function ModuleViewer({
  module,
  index,
  subjectName,
  subjectSlug,
  prevModule,
  nextModule,
  demoComponents = {},
}: ModuleViewerProps) {
  const readingTime = getReadingTime(module.detailedContent);
  const quizCount = module.practiceQuiz?.length || 0;
  const hasDemos = Boolean(
    module.subModules &&
    module.subModules.some((subModule) =>
      Boolean(demoComponents[subModule.id]),
    ),
  );
  const hasQuiz = quizCount > 0;

  const jsonLdSchemas =
    subjectName && subjectSlug
      ? createModuleJsonLd({ module, subjectName, subjectSlug })
      : null;

  return (
    <div className="module-viewer-layout">
      {/* Schema.org Structured Data (JSON-LD) for Search Engine Rich Snippets */}
      {jsonLdSchemas && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdSchemas),
          }}
        />
      )}

      {/* Center Main Content Card */}
      <article className="module-card">
        {/* Module Header with Clean Minimal Metadata */}
        <header className="module-header">
          {/* Breadcrumb Navigation for SEO Hierarchy */}
          {subjectName && subjectSlug && (
            <nav className="module-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/" className="breadcrumb-link">
                <i className="fa-solid fa-house"></i> Home
              </Link>
              <span className="breadcrumb-sep" aria-hidden="true">
                /
              </span>
              <Link
                href={getSubjectLandingPath(subjectSlug)}
                className="breadcrumb-link"
              >
                {subjectName}
              </Link>
              <span className="breadcrumb-sep" aria-hidden="true">
                /
              </span>
              <span className="breadcrumb-current" aria-current="page">
                Study Notes
              </span>
            </nav>
          )}

          <div className="module-meta-line">
            <span className="module-number">Module {index + 1}</span>
            <span className="meta-dot">·</span>
            <span className="module-meta-text">
              <i className="fa-regular fa-clock"></i> {readingTime} min read
            </span>
            {hasQuiz && (
              <>
                <span className="meta-dot">·</span>
                <span className="module-meta-text">
                  <i className="fa-solid fa-list-check"></i> {quizCount}{" "}
                  Questions
                </span>
              </>
            )}
            {module.status && (
              <>
                <span className="meta-dot">·</span>
                <span className="module-meta-text status-text">
                  {module.status === "in-progress"
                    ? "In Progress"
                    : module.status}
                </span>
              </>
            )}
          </div>

          <h1 className="module-title">{module.title}</h1>
          <p className="module-description">{module.description}</p>

          {/* Text-to-Speech Audio Reader */}
          <AudioReader
            content={module.detailedContent}
            moduleTitle={module.title}
            moduleDescription={module.description}
          />
        </header>

        {/* Theory & Markdown Content */}
        {module.detailedContent && (
          <section className="theory-section">
            <div className="markdown-content">
              <ErrorBoundary fallback={MathErrorFallback}>
                <ReactMarkdown
                  remarkPlugins={[remarkGfm, remarkMath, remarkCodeTabs]}
                  rehypePlugins={[
                    [rehypeSanitize, sanitizeSchema],
                    rehypeKatex,
                  ]}
                  components={{
                    code: CodeBlock,
                    pre: Pre,
                    a: ExternalLink,
                    img: ExamImage,
                    h1: Heading1,
                    h2: Heading2,
                    h3: Heading3,
                    h4: Heading4,
                    h5: Heading5,
                    blockquote: Blockquote,
                  }}
                >
                  {module.detailedContent}
                </ReactMarkdown>
              </ErrorBoundary>
            </div>
          </section>
        )}

        {/* Interactive Demos */}
        {hasDemos && (
          <section id="interactive-demos" className="interactive-section">
            <div className="section-header">
              <h3 className="section-title">
                <i className="fa-solid fa-cube"></i> Interactive Demos
              </h3>
              <p className="section-subtitle">
                Experiment with dynamic visualizations and live controls
              </p>
            </div>

            {module.subModules?.map((subModule) => {
              const DemoComponent = demoComponents[subModule.id];
              return DemoComponent ? (
                <div key={subModule.id} className="demo-block">
                  <h4 className="demo-title">{subModule.title}</h4>
                  <p className="demo-description">{subModule.description}</p>
                  <div className="demo-content">
                    <ErrorBoundary fallback={MathErrorFallback}>
                      <DemoComponent />
                    </ErrorBoundary>
                  </div>
                </div>
              ) : null;
            })}
          </section>
        )}

        {/* Practice Quiz */}
        {module.practiceQuiz && module.practiceQuiz.length > 0 && (
          <section id="practice-quiz" className="practice-section">
            <div className="section-header">
              <h3 className="section-title">
                <i className="fa-solid fa-circle-question"></i> Practice Quiz
              </h3>
              <p className="section-subtitle">
                Test your understanding with step-by-step solutions
              </p>
            </div>
            <ErrorBoundary fallback={MathErrorFallback}>
              <PracticeQuiz questions={module.practiceQuiz} />
            </ErrorBoundary>
          </section>
        )}

        {/* Module Pagination Navigation (Internal Links & Crawl Path) */}
        {(prevModule || nextModule) && subjectSlug && (
          <nav className="module-pagination-nav" aria-label="Module Navigation">
            {prevModule ? (
              <Link
                href={`/${subjectSlug}/${prevModule.id}`}
                className="module-nav-card prev-card"
                rel="prev"
              >
                <div className="nav-card-label">
                  <i className="fa-solid fa-arrow-left"></i> Previous Concept
                </div>
                <div className="nav-card-title">{prevModule.title}</div>
              </Link>
            ) : (
              <div className="module-nav-card-placeholder" />
            )}

            {nextModule ? (
              <Link
                href={`/${subjectSlug}/${nextModule.id}`}
                className="module-nav-card next-card"
                rel="next"
              >
                <div className="nav-card-label">
                  Next Concept <i className="fa-solid fa-arrow-right"></i>
                </div>
                <div className="nav-card-title">{nextModule.title}</div>
              </Link>
            ) : (
              <div className="module-nav-card-placeholder" />
            )}
          </nav>
        )}
      </article>

      {/* Right Column: Table of Contents & Subtopic Navigator */}
      <aside className="module-toc-column">
        <TableOfContents
          content={module.detailedContent}
          hasDemos={hasDemos}
          hasQuiz={hasQuiz}
          quizCount={quizCount}
        />
      </aside>
    </div>
  );
}
