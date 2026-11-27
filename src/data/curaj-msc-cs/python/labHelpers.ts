export interface PythonLabQuestion {
  qNumber: string;
  title: string;
  question: string;
  code: string;
  syntaxReason: string;
  logicReason: string;
}

export interface PythonLabSection {
  heading: string;
  intro?: string;
  questions: PythonLabQuestion[];
}

export function buildPythonLabMarkdown(
  headerMarkdown: string,
  sections: PythonLabSection[],
): string {
  const renderedSections = sections
    .map((sec) => {
      const introBlock = sec.intro ? `\n${sec.intro}\n` : "";
      const cards = sec.questions
        .map((q) => {
          const quotedQuestion = q.question
            .trim()
            .split("\n")
            .map((line) => `> ${line}`)
            .join("\n");

          return `### ${q.qNumber}. ${q.title}

> [!QUESTION]
${quotedQuestion}

\`\`\`python
${q.code}
\`\`\`

> [!LOGIC]
> - **Syntax:** ${q.syntaxReason}
> - **Logic & Exam Reason:** ${q.logicReason}
`;
        })
        .join("\n---\n\n");

      return `## ${sec.heading}\n${introBlock}\n${cards}`;
    })
    .join("\n\n---\n\n");

  return `${headerMarkdown.trim()}\n\n---\n\n${renderedSections}`;
}
