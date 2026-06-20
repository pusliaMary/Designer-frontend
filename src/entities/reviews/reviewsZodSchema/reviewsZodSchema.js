import { z } from "zod";

export const validMessage = {
  required: "Required field", 
  errors: {
    textMaxLength: "Maximum 500 characters allowed",
    usernameMaxLength: "Maximum 100 characters allowed" 
  }
}

export const reviewsZodSchema = z.object({
 text: z
  .string()
  .trim()
  .min(1,validMessage.required)
  .max(500, validMessage.errors.textMaxLength),


  username: z
  .string()
  .trim()
  .min(1,validMessage.required)
  .max(100, validMessage.errors.usernameMaxLength),

  lang: z.enum(["en", "ru"]),

});