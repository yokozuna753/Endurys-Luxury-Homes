// Fetches a photo into the browser cache without showing it, so it is ready when it
// slides into view. Nothing is rendered here; the photo is shown later through Image.
export default function preloadImage(src) {
  const image = new window.Image();
  image.decoding = "async";
  image.src = src;
}
