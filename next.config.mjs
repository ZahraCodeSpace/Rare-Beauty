/** @type {import('next').NextConfig} */

const nextConfig = {
  allowedDevOrigins: ["10.179.83.144"],
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
