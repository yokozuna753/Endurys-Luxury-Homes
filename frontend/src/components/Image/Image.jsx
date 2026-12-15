// Every image on the site goes through this component (patterns.md, "Images and video").
// The caller's className fixes the image's box (a height, h-full inside a box with a
// height, or an aspect ratio), so the page does not move when the file arrives.
export default function Image({
  alt,
  isPageHero = false,
  movesIntoView = false,
  ...imageProps
}) {
  if (import.meta.env.DEV && typeof alt !== "string") {
    throw new Error(
      `Image ${imageProps.src} has no alt. Say what it shows, or use alt="" for decoration.`,
    );
  }

  // A lazy image starts loading only when it reaches the screen, so one that slides in
  // would arrive blank, and the hero would arrive late.
  const loadsImmediately = isPageHero || movesIntoView;
  const loading = loadsImmediately ? "eager" : "lazy";
  const fetchPriority = isPageHero ? "high" : "auto";

  return (
    <img
      {...imageProps}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
    />
  );
}
