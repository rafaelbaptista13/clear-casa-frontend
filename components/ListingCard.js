import Link from "next/link";

import { formatEuro, imageSrcWithProxy, placeholderListingImage } from "../lib/format";

/**
 * @param {{ masterListing: {
 *   id: string,
 *   title: string,
 *   address?: string | null,
 *   image_url?: string | null,
 *   price: number,
 *   raw_listings?: Array<{ image_url?: string | null }>,
 * }}} props
 */
export default function ListingCard({ masterListing }) {
  const { id, title, address, image_url: imageUrlMaster, price, raw_listings: rawListings } = masterListing;
  const firstRawImage =
    Array.isArray(rawListings) && rawListings.length ? rawListings.find((r) => r?.image_url)?.image_url : null;
  const imageUrl =
    imageSrcWithProxy(imageUrlMaster || firstRawImage) || placeholderListingImage(id);
  const sourceLabel =
    Array.isArray(rawListings) && rawListings.length
      ? `${rawListings.length} source${rawListings.length === 1 ? "" : "s"}`
      : "Listing";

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
          <span className="rounded-full bg-black/70 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
            {sourceLabel}
          </span>
        </div>
      </div>

      <div className="space-y-1 p-4">
        <h2 className="line-clamp-2 text-sm font-semibold text-slate-900">
          {title}
        </h2>
        <p className="line-clamp-2 text-xs text-slate-600">
          {address || "—"}
        </p>
        <div className="pt-1 text-sm font-semibold text-slate-900">
          {formatEuro(price)}
        </div>
      </div>
    </Link>
  );
}
