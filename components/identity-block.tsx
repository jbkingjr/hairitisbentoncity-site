import { BrandLogo } from "@/components/brand-logo";
import { HomepageContact } from "@/components/contact-info";

export function IdentityBlock() {
  return (
    <section
      aria-label="Salon information"
      className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 sm:py-14"
    >
      <h1 className="sr-only">Hair It Is Salon</h1>
      <BrandLogo variant="identity" />
      <HomepageContact />
    </section>
  );
}
