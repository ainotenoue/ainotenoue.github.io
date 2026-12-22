/* 合格まいにちドリル　プリント（B4横・PDF）と、紙の結果の記録 */
(function(){
'use strict';
var REG=window.__REG,IDS=[],LVN={w:'ウォームアップ',k:'鎌倉国際',y1:'山手 小問',y2:'山手 大問'};
var GROUPS=[['✏️ 計算と数',['keisan','ichigyo','yakusu','kimari','baai']],['🧪 割合と文章題',['wariai','shokuensui','shigoto','tokushu']],['🏃 速さとグラフ',['hayasa','tokei','suiso']],['📐 平面図形',['kakudo','menseki','en','hi','mijika']],['🧊 立体',['taiseki','tenkai','tsumiki','ensui']]];
GROUPS.forEach(function(g){g[1].forEach(function(u){if(REG[u])IDS.push(u)})});
var SHORT={kakudo:'角度',menseki:'面積',hi:'比'};function uname(u){return SHORT[u]||REG[u].title}
var PKEY='mdrill-prints',FONT="'Hiragino Sans','Hiragino Kaku Gothic ProN','Noto Sans JP','Noto Sans CJK JP','Yu Gothic','Meiryo',sans-serif";
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function plain(h){return DH.plain(h)}

/* ---------- 同じ番号なら同じ問題（乱数を番号から作る） ---------- */
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function seeded(seed,f){var o=Math.random;Math.random=rng(seed);try{return f()}finally{Math.random=o}}
function itemSeed(no,i){return (no*7919+i*104729+12345)>>>0}

/* ---------- 学習記録から「苦手」をさがす ---------- */
function stats(){var L=[],C={};try{L=JSON.parse(localStorage.getItem('mdrill-log'))||[]}catch(e){}
 L.forEach(function(r){if(!r.parts||!r.parts.length||!r.s)return;if(r.u==='shokuensui'&&/：/.test(r.sn))return;var k=r.u+'|'+r.s;C[k]=C[k]||{n:0,c:0};C[k].n++;if(r.end&&r.end.clear)C[k].c++});return C}
function weight(C,u,s,weak){if(!weak)return 1;var x=C[u+'|'+s];return !x?3:x.c?1:8}
function wpick(list,R){var t=0;list.forEach(function(x){t+=x.w});var r=R()*t;for(var i=0;i<list.length;i++){r-=list[i].w;if(r<=0)return i}return list.length-1}

/* ---------- 学校別の出し方 ---------- */
var SCHOOL={
 kamakura:{name:'鎌倉国際ver',slots:[
  {u:['keisan'],lv:['w','k']},{u:['ichigyo'],lv:['w','k']},{u:['wariai','shokuensui'],lv:['w','k']},{u:['baai'],lv:['w','k']},
  {u:['menseki','kakudo','en'],lv:['w','k']},{u:['taiseki','tenkai','tsumiki','ensui'],lv:['w','k']},{u:['hayasa'],lv:['k']},{u:['mijika'],lv:['w','k']}]},
 yamate:{name:'山手学院ver',slots:[
  {u:['keisan'],lv:['y1','y2']},{u:['shokuensui','shigoto','tokei','ichigyo','baai','wariai','tokushu'],lv:['y1']},{u:['kakudo','menseki','en','hi'],lv:['y1']},
  {u:['shokuensui','shigoto','baai','hi','yakusu','suiso','kimari','hayasa','tenkai','tsumiki','ensui','tokushu','wariai','tokei'],lv:['y1','y2'],k:5,distinct:true}]}
};
function levelsOf(u,lvs){return (REG[u].steps||[]).map(function(st,i){return {u:u,s:i+1,lv:st.lv}}).filter(function(x){return !lvs||lvs.indexOf(x.lv)>=0})}
function choose(cfg,no){var R=rng(no^0x9e3779b9),C=stats(),out=[];
 if(cfg.mode==='free'){var pool=cfg.sel.map(function(k){var p=k.split('|');return {u:p[0],s:+p[1]}});if(!pool.length)return [];
  var left=[];for(var i=0;i<cfg.n;i++){if(!left.length)left=pool.slice();var L=left.map(function(x){return {x:x,w:weight(C,x.u,x.s,cfg.weak)}}),j=wpick(L,R);out.push(left[j]);left.splice(j,1)}
  return out}
 var used={};SCHOOL[cfg.mode].slots.forEach(function(sl){var k=sl.k||1;for(var t=0;t<k;t++){var c=[];sl.u.forEach(function(u){if(sl.distinct&&used[u])return;levelsOf(u,sl.lv).forEach(function(x){c.push({x:x,w:weight(C,x.u,x.s,cfg.weak)})})});
   if(!c.length)continue;var x=c[wpick(c,R)].x;used[x.u]=1;out.push({u:x.u,s:x.s})}});
 return out}

/* ---------- 問題を作る ---------- */
function build(items,no){return items.map(function(it,i){var U=REG[it.u],st=U.steps[it.s-1],P=seeded(itemSeed(no,i),function(){return st.gen()});return {u:it.u,s:it.s,ut:uname(it.u),sn:st.name,lv:st.lv,P:P}})}

/* ---------- 文字の測り方と折り返し ---------- */
var cv=document.createElement('canvas').getContext('2d');
function tw(s,size,bold){cv.font=(bold?'800 ':'500 ')+size+'px '+FONT;return cv.measureText(s).width}
/* 文字列（分数のHTMLをふくむ）→ 文字・分数のならび */
function tokens(h){var out=[],re=/(\d*)<span class="fr"><span>(\d+)<\/span><span>(\d+)<\/span><\/span>/g,last=0,m,src=String(h);
 function txt(s){s=s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ');for(var i=0;i<s.length;i++)out.push({c:s[i]})}
 while((m=re.exec(src))){txt(src.slice(last,m.index));out.push({f:1,w:m[1],n:m[2],d:m[3]});last=re.lastIndex}txt(src.slice(last));return out}
var NOHEAD='、。，．）」』】・ー：；？！%';
function layout(h,width,size,bold){var tk=tokens(h),lines=[],cur=[],x=0,hasF=false,word=null;
 function wOf(t){if(t.f){var fs=size*.82;return (t.w?tw(t.w,size,bold)+2:0)+Math.max(tw(t.n,fs,bold),tw(t.d,fs,bold))+6}return tw(t.c,size,bold)}
 function brk(){lines.push({t:cur,f:hasF});cur=[];x=0;hasF=false}
 for(var i=0;i<tk.length;i++){var t=tk[i],w=wOf(t);
  /* 英数字は1語として折り返す */
  if(!t.f&&/[0-9A-Za-z.]/.test(t.c)){var j=i,s='';while(j<tk.length&&!tk[j].f&&/[0-9A-Za-z.]/.test(tk[j].c)){s+=tk[j].c;j++}var ww=tw(s,size,bold);if(x+ww>width&&cur.length)brk();cur.push({c:s,w:ww});x+=ww;i=j-1;continue}
  if(x+w>width&&cur.length&&!(t.c&&NOHEAD.indexOf(t.c)>=0))brk();
  if(t.c===' '&&!cur.length)continue;t.w=w;cur.push(t);x+=w;if(t.f)hasF=true}
 if(cur.length)brk();return lines}
function lineH(l,size){return l.f?size*2.3:size*1.65}
function drawLines(lines,x,y,size,o){o=o||{};var s='',fs=size*.82;lines.forEach(function(l){var lh=lineH(l,size),cy=y+lh/2,cx=x;
  var run='',rx=cx;function flush(){if(run){s+='<text x="'+rx.toFixed(1)+'" y="'+cy.toFixed(1)+'" font-size="'+size+'" font-weight="'+(o.bold?800:500)+'" fill="'+(o.c||'#111')+'" dominant-baseline="middle">'+esc(run)+'</text>';run=''}}
  l.t.forEach(function(t){if(t.f){flush();var xx=cx;if(t.w&&t.w.length){s+='<text x="'+xx.toFixed(1)+'" y="'+cy.toFixed(1)+'" font-size="'+size+'" font-weight="'+(o.bold?800:500)+'" fill="#111" dominant-baseline="middle">'+esc(t.w)+'</text>';xx+=tw(t.w,size,o.bold)+2}
    var fw=Math.max(tw(t.n,fs,o.bold),tw(t.d,fs,o.bold))+4,mx=xx+fw/2+1;s+='<text x="'+mx.toFixed(1)+'" y="'+(cy-fs*.62).toFixed(1)+'" font-size="'+fs.toFixed(1)+'" text-anchor="middle" dominant-baseline="middle" fill="#111">'+t.n+'</text><line x1="'+(xx+1).toFixed(1)+'" y1="'+cy.toFixed(1)+'" x2="'+(xx+fw+1).toFixed(1)+'" y2="'+cy.toFixed(1)+'" stroke="#111" stroke-width="1.3"/><text x="'+mx.toFixed(1)+'" y="'+(cy+fs*.66).toFixed(1)+'" font-size="'+fs.toFixed(1)+'" text-anchor="middle" dominant-baseline="middle" fill="#111">'+t.d+'</text>';cx+=t.w}
   else{if(!run)rx=cx;run+=t.c;cx+=t.w}});flush();y+=lh});return {svg:s,h:y}}
function textH(lines,size){var h=0;lines.forEach(function(l){h+=lineH(l,size)});return h}

/* ---------- 図（SVG・表）を紙の図にする ---------- */
var FIGN=0;
function figOf(fig){if(!fig)return null;var id='f'+(++FIGN)+'_';
 if(/^<svg/.test(fig)){var m=fig.match(/viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/),vb=m[1]+' '+m[2]+' '+m[3]+' '+m[4],w=+m[3],h=+m[4],inner=fig.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
  inner=inner.replace(/id="([^"]+)"/g,'id="'+id+'$1"').replace(/url\(#([^)]+)\)/g,'url(#'+id+'$1)').replace(/href="#([^"]+)"/g,'href="#'+id+'$1"');return {w:w,h:h,vb:vb,inner:inner}}
 if(/<table/.test(fig)){var d=new DOMParser().parseFromString(fig,'text/html'),rows=[].map.call(d.querySelectorAll('tr'),function(tr){return [].map.call(tr.children,function(td){return td.textContent})});
  var nc=Math.max.apply(0,rows.map(function(r){return r.length})),cw=[];for(var c=0;c<nc;c++)cw.push(Math.max.apply(0,rows.map(function(r){return tw(r[c]||'',16)+26})));var W=cw.reduce(function(a,b){return a+b},0),rh=36,s='',y=2;
  rows.forEach(function(r,ri){var x=2;r.forEach(function(t,c){s+='<rect x="'+x+'" y="'+y+'" width="'+cw[c]+'" height="'+rh+'" fill="'+(ri===0?'#f0f0f0':'#fff')+'" stroke="#222" stroke-width="1.4"/><text x="'+(x+cw[c]/2)+'" y="'+(y+rh/2)+'" font-size="16" text-anchor="middle" dominant-baseline="middle" font-weight="'+(ri===0?700:500)+'">'+esc(t)+'</text>';x+=cw[c]});y+=rh});
  return {w:W+4,h:y+2,vb:'0 0 '+(W+4)+' '+(y+2),inner:s}}
 return null}

/* ---------- ページの組み立て（B4横：364×257mm ＝ 1456×1028） ---------- */
var PW=1456,PH=1028,M=44,HD=64,GAP=44,CW=(PW-2*M-GAP)/2,COLH=PH-(M+HD+8)-M,FS=18;
function badge(n,x,y){return '<rect x="'+x+'" y="'+y+'" width="34" height="34" rx="4" fill="#111"/><text x="'+(x+17)+'" y="'+(y+18)+'" font-size="20" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="middle">'+n+'</text>'}
/* 画面の入力方法の説明（ボタン）は紙では消し、分数の答え方だけ書く */
function paperNote(t){if(!t)return '';var fr=/分数/.test(t),s=String(t).replace(/[（(]([^）)]*)[）)]/g,function(m,x){return /ボタン|入力/.test(x)?'':m}).split('。').filter(function(x){return x.trim()&&!/ボタン|入力/.test(x)}).join('。');if(s&&!/。$/.test(s))s+='。';if(fr)s+=(s?'　':'')+'分数で答えるときは、約分して答えなさい。';return s}
function qBlock(it,n,work){var P=it.P,parts=[],ix=44,w=CW-ix;
 var nt=paperNote(P.note),lead=layout(P.lead||'',w,FS),f=figOf(P.fig),note=nt?layout(nt,w,14):null,fs=0,fh=0;
 if(f){fs=Math.min(1.25,(w-20)/f.w,300/f.h);fh=f.h*fs}var blk={kind:'q',fk:1};
 P.parts.forEach(function(p,j){var qt=layout('（'+(j+1)+'）'+(p.qh||esc(p.q)),w,FS);parts.push({qt:qt,p:p})});
 function H(work){if(f)fh=f.h*fs*blk.fk;var h=40+textH(lead,FS)+(f?fh+16:0)+(note?textH(note,14)+6:0);parts.forEach(function(x){h+=textH(x.qt,FS)+8+work+50+10});return h}
 blk.H=H;blk.draw=function(x0,y0,work){H(work);var s=badge(n,x0,y0)+'<text x="'+(x0+CW)+'" y="'+(y0+17)+'" font-size="13" fill="#777" text-anchor="end" dominant-baseline="middle">'+esc(it.ut+'・レベル'+it.s)+'</text>',y=y0+40,X=x0+ix;
  var r=drawLines(lead,X,y,FS);s+=r.svg;y=r.h;
  if(f){y+=8;var fx=X+(w-f.w*fs*blk.fk)/2;s+='<svg x="'+fx.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+(f.w*fs*blk.fk).toFixed(1)+'" height="'+fh.toFixed(1)+'" viewBox="'+f.vb+'" overflow="visible">'+f.inner+'</svg>';y+=fh+8}
  if(note){r=drawLines(note,X,y,14,{c:'#444'});s+=r.svg;y=r.h+6}
  parts.forEach(function(q){r=drawLines(q.qt,X,y,FS);s+=r.svg;y=r.h+8+work;var p=q.p,bw=210,bh=44,ux=x0+CW-(p.unit?tw(p.unit,FS)+10:0),bx=ux-bw;
   s+='<text x="'+(bx-10)+'" y="'+(y+bh/2)+'" font-size="15" font-weight="700" text-anchor="end" dominant-baseline="middle">答え'+(p.pre?' '+esc(p.pre):'')+'</text><rect x="'+bx+'" y="'+y+'" width="'+bw+'" height="'+bh+'" fill="none" stroke="#111" stroke-width="1.6"/>'+(p.unit?'<text x="'+(ux+6)+'" y="'+(y+bh/2)+'" font-size="'+FS+'" dominant-baseline="middle">'+esc(p.unit)+'</text>':'');y+=bh+16});
  return s};return blk}
function aBlock(it,n){var P=it.P,w=CW-44,rows=[];
 P.parts.forEach(function(p,j){var ans=(p.pre||'')+(p.ansText||DH.fmt(p.ans))+(p.unit||'');rows.push({a:layout('（'+(j+1)+'）答え　'+esc(ans),w,17,true),h:(p.hints||[]).length?layout('ヒント：'+(p.hints||[]).map(plain).join('　'),w,14):null,st:layout((p.steps||[]).map(plain).join('　→　'),w,15)})});
 function H(){var h=40;rows.forEach(function(r){h+=textH(r.a,17)+(r.h?textH(r.h,14):0)+textH(r.st,15)+12});return h}
 return {kind:'a',H:H,draw:function(x0,y0){var s=badge(n,x0,y0)+'<text x="'+(x0+48)+'" y="'+(y0+17)+'" font-size="14" fill="#555" dominant-baseline="middle">'+esc(it.ut+'　レベル'+it.s+'「'+it.sn+'」（'+LVN[it.lv]+'）')+'</text>',y=y0+40,X=x0+44;
  rows.forEach(function(r){var q=drawLines(r.a,X,y,17,{bold:true});s+=q.svg;y=q.h;if(r.h){q=drawLines(r.h,X,y,14,{c:'#7a4b00'});s+=q.svg;y=q.h}q=drawLines(r.st,X,y,15,{c:'#333'});s+=q.svg;y=q.h+12});return s}}}
/* 大問を、ページの左列→右列→次のページ…につめる。大問はページをまたがない */
function pack(blocks,work){var pages=[],cur=null,col=0,y=0;
 function newPage(){cur=[];pages.push(cur);col=0;y=0}newPage();
 blocks.forEach(function(b){var wk=work,h=b.H(wk);while(h>COLH&&wk>40){wk-=10;h=b.H(wk)}while(h>COLH&&b.fk>0.55){b.fk-=0.05;h=b.H(wk)}
  if(y>0&&y+h>COLH){if(col===0){col=1;y=0}else newPage()}
  cur.push({b:b,col:col,y:y,wk:wk,over:h>COLH});y+=h+22});return pages}
function pageSVG(items,head,pn,np){var s='<svg xmlns="http://www.w3.org/2000/svg" width="'+PW+'" height="'+PH+'" viewBox="0 0 '+PW+' '+PH+'" font-family="'+FONT.replace(/"/g,'')+'"><rect width="'+PW+'" height="'+PH+'" fill="#fff"/>';
 s+='<text x="'+M+'" y="'+(M+8)+'" font-size="22" font-weight="800" dominant-baseline="middle">'+esc(head.title)+'</text><text x="'+M+'" y="'+(M+36)+'" font-size="14" fill="#555" dominant-baseline="middle">'+esc(head.sub)+'</text>';
 var rx=PW-M;s+='<text x="'+rx+'" y="'+(M+8)+'" font-size="15" text-anchor="end" dominant-baseline="middle">'+esc('No.'+head.no+'　　'+pn+' / '+np)+'</text>';
 if(head.name)s+='<text x="'+(rx-430)+'" y="'+(M+38)+'" font-size="15" dominant-baseline="middle">　　月　　日　　名前</text><line x1="'+(rx-250)+'" y1="'+(M+48)+'" x2="'+(rx-80)+'" y2="'+(M+48)+'" stroke="#111" stroke-width="1.2"/><rect x="'+(rx-66)+'" y="'+(M+24)+'" width="66" height="30" fill="none" stroke="#111" stroke-width="1.2"/><text x="'+(rx-33)+'" y="'+(M+64)+'" font-size="11" fill="#666" text-anchor="middle" dominant-baseline="middle">正解の数</text>';
 s+='<line x1="'+M+'" y1="'+(M+HD-6)+'" x2="'+(PW-M)+'" y2="'+(M+HD-6)+'" stroke="#111" stroke-width="2"/><line x1="'+(PW/2)+'" y1="'+(M+HD+6)+'" x2="'+(PW/2)+'" y2="'+(PH-M)+'" stroke="#bbb" stroke-width="1.2" stroke-dasharray="6 6"/>';
 items.forEach(function(e){s+=e.b.draw(M+e.col*(CW+GAP),M+HD+8+e.y,e.wk)});return s+'</svg>'}
function makePages(doc){FIGN=0;var qb=doc.Q.map(function(it,i){return qBlock(it,i+1)}),ab=doc.Q.map(function(it,i){return aBlock(it,i+1)});
 var qp=pack(qb,150),ap=pack(ab,0),np=qp.length+ap.length,out=[],k=0;
 var sub=doc.label+'　'+doc.Q.length+'問　'+doc.date;
 qp.forEach(function(p){out.push(pageSVG(p,{title:'合格まいにちドリル　プリント',sub:sub,no:doc.no,name:true},++k,np))});
 ap.forEach(function(p){out.push(pageSVG(p,{title:'答えと解き方',sub:sub+'　（問題を解いてから見よう）',no:doc.no},++k,np))});return {pages:out,nq:qp.length}}

/* ---------- PDF（JPEG画像のページ）を作る ---------- */
function svgToJpeg(svg,scale){return new Promise(function(ok,ng){var img=new Image();img.onload=function(){try{var c=document.createElement('canvas');c.width=Math.round(PW*scale);c.height=Math.round(PH*scale);var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
  var b64=c.toDataURL('image/jpeg',.9).split(',')[1],bin=atob(b64),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);ok({data:u,w:c.width,h:c.height})}catch(e){ng(e)}};img.onerror=function(){ng(new Error('image'))};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
function pdf(imgs){var enc=new TextEncoder(),parts=[],off=0,xref=[],n=0;
 function add(x){var b=typeof x==='string'?enc.encode(x):x;parts.push(b);off+=b.length}
 function obj(body){n++;xref[n]=off;add(n+' 0 obj\n');body();add('\nendobj\n')}
 var WPT=1031.81,HPT=728.5,np=imgs.length;add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
 /* 1:カタログ 2:ページ一覧 その後 ページ・画像・内容 を3つずつ */
 obj(function(){add('<< /Type /Catalog /Pages 2 0 R >>')});
 var kids=[];for(var i=0;i<np;i++)kids.push((3+i*3)+' 0 R');
 obj(function(){add('<< /Type /Pages /Count '+np+' /Kids ['+kids.join(' ')+'] >>')});
 imgs.forEach(function(im,i){var pg=3+i*3,io=pg+1,co=pg+2,cs='q '+WPT+' 0 0 '+HPT+' 0 0 cm /Im0 Do Q';
  obj(function(){add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+WPT+' '+HPT+'] /Resources << /XObject << /Im0 '+io+' 0 R >> >> /Contents '+co+' 0 R >>')});
  obj(function(){add('<< /Type /XObject /Subtype /Image /Width '+im.w+' /Height '+im.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+im.data.length+' >>\nstream\n');add(im.data);add('\nendstream')});
  obj(function(){add('<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream')})});
 var xo=off,s='xref\n0 '+(n+1)+'\n0000000000 65535 f \n';for(var k=1;k<=n;k++)s+=('000000000'+xref[k]).slice(-10)+' 00000 n \n';
 add(s+'trailer\n<< /Size '+(n+1)+' /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'})}

/* ---------- 保存（プリントの履歴） ---------- */
function hist(){try{return JSON.parse(localStorage.getItem(PKEY))||[]}catch(e){return []}}
function histSave(a){if(a.length>60)a=a.slice(a.length-60);try{localStorage.setItem(PKEY,JSON.stringify(a))}catch(e){}}
function snapshot(doc){return {no:doc.no,date:doc.date,t:Date.now(),label:doc.label,cfg:doc.cfg,items:doc.Q.map(function(it){return {u:it.u,s:it.s,ut:it.ut,sn:it.sn,lv:it.lv,lead:plain(it.P.lead||'').slice(0,140),parts:it.P.parts.map(function(p){return {q:(p.qh?plain(p.qh):p.q).slice(0,90),c:(p.pre||'')+(p.ansText||DH.fmt(p.ans))+(p.unit||'')}})}}),rec:null}}

/* ---------- 画面 ---------- */
var cur=null;
function today(){var d=new Date();return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate()}
function grid(){var C=stats(),h='<tr><th></th><th class="all"></th>';for(var i=1;i<=8;i++)h+='<th>'+i+'</th>';h+='</tr>';
 GROUPS.forEach(function(g){h+='<tr><th class="g" colspan="10">'+g[0]+'</th></tr>';g[1].forEach(function(u){if(!REG[u])return;h+='<tr><td class="u">'+esc(uname(u))+'</td><td><button type="button" class="row" data-row="'+u+'">全部</button></td>';
  REG[u].steps.forEach(function(st,i){var x=C[u+'|'+(i+1)],cl=x?(x.c?'k':'t'):'';h+='<td><label class="ck '+cl+'" title="'+esc(st.name+'（'+LVN[st.lv]+'）')+'"><input type="checkbox" data-k="'+u+'|'+(i+1)+'"><span>'+(i+1)+'</span></label></td>'});h+='</tr>'})});
 $('grid').innerHTML=h;
 [].forEach.call(document.querySelectorAll('[data-row]'),function(b){b.onclick=function(){var cs=document.querySelectorAll('[data-k^="'+b.dataset.row+'|"]'),on=[].some.call(cs,function(c){return !c.checked});[].forEach.call(cs,function(c){c.checked=on});count()}});
 [].forEach.call(document.querySelectorAll('[data-k]'),function(c){c.onchange=count});count()}
function count(){$('selN').textContent=document.querySelectorAll('[data-k]:checked').length}
function cfgNow(){var mode=document.querySelector('[name=mode]:checked').value;return {mode:mode,weak:$('weak').checked,n:+$('nq').value,sel:[].map.call(document.querySelectorAll('[data-k]:checked'),function(c){return c.dataset.k})}}
function showMode(){var m=document.querySelector('[name=mode]:checked').value;$('freebox').hidden=m!=='free';$('schoolinfo').textContent=m==='kamakura'?'鎌倉国際の出題の順番（計算 → 単位・比例・平均 → 割合・食塩水 → 場合の数 → 平面図形 → 立体 → 速さ → 身近な場面の面積）で8問。ウォームアップ・鎌倉国際レベルから出します。':m==='yamate'?'山手学院の形（計算 → 小問2つ → テーマ別の大問5つ）で8問。山手 小問・山手 大問レベルから出します。':''}
function render(doc,keepNo){var r=makePages(doc);doc.pages=r.pages;doc.nq=r.nq;cur=doc;
 $('out').hidden=false;$('outinfo').textContent='No.'+doc.no+'　'+doc.label+'　'+doc.Q.length+'問　（問題 '+r.nq+'枚・答え '+(r.pages.length-r.nq)+'枚）';
 $('pages').innerHTML=r.pages.map(function(s,i){return '<figure class="pg"><img alt="'+(i<r.nq?'問題':'答え')+' '+(i+1)+'ページ" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)+'"><figcaption>'+(i+1)+'ページ（'+(i<r.nq?'問題':'答えと解き方')+'）</figcaption></figure>'}).join('');
 $('pdfmsg').textContent='';$('dl').hidden=true;
 if(!keepNo){var H=hist();if(!H.some(function(x){return x.no===doc.no})){H.push(snapshot(doc));histSave(H)}renderHist()}
 $('out').scrollIntoView({behavior:'smooth'})}
function makeDoc(cfg,no){var items=choose(cfg,no);if(!items.length)return null;return {no:no,cfg:cfg,date:today(),label:cfg.mode==='free'?'単元・レベルを選んで'+(cfg.weak?'（苦手優先）':''):SCHOOL[cfg.mode].name+(cfg.weak?'（苦手優先）':''),Q:build(items,no)}}
function go(){var cfg=cfgNow();if(cfg.mode==='free'&&!cfg.sel.length){alert('単元とレベルを1つ以上えらんでください。');return}
 var no=100000+Math.floor(Math.random()*900000),doc=makeDoc(cfg,no);if(!doc){alert('問題をえらべませんでした。');return}render(doc)}
function again(no){var H=hist().filter(function(x){return x.no===no})[0];if(!H){alert('この端末に No.'+no+' の記録がありません。');return}
 var doc={no:no,cfg:H.cfg,date:H.date,label:H.label,Q:H.items.map(function(it,i){var U=REG[it.u],st=U.steps[it.s-1];return {u:it.u,s:it.s,ut:uname(it.u),sn:st.name,lv:st.lv,P:seeded(itemSeed(no,i),function(){return st.gen()})}})};render(doc,true)}
function makePdf(){if(!cur)return;var b=$('pdfbtn');b.disabled=true;$('pdfmsg').textContent='PDFを作っています…';
 var list=cur.pages.slice(),imgs=[];(function next(i){if(i>=list.length){var blob=pdf(imgs),url=URL.createObjectURL(blob),a=$('dl');a.href=url;a.download='まいにちドリル_No'+cur.no+'.pdf';a.hidden=false;a.textContent='📄 PDFを保存する（'+Math.round(blob.size/1024)+'KB）';$('pdfmsg').textContent='できました。下のボタンで保存して、コンビニのネットプリントで「B4」を選んで印刷してください。';b.disabled=false;return}
  $('pdfmsg').textContent='PDFを作っています…（'+(i+1)+' / '+list.length+'ページ）';svgToJpeg(list[i],2).then(function(im){imgs.push(im);next(i+1)},function(){$('pdfmsg').textContent='この端末ではPDFを作れませんでした。下の「印刷する」から、印刷の画面でPDFに保存してください。';b.disabled=false})})(0)}

/* ---------- 紙の結果を記録する ---------- */
function renderHist(){var H=hist().slice().reverse();
 $('hist').innerHTML=H.length?H.map(function(x){return '<button type="button" class="hi" data-no="'+x.no+'"><b>No.'+x.no+'</b>　'+esc(x.date)+'　'+esc(x.label)+'　'+x.items.length+'問'+(x.rec?'<span class="done">記録ずみ</span>':'')+'</button>'}).join(''):'<p class="empty">まだプリントを作っていません。</p>';
 [].forEach.call(document.querySelectorAll('[data-no]'),function(b){b.onclick=function(){openRec(+b.dataset.no)}})}
function openRec(no){var H=hist(),x=H.filter(function(h){return h.no===no})[0];if(!x)return;var box=$('rec');box.hidden=false;
 var h='<h3>No.'+no+'　'+esc(x.date)+'　'+esc(x.label)+'</h3>';
 x.items.forEach(function(it,i){h+='<div class="ri"><div class="rh"><b>'+(i+1)+'</b>　'+esc(it.ut)+'　レベル'+it.s+'「'+esc(it.sn)+'」</div>';
  it.parts.forEach(function(p,j){var ok=x.rec&&x.rec.ok?x.rec.ok[i][j]:null;h+='<div class="rp"><span class="rq">（'+(j+1)+'）'+esc(p.q)+'</span><span class="rc">答え：'+esc(p.c)+'</span><span class="ox" data-i="'+i+'" data-j="'+j+'"><button type="button" class="o'+(ok===true?' on':'')+'" '+(x.rec?'disabled':'')+'>○</button><button type="button" class="x'+(ok===false?' on':'')+'" '+(x.rec?'disabled':'')+'>×</button></span></div>'});h+='</div>'});
 h+=x.rec?'<p class="sub">'+esc(new Date(x.rec.t).toLocaleString('ja-JP'))+' に記録しました。</p><div class="btns"><button type="button" id="undo" class="sec">記録をとり消す</button><button type="button" id="close" class="sec">とじる</button></div>':'<div class="btns"><button type="button" class="main" id="save">この結果を記録する</button><button type="button" id="close" class="sec">とじる</button></div><p class="sub">大問ごとに、すべて○ならクリアとして★がつきます（画面で解いたときと同じ）。</p>';
 box.innerHTML=h;
 [].forEach.call(box.querySelectorAll('.ox button'),function(b){b.onclick=function(){var p=b.parentNode;[].forEach.call(p.children,function(c){c.classList.remove('on')});b.classList.add('on')}});
 $('close').onclick=function(){box.hidden=true};
 if($('save'))$('save').onclick=function(){saveRec(no)};if($('undo'))$('undo').onclick=function(){undoRec(no)};box.scrollIntoView({behavior:'smooth'})}
function saveRec(no){var H=hist(),x=H.filter(function(h){return h.no===no})[0],ok=[],miss=0;
 x.items.forEach(function(it,i){ok.push(it.parts.map(function(p,j){var e=document.querySelector('.ox[data-i="'+i+'"][data-j="'+j+'"] .on');if(!e){miss++;return null}return e.classList.contains('o')}))});
 if(miss){alert('○か×がついていない問題が '+miss+' こあります。');return}
 var d=DH.migrate()||{},ids=[],stars={};
 x.items.forEach(function(it,i){var r=DH.LOG.start({u:it.u,ut:REG[it.u]?REG[it.u].title:it.ut,s:it.s,sn:it.sn,lv:LVN[it.lv],lead:it.lead});r.src='paper';r.pno=no;
  it.parts.forEach(function(p,j){DH.LOG.part(r,{j:j+1,q:p.q,a:'（紙）',c:p.c,ok:ok[i][j],h:0})});var clear=ok[i].every(Boolean);DH.LOG.end(r,clear);ids.push(r.id);
  if(clear){d[it.u]=d[it.u]||{};d[it.u]['s'+it.s]=(d[it.u]['s'+it.s]||0)+1;stars[it.u+'|'+it.s]=(stars[it.u+'|'+it.s]||0)+1}});
 try{localStorage.setItem(DH.KEY,JSON.stringify(d))}catch(e){}
 x.rec={t:Date.now(),ids:ids,stars:stars,ok:ok};histSave(H);renderHist();openRec(no)}
function undoRec(no){if(!confirm('No.'+no+' の記録をとり消しますか？（★も元にもどります）'))return;var H=hist(),x=H.filter(function(h){return h.no===no})[0];if(!x||!x.rec)return;
 var L=[];try{L=JSON.parse(localStorage.getItem('mdrill-log'))||[]}catch(e){}L=L.filter(function(r){return x.rec.ids.indexOf(r.id)<0});try{localStorage.setItem('mdrill-log',JSON.stringify(L))}catch(e){}
 var d=DH.migrate()||{};for(var k in x.rec.stars){var p=k.split('|'),u=p[0],s='s'+p[1];if(d[u]&&d[u][s]){d[u][s]=Math.max(0,d[u][s]-x.rec.stars[k]);if(!d[u][s])delete d[u][s]}}try{localStorage.setItem(DH.KEY,JSON.stringify(d))}catch(e){}
 x.rec=null;histSave(H);renderHist();openRec(no)}

/* ---------- はじめ ---------- */
grid();showMode();renderHist();
[].forEach.call(document.querySelectorAll('[name=mode]'),function(r){r.onchange=showMode});
$('go').onclick=go;$('pdfbtn').onclick=makePdf;$('printbtn').onclick=function(){window.print()};
$('againbtn').onclick=function(){var v=+String($('againno').value).replace(/\D/g,'');if(v)again(v)};
$('clrsel').onclick=function(){[].forEach.call(document.querySelectorAll('[data-k]'),function(c){c.checked=false});count()};
window.__PRINT={choose:choose,build:build,makePages:makePages,pdf:pdf,svgToJpeg:svgToJpeg,makeDoc:makeDoc,again:again};
})();
