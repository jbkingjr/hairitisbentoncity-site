type PageIntroProps = {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
};

export function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <header className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">
        {eyebrow}
      </p>
      <h1 className="mt-3 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      {children ? (
        <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
          {children}
        </div>
      ) : null}
    </header>
  );
}
