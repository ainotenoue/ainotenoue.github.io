(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,fit=DH.fit,fmt=DH.fmt;
var R=Math.PI/180;
function mid(A,B){return [(A[0]+B[0])/2,(A[1]+B[1])/2]}
function away(P,C,d){var u=DH.unit(P,C);return [P[0]+u[0]*d,P[1]+u[1]*d]} /* Cから見てPの外側へ */
function lab(P,C,s,d){return S.text(away(P,C,d||14),s,{size:16,bold:true})}

var steps=[
/* 1 三角形の角 */{name:'三角形の角と外角',lv:'k',desc:'三角形の3つの角の和は180°。外角は、となりにない2つの角の和。',
 gen:function(){return search(function(){var a=ri(40,95),b=ri(30,75),c=180-a-b;if(c<30||c>95)return null;
  var Bm=[0,0],Cm=[1,0],ab=Math.sin(c*R)/Math.sin(a*R),Am=[ab*Math.cos(b*R),ab*Math.sin(b*R)],Dm=[1.45,0];
  var f=fit([Am,Bm,Cm,Dm],380,230,30),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm),G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
  var s=S.poly([A,B,C])+S.line(C,D)+lab(A,G,'A')+lab(B,G,'B')+S.text([C[0],C[1]+16],'C',{size:16,bold:true})+
   S.arc(A,B,C,20,a+'°')+S.arc(B,C,A,22,b+'°')+S.arc(C,A,B,18,'x',{bold:true})+S.arc(C,D,A,26,'y',{bold:true});
  return {lead:'下の図の三角形ABCで、辺BCをCのほうへのばしました。次の問いに答えなさい。',fig:S.svg(380,230,s),
   parts:[{q:'角xの大きさは何度ですか。',ans:c,unit:'度',steps:['三角形の3つの角の和は180°','180−'+a+'−'+b+'＝'+c]},
    {q:'角yの大きさは何度ですか。',ans:a+b,unit:'度',steps:['一直線は180° → 180−'+c+'＝'+(a+b),'（外角＝となりにない2つの角の和：'+a+'＋'+b+'＝'+(a+b)+'）']}]}})}},

/* 2 二等辺三角形 */{name:'二等辺三角形の角',lv:'k',desc:'2つの辺が等しい三角形は、底の2つの角も等しい。',
 gen:function(){var a=2*ri(10,50),bb=(180-a)/2;
  var Bm=[0,0],Cm=[1,0],Am=[0.5,0.5*Math.tan(bb*R)],Dm=[1.45,0];
  var f=fit([Am,Bm,Cm,Dm],380,240,30),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm),G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
  var s=S.poly([A,B,C])+S.line(C,D)+S.tick(A,B)+S.tick(A,C)+lab(A,G,'A')+lab(B,G,'B')+S.text([C[0],C[1]+16],'C',{size:16,bold:true})+
   S.arc(A,B,C,20,a+'°')+S.arc(B,C,A,22,'x',{bold:true})+S.arc(C,D,A,24,'y',{bold:true});
  return {lead:'下の図の三角形ABCは、ABとACの長さが等しい二等辺三角形です。辺BCをCのほうへのばしました。次の問いに答えなさい。',fig:S.svg(380,240,s),
   parts:[{q:'角xの大きさは何度ですか。',ans:bb,unit:'度',steps:['二等辺三角形なので、角Bと角Cは等しい','（180−'+a+'）÷2＝'+bb]},
    {q:'角yの大きさは何度ですか。',ans:180-bb,unit:'度',steps:['角Cも'+bb+'°','一直線は180° → 180−'+bb+'＝'+(180-bb)]}]}}},

/* N 平行線 */{name:'平行線と角（くの字）',lv:'k',desc:'平行線に交わる直線の錯角は等しい。補助線をひくと、くの字の角が見える。',
 gen:function(){return search(function(){var a=ri(25,62),b=ri(25,62);var h=150,top=40,P=[110,top],t=0.45*h/Math.sin(a*R),Q=[P[0]+t*Math.cos(a*R),top+0.45*h],s2=0.55*h/Math.sin(b*R),Rr=[Q[0]-s2*Math.cos(b*R),top+h];
  if(Rr[0]<40||Q[0]>330)return null;var W=400,ly=top,my=top+h;
  var s=S.line([20,ly],[W-30,ly])+S.line([20,my],[W-30,my])+S.text([W-16,ly],'ℓ',{size:16,bold:true})+S.text([W-16,my],'m',{size:16,bold:true})+
   S.line([Q[0]-150,Q[1]],[Q[0]+60,Q[1]],{dash:'6 4',w:1.4,c:'#666'})+S.text([Q[0]+72,Q[1]],'n',{size:15,bold:true,c:'#555'})+
   S.line(P,Q,{w:2.2})+S.line(Q,Rr,{w:2.2})+S.text([P[0],P[1]-12],'P',{size:14,bold:true})+S.text([Q[0]+12,Q[1]+12],'Q',{size:14,bold:true})+S.text([Rr[0],Rr[1]+14],'R',{size:14,bold:true})+
   S.arc(P,[W,ly],Q,24,a+'°',{lr:14})+S.arc(Rr,[W,my],Q,26,b+'°',{lr:14})+S.arc(Q,P,[0,Q[1]],26,'ア',{bold:true,lr:12})+S.arc(Q,P,Rr,58,'x',{bold:true,lr:12});
  return {lead:'下の図で、直線ℓとmは平行です。点線nは、点Qを通りℓ、mに平行にひいた直線です。次の問いに答えなさい。',fig:S.svg(W,top+h+30,s),
   parts:[{q:'角アの大きさは何度ですか。',ans:a,unit:'度',hints:['平行線ℓとnに、直線PQが交わっているよ。錯角をさがそう。'],steps:['ℓとnは平行','錯角は等しいので、ア＝'+a+'°']},
    {q:'角xの大きさは何度ですか。',ans:a+b,unit:'度',hints:['xは、アと「nとQRがつくる角」に分かれるよ。','nとmも平行。Rのところの'+b+'°と錯角になる角はどこかな？'],steps:['nとmも平行なので、nとQRがつくる角は'+b+'°（錯角）','x＝ア＋'+b+'＝'+a+'＋'+b+'＝'+(a+b)]}]}})}},

/* 3 正多角形 */{name:'正多角形の角',lv:'k',desc:'正n角形は三角形に分けると、角の和が180×(n−2)。',
 gen:function(){var n=pick([5,6,8,9,10,12]),names={5:'正五角形',6:'正六角形',8:'正八角形',9:'正九角形',10:'正十角形',12:'正十二角形'};
  var pts=[];for(var i=0;i<n;i++){var t=(-90+360*i/n+(n%2?0:180/n))*R;pts.push([Math.cos(t),-Math.sin(t)])}
  var f=fit(pts,300,260,24),P=pts.map(f),k=Math.floor(n/2),sum=180*(n-2),one=sum/n;
  var s=S.poly(P,{fill:'#fafafa'})+S.arc(P[k],P[k-1],P[k+1],20,'x',{bold:true});
  return {lead:'下の図は'+names[n]+'です。次の問いに答えなさい。',fig:S.svg(300,260,s),
   parts:[{q:names[n]+'の角の大きさの和は何度ですか。',ans:sum,unit:'度',hints:['1つの頂点から対角線をひくと、三角形がいくつできるかな？'],steps:['1つの頂点から対角線をひくと、三角形が'+(n-2)+'こできる','180×'+(n-2)+'＝'+sum]},
    {q:'角xの大きさは何度ですか。',ans:one,unit:'度',steps:['正多角形は角がみんな同じ大きさ',sum+'÷'+n+'＝'+fmt(one)]},
    {q:names[n]+'の1つの外角は何度ですか。',ans:360/n,unit:'度',steps:['外角の和はいつも360°','360÷'+n+'＝'+fmt(360/n),'（180−'+fmt(one)+'＝'+fmt(180-one)+' でも求められる）']}]}}},

/* N ブーメラン型 */{name:'ブーメラン型（へこんだ四角形）',lv:'y1',desc:'へこみの角＝先の3つの角の和。三角形を使って説明できる。',
 gen:function(){return search(function(){var a=ri(30,60),b=ri(15,35),c=ri(15,35),x=a+b+c;if(x>140)return null;var rest=180-a-b-c,d1=Math.round(rest/2)+ri(-6,6),d2=rest-d1;if(d1<12||d2<12)return null;
  var be=b+d1,ga=c+d2;
  var Bm=[0,0],Cm=[1,0],tA=Math.sin(ga*R)/Math.sin((be+ga)*R),Am=[tA*Math.cos(be*R),tA*Math.sin(be*R)],tD=Math.sin(d2*R)/Math.sin((d1+d2)*R),Dm=[tD*Math.cos(d1*R),tD*Math.sin(d1*R)];
  var f=fit([Am,Bm,Cm],380,260,32),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm);
  var s=S.poly([A,B,D,C],{fill:'#f2f2f2'})+S.line(B,C,{dash:'6 4',w:1.4,c:'#666'})+
   S.text([A[0],A[1]-14],'A',{size:15,bold:true})+S.text([B[0]-14,B[1]+6],'B',{size:15,bold:true})+S.text([C[0]+14,C[1]+6],'C',{size:15,bold:true})+S.text([D[0],D[1]-16],'D',{size:15,bold:true})+
   S.arc(A,B,C,24,a+'°',{lr:14})+S.arc(B,A,D,40,b+'°',{lr:14})+S.arc(C,A,D,40,c+'°',{lr:14})+S.arc(D,B,C,18,'x',{bold:true,lr:12});
  return {lead:'下の図のような、へこんだ四角形ABDCがあります。点線BCは考えるために引いた補助線です。次の問いに答えなさい。',fig:S.svg(380,260,s),
   parts:[{q:'三角形ABCで、角ABCと角ACBの和は何度ですか。',ans:180-a,unit:'度',steps:['三角形ABCの3つの角の和は180°','180−'+a+'＝'+(180-a)]},
    {q:'角DBCと角DCBの和は何度ですか。',ans:rest,unit:'度',hints:['角ABCは、'+b+'°と角DBCに分かれているよ。'],steps:['（角ABC＋角ACB）から'+b+'°と'+c+'°を引く',(180-a)+'−'+b+'−'+c+'＝'+rest]},
    {q:'角xの大きさは何度ですか。',ans:x,unit:'度',hints:['三角形DBCの3つの角の和も180°。'],steps:['三角形DBCで 180−'+rest+'＝'+x,'（へこみの角＝先の3つの角の和：'+a+'＋'+b+'＋'+c+'＝'+x+'）']}]}})}},

/* N 星形 */{name:'星形（一筆書きの角）',lv:'y1',desc:'星の先の5つの角の和は180°。外角を1つの三角形に集めて考える。',
 gen:function(){return search(function(){var P=[];for(var i=0;i<5;i++){var t=(90+72*i+ri(-9,9))*R,r=0.82+Math.random()*0.3;P.push([r*Math.cos(t),r*Math.sin(t)])}
  var tip=[];for(var i=0;i<5;i++){var A=P[(i+2)%5],B=P[(i+3)%5],v1=[A[0]-P[i][0],A[1]-P[i][1]],v2=[B[0]-P[i][0],B[1]-P[i][1]];tip.push(Math.round(Math.acos((v1[0]*v2[0]+v1[1]*v2[1])/Math.hypot(v1[0],v1[1])/Math.hypot(v2[0],v2[1]))/R))}
  var k=ri(0,4),g=0;for(var i=0;i<5;i++)if(i!==k){if(tip[i]<20)return null;g+=tip[i]}var x=180-g;if(x<20||x>60)return null;
  var f=fit(P,320,280,34),Q=P.map(f),path=[0,2,4,1,3,0].map(function(i){return Q[i]});
  var s=S.pline(path,{w:2.2});
  for(var i=0;i<5;i++){var A=Q[(i+2)%5],B=Q[(i+3)%5],u1=DH.unit(A,Q[i]),u2=DH.unit(B,Q[i]),bi=DH.unit([Q[i][0]+u1[0]+u2[0],Q[i][1]+u1[1]+u2[1]],Q[i]);
   s+=S.arc(Q[i],A,B,16,'');s+=S.text([Q[i][0]-bi[0]*20,Q[i][1]-bi[1]*20],i===k?'x':tip[i]+'°',{size:i===k?16:14,bold:i===k})}
  return {lead:'下の図は、一筆書きでかいた星形です。図の角の大きさは正確とはかぎりません。次の問いに答えなさい。',fig:S.svg(320,280,s),
   parts:[{q:'星形の先にある5つの角の大きさの和は何度ですか。',ans:180,unit:'度',hints:['三角形の外角は、となりにない2つの内角の和だったね。','星の先の角を、外角を使って1つの三角形の中に集めてみよう。'],steps:['星の先の2つの角の和は、それと向かい合う三角形の外角に集められる','それをくり返すと、5つの角が1つの三角形の3つの角に集まる','だから5つの角の和は180°']},
    {q:'角xの大きさは何度ですか。',ans:x,unit:'度',steps:['5つの角の和は180°','180−（'+tip.filter(function(_,i){return i!==k}).join('＋')+'）＝'+x]}]}})}},

/* 4 正方形と正三角形 */{name:'正方形と正三角形',lv:'y1',desc:'同じ長さの辺を見つけると、二等辺三角形がかくれている。',
 gen:function(){var out=Math.random()<.5;var Am=[0,1],Bm=[0,0],Cm=[1,0],Dm=[1,1],h=Math.sqrt(3)/2,Em=out?[.5,-h]:[.5,h];
  var f=fit([Am,Bm,Cm,Dm,Em],320,out?320:250,30),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm),E=f(Em),G=f([.5,out?.2:.5]);
  var s=S.poly([A,B,C,D])+S.poly([B,C,E])+S.line(A,E)+S.line(D,E)+
   S.text([A[0]-12,A[1]-10],'A',{size:16,bold:true})+S.text([D[0]+12,D[1]-10],'D',{size:16,bold:true})+
   S.text([B[0]-14,B[1]+(out?-10:12)],'B',{size:16,bold:true})+S.text([C[0]+14,C[1]+(out?-10:12)],'C',{size:16,bold:true})+
   S.text([E[0],E[1]+(out?16:-16)],'E',{size:16,bold:true})+S.arc(E,A,D,out?30:18,'x',{bold:true,lr:out?14:12});
  if(!out)return {lead:'下の図のように、正方形ABCDの内側に、辺BCを1辺とする正三角形EBCをかきました。次の問いに答えなさい。',fig:S.svg(320,250,s),
   parts:[{q:'角ABEの大きさは何度ですか。',ans:30,unit:'度',steps:['角ABCは90°、角EBCは60°','90−60＝30']},
    {q:'角BAEの大きさは何度ですか。',ans:75,unit:'度',hints:['ABとBEの長さをくらべてみよう。どちらも正方形の1辺と同じ長さ。'],steps:['AB＝BC＝BE なので、三角形ABEは二等辺三角形','（180−30）÷2＝75']},
    {q:'角xの大きさは何度ですか。',ans:150,unit:'度',hints:['角EADは 90−75。三角形AEDも二等辺三角形だよ（AE＝DE）。'],steps:['角EAD＝90−75＝15°、同じように角EDA＝15°','三角形AEDで 180−15−15＝150']}]};
  return {lead:'下の図のように、正方形ABCDの外側に、辺BCを1辺とする正三角形EBCをかきました。次の問いに答えなさい。',fig:S.svg(320,320,s),
   parts:[{q:'角ABEの大きさは何度ですか。',ans:150,unit:'度',steps:['角ABCは90°、角CBEは60°','90＋60＝150']},
    {q:'角AEBの大きさは何度ですか。',ans:15,unit:'度',hints:['ABとBEの長さをくらべてみよう。'],steps:['AB＝BC＝BE なので、三角形ABEは二等辺三角形','（180−150）÷2＝15']},
    {q:'角xの大きさは何度ですか。',ans:30,unit:'度',hints:['同じように角DECも15°。角BECは正三角形の角。'],steps:['角BEC＝60°、角AEB＝角DEC＝15°','60−15−15＝30']}]}}},

/* 5 折り返し */{name:'テープの折り返し',lv:'y1',desc:'折り返した角は、もとの角と同じ大きさ。平行線の錯角も使う。',
 gen:function(){var a=ri(56,74),y=180-2*a,t=a*R,h=80,px=300;
  var P=[px,0],Q=[px+h/Math.tan(t),h],u=[Math.cos(t),Math.sin(t)],X=Q[0]+h*2.7;
  function refl(Rr){var v=[Rr[0]-P[0],Rr[1]-P[1]],d=v[0]*u[0]+v[1]*u[1];return [P[0]+2*d*u[0]-v[0],P[1]+2*d*u[1]-v[1]]}
  var R1=refl([X,0]),R2=refl([X,h]),Sx=px+h*Math.cos(2*t)/Math.sin(2*t),Sp=[Sx,h];
  var all=[[0,0],[0,h],P,Q,R1,R2],xs=all.map(function(p){return p[0]}),ys=all.map(function(p){return p[1]});
  var x0=Math.min.apply(0,xs)-16,y0=Math.min.apply(0,ys)-26,x1=Math.max.apply(0,xs)+26,y1=Math.max.apply(0,ys)+16;
  var W=x1-x0,H=y1-y0,sh=function(p){return [p[0]-x0,p[1]-y0]};
  var Pp=sh(P),Qp=sh(Q),L0=sh([0,0]),L1=sh([0,h]),R1p=sh(R1),R2p=sh(R2),Spp=sh(Sp);
  var s=S.poly([L0,Pp,Qp,L1],{fill:'#fff'})+S.poly([Pp,R1p,R2p,Qp],{fill:'#e3e3e3'})+S.line(Pp,Qp,{dash:'6 4',w:1.6})+
   S.text([Pp[0]+4,Pp[1]-14],'P',{size:15,bold:true})+S.text([Qp[0]+12,Qp[1]+6],'Q',{size:15,bold:true})+S.text([Spp[0]-6,Spp[1]+16],'S',{size:15,bold:true})+
   S.arc(Pp,L0,R1p,30,y+'°',{lr:16})+S.arc(Pp,R1p,Qp,46,'ア',{bold:true,lr:12})+S.arc(Spp,L1,Pp,22,'イ',{bold:true,lr:12});
  return {lead:'はばが一定の長方形のテープを、下の図のように直線PQで折り返しました。色のついた部分は折り返したところで、点Sは、折り返したテープのへりと、もとのテープの下のへりが交わる点です。次の問いに答えなさい。',fig:S.svg(Math.round(W),Math.round(H),s),
   parts:[{q:'角アの大きさは何度ですか。',ans:a,unit:'度',hints:['折り返す前の角と、折り返したあとの角は同じ大きさ。','Pのところの一直線（180°）は、'+y+'°と、アと、折り返す前のもう1つのアでできているよ。'],
     steps:['折り返した角は、もとの角と同じ大きさ（アが2つ）','Pのところの一直線は180°','（180−'+y+'）÷2＝'+a]},
    {q:'角イの大きさは何度ですか。',ans:180-y,unit:'度',hints:['テープの上と下のへりは平行。直線PSが2本の平行線と交わっているよ。','Sのところで、イのとなりの角は'+y+'°と同じ大きさ（錯角）。'],
     steps:['テープの上と下のへりは平行','錯角は等しいので、Sで直線PSと下のへりがつくる角のうち、Qがわの角は'+y+'°','一直線は180° → 180−'+y+'＝'+(180-y)]}]}}}
];

DH.boot({id:'kakudo',icon:'📐',title:'平面図形（角度）',lead:'三角形の角から、ブーメラン型・星形・折り返しまで8ステップ。',steps:steps});
})();
