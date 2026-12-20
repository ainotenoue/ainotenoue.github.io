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

/* 3 正多角形 */{name:'正多角形の角',lv:'k',desc:'正n角形は三角形に分けると、角の和が180×(n−2)。',
 gen:function(){var n=pick([5,6,8,9,10,12]),names={5:'正五角形',6:'正六角形',8:'正八角形',9:'正九角形',10:'正十角形',12:'正十二角形'};
  var pts=[];for(var i=0;i<n;i++){var t=(-90+360*i/n+(n%2?0:180/n))*R;pts.push([Math.cos(t),-Math.sin(t)])}
  var f=fit(pts,300,260,24),P=pts.map(f),k=Math.floor(n/2),sum=180*(n-2),one=sum/n;
  var s=S.poly(P,{fill:'#fafafa'})+S.arc(P[k],P[k-1],P[k+1],20,'x',{bold:true});
  return {lead:'下の図は'+names[n]+'です。次の問いに答えなさい。',fig:S.svg(300,260,s),
   parts:[{q:names[n]+'の角の大きさの和は何度ですか。',ans:sum,unit:'度',hints:['1つの頂点から対角線をひくと、三角形がいくつできるかな？'],steps:['1つの頂点から対角線をひくと、三角形が'+(n-2)+'こできる','180×'+(n-2)+'＝'+sum]},
    {q:'角xの大きさは何度ですか。',ans:one,unit:'度',steps:['正多角形は角がみんな同じ大きさ',sum+'÷'+n+'＝'+fmt(one)]},
    {q:names[n]+'の1つの外角は何度ですか。',ans:360/n,unit:'度',steps:['外角の和はいつも360°','360÷'+n+'＝'+fmt(360/n),'（180−'+fmt(one)+'＝'+fmt(180-one)+' でも求められる）']}]}}},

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
     steps:['テープの上と下のへりは平行','錯角は等しいので、Sで直線PSと下のへりがつくる角のうち、Qがわの角は'+y+'°','一直線は180° → 180−'+y+'＝'+(180-y)]}]}}},

/* 6 長方形の中の三角形 */{name:'長方形の中の三角形',lv:'k',desc:'まわりの直角三角形を引いて、まん中の三角形の面積を出す。',
 gen:function(){return search(function(){var W=ri(8,16),H=ri(6,12),e=ri(2,W-2),f=ri(2,H-2);if((e*H)%2||((W-e)*f)%2||(W*(H-f))%2)return null;
  var t1=e*H/2,t2=(W-e)*f/2,t3=W*(H-f)/2,ans=W*H-t1-t2-t3;
  var sc=Math.min(320/W,200/H),ox=40,oy=24,A=[ox,oy],B=[ox,oy+H*sc],C=[ox+W*sc,oy+H*sc],D=[ox+W*sc,oy],E=[ox+e*sc,oy],F=[ox+W*sc,oy+f*sc];
  var s=S.poly([B,E,F],{fill:'#e6e6e6'})+S.poly([A,B,C,D])+S.poly([B,E,F])+
   S.text([A[0]-12,A[1]-8],'A',{size:15,bold:true})+S.text([B[0]-12,B[1]+10],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+10],'C',{size:15,bold:true})+S.text([D[0]+12,D[1]-8],'D',{size:15,bold:true})+
   S.text([E[0],E[1]-12],'E',{size:15,bold:true})+S.text([F[0]+13,F[1]],'F',{size:15,bold:true})+
   S.text([(A[0]+E[0])/2,A[1]-12],e+'cm',{size:13})+S.text([(E[0]+D[0])/2,A[1]-12],(W-e)+'cm',{size:13})+
   S.text([D[0]+30,(D[1]+F[1])/2],f+'cm',{size:13})+S.text([D[0]+30,(F[1]+C[1])/2],(H-f)+'cm',{size:13})+S.text([(B[0]+C[0])/2,B[1]+16],W+'cm',{size:13});
  return {lead:'下の図のような長方形ABCDがあります。点Eは辺AD上、点Fは辺DC上の点です。次の問いに答えなさい。',fig:S.svg(420,Math.round(oy+H*sc+30),s),
   parts:[{q:'三角形ABEの面積は何cm²ですか。',ans:t1,unit:'cm²',steps:['AB＝'+H+'cm（長方形のたて）','三角形ABE：'+e+'×'+H+'÷2＝'+fmt(t1)]},
    {q:'三角形EDFと三角形BCFの面積の和は何cm²ですか。',ans:t2+t3,unit:'cm²',steps:['三角形EDF：'+(W-e)+'×'+f+'÷2＝'+fmt(t2),'三角形BCF：'+W+'×'+(H-f)+'÷2＝'+fmt(t3),fmt(t2)+'＋'+fmt(t3)+'＝'+fmt(t2+t3)]},
    {q:'色のついた三角形BEFの面積は何cm²ですか。',ans:ans,unit:'cm²',hints:['長方形全体から、まわりの3つの直角三角形を引こう。'],steps:['長方形：'+W+'×'+H+'＝'+(W*H),(W*H)+'−'+fmt(t1)+'−'+fmt(t2+t3)+'＝'+fmt(ans)]}]}})}},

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

/* 8 中点と面積 */{name:'中点と面積',lv:'y1',desc:'中点は辺のまん中。まわりの三角形を引いて求める。',
 gen:function(){var s0=pick([4,8,12,16,20]);
  var sc=200/s0,ox=60,oy=24,A=[ox,oy],B=[ox,oy+s0*sc],C=[ox+s0*sc,oy+s0*sc],D=[ox+s0*sc,oy],M=mid(A,B),N=mid(B,C);
  var t1=s0*(s0/2)/2,t2=(s0/2)*(s0/2)/2,ans=s0*s0-2*t1-t2;
  var s=S.poly([D,M,N],{fill:'#e6e6e6'})+S.poly([A,B,C,D])+S.poly([D,M,N])+S.tick(A,M)+S.tick(M,B)+S.tick(B,N,2)+S.tick(N,C,2)+
   S.text([A[0]-12,A[1]-8],'A',{size:15,bold:true})+S.text([B[0]-12,B[1]+10],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+10],'C',{size:15,bold:true})+S.text([D[0]+12,D[1]-8],'D',{size:15,bold:true})+
   S.text([M[0]-16,M[1]],'M',{size:15,bold:true})+S.text([N[0],N[1]+16],'N',{size:15,bold:true});
  return {lead:'下の図は、1辺'+s0+'cmの正方形ABCDです。点Mは辺ABの、点Nは辺BCのまん中の点（中点）です。次の問いに答えなさい。',fig:S.svg(330,Math.round(oy+s0*sc+34),s),
   parts:[{q:'三角形AMDの面積は何cm²ですか。',ans:t1,unit:'cm²',steps:['AM＝'+s0+'÷2＝'+(s0/2)+'cm','AD×AM÷2：'+s0+'×'+(s0/2)+'÷2＝'+t1]},
    {q:'三角形MBNの面積は何cm²ですか。',ans:t2,unit:'cm²',steps:['MB＝BN＝'+(s0/2)+'cm',(s0/2)+'×'+(s0/2)+'÷2＝'+t2]},
    {q:'色のついた三角形DMNの面積は何cm²ですか。',ans:ans,unit:'cm²',hints:['三角形NCDは三角形AMDと同じ形・同じ大きさだよ。'],steps:['三角形NCDも'+t1+'cm²','正方形'+(s0*s0)+'−'+t1+'−'+t2+'−'+t1+'＝'+ans]}]}}},

/* 9 辺の比と面積比 */{name:'辺の比と面積の比',lv:'y2',desc:'高さが同じ三角形は、面積の比＝底辺の比。2回使えば山手学院の大問レベル。',
 gen:function(){return search(function(){var m=ri(1,4),n=ri(1,4),p=ri(1,4),q=ri(1,4);if(DH.gcd(m,n)>1||DH.gcd(p,q)>1)return null;var u=(m+n)*(p+q),Sx=u*ri(2,6);if(Sx>240||Sx<24)return null;
  var adc=Sx*m/(m+n),ade=adc*p/(p+q),rest=Sx-ade;
  var Am=[.35,1],Bm=[0,0],Cm=[1.25,0],Dm=[Am[0]+(Bm[0]-Am[0])*m/(m+n),Am[1]+(Bm[1]-Am[1])*m/(m+n)],Em=[Am[0]+(Cm[0]-Am[0])*p/(p+q),Am[1]+(Cm[1]-Am[1])*p/(p+q)];
  var f=fit([Am,Bm,Cm],360,240,34),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm),E=f(Em),G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
  var s=S.poly([A,D,E],{fill:'#e6e6e6'})+S.poly([A,B,C])+S.line(D,E)+S.line(D,C,{dash:'5 4',w:1.4})+
   lab(A,G,'A')+lab(B,G,'B')+lab(C,G,'C')+S.text(away(D,G,14),'D',{size:15,bold:true})+S.text(away(E,G,14),'E',{size:15,bold:true});
  return {lead:'下の図の三角形ABCの面積は'+Sx+'cm²です。点Dは辺AB上の点で AD：DB＝'+m+'：'+n+'、点Eは辺AC上の点で AE：EC＝'+p+'：'+q+' です。次の問いに答えなさい。',fig:S.svg(360,240,s),
   note:'（点線DCは考えるときの補助線です）',
   parts:[{q:'三角形ADCの面積は何cm²ですか。',ans:adc,unit:'cm²',hints:['三角形ADCと三角形DBCは、高さが同じ（頂点Cから辺ABまで）。','面積の比は 底辺の比 AD：DB＝'+m+'：'+n+' と同じだよ。'],
     steps:['三角形ADCと三角形DBCは高さが同じ','面積の比＝AD：DB＝'+m+'：'+n,Sx+'×'+m+'/'+(m+n)+'＝'+fmt(adc)]},
    {q:'色のついた三角形ADEの面積は何cm²ですか。',ans:ade,unit:'cm²',hints:['こんどは三角形ADCを、辺AC上の点Eで2つに分けて考えよう。'],
     steps:['三角形ADEと三角形DECは高さが同じ（頂点Dから辺ACまで）','面積の比＝AE：EC＝'+p+'：'+q,fmt(adc)+'×'+p+'/'+(p+q)+'＝'+fmt(ade)]},
    {q:'四角形DBCEの面積は何cm²ですか。',ans:rest,unit:'cm²',steps:[Sx+'−'+fmt(ade)+'＝'+fmt(rest)]}]}})}}
];

DH.boot({id:'zukei',icon:'📐',title:'平面図形',lead:'角度から面積の比まで9ステップ。図にわかったことを書きこみながら進もう。',steps:steps});
})();
