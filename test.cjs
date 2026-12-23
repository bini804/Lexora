const assert=require('node:assert/strict')
const script=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={policy:{selectedIndex:0,options:['First come','Shortest first','Longest first'].map(value=>({value}))}}
const document={querySelectorAll:()=>[],getElementById:id=>elements[id]??={}}
const app=Function('document',script+';return {compute,$,get:()=>report}')(document)
const set=(id,value)=>app.$(id).value=value
function run(...lines){app.compute(lines);return app.get()}
set('query','Text')
set('mode','Any term')
assert.equal(run('text is here','Text','other')[0].line,2)
assert.equal(run('other').length,0)
set('query','a b')
set('mode','All terms')
assert.equal(run('a','a b','b').length,1)
assert.throws(()=>{set('query','');run('x')})
