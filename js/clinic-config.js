/**
 * Bright Smile Dental Clinic — placeholder configuration.
 * Replace these sample values with your real clinic details before going live.
 */
window.CLINIC_CONFIG = {
  name: "Bright Smile Dental Clinic",
  tagline: "Your Smile, Our Priority.",
  placeholderNote: "Sample details — replace with your clinic information",

  /** Admin portal API base URL for contact form. Start AdminPortal first. */
  contactApiUrl: "http://localhost:5085/api/contact",

  /** Admin portal login page (Staff login links on the public site). */
  adminLoginUrl: "http://localhost:5085/Account/Login",

  phone: "(555) 010-2345",
  phoneHref: "tel:+15550102345",
  email: "hello@brightsmile-demo.example",
  emailHref: "mailto:hello@brightsmile-demo.example",

  addressLines: [
    "123 Sample Street, Suite 200",
    "Demo City, ST 00000",
  ],
  addressDisplay: "123 Sample Street, Suite 200, Demo City, ST 00000",

  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday", time: "9:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],

  /** Digits only for wa.me links (placeholder number) */
  whatsapp: "15550102345",
  whatsappMessage: "Hello Bright Smile Dental Clinic, I would like to inquire about an appointment.",

  /** Google Maps embed iframe src — update when you have a real location */
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=dental%20clinic&t=&z=13&ie=UTF8&iwloc=&output=embed",
  /** Directions link — update with your real address */
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=123+Sample+Street+Demo+City",

  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
  },

  services: [
    { id: "general", name: "General Dentistry" },
    { id: "cleaning", name: "Teeth Cleaning and Scaling" },
    { id: "whitening", name: "Teeth Whitening" },
    { id: "implants", name: "Dental Implants" },
    { id: "braces", name: "Braces and Orthodontics" },
    { id: "rootcanal", name: "Root Canal Treatment" },
    { id: "extraction", name: "Tooth Extraction" },
    { id: "cosmetic", name: "Cosmetic Dentistry" },
  ],
};
