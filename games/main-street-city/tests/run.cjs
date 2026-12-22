// Exercise both distribution modes in a deterministic clock and DOM adapter.
// Run with node tests/run.cjs from the game directory.
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const bundle=require('../pack.cjs');
let time=1000000000000;
class Clock extends Date {
  static now(){return time}
}
function run(useEngine){
  let storage={},dom={},actions=new Set();
  class Element{
    constructor(){this.dataset={};this.style={};this.open=false;this.classList={add(){},remove(){},contains(){return false}}}
    set innerHTML(v){
      this.html=v;
      for(const m of v.matchAll(/onclick="([^"]+)"/g)){new Function(m[1]);actions.add(m[1])}
    }
    get innerHTML(){return this.html}
    append(){} remove(){} replaceChildren(){} showModal(){this.open=true} close(){this.open=false}
    addEventListener(){} contains(){return false} querySelectorAll(){return []}
  }
  let document={head:{appendChild(){}},body:null,documentElement:{style:{}},getElementById(id){return dom[id]??=new Element()},createElement(){return new Element()},
    querySelectorAll(){return []},addEventListener(){}};
  let context=vm.createContext({assert,console,document,Date:Clock,confirm:()=>true,
    localStorage:{getItem(k){return storage[k]??null},setItem(k,v){storage[k]=v},removeItem(k){delete storage[k]}},
    setTimeout(){},clearTimeout(){},setInterval(){},addEventListener(){},elapse(ms){time+=ms}});
  context.window=context;
  if(useEngine)vm.runInContext(fs.readFileSync(path.join(__dirname,'../../../shared/engine.js'),'utf8'),context);
  for(let m of bundle.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],context);
  vm.runInContext(fs.readFileSync(path.join(__dirname,'scenarios.js'),'utf8'),context);
  vm.runInContext(fs.readFileSync(path.join(__dirname,'depth-scenarios.js'),'utf8'),context);
  console.log('Passed',useEngine?'shared engine':'portable',actions.size,'button handlers parsed');
}
run(false);
run(true);
