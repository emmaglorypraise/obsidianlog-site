// ObsidianLog marketing site — tab switching + live stats.
// No build step, no framework: this is the entire client-side behavior.

(function tabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.querySelector(`[data-panel="${btn.dataset.tab}"]`).classList.add("active");
    });
  });
})();

// Compact number formatting: 1234 -> "1.2k"
function fmt(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return String(n);
}

async function loadStats() {
  const starsEl = document.getElementById("stat-stars");
  const downloadsEl = document.getElementById("stat-downloads");
  const cratesEl = document.getElementById("stat-crates");

  // GitHub stars
  try {
    const res = await fetch("https://api.github.com/repos/emmaglorypraise/ObsidianLog");
    const data = await res.json();
    starsEl.textContent = fmt(data.stargazers_count);
  } catch (e) {
    starsEl.parentElement.style.display = "none";
  }

  // Total release-asset downloads, across every release
  try {
    const res = await fetch("https://api.github.com/repos/emmaglorypraise/ObsidianLog/releases");
    const releases = await res.json();
    const total = releases.reduce(
      (sum, r) => sum + r.assets.reduce((s, a) => s + a.download_count, 0),
      0
    );
    downloadsEl.textContent = fmt(total);
  } catch (e) {
    downloadsEl.parentElement.style.display = "none";
  }

  // crates.io downloads, summed across the four published crates
  try {
    const names = ["obsidianlog-core", "obsidianlog-store", "obsidianlog-ingest", "obsidianlog-cli"];
    const results = await Promise.all(
      names.map((n) => fetch(`https://crates.io/api/v1/crates/${n}`).then((r) => r.json()))
    );
    const total = results.reduce((sum, r) => sum + (r.crate ? r.crate.downloads : 0), 0);
    cratesEl.textContent = fmt(total);
  } catch (e) {
    cratesEl.parentElement.style.display = "none";
  }
}

loadStats();
