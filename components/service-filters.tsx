import { ALL_SERVICES, ALL_STYLISTS } from "@/lib/services/config";
import type { PublicStylist, ServiceOptionGroup } from "@/lib/services/types";

type ServiceFiltersProps = {
  stylistId: string;
  serviceId: string;
  stylistOptions: readonly PublicStylist[];
  serviceOptions: readonly ServiceOptionGroup[];
  filtersActive: boolean;
  resultsId: string;
  visibleCount: number;
  onStylistChange: (value: string) => void;
  onServiceChange: (value: string) => void;
  onClear: () => void;
};

const selectClassName =
  "mt-2 w-full rounded-sm border border-border bg-background px-3 py-2.5 text-sm text-foreground";

export function ServiceFilters({
  stylistId,
  serviceId,
  stylistOptions,
  serviceOptions,
  filtersActive,
  resultsId,
  visibleCount,
  onStylistChange,
  onServiceChange,
  onClear,
}: ServiceFiltersProps) {
  const countLabel =
    visibleCount === 0
      ? "No matches"
      : `${visibleCount} ${visibleCount === 1 ? "service" : "services"}`;

  return (
    <section className="overflow-hidden rounded-sm border border-border bg-surface">
      <div className="h-0.5 bg-primary" aria-hidden="true" />
      <div className="px-5 py-6 sm:px-6 sm:py-7">
        <h2 className="font-serif text-2xl tracking-tight text-foreground">
          Find your service
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Choose a stylist, a service, or both to explore what our team offers.
        </p>

        <form
          className="mt-6"
          aria-label="Filter services"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1">
              <label
                htmlFor="service-name-filter"
                className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase"
              >
                Service
              </label>
              <select
                id="service-name-filter"
                name="service"
                value={serviceId}
                aria-controls={resultsId}
                className={selectClassName}
                onChange={(event) => onServiceChange(event.target.value)}
              >
                <option value={ALL_SERVICES}>All Services</option>
                {serviceOptions.map((group) => (
                  <optgroup key={group.category} label={group.category}>
                    {group.options.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="min-w-0 flex-1">
              <label
                htmlFor="service-stylist-filter"
                className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase"
              >
                Stylist
              </label>
              <select
                id="service-stylist-filter"
                name="stylist"
                value={stylistId}
                aria-controls={resultsId}
                className={selectClassName}
                onChange={(event) => onStylistChange(event.target.value)}
              >
                <option value={ALL_STYLISTS}>All Stylists</option>
                {stylistOptions.map((stylist) => (
                  <option key={stylist.id} value={stylist.id}>
                    {stylist.name}
                  </option>
                ))}
              </select>
            </div>

            {filtersActive ? (
              <div className="sm:pb-0.5">
                <button
                  type="button"
                  className="text-sm font-medium text-primary underline-offset-4 transition-colors hover:text-primary-hover hover:underline motion-reduce:transition-none"
                  onClick={onClear}
                >
                  Clear filters
                </button>
              </div>
            ) : null}
          </div>

          <p
            aria-live="polite"
            aria-atomic="true"
            className="mt-5 inline-flex items-center rounded-sm border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium tracking-wide text-foreground"
          >
            {countLabel}
          </p>
        </form>
      </div>
    </section>
  );
}
