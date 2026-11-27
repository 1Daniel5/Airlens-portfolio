// Site Configuration
// Photography Portfolio - AirLens Style

export interface SiteConfig {
  language: string;
  siteTitle: string;
  siteDescription: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteTitle: "AirLens Photography | Elena Vance",
  siteDescription: "Professional photography services specializing in fashion, portrait, and commercial photography. Capturing moments that tell your story.",
};

// Hero Section
export interface HeroConfig {
  backgroundText: string;
  heroImage: string;
  heroImageAlt: string;
  overlayText: string;
  brandName: string;
  navLinks: { label: string; href: string }[];
}

export const heroConfig: HeroConfig = {
  backgroundText: "ELENA VANCE",
  heroImage: "/hero-photographer.png",
  heroImageAlt: "Elena Vance - Professional Photographer",
  overlayText: "Capturing Light, Creating Stories",
  brandName: "AIRLENS",
  navLinks: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
};

// Intro Grid Section
export interface PortfolioImage {
  src: string;
  alt: string;
}

export interface IntroGridConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  portfolioImages: PortfolioImage[];
  accentText: string;
}

export const introGridConfig: IntroGridConfig = {
  titleLine1: "Visual Stories",
  titleLine2: "That Resonate",
  description: "Every photograph is a narrative frozen in time. With over a decade of experience, I blend technical precision with artistic vision to create images that don't just capture moments—they evoke emotions and tell compelling stories.",
  portfolioImages: [
    { src: "/portfolio-1.jpg", alt: "Fashion portrait in mystical forest setting" },
    { src: "/portfolio-2.jpg", alt: "Urban night photography with neon reflections" },
    { src: "/portfolio-3.jpg", alt: "Dramatic mountain landscape at sunrise" },
    { src: "/portfolio-4.jpg", alt: "Avant-garde fashion editorial" },
    { src: "/portfolio-5.jpg", alt: "Romantic wedding sunset silhouette" },
  ],
  accentText: "Selected Works - 2024",
};

// Featured Projects Section
export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
}

export interface FeaturedProjectsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  viewAllText: string;
  viewAllHref: string;
  viewProjectText: string;
  projects: Project[];
}

export const featuredProjectsConfig: FeaturedProjectsConfig = {
  subtitle: "Featured Work",
  titleRegular: "Selected",
  titleItalic: "Projects",
  viewAllText: "View All Projects",
  viewAllHref: "#work",
  viewProjectText: "View Project",
  projects: [
    {
      id: 1,
      title: "Aureum Noctis",
      category: "Product Photography",
      year: "2024",
      image: "/project-1.jpg",
      description: "Luxury fragrance campaign featuring dramatic lighting and elegant composition for a premium brand launch.",
    },
    {
      id: 2,
      title: "Executive Portraits",
      category: "Corporate Headshots",
      year: "2024",
      image: "/project-2.jpg",
      description: "Professional executive portrait series for Fortune 500 leadership team, emphasizing confidence and approachability.",
    },
    {
      id: 3,
      title: "Urban Horizons",
      category: "Architectural",
      year: "2023",
      image: "/project-3.jpg",
      description: "Twilight architectural photography showcasing modern glass structures and their interaction with natural light.",
    },
  ],
};

// Services Section
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
}

export interface ServicesConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2Italic: string;
  description: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  subtitle: "What I Offer",
  titleLine1: "Photography",
  titleLine2Italic: "Services",
  description: "From concept to final delivery, I provide comprehensive photography solutions tailored to your unique vision and brand identity.",
  services: [
    {
      iconName: "Camera",
      title: "Portrait & Fashion",
      description: "Editorial and commercial fashion photography, individual and group portraits with artistic direction and professional styling.",
    },
    {
      iconName: "Diamond",
      title: "Product & Luxury",
      description: "High-end product photography for luxury brands, emphasizing detail, texture, and brand essence through meticulous lighting.",
    },
    {
      iconName: "Users",
      title: "Corporate & Events",
      description: "Professional headshots, team photography, and comprehensive event coverage for businesses and organizations.",
    },
    {
      iconName: "Sparkles",
      title: "Creative Direction",
      description: "Full-service creative direction including concept development, styling, location scouting, and post-production excellence.",
    },
  ],
};

// Why Choose Me Section
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface FeatureCard {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

export interface WhyChooseMeConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  statsLabel: string;
  stats: StatItem[];
  featureCards: FeatureCard[];
  wideImage: string;
  wideImageAlt: string;
  wideTitle: string;
  wideDescription: string;
}

export const whyChooseMeConfig: WhyChooseMeConfig = {
  subtitle: "Why Choose Me",
  titleRegular: "The AirLens",
  titleItalic: "Difference",
  statsLabel: "By The Numbers",
  stats: [
    { value: 12, suffix: "+", label: "Years Experience" },
    { value: 500, suffix: "+", label: "Projects Delivered" },
    { value: 98, suffix: "%", label: "Client Satisfaction" },
    { value: 35, suffix: "+", label: "Industry Awards" },
  ],
  featureCards: [
    {
      image: "/feature-1.jpg",
      imageAlt: "Behind the scenes of a fashion photoshoot",
      title: "Collaborative Approach",
      description: "Every project begins with understanding your vision. I work closely with clients to ensure the final images exceed expectations.",
    },
    {
      image: "/feature-2.jpg",
      imageAlt: "Professional photo editing workspace",
      title: "Meticulous Post-Production",
      description: "Each image receives careful attention in post-processing, ensuring color accuracy, perfect retouching, and consistent quality.",
    },
  ],
  wideImage: "/wide-landscape.jpg",
  wideImageAlt: "Northern lights over snowy mountain landscape",
  wideTitle: "Chasing Light Across the Globe",
  wideDescription: "From studio precision to natural wonders, I bring the same dedication to excellence wherever the story takes us.",
};

// Testimonials Section
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
}

export interface TestimonialsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  testimonials: Testimonial[];
}

export const testimonialsConfig: TestimonialsConfig = {
  subtitle: "Client Stories",
  titleRegular: "What Clients",
  titleItalic: "Say",
  testimonials: [
    {
      id: 1,
      name: "Sarah Mitchell",
      role: "Creative Director, Luxe Brands",
      image: "/testimonial-1.jpg",
      quote: "Elena doesn't just take photographs—she creates art. Her ability to capture the essence of our brand while adding her unique vision is unparalleled. Every campaign exceeds our expectations.",
    },
    {
      id: 2,
      name: "Marcus Chen",
      role: "CEO, Vertex Solutions",
      image: "/testimonial-2.jpg",
      quote: "Working with AirLens transformed our corporate image. The executive portraits were stunning, and the team's professionalism made the entire process seamless. Highly recommended.",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Marketing Director, Bloom Co.",
      image: "/testimonial-3.jpg",
      quote: "The product photography Elena delivered increased our conversion rates by 40%. Her attention to detail and understanding of commercial photography is truly exceptional.",
    },
  ],
};

// FAQ Section
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  ctaText: string;
  ctaButtonText: string;
  ctaHref: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  subtitle: "Common Questions",
  titleRegular: "Frequently",
  titleItalic: "Asked",
  ctaText: "Still have questions?",
  ctaButtonText: "Get in Touch",
  ctaHref: "#contact",
  faqs: [
    {
      id: "faq-1",
      question: "What is your booking process?",
      answer: "The process begins with a consultation to understand your vision and requirements. We'll discuss concepts, locations, styling, and timeline. Once we align on the creative direction, I'll provide a detailed proposal and contract. A 50% deposit secures your date.",
    },
    {
      id: "faq-2",
      question: "How long until I receive my photos?",
      answer: "Turnaround time varies by project scope. Portrait sessions are typically delivered within 2 weeks, while larger commercial projects may take 4-6 weeks. Rush delivery is available for an additional fee. You'll receive a private online gallery for review and selection.",
    },
    {
      id: "faq-3",
      question: "Do you travel for shoots?",
      answer: "Absolutely! I'm based in New York but regularly travel for assignments worldwide. Travel fees are calculated based on location and duration. International projects are some of my favorites—let's create something extraordinary together.",
    },
    {
      id: "faq-4",
      question: "What are your rates?",
      answer: "Pricing is customized based on project requirements including shoot duration, location, licensing needs, and post-production scope. Portrait sessions start at $1,500, while commercial projects are quoted individually. Contact me for a detailed proposal.",
    },
    {
      id: "faq-5",
      question: "Can you help with styling and location scouting?",
      answer: "Yes, full-service creative direction is available. I work with a network of talented stylists, hair and makeup artists, and location scouts. We'll collaborate to ensure every element of your shoot aligns with the creative vision.",
    },
  ],
};

// Footer Section
export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  logoText: string;
  contactLabel: string;
  email: string;
  locationText: string;
  navigationLabel: string;
  navLinks: FooterLink[];
  socialLabel: string;
  socialLinks: SocialLink[];
  tagline: string;
  copyright: string;
  bottomLinks: FooterLink[];
}

export const footerConfig: FooterConfig = {
  logoText: "AIRLENS",
  contactLabel: "Get in Touch",
  email: "agonod20@gmail.com",
  locationText: "New York, NY\nAvailable Worldwide",
  navigationLabel: "Navigation",
  navLinks: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ],
  socialLabel: "Follow Along",
  socialLinks: [
    { iconName: "Instagram", href: "https://instagram.com", label: "Instagram" },
    { iconName: "Twitter", href: "https://twitter.com", label: "Twitter" },
    { iconName: "Linkedin", href: "https://www.linkedin.com/in/daniel-agono-05851a439", label: "LinkedIn" },
    { iconName: "Mail", href: "mailto:agonod20@gmail.com", label: "Email" },
  ],
  tagline: "Capturing Light\nCreating Stories",
  copyright: "© 2024 AirLens Photography. All rights reserved.",
  bottomLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};
