import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(6000),
  inquiry_type: z.string().trim().min(1).max(100),
  company: z.string().trim().max(200).default(""),
  country: z.string().trim().max(100).default(""),
  volume: z.string().trim().max(500).default(""),
}).superRefine((value, ctx) => {
  if (value.inquiry_type === "Wholesale & distribution" && !value.company) ctx.addIssue({ code: "custom", path: ["company"], message: "Please enter your company name." });
});