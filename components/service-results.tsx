import { servicePageConfig } from "@/lib/services/config";
import { sharedPriceLabel } from "@/lib/services/format-price";
import type {
  CategoryGroup,
  PublicStylist,
  ServiceResult,
} from "@/lib/services/types";

type ServiceResultsProps = {
  groups: readonly CategoryGroup[];
  visibleCount: number;
  headingId: string;
  selectedStylistName: string | null;
  selectedServiceLabel: string | null;
  onClear: () => void;
};

function resultPrice(result: ServiceResult) {
  return sharedPriceLabel(result.offerings);
}

function visibleColumns() {
  return {
    showPrice: servicePageConfig.columns.price,
    showActive: servicePageConfig.columns.active,
    showDisplayOrder: servicePageConfig.columns.displayOrder,
  };
}

function CustomerNote({
  note,
  className = "mt-2",
}: {
  note: string | null;
  className?: string;
}) {
  if (!note) {
    return null;
  }

  return (
    <p
      className={`text-sm leading-6 whitespace-pre-line text-muted-foreground ${className}`}
    >
      {note}
    </p>
  );
}

function StylistPills({ stylists }: { stylists: readonly PublicStylist[] }) {
  return (
    <div className="min-w-0 max-w-full">
      <p className="sr-only">
        Offered by {stylists.map((stylist) => stylist.name).join(", ")}
      </p>
      <ul
        className="flex max-w-full flex-wrap gap-1.5 sm:justify-end"
        aria-hidden="true"
      >
        {stylists.map((stylist) => (
          <li key={stylist.id}>
            <span className="inline-flex max-w-full items-center rounded-sm border border-border bg-surface-muted px-2 py-0.5 text-xs leading-5 text-foreground">
              {stylist.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function categoryHeadingId(category: string) {
  return `${category.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-heading`;
}

function emptyMessage(
  selectedStylistName: string | null,
  selectedServiceLabel: string | null,
) {
  if (selectedStylistName && selectedServiceLabel) {
    return `${selectedStylistName} does not offer ${selectedServiceLabel}.`;
  }

  if (selectedStylistName) {
    return `No services found for ${selectedStylistName}.`;
  }

  if (selectedServiceLabel) {
    return `No stylists currently offer ${selectedServiceLabel}.`;
  }

  return "No services match those filters.";
}

function ServiceRow({ result }: { result: ServiceResult }) {
  const { showPrice, showActive, showDisplayOrder } = visibleColumns();

  return (
    <li>
      <div className="border-l-2 border-transparent px-5 py-4 transition-colors hover:border-primary hover:bg-surface-muted focus-within:border-primary focus-within:bg-surface-muted focus-within:outline-2 focus-within:outline-offset-[-2px] focus-within:outline-focus-ring motion-reduce:transition-none">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <p className="min-w-0 flex-1 text-sm font-medium break-words text-foreground sm:text-[0.95rem]">
            {result.service}
          </p>
          <StylistPills stylists={result.offeredBy} />
        </div>
        <CustomerNote note={result.customerNote} />
        {showPrice && resultPrice(result) ? (
          <p className="mt-2 text-sm text-muted-foreground">
            {resultPrice(result)}
          </p>
        ) : null}
        {showActive ? (
          <p className="mt-2 text-sm text-muted-foreground">
            {result.offerings.every((row) => row.active) ? "Yes" : "No"}
          </p>
        ) : null}
        {showDisplayOrder ? (
          <p className="mt-2 text-sm text-muted-foreground">
            {result.offerings[0]?.displayOrder ?? ""}
          </p>
        ) : null}
      </div>
    </li>
  );
}

function CategoryCard({ group }: { group: CategoryGroup }) {
  const headingId = categoryHeadingId(group.category);
  const count = group.services.length;

  return (
    <section
      aria-labelledby={headingId}
      className="min-w-0 overflow-hidden rounded-sm border border-border bg-surface"
    >
      <header className="border-b border-border bg-surface-muted px-5 py-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3
            id={headingId}
            className="min-w-0 font-serif text-xl tracking-tight break-words text-foreground sm:text-2xl"
          >
            {group.category}
          </h3>
          <p className="shrink-0 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            {count} {count === 1 ? "service" : "services"}
          </p>
        </div>
        <CustomerNote note={group.categoryNote} className="mt-2" />
      </header>
      <ul className="divide-y divide-border">
        {group.services.map((result) => (
          <ServiceRow key={result.key} result={result} />
        ))}
      </ul>
    </section>
  );
}

function EmptyState({
  selectedStylistName,
  selectedServiceLabel,
  onClear,
}: {
  selectedStylistName: string | null;
  selectedServiceLabel: string | null;
  onClear: () => void;
}) {
  return (
    <section className="max-w-xl overflow-hidden rounded-sm border border-border bg-surface">
      <header className="border-b border-border bg-surface-muted px-5 py-4">
        <h3 className="font-serif text-xl tracking-tight text-foreground sm:text-2xl">
          No matching services
        </h3>
      </header>
      <div className="px-5 py-6">
        <p className="text-sm leading-6 text-muted-foreground">
          {emptyMessage(selectedStylistName, selectedServiceLabel)}
        </p>
        <button
          type="button"
          className="mt-5 rounded-sm border border-border bg-background px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-primary hover:text-primary-hover motion-reduce:transition-none"
          onClick={onClear}
        >
          Clear filters
        </button>
      </div>
    </section>
  );
}

export function ServiceResults({
  groups,
  visibleCount,
  headingId,
  selectedStylistName,
  selectedServiceLabel,
  onClear,
}: ServiceResultsProps) {
  return (
    <div className="mt-8">
      <h2 id={headingId} className="sr-only">
        Service results
      </h2>

      {visibleCount === 0 ? (
        <EmptyState
          selectedStylistName={selectedStylistName}
          selectedServiceLabel={selectedServiceLabel}
          onClear={onClear}
        />
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          {groups.map((group) => (
            <CategoryCard key={group.category} group={group} />
          ))}
        </div>
      )}
    </div>
  );
}
