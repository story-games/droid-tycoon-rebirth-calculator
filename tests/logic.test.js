// Run with: node --test
// Tests the logic inside index.html (everything before the UI section), with no dependencies.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8").replace(/\r\n/g, "\n");
const script = read("index.html").split("<script>").pop().split("</script>")[0];
const [logic, ui] = script.split("// ============ UI ============");
assert.ok(ui, "UI marker not found in index.html");
const app = new Function(`${logic}; return { REBIRTHS, DROIDS, FUSIONS, CATALOG, VARIANTS, OWNED_VARIANTS, MAX_LEVEL,
  planFor, droidStatus, countsAs, rankOf, analyzeInventory, requirementStatus, serializeState, parseState,
  searchKey, searchDroids, photoOf, matchesDroid, matchesRequirement };`)();

const copy = text => {
  const [, name, variant] = text.match(new RegExp(`^(.+) (${app.OWNED_VARIANTS.join("|")})$`));
  return { name, variant };
};
// Path 2, level 9, target 20: R2 is required at 10 (Diamond) and 12 (Rainbow).
const analyze = (droids, [p, level, target] = [2, 9, 20]) => app.analyzeInventory(p, level, target, droids.map(copy));

test("tables match docs/rebirth-tables.md", () => {
  let current = 0;
  const documented = [];
  for (const line of read("docs/rebirth-tables.md").split("\n")) {
    const heading = line.match(/^## Path (\d)/);
    if (heading) current = Number(heading[1]);
    if (!/^\| \d+ \|/.test(line)) continue;
    const [level, credits, ...droids] = line.split("|").slice(1, -1).map(c => c.trim());
    documented.push({
      path: current, level: Number(level), credits,
      droids: droids.map(d => { const m = d.match(/^(.+) \(((?:Kyber )?\w+)/); return { name: m[1], variant: m[2] }; }),
    });
  }
  assert.equal(documented.length, 330);
  assert.deepEqual(app.REBIRTHS.map(({ path, level, credits, droids }) => ({ path, level, credits, droids })), documented);
});

test("fusion recipes only use known droids", () => {
  assert.equal(Object.keys(app.FUSIONS).length, 28);
  for (const { recipe } of Object.values(app.FUSIONS)) {
    assert.equal(recipe.length, 3);
    recipe.forEach(name => assert.ok(app.CATALOG[name], name));
  }
});

test("every level asks for three different known droids", () => {
  assert.equal(app.MAX_LEVEL, 55);
  for (const { path, level, droids } of app.REBIRTHS) {
    assert.equal(new Set(droids.map(d => d.name)).size, 3, `path ${path}, level ${level}`);
    droids.forEach(d => assert.ok(app.CATALOG[d.name] && app.VARIANTS.includes(d.variant), `${d.name} ${d.variant}`));
  }
});

test("every droid is either needed or sellable for any plan, except fusions, which are never listed as sellable", () => {
  const total = Object.keys(app.DROIDS).length;
  for (let p = 1; p <= 6; p++)
    for (let level = 0; level <= app.MAX_LEVEL; level++)
      for (let target = Math.min(level + 1, app.MAX_LEVEL); target <= app.MAX_LEVEL; target++) {
        const plan = app.planFor(p, level, target);
        const needed = plan.needed.filter(d => !app.FUSIONS[d.name]);
        assert.equal(needed.length + plan.sellable.length, total);
        assert.ok(plan.sellable.every(d => !app.FUSIONS[d.name]));
        assert.equal(plan.next === null, level === app.MAX_LEVEL);
      }
});

test("a sellable droid shows when it returns after the target", () => {
  assert.equal(app.droidStatus(1, "A-LT", 6, 20).steps.length, 0);
  assert.equal(app.droidStatus(1, "A-LT", 6, 20).returnsAt.level, 36);
  assert.equal(app.droidStatus(1, "ARG", 6, 40).returnsAt, null);
});

test("a copy with the highest required variant is ready", () => {
  assert.equal(analyze(["R2 Rainbow"]).copies[0].status, "ready");
  assert.equal(analyze(["R2 Kyber"]).copies[0].status, "ready");
  assert.equal(analyze(["R2 Scourge"]).copies[0].status, "ready");
});

test("a lower copy must be upgraded, listing only the steps that raise it", () => {
  assert.deepEqual(analyze(["R2 Diamond"]).copies[0].upgrades, [{ level: 12, variant: "Rainbow" }]);
  assert.deepEqual(analyze(["R2 Gold"]).copies[0].upgrades, [{ level: 10, variant: "Diamond" }, { level: 12, variant: "Rainbow" }]);
});

test("only the best copy is kept", () => {
  const { copies } = analyze(["R2 Gold", "R2 Diamond", "R2 Diamond"]);
  assert.deepEqual(copies.map(c => c.status), ["spare", "upgrade", "spare"]);
  assert.deepEqual(copies[0].coveredBy, { name: "R2", variant: "Diamond" });
});

test("a droid that is not required is spare, with the level where it returns", () => {
  const [gonk, laterR2] = [analyze(["GONK Base"]).copies[0], analyze(["R2 Rainbow"], [2, 12, 20]).copies[0]];
  assert.equal(gonk.status, "spare");
  assert.equal(gonk.returnsAt, null);
  assert.equal(laterR2.status, "spare");
  assert.equal(laterR2.returnsAt.level, 33);
});

test("one fusion covers several droids and makes their copies spare", () => {
  // OPT-AR = R2 + R2 + B2 SUPER; both peak at Rainbow in this plan.
  const { copies, missing } = analyze(["R2 Rainbow", "OPT-AR Rainbow", "B2 SUPER Diamond"]);
  assert.deepEqual(copies.map(c => c.status), ["spare", "ready", "spare"]);
  assert.deepEqual(copies[1].covers.map(c => c.name).sort(), ["B2 SUPER", "R2"]);
  assert.ok(!missing.some(d => ["R2", "B2 SUPER"].includes(d.name)));
});

test("a fusion that covers only some levels never replaces the droid itself", () => {
  const { copies } = analyze(["OPT-AR Diamond", "R2 Gold", "B2 SUPER Gold"]);
  assert.deepEqual(copies.map(c => c.status), ["keep", "upgrade", "upgrade"]);
});

test("a fusion is upgraded when it is the only one that counts as a droid", () => {
  const { copies: [fusion], missing } = analyze(["OPT-AR Gold", "R2 Diamond"]);
  assert.equal(fusion.status, "upgrade");
  assert.deepEqual(fusion.covers.map(c => c.name), ["B2 SUPER"]);
  assert.deepEqual(fusion.upgrades, [{ level: 10, variant: "Diamond" }, { level: 13, variant: "Rainbow" }]);
  assert.ok(!missing.some(d => d.name === "B2 SUPER"));
  assert.equal(analyze(["OPT-AR Gold", "R2 Diamond", "B2 SUPER Gold"]).copies[0].status, "spare");
});

test("one fusion upgrade serves several droids, without repeated steps", () => {
  const [fusion] = analyze(["OPT-AR Gold"]).copies;
  assert.deepEqual(fusion.covers.map(c => c.name).sort(), ["B2 SUPER", "R2"]);
  assert.deepEqual(fusion.upgrades, [{ level: 10, variant: "Diamond" }, { level: 12, variant: "Rainbow" }]);
});

test("next rebirth status: have, upgrade or missing", () => {
  const status = (need, ...droids) => app.requirementStatus(copy(need), droids.map(copy)).status;
  assert.equal(status("R2 Gold", "R2 Diamond"), "have");
  assert.equal(status("R2 Gold", "R2 Gold"), "have");
  assert.equal(status("R2 Diamond", "R2 Gold"), "upgrade");
  assert.equal(status("R2 Diamond", "BB9 Kyber"), "missing");
  assert.equal(status("KX Galactic", "X-ONK Galactic"), "have");
  assert.equal(status("KX Galactic", "X-ONK Gold"), "upgrade");
  assert.equal(status("R2 Kyber", "R2 Scourge"), "have");
});

test("a ready copy tells which levels ask for it, and that the next rebirth needs it", () => {
  // Path 6, level 36: R2 Kyber is required at level 37.
  const [r2] = analyze(["R2 Kyber"], [6, 36, 40]).copies;
  assert.equal(r2.status, "ready");
  assert.deepEqual(r2.covers, [{ name: "R2", steps: [{ level: 37, variant: "Kyber" }] }]);
  assert.deepEqual(r2.next, { level: 37, ready: true });
  // One level later it is no longer useful; one level earlier the need is not immediate.
  assert.equal(analyze(["R2 Kyber"], [6, 37, 40]).copies[0].next, null);
  assert.equal(analyze(["R2 Kyber"], [6, 35, 40]).copies[0].next, null);
});

test("a copy that is too low for the next rebirth asks for the upgrade, unless another copy covers it", () => {
  assert.deepEqual(analyze(["R2 Stellar"], [6, 36, 40]).copies[0].next, { level: 37, ready: false });
  const [fusion, r2] = analyze(["OPT-AR Diamond", "R2 Gold", "B2 SUPER Gold"]).copies; // R2 Diamond is required at level 10
  assert.equal(fusion.status, "keep");
  assert.deepEqual(fusion.next, { level: 10, ready: true });
  assert.equal(r2.next, null);
});

test("Kyber colors are ordered levels, and plain Kyber accepts any of them", () => {
  const status = (need, own) => app.requirementStatus(copy(need), [copy(own)]).status;
  assert.equal(status("ECG Kyber", "ECG Kyber Red"), "have");
  assert.equal(status("ECG Kyber Blue", "ECG Kyber"), "upgrade");
  assert.equal(status("ECG Kyber Blue", "ECG Kyber Purple"), "have");
  assert.equal(status("ECG Kyber Red", "ECG Kyber Yellow"), "upgrade");
  // Path 1: ECG is only required at level 43, as Kyber Blue.
  assert.deepEqual(analyze(["ECG Kyber"], [1, 40, 55]).copies[0].upgrades, [{ level: 43, variant: "Kyber Blue" }]);
  assert.equal(analyze(["ECG Kyber Blue"], [1, 40, 55]).copies[0].status, "ready");
});

test("a fusion required by name is upgraded for itself and for its recipe", () => {
  // Path 6: OPT-AR is required at 44 (Kyber). It is also the only copy that counts as R2 (37) and B2 SUPER (37).
  const [fusion] = analyze(["OPT-AR Stellar"], [6, 36, 55]).copies;
  assert.equal(fusion.status, "upgrade");
  assert.deepEqual(fusion.covers.map(c => c.name).sort(), ["B2 SUPER", "OPT-AR", "R2"]);
  assert.deepEqual(fusion.upgrades, [{ level: 37, variant: "Kyber" }]);
  // A copy of the recipe droid never counts as the fusion.
  assert.ok(analyze(["R2 Kyber", "B2 SUPER Kyber"], [6, 36, 55]).missing.some(d => d.name === "OPT-AR"));
});

test("the variant filter finds Kyber of any color", () => {
  const found = variant => app.REBIRTHS.filter(r => r.droids.some(d => app.matchesRequirement(d, { name: "", rarity: "", variant }))).map(r => r.level);
  assert.equal(Math.max(...found("Kyber")), 55);
  assert.deepEqual([...new Set(found("Kyber Red"))].sort(), [54, 55]);
});

test("selling every spare droid never loses a requirement (random inventories)", () => {
  let seed = 20261226;
  const random = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 2147483648 * n); };
  const names = Object.keys(app.CATALOG);
  const fusions = Object.keys(app.FUSIONS);
  let spares = 0;
  const counts = (list, name) => list.some(d => app.countsAs(d.name).includes(name));
  for (let i = 0; i < 3000; i++) {
    const p = 1 + random(6), level = random(app.MAX_LEVEL), target = level + 1 + random(app.MAX_LEVEL - level);
    const droids = Array.from({ length: 1 + random(60) }, () => {
      const pool = random(3) === 0 ? fusions : names;
      return { name: pool[random(pool.length)], variant: app.OWNED_VARIANTS[random(app.OWNED_VARIANTS.length)] };
    });
    const { copies, missing } = app.analyzeInventory(p, level, target, droids);
    assert.equal(copies.length, droids.length);
    const kept = copies.filter(c => c.status !== "spare");
    spares += copies.length - kept.length;
    for (const { name, steps } of app.planFor(p, level, target).needed) {
      for (const { variant } of steps) {
        const before = app.requirementStatus({ name, variant }, droids).status;
        const after = app.requirementStatus({ name, variant }, kept).status;
        assert.equal(after === "have", before === "have", `path ${p}, ${level} to ${target}: ${name} ${variant}`);
      }
      assert.equal(counts(kept, name), counts(droids, name), `${name} lost every copy`);
      assert.equal(missing.some(m => m.name === name), !counts(droids, name), `${name} missing`);
      // Following the advice must be enough: some kept copy reaches the highest variant.
      const top = Math.max(...steps.map(s => app.rankOf(s.variant)));
      const reach = c => Math.max(c.rank, ...c.upgrades.map(u => app.rankOf(u.variant)));
      if (counts(droids, name)) assert.ok(kept.some(c => app.countsAs(c.name).includes(name) && reach(c) >= top), `${name} plan is not enough`);
    }
  }
  assert.ok(spares > 1000);
});

test("droid search ignores case, spaces and hyphens, and lists names starting with the text first", () => {
  const names = Object.keys(app.CATALOG);
  assert.equal(new Set(names.map(app.searchKey)).size, names.length, "two droids share the same search key");
  assert.deepEqual(app.searchDroids(names, "xonk"), ["X-ONK"]);
  assert.deepEqual(app.searchDroids(["AB-R2", "R2", "BB9", "R2-X"], " r 2"), ["R2", "R2-X", "AB-R2"]);
  assert.equal(app.searchDroids(names, "").length, names.length);
  assert.deepEqual(app.searchDroids(names, "nope"), []);
  assert.ok(app.matchesDroid("BAL-CORE", { name: "balcore", rarity: "" }));
});

test("every droid has its own small and large photo, and no photo is left over", () => {
  for (const folder of ["droids", "droids-large"]) {
    const files = fs.readdirSync(path.join(__dirname, "../images", folder)).map(f => `images/${folder}/${f}`);
    assert.deepEqual(files.sort(), Object.keys(app.CATALOG).map(name => app.photoOf(name, folder)).sort());
  }
});

test("saved state survives a round trip", () => {
  const state = { path: 3, level: 12, target: 25, droids: ["R2 Gold", "X-ONK Scourge", "R2 Kyber Red"].map(copy) };
  assert.deepEqual(app.parseState(app.serializeState(state)), { state, ignored: 0 });
});

test("bad files are rejected and bad values are corrected", () => {
  for (const text of ["", "nope", "null", "[]", "{}", '{"app":"other","droids":[]}']) assert.throws(() => app.parseState(text), undefined, text);
  const file = droids => JSON.stringify({ app: "droid-tycoon-rebirth-calculator", version: 1, path: 9, level: 30, target: 5, droids });
  const { state, ignored } = app.parseState(file([{ name: "R2", variant: "Gold" }, { name: "<b>", variant: "Gold" }, { name: "constructor", variant: "Gold" }, { name: "R2", variant: "Wood" }, null]));
  assert.deepEqual(state, { path: 1, level: 30, target: 55, droids: [{ name: "R2", variant: "Gold" }] });
  assert.equal(ignored, 4);
});
