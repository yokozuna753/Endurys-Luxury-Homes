export const HOME_PATH = "/";
export const SHOWCASE_PATH = "/our-work/showcase-custom-homes";
export const CONTACT_PATH = "/contact";
export const ALL_EXCLUSIVE_LISTINGS_PATH = "/properties/exclusive-listings/all";

export function exclusiveListingPath(area, id) {
  return `/properties/${area}/exclusive-listings/${id}`;
}
