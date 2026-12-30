import { describe, expect, it } from "vitest";
import { appointmentSubmissionSchema, contactSubmissionSchema } from "@/lib/submission-validation";

const appointment = {
  fullName: "Test Patient",
  phone: "+237 600 000 000",
  specialty: "medecine-generale",
  preferredDate: "2027-01-15",
  preferredSlot: "Matin",
  message: "",
  website: "",
};

describe("Validation des formulaires", () => {
  it("accepte une demande de rendez-vous complète et rend le message facultatif nul", () => {
    const result = appointmentSubmissionSchema.parse(appointment);
    expect(result.message).toBeNull();
    expect(result.preferredSlot).toBe("Matin");
  });

  it("refuse une demande sans téléphone ou avec un moment inconnu", () => {
    expect(appointmentSubmissionSchema.safeParse({ ...appointment, phone: "" }).success).toBe(false);
    expect(appointmentSubmissionSchema.safeParse({ ...appointment, preferredSlot: "Nuit" }).success).toBe(false);
  });

  it("accepte un message de contact sans adresse électronique", () => {
    const result = contactSubmissionSchema.parse({
      fullName: "Test Contact",
      phone: "+237 600 000 000",
      email: "",
      service: "Médecine générale",
      subject: "Question",
      message: "Je souhaite un renseignement.",
      website: "",
    });
    expect(result.email).toBeNull();
  });

  it("refuse une adresse électronique invalide", () => {
    expect(contactSubmissionSchema.safeParse({
      fullName: "Test Contact",
      phone: "+237 600 000 000",
      email: "adresse-invalide",
      service: "Médecine générale",
      subject: "Question",
      message: "Je souhaite un renseignement.",
      website: "",
    }).success).toBe(false);
  });
});
