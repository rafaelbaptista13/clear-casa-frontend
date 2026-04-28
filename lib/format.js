/** @param {string} id */
export function placeholderListingImage(id) {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) {
    h = (h + id.charCodeAt(i)) % 3;
  }
  return `/demo-images/listing-${h + 1}.svg`;
}

function normalizedBackendBaseUrl() {
  const raw = process.env.NEXT_PUBLIC_BACKEND_URL;
  if (!raw || !String(raw).trim()) {
    return null;
  }
  let out = String(raw).trim().replace(/\/$/, "");
  try {
    const parsed = new URL(out);
    const normalizedHostname = parsed.hostname.replace(/^\[(.*)\]$/, "$1");
    if (normalizedHostname === "localhost" || normalizedHostname === "::1") {
      parsed.hostname = "127.0.0.1";
      out = parsed.toString().replace(/\/$/, "");
    }
  } catch {
    // keep raw value if parsing fails
  }
  return out;
}

export function imageSrcWithProxy(imageUrl) {
  if (!imageUrl) {
    return null;
  }
  const base = normalizedBackendBaseUrl();
  if (!base) {
    return imageUrl;
  }
  return `${base}/image-proxy?url=${encodeURIComponent(imageUrl)}`;
}

export function formatEuro(value) {
  if (value == null || Number.isNaN(Number(value))) {
    return "—";
  }
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(Number(value));
}
