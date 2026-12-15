import { useEffect, useRef } from "react";
import { addressFieldsFromPlace } from "../../googleMaps/googleMaps";
import useGoogleMapsScript from "../../googleMaps/useGoogleMapsScript";

const autocompleteOptions = {
  types: ["address"],
  componentRestrictions: { country: "us" },
};

export default function PlacesAutocomplete({ inputRef, onAddressSelected }) {
  const { isLoaded } = useGoogleMapsScript();
  const onAddressSelectedRef = useRef(onAddressSelected);

  useEffect(() => {
    onAddressSelectedRef.current = onAddressSelected;
  }, [onAddressSelected]);

  useEffect(() => {
    const input = inputRef.current;
    if (!isLoaded || !input) {
      return;
    }

    const { maps } = window.google;
    const autocomplete = new maps.places.Autocomplete(input, autocompleteOptions);
    autocomplete.addListener("place_changed", () => {
      const addressFields = addressFieldsFromPlace(autocomplete.getPlace());
      if (addressFields) {
        onAddressSelectedRef.current(addressFields);
      }
    });

    return () => {
      maps.event.clearInstanceListeners(autocomplete);
      maps.event.clearInstanceListeners(input);
    };
  }, [isLoaded, inputRef]);

  return null;
}
