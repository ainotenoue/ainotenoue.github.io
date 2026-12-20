(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,fit=DH.fit,fmt=DH.fmt;
var R=Math.PI/180;
function mid(A,B){return [(A[0]+B[0])/2,(A[1]+B[1])/2]}
function away(P,C,d){var u=DH.unit(P,C);return [P[0]+u[0]*d,P[1]+u[1]*d]} /* Cから見てPの外側へ */
function lab(P,C,s,d){return S.text(away(P,C,d||14),s,{size:16,bold:true})}

var steps=[
/* E 半円 */{name:'半円の周の長さと面積',lv:'k',desc:'円周＝直径×3.14。半円のまわりは、曲線と直径を合わせる。',
 gen:function(){var r=ri(2,10),C=[190,160],rr=120,A=[C[0]-rr,C[1]],B=[C[0]+rr,C[1]];
  var s='<path d="M'+A[0]+' '+A[1]+' A'+rr+' '+rr+' 0 0 1 '+B[0]+' '+B[1]+' Z" fill="#e3e3e3" stroke="#222" stroke-width="2"/>'+S.dot(C)+
   S.text([A[0]-12,A[1]+4],'A',{size:15,bold:true})+S.text([B[0]+12,B[1]+4],'B',{size:15,bold:true})+S.text([C[0],C[1]+16],'O',{size:14,bold:true})+S.text([(A[0]+B[0])/2,C[1]+34],(2*r)+'cm',{size:13});
  var arc=r*3.14,per=2*r+arc,ar=r*r*3.14/2;
  return {lead:'下の図は、ABを直径とする半円です。AB＝'+(2*r)+'cmです。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(380,210,s),
   parts:[{q:'曲線部分の長さは何cmですか。',ans:arc,unit:'cm',steps:['円周＝直径×3.14。半円はその半分',(2*r)+'×3.14÷2＝'+DH.fmt(arc)]},
    {q:'半円のまわりの長さは何cmですか。',ans:per,unit:'cm',hints:['まわりは「曲線部分」と「直径AB」でできているよ。'],steps:[DH.fmt(arc)+'＋'+(2*r)+'＝'+DH.fmt(per)]},
    {q:'半円の面積は何cm²ですか。',ans:ar,unit:'cm²',steps:['半径は'+r+'cm',r+'×'+r+'×3.14÷2＝'+DH.fmt(ar)]}]}}},

/* E おうぎ形 */{name:'おうぎ形',lv:'k',desc:'中心角で、円の何分のいくつかを考える。',
 gen:function(){return search(function(){var r=ri(3,12),th=pick([30,45,60,72,90,120,135,144,150]);if((r*th)%9)return null;var O=[150,200],rr=150,t0=-20*R,t1=(-20-th)*R;
  var A=[O[0]+rr*Math.cos(t0),O[1]+rr*Math.sin(t0)],B=[O[0]+rr*Math.cos(t1),O[1]+rr*Math.sin(t1)];
  var s='<path d="M'+O[0]+' '+O[1]+' L'+DH.fmt(A[0])+' '+DH.fmt(A[1])+' A'+rr+' '+rr+' 0 '+(th>180?1:0)+' 0 '+DH.fmt(B[0])+' '+DH.fmt(B[1])+' Z" fill="#e3e3e3" stroke="#222" stroke-width="2"/>'+
   S.arc(O,A,B,22,th+'°',{lr:16})+S.text([(O[0]+A[0])/2+8,(O[1]+A[1])/2+14],r+'cm',{size:13})+S.dot(O);
  var g=DH.gcd(th,360),fr=(th/g)+'/'+(360/g),area=r*r*3.14*th/360,arc=2*r*3.14*th/360;
  var xs=[O[0],A[0],B[0]],ys=[O[1],A[1],B[1]],minx=Math.min.apply(0,xs),maxx=Math.max.apply(0,xs),miny=Math.min.apply(0,ys);
  return {lead:'下の図は、半径'+r+'cm、中心角'+th+'°のおうぎ形です。円周率は3.14とします。次の問いに答えなさい。',fig:'<svg class="fig" viewBox="'+Math.floor(minx-50)+' '+Math.floor(Math.min(miny,O[1]-rr)-20)+' '+Math.ceil(maxx-minx+100)+' '+Math.ceil(O[1]-Math.min(miny,O[1]-rr)+50)+'" role="img" aria-label="問題の図" style="max-width:380px">'+s+'</svg>',
   parts:[{q:'このおうぎ形の面積は何cm²ですか。',ans:area,unit:'cm²',steps:['中心角'+th+'°は、円の '+th+'/360＝'+fr,r+'×'+r+'×3.14×'+fr+'＝'+DH.fmt(area)]},
    {q:'曲線部分（弧）の長さは何cmですか。',ans:arc,unit:'cm',steps:[(2*r)+'×3.14×'+fr+'＝'+DH.fmt(arc)]},
    {q:'このおうぎ形のまわりの長さは何cmですか。',ans:arc+2*r,unit:'cm',hints:['まわりは、弧と半径2本でできているよ。'],steps:[DH.fmt(arc)+'＋'+r+'×2＝'+DH.fmt(arc+2*r)]}]}})}},

/* 7 円・おうぎ形 */{name:'円とおうぎ形の面積',lv:'k',desc:'大きい図形から、いらない部分を引く。3.14は最後にまとめてかける。',
 gen:function(){if(Math.random()<.5){var s0=pick([4,6,8,10,12]);
   var sc=200/s0,ox=60,oy=20,A=[ox,oy],B=[ox,oy+s0*sc],C=[ox+s0*sc,oy+s0*sc],D=[ox+s0*sc,oy],r=s0*sc;
   var sq=s0*s0,qu=s0*s0*3.14/4,ans=sq-qu;
   var s='<rect x="'+ox+'" y="'+oy+'" width="'+r+'" height="'+r+'" fill="#d9d9d9"/>'+'<path d="M'+B[0]+' '+B[1]+' L'+A[0]+' '+A[1]+' A'+r+' '+r+' 0 0 1 '+C[0]+' '+C[1]+' Z" fill="#fff" stroke="#222" stroke-width="2"/>'+S.poly([A,B,C,D])+
    S.text([A[0]-12,A[1]-8],'A',{size:15,bold:true})+S.text([B[0]-12,B[1]+10],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+10],'C',{size:15,bold:true})+S.text([D[0]+12,D[1]-8],'D',{size:15,bold:true})+S.text([(B[0]+C[0])/2,B[1]+18],s0+'cm',{size:13});
   return {lead:'下の図は、1辺'+s0+'cmの正方形ABCDと、点Bを中心とする半径'+s0+'cmのおうぎ形を組み合わせたものです。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(320,Math.round(oy+r+34),s),
    parts:[{q:'正方形ABCDの面積は何cm²ですか。',ans:sq,unit:'cm²',steps:[s0+'×'+s0+'＝'+sq]},
     {q:'おうぎ形の面積は何cm²ですか。',ans:qu,unit:'cm²',steps:['円の4分の1','　'+s0+'×'+s0+'×3.14÷4＝'+fmt(qu)]},
     {q:'色のついた部分の面積は何cm²ですか。',ans:ans,unit:'cm²',steps:[sq+'−'+fmt(qu)+'＝'+fmt(ans)]}]}}
  var r0=pick([3,4,5,6,8,10]),sc2=100/r0,c=[160,125],rr=r0*sc2,pts=[[c[0],c[1]-rr],[c[0]+rr,c[1]],[c[0],c[1]+rr],[c[0]-rr,c[1]]];
  var ci=r0*r0*3.14,sq2=2*r0*2*r0/2,an2=ci-sq2;
  var s2=S.circle(c,rr,{fill:'#d9d9d9'})+S.poly(pts,{fill:'#fff'})+S.line(c,[c[0]+rr,c[1]],{dash:'5 4',w:1.4})+S.dot(c)+S.text([c[0]+rr/2,c[1]-11],r0+'cm',{size:13})+S.text([c[0]-12,c[1]+14],'O',{size:14,bold:true});
  return {lead:'下の図は、点Oを中心とする半径'+r0+'cmの円と、4つの頂点が円周上にある正方形を組み合わせたものです。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(320,250,s2),
   parts:[{q:'円の面積は何cm²ですか。',ans:ci,unit:'cm²',steps:[r0+'×'+r0+'×3.14＝'+fmt(ci)]},
    {q:'正方形の面積は何cm²ですか。',ans:sq2,unit:'cm²',hints:['正方形の対角線は、円の直径と同じ長さ。正方形はひし形のなかま。'],steps:['対角線は直径で'+(2*r0)+'cm','対角線×対角線÷2：'+(2*r0)+'×'+(2*r0)+'÷2＝'+sq2]},
    {q:'色のついた部分の面積は何cm²ですか。',ans:an2,unit:'cm²',steps:[fmt(ci)+'−'+sq2+'＝'+fmt(an2)]}]}}},

/* E トラック形 */{name:'半円と長方形（トラック形）',lv:'y1',desc:'両はしの半円を合わせると1つの円。長さも面積も分けて考える。',
 gen:function(){var r=ri(2,8),L=ri(5,20);
  var sc=Math.min(300/(L+2*r),160/(2*r)),rr=r*sc,ll=L*sc,ox=40+rr,oy=30,x2=ox+ll;
  var s='<path d="M'+ox+' '+oy+' L'+x2+' '+oy+' A'+rr+' '+rr+' 0 0 1 '+x2+' '+(oy+2*rr)+' L'+ox+' '+(oy+2*rr)+' A'+rr+' '+rr+' 0 0 1 '+ox+' '+oy+' Z" fill="#e3e3e3" stroke="#222" stroke-width="2"/>'+
   S.line([ox,oy],[ox,oy+2*rr],{dash:'5 4',w:1.3,c:'#555'})+S.line([x2,oy],[x2,oy+2*rr],{dash:'5 4',w:1.3,c:'#555'})+
   S.text([(ox+x2)/2,oy-12],L+'cm',{size:13})+S.text([x2+rr+22,oy+rr],(2*r)+'cm',{size:13});
  var cv=2*r*3.14,per=cv+2*L,ar=2*r*L+r*r*3.14;
  return {lead:'下の図は、たて'+(2*r)+'cm、横'+L+'cmの長方形の両はしに、半円をつけた図形です。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(Math.round(x2+rr+60),Math.round(oy+2*rr+24),s),
   parts:[{q:'両はしの曲線部分の長さの和は何cmですか。',ans:cv,unit:'cm',hints:['両はしの半円を合わせると、直径'+(2*r)+'cmの円が1つできるよ。'],steps:['2つの半円で直径'+(2*r)+'cmの円1つ分',(2*r)+'×3.14＝'+DH.fmt(cv)]},
    {q:'この図形のまわりの長さは何cmですか。',ans:per,unit:'cm',steps:['まっすぐな部分は'+L+'cmが2本',DH.fmt(cv)+'＋'+L+'×2＝'+DH.fmt(per)]},
    {q:'この図形の面積は何cm²ですか。',ans:ar,unit:'cm²',steps:['長方形：'+(2*r)+'×'+L+'＝'+(2*r*L),'円1つ分：'+r+'×'+r+'×3.14＝'+DH.fmt(r*r*3.14),(2*r*L)+'＋'+DH.fmt(r*r*3.14)+'＝'+DH.fmt(ar)]}]}}},

/* E 3.14まとめ */{name:'3.14をまとめる計算',lv:'y1',desc:'3.14は最後に1回だけかける。計算ミスがへって速くなる。',
 gen:function(){return search(function(){var Rr=ri(5,12),r=ri(2,Rr-2);var band=(Rr*Rr-r*r)*3.14/4,per=2*(Rr-r)+(2*Rr+2*r)*3.14/4;
  var sc=220/Rr,O=[50,250],R1=Rr*sc,r1=r*sc;
  var s='<path d="M'+(O[0]+R1)+' '+O[1]+' A'+R1+' '+R1+' 0 0 0 '+O[0]+' '+(O[1]-R1)+' L'+O[0]+' '+(O[1]-r1)+' A'+r1+' '+r1+' 0 0 1 '+(O[0]+r1)+' '+O[1]+' Z" fill="#e3e3e3" stroke="#222" stroke-width="2"/>'+
   S.line(O,[O[0]+r1,O[1]],{w:2})+S.line(O,[O[0],O[1]-r1],{w:2})+S.right(O,[O[0]+10,O[1]],[O[0],O[1]-10],10)+S.dot(O)+S.text([O[0]-12,O[1]+12],'O',{size:14,bold:true})+
   S.text([O[0]+r1/2,O[1]+16],r+'cm',{size:13})+S.text([O[0]+(r1+R1)/2,O[1]+16],(Rr-r)+'cm',{size:13});
  return {lead:'下の図は、点Oを中心とする半径'+Rr+'cmと半径'+r+'cmの2つの四分円（中心角90°のおうぎ形）を重ねたものです。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(320,290,s),
   parts:[{q:'色のついた部分の面積は何cm²ですか。',ans:band,unit:'cm²',hints:['（大きい四分円）−（小さい四分円）。3.14を2回かけずに、まとめてみよう。',Rr+'×'+Rr+'×3.14÷4 − '+r+'×'+r+'×3.14÷4 ＝（'+(Rr*Rr)+'−'+(r*r)+'）×3.14÷4'],
     steps:['（'+Rr+'×'+Rr+'−'+r+'×'+r+'）×3.14÷4','＝'+(Rr*Rr-r*r)+'×3.14÷4＝'+DH.fmt(band)]},
    {q:'色のついた部分のまわりの長さは何cmですか。',ans:per,unit:'cm',hints:['まわりは「大きい弧」「小さい弧」「まっすぐな線"'+(Rr-r)+'cm"が2本」。','2つの弧も、3.14をまとめて（'+(2*Rr)+'＋'+(2*r)+'）×3.14÷4 で計算できるよ。'],
     steps:['弧の和：（'+(2*Rr)+'＋'+(2*r)+'）×3.14÷4＝'+DH.fmt((2*Rr+2*r)*3.14/4),'まっすぐな部分：'+(Rr-r)+'×2＝'+(2*(Rr-r)),DH.fmt((2*Rr+2*r)*3.14/4)+'＋'+(2*(Rr-r))+'＝'+DH.fmt(per)]}]}})}}
];

DH.boot({id:'en',icon:'⭕',title:'円とおうぎ形',lead:'3.14の計算に強くなる5ステップ。',steps:steps});
})();
