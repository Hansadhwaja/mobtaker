import z from "zod"

export const nameSchema = z
  .string()
  .trim()
  .min(2, "Name must be at least 2 characters")
  .max(100, "Name cannot exceed 100 characters")

export const emailSchema = z.email("Please enter a valid email address")

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/^\S+$/, "Password must not contain spaces")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character")

// General mobile number: accepts international and local formats
export const mobileSchema = z
  .string()
  .trim()
  .min(7, "Mobile number must be at least 7 characters")
  .max(20, "Mobile number cannot exceed 20 characters")
  .regex(/^\+?[0-9\s()-]+$/, "Please enter a valid mobile number")
  .refine(
    (value) => value.replace(/\D/g, "").length >= 7,
    "Please enter a valid mobile number"
  )

export const addressSchema = z
  .string()
  .trim()
  .min(5, "Address must be at least 5 characters")
  .max(250, "Address cannot exceed 250 characters")

export const subjectSchema = z
  .string()
  .trim()
  .min(3, "Subject must be at least 3 characters")
  .max(150, "Subject cannot exceed 150 characters")

export const descriptionSchema = z
  .string()
  .trim()
  .min(10, "Description must be at least 10 characters")
  .max(500, "Description cannot exceed 500 characters")

export const messageSchema = z
  .string()
  .trim()
  .min(10, "Message must be at least 10 characters")
  .max(2000, "Message cannot exceed 2000 characters")

export const requiredStringSchema = z
  .string()
  .trim()
  .min(1, "This field is required")

export const optionalStringSchema = z.string().trim().optional()
