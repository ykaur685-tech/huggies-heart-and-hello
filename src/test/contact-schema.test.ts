import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Yasmin",
  email: "yasmin@example.com",
  subject: "Catering",
  message: "Do you take donut orders for events?",
};

describe("contact form rules", () => {
  it("accepts a complete message and trims it", () => {
    const parsed = contactSchema.parse({ ...valid, name: "  Yasmin  " });
    expect(parsed.name).toBe("Yasmin");
  });

  it("requires name, email, subject and message", () => {
    const result = contactSchema.safeParse({ name: " ", email: "", subject: "", message: "" });
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = new Set(result.error.issues.map((i) => i.path[0]));
      expect(fields).toEqual(new Set(["name", "email", "subject", "message"]));
    }
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
});
