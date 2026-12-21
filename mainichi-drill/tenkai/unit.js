(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,SD=DH.SOLID;
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* ---- 展開図を組み立てる（各マスがどの向きの面になるか） ---- */
function neg(a){return [-a[0],-a[1],-a[2]]}
function key(a){return a.join(',')}
function fold(cells){var idx={};cells.forEach(function(c,i){idx[c[0]+','+c[1]]=i});var st=[];st[0]={n:[0,0,-1],u:[1,0,0],v:[0,1,0]};var q=[0];
 while(q.length){var i=q.shift(),c=cells[i],o=st[i];
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var j=idx[(c[0]+d[0])+','+(c[1]+d[1])];if(j===undefined||st[j])return;var n,u=o.u,v=o.v;
   if(d[0]===1){n=o.u;u=neg(o.n)}else if(d[0]===-1){n=neg(o.u);u=o.n}else if(d[1]===1){n=o.v;v=neg(o.n)}else{n=neg(o.v);v=o.n}
   st[j]={n:n,u:u,v:v};q.push(j)})}
 if(st.length!==6||st.some(function(x){return !x}))return null;var ks=st.map(function(x){return key(x.n)});if(new Set(ks).size!==6)return null;
 return cells.map(function(_,i){var k=key(neg(st[i].n));return ks.indexOf(k)})} /* opp[i]＝向かい合うマス */
var NETS=[];
(function(){for(var a=0;a<4;a++)for(var b=0;b<4;b++)NETS.push([[a,0],[0,1],[1,1],[2,1],[3,1],[b,2]]);
 [[[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]],[[1,0],[0,1],[1,1],[2,1],[2,2],[3,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]]].forEach(function(n){NETS.push(n)});
 NETS=NETS.filter(function(n){return fold(n)})})();
function netFig(cells,labels,o){o=o||{};var u=o.u||46,mc=Math.max.apply(0,cells.map(function(c){return c[0]})),mr=Math.max.apply(0,cells.map(function(c){return c[1]})),x0=20,y0=16,s='';
 cells.forEach(function(c,i){var x=x0+c[0]*u,y=y0+c[1]*u;s+='<rect x="'+x+'" y="'+y+'" width="'+u+'" height="'+u+'" fill="'+(o.fill&&o.fill[i]?o.fill[i]:'#fff')+'" stroke="#222" stroke-width="2"/>'+(labels[i]!==''?S.text([x+u/2,y+u/2],String(labels[i]),{size:20,bold:true}):'')});
 if(o.len){var c=cells[0];s+=S.text([x0+c[0]*u+u/2,y0+c[1]*u-8],o.len,{size:13})}
 return S.svg(x0*2+(mc+1)*u+20,y0*2+(mr+1)*u,s,'展開図')}
/* ---- さいころの見取図：上・前・右の目 ---- */
function dice(top,front,right){var D=SD.prism([[0,0],[1,0],[1,1],[0,1]],1,{w:170,h:150,pad:20}),f=D.f;
 var c=function(p){return [p[0],p[1]]};var ft=f([0.5,0.5,0]),tp=f([0.5,1,0.5]),rt=f([1,0.5,0.5]);
 var s=S.poly([f([0,1,0]),f([1,1,0]),f([1,1,1]),f([0,1,1])],{fill:'#f4f4f4',w:0})+S.poly([f([1,0,0]),f([1,0,1]),f([1,1,1]),f([1,1,0])],{fill:'#e4e4e4',w:0})+D.svg.replace(/stroke-dasharray="5 4"/g,'stroke-dasharray="5 4" opacity="0"')+
  S.text(ft,String(front),{size:30,bold:true})+S.text(tp,String(top),{size:22,bold:true})+S.text(rt,String(right),{size:22,bold:true});
 return {svg:s,W:D.W,H:D.H}}
/* 目の組（向かい合う面の和が7にならない3つ） */
function three(){return search(function(){var a=ri(1,6),b=ri(1,6),c=ri(1,6);if(a===b||b===c||a===c||a+b===7||b+c===7||a+c===7)return null;return [a,b,c]})}
/* さいころを転がす */
function roll(d,dir){var t=d.slice();var T=0,B=1,F=2,K=3,R=4,L=5;/* 上,下,前,後,右,左 */
 if(dir==='右'){t[R]=d[T];t[T]=d[L];t[B]=d[R];t[L]=d[B]}
 if(dir==='左'){t[L]=d[T];t[T]=d[R];t[B]=d[L];t[R]=d[B]}
 if(dir==='おく'){t[K]=d[T];t[T]=d[F];t[F]=d[B];t[B]=d[K]}
 if(dir==='手前'){t[F]=d[T];t[T]=d[K];t[K]=d[B];t[B]=d[F]}
 return t}

var steps=[
/* 1 */{name:'向かい合う面',lv:'w',desc:'展開図のウォームアップ。1つとばしのとなりが向かい合う。',
 gen:function(){var net=pick(NETS),opp=fold(net),lab=shuffle([1,2,3,4,5,6]),qs=shuffle([0,1,2,3,4,5]).slice(0,3);
  return {lead:'下の図は立方体の展開図です。組み立てたときについて、次の問いに答えなさい。',fig:netFig(net,lab),
   parts:qs.map(function(i){return {q:lab[i]+'の面と向かい合う面の数字は何ですか。',ans:lab[opp[i]],hints:['1列にならんだ面では、1つとばしのとなりが向かい合うよ。'],steps:['展開図を組み立てると、'+lab[i]+'の面の向かいは'+lab[opp[i]]+'の面']}})}}},

/* 2 */{name:'さいころの見えない面',lv:'w',desc:'さいころは、向かい合う面の目の和が7。',
 gen:function(){var t=three(),a=t[0],b=t[1],c=t[2],D=dice(a,b,c);
  return {lead:'さいころは、向かい合う面の目の和が7になっています。下の図のさいころについて、次の問いに答えなさい。',fig:S.svg(D.W,D.H,D.svg),
   parts:[{q:'下の面の目はいくつですか。',ans:7-a,steps:['上の面は'+a+' → 7−'+a+'＝'+(7-a)]},
    {q:'うしろの面の目はいくつですか。',ans:7-b,steps:['前の面は'+b+' → 7−'+b+'＝'+(7-b)]},
    {q:'見えていない3つの面の目の和はいくつですか。',ans:21-a-b-c,hints:['さいころの6つの面の目の和は 1＋2＋3＋4＋5＋6＝21。'],steps:['6面の和は21','見えている面：'+a+'＋'+b+'＋'+c+'＝'+(a+b+c),'21−'+(a+b+c)+'＝'+(21-a-b-c)]}]}}},

/* 3 */{name:'展開図の面積とまわりの長さ',lv:'k',desc:'立方体の展開図は、どんな形でも面積は正方形6つ、まわりは辺14本分。',
 gen:function(){var s0=ri(2,12),net=pick(NETS);
  return {lead:'1辺'+s0+'cmの立方体の展開図が、下の図のようにかかれています。次の問いに答えなさい。',fig:netFig(net,['','','','','',''],{len:s0+'cm'}),
   parts:[{q:'展開図の面積は何cm²ですか。',ans:6*s0*s0,unit:'cm²',steps:['正方形が6つ',s0+'×'+s0+'×6＝'+(6*s0*s0)]},
    {q:'展開図のまわりの長さは何cmですか。',ans:14*s0,unit:'cm',hints:['立方体の辺は12本。展開図にするとき、切り開いた辺は2本ずつ、つながったままの辺は1本も、まわりにならないよ。','正方形6つのまわりは 4×6＝24本分。くっついている辺は5か所で、そこは2本ずつへる。'],steps:['正方形6つで 4×6＝24本分','となりどうしくっついている所が5か所 → 24−5×2＝14本分',s0+'×14＝'+(14*s0)]}]}}},

/* 4 */{name:'展開図にさいころの目を書く',lv:'k',desc:'向かい合う面を見つけて、7からひく。',
 gen:function(){return search(function(){var net=pick(NETS),opp=fold(net);var idx=shuffle([0,1,2,3,4,5]),A=idx[0],B=idx.slice(1).find(function(j){return j!==opp[A]}),C=idx.slice(1).find(function(j){return j!==opp[A]&&j!==B&&j!==opp[B]});if(C===undefined)return null;
  var t=three(),lab=['','','','','',''];lab[A]=t[0];lab[B]=t[1];lab[C]=t[2];var blanks=[opp[A],opp[B],opp[C]],names=['ア','イ','ウ'];var order=shuffle([0,1,2]);order.forEach(function(k,i){lab[blanks[k]]=names[i]});
  return {lead:'下の図はさいころの展開図です。さいころは、向かい合う面の目の和が7になっています。次の問いに答えなさい。',fig:netFig(net,lab),
   parts:names.map(function(nm,i){var k=order[i],src=[A,B,C][k];return {q:'「'+nm+'」の面の目はいくつですか。',ans:7-lab[src],steps:['組み立てると「'+nm+'」は'+lab[src]+'の面と向かい合う','7−'+lab[src]+'＝'+(7-lab[src])]}})}})}},

/* 5 */{name:'さいころを転がす',lv:'y1',desc:'転がす向きに、上の面がたおれる。1回ずつ目をたしかめる。',
 gen:function(){var t=three(),d=[t[0],7-t[0],t[1],7-t[1],t[2],7-t[2]],path=[pick(['右','おく','左','手前'])];var p2=pick(['右','おく','左','手前']);path.push(p2);if(Math.random()<.5)path.push(pick(['右','おく','左','手前']));
  var d1=roll(d,path[0]),dd=path.reduce(roll,d),D=dice(t[0],t[1],t[2]);
  return {lead:'下の図のように置いたさいころを、平らな台の上で「'+path.join('→')+'」の順に1回ずつ、すべらないように転がします。さいころは、向かい合う面の目の和が7です。次の問いに答えなさい。',fig:S.svg(D.W,D.H,D.svg),note:'「おく」は図の向こうがわ、「手前」はこちらがわへ転がすことです。',
   parts:[{q:'1回目に「'+path[0]+'」へ転がしたあと、上の面の目はいくつですか。',ans:d1[0],hints:[path[0]+'へ転がすと、上の面は'+path[0]+'の面へたおれる。上にくるのは反対がわの面だよ。'],steps:[path[0]==='右'?'左の面（'+d[5]+'）が上にくる':path[0]==='左'?'右の面（'+d[4]+'）が上にくる':path[0]==='おく'?'前の面（'+d[2]+'）が上にくる':'うしろの面（'+d[3]+'）が上にくる','→ '+d1[0]]},
    {q:'さいごに、上の面の目はいくつですか。',ans:dd[0],steps:['1回ずつ、上・前・右の目を書きながら転がす','さいごの上の目は'+dd[0]]}]}}},

/* 6 */{name:'さいころを何回も転がす',lv:'y2',desc:'上・前・右の3つの目を表にして、1回ずつ記録していく。',
 gen:function(){var t=three(),d=[t[0],7-t[0],t[1],7-t[1],t[2],7-t[2]],n=ri(4,6),path=[];for(var i=0;i<n;i++)path.push(pick(['右','おく','右','おく','左','手前']));
  var cur=d,sum=0,tops=[];path.forEach(function(p){cur=roll(cur,p);sum+=cur[0];tops.push(cur[0])});var D=dice(t[0],t[1],t[2]);
  return {lead:'下の図のように置いたさいころを、平らな台の上で「'+path.join('→')+'」の順に、すべらないように転がします。さいころは、向かい合う面の目の和が7です。次の問いに答えなさい。',fig:S.svg(D.W,D.H,D.svg),note:'「おく」は図の向こうがわ、「手前」はこちらがわへ転がすことです。',
   parts:[{q:'さいごに、上の面の目はいくつですか。',ans:cur[0],hints:['「上・前・右」の目を表にして、1回転がすごとに書きかえていこう。'],steps:['上の目のうつりかわり：'+tops.join('→'),'さいごは'+cur[0]]},
    {q:'転がすたびに上になった目を、すべてたすといくつですか。（はじめの目はふくめません）',ans:sum,steps:[tops.join('＋')+'＝'+sum]}]}}}
];
/* ADD8：8レベルにそろえるために追加 */
/* 展開図の頂点が組み立てたときにどこへ行くか */
function fold3(cells){var idx={};cells.forEach(function(c,i){idx[c[0]+','+c[1]]=i});var st=[];st[0]={n:[0,0,-1],u:[1,0,0],v:[0,1,0],P:[0,0,0]};var q=[0];
 var add=function(a,b){return [a[0]+b[0],a[1]+b[1],a[2]+b[2]]},subv=function(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]]};
 while(q.length){var i=q.shift(),c=cells[i],o=st[i];
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var j=idx[(c[0]+d[0])+','+(c[1]+d[1])];if(j===undefined||st[j])return;var n,u=o.u,v=o.v,P;
   if(d[0]===1){n=o.u;u=neg(o.n);P=add(o.P,o.u)}else if(d[0]===-1){n=neg(o.u);u=o.n;P=subv(o.P,u)}else if(d[1]===1){n=o.v;v=neg(o.n);P=add(o.P,o.v)}else{n=neg(o.v);v=o.n;P=subv(o.P,v)}
   st[j]={n:n,u:u,v:v,P:P};q.push(j)})}
 var pos={},bad=false;cells.forEach(function(c,i){var o=st[i];[[0,0],[1,0],[0,1],[1,1]].forEach(function(t){var p=add(add(o.P,[o.u[0]*t[0],o.u[1]*t[0],o.u[2]*t[0]]),[o.v[0]*t[1],o.v[1]*t[1],o.v[2]*t[1]]),k2=(c[0]+t[0])+','+(c[1]+t[1]),kp=p.join(',');if(pos[k2]&&pos[k2]!==kp)bad=true;pos[k2]=kp})});
 return bad?null:pos}
steps.splice(5,0,
{name:'ならべたさいころの見えない面',lv:'y1',desc:'かくれる面を小さくすれば、見える面の和は大きくなる。向かい合う面は同時にかくせる。',
 gen:function(){var n=ri(3,6),hm=[[]];for(var i=0;i<n;i++)hm[0].push(1);var B=SD.blocks(hm,{w:320,h:140});
  return {lead:'向かい合う面の目の和が7のさいころを'+n+'こ、下の図のように机の上に横一列にぴったりならべます。机についている面と、となりのさいころとくっついている面は見えません。次の問いに答えなさい。',fig:S.svg(B.W,B.H,B.svg,'ならべたさいころ'),
   parts:[{q:'両はしのさいころ1こについて、見えない面の目の和は、いちばん小さくていくつですか。',ans:3,hints:['見えないのは「下」と「となりとくっつく面」の2つ。この2つはとなり合う面だよ。'],steps:['となり合う面なら1と2をかくせる','1＋2＝3']},
    {q:'まん中にあるさいころ1こについて、見えない面の目の和は、いちばん小さくていくつですか。',ans:8,hints:['左右の両方がくっつく。左右は向かい合う面だから、目の和はいつも7。'],steps:['左右：向かい合う面で7','下：のこりでいちばん小さい1','7＋1＝8']},
    {q:'見えている面の目の和は、いちばん大きくていくつですか。',ans:2*18+(n-2)*13,hints:['さいころ1この目の和は21。21から見えない面をひく。'],steps:['両はし：21−3＝18が2こ','まん中：21−8＝13が'+(n-2)+'こ','18×2＋13×'+(n-2)+'＝'+(2*18+(n-2)*13)]}]}}},
{name:'組み立てたときに重なる点',lv:'y1',desc:'90°に開いているところ（L字のかど）は、組み立てるととじて、となりの辺どうしが重なる。',
 gen:function(){return search(function(){var net=pick(NETS),pos=fold3(net);if(!pos)return null;var keys=Object.keys(pos),grp={};keys.forEach(function(k){(grp[pos[k]]=grp[pos[k]]||[]).push(k)});
  var multi=keys.filter(function(k){return grp[pos[k]].length>1});if(multi.length<4)return null;
  var A=pick(multi),Bp=pick(multi.filter(function(k){return pos[k]!==pos[A]}));var mateA=pick(grp[pos[A]].filter(function(k){return k!==A})),mateB=pick(grp[pos[Bp]].filter(function(k){return k!==Bp}));
  var used=[pos[A],pos[Bp]],others=keys.filter(function(k){return used.indexOf(pos[k])<0}),dis=[];others.forEach(function(k){if(dis.length<4&&!dis.some(function(d){return pos[d]===pos[k]}))dis.push(k)});if(dis.length<4)return null;
  var pool=[mateA,mateB].concat(dis),nums=[1,2,3,4,5,6].sort(function(){return Math.random()-.5}),lab={};pool.forEach(function(k,i){lab[k]=nums[i]});
  var u=62,x0=30,y0=30,mc=Math.max.apply(0,net.map(function(c){return c[0]})),mr=Math.max.apply(0,net.map(function(c){return c[1]})),s='';
  net.forEach(function(c){s+='<rect x="'+(x0+c[0]*u)+'" y="'+(y0+c[1]*u)+'" width="'+u+'" height="'+u+'" fill="#fff" stroke="#222" stroke-width="2"/>'});
  var put=function(k,t,col){var p=k.split(',').map(Number),X=x0+p[0]*u,Y=y0+p[1]*u;s+=S.dot([X,Y],4)+'<circle cx="'+X+'" cy="'+Y+'" r="11" fill="'+col+'" stroke="#222" stroke-width="1.2" transform="translate(12,-12)"/>'+S.text([X+12,Y-12],t,{size:13,bold:true})};
  put(A,'ア','#ffe08a');put(Bp,'イ','#ffe08a');pool.forEach(function(k){put(k,String(lab[k]),'#fff')});
  return {lead:'下の図の立方体の展開図を組み立てます。次の問いに答えなさい。',fig:S.svg(x0*2+(mc+1)*u+20,y0*2+(mr+1)*u,s,'立方体の展開図'),note:'答えは、図の数字（1〜6）で答えます。',
   parts:[{q:'点アと重なる点はどれですか。数字で答えなさい。',ans:lab[mateA],hints:['展開図のL字にへこんだ所は、組み立てると辺どうしがくっつく。','その辺のはしの点どうしが重なるよ。'],steps:['組み立てると、アは'+lab[mateA]+'と重なる']},
    {q:'点イと重なる点はどれですか。数字で答えなさい。',ans:lab[mateB],steps:['組み立てると、イは'+lab[mateB]+'と重なる']}]}})}});
DH.boot({id:'tenkai',icon:'🎲',title:'展開図とさいころ',lead:'向かい合う面のウォームアップから、さいころ転がしまで8レベル。',steps:steps});
})();
