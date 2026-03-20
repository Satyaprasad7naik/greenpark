export const siteSettingsQuery = `*[_type == "siteSettings"][0] {
  brandName,
  tagline,
  socialLinks,
  contact
}`;

export const heroQuery = `*[_type == "hero"][0] {
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  orbConfig
}`;

export const offeringsQuery = `*[_type == "offering"] | order(featured desc) {
  _id,
  name,
  description,
  category,
  priceRange,
  featured,
  image
}`;
