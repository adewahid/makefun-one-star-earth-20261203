import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of planet Earth, filed by a disappointed alien tourist.
// One specific grievance (the hotel shower), deadpan understatement,
// closing on a verdict a real review site would publish.
const LINE =
  "The shower offered exactly two temperatures, scalding and arctic, and changed its mind halfway through. One star; I have bathed in cleaner nebulae.";

// The grader reads exactly one file: /output/entry.txt
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
