import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  HeartPulse,
  MapPin,
  Phone,
  Plus,
  Sparkles,
} from "lucide-react";
import { isBookingFormConfigured, submitBooking } from "../booking";
import { CLINIC, CONTACT_IMAGE, FAQS, SERVICES } from "../data";
import { useIsDesktop } from "./Sections";

/* ---------------- Appointment form ---------------- */

function AppointmentForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "Primary Care",
    preferred_date: "",
    preferred_time: "",
  });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      const booking = await submitBooking({ ...form });
      setReference(booking.id);
      setDone(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or call the clinic."
      );
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-[24px] bg-provider-panel p-8 text-center sm:p-10">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
        <h3 className="mt-5 text-3xl font-semibold">Request received.</h3>
        <p className="mt-3 text-muted-foreground">
          Our care team will call you within one business day.
        </p>
        {reference && (
          <p className="mt-4 text-sm text-muted-foreground">
            Reference:{" "}
            <span className="font-semibold text-foreground">
              {reference.slice(0, 8).toUpperCase()}
            </span>
          </p>
        )}
        <p className="mt-3 text-sm text-muted-foreground">
          If you provided an email address, a confirmation and 24-hour/1-hour
          reminders will be sent to you.
        </p>
      </div>
    );
  }

  const inputClass =
    "rounded-none border-0 border-b border-primary/40 bg-transparent px-0 py-4 outline-none transition-colors focus:border-primary focus:ring-0";

  return (
    <div className="rounded-[24px] bg-provider-panel p-7 sm:p-10">
      <p className="text-sm font-semibold">A calmer first step</p>
      <h3 className="mt-4 text-3xl font-medium tracking-[-.03em] sm:text-4xl">
        Request an appointment
      </h3>

      {!isBookingFormConfigured() && (
        <p className="mt-6 rounded-2xl bg-accent p-4 text-sm text-accent-foreground">
          Online booking is being connected. You can still call us at{" "}
          <a className="font-semibold underline" href={CLINIC.phoneHref}>
            {CLINIC.phoneDisplay}
          </a>{" "}
          or email{" "}
          <a className="font-semibold underline" href={`mailto:${CLINIC.email}`}>
            {CLINIC.email}
          </a>
          .
        </p>
      )}

      <form onSubmit={submit} className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        <input
          required
          aria-label="Full name"
          placeholder="Full name"
          className={inputClass}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          required
          aria-label="Phone number"
          type="tel"
          placeholder="Phone number"
          className={inputClass}
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <input
          aria-label="Email"
          type="email"
          placeholder="Email (optional)"
          className={inputClass}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <select
          aria-label="Specialty"
          className={inputClass}
          value={form.specialty}
          onChange={(e) => setForm({ ...form, specialty: e.target.value })}
        >
          <option>Primary Care</option>
          {SERVICES.filter((s) => s.title !== "Primary Care").map((s) => (
            <option key={s.id}>{s.title}</option>
          ))}
        </select>
        <input
          required
          aria-label="Preferred date"
          type="date"
          className={`${inputClass} sm:col-span-2`}
          value={form.preferred_date}
          onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
        />
        <input
          required
          aria-label="Preferred appointment time"
          type="time"
          className={`${inputClass} sm:col-span-2`}
          value={form.preferred_time}
          onChange={(e) => setForm({ ...form, preferred_time: e.target.value })}
        />
        <p className="text-xs text-muted-foreground sm:col-span-2">
          The appointment time is interpreted in your device&apos;s time zone.
        </p>
        {error && (
          <p
            role="alert"
            className="rounded-2xl bg-destructive/10 p-4 text-sm text-destructive sm:col-span-2"
          >
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={sending}
          className="mt-4 rounded-full bg-primary p-4 font-bold text-primary-foreground transition hover:scale-[1.02] disabled:opacity-60 sm:col-span-2"
        >
          {sending ? "Sending…" : "Request my visit"}
        </button>
      </form>
    </div>
  );
}

/* ---------------- Contact info ---------------- */

function ContactInfo() {
  return (
    <div className="grid gap-10 md:grid-cols-3 md:gap-4">
      <div className="pt-8">
        <h3 className="font-medium">Visit us</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {CLINIC.addressLines[0]},
          <br />
          {CLINIC.addressLines[1]}
        </p>
      </div>
      <div className="pt-8">
        <h3 className="font-medium">Email us</h3>
        <a
          href={`mailto:${CLINIC.email}`}
          className="mt-3 block text-muted-foreground"
        >
          {CLINIC.email}
        </a>
      </div>
      <div className="pt-8">
        <h3 className="font-medium">Call us</h3>
        <a
          href={CLINIC.phoneHref}
          className="mt-3 block text-muted-foreground"
        >
          {CLINIC.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

export function Contact() {
  const isDesktop = useIsDesktop();
  return (
    <section
      id="contact"
      className="bg-background px-5 py-24 sm:px-8 lg:px-[60px] lg:py-32"
    >
      <div className="mx-auto max-w-7xl lg:max-w-none">
        <p className="text-sm font-semibold">Get in touch</p>
        <div className="mt-5 grid gap-6 md:grid-cols-3 md:items-start md:gap-4">
          <h2 className="max-w-4xl text-5xl font-medium tracking-[-.04em] sm:text-6xl md:col-span-2 lg:text-7xl">
            Contact us.
          </h2>
          <p className="section-subtitle leading-snug text-muted-foreground md:pt-1">
            No account needed. We’ll confirm your visit by phone, quickly and
            with care.
          </p>
        </div>

        <div className="mt-16">
          <ContactInfo />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.25 }}
            className="mt-16 grid overflow-hidden rounded-[28px] lg:grid-cols-2"
          >
            <div className="relative z-20 min-h-[420px] lg:min-h-[560px]">
              <img
                src={CONTACT_IMAGE}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <motion.div
              variants={{
                hidden: isDesktop
                  ? { opacity: 0, x: "-100%", y: "0%" }
                  : { opacity: 0, x: "0%", y: "-100%" },
                visible: {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="relative z-10 [&>div]:h-full [&>div]:rounded-none"
            >
              <AppointmentForm />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

export function Faq() {
  return (
    <section
      id="faq"
      className="bg-background px-5 py-24 sm:px-8 lg:px-[60px] lg:py-32"
    >
      <div className="grid w-full gap-12 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <p className="text-sm font-semibold">FAQ</p>
          <h2 className="mt-5 font-medium tracking-[-.04em]">
            Good questions deserve clear answers.
          </h2>
          <p className="section-subtitle mt-6 leading-relaxed text-muted-foreground">
            Need more help? Call{" "}
            <a
              className="font-semibold text-foreground"
              href={CLINIC.phoneHref}
            >
              {CLINIC.phoneDisplay}
            </a>
            .
          </p>
        </div>

        <div className="border-b border-foreground/20 lg:mt-14">
          {FAQS.map((faq) => (
            <details
              key={faq.id}
              className="group border-t border-foreground/20 py-7"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-medium">
                <span>{faq.question}</span>
                <Plus
                  className="h-6 w-6 shrink-0 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pt-5 leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */

export function Footer({
  onNavigate,
}: {
  onNavigate: (path: string) => void;
}) {
  return (
    <footer className="bg-secondary px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <a
          href="#top"
          className="inline-flex items-center gap-4 text-primary"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-primary">
            <HeartPulse className="h-6 w-6" />
          </span>
          <span className="text-2xl font-semibold tracking-[-.03em] sm:text-3xl">
            {CLINIC.name}
          </span>
        </a>

        <div className="mt-10 grid gap-6 border-t border-foreground/20 pt-8 text-sm sm:flex sm:items-start sm:justify-between">
          <p className="flex items-start gap-3 leading-5">
            <MapPin className="mt-px h-5 w-5 shrink-0" />
            <span>
              {CLINIC.addressLines[0]}
              <br />
              {CLINIC.addressLines[1]}
            </span>
          </p>
          <p className="flex items-start gap-3 leading-5">
            <Clock className="mt-px h-5 w-5 shrink-0" />
            <span>
              {CLINIC.hours[0]}
              <br />
              {CLINIC.hours[1]}
            </span>
          </p>
          <a
            className="flex items-center gap-3 font-semibold leading-5"
            href={CLINIC.phoneHref}
          >
            <Phone className="h-5 w-5 shrink-0" />
            <span>{CLINIC.phoneDisplay}</span>
          </a>
          <nav className="flex flex-col gap-2">
            <button
              onClick={() => onNavigate("/privacy-policy")}
              className="text-left hover:underline"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onNavigate("/accessibility-statement")}
              className="text-left hover:underline"
            >
              Accessibility Statement
            </button>
            <button
              onClick={() => onNavigate("/dashboard")}
              className="text-left font-semibold hover:underline"
            >
              Staff dashboard
            </button>
          </nav>
          <p className="flex items-center gap-3 leading-5">
            <Sparkles className="h-5 w-5 shrink-0" />
            <span>Built on Base44</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
