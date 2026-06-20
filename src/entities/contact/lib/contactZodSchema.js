import { z } from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[0-9\s-]{10,15}$/;
const facebookRegex = /^(https?:\/\/)?(www\.)?facebook\.com\/[A-Za-z0-9_.-]+\/?$/i;
const instagramRegex = /^(https?:\/\/)?(www\.)?instagram\.com\/[A-Za-z0-9_.-]+\/?$/i;


export const contactsZodSchema = z.object({
  email: z
    .string()
    .min(1, "Required field")
    .regex(emailRegex, "Enter a valid email"),

 phone: z
    .string()
    .min(1, "Required field")
    .regex(phoneRegex, "Enter a valid phone number")
    .refine(
      (value) =>
        value.replace(/\D/g, "").length >= 10 &&
        value.replace(/\D/g, "").length <= 15,
      {
        message: "Enter a valid phone number",
      }
    ),

  facebook: z
    .string()
    .min(1, "Required field")
    .regex(facebookRegex, "Enter a valid Facebook URL"),

  instagram: z
    .string()
    .min(1, "Required field")
    .regex(instagramRegex, "Enter a valid Instagram URL"),

  images: z.array(
    z.object({
    id: z.string().optional(),
    file: z.instanceof(File).optional(),
    preview: z.string()
  })
)
    .min(1, "Please upload an image")
    .max(1, "Only one image allowed"),
});

