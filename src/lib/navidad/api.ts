import { getChristmasCatalogGame } from "./catalog";
import { actorHash, decryptGift, encryptGift, newCode, newTreeId, normalizeCode, normalizeOwnerSession, ownerSession, ownerSessionHash, sessionAccessCode } from "./crypto";
const SESSION="pn_christmas_2026_owner";
const treeId=(s:unknown):s is string=>typeof s==="string"&&/^[a-f0-9]{20}$/.test(s);
const field=(s:unknown,max:number)=>typeof s==="string"?s.trim().slice(0,max):"";
type Tree={id:string;name:string;theme:string;count:number;balls?:string;topper?:string;createdAt?:string;packages?:unknown[]};
type RpcResult={tree?:Tree|null;owner?:boolean;unlocked?:boolean;error?:string;payloads?:string[]};
type Rpc=(action:string,data:Record<string,unknown>)=>Promise<RpcResult>;
const errText:Record<string,[number,string]>={forbidden:[403,"No tienes acceso a esta chimenea."],locked:[403,"Los regalos se abren el 25 de diciembre."],not_found:[404,"No hemos encontrado esa chimenea o código."],rate_limit:[429,"Demasiados intentos. Vuelve a probar más tarde."],full:[429,"Esta chimenea ha alcanzado su límite de sorpresas."],invalid:[400,"Revisa los datos."]};
function json(value:unknown,status=200,cookie?:string){
 const headers=new Headers({"Cache-Control":"no-store, private","Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff"});
 if(cookie!==undefined)headers.append("Set-Cookie",SESSION+"="+cookie+"; Path=/api/navidad; HttpOnly; SameSite=Lax; Max-Age="+(cookie?7776000:0)+(process.env.NODE_ENV==="production"?"; Secure":""));
 return Response.json(value,{status,headers});
}
function err(code:string){const [status,message]=errText[code]??[500,"No se pudo completar. Prueba más tarde."];return json({error:message},status);}
function session(req:Request){const v=req.headers.get("cookie")?.split(";").map(x=>x.trim()).find(x=>x.startsWith(SESSION+"="))?.slice(SESSION.length+1);return normalizeOwnerSession(v);}
function publicState(r:RpcResult){return {tree:r.tree??null,owner:r.owner===true,unlocked:r.unlocked===true};}
async function rpc(action:string,data:Record<string,unknown>):Promise<RpcResult>{
 const url=process.env.CHRISTMAS_SUPABASE_URL,apiKey=process.env.CHRISTMAS_SUPABASE_ANON_KEY,secret=process.env.CHRISTMAS_RPC_SECRET;
 if(!url||!apiKey||!secret||secret.length<32)throw Error("Missing Christmas configuration");
 const res=await fetch(url.replace(/\/$/,"")+"/rest/v1/rpc/pn_christmas_2026",{method:"POST",headers:{apikey:apiKey,Authorization:"Bearer "+apiKey,"Content-Type":"application/json"},body:JSON.stringify({p_secret:secret,p_action:action,p_data:data}),cache:"no-store",signal:AbortSignal.timeout(10000)});
 if(!res.ok)throw Error("Christmas RPC failed");return await res.json() as RpcResult;
}
function actor(req:Request){
 // Vercel proxy-controlled header. No raw IP is persisted.
 const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()||"unknown";
 return actorHash(ip,process.env.CHRISTMAS_RPC_SECRET??"local-test-secret");
}
export function createHandlers(call:Rpc=rpc){
 async function GET(req:Request){
  try{const id=new URL(req.url).searchParams.get("tree");if(id!==null&&!treeId(id))return err("invalid");const code=session(req);const r=await call("get",{tree:id,owner_hash:code?ownerSessionHash(code):null});return r.error?err(r.error):json(publicState(r));}catch{return err("server")}
 }
 async function POST(req:Request){
  try{
   const origin=req.headers.get("origin");if(!origin||origin!==new URL(req.url).origin)return err("forbidden");
   if(!req.headers.get("content-type")?.startsWith("application/json"))return err("invalid");
   const length=Number(req.headers.get("content-length")||0);if(length>12000)return err("invalid");
   const raw=await req.text();if(raw.length>12000)return err("invalid");let b:Record<string,unknown>;try{b=JSON.parse(raw);if(!b||typeof b!=="object"||Array.isArray(b))return err("invalid")}catch{return err("invalid")}
   const code=session(req),owner_hash=code?ownerSessionHash(code):null;
   if(b.action==="create"){const name=field(b.name,40),theme=field(b.theme,10);if(!name||!["classic","winter","magic"].includes(theme))return err("invalid");const balls=b.balls??"normal",topper=b.topper??"star";if(typeof balls!=="string"||!["few","normal","many"].includes(balls)||typeof topper!=="string"||!["star","diamond","snowflake"].includes(topper))return err("invalid");const tree=newTreeId(),fresh=ownerSession(newCode(),tree)!;const r=await call("create",{name,theme,balls,topper,tree,owner_hash:ownerSessionHash(fresh),actor:actor(req)});return r.error?err(r.error):json({...publicState(r),code:sessionAccessCode(fresh)},201,fresh)}
   if(b.action==="recover"){const entered=normalizeCode(b.code);if(!entered)return err("invalid");const tree=entered.length===8&&treeId(b.tree)?b.tree:null;const fresh=ownerSession(entered,tree);if(!fresh)return err("invalid");const r=await call("recover",{tree,owner_hash:ownerSessionHash(fresh),actor:actor(req)});return r.error?err(r.error):json(publicState(r),200,fresh)}
   if(b.action==="logout")return json({ok:true},200,"");
   if(b.action==="code"){if(!code)return err("forbidden");const r=await call("code",{owner_hash});return r.error?err(r.error):json({code:sessionAccessCode(code)})}
   if(b.action==="gift"){
    if(!treeId(b.tree))return err("invalid");
    const kind=b.kind,category=b.category??"game",wrap=b.wrap??"sock";
    if(kind!=="recommendation"&&kind!=="key")return err("invalid");
    if(typeof category!=="string"||!["game","movie","series","book","message"].includes(category))return err("invalid");
    if(typeof wrap!=="string"||!["sock","present","letter"].includes(wrap)||(category==="message")!==(wrap==="letter")||(kind==="key"&&category!=="game"))return err("invalid");
    const game=category==="message"?"":field(b.game,100),message=field(b.message,500),from=field(b.from,40),platform=field(b.platform,30),giftKey=field(b.key,120);
    if((b.category===undefined&&!message)||(category==="message"?!message:!game)||(kind==="key"&&(!giftKey||!["Steam","PlayStation","Xbox / Microsoft Store","Nintendo eShop","GOG","Epic Games Store","EA app","Ubisoft Connect","Battle.net","itch.io","Otra"].includes(platform))))return err("invalid");
    const shape=b.shape??"game",pattern=b.pattern??"plain",color=b.color??"#a83e39",ribbon=b.ribbon??"#e5c16c";
    if(typeof shape!=="string"||!["game","cube","tall","wide","round","heart"].includes(shape)||typeof pattern!=="string"||!["plain","stars","dots","stripes","pixels","snow"].includes(pattern)||typeof color!=="string"||typeof ribbon!=="string"||!/^#[0-9a-f]{6}$/i.test(color)||!/^#[0-9a-f]{6}$/i.test(ribbon))return err("invalid");
    // Reserve three existing valid hex-colour families for public wrapping metadata.
    // Older clients keep their original wrapping metadata; no schema rewrite is needed.
    const first=Array.from(from.normalize("NFC"))[0]?.toUpperCase()||"";
    const initial=/^[A-ZÑ]$/.test(first)?first:first.normalize("NFD").replace(/[\u0300-\u036f]/g,"").match(/^[A-Z]$/)?.[0]||"";
    const publicRibbon=b.wrap===undefined?ribbon:(wrap==="present"?"#fefd":wrap==="letter"?"#fefe":"#fefc")+(initial?initial.charCodeAt(0):0).toString(16).padStart(2,"0");
    const selected=category==="game"&&b.gameId?await getChristmasCatalogGame(b.gameId):null;
    const matched=selected&&selected.title.toLowerCase()===game.toLowerCase()?selected:null;
    const gift={kind,category,wrap,game,message,from,...(matched?{gameId:matched.id,coverUrl:matched.coverUrl}:{}),...(kind==="key"?{platform,key:giftKey}:{})};
    const r=await call("gift",{tree:b.tree,actor:actor(req),payload:encryptGift(gift,b.tree),package_shape:b.wrap===undefined?shape:wrap==="present"?"cube":"game",package_pattern:pattern,package_color:color,ribbon_color:publicRibbon});
    return r.error?err(r.error):json({tree:r.tree},201)
   }
   if(b.action==="open"){if(!code||!treeId(b.tree))return err("forbidden");const r=await call("open",{tree:b.tree,owner_hash});if(r.error)return err(r.error);if(!r.owner||!r.unlocked||!r.payloads)return err("forbidden");return json({gifts:r.payloads.map(p=>decryptGift(p,b.tree as string))})}
   return err("invalid");
  }catch{return err("server")}
 }
 return {GET,POST};
}

