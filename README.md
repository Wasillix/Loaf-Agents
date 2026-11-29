# Loaf / Agents

Loaf's AI department: a team of Claude Code agents that works like a small creative agency. You talk to the **Manager**. It turns your request into a spec, runs the team, checks every file the team makes, and brings the work back to you.

| Agent | Sub-unit | Does |
|---|---|---|
| Manager | Loaf / Agents | The Claude Code session itself (see `CLAUDE.md`). Takes requests, runs jobs, reviews the work. |
| Translator | Loaf / Agents | Turns a casual request into a structured `spec.json`, and flags what's missing. |
| Strategist | Loaf / Strategy | Pitches, campaign routes, content calendars, competitor checks. |
| Copywriter | Loaf / Media | Captions and on-image text, English first with Arabic beneath. |
| Designer | Loaf / Studio | Visuals at exact sizes (HTML rendered to PNG), or a client's own toolkit when they have one. |
| Video Editor | Loaf / Motion | Reels and promos, plus shot lists and AI video prompts. |
| Publisher | Loaf / Media | Publish packs and scheduling. It posts only after an explicit yes. |

Every job runs **Mix → Knead → Rise → Bake**: brief, spec, make, review.

## What's in here

- `CLAUDE.md`: the Manager's instructions (how a job runs, brand rules, approvals).
- `.claude/agents/`: one role file per agent.
- `specs/templates/`: one spec template per job type: `diwan_offers`, `weekly_offer_post`, `pitch`, `reel`, `publish`.
- `tools/render.mjs`: renders an HTML design to a PNG with headless Chrome or Edge.
- `tools/unwrap.mjs`: restores files uploaded from the office page.
- `office/index.html`: the live office, a miniature of the team at work. It's published as a claude.ai artifact and can be installed as a desktop app.
- `jobs/`: one folder per job. **Not in the repo.** Client work stays on the machine that made it.

## Setup for a teammate

1. Install [Claude Code](https://claude.com/claude-code), Node 20+ and Google Chrome. For Diwan offer builds you also need Python 3 (with Pillow) and ffmpeg.
2. Clone the repo and run `npm install` in it. That installs Playwright, which Diwan's render scripts use with your installed Chrome.
3. Open Claude Code in the folder. The session becomes the Manager.
4. **Paths to change.** `CLAUDE.md` and the role files point to Waseem's machine:
   - the Obsidian memory vault (`D:\00 Claude\Claude Memory\Claude Memory`);
   - the Branding vault (`D:\00 Claude\Obsidian Vault\Vault\Branding\`);
   - the Diwan playbook and toolkit (`D:\Diwan\...`).

   Point these at your own copies, or ask Waseem for access.
5. **The live office.** It's a private claude.ai artifact owned by Waseem, so ask him to share it with you. Only the owner's sessions update it.

## Rules the team keeps

- Nothing is posted, published, sent to a client or emailed, and no money is spent on paid generation, without Waseem's explicit yes.
- A client's own playbook and brand files override the team's defaults.
- The brand is **Loaf**, never "Loaf Media". For client work, the client's brand leads.
