import { z } from "zod";

export const serviceZodSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required"),

  price: z
    .string()
    .min(1, "Price is required"),

  content: z
    .string()
    .min(50, "Content must be at least 50 characters"),
});