(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,fmt=DH.fmt;
function r2(x){return Math.round(x*10000)/10000}
function pi(c){return r2(c*3.14)}
var HATCH='<defs><pattern id="ht" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#eaf6e6"/><line x1="0" y1="0" x2="0" y2="7" stroke="#4a8a3a" stroke-width="1.6"/></pattern></defs>';
/* 土地の図：L×W（m）、beds＝花だんの長方形 [x,y,w,h]（左上原点・m） */
function land(L,W,beds,o){o=o||{};var k=Math.min(300/L,200/W),x0=48,y0=30,s=HATCH;
 s+='<rect x="'+x0+'" y="'+y0+'" width="'+L*k+'" height="'+W*k+'" fill="#fff" stroke="#222" stroke-width="2"/>';
 beds.forEach(function(b){s+='<rect x="'+(x0+b[0]*k)+'" y="'+(y0+b[1]*k)+'" width="'+b[2]*k+'" height="'+b[3]*k+'" fill="url(#ht)" stroke="#222" stroke-width="1.4"/>'});
 s+=S.text([x0+L*k/2,y0-10],o.L||L+'m',{size:14})+S.text([x0-8,y0+W*k/2],o.W!==undefined?o.W:W+'m',{size:14,a:'end'});
 (o.marks||[]).forEach(function(m){s+=S.text([x0+m[0]*k,y0+m[1]*k],m[2],{size:13,a:m[3]||'middle',bold:true})});
 return S.svg(x0+L*k+40,y0+W*k+24,s,'土地の図')}

var steps=[
/* 1 */{name:'道をよせる',lv:'w',desc:'身近な場面の面積のウォームアップ。道を土地のはしによせると、花だんは1つの長方形になる。',
 gen:function(){var L=ri(12,40),W=ri(8,L-2),d=pick([1,2,3,1.5,2.5]);var px=ri(3,Math.floor(L-d-3)),py=ri(3,Math.floor(W-d-3));
  return {lead:'たて'+W+'m、横'+L+'mの長方形の土地に、図のようにはばが'+fmt(d)+'mの道をたてと横に1本ずつ作り、残りのしゃ線部分を花だんにしました。次の問いに答えなさい。',
   fig:land(L,W,[[0,0,px,py],[px+d,0,L-px-d,py],[0,py+d,px,W-py-d],[px+d,py+d,L-px-d,W-py-d]]),
   parts:[{q:'道を土地の左はしと下はしによせたと考えると、花だんは長方形1つになります。その長方形の横の長さは何mですか。',ans:r2(L-d),unit:'m',steps:[L+'−'+fmt(d)+'＝'+fmt(L-d)]},
    {q:'花だんの面積は何m²ですか。',ans:r2((L-d)*(W-d)),unit:'m²',hints:['道をよせても、花だんの面積は変わらないよ。'],steps:['（'+L+'−'+fmt(d)+'）×（'+W+'−'+fmt(d)+'）',fmt(L-d)+'×'+fmt(W-d)+'＝'+fmt(r2((L-d)*(W-d)))]}]}}},

/* 2 */{name:'道が何本もある・ななめの道',lv:'w',desc:'たての道が2本なら、横の長さから道はば2本分をひく。ななめの道も、横にはかったはばでよせられる。',
 gen:function(){return search(function(){var L=ri(20,40),W=ri(10,24),d=pick([1,2,3]),a=ri(3,8),b=ri(3,8),c=L-2*d-a-b,h=ri(3,W-d-3);if(c<3)return null;var sl=ri(2,5);
  var beds=[[0,0,a,h],[a+d,0,b,h],[a+b+2*d,0,c,h],[0,h+d,a,W-h-d],[a+d,h+d,b,W-h-d],[a+b+2*d,h+d,c,W-h-d]];
  return {lead:'たて'+W+'m、横'+L+'mの長方形の土地に、図のように、はばが'+d+'mの道を、たてに2本、横に1本作りました。残りのしゃ線部分は花だんです。次の問いに答えなさい。',fig:land(L,W,beds),
   parts:[{q:'花だんの面積は何m²ですか。',ans:(L-2*d)*(W-d),unit:'m²',hints:['たての道を左に、横の道を下によせよう。横の長さは道2本分みじかくなる。'],steps:['（'+L+'−'+d+'×2）×（'+W+'−'+d+'）',(L-2*d)+'×'+(W-d)+'＝'+((L-2*d)*(W-d))]},
    {q:'道の面積は何m²ですか。',ans:L*W-(L-2*d)*(W-d),unit:'m²',hints:['土地全体から花だんをひくと、道が重なっている所を2回数えずにすむよ。'],steps:[L+'×'+W+'−'+((L-2*d)*(W-d))+'＝'+(L*W-(L-2*d)*(W-d))]},
    {q:'もし、たての道2本を、横にはかったはばが'+d+'mのままのななめの道（平行四辺形）に変えると、花だんの面積は何m²になりますか。',ans:(L-2*d)*(W-d),unit:'m²',hints:['平行四辺形の道も「横のはば×たて」で、面積は同じ。'],steps:['平行四辺形の道の面積は、まっすぐの道と同じ','→ 花だんも同じ '+((L-2*d)*(W-d))+'m²']}]}})}},

/* 3 */{name:'まわりの道（がくぶち）',lv:'k',desc:'まわりの道の面積＝外の大きな長方形−内の長方形。',
 gen:function(){var a=ri(6,24),b=ri(4,a),d=pick([1,2,0.5,1.5]);var A=r2((a+2*d)*(b+2*d));
  var k=Math.min(260/(a+2*d),170/(b+2*d)),x0=48,y0=30,s='<rect x="'+x0+'" y="'+y0+'" width="'+(a+2*d)*k+'" height="'+(b+2*d)*k+'" fill="#f1e2c8" stroke="#222" stroke-width="2"/>'+HATCH+'<rect x="'+(x0+d*k)+'" y="'+(y0+d*k)+'" width="'+a*k+'" height="'+b*k+'" fill="url(#ht)" stroke="#222" stroke-width="1.6"/>'+
   S.text([x0+(a/2+d)*k,y0+d*k+16],a+'m',{size:14})+S.text([x0+d*k+10,y0+(b/2+d)*k],b+'m',{size:14,a:'start'})+S.text([x0+(a+2*d)*k+8,y0+(b+2*d)*k-6],'道',{size:13,a:'start'});
  return {lead:'たて'+b+'m、横'+a+'mの長方形の花だんのまわりに、はば'+fmt(d)+'mの道を作りました。次の問いに答えなさい。',fig:S.svg(x0+(a+2*d)*k+40,y0+(b+2*d)*k+20,s,'花だんとまわりの道'),
   parts:[{q:'道の外がわの長方形の横の長さは何mですか。',ans:r2(a+2*d),unit:'m',hints:['道は左と右の両がわにあるよ。'],steps:[a+'＋'+fmt(d)+'×2＝'+fmt(a+2*d)]},
    {q:'道の面積は何m²ですか。',ans:r2(A-a*b),unit:'m²',steps:['外の長方形：'+fmt(a+2*d)+'×'+fmt(b+2*d)+'＝'+fmt(A),'花だん：'+a+'×'+b+'＝'+(a*b),fmt(A)+'−'+(a*b)+'＝'+fmt(r2(A-a*b))]}]}}},

/* 4 */{name:'犬が動ける範囲',lv:'k',desc:'ロープが建物の角を回りこむと、半径が短いおうぎ形がつけ加わる。',
 gen:function(){return search(function(){var a=ri(3,8),b=ri(2,7),r=ri(4,10);if(r<=a||r<=b||r-a>b||r-b>a)return null;var c=(3*r*r+(r-a)*(r-a)+(r-b)*(r-b))/4;if(!Number.isInteger(c*4))return null;
  var k=110/r,cx=150+0,cy=170,s='',P=function(x,y){return [cx+x*k,cy-y*k]};
  function sec(ox,oy,R,t0,t1){var A=P(ox+R*Math.cos(t0*Math.PI/180),oy+R*Math.sin(t0*Math.PI/180)),B=P(ox+R*Math.cos(t1*Math.PI/180),oy+R*Math.sin(t1*Math.PI/180)),O=P(ox,oy);return '<path d="M'+O[0]+' '+O[1]+' L'+A[0]+' '+A[1]+' A'+R*k+' '+R*k+' 0 '+((t1-t0)>180?1:0)+' 0 '+B[0]+' '+B[1]+' Z" fill="#fde7c4" stroke="#c98a2b" stroke-width="1.4"/>'}
  s+=sec(0,0,r,90,360)+sec(a,0,r-a,0,90)+sec(0,b,r-b,0,90);
  var p0=P(0,b);s+='<rect x="'+p0[0]+'" y="'+p0[1]+'" width="'+a*k+'" height="'+b*k+'" fill="#9aa3ad" stroke="#222" stroke-width="2"/>'+S.text(P(a/2,b/2),'小屋',{size:13,c:'#fff',bold:true})+S.dot(P(0,0),5)+S.text([P(0,0)[0]-6,P(0,0)[1]+16],'犬',{size:13,a:'end',c:'#c33'})+
   S.text([P(a/2,0)[0],P(0,0)[1]+16],a+'m',{size:13})+S.text([P(0,0)[0]-8,P(0,b/2)[1]],b+'m',{size:13,a:'end'});
  var tl=P(-r,r),W=P(r,-r);
  return {lead:'たて'+b+'m、横'+a+'mの長方形の小屋があります。小屋の角に、長さ'+r+'mのロープで犬がつながれています。犬は小屋の中には入れません。次の問いに答えなさい。ただし、円周率は3.14とします。',fig:S.svg(W[0]+20,W[1]+10,'<g transform="translate('+(-tl[0]+20)+','+(-tl[1]+16)+')">'+s+'</g>','犬が動ける範囲'),note:'図の色のついた部分が、犬が動ける範囲です。',
   parts:[{q:'色のついた部分のうち、いちばん大きいおうぎ形（半径'+r+'m）の面積は何m²ですか。',ans:pi(r*r*3/4),unit:'m²',hints:['小屋のない3つの方向に動ける。円の4分の3。'],steps:[r+'×'+r+'×3.14×3/4＝'+fmt(pi(r*r*3/4))]},
    {q:'犬が動ける範囲の面積は何m²ですか。',ans:pi(c),unit:'m²',hints:['ロープが小屋の角を回りこむと、のこりの長さ（'+r+'−'+a+'と'+r+'−'+b+'）を半径とする4分の1円がつけ加わる。','3.14は最後にまとめてかけよう。'],steps:['（'+r+'×'+r+'×3/4＋'+(r-a)+'×'+(r-a)+'×1/4＋'+(r-b)+'×'+(r-b)+'×1/4）×3.14','＝'+fmt(c)+'×3.14＝'+fmt(pi(c))]}]}})}},

/* 5 */{name:'そうじできない角',lv:'k',desc:'鎌倉国際R6の形。円がかべにそって動くと、四すみに「正方形−4分の1円」がのこる。',
 gen:function(){var L=ri(16,30)*10,W=ri(10,24)*10,r=pick([10,15,20,25,30].filter(function(v){return v*7<=Math.min(L,W)}));
  var k=Math.min(300/L,190/W),x0=20,y0=20,R=r*k,s='<rect x="'+x0+'" y="'+y0+'" width="'+L*k+'" height="'+W*k+'" fill="#fff" stroke="#222" stroke-width="2.4"/>'+
   '<rect x="'+(x0+R)+'" y="'+(y0+R)+'" width="'+(L*k-2*R)+'" height="'+(W*k-2*R)+'" fill="none" stroke="#c33" stroke-width="1.2" stroke-dasharray="5 4"/>';
  [[x0+R,y0+R],[x0+L*k-R,y0+R],[x0+R,y0+W*k-R],[x0+L*k-R,y0+W*k-R]].forEach(function(c){s+=S.circle(c,R,{fill:'#dbe9ff',w:1.4})});
  s+=S.text([x0+L*k/2,y0+W*k/2],'中心の通り道',{size:12,c:'#c33'});
  return {lead:'たて'+W+'cm、横'+L+'cmの長方形の箱の中を、半径'+r+'cmの円の形をしたそうじ道具が、かべにふれながら1周しました。次の問いに答えなさい。ただし、円周率は3.14とします。',fig:S.svg(x0*2+L*k,y0*2+W*k,s,'そうじのようす'),note:'図の円は、そうじ道具が角にきたときなどのようすです。',
   parts:[{q:'1つの角で、そうじできずにのこる部分の面積は何cm²ですか。',ans:r2(r*r-r*r*3.14/4),unit:'cm²',hints:['角には、1辺'+r+'cmの正方形から、半径'+r+'cmの4分の1円をのぞいた形がのこるよ。'],steps:[r+'×'+r+'−'+r+'×'+r+'×3.14×1/4',(r*r)+'−'+fmt(r*r*0.785)+'＝'+fmt(r2(r*r*0.215))]},
    {q:'4つの角でのこる部分の面積の合計は何cm²ですか。',ans:r2(r*r*0.86),unit:'cm²',steps:['4つ分',fmt(r2(r*r*0.215))+'×4＝'+fmt(r2(r*r*0.86))]}]}}},

/* 6 */{name:'教室の床の面積',lv:'y1',desc:'鎌倉国際R7の形。全体から、机などがしめる部分をひく。円の部分は3.14をまとめて計算。',
 gen:function(){return search(function(){var L=ri(7,10),W=ri(6,8),n=ri(3,5),m=ri(4,6),a=pick([0.6,0.7,0.8]),b=pick([0.4,0.45,0.5]),rr=pick([2,3,4,5]);if(n*a*1.5>L||m*b*2>W)return null;
  var desk=r2(n*m*a*b),floor=r2(L*W-desk),cov=r2(n*m*4*rr*rr*3.14)/1;
  var k=Math.min(300/L,200/W),x0=20,y0=20,s='<rect x="'+x0+'" y="'+y0+'" width="'+L*k+'" height="'+W*k+'" fill="#fff8ec" stroke="#222" stroke-width="2.2"/>',gx=(L-n*a)/(n+1),gy=(W-m*b)/(m+1);
  for(var i=0;i<n;i++)for(var j=0;j<m;j++)s+='<rect x="'+(x0+(gx+i*(a+gx))*k)+'" y="'+(y0+(gy+j*(b+gy))*k)+'" width="'+a*k+'" height="'+b*k+'" fill="#b98a5a" stroke="#5a3d20" stroke-width="1"/>';
  return {lead:'たて'+W+'m、横'+L+'mの長方形の教室に、たて'+fmt(b)+'m、横'+fmt(a)+'mの長方形の机が、横に'+n+'台・たてに'+m+'台ならんでいます。次の問いに答えなさい。ただし、円周率は3.14とします。',fig:S.svg(x0*2+L*k,y0*2+W*k,s,'教室と机'),
   parts:[{q:'机でかくれていない床の面積は何m²ですか。',ans:floor,unit:'m²',steps:['机1台：'+fmt(a)+'×'+fmt(b)+'＝'+fmt(r2(a*b))+'m²',(n*m)+'台：'+fmt(desk)+'m²',L+'×'+W+'−'+fmt(desk)+'＝'+fmt(floor)]},
    {q:'机をどけて、机の脚（1台に4本）の先にだけ、半径'+rr+'cmの円形のカバーをつけました。カバーがしめる面積の合計は何cm²ですか。',ans:cov,unit:'cm²',hints:['脚は全部で '+(n*m)+'×4＝'+(n*m*4)+'本。','1本分を求めてから何倍かするより、「'+fmt(rr)+'×'+fmt(rr)+'×'+(n*m*4)+'」をまとめてから3.14をかけるとミスがへるよ。'],steps:['脚の本数：'+(n*m*4)+'本',fmt(rr)+'×'+fmt(rr)+'×'+(n*m*4)+'＝'+(rr*rr*n*m*4),'×3.14＝'+fmt(cov)]}]}})}},

/* 7 */{name:'道の形を変える',lv:'y2',desc:'鎌倉国際R8の形。比からそれぞれの長さを出し、上と下に分けて花だんをよせる。',
 gen:function(){return search(function(){var L=ri(20,40),W=ri(16,30),d=pick([2,2.4,3,1.5,1.2]),x=ri(3,8),y=ri(3,8);if(x===y||DH.gcd(x,y)>1)return null;var H=W-d;var u=H/(x+y);if(!Number.isInteger(r2(u*10)))return null;var ha=r2(u*x),hb=r2(u*y);
  var A1=r2((L-d)*(W-d)),A2=r2((L-d)*ha+(L-2*d)*hb),diff=r2(A2-A1);if(diff===0)return null;
  var p1=ri(Math.round(L*0.55),Math.round(L*0.75)),q1=ri(Math.round(L*0.2),Math.round(L*0.35)),q2=ri(q1+Math.ceil(d)+3,Math.round(L*0.75));
  var beds=[[0,0,p1,ha],[p1+d,0,L-p1-d,ha],[0,ha+d,q1,hb],[q1+d,ha+d,q2-q1-d,hb],[q2+d,ha+d,L-q2-d,hb]];
  return {lead:'たて'+W+'m、横'+L+'mの長方形の土地に、はばがどれも'+fmt(d)+'mの道を図のように作り、残りのしゃ線部分を花だんにしました。（ア）の長さと（イ）の長さの比は '+x+'：'+y+' です。道は垂直に交わっているものとします。次の問いに答えなさい。',
   fig:land(L,W,beds,{marks:[[-0.6,ha/2,'ア','end'],[-0.6,ha+d+hb/2,'イ','end']],W:''}),note:'左はしの（ア）は上の花だんのたて、（イ）は下の花だんのたての長さです。',
   parts:[{q:'（ア）の長さは何mですか。',ans:ha,unit:'m',hints:['（ア）＋（イ）は、たての長さから横の道はばをひいたもの。'],steps:['（ア）＋（イ）＝'+W+'−'+fmt(d)+'＝'+fmt(H),fmt(H)+'×'+x+'／'+(x+y)+'＝'+fmt(ha)]},
    {q:'花だんの面積は何m²ですか。',ans:A2,unit:'m²',hints:['上の段は、たての道が1本。下の段は2本。段ごとに道をよせよう。'],steps:['上の段：（'+L+'−'+fmt(d)+'）×'+fmt(ha)+'＝'+fmt(r2((L-d)*ha)),'下の段：（'+L+'−'+fmt(d)+'×2）×'+fmt(hb)+'＝'+fmt(r2((L-2*d)*hb)),'合計 '+fmt(A2)]},
    {q:'たて1本・横1本の十字の道（はば'+fmt(d)+'m）にした場合とくらべて、花だんは何m²せまいですか。',ans:r2(-diff),unit:'m²',steps:['十字の道：（'+L+'−'+fmt(d)+'）×（'+W+'−'+fmt(d)+'）＝'+fmt(A1),fmt(A1)+'−'+fmt(A2)+'＝'+fmt(r2(-diff))]}]}})}}
];
/* ADD8：8レベルにそろえるために追加 */
steps.splice(6,0,{name:'円い花だんのまわりの道',lv:'y1',desc:'道の面積＝（道のまん中の線の長さ）×（道はば）。ドーナツ形でも使える。',
 gen:function(){var r=ri(2,9),d=pick([1,2,1.5,0.5]),A=r2(((r+d)*(r+d)-r*r)*3.14),cl=r2((2*r+d)*3.14);
  var k=110/(r+d),c=[140,140],s=S.circle(c,(r+d)*k,{fill:'#f1e2c8'})+HATCH+S.circle(c,r*k,{fill:'url(#ht)'})+S.circle(c,(r+d/2)*k,{w:1.4,c:'#c33'}).replace('/>',' stroke-dasharray="5 4"/>')+S.dot(c,3)+S.line(c,[c[0]+r*k,c[1]],{w:1.4})+S.text([c[0]+r*k/2,c[1]-10],r+'m',{size:13})+S.text([c[0]+(r+d)*k+6,c[1]-(r+d)*k*0.5],'道',{size:13,a:'start'});
  return {lead:'半径'+r+'mの円い花だんのまわりに、はば'+fmt(d)+'mの道を作りました。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(280,280,s,'円い花だんと道'),note:'赤い点線は、道のまん中を通る線です。',
   parts:[{q:'道の面積は何m²ですか。',ans:A,unit:'m²',hints:['外の円（半径'+fmt(r+d)+'m）から花だんの円をひく。3.14はまとめよう。'],steps:['（'+fmt(r+d)+'×'+fmt(r+d)+'−'+r+'×'+r+'）×3.14','＝'+fmt(r2((r+d)*(r+d)-r*r))+'×3.14＝'+fmt(A)]},
    {q:'道のまん中を通る線（赤い点線）の長さは何mですか。',ans:cl,unit:'m',steps:['半径は '+r+'＋'+fmt(d)+'÷2＝'+fmt(r+d/2)+'m',fmt(r+d/2)+'×2×3.14＝'+fmt(cl)]},
    {q:'（まん中の線の長さ）×（道はば）を計算すると何m²ですか。',ans:r2(cl*d),unit:'m²',hints:['1つ目の答えと見くらべてみよう。'],steps:[fmt(cl)+'×'+fmt(d)+'＝'+fmt(r2(cl*d)),'道の面積と同じになる！']}]}}});
DH.boot({id:'mijika',icon:'🌼',title:'身近な場面の面積',lead:'道をよせるウォームアップから、道の形を変える問題まで8レベル。',steps:steps});
})();
