<a href="https://rkv-07.github.io/RKV-07/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
    <img src="assets/header-light.svg" width="100%" alt="RKV-07. I build AI agents and full-stack tools. Below the name, a heartbeat trace drawn from a year of GitHub contributions.">
  </picture>
</a>

<p align="center"><sub>That heartbeat is real: one beat per week of my GitHub contributions, drawn on 30 December 2026.</sub></p>

<h3 align="center">
  <a href="https://rkv-07.github.io/RKV-07/">Portfolio</a> &nbsp;·&nbsp;
  <a href="https://rkv-07.bearblog.dev/">Blog</a> &nbsp;·&nbsp;
  <a href="https://devpost.com/rishikeshvarma2007">Devpost</a>
</h3>

I'm an SDE 1 at **newtonJEE Technology Private Limited**, working mostly in Python, TypeScript and Rust. I like software where the rules live in code and the model only explains the answer.

### Go on, break something

Each of these has a small demo [on my site](https://rkv-07.github.io/RKV-07/#projects).

| | What it does | Try it |
|:--|:--|:--|
| **[Collateral](https://github.com/RKV-07/Collateral)** | Warns you before a margin call, and says which shares to sell first | [Crash the market](https://rkv-07.github.io/RKV-07/#collateral) |
| **[Shaadi Seating](https://github.com/RKV-07/Shaadi-Seating-Solver)** | Fits late wedding guests in by moving as few people as possible | [Invite a late uncle](https://rkv-07.github.io/RKV-07/#shaadi-seating) |
| **[easysort](https://github.com/RKV-07/easysort)** | Turns a messy Downloads folder into a tidy archive | [Clean up the mess](https://rkv-07.github.io/RKV-07/#easysort) |

### Also on the bench

- **[Slack Action Bot](https://github.com/RKV-07/Slack-Action-Bot)** reviews pull requests and sets reminders without leaving Slack.
- **[FINCAI](https://github.com/RKV-07/FINCAI)** tells you whether that purchase was worth it, and why.
- **[Farepulse](https://github.com/RKV-07/Farepulse)** is an airfare price index for India.
- **[ECG signal processing](https://github.com/RKV-07/ecg-sigproc-dl)** asks what a deep model should really see in a heartbeat. In progress.

<details>
<summary><b>How this page and the site are built</b></summary>
<br>

The portfolio is [Astro](https://astro.build) with plain CSS and small scripts. The header above is an SVG generated from my contribution data.

```bash
npm install
npm run dev                         # local site
npm run build && npm test           # build, then browser tests
GITHUB_TOKEN=... npm run refresh    # update contributions and posts
npm run readme-art                  # redraw the header
```

Edit the words in `src/data/profile.ts` and `src/data/projects.ts`. Every push to `main` deploys to GitHub Pages, and a daily run picks up new posts and contributions.

</details>
