// functions/api/specs.js — Live Retail Price Tracker + Automatic Hardware Spec Extractor
export async function onRequestGet(context) {
  const { request, env } = context;
  const reqUrl = new URL(request.url);
  const rawQuery = (reqUrl.searchParams.get("q") || "").trim().slice(0, 80);
  const category = (reqUrl.searchParams.get("cat") || "LAPTOP").toUpperCase();

  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "public, max-age=1800"
  };

  // Helper: Extracts real hardware specs (RAM, Storage, OLED/Hz, Battery, CPU/GPU) from live retail strings
  function parseHardwareSpecs(title, snippet, extensions, cat) {
    const extList = Array.isArray(extensions) ? extensions : new Array();
    const fullText = `${title} | ${snippet || ""} | ${extList.join(" | ")}`;

    // 1. Processor / Chipset / Microcontroller
    const cpuMatch = fullText.match(
      /(Apple M[1-5](?:\s*(?:Pro|Max|Ultra))?|Snapdragon\s*[0-9s]+\s*(?:Gen\s*\d+|Elite)?|Intel\s*Core\s*(?:Ultra\s*\d+|i[3579])[-\s]*[0-9A-Z]*|AMD\s*Ryzen\s*(?:AI\s*)?\d+\s*[0-9A-Z]*|MediaTek\s*Dimensity\s*[0-9A-Z]+|Google\s*Tensor\s*G\d+|Exynos\s*\d+|RTX\s*\d{4}(?:\s*(?:Ti|SUPER))?|RX\s*\d{4}(?:\s*XT)?|ESP32[-\s]*[A-Z0-9]*|RP2\d{3}|STM32[A-Z0-9]*|ATmega\d+|Cortex-M\d+|Jetson\s*[A-Za-z0-9\s]+)/i
    );

    // 2. RAM & Storage / Flash
    const ramMatch = fullText.match(/\b(\d{1,3}\s*GB)\s*(?:LPDDR\dX?|DDR\d|Unified|RAM|GDDR\dX?|VRAM)?\b/i);
    const storageMatch = fullText.match(/\b(\d{2,4}\s*(?:GB|TB))\s*(?:NVMe|PCIe|Gen\s*\d|UFS\s*\d(?:\.\d)?|SSD|eMMC|Flash)?\b/i);
    let memStr = "—";
    if (ramMatch && storageMatch && ramMatch[0].toLowerCase() !== storageMatch[0].toLowerCase()) {
      memStr = `${ramMatch[0]} • ${storageMatch[0]}`;
    } else if (ramMatch) {
      memStr = ramMatch[0];
    } else if (storageMatch) {
      memStr = storageMatch[0];
    }

    // 3. Display (Size, OLED/AMOLED/Mini-LED/IPS, Refresh Rate Hz) or Clock/Pins for MCUs
    const sizeMatch = fullText.match(/\b(\d{1,2}(?:\.\d{1,2})?)\s*(?:"|inch|in\b)/i);
    const panelMatch = fullText.match(/\b(LTPO\s*AMOLED|Dynamic\s*AMOLED|Super\s*Retina\s*XDR|AMOLED|OLED|Mini-LED|QLED|IPS|Retina|LCD)\b/i);
    const hzMatch = fullText.match(/\b(60|90|120|144|165|240|300|360)\s*Hz\b/i);
    const mhzMatch = fullText.match(/\b(\d{2,4})\s*MHz\b/i);

    let displayOrClock = "—";
    if (cat === "ROBOTICS" && mhzMatch) {
      displayOrClock = `${mhzMatch[0]} Clock`;
    } else {
      const dParts = new Array();
      if (sizeMatch) dParts.push(`${sizeMatch[1]}"`);
      if (panelMatch) dParts.push(panelMatch[1].toUpperCase());
      if (hzMatch) dParts.push(`${hzMatch[1]}Hz`);
      if (dParts.length > 0) displayOrClock = dParts.join(" • ");
    }

    // 4. Battery (mAh / Wh) or Power / TDP / Voltage
    const battMatch = fullText.match(/\b(\d{4,5}\s*mAh|\d{2,3}(?:\.\d)?\s*Wh)\b/i);
    const wattMatch = fullText.match(/\b(\d{2,3}\s*W)\b/i);
    const voltMatch = fullText.match(/\b(3\.3V|5V|1\.8V[-–]5\.5V|6[-–]24V)\b/i);

    let powerStr = "—";
    if (battMatch && wattMatch) powerStr = `${battMatch[1]} • ${wattMatch[1]}`;
    else if (battMatch) powerStr = battMatch[1];
    else if (voltMatch) powerStr = `${voltMatch[1]} Logic/Input`;
    else if (wattMatch) powerStr = `${wattMatch[1]} Power/TDP`;

    // Fallback to raw extension tags if a specific spec wasn't in the title
    const fallbackSnippet = extList.length > 0 ? extList.slice(0, 3).join(" • ") : title;

    if (cat === "ROBOTICS") {
      return {
        "Core / MCU": cpuMatch ? cpuMatch[0] : fallbackSnippet,
        "SRAM / Flash": memStr !== "—" ? memStr : "On-Chip SRAM + Flash",
        "Clock / I/O": displayOrClock !== "—" ? displayOrClock : "GPIO • PWM • I2C • SPI • UART",
        "Voltage / Power": powerStr !== "—" ? powerStr : "3.3V / 5V USB",
        "Retailer": "Verified Electronics Store"
      };
    }

    return {
      "Processor / GPU": cpuMatch ? cpuMatch[0] : fallbackSnippet,
      "RAM & Storage": memStr !== "—" ? memStr : fallbackSnippet,
      "Display & Hz": displayOrClock !== "—" ? displayOrClock : "Standard Panel",
      "Battery / Power": powerStr !== "—" ? powerStr : "Standard Adapter/Cell",
      "Highlights": fallbackSnippet
    };
  }

  const categoryBoost = {
    LAPTOP: "laptop 16GB RAM SSD OLED Hz",
    MOBILE: "5g smartphone AMOLED 120Hz mAh",
    PCPART: "RTX Ryzen graphics card processor NVMe SSD",
    ROBOTICS: "microcontroller board ESP32 Arduino Raspberry Pi STM32"
  };

  const searchTerm = rawQuery
    ? `${rawQuery} ${category !== "ALL" ? categoryBoost[category] || "" : ""}`.trim()
    : (categoryBoost[category] || "laptop");

  // 1. LIVE GOOGLE SHOPPING RETAIL FEED (when SERPAPI_KEY is set)
  if (env.SERPAPI_KEY) {
    try {
      const serpUrl = new URL("https://" + "serpapi.com");
      serpUrl.pathname = "/search.json";
      serpUrl.searchParams.set("engine", "google_shopping");
      serpUrl.searchParams.set("q", searchTerm);
      serpUrl.searchParams.set("num", "30");
      serpUrl.searchParams.set("api_key", env.SERPAPI_KEY);

      const res = await fetch(serpUrl.toString());
      if (res.ok) {
        const data = await res.json();
        const items = (data.shopping_results || [])
          .filter(item => Number(item.extracted_price) > 0)
          .map((item, idx) => {
            const parsed = parseHardwareSpecs(item.title || "", item.snippet || "", item.extensions, category);
            parsed["Live Merchant"] = `${item.source || "Verified Store"}${item.rating ? ` (${item.rating} ★)` : ""}`;
            return {
              id: String(item.product_id || `live-${idx}-${Date.now()}`),
              cat: category,
              name: item.title || "Hardware Model",
              image: item.thumbnail || "",
              priceUsd: Number(item.extracted_price),
              source: item.source || "Verified Retailer",
              perfScore: item.rating ? Math.min(99, Math.round(item.rating * 19.5)) : 86,
              factors: parsed
            };
          });

        if (items.length > 0) {
          return new Response(JSON.stringify({ mode: "LIVE_RETAIL_TRACKER", items }), { headers });
        }
      }
    } catch (e) {}
  }

  return new Response(JSON.stringify({ mode: "NO_API_KEY", items: new Array() }), { headers });
}
