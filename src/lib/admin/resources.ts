import type { LucideIcon } from "lucide-react";
import {
  Award, BookOpen, CalendarDays, GraduationCap, Image as ImageIcon, Inbox, Megaphone, MessageSquareQuote, Mail, Users,
} from "lucide-react";
import type { TableName } from "@/lib/data/store";
import { CLASS_OPTIONS } from "@/lib/site";

export type FieldType = "text" | "textarea" | "select" | "date" | "time" | "boolean" | "number" | "media" | "tags" | "email" | "tel";

export interface Field {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  wide?: boolean;
  help?: string;
}

export interface Column {
  key: string;
  label: string;
  kind?: "text" | "date" | "datetime" | "badge" | "bool" | "media" | "truncate";
}

export interface Resource {
  slug: string;
  table: TableName;
  title: string;
  singular: string;
  icon: LucideIcon;
  description: string;
  adminOnly?: boolean;
  canCreate?: boolean;
  order: { column: string; ascending?: boolean };
  searchKeys: string[];
  filter?: { key: string; label: string; options: string[] };
  columns: Column[];
  fields: Field[];
  defaults: Record<string, any>;
}

const STATUS_ENQ = ["new", "contacted", "visit-scheduled", "admitted", "closed"];

export const RESOURCES: Resource[] = [
  {
    slug: "enquiries", table: "admission_enquiries", title: "Admission enquiries", singular: "Enquiry", icon: Inbox,
    description: "Enquiries submitted from the website admission form.",
    order: { column: "created_at", ascending: false },
    searchKeys: ["student_name", "parent_name", "phone", "email", "class_applying"],
    filter: { key: "status", label: "Status", options: STATUS_ENQ },
    columns: [
      { key: "created_at", label: "Received", kind: "datetime" },
      { key: "student_name", label: "Student" },
      { key: "parent_name", label: "Parent" },
      { key: "phone", label: "Phone" },
      { key: "class_applying", label: "Class" },
      { key: "status", label: "Status", kind: "badge" },
    ],
    fields: [
      { key: "student_name", label: "Student name", type: "text", required: true },
      { key: "parent_name", label: "Parent name", type: "text", required: true },
      { key: "phone", label: "Phone", type: "tel", required: true },
      { key: "email", label: "Email", type: "email", required: true },
      { key: "class_applying", label: "Class applying for", type: "select", options: CLASS_OPTIONS, required: true },
      { key: "previous_school", label: "Previous school", type: "text" },
      { key: "status", label: "Status", type: "select", options: STATUS_ENQ, required: true },
      { key: "message", label: "Message", type: "textarea", wide: true },
    ],
    defaults: { status: "new", class_applying: "LKG" },
  },
  {
    slug: "students", table: "students", title: "Students", singular: "Student", icon: GraduationCap, adminOnly: true,
    description: "Student records. Visible to administrators only.",
    order: { column: "full_name" },
    searchKeys: ["full_name", "admission_no", "parent_name", "phone"],
    filter: { key: "class_name", label: "Class", options: CLASS_OPTIONS },
    columns: [
      { key: "admission_no", label: "Adm. no" },
      { key: "full_name", label: "Name" },
      { key: "class_name", label: "Class" },
      { key: "section", label: "Sec" },
      { key: "parent_name", label: "Parent" },
      { key: "phone", label: "Phone" },
      { key: "status", label: "Status", kind: "badge" },
    ],
    fields: [
      { key: "admission_no", label: "Admission number", type: "text", required: true },
      { key: "full_name", label: "Full name", type: "text", required: true },
      { key: "class_name", label: "Class", type: "select", options: CLASS_OPTIONS, required: true },
      { key: "section", label: "Section", type: "select", options: ["A", "B", "C", "D"], required: true },
      { key: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"] },
      { key: "dob", label: "Date of birth", type: "date" },
      { key: "parent_name", label: "Parent / guardian", type: "text" },
      { key: "phone", label: "Phone", type: "tel" },
      { key: "status", label: "Status", type: "select", options: ["active", "inactive", "alumni"], required: true },
      { key: "address", label: "Address", type: "textarea", wide: true },
    ],
    defaults: { section: "A", status: "active", class_name: "Class 1", gender: "" },
  },
  {
    slug: "teachers", table: "teachers", title: "Teachers", singular: "Teacher", icon: Users, adminOnly: true,
    description: "Teaching and non-teaching staff records.",
    order: { column: "full_name" },
    searchKeys: ["full_name", "subject", "designation", "phone"],
    filter: { key: "status", label: "Status", options: ["active", "on-leave", "inactive"] },
    columns: [
      { key: "full_name", label: "Name" },
      { key: "designation", label: "Designation" },
      { key: "subject", label: "Subject" },
      { key: "qualification", label: "Qualification" },
      { key: "phone", label: "Phone" },
      { key: "status", label: "Status", kind: "badge" },
    ],
    fields: [
      { key: "full_name", label: "Full name", type: "text", required: true },
      { key: "designation", label: "Designation", type: "text", required: true },
      { key: "subject", label: "Subject", type: "text" },
      { key: "qualification", label: "Qualification", type: "text" },
      { key: "phone", label: "Phone", type: "tel" },
      { key: "email", label: "Email", type: "email" },
      { key: "joined_on", label: "Joined on", type: "date" },
      { key: "status", label: "Status", type: "select", options: ["active", "on-leave", "inactive"], required: true },
    ],
    defaults: { status: "active", designation: "Teacher" },
  },
  {
    slug: "announcements", table: "announcements", title: "Announcements", singular: "Announcement", icon: Megaphone,
    description: "Notices shown on the home page and News & Events.",
    order: { column: "date", ascending: false },
    searchKeys: ["title", "body"],
    filter: { key: "category", label: "Category", options: ["general", "holiday", "exam", "activity", "admission"] },
    columns: [
      { key: "date", label: "Date", kind: "date" },
      { key: "title", label: "Title", kind: "truncate" },
      { key: "category", label: "Category", kind: "badge" },
      { key: "pinned", label: "Pinned", kind: "bool" },
      { key: "published", label: "Published", kind: "bool" },
    ],
    fields: [
      { key: "title", label: "Title", type: "text", required: true, wide: true },
      { key: "category", label: "Category", type: "select", options: ["general", "holiday", "exam", "activity", "admission"], required: true },
      { key: "date", label: "Date", type: "date", required: true },
      { key: "body", label: "Details", type: "textarea", wide: true },
      { key: "pinned", label: "Pin to top", type: "boolean" },
      { key: "published", label: "Published on website", type: "boolean" },
    ],
    defaults: { category: "general", pinned: false, published: true, date: new Date().toISOString().slice(0, 10) },
  },
  {
    slug: "events", table: "events", title: "Events", singular: "Event", icon: CalendarDays,
    description: "Upcoming events, holidays and exam dates.",
    order: { column: "event_date" },
    searchKeys: ["title", "description", "location"],
    filter: { key: "category", label: "Category", options: ["academic", "cultural", "sports", "holiday", "exam", "meeting", "trip"] },
    columns: [
      { key: "event_date", label: "Date", kind: "date" },
      { key: "title", label: "Title", kind: "truncate" },
      { key: "category", label: "Category", kind: "badge" },
      { key: "location", label: "Location" },
      { key: "published", label: "Published", kind: "bool" },
    ],
    fields: [
      { key: "title", label: "Title", type: "text", required: true, wide: true },
      { key: "event_date", label: "Date", type: "date", required: true },
      { key: "start_time", label: "Start time", type: "time" },
      { key: "category", label: "Category", type: "select", options: ["academic", "cultural", "sports", "holiday", "exam", "meeting", "trip"], required: true },
      { key: "location", label: "Location", type: "text" },
      { key: "description", label: "Description", type: "textarea", wide: true },
      { key: "published", label: "Published on website", type: "boolean" },
    ],
    defaults: { category: "academic", published: true },
  },
  {
    slug: "gallery", table: "gallery", title: "Gallery", singular: "Gallery item", icon: ImageIcon,
    description: "Upload and manage photos and videos.",
    order: { column: "created_at", ascending: false },
    searchKeys: ["title", "category"],
    filter: { key: "category", label: "Category", options: ["campus", "classrooms", "annual-day", "sports", "cultural", "competitions", "trips", "activities"] },
    columns: [
      { key: "url", label: "Preview", kind: "media" },
      { key: "title", label: "Title", kind: "truncate" },
      { key: "category", label: "Category", kind: "badge" },
      { key: "media_type", label: "Type", kind: "badge" },
      { key: "published", label: "Published", kind: "bool" },
    ],
    fields: [
      { key: "title", label: "Title", type: "text", required: true, wide: true },
      { key: "category", label: "Category", type: "select", options: ["campus", "classrooms", "annual-day", "sports", "cultural", "competitions", "trips", "activities"], required: true },
      { key: "media_type", label: "Media type", type: "select", options: ["image", "video"], required: true },
      { key: "url", label: "Photo / video", type: "media", required: true, wide: true, help: "Upload a file, or paste a YouTube link for videos." },
      { key: "thumbnail_url", label: "Video thumbnail (optional)", type: "media", wide: true },
      { key: "published", label: "Published on website", type: "boolean" },
    ],
    defaults: { category: "campus", media_type: "image", published: true },
  },
  {
    slug: "achievements", table: "achievements", title: "Achievements", singular: "Achievement", icon: Award,
    description: "Student achievements shown on the home page.",
    order: { column: "year", ascending: false },
    searchKeys: ["title", "student_name", "category"],
    columns: [
      { key: "year", label: "Year" },
      { key: "title", label: "Title", kind: "truncate" },
      { key: "student_name", label: "Student / team" },
      { key: "category", label: "Category", kind: "badge" },
      { key: "published", label: "Published", kind: "bool" },
    ],
    fields: [
      { key: "title", label: "Title", type: "text", required: true, wide: true },
      { key: "student_name", label: "Student / team", type: "text" },
      { key: "category", label: "Category", type: "select", options: ["Academics", "Science", "Sports", "Cultural", "Other"], required: true },
      { key: "year", label: "Year", type: "text", required: true, placeholder: "2026" },
      { key: "description", label: "Description", type: "textarea", wide: true },
      { key: "published", label: "Published on website", type: "boolean" },
    ],
    defaults: { category: "Academics", published: true, year: String(new Date().getFullYear()) },
  },
  {
    slug: "testimonials", table: "testimonials", title: "Testimonials", singular: "Testimonial", icon: MessageSquareQuote,
    description: "Parent testimonials shown on the home page.",
    order: { column: "name" },
    searchKeys: ["name", "quote"],
    columns: [
      { key: "name", label: "Name" },
      { key: "relation", label: "Relation" },
      { key: "quote", label: "Quote", kind: "truncate" },
      { key: "rating", label: "Rating" },
      { key: "published", label: "Published", kind: "bool" },
    ],
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "relation", label: "Relation (e.g. Parent of Class 4)", type: "text" },
      { key: "quote", label: "Testimonial", type: "textarea", required: true, wide: true },
      { key: "rating", label: "Rating (1–5)", type: "number" },
      { key: "published", label: "Published on website", type: "boolean" },
    ],
    defaults: { rating: 5, published: true },
  },
  {
    slug: "programmes", table: "programs", title: "Classes & programmes", singular: "Programme", icon: BookOpen,
    description: "Class structure shown on the Academics page. Order controls display sequence.",
    order: { column: "sort_order" },
    searchKeys: ["title", "classes", "stage"],
    columns: [
      { key: "sort_order", label: "Order" },
      { key: "title", label: "Programme" },
      { key: "classes", label: "Classes" },
      { key: "age_group", label: "Age" },
    ],
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "stage", label: "Stage", type: "text", required: true, placeholder: "Primary" },
      { key: "classes", label: "Classes", type: "text", required: true, placeholder: "Classes 1 – 5" },
      { key: "age_group", label: "Age group", type: "text" },
      { key: "sort_order", label: "Display order", type: "number" },
      { key: "image", label: "Image", type: "media" },
      { key: "description", label: "Description", type: "textarea", wide: true },
      { key: "highlights", label: "Highlights (one per line)", type: "tags", wide: true },
    ],
    defaults: { sort_order: 5, highlights: [] },
  },
  {
    slug: "messages", table: "contact_messages", title: "Contact messages", singular: "Message", icon: Mail,
    description: "Messages sent through the Contact page.", canCreate: false,
    order: { column: "created_at", ascending: false },
    searchKeys: ["name", "email", "subject", "message"],
    filter: { key: "status", label: "Status", options: ["new", "replied", "closed"] },
    columns: [
      { key: "created_at", label: "Received", kind: "datetime" },
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "subject", label: "Subject", kind: "truncate" },
      { key: "status", label: "Status", kind: "badge" },
    ],
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "email", label: "Email", type: "email", required: true },
      { key: "phone", label: "Phone", type: "tel" },
      { key: "subject", label: "Subject", type: "text", required: true },
      { key: "status", label: "Status", type: "select", options: ["new", "replied", "closed"], required: true },
      { key: "message", label: "Message", type: "textarea", wide: true, required: true },
    ],
    defaults: { status: "new" },
  },
];

export const getResource = (slug: string) => RESOURCES.find((r) => r.slug === slug);

/** Editable website text, shown in Admin → Website content. */
export const CONTENT_FIELDS: { group: string; fields: { key: string; label: string; long?: boolean }[] }[] = [
  { group: "Top bar & hero", fields: [
    { key: "announcement_bar", label: "Announcement bar text" },
    { key: "hero_eyebrow", label: "Hero badge" },
    { key: "hero_title", label: "Hero headline" },
    { key: "hero_subtitle", label: "Hero introduction", long: true },
  ] },
  { group: "Statistics (numbers only)", fields: [
    { key: "stat_students", label: "Students" },
    { key: "stat_teachers", label: "Teachers & staff" },
    { key: "stat_years", label: "Years of service" },
    { key: "stat_results", label: "SSLC pass %" },
  ] },
  { group: "About", fields: [
    { key: "intro_title", label: "Introduction heading" },
    { key: "intro_body", label: "Introduction text", long: true },
    { key: "vision", label: "Vision", long: true },
    { key: "mission", label: "Mission", long: true },
    { key: "history", label: "History", long: true },
  ] },
  { group: "Messages", fields: [
    { key: "principal_name", label: "Principal's name" },
    { key: "principal_title", label: "Principal's title" },
    { key: "principal_message", label: "Principal's message", long: true },
    { key: "management_name", label: "Management name" },
    { key: "management_title", label: "Management title" },
    { key: "management_message", label: "Management message", long: true },
  ] },
  { group: "Admissions & contact", fields: [
    { key: "admission_note", label: "Admissions note", long: true },
    { key: "contact_email", label: "Public email address" },
  ] },
];
