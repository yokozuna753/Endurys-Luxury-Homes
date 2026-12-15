import { useCallback, useRef, useState } from "react";

// React's own focus and pointer-down props mark the first use, so they hold for whatever
// input element is on the page when the visitor reaches it.
export default function useAddressSuggestions() {
  const inputRef = useRef(null);
  const [requested, setRequested] = useState(false);

  const requestSuggestions = useCallback(() => setRequested(true), []);

  return {
    inputRef,
    requested,
    streetFieldProps: {
      ref: inputRef,
      onFocus: requestSuggestions,
      onPointerDown: requestSuggestions,
    },
  };
}
