import { ALL_SERVICES, ALL_STYLISTS } from "@/lib/services/config";
import type {
  CategoryGroup,
  PublicStylist,
  ServiceFilters,
  ServiceOffering,
  ServiceOptionGroup,
  ServiceResult,
} from "@/lib/services/types";

const labelCollator = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

type RankedGroup = {
  label: string;
  displayOrder: number | null;
  sourceOrder: number;
};

type GroupedService = {
  service: string;
  offerings: ServiceOffering[];
};

type GroupedCategory = {
  category: string;
  offerings: ServiceOffering[];
  services: GroupedService[];
};

export function getPublicOfferings(
  offerings: readonly ServiceOffering[],
): ServiceOffering[] {
  return offerings.filter((offering) => offering.active);
}

export function compareLabels(a: string, b: string) {
  return labelCollator.compare(a, b);
}

export function serviceIdentity(category: string, service: string) {
  return `${category}::${service}`;
}

function lowestDisplayOrder(offerings: readonly ServiceOffering[]) {
  let lowest: number | null = null;

  for (const offering of offerings) {
    if (offering.displayOrder == null) {
      continue;
    }

    if (lowest == null || offering.displayOrder < lowest) {
      lowest = offering.displayOrder;
    }
  }

  return lowest;
}

function earliestSourceOrder(offerings: readonly ServiceOffering[]) {
  let earliest = Number.POSITIVE_INFINITY;

  for (const offering of offerings) {
    if (offering.sourceOrder < earliest) {
      earliest = offering.sourceOrder;
    }
  }

  return earliest;
}

function compareRanked(a: RankedGroup, b: RankedGroup) {
  const aRank = a.displayOrder ?? Number.POSITIVE_INFINITY;
  const bRank = b.displayOrder ?? Number.POSITIVE_INFINITY;

  if (aRank !== bRank) {
    return aRank - bRank;
  }

  const byLabel = compareLabels(a.label, b.label);
  if (byLabel !== 0) {
    return byLabel;
  }

  return a.sourceOrder - b.sourceOrder;
}

function compareGroupedCategories(
  a: readonly ServiceOffering[],
  b: readonly ServiceOffering[],
) {
  return compareRanked(
    {
      label: a[0]?.category ?? "",
      displayOrder: lowestDisplayOrder(a),
      sourceOrder: earliestSourceOrder(a),
    },
    {
      label: b[0]?.category ?? "",
      displayOrder: lowestDisplayOrder(b),
      sourceOrder: earliestSourceOrder(b),
    },
  );
}

function compareGroupedServices(
  a: readonly ServiceOffering[],
  b: readonly ServiceOffering[],
) {
  return compareRanked(
    {
      label: a[0]?.service ?? "",
      displayOrder: lowestDisplayOrder(a),
      sourceOrder: earliestSourceOrder(a),
    },
    {
      label: b[0]?.service ?? "",
      displayOrder: lowestDisplayOrder(b),
      sourceOrder: earliestSourceOrder(b),
    },
  );
}

function appendToGroup(
  groups: Map<string, ServiceOffering[]>,
  key: string,
  offering: ServiceOffering,
) {
  const existing = groups.get(key);
  if (existing) {
    existing.push(offering);
    return;
  }

  groups.set(key, [offering]);
}

function groupOfferingsByCategory(
  offerings: readonly ServiceOffering[],
): GroupedCategory[] {
  const inSourceOrder = [...offerings].sort(
    (a, b) => a.sourceOrder - b.sourceOrder,
  );
  const byCategory = new Map<string, ServiceOffering[]>();

  for (const offering of inSourceOrder) {
    appendToGroup(byCategory, offering.category, offering);
  }

  return [...byCategory.entries()]
    .sort(([, aRows], [, bRows]) => compareGroupedCategories(aRows, bRows))
    .map(([category, categoryOfferings]) => {
      const byService = new Map<string, ServiceOffering[]>();

      for (const offering of categoryOfferings) {
        appendToGroup(byService, offering.service, offering);
      }

      const services = [...byService.entries()]
        .sort(([, aRows], [, bRows]) => compareGroupedServices(aRows, bRows))
        .map(([service, serviceOfferings]) => ({
          service,
          offerings: serviceOfferings,
        }));

      return {
        category,
        offerings: categoryOfferings,
        services,
      };
    });
}

export function getStylistOptions(
  offerings: readonly ServiceOffering[],
): PublicStylist[] {
  const options: PublicStylist[] = [];
  const seen = new Set<string>();

  for (const offering of getPublicOfferings(offerings)) {
    if (seen.has(offering.stylistId)) {
      continue;
    }

    seen.add(offering.stylistId);
    options.push({ id: offering.stylistId, name: offering.stylistName });
  }

  return options.sort((a, b) => {
    const byName = compareLabels(a.name, b.name);
    if (byName !== 0) {
      return byName;
    }

    return a.id.localeCompare(b.id);
  });
}

export function getServiceOptions(
  offerings: readonly ServiceOffering[],
): ServiceOptionGroup[] {
  return groupOfferingsByCategory(getPublicOfferings(offerings)).map(
    ({ category, services }) => ({
      category,
      options: services.map(({ service }) => ({
        id: serviceIdentity(category, service),
        label: service,
      })),
    }),
  );
}

export function filterOfferings(
  offerings: readonly ServiceOffering[],
  filters: ServiceFilters,
): ServiceOffering[] {
  return getPublicOfferings(offerings)
    .filter((offering) =>
      filters.stylistId === ALL_STYLISTS
        ? true
        : offering.stylistId === filters.stylistId,
    )
    .filter((offering) =>
      filters.serviceId === ALL_SERVICES
        ? true
        : serviceIdentity(offering.category, offering.service) ===
          filters.serviceId,
    );
}

function sharedNote(notes: readonly (string | null)[]) {
  if (notes.length === 0) {
    return null;
  }

  const first = notes[0];
  if (!first) {
    return null;
  }

  return notes.every((note) => note === first) ? first : null;
}

function uniqueStylists(offerings: readonly ServiceOffering[]): PublicStylist[] {
  const stylists: PublicStylist[] = [];
  const seen = new Set<string>();

  for (const offering of offerings) {
    if (seen.has(offering.stylistId)) {
      continue;
    }

    seen.add(offering.stylistId);
    stylists.push({ id: offering.stylistId, name: offering.stylistName });
  }

  return stylists;
}

export function groupServiceResults(
  offerings: readonly ServiceOffering[],
): CategoryGroup[] {
  return groupOfferingsByCategory(offerings).map(({ category, services }) => {
    const groupedServices: ServiceResult[] = services.map(
      ({ service, offerings: serviceOfferings }) => ({
        key: serviceIdentity(category, service),
        category,
        service,
        offeredBy: uniqueStylists(serviceOfferings),
        customerNote: sharedNote(
          serviceOfferings.map((row) => row.customerNote),
        ),
        offerings: serviceOfferings,
      }),
    );

    const categoryNote = sharedNote(
      groupedServices.map((service) => service.customerNote),
    );

    return {
      category,
      categoryNote,
      services: categoryNote
        ? groupedServices.map((service) => ({ ...service, customerNote: null }))
        : groupedServices,
    };
  });
}

export function countVisibleServices(groups: readonly CategoryGroup[]) {
  return groups.reduce((total, group) => total + group.services.length, 0);
}
