import Header from "../../components/Header";
import { fetchMasterListingById, getBackendUrl } from "../../lib/api";
import { formatEuro, imageSrcWithProxy, placeholderListingImage } from "../../lib/format";

function MasterDetail({ masterListing }) {
  if (!masterListing) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-700">
          Listing not found.
        </div>
      </div>
    );
  }

  const {
    id,
    title,
    description,
    address,
    image_url: imageUrlMaster,
    price,
    last_updated: lastUpdated,
    raw_listings: rawListings = []
  } = masterListing;
  const firstRawImage =
    Array.isArray(rawListings) && rawListings.length ? rawListings.find((r) => r?.image_url)?.image_url : null;
  const imageUrl =
    imageSrcWithProxy(imageUrlMaster || firstRawImage) || placeholderListingImage(id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="aspect-[16/9] w-full bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt={title} className="h-full w-full object-cover" />
          </div>
          <div className="space-y-2 p-6">
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="text-sm text-slate-600">{address || "—"}</p>
            <div className="pt-2 text-2xl font-semibold text-slate-900">
              {formatEuro(price)}
            </div>
            {description ? (
              <p className="pt-2 text-sm leading-relaxed text-slate-700">
                {description}
              </p>
            ) : null}
            {lastUpdated ? (
              <p className="text-xs text-slate-500">
                Updated {new Date(lastUpdated).toLocaleString("pt-PT")}
              </p>
            ) : null}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-900">Sources</h2>
            <p className="mt-2 text-sm text-slate-600">
              {rawListings.length === 0
                ? "No linked raw listings."
                : `${rawListings.length} raw listing${rawListings.length === 1 ? "" : "s"} mapped to this master.`}
            </p>
          </div>
        </aside>
      </div>

      <div className="mt-8">
        <h2 className="mb-3 text-lg font-bold tracking-tight text-slate-900">
          Raw listings
        </h2>
        {rawListings.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
            No related listings for this master.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {rawListings.map((l) => (
              <div
                key={l.id}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {l.address || "—"}
                    </div>
                    <div className="mt-1 text-xs text-slate-600">
                      Source: {l.source || "—"}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    {formatEuro(l.price)}
                  </div>
                </div>
                {l.url ? (
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center rounded-xl bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
                  >
                    Open on portal
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ListingDetailPage({ masterListing, error, backendConfigured }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      {!backendConfigured ? (
        <div className="mx-auto max-w-4xl px-4 py-10 text-sm text-amber-800">
          Set <code className="font-mono">NEXT_PUBLIC_BACKEND_URL</code> in{" "}
          <code className="font-mono">frontend/.env.local</code>.
        </div>
      ) : error ? (
        <div className="mx-auto max-w-4xl px-4 py-10 text-sm text-red-700">
          {error}
        </div>
      ) : (
        <MasterDetail masterListing={masterListing} />
      )}
    </div>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;

  if (!getBackendUrl()) {
    return {
      props: {
        masterListing: null,
        error: null,
        backendConfigured: false
      }
    };
  }

  try {
    const data = await fetchMasterListingById(id);
    if (!data || !data.item) {
      return { notFound: true };
    }
    return {
      props: {
        masterListing: data.item,
        error: null,
        backendConfigured: true
      }
    };
  } catch (e) {
    return {
      props: {
        masterListing: null,
        error: e instanceof Error ? e.message : String(e),
        backendConfigured: true
      }
    };
  }
}
