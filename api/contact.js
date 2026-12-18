// Vercel Node function. Keep both settings in the server environment.
export default async function handler(req,res){
 const fail=(code,message)=>res.status(code).json({message})
 if(req.method!=='POST')return fail(405,'Use POST')
 const {name,email,subject,message,website}=req.body||{}
 if(website||![name,email,subject,message].every(v=>typeof v==='string'&&v.trim())||
 subject.length>140||/[\r\n]/.test(subject)||name.length>100||email.length>254||message.length>4000||message.trim().length<10||
 !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return fail(400,'Check your details.')
 const {RESEND_API_KEY,CONTACT_FROM}=process.env
 if(!RESEND_API_KEY||!CONTACT_FROM)return fail(503,'Email service unconfigured')
 try{
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:CONTACT_FROM,to:['jhonguillerbarenio@gmail.com'],subject:'Portfolio · '+subject,reply_to:email,text:name+' <'+email+'>\n\n'+message}),signal:AbortSignal.timeout(8000)})
  if(!response.ok)return fail(502,'Email service unavailable')
  return res.json({ok:true})
 }catch{return fail(502,'Email service unavailable')}
}
