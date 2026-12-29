const KEY = 'mmw-geo'; // kept for this visit only, so every new visit is checked again
const SOURCES = ['https://get.geojs.io/v1/ip/country.json', 'https://api.country.is/'];

/** Approximate country from the visitor's IP address; null when it cannot be found. Never asks for GPS location. */
export async function detectCountry(): Promise<string | null> {
  try {
    const code = sessionStorage.getItem(KEY);
    if (code && /^[A-Z]{2}$/.test(code)) return code;
  } catch { /* private mode */ }
  for (const url of SOURCES) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(3000), referrerPolicy: 'no-referrer' });
      if (!res.ok) continue;
      const code = ((await res.json()) as { country?: unknown }).country;
      if (typeof code !== 'string' || !/^[A-Z]{2}$/.test(code)) continue;
      try { sessionStorage.setItem(KEY, code); } catch { /* private mode */ }
      return code;
    } catch { /* try the next source */ }
  }
  return null;
}
