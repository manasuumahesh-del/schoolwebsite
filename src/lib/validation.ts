import { z } from "zod";
import { CLASS_OPTIONS } from "./site";

const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ""))
  .pipe(z.string().regex(/^(\+91)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"));

export const enquirySchema = z.object({
  student_name: z.string().trim().min(2, "Student name is required").max(80),
  parent_name: z.string().trim().min(2, "Parent name is required").max(80),
  phone,
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(120),
  class_applying: z.enum(CLASS_OPTIONS as [string, ...string[]], { message: "Select a class" }),
  previous_school: z.string().trim().max(120).optional().transform((v) => v || null),
  message: z.string().trim().max(1000, "Message is too long").optional().transform((v) => v || null),
});
export type EnquiryInput = z.input<typeof enquirySchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(120),
  phone: z.string().trim().max(20).optional().transform((v) => v || null),
  subject: z.string().trim().min(3, "Subject is required").max(120),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(2000),
});

export function fieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const k = String(issue.path[0] ?? "form");
    if (!out[k]) out[k] = issue.message;
  }
  return out;
}
