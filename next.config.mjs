/** Pages from the previous site, sent to where their content lives now. */
const moved = {
  "/about": "/#about",
  "/skills": "/#stack",
  "/experience": "/#experience",
  "/certifications": "/#education",
  "/projects": "/#work",
  "/contact": "/#contact",
  "/Anderson%20Mwangi%20Junior%20Full%20stack%20%20Resume%20\\(1\\).pdf": "/Anderson-Mwangi-Resume.pdf",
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
