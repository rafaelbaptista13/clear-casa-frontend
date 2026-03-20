import Header from "../../components/Header";
import { listingsByMasterId, masterListings, formatEuro } from "../../lib/dummyData";

function MasterDetail({ masterListing }) {
  if (!masterListing) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-700">
          Listing not found (demo data).
        </div>
      </div>
    );
  }

  const related = listingsByMasterId[masterListing.id] ?? [];
  const { title, neighborhood, city, price_range, bedrooms, bathrooms, area_sqm, imageUrl, tags } =
    masterListing;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="aspect-[16/9] w-full bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt={title} className="h-full w-full object-cover" />
          </div>
          <div className="space-y-2 p-6">
            <div className="flex flex-wrap gap-2">
              {tags?.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white"
                >
                  {t}
                </span>
              ))}
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="text-sm text-slate-600">
              {neighborhood}, {city}
            </p>
            <div className="pt-2 text-2xl font-semibold text-slate-900">
              {formatEuro(price_range.min)} - {formatEuro(price_range.max)}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Property snapshot
            </h2>
            <dl className="mt-3 space-y-2 text-sm text-slate-700">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">Area</dt>
                <dd className="font-semibold">{area_sqm} m²</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">Bedrooms</dt>
                <dd className="font-semibold">{bedrooms}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">Bathrooms</dt>
                <dd className="font-semibold">{bathrooms}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Deduplication status
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Demo MVP. In production, we’ll show how multiple sources were
              matched into this master listing.
            </p>
          </div>
        </aside>
      </div>

      <div className="mt-8">
        <h2 className="mb-3 text-lg font-bold tracking-tight text-slate-900">
          Related listings (demo)
        </h2>
        {related.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
            No related listings found for this master listing (demo data).
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((l) => (
              <div
                key={l.id}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {l.address}
                    </div>
                    <div className="mt-1 text-xs text-slate-600">
                      {l.floor} · {l.area_sqm} m² · Source: {l.source}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    {formatEuro(l.price)}
                  </div>
                </div>
                <a
                  href={l.link}
                  className="mt-4 inline-flex items-center rounded-xl bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
                >
                  View source listing
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ListingDetailPage({ id }) {
  // Next.js pages router supplies `id` via query; with this demo,
  // we accept it as a prop to keep the file minimal.
  const masterListing = masterListings.find((ml) => ml.id === id);
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <MasterDetail masterListing={masterListing} />
    </div>
  );
}

// Server-side placeholder: Next.js will call this to provide the `id` param.
export async function getServerSideProps(context) {
  const { id } = context.params;
  return { props: { id } };
}

