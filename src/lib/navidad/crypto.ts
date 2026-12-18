import { createHash, createHmac, randomBytes, randomInt, createCipheriv, createDecipheriv } from "node:crypto";
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function newCode() { return Array.from({length:12},()=>alphabet[randomInt(alphabet.length)]).join(""); }
export function normalizeCode(code: unknown) {
 if(typeof code!=="string") return null;
 const n=code.toUpperCase().replace(/[\s\p{Pd}\u2212\u200B\u00AD]/gu,"");
 return (n.length===26 || n.length===16 || n.length===12 || n.length===8) && [...n].every(c=>alphabet.includes(c)) ? n : null;
}
export function displayCode(code:string) { if(code.length===8)return code; if(code.length===16||code.length===12)return code.match(/.{4}/g)!.join("-"); return [code.slice(0,5),code.slice(5,10),code.slice(10,15),code.slice(15,20),code.slice(20)].join("-"); }
export const sha256=(s:string)=>createHash("sha256").update(s,"utf8").digest("hex");
export const actorHash=(ip:string,secret:string)=>createHmac("sha256",secret).update("pn-christmas-rate:"+ip).digest("hex");
export const newTreeId=()=>randomBytes(10).toString("hex");
function key(){const v=process.env.CHRISTMAS_ENCRYPTION_KEY;const k=v?Buffer.from(v,"base64"):Buffer.alloc(0);if(k.length!==32)throw Error("Invalid Christmas encryption key");return k;}
export function encryptGift(value:unknown,tree:string){
 const iv=randomBytes(12),c=createCipheriv("aes-256-gcm",key(),iv);
 c.setAAD(Buffer.from(tree,"utf8"));
 const ct=Buffer.concat([c.update(JSON.stringify(value),"utf8"),c.final()]);
 return [iv,c.getAuthTag(),ct].map(x=>x.toString("base64url")).join(".");
}
export function decryptGift(payload:string,tree:string):unknown{
 const [iv,tag,ct]=payload.split(".").map(x=>Buffer.from(x,"base64url"));
 const d=createDecipheriv("aes-256-gcm",key(),iv);d.setAAD(Buffer.from(tree,"utf8"));d.setAuthTag(tag);
 return JSON.parse(Buffer.concat([d.update(ct),d.final()]).toString("utf8"));
}

/** New 12-character codes are globally recoverable; earlier 8-, 16- and 26-character codes remain valid. */
export function ownerSession(code:string,tree?:string|null){
 if(code.length===26||code.length===16||code.length===12)return code;
 if(code.length===8&&tree&&/^[a-f0-9]{20}$/.test(tree))return tree+"."+code;
 return null;
}
export function normalizeOwnerSession(value:unknown){
 if(typeof value!=="string")return null;
 const parts=value.split(".");
 if(parts.length===2){
  const code=normalizeCode(parts[1]);
  return code?.length===8?ownerSession(code,parts[0]):null;
 }
 const code=normalizeCode(value);
 return code&&(code.length===26||code.length===16||code.length===12)?code:null;
}
export function ownerSessionHash(value:string){
 if(value.length===26&&!value.includes("."))return sha256(value);
 const secret=process.env.CHRISTMAS_RPC_SECRET;
 if(!secret||secret.length<32)throw Error("Missing Christmas configuration");
 return createHmac("sha256",secret).update("pn-christmas-owner:"+value,"utf8").digest("hex");
}
export function sessionAccessCode(value:string){
 return displayCode(value.includes(".")?value.split(".")[1]:value);
}
