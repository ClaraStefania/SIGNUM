import fs from "node:fs";
import { analyzeSession } from "./src/biometrics-engine.js";

const humanPayload = JSON.parse(fs.readFileSync("./fixtures/human.json", "utf-8"));
const botPayload = JSON.parse(fs.readFileSync("./fixtures/bot.json", "utf-8"));

console.log("=== TEST 1: SPECIMEN UMAN (Wacom / Mouse) ===");
console.dir(analyzeSession(humanPayload), { depth: null });

console.log("\n=== TEST 2: BOT NIVEL 1 (Liniar / Reacție 16ms) ===");
console.dir(analyzeSession(botPayload), { depth: null });