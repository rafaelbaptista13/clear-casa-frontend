/**
 * Backend base URL (FastAPI). Set in `.env.local`:
 * `NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:8000`
 *
 * Node SSR often resolves `localhost` to IPv6 (::1) while uvicorn binds to 127.0.0.1,
 * which causes `fetch failed` / ECONNREFUSED — we normalize localhost → 127.0.0.1.
 */
export function getBackendUrl() {
  const u = process.env.NEXT_PUBLIC_BACKEND_URL;
  if (!u || !String(u).trim()) {
    return null;
  }
  let out = String(u).trim().replace(/\/$/, "");
  try {
    const parsed = new URL(out);
    const normalizedHostname = parsed.hostname.replace(/^\[(.*)\]$/, "$1");
    if (normalizedHostname === "localhost" || normalizedHostname === "::1") {
      parsed.hostname = "127.0.0.1";
      out = parsed.toString().replace(/\/$/, "");
    }
  } catch {
    // leave out as-is if not a valid URL
  }
  return out;
}

function unwrapFetchError(err, url) {
  const msg = err instanceof Error ? err.message : String(err);
  const cause = err instanceof Error && err.cause;
  const causeBit =
    cause instanceof Error
      ? ` ${cause.message}${cause.code ? ` (${cause.code})` : ""}`
      : cause
        ? ` ${String(cause)}`
        : "";
  return `${msg}${causeBit} — tried ${url}`;
}

/**
 * @returns {Promise<{ env: string, count: number, items: object[] }>}
 */
export async function fetchMasterListings() {
  const base = getBackendUrl();
  if (!base) {
    throw new Error(
      "NEXT_PUBLIC_BACKEND_URL is not set. Add it to frontend/.env.local (see .env.example)."
    );
  }
  const url = `${base}/master-listings`;
  let res;
  try {
    res = await fetch(url, { cache: "no-store" });
  } catch (err) {
    throw new Error(unwrapFetchError(err, url));
  }
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GET /master-listings failed (${res.status}): ${text || res.statusText}`);
  }
  return res.json();
}

/**
 * @param {string} masterId
 * @returns {Promise<{ env: string, item: object }>}
 */
export async function fetchMasterListingById(masterId) {
  const base = getBackendUrl();
  if (!base) {
    throw new Error(
      "NEXT_PUBLIC_BACKEND_URL is not set. Add it to frontend/.env.local (see .env.example)."
    );
  }
  const url = `${base}/master-listings/${encodeURIComponent(masterId)}`;
  let res;
  try {
    res = await fetch(url, { cache: "no-store" });
  } catch (err) {
    throw new Error(unwrapFetchError(err, url));
  }
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GET /master-listings/${masterId} failed (${res.status}): ${text || res.statusText}`);
  }
  return res.json();
}
