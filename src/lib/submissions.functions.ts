import { createServerFn } from "@tanstack/react-start";
import { appointmentSubmissionSchema, contactSubmissionSchema, submissionFormData } from "./submission-validation";

export const submitAppointmentRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => appointmentSubmissionSchema.parse(Object.fromEntries(submissionFormData(data).entries())))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("appointment_requests").insert({
      id,
      full_name: data.fullName,
      phone: data.phone,
      specialty: data.specialty,
      preferred_date: data.preferredDate,
      preferred_slot: data.preferredSlot,
      message: data.message,
    });
    if (error) {
      console.error("Appointment request insert failed", error.message);
      return { ok: false };
    }
    if (data.website) return { ok: true };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "Nouvelle demande de rendez-vous Solumed",
        text: `Nom : ${data.fullName}\nTéléphone : ${data.phone}\nSpécialité : ${data.specialty}\nDate : ${data.preferredDate}\nMoment : ${data.preferredSlot}\n\n${data.message ?? "Aucun message"}`,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `appointment-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSubmissionSchema.parse(Object.fromEntries(submissionFormData(data).entries())))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      full_name: data.fullName,
      phone: data.phone,
      email: data.email,
      service: data.service,
      subject: data.subject,
      message: data.message,
    });
    if (error) {
      console.error("Contact submission insert failed", error.message);
      return { ok: false };
    }
    if (data.website) return { ok: true };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "Nouveau message de contact Solumed",
        text: `Nom : ${data.fullName}\nTéléphone : ${data.phone}\nEmail : ${data.email ?? "Non renseigné"}\nService : ${data.service}\nObjet : ${data.subject}\n\n${data.message}`,
        ...(data.email ? { replyTo: data.email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
