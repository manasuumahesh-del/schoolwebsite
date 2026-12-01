/** Fixed school identity. Editable copy (headlines, messages, stats) lives in the
 *  `site_content` table and is managed from Admin → Website Content. */
export const SCHOOL = {
  name: "Shanthinikethana Vidya Mandir",
  shortName: "SVM",
  kannadaName: "ಶಾಂತಿನಿಕೇತನ ವಿದ್ಯಾ ಮಂದಿರ",
  society: "Thimmaiah Education Society®",
  recognition: "Recognised by Govt. of Karnataka",
  levels: "Pre-Primary, Primary & High School",
  motto: "Knowledge is Power",
  tagline: "Nurturing Values, Building Brighter Futures",
  address: {
    line1: "#566, 567, 14th Main, MEI Layout",
    line2: "Bagalagunte, Nagasandra Post",
    city: "Bengaluru",
    pin: "560 073",
    state: "Karnataka",
  },
  phones: ["+91 98458 04969", "+91 86606 21738"],
  phoneLinks: ["+919845804969", "+918660621738"],
  whatsapp: "919845804969",
  email: "info@shanthinikethana.edu.in",
  hours: "Mon – Sat · 8:30 AM – 4:30 PM",
  mapQuery: "Shanthinikethana Vidya Mandir, 14th Main, MEI Layout, Bagalagunte, Bengaluru 560073",
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
  },
};

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const NAV = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About",
    children: [
      { href: "/about#introduction", label: "Introduction" },
      { href: "/about#vision", label: "Vision & Mission" },
      { href: "/about#history", label: "Our History" },
      { href: "/about#values", label: "Core Values" },
      { href: "/about#messages", label: "Principal & Management" },
      { href: "/about#philosophy", label: "Teaching Philosophy" },
    ],
  },
  {
    href: "/academics",
    label: "Academics",
    children: [
      { href: "/academics#programmes", label: "Programmes" },
      { href: "/academics#curriculum", label: "Curriculum" },
      { href: "/academics#methodology", label: "Methodology" },
      { href: "/academics#calendar", label: "Academic Calendar" },
      { href: "/academics#examinations", label: "Examinations" },
    ],
  },
  { href: "/admissions", label: "Admissions" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news-events", label: "News & Events" },
  { href: "/contact", label: "Contact" },
];

export const CLASS_OPTIONS = [
  "Pre-Nursery", "LKG", "UKG",
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10",
];
