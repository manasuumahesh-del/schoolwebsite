/** Data types shared by the public site, the admin dashboard and the data layer.
 *  They mirror the tables in supabase/migrations/001_schema.sql. */

export type Role = "admin" | "staff" | "teacher" | "parent" | "viewer";

export interface Program {
  id: string;
  stage: string;
  title: string;
  classes: string;
  age_group: string;
  description: string;
  highlights: string[];
  image: string | null;
  sort_order: number;
  created_at?: string;
}

export type AnnouncementCategory = "general" | "holiday" | "exam" | "activity" | "admission";

export interface Announcement {
  id: string;
  title: string;
  body: string;
  category: AnnouncementCategory;
  date: string;
  pinned: boolean;
  published: boolean;
  created_at?: string;
}

export type EventCategory = "academic" | "cultural" | "sports" | "holiday" | "exam" | "meeting" | "trip";

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  event_date: string;
  start_time: string | null;
  location: string | null;
  category: EventCategory;
  published: boolean;
  created_at?: string;
}

export type GalleryCategory =
  | "campus" | "classrooms" | "annual-day" | "sports" | "cultural" | "competitions" | "trips" | "activities";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  media_type: "image" | "video";
  url: string;
  thumbnail_url: string | null;
  published: boolean;
  created_at?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  relation: string;
  quote: string;
  rating: number;
  published: boolean;
  created_at?: string;
}

export interface Achievement {
  id: string;
  title: string;
  student_name: string;
  category: string;
  year: string;
  description: string;
  published: boolean;
  created_at?: string;
}

export interface Student {
  id: string;
  admission_no: string;
  full_name: string;
  class_name: string;
  section: string;
  gender: "" | "Male" | "Female" | "Other";
  dob: string | null;
  parent_name: string;
  phone: string;
  address: string | null;
  status: "active" | "inactive" | "alumni";
  created_at?: string;
}

export interface Teacher {
  id: string;
  full_name: string;
  designation: string;
  subject: string;
  qualification: string;
  phone: string;
  email: string | null;
  joined_on: string | null;
  status: "active" | "on-leave" | "inactive";
  created_at?: string;
}

export type EnquiryStatus = "new" | "contacted" | "visit-scheduled" | "admitted" | "closed";

export interface AdmissionEnquiry {
  id: string;
  student_name: string;
  parent_name: string;
  phone: string;
  email: string;
  class_applying: string;
  previous_school: string | null;
  message: string | null;
  status: EnquiryStatus;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: "new" | "replied" | "closed";
  created_at: string;
}

export interface SiteContentRow {
  key: string;
  value: string;
}

export type SiteContent = Record<string, string>;
