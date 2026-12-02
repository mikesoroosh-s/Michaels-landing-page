import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The portfolio is a static page in /public (index.html + s/, t/, c/, p/).
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
  // Old pages point to the matching section of the new page.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/management", destination: "/#credits", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
};

export default nextConfig;
