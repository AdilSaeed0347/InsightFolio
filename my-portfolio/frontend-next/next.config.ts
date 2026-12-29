import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    // Old addresses keep working.
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/pages/home.html", destination: "/", permanent: true },
      { source: "/pages/:page(about|projects|contact).html", destination: "/:page", permanent: true },
    ];
  },
};
export default config;
