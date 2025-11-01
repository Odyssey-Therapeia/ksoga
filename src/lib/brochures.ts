// src/lib/brochures.ts
export type Brochure = {
  title: string;
  src: string; // public path to the PDF
  description?: string;
  downloadFilename?: string;
};

export const BROCHURES: Record<string, Brochure> = {
  brochure1: {
    title: "Brochure 1",
    // If your PDFs are at the root of /public, change to "/brochure1.pdf"
    src: "/brochures/brochure1.pdf",
    description: "Brochure 1 — PDF",
    downloadFilename: "brochure1.pdf",
  },
  brochure2: {
    title: "Brochure 2",
    src: "/brochures/brochure2.pdf",
    description: "Brochure 2 — PDF",
    downloadFilename: "brochure2.pdf",
  },
};

export const brochureSlugs = Object.keys(BROCHURES);
