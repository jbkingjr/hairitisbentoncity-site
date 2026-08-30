import {
  serviceCategories,
  serviceMatrix,
  stylists,
  type ServiceCategoryId,
  type Stylist,
} from "@/lib/site";

function priceFor(stylistId: string, serviceId: ServiceCategoryId) {
  return serviceMatrix.find(
    (entry) => entry.stylistId === stylistId && entry.serviceId === serviceId,
  )?.basePrice;
}

function ServiceMatrix({
  currentStylists,
}: {
  currentStylists: readonly Stylist[];
}) {
  return (
    <div className="mt-14">
      <h2 className="font-serif text-2xl tracking-tight text-foreground">
        Stylist and pricing guide
      </h2>
      <div className="mt-6 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="sr-only">
            Base prices by stylist and service category
          </caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="py-3 pr-4 font-medium">
                Stylist
              </th>
              {serviceCategories.map((service) => (
                <th key={service.id} scope="col" className="px-3 py-3 font-medium">
                  {service.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentStylists.map((stylist) => (
              <tr key={stylist.id} className="border-b border-border">
                <th scope="row" className="py-3 pr-4 font-medium">
                  {stylist.name}
                </th>
                {serviceCategories.map((service) => (
                  <td key={service.id} className="px-3 py-3 text-muted-foreground">
                    {priceFor(stylist.id, service.id) ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-6 grid gap-4 md:hidden">
        {currentStylists.map((stylist) => (
          <li
            key={stylist.id}
            className="rounded-sm border border-border bg-surface px-5 py-5"
          >
            <h3 className="font-serif text-xl text-foreground">{stylist.name}</h3>
            <dl className="mt-4 space-y-2 text-sm">
              {serviceCategories.map((service) => (
                <div
                  key={service.id}
                  className="flex items-baseline justify-between gap-4"
                >
                  <dt className="text-foreground">{service.name}</dt>
                  <dd className="text-muted-foreground">
                    {priceFor(stylist.id, service.id) ?? "—"}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServiceMatrixPlaceholder() {
  return (
    <div className="mt-14 rounded-sm border border-dashed border-border bg-surface px-6 py-8 text-center">
      <h2 className="font-serif text-2xl tracking-tight text-foreground">
        Stylist and pricing guide
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
        <span className="font-medium text-foreground">For salon review.</span> A
        stylist-by-service guide with base prices will be added here after the
        salon supplies each stylist’s name and the services they offer. No
        stylist names or prices have been invented for this draft.
      </p>
    </div>
  );
}

export function ServiceGuide() {
  return (
    <>
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {serviceCategories.map((service) => (
          <li
            key={service.id}
            className="rounded-sm border border-border bg-surface px-6 py-7"
          >
            <h2 className="font-serif text-xl text-foreground">{service.name}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {service.summary}
            </p>
          </li>
        ))}
      </ul>
      {stylists.length > 0 ? (
        <ServiceMatrix currentStylists={stylists} />
      ) : (
        <ServiceMatrixPlaceholder />
      )}
    </>
  );
}
