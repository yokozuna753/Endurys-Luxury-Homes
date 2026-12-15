import { HOME_PATH } from "./routes";

function reloadPage() {
  window.location.reload();
}

export default function PageError() {
  return (
    <div className="min-h-screen bg-black">
      <title>Page could not load | Endurys Luxury Homes</title>
      <meta name="robots" content="noindex" />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 text-center">
        <p className="eyebrow mb-6">Something went wrong</p>
        <h1 className="text-4xl md:text-6xl font-light tracking-[0.08em] text-gray-100">
          PAGE COULD NOT <span className="font-semibold text-gold">LOAD</span>
        </h1>
        <div className="gold-rule"></div>
        <p className="mt-8 text-gray-400 font-light leading-loose">
          The site may have been updated while you were here. Reload the page,
          or start again from the home page.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
          <button type="button" onClick={reloadPage} className="btn-luxury">
            Reload
          </button>
          {/* A full page load, not a router link: it fetches the new version of the site. */}
          <a href={HOME_PATH} className="btn-luxury">
            Home
          </a>
        </div>
      </section>
    </div>
  );
}
