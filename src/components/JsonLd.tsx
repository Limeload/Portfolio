export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Manikonda Shraddha Rao",
    jobTitle: "Full-Stack AI/ML Engineer",
    url: "https://manikonda-shraddha-rao.vercel.app",
    email: "raoshraddham@gmail.com",
    telephone: "+1-815-333-6718",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chicago",
      addressRegion: "IL",
      addressCountry: "US",
    },
    sameAs: [
      "https://github.com/Limeload",
      "https://linkedin.com/in/shraddharaom",
      "https://medium.com/@shraddharao_",
    ],
    knowsAbout: [
      "Machine Learning",
      "Deep Learning",
      "Large Language Models",
      "FastAPI",
      "Next.js",
      "Python",
      "TypeScript",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
