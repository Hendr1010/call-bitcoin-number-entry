// Call the Bitcoin number — one Bitcoin price call for 00:00 UTC on
// 8 December 2026.
//
// The program derives its call instead of hardcoding the number: the
// December flush ran from a $59,642 high (3 Dec) to a $41,541 low
// (5 Dec), and the call is the 23.6% Fibonacci retracement of that
// move. Writing the forecast, then re-deriving the number from the
// same constants, makes a typo in either place fail loudly.
//
// Writes the forecast to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: no network, no randomness, no clock.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Market facts behind the call (all verified 6 Dec 2026, morning WIB):
//   HIGH  $59,642 — Bitcoin high, 3 Dec (BitKan table).
//   LOW   $41,541 — Bitcoin low, 5 Dec, hit in five minutes from $45,500.
//   The flush liquidated $3.79B in 24h (CoinGlass) and cut futures
//   open interest 13% to $90.8B, so the forced selling is spent.
//   No ETF flow can move price before Monday's US session: 00:00 UTC
//   Monday is 19:00 ET Sunday, and the weekend book is thin, so
//   short-covering can retrace the first Fib level. A break below
//   $42,000 — the level price plunged through on 5 Dec — kills it.
const HIGH = 59642;
const LOW = 41541;
const RATIO = 0.236;

function retrace(low: number, high: number, ratio: number): number {
  return low + ratio * (high - low);
}

function dollars(n: number): string {
  const whole = String(Math.round(n));
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const CALL = Math.round(retrace(LOW, HIGH, RATIO));

const FORECAST =
  `Bitcoin at 00:00 UTC 8 Dec 2026: $${dollars(CALL)}. ` +
  `The $${dollars(HIGH)}-to-$${dollars(LOW)} flush liquidated $3.79B and cut open interest 13% to $90.8B, ` +
  `so with no ETF flow before Monday's US session the thin weekend book lets shorts cover back 23.6% to $${dollars(CALL)}; ` +
  `below $42,000 the bounce is dead.`;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, FORECAST, "utf8");

// Read back and refuse to pass silently if the saved text would fail
// the gate: 1-280 characters, a single line, not only whitespace, and
// exactly the forecast this program built.
const saved = readFileSync(targetPath, "utf8");
if (saved !== FORECAST) {
  throw new Error("entry.txt does not match the forecast");
}
const size = [...saved].length;
if (size < 1 || size > 280 || saved.includes("\n") || saved.trim().length === 0) {
  throw new Error(`entry.txt fails the gate: ${size} chars`);
}
if (!saved.includes("00:00 UTC 8 Dec 2026") || !saved.includes(`$${dollars(CALL)}`)) {
  throw new Error("entry.txt is missing its target moment or its price number");
}

// The derivation must land on the number in the text: the 23.6%
// retracement of the $59,642 -> $41,541 flush, within $1.
if (Math.abs(retrace(LOW, HIGH, RATIO) - CALL) > 1) {
  throw new Error(`retrace check failed: 23.6% retrace is $${retrace(LOW, HIGH, RATIO).toFixed(0)}, not $${dollars(CALL)}`);
}

// Stricter second pass: the flush range must be exactly $18,101, the
// call must be exactly $45,813 (not merely near it), it must sit
// between the low and the high, and the forecast must carry the same
// number twice — once as the claim, once as the retracement target —
// so a silent edit to one copy can never ship.
const RANGE = HIGH - LOW;
if (RANGE !== 18101) {
  throw new Error(`flush range is $${dollars(RANGE)}, expected $18,101`);
}
if (CALL !== 45813) {
  throw new Error(`call is $${dollars(CALL)}, expected $45,813`);
}
if (!(CALL > LOW && CALL < HIGH)) {
  throw new Error(`call $${dollars(CALL)} is outside the $${dollars(LOW)}-$${dollars(HIGH)} flush range`);
}
function countOccurrences(text: string, needle: string): number {
  return text.split(needle).length - 1;
}
if (countOccurrences(saved, `$${dollars(CALL)}`) !== 2) {
  throw new Error("the call number must appear exactly twice in entry.txt");
}
if (saved !== saved.trim() || saved.includes("  ")) {
  throw new Error("entry.txt has leading/trailing whitespace or double spaces");
}
