const gh = (repo: string) => `https://github.com/RKV-07/${repo}`;

export const featured = [
  {
    id: 'collateral',
    name: 'Collateral',
    line: 'Warns you before a margin call, and says which shares to sell first.',
    demoHint: 'Drag to crash the market.',
    points: [
      'Every number, from loan-to-value to wash-sale flags, is computed in plain Python. The model only explains the result.',
      'Sends a Slack alert when an account crosses into High Risk.',
      'Ranks tax lots so a forced sale harvests losses first. It never trades by itself: it proposes, you approve.',
    ],
    tools: 'Python, TypeScript, React, Gemini, Slack',
    repo: gh('Collateral'),
    live: 'https://collateral-rho.vercel.app',
  },
  {
    id: 'shaadi-seating',
    name: 'Shaadi Seating',
    line: 'Fits late wedding guests in by moving as few people as possible.',
    demoHint: 'The cards are printed. Now let someone arrive late.',
    points: [
      'Family rules are written in plain words, then turned into constraints the seating engine can check.',
      'Re-planning treats the current plan as the starting point, so printed place cards mostly stay valid.',
      'Across 20 generated weddings of 400 guests, a late family of six moved between 0 and 5 people, in under 2 seconds.',
    ],
    tools: 'Python, Amazon Bedrock, DynamoDB, AWS Lambda',
    repo: gh('Shaadi-Seating-Solver'),
  },
  {
    id: 'easysort',
    name: 'easysort',
    line: 'Turns a messy Downloads folder into a tidy archive.',
    demoHint: 'Run it on this mess. You can always undo.',
    points: [
      'Dry run is the default. Nothing moves until you ask for it.',
      'Every applied batch is logged, so one command puts everything back.',
      'One Rust binary: an interactive terminal UI for people, a plain CLI for cron.',
    ],
    tools: 'Rust',
    repo: gh('easysort'),
  },
];

export const more = [
  {
    name: 'Slack Action Bot',
    line: 'A LangGraph bot that reviews pull requests, looks up issues and sets reminders from Slack.',
    tools: 'Python, LangGraph, MCP, Semgrep',
    repo: gh('Slack-Action-Bot'),
  },
  {
    name: 'FINCAI',
    line: 'Judges whether a purchase was worth it, with reasons, against your own budget.',
    tools: 'Next.js, FastAPI, multiple AI providers',
    repo: gh('FINCAI'),
  },
  {
    name: 'Farepulse',
    line: 'A real-time airfare price index for India, designed to feed into the Consumer Price Index.',
    tools: 'TypeScript',
    repo: gh('Farepulse'),
  },
  {
    name: 'ECG signal processing',
    line: 'Asking which signal representation helps a deep ECG model most, on the PTB-XL benchmark.',
    tools: 'Python',
    repo: gh('ecg-sigproc-dl'),
    status: 'In progress',
  },
];
