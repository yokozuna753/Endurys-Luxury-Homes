import { useEffect, useRef } from "react";
import useGoogleMapsScript from "../../googleMaps/useGoogleMapsScript";

const autocompleteOptions = {
  types: ["address"],
  componentRestrictions: { country: "us" },
};

export default function PlacesAutocomplete({ inputRef, onPlaceSelected }) {
  const { isLoaded } = useGoogleMapsScript();
  const onPlaceSelectedRef = useRef(onPlaceSelected);

  useEffect(() => {
    onPlaceSelectedRef.current = onPlaceSelected;
  }, [onPlaceSelected]);

  useEffect(() => {
    const input = inputRef.current;
    if (!isLoaded || !input) {
      return;
    }

    const { maps } = window.google;
    const autocomplete = new maps.places.Autocomplete(input, autocompleteOptions);
    autocomplete.addListener("place_changed", () => {
      onPlaceSelectedRef.current(autocomplete.getPlace());
    });

    return () => {
      maps.event.clearInstanceListeners(autocomplete);
      maps.event.clearInstanceListeners(input);
    };
  }, [isLoaded, inputRef]);

  return null;
}
