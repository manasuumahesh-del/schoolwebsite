/** Sample content used in demo mode and as a fallback when the database is empty.
 *  "npm run seed:sql" turns this file into supabase/migrations/002_seed.sql. */
import type {
  Achievement, Announcement, GalleryItem, Program, SchoolEvent, Student, Teacher, Testimonial,
} from "../types";

export const sampleContent: Record<string, string> = {
  announcement_bar: "Admissions open for 2026-27 · Pre-Nursery, LKG, UKG & Classes 1 to 10 · Call 98458 04969",
  hero_eyebrow: "Admissions Open · Academic Year 2026-27",
  hero_title: "Inspiring Young Minds, Building Bright Futures.",
  hero_subtitle:
    "A Government-recognised Pre-Primary, Primary and High School in Bagalagunte, Bengaluru — where strong academics, Indian values and joyful learning come together for every child.",
  intro_title: "A school that feels like a second home",
  intro_body:
    "Shanthinikethana Vidya Mandir, run by the Thimmaiah Education Society, offers a caring, disciplined and stimulating environment from Pre-Nursery to Class 10. Limited class strength means every child is known by name, guided individually and encouraged to discover their talents — in the classroom, the laboratory, on the playground and on the stage.",
  stat_students: "650",
  stat_teachers: "40",
  stat_years: "15",
  stat_results: "100",
  principal_name: "The Principal",
  principal_title: "Principal, Shanthinikethana Vidya Mandir",
  principal_message:
    "Dear parents and students, at Shanthinikethana we believe that education is not merely the filling of a pail but the lighting of a fire. Our teachers work every day to make learning meaningful — through smart classes, hands-on experiments, Montessori materials, field trips and a calm, value-based atmosphere. We partner closely with families because a child grows best when home and school walk together. I warmly invite you to visit our campus and see our children learning with joy and confidence.",
  management_name: "Thimmaiah Education Society",
  management_title: "Management",
  management_message:
    "Our Society founded Shanthinikethana Vidya Mandir with a simple promise — quality education with strong values, at a cost families in our neighbourhood can afford. We continue to invest in smart classrooms, laboratories, safety systems and, above all, in dedicated teachers. Our motto, 'Knowledge is Power', reminds us that every child deserves the power that good education brings.",
  vision:
    "To be a centre of excellence that nurtures confident, compassionate and responsible citizens rooted in Indian values and ready for a changing world.",
  mission:
    "To provide holistic, child-centred education through experiential learning, individual attention, a safe campus and a strong partnership with parents — developing every child's intellect, character, health and creativity.",
  history:
    "Shanthinikethana Vidya Mandir began as a small pre-primary school in MEI Layout, Bagalagunte with a handful of children and a dream of bringing quality, value-based education to the neighbourhood. With the support of parents and the Thimmaiah Education Society, the school steadily grew to offer primary and then high school education, earning recognition from the Government of Karnataka. Today the campus welcomes hundreds of children from Pre-Nursery to Class 10, with smart classrooms, science and computer laboratories, a Montessori-equipped pre-primary wing and a vibrant calendar of cultural, sports and co-curricular activities.",
  admission_note:
    "Admissions for 2026-27 are open for Pre-Nursery, LKG, UKG and Classes 1 to 10. Seats are limited to keep class sizes small.",
  contact_email: "info@shanthinikethana.edu.in",
};

export const samplePrograms: Program[] = [
  {
    id: "prog-1", stage: "Pre-Primary", title: "Pre-Primary (Foundational Years)", classes: "Pre-Nursery, LKG, UKG", age_group: "2.5 – 6 years",
    description: "A warm, play-based start using Montessori materials, phonics, rhymes, storytelling, art and sensory activities that build language, numeracy and social skills.",
    highlights: ["Montessori learning materials", "Phonics & early literacy", "Circle time & storytelling", "Toilet-trained caring staff"],
    image: "/images/gallery/montessori.jpg", sort_order: 1,
  },
  {
    id: "prog-2", stage: "Primary", title: "Primary School", classes: "Classes 1 – 5", age_group: "6 – 11 years",
    description: "Strong foundations in English, Kannada, Hindi, Mathematics and Environmental Studies with smart-class explanations, activity-based learning and regular reading habits.",
    highlights: ["Smart-class lessons", "Activity-based maths", "Spoken English & reading", "Yoga & shloka recitation"],
    image: "/images/gallery/classroom-collage.jpg", sort_order: 2,
  },
  {
    id: "prog-3", stage: "Middle", title: "Middle School", classes: "Classes 6 – 8", age_group: "11 – 14 years",
    description: "Subject-specialist teaching in Science, Mathematics, Social Science and languages, with laboratory practicals, computer education, projects and leadership opportunities.",
    highlights: ["Science lab practicals", "Computer education", "Projects & presentations", "Clubs & competitions"],
    image: "/images/gallery/science-lab.jpg", sort_order: 3,
  },
  {
    id: "prog-4", stage: "Secondary", title: "High School", classes: "Classes 9 – 10 (SSLC)", age_group: "14 – 16 years",
    description: "Focused preparation for the Karnataka SSLC board examinations with concept clarity, regular unit tests, revision schedules, remedial classes and career guidance.",
    highlights: ["SSLC board preparation", "Weekly tests & analysis", "Remedial & doubt-clearing", "Career guidance"],
    image: "/images/gallery/computer-lab.jpg", sort_order: 4,
  },
];

export const sampleAnnouncements: Announcement[] = [
  { id: "ann-1", title: "Admissions open for Academic Year 2026-27", body: "Applications are invited for Pre-Nursery, LKG, UKG and Classes 1 to 10. Visit the school office or submit the online enquiry form.", category: "admission", date: "2026-11-25", pinned: true, published: true },
  { id: "ann-2", title: "Second Formative Assessment timetable released", body: "FA-2 for Classes 1 to 9 begins on 7 December 2026. The detailed timetable has been shared in the class diaries.", category: "exam", date: "2026-11-24", pinned: false, published: true },
  { id: "ann-3", title: "Christmas holiday", body: "The school will remain closed on 25 December 2026 on account of Christmas. Classes resume on 26 December.", category: "holiday", date: "2026-11-22", pinned: false, published: true },
  { id: "ann-4", title: "SSLC preparatory classes for Class 10", body: "Special revision classes for Class 10 will be held every Saturday from 8:00 AM to 12:30 PM starting 5 December.", category: "exam", date: "2026-11-20", pinned: false, published: true },
  { id: "ann-5", title: "Kannada Rajyotsava celebrations — thank you!", body: "Heartfelt thanks to all parents who joined us for the Rajyotsava cultural programme. Photos are now in the gallery.", category: "activity", date: "2026-11-03", pinned: false, published: true },
];

export const sampleEvents: SchoolEvent[] = [
  { id: "evt-1", title: "Parent–Teacher Meeting", description: "Discussion of FA-2 progress and individual feedback for every student.", event_date: "2026-12-12", start_time: "10:00", location: "Respective classrooms", category: "meeting", published: true },
  { id: "evt-2", title: "Annual Sports Day", description: "Track events, relays, drill display and prize distribution for all classes.", event_date: "2026-12-19", start_time: "08:30", location: "School playground", category: "sports", published: true },
  { id: "evt-3", title: "Christmas Celebration", description: "Carols, skits and a special assembly by the primary section.", event_date: "2026-12-24", start_time: "09:30", location: "School auditorium", category: "cultural", published: true },
  { id: "evt-4", title: "Annual Day — 'Rangotsava 2027'", description: "Dance, drama and music performances by every class, followed by the annual awards.", event_date: "2027-01-23", start_time: "16:30", location: "School campus", category: "cultural", published: true },
  { id: "evt-5", title: "Science Exhibition", description: "Working models and experiments presented by students of Classes 5 to 9.", event_date: "2027-02-06", start_time: "10:00", location: "Science laboratory block", category: "academic", published: true },
  { id: "evt-6", title: "SSLC Preparatory Examination", description: "Board-pattern preparatory examination for Class 10 students.", event_date: "2027-02-15", start_time: "09:30", location: "Examination hall", category: "exam", published: true },
];

export const sampleGallery: GalleryItem[] = [
  { id: "gal-1", title: "Morning assembly on campus", category: "campus", media_type: "image", url: "/images/gallery/campus-assembly.jpg", thumbnail_url: null, published: true },
  { id: "gal-2", title: "School gate at night", category: "campus", media_type: "image", url: "/images/gallery/gate-wide.jpg", thumbnail_url: null, published: true },
  { id: "gal-3", title: "Montessori learning in pre-primary", category: "classrooms", media_type: "image", url: "/images/gallery/montessori.jpg", thumbnail_url: null, published: true },
  { id: "gal-4", title: "Computer lab session", category: "classrooms", media_type: "image", url: "/images/gallery/computer-lab.jpg", thumbnail_url: null, published: true },
  { id: "gal-5", title: "Science lab practicals", category: "classrooms", media_type: "image", url: "/images/gallery/science-lab.jpg", thumbnail_url: null, published: true },
  { id: "gal-6", title: "Fancy dress — animal kingdom", category: "cultural", media_type: "image", url: "/images/gallery/fancy-dress.jpg", thumbnail_url: null, published: true },
  { id: "gal-7", title: "Rainy day celebration", category: "activities", media_type: "image", url: "/images/gallery/rainy-day.jpg", thumbnail_url: null, published: true },
  { id: "gal-8", title: "Educational trip to Halebidu", category: "trips", media_type: "image", url: "/images/gallery/halebidu-trip.jpg", thumbnail_url: null, published: true },
  { id: "gal-9", title: "Yoga & meditation", category: "sports", media_type: "image", url: "/images/gallery/yoga.jpg", thumbnail_url: null, published: true },
  { id: "gal-10", title: "Mothers' activity day", category: "competitions", media_type: "image", url: "/images/gallery/mothers-activity.jpg", thumbnail_url: null, published: true },
  { id: "gal-11", title: "Parents' meet", category: "activities", media_type: "image", url: "/images/gallery/parents-meet.jpg", thumbnail_url: null, published: true },
  { id: "gal-12", title: "Classroom celebrations", category: "annual-day", media_type: "image", url: "/images/gallery/classroom-collage.jpg", thumbnail_url: null, published: true },
  { id: "gal-13", title: "Sports day race", category: "sports", media_type: "image", url: "/images/poster/sports-day.jpg", thumbnail_url: null, published: true },
  { id: "gal-14", title: "Campus highlights (video)", category: "campus", media_type: "video", url: "/videos/campus-highlights.mp4", thumbnail_url: "/images/gallery/campus-assembly.jpg", published: true },
];

export const sampleTestimonials: Testimonial[] = [
  { id: "tst-1", name: "Parent of a UKG student", relation: "Pre-Primary parent", quote: "My daughter was shy when she joined. The teachers' patience and the Montessori activities have made her confident — she now loves going to school every morning.", rating: 5, published: true },
  { id: "tst-2", name: "Parent of a Class 4 student", relation: "Primary parent", quote: "Small class sizes really make a difference. The teachers know exactly where my son needs help and keep us informed regularly.", rating: 5, published: true },
  { id: "tst-3", name: "Parent of a Class 10 student", relation: "High school parent", quote: "The SSLC preparation, weekly tests and extra classes gave my child a clear plan and confidence before the board exams.", rating: 5, published: true },
  { id: "tst-4", name: "Parent of a Class 7 student", relation: "Middle school parent", quote: "From science practicals to the Halebidu trip, the school gives children real experiences, not just textbooks. Safe, clean and caring.", rating: 5, published: true },
];

export const sampleAchievements: Achievement[] = [
  { id: "ach-1", title: "100% SSLC Results", student_name: "Class 10 Batch 2025-26", category: "Academics", year: "2026", description: "Every student of the SSLC batch passed, many with distinction.", published: true },
  { id: "ach-2", title: "Taluk-level Science Exhibition — 1st Prize", student_name: "Class 8 Team", category: "Science", year: "2025", description: "Working model on rain-water harvesting.", published: true },
  { id: "ach-3", title: "Inter-school Yoga Championship", student_name: "Primary Yoga Team", category: "Sports", year: "2025", description: "Gold in the under-12 group category.", published: true },
  { id: "ach-4", title: "Pratibha Karanji — Folk Dance", student_name: "Middle School Cultural Team", category: "Cultural", year: "2025", description: "First place at the cluster level.", published: true },
];

export const sampleStudents: Student[] = [
  { id: "stu-1", admission_no: "SVM2026001", full_name: "Aarav Kumar", class_name: "Class 5", section: "A", gender: "Male", dob: "2015-06-12", parent_name: "Ramesh Kumar", phone: "9800000001", address: "MEI Layout", status: "active" },
  { id: "stu-2", admission_no: "SVM2026002", full_name: "Diya Shetty", class_name: "Class 3", section: "A", gender: "Female", dob: "2017-09-03", parent_name: "Suma Shetty", phone: "9800000002", address: "Bagalagunte", status: "active" },
  { id: "stu-3", admission_no: "SVM2026003", full_name: "Mohammed Faiz", class_name: "Class 10", section: "A", gender: "Male", dob: "2010-02-21", parent_name: "Imran Pasha", phone: "9800000003", address: "Nagasandra", status: "active" },
  { id: "stu-4", admission_no: "SVM2026004", full_name: "Kavya Gowda", class_name: "Class 8", section: "B", gender: "Female", dob: "2012-11-15", parent_name: "Manjunath Gowda", phone: "9800000004", address: "Chikkabanavara", status: "active" },
  { id: "stu-5", admission_no: "SVM2026005", full_name: "Rohan Naik", class_name: "UKG", section: "A", gender: "Male", dob: "2020-12-01", parent_name: "Deepa Naik", phone: "9800000005", address: "MEI Layout", status: "active" },
  { id: "stu-6", admission_no: "SVM2026006", full_name: "Ananya Rao", class_name: "Class 9", section: "A", gender: "Female", dob: "2011-04-18", parent_name: "Venkatesh Rao", phone: "9800000006", address: "Dasarahalli", status: "active" },
  { id: "stu-7", admission_no: "SVM2026007", full_name: "Tejas M", class_name: "Class 1", section: "B", gender: "Male", dob: "2019-07-25", parent_name: "Mahadev M", phone: "9800000007", address: "Bagalagunte", status: "active" },
  { id: "stu-8", admission_no: "SVM2026008", full_name: "Sneha Patil", class_name: "LKG", section: "A", gender: "Female", dob: "2021-08-09", parent_name: "Prakash Patil", phone: "9800000008", address: "MEI Layout", status: "active" },
];

export const sampleTeachers: Teacher[] = [
  { id: "tch-1", full_name: "Mrs. Shobha K", designation: "Head Mistress (Primary)", subject: "English", qualification: "M.A., B.Ed.", phone: "9800001001", email: null, joined_on: "2012-06-01", status: "active" },
  { id: "tch-2", full_name: "Mr. Prakash H", designation: "Senior Teacher", subject: "Mathematics", qualification: "M.Sc., B.Ed.", phone: "9800001002", email: null, joined_on: "2014-06-01", status: "active" },
  { id: "tch-3", full_name: "Mrs. Rekha N", designation: "Teacher", subject: "Science", qualification: "M.Sc., B.Ed.", phone: "9800001003", email: null, joined_on: "2016-06-01", status: "active" },
  { id: "tch-4", full_name: "Mrs. Savitha R", designation: "Teacher", subject: "Kannada", qualification: "M.A., B.Ed.", phone: "9800001004", email: null, joined_on: "2015-06-01", status: "active" },
  { id: "tch-5", full_name: "Mr. Naveen S", designation: "Teacher", subject: "Social Science", qualification: "M.A., B.Ed.", phone: "9800001005", email: null, joined_on: "2018-06-01", status: "active" },
  { id: "tch-6", full_name: "Ms. Pooja B", designation: "Montessori Teacher", subject: "Pre-Primary", qualification: "NTT, Montessori Dip.", phone: "9800001006", email: null, joined_on: "2019-06-01", status: "active" },
  { id: "tch-7", full_name: "Mr. Kiran D", designation: "Computer Instructor", subject: "Computer Science", qualification: "BCA", phone: "9800001007", email: null, joined_on: "2020-06-01", status: "active" },
  { id: "tch-8", full_name: "Mr. Ravi T", designation: "Physical Education Teacher", subject: "PE & Yoga", qualification: "B.P.Ed.", phone: "9800001008", email: null, joined_on: "2017-06-01", status: "on-leave" },
];

/** Academic calendar shown on the Academics page. Edit to match the school's circulars. */
export const academicCalendar: { month: string; items: string[] }[] = [
  { month: "June", items: ["School reopens", "Orientation for new parents", "Bridge course"] },
  { month: "July", items: ["FA-1", "Investiture ceremony", "Guru Purnima"] },
  { month: "August", items: ["Independence Day", "Krishna Janmashtami celebration", "Inter-house competitions"] },
  { month: "September", items: ["Teachers' Day", "FA-2", "SA-1 revision"] },
  { month: "October", items: ["SA-1 examinations", "Dasara vacation", "Parent–teacher meeting"] },
  { month: "November", items: ["Kannada Rajyotsava", "Children's Day", "Educational trip"] },
  { month: "December", items: ["FA-3", "Annual Sports Day", "Christmas celebration"] },
  { month: "January", items: ["Republic Day", "Annual Day", "SSLC preparatory exams"] },
  { month: "February", items: ["FA-4", "Science exhibition", "Graduation day (UKG)"] },
  { month: "March", items: ["SA-2 examinations", "SSLC board examinations"] },
  { month: "April", items: ["Results & report cards", "Summer vacation begins", "Admissions for next year"] },
];
