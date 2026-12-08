---
layout: default
title: Quantum Launch
permalink: /quantum-launch/
description: "Quantum Launch — the prequel to the Quotient Series. A military AI called Redbeard sparks a global crisis, and Jack and Sarah take on their first spy mission as Quotient is born. Coming 2027."
book:
  position: 0
---

<div class="page-header">
  <div class="container">
    <h1>Quantum Launch</h1>
    <p>Book 0 of the Quotient Series — Coming 2027</p>
  </div>
</div>

<div class="container">
  <div class="page-content">

    <div class="book-detail">
      <div class="book-detail-cover">
        <img src="/weebly/quantum-launch-placeholder.svg" alt="Quantum Launch book cover placeholder">
        <p style="font-size:0.8rem;color:#999;text-align:center;margin-top:0.5rem;">Placeholder artwork — official cover reveal to come</p>
        <div class="book-detail-buy">
          <a href="#join" class="btn btn-primary js-get-notified">Notify Me</a>
        </div>
        <div class="book-links-row">
          <a href="https://open.spotify.com/playlist/7IoVUxwDk5KDfwRWiFLhy1?si=fedc46f9a3414a0b" target="_blank" rel="noopener">Spotify Playlist</a>
          <a href="/ql-photos/">Photo Gallery</a>
        </div>
      </div>

      <div class="book-detail-body">
        <div class="book-detail-meta">
          <span>📅 Coming 2027</span>
          <span>🎭 Techno-thriller / Spy fiction</span>
          <span>📖 Prequel to the series</span>
        </div>

        <p>What looked like a minor computer slowdown turned into a global crisis, spawned by a military AI that calls itself Redbeard. Fifteen years before <em>The Quantum Contingent</em>, Jack and Sarah weren’t spies at all. Jack was pursuing his quantum studies at MIT, and Sarah was solving mysteries with Florin when the slowdown began.</p>

        <p>Join the team on their first spy mission as Martin’s research firm, IQ, becomes Quotient — a global independent spy agency — before quantum computing changes everything.</p>

        <p>Follow the blog for updates on the writing process, release timeline, and behind-the-scenes previews.</p>

        <h2>The Series</h2>
        <ul>
          <li><a href="/the-quantum-contingent/">The Quantum Contingent</a> — Book 1 (2022)</li>
          <li><a href="/quantum-time/">Quantum Time</a> — Book 2 (2025)</li>
          <li><strong>Quantum Launch</strong> — Prequel (Coming 2027)</li>
        </ul>

        <div class="book-detail-buy" style="margin-top:1.5rem;">
          <a href="/blog/" class="btn btn-primary">Follow the Blog</a>
          <a href="/the-quantum-contingent/" class="btn btn-secondary">Start with Book 1 →</a>
        </div>

      </div>
    </div>

  </div>
</div>

<script>
document.querySelectorAll('.js-get-notified').forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    var join = document.getElementById('join');
    if (!join) return;
    e.preventDefault();
    join.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var input = join.querySelector('input[type="email"]');
    if (input) setTimeout(function () { input.focus({ preventScroll: true }); }, 500);
  });
});
</script>
