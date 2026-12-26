"use server";

export type EnquiryState = {
  status: "idle" | "sent" | "invalid" | "failed";
  /** What the visitor typed, so nothing is lost if sending fails. */
  values: {
    name: string;
    email: string;
    business: string;
    services: string[];
    message: string;
  };
};

/** Runs on the server only, so the Resend key never reaches the browser. */
export async function sendEnquiry(
  _previous: EnquiryState,
  data: FormData,
): Promise<EnquiryState> {
  const text = (field: string, max: number) =>
    String(data.get(field) ?? "")
      .trim()
      .slice(0, max);

  const values = {
    name: text("name", 100).replace(/\s+/g, " "),
    email: text("email", 200),
    business: text("business", 150).replace(/\s+/g, " "),
    services: data
      .getAll("service")
      .slice(0, 10)
      .map((service) => String(service).slice(0, 50)),
    message: text("message", 5000),
  };

  // People can't see this field, but spam bots fill in everything.
  if (data.get("leave-empty")) return { status: "failed", values };

  if (
    !values.name ||
    !values.message ||
    !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(values.email)
  ) {
    return { status: "invalid", values };
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  if (!key || !to) {
    console.error(
      "Enquiry not sent: fill in RESEND_API_KEY and ENQUIRY_TO in .env.local.",
    );
    return { status: "failed", values };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "User-Agent": "website-enquiry-form/1.0",
      },
      body: JSON.stringify({
        from:
          process.env.ENQUIRY_FROM || "Website enquiry <onboarding@resend.dev>",
        to,
        // Pressing Reply in your inbox answers the visitor directly.
        reply_to: values.email,
        subject: `Enquiry from ${values.name}`,
        text: [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Business: ${values.business || "Not given"}`,
          `Looking for: ${values.services.join(", ") || "Not given"}`,
          "",
          values.message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Enquiry not sent:", response.status, await response.text());
      return { status: "failed", values };
    }
    return { status: "sent", values };
  } catch (error) {
    console.error("Enquiry not sent:", error);
    return { status: "failed", values };
  }
}
