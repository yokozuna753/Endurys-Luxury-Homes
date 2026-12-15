import { useCallback, useEffect, useId, useRef } from "react";
import { NavLink } from "react-router-dom";

const CLOSE_DELAY_MS = 250;

// The navbar holds which dropdown is open, so two can never be open together.
export default function NavDropdown({
  label,
  links,
  openDropdown,
  setOpenDropdown,
}) {
  const panelId = useId();
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);
  const closeTimer = useRef(null);
  const openedByHover = useRef(false);

  const isOpen = openDropdown === label;

  const open = () => setOpenDropdown(label);

  const close = useCallback(() => {
    setOpenDropdown((current) => (current === label ? null : current));
  }, [label, setOpenDropdown]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsidePress = (event) => {
      if (!wrapperRef.current.contains(event.target)) close();
    };

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      if (wrapperRef.current.contains(document.activeElement)) {
        buttonRef.current.focus();
      }
      close();
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);
    document.addEventListener("keydown", closeOnEscape);
    // A press inside an embedded map reaches this page only as a window blur.
    window.addEventListener("blur", close);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("blur", close);
      clearTimeout(closeTimer.current);
    };
  }, [isOpen, close]);

  // Touch also sends enter and leave around every tap, so only a mouse hovers.
  const handlePointerEnter = (event) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    if (isOpen) return;
    openedByHover.current = true;
    open();
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      const keyboardFocus = wrapperRef.current.querySelector(":focus-visible");
      if (openedByHover.current || !keyboardFocus) close();
    }, CLOSE_DELAY_MS);
  };

  // A mouse opens the menu by hover just before it clicks. That first click
  // keeps the menu open; the next one closes it.
  const handleButtonClick = (event) => {
    const isKeyboardClick = event.detail === 0;
    const keepsHoverMenuOpen =
      isOpen && openedByHover.current && !isKeyboardClick;
    openedByHover.current = false;

    if (keepsHoverMenuOpen) return;
    if (isOpen) close();
    else open();
  };

  // Once the keyboard is used in it, the menu no longer closes with the mouse.
  const handleKeyDown = () => {
    openedByHover.current = false;
  };

  const handleBlur = (event) => {
    const newFocus = event.relatedTarget;
    if (newFocus && !wrapperRef.current.contains(newFocus)) close();
  };

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        className="nav-link hover:cursor-pointer"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleButtonClick}
      >
        {label}
      </button>

      <div id={panelId} className="nav-dropdown" inert={!isOpen}>
        <div className="nav-dropdown-panel">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className="nav-dropdown-item hover:cursor-pointer"
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}
