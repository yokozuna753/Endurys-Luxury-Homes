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
