import Link from "next/link";

import { formatEuro } from "../lib/dummyData";

export default function ListingCard({ masterListing }) {
  const { id, title, neighborhood, city, price_range, imageUrl, tags } =
    masterListing;

  return (
    <Link
      href={`/listings/${id}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-[16/10] w-full bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1">
          {tags?.slice(0, 2).map((t) => (
            <span
              key={t}
              className="rounded-full bg-black/70 px-2 py-1 text-[11px] font-medium text-white backdrop-blur"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-1 p-4">
        <h2 className="line-clamp-2 text-sm font-semibold text-slate-900">
          {title}
        </h2>
        <p className="text-xs text-slate-600">
          {neighborhood}, {city}
        </p>
        <div className="pt-1 text-sm font-semibold text-slate-900">
          {formatEuro(price_range.min)} - {formatEuro(price_range.max)}
        </div>
      </div>
    </Link>
  );
}

