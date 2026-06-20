import { z } from "zod";

export const validMessage = {
  required: "Required field",
  errors: {
    textTooLong: "Maximum 900 characters",
    validUploadImage: "Only 1 image is allowed"
  }
}

export const aboutUsSchema = z.object({
  text_ru: z
  .string()
  .trim()
  .min(1, validMessage.required)
  .max(900, validMessage.errors.textTooLong),

  text_en: z
  .string()
  .trim()
  .min(1, validMessage.required)
  .max(900, validMessage.errors.textTooLong),

  images: z
  .array(z.any())
  .min(1, validMessage.required)
  .max(1, validMessage.errors.validUploadImage),
});