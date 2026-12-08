import { createImageUrlBuilder } from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";

const imageBuilder = projectId
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export type SanityImage = {
  asset?: { _ref?: string; _type?: string };
  alt?: string;
  hotspot?: unknown;
  crop?: unknown;
};

export type PostAuthor = {
  _id: string;
  name: string;
  role: string;
  slug?: string;
  portrait?: SanityImage;
};

export type PostItem = {
  _id: string;
  title: string;
  slug: string;
  type: "tip" | "guide";
  author?: PostAuthor;
  mainImage?: SanityImage;
  content?: unknown[];
  seoTitle?: string;
  seoDescription?: string;
  publishedAt?: string;
  updatedAt?: string;
};

export type NewsArticle = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt?: string;
  updatedAt?: string;
  featured?: boolean;
  mainImage?: SanityImage;
  body?: unknown[];
  seoTitle?: string;
  seoDescription?: string;
};

export type GalleryItem = {
  _id: string;
  title: string;
  category: string;
  caption?: string;
  occurredAt?: string;
  image?: SanityImage;
};

export type StaffMember = {
  _id: string;
  name: string;
  slug: string;
  role: string;
  department?: string;
  station?: string;
  bio?: string;
  body?: unknown[];
  portrait?: SanityImage;
  hierarchyOrder?: number;
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  twitterUrl?: string;
  responsibilities?: string[];
  expertise?: string[];
  qualifications?: string[];
  joinedYear?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImage;
};

export type EventItem = {
  _id: string;
  title: string;
  slug?: string;
  dateRange?: {
    startDate?: string;
    endDate?: string;
  };
  location?: string;
  coverImage?: SanityImage;
  description?: unknown[];
  registrationLink?: string;
};

export type PartnerItem = {
  _id: string;
  name: string;
  slug?: string;
  category?: string;
  scope: string;
  badge?: string;
  logo?: SanityImage;
  activityImage?: SanityImage;
  websiteUrl?: string;
  order?: number;
  featured?: boolean;
};

export type RegulatoryLicenseItem = {
  _id: string;
  title: string;
  licenseNumber: string;
  issuer: string;
  category: string;
  scope?: string;
  badge?: SanityImage;
  validity?: string;
  verificationUrl?: string;
  order?: number;
  featured?: boolean;
};

export type BranchItem = {
  _id?: string;
  city: string;
  code?: string;
  role: string;
  address?: string;
  phone?: string;
  email?: string;
  order?: number;
  isActive?: boolean;
};

export type TestimonialItem = {
  _id: string;
  clientName: string;
  clientRole: string;
  company: string;
  service: string;
  quote: string;
  avatar?: SanityImage;
  companyLogo?: SanityImage;
  activityImage?: SanityImage;
  rating?: number;
  verified?: boolean;
  order?: number;
  featured?: boolean;
};

export type ActivityHighlight = {
  _id: string;
  title: string;
  code?: string;
  category: string;
  summary: string;
  image?: SanityImage;
  imageUrl?: string;
  stat?: string;
  statLabel?: string;
  capabilities?: string[];
  linkUrl?: string;
  linkText?: string;
  order?: number;
  featured?: boolean;
};

export type SanityImageOptions = {
  fit?: "crop" | "max" | "clip";
  focalPoint?: [number, number];
};

export function sanityImageUrl(
  source: SanityImage | undefined,
  width: number,
  height: number,
  options?: SanityImageOptions,
): string | null {
  if (!imageBuilder || !source?.asset) return null;
  try {
    const fit = options?.fit ?? "crop";

    if (fit === "max" || fit === "clip") {
      // ignoreImageParams() prevents @sanity/image-url from auto-injecting a
      // `rect=` aspect-ratio crop whenever both width and height are supplied.
      return imageBuilder
        .image(source)
        .ignoreImageParams()
        .width(width)
        .height(height)
        .fit(fit)
        .auto("format")
        .url();
    }

    let builder = imageBuilder.image(source).width(width).height(height).fit(fit);

    if (!source.hotspot && options?.focalPoint) {
      builder = builder.crop("focalpoint").focalPoint(options.focalPoint[0], options.focalPoint[1]);
    }

    return builder.auto("format").url();
  } catch {
    return null;
  }
}
