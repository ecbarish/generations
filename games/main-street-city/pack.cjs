// Optional portable build. The normal game runs directly from index.html.
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8');
const html = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
  .replace('<script src="../../shared/engine.js"></script>','')
  .replace(/<script src="(js\/[-a-z0-9]+\.js)"><\/script>/g,(_,file)=>'<script>\n'+read(file)+'\n</script>');
if (/<script src=|<link rel="stylesheet"/.test(html)) throw Error('Unpacked dependency');
if (require.main === module) {
  if (!process.argv[2]) throw Error('Give an output path outside the game directory');
  fs.writeFileSync(process.argv[2],html);
}
module.exports=html;
