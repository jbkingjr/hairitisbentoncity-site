const sizeClass = {
  header: "h-11 w-auto sm:h-12",
  identity: "h-auto w-56 sm:w-64",
  footer: "h-11 w-auto sm:h-12",
} as const;

type BrandLogoProps = {
  variant: keyof typeof sizeClass;
  alt?: string;
  priority?: boolean;
};

export function BrandLogo({
  variant,
  alt = "Hair It Is",
  priority = false,
}: BrandLogoProps) {
  return (
    <picture
      className={`inline-block leading-none${variant === "identity" ? " mx-auto" : ""}`}
    >
      <source
        media="(prefers-color-scheme: dark)"
        srcSet="/brand/hair-it-is-logo-transparent-on-dark.png"
      />
      <img
        src="/brand/hair-it-is-logo-transparent.png"
        alt={alt}
        width={2172}
        height={724}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={`${sizeClass[variant]} block max-w-full`}
      />
    </picture>
  );
}
