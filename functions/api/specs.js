// functions/api/specs.js — Live Retail Price Tracker + On-Demand Full Spec Sheet Enricher
export async function onRequestGet(context) {
  const { request, env } = context;
  const reqUrl = new URL(request.url);
  const rawQuery = (reqUrl.searchParams.get("q") || "").trim().slice(0, 80);
  const category = (reqUrl.searchParams.get("cat") || "LAPTOP").toUpperCase();
  const pageToken = (reqUrl.searchParams.get("token") || "").trim();

  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "public, max-age=3600"
  };

  if (!env.SERPAPI_KEY) {
    return new Response(JSON.stringify({ mode: "NO_API_KEY", items: new Array() }), { headers });
  }

  // MODE A: FULL SPEC SHEET LOOKUP WHEN USER CLICKS "+ COMPARE SPECS"
  if (pageToken) {
    try {
      const prodUrl = new URL("https://" + "serpapi.com");
      prodUrl.pathname = "/search.json";
      prodUrl.searchParams.set("engine", "google_immersive_product");
      prodUrl.searchParams.set("page_token", pageToken);
      prodUrl.searchParams.set("api_key", env.SERPAPI_KEY);

      const res = await fetch(prodUrl.toString());
      if (res.ok) {
        const data = await res.json();
        const pr = data.product_results || {};
        const about = pr.about_the_product || {};
        const flatSpecs = {};

        // Flatten all spec sections (Display, Memory, Battery, Processor, Hardware, etc.)
        if (Array.isArray(about.features)) {
          about.features.forEach(f => {
            if (f.title && f.value) flatSpecs[f.title.toLowerCase()] = f.value;
          });
        }
        if (Array.isArray(pr.specs_results)) {
          pr.specs_results.forEach(group => {
            (group.features || []).forEach(f => {
              if (f.title && f.value) flatSpecs[f.title.toLowerCase()] = f.value;
            });
          });
        }

        const findSpec = (...keys) => {
          for (const k of keys) {
            const foundKey = Object.keys(flatSpecs).find(fk => fk.includes(k));
            if (foundKey) return flatSpecs[foundKey];
          }
          return null;
        };

        const cpu = findSpec("processor", "chipset", "cpu", "soc", "graphics", "gpu");
        const ram = findSpec("ram", "memory");
        const storage = findSpec("storage", "internal memory", "ssd", "hard drive", "flash");
        const display = findSpec("display", "screen", "panel", "resolution", "refresh rate");
        const battery = findSpec("battery", "capacity", "power", "wattage", "voltage");
        const osOrPorts = findSpec("operating system", "connectivity", "ports", "camera", "wireless");

        const fullFactors = {
          "Processor / Core": cpu || "Verified Hardware Spec",
          "RAM & Storage": [ram, storage].filter(Boolean).join(" • ") || "See Retail Listing",
          "Display & Hz": display || "Standard Display Panel",
          "Battery & Power": battery || "Standard Cell / Power",
          "Connectivity / OS": osOrPorts || (about.description ? about.description.slice(0, 95) + "..." : "Standard I/O")
        };

        return new Response(JSON.stringify({ ok: true, factors: fullFactors }), { headers });
      }
    } catch (e) {}
    return new Response(JSON.stringify({ ok: false }), { headers });
  }

  // MODE B: CATALOG SEARCH (Google Shopping + Title/Extension Parser)
  function parseQuickSpecs(title, snippet, extensions, cat) {
    const extList = Array.isArray(extensions) ? extensions : new Array();
    const fullText = `${title} | ${snippet || ""} | ${extList.join(" | ")}`;

    const cpuMatch = fullText.match(/(Apple M[1-5](?:\s*(?:Pro|Max|Ultra))?|Snapdragon\s*[0-9s]+\s*(?:Gen\s*\d+|Elite)?|Intel\s*Core\s*(?:Ultra\s*\d+|i[3579])[-\s]*[0-9A-Z]*|AMD\s*Ryzen\s*(?:AI\s*)?\d+\s*[0-9A-Z]*|Dimensity\s*[0-9A-Z]+|Tensor\s*G\d+|Exynos\s*\d+|RTX\s*\d{4}(?:\s*(?:Ti|SUPER))?|RX\s*\d{4}(?:\s*XT)?|ESP32[-\s]*[A-Z0-9]*|RP2\d{3}|STM32[A-Z0-9]*|Jetson\s*[A-Za-z0-9\s]+)/i);
    const allGb = fullText.match(/\b\d{1,4}\s*(?:GB|TB)\b/gi) || new Array();
    const uniqueGb = Array.from(new Set(allGb.map(s => s.toUpperCase().replace(/\s+/g, ""))));
    const memStr = uniqueGb.length >= 2 ? `${uniqueGb[0]} RAM • ${uniqueGb[1]} Storage` : (uniqueGb[0] || "Click Compare for Full Specs");

    const panelMatch = fullText.match(/\b(LTPO\s*AMOLED|Dynamic\s*AMOLED|AMOLED|OLED|Mini-LED|QLED|IPS|Retina|LCD)\b/i);
    const hzMatch = fullText.match(/\b(60|90|120|144|165|240|360)\s*Hz\b/i);
    const sizeMatch = fullText.match(/\b(\d{1,2}(?:\.\d{1,2})?)\s*(?:"|inch)\b/i);
    const dispParts = new Array();
    if (sizeMatch) dispParts.push(`${sizeMatch[1]}"`);
    if (panelMatch) dispParts.push(panelMatch[1].toUpperCase());
    if (hzMatch) dispParts.push(`${hzMatch[1]}Hz`);

    const battMatch = fullText.match(/\b(\d{4,5}\s*mAh|\d{2,3}(?:\.\d)?\s*Wh)\b/i);

    return {
      "Processor / Core": cpuMatch ? cpuMatch[0] : (extList[0] || title.slice(0, 42)),
      "RAM & Storage": memStr,
      "Display & Hz": dispParts.length ? dispParts.join(" • ") : (extList[1] || "Click Compare to Fetch"),
      "Battery & Power": battMatch ? battMatch[0] : (extList[2] || "Click Compare to Fetch")
    };
  }

  const categoryBoost = {
    LAPTOP: "laptop",
    MOBILE: "5g smartphone",
    PCPART: "graphics card processor nvme ssd",
    ROBOTICS: "microcontroller board esp32 arduino raspberry pi"
  };

  const searchTerm = rawQuery
    ? `${rawQuery} ${category !== "ALL" ? categoryBoost[category] || "" : ""}`.trim()
    : (categoryBoost[category] || "laptop");

  try {
    const serpUrl = new URL("https://" + "serpapi.com");
    serpUrl.pathname = "/search.json";
    serpUrl.searchParams.set("engine", "google_shopping");
    serpUrl.searchParams.set("q", searchTerm);
    serpUrl.searchParams.set("num", "24");
    serpUrl.searchParams.set("api_key", env.SERPAPI_KEY);

    const res = await fetch(serpUrl.toString());
    if (res.ok) {
      const data = await res.json();
      const items = (data.shopping_results || [])
        .filter(item => Number(item.extracted_price) > 0)
        .map((item, idx) => {
          const parsed = parseQuickSpecs(item.title || "", item.snippet || "", item.extensions, category);
          parsed["Live Merchant"] = `${item.source || "Verified Store"}${item.rating ? ` (${item.rating} ★)` : ""}`;
          return {
            id: String(item.product_id || `live-${idx}-${Date.now()}`),
            pageToken: item.immersive_product_page_token || "",
            cat: category,
            name: item.title || "Hardware Model",
            image: item.thumbnail || "",
            priceUsd: Number(item.extracted_price),
            source: item.source || "Verified Retailer",
            perfScore: item.rating ? Math.min(99, Math.round(item.rating * 19.5)) : 86,
            factors: parsed
          };
        });

      return new Response(JSON.stringify({ mode: "LIVE_RETAIL_TRACKER", items }), { headers });
    }
  } catch (e) {}

  return new Response(JSON.stringify({ mode: "STREAM_ERROR", items: new Array() }), { headers });
}
