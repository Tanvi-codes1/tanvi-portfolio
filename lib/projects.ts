export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  company?: string;
  image: string;
  accentColor: string;
  link?: string;
  nda?: boolean;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "vymo-dashboard",
    title: "Scaling 'Sales Performance Dashboard' for the Web",
    description:
      "Adapting the mobile experience to a web platform for B2B sales teams.",
    tags: ["Vymo", "B2B", "Product Thinking"],
    company: "Vymo",
    image: "/images/projects/vymo-dashboard.png",
    accentColor: "vibrant-violet",
    nda: true,
    featured: true,
  },
  {
    id: "avalon-polls",
    title: "Designing a Poll Feature for Avalon Scenes",
    description:
      "Using a poll feature to increase participation and user engagement for the community-building platform Avalon Scenes.",
    tags: ["Product Thinking", "Research", "Web Design"],
    image: "/images/projects/avalon-polls.png",
    accentColor: "vibrant-teal",
    link: "https://tnvs.notion.site/Designing-Poll-feature-for-Avalon-Scenes-b968283455604318aa2a959fe3cc8f87?source=copy_link",
    featured: true,
  },
  {
    id: "newbits",
    title: "A Platform to Bring Transparency in the Bitcoin Ecosystem",
    description:
      "I created the landing page and product pages to highlight products and companies related to Bitcoin. I also brought the designs to life by building them in Framer CMS.",
    tags: ["Visuals", "Bitcoin Ecosystem", "Framer"],
    company: "IDS",
    image: "/images/projects/newbits.png",
    accentColor: "vibrant-amber",
    link: "https://tnvs.notion.site/NewBits-Making-the-Bitcoin-Ecosystem-Accessible-Understandable-and-Engaging-for-All-227b3fc51d888022bf08c523d30e4e65?source=copy_link",
  },
  {
    id: "dr-warrier",
    title: "Designing Dr. Warrier's Workshop Booking Page",
    description:
      "A landing page for Dr. Sid Warrier to showcase an upcoming workshop so that people can see details and buy tickets.",
    tags: ["Landing Page", "Visual", "Concept Project"],
    image: "/images/projects/dr-warrier.png",
    accentColor: "vibrant-rose",
    link: "https://www.behance.net/gallery/189411059/Landing-page-design-for-Dr-Siddharth-Warrier",
  },
];
