const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const context = {};
vm.runInNewContext(require('node:fs').readFileSync(__dirname+'/produto.js','utf8'),context);
test('foto do catálogo',()=>{
  assert(context.fotoLocal('data:image/jpeg;base64,/9j/AA=='));
  for(const src of ['https://example.invalid/a.png','data:text/html,abc',null,'data:image/jpeg;base64,xyz']){
    assert.equal(context.fotoLocal(src),false);
  }
});
