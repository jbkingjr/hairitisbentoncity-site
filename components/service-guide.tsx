"use client";

import { useId, useMemo, useState } from "react";
import { ServiceFilters } from "@/components/service-filters";
import { ServiceResults } from "@/components/service-results";
import { ALL_SERVICES, ALL_STYLISTS } from "@/lib/services/config";
import {
  countVisibleServices,
  filterOfferings,
  getServiceOptions,
  getStylistOptions,
  groupServiceResults,
} from "@/lib/services/filter";
import { serviceOfferings } from "@/lib/services/offerings";

export function ServiceGuide() {
  const resultsHeadingId = useId();
  const [stylistId, setStylistId] = useState(ALL_STYLISTS);
  const [serviceId, setServiceId] = useState(ALL_SERVICES);

  const stylistOptions = useMemo(
    () => getStylistOptions(serviceOfferings),
    [],
  );
  const serviceOptions = useMemo(
    () => getServiceOptions(serviceOfferings),
    [],
  );

  const groups = useMemo(
    () =>
      groupServiceResults(
        filterOfferings(serviceOfferings, { stylistId, serviceId }),
      ),
    [serviceId, stylistId],
  );

  const visibleCount = countVisibleServices(groups);
  const filtersActive =
    stylistId !== ALL_STYLISTS || serviceId !== ALL_SERVICES;
  const selectedStylistName =
    stylistId === ALL_STYLISTS
      ? null
      : (stylistOptions.find((stylist) => stylist.id === stylistId)?.name ??
        null);
  const selectedServiceLabel =
    serviceId === ALL_SERVICES
      ? null
      : (serviceOptions
          .flatMap((group) => group.options)
          .find((service) => service.id === serviceId)?.label ?? null);

  function clearFilters() {
    setStylistId(ALL_STYLISTS);
    setServiceId(ALL_SERVICES);
  }

  return (
    <div className="mt-10">
      <ServiceFilters
        stylistId={stylistId}
        serviceId={serviceId}
        stylistOptions={stylistOptions}
        serviceOptions={serviceOptions}
        filtersActive={filtersActive}
        resultsId={resultsHeadingId}
        visibleCount={visibleCount}
        onStylistChange={setStylistId}
        onServiceChange={setServiceId}
        onClear={clearFilters}
      />

      <ServiceResults
        groups={groups}
        visibleCount={visibleCount}
        headingId={resultsHeadingId}
        selectedStylistName={selectedStylistName}
        selectedServiceLabel={selectedServiceLabel}
        onClear={clearFilters}
      />
    </div>
  );
}
