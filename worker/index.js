const ORIGINS = new Set([
  "https://bharatcj.tech",
  "https://www.bharatcj.tech",
  "https://bharatcj.qzz.io",
  "https://abcd.bharatcj.qzz.io",
  "https://bharat-cj.vercel.app",
  "http://localhost:3000",
]);

const AUTOMATED =
  /(?<!cu)bot|crawl|spider|slurp|scrap|preview|facebookexternalhit|embedly|whatsapp|lighthouse|pagespeed|headless|phantom|puppeteer|playwright|selenium|python|curl|wget|httpie|okhttp|axios|node-fetch|undici|go-http|java\/|libwww|feedfetcher|google-|googleother|monitor|uptime|pingdom|validator|vercel/i;

const VISITOR_ID = /^[A-Za-z0-9-]{16,64}$/;

const DAY_MS = 86400000;

const NETWORK_DAILY_CAP = 40;

const TOTAL_SQL =
  "SELECT COALESCE(SUM(v), 0) AS total FROM stats WHERE k IN ('base', 'unique')";

const INSERT_SQL =
  "INSERT OR IGNORE INTO visitors (ip_hash, cid_hash, net_hash, first_seen, country) " +
  "SELECT ?1, ?2, ?3, ?4, ?5 " +
  "WHERE (?2 IS NULL OR NOT EXISTS (SELECT 1 FROM visitors WHERE cid_hash = ?2)) " +
  "AND (SELECT COUNT(*) FROM visitors WHERE net_hash = ?3 AND first_seen > ?6) < ?7";

const KNOWN_SQL = "SELECT 1 AS hit FROM visitors WHERE cid_hash = ?1 LIMIT 1";

function cors(origin) {
  if (!ORIGINS.has(origin)) return { Vary: "Origin" };
  return {
    Vary: "Origin",
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

function reply(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...cors(origin),
    },
  });
}

function ipv6Groups(ip) {
  const [head, tail] = ip.toLowerCase().split("::");
  const left = head ? head.split(":") : [];
  const right = tail ? tail.split(":") : [];
  const gap = tail === undefined ? 0 : Math.max(8 - left.length - right.length, 0);
  return [...left, ...Array(gap).fill("0"), ...right].map((g) => g.padStart(4, "0"));
}

function addressKeys(ip) {
  if (ip.includes(".")) {
    const v4 = ip.slice(ip.lastIndexOf(":") + 1);
    return { host: v4, network: `${v4.split(".").slice(0, 3).join(".")}.0/24` };
  }
  const groups = ipv6Groups(ip);
  return {
    host: `${groups.slice(0, 4).join(":")}::/64`,
    network: `${groups.slice(0, 3).join(":")}::/48`,
  };
}

async function digest(value) {
  const bytes = new Uint8Array(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))
  );
  let out = "";
  for (const b of bytes) out += b.toString(16).padStart(2, "0");
  return out;
}

async function total(db) {
  const row = await db.prepare(TOTAL_SQL).first();
  return Number(row?.total ?? 0);
}

async function register(request, env) {
  const origin = request.headers.get("Origin") || "";
  const type = (request.headers.get("Content-Type") || "").toLowerCase();
  if (!ORIGINS.has(origin) || !type.startsWith("application/json")) return "skipped";
  const agent = request.headers.get("User-Agent") || "";
  const ip = request.headers.get("CF-Connecting-IP") || "";
  if (!agent || !ip || AUTOMATED.test(agent)) return "skipped";
  const salt = env.VISIT_SALT;
  if (typeof salt !== "string" || salt.length < 32) {
    throw new Error("VISIT_SALT is not configured");
  }
  let cid = null;
  try {
    const body = await request.json();
    if (body && typeof body.cid === "string" && VISITOR_ID.test(body.cid)) cid = body.cid;
  } catch {
    cid = null;
  }
  const keys = addressKeys(ip);
  const [ipHash, netHash, cidHash] = await Promise.all([
    digest(`${salt}|ip|${keys.host}`),
    digest(`${salt}|net|${keys.network}`),
    cid ? digest(`${salt}|cid|${cid}`) : null,
  ]);
  const now = Date.now();
  const country =
    request.cf && typeof request.cf.country === "string" ? request.cf.country : null;
  const result = await env.DB.prepare(INSERT_SQL)
    .bind(ipHash, cidHash, netHash, now, country, now - DAY_MS, NETWORK_DAILY_CAP)
    .run();
  if (result.meta && result.meta.changes) return "counted";
  if (!cidHash) return "skipped";
  const row = await env.DB.prepare(KNOWN_SQL).bind(cidHash).first();
  return row ? "known" : "skipped";
}

const worker = {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const { pathname } = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors(origin) });
    }
    if (pathname !== "/v1/visits") return reply({ error: "not_found" }, 404, origin);
    if (request.method !== "GET" && request.method !== "POST") {
      return reply({ error: "method_not_allowed" }, 405, origin);
    }
    try {
      const outcome = request.method === "POST" ? await register(request, env) : "skipped";
      return reply(
        {
          total: await total(env.DB),
          counted: outcome === "counted",
          known: outcome !== "skipped",
        },
        200,
        origin
      );
    } catch (err) {
      console.error("visits failed", request.method, err instanceof Error ? err.message : String(err));
      return reply({ error: "unavailable" }, 503, origin);
    }
  },
};

export default worker;
