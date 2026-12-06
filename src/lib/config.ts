import { NavLink, SocialLink } from "@/types";

export const navLinks: NavLink[] = [
  { name: "Leadership Results", url: "#leadership-results", number: "01" },
  { name: "Experience", url: "#experience", number: "02" },
  { name: "Case Studies", url: "#case-studies", number: "03" },
  { name: "My Story", url: "#my-story", number: "04" },
  { name: "Technical Background", url: "#technical-background", number: "05" },
  { name: "Connect", url: "#connect", number: "06" },
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/patrick-j-vera", icon: "github" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/patrick-j-vera/",
    icon: "linkedin",
  },
];

export const email = "patrick.j.vera@gmail.com";

export const siteMetadata = {
  title: "Patrick Vera \u2014 I Lead People and Projects That Fix Messy Systems",
  description:
    "Hardware and software engineer supporting work at an Air Force base, with 11 years at Bloomberg behind me.",
  siteUrl: "https://patrickjvera.com",
};
