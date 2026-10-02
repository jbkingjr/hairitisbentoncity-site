export type PriceType =
  | "Service Price"
  | "Starting At"
  | "Service Price / Per Hour"
  | "Starting At / Per Hour";

export type ServiceOffering = {
  stylistId: string;
  stylistName: string;
  category: string;
  service: string;
  price: number | null;
  priceType: PriceType | null;
  customerNote: string | null;
  internalNote: string | null;
  active: boolean;
  displayOrder: number | null;
  sourceOrder: number;
  /** Reserved for a future Vagaro booking integration. */
  vagaroServiceId?: string;
  /** Reserved for a future Vagaro booking integration. */
  vagaroEmployeeId?: string;
};

export type ServiceFilters = {
  stylistId: string;
  serviceId: string;
};

export type PublicStylist = {
  id: string;
  name: string;
};

export type ServiceFilterOption = {
  id: string;
  label: string;
};

export type ServiceOptionGroup = {
  category: string;
  options: ServiceFilterOption[];
};

export type ServiceResult = {
  key: string;
  category: string;
  service: string;
  offeredBy: PublicStylist[];
  customerNote: string | null;
  offerings: ServiceOffering[];
};

export type CategoryGroup = {
  category: string;
  categoryNote: string | null;
  services: ServiceResult[];
};
