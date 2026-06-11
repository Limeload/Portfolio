import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://manikonda-shraddha-rao.vercel.app/sitemap.xml",
  };
}
