import { lazy, Suspense, useEffect, useState } from "react";
import { hasGoogleMapsKey } from "../../googleMaps/googleMaps";

function NoSuggestions() {
  return null;
}

// If this code cannot be fetched, the field stays a plain input instead of breaking the page.
const PlacesAutocomplete = lazy(() =>
  import("./PlacesAutocomplete").catch(() => ({ default: NoSuggestions }))
);

const firstUseEvents = ["focus", "pointerdown"];

// The Maps script, and the code that loads it, wait until a visitor starts on the address,
// so a page with the form does not download them. Suggestions attach to the form's own
// input, which never remounts.
export default function AddressAutocomplete({ inputRef, onPlaceSelected }) {
  const [addressFieldUsed, setAddressFieldUsed] = useState(false);

  useEffect(() => {
    const input = inputRef.current;
    const waitingForFirstUse = hasGoogleMapsKey && !addressFieldUsed && input;
    if (!waitingForFirstUse) {
      return;
    }

    const markUsed = () => setAddressFieldUsed(true);
    firstUseEvents.forEach((eventName) => {
      input.addEventListener(eventName, markUsed);
    });

    return () => {
      firstUseEvents.forEach((eventName) => {
        input.removeEventListener(eventName, markUsed);
      });
    };
  }, [inputRef, addressFieldUsed]);

  if (!addressFieldUsed) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <PlacesAutocomplete inputRef={inputRef} onPlaceSelected={onPlaceSelected} />
    </Suspense>
  );
}
