import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { contactRequestSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactRequestSchema.parse(data))
  .handler(async ({ data }) => {
    const { name, email, subject, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, subject, message });
    if (error) {
      console.error("contact_submissions insert failed", error);
      throw new Error("We could not save your message. Please try again or call us.");
    }
    if (trap) return { ok: true as const }; // a bot or a check: stored, not emailed

    // Emails the project's owner on every run, in the preview too.
    const result = await notifyOwner(
      {
        subject: "New HUGGIES contact form message",
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
