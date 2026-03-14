export type Experience = {
  company: string;
  role: string;
  type: string;
  url?: string;
  current?: boolean;
};

export const experience: Experience[] = [
  {
    company: "Vymo",
    role: "Product Designer",
    type: "B2B SaaS",
    url: "https://vymo.com/",
    current: true,
  },
  {
    company: "IDS",
    role: "Product Design Intern",
    type: "Web3 / Bitcoin Ecosystem",
    url: "https://www.ids.company/",
  },
  {
    company: "Rural Development Fellow",
    role: "Fellow",
    type: "Social Impact",
  },
];
