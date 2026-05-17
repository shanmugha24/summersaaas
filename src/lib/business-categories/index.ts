import restaurantPreset, { CategoryPreset as RestaurantPreset } from "./restaurant";
import retailPreset, { CategoryPreset as RetailPreset } from "./retail";
import pharmacyPreset, { CategoryPreset as PharmacyPreset } from "./pharmacy";
import salonPreset, { CategoryPreset as SalonPreset } from "./salon";
import servicePreset, { CategoryPreset as ServicePreset } from "./service";

export type { CategoryPreset } from "./restaurant";

export type BusinessSectorKey =
  | "restaurants_cafes"
  | "retail_stores"
  | "pharmacies_medical_stores"
  | "salons_wellness"
  | "service_based_sbms";

const presets: Record<BusinessSectorKey, RestaurantPreset | RetailPreset | PharmacyPreset | SalonPreset | ServicePreset> =
  {
    restaurants_cafes: restaurantPreset,
    retail_stores: retailPreset,
    pharmacies_medical_stores: pharmacyPreset,
    salons_wellness: salonPreset,
    service_based_sbms: servicePreset,
  };

export function getBusinessCategoryPreset(sectorKey: BusinessSectorKey) {
  return presets[sectorKey];
}

export function getAllBusinessCategoryPresets() {
  return Object.values(presets);
}

