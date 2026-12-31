import { CLINIC } from "../data";

function LegalShell({
  title,
  onBack,
  children,
}: {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background px-5 py-16 text-foreground sm:px-8 lg:px-[60px] lg:py-24">
      <article className="mx-auto max-w-3xl">
        <button
          onClick={onBack}
          className="text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          ← Back to {CLINIC.name}
        </button>
        <h1 className="mt-10 text-5xl font-medium tracking-[-.04em] sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 text-sm text-muted-foreground">
          Last updated: July 30, 2026
        </p>
        <div className="mt-12 space-y-10 leading-relaxed text-muted-foreground">
          {children}
        </div>
      </article>
    </main>
  );
}

function Section({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="!text-2xl !leading-tight text-foreground">{heading}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function PrivacyPolicy({ onBack }: { onBack: () => void }) {
  return (
    <LegalShell title="Privacy Policy" onBack={onBack}>
      <Section heading="Information we collect">
        <p>
          When you request an appointment or contact the clinic, we may collect
          your name, email address, phone number, requested specialty,
          preferred appointment date, and the message you provide. We also
          receive basic technical information needed to operate and secure
          this website.
        </p>
      </Section>
      <Section heading="How we use information">
        <p>
          We use this information to respond to questions, contact you about
          appointment requests, coordinate clinic services, maintain our
          records, and protect the website from misuse. We do not sell
          personal information or use form submissions for unrelated
          advertising.
        </p>
      </Section>
      <Section heading="Storage and retention">
        <p>
          Form submissions are sent through the clinic’s automation service to
          a Google Sheet used for booking records and may be emailed to
          authorized clinic staff. Access to these records is limited to
          authorized administrators. We retain information only as long as
          reasonably necessary for care coordination, business records,
          security, and applicable legal obligations, then delete or anonymize
          it.
        </p>
      </Section>
      <Section heading="Your choices">
        <p>
          You may ask to access, correct, or delete personal information you
          submitted, subject to legal and recordkeeping requirements. To make
          a privacy request, email{" "}
          <a
            className="font-semibold text-foreground underline"
            href={`mailto:${CLINIC.email}`}
          >
            {CLINIC.email}
          </a>{" "}
          or call{" "}
          <a
            className="font-semibold text-foreground underline"
            href={CLINIC.phoneHref}
          >
            {CLINIC.phoneDisplay}
          </a>
          .
        </p>
      </Section>
    </LegalShell>
  );
}

export function AccessibilityStatement({ onBack }: { onBack: () => void }) {
  return (
    <LegalShell title="Accessibility Statement" onBack={onBack}>
      <Section heading="Our commitment">
        <p>
          {CLINIC.name} is committed to providing a website that is accessible
          to people of all abilities. We aim to conform to the Web Content
          Accessibility Guidelines (WCAG) 2.1 Level AA and continually work to
          improve the usability of our digital services.
        </p>
      </Section>
      <Section heading="Accessibility measures">
        <p>
          We work to support keyboard navigation, readable color contrast,
          clear heading structure, adaptable layouts, understandable forms,
          and compatibility with commonly used assistive technologies.
          Accessibility is considered as content and features are updated.
        </p>
      </Section>
      <Section heading="Report a barrier">
        <p>
          If you experience an accessibility barrier or need information in
          another format, please tell us what page or feature caused
          difficulty and which assistive technology or browser you were using,
          if applicable. We will make reasonable efforts to respond and
          provide an accessible alternative.
        </p>
      </Section>
      <Section heading="Contact us">
        <p>
          Email accessibility feedback to{" "}
          <a
            className="font-semibold text-foreground underline"
            href={`mailto:${CLINIC.email}`}
          >
            {CLINIC.email}
          </a>{" "}
          or call{" "}
          <a
            className="font-semibold text-foreground underline"
            href={CLINIC.phoneHref}
          >
            {CLINIC.phoneDisplay}
          </a>
          .
        </p>
      </Section>
    </LegalShell>
  );
}
