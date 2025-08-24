import { z } from "zod";
import { createInsertSchema } from "drizzle-zod";

// Contact form schema
export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// Product schema for trade section
export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  origin: z.string(),
  quality: z.string(),
  uses: z.array(z.string()),
  benefits: z.array(z.string()),
  image: z.string().optional(),
});

export type Product = z.infer<typeof productSchema>;