import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { RevealText } from "@/components/primitives/RevealText";
import { SiteFooter } from "@/components/footer/SiteFooter";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Queen's Tech Supplies Ltd" },
      { name: "description", content: "Get in touch with Queen's Tech Supplies Ltd in Kampala, Uganda. We're ready to help with your printing, branding, and graphic design needs." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <main>
      <section className="bg-paper px-6 pb-20 pt-40 md:px-10 md:pt-48">
        <p className="text-eyebrow">Get in touch</p>
        <h1 className="mt-6 text-display text-[10vw] leading-[0.95] md:text-[6vw]">
          <RevealText as="span">Let's discuss your next project</RevealText>
        </h1>
      </section>
      <section className="bg-paper px-6 pb-32 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-eyebrow">Reach out</p>
            <p className="mt-4 text-lg">qtsuppliesltd@gmail.com</p>
            <p className="text-lg">+256 772 426 123</p>
            <div className="mt-10">
              <p className="text-eyebrow">Location</p>
              <p className="mt-4 text-ink-muted">Nasser Road, Printers Miracle Center</p>
              <p className="text-ink-muted">Rm No. C003, Kampala, Uganda</p>
            </div>
            <div className="mt-10">
              <p className="text-eyebrow">Hours</p>
              <p className="mt-4 text-ink-muted">Monday to Saturday</p>
              <p className="text-ink-muted">8:00 AM – 6:00 PM EAT</p>
            </div>
            <div className="mt-10">
              <p className="text-eyebrow">Social</p>
              <p className="mt-4 text-ink-muted">Facebook</p>
              <p className="text-ink-muted">Instagram</p>
            </div>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="space-y-8 md:col-span-7"
          >
            {[
              { label: "Name", id: "name", type: "text" },
              { label: "Email", id: "email", type: "email" },
              { label: "Subject", id: "subject", type: "text" },
            ].map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="text-eyebrow">{f.label}</label>
                <input
                  id={f.id}
                  type={f.type}
                  className="mt-3 w-full border-b border-line bg-transparent py-3 text-lg outline-none focus:border-ink"
                  placeholder={f.id === "name" ? "Your name" : f.id === "email" ? "you@example.com" : "What can we help with?"}
                />
              </div>
            ))}
            <div>
              <label htmlFor="msg" className="text-eyebrow">Message</label>
              <textarea
                id="msg"
                rows={5}
                className="mt-3 w-full resize-none border-b border-line bg-transparent py-3 text-lg outline-none focus:border-ink"
                placeholder="Tell us about your project"
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center gap-3 border-b border-ink pb-1 text-sm uppercase tracking-[0.2em]"
            >
              {sent ? "Sent —" : "Send message"}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </form>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
