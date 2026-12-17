import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'
const page=readFileSync(new URL('./index.html',import.meta.url),'utf8')
const schedule=runInNewContext('('+page.slice(page.indexOf('function schedule'),page.indexOf('function render'))+')')
const a={status:'Proposta'},b={status:'Proposta'},data={orders:[a,b],stock:4}
assert.equal(schedule(data,a,0,3),'')
assert.ok(schedule(data,b,1800000,1))
assert.ok(schedule(data,b,3600000,2))
assert.ok(schedule(data,b,3600000,0))
assert.equal(data.stock,1)
assert.equal(schedule(data,b,3600000,1),'')
assert.equal(data.stock,0)
console.log('OK: conflito, estoque, quantidade e horários consecutivos.')
