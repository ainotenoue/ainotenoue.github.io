(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,fmt=DH.fmt,S=DH.S,graph=DH.graph;
var WATER='#cfe6f7',WATER2='#b5d7ef';
/* 直方体の水そう（見取図）。a=横, b=おく, c=高さ, h=水の深さ。blk=[横,おく,高さ] のおもり（左手前に置く） */
function tank(a,b,c,h,o){o=o||{};var k=Math.min(200/a,150/c,200/(a+0.6*b)),W=a*k,H=c*k,dx=b*k*0.5,dy=b*k*0.32,x0=58,y0=20+dy,yb=y0+H;
 var P=function(x,y,z){return [x0+x*k+z*k*0.5,yb-y*k-z*k*0.32]}; /* x横, y高さ, z奥 */
 var s='';
 /* 奥の面（線） */
 s+=S.line(P(0,0,b),P(a,0,b),{w:1,c:'#999',dash:'4 3'})+S.line(P(0,0,b),P(0,c,b),{w:1,c:'#999',dash:'4 3'})+S.line(P(0,0,0),P(0,0,b),{w:1,c:'#999',dash:'4 3'});
 if(o.blk){var bw=o.blk[0],bd=o.blk[1],bh=o.blk[2];
  s+=S.poly([P(0,0,0),P(bw,0,0),P(bw,bh,0),P(0,bh,0)],{fill:'#bbb',w:1.4})+S.poly([P(bw,0,0),P(bw,0,bd),P(bw,bh,bd),P(bw,bh,0)],{fill:'#a3a3a3',w:1.4})+S.poly([P(0,bh,0),P(bw,bh,0),P(bw,bh,bd),P(0,bh,bd)],{fill:'#cfcfcf',w:1.4})}
 if(h>0){s+='<g opacity=".8">'+S.poly([P(0,0,0),P(a,0,0),P(a,h,0),P(0,h,0)],{fill:WATER,w:0})+S.poly([P(a,0,0),P(a,0,b),P(a,h,b),P(a,h,0)],{fill:WATER2,w:0})+S.poly([P(0,h,0),P(a,h,0),P(a,h,b),P(0,h,b)],{fill:'#e3f1fb',c:'#7fb4da',w:1})+'</g>'}
 s+=S.poly([P(0,0,0),P(a,0,0),P(a,c,0),P(0,c,0)],{w:2})+S.poly([P(a,0,0),P(a,0,b),P(a,c,b),P(a,c,0)],{w:2})+S.poly([P(0,c,0),P(a,c,0),P(a,c,b),P(0,c,b)],{w:2});
 if(o.blk&&h>0){var bw2=o.blk[0],bh2=o.blk[2];s+=S.poly([P(0,Math.min(h,bh2),0),P(bw2,Math.min(h,bh2),0),P(bw2,bh2,0),P(0,bh2,0)],{fill:'#bbb',w:1.4})}
 s+=S.text([(P(0,0,0)[0]+P(a,0,0)[0])/2,yb+16],a+'cm',{size:13})+S.text([P(a,0,b/2)[0]+24,P(a,0,b/2)[1]+6],b+'cm',{size:13})+S.text([x0-8,yb-H/2],c+'cm',{size:13,a:'end'});
 return S.svg(Math.round(x0+W+dx+60),Math.round(yb+28),s,'水そうの図')}

var steps=[
/* 1 */{name:'水そうの容積とリットル',lv:'w',desc:'水そうのウォームアップ。1L＝1000cm³。',
 gen:function(){return search(function(){var a=10*ri(3,8),b=10*ri(2,5),c=10*ri(2,5),V=a*b*c,Lt=V/1000,q=pick([2,3,4,5,6,8,10,12]);if(Lt%q)return null;
  return {lead:'下の図のような、内のりが横'+a+'cm、おく行き'+b+'cm、深さ'+c+'cmの直方体の水そうがあります。次の問いに答えなさい。',fig:tank(a,b,c,0),
   parts:[{q:'この水そうの容積は何cm³ですか。',ans:V,unit:'cm³',steps:[a+'×'+b+'×'+c+'＝'+V]},
    {q:'この水そうの容積は何Lですか。',ans:Lt,unit:'L',steps:['1L＝1000cm³',V+'÷1000＝'+Lt+'L']},
    {q:'からの水そうに毎分'+q+'Lずつ水を入れると、何分でいっぱいになりますか。',ans:Lt/q,unit:'分',steps:[Lt+'÷'+q+'＝'+(Lt/q)+'分']}]}})}},

/* 2 */{name:'水の深さの変わり方',lv:'w',desc:'1分で上がる高さ＝1分に入る水の量÷底面積。',
 gen:function(){return search(function(){var a=10*ri(2,6),b=10*ri(2,4),c=10*ri(3,6),A=a*b,u=pick([0.5,1,1.5,2,2.5,3]),v=A*u,t=ri(4,30),d=u*t;if(d>=c||v%10)return null;
  return {lead:'内のりが横'+a+'cm、おく行き'+b+'cm、深さ'+c+'cmの直方体の水そうに、毎分'+v+'cm³ずつ水を入れます。次の問いに答えなさい。',fig:tank(a,b,c,d),
   parts:[{q:'水そうの底面積は何cm²ですか。',ans:A,unit:'cm²',steps:[a+'×'+b+'＝'+A]},
    {q:'水の深さは、1分間に何cm上がりますか。',ans:u,unit:'cm',steps:['1分に入る水の量÷底面積',v+'÷'+A+'＝'+fmt(u)+'cm']},
    {q:'水を入れ始めてから'+t+'分後の水の深さは何cmですか。',ans:d,unit:'cm',steps:[fmt(u)+'×'+t+'＝'+fmt(d)+'cm']}]}})}},

/* 3 */{name:'グラフから読み取る',lv:'k',desc:'グラフのかたむきが「1分で上がる高さ」。',
 gen:function(){return search(function(){var a=10*ri(2,6),b=10*ri(2,4),H=5*ri(4,10),T=ri(5,25);if((H*10)%T)return null;var u=H/T;if(Math.abs(u*100-Math.round(u*100))>1e-9)return null;var v=a*b*u;var dd=u*ri(2,T-1);
  return {lead:'底面積が'+(a*b)+'cm²の直方体の水そうに、一定の割合で水を入れました。下のグラフは、水を入れ始めてからの時間と水の深さの関係を表したものです。次の問いに答えなさい。',
   fig:graph({tmax:T*1.2,dmax:H*1.2,xlab:'(分)',ylab:'(cm)',yname:'水の深さ',lines:[{pts:[[0,0],[T,H]]}],xt:[{v:T,lab:T,y:H}],yt:[{v:H,lab:H,x:T}]}),
   parts:[{q:'水の深さは、1分間に何cm上がりますか。',ans:u,unit:'cm',steps:[H+'÷'+T+'＝'+fmt(u)+'cm']},
    {q:'1分間に何cm³の水を入れていますか。',ans:v,unit:'cm³',steps:['底面積×1分で上がる高さ',(a*b)+'×'+fmt(u)+'＝'+fmt(v)+'cm³']},
    {q:'水の深さが'+fmt(dd)+'cmになるのは、入れ始めてから何分後ですか。',ans:dd/u,unit:'分後',steps:[fmt(dd)+'÷'+fmt(u)+'＝'+fmt(dd/u)+'分後']}]}})}},

/* 4 */{name:'おもりを入れる',lv:'k',desc:'山手学院2021年度の形。おもりの分だけ、水が使える底面積がせまくなる。',
 gen:function(){return search(function(){var a=10*ri(2,5),b=10*ri(2,4),c=10*ri(3,5),h=ri(6,c-12),p=5*ri(1,a/5-2),q=5*ri(1,b/5-1),A=a*b,Ap=p*q;if(p>=a||q>=b)return null;var V=A*h,nh=V/(A-Ap);if(Math.abs(nh*10-Math.round(nh*10))>1e-9||nh>=c-2)return null;var bh=Math.ceil(nh)+ri(3,8);if(bh>=c)return null;
  return {lead:'内のりが横'+a+'cm、おく行き'+b+'cm、深さ'+c+'cmの直方体の水そうに、深さ'+h+'cmまで水が入っています。この水そうに、底面がたて'+q+'cm、横'+p+'cmで高さ'+bh+'cmの直方体のおもりを、底にぴったりつくようにまっすぐ入れました。おもりの上の面は水面より上に出ています。次の問いに答えなさい。',fig:tank(a,b,c,nh,{blk:[p,q,bh]}),note:'（図は、おもりを入れたあとのようすです）',
   parts:[{q:'水そうに入っている水の体積は何cm³ですか。',ans:V,unit:'cm³',steps:[a+'×'+b+'×'+h+'＝'+V]},
    {q:'おもりを入れたあと、水が入っている部分の底面積は何cm²ですか。',ans:A-Ap,unit:'cm²',steps:['水そうの底面積'+A+'から、おもりの底面積'+Ap+'を引く',A+'−'+Ap+'＝'+(A-Ap)]},
    {q:'おもりを入れたあとの水の深さは何cmですか。',ans:nh,unit:'cm',hints:['水の体積は変わらない。せまくなった底面積でわろう。'],steps:['水の体積は'+V+'cm³のまま',V+'÷'+(A-Ap)+'＝'+fmt(nh)+'cm']}]}})}},

/* 5 */{name:'2本の水道（グラフが折れる）',lv:'y1',desc:'山手学院2024年度の形。グラフが折れたところで、入れ方が変わった。',
 gen:function(){return search(function(){var a=10*ri(2,5),b=10*ri(2,4),A=a*b,va=100*ri(3,12),vb=100*ri(2,10),t1=ri(4,12);var d1=va*t1/A;if(Math.abs(d1*10-Math.round(d1*10))>1e-9)return null;var t2=ri(3,10),H=d1+(va+vb)*t2/A;if(Math.abs(H*10-Math.round(H*10))>1e-9||H>60)return null;var T=t1+t2;
  return {lead:'底面積が'+A+'cm²の直方体の水そうに、はじめはA管だけで水を入れ、とちゅうからA管とB管の両方で水を入れて、いっぱいにしました。A管とB管からは、それぞれ一定の割合で水が出ます。下のグラフは、水を入れ始めてからの時間と水の深さの関係を表したものです。次の問いに答えなさい。',
   fig:graph({tmax:T*1.15,dmax:H*1.18,xlab:'(分)',ylab:'(cm)',yname:'水の深さ',lines:[{pts:[[0,0],[t1,d1],[T,H]]}],xt:[{v:t1,lab:t1,y:d1},{v:T,lab:T,y:H}],yt:[{v:d1,lab:fmt(d1),x:t1},{v:H,lab:fmt(H),x:T}]}),
   parts:[{q:'A管からは、毎分何cm³の水が出ますか。',ans:va,unit:'cm³',steps:['はじめの'+t1+'分はA管だけ',''+t1+'分で'+fmt(d1)+'cm上がった → 水の量 '+A+'×'+fmt(d1)+'＝'+(A*d1),(A*d1)+'÷'+t1+'＝'+va]},
    {q:'A管とB管の両方で入れたとき、毎分何cm³の水が入りますか。',ans:va+vb,unit:'cm³',steps:[t1+'分から'+T+'分までの'+t2+'分で、'+fmt(d1)+'cmから'+fmt(H)+'cmまで '+fmt(H-d1)+'cm上がった',A+'×'+fmt(H-d1)+'÷'+t2+'＝'+(va+vb)]},
    {q:'B管からは、毎分何cm³の水が出ますか。',ans:vb,unit:'cm³',steps:[(va+vb)+'−'+va+'＝'+vb]}]}})}},

/* 6 */{name:'水を入れながらぬく',lv:'y1',desc:'山手学院2026年度の形。へる量＝ぬく量−入れる量。',
 gen:function(){return search(function(){var a=10*ri(2,5),b=10*ri(2,4),A=a*b,vin=100*ri(3,10),vout=vin+100*ri(2,10),t1=ri(5,15),d1=vin*t1/A;if(Math.abs(d1*10-Math.round(d1*10))>1e-9||d1>50)return null;var dec=vout-vin,t2=A*d1/dec;if(t2%1)return null;var T=t1+t2;
  return {lead:'底面積が'+A+'cm²の直方体の水そうに、給水管で一定の割合で水を入れました。とちゅうから、給水管で水を入れたまま、排水管も開けて一定の割合で水をぬいたところ、水そうはやがて空になりました。下のグラフは、水を入れ始めてからの時間と水の深さの関係を表したものです。次の問いに答えなさい。',
   fig:graph({tmax:T*1.15,dmax:d1*1.25,xlab:'(分)',ylab:'(cm)',yname:'水の深さ',lines:[{pts:[[0,0],[t1,d1],[T,0]]}],xt:[{v:t1,lab:t1,y:d1},{v:T,lab:T}],yt:[{v:d1,lab:fmt(d1),x:t1}]}),
   parts:[{q:'給水管からは、毎分何cm³の水が入りますか。',ans:vin,unit:'cm³',steps:[A+'×'+fmt(d1)+'÷'+t1+'＝'+vin]},
    {q:'排水管を開けてから、水そうの水は毎分何cm³ずつへりましたか。',ans:dec,unit:'cm³',steps:['空になるまで '+T+'−'+t1+'＝'+t2+'分',A+'×'+fmt(d1)+'÷'+t2+'＝'+dec]},
    {q:'排水管からは、毎分何cm³の水が出ますか。',ans:vout,unit:'cm³',hints:['給水管からは水が入り続けているよ。へった量は「出る量−入る量」。'],steps:['へる量＝出る量−入る量','出る量＝'+dec+'＋'+vin+'＝'+vout]}]}})}},

/* 7 */{name:'段差のある水そう',lv:'y2',desc:'底面積がかわるところで、グラフのかたむきもかわる。',
 gen:function(){return search(function(){var W=10*ri(4,8),b=10*ri(2,4),w1=10*ri(2,W/10-2),h1=5*ri(2,5),H=h1+5*ri(2,6),q=100*ri(4,15);
  var V1=w1*b*h1,V2=W*b*(H-h1);if(V1%q||V2%q)return null;var t1=V1/q,t2=V2/q,T=t1+t2;if(T>80||t1<3||t2<3)return null;var df=Math.abs(h1/t1-(H-h1)/t2);if(df<1e-9||Math.abs(df*100-Math.round(df*100))>1e-9||Math.abs(h1/t1*100-Math.round(h1/t1*100))>1e-9||Math.abs((H-h1)/t2*100-Math.round((H-h1)/t2*100))>1e-9)return null;
  var k=Math.min(260/W,150/H),x0=40,yb=20+H*k,s='';
  s+=S.poly([[x0+w1*k,yb],[x0+W*k,yb],[x0+W*k,yb-h1*k],[x0+w1*k,yb-h1*k]],{fill:'#c9c9c9',w:1.6});
  s+=S.pline([[x0,yb-H*k],[x0,yb],[x0+W*k,yb],[x0+W*k,yb-H*k]],{w:2.4});
  s+=S.text([x0+w1*k/2,yb+16],w1+'cm',{size:13})+S.text([x0+W*k/2,yb-H*k-10],W+'cm',{size:13})+S.text([x0+W*k+26,yb-h1*k/2],h1+'cm',{size:13})+S.text([x0+W*k+26,yb-h1*k-(H-h1)*k/2],(H-h1)+'cm',{size:13})+S.text([x0+(w1+W)*k/2,yb-h1*k/2],'台',{size:14,bold:true});
  return {lead:'正面から見ると下の図のような水そうがあります。おく行きはどこも'+b+'cmで、底の右がわに直方体の台がついています。この水そうに毎分'+q+'cm³ずつ水を入れて、深さ'+H+'cmでいっぱいにしました。次の問いに答えなさい。',fig:S.svg(Math.round(x0+W*k+70),Math.round(yb+26),s,'水そうを正面から見た図'),
   parts:[{q:'水の深さが'+h1+'cm（台の高さ）になるのは、入れ始めてから何分後ですか。',ans:t1,unit:'分後',hints:['台の高さまでは、水が入るのは台のない部分（横'+w1+'cm）だけ。'],steps:['台の高さまでの水の量：'+w1+'×'+b+'×'+h1+'＝'+V1,V1+'÷'+q+'＝'+t1+'分後']},
    {q:'深さ'+h1+'cmから'+H+'cmまで水を入れるのに、何分かかりますか。',ans:t2,unit:'分',steps:['台より上は横'+W+'cm全体に水が入る',W+'×'+b+'×'+(H-h1)+'＝'+V2,V2+'÷'+q+'＝'+t2+'分']},
    {q:'深さが'+h1+'cmになるまでと、そのあとでは、1分間に上がる水の深さは何cmちがいますか。',ans:Math.abs(h1/t1-(H-h1)/t2),unit:'cm',steps:['はじめ：'+h1+'÷'+t1+'＝'+fmt(h1/t1)+'cm','あと：'+(H-h1)+'÷'+t2+'＝'+fmt((H-h1)/t2)+'cm','ちがい：'+fmt(Math.abs(h1/t1-(H-h1)/t2))+'cm']}]}})}}
];
/* ADD8：8レベルにそろえるために追加 */
steps.splice(6,0,{name:'2つの水そうで水をうつす',lv:'y1',desc:'水の合計は変わらない。深さを同じにするなら、合計の水÷底面積の合計。',
 gen:function(){return search(function(){var SA=100*ri(2,9),SB=100*ri(2,9),hA=ri(12,40),hB=ri(1,hA-6);var V=SA*hA+SB*hB,H=V/(SA+SB);if(Math.abs(H*10-Math.round(H*10))>1e-9)return null;var mv=Math.round(SA*(hA-H)*1000)/1000;if(Math.abs(mv-Math.round(mv))>1e-9)return null;
  var k=3.2,s='',x=20,hmax=46;[[SA,hA,'A'],[SB,hB,'B']].forEach(function(t){var w=Math.sqrt(t[0])*4.2,y0=20,Hh=hmax*k;s+='<rect x="'+x+'" y="'+(y0+Hh-t[1]*k)+'" width="'+w+'" height="'+(t[1]*k)+'" fill="'+WATER+'"/>'+S.pline([[x,y0],[x,y0+Hh],[x+w,y0+Hh],[x+w,y0]],{w:2.2})+S.text([x+w/2,y0+Hh+16],'水そう'+t[2]+'（底面積'+t[0]+'cm²）',{size:12})+S.text([x+w+6,y0+Hh-t[1]*k],t[1]+'cm',{size:12,a:'start'});x+=w+110});
  return {lead:'底面積が'+SA+'cm²の水そうAには深さ'+hA+'cm、底面積が'+SB+'cm²の水そうBには深さ'+hB+'cmまで水が入っています。AからBへ水をうつして、2つの水そうの水の深さを同じにします。どちらの水そうも十分な深さがあります。次の問いに答えなさい。',fig:S.svg(x-60,hmax*k+46,s,'2つの水そう'),
   parts:[{q:'2つの水そうの水の体積の合計は何cm³ですか。',ans:V,unit:'cm³',steps:[SA+'×'+hA+'＋'+SB+'×'+hB+'＝'+V]},
    {q:'水の深さは何cmになりますか。',ans:H,unit:'cm',hints:['2つの水そうを横にくっつけた、底面積'+(SA+SB)+'cm²の1つの水そうと考えよう。'],steps:[V+'÷（'+SA+'＋'+SB+'）＝'+fmt(H)+'cm']},
    {q:'AからBへうつした水は何cm³ですか。',ans:mv,unit:'cm³',steps:['Aの深さが'+hA+'cmから'+fmt(H)+'cmにへる',SA+'×（'+hA+'−'+fmt(H)+'）＝'+fmt(mv)]}]}})}});
DH.boot({id:'suiso',icon:'🚰',title:'水そうとグラフ',lead:'容積のウォームアップから、段差のある水そうまで8レベル。',steps:steps});
})();
