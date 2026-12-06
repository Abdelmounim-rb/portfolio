// Optional server delivery. Disabled until all required private configuration exists.
import { createHash } from 'node:crypto';
const services=new Set(['YouTube','Music Covers','Social Media','Brand Identity','Advertising','Motion Graphics','Custom']);
const packages=new Set(['','starter','professional','premium']);
const langs=new Set(['en','fr','ar']);
const clean=(v,max)=>typeof v==='string'&&v.length<=max?v.trim():null;
export function validate(body){
 if(!body||typeof body!=='object'||Array.isArray(body))return null;
 const {name,email,service,message,budget='',deadline='',reference='',package:pkg='',language='en',website=''}=body;
 const fields={name:clean(name,100),email:clean(email,254),message:clean(message,4000),budget:clean(budget,100),deadline:clean(deadline,10),reference:clean(reference,500)};
 if(Object.values(fields).some(v=>v===null)||!fields.name||!fields.message||!/^\S+@[^\s@]+\.[^\s@]+$/.test(fields.email)||/[\r\n]/.test(fields.email)||!services.has(service)||!packages.has(pkg)||!langs.has(language)||website!=='')return null;
 if(fields.deadline&&!/^\d{4}-\d{2}-\d{2}$/.test(fields.deadline))return null;
 if(fields.reference){try{if(!['https:','http:'].includes(new URL(fields.reference).protocol))return null}catch{return null}}
 return {...fields,service,package:pkg,language};
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 const fail=(status)=>res.status(status).json({ok:false});
 if(req.method!=='POST'){res.setHeader('Allow','POST');return fail(405)}
 const {SITE_URL,RESEND_API_KEY,INQUIRY_FROM,INQUIRY_TO,UPSTASH_REDIS_REST_URL,UPSTASH_REDIS_REST_TOKEN}=process.env;
 if(!SITE_URL||!RESEND_API_KEY||!INQUIRY_FROM||!INQUIRY_TO||!UPSTASH_REDIS_REST_URL||!UPSTASH_REDIS_REST_TOKEN)return fail(503);
 let origin;try{origin=new URL(SITE_URL).origin}catch{return fail(503)}
 if(req.headers.origin!==origin||!String(req.headers['content-type']||'').startsWith('application/json'))return fail(403);
 if(Number(req.headers['content-length']||0)>16000)return fail(413);
 let body=req.body;try{if(typeof body==='string')body=JSON.parse(body);if(JSON.stringify(body).length>16000)return fail(413)}catch{return fail(400)}
 const data=validate(body);if(!data)return fail(400);
 try{
  const ip=String(req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim();
  const hash=createHash('sha256').update(ip).digest('hex');
  const key='rb1:inquiry:'+hash+':'+Math.floor(Date.now()/600000);
  const limiter=await fetch(UPSTASH_REDIS_REST_URL+'/pipeline',{method:'POST',headers:{Authorization:'Bearer '+UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},body:JSON.stringify([['INCR',key],['EXPIRE',key,660]]),signal:AbortSignal.timeout(5000)});
  if(!limiter.ok)return fail(503);
  const results=await limiter.json();if(!Number.isInteger(results[0]?.result)||results[1]?.result!==1)return fail(503);
  if(results[0].result>5){res.setHeader('Retry-After','600');return fail(429)}
  const delivery=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:INQUIRY_FROM,to:[INQUIRY_TO],reply_to:data.email,subject:'rb1 project inquiry',text:Object.entries(data).map(([k,v])=>k+': '+v).join('\n')}),signal:AbortSignal.timeout(8000)});
  if(!delivery.ok)return fail(502);
  return res.status(200).json({ok:true});
 }catch{return fail(503)}
}
