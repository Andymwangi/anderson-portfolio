/** Pages from the previous site, sent to where their content lives now. */
const moved = {
  "/about": "/#experience",
  "/skills": "/#experience",
  "/experience": "/#experience",
  "/certifications": "/#experience",
  "/projects": "/#work",
  "/contact": "/#contact",
  "/terms": "/privacy",
  "/cookies": "/privacy",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  images: {
    // 85 is used for project screenshots, where small interface text goes soft at 75.
    qualities: [75, 85],
  },
};

export default nextConfig;
