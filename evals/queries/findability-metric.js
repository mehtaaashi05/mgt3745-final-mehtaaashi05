import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { filterDirectoryEntries, validateDirectoryEntries } from "../../app.js";

const directoryFile = new URL("../../data/directory.json", import.meta.url);
const notes = validateDirectoryEntries(
  JSON.parse(await readFile(directoryFile, "utf8")),
);

const searches = [
  { query: "SAMPLE EMPLOYEE ONE", expectedId: "sample-001" },
  { query: "Treasury", expectedId: "sample-002" },
  { query: "risk reviews", expectedId: "sample-003" },
];

let found = 0;
for (const search of searches) {
  const matches = filterDirectoryEntries(notes, search.query);
  if (matches.some((note) => note.id === search.expectedId)) {
    found += 1;
  }
}

assert.equal(found, searches.length);
console.log(`FINDABILITY outcome=${found}/${searches.length}; guardrail=fictional-only`);
