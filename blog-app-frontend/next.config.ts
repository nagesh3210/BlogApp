/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "3xyzelvm2r.ucarecd.net",
      },
      {
        protocol: "https",
        hostname: "**.ucarecdn.net", // fallback for other Uploadcare URLs
      },
    ],
  },
};

module.exports = nextConfig;