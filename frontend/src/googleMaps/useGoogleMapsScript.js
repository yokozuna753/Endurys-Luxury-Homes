import { useJsApiLoader } from "@react-google-maps/api";
import { googleMapsApiKey } from "./googleMaps";

// A new array on each render makes the loader reload the script.
const googleMapsLibraries = ["places"];

export default function useGoogleMapsScript() {
  return useJsApiLoader({
    googleMapsApiKey,
    libraries: googleMapsLibraries,
  });
}
