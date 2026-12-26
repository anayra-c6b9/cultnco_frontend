"use client";

import { useActionState, useEffect, useRef } from "react";
import { EMAIL } from "@/app/_components/contact-details";
import { sendEnquiry, type EnquiryState } from "./send-enquiry";

const SERVICES = [
  "Branding",
  "Rebranding",
  "Social media",
  "Digital marketing",
  "Media production",
  "Print",
  "Others",
  "Not sure yet",
];

const field =
  "mt-2 block w-full rounded-2xl border border-foreground/40 bg-transparent px-5 py-4 text-lg font-normal placeholder:text-foreground/60 focus:border-foreground focus:outline-2 focus:outline-brand";

const EMPTY: EnquiryState = {
  status: "idle",
  values: { name: "", email: "", business: "", services: [], message: "" },
};

/** Sends the enquiry to your inbox without leaving the page. */
export default function EnquiryForm() {
  const [{ status, values }, action, pending] = useActionState(
    sendEnquiry,
    EMPTY,
  );
  const thanksRef = useRef<HTMLHeadingElement>(null);

  // The form is replaced by the thank you, so take the visitor to it.
  useEffect(() => {
    if (status !== "sent") return;
    thanksRef.current?.focus({ preventScroll: true });
    thanksRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  if (status === "sent") {
    return (
      <div className="flex flex-col justify-center rounded-[2rem] bg-brand p-8 text-black md:p-12">
        <h3
          ref={thanksRef}
          tabIndex={-1}
          className="font-display text-4xl leading-none font-extrabold tracking-tight wrap-anywhere outline-none md:text-6xl"
        >
          Got it, {values.name}
        </h3>
        <p className="mt-6 text-lg leading-relaxed wrap-anywhere md:text-xl">
          Your enquiry is in our inbox. We&apos;ll write back to{" "}
          <span className="font-semibold">{values.email}</span>.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="relative space-y-8">
      <div className="grid gap-8 md:grid-cols-2 md:gap-4">
        <label className="font-semibold">
          Your name
          <input
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            defaultValue={values.name}
            className={field}
          />
        </label>
        <label className="font-semibold">
          Your email
          <input
            type="email"
            name="email"
            required
            maxLength={200}
            autoComplete="email"
            defaultValue={values.email}
            className={field}
          />
        </label>
        <label className="font-semibold md:col-span-2">
          Your business (optional)
          <input
            name="business"
            maxLength={150}
            autoComplete="organization"
            defaultValue={values.business}
            className={field}
          />
        </label>
      </div>
      <fieldset>
        <legend className="font-semibold">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SERVICES.map((service) => (
            <label
              key={service}
              className="cursor-pointer rounded-full border border-foreground/40 px-5 py-3 font-medium transition-colors hover:border-foreground has-checked:border-brand has-checked:bg-brand has-checked:text-black has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground"
            >
              <input
                type="checkbox"
                name="service"
                value={service}
                defaultChecked={values.services.includes(service)}
                className="sr-only"
              />
              {service}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block font-semibold">
        Tell us about it
        <textarea
          name="message"
          required
          rows={5}
          maxLength={5000}
          defaultValue={values.message}
          placeholder="What you do, and what you'd like to change"
          className={field}
        />
      </label>
      {/* A trap for spam bots. Hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute size-px overflow-hidden opacity-0">
        <input name="leave-empty" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-full bg-brand px-9 py-5 text-lg font-semibold text-black transition hover:scale-105 disabled:scale-100 disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Sending..." : "Send enquiry"}
        </button>
        <p role="status" className="mt-5 max-w-lg">
          {!pending && status === "invalid" &&
            "Please check your name, email address and message, then send it again."}
          {!pending && status === "failed" && (
            <>
              Sorry, that didn&apos;t send. Everything you wrote is still here,
              so please try again, or write to{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="font-semibold underline decoration-brand decoration-2 underline-offset-4"
              >
                {EMAIL}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}
