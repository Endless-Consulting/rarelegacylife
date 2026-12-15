# Rare Legacy design system

Started 2026-12-15 (Chris: "moving in the SERG direction on the design infrastructure", without copying SERG's look). It borrows how
SERG is built: one theme file, colours that each have one job, and shared pieces every page uses. The look stays Rare Legacy's:
light, warm cream and black, Playfair headings, Inter text, sized for readers 55 and older.

## Where it lives

`src/app/theme.css`, imported by `globals.css`. Use its Tailwind names or classes, never a hex value in a component.

| Token | Tailwind | Job |
| --- | --- | --- |
| `--ink`, `--ink-soft`, `--ink-muted` | `text-ink`, `text-ink-soft`, `text-ink-muted` | Headings and body, secondary text, small print |
| `--paper`, `--canvas`, `--canvas-warm` | `bg-paper`, `bg-canvas` | Cards, page background |
| `--line`, `--line-strong` | `border-line`, `border-line-strong` | Card edges, field and choice edges |
| `--brand`, `--brand-soft` | `text-brand`, `bg-brand-soft` | Identity: icons, labels, rules. Never a button |
| `--action`, `--action-hover`, `--action-soft` | `bg-action`, `text-action`, `bg-action-soft` | Only the main button and the answer a visitor picked |
| `--danger`, `--danger-soft` | `text-danger`, `bg-danger-soft` | Errors only |
| `--radius-control`, `--radius-card` | `rounded-control`, `rounded-card` | 12 px for buttons, fields, choices; 20 px for cards |

## Shared pieces

- `.btn-action`: the main button, one per screen. `SubmitButton tone="action"` renders it.
- `.btn-quiet`: every other button (call, calendar).
- `.field`: text boxes and drop-downs (16 px text so iPhones don't zoom).
- `.choice`: a tappable answer, either a `button` with `aria-pressed` or a `label` around a radio. The picked one turns green.
- `.surface-card`: the white card a form or quiz sits on.
- `.progress-track` / `.progress-fill`: the quiz's progress bar.

## Rules

- Motion: only transform and opacity move, 150 to 300 ms, nothing loops; `prefers-reduced-motion` turns it off.
- Ad pages (/protect, /retirement) use `LandingShell`: no site menu, so the only ways off are the form, the phone and the legal pages.

## Done so far

- 2026-12-15: theme, shared pieces, /protect, /retirement and the retirement quiz (which also runs on /retirement/quiz,
  /annuity-calculator and /annuity-rates). /retirement moved to `LandingShell`, and its CSS module lost about 600 lines of styles left
  from the removed Blueprint form. The rest of the site still uses the older `gold-*` and hex classes; move pages over as they're touched.
