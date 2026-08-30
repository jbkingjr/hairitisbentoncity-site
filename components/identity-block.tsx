import Image from "next/image";
import { HomepageContact } from "@/components/contact-info";

export function IdentityBlock() {
  return (
    <section
      aria-label="Salon information"
      className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 sm:py-14"
    >
      <h1 className="sr-only">Hair It Is Salon</h1>
      <Image
        src="/brand/hair-it-is-logo-transparent.png"
        alt="Hair It Is"
        width={1774}
        height={887}
        className="mx-auto h-auto w-56 sm:w-64"
      />
      <HomepageContact />
    </section>
  );
}
