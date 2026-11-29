export type DocumentCategory =
  | "GFRP TECHNICAL DOCUMENTATION"
  | "PRODUCT DATASHEETS"
  | "APPLICATION DOCUMENTATION"
  | "STANDARDS & GUIDELINES"
  | "CFRP TECHNICAL DOCUMENTATION";

export interface TechnicalDocument {
  id: string;
  title: string;
  category: DocumentCategory;
  description: string;
  fileUrl?: string; // Available for direct in-browser preview & download
  pages?: number;
  fileSize?: string;
  status: "AVAILABLE" | "REFERENCE_ONLY" | "PENDING_PDF";
  standardRef?: string;
}

export const technicalDocumentsConfig: TechnicalDocument[] = [
  {
    id: "ap-gfrp-rebar-brochure",
    title: "AP Technologies GFRP Rebar Technical Brochure",
    category: "PRODUCT DATASHEETS",
    description:
      "8-page engineering overview covering physical properties, steel-vs-GFRP technical & cost comparisons, equivalent diameter chart, site installations, and Kolhapur HQ contacts.",
    fileUrl: "/docs/AP-Technologies-GFRP-Rebar-Brochure.pdf",
    pages: 8,
    fileSize: "10.1 MB",
    status: "AVAILABLE",
  },
  {
    id: "ap-gfrp-profiles-deck",
    title: "GFRP Rebars & Profiles Comprehensive Presentation",
    category: "GFRP TECHNICAL DOCUMENTATION",
    description:
      "32-page engineering deck detailing pultrusion manufacturing, IRC 137:2022 approved road/bridge components, MoRTH circular, IS 18256:2023, ASTM standards, and site photos.",
    fileUrl: "/docs/AP-Technologies-GFRP-Profiles-Presentation.pdf",
    pages: 32,
    fileSize: "4.5 MB",
    status: "AVAILABLE",
  },
  {
    id: "ap-gfrp-product-profile",
    title: "GFRP Reinforcement Systems — Engineering Product Profile",
    category: "APPLICATION DOCUMENTATION",
    description:
      "16-page structured technical profile covering material behavior, design considerations (ductility, stiffness, fire, fabrication), 6-step project workflow, and submittal checklist.",
    fileUrl: "/docs/AP-Technologies-GFRP-Product-Profile.pdf",
    pages: 16,
    fileSize: "99 KB",
    status: "AVAILABLE",
  },
  {
    id: "cfrp-sp149-reference",
    title: "External Strengthening of RCC Buildings & Turnkey Repair Services",
    category: "CFRP TECHNICAL DOCUMENTATION",
    description:
      "Technical methodology referencing SP 149:2026 guidelines for NDT assessment, structural audits, CFRP sheets, laminates, grooved NSM laminates, substrate repair, and case studies. (Standalone PDF upload pending from technical desk.)",
    status: "PENDING_PDF",
    standardRef: "SP 149:2026 Referenced",
  },
  {
    id: "gfrp-profiles-cfrp-rebar-submittal",
    title: "GFRP Profiles & CFRP Rebar Section / Mechanical Datasheets",
    category: "PRODUCT DATASHEETS",
    description:
      "Pultruded GFRP Profile dimension tables (Angles, Channels, Beams) and diameter-wise CFRP Rebar mechanical tables are issued directly on project enquiry while consolidated catalog PDFs are being finalized.",
    status: "PENDING_PDF",
    standardRef: "ACI 440.6M-08 Referenced",
  },
  {
    id: "std-is-18256",
    title: "BIS IS 18256:2023 — Solid Round GFRP Bars",
    category: "STANDARDS & GUIDELINES",
    description:
      "Indian Standard specification for solid round Glass Fibre Reinforced Polymer bars used for concrete reinforcement. (Referenced standard — confirm edition & scope per project submittal.)",
    status: "REFERENCE_ONLY",
    standardRef: "IS 18256:2023",
  },
  {
    id: "std-irc-137",
    title: "IRC 137:2022 — Highway & Infrastructure GFRP Guidelines",
    category: "STANDARDS & GUIDELINES",
    description:
      "Indian Roads Congress guidelines covering permitted GFRP concrete components (bridge decks, CRCP, retaining walls, crash barriers, box culverts, drainage).",
    status: "REFERENCE_ONLY",
    standardRef: "IRC 137:2022",
  },
  {
    id: "std-astm-aci",
    title: "ASTM D7957 / ACI 440.1R-15 / AASHTO LRFD",
    category: "STANDARDS & GUIDELINES",
    description:
      "International specifications and design guides for structural concrete reinforced with FRP bars and tensile/density/water absorption testing (ASTM D7205, D792, D570).",
    status: "REFERENCE_ONLY",
    standardRef: "ASTM / ACI / AASHTO",
  },
];
