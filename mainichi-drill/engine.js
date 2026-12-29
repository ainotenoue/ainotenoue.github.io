/* まいにちドリル 共通エンジン */
(function(){
'use strict';
var KEY='mdrill-v1';

/* ---------- 数の道具 ---------- */
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function gcd(a,b){while(b){var t=a%b;a=b;b=t}return a}
function lcm(){var r=1;for(var i=0;i<arguments.length;i++)r=r*arguments[i]/gcd(r,arguments[i]);return r}
function fmt(x){return String(parseFloat((+x).toFixed(6)))}
function search(f){for(var i=0;i<20000;i++){var r=f();if(r)return r}throw new Error('generator failed')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- 図の道具（SVG） ---------- */
function n2(v){return Math.round(v*10)/10}
var S={
 line:function(a,b,o){o=o||{};return '<line x1="'+n2(a[0])+'" y1="'+n2(a[1])+'" x2="'+n2(b[0])+'" y2="'+n2(b[1])+'" stroke="'+(o.c||'#222')+'" stroke-width="'+(o.w||2)+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+' stroke-linecap="round"/>'},
 poly:function(pts,o){o=o||{};return '<polygon points="'+pts.map(function(p){return n2(p[0])+','+n2(p[1])}).join(' ')+'" fill="'+(o.fill||'none')+'" stroke="'+(o.c||'#222')+'" stroke-width="'+(o.w===undefined?2:o.w)+'" stroke-linejoin="round"/>'},
 pline:function(pts,o){o=o||{};return '<polyline points="'+pts.map(function(p){return n2(p[0])+','+n2(p[1])}).join(' ')+'" fill="none" stroke="'+(o.c||'#222')+'" stroke-width="'+(o.w||2.4)+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+' stroke-linejoin="round" stroke-linecap="round"/>'},
 text:function(p,s,o){o=o||{};return '<text x="'+n2(p[0])+'" y="'+n2(p[1])+'" text-anchor="'+(o.a||'middle')+'" dominant-baseline="middle" font-size="'+(o.size||15)+'" font-weight="'+(o.bold?800:500)+'" fill="'+(o.c||'#222')+'">'+esc(s)+'</text>'},
 dot:function(p,r){return '<circle cx="'+n2(p[0])+'" cy="'+n2(p[1])+'" r="'+(r||3)+'" fill="#222"/>'},
 circle:function(c,r,o){o=o||{};return '<circle cx="'+n2(c[0])+'" cy="'+n2(c[1])+'" r="'+n2(r)+'" fill="'+(o.fill||'none')+'" stroke="'+(o.c||'#222')+'" stroke-width="'+(o.w===undefined?2:o.w)+'"/>'},
 /* 頂点Pで、Pから見たA方向とB方向のあいだの角に弧と文字をかく */
 arc:function(P,A,B,r,lab,o){o=o||{};
  var a1=Math.atan2(A[1]-P[1],A[0]-P[0]),a2=Math.atan2(B[1]-P[1],B[0]-P[0]),d=a2-a1;
  while(d<=-Math.PI)d+=2*Math.PI;while(d>Math.PI)d-=2*Math.PI;
  var s=[P[0]+r*Math.cos(a1),P[1]+r*Math.sin(a1)],e=[P[0]+r*Math.cos(a1+d),P[1]+r*Math.sin(a1+d)];
  var m=a1+d/2,lr=r+(o.lr||13);
  return '<path d="M'+n2(s[0])+' '+n2(s[1])+' A'+r+' '+r+' 0 0 '+(d>0?1:0)+' '+n2(e[0])+' '+n2(e[1])+'" fill="none" stroke="'+(o.c||'#222')+'" stroke-width="1.6"/>'+
   (lab!==undefined&&lab!==''?S.text([P[0]+lr*Math.cos(m),P[1]+lr*Math.sin(m)],lab,{size:o.size||14,bold:o.bold}):'')},
 right:function(P,A,B,k){k=k||11;var u=unit(A,P),v=unit(B,P);
  var p1=[P[0]+u[0]*k,P[1]+u[1]*k],p2=[p1[0]+v[0]*k,p1[1]+v[1]*k],p3=[P[0]+v[0]*k,P[1]+v[1]*k];
  return '<polyline points="'+[p1,p2,p3].map(function(p){return n2(p[0])+','+n2(p[1])}).join(' ')+'" fill="none" stroke="#222" stroke-width="1.4"/>'},
 tick:function(A,B,n){n=n||1;var m=[(A[0]+B[0])/2,(A[1]+B[1])/2],u=unit(B,A),v=[-u[1],u[0]],s='';
  for(var i=0;i<n;i++){var o=(i-(n-1)/2)*5,c=[m[0]+u[0]*o,m[1]+u[1]*o];s+=S.line([c[0]-v[0]*6,c[1]-v[1]*6],[c[0]+v[0]*6,c[1]+v[1]*6],{w:1.6})}return s},
 /* 辺ABの外側に長さの文字 */
 len:function(A,B,lab,off){off=off||16;var m=[(A[0]+B[0])/2,(A[1]+B[1])/2],u=unit(B,A),v=[u[1],-u[0]];return S.text([m[0]+v[0]*off,m[1]+v[1]*off],lab,{size:14})},
 svg:function(w,h,inner,label){return '<svg class="fig" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(label||'問題の図')+'" style="max-width:'+w+'px">'+inner+'</svg>'}
};
function unit(B,A){var dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1;return [dx/l,dy/l]}
/* 点の集まりを枠に収める（数学の座標 y上向き → 画面） */
function fit(pts,w,h,pad){
 var xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]});
 var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
 var k=Math.min((w-2*pad)/((x1-x0)||1),(h-2*pad)/((y1-y0)||1));
 var ox=(w-(x1-x0)*k)/2,oy=(h-(y1-y0)*k)/2;
 return function(p){return [ox+(p[0]-x0)*k,h-oy-(p[1]-y0)*k]}
}
/* 速さのグラフ：横軸 時間、縦軸 道のり */
function graph(o){
 var W=420,Hh=290,ox=58,oy=Hh-40,gw=W-ox-40,gh=oy-34;
 var X=function(t){return ox+t/o.tmax*gw},Y=function(d){return oy-d/o.dmax*gh};
 var s='';
 s+=S.line([ox,oy],[W-22,oy],{w:1.6})+S.line([ox,oy],[ox,14],{w:1.6});
 s+='<path d="M'+(W-22)+' '+oy+' l-8 -4 v8z M'+ox+' 14 l-4 8 h8z" fill="#222"/>';
 s+=S.text([ox-10,oy+14],'0',{size:14});
 s+=S.text([W-22,oy+22],o.xlab||'(分)',{size:13});
 s+=S.text([ox,6],o.ylab||'(m)',{size:13,a:'middle'});
 if(o.yname)s+=S.text([ox+8,24],o.yname,{size:12,a:'start',c:'#555'});
 (o.xt||[]).forEach(function(t){var x=X(t.v);if(t.y!==undefined&&t.y>0)s+=S.line([x,oy],[x,Y(t.y)],{w:1.2,dash:'4 4',c:'#666'});s+=S.text([x,oy+15],String(t.lab),{size:14,bold:!!t.key})});
 (o.yt||[]).forEach(function(t){var y=Y(t.v);if(t.x!==undefined&&t.x>0)s+=S.line([ox,y],[X(t.x),y],{w:1.2,dash:'4 4',c:'#666'});s+=S.text([ox-8,y],String(t.lab),{size:14,a:'end',bold:!!t.key})});
 (o.lines||[]).forEach(function(L){s+=S.pline(L.pts.map(function(p){return [X(p[0]),Y(p[1])]}),{dash:L.dash,w:2.6});
  if(L.lab){var e=L.labAt||L.pts[L.pts.length-1];s+=S.text([X(e[0])+(L.dx||10),Y(e[1])+(L.dy||-10)],L.lab,{size:15,bold:true})}});
 return S.svg(W,Hh,s,'グラフ');
}

/* ---------- 学習記録（保護者用ページで見る） ---------- */
var LKEY='mdrill-log',LMAX=3000;
function logLoad(){try{return JSON.parse(localStorage.getItem(LKEY))||[]}catch(e){return []}}
function logPut(r){var a=logLoad(),k=-1;for(var i=a.length-1;i>=0;i--)if(a[i].id===r.id){k=i;break}if(k<0)a.push(r);else a[k]=r;if(a.length>LMAX)a=a.slice(a.length-LMAX);try{localStorage.setItem(LKEY,JSON.stringify(a))}catch(e){}}
function plain(h){return String(h).replace(/(\d*)<span class="fr"><span>(\d+)<\/span><span>(\d+)<\/span><\/span>/g,function(_,w,n,d){return (w?w+'と':'')+n+'/'+d}).replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()}
var LOG={
 start:function(m){return {id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),t:Date.now(),u:m.u,ut:m.ut,s:m.s,sn:m.sn,lv:m.lv,lead:m.lead||'',parts:[],end:null}},
 part:function(r,p){p.t=Date.now();r.parts.push(p);logPut(r)},
 end:function(r,clear){r.end={t:Date.now(),clear:!!clear};logPut(r)}
};

/* ---------- 保存 ---------- */
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
/* 旧「平面図形」の★を、4つの小単元へ引きつぐ */
function migrate(d){var z=d.zukei;if(!z||d._m1)return d;
 var map={s1:['kakudo','s1'],s2:['kakudo','s2'],s3:['kakudo','s4'],s4:['kakudo','s7'],s5:['kakudo','s8'],s6:['menseki','s2'],s7:['en','s3'],s8:['menseki','s4'],s9:['hi','s3']};
 for(var k in map)if(z[k]){var t=map[k];d[t[0]]=d[t[0]]||{};d[t[0]][t[1]]=(d[t[0]][t[1]]||0)+z[k]}
 d._m1=1;save(d);return d}
function migrate2(d){if(d._m2)return d;
 /* 面積・比の前に下位レベルを2つ足したので、★を2つ後ろへずらす */
 ['menseki','hi'].forEach(function(u){var o=d[u];if(!o)return;var n={};for(var k in o){var m=k.match(/^s(\d+)$/);if(m)n['s'+(+m[1]+2)]=o[k];else n[k]=o[k]}d[u]=n});
 d._m2=1;save(d);return d}

function migrate3(d){if(d._m3)return d;
 /* 8レベルにそろえるため、とちゅうにレベルを足した単元の★をずらす（数字＝足したレベルの番号） */
 var INS={hayasa:[6],menseki:[7],keisan:[7],suiso:[7],tokei:[6],mijika:[7],taiseki:[7],tenkai:[6,7],tsumiki:[6,7],ensui:[6,7]};
 for(var u in INS){var o=d[u];if(!o)continue;var n={},map=[],k=1;for(var j=1;j<=8;j++)if(INS[u].indexOf(j)<0)map[k++]=j;
  for(var key in o){var m=key.match(/^s(\d+)$/);if(m&&map[+m[1]])n['s'+map[+m[1]]]=o[key];else n[key]=o[key]}d[u]=n}
 d._m3=1;save(d);return d}

/* 分数の入力：「1と3分の2」→ 1 2/3（帯分数）。古い「1と2/3」「2/3」も受けつける */
function zen(v){return String(v).trim().replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/[／]/g,'/').replace(/\s+/g,'')}
function frParts(v){v=zen(v);var m=v.match(/^(?:(\d+)と)?(\d+)分の(\d+)$/);if(m)return {w:m[1]||'',n:m[3],d:m[2]};m=v.match(/^(?:(\d+)と)?(\d+)\/(\d+)$/);if(m)return {w:m[1]||'',n:m[2],d:m[3]};return null}
function frText(v){var f=frParts(v);return f?(f.w?f.w+' ':'')+f.n+'/'+f.d:String(v).trim()}
function frHTML(v){var f=frParts(v);return f?(f.w?esc(f.w):'')+'<span class="fr"><span>'+esc(f.n)+'</span><span>'+esc(f.d)+'</span></span>':''}
function kidFr(t){return String(t).replace(/(\d+)\/(\d+)/g,function(_,n,d){return d+'分の'+n})}
function parse(v){var f0=frParts(v);if(f0)return (f0.w?+f0.w:0)+(+f0.n)/(+f0.d);v=String(v).trim().replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/[．。]/g,'.').replace(/[／]/g,'/').replace(/[，,\s]/g,'').replace(/[a-zA-Zｍ％%度分㎝²cm]/g,'');
 if(!v)return NaN;var mx=v.match(/^(\d+)と(\d+)\/(\d+)$/);if(mx)return +mx[1]+(+mx[2])/(+mx[3]);if(v.indexOf('/')>=0){var a=v.split('/');return parseFloat(a[0])/parseFloat(a[1])}return parseFloat(v)}

var LV={w:['ウォームアップ','lw'],k:['鎌倉国際','lk'],y1:['山手 小問','ly'],y2:['山手 大問','ly2']};

/* ---------- 穴埋め：解き方を小さな問いに分ける ----------
   小問に guide があればそれを使う（文字列＝説明、{t:'…□…',a:数}＝穴埋め。□を文として残したいときは、答えらんの場所を {} で書く）。
   なければ steps から自動で作る：2つ以上の計算がある式は1回ずつの計算に分け、そのほかは最後の数を□にする。
   最後は必ず答えの□にする */
function evalExpr(e){var t=e.replace(/＋/g,'+').replace(/−|－/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/（/g,'(').replace(/）/g,')').replace(/\s/g,'');
 if(!/^[0-9.+\-*/()]+$/.test(t))return null;
 var out=[],ops=[],tk=t.match(/\d+(?:\.\d+)?|[+\-*/()]/g),pr={'+':1,'-':1,'*':2,'/':2};
 tk.forEach(function(x){if(/\d/.test(x))out.push(+x);else if(x==='(')ops.push(x);else if(x===')'){while(ops.length&&ops[ops.length-1]!=='(')out.push(ops.pop());ops.pop()}else{while(ops.length&&ops[ops.length-1]!=='('&&pr[ops[ops.length-1]]>=pr[x])out.push(ops.pop());ops.push(x)}});
 while(ops.length)out.push(ops.pop());var st=[],steps=[],SY={'+':'＋','-':'−','*':'×','/':'÷'};
 for(var i=0;i<out.length;i++){var x=out[i];if(typeof x==='number'){st.push(x);continue}var b=st.pop(),a=st.pop();if(a==null||b==null)return null;var r=x==='+'?a+b:x==='-'?a-b:x==='*'?a*b:a/b;r=+r.toFixed(8);steps.push({t:fmt(a)+SY[x]+fmt(b)+'＝□',a:r});st.push(r)}
 return st.length===1?{v:st[0],steps:steps}:null}
function autoGuide(pt){var items=[];
 (pt.steps||[]).forEach(function(s0){var s=String(s0),re=/([0-9（(][0-9.＋−－×÷（）()\s]*[0-9）)])\s*＝\s*(\d+(?:\.\d+)?)(?![0-9./])/g,m,last=0,used=false;
  while((m=re.exec(s))){var E=evalExpr(m[1]);if(!E||Math.abs(E.v-(+m[2]))>1e-6||!E.steps.length)continue;used=true;var pre=s.slice(last,m.index).trim();if(pre&&!/^[、,\s]*$/.test(pre)){var lb2=items[items.length-1];if(last>0&&lb2&&typeof lb2==='object'&&pre.length<=5&&!/[0-9]/.test(pre))lb2.t+=pre;else items.push(pre)}
   if(E.steps.length>=2)E.steps.forEach(function(x){items.push(x)});else items.push({t:m[1].trim()+'＝□',a:+m[2]});last=re.lastIndex}
  if(used){var rest=s.slice(last).trim();if(rest&&!/^[、,\s]*$/.test(rest)){var lb=items[items.length-1];if(lb&&typeof lb==='object'&&rest.length<=5&&!/[0-9]/.test(rest))lb.t+=rest;else items.push(rest)}return}
  var mm=s.match(/^(.*[＝→：の\s])(\d+と\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)([^0-9]{0,6})$/);
  if(mm&&!/[□]/.test(mm[1])){items.push({t:mm[1]+'□'+mm[3],a:parse(mm[2])});return}
  items.push(s)});
 return items}
function guideOf(pt){var g=(pt.guide||autoGuide(pt)).slice(),lastA=null;for(var i=g.length-1;i>=0;i--)if(typeof g[i]==='object'){lastA=g[i].a;break}
 if(lastA==null||Math.abs(lastA-pt.ans)>1e-6)g.push({t:'答え：'+(pt.pre||'')+'□'+(pt.unit||''),a:pt.ans,fin:1});else for(var j=g.length-1;j>=0;j--)if(typeof g[j]==='object'){g[j].fin=1;break}
 return g}
/* 「おしい」：考えた結果として近い答え（正解の10%以内、または単位の取りちがえで10倍・100倍・1000倍ずれた答え） */
function near(v,a){if(!isFinite(v)||v===a)return false;var d=Math.abs(v-a),r=Math.abs(a);if(r>0&&d<=r*0.1)return true;if(v!==0&&a!==0&&v/a>0){var q=Math.log(Math.abs(v/a))/Math.LN10;if(Math.abs(q-Math.round(q))<1e-9&&Math.round(q)!==0&&Math.abs(Math.round(q))<=3)return true}return false}
/* ---------- 画面 ---------- */
function boot(U){
 var store=migrate3(migrate2(migrate(load())));store[U.id]=store[U.id]||{};
 var root=document.getElementById('app');
 function cleared(i){return store[U.id]['s'+(i+1)]||0}
 /* 前のレベルをクリアすると次のレベルが開く（一度クリアしたレベルはいつでも解ける） */
 function open(i){return i===0||cleared(i-1)>0||cleared(i)>0}
 function list(){
  var next=-1;for(var i=0;i<U.steps.length;i++)if(!cleared(i)){next=i;break}
  var n=U.steps.filter(function(_,i){return cleared(i)}).length;
  root.innerHTML='<header class="uh"><a class="back" href="../">‹ まいにちドリル</a><h1>'+U.icon+' '+esc(U.title)+'</h1><p class="lead">'+esc(U.lead)+'</p>'+
   '<div class="prog"><div style="width:'+(n/U.steps.length*100)+'%"></div></div><p class="pn">クリアしたレベル　'+n+' / '+U.steps.length+'</p></header>'+
   '<ol class="steps">'+U.steps.map(function(st,i){var c=cleared(i),lv=LV[st.lv];
    if(!open(i))return '<li><span class="step lk"><span class="no">🔒</span><span class="bd"><b>レベル'+(i+1)+'　'+esc(st.name)+'</b><small>'+esc(st.desc)+'</small><span class="lv '+lv[1]+'">'+lv[0]+'</span><span class="lkm">レベル'+i+'をクリアすると解けます</span></span></span></li>';
    var bl=c&&(store[U.id]['a'+(i+1)]||0)>=c;return '<li><a class="step'+(c?(bl?' ok okb':' ok'):'')+(i===next?' nx':'')+'" href="#s'+(i+1)+'"><span class="no">'+(c?'★':(i+1))+'</span><span class="bd"><b>レベル'+(i+1)+'　'+esc(st.name)+'</b><small>'+esc(st.desc)+'</small><span class="lv '+lv[1]+'">'+lv[0]+'</span>'+(c?'<span class="cnt">クリア '+c+'回</span>':'')+''+'</span></a></li>'}).join('')+'</ol>';
  window.scrollTo(0,0);
 }
 function prob(i){
  var free=cleared(i)>0;/* クリア済みのレベルは（1）（2）…どの問題からでも解ける */
  var st=U.steps[i],P=st.gen(),frac=/分数/.test(P.note||''),lv=LV[st.lv],done=0,wrong=0,rec=LOG.start({u:U.id,ut:U.title,s:i+1,sn:st.name,lv:lv[0],lead:plain(P.lead)});
  root.innerHTML='<div class="nav"><a class="back" href="#">‹ レベル一覧</a><span>レベル'+(i+1)+' / '+U.steps.length+'</span></div>'+
   '<div class="ph"><span class="lv '+lv[1]+'">'+lv[0]+'</span><h2>レベル'+(i+1)+'　'+esc(st.name)+'</h2></div>'+
   '<section class="exam"><p class="ld">'+esc(P.lead)+'</p>'+(P.fig?'<div class="fw">'+P.fig+'</div>':'')+(P.note?'<p class="nt">'+esc(P.note)+'</p>':'')+'</section>'+
   '<div id="parts">'+P.parts.map(function(pt,j){return '<div class="part'+(j?' lock':'')+'" id="pt'+j+'"><p class="pq"><b>（'+(j+1)+'）</b>'+(pt.qh||esc(pt.q))+'</p>'+
    '<div class="row">'+(pt.pre?'<span class="u">'+esc(pt.pre)+'</span>':'')+'<input class="ans" inputmode="decimal" autocomplete="off" aria-label="（'+(j+1)+'）の答え"'+(j?' disabled':'')+'>'+(frac?'<span class="kb"><button type="button" class="kbt" data-ch="と"'+(j?' disabled':'')+' aria-label="帯分数の「と」">と</button><button type="button" class="kbt kw" data-ch="分の"'+(j?' disabled':'')+' aria-label="分数の「分の」">分の</button></span>':'')+'<span class="u">'+esc(pt.unit||'')+'</span><button class="go"'+(j?' disabled':'')+'>答える</button>'+(frac?'<span class="fpv"></span>':'')+'</div>'+
    (pt.hints?'<div class="hs"><button class="hb"'+(j?' disabled':'')+'>ヒント（1/'+pt.hints.length+'）</button></div>':'')+'<div class="fb"></div></div>'}).join('')+'</div><div id="end"></div>';
  P.parts.forEach(function(pt,j){
   var el=document.getElementById('pt'+j),inp=el.querySelector('.ans'),go=el.querySelector('.go'),fb=el.querySelector('.fb'),hb=el.querySelector('.hb'),hn=0,tries=0,first='',shown=false,assisted=false;
   function steps(){return '<ol>'+pt.steps.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ol>'}
   /* 正解する前に見る「考え方」：答えの数は「？」にかくす */
   function hidden(){var keys=[],a=fmt(pt.ans);if(pt.ansText)String(pt.ansText).split(/[（()）]/).forEach(function(t){t=t.trim();if(t&&/[0-9]/.test(t))keys.push(t)});keys.push(a);
    keys.sort(function(x,y){return y.length-x.length});
    return '<ol>'+pt.steps.map(function(s){s=String(s);keys.forEach(function(k){var e=k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&');s=s.replace(new RegExp('(^|[^0-9./と])'+e+'(?![0-9./])','g'),'$1？')});return '<li>'+esc(s)+'</li>'}).join('')+'</ol>'}
   /* 手助けの順番：ヒントを全部見て、1回以上答えたら「解説」（この問題の手順を一段ずつ）。
      次に「穴埋めで解く」（同じ手順を、空らんに自分で答えながら進む）。
      解説・穴埋めを使って解いてもクリア（★は薄い青）。次のレベルへそのまま進める */
   function offerHelp(){if(shown||!tries||(pt.hints&&hn<pt.hints.length))return;if(el.querySelector('.ha'))return;
    var d=document.createElement('div');d.className='ha';d.innerHTML='<button type="button" class="hw">解説を見る</button>';fb.parentNode.insertBefore(d,fb.nextSibling);
    d.querySelector('.hw').onclick=function(){shown=true;assisted=true;
     var h='<div class="hint ex"><b>解説</b><ol>'+guideOf(pt).map(function(x){if(typeof x==='string')return '<li>'+esc(x)+'</li>';var v='<b class="exv">'+esc(fmt(x.a))+'</b>',ps=x.t.indexOf('{}')>=0?x.t.split('{}'):x.t.split('□');return '<li>'+esc(ps[0])+v+esc(ps.slice(1).join('□'))+'</li>'}).join('')+'</ol></div>';
     d.innerHTML=h+'<p class="exn">解説を読んだら、穴埋めで自分の手で解く。</p><button type="button" class="hw kx">穴埋めで解く</button>';
     d.querySelector('.kx').onclick=function(){this.remove();fill(d)}}}
   function fill(d){var G=guideOf(pt),k=0,box=document.createElement('div');box.className='hint gd';box.innerHTML='<b>穴埋めで解く</b><ol class="gl"></ol>';d.appendChild(box);var ol=box.querySelector('ol');
    [].forEach.call(el.querySelectorAll('.row input,.row button,.hs button'),function(b){b.disabled=true});
    function maskT(t){if(pt.guide)return t;var keys=[fmt(pt.ans)];if(pt.ansText)String(pt.ansText).split(/[（()）]/).forEach(function(x){x=x.trim();if(x&&/[0-9]/.test(x))keys.push(x)});keys.sort(function(x,y){return y.length-x.length});
     keys.forEach(function(k){var e=k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&');t=t.replace(new RegExp('(^|[^0-9./と])'+e+'(?![0-9./])','g'),'$1？')});return t}
    function next(){while(k<G.length&&typeof G[k]==='string'){var li=document.createElement('li');li.textContent=maskT(G[k]);ol.appendChild(li);k++}
     if(k>=G.length){solvedBy();return}var g=G[k],li=document.createElement('li'),ps=g.t.indexOf('{}')>=0?g.t.split('{}'):g.t.split('□'),n=0;li.className='gq';
     if(!g.fin){ps=ps.map(maskT)}li.innerHTML=esc(ps[0])+'<input class="ga" inputmode="decimal" autocomplete="off" aria-label="空らん">'+esc(ps.slice(1).join('□'))+' <button type="button" class="gb">答える</button><span class="gf"></span>';ol.appendChild(li);
     var gi=li.querySelector('.ga'),gb=li.querySelector('.gb'),gf=li.querySelector('.gf');try{gi.focus({preventScroll:true})}catch(e){}
     function ck(){var v=parse(gi.value);if(isNaN(v)){gf.textContent='数字を入力';return}n++;
      if(Math.abs(v-g.a)<1e-6){gi.disabled=true;gb.remove();gf.className='gf ok';gf.textContent='✓';k++;next();return}
      gf.className='gf ng';gf.textContent=n>=3?'＝'+fmt(g.a):'もう一度';if(n>=3){gi.value=fmt(g.a);gi.disabled=true;gb.remove();k++;setTimeout(next,600)}else try{gi.select()}catch(e){}}
     gb.onclick=ck;gi.addEventListener('keydown',function(e){if(e.key==='Enter')ck()})}
    next()}
   function pv(){var q=el.querySelector('.fpv');if(!q)return;var h=frHTML(inp.value);q.innerHTML=h?'＝ '+h:''}
   function solvedBy(){inp.value=kidFr((pt.ansText&&!/[（(]/.test(pt.ansText))?pt.ansText:fmt(pt.ans));pv();complete(true)}
   function check(){
    var v=parse(inp.value);
    if(isNaN(v)){fb.className='fb ng';fb.innerHTML='数字を入力してください。分数は「4」「分の」「3」、帯分数は「1」「と」「4」「分の」「3」の順に入力します。';return}
    var ok=Math.abs(v-pt.ans)<1e-6;tries++;
    if(!ok){if(tries===1){wrong++;first=frText(inp.value)}
     var nr=near(v,pt.ans);fb.className='fb ng';fb.innerHTML='<b class="big'+(nr?' nr':'')+'">'+(nr?'おしい':'もう一度')+'</b><span class="yt">'+tries+'回目の答え：'+esc((pt.pre||'')+frText(inp.value)+(pt.unit||''))+'</span>'; 
     fb.classList.remove('flash');void fb.offsetWidth;fb.classList.add('flash');offerHelp();
     try{inp.select()}catch(e){}return}
    complete(false);
   }
   function complete(byGuide){
    inp.disabled=true;go.disabled=true;if(hb)hb.disabled=true;[].forEach.call(el.querySelectorAll('.kbt'),function(b){b.disabled=true});
    if(byGuide){fb.className='fb gd';fb.innerHTML='<b class="big">正解</b>'}
    else{fb.className='fb ok';fb.innerHTML='<b class="big">正解</b><details><summary>考え方</summary>'+steps()+'</details>';var kh=el.querySelector('.ha');if(kh)kh.remove()}
    LOG.part(rec,{j:j+1,q:pt.qh?plain(pt.qh):pt.q,a:tries>0?first||frText(inp.value):frText(inp.value),c:(pt.pre||'')+(pt.ansText||fmt(pt.ans))+(pt.unit||''),ok:tries===1&&!byGuide,h:hn,n:tries,assist:assisted||undefined});
    if(assisted)rec.assist=true;
    done++;
    if(free){if(done>=P.parts.length)finish()}
    else if(j+1<P.parts.length){var nx=document.getElementById('pt'+(j+1));nx.classList.remove('lock');[].forEach.call(nx.querySelectorAll('input,button'),function(b){b.disabled=false});try{nx.querySelector('.ans').focus({preventScroll:true})}catch(e){}}
    else finish();
   }
   go.onclick=check;inp.addEventListener('keydown',function(e){if(e.key==='Enter')check()});
   /* ／・と ボタン：入力らんからフォーカスを外さずに文字を入れる（iPadの数字キーボードに／がないため） */
   [].forEach.call(el.querySelectorAll('.kbt'),function(b){
    b.addEventListener('pointerdown',function(e){e.preventDefault()});b.addEventListener('mousedown',function(e){e.preventDefault()});
    b.addEventListener('click',function(e){e.preventDefault();if(inp.disabled)return;var s0=inp.selectionStart==null?inp.value.length:inp.selectionStart,s1=inp.selectionEnd==null?s0:inp.selectionEnd;
     inp.value=inp.value.slice(0,s0)+b.dataset.ch+inp.value.slice(s1);try{inp.focus({preventScroll:true});inp.setSelectionRange(s0+b.dataset.ch.length,s0+b.dataset.ch.length)}catch(x){}pv()})});
   inp.addEventListener('input',pv);
   if(hb)hb.onclick=function(){var d=document.createElement('div');d.className='hint';d.textContent='ヒント'+(hn+1)+'：'+pt.hints[hn];el.querySelector('.hs').insertBefore(d,hb);hn++;if(hn>=pt.hints.length){hb.remove();offerHelp()}else hb.textContent='ヒント（'+(hn+1)+'/'+pt.hints.length+'）'};
  });
  if(free)[].forEach.call(root.querySelectorAll('.part.lock'),function(d){d.classList.remove('lock');[].forEach.call(d.querySelectorAll('input,button'),function(b){b.disabled=false})});
  try{root.querySelector('.ans').focus({preventScroll:true})}catch(e){}
  window.scrollTo(0,0);
  function finish(){
   var E=document.getElementById('end'),last=i+1>=U.steps.length;
   LOG.end(rec,true);
   store[U.id]['s'+(i+1)]=(store[U.id]['s'+(i+1)]||0)+1;if(rec.assist)store[U.id]['a'+(i+1)]=(store[U.id]['a'+(i+1)]||0)+1;save(store);
   E.innerHTML='<div class="res ok"><b>クリア！</b><div class="btns">'+(last?'<a class="b1" href="#">レベル一覧へ</a>':'<a class="b1" href="#s'+(i+2)+'">次のレベルへ</a>')+'<button class="b2" id="again">数字を変えてもう1回</button></div></div>';
   document.getElementById('again').onclick=function(){prob(i)};
   E.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
 }
 function route(){var m=location.hash.match(/^#s(\d+)$/);if(m&&U.steps[+m[1]-1]&&open(+m[1]-1))prob(+m[1]-1);else{if(m&&location.hash!=='#'){history.replaceState(null,'',location.pathname)}list()}}
 window.addEventListener('hashchange',route);route();
}

window.DH={guideOf:guideOf,ri:ri,pick:pick,gcd:gcd,lcm:lcm,fmt:fmt,search:search,S:S,fit:fit,graph:graph,unit:unit,boot:boot,KEY:KEY,LOG:LOG,plain:plain,migrate:function(){return migrate3(migrate2(migrate(load())))}};
})();
