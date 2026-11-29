/* ===== O NACO · Visuel constant « Plat du jour » (code partagé site / posts / story / flyer) ===== */
var PDJ_C={navy:"#1B2A3D",terra:"#C8763E",cream:"#FAF6F0",gold:"#B8935A",paper:"#FFFDF9",soft:"#5B6472"};
var PDJ_SITE_SHORT="maxmenrealten.github.io/ONACO-",PDJ_HANDLE="@onaco_restaurant",PDJ_TOWN="LE PERREUX-SUR-MARNE";
var PDJ_DEF={name:"",detail:"",price:"",menuLine:"Entrée + Plat + Dessert",menuPrice:"19 €"};
var PDJ_SERIF="Georgia, 'Times New Roman', serif",PDJ_SANS="'Helvetica Neue', Arial, sans-serif";
function pdjEuro(p){p=String(p||"").trim();if(!p)return "";if(/€/.test(p))return p;if(/^\d+([.,]\d{1,2})?$/.test(p))return p.replace(".",",")+" €";return p;}
function pdjData(d){d=d||{};var o={};for(var k in PDJ_DEF)o[k]=(d[k]!==undefined&&d[k]!==null)?String(d[k]):PDJ_DEF[k];
  var has=!!o.name.trim();
  return {has:has,title:has?o.name.trim():"Le Plat du jour",
    detail:has?o.detail.trim():"À découvrir aujourd’hui en salle & sur le site",
    price:pdjEuro(o.price),menuLine:o.menuLine.trim(),menuPrice:pdjEuro(o.menuPrice),
    ribbon:(o.menuLine.trim()||pdjEuro(o.menuPrice))?("MENU DU JOUR · "+[o.menuLine.trim(),pdjEuro(o.menuPrice)].filter(Boolean).join(" · ")).toUpperCase():"MENU DU JOUR · CUISINÉ CHAQUE MATIN"};}
function pdjSpaced(ctx,t,cx,y,sp){var ch=Array.from(t),w=ch.map(function(c){return ctx.measureText(c).width;}),tot=w.reduce(function(a,b){return a+b;},0)+sp*(ch.length-1),x=cx-tot/2;ctx.textAlign="left";ch.forEach(function(c,i){ctx.fillText(c,x,y);x+=w[i]+sp;});return tot;}
function pdjWrap(ctx,text,maxW){var out=[];String(text).split("\n").forEach(function(p){var line="";p.split(/\s+/).filter(Boolean).forEach(function(w){var t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){out.push(line);line=w;}else line=t;});if(line)out.push(line);});return out;}
function pdjRR(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function pdjFit(ctx,text,weight,size,family,maxW,maxLines,minSize){var s=size,l;do{ctx.font=weight+" "+Math.round(s)+"px "+family;l=pdjWrap(ctx,text,maxW);if(l.length<=maxLines)break;s*=0.92;}while(s>minSize);return {size:Math.round(s),lines:l.slice(0,maxLines)};}
/* opts : {img, data:{name,detail,price,menuLine,menuPrice}, blank:bool (flyer à remplir à la main), qr:function(ctx,x,y,size)} */
function drawPlatDuJour(c,W,H,opts){
  opts=opts||{};c.width=W;c.height=H;var ctx=c.getContext("2d"),d=pdjData(opts.data),C=PDJ_C,land=W>H*1.1,u=land?H/1080:W/1080,img=opts.img;
  var M=Math.round((land?44:60)*u),sf=(H/W>1.6)?Math.round(150*u):0;ctx.textBaseline="alphabetic";
  ctx.fillStyle=C.cream;ctx.fillRect(0,0,W,H);
  /* En-tête bleu nuit */
  var hH=Math.round(178*u)+sf;ctx.fillStyle=C.navy;ctx.fillRect(0,0,W,hH);
  ctx.fillStyle=C.cream;ctx.font="900 "+Math.round(74*u)+"px "+PDJ_SERIF;pdjSpaced(ctx,"O NACO",W/2,sf+Math.round(92*u),Math.round(24*u));
  ctx.fillStyle=C.terra;ctx.font="700 "+Math.round(28*u)+"px "+PDJ_SANS;var tw=pdjSpaced(ctx,"PLAT DU JOUR",W/2,sf+Math.round(146*u),Math.round(11*u));
  ctx.fillStyle=C.gold;ctx.fillRect(W/2-tw/2-86*u,sf+Math.round(136*u),62*u,2*u);ctx.fillRect(W/2+tw/2+24*u,sf+Math.round(136*u),62*u,2*u);
  ctx.fillRect(0,hH,W,Math.max(3,Math.round(5*u)));
  /* Ruban terre cuite */
  var rY=hH+Math.max(3,Math.round(5*u)),rH=Math.round(66*u);ctx.fillStyle=C.terra;ctx.fillRect(0,rY,W,rH);
  var rs=Math.round(27*u);ctx.font="700 "+rs+"px "+PDJ_SANS;var rsp=Math.round(5*u);
  while(rs>12&&(ctx.measureText(d.ribbon).width+rsp*d.ribbon.length)>W-2*M){rs--;rsp=Math.max(1,Math.round(rs*0.18));ctx.font="700 "+rs+"px "+PDJ_SANS;}
  ctx.fillStyle="#FFFFFF";pdjSpaced(ctx,d.ribbon,W/2,rY+rH/2+rs*0.36,rsp);
  /* Pied bleu nuit */
  var fH=Math.round(158*u),fY=H-fH-sf;ctx.fillStyle=C.navy;ctx.fillRect(0,fY,W,fH+sf);ctx.fillStyle=C.gold;ctx.fillRect(0,fY-Math.max(3,Math.round(5*u)),W,Math.max(3,Math.round(5*u)));
  var qs=0;if(typeof opts.qr==="function"){qs=Math.round(fH-28*u);ctx.fillStyle="#FFFFFF";ctx.fillRect(W-M-qs,fY+14*u,qs,qs);opts.qr(ctx,W-M-qs+6*u,fY+20*u,qs-12*u);}
  var fx=qs?(W-qs-M)/2:W/2;ctx.textAlign="center";
  ctx.fillStyle=C.cream;ctx.font="700 "+Math.round(40*u)+"px "+PDJ_SANS;ctx.fillText(PDJ_HANDLE,fx,fY+Math.round(58*u));
  ctx.fillStyle="#F3C9A2";ctx.font="600 "+Math.round(30*u)+"px "+PDJ_SANS;ctx.fillText("→ "+PDJ_SITE_SHORT,fx,fY+Math.round(100*u));
  ctx.fillStyle="rgba(250,246,240,0.75)";ctx.font="600 "+Math.round(20*u)+"px "+PDJ_SANS;pdjSpaced(ctx,PDJ_TOWN+" · TOUTE LA CARTE SUR LE SITE",fx,fY+Math.round(136*u),Math.round(4*u));
  /* Zone photo + cartouche */
  var top=rY+rH+Math.round(36*u),bot=fY-Math.round(36*u),px,py,pw,ph,cx,cw;
  if(land){px=M;py=top;pw=Math.round((W-2*M)*0.56);ph=bot-top;cx=px+pw-Math.round(40*u);cw=W-M-cx;}
  else{px=M;py=top;pw=W-2*M;cx=M+Math.round(30*u);cw=W-2*cx;}
  /* contenu cartouche (mesure) */
  var pad=Math.round(38*u),bR=d.price||d.menuPrice?Math.round(82*u):0,innerW=cw-2*pad;
  var T=pdjFit(ctx,d.title,"700",land?78*u:84*u,PDJ_SERIF,innerW,2,40*u);
  ctx.font="italic "+Math.round(38*u)+"px "+PDJ_SERIF;var DL=d.detail?pdjWrap(ctx,d.detail,innerW).slice(0,land?3:2):[];
  var blank=!!opts.blank&&!d.has;
  var cH=pad+Math.round(34*u)+Math.round(18*u)+(blank?Math.round(2*96*u):T.lines.length*(T.size+10))+(blank?Math.round(70*u):(DL.length?Math.round(14*u)+DL.length*Math.round(48*u):0))+pad;
  if(land&&bR)cH+=Math.round(bR*2+20*u);
  var cy=land?Math.round(top+(bot-top-cH)/2):bot-cH;
  if(!land){ph=Math.max(Math.round(200*u),cy+Math.round(cH*0.38)-py);}
  /* photo */
  ctx.save();pdjRR(ctx,px,py,pw,ph,Math.round(10*u));ctx.clip();
  if(img&&img.naturalWidth>0){var s=Math.max(pw/img.naturalWidth,ph/img.naturalHeight),iw=img.naturalWidth*s,ih=img.naturalHeight*s;ctx.drawImage(img,px+(pw-iw)/2,py+(ph-ih)/2,iw,ih);}
  else{ctx.fillStyle=C.navy;ctx.fillRect(px,py,pw,ph);ctx.fillStyle="rgba(250,246,240,.6)";ctx.textAlign="center";ctx.font="italic "+Math.round(40*u)+"px "+PDJ_SERIF;ctx.fillText("La photo du plat",px+pw/2,py+ph/2);}
  ctx.restore();ctx.strokeStyle=C.gold;ctx.lineWidth=Math.max(2,3*u);pdjRR(ctx,px+10*u,py+10*u,pw-20*u,ph-20*u,Math.round(6*u));ctx.stroke();
  /* cartouche */
  ctx.save();ctx.shadowColor="rgba(27,42,61,.28)";ctx.shadowBlur=30*u;ctx.shadowOffsetY=10*u;ctx.fillStyle=C.paper;pdjRR(ctx,cx,cy,cw,cH,Math.round(8*u));ctx.fill();ctx.restore();
  ctx.strokeStyle=C.gold;ctx.lineWidth=Math.max(2,3*u);pdjRR(ctx,cx,cy,cw,cH,Math.round(8*u));ctx.stroke();
  ctx.lineWidth=1;pdjRR(ctx,cx+9*u,cy+9*u,cw-18*u,cH-18*u,Math.round(5*u));ctx.stroke();
  var tx=cx+cw/2,y=cy+pad+Math.round(26*u);ctx.textAlign="center";
  ctx.fillStyle=C.terra;ctx.font="700 "+Math.round(22*u)+"px "+PDJ_SANS;pdjSpaced(ctx,d.has?"AUJOURD’HUI":"CUISINÉ CHAQUE MATIN",tx,y,Math.round(6*u));ctx.textAlign="center";
  ctx.fillStyle=C.gold;ctx.fillRect(tx-40*u,y+Math.round(14*u),80*u,2*u);y+=Math.round(26*u);
  ctx.textAlign="center";
  if(blank){ctx.strokeStyle="#B9AC99";ctx.setLineDash([6*u,8*u]);ctx.lineWidth=2*u;for(var i=0;i<2;i++){y+=Math.round(96*u);ctx.beginPath();ctx.moveTo(tx-innerW/2,y);ctx.lineTo(tx+innerW/2,y);ctx.stroke();}ctx.setLineDash([]);
    ctx.fillStyle=C.soft;ctx.font="italic "+Math.round(32*u)+"px "+PDJ_SERIF;y+=Math.round(58*u);ctx.fillText("Le plat du jour, écrit à la main chaque matin",tx,y);}
  else{ctx.fillStyle=C.navy;ctx.font="700 "+T.size+"px "+PDJ_SERIF;T.lines.forEach(function(l){y+=T.size;ctx.fillText(l,tx,y);y+=10;});
    if(DL.length){y+=Math.round(14*u);ctx.fillStyle=C.soft;ctx.font="italic "+Math.round(38*u)+"px "+PDJ_SERIF;DL.forEach(function(l){y+=Math.round(40*u);ctx.fillText(l,tx,y);y+=Math.round(8*u);});}}
  /* badge prix */
  if(bR){var bx=land?cx+cw/2:cx+cw-bR*0.95,by=land?cy+cH-pad-bR:cy-Math.round(bR*0.35);
    ctx.fillStyle=C.terra;ctx.beginPath();ctx.arc(bx,by,bR,0,Math.PI*2);ctx.fill();ctx.strokeStyle=C.gold;ctx.lineWidth=Math.max(2,3*u);ctx.beginPath();ctx.arc(bx,by,bR-8*u,0,Math.PI*2);ctx.stroke();
    var lab=d.price?"LE PLAT":"LE MENU",val=d.price||d.menuPrice;ctx.fillStyle="#FFFFFF";ctx.textAlign="center";
    ctx.font="700 "+Math.round(17*u)+"px "+PDJ_SANS;pdjSpaced(ctx,lab,bx,by-Math.round(22*u),Math.round(3*u));ctx.textAlign="center";
    var vs=Math.round(46*u);ctx.font="700 "+vs+"px "+PDJ_SERIF;while(ctx.measureText(val).width>bR*1.6&&vs>18){vs--;ctx.font="700 "+vs+"px "+PDJ_SERIF;}ctx.fillText(val,bx,by+Math.round(28*u));}
  return c;}
/* Encart HTML identique pour le site (CSS préfixé .pdj-) */
var PDJ_CSS=".pdj{max-width:1040px;margin:0 auto;padding:44px 18px}.pdj-card{background:#FAF6F0;border:1px solid #E3D9CC;border-radius:10px;overflow:hidden;box-shadow:0 14px 40px rgba(27,42,61,.12);font-family:Georgia,'Times New Roman',serif;color:#1B2A3D}"+
".pdj-hd{background:#1B2A3D;color:#FAF6F0;text-align:center;padding:18px 12px 14px;border-bottom:4px solid #B8935A}.pdj-hd b{display:block;font-weight:900;font-size:26px;letter-spacing:.35em}.pdj-hd span{display:inline-block;margin-top:4px;font-family:Arial,sans-serif;font-weight:700;font-size:12px;letter-spacing:.38em;color:#C8763E}"+
".pdj-rb{background:#C8763E;color:#fff;text-align:center;font-family:Arial,sans-serif;font-weight:700;font-size:12px;letter-spacing:.2em;padding:11px 12px;text-transform:uppercase}"+
".pdj-bd{display:grid;grid-template-columns:1.25fr 1fr;gap:0;align-items:center;padding:26px}.pdj-ph{position:relative;min-height:300px;border-radius:8px;background:#1B2A3D center/cover no-repeat}.pdj-ph:after{content:'';position:absolute;inset:8px;border:2px solid #B8935A;border-radius:5px}"+
".pdj-ct{position:relative;margin-left:-34px;background:#FFFDF9;border:2px solid #B8935A;outline:1px solid #B8935A;outline-offset:-9px;border-radius:7px;padding:30px 26px;text-align:center;box-shadow:0 10px 30px rgba(27,42,61,.2)}"+
".pdj-k{font-family:Arial,sans-serif;font-weight:700;font-size:11px;letter-spacing:.3em;color:#C8763E}.pdj-ln{width:60px;height:2px;background:#B8935A;margin:10px auto 14px}.pdj-t{font-size:30px;font-weight:700;line-height:1.15;margin:0}.pdj-d{font-style:italic;color:#5B6472;margin:10px 0 0;font-size:17px}"+
".pdj-p{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:98px;height:98px;border-radius:50%;background:#C8763E;color:#fff;box-shadow:inset 0 0 0 5px #C8763E,inset 0 0 0 7px #B8935A;margin-top:16px}.pdj-p small{font-family:Arial,sans-serif;font-size:10px;letter-spacing:.2em;font-weight:700}.pdj-p b{font-size:24px}"+
".pdj-ft{background:#1B2A3D;color:#FAF6F0;text-align:center;padding:14px;border-top:4px solid #B8935A;font-family:Arial,sans-serif;font-size:14px}.pdj-ft a{color:#F3C9A2;font-weight:700;text-decoration:none}.pdj-ft small{display:block;margin-top:4px;font-size:10px;letter-spacing:.25em;color:rgba(250,246,240,.75)}"+
"@media(max-width:720px){.pdj-bd{grid-template-columns:1fr;padding:16px}.pdj-ph{min-height:220px}.pdj-ct{margin:-40px 14px 0}}";
function pdjEsc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function platDuJourHtml(data,photoUrl,siteUrl,instaUrl){var d=pdjData(data),val=d.price||d.menuPrice;
  var detail=d.has?d.detail:"Cuisiné chaque matin · Demandez la suggestion du jour en salle ou suivez @onaco_restaurant";
  return '<section class="pdj" id="plat-du-jour" aria-label="Plat du jour"><div class="pdj-card">'+
  '<div class="pdj-hd"><b>O NACO</b><span>PLAT DU JOUR</span></div><div class="pdj-rb">'+pdjEsc(d.ribbon)+'</div>'+
  '<div class="pdj-bd"><div class="pdj-ph" role="img" aria-label="Photo du plat du jour" style="background-image:url(\''+pdjEsc(photoUrl)+'\')"></div>'+
  '<div class="pdj-ct"><div class="pdj-k">'+(d.has?"AUJOURD’HUI":"CUISINÉ CHAQUE MATIN")+'</div><div class="pdj-ln"></div><h2 class="pdj-t">'+pdjEsc(d.title)+'</h2>'+(detail?'<p class="pdj-d">'+pdjEsc(detail)+'</p>':"")+
  (val?'<div class="pdj-p"><small>'+(d.price?"LE PLAT":"LE MENU")+'</small><b>'+pdjEsc(val)+'</b></div>':"")+'</div></div>'+
  '<div class="pdj-ft"><a href="'+pdjEsc(instaUrl)+'" target="_blank" rel="noopener">@onaco_restaurant</a> · <a href="'+pdjEsc(siteUrl)+'">maxmenrealten.github.io/ONACO-</a><small>LE PERREUX-SUR-MARNE · TOUTE LA CARTE SUR LE SITE</small></div></div></section>';}
