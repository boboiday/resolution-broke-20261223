// One confession, delivered exactly once per run: Kevin deserved better.
import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "My New Year's resolution: keep a houseplant alive. By Jan 4 I'd overwatered Kevin the fern and replaced him with a plastic Kevin who needs only dusting.";

if (confession.length > 160) {
  throw new Error("Kevin's confession outgrew its 160-character flowerpot.");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", confession, "utf8");
} catch (cause) {
  throw new Error("The plastic Kevin could not reach /output/entry.txt.", { cause });
}
