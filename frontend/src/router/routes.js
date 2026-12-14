export const ALL_EXCLUSIVE_LISTINGS_PATH = "/properties/exclusive-listings/all";

export function exclusiveListingPath(area, id) {
  return `/properties/${area}/exclusive-listings/${id}`;
}
