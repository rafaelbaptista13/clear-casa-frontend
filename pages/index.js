import Header from "../components/Header";
import ListingCard from "../components/ListingCard";
import { fetchMasterListings, getBackendUrl } from "../lib/api";

export default function DashboardPage({ items, error, backendConfigured }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Master listings
          </h1>
          {!backendConfigured ? (
            <p className="text-sm text-amber-800">
              Set{" "}
              <code className="rounded bg-amber-100 px-1 font-mono text-xs">
                NEXT_PUBLIC_BACKEND_URL
              </code>{" "}
              in <code className="font-mono text-xs">frontend/.env.local</code> (see{" "}
              <code className="font-mono text-xs">.env.example</code>), then restart{" "}
              <code className="font-mono text-xs">npm run dev</code>.
            </p>
          ) : error ? (
            <p className="text-sm text-red-700">
              Could not load listings: {error}
            </p>
          ) : (
            <p className="text-sm text-slate-600">
              {items.length === 0
                ? "No listings in the database yet. Run the ingestion job (`python -m jobs.run_pipeline_job` from the backend)."
                : `${items.length} listing${items.length === 1 ? "" : "s"} from the API.`}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((ml) => (
            <ListingCard key={ml.id} masterListing={ml} />
          ))}
        </div>
      </main>
    </div>
  );
}

export async function getServerSideProps() {
  if (!getBackendUrl()) {
    return {
      props: {
        items: [],
        error: null,
        backendConfigured: false
      }
    };
  }

  try {
    const data = await fetchMasterListings();
    return {
      props: {
        items: data.items ?? [],
        error: null,
        backendConfigured: true
      }
    };
  } catch (e) {
    return {
      props: {
        items: [],
        error: e instanceof Error ? e.message : String(e),
        backendConfigured: true
      }
    };
  }
}
