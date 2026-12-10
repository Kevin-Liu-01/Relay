# Relay

Every Relay study is closed. Launch no collector, rerun no cell and run no paid
inference without Kevin's new authorization in chat; the completion heartbeat
stays paused. Never edit published records, archives, receipts, the frozen actor
source, root `dist` or collector files, and never pool the 306-, 96- and 48-run
studies. `docs/handoff.md` summarizes the evidence; `docs/campaign-history.md`
holds each campaign's log, accounting and frozen paths.

## Dropdown layout

Short menus must not reserve blank scroll-arrow slots. Measure the natural
option-list height against the available menu height. Reserve both slots only
for an overflowing list, and keep them stable while scrolling. Do not use the
already-reduced viewport height to decide overflow or restore unconditional
24px slots. Cover empty, single-option, long, resized, and mobile menus in
`tests/browser/dropdowns.spec.mjs`. These are operator UI changes, not trial data.

## Social previews

The share card is an editable product illustration, not agent evidence.
`docs/social-card.template.svg` owns the layout. Regenerate exact-font SVG and
1x/2x PNG exports with `node scripts/social-assets.mjs`; provenance hashes bind
the bundled marks, fonts, and fictional portraits. See `docs/social-card.md`.
Hosted staging inserts page-specific static metadata and a content-hashed PNG
URL. Keep these observer changes separate from the frozen actor build and records.

## Presentation narrative

The document presenter lives in `docs/presenter.js` and `docs/presenter.css`.
Speaker notes are compiled from `docs/presentation-notes.md`, not a second copy.
Keep overview search, focus restoration, notes, timer and fit/fullscreen controls
separate from historical data and the shared results-table controller. The results
page has no slides and must skip presenter initialization. Print must omit all
presenter controls even when notes or a dialog is open. Keyboard navigation is
immediate; reduced motion also disables pointer transitions. Use stable slide IDs.
Default to the document-style card and full-width navigation footer. Enter slides
is an explicit mode with a fixed 1280×720 canvas and 56px horizontal/40px vertical
safe margins. Scale content uniformly within those margins, then fit the canvas
to the viewport. Preserve notes, overview, timer, tables and same-slide return.
Keep the bottom dock and its navigation targets stationary across slide changes.
Reserve the topic/counter width and scrollbar gutter; do not size the dock from
the current title. Test every slide in both modes at desktop and phone widths.

Keep the 20-slide deck in this order: my approach and a concrete editing task,
all workflows, harness and interfaces, grading and verification, then dedicated
slides on isolation, speed, resources, and scaling. Explain those design choices
before the scope expansion and two comparisons. End with next tests and the demo.
Each design explanation must state the need, the implementation, its cost, and
the evidence or remaining test. See `docs/design-discussion.md` for derivations.
Put the failure case and live-run consequence on the slide itself, not only in
speaker notes. Isolation prevents the next run from inheriting a completed edit,
even with the same model. Introduce model comparison only at the scope-expansion
slide, after explaining repeatable execution. Connect speed to waits between
actions, recording to replay and disk use, and proposed worker limits to visitor
queueing. Do not turn a risk or
future design into a claim about observed failures or measured capacity.
Keep the time → resource use → concurrency argument explicit on slides 9–11:
waiting holds browsers open, active browsers need memory, saved recordings need
storage, and a worker limit bounds active runs. Introduce collection-specific
incidents only after explaining that collection, not in the earlier design slides.
Do not substitute test counts for examples or turn proposed scale-out into a claim.
Define technical terms once. Use factual headings and one idea per bullet.
Do not restore slogan headings or insert unmatched pilot scores into the main
story. The 306-run controls now belong on the comparison setup slide. Use
`#main-lesson` for the failure review, never a hard-coded slide number.
That slide explains the four tasks missed by both 14/18 models, Sol and Astra.
Separate task-language flaws, observed actions and terminal limits. Do not
attribute all four misses to unclear instructions or imply a capability ceiling.
Slide 1 must introduce Kevin's engineering choices, not restate the known brief.
Lead with computer-use research and how it shaped the Slack environment. Its
flow is research → workflows → environment → verification, not the execution
loop or multi-provider API support. Keep research claims tied to `docs/research.md`.
Speaker transitions and supporting detail live in `docs/presentation-notes.md`.
Preserve the existing grades, records, accounting, and stable result links.
The interface table shows median elapsed seconds for all attempts and passed
tasks separately. Derive both from verified episode durations. Keep N/A for no
passed tasks, disclose early stops and different successful subsets, and do not
present these descriptive medians as a speed ranking.
Early interface attempts belong only in the learning/refinement story: what the
traces established, why mixed task/model coverage could not compare interfaces,
and what the later matched study controls. Do not restore a third results table
or claim the existing grader/action validator was added after those early runs.
Use the reference deck's visual language: a two-color opening, outlined icon
labels, short bullets, and pale diagram panels with distinct nodes. Keep actual
brand marks and Camber. Use blue for execution and green for checks or evidence.
Preserve the newer 20-slide story and verified tables when changing the style.

## Viewport layout

Katagami Sans sets the interface, results and review from one variable Latin
subset (`src/assets/fonts/katagami-sans.woff2`, weights 400 to 700). The deck
keeps Camber and the Slack workspace keeps Lato.

The homepage shell owns `100dvh` in three rows: the header, the arena and the
one-sentence composer (Ask [model] to [task] through [interface], then Run) at
the bottom. None of them shrinks; the arena fills the space between header and
composer. The workspace frame sizes itself with container queries to the
largest 16:10 box that fits, so captured frames stay contained, never cropped
or stretched, and the agent cursor maps 1:1. Do not restore a header tagline,
a second toolbar or fixed idle-height caps. Desktop evidence panels scroll
independently. Phone content scrolls inside the arena, with a minimum readable
frame height, and the composer stays at the bottom. Very short screens may
scroll the page to keep controls reachable. The regression contracts are
`tests/browser/viewport-layout.spec.mjs` and `tests/browser/header-layout.spec.mjs`.

## Expected-result comparison

Read `docs/expected-results.md`. Runs and replays compare exact required final
values with the selected captured state. `hosted/task-expectations.mjs` owns the
observer-only projection; source and baseline receipts must match. The static
sidecar supports all 306 published trials without rewriting their records.
Never send the projection to the actor or model, treat field matches as a new
grade, or infer state from a missing capture. Task-language caveats remain.

## Public free-tier and navigation release

The user authorized an operator-funded demo: $5/day aggregate, $0.05/run and
three anonymous visitor attempts/day. `docs/free-tier.md` owns the implementation
contract and honest per-network identity limit. `hosted/free-tier.mjs` uses one
atomic durable Redis reservation and fails closed without all server-only secrets.
Never replace it with an in-memory counter, refund unknown usage, or expand the
cheap exact-ID allowlist without review. BYOK is a separate path and never falls
back to the shared credential. Default deployments keep free access disabled
until the operator provisions and verifies its non-evicting quota store.

Homepage navigation is Results, Try Slack, browser-local History and GitHub.
History contains comparison and replay tabs; the idle frame offers Watch a replay.
Try models and Head to head sit beside Run as icons and appear only with BYOK; the
Free switch appears only while the free tier is enabled. Once a run exists, the side
panel reads as a thread: task text, the model's actions, then the grader's verdict
and the usage footer. Live/replay evidence behavior and the frozen 306 outcomes are
unchanged.

## Results page and costs

The new `/results` observer page shares slide 9's
table, filters and controller; `docs/results.css` styles it alone (the deck never
loads it), and its rows show the 18 trial cells as replay links; homepage Results and Replays link to it. Model
names open task-level trace/replay lists. `scripts/lib/report-accounting.mjs`
derives costs from episode-scoped requests and accepted receipts, never run-wide
budgets. The presentation builder checks record hashes and reconciles the derived
report against the frozen summary. CSV/JSON exports separate usage estimates,
unresolved reservations and total allowance; none is an invoice. Read
`docs/trial-review.md`, `docs/onsite-readiness.md` and `docs/presentation-notes.md`.
