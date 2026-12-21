(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,fmt=DH.fmt,S=DH.S,SD=DH.SOLID;
function mid(a,b){return [(a[0]+b[0])/2,(a[1]+b[1])/2]}
function lab(p,t,dx,dy,a){return S.text([p[0]+(dx||0),p[1]+(dy||0)],t,{size:13,a:a||'middle'})}

var steps=[
/* 1 */{name:'直方体と立方体',lv:'w',desc:'立体のウォームアップ。体積＝たて×横×高さ、表面積は6つの面の和。',
 gen:function(){return search(function(){var a=ri(3,12),b=ri(2,10),c=ri(2,10),s0=ri(2,9);if(a===b&&b===c)return null;
  var D=SD.prism([[0,0],[a,0],[a,c],[0,c]],b),f=D.f,s=D.svg+lab(mid(f([0,0,0]),f([a,0,0])),a+'cm',0,16)+lab(mid(f([a,0,0]),f([a,0,b])),b+'cm',22,10)+lab(mid(f([0,0,0]),f([0,c,0])),c+'cm',-8,0,'end');
  return {lead:'下の図のような、横'+a+'cm、おく行き'+b+'cm、高さ'+c+'cmの直方体があります。次の問いに答えなさい。',fig:S.svg(D.W+20,D.H,s),
   parts:[{q:'この直方体の体積は何cm³ですか。',ans:a*b*c,unit:'cm³',steps:[a+'×'+b+'×'+c+'＝'+(a*b*c)]},
    {q:'この直方体の表面積は何cm²ですか。',ans:2*(a*b+b*c+c*a),unit:'cm²',hints:['同じ形の面が2つずつ、3組あるよ。'],steps:['（'+a+'×'+b+'＋'+b+'×'+c+'＋'+c+'×'+a+'）×2','＝（'+(a*b)+'＋'+(b*c)+'＋'+(c*a)+'）×2＝'+(2*(a*b+b*c+c*a))]},
    {q:'1辺'+s0+'cmの立方体の体積は何cm³ですか。',ans:s0*s0*s0,unit:'cm³',steps:[s0+'×'+s0+'×'+s0+'＝'+(s0*s0*s0)]}]}})}},

/* 2 */{name:'角柱の体積',lv:'k',desc:'角柱の体積＝底面積×高さ。まず底面の形を見つける。',
 gen:function(){return search(function(){var p=ri(3,10),q=ri(3,10),h=ri(4,14);if((p*q)%2||q>=2*p)return null;
  /* 底面の直角三角形を下にして、高さhの三角柱（斜めの面が見えないよう q<2p にする） */
  var F=[[0,0,0],[p,0,0],[0,0,q]],T=F.map(function(v){return [v[0],h,v[2]]});
  var all=F.concat(T).map(SD.P3),fr=SD.frame(all,320,230,30),f=function(v){return fr.f(SD.P3(v))};
  var s=S.line(f(F[0]),f(F[1]))+S.line(f(F[1]),f(F[2]),{w:1.2,dash:'5 4',c:'#555'})+S.line(f(F[2]),f(F[0]),{w:1.2,dash:'5 4',c:'#555'})+
   S.poly(T.map(f),{fill:'#eee'})+S.line(f(F[0]),f(T[0]))+S.line(f(F[1]),f(T[1]))+S.line(f(F[2]),f(T[2]),{w:1.2,dash:'5 4',c:'#555'})+
   lab(mid(f(F[0]),f(F[1])),p+'cm',0,16)+lab(mid(f(T[0]),f(T[2])),q+'cm',-14,-6,'end')+lab(mid(f(F[1]),f(T[1])),h+'cm',10,0,'start');
  return {lead:'下の図は、底面が直角をはさむ2辺の長さ'+p+'cmと'+q+'cmの直角三角形で、高さが'+h+'cmの三角柱です。次の問いに答えなさい。',fig:S.svg(fr.W+20,fr.H,s),
   parts:[{q:'底面の直角三角形の面積は何cm²ですか。',ans:p*q/2,unit:'cm²',steps:[p+'×'+q+'÷2＝'+(p*q/2)]},
    {q:'この三角柱の体積は何cm³ですか。',ans:p*q/2*h,unit:'cm³',steps:['底面積×高さ',(p*q/2)+'×'+h+'＝'+(p*q/2*h)]}]}})}},

/* 3 */{name:'横だおしの角柱（台形）',lv:'k',desc:'鎌倉国際R7の形。同じ形が向かい合う面が底面。横だおしでも同じ。',
 gen:function(){return search(function(){var u=ri(2,8),d=ri(u+2,14),t=ri(3,9),L=ri(4,15);if(((u+d)*t)%2)return null;var o=(d-u)/2;
  var D=SD.prism([[0,0],[d,0],[d-o,t],[o,t]],L),f=D.f,s=S.poly([f([0,0,0]),f([d,0,0]),f([d-o,t,0]),f([o,t,0])],{fill:'#eee',w:0})+D.svg+
   lab(mid(f([o,t,0]),f([d-o,t,0])),u+'cm',0,-10)+lab(mid(f([0,0,0]),f([d,0,0])),d+'cm',0,16)+lab(mid(f([d,0,0]),f([d,0,L])),L+'cm',24,8)+
   S.line(f([o,0,0]),f([o,t,0]),{w:1.2,dash:'3 3',c:'#555'})+lab(mid(f([o,0,0]),f([o,t,0])),t+'cm',-6,0,'end');
  return {lead:'下の図は、台形を底面とする四角柱を横にたおしたものです。色のついた面は、上底'+u+'cm、下底'+d+'cm、高さ'+t+'cmの台形で、四角柱の高さ（おく行き）は'+L+'cmです。次の問いに答えなさい。',fig:S.svg(D.W+30,D.H,s),
   parts:[{q:'底面の台形の面積は何cm²ですか。',ans:(u+d)*t/2,unit:'cm²',steps:['（上底＋下底）×高さ÷2','（'+u+'＋'+d+'）×'+t+'÷2＝'+((u+d)*t/2)]},
    {q:'この四角柱の体積は何cm³ですか。',ans:(u+d)*t/2*L,unit:'cm³',hints:['横だおしなので、「高さ」はおく行きの'+L+'cmだよ。'],steps:['底面積×高さ',((u+d)*t/2)+'×'+L+'＝'+((u+d)*t/2*L)]}]}})}},

/* 4 */{name:'五角形の底面（家の形）',lv:'k',desc:'鎌倉国際R8の形。むずかしい底面は、長方形と三角形に分ける。',
 gen:function(){return search(function(){var w=ri(4,12),r=ri(3,8),t=ri(2,6),L=ri(5,15);if((w*t)%2)return null;var A=w*r+w*t/2;
  var D=SD.prism([[0,0],[w,0],[w,r],[w/2,r+t],[0,r]],L),f=D.f,s=S.poly([f([0,0,0]),f([w,0,0]),f([w,r,0]),f([w/2,r+t,0]),f([0,r,0])],{fill:'#eee',w:0})+D.svg+
   S.line(f([0,r,0]),f([w,r,0]),{w:1.2,dash:'3 3',c:'#555'})+lab(mid(f([0,0,0]),f([w,0,0])),w+'cm',0,16)+lab(mid(f([0,0,0]),f([0,r,0])),r+'cm',-8,0,'end')+
   S.line(f([w/2,r,0]),f([w/2,r+t,0]),{w:1.2,dash:'3 3',c:'#555'})+lab(mid(f([w/2,r,0]),f([w/2,r+t,0])),t+'cm',5,4,'start')+lab(mid(f([w,0,0]),f([w,0,L])),L+'cm',24,8);
  return {lead:'下の図は、家のような形の五角形を底面とする五角柱です。五角形は、たて'+r+'cm、横'+w+'cmの長方形の上に、底辺'+w+'cm、高さ'+t+'cmの二等辺三角形をのせた形で、五角柱の高さ（おく行き）は'+L+'cmです。次の問いに答えなさい。',fig:S.svg(D.W+30,D.H,s),
   parts:[{q:'底面の五角形の面積は何cm²ですか。',ans:A,unit:'cm²',hints:['長方形と三角形に分けて、たそう。'],steps:['長方形：'+r+'×'+w+'＝'+(w*r),'三角形：'+w+'×'+t+'÷2＝'+(w*t/2),(w*r)+'＋'+(w*t/2)+'＝'+A]},
    {q:'この五角柱の体積は何cm³ですか。',ans:A*L,unit:'cm³',steps:[A+'×'+L+'＝'+(A*L)]}]}})}},

/* 5 */{name:'円柱の体積',lv:'k',desc:'円柱も「底面積×高さ」。底面は円。',
 gen:function(){var r=ri(2,10),h=ri(3,15),C=SD.cylinder(r,h,{w:280,h:220});
  var s=C.svg+S.line([C.cx,C.bot],[C.cx+C.rx,C.bot],{w:1.4,dash:'4 3'})+'<circle cx="'+C.cx+'" cy="'+C.bot+'" r="3" fill="#222"/>'+lab([C.cx+C.rx/2,C.bot],r+'cm',0,-8)+lab([C.cx+C.rx+8,(C.top+C.bot)/2],h+'cm',0,0,'start');
  return {lead:'下の図は、底面の半径が'+r+'cm、高さが'+h+'cmの円柱です。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(C.W,C.H,s),
   parts:[{q:'底面の円の面積は何cm²ですか。',ans:r*r*3.14,unit:'cm²',steps:[r+'×'+r+'×3.14＝'+fmt(r*r*3.14)]},
    {q:'この円柱の体積は何cm³ですか。',ans:r*r*3.14*h,unit:'cm³',hints:['3.14は最後にかけると計算が楽。'+r+'×'+r+'×'+h+'×3.14'],steps:[r+'×'+r+'×'+h+'×3.14','＝'+(r*r*h)+'×3.14＝'+fmt(r*r*h*3.14)]}]}}},

/* 6 */{name:'円柱の表面積（展開図）',lv:'y1',desc:'側面を開くと長方形。横の長さは底面の円周と同じ。',
 gen:function(){var r=ri(2,8),h=ri(3,12);var cir=2*r*3.14,side=cir*h,bs=r*r*3.14*2;
  var k=Math.min(300/(2*r*3.14),70/r,110/h),W=2*r*3.14*k,R=r*k,x0=30,y0=20+2*R,s='';
  s+=S.poly([[x0,y0],[x0+W,y0],[x0+W,y0+h*k],[x0,y0+h*k]],{fill:'#eee'})+S.circle([x0+W*0.3,y0-R],R)+S.circle([x0+W*0.3,y0+h*k+R],R)+
   lab([x0+W/2,y0+h*k/2],'側面',0,0)+lab([x0+W+8,y0+h*k/2],h+'cm',0,0,'start')+S.line([x0+W*0.3,y0-R],[x0+W*0.3+R,y0-R],{w:1.2,dash:'4 3'})+lab([x0+W*0.3+R/2,y0-R],r+'cm',0,-8)+lab([x0+W/2,y0-6],'ア',0,0);
  return {lead:'下の図は、底面の半径が'+r+'cm、高さが'+h+'cmの円柱の展開図です。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(Math.round(x0+W+60),Math.round(y0+h*k+2*R+20),s),
   parts:[{q:'側面の長方形の横の長さ（図のア）は何cmですか。',ans:cir,unit:'cm',hints:['組み立てると、側面の横の辺は底面の円のまわりにぴったりつくよ。'],steps:['底面の円周と同じ',(2*r)+'×3.14＝'+fmt(cir)]},
    {q:'側面の面積は何cm²ですか。',ans:side,unit:'cm²',steps:[fmt(cir)+'×'+h+'＝'+fmt(side)]},
    {q:'この円柱の表面積は何cm²ですか。',ans:side+bs,unit:'cm²',steps:['底面2つ：'+r+'×'+r+'×3.14×2＝'+fmt(bs),fmt(side)+'＋'+fmt(bs)+'＝'+fmt(side+bs)]}]}}},

/* 7 */{name:'くりぬいた立体',lv:'y2',desc:'体積は引き算。表面積は「へった面」と「ふえた面（穴の内がわ）」の両方を考える。',
 gen:function(){return search(function(){var a=ri(6,14),b=ri(6,14),c=ri(4,12),p=ri(2,Math.min(a,b)-3);var V=a*b*c-p*p*c,SA=2*(a*b+b*c+c*a)-2*p*p+4*p*c;
  var D=SD.prism([[0,0],[a,0],[a,c],[0,c]],b),f=D.f,x1=(a-p)/2,z1=(b-p)/2;
  var hole=[[x1,c,z1],[x1+p,c,z1],[x1+p,c,z1+p],[x1,c,z1+p]].map(f),cid='h'+Math.random().toString(36).slice(2,7);
  /* 穴から見える内がわのかべ（おくのかべと左のかべ）を、穴の形で切りぬいて描く */
  var back=[f([x1,c,z1+p]),f([x1+p,c,z1+p]),f([x1+p,0,z1+p]),f([x1,0,z1+p])],left=[f([x1,c,z1]),f([x1,c,z1+p]),f([x1,0,z1+p]),f([x1,0,z1])];
  var s=D.svg+'<clipPath id="'+cid+'"><polygon points="'+hole.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' ')+'"/></clipPath>'+
   '<g clip-path="url(#'+cid+')">'+S.poly(hole,{fill:'#6f6f6f',w:0})+S.poly(back,{fill:'#d6d6d6',w:1})+S.poly(left,{fill:'#a9a9a9',w:1})+'</g>'+S.poly(hole,{w:2})+
   lab(mid(f([0,0,0]),f([a,0,0])),a+'cm',0,16)+lab(mid(f([a,0,0]),f([a,0,b])),b+'cm',24,8)+lab(mid(f([0,0,0]),f([0,c,0])),c+'cm',-8,0,'end');
  return {lead:'横'+a+'cm、おく行き'+b+'cm、高さ'+c+'cmの直方体から、上の面の真ん中を、1辺'+p+'cmの正方形の形に、下の面までまっすぐくりぬきました。次の問いに答えなさい。',fig:S.svg(D.W+30,D.H,s),
   parts:[{q:'のこった立体の体積は何cm³ですか。',ans:V,unit:'cm³',steps:['直方体：'+a+'×'+b+'×'+c+'＝'+(a*b*c),'くりぬいた部分：'+p+'×'+p+'×'+c+'＝'+(p*p*c),(a*b*c)+'−'+(p*p*c)+'＝'+V]},
    {q:'穴の内がわの面の面積は、全部で何cm²ですか。',ans:4*p*c,unit:'cm²',steps:['たて'+c+'cm、横'+p+'cmの長方形が4つ',p+'×'+c+'×4＝'+(4*p*c)]},
    {q:'のこった立体の表面積は何cm²ですか。',ans:SA,unit:'cm²',hints:['もとの直方体の表面積から、上と下の正方形の穴の分を引いて、穴の内がわの面をたそう。'],steps:['もとの表面積：'+(2*(a*b+b*c+c*a)),'上下の穴の分を引く：'+p+'×'+p+'×2＝'+(2*p*p),'穴の内がわをたす：'+(4*p*c),(2*(a*b+b*c+c*a))+'−'+(2*p*p)+'＋'+(4*p*c)+'＝'+SA]}]}})}}
];
/* ADD8：8レベルにそろえるために追加 */
steps.splice(6,0,{name:'展開図から体積を求める',lv:'y1',desc:'展開図の全体の長さを、どの辺が何本ならんでいるかで分ける。',
 gen:function(){return search(function(){var a=ri(3,12),b=ri(2,10),c=ri(3,12);if(a===b)return null;var X=2*a+2*b,Y=2*b+c;
  var k=Math.min(320/X,220/Y),x0=50,y0=20,s='',R=function(x,y,w,h){s+='<rect x="'+(x0+x*k)+'" y="'+(y0+y*k)+'" width="'+w*k+'" height="'+h*k+'" fill="#fff" stroke="#222" stroke-width="2"/>'};
  R(0,b,a,c);R(a,b,b,c);R(a+b,b,a,c);R(2*a+b,b,b,c);R(0,0,a,b);R(0,b+c,a,b);
  s+=S.text([x0+a*k/2,y0-8],a+'cm',{size:13})+S.text([x0+X*k/2,y0+Y*k+16],'横の長さ全体 '+X+'cm',{size:13})+S.text([x0-8,y0+Y*k/2],Y+'cm',{size:13,a:'end'})+S.line([x0-4,y0],[x0-4,y0+Y*k],{w:1,c:'#888'});
  return {lead:'下の図は、直方体の展開図です。次の問いに答えなさい。',fig:S.svg(x0+X*k+30,y0+Y*k+34,s,'直方体の展開図'),
   parts:[{q:'直方体の、図の'+a+'cmではない底面の辺（おく行き）の長さは何cmですか。',ans:b,unit:'cm',hints:['横'+X+'cmには、'+a+'cmの辺が2本と、もう1つの辺が2本ならんでいる。'],steps:['（'+X+'−'+a+'×2）÷2＝'+b]},
    {q:'直方体の高さは何cmですか。',ans:c,unit:'cm',hints:['たて'+Y+'cmには、'+b+'cmの辺2本と高さ1本がならんでいる。'],steps:[Y+'−'+b+'×2＝'+c]},
    {q:'直方体の体積は何cm³ですか。',ans:a*b*c,unit:'cm³',steps:[a+'×'+b+'×'+c+'＝'+(a*b*c)]}]}})}});
DH.boot({id:'taiseki',icon:'🧊',title:'体積と表面積',lead:'直方体のウォームアップから、くりぬいた立体まで8レベル。',steps:steps});
})();
