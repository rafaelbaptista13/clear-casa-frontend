import { useMemo } from "react";

import Header from "../components/Header";
import ListingCard from "../components/ListingCard";
import { masterListings } from "../lib/dummyData";

export default function DashboardPage() {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  const listings = useMemo(() => masterListings, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Master listings (demo)
          </h1>
          <p className="text-sm text-slate-600">
            This MVP uses dummy JSON data. Backend URL placeholder:{" "}
            <span className="font-mono">{backendUrl}</span>
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((ml) => (
            <ListingCard key={ml.id} masterListing={ml} />
          ))}
        </div>
      </main>
    </div>
  );
}

