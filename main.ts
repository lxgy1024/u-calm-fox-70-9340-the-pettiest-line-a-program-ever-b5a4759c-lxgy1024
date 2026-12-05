// The Pettiest Line a Program Ever Delivered — entry program.
// Writes exactly one line (140 characters at most) naming the pettiest
// thing a piece of software has ever done to a person, to /output/entry.txt
// for the judge. The line is a single sentence: a security tool treating
// its own owner's one moment of competence as a break-in attempt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My password manager locked me out for 'suspicious activity' — the activity was me, finally remembering my password.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
