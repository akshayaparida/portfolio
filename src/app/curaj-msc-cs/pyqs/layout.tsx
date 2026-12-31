import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CURAJ MSc CS Previous Year Questions (PYQs) & Solutions",
  description:
    "Fast, unit-wise Previous Year Question (PYQ) bank and verified answers for CURAJ MSc Computer Science Semester I: Artificial Intelligence (6.0CSC01), Advanced Algorithms (6.0CSC02), Advanced Python Programming (6.0CSC03), and Professional Communication (6.0CSC04).",
  keywords: [
    "CURAJ MSc CS PYQ",
    "CURAJ Previous Year Questions",
    "6.0CSC01 AI PYQ",
    "6.0CSC02 Algorithms PYQ",
    "6.0CSC03 Python PYQ",
    "6.0CSC04 Professional Communication PYQ",
    "Central University of Rajasthan MSc CS",
    "Akshaya Parida",
  ],
  alternates: {
    canonical: "/curaj-msc-cs/pyqs",
  },
  openGraph: {
    title: "CURAJ MSc CS PYQ Bank & Solutions | Akshaya Parida",
    description:
      "Fast inline PYQ archive with SVG diagrams, tables, code snippets, and verified answers for CURAJ MSc CS Semester I.",
    url: "https://akshayaparida.vercel.app/curaj-msc-cs/pyqs",
    type: "website",
  },
};

export default function CurajPyqsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
