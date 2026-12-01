import type { LucideIcon } from "lucide-react";
import { Bus, FlaskConical, Laptop, Library, MonitorPlay, Palette, ShieldCheck, Trees, Trophy } from "lucide-react";

export interface Facility {
  slug: string;
  title: string;
  icon: LucideIcon;
  image?: string;
  short: string;
  body: string;
  points: string[];
}

export const facilities: Facility[] = [
  {
    slug: "smart-classrooms", title: "Smart classrooms", icon: MonitorPlay, image: "/images/poster/smart-class.jpg",
    short: "Digital boards bring lessons to life with visuals, animations and videos.",
    body: "Our classrooms are equipped with digital smart boards so teachers can explain concepts with diagrams, animations and short videos. Children see an idea before they practise it, which makes lessons clearer and easier to remember.",
    points: ["Interactive digital boards", "Animated science & maths lessons", "Bright, ventilated rooms", "Limited class strength"],
  },
  {
    slug: "science-labs", title: "Science laboratories", icon: FlaskConical, image: "/images/gallery/science-lab.jpg",
    short: "Hands-on practicals in physics, chemistry and biology.",
    body: "Well-equipped science laboratories let students perform experiments themselves under teacher supervision. Regular practicals help them understand the 'why' behind every concept and prepare them for SSLC practical work.",
    points: ["Physics, chemistry & biology apparatus", "Regular practical periods", "Safety equipment & supervision", "Science exhibition projects"],
  },
  {
    slug: "computer-lab", title: "Computer lab", icon: Laptop, image: "/images/gallery/computer-lab.jpg",
    short: "Computer education from the primary classes onwards.",
    body: "Our computer lab gives every student hands-on time at a computer. Children learn typing, office tools, internet safety and the basics of programming in age-appropriate steps.",
    points: ["One student per system", "Typing & office tools", "Internet safety", "Basics of coding"],
  },
  {
    slug: "library", title: "Library", icon: Library, image: "/images/poster/globe-learning.jpg",
    short: "Story books, reference books and reading periods for every class.",
    body: "The school library builds a reading habit with story books, encyclopaedias, reference books and magazines in English, Kannada and Hindi. Every class has a weekly library period.",
    points: ["English, Kannada & Hindi books", "Weekly reading periods", "Reference & general knowledge", "Story-telling sessions"],
  },
  {
    slug: "playground", title: "Playground", icon: Trees, image: "/images/poster/kids-train.jpg",
    short: "Open space for games, drill and outdoor play.",
    body: "A safe open playground gives children room to run, play and take part in drill, games and outdoor activities every day.",
    points: ["Daily outdoor play", "Drill & march practice", "Supervised games", "Safe play equipment"],
  },
  {
    slug: "sports", title: "Sports & yoga", icon: Trophy, image: "/images/gallery/yoga.jpg",
    short: "Athletics, team games, yoga and meditation in the weekly timetable.",
    body: "Physical education, team games, athletics and yoga are part of every child's week. Students take part in inter-school competitions and our Annual Sports Day.",
    points: ["Athletics & team games", "Yoga & meditation", "Annual Sports Day", "Inter-school competitions"],
  },
  {
    slug: "transport", title: "Transport", icon: Bus,
    short: "School transport covering nearby areas, with trained staff.",
    body: "School transport is available for nearby localities. Vehicles are driven by experienced drivers and accompanied by attendants to ensure children travel safely.",
    points: ["Covers nearby localities", "Experienced drivers", "Attendants on board", "Fixed pick-up points"],
  },
  {
    slug: "safety", title: "Safety & security", icon: ShieldCheck, image: "/images/gallery/gate-wide.jpg",
    short: "CCTV-secured campus with controlled entry.",
    body: "The campus is monitored by CCTV cameras and entry is controlled at the gate. Children are handed over only to authorised parents or guardians.",
    points: ["CCTV surveillance", "Controlled gate entry", "Authorised pick-up only", "First-aid & fire safety"],
  },
  {
    slug: "extracurricular", title: "Extracurricular activities", icon: Palette, image: "/images/gallery/fancy-dress.jpg",
    short: "Dance, music, art, fancy dress, competitions and trips.",
    body: "Cultural programmes, fancy dress, art and craft, music, dance, quizzes and educational trips help children discover their talents and build confidence on stage.",
    points: ["Dance, music & drama", "Art & craft", "Competitions & quizzes", "Educational trips"],
  },
];
