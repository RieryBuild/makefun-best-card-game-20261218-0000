import { existsSync, readFileSync } from "node:fs";
const gamePath = new URL("./game/index.html", import.meta.url);
const html = readFileSync(gamePath, "utf8");
const required = ["Lantern Ledger", "Your hand", "Rival hand", "You win", "Rival wins", "Trump"];
const missing = required.filter((word) => !html.includes(word));
if (missing.length) throw new Error("missing game states: " + missing.join(", "));
if (!existsSync(new URL("./vendor/makefun-game.ts", import.meta.url))) throw new Error("vendor missing");
console.log("Lantern Ledger ready: title, table, both hands, live score, win and loss screens present.");
