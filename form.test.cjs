const {test}=require('node:test'), assert=require('node:assert/strict');
const {check}=require('./form');
test('known workshop is required',()=>{assert.ok(check(0,'',''));assert.ok(check(0,'x',''));assert.equal(check(0,'Основы рисунка',''),'');});
test('whitespace is not a nickname',()=>assert.ok(check(1,'','  ')));
test('nickname boundaries',()=>{for(const n of [1,41])assert.ok(check(1,'','а'.repeat(n)));for(const n of [2,40])assert.equal(check(1,'','а'.repeat(n)),'');});
