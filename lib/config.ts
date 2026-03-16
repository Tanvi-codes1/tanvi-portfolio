export const siteConfig = {
  name: "Tanvi Sharma",
  displayName: "Tanvi",
  role: "Product Designer",
  company: { name: "Vymo", url: "https://vymo.com/" },
  location: "Bangalore",
  available: true,
  greeting: "Hello, I Am",
  tagline:
    "I get a real kick out of making things that just work. No fuss, no confusion — just good design that helps people get things done.",
  bio: [
    "I get a real kick out of making things that just work. No fuss, no confusion — just good design that helps people get things done.",
    "I have worked with agency and currently working in a B2B SaaS, apart from that I have experience working as a Rural Development Fellow.",
    "When I am not moving pixels, you can find me climbing mountains, gardening, painting, or hunting for best kombucha in Blr — current fav go native's in house kombucha.",
  ],
  interests: [
    "Climbing mountains",
    "Gardening",
    "Painting",
    "Kombucha hunting",
  ],
  email: "tanvi9330@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1KewNHgKKVt1AucY0PQ_rZuSsUY6DeKIE/view?usp=drive_link",
  socials: {
    linkedin: "https://www.linkedin.com/in/tanvi-sharma-428544159/",
    twitter: "https://twitter.com/tanvi_456",
    dribbble: "https://dribbble.com/tanvi357",
    instagram: "https://instagram.com/_designbytanvi_",
  },
  navLinks: [
    { label: "Home", href: "#hero", external: false },
    { label: "Projects", href: "#projects", external: false },
    { label: "About", href: "#about", external: false },
    { label: "Contact", href: "#contact", external: false },
    { label: "Resume", href: "https://drive.google.com/file/d/1KewNHgKKVt1AucY0PQ_rZuSsUY6DeKIE/view?usp=drive_link", external: true },
  ],
  footerCta: "Let's build something together :)",
} as const;

export type SocialPlatform = keyof typeof siteConfig.socials;
