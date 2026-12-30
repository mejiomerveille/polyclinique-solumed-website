import { z } from "zod";

const requiredText = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) => z.string().trim().max(max).transform((value) => value || null);
const phone = z.string().trim().min(6).max(30).regex(/^[+0-9 ().-]+$/, "Numéro invalide");
const trap = z.string().max(200).optional().default("");

export const appointmentSubmissionSchema = z.object({
  fullName: requiredText(120),
  phone,
  specialty: requiredText(120),
  preferredDate: z.iso.date(),
  preferredSlot: z.enum(["Matin", "Après-midi", "Soir"]),
  message: optionalText(2000),
  website: trap,
});

export const contactSubmissionSchema = z.object({
  fullName: requiredText(120),
  phone,
  email: z.string().trim().max(160).refine((value) => value === "" || z.email().safeParse(value).success, "Email invalide").transform((value) => value || null),
  service: requiredText(160),
  subject: requiredText(200),
  message: requiredText(4000),
  website: trap,
});

export function submissionFormData(data: unknown): FormData {
  if (!(data instanceof FormData)) throw new Error("Formulaire invalide");
  return data;
}
