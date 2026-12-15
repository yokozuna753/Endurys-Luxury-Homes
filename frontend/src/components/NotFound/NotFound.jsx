import { Link } from "react-router-dom";
import { CONTACT_PATH, HOME_PATH, SHOWCASE_PATH } from "../../router/routes";
import Footer from "../Footer/Footer";

export default function NotFound() {
  return (
    <div className="bg-black">
      <title>Page not found | Endurys Luxury Homes</title>
      <meta name="robots" content="noindex" />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 text-center">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="text-4xl md:text-6xl font-light tracking-[0.08em] text-gray-100">
          PAGE NOT <span className="font-semibold text-gold">FOUND</span>
        </h1>
        <div className="gold-rule"></div>
        <p className="mt-8 text-gray-400 font-light leading-loose">
          There is no page at this address. Try one of these instead.
        </p>

        <nav
          aria-label="Suggested pages"
          className="mt-12 flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link to={HOME_PATH} className="btn-luxury">
            Home
          </Link>
          <Link to={SHOWCASE_PATH} className="btn-luxury">
            Properties
          </Link>
          <Link to={CONTACT_PATH} className="btn-luxury">
            Contact
          </Link>
        </nav>
      </section>

      <Footer />
    </div>
  );
}
