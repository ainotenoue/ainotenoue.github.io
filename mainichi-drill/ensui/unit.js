(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,SD=DH.SOLID;
function pi(c){return Math.round(c*314)/100}            /* c×3.14 */
function ok(c){return Number.isInteger(c)}
/* 円すいの見取図（半径・高さ・母線のラベルつき） */
function coneFig(r,h,o){o=o||{};var C=SD.cone(r,h,{w:260,h:220}),cx=C.cx,b=C.bot,s=C.svg;
 s+=S.dot([cx,b],2.5)+S.line([cx,b],[cx+C.rx,b],{w:1.4})+S.text([cx+C.rx/2,b+C.ry+16],r+'cm',{size:14});
 if(o.h)s+=S.line([cx,C.apex],[cx,b],{w:1.2,dash:'5 4',c:'#555'})+S.text([cx+6,(C.apex+b)/2+12],h+'cm',{size:14,a:'start'});
 if(o.l)s+=S.text([cx-C.rx/2-16,(C.apex+b)/2],o.l+'cm',{size:14,a:'end'});
 return S.svg(C.W,C.H,s,'円すい')}
/* 回転させる図形（左はしが軸） pts＝[x,y]（cm、yは上向き） */
function rotFig(pts,labels){var mx=Math.max.apply(0,pts.map(function(p){return p[0]})),my=Math.max.apply(0,pts.map(function(p){return p[1]})),k=Math.min(150/mx,190/my),x0=70,y0=24+my*k,f=function(p){return [x0+p[0]*k,y0-p[1]*k]};
 var s=S.poly(pts.map(f),{fill:'#eef3ff',w:2})+S.line([x0,y0-my*k-14],[x0,y0+18],{w:1.4,dash:'10 4 2 4',c:'#c33'})+S.text([x0,y0+32],'軸',{size:13});
 labels.forEach(function(L){var q=f(L.p);s+=S.text([q[0]+(L.dx||0),q[1]+(L.dy||0)],L.t,{size:14,a:L.a||'middle'})});(arguments[2]||[]).forEach(function(d){s+=S.line(f(d[0]),f(d[1]),{w:1.2,dash:'4 4',c:'#666'})});
 return S.svg(x0+mx*k+70,y0+44,s,'回転させる図形')}

var steps=[
/* 1 */{name:'円すいの体積',lv:'w',desc:'円すいの体積＝底面積×高さ÷3。円柱の3分の1。',
 gen:function(){return search(function(){var r=ri(2,9),h=ri(4,15);if(r*r*h%3)return null;var c=r*r*h/3;
  return {lead:'下の図の円すいについて、次の問いに答えなさい。ただし、円周率は3.14とします。',fig:coneFig(r,h,{h:1}),
   parts:[{q:'底面積は何cm²ですか。',ans:pi(r*r),unit:'cm²',steps:[r+'×'+r+'×3.14＝'+pi(r*r)]},
    {q:'体積は何cm³ですか。',ans:pi(c),unit:'cm³',hints:['円すいは、同じ底面・同じ高さの円柱の3分の1。','3.14のかけ算は最後にまとめると楽だよ。'],steps:[r+'×'+r+'×3.14×'+h+'÷3','＝'+c+'×3.14＝'+pi(c)]}]}})}},

/* 2 */{name:'円すいの展開図',lv:'w',desc:'側面のおうぎ形の弧の長さ＝底面の円周。中心角＝360°×半径÷母線。',
 gen:function(){return search(function(){var l=ri(4,15),r=ri(1,l-1);var a=360*r/l;if(!ok(a)||a<60||a>300)return null;
  var R=95,cx=20+R,cy=20+R,t0=-90-a/2,t1=-90+a/2,P=function(t){return [cx+R*Math.cos(t*Math.PI/180),cy+R*Math.sin(t*Math.PI/180)]},A=P(t0),B=P(t1),big=a>180?1:0,rr=R*r/l;
  var s='<path d="M'+cx+' '+cy+' L'+A[0]+' '+A[1]+' A'+R+' '+R+' 0 '+big+' 1 '+B[0]+' '+B[1]+' Z" fill="#fff6e0" stroke="#222" stroke-width="2"/>'+
   S.circle([cx,cy-R-rr],rr,{fill:'#e8f4ff'})+S.text([cx,cy-R-rr],'底面',{size:12})+S.text([(cx+B[0])/2+10,(cy+B[1])/2+12],l+'cm',{size:14})+S.dot([cx,cy],2.5)+S.text([cx,cy-18],'?°',{size:14,bold:true});
  var top=cy-R-2*rr-10,sv=S.svg(2*R+40,Math.max(cy+R*Math.max(0,-Math.cos(a/2*Math.PI/180)),cy+30)+16-Math.min(0,top),'<g transform="translate(0,'+(-Math.min(0,top))+')">'+s+'</g>','円すいの展開図');
  return {lead:'母線の長さが'+l+'cm、底面の半径が'+r+'cmの円すいの展開図をかきます。次の問いに答えなさい。ただし、円周率は3.14とします。',fig:sv,
   parts:[{q:'側面のおうぎ形の弧の長さは何cmですか。',ans:pi(2*r),unit:'cm',hints:['組み立てると、弧は底面の円のまわりにぴったり重なるよ。'],steps:['底面の円周と同じ',r+'×2×3.14＝'+pi(2*r)]},
    {q:'側面のおうぎ形の中心角は何度ですか。',ans:a,unit:'度',hints:['半径'+l+'cmの円の円周のうち、弧は何分のいくつ？'],steps:['中心角＝360×（底面の半径）÷（母線）','360×'+r+'÷'+l+'＝'+a]}]}})}},

/* 3 */{name:'円すいの表面積',lv:'k',desc:'側面積＝母線×半径×3.14。これに底面積をたす。',
 gen:function(){var l=ri(5,16),r=ri(2,l-2);
  return {lead:'下の図のような、母線の長さが'+l+'cm、底面の半径が'+r+'cmの円すいがあります。次の問いに答えなさい。ただし、円周率は3.14とします。',fig:coneFig(r,Math.sqrt(l*l-r*r),{l:l}),
   parts:[{q:'側面積は何cm²ですか。',ans:pi(l*r),unit:'cm²',hints:['側面積は「母線×底面の半径×3.14」で求められるよ。','おうぎ形の面積＝'+l+'×'+l+'×3.14×（'+r+'／'+l+'）と同じこと。'],steps:[l+'×'+r+'×3.14＝'+pi(l*r)]},
    {q:'表面積は何cm²ですか。',ans:pi(l*r+r*r),unit:'cm²',steps:['側面積＋底面積',l+'×'+r+'×3.14＋'+r+'×'+r+'×3.14','＝（'+(l*r)+'＋'+(r*r)+'）×3.14＝'+(l*r+r*r)+'×3.14＝'+pi(l*r+r*r)]}]}}},

/* 4 */{name:'円すいを転がす',lv:'y1',desc:'頂点を中心に転がすと、底面の円周が母線を半径とする円の上を進む。回転数＝母線÷半径。',
 gen:function(){return search(function(){var r=ri(1,6),n=ri(2,6),l=r*n,rev=pick([0,1]);
  var C=SD.cone(r,Math.sqrt(l*l-r*r),{w:200,h:170}),s=C.svg+S.line([C.cx,C.bot],[C.cx+C.rx,C.bot],{w:1.4})+S.text([C.cx+C.rx/2,C.bot+C.ry+16],r+'cm',{size:14})+S.text([C.cx-C.rx/2-16,(C.apex+C.bot)/2],l+'cm',{size:14,a:'end'});
  return {lead:'母線の長さが'+l+'cm、底面の半径が'+r+'cmの円すいを、平らな床の上で、頂点を中心にすべらないように転がしたところ、もとの位置にもどりました。次の問いに答えなさい。ただし、円周率は3.14とします。',fig:S.svg(C.W,C.H,s,'円すい'),
   parts:[{q:'底面の円がえがいた円（床の上の大きな円）の周の長さは何cmですか。',ans:pi(2*l),unit:'cm',hints:['床の上にえがかれる円の半径は、母線の長さだよ。'],steps:['半径'+l+'cmの円の周',l+'×2×3.14＝'+pi(2*l)]},
    {q:'もとの位置にもどるまでに、円すいは何回転しましたか。',ans:n,unit:'回転',hints:['1回転で進むのは、底面の円周の長さ分。'],steps:['大きな円の周÷底面の円周','（'+l+'×2×3.14）÷（'+r+'×2×3.14）＝'+l+'÷'+r+'＝'+n]}]}})}},

/* 5 */{name:'回転体の体積',lv:'y1',desc:'1回転させると何の形になるか、先に見取図を思いうかべる。円柱＋円すいに分ける。',
 gen:function(){return search(function(){var r=ri(2,6),h1=ri(2,8),h2=ri(2,9);if(r*r*h2%3)return null;var c1=r*r*h1,c2=r*r*h2/3;
  var pts=[[0,0],[r,0],[r,h1],[0,h1+h2]];
  return {lead:'下の図の図形を、直線（軸）のまわりに1回転させてできる立体について、次の問いに答えなさい。ただし、円周率は3.14とします。',fig:rotFig(pts,[{p:[r/2,0],dy:16,t:r+'cm'},{p:[r,h1/2],dx:8,t:h1+'cm',a:'start'},{p:[0,h1+h2/2],dx:-8,t:h2+'cm',a:'end'},{p:[0,h1/2],dx:-8,t:h1+'cm',a:'end'}],[[[0,h1],[r,h1]]]),note:'図の点線で、下は長方形、上は直角三角形に分かれています。',
   parts:[{q:'下の長方形の部分を回転させてできる円柱の体積は何cm³ですか。',ans:pi(c1),unit:'cm³',hints:['長方形 → 円柱、上の三角形 → 円すい ができるよ。'],steps:[r+'×'+r+'×3.14×'+h1+'＝'+pi(c1)]},
    {q:'できる立体の体積は何cm³ですか。',ans:pi(c1+c2),unit:'cm³',hints:['円柱：'+r+'×'+r+'×3.14×'+h1+'、円すい：'+r+'×'+r+'×3.14×'+h2+'÷3','3.14は最後にまとめてかけよう。'],steps:['円柱：'+r+'×'+r+'×'+h1+'＝'+c1+'（×3.14）','円すい：'+r+'×'+r+'×'+h2+'÷3＝'+c2+'（×3.14）','（'+c1+'＋'+c2+'）×3.14＝'+(c1+c2)+'×3.14＝'+pi(c1+c2)]}]}})}},

/* 6 */{name:'台形を回転させる（円すい台）',lv:'y2',desc:'辺をのばして大きな円すいをつくり、上の小さな円すいをひく。相似比から高さを出す。',
 gen:function(){return search(function(){var a=ri(1,5),b=ri(a+1,9),h=ri(2,9);var H=h*b/(b-a);if(!ok(H))return null;var cb=b*b*H,cs=a*a*(H-h);if((cb-cs)%3)return null;var c=(cb-cs)/3;
  var pts=[[0,0],[b,0],[a,h],[0,h]];
  return {lead:'下の図の台形を、直線（軸）のまわりに1回転させてできる立体について、次の問いに答えなさい。ただし、円周率は3.14とします。',fig:rotFig(pts,[{p:[b/2,0],dy:16,t:b+'cm'},{p:[a/2,h],dy:-10,t:a+'cm'},{p:[0,h/2],dx:-8,t:h+'cm',a:'end'}]),
   parts:[{q:'台形のななめの辺を軸と交わるまでのばすと、大きな円すいができます。その高さは何cmですか。',ans:H,unit:'cm',hints:['上の小さい三角形と大きい三角形は相似。相似比は '+a+'：'+b+' だよ。'],steps:['相似比 '+a+'：'+b+' だから、高さの差 '+h+'cm が比の '+(b-a),h+'÷'+(b-a)+'×'+b+'＝'+H+'cm']},
    {q:'できる立体の体積は何cm³ですか。',ans:pi(c),unit:'cm³',hints:['大きい円すい（半径'+b+'cm、高さ'+H+'cm）から、上の小さい円すい（半径'+a+'cm、高さ'+(H-h)+'cm）をひく。'],steps:['大きい円すい：'+b+'×'+b+'×'+H+'÷3','小さい円すい：'+a+'×'+a+'×'+(H-h)+'÷3','（'+cb+'−'+cs+'）÷3＝'+c,c+'×3.14＝'+pi(c)]}]}})}}
];
/* ADD8：8レベルにそろえるために追加 */
steps.splice(5,0,
{name:'軸からはなれた長方形を回す',lv:'y1',desc:'まん中があいた円柱になる。大きい円柱−小さい円柱。',
 gen:function(){var p=ri(1,5),w=ri(2,6),h=ri(3,10),R=p+w,V=(R*R-p*p)*h,Sf=2*R*h+2*p*h+2*(R*R-p*p);
  var pts=[[p,0],[R,0],[R,h],[p,h]];
  return {lead:'下の図の長方形を、直線（軸）のまわりに1回転させてできる立体について、次の問いに答えなさい。ただし、円周率は3.14とします。',fig:rotFig(pts,[{p:[p/2,h],dy:-10,t:p+'cm'},{p:[p+w/2,0],dy:16,t:w+'cm'},{p:[R,h/2],dx:8,t:h+'cm',a:'start'}],[[[0,h],[p,h]]]),note:'長方形は軸から'+p+'cmはなれています。',
   parts:[{q:'できる立体の体積は何cm³ですか。',ans:pi(V),unit:'cm³',hints:['半径'+R+'cmの円柱から、まん中の半径'+p+'cmの円柱をくりぬいた形。'],steps:['（'+R+'×'+R+'−'+p+'×'+p+'）×'+h+'×3.14','＝'+V+'×3.14＝'+pi(V)]},
    {q:'できる立体の表面積は何cm²ですか。',ans:pi(Sf),unit:'cm²',hints:['外がわの側面・内がわの側面・上と下のドーナツ形の4つ。','側面は「直径×3.14×高さ」。3.14は最後にまとめよう。'],steps:['外の側面：'+(2*R)+'×'+h+'＝'+(2*R*h)+'（×3.14）','内の側面：'+(2*p)+'×'+h+'＝'+(2*p*h)+'（×3.14）','上下：（'+(R*R)+'−'+(p*p)+'）×2＝'+(2*(R*R-p*p))+'（×3.14）','合計 '+Sf+'×3.14＝'+pi(Sf)]}]}}},
{name:'展開図から底面の半径を求める',lv:'y1',desc:'中心角÷360＝底面の半径÷母線。逆に使えば半径がわかる。',
 gen:function(){return search(function(){var l=ri(4,18),a=pick([60,72,80,90,100,108,120,135,144,150,160,180,200,216,240,270]);var r=l*a/360;if(!ok(r))return null;
  var Rr=90,cx=20+Rr,cy=20+Rr,t0=-90-a/2,t1=-90+a/2,P=function(t){return [cx+Rr*Math.cos(t*Math.PI/180),cy+Rr*Math.sin(t*Math.PI/180)]},A=P(t0),B=P(t1);
  var s='<path d="M'+cx+' '+cy+' L'+A[0]+' '+A[1]+' A'+Rr+' '+Rr+' 0 '+(a>180?1:0)+' 1 '+B[0]+' '+B[1]+' Z" fill="#fff6e0" stroke="#222" stroke-width="2"/>'+S.dot([cx,cy],2.5)+S.text([cx,cy-18],a+'°',{size:14,bold:true})+S.text([(cx+B[0])/2+12,(cy+B[1])/2+12],l+'cm',{size:14});
  return {lead:'円すいの展開図をかいたところ、側面のおうぎ形は半径'+l+'cm、中心角'+a+'°になりました。次の問いに答えなさい。ただし、円周率は3.14とします。',fig:S.svg(2*Rr+40,Math.round(cy+(a>180?Rr*Math.max(0,-Math.cos(a/2*Math.PI/180)):0)+30),s,'側面のおうぎ形'),
   parts:[{q:'底面の円の半径は何cmですか。',ans:r,unit:'cm',hints:['おうぎ形の弧の長さ＝底面の円周。','中心角/360 ＝ 半径/母線。'],steps:[l+'×'+a+'÷360＝'+r]},
    {q:'この円すいの表面積は何cm²ですか。',ans:pi(l*r+r*r),unit:'cm²',steps:['側面：'+l+'×'+r+'×3.14','底面：'+r+'×'+r+'×3.14','（'+(l*r)+'＋'+(r*r)+'）×3.14＝'+pi(l*r+r*r)]}]}})}});
DH.boot({id:'ensui',icon:'🍦',title:'円すい・回転体',lead:'円すいの体積のウォームアップから、台形の回転体まで8レベル。',steps:steps});
})();
