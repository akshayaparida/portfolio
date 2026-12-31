"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import BlogPageHeader from "@/components/BlogPageHeader";
import PageFooter from "@/components/PageFooter";
import PyqDiagrams from "@/components/PyqDiagrams";
import {
  curajPyqBanks,
  type CurajPyqCourseBank,
  type CurajPyqQuestion,
} from "@/data/curaj-msc-cs/pyqs";

function resolveBank(param: string | null): CurajPyqCourseBank {
  if (!param) return curajPyqBanks[0];
  const normalized = param.trim().toLowerCase();
  return (
    curajPyqBanks.find(
      (b) =>
        b.courseCode.toLowerCase() === normalized ||
        b.courseSlug.toLowerCase() === normalized ||
        b.shortLabel.toLowerCase() === normalized,
    ) ?? curajPyqBanks[0]
  );
}

function CurajPyqsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const courseParam = searchParams.get("course");

  const activeBank = useMemo(() => resolveBank(courseParam), [courseParam]);

  const [selectedSectionId, setSelectedSectionId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedSectionId("all");
    setSearchQuery("");
  }, [activeBank.courseCode]);

  const handleSelectBank = (bank: CurajPyqCourseBank) => {
    router.replace(`/curaj-msc-cs/pyqs?course=${bank.courseCode}`, {
      scroll: false,
    });
  };

  const totalQuestionsInBank = useMemo(
    () =>
      activeBank.sections.reduce((sum, sec) => sum + sec.questions.length, 0),
    [activeBank],
  );

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeBank.sections
      .filter(
        (sec) => selectedSectionId === "all" || sec.id === selectedSectionId,
      )
      .map((sec) => {
        if (!q) return sec;
        const matchedQuestions = sec.questions.filter((item) => {
          const haystack = [
            item.qCode,
            item.title,
            item.badge ?? "",
            ...item.sources,
            ...item.prompts,
            item.verifiedAnswer,
            item.codeSnippet ?? "",
            item.matrixBox ?? "",
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(q);
        });
        return { ...sec, questions: matchedQuestions };
      })
      .filter((sec) => sec.questions.length > 0);
  }, [activeBank, selectedSectionId, searchQuery]);

  const visibleQuestionIds = useMemo(
    () =>
      filteredSections.flatMap((sec) =>
        sec.questions.map((question) => question.id),
      ),
    [filteredSections],
  );

  const allVisibleOpen =
    visibleQuestionIds.length > 0 &&
    visibleQuestionIds.every((id) => Boolean(openAnswers[id]));

  const toggleAllVisibleAnswers = () => {
    if (allVisibleOpen) {
      setOpenAnswers((prev) => {
        const next = { ...prev };
        for (const id of visibleQuestionIds) {
          delete next[id];
        }
        return next;
      });
    } else {
      setOpenAnswers((prev) => {
        const next = { ...prev };
        for (const id of visibleQuestionIds) {
          next[id] = true;
        }
        return next;
      });
    }
  };

  const toggleAnswer = (questionId: string) => {
    setOpenAnswers((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const handleCopyCode = async (question: CurajPyqQuestion) => {
    if (!question.codeSnippet) return;
    try {
      await navigator.clipboard.writeText(question.codeSnippet);
      setCopiedId(question.id);
      setTimeout(() => {
        setCopiedId((current) => (current === question.id ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="pyq-page-container">
      <BlogPageHeader
        title="Previous Year Questions (PYQs)"
        backLink="/curaj-msc-cs"
        backTitle="CURAJ MSc CS"
        as="h1"
      />

      <main className="pyq-main">
        {/* Top Context & Quick Cross-Navigation */}
        <section className="pyq-hero">
          <div className="pyq-hero-text">
            <span className="pyq-eyebrow">
              CURAJ M.Sc. Computer Science · Semester I
            </span>
            <h2>Unit-Wise PYQ Bank &amp; Verified Answers</h2>
            <p>
              Fast, inline previous year questions extracted directly from CURAJ
              M.Sc. CS ESE and CIA papers with clean SVG graphs, reference
              tables, code snippets, and verified answer sketches.
            </p>
          </div>
          <div className="pyq-hero-links">
            <Link href="/curaj-msc-cs" className="pyq-nav-pill">
              <i className="fa-solid fa-book-open"></i>
              <span>Syllabus Hub</span>
            </Link>
            <Link
              href={`/curaj-msc-cs/assessments?course=${activeBank.courseSlug}`}
              className="pyq-nav-pill"
            >
              <i className="fa-solid fa-file-pen"></i>
              <span>CIAs &amp; Model Answers</span>
            </Link>
          </div>
        </section>

        {/* Subject Tabs */}
        <nav className="pyq-subject-tabs" aria-label="PYQ Subject Tabs">
          {curajPyqBanks.map((bank) => {
            const count = bank.sections.reduce(
              (acc, sec) => acc + sec.questions.length,
              0,
            );
            const isActive = bank.courseCode === activeBank.courseCode;
            return (
              <button
                key={bank.courseCode}
                type="button"
                onClick={() => handleSelectBank(bank)}
                className={`pyq-subject-tab ${isActive ? "active" : ""}`}
                aria-pressed={isActive}
              >
                <span className="tab-code">{bank.courseCode}</span>
                <span className="tab-label">{bank.shortLabel}</span>
                <span className="tab-count">{count} Qs</span>
              </button>
            );
          })}
        </nav>

        {/* Active Subject Summary Card */}
        <section className="pyq-overview-card">
          <div className="pyq-overview-header">
            <div>
              <span className="overview-code-badge">
                {activeBank.courseCode}
              </span>
              <h3>{activeBank.courseTitle}</h3>
            </div>
            <span className="overview-total-pill">
              {totalQuestionsInBank} Questions · {activeBank.sections.length}{" "}
              Sections
            </span>
          </div>
          <p className="overview-summary">{activeBank.overviewSummary}</p>
          <div className="overview-papers">
            <span className="papers-label">Papers reviewed:</span>
            <div className="papers-chips">
              {activeBank.papersReviewed.map((paper) => (
                <span key={paper} className="paper-chip">
                  {paper}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Filter & Search Toolbar */}
        <section className="pyq-toolbar">
          <div className="pyq-unit-pills" role="tablist" aria-label="Units">
            <button
              type="button"
              onClick={() => setSelectedSectionId("all")}
              className={`pyq-unit-pill ${selectedSectionId === "all" ? "active" : ""}`}
            >
              All Units ({totalQuestionsInBank})
            </button>
            {activeBank.sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedSectionId(sec.id)}
                className={`pyq-unit-pill ${selectedSectionId === sec.id ? "active" : ""} ${sec.isWarning ? "warn-pill" : ""}`}
              >
                {sec.unitLabel} ({sec.questions.length})
              </button>
            ))}
          </div>

          <div className="pyq-search-actions">
            <div className="pyq-search-box">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Filter ${activeBank.shortLabel} PYQs by keyword, topic, or Q code...`}
                aria-label="Filter questions"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="pyq-clear-btn"
                  aria-label="Clear filter"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={toggleAllVisibleAnswers}
              className="pyq-toggle-all-btn"
              disabled={visibleQuestionIds.length === 0}
            >
              <i
                className={`fa-solid ${allVisibleOpen ? "fa-eye-slash" : "fa-eye"}`}
              ></i>
              <span>
                {allVisibleOpen ? "Hide All Answers" : "Show All Answers"}
              </span>
            </button>
          </div>
        </section>

        {/* Questions List */}
        {filteredSections.length === 0 ? (
          <div className="pyq-empty-state">
            <i className="fa-solid fa-filter-circle-xmark"></i>
            <p>
              No questions match &ldquo;{searchQuery}&rdquo; in{" "}
              {activeBank.shortLabel}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedSectionId("all");
              }}
              className="pyq-reset-btn"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="pyq-sections-stack">
            {filteredSections.map((section) => (
              <section key={section.id} className="pyq-unit-section">
                <header className="pyq-unit-header">
                  <div>
                    <span className="unit-eyebrow">{section.unitLabel}</span>
                    <h3>{section.subtitle}</h3>
                  </div>
                  <span className="unit-count">
                    {section.questions.length}{" "}
                    {section.questions.length === 1 ? "Question" : "Questions"}
                  </span>
                </header>

                {section.isWarning && section.warningText && (
                  <div className="pyq-warning-callout" role="note">
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    <p>{section.warningText}</p>
                  </div>
                )}

                <div className="pyq-questions-grid">
                  {section.questions.map((question) => {
                    const isOpen = Boolean(openAnswers[question.id]);
                    return (
                      <article key={question.id} className="pyq-question-card">
                        <div className="q-card-top">
                          <div className="q-title-group">
                            <span className="q-code-badge">
                              {question.qCode}
                            </span>
                            <h4>{question.title}</h4>
                            {question.badge && (
                              <span className="q-freq-badge">
                                {question.badge}
                              </span>
                            )}
                          </div>
                          <div className="q-sources">
                            {question.sources.map((src) => (
                              <span key={src} className="q-source-chip">
                                {src}
                              </span>
                            ))}
                          </div>
                        </div>

                        <ul className="q-prompts-list">
                          {question.prompts.map((prompt, idx) => (
                            <li key={`${question.id}-p-${idx}`}>{prompt}</li>
                          ))}
                        </ul>

                        {question.diagramId && (
                          <div className="q-diagram-box">
                            <PyqDiagrams id={question.diagramId} />
                          </div>
                        )}

                        {question.table && (
                          <div className="q-table-scroll">
                            <table className="q-data-table">
                              <thead>
                                <tr>
                                  {question.table.headers.map((header, idx) => (
                                    <th key={`${question.id}-h-${idx}`}>
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {question.table.rows.map((row, rIdx) => (
                                  <tr key={`${question.id}-r-${rIdx}`}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={`${question.id}-r-${rIdx}-c-${cIdx}`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {question.matrixBox && (
                          <pre className="q-matrix-box">
                            {question.matrixBox}
                          </pre>
                        )}

                        {question.codeSnippet && (
                          <div className="q-code-wrapper">
                            <div className="q-code-header">
                              <span>Exam Code Snippet</span>
                              <button
                                type="button"
                                onClick={() => handleCopyCode(question)}
                                className="q-copy-btn"
                              >
                                <i
                                  className={`fa-solid ${copiedId === question.id ? "fa-check" : "fa-copy"}`}
                                ></i>
                                <span>
                                  {copiedId === question.id ? "Copied" : "Copy"}
                                </span>
                              </button>
                            </div>
                            <pre className="q-code-block">
                              <code>{question.codeSnippet}</code>
                            </pre>
                          </div>
                        )}

                        <div className="q-answer-footer">
                          <button
                            type="button"
                            onClick={() => toggleAnswer(question.id)}
                            className={`q-answer-toggle ${isOpen ? "open" : ""}`}
                            aria-expanded={isOpen}
                          >
                            <i
                              className={`fa-solid ${isOpen ? "fa-chevron-up" : "fa-chevron-down"}`}
                            ></i>
                            <span>
                              {isOpen
                                ? "Hide Verified Answer"
                                : "Show Verified Answer"}
                            </span>
                          </button>

                          {isOpen && (
                            <div className="q-answer-panel">
                              <div className="q-answer-label">
                                Verified Solution Sketch
                              </div>
                              <p className="q-answer-text">
                                {question.verifiedAnswer}
                              </p>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      <PageFooter moduleName="CURAJ MSc CS PYQs" issueLabel="curaj-msc-cs" />

      <style jsx>{`
        .pyq-page-container {
          min-height: 100vh;
          background: var(--bg-light);
          color: var(--text-primary);
          display: flex;
          flex-direction: column;
        }

        .pyq-main {
          max-width: 1120px;
          width: 100%;
          margin: 0 auto;
          padding: 1.75rem 1.5rem 3rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          flex: 1;
          box-sizing: border-box;
        }

        /* Hero */
        .pyq-hero {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 1.25rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border);
        }

        .pyq-hero-text {
          max-width: 720px;
        }

        .pyq-eyebrow {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--primary);
          margin-bottom: 0.35rem;
        }

        .pyq-hero-text h2 {
          margin: 0 0 0.45rem;
          font-size: 1.7rem;
          font-weight: 700;
          color: var(--heading-color);
          line-height: 1.25;
        }

        .pyq-hero-text p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .pyq-hero-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }

        .pyq-nav-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.5rem 0.9rem;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text-primary);
          font-size: 0.85rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.15s ease;
        }

        .pyq-nav-pill:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        /* Subject Tabs */
        .pyq-subject-tabs {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 0.75rem;
        }

        .pyq-subject-tab {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0.75rem 0.95rem;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text-primary);
          cursor: pointer;
          text-align: left;
          transition: all 0.15s ease;
        }

        .pyq-subject-tab:hover {
          border-color: var(--primary);
        }

        .pyq-subject-tab.active {
          border-color: var(--primary);
          background: rgba(37, 99, 235, 0.08);
          box-shadow: 0 0 0 1px var(--primary);
        }

        .tab-code {
          font-size: 0.74rem;
          font-weight: 700;
          color: var(--primary);
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        }

        .tab-label {
          flex: 1;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--heading-color);
        }

        .tab-count {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.15rem 0.45rem;
          border-radius: 999px;
          background: var(--bg-light);
          border: 1px solid var(--border);
          color: var(--text-secondary);
        }

        /* Overview Card */
        .pyq-overview-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.15rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .pyq-overview-header {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .overview-code-badge {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 0.2rem;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        }

        .pyq-overview-header h3 {
          margin: 0;
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--heading-color);
        }

        .overview-total-pill {
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.28rem 0.65rem;
          border-radius: 999px;
          background: rgba(37, 99, 235, 0.08);
          color: var(--primary);
          border: 1px solid rgba(37, 99, 235, 0.22);
        }

        .overview-summary {
          margin: 0;
          font-size: 0.92rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .overview-papers {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
          padding-top: 0.35rem;
        }

        .papers-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .papers-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .paper-chip {
          font-size: 0.76rem;
          font-weight: 500;
          padding: 0.2rem 0.55rem;
          border-radius: 6px;
          background: var(--bg-light);
          border: 1px solid var(--border);
          color: var(--text-primary);
        }

        /* Toolbar */
        .pyq-toolbar {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .pyq-unit-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .pyq-unit-pill {
          padding: 0.4rem 0.75rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text-secondary);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .pyq-unit-pill:hover {
          border-color: var(--primary);
          color: var(--text-primary);
        }

        .pyq-unit-pill.active {
          background: var(--primary);
          border-color: var(--primary);
          color: #ffffff;
        }

        .pyq-unit-pill.warn-pill:not(.active) {
          border-color: rgba(217, 119, 6, 0.45);
          color: #b45309;
        }

        .pyq-search-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          align-items: center;
        }

        .pyq-search-box {
          flex: 1;
          min-width: 240px;
          display: flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.5rem 0.85rem;
          border-radius: 9px;
          border: 1px solid var(--border);
          background: var(--surface);
        }

        .pyq-search-box i {
          color: var(--text-secondary);
          font-size: 0.85rem;
        }

        .pyq-search-box input {
          flex: 1;
          border: none;
          background: transparent;
          color: var(--text-primary);
          font-size: 0.9rem;
          outline: none;
        }

        .pyq-clear-btn {
          border: none;
          background: transparent;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.15rem;
        }

        .pyq-toggle-all-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.52rem 0.9rem;
          border-radius: 9px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text-primary);
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .pyq-toggle-all-btn:hover:not(:disabled) {
          border-color: var(--primary);
          color: var(--primary);
        }

        .pyq-toggle-all-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Empty state */
        .pyq-empty-state {
          text-align: center;
          padding: 2.5rem 1.5rem;
          background: var(--surface);
          border: 1px dashed var(--border);
          border-radius: 12px;
          color: var(--text-secondary);
        }

        .pyq-empty-state i {
          font-size: 1.6rem;
          margin-bottom: 0.5rem;
          color: var(--primary);
        }

        .pyq-reset-btn {
          margin-top: 0.5rem;
          padding: 0.45rem 0.9rem;
          border-radius: 8px;
          border: 1px solid var(--primary);
          background: transparent;
          color: var(--primary);
          font-weight: 600;
          cursor: pointer;
        }

        /* Sections & Question Cards */
        .pyq-sections-stack {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .pyq-unit-section {
          display: flex;
          flex-direction: column;
          gap: 0.95rem;
        }

        .pyq-unit-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 0.75rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--border);
        }

        .unit-eyebrow {
          display: inline-block;
          font-size: 0.76rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--primary);
        }

        .pyq-unit-header h3 {
          margin: 0.15rem 0 0;
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--heading-color);
        }

        .unit-count {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          white-space: nowrap;
        }

        .pyq-warning-callout {
          display: flex;
          align-items: flex-start;
          gap: 0.7rem;
          padding: 0.85rem 1rem;
          border-radius: 10px;
          border: 1px solid rgba(217, 119, 6, 0.35);
          background: rgba(245, 158, 11, 0.08);
          color: var(--text-primary);
          font-size: 0.88rem;
          line-height: 1.55;
        }

        .pyq-warning-callout i {
          color: #d97706;
          margin-top: 0.2rem;
        }

        .pyq-warning-callout p {
          margin: 0;
        }

        .pyq-questions-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .pyq-question-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.1rem 1.2rem;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .q-card-top {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.65rem;
        }

        .q-title-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
        }

        .q-code-badge {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.18rem 0.5rem;
          border-radius: 6px;
          background: rgba(37, 99, 235, 0.1);
          color: var(--primary);
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        }

        .q-title-group h4 {
          margin: 0;
          font-size: 1.02rem;
          font-weight: 700;
          color: var(--heading-color);
        }

        .q-freq-badge {
          font-size: 0.72rem;
          font-weight: 700;
          padding: 0.16rem 0.5rem;
          border-radius: 999px;
          border: 1px solid rgba(217, 119, 6, 0.35);
          background: rgba(245, 158, 11, 0.1);
          color: #b45309;
        }

        .q-sources {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
        }

        .q-source-chip {
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.16rem 0.48rem;
          border-radius: 5px;
          background: var(--bg-light);
          border: 1px solid var(--border);
          color: var(--text-secondary);
        }

        .q-prompts-list {
          margin: 0;
          padding-left: 1.2rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          font-size: 0.93rem;
          line-height: 1.58;
          color: var(--text-primary);
        }

        /* Diagram Container (light surface keeps crisp vector legibility) */
        .q-diagram-box {
          background: #ffffff;
          color: #0f172a;
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 0.85rem;
          overflow-x: auto;
        }

        .q-diagram-box :global(.pyq-diagram-row) {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1.25rem;
        }

        .q-diagram-box :global(.pyq-svg) {
          max-width: 100%;
          height: auto;
          display: block;
        }

        .q-diagram-box :global(.pyq-mini-table) {
          border-collapse: collapse;
          font-size: 0.78rem;
          color: #0f172a;
        }

        .q-diagram-box :global(.pyq-mini-table th),
        .q-diagram-box :global(.pyq-mini-table td) {
          border: 1px solid #cbd5e1;
          padding: 0.25rem 0.5rem;
          text-align: left;
        }

        .q-diagram-box :global(.pyq-mini-table th) {
          background: #f1f5f9;
          font-weight: 700;
        }

        /* Data Table */
        .q-table-scroll {
          overflow-x: auto;
          border: 1px solid var(--border);
          border-radius: 8px;
        }

        .q-data-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.86rem;
        }

        .q-data-table th,
        .q-data-table td {
          padding: 0.48rem 0.7rem;
          border-bottom: 1px solid var(--border);
          border-right: 1px solid var(--border);
          text-align: left;
        }

        .q-data-table th:last-child,
        .q-data-table td:last-child {
          border-right: none;
        }

        .q-data-table tr:last-child td {
          border-bottom: none;
        }

        .q-data-table th {
          background: var(--bg-light);
          font-weight: 700;
          color: var(--heading-color);
        }

        /* Matrix & Code Blocks */
        .q-matrix-box {
          margin: 0;
          padding: 0.85rem 1rem;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--bg-light);
          color: var(--text-primary);
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 0.83rem;
          line-height: 1.5;
          overflow-x: auto;
        }

        .q-code-wrapper {
          border: 1px solid var(--border);
          border-radius: 8px;
          overflow: hidden;
        }

        .q-code-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.35rem 0.75rem;
          background: var(--bg-light);
          border-bottom: 1px solid var(--border);
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .q-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          border: none;
          background: transparent;
          color: var(--primary);
          font-size: 0.76rem;
          font-weight: 600;
          cursor: pointer;
        }

        .q-code-block {
          margin: 0;
          padding: 0.85rem 1rem;
          background: var(--bg-light);
          color: var(--text-primary);
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 0.82rem;
          line-height: 1.55;
          overflow-x: auto;
        }

        /* Verified Answer Toggle */
        .q-answer-footer {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          padding-top: 0.25rem;
        }

        .q-answer-toggle {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.42rem 0.8rem;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--bg-light);
          color: var(--primary);
          font-size: 0.83rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .q-answer-toggle:hover,
        .q-answer-toggle.open {
          border-color: var(--primary);
          background: rgba(37, 99, 235, 0.08);
        }

        .q-answer-panel {
          padding: 0.85rem 1rem;
          border-radius: 9px;
          border-left: 3px solid var(--primary);
          background: var(--bg-light);
          border-top: 1px solid var(--border);
          border-right: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }

        .q-answer-label {
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--primary);
          margin-bottom: 0.35rem;
        }

        .q-answer-text {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.62;
          color: var(--text-primary);
          white-space: pre-line;
        }

        @media (max-width: 640px) {
          .pyq-main {
            padding: 1.25rem 1rem 2.5rem;
          }
          .pyq-hero-text h2 {
            font-size: 1.4rem;
          }
        }
      `}</style>
    </div>
  );
}

export default function CurajPyqsPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: "2rem", textAlign: "center" }}>
          Loading PYQ bank...
        </div>
      }
    >
      <CurajPyqsContent />
    </Suspense>
  );
}
