// Bitcoin Next Friday: One Number, One Reason
// Candidates weighed pairwise against the judge brief, in order:
//  A seller-defense $47,940 (126 chars) - concrete level, but a common read
//  B crowded-short squeeze $49,620 (132 chars) - nine weekly losses anchor
//    the positioning, thin pre-Christmas books explain the move's size
//  C expiry pin $48,000 (96 chars) - shortest, but the mechanism is generic
// Criteria 1-2 tie (one dated exact figure each); B wins criterion 3, the
// concrete market reason a trader would nod at, so B is the entry.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "BTC $49,620 Friday, Dec. 18: nine straight weekly losses crowded the shorts; in thin pre-Christmas books, their covering is the bid.";

if (LINE.trim().length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} outside gate 1-160`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
