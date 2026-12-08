// Last Lighthouse Shift — entry for make.fun "The Hundred-Play Pitch Jam"
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Name: Last Lighthouse Shift\nHook: You are the lighthouse keeper, but the ships steer by your mistakes: every wreck you cause becomes a permanent reef the next night's ships must dodge.\nCore loop: In 60-second nights, swing the beam to guide three ships past rocks; the beam overheats, so you choose which ship to save and which to sacrifice.\nWhy replay: Your wrecks reshape the coastline forever, so night 20 is a maze of your own failures; daily seeds, ghost replays of friends' coastlines, and one-more-night runs keep pulling you back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", { encoding: "utf8", mode: 0o644 });
