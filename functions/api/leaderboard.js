export async function onRequestGet({ env }) {
  try {
    const raw = await env.LEADERBOARD_KV.get("top100");
    const players = raw ? JSON.parse(raw) : [];
    // Strip secret owner tokens before sending public leaderboard
    const publicList = players.map(({ name, score }) => ({ name, score }));
    return new Response(JSON.stringify(publicList), {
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
    const token = String(body.token || "").trim().slice(0, 64);

    if (!rawName || rawName === "DD3VV" || !token) {
      return new Response(JSON.stringify({ ok: false, error: "INVALID_CALLSIGN" }), { status: 400 });
    }

    const existingRaw = await env.LEADERBOARD_KV.get("top100");
    let players = existingRaw ? JSON.parse(existingRaw) : [];
    if (!Array.isArray(players)) players = [];

    const existing = players.find((p) => p.name === rawName);
    if (existing) {
      // Block anyone who doesn't match the original creator's secret token
      if (existing.token && existing.token !== token) {
        return new Response(
          JSON.stringify({ ok: false, error: "CALLSIGN_TAKEN" }),
          { status: 403, headers: { "Content-Type": "application/json" } }
        );
      }
      existing.token = token;
      existing.score = Math.max(existing.score, rawScore);
    } else {
      players.push({ name: rawName, score: rawScore, token });
    }

    players = players
      .sort((a, b) => b.score - a.score)
      .slice(0, 100);

    await env.LEADERBOARD_KV.put("top100", JSON.stringify(players));

    const publicList = players.map(({ name, score }) => ({ name, score }));
    return new Response(JSON.stringify(publicList), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "SERVER_ERROR" }), { status: 500 });
  }
}
