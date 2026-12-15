import { lazy, Suspense } from "react";
import { hasGoogleMapsKey } from "../../googleMaps/googleMaps";

function NoSuggestions() {
  return null;
}

// If this code cannot be fetched, the field stays a plain input instead of breaking the page.
const PlacesAutocomplete = lazy(() =>
  import("./PlacesAutocomplete").catch(() => ({ default: NoSuggestions }))
);

// The Maps script, and the code that loads it, wait until the visitor starts on the address
// (useAddressSuggestions), so a page with a form does not download them.
export default function AddressAutocomplete({ inputRef, requested, onAddressSelected }) {
  if (!hasGoogleMapsKey || !requested) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <PlacesAutocomplete inputRef={inputRef} onAddressSelected={onAddressSelected} />
    </Suspense>
  );
}
