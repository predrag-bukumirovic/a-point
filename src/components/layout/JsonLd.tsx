/** Strukturirani podaci za pretraživače (schema.org JSON-LD); sadržaj prave funkcije iz content/seo.ts. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
