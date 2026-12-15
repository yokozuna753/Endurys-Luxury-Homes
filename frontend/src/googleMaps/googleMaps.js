export const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim();

export const hasGoogleMapsKey = Boolean(googleMapsApiKey);

export function googleMapsEmbedUrl(address) {
  if (!hasGoogleMapsKey) {
    return null;
  }

  const searchText = encodeURIComponent(address.trim());
  return `https://www.google.com/maps/embed/v1/place?key=${googleMapsApiKey}&q=${searchText}`;
}

export function googleMapsSearchUrl(address) {
  const searchText = encodeURIComponent(address.trim());
  return `https://www.google.com/maps/search/?api=1&query=${searchText}`;
}

// The contact forms' address fields, filled from a place the visitor picked in the suggestions.
export function addressFieldsFromPlace(place) {
  const components = place?.address_components;
  if (!components) {
    return null;
  }

  const partOfType = (type) => {
    const part = components.find((component) => component.types.includes(type));
    return part?.long_name || "";
  };

  const streetNumberAndName = `${partOfType("street_number")} ${partOfType("route")}`;

  return {
    street: streetNumberAndName.trim(),
    city: partOfType("locality"),
    state: partOfType("administrative_area_level_1"),
    zip: partOfType("postal_code"),
  };
}
