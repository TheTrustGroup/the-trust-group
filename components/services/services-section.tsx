import Link from "next/link";
import { TTGSectionHeading } from "@/components/ttg/section-heading";
import { services } from "@/lib/cms-client";
import type { Service } from "@/data/types";

interface ServicesSectionProps {
  servicesToShow?: Service[];
  maxItems?: number;
  /** Use 4 columns on large screens when the grid has a multiple of four. */
  lgColumns?: 3 | 4;
  /** Adds a closing "Private briefing" tile after the service cards. */
  showBriefingTile?: boolean;
  /** Render the title as the page h1 (Capabilities page) or a section h2. */
  headingLevel?: "h1" | "h2";
  title?: string;
  description?: string;
}

function capabilityLabel(service: Service): string | null {
  switch (service.capabilityLabel) {
    case "strategic":
      return "Strategic";
    case "emerging":
      return "Emerging";
    case undefined:
      return service.featured ? "Strategic" : null;
    default: {
      const exhaustive: never = service.capabilityLabel;
      return exhaustive;
    }
  }
}

/** Capabilities delivered by a division link to the division, not the generic service page. */
const DIVISION_CAPABILITIES: Record<string, { href: string; label: string }> = {
  "robotics-edge-ai": { href: "/trust-dynamics", label: "Trust Dynamics" },
};

function pickServices(servicesToShow: Service[] | undefined, maxItems: number): Service[] {
  if (servicesToShow?.length) return servicesToShow.slice(0, maxItems);
  const featured = services.filter((s) => s.featured);
  const rest = services.filter((s) => !s.featured);
  return [...featured, ...rest].slice(0, maxItems);
}

function ServiceCard({
  service,
  headingLevel,
}: {
  service: Service;
  headingLevel: "h2" | "h3";
}) {
  const division = DIVISION_CAPABILITIES[service.id];
  const label = division?.label ?? capabilityLabel(service);
  const href = division?.href ?? service.href ?? `/services/${service.id}`;
  const Heading = headingLevel;

  return (
    <Link
      href={href}
      className="ttg-cell flex flex-col p-8 md:p-10 no-underline"
      aria-label={`${service.title}: view capability`}
    >
      <div className="mb-8 flex flex-col items-start gap-4">
        {/* Label row always takes the same height so titles line up across a row. */}
        {!label && (
          <span aria-hidden className="invisible border px-2.5 py-1 text-[12px] uppercase tracking-[0.1em]">
            &nbsp;
          </span>
        )}
        {label && (
          <span
            className="border px-2.5 py-1 text-[12px] uppercase tracking-[0.1em]"
            style={{
              fontFamily: "var(--ttg-font-sans)",
              color: "var(--ttg-muted)",
              borderColor: "var(--ttg-border)",
            }}
          >
            {label}
          </span>
        )}
        <Heading
          className="ttg-serif text-[26px] leading-[1.1]"
          style={{ color: "var(--ttg-navy)" }}
        >
          {service.title}
        </Heading>
      </div>

      <p className="ttg-body mb-8">{service.description}</p>

      {service.features.length > 0 && (
        <ul className="m-0 flex-1 list-none border-t border-[var(--ttg-border)] p-0 pt-6">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="ttg-body py-1.5 text-[13px]"
              style={{ color: "var(--ttg-navy)" }}
            >
              {feature}
            </li>
          ))}
        </ul>
      )}

      <span className="ttg-text-link mt-10">
        View capability <span aria-hidden>→</span>
      </span>
    </Link>
  );
}

export function ServicesSection({
  servicesToShow,
  maxItems = 3,
  lgColumns = 3,
  showBriefingTile = false,
  headingLevel = "h2",
  title = "Solutions",
  description = "What we build.",
}: ServicesSectionProps = {}) {
  const displayed = pickServices(servicesToShow, maxItems);

  return (
    <section
      id="services"
      className="ttg-section border-t border-[var(--ttg-border)] py-20 md:py-[120px] px-6 lg:px-16"
      style={{ background: "var(--ttg-bg)" }}
      aria-labelledby="services-heading"
    >
      <TTGSectionHeading
        id="services-heading"
        as={headingLevel}
        title={title}
        description={description}
      />

      <div
        className={`ttg-cells grid-cols-1 sm:grid-cols-2 ${
          lgColumns === 4 ? "lg:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {displayed.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            headingLevel={headingLevel === "h1" ? "h2" : "h3"}
          />
        ))}
        {showBriefingTile && (
          <Link
            href="/contact"
            className="ttg-cell flex flex-col justify-between p-8 md:p-10 no-underline"
            style={{ background: "var(--ttg-navy)" }}
          >
            <div>
              <p
                className="mb-6 text-[12px] uppercase tracking-[0.18em]"
                style={{ fontFamily: "var(--ttg-font-sans)", color: "#c8a96e" }}
              >
                Private briefing
              </p>
              <p className="ttg-serif text-[26px] leading-[1.15]" style={{ color: "#ffffff" }}>
                Not sure where your project fits?
              </p>
              <p
                className="mt-5 text-[14px] leading-[1.7]"
                style={{ fontFamily: "var(--ttg-font-sans)", color: "rgba(255,255,255,0.7)" }}
              >
                Tell us what you&apos;re building. We&apos;ll tell you honestly
                whether we&apos;re the right fit. NDA available from the first
                conversation.
              </p>
            </div>
            <span
              className="mt-10 text-[12px] uppercase tracking-[0.1em]"
              style={{ fontFamily: "var(--ttg-font-sans)", color: "#c8a96e" }}
            >
              Request a Private Briefing <span aria-hidden>→</span>
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
