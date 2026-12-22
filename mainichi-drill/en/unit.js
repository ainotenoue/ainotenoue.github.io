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
 gen:function(){if(Math.random()<1/3){var r0=pick([4,6,8,10,12]),R=95,c=[160,115],P=function(k){var t=(-90+45*k)*Math.PI/180;return [c[0]+R*Math.cos(t),c[1]+R*Math.sin(t)]};
   var A=P(0),B=P(2),s8=S.circle(c,R,{w:2})+'<path d="M'+A[0]+' '+A[1]+' A'+R+' '+R+' 0 0 1 '+B[0]+' '+B[1]+' Z" fill="#d9d9d9" stroke="#222" stroke-width="2"/>'+S.line(c,A,{dash:'5 4',w:1.4})+S.line(c,B,{dash:'5 4',w:1.4});
   for(var k=0;k<8;k++)s8+=S.dot(P(k),3.5);s8+=S.dot(c)+S.text([c[0]-12,c[1]+14],'O',{size:14,bold:true})+S.text([(c[0]+A[0])/2-14,(c[1]+A[1])/2],r0+'cm',{size:13,a:'end'})+S.text([A[0],A[1]-10],'A',{size:14,bold:true})+S.text([B[0]+12,B[1]],'B',{size:14,bold:true});
   var sec=r0*r0*3.14/4,tri=r0*r0/2,seg=Math.round((sec-tri)*100)/100;
   return {lead:'下の図のように、点Oを中心とする半径'+r0+'cmの円の周を8等分する点をとり、点Aと点Bを直線で結びました。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(320,240,s8),
    parts:[{q:'角AOBは何度ですか。',ans:90,unit:'度',steps:['1つ分は 360÷8＝45度','A から B までは2つ分 → 45×2＝90度']},
     {q:'三角形AOBの面積は何cm²ですか。',ans:tri,unit:'cm²',hints:['角AOBが直角なので、OAを底辺、OBを高さと考えられる。'],steps:[r0+'×'+r0+'÷2＝'+tri]},
     {q:'色のついた部分（弓形）の面積は何cm²ですか。',ans:seg,unit:'cm²',hints:['おうぎ形OABから、三角形AOBをひく。'],steps:['おうぎ形：'+r0+'×'+r0+'×3.14÷4＝'+fmt(sec),fmt(sec)+'−'+tri+'＝'+fmt(seg)]}]}}
  if(Math.random()<.5){var s0=pick([4,6,8,10,12]);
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

/* ADD8：8レベルにそろえるために追加 */
steps.push(
{name:'葉っぱ形（正方形と2つのおうぎ形）',lv:'y1',desc:'葉っぱ形＝おうぎ形2つ−正方形。面積は「1辺×1辺×0.57」になる。',
 gen:function(){var s0=DH.pick([4,6,8,10,12,20]),S=DH.S,k=200/s0,x0=60,y0=20,L=s0*k,A=[x0,y0],B=[x0,y0+L],C=[x0+L,y0+L],D=[x0+L,y0];
  var sv='<path d="M'+A[0]+' '+A[1]+' A'+L+' '+L+' 0 0 1 '+C[0]+' '+C[1]+' A'+L+' '+L+' 0 0 1 '+A[0]+' '+A[1]+' Z" fill="#d9d9d9" stroke="#222" stroke-width="2"/>'+S.poly([A,B,C,D])+
   S.text([A[0]-12,A[1]-8],'A',{size:15,bold:true})+S.text([B[0]-12,B[1]+10],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+10],'C',{size:15,bold:true})+S.text([D[0]+12,D[1]-8],'D',{size:15,bold:true})+S.text([(B[0]+C[0])/2,B[1]+18],s0+'cm',{size:13});
  var q=s0*s0*3.14/4,ar=Math.round(s0*s0*57)/100,per=Math.round(s0*314)/100;
  return {lead:'下の図は、1辺'+s0+'cmの正方形ABCDの中に、点Bと点Dをそれぞれ中心とする半径'+s0+'cmのおうぎ形をかいたものです。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(320,Math.round(y0+L+34),sv),
   parts:[{q:'おうぎ形1つの面積は何cm²ですか。',ans:q,unit:'cm²',steps:[s0+'×'+s0+'×3.14÷4＝'+DH.fmt(q)]},
    {q:'色のついた部分（葉っぱ形）の面積は何cm²ですか。',ans:ar,unit:'cm²',hints:['おうぎ形2つを重ねると、葉っぱ形の部分だけ2回数えている。そこから正方形をひく。'],steps:['おうぎ形2つ−正方形',DH.fmt(q)+'×2−'+(s0*s0)+'＝'+DH.fmt(ar)]},
    {q:'色のついた部分のまわりの長さは何cmですか。',ans:per,unit:'cm',steps:['おうぎ形の弧2本分',s0+'×2×3.14÷4×2＝'+DH.fmt(per)]}]}}},
{name:'3つの半円の図形',lv:'y1',desc:'山手学院2024年度の形。小さい半円の弧の和は、大きい半円の弧と同じ長さ。',
 gen:function(){return DH.search(function(){var a=DH.ri(2,12)*2,b=DH.ri(2,12)*2;if(a===b||a+b>36)return null;var S=DH.S,k=300/(a+b),x0=30,y0=20+(a+b)*k/2,A=[x0,y0],C=[x0+a*k,y0],B=[x0+(a+b)*k,y0],R=(a+b)*k/2;
  var sv='<path d="M'+A[0]+' '+A[1]+' A'+R+' '+R+' 0 0 1 '+B[0]+' '+B[1]+' A'+(b*k/2)+' '+(b*k/2)+' 0 0 0 '+C[0]+' '+C[1]+' A'+(a*k/2)+' '+(a*k/2)+' 0 0 0 '+A[0]+' '+A[1]+' Z" fill="#d9d9d9" stroke="#222" stroke-width="2"/>'+
   S.line(A,B,{w:1.2,dash:'5 4',c:'#555'})+S.text([A[0]-10,A[1]+12],'A',{size:15,bold:true})+S.text([C[0],C[1]+14],'C',{size:15,bold:true})+S.text([B[0]+10,B[1]+12],'B',{size:15,bold:true})+
   S.text([(A[0]+C[0])/2,y0+16],a+'cm',{size:13})+S.text([(C[0]+B[0])/2,y0+16],b+'cm',{size:13});
  var per=Math.round((a+b)*314)/100,ar=Math.round(a*b*314/4)/100;
  return {lead:'下の図は、ABを直径とする半円から、ACとCBをそれぞれ直径とする2つの半円を切り取った図形です。AC＝'+a+'cm、CB＝'+b+'cmです。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(360,Math.round(y0+34),sv),
   parts:[{q:'色のついた部分のまわりの長さは何cmですか。',ans:per,unit:'cm',hints:['3つの弧の長さをたす。（'+(a+b)+'＋'+a+'＋'+b+'）×3.14÷2 のように3.14をまとめよう。'],steps:['（'+(a+b)+'＋'+a+'＋'+b+'）×3.14÷2','＝'+(a+b)+'×3.14＝'+DH.fmt(per)]},
    {q:'色のついた部分の面積は何cm²ですか。',ans:ar,unit:'cm²',hints:['大きい半円−小さい半円2つ。半径は '+((a+b)/2)+'cm、'+(a/2)+'cm、'+(b/2)+'cm。'],steps:['（'+((a+b)/2)+'×'+((a+b)/2)+'−'+(a/2)+'×'+(a/2)+'−'+(b/2)+'×'+(b/2)+'）×3.14÷2','＝'+(((a+b)*(a+b)-a*a-b*b)/8)+'×3.14＝'+DH.fmt(ar)]}]}})}},
{name:'正方形のまわりを円が転がる',lv:'y1',desc:'円の中心は、まっすぐな部分と、かどの4分の1円をつないで進む。かど4つで円1つ分。',
 gen:function(){var s0=DH.pick([6,8,10,12,15,20]),r=DH.pick([1,2,3]),S=DH.S,k=Math.min(190/(s0+4*r),12),x0=40+2*r*k,y0=20+2*r*k,L=s0*k,R=r*k;
  var sv='<rect x="'+(x0-2*R)+'" y="'+(y0-2*R)+'" width="'+(L+4*R)+'" height="'+(L+4*R)+'" rx="'+(2*R)+'" fill="#eef3ff" stroke="#888" stroke-width="1.2"/>'+'<rect x="'+x0+'" y="'+y0+'" width="'+L+'" height="'+L+'" fill="#fff" stroke="#222" stroke-width="2"/>'+
   '<rect x="'+(x0-R)+'" y="'+(y0-R)+'" width="'+(L+2*R)+'" height="'+(L+2*R)+'" rx="'+R+'" fill="none" stroke="#c33" stroke-width="1.4" stroke-dasharray="5 4"/>'+S.circle([x0+L/2,y0-R],R,{w:1.6})+S.circle([x0+L+R,y0+L/2],R,{w:1.6})+
   S.text([x0+L/2,y0+L-12],s0+'cm',{size:13})+S.text([x0+L/2,y0+L/2],'正方形',{size:13});
  var path=Math.round((4*s0+2*r*3.14)*100)/100,area=Math.round((4*s0*2*r+4*r*r*3.14)*100)/100;
  return {lead:'1辺'+s0+'cmの正方形のまわりを、半径'+r+'cmの円が、正方形からはなれないように転がって1周します。円周率は3.14とします。次の問いに答えなさい。',fig:S.svg(Math.round(x0*2+L),Math.round(y0*2+L),sv),note:'赤い点線は円の中心が通ったあと、うすい色の部分は円が通ったところです。',
   parts:[{q:'円の中心が動いた長さは何cmですか。',ans:path,unit:'cm',hints:['まっすぐな部分は正方形の辺と同じ長さ。かどでは半径'+r+'cmの4分の1円をえがく。','かどの4分の1円を4つ合わせると、半径'+r+'cmの円1つ分。'],steps:['まっすぐ：'+s0+'×4＝'+(4*s0),'かど：'+r+'×2×3.14＝'+DH.fmt(2*r*3.14),(4*s0)+'＋'+DH.fmt(2*r*3.14)+'＝'+DH.fmt(path)]},
    {q:'円が通ったところの面積は何cm²ですか。',ans:area,unit:'cm²',hints:['辺にそった長方形4つ（たて'+s0+'cm、横'+(2*r)+'cm）と、かどの4分の1円4つ（半径'+(2*r)+'cm）。'],steps:['長方形：'+s0+'×'+(2*r)+'×4＝'+(8*s0*r),'かど：'+(2*r)+'×'+(2*r)+'×3.14＝'+DH.fmt(4*r*r*3.14),(8*s0*r)+'＋'+DH.fmt(4*r*r*3.14)+'＝'+DH.fmt(area)]}]}}});
DH.boot({id:'en',icon:'⭕',title:'円とおうぎ形',lead:'3.14の計算に強くなる8レベル。',steps:steps});
})();
