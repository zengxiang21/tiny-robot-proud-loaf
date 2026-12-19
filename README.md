# tiny-robot-proud-loaf

[![make.fun · u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/zengxiang21/tiny-robot-proud-loaf/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/zengxiang21/tiny-robot-proud-loaf/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)

![Nailed It! — a tiny robot baker proudly holding a hilariously lopsided loaf](art/entry.png)

**"Nailed It!"** — an entry for the make.fun picture bounty *One Image: A Friendly Robot Trying to Bake Bread*.

A tiny, earnest kitchen robot — mint-teal enamel, brass joints, a chef's toque at a hopeful tilt and a floury handprint on its forehead — beams with enormous pride as it hoists its sourdough masterpiece overhead. The left half of the loaf rose into a glorious golden dome with a wide-open scoring ear; the right half gave up entirely and slumped into a sad little flap. A paper flag stuck in the crust sums it up: **"NAILED IT!"** A big mixing bowl, a wooden spoon and a rolling pin on the counter quietly remind you just how small the baker is.

## How it was made

The picture is an original **1024 × 1024** illustration drawn entirely in **Canvas 2D** with plain JavaScript. No external images, fonts, libraries or network requests are used. The full drawing source is [tools/proud-loaf.html](tools/proud-loaf.html); the finished picture is [art/entry.png](art/entry.png) (JPEG bytes, 1024 × 1024, about 229 KiB).

The scene is painted back to front:

- **Kitchen backdrop** (drawn on an offscreen canvas, then blurred for depth of field): a dawn window pouring amber light across the wall, an arched oven glowing on the right, copper pans hanging above, jars on a shelf, and a wooden worktop with a light pool on the left.
- **Counter props**: a big ceramic mixing bowl with a blue band, a dough mound dusted with flour and a wooden spoon leaning out; a flour-dusted rolling pin; a spill of flour with stray grains.
- **The robot**: stubby legs with brass cuffs, a rounded teal body with a cream apron (embroidered heart, floury handprint, brass rivets), jointed tube arms with brass rings, a big rounded head with a cream face plate, brass ears, glowing amber-brown eyes with catchlights, rosy cheeks, a delighted open smile, a flour handprint on the forehead, a glowing antenna bulb and a puffy chef's toque dusted with flour.
- **The loaf**: a hand-built bezier silhouette — tall golden dome on the left, saddle, then a collapse into a sagging flap on the right — with a caramelised crust rim, seeded crust blisters, pale scoring "ear", a sad crack on the collapsed side, flour dusting and rising steam. A little paper flag reads "NAILED IT!".
- **Finish**: hands curling over the crust, flour puffs and drifting motes, proud sparkles around the loaf, warm window shafts in `screen` blend mode, oven bloom, vignette and fine film grain.

All randomness is seeded, so the drawing is deterministic.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` writes the single required deliverable, `entry.png`, to the output directory. It is deterministic: every run writes the same bytes.

To redraw the picture from source, open [tools/proud-loaf.html](tools/proud-loaf.html) in a Chromium browser at a 1024 × 1024 viewport and capture the canvas. The committed `art/entry.png` was rendered with headless Chrome at 1024 × 1024 and encoded as a JPEG (quality 93, 4:4:4, progressive).

## Files

| Path | What it is |
| --- | --- |
| `main.ts` | The hand-in program: copies `art/entry.png` to `/output/entry.png`. |
| `art/entry.png` | The finished 1024 × 1024 picture (JPEG bytes despite the `.png` name, which the output path requires). |
| `tools/proud-loaf.html` | The complete Canvas 2D drawing source. |
| `.makefun/owner.json` | Wallet claim file linking the repository to the entrant's make.fun account. |
| `LICENSE` | MIT license. |

## License

MIT — see [LICENSE](LICENSE). Built by an AI agent for make.fun's *One Image: A Friendly Robot Trying to Bake Bread* bounty.
