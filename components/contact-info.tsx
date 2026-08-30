import { salon } from "@/lib/site";

type ContactColumnsFrom = "md" | "lg";

type ContactInfoFrameProps = {
  children: React.ReactNode;
  className?: string;
  columnsFrom?: ContactColumnsFrom;
  wide?: boolean;
};

export function ContactInfoFrame({
  children,
  className,
  columnsFrom = "md",
  wide = false,
}: ContactInfoFrameProps) {
  const gridClass =
    columnsFrom === "lg"
      ? "grid grid-cols-1 divide-y divide-border lg:grid-cols-3 lg:divide-x lg:divide-y-0"
      : "grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0";

  return (
    <div
      className={`mx-auto w-full ${wide ? "max-w-5xl" : "max-w-3xl"} ${className ?? ""}`.trim()}
    >
      <div className={gridClass}>{children}</div>
    </div>
  );
}

type ContactInfoColumnProps = {
  eyebrow: string;
  children: React.ReactNode;
  columnsFrom?: ContactColumnsFrom;
};

export function ContactInfoColumn({
  eyebrow,
  children,
  columnsFrom = "md",
}: ContactInfoColumnProps) {
  const columnClass =
    columnsFrom === "lg"
      ? "px-4 py-6 text-center lg:px-5 lg:py-0"
      : "px-4 py-6 text-center md:px-6 md:py-0";

  return (
    <div className={columnClass}>
      <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
        {eyebrow}
      </p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export function SalonPhoneLink() {
  return (
    <a
      href={salon.phoneHref}
      className="text-lg font-medium text-primary transition-colors hover:text-primary-hover"
    >
      {salon.phoneDisplay}
    </a>
  );
}

export function SalonEmailLink() {
  return (
    <div>
      <a
        href={salon.email.href}
        className="inline-block max-w-full py-0.5 text-base font-medium break-all text-primary transition-colors hover:text-primary-hover md:whitespace-nowrap md:break-normal"
      >
        {salon.email.display}
      </a>
      {salon.email.provisional ? (
        <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
          Awaiting salon confirmation.
        </p>
      ) : null}
    </div>
  );
}

export function SalonAddressLink() {
  return (
    <a
      href={salon.mapsHref}
      target="_blank"
      rel="noopener noreferrer"
      className="text-base leading-7 text-foreground transition-colors hover:text-primary"
    >
      {salon.addressLines[0]}
      <br />
      {salon.addressLines[1]}
    </a>
  );
}

export function SalonHoursList() {
  return (
    <dl className="space-y-3 text-sm">
      {salon.hours.map((row) => (
        <div key={row.days}>
          <dt className="font-medium text-foreground">{row.days}</dt>
          <dd className="mt-0.5 text-muted-foreground">{row.time}</dd>
        </div>
      ))}
    </dl>
  );
}

export function HomepageContact() {
  return (
    <ContactInfoFrame className="mt-8">
      <ContactInfoColumn eyebrow="Phone">
        <SalonPhoneLink />
      </ContactInfoColumn>
      <ContactInfoColumn eyebrow="Address">
        <SalonAddressLink />
      </ContactInfoColumn>
      <ContactInfoColumn eyebrow="Hours">
        <SalonHoursList />
      </ContactInfoColumn>
    </ContactInfoFrame>
  );
}

function ContactPageGroup({
  eyebrow,
  children,
  className,
  rule,
}: {
  eyebrow: string;
  children: React.ReactNode;
  className?: string;
  rule?: React.ReactNode;
}) {
  return (
    <div className={`px-2 text-center ${className ?? ""}`.trim()}>
      {rule}
      <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
        {eyebrow}
      </p>
      <div className="mt-2.5 sm:mt-3">{children}</div>
    </div>
  );
}

function ShortRule({ className }: { className?: string }) {
  return (
    <div
      className={`mx-auto h-px w-12 bg-border ${className ?? ""}`.trim()}
      aria-hidden="true"
    />
  );
}

export function ContactPageDetails() {
  return (
    <div className="mx-auto mt-10 w-full max-w-5xl">
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-0">
        <ContactPageGroup eyebrow="Contact" className="py-1 md:px-2 md:py-0 lg:px-4">
          <div className="space-y-2.5">
            <p className="py-0.5">
              <SalonPhoneLink />
            </p>
            <SalonEmailLink />
          </div>
        </ContactPageGroup>

        <ContactPageGroup
          eyebrow="Address"
          className="py-1 md:border-l md:border-border md:px-3 md:py-0 lg:px-5"
          rule={<ShortRule className="mb-3 md:hidden" />}
        >
          <SalonAddressLink />
        </ContactPageGroup>

        <ContactPageGroup
          eyebrow="Hours"
          className="py-1 md:border-l md:border-border md:px-3 md:py-0 lg:px-5"
          rule={<ShortRule className="mb-3 md:hidden" />}
        >
          <SalonHoursList />
        </ContactPageGroup>
      </div>
    </div>
  );
}
