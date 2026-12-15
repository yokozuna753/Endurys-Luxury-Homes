import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import validator from "validator";
import { parsePhoneNumber } from "libphonenumber-js";
import { postcodeValidator } from "postcode-validator";
import Footer from "../Footer/Footer";
import LocationMap from "../LocationMap/LocationMap";
import AddressAutocomplete from "../ContactForm/AddressAutocomplete";
import useAddressSuggestions from "../ContactForm/useAddressSuggestions";

const officeAddress = "7766 NW 46 ST, Doral, Florida, 33166";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    user_email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const confirmationRef = useRef(null);
  const addressSuggestions = useAddressSuggestions();

  useEffect(() => {
    if (!submitted) return;

    const confirmation = confirmationRef.current;
    // A plain focus() can leave the confirmation behind the fixed navbar.
    confirmation.focus({ preventScroll: true });
    confirmation.scrollIntoView({ block: "center" });
  }, [submitted]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleAddressSelected = (addressFields) => {
    setFormData((currentData) => ({ ...currentData, ...addressFields }));
    setErrors((currentErrors) => ({
      ...currentErrors,
      street: "",
      city: "",
      state: "",
      zip: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation - at least 2 characters
    if (!formData.first_name.trim()) {
      newErrors.first_name = "First name is required.";
    } else if (formData.first_name.trim().length < 2) {
      newErrors.first_name = "First name must be at least 2 characters.";
    }

    if (!formData.last_name.trim()) {
      newErrors.last_name = "Last name is required.";
    } else if (formData.last_name.trim().length < 2) {
      newErrors.last_name = "Last name must be at least 2 characters.";
    }

    // Email validation
    if (!formData.user_email) {
      newErrors.user_email = "Email is required.";
    } else if (!validator.isEmail(formData.user_email)) {
      newErrors.user_email = "Invalid email format.";
    }

    // Phone validation
    if (!formData.phone) {
      newErrors.phone = "Phone number is required.";
    } else {
      const digitsOnly = formData.phone.replace(/\D/g, "");
      if (digitsOnly.length < 10 || digitsOnly.length > 11) {
        newErrors.phone = "Phone number must be 10 digits.";
      } else {
        try {
          const phoneNumber = parsePhoneNumber(formData.phone, "US");
          if (!phoneNumber || !phoneNumber.isValid()) {
            newErrors.phone = "Invalid phone number. Try format: XXX-XXX-XXXX";
          }
        } catch {
          newErrors.phone = "Invalid phone number. Try format: XXX-XXX-XXXX";
        }
      }
    }

    // Street validation - must contain at least a number and street name
    if (!formData.street.trim()) {
      newErrors.street = "Street address is required.";
    } else if (formData.street.trim().length < 5) {
      newErrors.street = "Please enter a complete street address.";
    } else if (!/\d/.test(formData.street)) {
      newErrors.street = "Street address must include a street number.";
    }

    // City validation - at least 2 characters, letters only (with spaces/hyphens)
    if (!formData.city.trim()) {
      newErrors.city = "City is required.";
    } else if (formData.city.trim().length < 2) {
      newErrors.city = "Please enter a valid city name.";
    } else if (!/^[a-zA-Z\s\-'.]+$/.test(formData.city.trim())) {
      newErrors.city = "City name should only contain letters.";
    }

    // State validation - must be 2 letter state code or full state name
    if (!formData.state.trim()) {
      newErrors.state = "State is required.";
    } else if (formData.state.trim().length < 2) {
      newErrors.state = "Please enter a valid state.";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.state.trim())) {
      newErrors.state = "State should only contain letters.";
    }

    // ZIP validation - must be exactly 5 digits or 5+4 format
    if (!formData.zip) {
      newErrors.zip = "ZIP code is required.";
    } else if (!/^\d{5}(-\d{4})?$/.test(formData.zip.trim())) {
      newErrors.zip = "ZIP code must be 5 digits (e.g., 12345 or 12345-6789).";
    } else if (!postcodeValidator(formData.zip, "US")) {
      newErrors.zip = "Invalid ZIP code.";
    }

    // Message validation - at least 10 characters
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      await emailjs.send(
        "service_tsvcmvw",
        "template_407jfow",
        formData,
        "xlGCx8MegeXMolX_K"
      );
      setSubmitted(true);
    } catch (error) {
      console.error("EmailJS error:", error);
      alert("Something went wrong, please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-black text-white py-40">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
        {/* LEFT COLUMN */}
        <div className="space-y-8">
          <div>
            <p className="eyebrow mb-4">Get in Touch</p>
            <h2 className="text-5xl md:text-6xl font-light tracking-[0.06em]">
              Contact
            </h2>
            <div className="gold-rule-left"></div>
          </div>

          <div className="space-y-4 text-gray-300 font-light tracking-wide">
            <p className="hover:text-[#c6a15b] transition-colors duration-300">📞 (305) 783-7710</p>
            <p className="hover:text-[#c6a15b] transition-colors duration-300">✉️ eespinosa@aedevelopmentplus.com</p>
            <p className="hover:text-[#c6a15b] transition-colors duration-300">📍 {officeAddress}</p>
          </div>

          <LocationMap
            address={officeAddress}
            title="the Endurys Luxury Homes office"
            showAddress={false}
            frameClassName="h-80"
          />
        </div>

        {/* RIGHT COLUMN (EMAILJS FORM) */}
        {submitted ? (
          <div
            ref={confirmationRef}
            tabIndex={-1}
            role="group"
            aria-labelledby="confirmation-title"
            aria-describedby="confirmation-text"
            className="self-start py-16 text-center"
          >
            <h3 id="confirmation-title" className="text-3xl font-light">
              ✅ Thank you!
            </h3>
            <p id="confirmation-text" className="mt-4">
              We'll be in touch with you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col lg:block items-center space-y-4">
            {/* First / Last Name */}
            <div className="md:grid flex flex-col md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  name="first_name"
                  placeholder="First Name *"
                  alt="First Name"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                  className={`field-luxury ${errors.first_name ? "field-luxury-error" : ""}`}
                />
                {errors.first_name && (
                  <p className="text-red-500 text-sm mt-1">{errors.first_name}</p>
                )}
              </div>
              <div>
                <input
                  type="text"
                  name="last_name"
                  alt="Last Name"
                  placeholder="Last Name *"
                  value={formData.last_name}
                  onChange={handleChange}
                  required
                  className={`field-luxury ${errors.last_name ? "field-luxury-error" : ""}`}
                />
                {errors.last_name && (
                  <p className="text-red-500 text-sm mt-1">{errors.last_name}</p>
                )}
              </div>
            </div>

            {/* Email / Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="email"
                  name="user_email"
                  alt="Email Address"
                  placeholder="Email *"
                  value={formData.user_email}
                  onChange={handleChange}
                  required
                  className={`field-luxury ${errors.user_email ? "field-luxury-error" : ""}`}
                />
                {errors.user_email && (
                  <p className="text-red-500 text-sm mt-1">{errors.user_email}</p>
                )}
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  alt="Phone Number"
                  placeholder="Phone *"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className={`field-luxury ${errors.phone ? "field-luxury-error" : ""}`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Address Split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  {...addressSuggestions.streetFieldProps}
                  type="text"
                  name="street"
                  alt="Street Address"
                  placeholder="Street Address *"
                  value={formData.street}
                  onChange={handleChange}
                  required
                  className={`field-luxury ${errors.street ? "field-luxury-error" : ""}`}
                />
                <AddressAutocomplete
                  inputRef={addressSuggestions.inputRef}
                  requested={addressSuggestions.requested}
                  onAddressSelected={handleAddressSelected}
                />
                {errors.street && (
                  <p className="text-red-500 text-sm mt-1">{errors.street}</p>
                )}
              </div>
              <div>
                <input
                  type="text"
                  name="city"
                  alt="City"
                  placeholder="City *"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className={`field-luxury ${errors.city ? "field-luxury-error" : ""}`}
                />
                {errors.city && (
                  <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  name="state"
                  alt="State"
                  placeholder="State *"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className={`field-luxury ${errors.state ? "field-luxury-error" : ""}`}
                />
                {errors.state && (
                  <p className="text-red-500 text-sm mt-1">{errors.state}</p>
                )}
              </div>
              <div>
                <input
                  type="text"
                  name="zip"
                  alt="Zip Code"
                  placeholder="ZIP Code *"
                  value={formData.zip}
                  onChange={handleChange}
                  required
                  className={`field-luxury ${errors.zip ? "field-luxury-error" : ""}`}
                />
                {errors.zip && (
                  <p className="text-red-500 text-sm mt-1">{errors.zip}</p>
                )}
              </div>
            </div>

            {/* Message */}
            <div>
              <textarea
                name="message"
                placeholder="Message *"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                className={`field-luxury ${errors.message ? "field-luxury-error" : ""}`}
              ></textarea>
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            {/* Consent */}
            <div className="flex items-start space-x-3 text-sm text-gray-400">
              <input type="checkbox" defaultChecked required className={`mt-1 h-4 w-4 text-[#C6A15B] focus:ring-[#C6A15B] accent-[#C6A15B]`} />
              <p className="text-gray-400">
                I agree to be contacted via call, email, and text for real estate
                services. To opt out, reply "stop". See our{" "}
                <a href="/privacy" className="underline text-gray-300 hover:text-white">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="/terms" className="underline text-gray-300 hover:text-white">
                  Terms of Service
                </a>
                .
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-gold"
            >
              {loading ? "Sending..." : "Submit"}
            </button>
          </form>
        )}
      </div>

      <Footer />
    </section>
  );
}