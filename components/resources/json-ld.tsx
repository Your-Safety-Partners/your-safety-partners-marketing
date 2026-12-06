type JsonLdProps = {
  data: object | object[];
};

/**
 * Standard JSON-LD output for search engines.
 * Uses dangerouslySetInnerHTML with app-controlled JSON only (no user HTML).
 */
export function JsonLd({ data }: JsonLdProps) {
  const payload = Array.isArray(data) ? data : [data];

  return (
    <>
      {payload.map((item, index) => (
        <script
          // Stable enough for static schema blocks rendered per page
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
