import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const BASE = "https://mcdowell.dev";

function get(path: string, init?: RequestInit) {
  return exports.default.fetch(new Request(`${BASE}${path}`, { redirect: "manual", ...init }));
}

describe("homepage", () => {
  it("serves the HTML with security headers", async () => {
    const res = await get("/");
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("text/html");
    expect(res.headers.get("Content-Security-Policy")).toContain("default-src 'self'");
    expect(res.headers.get("Content-Security-Policy")).toContain("frame-ancestors 'none'");
    expect(res.headers.get("Strict-Transport-Security")).toContain("max-age=");
    expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(res.headers.get("Cache-Control")).toBe("public, max-age=0, must-revalidate");
    expect(res.headers.has("ETag")).toBe(false);

    const html = await res.text();
    expect(html).toContain("Ryan McDowell");
    expect(html).toContain(`<span data-edge="year">${new Date().getUTCFullYear()}</span>`);
  });

  it("stamps the Cloudflare colo into the console chrome and footer", async () => {
    const req = new Request(`${BASE}/`, { cf: { colo: "LHR" } } as RequestInit);
    const html = await (await exports.default.fetch(req)).text();
    expect(html).toContain('data-edge="colo">LHR</span>');
    expect(html.match(/data-edge="colo">LHR<\/span>/g)?.length).toBeGreaterThanOrEqual(2);
    expect(html).not.toContain("the edge</span>");
  });

  it("renders the content module into the page", async () => {
    const html = await (await get("/")).text();
    // Stack: five discipline rows with their tools and the two real figures.
    expect(html.match(/<li class="block is-(endpoint|m365|identity|observability|automation)"/g)?.length).toBe(5);
    expect(html).toContain("Microsoft Intune");
    expect(html).toContain("SentinelOne");
    expect(html).toContain("35,000+");
    expect(html).toContain("<b>10,000+</b><span>Intune-managed devices</span>");
    expect(html).toContain("<li>Windows 365</li>");
    // Services: six specialisms. Technology partners: the vendors behind the stack.
    expect(html.match(/<li class="service is-/g)?.length).toBe(6);
    expect(html).toContain("Identity &amp; zero trust");
    for (const vendor of ["Microsoft", "SentinelOne", "Datadog", "Palo Alto Networks", "Check Point", "NinjaOne", "Cloudflare", "GitHub", "Aikido Security"]) {
      expect(html).toContain(`<h4 class="partner-name">${vendor}</h4>`);
    }
    // Career path, grouped by employer, most recent first, no dates.
    expect(html.indexOf("Netix Digital</a></h3>")).toBeLessThan(html.indexOf("NEXT Retail</h3>"));
    expect(html).toContain("Cyber Security Architect");
    expect(html).toContain("Workplace Technology Lead");
    expect(html).not.toMatch(/\b20[12]\d\s*[–—-]\s*(20[12]\d|present)/i);
    // Personal projects link out to their own sites.
    expect(html).toContain('<img class="project-icon" src="/projects/pokehub.svg"');
    expect(html).toContain('<img class="project-icon" src="/projects/f1-observer.svg"');
    expect(html).toContain('href="https://pokehub.wiki" target="_blank" rel="noopener"');
    expect(html).toContain('href="https://f1.observer" target="_blank" rel="noopener"');
    expect(html).toContain('href="https://f1.observer/architecture" target="_blank" rel="noopener"');
    expect(html).toContain("<li>Durable Objects</li>");
    // Links and the completed first console session for readers without JavaScript.
    expect(html).toContain('href="/ryan-mcdowell.vcf" download');
    expect(html).toContain("Connect-MgGraph");
    expect(html).toContain('<span class="t-kv-v">Modern Workplace Solutions Architect</span>');
    // Console tabs form a tablist, one per discipline.
    expect(html.match(/role="tab"/g)?.length).toBe(5);
    for (const d of ["endpoint", "m365", "automation", "identity", "observability"]) {
      expect(html).toMatch(new RegExp(`<button class="tab is-${d}( is-active)?" role="tab"`));
    }
  });

  it("carries the Systems brand metadata", async () => {
    const html = await (await get("/")).text();
    expect(html).toContain('<meta name="theme-color" content="#1A0D24">');
    expect(html).toContain('<meta property="og:image" content="https://mcdowell.dev/brand/og.png">');
    expect(html).toContain('<link rel="icon" href="/brand/favicon.svg" type="image/svg+xml">');
    expect(html).toContain('<link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">');
    expect(html).toContain('"image": "https://mcdowell.dev/brand/og.png"');
    // The RM monogram is the header mark on every page.
    for (const path of ["/", "/does-not-exist"]) {
      const page = await (await get(path, { headers: { "Sec-Fetch-Mode": "navigate" } })).text();
      expect(page).toContain('<svg class="brand-mark"');
      expect(page).not.toContain("mark-shield");
    }
  });

  it("keeps every page free of inline scripts and styles, so the CSP holds", async () => {
    for (const path of ["/", "/does-not-exist"]) {
      const html = await (await get(path, { headers: { "Sec-Fetch-Mode": "navigate" } })).text();
      expect(html).not.toMatch(/<style[\s>]/);
      expect(html).not.toMatch(/ style="/);
      expect(html).not.toMatch(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)/);
      expect(html).not.toMatch(/\bon[a-z]+="/);
    }
  });

  it("sends no body for HEAD", async () => {
    const res = await get("/", { method: "HEAD" });
    expect(res.status).toBe(200);
    expect(await res.text()).toBe("");
  });
});

describe("static assets", () => {
  it.each([
    "/fonts/space-grotesk-latin-wght-normal.woff2",
    "/fonts/inter-latin-wght-normal.woff2",
    "/fonts/jetbrains-mono-latin-wght-normal.woff2",
  ])("serves %s with an immutable cache", async (path) => {
    const res = await get(path);
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toContain("immutable");
    await res.arrayBuffer();
  });

  it("serves every brand asset the page references", async () => {
    const html = await (await get("/")).text();
    const referenced = new Set<string>();
    for (const m of html.matchAll(/(?:href|src|content)="(?:https:\/\/mcdowell\.dev)?(\/(?:brand\/[^"?]+|favicon\.ico|site\.webmanifest|fonts\/[^"?]+))/g)) {
      referenced.add(m[1] ?? "");
    }
    expect([...referenced].sort()).toEqual([
      "/brand/apple-touch-icon.png",
      "/brand/favicon.svg",
      "/brand/og.png",
      "/brand/symbol-dark.svg",
      "/favicon.ico",
      "/fonts/inter-latin-wght-normal.woff2",
      "/fonts/jetbrains-mono-latin-wght-normal.woff2",
      "/fonts/space-grotesk-latin-wght-normal.woff2",
      "/site.webmanifest",
    ]);
    for (const path of referenced) {
      const res = await get(path);
      expect(res.status, path).toBe(200);
      await res.arrayBuffer();
    }
  });

  it("serves a manifest whose icons resolve and use the brand colours", async () => {
    const res = await get("/site.webmanifest");
    expect(res.status).toBe(200);
    const manifest = (await res.json()) as { theme_color: string; background_color: string; icons: { src: string; sizes: string }[] };
    expect(manifest.theme_color).toBe("#1A0D24");
    expect(manifest.background_color).toBe("#1A0D24");
    expect(manifest.icons.map((i) => i.sizes)).toEqual(["any", "192x192", "512x512"]);
    for (const icon of manifest.icons) {
      const iconRes = await get(icon.src);
      expect(iconRes.status, icon.src).toBe(200);
      await iconRes.arrayBuffer();
    }
  });

  it("no longer serves the pre-rebrand assets", async () => {
    for (const path of ["/og.png", "/favicon.svg", "/apple-touch-icon.png", "/fonts/geist-latin-wght-normal.woff2"]) {
      const res = await get(path);
      expect(res.status, path).toBe(404);
      await res.arrayBuffer();
    }
  });

  it("caches versioned vendor scripts immutably", async () => {
    const res = await get("/vendor/gsap-3.15.0.min.js");
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("javascript");
    expect(res.headers.get("Cache-Control")).toContain("immutable");
    await res.arrayBuffer();
  });

  it("serves CSS as revalidate-every-load with security headers", async () => {
    const res = await get("/styles.css");
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("text/css");
    expect(res.headers.get("Cache-Control")).toBe("public, max-age=0, must-revalidate");
    expect(res.headers.get("X-Frame-Options")).toBe("DENY");
    await res.text();
  });
});

describe("routing", () => {
  it.each([
    ["/linkedin", "https://www.linkedin.com/in/rynm/"],
    ["/in", "https://www.linkedin.com/in/rynm/"],
    ["/github", "https://github.com/n3tixrm"],
    ["/GH/", "https://github.com/n3tixrm"],
    ["/netix", "https://netix.digital"],
  ])("redirects %s", async (path, location) => {
    const res = await get(path);
    expect(res.status).toBe(302);
    expect(res.headers.get("Location")).toBe(location);
  });

  it.each(["/constructor", "/__proto__", "/toString", "/hasOwnProperty"])("does not treat %s as a short link", async (path) => {
    const res = await get(path, { headers: { "Sec-Fetch-Mode": "navigate" } });
    expect(res.status).toBe(404);
    expect(res.headers.has("Location")).toBe(false);
    await res.text();
  });

  it("redirects www to the apex, keeping path and query", async () => {
    const res = await exports.default.fetch(
      new Request("https://www.mcdowell.dev/some/path?x=1", { redirect: "manual" }),
    );
    expect(res.status).toBe(301);
    expect(res.headers.get("Location")).toBe("https://mcdowell.dev/some/path?x=1");
  });

  it("rejects non-GET methods", async () => {
    const res = await get("/", { method: "POST", body: "x" });
    expect(res.status).toBe(405);
    expect(res.headers.get("Allow")).toBe("GET, HEAD");
  });

  it("serves the 404 page with the requested path stamped in", async () => {
    const res = await get("/does-not-exist", { headers: { "Sec-Fetch-Mode": "navigate" } });
    expect(res.status).toBe(404);
    const html = await res.text();
    expect(html).toContain("Access <em>blocked.</em>");
    expect(html).toContain('data-edge="path">/does-not-exist</span>');
  });

  it("escapes the requested path in the 404 page", async () => {
    const res = await get("/%3Cscript%3Ealert(1)%3C/script%3E", { headers: { "Sec-Fetch-Mode": "navigate" } });
    const html = await res.text();
    expect(html).not.toContain("<script>alert(1)</script>");
  });
});

describe("content rendering", () => {
  it("has a renderer for every data-render slot, and a slot for every renderer", async () => {
    const { RENDERERS } = await import("../src/render");
    const source = await (await env.ASSETS.fetch(new Request(`${BASE}/`))).text();
    const slots = new Set([...source.matchAll(/data-render="([^"]+)"/g)].map((m) => m[1]));
    expect([...slots].sort()).toEqual(Object.keys(RENDERERS).sort());
  });

  it("ships valid Person structured data", async () => {
    const html = await (await get("/")).text();
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    const data = JSON.parse(json ?? "null") as Record<string, unknown>;
    expect(data["@type"]).toBe("Person");
    expect(data.givenName).toBe("Ryan");
    expect(data.familyName).toBe("McDowell");
    expect(data.sameAs).toContain("https://www.linkedin.com/in/rynm/");
  });
});

describe("contact card", () => {
  it("sends headers but no body for HEAD", async () => {
    const res = await get("/vcard", { method: "HEAD" });
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("text/vcard; charset=utf-8");
    expect(await res.text()).toBe("");
  });

  it.each(["/vcard", "/ryan-mcdowell.vcf"])("serves a vCard at %s", async (path) => {
    const res = await get(path);
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("text/vcard; charset=utf-8");
    expect(res.headers.get("Content-Disposition")).toContain("ryan-mcdowell.vcf");
    const card = await res.text();
    expect(card.startsWith("BEGIN:VCARD\r\nVERSION:4.0\r\n")).toBe(true);
    expect(card).toContain("FN:Ryan McDowell\r\n");
    expect(card.endsWith("END:VCARD\r\n")).toBe(true);
  });
});
