// Who I am and where to find me. Edit here; every page, the resume and the metadata follow.
export const site = {
  name: "Dishant Kumar Kushwaha",
  shortName: "Dishant Kushwaha",
  positioning: ["Backend engineer", "System designer", "Technical creator"],
  jobTitle: "Software Engineer II",
  employer: "JPMorganChase",
  location: "Bengaluru, India",
  email: "dishantkushwaha71@gmail.com",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://dishantkkk.vercel.app").replace(/\/$/, ""),
  resumePdf: "/Dishant-Kushwaha-Resume.pdf",
  /** Production experience is counted from here, so the number never goes stale. */
  inProductionSince: "2021-01-01",
  motto: "Always in beta. Occasionally in production.",
} as const;

const channelId = "UCyECjAlrcWK0CksQx-8idmw";
export const channel = {
  name: "Dishant in Beta",
  id: channelId,
  // The ID link keeps working when the @handle changes.
  url: `https://www.youtube.com/channel/${channelId}`,
} as const;

export const social = {
  github: "https://github.com/dishantkkk",
  linkedin: "https://www.linkedin.com/in/dishantkkk/",
  youtube: channel.url,
  instagram: "https://www.instagram.com/dishantinbeta/",
} as const;

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Playground", href: "/#playground" },
  { label: "Content", href: "/#content" },
  { label: "Contact", href: "/#contact" },
] as const;

export const education = {
  degree: "B.Tech",
  school: "R.D. Engineering College, Ghaziabad",
  university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow",
  period: "Aug 2016 – Aug 2020",
  cgpa: "8.86",
  volunteering: "Event Organizer, Science and Technology (Dec 2019 – Jan 2020)",
} as const;

export const certs = [
  { name: "Docker", by: "Udemy", date: "Sep 2022" },
  { name: "Java Full Stack", by: "Centum Learning (upGrad)", date: "Jun 2020" },
  { name: "Java Core and Advanced", by: "Zeal Educates", date: "Dec 2019" },
] as const;
