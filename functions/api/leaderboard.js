export async function onRequestGet({ env }) {
  try {
    const raw = await env.LEADERBOARD_KV.get("top100");
    const players = raw ? JSON.parse(raw) : [];
    return new Response(JSON.stringify(players), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });
  } catch (err) {
    return new Response(JSON.stringify([]), {
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const rawName = String(body.name || "").trim().toUpperCase().slice(0, 12);
    const rawScore = Math.max(0, Math.floor(Number(body.score) || 0));

    if (!rawName || rawName === "DD3VV") {
      return new Response(JSON.stringify({ ok: false }), { status: 400 });
    }

    const existingRaw = await env.LEADERBOARD_KV.get("top100");
    let players = existingRaw ? JSON.parse(existingRaw) : [];
    if (!Array.isArray(players)) players = [];

    const existing = players.find((p) => p.name === rawName);
    if (existing) {
      existing.score = Math.max(existing.score, rawScore);
    } else {
      players.push({ name: rawName, score: rawScore });
    }

    players = players
      .sort((a, b) => b.score - a.score)
      .slice(0, 100);

    await env.LEADERBOARD_KV.put("top100", JSON.stringify(players));

    return new Response(JSON.stringify(players), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to save score" }), { status: 500 });
  }
}
