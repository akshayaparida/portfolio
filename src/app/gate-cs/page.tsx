"use client";

import { useState } from "react";
import BlogPageHeader from "@/components/BlogPageHeader";
import PageFooter from "@/components/PageFooter";

interface PlaylistLink {
  title: string;
  url: string;
}

interface Subject {
  id: string;
  name: string;
  weightage: string;
  topics: string;
  description: string;
  nptelTitle?: string;
  nptelUrl?: string;
  ytPlaylists?: PlaylistLink[];
}

export default function GateCsPage() {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const subjects: Subject[] = [
    {
      id: "engineering-mathematics",
      name: "Engineering Mathematics & Discrete Math",
      weightage: "~13%",
      topics:
        "Propositional Logic, Sets, Relations, Functions, Graph Theory, Matrix Algebra, Calculus, Probability & Statistics.",
      description:
        "Mathematical logic, recurrence relations, combinatorics, graph theory (trees, planarity), linear algebra (eigenvalues), and probability distributions.",
      nptelTitle: "NPTEL: Discrete Mathematics (IIT Ropar)",
      nptelUrl: "https://nptel.ac.in/courses/106106183",
      ytPlaylists: [
        {
          title: "YouTube: Engineering Mathematics for GATE (Vishal Soni)",
          url: "https://www.youtube.com/playlist?list=PLs5_Rtf2P2r7S1HCmxmyaUJR5vypmeYSF",
        },
        {
          title: "YouTube: Discrete Mathematics for GATE (Amit Khurana)",
          url: "https://www.youtube.com/playlist?list=PLC36xJgs4dxEYmhzVBW7nBdftFZ4xmiF1",
        },
      ],
    },
    {
      id: "digital-logic",
      name: "Digital Logic",
      weightage: "~5%",
      topics:
        "Boolean Algebra, Combinational & Sequential Circuits, Minimization, Number Representations & Computer Arithmetic.",
      description:
        "K-maps, multiplexers, decoders, flip-flops, counters, registers, state machines, and IEEE floating point representation.",
      nptelTitle: "NPTEL: Switching Circuits & Logic Design (IIT Kharagpur)",
      nptelUrl: "https://nptel.ac.in/courses/106105185",
      ytPlaylists: [
        {
          title: "YouTube: Digital Logic Complete Playlist (Gate Smashers)",
          url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiGmXg4NoX6R31AsC5LeCPHe",
        },
      ],
    },
    {
      id: "coa",
      name: "Computer Organization & Architecture",
      weightage: "~8%",
      topics:
        "Machine Instructions, Addressing Modes, ALU, Data Path & Control Unit, Pipelining, Memory Hierarchy & Cache.",
      description:
        "Pipeline speedup, hazards (data, control, structural), cache mapping (direct, set-associative), cache misses, and I/O interrupts.",
      nptelTitle:
        "NPTEL: Computer Architecture and Organization (IIT Kharagpur)",
      nptelUrl: "https://nptel.ac.in/courses/106105163",
      ytPlaylists: [
        {
          title:
            "YouTube: Computer Organization & Architecture (Gate Smashers)",
          url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiHMonh3G6QNKq53C6oNXGrX",
        },
      ],
    },
    {
      id: "dsa",
      name: "Data Structures & Algorithms",
      weightage: "~16%",
      topics:
        "Arrays, Stacks, Queues, Linked Lists, Trees, BSTs, Binary Heaps, Graphs, Divide-and-Conquer, Dynamic Programming, Greedy.",
      description:
        "Asymptotic complexity (Big-O), tree traversals, AVL trees, Dijkstra's algorithm, Kruskal/Prim MST, Floyd-Warshall, and NP-completeness.",
      nptelTitle: "NPTEL: Data Structures and Algorithms (IIT Delhi)",
      nptelUrl: "https://nptel.ac.in/courses/106102064",
      ytPlaylists: [
        {
          title: "YouTube: Algorithms Complete Playlist (Abdul Bari)",
          url: "https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O",
        },
        {
          title: "YouTube: Data Structures Complete Playlist (Gate Smashers)",
          url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT",
        },
      ],
    },
    {
      id: "toc",
      name: "Theory of Computation",
      weightage: "~9%",
      topics:
        "Regular Languages & Finite Automata, Context-Free Languages & Pushdown Automata, Turing Machines, Undecidability.",
      description:
        "DFA/NFA equivalence, regular expressions, pumping lemma, CFG parsing ambiguity, Turing Machines, Halting Problem, and Rice's Theorem.",
      nptelTitle: "NPTEL: Theory of Computation (IIT Kanpur)",
      nptelUrl: "https://nptel.ac.in/courses/106104148",
      ytPlaylists: [
        {
          title: "YouTube: Theory of Computation (Gate Smashers)",
          url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiFM9Lj5G9G_76adtyb4ef7i",
        },
      ],
    },
    {
      id: "compiler-design",
      name: "Compiler Design",
      weightage: "~5%",
      topics:
        "Lexical Analysis, Parsing, Syntax-Directed Translation, Runtime Environments, Intermediate Code Generation & Code Optimization.",
      description:
        "Lexer tokens, LL(1) FIRST and FOLLOW sets, LR(0)/SLR(1)/LALR(1) parsing, 3-address code, activation records, and DAG optimization.",
      nptelTitle: "NPTEL: Compiler Design (IIT Kharagpur)",
      nptelUrl: "https://nptel.ac.in/courses/106105190",
      ytPlaylists: [
        {
          title: "YouTube: Compiler Design Complete Playlist (Gate Smashers)",
          url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEKtKSIHYusizkESC42diyc",
        },
      ],
    },
    {
      id: "os",
      name: "Operating Systems",
      weightage: "~10%",
      topics:
        "Processes, Threads, IPC, Synchronization, Deadlocks, CPU Scheduling, Memory Management, File Systems.",
      description:
        "Preemptive scheduling, Peterson's solution, semaphores, Banker's deadlock avoidance, page replacement algorithms (LRU, FIFO, Optimal), and disk scheduling.",
      nptelTitle: "NPTEL: Introduction to Operating Systems (IIT Madras)",
      nptelUrl: "https://nptel.ac.in/courses/106106144",
      ytPlaylists: [
        {
          title: "YouTube: Operating Systems Complete Playlist (Gate Smashers)",
          url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p",
        },
      ],
    },
    {
      id: "databases",
      name: "Databases",
      weightage: "~8%",
      topics:
        "ER-Model, Relational Model, Relational Algebra, Tuple Calculus, SQL, Integrity Constraints, Normal Forms, Transactions & Concurrency.",
      description:
        "Relational algebra queries, 3NF/BCNF normalization, B+ tree indexing order/height, serializability, 2-phase locking (2PL), and ACID properties.",
      nptelTitle: "NPTEL: Database Management System (IIT Kharagpur)",
      nptelUrl: "https://nptel.ac.in/courses/106105175",
      ytPlaylists: [
        {
          title: "YouTube: DBMS Complete Playlist (Gate Smashers)",
          url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y",
        },
      ],
    },
    {
      id: "networks",
      name: "Computer Networks",
      weightage: "~10%",
      topics:
        "OSI & TCP/IP Stack, Data Link Layer (Ethernet, Flow Control), Network Layer (IPv4/IPv6, Routing), Transport Layer (TCP/UDP, Sockets).",
      description:
        "Sliding window protocols (Go-Back-N, Selective Repeat), IPv4 subnetting & CIDR, Distance Vector vs Link State, TCP handshake/flow control, and Socket API.",
      nptelTitle:
        "NPTEL: Computer Networks and Internet Protocol (IIT Kharagpur)",
      nptelUrl: "https://nptel.ac.in/courses/106105183",
      ytPlaylists: [
        {
          title: "YouTube: Computer Networks Complete Playlist (Gate Smashers)",
          url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_",
        },
      ],
    },
    {
      id: "general-aptitude",
      name: "General Aptitude",
      weightage: "15%",
      topics:
        "Verbal Ability, Quantitative Aptitude, Analytical Aptitude, Spatial Aptitude.",
      description:
        "Grammar, vocabulary, numerical estimation, data interpretation, logical reasoning, and spatial paper folding / pattern matching.",
      ytPlaylists: [
        {
          title: "YouTube: GATE General Aptitude Complete Playlist",
          url: "https://www.youtube.com/playlist?list=PLmJ0TJrONG1zHZfHUZzNMdrSETnw4Pzh1",
        },
        {
          title: "YouTube: GATE Aptitude Crash Course (Saurabh Thakur)",
          url: "https://www.youtube.com/playlist?list=PLNEqvET0cb64br4B9Qa8omDAFPDP0cyQC",
        },
      ],
    },
  ];

  const filteredSubjects = subjects.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.topics.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="page-container">
      {/* Consistent Header */}
      <BlogPageHeader
        title="GATE CS 2027 / 2026 — Subject Syllabus & NPTEL Guide"
        backLink="/learning-journey"
        backTitle="My Journey"
      />

      <main className="content-wrapper">
        {/* Intro */}
        <section className="intro-card">
          <div className="intro-content">
            <div className="badge-row">
              <span className="badge">
                Graduate Aptitude Test in Engineering
              </span>
              <span className="badge badge-accent">
                GATE CS & IT 2027 / 2026 Target
              </span>
            </div>
            <h2>Complete GATE CS 2027 / 2026 Syllabus Breakdown</h2>
            <p>
              Comprehensive subject-wise weightage and core topic breakdown for
              GATE CS 2027 / 2026. Each subject links directly to{" "}
              <strong>
                verified NPTEL IIT courses and complete GATE CS YouTube
                playlists
              </strong>
              .
            </p>
          </div>
        </section>

        {/* Official Portals & Direct Links */}
        <section className="official-portals-section">
          <div className="official-header">
            <div className="official-title-group">
              <span className="official-tag">
                <i className="fa-solid fa-shield-halved"></i> Verified Official
              </span>
              <h3>GATE 2027 Official Examination & Information Portals</h3>
            </div>
            <p className="official-subtitle">
              Direct access to organizing institute portal (IIT Madras — IITM),
              official GATE 2027 syllabus, GOAPS application portal, and MoE /
              NPTEL preparation resources.
            </p>
          </div>

          <div className="official-grid">
            <a
              href="https://gate.iitm.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="official-card"
            >
              <div className="official-badge-row">
                <span className="official-type-pill pill-primary">
                  IIT Madras (IITM) Portal
                </span>
                <span className="official-external-badge">
                  <i className="fa-solid fa-arrow-up-right-from-square"></i>
                </span>
              </div>
              <div className="official-card-body">
                <div
                  className="official-icon-wrap"
                  style={{
                    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                  }}
                >
                  <i className="fa-solid fa-building-columns"></i>
                </div>
                <div className="official-card-text">
                  <h4>GATE 2027 Official Portal (IIT Madras)</h4>
                  <p>
                    Official IIT Madras portal for GATE 2027 announcements,
                    candidate registration (GOAPS), eligibility criteria, and
                    scorecards.
                  </p>
                </div>
              </div>
              <div className="official-card-footer">
                <span className="official-url-text">gate.iitm.ac.in</span>
                <span className="official-action-label">
                  Open Official Portal{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </div>
            </a>

            <a
              href="https://gate.iitm.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="official-card"
            >
              <div className="official-badge-row">
                <span className="official-type-pill pill-accent">
                  Official 2027 Syllabus
                </span>
                <span className="official-external-badge">
                  <i className="fa-solid fa-arrow-up-right-from-square"></i>
                </span>
              </div>
              <div className="official-card-body">
                <div
                  className="official-icon-wrap"
                  style={{
                    background: "linear-gradient(135deg, #059669, #047857)",
                  }}
                >
                  <i className="fa-solid fa-file-lines"></i>
                </div>
                <div className="official-card-text">
                  <h4>Official GATE 2027 CS & IT Syllabus</h4>
                  <p>
                    Authoritative Computer Science & Information Technology
                    syllabus structure and marking scheme from the organizing
                    committee.
                  </p>
                </div>
              </div>
              <div className="official-card-footer">
                <span className="official-url-text">gate.iitm.ac.in</span>
                <span className="official-action-label">
                  View Syllabus <i className="fa-solid fa-arrow-right"></i>
                </span>
              </div>
            </a>

            <a
              href="https://gate.nptel.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="official-card"
            >
              <div className="official-badge-row">
                <span className="official-type-pill pill-purple">
                  IITM & Govt. of India
                </span>
                <span className="official-external-badge">
                  <i className="fa-solid fa-arrow-up-right-from-square"></i>
                </span>
              </div>
              <div className="official-card-body">
                <div
                  className="official-icon-wrap"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                  }}
                >
                  <i className="fa-solid fa-graduation-cap"></i>
                </div>
                <div className="official-card-text">
                  <h4>NPTEL GATE Preparation Portal</h4>
                  <p>
                    Free video lecture series, subject-wise syllabus mappings,
                    and mock test series coordinated by IIT Madras and NPTEL.
                  </p>
                </div>
              </div>
              <div className="official-card-footer">
                <span className="official-url-text">gate.nptel.ac.in</span>
                <span className="official-action-label">
                  Explore NPTEL <i className="fa-solid fa-arrow-right"></i>
                </span>
              </div>
            </a>
          </div>
        </section>

        {/* Search */}
        <section className="controls-bar">
          <div className="search-box">
            <i className="fa-solid fa-magnifying-glass search-icon"></i>
            <input
              type="text"
              placeholder="Search subjects, algorithms, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </section>

        {/* Grid */}
        <section className="subjects-grid">
          {filteredSubjects.map((sub, idx) => (
            <div key={sub.id || idx} id={sub.id} className="subject-card">
              <div className="card-top">
                <h3 className="subject-name">{sub.name}</h3>
                <span className="weightage-badge">{sub.weightage}</span>
              </div>

              <p className="subject-desc">{sub.description}</p>

              <div className="topics-box">
                <h4 className="topics-heading">
                  <i className="fa-solid fa-book-bookmark"></i> Core GATE Topics
                </h4>
                <p className="topics-text">{sub.topics}</p>
              </div>

              {/* NPTEL & YouTube Playlist Links */}
              <div className="card-action">
                {sub.nptelUrl && sub.nptelTitle && (
                  <a
                    href={sub.nptelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nptel-btn"
                  >
                    <i className="fa-solid fa-graduation-cap"></i>
                    <span>Study {sub.nptelTitle}</span>
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                )}
                {sub.ytPlaylists?.map((pl, pIdx) => (
                  <a
                    key={pIdx}
                    href={pl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yt-btn"
                  >
                    <i className="fa-brands fa-youtube"></i>
                    <span>{pl.title}</span>
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* PYQ & Mock Test Resources */}
        <section className="resources-section">
          <h2 className="resources-title">
            <i className="fa-solid fa-clipboard-question"></i> PYQ & Mock Tests
          </h2>
          <p className="resources-subtitle">
            Practice with previous year GATE papers and free mock tests to
            maximize your score.
          </p>
          <div className="resources-grid">
            {[
              {
                name: "NPTEL GATE Portal — Mock Tests",
                desc: "Official NPTEL GATE mock tests in exam-like environment.",
                url: "https://gate.nptel.ac.in/",
                icon: "fa-solid fa-graduation-cap",
                color: "#2563eb",
              },
              {
                name: "PracticePaper — GATE CS",
                desc: "Free topic-wise PYQs, mock tests, and handwritten notes.",
                url: "https://practicepaper.in/gate-cse",
                icon: "fa-solid fa-pen-to-square",
                color: "#0891b2",
              },
              {
                name: "GateOverflow — PYQ Solutions & Discussion",
                desc: "Community-driven GATE CS PYQ solutions, detailed explanations, and subject-wise question banks.",
                url: "https://gateoverflow.in/",
                icon: "fa-solid fa-comments",
                color: "#16a34a",
              },
            ].map((r, idx) => (
              <a
                key={idx}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-card"
              >
                <div className="resource-icon" style={{ background: r.color }}>
                  <i className={r.icon}></i>
                </div>
                <div className="resource-info">
                  <h4 className="resource-name">{r.name}</h4>
                  <p className="resource-desc-text">{r.desc}</p>
                </div>
                <i className="fa-solid fa-arrow-up-right-from-square resource-arrow"></i>
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Consistent Footer */}
      <PageFooter moduleName="GATE CS" issueLabel="gate-cs" />

      <style jsx>{`
        .page-container {
          min-height: 100vh;
          background: var(--bg-light);
          color: var(--text-primary);
          display: flex;
          flex-direction: column;
          transition:
            background-color 0.3s ease,
            color 0.3s ease;
        }

        .content-wrapper {
          max-width: 1240px;
          width: 100%;
          margin: 0 auto;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          box-sizing: border-box;
          flex: 1;
        }

        .badge-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 0.65rem;
        }

        .badge {
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #10b981;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          padding: 0.25rem 0.65rem;
          border-radius: 6px;
        }

        .badge-accent {
          color: #10b981;
        }

        .intro-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 2rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        }

        .intro-content h2 {
          font-size: 1.35rem;
          font-weight: 800;
          color: var(--heading-color);
          margin: 0 0 0.5rem 0;
          letter-spacing: -0.01em;
        }

        .intro-content p {
          color: var(--text-secondary);
          line-height: 1.65;
          margin: 0;
          font-size: 0.95rem;
        }

        /* Official Portals Section */
        .official-portals-section {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 1.6rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        }
        .official-header {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .official-title-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .official-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.25rem 0.65rem;
          background: rgba(37, 99, 235, 0.1);
          color: #2563eb;
          border: 1px solid rgba(37, 99, 235, 0.2);
          border-radius: 999px;
          font-size: 0.725rem;
          font-weight: 700;
          letter-spacing: 0.03em;
          text-transform: uppercase;
        }
        .official-header h3 {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--heading-color);
          margin: 0;
        }
        .official-subtitle {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.5;
        }
        .official-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1rem;
        }
        .official-card {
          background: var(--bg-light);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.15rem;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
          transition: all 0.2s ease-in-out;
          position: relative;
        }
        .official-card:hover {
          background: var(--surface);
          border-color: #2563eb;
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(37, 99, 235, 0.12);
        }
        .official-badge-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }
        .official-type-pill {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.2rem 0.55rem;
          border-radius: 6px;
          letter-spacing: 0.02em;
        }
        .pill-primary {
          background: rgba(37, 99, 235, 0.12);
          color: #2563eb;
        }
        .pill-accent {
          background: rgba(16, 185, 129, 0.12);
          color: #059669;
        }
        .pill-warning {
          background: rgba(245, 158, 11, 0.12);
          color: #d97706;
        }
        .pill-purple {
          background: rgba(139, 92, 246, 0.12);
          color: #7c3aed;
        }
        .official-external-badge {
          color: var(--text-muted);
          font-size: 0.75rem;
          transition: color 0.2s;
        }
        .official-card:hover .official-external-badge {
          color: #2563eb;
        }
        .official-card-body {
          display: flex;
          gap: 0.85rem;
          align-items: flex-start;
        }
        .official-icon-wrap {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 1rem;
          flex-shrink: 0;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
        .official-card-text {
          flex: 1;
          min-width: 0;
        }
        .official-card-text h4 {
          font-size: 0.925rem;
          font-weight: 700;
          color: var(--heading-color);
          margin: 0 0 0.25rem 0;
          line-height: 1.35;
        }
        .official-card-text p {
          font-size: 0.785rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.45;
        }
        .official-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border);
          font-size: 0.75rem;
        }
        .official-url-text {
          color: var(--text-muted);
          font-family: var(--font-mono, monospace);
          font-size: 0.7rem;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 140px;
        }
        .official-action-label {
          color: #2563eb;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.3rem;
          transition: gap 0.2s;
        }
        .official-card:hover .official-action-label {
          gap: 0.5rem;
        }

        .controls-bar {
          display: flex;
          align-items: center;
          justify-content: flex-end;
        }

        .search-box {
          position: relative;
          width: 100%;
          max-width: 360px;
        }

        .search-icon {
          position: absolute;
          left: 0.85rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .search-input {
          width: 100%;
          padding: 0.6rem 0.85rem 0.6rem 2.25rem;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--heading-color);
          font-size: 0.85rem;
          outline: none;
          transition: border-color 0.2s ease;
          box-sizing: border-box;
        }
        .search-input:focus {
          border-color: #10b981;
        }

        .subjects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 1.5rem;
        }

        .subject-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          scroll-margin-top: 100px;
          transition:
            transform 0.2s,
            box-shadow 0.2s,
            border-color 0.2s;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        }

        .subject-card:target {
          border-color: #10b981;
          box-shadow:
            0 0 0 3px rgba(16, 185, 129, 0.25),
            0 8px 24px rgba(16, 185, 129, 0.12);
          animation: highlightTarget 2s ease-out;
        }

        @keyframes highlightTarget {
          0% {
            background-color: rgba(16, 185, 129, 0.15);
            transform: scale(1.02);
          }
          100% {
            background-color: var(--surface);
            transform: scale(1);
          }
        }

        .subject-card:hover {
          transform: translateY(-3px);
          border-color: #10b981;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
        }

        .card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .subject-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--heading-color);
          margin: 0;
          line-height: 1.35;
        }

        .weightage-badge {
          font-size: 0.75rem;
          font-weight: 800;
          color: #10b981;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
          white-space: nowrap;
        }

        .subject-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin: 0 0 1.25rem 0;
        }

        .topics-box {
          background: var(--bg-light);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 1rem;
          margin-bottom: 1.25rem;
          flex: 1;
        }

        .topics-heading {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin: 0 0 0.4rem 0;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .topics-text {
          font-size: 0.85rem;
          color: var(--text-primary);
          line-height: 1.5;
          margin: 0;
        }

        .card-action {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .nptel-btn,
        .yt-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.65rem 1rem;
          color: #ffffff;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.82rem;
          transition:
            filter 0.2s,
            transform 0.15s;
        }

        .nptel-btn {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        }

        .yt-btn {
          background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
        }

        .nptel-btn:hover,
        .yt-btn:hover {
          filter: brightness(1.1);
          transform: translateY(-1px);
        }

        .nptel-btn span,
        .yt-btn span {
          flex: 1;
          margin-left: 0.6rem;
        }

        .resources-section {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 1.75rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        }
        .resources-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--heading-color);
          margin: 0 0 0.35rem 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .resources-title i {
          color: #10b981;
        }
        .resources-subtitle {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin: 0 0 1.25rem 0;
          line-height: 1.5;
        }
        .resources-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1rem;
        }
        .resource-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.15rem;
          background: var(--bg-light);
          border: 1px solid var(--border);
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.2s;
          min-width: 0;
        }
        .resource-card:hover {
          background: var(--surface);
          border-color: #6366f1;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .resource-card:hover .resource-arrow {
          color: #6366f1;
          transform: translate(2px, -2px);
        }
        .resource-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 1rem;
          flex-shrink: 0;
        }
        .resource-info {
          flex: 1;
          min-width: 0;
          overflow-wrap: break-word;
          word-break: break-word;
        }
        .resource-name {
          font-size: 0.88rem;
          font-weight: 700;
          color: var(--heading-color);
          margin: 0 0 0.2rem 0;
          line-height: 1.35;
        }
        .resource-desc-text {
          font-size: 0.78rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.4;
        }
        .resource-arrow {
          color: var(--text-muted);
          font-size: 0.75rem;
          flex-shrink: 0;
          transition:
            transform 0.2s,
            color 0.2s;
        }

        @media (max-width: 640px) {
          .content-wrapper {
            padding: 1rem;
          }
          .official-portals-section {
            padding: 1.25rem 1rem;
            border-radius: 12px;
          }
          .official-header h3 {
            font-size: 1.05rem;
          }
          .official-subtitle {
            font-size: 0.785rem;
          }
          .official-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          .official-card {
            padding: 0.95rem;
          }
          .subjects-grid {
            grid-template-columns: 1fr;
          }
          .resources-section {
            padding: 1.25rem 1rem;
            border-radius: 12px;
          }
          .resources-title {
            font-size: 1.15rem;
          }
          .resources-subtitle {
            font-size: 0.825rem;
            margin-bottom: 1rem;
          }
          .resources-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          .resource-card {
            padding: 0.85rem 0.95rem;
            gap: 0.75rem;
          }
          .resource-icon {
            width: 36px;
            height: 36px;
            font-size: 0.9rem;
            border-radius: 8px;
          }
          .resource-name {
            font-size: 0.84rem;
          }
          .resource-desc-text {
            font-size: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
}
