// Site-wide facts used by more than one page. Change a value here and every
// page that shows it follows.

export const SITE = {
  owner: "Matthew Swaney",
  brand: "DataFright",
  email: "matthew.j.swaney@gmail.com",
  supportEmail: "support.datafright@proton.me",
  replyWindow: "3 business days",
}

export const contacts = [
  { label: "Email", text: SITE.email, href: `mailto:${SITE.email}` },
  // Shown on /contact only (ContactList withSupport); the home card keeps the short list.
  {
    label: "Support",
    text: SITE.supportEmail,
    href: `mailto:${SITE.supportEmail}`,
    support: true,
  },
  {
    label: "Publisher",
    text: "DataFright on the Unity Asset Store",
    href: "https://assetstore.unity.com/publishers/160796",
    external: true,
  },
  {
    label: "LinkedIn",
    text: "matthew-swaney82",
    href: "https://www.linkedin.com/in/matthew-swaney82",
    external: true,
  },
  {
    label: "GitHub",
    text: "github.com/DataFright",
    href: "https://github.com/DataFright",
    external: true,
  },
  {
    label: "Instagram",
    text: "matthew.j.swaney",
    href: "https://www.instagram.com/matthew.j.swaney/",
    external: true,
  },
  {
    label: "YouTube",
    text: "@DataFright",
    href: "https://www.youtube.com/@DataFright",
    external: true,
  },
]

// The sheet index shown under every page title. Each entry is a real URL (see
// src/routes.jsx and vercel.json), so it is also what the Unity Asset Store
// publisher profile links to.
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/fly-by-mouse", label: "Fly By Mouse" },
  { href: "/bean", label: "BEAN!" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" },
]
