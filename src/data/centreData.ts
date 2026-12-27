export interface HeroSlide {
  id: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  accentLabel: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface CareCategory {
  id: string;
  index: string;
  title: string;
  bengaliLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface VerifiedReview {
  id: string;
  reviewerName: string;
  rating: number;
  content: string;
  dateLabel: string;
}

export const CENTRE_INFO = {
  doctorName: 'Dr. Koelina Sil',
  doctorNameUpper: 'DR. KOELINA SIL',
  bengaliName: 'ডিআর. কোয়েলিনা সিল',
  centreName: 'Liver Care & Internal Medicine & Wellness Centre',
  bengaliCentreName: 'লিভার কেয়ার & ইন্টারনাল মেডিসিন & ওয়েলনেস সেন্টার',
  profession: 'Doctor',
  address:
    '493, Purbalok Main Rd, Nitai Nagar, Mukundapur, Kolkata, West Bengal 700099, India',
  shortAddress:
    '493, Purbalok Main Rd, Nitai Nagar, Mukundapur, Kolkata, West Bengal 700099',
  phoneDisplay: '098310 45077',
  phoneHref: 'tel:+919831045077',
  plusCode: 'FCW2+8W Kolkata, West Bengal',
  listedOpening: 'Open 24 hours',
  openingNote:
    'Please call ahead to confirm doctor availability and consultation timings.',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=493,+Purbalok+Main+Rd,+Nitai+Nagar,+Mukundapur,+Kolkata,+West+Bengal+700099,+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=493,+Purbalok+Main+Rd,+Nitai+Nagar,+Mukundapur,+Kolkata,+West+Bengal+700099,+India&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const ASSETS = {
  heroClinic: '/src/assets/images/hero_slide_clinic_1798340600516.jpg',
  heroConsultation:
    '/src/assets/images/hero_slide_consultation_1798340600508.jpg',
  heroWellness: '/src/assets/images/hero_slide_wellness_1798340601515.jpg',
  aboutEditorial: '/src/assets/images/about_centre_editorial_1798340602468.jpg',
  careLiver: '/src/assets/images/care_liver_health_1798340602429.jpg',
  careInternal: '/src/assets/images/care_internal_medicine_1798340602810.jpg',
} as const;

export const NAV_ITEMS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Medical Care', href: '#medical-care'},
  {label: 'Wellness', href: '#wellness'},
  {label: 'Reviews', href: '#reviews'},
  {label: 'Contact', href: '#contact'},
] as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-focus',
    heading: 'Your Health. Our Focus.',
    description:
      'Discover a welcoming approach to liver care, internal medicine, and wellness.',
    image: ASSETS.heroClinic,
    imageAlt:
      'Bright, sunlit modern healthcare reception lounge with pale stone walls and oak interiors (illustrative photography)',
    accentLabel: 'Liver Care · Internal Medicine · Wellness',
    ctaLabel: 'Book a Consultation',
    ctaHref: '#contact',
  },
  {
    id: 'slide-beyond',
    heading: 'Care That Looks Beyond Symptoms.',
    description:
      'Explore a patient-focused approach to medical care and overall wellbeing.',
    image: ASSETS.heroConsultation,
    imageAlt:
      'Sunlit consultation room desk with stethoscope and notebook in natural morning light (illustrative photography)',
    accentLabel: 'Thoughtful Consultation Enquiries',
    ctaLabel: 'Explore Medical Care',
    ctaHref: '#medical-care',
  },
  {
    id: 'slide-tomorrow',
    heading: 'A Healthier Tomorrow Starts Today.',
    description:
      "Connect with Dr. Koelina Sil's Liver Care & Internal Medicine & Wellness Centre.",
    image: ASSETS.heroWellness,
    imageAlt:
      'Contemporary sunlit wellness pavilion opening onto serene green garden foliage (illustrative photography)',
    accentLabel: 'Mukundapur, Kolkata',
    ctaLabel: 'Visit Our Centre',
    ctaHref: '#contact',
  },
];

export const CARE_CATEGORIES: CareCategory[] = [
  {
    id: 'liver-care',
    index: '01.',
    title: 'Liver Care',
    bengaliLabel: 'লিভার কেয়ার',
    description:
      'Explore medical care related to liver health and consultation enquiries.',
    image: ASSETS.careLiver,
    imageAlt:
      'Glass carafe of pure water with lemon and fresh herbs on pale limestone representing liver health and balance',
    href: '#contact',
  },
  {
    id: 'internal-medicine',
    index: '02.',
    title: 'Internal Medicine',
    bengaliLabel: 'ইন্টারনাল মেডিসিন',
    description:
      'Connect with the centre regarding internal medicine consultation.',
    image: ASSETS.careInternal,
    imageAlt:
      'Modern medical consultation desk with stethoscope and open notebook bathed in soft window light',
    href: '#contact',
  },
  {
    id: 'wellness',
    index: '03.',
    title: 'Wellness',
    bengaliLabel: 'ওয়েলনেস',
    description:
      'Discover a healthcare-focused approach to general wellness and wellbeing.',
    image: ASSETS.heroWellness,
    imageAlt:
      'Calm sunlit wellness centre interior framed by glass walls overlooking calm greenery',
    href: '#contact',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01.',
    title: 'Liver care-focused centre identity',
    detail:
      'A dedicated identity centred around liver health awareness and consultation enquiries.',
  },
  {
    index: '02.',
    title: 'Internal medicine-focused centre identity',
    detail:
      'Direct point of contact for general internal medicine consultation enquiries.',
  },
  {
    index: '03.',
    title: 'Wellness-oriented approach',
    detail:
      'Framed around thoughtful day-to-day wellbeing alongside primary medical care identity.',
  },
  {
    index: '04.',
    title: 'Convenient Mukundapur location',
    detail:
      'Situated on Purbalok Main Rd, Nitai Nagar, Mukundapur, Kolkata 700099.',
  },
  {
    index: '05.',
    title: 'Direct telephone contact',
    detail: `Reach the centre directly on ${CENTRE_INFO.phoneDisplay} for consultation-related questions.`,
  },
  {
    index: '06.',
    title: 'Listed 24-hour centre opening information',
    detail:
      'Listed as open 24 hours. Please confirm consultation availability and timings by phone.',
  },
] as const;

// Intentionally empty: verified Google reviews must only be added once supplied.
export const VERIFIED_REVIEWS: VerifiedReview[] = [];
