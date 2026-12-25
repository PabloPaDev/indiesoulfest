(()=>{
// The scene and PNG share the same renderer. No server or WebGL dependency.
const sockColors=['#b34443','#426b63','#3c5a85','#a97b37','#8b5a83','#a65e43'];
function initialOf(name){const letter=Array.from(String(name||'').trim().normalize('NFC'))[0]?.toUpperCase()||'';return /^[A-ZÑ]$/.test(letter)?letter:letter.normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/^[A-Z]$/)?.[0]||'';}
// The existing public ribbon colour slot is unused by stockings. Reserve an almost-white
// colour family for new stockings' public A-Z/Ñ monogram; legacy wrapping colours stay valid.
function sockRibbon(name,wrap='sock'){const letter=initialOf(name);return ({sock:'#fefc',present:'#fefd',letter:'#fefe'}[wrap]||'#fefc')+(letter?letter.charCodeAt(0):0).toString(16).padStart(2,'0');}
function sockSpec(p,i){const color=typeof p?.color==='string'&&/^#[a-f0-9]{6}$/i.test(p.color)?p.color:sockColors[i%sockColors.length];const m=String(p?.ribbon||'').match(/^#fef([cde])([a-f0-9]{2})$/i);const initial=m?initialOf(String.fromCharCode(parseInt(m[2],16))):'';return {color,initial,wrap:m?({c:'sock',d:'present',e:'letter'}[m[1].toLowerCase()]):'sock',pattern:['plain','stars','dots','stripes','pixels','snow'].includes(p?.pattern)?p.pattern:['stars','stripes','pixels','snow'][i%4]};}
function rounded(ctx,x,y,w,h,r,fill){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();}
function grad(ctx,x,y,w,h,colors){const g=ctx.createLinearGradient(x,y,x+w,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function drawSock(ctx,x,y,scale,spec){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 const body=new Path2D();body.moveTo(-26,12);body.lineTo(26,12);body.lineTo(26,65);body.bezierCurveTo(26,78,40,77,52,80);body.bezierCurveTo(77,88,77,117,51,127);body.bezierCurveTo(32,134,-11,126,-23,115);body.bezierCurveTo(-31,107,-28,88,-27,80);body.closePath();
 ctx.shadowColor='#30201866';ctx.shadowBlur=8;ctx.shadowOffsetX=4;ctx.shadowOffsetY=6;ctx.fillStyle=spec.color;ctx.fill(body);ctx.shadowColor='transparent';ctx.save();ctx.clip(body);
 const shade=ctx.createLinearGradient(-30,0,75,90);shade.addColorStop(0,'#ffffff3c');shade.addColorStop(.55,'#ffffff00');shade.addColorStop(1,'#00000045');ctx.fillStyle=shade;ctx.fillRect(-32,0,110,140);
 ctx.strokeStyle='#fff7';ctx.fillStyle='#fff9';ctx.lineWidth=2;
 for(let yy=38;yy<140;yy+=23)for(let xx=-24;xx<75;xx+=23){ctx.save();ctx.translate(xx,yy);if(spec.pattern==='dots'){ctx.beginPath();ctx.arc(0,0,3.2,0,Math.PI*2);ctx.fill();}else if(spec.pattern==='stars'){ctx.beginPath();for(let j=0;j<10;j++){let a=j*Math.PI/5-Math.PI/2,r=j%2?2.5:6;j?ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();}else if(spec.pattern==='pixels'){ctx.fillRect(-5,-2,10,4);ctx.fillRect(-2,-5,4,10);}else if(spec.pattern==='snow'){ctx.beginPath();for(let j=0;j<3;j++){let a=j*Math.PI/3;ctx.moveTo(-6*Math.cos(a),-6*Math.sin(a));ctx.lineTo(6*Math.cos(a),6*Math.sin(a));}ctx.stroke();}ctx.restore();}
 if(spec.pattern==='stripes'){ctx.lineWidth=7;for(let i=-150;i<160;i+=22){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+120,140);ctx.stroke();}}
 // knitted texture and contrasting heel/toe stitching
 ctx.strokeStyle='#fff2';ctx.lineWidth=.85;for(let xx=-28;xx<75;xx+=4){ctx.beginPath();ctx.moveTo(xx,12);ctx.lineTo(xx,140);ctx.stroke();}ctx.fillStyle='#fff3';ctx.beginPath();ctx.ellipse(59,109,18,24,.4,0,Math.PI*2);ctx.fill();ctx.restore();
 ctx.strokeStyle='#fff7';ctx.lineWidth=1.1;ctx.setLineDash([2,3]);ctx.stroke(body);ctx.setLineDash([]);
 ctx.strokeStyle='#e3d5bb';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-20,5);ctx.bezierCurveTo(-45,-25,-7,-37,-11,3);ctx.stroke();
 rounded(ctx,-31,0,62,29,6,grad(ctx,-31,0,62,29,['#fffdf4','#e4d7c1','#fff7e6']));ctx.strokeStyle='#b9aa963d';for(let i=-26;i<30;i+=4){ctx.beginPath();ctx.moveTo(i,4);ctx.lineTo(i,25);ctx.stroke();}
 if(spec.initial){ctx.fillStyle='#713936';ctx.font='bold 21px Georgia, serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(spec.initial,0,15);}
 ctx.restore();
}
function lightString(ctx,x,y,w,count,t,drop=34){
 ctx.save();ctx.strokeStyle='#393f30';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+w/2,y+drop*2,x+w,y);ctx.stroke();const colors=['#ffd47d','#ed9c87','#b9ceaa','#f9e4b7'];
 for(let i=0;i<count;i++){const u=(i+.5)/count,px=x+w*u,py=y+4*drop*u*(1-u),color=colors[i%4];ctx.fillStyle='#746042';ctx.fillRect(px-3,py-2,6,8);ctx.shadowBlur=13+5*Math.sin(t*1.7+i);ctx.shadowColor=color;ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(px,py+8,5.5,9,0,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#fff9';ctx.beginPath();ctx.ellipse(px-1.6,py+4,1.5,3,0,0,Math.PI*2);ctx.fill();}ctx.restore();
}
function drawPresent(ctx,x,y,scale,spec){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 const poly=(points,fill)=>{ctx.beginPath();points.forEach(([px,py],i)=>i?ctx.lineTo(px,py):ctx.moveTo(px,py));ctx.closePath();ctx.fillStyle=fill;ctx.fill();};
 // Contact shadow, front, shaded right side and visible top give the parcel actual depth.
 ctx.save();ctx.shadowColor='#36221966';ctx.shadowBlur=10;ctx.fillStyle='#36221938';ctx.beginPath();ctx.ellipse(2,1,55,7,0,0,Math.PI*2);ctx.fill();ctx.restore();
 poly([[32,-61],[56,-77],[56,-16],[32,0]],spec.color);
 poly([[32,-61],[56,-77],[56,-16],[32,0]],grad(ctx,32,-62,24,64,['#25190e16','#281b2266']));
 rounded(ctx,-48,-62,81,62,3,spec.color);
 rounded(ctx,-48,-62,81,62,3,grad(ctx,-48,-62,81,62,['#ffffff38','#ffffff00','#23170d30']));
 ctx.save();ctx.beginPath();ctx.roundRect(-48,-62,81,62,3);ctx.clip();
 ctx.fillStyle='#fff7';ctx.strokeStyle='#fff7';ctx.lineWidth=2;
 for(let a=-40;a<33;a+=19)for(let b=-54;b<0;b+=19){if(spec.pattern==='dots'){ctx.beginPath();ctx.arc(a,b,3,0,Math.PI*2);ctx.fill();}else if(spec.pattern==='stars'){ctx.font='13px serif';ctx.fillText('✦',a,b);}else if(spec.pattern==='snow'){ctx.font='13px serif';ctx.fillText('❄',a,b);}else if(spec.pattern==='pixels'){ctx.fillRect(a,b,7,7);}else if(spec.pattern==='stripes'){ctx.beginPath();ctx.moveTo(a,-64);ctx.lineTo(a+36,5);ctx.stroke();}}
 ctx.restore();
 poly([[-51,-66],[34,-66],[59,-83],[-26,-83]],spec.color);
 poly([[-51,-66],[34,-66],[59,-83],[-26,-83]],'#ffffff49');
 poly([[34,-66],[59,-83],[59,-73],[34,-54]],spec.color);
 poly([[34,-66],[59,-83],[59,-73],[34,-54]],'#24170f4d');
 rounded(ctx,-51,-66,85,12,2,spec.color);
 rounded(ctx,-51,-66,85,12,2,'#ffffff25');
 // The satin ribbon continues across the visible top and right side.
 const ribbon=grad(ctx,-14,-65,15,65,['#fff0c8','#e7be78','#f8dfab']);
 ctx.fillStyle=ribbon;ctx.fillRect(-15,-66,13,66);ctx.fillRect(-48,-32,81,9);
 poly([[33,-32],[56,-48],[56,-39],[33,-23]],'#d5a666');
 poly([[-15,-66],[-2,-66],[23,-83],[10,-83]],'#fff0c8');
 poly([[-37,-75],[49,-75],[36,-66],[-50,-66]],'#ead3a0');
 // Two folded bow loops, highlights and a small tag.
 ctx.fillStyle='#efcf94';ctx.beginPath();ctx.moveTo(6,-76);ctx.bezierCurveTo(-31,-102,-38,-84,-19,-77);ctx.quadraticCurveTo(-7,-72,6,-76);ctx.bezierCurveTo(41,-102,47,-83,27,-77);ctx.quadraticCurveTo(17,-72,6,-76);ctx.fill();
 ctx.strokeStyle='#fff1c8';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-26,-88);ctx.quadraticCurveTo(-14,-91,6,-76);ctx.quadraticCurveTo(25,-91,35,-87);ctx.stroke();rounded(ctx,0,-82,12,9,3,'#d7ad6e');
 if(spec.initial){rounded(ctx,10,-49,19,17,3,'#fff5df');ctx.fillStyle='#713936';ctx.font='bold 13px Georgia';ctx.textAlign='center';ctx.fillText(spec.initial,19.5,-36);}
 ctx.restore();
}
function drawLetter(ctx,x,y,scale,spec){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.shadowColor='#392c2555';ctx.shadowBlur=6;ctx.shadowOffsetY=4;
 rounded(ctx,-44,-54,88,54,4,'#fff7e4');ctx.shadowColor='transparent';ctx.strokeStyle='#c9a989';ctx.lineWidth=1.5;
 ctx.beginPath();ctx.moveTo(-43,-52);ctx.lineTo(0,-21);ctx.lineTo(43,-52);ctx.moveTo(-43,-1);ctx.lineTo(-14,-25);ctx.moveTo(43,-1);ctx.lineTo(14,-25);ctx.stroke();
 ctx.fillStyle=spec.color;ctx.beginPath();ctx.arc(0,-21,9,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff7e4';ctx.font='bold 11px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(spec.initial||'♥',0,-20);ctx.restore();
}
function fireplaceLayout(gifts){
 const socks=gifts.filter(g=>g.wrap==='sock'),presents=gifts.filter(g=>g.wrap==='present'),letters=gifts.filter(g=>g.wrap==='letter');
 const tubeRows=Math.ceil(Math.max(0,socks.length-10)/10),letterRows=Math.ceil(letters.length/10),floorRows=Math.ceil(presents.length/10);
 const extra=Math.max(0,tubeRows*100+letterRows*65);
 return {socks,presents,letters,tubeRows,letterRows,floorRows,extra,height:884+extra+Math.max(0,floorRows-1)*77};
}
function giftCount(n){return n===0?'Todavía no hay sorpresas.':n===1?'1 sorpresa en la chimenea':n+' sorpresas en la chimenea';}
function paintFireplace(ctx,w,h,theme,balls,topper,gifts,t,owner='',hit=null){
 ctx.clearRect(0,0,w,h);ctx.save();const layout=fireplaceLayout(gifts),{socks,presents,letters,tubeRows,letterRows,floorRows,extra}=layout;const logicalH=layout.height;const scale=Math.min(w/900,h/logicalH);ctx.translate((w-900*scale)/2,(h-logicalH*scale)/2);ctx.scale(scale,scale);
 const palette={classic:['#7e5140','#b56e51','#d18b68','#694533','#4c352a'],winter:['#687d78','#94aaa0','#c8d4c6','#526760','#35483f'],magic:['#6d576e','#a18ba0','#c6b0bd','#514050','#392e42']}[theme]||['#7e5140','#b56e51','#d18b68','#694533','#4c352a'];
 // A softly lit wall, without a card or platform, and a long solid mantel.
 const glow=ctx.createRadialGradient(450,510,10,450,510,490);glow.addColorStop(0,'#e7b16a45');glow.addColorStop(1,'#e7b16a00');ctx.fillStyle=glow;ctx.fillRect(0,0,900,910);
 // Upper chimney breast: a narrower masonry stack with a projecting stone cap.
 ctx.save();ctx.shadowColor='#392c2540';ctx.shadowBlur=19;ctx.shadowOffsetX=8;ctx.shadowOffsetY=9;rounded(ctx,142,20,616,179+extra,11,palette[0]);ctx.restore();
 rounded(ctx,142,20,616,179+extra,9,grad(ctx,142,20,616,179+extra,[palette[2],palette[1],palette[0]]));
 ctx.save();ctx.beginPath();ctx.roundRect(147,29,606,166+extra,5);ctx.clip();ctx.fillStyle='#49372b35';ctx.fillRect(147,29,606,166+extra);
 for(let row=0;row<Math.ceil((166+extra)/43);row++)for(let col=-1;col<8;col++){const x=147+col*94+(row%2?47:0),y=30+row*43;rounded(ctx,x+3,y+3,88,37,5,grad(ctx,x,y,88,37,[palette[2],palette[1],palette[0]]));ctx.fillStyle='#fff2';ctx.fillRect(x+8,y+5,73,2);}
 ctx.restore();rounded(ctx,127,11,646,24,7,grad(ctx,127,11,646,24,['#e7d4b8','#d0b596','#917359']));rounded(ctx,127,11,646,6,3,'#eadac0');
 // A second festive garland sits on the upper stone ledge, ready for more stockings.
 ctx.save();ctx.strokeStyle='#254b3b';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(145,16);ctx.quadraticCurveTo(450,45,755,16);ctx.stroke();
 for(let i=0;i<50;i++){const u=i/49,x=145+610*u,y=16+58*u*(1-u);ctx.strokeStyle=i%2?'#456c4b':'#365740';ctx.lineWidth=3.5;for(const j of [-1,1]){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+j*10,y-8-(i%3)*2);ctx.stroke();}}
 lightString(ctx,145,22,610,({few:10,normal:18,many:26})[balls]||18,t,16);ctx.restore();
 ctx.translate(0,extra);
 ctx.save();ctx.shadowColor='#392c2560';ctx.shadowBlur=32;ctx.shadowOffsetY=16;rounded(ctx,79,220,742,604,24,palette[0]);ctx.restore();
 rounded(ctx,79,220,742,604,20,grad(ctx,79,220,742,604,[palette[2],palette[1],palette[0]]));
 // staggered masonry with bevel highlights
 ctx.save();ctx.beginPath();ctx.roundRect(83,241,734,567,8);ctx.clip();ctx.fillStyle='#49372b35';ctx.fillRect(83,241,734,567);
 for(let row=0;row<12;row++)for(let col=-1;col<9;col++){const x=85+col*94+(row%2?47:0),y=242+row*49;rounded(ctx,x+3,y+3,88,43,5,grad(ctx,x,y,88,43,[palette[2],palette[1],palette[0]]));ctx.fillStyle='#fff2';ctx.fillRect(x+8,y+5,73,2);}
 ctx.restore();
 // arch recessed into the brickwork
 const arch=(x,y,w,bottom)=>{ctx.beginPath();ctx.moveTo(x,bottom);ctx.lineTo(x,y+w/2);ctx.arc(x+w/2,y+w/2,w/2,Math.PI,0);ctx.lineTo(x+w,bottom);ctx.closePath();};
 arch(229,369,442,800);ctx.fillStyle=palette[4];ctx.fill();arch(254,391,392,796);ctx.fillStyle=grad(ctx,254,391,392,405,['#2d2421','#140f0f','#4b2820']);ctx.fill();
 ctx.save();arch(254,391,392,796);ctx.clip();const fireGlow=ctx.createRadialGradient(450,715,9,450,715,245);fireGlow.addColorStop(0,'#ffb74799');fireGlow.addColorStop(.47,'#d451244a');fireGlow.addColorStop(1,'#d4512400');ctx.fillStyle=fireGlow;ctx.fillRect(254,390,392,410);
 for(let j=0;j<5;j++){ctx.save();ctx.translate(450+(j-2)*38,754);ctx.rotate((j%2?-.18:.16));rounded(ctx,-78,-11,151,27,13,grad(ctx,-78,-11,151,27,['#986140','#5d3426','#331c17']));ctx.fillStyle='#c28755';ctx.beginPath();ctx.ellipse(66,2,11,12,0,0,Math.PI*2);ctx.fill();ctx.restore();}
 for(let i=0;i<5;i++){const x=450+(i-2)*36,base=750,hh=118+35*Math.sin(t*2.7+i*2.2)+25*(i%2);ctx.save();ctx.translate(x,base);ctx.beginPath();ctx.moveTo(-40,0);ctx.bezierCurveTo(-77,-40,-20,-hh*.57,6,-hh);ctx.bezierCurveTo(-10,-hh*.48,60,-hh*.55,42,0);ctx.closePath();ctx.fillStyle=grad(ctx,0,-hh,0,hh,['#ffe7a0','#f5a244','#ce4728']);ctx.globalAlpha=.83;ctx.fill();ctx.scale(.56,.64);ctx.fillStyle='#fff1ab';ctx.globalAlpha=.86;ctx.fill();ctx.restore();}
 for(let i=0;i<12;i++){const a=(t*.28+i*.087)%1;ctx.globalAlpha=(1-a)*.8;ctx.fillStyle='#ffcb73';ctx.beginPath();ctx.arc(450+Math.sin(i*9+t)*105,730-a*216,2.4,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;ctx.restore();
 // projecting stone hearth and wooden mantel
 rounded(ctx,49,800,802,57,9,grad(ctx,49,800,802,57,['#e7d4b8','#d0b596','#917359']));rounded(ctx,49,799,802,17,5,'#eadac0');
 rounded(ctx,44,198,812,49,10,grad(ctx,44,198,812,49,['#aa7952','#805235','#583824']));rounded(ctx,35,177,830,27,9,grad(ctx,35,177,830,27,['#d0a47b','#a0714d','#815338']));
 ctx.strokeStyle='#edc49b4d';ctx.lineWidth=2;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(75,205+i*5);ctx.bezierCurveTo(280,198+i*6,530,221+i*5,825,205+i*5);ctx.stroke();}
 // garland, a small ornament at its centre, and Christmas bulbs
 ctx.strokeStyle='#254b3b';ctx.lineWidth=17;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(70,174);ctx.quadraticCurveTo(450,247,830,174);ctx.stroke();
 for(let i=0;i<61;i++){const u=i/60,x=70+760*u,y=174+146*u*(1-u);ctx.strokeStyle=i%2?'#456c4b':'#365740';ctx.lineWidth=4;for(let j=-1;j<=1;j+=2){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+j*12,y-11-(i%3)*3);ctx.stroke();}}
 lightString(ctx,70,181,760,({few:13,normal:23,many:33})[balls]||23,t,38);
 ctx.fillStyle='#b64a43';ctx.beginPath();ctx.moveTo(450,211);ctx.bezierCurveTo(413,182,397,198,413,226);ctx.lineTo(450,223);ctx.bezierCurveTo(490,198,502,182,487,226);ctx.lineTo(450,223);ctx.fill();rounded(ctx,444,208,12,15,3,'#d7a563');
 ctx.save();ctx.shadowColor='#392c2555';ctx.shadowBlur=4;ctx.shadowOffsetY=2;ctx.fillStyle='#f5d795';ctx.font=initialOf(owner)?'82px serif':'50px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(initialOf(owner)|| (topper==='diamond'?'◆':topper==='snowflake'?'❄':'★'),450,(letterRows?123:111)+tubeRows*100-extra);ctx.restore();
 // The first ten stockings hang from the mantel; overflow uses real rails on the chimney breast.
 function sockRow(list,y,span,maxScale,garland){const pitch=Math.min(110,span/list.length),size=Math.min(maxScale,pitch/88);list.forEach((spec,i)=>{const x=450+(i-(list.length-1)/2)*pitch;const hangY=garland?garland(x,size):y;drawSock(ctx,x,hangY,size,spec);hit?.(spec,x-34*size,hangY-25*size,100*size,159*size);});}
 // Position each loop on the arc of its garland, rather than a straight horizontal baseline.
 const garlandHook=(x,size,start,width,base,curve)=>{const u=Math.max(0,Math.min(1,(x-20*size-start)/width));return base+curve*u*(1-u)+23*size+4;};
 if(socks.length)sockRow(socks.slice(0,10),246,710,.91,(x,size)=>garlandHook(x,size,70,760,174,146));
 for(let row=0;row<tubeRows;row++){const list=socks.slice(10+row*10,20+row*10),y=61+row*100-extra;if(row)rounded(ctx,166,y-14,568,11,5,'#8e684d');sockRow(list,y,550,.68,row?null:(x,size)=>garlandHook(x,size,145,610,16,58)-extra);}
 // Sealed letters rest on the mantel (extra rows on ledges just above it).
 for(let row=0;row<letterRows;row++){const list=letters.slice(row*10,row*10+10),y=row?173-row*65:183;const pitch=Math.min(92,740/list.length);if(row)rounded(ctx,70,y,760,8,4,'#a0714d');list.forEach((spec,i)=>{const x=450+(i-(list.length-1)/2)*pitch,size=Math.min(.86,pitch/83);drawLetter(ctx,x,y,size,spec);hit?.(spec,x-44*size,y-54*size,88*size,54*size);});}
 // Wrapped presents are on the floor, never hung on the fireplace.
 for(let row=0;row<floorRows;row++){const list=presents.slice(row*10,row*10+10),y=857+row*77,pitch=Math.min(140,760/list.length);list.forEach((spec,i)=>{const x=450+(i-(list.length-1)/2)*pitch,size=Math.min(1.16,pitch/108);drawPresent(ctx,x,y,size,spec);hit?.(spec,x-51*size,y-98*size,110*size,98*size);});}
 ctx.restore();
}
function Eu(root){const stage=root.querySelector('#stage'),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas no disponible');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Chimenea navideña con calcetines, regalos y cartas');stage.prepend(canvas);root.querySelector('#loading').hidden=true;stage.dataset.ready='true';let theme='classic',balls='normal',topper='star',owner='',gifts=[],frame=0,last=0,stopped=false,interactive=false;const targets=document.createElement('div');targets.className='gift-targets';targets.style.cssText='position:absolute;inset:0;pointer-events:none';stage.append(targets);
 function resize(){stage.style.aspectRatio='900 / '+fireplaceLayout(gifts).height;const r=stage.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(r.width*d));canvas.height=Math.max(1,Math.round(r.height*d));render(performance.now());positionTargets();}
 function render(now){paintFireplace(ctx,canvas.width,canvas.height,theme,balls,topper,gifts,now/1000,owner);}
 function positionTargets(){targets.replaceChildren();if(!interactive)return;const w=canvas.width,h=canvas.height,layout=fireplaceLayout(gifts),scale=Math.min(w/900,h/layout.height),offsetX=(w-900*scale)/2,offsetY=(h-layout.height*scale)/2;paintFireplace(ctx,w,h,theme,balls,topper,gifts,performance.now()/1000,owner,(spec,x,y,bw,bh)=>{const b=document.createElement('button');b.type='button';b.dataset.act='pick:'+spec.index;b.className='gift-target';b.setAttribute('aria-label','Abrir '+({sock:'calcetín',present:'regalo',letter:'carta'}[spec.wrap])+(spec.initial?' de '+spec.initial:'')+' '+(spec.index+1));b.style.cssText='position:absolute;pointer-events:auto;background:transparent;border:0;border-radius:8px;padding:0;left:'+((offsetX+x*scale)/w*100)+'%;top:'+((offsetY+(y+layout.extra)*scale)/h*100)+'%;width:'+(bw*scale/w*100)+'%;height:'+(bh*scale/h*100)+'%';targets.append(b);});}

 const observer=new ResizeObserver(resize);observer.observe(stage);resize();function tick(now){if(stopped)return;if(!document.hidden&&!(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)&&now-last>66){last=now;render(now);}frame=requestAnimationFrame(tick);}frame=requestAnimationFrame(tick);
 return {setTheme(v){theme=v;render(performance.now());},setDecorations(a,b){balls=a;topper=b;render(performance.now());},setGifts(v){gifts=(Array.isArray(v)?v.slice(0,36):Array.from({length:Math.min(36,Math.max(0,Number(v)||0))},()=>null)).map((p,i)=>({...sockSpec(p,i),index:i}));resize();},setInteractive(v){interactive=!!v;positionTargets();},setOwner(v){owner=v;render(performance.now());},setVisitorMode(){},capture(){const c=document.createElement('canvas');c.width=1080;c.height=1120;paintFireplace(c.getContext('2d'),1080,1120,theme,balls,topper,gifts,2,owner);return c;},dispose(){stopped=true;cancelAnimationFrame(frame);observer.disconnect();targets.remove();canvas.remove();}};
}

var vs=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function W_(root){
 const el=(selector)=>root.querySelector(selector);
 const view=el("#view"),modal=el("#modal"),status=el("#status"),heading=el("#tree-heading"),stage=el("#stage");
 const origin="/api/navidad",donation="https://www.buymeacoffee.com/playnotes";
 let giftCache=null,opened=new Set();let scene,state={tree:null,owner:false,unlocked:false},mode="home",theme="classic",balls="normal",topper="star",code="",busy=false,disposed=false,shareFile=null,privateFile=null,shareObjectUrl="",cancelCatalog=()=>{};
 try{scene=Eu(root);}catch(error){el("#loading").textContent="La chimenea no está disponible en este dispositivo. Aún puedes dejar sorpresas.";}
 const button=(label,action,style="primary")=>'<button type="button" class="'+style+'" data-act="'+action+'">'+label+'</button>';
 function message(text,isError=false){
  status.textContent=text;status.hidden=!text;status.className=isError?"error":"";
  const ms=el("#modal-status");ms.textContent=text;ms.hidden=!text||!modal.open;ms.className=isError?"error":"";
 }
 function clearModal(){
  cancelCatalog();cancelCatalog=()=>{};code="";shareFile=null;privateFile=null;
  if(shareObjectUrl){URL.revokeObjectURL(shareObjectUrl);shareObjectUrl="";}
  el("#modal-body").replaceChildren();
 }
 function openModal(title,html){
  clearModal();el("#modal-status").hidden=true;el("#modal-title").textContent=title;el("#modal-body").innerHTML=html;
  if(!modal.open)modal.showModal();modal.scrollTop=0;
 }
 function closeModal(){if(modal.open)modal.close();clearModal();}
 el("#close").onclick=closeModal;modal.addEventListener("cancel",event=>{event.preventDefault();closeModal();});
 function publicLink(id=state.tree?.id){const url=new URL(location.pathname,location.origin);if(id)url.searchParams.set("t",id);return url.href;}
 function setUrl(id){history.replaceState(null,"",publicLink(id||""));}
 function treeIdFromInput(value){
  let raw=String(value||"").trim();
  for(let i=0;i<3;i++){
   const compact=raw.replace(/\s/g,"");
   if(/^[a-f0-9]{20}$/i.test(compact))return compact.toLowerCase();
   try{const id=new URL(compact).searchParams.get("t");if(id&&/^[a-f0-9]{20}$/i.test(id))return id.toLowerCase();}catch{}
   const match=compact.match(/(?:[?&]|^)t=([a-f0-9]{20})(?![a-f0-9])/i);if(match)return match[1].toLowerCase();
   try{const decoded=decodeURIComponent(raw);if(decoded===raw)break;raw=decoded;}catch{break;}
  }
  return null;
 }
 const themeChoices=()=>'<div class="label">Estilo de la chimenea</div><div class="themes">'+[["classic","Clásica","#b56e51"],["winter","Nevada","#94aaa0"],["magic","Mágica","#a18ba0"]].map(([value,label,color])=>'<button type="button" class="'+(theme===value?"selected":"")+'" data-theme="'+value+'" aria-pressed="'+(theme===value)+'"><span class="swatch" style="background:'+color+'"></span>'+label+'</button>').join("")+'</div>';
 function choiceRow(label,key,options,current){return '<div class="label">'+label+'</div><div class="themes">'+options.map(([value,name])=>'<button type="button" class="'+(current===value?"selected":"")+'" data-deco="'+key+'" data-value="'+value+'" aria-pressed="'+(current===value)+'">'+name+'</button>').join("")+'</div>';}
 function countdown(compact=false){
  if(state.unlocked)return "¡Ya es Navidad!";
  const days=Math.max(1,Math.ceil((Date.parse("2026-12-24T23:00:00Z")-Date.now())/86400000));
  return (compact?"Se abren el 25 dic. · ":"Se abren el 25 de diciembre · ")+days+" "+(days===1?"día":"días");
 }
 function show(next=mode){
  mode=next;root.dataset.mode=next;scene?.setInteractive(false);
  const visitor=next==="tree"&&!state.owner&&!!state.tree;root.dataset.visitor=String(visitor);scene?.setVisitorMode(visitor);
  stage.before(heading);
  if(next==="home"){
   scene?.setOwner("");scene?.setTheme("classic");scene?.setDecorations("normal","star");scene?.setGifts([{color:"#af4245",pattern:"stars",ribbon:sockRibbon("P")},{color:"#436b63",pattern:"pixels",ribbon:sockRibbon("S","present")},{color:"#3d5d83",pattern:"snow",ribbon:sockRibbon("M","letter")}]);
   el("#heading").textContent="Tu chimenea gamer";el("#subtitle").textContent="Esta Navidad, tus amigos pueden dejarte recomendaciones, claves de videojuegos o cartas con palabras bonitas.";
   view.innerHTML=button("Crear mi chimenea","create")+button("Recuperar mi chimenea","recover","secondary")+'<p class="small center" style="margin-top:12px">Gratis, sin crear cuenta.</p>';return;
  }
  if(next==="create"){
   scene?.setOwner("");scene?.setGifts(0);scene?.setTheme(theme);scene?.setDecorations(balls,topper);
   el("#heading").textContent="Crea tu chimenea";el("#subtitle").textContent="Ponle tu nombre y personalízala antes de compartirla.";
   view.innerHTML='<form id="create-form"><label class="field">Tu nombre<input name="name" maxlength="40" required autocomplete="given-name" placeholder="¿Cómo te llamas?"></label><div class="controls">'+themeChoices()+choiceRow("Luces de Navidad","balls",[["few","Pocas"],["normal","Normales"],["many","Muchas"]],balls)+'</div><div class="notice">Guarda el código privado y el enlace de tu chimenea para recuperarla desde cualquier dispositivo.</div><button class="primary" type="submit">Crear mi chimenea</button></form>'+button("Volver","home","quiet");return;
  }
  const tree=state.tree;if(!tree){show("home");return;}
  scene?.setOwner(tree.name);scene?.setTheme(tree.theme);scene?.setDecorations(tree.balls||"normal",tree.topper||"star");
  const count=Number(tree.count)||0;
  scene?.setGifts(Array.isArray(tree.packages)?tree.packages.concat(Array.from({length:Math.max(0,Math.min(36,count)-tree.packages.length)},()=>null)):count);
  el("#heading").textContent="La chimenea de "+tree.name;
  let created="";if(tree.createdAt){const d=new Date(tree.createdAt);if(!isNaN(d.getTime()))created="Creada el "+d.toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"});}
  el("#subtitle").textContent=created||(state.owner?"Tu rincón navideño de videojuegos":"");scene?.setInteractive(state.owner&&state.unlocked&&count>0);
  const info='<div class="tree-summary"><strong>'+giftCount(count)+'</strong><p>'+countdown()+'</p>'+(count>36?'<p class="small">Se muestran las primeras 36 sorpresas.</p>':"")+'</div>';
  if(state.owner)view.innerHTML='<div class="owner-actions"><div class="owner-summary"><strong>'+count+(count===1?" sorpresa":" sorpresas")+'</strong><p>'+countdown(true)+'</p></div>'+button("Compartir mi chimenea","share")+'<a class="owner-support" href="'+donation+'" target="_blank" rel="noopener noreferrer">☕ Apoyar el proyecto</a>'+button("Mi código de acceso","code","secondary")+'</div>'+(count>36?'<p class="small center">Se muestran las primeras 36 sorpresas.</p>':"")+(state.unlocked&&count?'<p class="small center" style="margin:12px 0 0">Toca un calcetín, un regalo o una carta para abrirlo.</p>'+button("Elegir una sorpresa","open"):"")+button("Salir de mi chimenea","logout","quiet");
  else view.innerHTML=info+'<div class="visitor-actions">'+button('Deja una sorpresa<span style="display:block;font-size:13px;font-weight:400;line-height:1.35;margin-top:3px">Un juego, una recomendación o unas palabras bonitas.</span>',"gift")+button("Crear mi chimenea","create","secondary")+'</div>'+button("Recuperar mi chimenea","recover","quiet");
 }
 async function request(action,data={}){
  const res=await fetch(origin,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({action,...data})});
  const payload=await res.json().catch(()=>({error:"No se pudo conectar. Inténtalo otra vez."}));if(!res.ok)throw Error(payload.error||"No se pudo completar.");return payload;
 }
 async function getTree(id){
  const res=await fetch(origin+(id?"?tree="+encodeURIComponent(id):""),{credentials:"same-origin",cache:"no-store"});
  const payload=await res.json();if(!res.ok)throw Error(payload.error||"No encontramos la chimenea.");
  if(disposed)return;state=payload;show(state.tree?"tree":"home");
 }
 async function run(fn){
  if(busy)return;busy=true;root.querySelectorAll("button[type=submit]").forEach(b=>b.disabled=true);
  try{await fn();}catch(e){if(!disposed)message(e.message||"Ha ocurrido un error.",true);}
  finally{busy=false;root.querySelectorAll("button[type=submit]").forEach(b=>b.disabled=false);}
 }
 async function copy(value){
  try{await navigator.clipboard.writeText(value);}catch{
   const temp=document.createElement("textarea");temp.value=value;document.body.append(temp);temp.select();
   const ok=document.execCommand("copy");temp.remove();if(!ok)throw Error("No se pudo copiar. Selecciona el texto y cópialo.");
  }
 }
 function compactCode(value){return String(value??"").toUpperCase().replace(/[\s\p{Pd}\u2212\u200B\u00AD]/gu,"");}
 function privateCode(value){
  value=compactCode(value);
  openModal("Guarda tu código de acceso",'<p>Guarda tu código privado para recuperar la chimenea desde cualquier dispositivo.'+(value.length===8?" Tu código antiguo necesita también el enlace.":"") +'</p><div class="private-card"><span>Código de acceso</span><strong class="private-code">'+vs(value)+'</strong><span>Enlace a tu chimenea</span><a class="private-url" href="'+vs(publicLink())+'">'+vs(publicLink())+'</a></div><div class="notice">No compartas esta imagen. Si pierdes el código y tu sesión, no podremos recuperar tu chimenea.</div>'+button("Guardar como imagen","savePrivate")+button("Copiar código de acceso","copyCode","secondary")+button("Copiar enlace de mi chimenea","copyLink","secondary")+button("Ya lo he guardado","close","quiet"));code=value;
 }
 function recover(){
  const initial=state.tree?publicLink():(new URL(location.href).searchParams.get("t")?location.href:"");
  openModal("Recupera tu chimenea",'<p>Introduce el código privado de tu foto para entrar en la chimenea. No necesitas crear otra.</p><form id="recover-form"><label class="field">Código privado<input name="code" maxlength="40" required autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Tu código de 12 caracteres" aria-describedby="code-hint"></label><p class="small" id="code-hint">Puedes escribirlo o pegarlo con o sin guiones y espacios. Solo los códigos antiguos de 8 caracteres necesitan también el enlace.</p><details id="legacy-recovery" style="margin-top:13px"><summary class="small" style="cursor:pointer">Tengo un código antiguo de 8 caracteres</summary><label class="field">Enlace de tu chimenea<input name="treeLink" type="text" inputmode="url" autocomplete="off" placeholder="Pega el enlace de tu chimenea" value="'+vs(initial)+'"></label></details><button class="primary" type="submit">Entrar en mi chimenea</button></form>');
 }
 function coverImage(url){if(typeof url!=="string")return "";try{const parsed=new URL(url);return parsed.protocol==="https:"?'<img class="game-cover" src="'+vs(parsed.href)+'" alt="" referrerpolicy="no-referrer" loading="lazy">':"";}catch{return "";}}
 function wireCatalog(){
  const input=el('#gift-form input[name="game"]'),hidden=el('#gift-form input[name="gameId"]'),results=el("#game-results");
  if(!input||!results)return;
  let timer=0,controller=null,sequence=0;
  function clear(){window.clearTimeout(timer);controller?.abort();controller=null;}
  input.addEventListener("input",()=>{
   hidden.value="";clear();const query=input.value.trim(),seq=++sequence;
   results.replaceChildren();results.hidden=true;
   if(input.form?.elements.category.value!=="game"||query.length<3)return;
   timer=window.setTimeout(async()=>{
    controller=new AbortController();results.hidden=false;results.textContent="Buscando en PlayNotes…";
    try{
     const res=await fetch(origin+"/catalog?q="+encodeURIComponent(query),{signal:controller.signal});
     const data=await res.json();if(seq!==sequence||!input.isConnected)return;
     results.replaceChildren();
     const games=Array.isArray(data.games)?data.games:[];
     if(!games.length){results.textContent="Puedes escribir el título manualmente.";return;}
     for(const game of games){
      const option=document.createElement("button");option.type="button";option.className="game-result";
      if(game.coverUrl){const img=document.createElement("img");img.src=game.coverUrl;img.alt="";img.referrerPolicy="no-referrer";option.append(img);}
      const name=document.createElement("span");name.textContent=game.title+(game.year?" · "+game.year:"");option.append(name);
      option.onclick=()=>{clear();sequence++;input.value=game.title;hidden.value=game.id;results.replaceChildren();results.append(option);option.disabled=true;option.classList.add("picked");};
      results.append(option);
     }
    }catch(error){if(seq===sequence&&input.isConnected&&error.name!=="AbortError"){results.textContent="Puedes escribir el título manualmente.";}}
   },450);
  });
  cancelCatalog=()=>{sequence++;clear();};
 }
 function updateGiftPreview(){
  const form=el("#gift-form"),preview=el("#package-preview");if(!form||!preview)return;
  const data=new FormData(form),ctx=preview.getContext("2d");if(!ctx)return;
  const spec={color:String(data.get("color")),pattern:String(data.get("pattern")),initial:initialOf(data.get("from"))};
  ctx.clearRect(0,0,preview.width,preview.height);
  if(data.get("wrap")==="letter")drawLetter(ctx,105,170,1.8,spec);else if(data.get("wrap")==="present")drawPresent(ctx,105,170,1.6,spec);else drawSock(ctx,90,52,1.3,spec);
  el("#package-caption").textContent=({sock:"Calcetín",present:"Regalo",letter:"Carta"}[data.get("wrap")]||"")+(spec.initial?" · "+spec.initial:" · Sin inicial");

 }
 function gift(){
  openModal("Deja una sorpresa",'<form id="gift-form"><label class="field">¿Qué te apetece dejar?<select name="category"><option value="game">Un videojuego</option><option value="movie">Una película</option><option value="series">Una serie</option><option value="book">Un libro</option><option value="message">Un mensaje bonito</option></select></label><label class="field" id="title-field"><span id="title-label">El videojuego</span><input name="game" maxlength="100" required autocomplete="off" placeholder="Busca un juego en PlayNotes…"></label><input type="hidden" name="gameId"><div id="game-results" class="game-results" aria-live="polite" hidden></div><label class="field"><span id="message-label">Dedicatoria (opcional)</span><textarea name="message" maxlength="500" placeholder="Escribe algo bonito…"></textarea></label><div class="gift-options"><label class="field">Tu nombre <span class="optional">(opcional)</span><input name="from" maxlength="40" placeholder="Anónimo"><span class="small">La inicial aparecerá en tu sorpresa. Puedes dejarlo vacío.</span></label><label class="field" id="kind-field">¿Qué hay dentro?<select name="kind" id="gift-kind"><option value="recommendation">Recomendación</option><option value="key">Incluye una clave</option></select></label></div><div id="key-fields" hidden><label class="field">Plataforma<select name="platform"><option>Steam</option><option>PlayStation</option><option>Xbox / Microsoft Store</option><option>Nintendo eShop</option><option>GOG</option><option>Epic Games Store</option><option>EA app</option><option>Ubisoft Connect</option><option>Battle.net</option><option>itch.io</option><option>Otra</option></select></label><label class="field">Clave del juego<input name="key" maxlength="120" autocomplete="off" spellcheck="false" placeholder="XXXXX-XXXXX-XXXXX"></label><p class="small">Solo claves de juegos que tengas derecho a compartir. No introduzcas contraseñas.</p></div><fieldset class="wrap-options"><legend>Personaliza tu sorpresa</legend><label class="field" id="wrap-choice">¿Dónde la dejamos?<select name="wrap"><option value="sock">Calcetín colgado</option><option value="present">Regalo en el suelo</option><option value="letter">Carta sobre la chimenea</option></select></label><div class="wrap-editor"><div class="package-display"><canvas id="package-preview" width="210" height="245" aria-label="Vista previa de tu sorpresa"></canvas><div id="package-caption" class="small center" aria-live="polite"></div></div><div class="wrap-fields"><input type="hidden" name="shape" value="game"><label class="field" id="pattern-field">Estampado<select name="pattern"><option value="plain">Liso</option><option value="stars">Estrellas</option><option value="dots">Puntos</option><option value="stripes">Rayas</option><option value="pixels">Píxeles</option><option value="snow">Nieve</option></select></label><label class="field">Color<input type="color" name="color" value="#a83e39"></label></div></div></fieldset><button type="submit" class="primary">Dejar mi sorpresa</button></form>');
  wireCatalog();syncGiftForm();
 }
 function thanks(){
  openModal("¡Gracias por dejar tu sorpresa!",'<div class="thanks-icon" aria-hidden="true">🎄</div><p class="center">Tu sorpresa ya está en la chimenea de '+vs(state.tree.name)+'. '+(state.unlocked?"Ya puede abrirla.":"La abrirá el 25 de diciembre.")+'</p>'+button("Crear mi propia chimenea","create")+'<a class="secondary donation-link" href="'+donation+'" target="_blank" rel="noopener noreferrer">🎮 Apoya el proyecto</a><p class="small center">Si te ha gustado esta iniciativa navideña, puedes ayudarme a seguir creando proyectos gratuitos como este.</p>'+button("Volver a la chimenea","close","quiet"));
 }
 function fontFamily(){return getComputedStyle(root).getPropertyValue("--font-kalam").trim()||"Kalam, cursive";}
 function grid(ctx,width,height){
  ctx.fillStyle="#f4efe4";ctx.fillRect(0,0,width,height);ctx.lineWidth=1;ctx.strokeStyle="rgba(56,58,43,.08)";
  ctx.beginPath();for(let x=0;x<width;x+=42){ctx.moveTo(x,0);ctx.lineTo(x,height);}for(let y=0;y<height;y+=42){ctx.moveTo(0,y);ctx.lineTo(width,y);}ctx.stroke();
 }
 function fit(ctx,value,maxWidth,size,weight="700",family=fontFamily()){
  ctx.font=weight+" "+size+"px "+family;while(ctx.measureText(value).width>maxWidth&&size>18){size-=2;ctx.font=weight+" "+size+"px "+family;}
 }
 function canvasBlob(canvas){return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error("No pudimos generar la imagen.")),"image/png"));}
 function download(blob,name){
  const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 async function savePrivate(){
  if(!code||!state.tree)return;
  const accessCode=code,link=publicLink(),id=state.tree.id,name=state.tree.name,card=el(".private-card");
  await document.fonts?.ready;
  if(!modal.open||!card?.isConnected||state.tree?.id!==id||code!==accessCode)return;
  const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1300;const ctx=canvas.getContext("2d");if(!ctx)throw Error("No se pudo crear la foto");grid(ctx,1080,1300);
  ctx.fillStyle="#20382c";ctx.textAlign="center";fit(ctx,"PlayNotes · Navidad",900,58);ctx.fillText("PlayNotes · Navidad",540,130);
  fit(ctx,"La chimenea de "+name,920,66);ctx.fillText("La chimenea de "+name,540,248);
  ctx.font="400 40px "+fontFamily();ctx.fillText("Código privado de acceso",540,368);
  ctx.fillStyle="#e4eadc";ctx.fillRect(65,412,950,232);ctx.fillStyle="#20382c";fit(ctx,accessCode,850,accessCode.length<=8?112:76,"700","monospace");ctx.fillText(accessCode,540,555);
  ctx.font="400 40px "+fontFamily();ctx.fillText("Enlace de tu chimenea",540,740);
  fit(ctx,link,930,35,"400","monospace");ctx.fillText(link,540,835);
  ctx.font="700 40px "+fontFamily();ctx.fillStyle="#9c4a26";ctx.fillText("No compartas esta imagen",540,1030);
  ctx.fillStyle="#20382c";ctx.font="400 34px "+fontFamily();ctx.fillText("Guárdala para recuperar tu chimenea.",540,1100);
  ctx.font="400 30px "+fontFamily();ctx.fillText(accessCode.length===8?"Introduce el código y el enlace.":"Introduce el código en Recuperar mi chimenea.",540,1160);
  const blob=await canvasBlob(canvas);
  if(!modal.open||!card.isConnected||state.tree?.id!==id||code!==accessCode)return;
  const file=new File([blob],"codigo-privado-playnotes.png",{type:"image/png"});
  let native=false;try{native=!!navigator.share&&!!navigator.canShare?.({files:[file]});}catch{}
  const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1;
  openModal("Guarda tu foto privada",'<p>Esta foto contiene tu código de acceso. Guárdala en tu galería y no la compartas.</p><div id="private-photo" class="share-preview"></div>'+(native?button("Guardar foto","nativePrivate"):'')+(mobile?'<p class="small center">Mantén pulsada la foto y elige Guardar imagen o Guardar en Fotos.</p>':'')+(!mobile?button("Guardar imagen PNG","downloadPrivate",native?"secondary":"primary"):'')+button("Volver al código","backPrivate","quiet"));
  code=accessCode;privateFile=file;
  const photo=document.createElement("img");photo.alt="Foto privada del código de acceso";photo.src=canvas.toDataURL("image/png");photo.draggable=true;photo.style.userSelect="auto";photo.style.webkitTouchCallout="default";photo.style.width="min(100%, 340px)";photo.style.aspectRatio="1080 / 1300";el("#private-photo").replaceChildren(photo);
 }
 async function prepareShare(){
  let tree=state.tree;if(!tree)return;
  openModal("Comparte tu chimenea",'<p>Tu imagen para Stories. Guárdala o compártela y añade el enlace de tu chimenea como sticker.</p><div id="share-preview" class="share-preview" aria-live="polite">Preparando tu imagen…</div><div id="share-actions"></div><label class="field" style="margin-top:16px">Enlace público de tu chimenea<input class="share-link" aria-label="Enlace público" readonly value="'+vs(publicLink())+'"></label>'+button("Copiar enlace para Stories","copyLink","secondary"));
  const preview=el("#share-preview");
  if(!scene){preview.textContent="No se puede generar la imagen en este dispositivo. Puedes copiar el enlace.";return;}
  try{
   // Refresh the public tree before capturing, so recent gifts are included.
   const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),3000);
   try{
    const response=await fetch(origin+"?tree="+encodeURIComponent(tree.id),{credentials:"same-origin",cache:"no-store",signal:controller.signal});
    if(response.ok){const fresh=await response.json();if(fresh.tree?.id===tree.id&&modal.open&&preview.isConnected){state={...state,tree:fresh.tree,unlocked:typeof fresh.unlocked==="boolean"?fresh.unlocked:state.unlocked};tree=state.tree;show("tree");}}
   }catch{}finally{clearTimeout(timeout);}
   await document.fonts?.ready;
   if(!modal.open||!preview.isConnected)return;
   const kalam=fontFamily();
   try{await Promise.all([document.fonts?.load("700 108px "+kalam,String(tree.name)),document.fonts?.load("400 48px "+kalam,"Se abren el 25 de diciembre")]);}catch{}
   if(!modal.open||!preview.isConnected)return;
   const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1920;const ctx=canvas.getContext("2d");
   if(!ctx)throw Error("No se pudo crear la imagen");
   const img=scene.capture();
   // PlayNotes paper (globals.css .pn-paper-bg), scaled x2 for the vertical PNG.
   ctx.fillStyle="#f7f2e6";ctx.fillRect(0,0,1080,1920);
   ctx.save();ctx.scale(2,2);ctx.strokeStyle="rgba(37,99,235,.08)";ctx.lineWidth=1;
   ctx.beginPath();for(let x=31.5;x<540;x+=32){ctx.moveTo(x,0);ctx.lineTo(x,960);}for(let y=31.5;y<960;y+=32){ctx.moveTo(0,y);ctx.lineTo(540,y);}ctx.stroke();
   ctx.fillStyle="rgba(24,24,27,.035)";ctx.beginPath();for(let y=5;y<960;y+=12)for(let x=5;x<540;x+=12){ctx.moveTo(x+.6,y);ctx.arc(x,y,.6,0,Math.PI*2);}ctx.fill();ctx.restore();
   ctx.drawImage(img,0,0,1080,1120,40,355,1000,1037);
   ctx.textAlign="center";ctx.textBaseline="alphabetic";
   const ink="#213b30",muted="#536752";
   ctx.fillStyle=ink;
   fit(ctx,"La chimenea de",920,75,"400",kalam);ctx.fillText("La chimenea de",540,245);
   fit(ctx,String(tree.name),930,108,"700",kalam);ctx.fillText(String(tree.name),540,350);
   const count=Number(tree.count)||0;
   const giftText=count===0?"Todavía no hay sorpresas.":giftCount(count);
   ctx.fillStyle=ink;fit(ctx,giftText,930,57,"700",kalam);ctx.fillText(giftText,540,1405);
   const days=Math.max(0,Math.ceil((Date.parse("2026-12-24T23:00:00Z")-Date.now())/86400000));
   const dateText=state.unlocked||days===0?"¡Ya es Navidad!":"Se abren el 25 de diciembre · "+days+" "+(days===1?"día":"días");
   ctx.fillStyle=muted;fit(ctx,dateText,930,38,"400",kalam);ctx.fillText(dateText,540,1465);
   ctx.fillStyle=ink;
   for(const [line,y] of [["Recomiéndame juegos, pelis, series o libros,",1525],["o escríbeme unas palabras bonitas.",1572]]){fit(ctx,line,930,40,"400",kalam);ctx.fillText(line,540,y);}
   fit(ctx,"Déjame una sorpresa aquí:",930,45,"700",kalam);ctx.fillText("Déjame una sorpresa aquí:",540,1640);
   // Keep the entire lower area empty for a real, clickable Instagram link sticker.
   const blob=await canvasBlob(canvas);if(!modal.open||!preview.isConnected)return;
   shareFile=new File([blob],"mi-chimenea-gamer-playnotes.png",{type:"image/png"});
   const photo=document.createElement("img");photo.alt="La chimenea de "+tree.name+" · "+giftCount(count);photo.src=canvas.toDataURL("image/png");photo.draggable=true;photo.style.userSelect="auto";photo.style.webkitTouchCallout="default";photo.style.width="min(100%, 300px)";preview.replaceChildren(photo);
   let native=false;try{native=!!navigator.share&&!!navigator.canShare?.({files:[shareFile]});}catch{}
   const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1;
   el("#share-actions").innerHTML=(native?button("Compartir imagen","nativeShare"):"")+(mobile?'<p class="small center">Mantén pulsada la imagen para guardarla en Fotos si tu navegador lo permite.</p>':"")+button("Guardar imagen PNG","downloadShare",native||mobile?"secondary":"primary");
  }catch{if(preview.isConnected)preview.textContent="No se pudo generar la imagen. Puedes compartir el enlace igualmente.";}
 }
 const wrapName={sock:"Calcetín",present:"Regalo",letter:"Carta"};
 const giftWrap=item=>item.wrap==="letter"||item.category==="message"?"letter":item.wrap==="present"?"present":"sock";
 async function getGiftEntries(refresh=false){
  const tree=state.tree;if(!tree||!state.owner||!state.unlocked)throw Error("No puedes abrir estas sorpresas.");
  const cacheKey=tree.id+":"+tree.count;
  if(!refresh&&giftCache?.key===cacheKey)return giftCache.entries;
  const res=await request("open",{tree:tree.id});if(!state.owner||state.tree?.id!==tree.id)throw Error("No puedes abrir estas sorpresas.");
  const list=Array.isArray(res.gifts)?res.gifts:[],packages=Array.isArray(tree.packages)?tree.packages:[],used=new Set();
  const entries=Array(Math.min(packages.length,36)).fill(null);
  const packageIndices=entries.map((_,i)=>i).sort((a,b)=>Number(/^#fef[cde]/i.test(String(packages[b]?.ribbon||"")))-Number(/^#fef[cde]/i.test(String(packages[a]?.ribbon||""))));
  for(const i of packageIndices){const p=packages[i];
   const spec=sockSpec(p,i),matches=item=>giftWrap(item)===spec.wrap&&(spec.initial?initialOf(item.from)===spec.initial:!initialOf(item.from)||!String(p?.ribbon||'').match(/^#fef[cde]/i));
   let at=list.findIndex((item,n)=>!used.has(n)&&matches(item));
   if(at<0)continue;used.add(at);entries[i]={item:list[at],spec,index:i,key:tree.id+":"+at};
  }
  list.forEach((item,at)=>{if(!used.has(at)){const slot=entries.findIndex(e=>!e),index=slot<0?entries.length:slot;const spec={...sockSpec(null,index),wrap:giftWrap(item),initial:initialOf(item.from)};entries[index]={item,spec,index,key:tree.id+":"+at};}});
  giftCache={key:cacheKey,entries};return entries;
 }
 function giftPicker(entries){
  const available=entries.filter(Boolean);
  openModal("Tus sorpresas de Navidad",available.length?'<p>Elige una sorpresa y descubre qué hay dentro.</p><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">'+available.map(({spec,index,key})=>'<button type="button" class="secondary" style="margin:0;padding:8px" data-act="pick:'+index+'"><canvas width="130" height="100" data-wrap-preview="'+index+'" aria-hidden="true" style="width:100%;height:auto;max-height:100px;object-fit:contain;cursor:pointer;touch-action:pan-y"></canvas><strong>'+wrapName[spec.wrap]+(spec.initial?' · '+vs(spec.initial):'')+'</strong><span class="small" style="display:block">'+(opened.has(key)?'✓ Ya abierto · volver a ver':'Abrir sorpresa')+'</span></button>').join("")+'</div>':"<p>Aún no has recibido sorpresas.</p>");
  for(const c of root.querySelectorAll("[data-wrap-preview]")){const spec=entries[Number(c.dataset.wrapPreview)]?.spec,ctx=c.getContext("2d");if(!spec||!ctx)continue;if(spec.wrap==="letter")drawLetter(ctx,65,78,1.05,spec);else if(spec.wrap==="present")drawPresent(ctx,65,91,.83,spec);else drawSock(ctx,56,11,.62,spec);}
 }
 function revealGift(entry,entries){
  if(!entry){giftPicker(entries);return;}
  const {item,spec,key}=entry;opened.add(key);
  openModal(wrapName[spec.wrap]+(spec.wrap==="letter"?" abierta":" abierto"),'<article class="giftcard">'+coverImage(item.coverUrl)+'<div class="giftcard-copy"><h3>'+vs(item.category==='message'?'Una carta para ti':item.game)+'</h3><p class="small">'+vs(({game:'Videojuego',movie:'Película',series:'Serie',book:'Libro',message:'Mensaje'})[item.category||'game']||'')+'</p><p>'+vs(item.message)+'</p><p class="small">De '+vs(item.from||"Anónimo")+'</p>'+(item.kind==="key"?'<p class="small">'+vs(item.platform)+'</p><code>'+vs(item.key)+'</code>':"")+'</div></article>'+button("Elegir otra sorpresa","open")+button("Volver a la chimenea","close","quiet"));
 }

 function click(event){
  const themeButton=event.target.closest("[data-theme]");
  if(themeButton){theme=themeButton.dataset.theme;scene?.setTheme(theme);root.querySelectorAll("[data-theme]").forEach(b=>{b.classList.toggle("selected",b===themeButton);b.setAttribute("aria-pressed",String(b===themeButton));});return;}
  const deco=event.target.closest("[data-deco]");if(deco){const type=deco.dataset.deco;if(type==="balls")balls=deco.dataset.value;else topper=deco.dataset.value;scene?.setDecorations(balls,topper);root.querySelectorAll('[data-deco="'+type+'"]').forEach(b=>{b.classList.toggle("selected",b===deco);b.setAttribute("aria-pressed",String(b===deco));});return;}
  const action=event.target.closest("[data-act]")?.dataset.act;if(!action)return;
  if(action==="create"){closeModal();theme="classic";balls="normal";topper="star";show("create");return;}
  if(action==="home"){show(state.tree?"tree":"home");return;}
  if(action==="recover"){recover();return;}if(action==="gift"){gift();return;}if(action==="close"){closeModal();return;}
  run(async()=>{
   if(action==="copyCode"){await copy(code);message("Código copiado. No lo compartas.");}
   else if(action==="copyLink"){await copy(publicLink());message("Enlace público copiado.");}
   else if(action==="savePrivate"){await savePrivate();}
   else if(action==="backPrivate"&&code){privateCode(code);}
   else if(action==="downloadPrivate"&&privateFile){download(privateFile,privateFile.name);}
   else if(action==="nativePrivate"&&privateFile){try{await navigator.share({files:[privateFile]});}catch(e){if(e.name!=="AbortError")message("Mantén pulsada la foto y selecciona Guardar imagen.",true);}}
   else if(action==="share"){await prepareShare();}
   else if(action==="downloadShare"&&shareFile){download(shareFile,shareFile.name);}
   else if(action==="nativeShare"&&shareFile){try{await navigator.share({files:[shareFile]});}catch(e){if(e.name!=="AbortError")message("No se pudo abrir la opción de compartir. Mantén pulsada la imagen para guardarla o usa Guardar imagen PNG.",true);}}
   else if(action==="code"){const res=await request("code");privateCode(res.code);}
   else if(action==="logout"){await request("logout");giftCache=null;opened.clear();state={tree:null,owner:false,unlocked:false};setUrl(null);show("home");message("Has salido. Guarda bien tu código y enlace.");}
   else if(action==="open"){giftPicker(await getGiftEntries(!modal.open));}
    else if(action.startsWith("pick:")){const entries=await getGiftEntries();revealGift(entries[Number(action.slice(5))],entries); }
  });
 }
 function submit(event){
  const form=event.target;if(!["create-form","recover-form","gift-form"].includes(form.id))return;event.preventDefault();const data=Object.fromEntries(new FormData(form));
  run(async()=>{
   if(form.id==="create-form"){
    const out=await request("create",{name:data.name,theme,balls,topper});
    giftCache=null;opened.clear();state={tree:out.tree,owner:out.owner,unlocked:out.unlocked};setUrl(state.tree.id);show("tree");privateCode(out.code);message("¡Tu chimenea está lista!");
   }else if(form.id==="recover-form"){
    const entered=compactCode(data.code),short=entered.length===8,id=short?(treeIdFromInput(data.treeLink)||(!String(data.treeLink||"").trim()?state.tree?.id:null)):null;
    if(![8,12,16,26].includes(entered.length)||!/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]+$/.test(entered)){throw Error("Revisa tu código privado. Copia todos los caracteres de la foto, sin el enlace.");}
    if(short&&!id){el("#legacy-recovery").open=true;throw Error("Tu código antiguo necesita el enlace completo de la chimenea. Pégalo debajo del código.");}
    const out=await request("recover",{code:entered,tree:id});closeModal();giftCache=null;opened.clear();state=out;setUrl(state.tree.id);show("tree");message("Has recuperado tu chimenea.");
   }else{
    const out=await request("gift",{tree:state.tree.id,kind:data.kind,category:data.category,wrap:data.wrap,game:data.game,gameId:data.gameId,message:data.message,from:data.from,shape:data.wrap==="present"?"cube":"game",pattern:data.pattern,color:data.color,ribbon:sockRibbon(data.from,data.wrap),platform:data.kind==="key"?data.platform:"",key:data.kind==="key"?data.key:""});
    closeModal();state.tree=out.tree;show("tree");thanks();status.hidden=true;
   }
  });
 }
 function syncGiftForm(){
  const form=el("#gift-form");if(!form)return;const f=form.elements,category=f.category.value,isMessage=category==="message",isGame=category==="game";
  el("#title-field").hidden=isMessage;f.game.disabled=isMessage;f.game.required=!isMessage;
  el("#title-label").textContent=({game:"El videojuego",movie:"La película",series:"La serie",book:"El libro"})[category]||"";
  f.game.placeholder=isGame?"Busca un juego en PlayNotes…":"Escribe el título";
  el("#message-label").textContent=isMessage?"Tu mensaje":"Dedicatoria (opcional)";f.message.required=isMessage;
  el("#kind-field").hidden=!isGame;if(!isGame)f.kind.value="recommendation";
  const key=isGame&&f.kind.value==="key";el("#key-fields").hidden=!key;f.key.required=key;f.key.disabled=!key;
  f.wrap.querySelector('option[value="letter"]').hidden=!isMessage;f.wrap.querySelector('option[value="sock"]').disabled=isMessage;f.wrap.querySelector('option[value="present"]').disabled=isMessage;
  if(isMessage)f.wrap.value="letter";else if(f.wrap.value==="letter")f.wrap.value="sock";
  el("#wrap-choice").hidden=isMessage;el("#pattern-field").hidden=isMessage;updateGiftPreview();
 }
 function change(event){
  if(event.target.closest("#create-form")&&event.target.name==="name"){scene?.setOwner(event.target.value);return;}
  const form=event.target.closest("#gift-form");if(!form)return;
  if(event.target.name==="category"){cancelCatalog();form.elements.gameId.value="";form.elements.game.value="";el("#game-results").replaceChildren();el("#game-results").hidden=true;}
  syncGiftForm();
 }
 el("#help").onclick=()=>openModal("¿Cómo funciona?",'<p>Crea tu chimenea sin cuenta, personalízala y guarda tu código privado para recuperar la chimenea.</p><p>Comparte tu enlace público. Tus amigos podrán dejar videojuegos, películas, series y libros en calcetines o regalos, o escribir cartas con palabras bonitas.</p><p>El 25 de diciembre podrás abrir tus sorpresas. Solo tú puedes leerlos.</p><div class="notice">El código privado no debe aparecer en tu imagen de Instagram ni compartirse.</div>');
 root.addEventListener("click",click);root.addEventListener("submit",submit);root.addEventListener("change",change);root.addEventListener("input",change);
 show();getTree(new URL(location.href).searchParams.get("t")).catch(e=>{if(!disposed)message(e.message,true);});
 return ()=>{disposed=true;scene?.dispose();root.removeEventListener("click",click);root.removeEventListener("submit",submit);root.removeEventListener("change",change);root.removeEventListener("input",change);closeModal();};
}
window.PNChristmasMount=W_;})();

