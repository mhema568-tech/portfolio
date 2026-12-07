import type { StaticImageData } from "next/image";
import petrojetImage from "../1775491701925.jpg";
import elkhalilImage from "../WhatsApp Image 2026-12-07 at 11.11.51 PM.jpeg";
import qnbImage from "../1794664714985.jpg";
import dreemImage from "../1793267771481 (1).jpg";

export type ProjectCategory =
  | "Exhibition Booths"
  | "BTL Activations"
  | "Brand Environments"
  | "Interior & Decoration";

export type Project = {
  id: string;
  index: string;
  title: string;
  client: string;
  category: ProjectCategory;
  image: StaticImageData;
  alt: string;
  summary: string;
  scope: string[];
};

export const LINKEDIN_URL = "https://www.linkedin.com/in/ibrahem-muhammed-89bb2826b";

// The four projects below use Ibrahem's own photography from the portfolio folder,
// imported directly so the original files stay in place.
export const projects: Project[] = [
  {
    id: "petrojet",
    index: "01",
    title: "Petrojet",
    client: "Petrojet",
    category: "Exhibition Booths",
    image: petrojetImage,
    alt: "Petrojet exhibition stand with a pale timber portal frame, glazed walls and a printed cityscape backdrop",
    summary:
      "A glazed stand built around a portal frame: full-height printed walls carry the story, while a slim reception volume anchors the open corner of the floor plate.",
    scope: ["Exhibition booth", "Production design", "Graphics integration", "On-site build"],
  },
  {
    id: "elkhalil",
    index: "02",
    title: "Elkhalil",
    client: "Elkhalil",
    category: "Brand Environments",
    image: elkhalilImage,
    alt: "Elkhalil exhibition stand with a timber arched portal, illuminated logo band and warm lounge seating",
    summary:
      "A warm timber volume shaped around a single arch. The brand band becomes the header, and the lounge beyond it is read as an interior rather than a stand.",
    scope: ["Stand architecture", "Joinery & finishing", "Lighting direction", "Fabrication"],
  },
  {
    id: "qnb",
    index: "03",
    title: "QNB",
    client: "QNB",
    category: "BTL Activations",
    image: qnbImage,
    alt: "QNB activation island with curved illuminated ceiling rings, blue accent lighting and an open lounge deck",
    summary:
      "A double-height activation island defined by floating ceiling rings. Luminous edges draw the eye from the aisle into the deck, where seating and displays share one envelope.",
    scope: ["Activation concept", "Illuminated edges", "AV & displays", "Execution management"],
  },
  {
    id: "dreem",
    index: "04",
    title: "Dreem",
    client: "Dreem Food Services",
    category: "BTL Activations",
    image: dreemImage,
    alt: "Dreem food service stand with twin suspended LED screens, red outlined service counters and a central display counter",
    summary:
      "A paired-service activation: two curved counters frame a central display island, while suspended screens lift the brand above the crowd line.",
    scope: ["Retail activation", "Counter fabrication", "Screen integration", "Production management"],
  },
];
