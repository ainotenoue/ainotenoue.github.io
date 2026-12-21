(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,fit=DH.fit,fmt=DH.fmt;
var R=Math.PI/180;
function mid(A,B){return [(A[0]+B[0])/2,(A[1]+B[1])/2]}
function away(P,C,d){var u=DH.unit(P,C);return [P[0]+u[0]*d,P[1]+u[1]*d]} /* Cから見てPの外側へ */
function lab(P,C,s,d){return S.text(away(P,C,d||14),s,{size:16,bold:true})}

var steps=[
/* L 長方形と直角三角形 */{name:'長方形と直角三角形',lv:'w',desc:'直角三角形は、長方形を対角線で半分にした形。',
 gen:function(){var W=ri(4,15),H=ri(3,12);
  var sc=Math.min(300/W,190/H),ox=50,oy=24,A=[ox,oy],B=[ox,oy+H*sc],C=[ox+W*sc,oy+H*sc],D=[ox+W*sc,oy];
  var s=S.poly([A,B,C],{fill:'#e3e3e3'})+S.poly([A,B,C,D])+S.line(A,C)+S.right(B,A,C,10)+
   S.text([A[0]-12,A[1]-8],'A',{size:15,bold:true})+S.text([B[0]-12,B[1]+10],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+10],'C',{size:15,bold:true})+S.text([D[0]+12,D[1]-8],'D',{size:15,bold:true})+
   S.text([(B[0]+C[0])/2,B[1]+16],W+'cm',{size:13})+S.text([A[0]-26,(A[1]+B[1])/2],H+'cm',{size:13});
  return {lead:'下の図は、たて'+H+'cm、横'+W+'cmの長方形ABCDに、対角線ACをひいたものです。次の問いに答えなさい。',fig:S.svg(400,Math.round(oy+H*sc+30),s),
   parts:[{q:'長方形ABCDの面積は何cm²ですか。',ans:W*H,unit:'cm²',steps:['長方形の面積＝たて×横',H+'×'+W+'＝'+(W*H)]},
    {q:'色のついた直角三角形ABCの面積は何cm²ですか。',ans:W*H/2,unit:'cm²',hints:['対角線で、長方形がちょうど半分に分かれているよ。'],steps:['三角形ABCは長方形のちょうど半分',(W*H)+'÷2＝'+DH.fmt(W*H/2),'（三角形の公式：底辺'+W+'×高さ'+H+'÷2 と同じ）']}]}}},

/* L 平行四辺形と三角形 */{name:'平行四辺形と三角形',lv:'k',desc:'高さは、底辺に垂直な長さ。ななめの辺の長さではないよ。',
 gen:function(){var b=ri(5,14),h=ri(3,10),o=ri(2,5);
  var Bm=[0,0],Cm=[b,0],Dm=[b+o,h],Am=[o,h],Hm=[b+o,0];
  var f=fit([Am,Bm,Cm,Dm],400,220,34),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm),Hh=f(Hm);
  var s=S.poly([A,B,C],{fill:'#e3e3e3'})+S.poly([A,B,C,D])+S.line(A,C)+S.line(C,Hh,{dash:'5 4',w:1.3,c:'#555'})+S.line(D,Hh,{dash:'5 4',w:1.3,c:'#555'})+S.right(Hh,D,B,9)+
   S.text([A[0]-10,A[1]-10],'A',{size:15,bold:true})+S.text([D[0]+10,D[1]-10],'D',{size:15,bold:true})+S.text([B[0]-12,B[1]+10],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+10],'C',{size:15,bold:true})+
   S.text([(B[0]+C[0])/2,B[1]+18],b+'cm',{size:13})+S.text([Hh[0]+24,(D[1]+Hh[1])/2],h+'cm',{size:13});
  return {lead:'下の図の四角形ABCDは平行四辺形で、BC＝'+b+'cm、高さは'+h+'cmです。対角線ACをひきました。次の問いに答えなさい。',fig:S.svg(400,220,s),
   parts:[{q:'平行四辺形ABCDの面積は何cm²ですか。',ans:b*h,unit:'cm²',steps:['平行四辺形の面積＝底辺×高さ',b+'×'+h+'＝'+(b*h)]},
    {q:'色のついた三角形ABCの面積は何cm²ですか。',ans:b*h/2,unit:'cm²',hints:['三角形ABCの底辺はBC。高さは平行四辺形の高さと同じだよ。'],steps:['底辺'+b+'cm、高さ'+h+'cm',b+'×'+h+'÷2＝'+DH.fmt(b*h/2)]},
    {q:'三角形ACDの面積は何cm²ですか。',ans:b*h/2,unit:'cm²',steps:['平行四辺形から三角形ABCを引く',(b*h)+'−'+DH.fmt(b*h/2)+'＝'+DH.fmt(b*h/2),'（対角線で、平行四辺形はちょうど半分に分かれる）']}]}}},

/* M 台形の公式 */{name:'台形を2つの三角形に分ける',lv:'k',desc:'対角線で分けると、台形の公式（上底＋下底）×高さ÷2 のわけがわかる。',
 gen:function(){return search(function(){var p=ri(3,9),q=ri(p+3,16),h=ri(4,10),o=ri(0,q-p);if((q*h)%2||(p*h)%2)return null;
  var Am=[o,h],Dm=[o+p,h],Bm=[0,0],Cm=[q,0],Hm=[o,0];
  var f=fit([Am,Bm,Cm,Dm],380,230,34),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm),Hh=f(Hm);
  var s=S.poly([A,B,C,D])+S.line(A,C,{w:1.8})+S.line(A,Hh,{dash:'5 4',w:1.3,c:'#555'})+S.right(Hh,A,C,9)+
   S.text([A[0]-10,A[1]-10],'A',{size:15,bold:true})+S.text([D[0]+10,D[1]-10],'D',{size:15,bold:true})+S.text([B[0]-12,B[1]+10],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+10],'C',{size:15,bold:true})+
   S.text([(A[0]+D[0])/2,A[1]-14],p+'cm',{size:13})+S.text([(B[0]+C[0])/2,B[1]+18],q+'cm',{size:13})+S.text([A[0]-(o?-18:22),(A[1]+Hh[1])/2],h+'cm',{size:13});
  return {lead:'下の図の四角形ABCDは、ADとBCが平行な台形です。AD＝'+p+'cm、BC＝'+q+'cm、高さは'+h+'cmです。対角線ACで2つの三角形に分けました。次の問いに答えなさい。',fig:S.svg(380,230,s),
   parts:[{q:'三角形ABCの面積は何cm²ですか。',ans:q*h/2,unit:'cm²',steps:['底辺BC＝'+q+'cm、高さ'+h+'cm',q+'×'+h+'÷2＝'+(q*h/2)]},
    {q:'三角形ACDの面積は何cm²ですか。',ans:p*h/2,unit:'cm²',hints:['底辺をADと見ると、高さは台形の高さと同じだよ。'],steps:['底辺AD＝'+p+'cm、高さは同じ'+h+'cm',p+'×'+h+'÷2＝'+(p*h/2)]},
    {q:'台形ABCDの面積は何cm²ですか。',ans:(p+q)*h/2,unit:'cm²',steps:[(q*h/2)+'＋'+(p*h/2)+'＝'+((p+q)*h/2),'（台形の公式：（'+p+'＋'+q+'）×'+h+'÷2 と同じ）']}]}})}},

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

/* M 高さが同じ */{name:'頂点が動いても面積は同じ',lv:'k',desc:'底辺と高さが同じなら、三角形の面積は同じ。',
 gen:function(){return search(function(){var W=ri(8,16),H=ri(6,12),k=ri(2,W-2);if((W*H)%2||(k*H)%2||((W-k)*H)%2)return null;
  var sc=Math.min(300/W,190/H),ox=50,oy=26,A=[ox,oy],B=[ox,oy+H*sc],C=[ox+W*sc,oy+H*sc],D=[ox+W*sc,oy],P=[ox+k*sc,oy];
  var s=S.poly([P,B,C],{fill:'#e3e3e3'})+S.poly([A,B,C,D])+S.poly([P,B,C])+
   S.text([A[0]-12,A[1]-8],'A',{size:15,bold:true})+S.text([B[0]-12,B[1]+10],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+10],'C',{size:15,bold:true})+S.text([D[0]+12,D[1]-8],'D',{size:15,bold:true})+S.text([P[0],P[1]-12],'P',{size:15,bold:true})+
   S.text([(A[0]+P[0])/2,A[1]-12],k+'cm',{size:13})+S.text([(B[0]+C[0])/2,B[1]+16],W+'cm',{size:13})+S.text([A[0]-26,(A[1]+B[1])/2],H+'cm',{size:13});
  return {lead:'下の図のように、たて'+H+'cm、横'+W+'cmの長方形ABCDの辺AD上に点Pをとりました。次の問いに答えなさい。',fig:S.svg(400,Math.round(oy+H*sc+30),s),
   parts:[{q:'色のついた三角形PBCの面積は何cm²ですか。',ans:W*H/2,unit:'cm²',hints:['底辺をBCとすると、高さはどこかな？'],steps:['底辺BC＝'+W+'cm、高さは長方形のたてと同じ'+H+'cm',W+'×'+H+'÷2＝'+(W*H/2),'（長方形のちょうど半分。Pが辺AD上のどこにあっても同じ）']},
    {q:'三角形ABPの面積は何cm²ですか。',ans:k*H/2,unit:'cm²',steps:[k+'×'+H+'÷2＝'+(k*H/2)]},
    {q:'三角形PCDの面積は何cm²ですか。',ans:(W-k)*H/2,unit:'cm²',hints:['長方形から(1)と(2)を引いてもいいよ。'],steps:['PD＝'+W+'−'+k+'＝'+(W-k)+'cm',(W-k)+'×'+H+'÷2＝'+((W-k)*H/2)]}]}})}},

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

/* M 2つの正方形 */{name:'2つの正方形と三角形',lv:'y2',desc:'大きな長方形で囲んで、まわりを引く。答えにかくれたきまりも見つけよう。',
 gen:function(){var a=ri(6,14),b=ri(3,a-2);
  var Bm=[0,0],Cm=[a,0],Em=[a+b,0],Fm=[a+b,b],Gm=[a,b],Dm=[a,a],Am=[0,a],Hm=[a+b,a];
  var f=fit([Bm,Em,Hm,Am],380,250,34),B=f(Bm),C=f(Cm),E=f(Em),F=f(Fm),G=f(Gm),D=f(Dm),A=f(Am),Hh=f(Hm);
  var s=S.poly([B,D,F],{fill:'#e3e3e3',w:0})+S.poly([A,B,C,D])+S.poly([C,E,F,G])+S.poly([B,D,F])+S.line(D,Hh,{dash:'6 4',w:1.4,c:'#666'})+S.line(Hh,F,{dash:'6 4',w:1.4,c:'#666'})+
   S.text([A[0]-12,A[1]-8],'A',{size:15,bold:true})+S.text([B[0]-12,B[1]+10],'B',{size:15,bold:true})+S.text([C[0],C[1]+16],'C',{size:15,bold:true})+S.text([D[0],D[1]-12],'D',{size:15,bold:true})+
   S.text([E[0]+12,E[1]+10],'E',{size:15,bold:true})+S.text([F[0]+13,F[1]+4],'F',{size:15,bold:true})+S.text([G[0]-12,G[1]-8],'G',{size:15,bold:true})+S.text([Hh[0]+12,Hh[1]-8],'H',{size:15,bold:true})+
   S.text([(B[0]+C[0])/2,B[1]+18],a+'cm',{size:13})+S.text([(C[0]+E[0])/2,C[1]+18],b+'cm',{size:13});
  var big=(a+b)*a,t1=a*a/2,t2=b*(a-b)/2,t3=(a+b)*b/2;
  return {lead:'下の図のように、1辺'+a+'cmの正方形ABCDと1辺'+b+'cmの正方形CEFGをならべました。点線は、長方形ABEHをつくるために引いた線です。次の問いに答えなさい。',fig:S.svg(380,250,s),
   parts:[{q:'長方形ABEHの面積は何cm²ですか。',ans:big,unit:'cm²',steps:['たて'+a+'cm、横'+a+'＋'+b+'＝'+(a+b)+'cm',(a+b)+'×'+a+'＝'+big]},
    {q:'三角形ABD、三角形DHF、三角形BEFの面積の和は何cm²ですか。',ans:t1+t2+t3,unit:'cm²',hints:['DH＝'+b+'cm、HF＝'+a+'−'+b+'＝'+(a-b)+'cm だよ。'],steps:['三角形ABD：'+a+'×'+a+'÷2＝'+DH.fmt(t1),'三角形DHF：'+b+'×'+(a-b)+'÷2＝'+DH.fmt(t2),'三角形BEF：'+(a+b)+'×'+b+'÷2＝'+DH.fmt(t3),'和：'+DH.fmt(t1+t2+t3)]},
    {q:'色のついた三角形BDFの面積は何cm²ですか。',ans:a*a/2,unit:'cm²',steps:[big+'−'+DH.fmt(t1+t2+t3)+'＝'+DH.fmt(a*a/2),'（じつは大きい正方形のちょうど半分。小さい正方形の大きさに関係なく、いつも同じになる）']}]}}}
];

/* ADD8：8レベルにそろえるために追加 */
steps.splice(6,0,{name:'面積から長さを求める',lv:'y1',desc:'面積の公式を逆に使う。わかっている面積から、底辺や高さをもどす。',
 gen:function(){return DH.search(function(){var h=DH.ri(4,12),b=DH.ri(8,20),a=DH.ri(3,b-2),S0=(a+b)*h/2;if(S0%1)return null;var ec=DH.ri(2,b-1),T=ec*h/2;if(T%1)return null;var S=DH.S;
  var k=Math.min(260/b,170/h),x0=50,y0=20,B=[x0,y0+h*k],A=[x0,y0],D=[x0+a*k,y0],C=[x0+b*k,y0+h*k],E=[C[0]-ec*k,C[1]];
  var s=S.poly([D,E,C],{fill:'#dbe9ff',w:0})+S.poly([A,B,C,D])+S.line(D,E,{w:1.6})+S.right(B,C,A,10)+
   S.text([A[0]-10,A[1]-6],'A',{size:15,bold:true})+S.text([B[0]-10,B[1]+10],'B',{size:15,bold:true})+S.text([C[0]+10,C[1]+10],'C',{size:15,bold:true})+S.text([D[0]+10,D[1]-6],'D',{size:15,bold:true})+S.text([E[0],E[1]+16],'E',{size:15,bold:true})+
   S.text([x0-8,y0+h*k/2],h+'cm',{size:13,a:'end'})+S.text([(B[0]+C[0])/2,B[1]+32],'BC＝'+b+'cm',{size:13});
  return {lead:'下の図のような、角Bが直角の台形ABCDがあります。AB＝'+h+'cm、BC＝'+b+'cmで、台形ABCDの面積は'+S0+'cm²です。点EはBC上の点で、三角形DECの面積は'+T+'cm²です。次の問いに答えなさい。',fig:S.svg(x0+b*k+40,y0+h*k+46,s,'台形'),
   parts:[{q:'ADの長さは何cmですか。',ans:a,unit:'cm',hints:['台形の面積＝（上底＋下底）×高さ÷2。','（AD＋'+b+'）×'+h+'÷2＝'+S0+' を、逆にもどそう。'],steps:['（AD＋'+b+'）＝'+S0+'×2÷'+h+'＝'+(a+b),'AD＝'+(a+b)+'−'+b+'＝'+a]},
    {q:'ECの長さは何cmですか。',ans:ec,unit:'cm',hints:['三角形DECの高さは、台形の高さと同じ'+h+'cm。'],steps:['EC×'+h+'÷2＝'+T,'EC＝'+T+'×2÷'+h+'＝'+ec]},
    {q:'BEの長さは何cmですか。',ans:b-ec,unit:'cm',steps:[b+'−'+ec+'＝'+(b-ec)]}]}})}});
DH.boot({id:'menseki',icon:'🟦',title:'平面図形（面積）',lead:'長方形と直角三角形から、2つの正方形の問題まで8レベル。',steps:steps});
})();
