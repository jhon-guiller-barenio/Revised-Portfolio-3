import handle from '../api/contact.js'
import assert from 'node:assert/strict'
let code
const res={status(c){code=c;return this},json(v){return v}}
const body={name:'Sample',subject:'Enquiry',email:'test@example.com',message:'Checking the local contact form.'}
delete process.env.RESEND_API_KEY
global.fetch=async()=>({ok:true})
for(const [method,data,expected] of [['GET',{},405],['POST',{},400],['POST',{...body,email:'bad'},400],['POST',body,503]]){
 await handle({method,body:data},res)
 assert.equal(code,expected)
}
process.env.RESEND_API_KEY='test'
process.env.CONTACT_FROM='test@example.com'
assert.equal((await handle({method:'POST',body},res)).ok,true)
console.log('Contact tests passed with mock provider')
