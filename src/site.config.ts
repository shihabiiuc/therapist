/**
 * Therapist theme: site configuration
 * ---------------------------------------------------------------
 * This is the main file to edit when you set up the theme.
 * Practice details, navigation, SEO defaults, the consult form
 * and the Calendly embed all live here.
 *
 * Services are NOT listed here. Each service is a Markdown file in
 * `src/content/services/`. Add, remove or rename files there and the
 * Services page, the menu and the detail pages update automatically.
 */

export const siteConfig = {
  /** Your live site URL, without a trailing slash. Used for canonical URLs, Open Graph and the sitemap. */
  url: 'https://therapist-astro.netlify.app',

  /** Practice / brand name. Shown in the header, footer and page titles. */
  name: 'Therapist',

  /** Short tagline shown in the footer. */
  tagline: 'Compassionate, evidence-based therapy for individuals, couples and families.',

  /** Default meta description, used when a page doesn't set its own. */
  description:
    'A calm, confidential space to heal and grow. Individual, couples, family and sports psychology therapy, in person and online. Book a free 15-minute consult.',

  /** Language of the site content (used in <html lang>). */
  lang: 'en',

  /** Open Graph locale. */
  locale: 'en_US',

  /** Default social sharing image (1200 x 630), placed in /public. */
  ogImage: '/og-image.jpg',

  /** The clinician, used on the About page and in structured data. */
  therapist: {
    name: 'Dr. Maya Ellison',
    credentials: 'PsyD, Licensed Clinical Psychologist',
  },

  /** Contact details. Leave a value empty ('') to hide it. */
  contact: {
    email: 'hello@example.com',
    phone: '(555) 123-4567',
    address: {
      street: '123 Willow Lane, Suite 4',
      city: 'Portland',
      region: 'OR',
      postalCode: '97205',
      country: 'US',
    },
    hours: 'Mon–Thu 9am–7pm · Fri 9am–3pm',
  },

  /** Social profiles. Leave a value empty ('') to hide it. */
  social: {
    instagram: '',
    linkedin: 'https://www.linkedin.com/',
    psychologyToday: 'https://www.psychologytoday.com/',
  },

  /**
   * Main navigation. The "Services" item automatically gets a dropdown
   * listing every service in `src/content/services/`.
   */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Services', href: '/services/' },
    { label: 'Blog', href: '/blog/' },
  ],

  /** The highlighted call-to-action button in the header. */
  cta: { label: 'Book Free Consult', href: '/book-free-consult/' },

  /** Blog settings. Posts live in `src/content/blog/`. */
  blog: {
    title: 'Blog',
    description: 'Gentle, practical articles on relationships, parenting, anxiety, grief and personal growth.',
    /** Number of posts on each archive page (/blog/, /blog/2/, ...). */
    postsPerPage: 9,
    /** Number of words used for the excerpt on archive cards. */
    excerptWords: 40,
  },

  /**
   * Consult form (Netlify Forms).
   * Works automatically when the site is deployed on Netlify.
   */
  consultForm: {
    /** Form name as it will appear in your Netlify dashboard. */
    name: 'free-consult',
    /** Page visitors see after submitting. */
    successPath: '/thank-you/',
    /** Checkbox options for "Which services are you seeking?" */
    serviceOptions: ['Individual Therapy', 'Child & Family Counseling', 'Sports Psychology Coaching'],
  },

  /**
   * Calendly embed.
   * Paste the full "Inline Embed" code from Calendly
   * (Share > Add to website > Inline Embed) between the backticks.
   * Set it to an empty string (``) to hide the scheduling section.
   */
  calendlyEmbed: `
<!-- Calendly inline widget begin -->
<div class="calendly-inline-widget" data-url="https://calendly.com/shihabiiuc" style="min-width:320px;height:700px;"></div>
<script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async></script>
<!-- Calendly inline widget end -->
`,

  /**
   * schema.org type used for the practice in structured data (JSON-LD).
   * 'MedicalBusiness' suits most private practices; 'ProfessionalService'
   * is a good choice for coaching-focused practices.
   */
  schemaType: 'MedicalBusiness',

  /** Shown in the footer. Keep or change to suit your region. */
  crisisNote:
    'If you are in crisis or thinking about harming yourself, call or text 988 (US) or your local emergency number right away.',
};

export type SiteConfig = typeof siteConfig;
