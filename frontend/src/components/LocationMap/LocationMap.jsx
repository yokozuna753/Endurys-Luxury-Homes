import { googleMapsEmbedUrl, googleMapsSearchUrl } from "../../googleMaps/googleMaps";

// The address and link always show: a blocked map frame gives the page no reliable error to react to.
export default function LocationMap({
  address,
  title = address,
  frameClassName = "aspect-video",
  showAddress = true,
}) {
  if (!address) {
    return null;
  }

  const embedUrl = googleMapsEmbedUrl(address);
  const searchUrl = googleMapsSearchUrl(address);

  return (
    <div className="w-full flex flex-col gap-4">
      {embedUrl && (
        <div className={`w-full bg-surface ring-1 ring-white/10 ${frameClassName}`}>
          <iframe
            title={`Map of ${title}`}
            className="block w-full h-full"
            src={embedUrl}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0 }}
          ></iframe>
        </div>
      )}
      <p className="text-gray-300 font-light tracking-wide break-words">
        {showAddress && <span className="mr-6">{address}</span>}
        <a
          href={searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-gold underline underline-offset-4 transition-colors duration-300 hover:text-gold-light"
        >
          Open in Google Maps
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </div>
  );
}
