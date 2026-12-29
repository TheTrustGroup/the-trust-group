"use client";

import * as React from "react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import { postContactJson, ContactApiError } from "@/lib/contact-api-client";
import { isTurnstileWidgetEnabled, TurnstileWidget } from "@/components/contact/turnstile-widget";

interface BriefingFormData {
  name: string;
  workEmail: string;
  organization: string;
  projectOverview: string;
  requiresNda: boolean;
}

const initialFormState: BriefingFormData = {
  name: "",
  workEmail: "",
  organization: "",
  projectOverview: "",
  requiresNda: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldKey = "name" | "workEmail" | "organization" | "projectOverview";

function validate(d: BriefingFormData): Partial<Record<FieldKey, string>> {
  const e: Partial<Record<FieldKey, string>> = {};
  if (!d.name.trim()) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(d.workEmail.trim())) e.workEmail = "Please enter a valid work email.";
  if (!d.organization.trim()) e.organization = "Please enter your organization.";
  if (d.projectOverview.trim().length < 20)
    e.projectOverview = "Please add a sentence or two (at least 20 characters).";
  return e;
}

const inputClass =
  "w-full bg-white border border-[var(--ttg-border)] text-[var(--ttg-navy)] font-sans text-base py-3.5 px-4 outline-none transition-colors focus:border-[var(--ttg-navy)] focus:ring-1 focus:ring-[var(--ttg-navy)] placeholder:text-[var(--ttg-muted-lt)] rounded-none aria-[invalid=true]:border-[#9b2c2c]";
const labelClass =
  "block ttg-mono text-[12px] text-[var(--ttg-muted)] tracking-[0.12em] uppercase mb-2";
const errorClass = "mt-2 text-[13px] leading-[1.5] text-[#9b2c2c]";

/** Stagger for the CSS-only `.ttg-reveal` entrance (see globals.css). */
const revealAt = (seconds: number): React.CSSProperties => ({
  animationDelay: `${seconds}s`,
});

export function PrivateBriefingContent() {
  const { showToast } = useToast();
  const [formData, setFormData] = React.useState<BriefingFormData>(initialFormState);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [turnstileToken, setTurnstileToken] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<Partial<Record<FieldKey, string>>>({});
  const successRef = React.useRef<HTMLHeadingElement>(null);

  const updateField = <K extends keyof BriefingFormData>(
    key: K,
    value: BriefingFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  React.useEffect(() => {
    if (showSuccess) successRef.current?.focus();
  }, [showSuccess]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(formData);
    setErrors(found);
    const first = (Object.keys(found) as FieldKey[])[0];
    if (first) {
      document.getElementById(`briefing-${first}`)?.focus();
      return;
    }
    if (isTurnstileWidgetEnabled() && !turnstileToken) {
      showToast({
        type: "error",
        title: "Verification required",
        message: "Please complete the security check before sending.",
      });
      return;
    }
    setIsSubmitting(true);

    try {
      await postContactJson("/api/briefing", {
        name: formData.name,
        workEmail: formData.workEmail,
        organization: formData.organization,
        projectOverview: formData.projectOverview,
        requiresNda: formData.requiresNda,
        turnstileToken: turnstileToken ?? undefined,
      });

      // GA4 recommended event. Mark "generate_lead" as a key event in GA4 Admin.
      window.gtag?.("event", "generate_lead", {
        form_name: "private_briefing",
        nda_requested: formData.requiresNda ? "yes" : "no",
      });
      setShowSuccess(true);
    } catch (error) {
      const message =
        error instanceof ContactApiError
          ? error.message
          : "Please try again or email info@thetrustgroupsolutions.com.";
      showToast({
        type: "error",
        title: "Your request was not sent",
        message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-80px)] lg:min-h-screen ttg-section bg-[var(--ttg-bg)]"
      style={{ marginTop: 0 }}
    >
      {/* Left panel */}
      <aside
        className="relative flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--ttg-border)] bg-[var(--ttg-bg-white)] overflow-hidden pt-24 lg:pt-40 pb-16 lg:pb-20 px-6 lg:px-16"
        style={{ minHeight: "50vh" }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage: `linear-gradient(rgba(26,31,46,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(26,31,46,0.04) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 80% 80% at 50% 100%, black 20%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 50% 100%, black 20%, transparent 70%)",
          }}
        />
        <div className="relative z-10">
          <p
            className="ttg-reveal ttg-mono text-[12px] text-[var(--ttg-navy)] tracking-[0.18em] uppercase flex items-center gap-3 mb-8"
            style={revealAt(0.1)}
          >
            <span
              className="w-6 h-px shrink-0"
              style={{ background: "var(--ttg-navy)" }}
            />
            Private Briefing
          </p>
          <h1
            className="ttg-reveal ttg-serif text-4xl lg:text-[clamp(2.25rem,3.5vw,3.25rem)] leading-[1.05] tracking-[-0.02em] mb-7"
            style={revealAt(0.25)}
          >
            Let&apos;s discuss
            <br />
            what you&apos;re
            <br />
            <em className="italic text-[var(--ttg-navy)]">building.</em>
          </h1>
          <p
            className="ttg-reveal text-[15px] text-[var(--ttg-muted)] leading-[1.75] max-w-[380px] mb-14"
            style={revealAt(0.4)}
          >
            A private briefing is a confidential, no-obligation conversation about
            your project. We&apos;ll discuss your requirements, constraints, and
            objectives, and tell you honestly whether we&apos;re the right fit.
          </p>
          <a
            href="#form-panel"
            className="lg:hidden -mt-8 mb-14 inline-block ttg-btn-pill ttg-mono text-xs tracking-[0.1em] uppercase py-4 px-8"
          >
            Go to the form ↓
          </a>
          <div className="ttg-reveal flex flex-col gap-5" style={revealAt(0.55)}>
            <p className="ttg-mono text-[12px] text-[var(--ttg-muted)] tracking-[0.14em] uppercase">
              What to expect
            </p>
            {[
              {
                num: "01",
                strong: "Response within 24 hours.",
                rest: "We'll reply to confirm receipt and schedule a time.",
              },
              {
                num: "02",
                strong: "A 45-minute discovery call.",
                rest: "We'll ask the right questions about your system, your timeline, and your constraints.",
              },
              {
                num: "03",
                strong: "A detailed proposal within 5 business days.",
                rest: "Approach, timeline, resource allocation, and fixed or milestone-based pricing.",
              },
              {
                num: "04",
                strong: "Full NDA available.",
                rest: "For sensitive or proprietary projects, we operate under NDA from the first conversation.",
              },
            ].map((item) => (
              <div key={item.num} className="flex gap-4">
                <span className="ttg-mono text-[12px] text-[var(--ttg-navy)] tracking-[0.1em] pt-0.5 shrink-0">
                  {item.num}
                </span>
                <span className="text-[13px] text-[var(--ttg-muted)] leading-[1.6]">
                  <strong className="text-[var(--ttg-navy)] font-semibold">
                    {item.strong}
                  </strong>{" "}
                  {item.rest}
                </span>
              </div>
            ))}
          </div>
        </div>
        <footer
          className="ttg-reveal relative z-10 flex flex-col gap-3 pt-10 border-t border-[var(--ttg-border)]"
          style={revealAt(0.7)}
          aria-label="Contact information"
        >
          <div className="flex gap-4 items-center">
            <span className="ttg-mono text-[12px] text-[var(--ttg-muted)] tracking-[0.1em] uppercase w-[60px] shrink-0">
              Email
            </span>
            <a
              href="mailto:info@thetrustgroupsolutions.com"
              className="text-[13px] text-[var(--ttg-muted)] no-underline hover:text-[var(--ttg-navy)]"
            >
              info@thetrustgroupsolutions.com
            </a>
          </div>
          <div className="flex gap-4 items-center">
            <span className="ttg-mono text-[12px] text-[var(--ttg-muted)] tracking-[0.1em] uppercase w-[60px] shrink-0">
              Phone
            </span>
            <a
              href="tel:+233575895601"
              className="text-[13px] text-[var(--ttg-muted)] no-underline hover:text-[var(--ttg-navy)]"
            >
              +233 57 589 5601
            </a>
          </div>
          <div className="flex gap-4 items-center">
            <span className="ttg-mono text-[12px] text-[var(--ttg-muted)] tracking-[0.1em] uppercase w-[60px] shrink-0">
              Location
            </span>
            <span className="text-[13px] text-[var(--ttg-muted)]">
              Airport Residential Area, Accra, Ghana
            </span>
          </div>
          <div className="flex gap-4 items-center">
            <span className="ttg-mono text-[12px] text-[var(--ttg-muted)] tracking-[0.1em] uppercase w-[60px] shrink-0">
              Hours
            </span>
            <span className="text-[13px] text-[var(--ttg-muted)]">
              Mon–Fri 9am–6pm GMT · Sat 10am–2pm
            </span>
          </div>
        </footer>
      </aside>

      {/* Right panel — form or success */}
      <div className="flex flex-col justify-center pt-20 lg:pt-40 pb-20 lg:pb-20 px-6 lg:px-16 bg-[var(--ttg-bg)]">
        {showSuccess ? (
            <div
              key="success"
              role="status"
              className="ttg-reveal text-center py-20 px-10 flex flex-col items-center justify-center"
            >
              <div
                className="w-16 h-16 rounded-full border border-[var(--ttg-navy)] flex items-center justify-center text-2xl text-[var(--ttg-navy)] mb-8"
                aria-hidden
              >
                ✓
              </div>
              <h2
                ref={successRef}
                tabIndex={-1}
                className="ttg-serif text-3xl mb-4 outline-none"
              >
                Briefing request received.
              </h2>
              <p className="text-[15px] text-[var(--ttg-muted)] leading-[1.7] max-w-[380px]">
                We&apos;ll be in touch within 24 hours to confirm and schedule your
                discovery call. We look forward to
                learning about your project.
              </p>
            </div>
          ) : (
            <div key="form" id="form-panel" className="ttg-reveal scroll-mt-24" style={revealAt(0.3)}>
              <h2 className="ttg-serif text-3xl mb-2">
                Tell us about your project.
              </h2>
              <p className="text-[13px] text-[var(--ttg-muted)] mb-12 leading-[1.6]">
                Four short fields. Everything you send is treated as
                confidential.
              </p>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-0"
                noValidate
                aria-label="Private briefing request"
              >
                <div className="mb-6">
                  <label htmlFor="briefing-name" className={labelClass}>
                    Name <span className="text-[var(--ttg-navy)]" aria-hidden>*</span>
                  </label>
                  <input
                    id="briefing-name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "briefing-name-error" : undefined}
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className={inputClass}
                  />
                  {errors.name && (
                    <p id="briefing-name-error" className={errorClass}>
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="mb-6">
                  <label htmlFor="briefing-workEmail" className={labelClass}>
                    Work email <span className="text-[var(--ttg-navy)]" aria-hidden>*</span>
                  </label>
                  <input
                    id="briefing-workEmail"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@organization.com"
                    required
                    aria-required="true"
                    aria-invalid={errors.workEmail ? true : undefined}
                    aria-describedby={errors.workEmail ? "briefing-workEmail-error" : undefined}
                    value={formData.workEmail}
                    onChange={(e) => updateField("workEmail", e.target.value)}
                    className={inputClass}
                  />
                  {errors.workEmail && (
                    <p id="briefing-workEmail-error" className={errorClass}>
                      {errors.workEmail}
                    </p>
                  )}
                </div>
                <div className="mb-6">
                  <label htmlFor="briefing-organization" className={labelClass}>
                    Organization <span className="text-[var(--ttg-navy)]" aria-hidden>*</span>
                  </label>
                  <input
                    id="briefing-organization"
                    type="text"
                    autoComplete="organization"
                    required
                    aria-required="true"
                    aria-invalid={errors.organization ? true : undefined}
                    aria-describedby={errors.organization ? "briefing-organization-error" : undefined}
                    value={formData.organization}
                    onChange={(e) => updateField("organization", e.target.value)}
                    className={inputClass}
                  />
                  {errors.organization && (
                    <p id="briefing-organization-error" className={errorClass}>
                      {errors.organization}
                    </p>
                  )}
                </div>
                <div className="mb-6">
                  <label htmlFor="briefing-projectOverview" className={labelClass}>
                    What are you building? <span className="text-[var(--ttg-navy)]" aria-hidden>*</span>
                  </label>
                  <textarea
                    id="briefing-projectOverview"
                    placeholder="The system, the problem it solves and your timeline. A few sentences is enough."
                    required
                    aria-required="true"
                    aria-invalid={errors.projectOverview ? true : undefined}
                    aria-describedby={errors.projectOverview ? "briefing-projectOverview-error" : undefined}
                    rows={5}
                    value={formData.projectOverview}
                    onChange={(e) => updateField("projectOverview", e.target.value)}
                    className={`${inputClass} resize-y min-h-[120px] leading-[1.6]`}
                  />
                  {errors.projectOverview && (
                    <p id="briefing-projectOverview-error" className={errorClass}>
                      {errors.projectOverview}
                    </p>
                  )}
                </div>
                <div className="flex gap-3.5 items-start mb-6">
                  <input
                    id="briefing-nda"
                    type="checkbox"
                    checked={formData.requiresNda}
                    onChange={(e) => updateField("requiresNda", e.target.checked)}
                    className="mt-1 h-[18px] w-[18px] shrink-0 cursor-pointer accent-[var(--ttg-navy)]"
                  />
                  <label
                    htmlFor="briefing-nda"
                    className="text-[13px] text-[var(--ttg-muted)] leading-[1.6] cursor-pointer"
                  >
                    <strong className="text-[var(--ttg-navy)] font-semibold">
                      I need an NDA before we talk.
                    </strong>{" "}
                    We will send a mutual NDA before the first call.
                  </label>
                </div>
                {isTurnstileWidgetEnabled() && (
                  <div className="mb-6">
                    <TurnstileWidget onToken={setTurnstileToken} />
                  </div>
                )}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="ttg-btn-pill ttg-mono text-xs tracking-[0.1em] uppercase py-4 px-10 cursor-pointer transition-all duration-300 disabled:opacity-60"
                  >
                    {isSubmitting ? "Sending…" : "Send briefing request →"}
                  </button>
                  <p className="ttg-mono text-[12px] text-[var(--ttg-muted)] tracking-[0.08em] sm:max-w-[200px] sm:text-right leading-[1.5]">
                    We reply within 24 hours.
                  </p>
                </div>
                <p className="mt-6 text-[12px] text-[var(--ttg-muted)] leading-[1.6]">
                  We use these details only to reply to you. See our{" "}
                  <Link
                    href="/privacy"
                    className="text-[var(--ttg-navy)] underline hover:no-underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            </div>
          )}
      </div>
    </div>
  );
}
