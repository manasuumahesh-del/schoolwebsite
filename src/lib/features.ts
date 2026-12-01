/** Feature flags for Phase 2 portals. Turn on in Vercel → Environment Variables. */
export const FEATURES = {
  parentPortal: process.env.NEXT_PUBLIC_ENABLE_PARENT_PORTAL === "true",
  teacherPortal: process.env.NEXT_PUBLIC_ENABLE_TEACHER_PORTAL === "true",
};
