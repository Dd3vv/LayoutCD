# LayoutCD
Just a Layout nothing much.
[layoutcd.html](https://github.com/user-attachments/files/36288187/layoutcd.html)
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SYSTEM // PROJECT ARCHIVE</title>
  <link href="https://googleapis.com" rel="stylesheet">
  <style>
    :root {
      --bg: #05070d;
      --panel: rgba(13, 19, 33, 0.75);
      --cyan: #00f0ff;
      --magenta: #ff2a85;
      --text: #e2e8f0;
      --muted: #64748b;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background-color: var(--bg);
      background-image: 
        linear-gradient(rgba(0, 240, 255, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 240, 255, 0.04) 1px, transparent 1px);
      background-size: 40px 40px;
      color: var(--text);
      font-family: 'JetBrains Mono', monospace;
      min-height: 100vh;
      padding: 2rem;
    }

    .container { max-width: 1100px; margin: 0 auto; }

    header {
      border-left: 3px solid var(--cyan);
      padding-left: 1.2rem;
      margin-bottom: 3rem;
    }

    .status {
      color: var(--cyan);
      font-size: 0.8rem;
      letter-spacing: 2px;
      margin-bottom: 0.4rem;
    }

    h1 {
      font-family: 'Orbitron', sans-serif;
      font-size: 2.2rem;
      letter-spacing: 2px;
      text-transform: uppercase;
      text-shadow: 0 0 15px rgba(0, 240, 255, 0.4);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
      gap: 1.5rem;
    }

    .card {
      background: var(--panel);
      border: 1px solid rgba(0, 240, 255, 0.2);
      border-radius: 6px;
      padding: 1.5rem;
      backdrop-filter: blur(10px);
      position: relative;
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
      clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
    }

    .card:hover {
      transform: translateY(-4px);
      border-color: var(--cyan);
      box-shadow: 0 0 25px rgba(0, 240, 255, 0.15);
    }

    .tag {
      font-size: 0.72rem;
      color: var(--magenta);
      border: 1px solid rgba(255, 42, 133, 0.4);
      padding: 2px 8px;
      display: inline-block;
      margin-bottom: 0.8rem;
    }

    .card h2 {
      font-family: 'Orbitron', sans-serif;
      font-size: 1.2rem;
      margin-bottom: 0.6rem;
      color: #fff;
    }

    .card p {
      color: var(--muted);
      font-size: 0.88rem;
      line-height: 1.5;
      margin-bottom: 1.5rem;
    }

    .actions {
      display: flex;
      gap: 0.8rem;
    }

    .btn {
      flex: 1;
      text-align: center;
      text-decoration: none;
      padding: 0.6rem 0.8rem;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      transition: all 0.2s ease;
    }

    .btn-live {
      background: var(--cyan);
      color: #05070d;
      box-shadow: 0 0 12px rgba(0, 240, 255, 0.4);
    }

    .btn-live:hover { background: #66f7ff; }

    .btn-dl {
      border: 1px solid var(--cyan);
      color: var(--cyan);
    }

    .btn-dl:hover {
      background: rgba(0, 240, 255, 0.12);
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div class="status">● SYSTEM ONLINE // REPOSITORY LINKED</div>
      <h1>Project Nexus</h1>
    </header>

    <main class="grid">
      <!-- Project Card 1 -->
      <article class="card">
        <span class="tag">PYTHON // CV2</span>
        <h2>Gesture FX Engine</h2>
        <p>Real-time webcam gesture recognition with anime visual shaders and spatial audio triggers.</p>
        <div class="actions">
          <a href="https://github.com" target="_blank" class="btn btn-live">View Code</a>
          <a href="https://github.com" target="_blank" class="btn btn-dl">Download</a>
        </div>
      </article>

      <!-- Project Card 2 -->
      <article class="card">
        <span class="tag">WEB APP // LIVE</span>
        <h2>Cyber Synth Interface</h2>
        <p>Interactive browser-based tool deployed on a standalone edge URL.</p>
        <div class="actions">
          <a href="https://pages.dev" target="_blank" class="btn btn-live">Open Online</a>
          <a href="https://github.com" class="btn btn-dl">Download ZIP</a>
        </div>
      </article>
    </main>
  </div>
</body>
</html>
