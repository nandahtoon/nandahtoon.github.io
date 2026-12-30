"use strict";
// Static smoke checks for the build-free classic-script architecture and offline shell.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "../../ITIL-learn");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const scripts = [...read("index.html").matchAll(/<script\s+src="([^"]+)"/g)].map(m => m[1]);
const expected = ["theme.js","data.js","visual-data.js","syllabus.js","coverage.js","syllabus-view.js","exam.js","coverage-view.js","training.js","modes.js","state.js","ui.js","home.js","study.js","flashcards.js","practice.js","exam-view.js","memory.js","progress.js","visual-diagram.js","visual-lessons.js","pwa.js","app.js"];
assert.deepEqual(scripts, expected, "Classic-script dependency order changed");
assert.equal(new Set(scripts).size, scripts.length, "Duplicate script tag");
const files = fs.readdirSync(root).filter(name => name.endsWith(".js") && name !== "sw.js").sort();
assert.deepEqual([...scripts].sort(), files, "Every app JS module must be loaded once");
for (const name of files) new vm.Script(read(name), {filename:name});
// A shared classic-script global scope must not introduce duplicate declarations.
new vm.Script(scripts.map(read).join("\n;\n"), {filename:"combined-app.js"});
const sw = read("sw.js"), pwa = read("pwa.js");
const extract = (source, name) => {
  const match = source.match(new RegExp(name + "=(\\[[^\\n]+?\\]);"));
  assert.ok(match, "Missing " + name);
  return JSON.parse(match[1]);
};
const shell = extract(sw, "FILES"), readiness = extract(pwa, "SHELL_PATHS");
assert.deepEqual([...shell].sort(), [...readiness].sort(), "PWA readiness and precache differ");
assert.equal(new Set(shell).size, shell.length, "Duplicate precache entry");
assert.equal(sw.match(/CACHE="([^"]+)"/)[1], pwa.match(/SHELL_CACHE="([^"]+)"/)[1], "Cache versions disagree");
for (const name of scripts) assert.ok(shell.includes("./"+name), "Offline module missing: "+name);
const styles = [...read("index.html").matchAll(/<link\s+rel="stylesheet"\s+href="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(styles, ["style.css","visual.css"], "Presentation CSS must load after core CSS");
for (const name of styles) assert.ok(shell.includes("./"+name), "Offline stylesheet missing: "+name);
for (const item of shell) if (item !== "./") assert.ok(fs.existsSync(path.join(root,item)), "Missing shell file: "+item);
for (const required of ["./", "./index.html", "./style.css", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"]) assert.ok(shell.includes(required));
console.log("Architecture, script load order, syntax and offline shell parity PASS (" + scripts.length + " scripts)");
