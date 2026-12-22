// Standalone CITY-DEPTH-1 checks. tests/run.cjs also loads depth-scenarios.js
// in both portable and shared-engine modes.
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const bundle = require('../pack.cjs');
let time = 1000000000000;
class Clock extends Date {
  static now() { return time; }
}
function run(useEngine) {
  let storage = {}, dom = {};
  class Element {
    constructor() { this.dataset = {}; this.style = {}; this.open = false; this.hidden = false; this.classList = { add() {}, remove() {}, contains() { return false; } }; }
    set innerHTML(v) { this.html = v; }
    get innerHTML() { return this.html; }
    append() {} remove() {} replaceChildren() {} showModal() { this.open = true; } close() { this.open = false; if (typeof this.onclose === 'function') this.onclose(); }
    addEventListener() {} contains() { return false; } querySelectorAll() { return []; }
  }
  let document = { head: { appendChild() {} }, body: null, documentElement: { style: {} }, getElementById(id) { return dom[id] ??= new Element(); }, createElement() { return new Element(); }, querySelectorAll() { return []; }, addEventListener() {} };
  let context = vm.createContext({
    assert, console, document, Date: Clock, confirm: () => true,
    localStorage: { getItem(k) { return storage[k] ?? null; }, setItem(k, v) { storage[k] = v; }, removeItem(k) { delete storage[k]; } },
    setTimeout() {}, clearTimeout() {}, setInterval() {}, addEventListener() {}, elapse(ms) { time += ms; }
  });
  context.window = context;
  if (useEngine) vm.runInContext(fs.readFileSync(path.join(__dirname, '../../../shared/engine.js'), 'utf8'), context);
  for (let m of bundle.matchAll(/<script>([\s\S]*?)<\/script>/g)) vm.runInContext(m[1], context);
  vm.runInContext('function wait(ms){elapse(ms);tick()} function near(a,b){assert(Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b)),a+" != "+b)}', context);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'depth-scenarios.js'), 'utf8'), context);
  console.log('Passed depth', useEngine ? 'shared engine' : 'portable');
}
run(false);
run(true);
