import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Sea Freight",
  "Freight Forwarding",
  "Air Freight",
  "Import & Export",
  "Ship Chartering",
  "Container Shipping",
  "Customs Clearance",
  "Warehousing",
  "Project Cargo",
] as const;

export const CONTAINER_TYPES = [
  "Not Applicable",
  "20ft Standard Dry",
  "40ft Standard Dry",
  "40ft High Cube",
  "20ft Reefer",
  "40ft Reefer",
  "Open Top",
  "Flat Rack",
  "LCL / Consolidated",
] as const;

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(120, "Full name is too long"),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company name")
    .max(160, "Company name is too long"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address")
    .max(180),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number")
    .max(40),
  serviceType: z.enum(SERVICE_OPTIONS),
  originCity: z.string().trim().min(2, "Origin city is required").max(100),
  originCountry: z
    .string()
    .trim()
    .min(2, "Origin country is required")
    .max(100),
  destinationCity: z
    .string()
    .trim()
    .min(2, "Destination city is required")
    .max(100),
  destinationCountry: z
    .string()
    .trim()
    .min(2, "Destination country is required")
    .max(100),
  cargoDescription: z
    .string()
    .trim()
    .min(4, "Please describe the cargo")
    .max(1500),
  cargoWeight: z.string().trim().max(80).optional().default(""),
  cargoDimensions: z.string().trim().max(120).optional().default(""),
  containerType: z.string().trim().max(80).optional().default("Not Applicable"),
  expectedShippingDate: z.string().trim().max(40).optional().default(""),
  additionalInstructions: z.string().trim().max(2000).optional().default(""),
  // Honeypot spam field — must remain empty
  website: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  companyName: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  subject: z.string().trim().min(3, "Please enter a subject").max(160),
  message: z.string().trim().min(10, "Please enter your message").max(2500),
  website: z.string().max(0).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
