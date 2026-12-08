// Static documentation consistency checks. No external packages required.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const languages = [
  { name: "English", path: "index.html", lang: "en" },
  { name: "French", path: "fr.html", lang: "fr" }
];

const parse = ({ name, path: filename, lang }) => {
  const html = read(filename);
  assert.match(html, /<!doctype html>/i, name + ": missing doctype");
  assert.ok(html.includes('<html lang="' + lang + '">'), name + ": wrong lang");
  assert.match(html, /<title>.+<\/title>/, name + ": no title");
  assert.ok(html.includes('src="docs.js"'), name + ": navigation JS missing");
  assert.ok(html.includes('href="style.css"'), name + ": stylesheet missing");
  assert.ok(html.includes('id="docs-search"'), name + ": search missing");

  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, name + ": duplicate HTML ids");

  const sectionIds = [...html.matchAll(/<section class="section" id="([^"]+)"/g)]
    .map((m) => m[1]);
  assert.equal(sectionIds.length, 52, name + ": expected the complete 52-topic bilingual reference");
  for (const topic of [
    "module-advanced", "owunit-assertions", "text-utils", "numbers-time",
    "ui-input", "runtime-spi", "web-production", "native-details",
    "owler-workflow", "project-cookbook", "flow", "night",
    "native-objects", "native-ffi", "native-system", "owler-download",
    "owcord", "ecosystem-compatibility", "owler-live-testing"
  ]) {
    assert.ok(sectionIds.includes(topic), name + ": missing expanded chapter #" + topic);
  }

  const links = [...html.matchAll(/\bhref="#([^"]+)"/g)].map((m) => m[1]);
  for (const anchor of links) {
    assert.ok(ids.includes(anchor), name + ": dead anchor #" + anchor);
  }
  for (const id of sectionIds) {
    assert.ok(html.includes('<a href="#' + id + '">'),
      name + ": topic not present in navigation: " + id);
  }

  assert.ok(html.includes("OWUnit"), name + ": missing OWUnit");
  assert.ok(html.includes("dependencies.yml"), name + ": missing dependencies");
  assert.ok(html.includes("mixed_map"), name + ": missing native maps");
  assert.ok(html.includes("module_type"), name + ": missing module calculus");
  assert.ok(html.includes("returns:"), name + ": missing YAML signatures");
  assert.ok(!html.includes('href="downloads/OwIDE.jar"'),
    name + ": stale download link");

  const download = html.match(/<section class="section" id="owler-download"[\s\S]*?<\/section>/)?.[0] || "";
  const assets = [...download.matchAll(/href="https:\/\/github\.com\/OW-Programing-Language\/OWler-IDE\/releases\/download\/([^/]+)\/([^"]+)"/g)];
  assert.equal(assets.length, 4, name + ": expected four direct installer links");
  assert.equal(new Set(assets.map(m => m[1])).size, 1, name + ": mixed installer versions");
  for (const ext of [".exe", ".msi", ".dmg", ".deb"]) {
    assert.ok(assets.some(m => m[2].endsWith(ext)), name + ": missing installer " + ext);
  }
  assert.ok(download.includes('href="https://github.com/OW-Programing-Language/OWler-IDE/releases"'), name + ": missing canonical release page");
  assert.ok(html.includes("c771589f9bb24926d79e20f7e6c709359d984eb1"), name + ": missing compiler reference");
  assert.ok(html.includes("Run All Tests") && html.includes("Run File Tests"), name + ": missing OWUnit workflow");

  const live = html.match(/<section class="section" id="owler-live-testing"[\s\S]*?<\/section>/)?.[0] || "";
  assert.ok(live.includes("900 ms") && live.includes("ow test tests/") && live.includes("Live Testing"), name + ": missing continuous testing workflow");
  assert.ok(live.includes('href="#owler-download"'), name + ": missing Live Testing download navigation");
  assert.ok(assets.every(m => m[1] === "v0.4.0"), name + ": expected verified v0.4.0 installers");
  assert.deepEqual(assets.map(m => m[2]), [
    "Owler.IDE_0.4.0_x64-setup.exe",
    "Owler.IDE_0.4.0_x64_en-US.msi",
    "Owler.IDE_0.4.0_aarch64.dmg",
    "Owler.IDE_0.4.0_amd64.deb",
  ], name + ": installer names must match the published assets");
  assert.ok(live.includes('href="https://github.com/OW-Programing-Language/OWler-IDE/releases/tag/v0.4.0"'), name + ": missing stable Live Testing release link");

  const refs = [...html.matchAll(/href="(?!https?:|#|mailto:)([^"]+)"/g)]
    .map((m) => m[1].split("#")[0]);
  for (const ref of refs) {
    if (!ref) continue;
    assert.ok(fs.existsSync(path.join(root, ref)), name + ": missing local link " + ref);
  }
  return sectionIds;
};
const en = parse(languages[0]);
const fr = parse(languages[1]);
assert.deepEqual(fr, en, "EN/FR topics and ordering must match");
const downloads = filename => [...read(filename).matchAll(/href="(https:\/\/github\.com\/OW-Programing-Language\/OWler-IDE\/releases\/download\/[^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(downloads("fr.html"), downloads("index.html"), "EN/FR direct downloads must match");
assert.doesNotMatch(read("index.html"), /No arrays, dicts, or objects yet/i,
  "Old documentation is still present");
console.log("Docs validated: " + en.length + " bilingual topics, links, anchors and assets.");
