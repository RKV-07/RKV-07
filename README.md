<a href="https://rkv-07.github.io/RKV-07/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg"><img src="assets/header-light.svg" width="100%" alt="RKV-07. I build AI agents and full-stack tools. Below the name, a heartbeat trace drawn from a year of GitHub contributions."></picture></a>

<p align="center"><sub>That heartbeat is real: one beat per week of my GitHub contributions, as of 30 December 2026.</sub></p>

<h3 align="center">
  <a href="https://rkv-07.github.io/RKV-07/">Portfolio</a> &nbsp;·&nbsp;
  <a href="https://rkv-07.bearblog.dev/">Blog</a> &nbsp;·&nbsp;
  <a href="https://devpost.com/rishikeshvarma2007">Devpost</a>
</h3>

<p align="center">SDE 1 at <b>newtonJEE Technology Private Limited</b>. Python, TypeScript and Rust.</p>

<a href="https://rkv-07.github.io/RKV-07/#collateral"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/collateral-dark.svg"><img src="assets/collateral-light.svg" width="100%" alt="Collateral warns you before a margin call, and says which shares to sell first. Open the demo."></picture></a>

<a href="https://rkv-07.github.io/RKV-07/#shaadi-seating"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shaadi-seating-dark.svg"><img src="assets/shaadi-seating-light.svg" width="100%" alt="Shaadi Seating fits late wedding guests in by moving as few people as possible. Open the demo."></picture></a>

<a href="https://rkv-07.github.io/RKV-07/#easysort"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/easysort-dark.svg"><img src="assets/easysort-light.svg" width="100%" alt="easysort turns a messy Downloads folder into a tidy archive. Open the demo."></picture></a>

<p align="center">
  Also: <a href="https://github.com/RKV-07/Slack-Action-Bot">Slack Action Bot</a> ·
  <a href="https://github.com/RKV-07/FINCAI">FINCAI</a> ·
  <a href="https://github.com/RKV-07/Farepulse">Farepulse</a> ·
  <a href="https://github.com/RKV-07/ecg-sigproc-dl">ECG signals</a>
</p>

<details>
<summary><sub>How this is built</sub></summary>
<br>

The portfolio is [Astro](https://astro.build) with plain CSS and small scripts. The artwork above is plain animated SVG drawn by `scripts/readme-art.mjs`. The heartbeat uses my contribution data, and the wedding guests move where the seating solver in `src/lib/seating.ts` sends them.

```bash
npm install
npm run dev                         # local site
npm run build && npm test           # build, then browser tests
GITHUB_TOKEN=... npm run refresh    # update contributions and posts
npm run readme-art                  # redraw this artwork
```

Edit the words in `src/data/profile.ts` and `src/data/projects.ts`. Every push to `main` deploys to GitHub Pages, and a daily run picks up new posts and contributions.

</details>
