(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,fit=DH.fit,fmt=DH.fmt;
var R=Math.PI/180;
function mid(A,B){return [(A[0]+B[0])/2,(A[1]+B[1])/2]}
function away(P,C,d){var u=DH.unit(P,C);return [P[0]+u[0]*d,P[1]+u[1]*d]} /* Cから見てPの外側へ */
function lab(P,C,s,d){return S.text(away(P,C,d||14),s,{size:16,bold:true})}

var steps=[
/* L 比をかんたんにする */{name:'比をかんたんにする',lv:'w',desc:'比のウォームアップ。両方に同じ数をかけたり、わったりしても比は同じ。',
 gen:function(){return search(function(){var a=ri(1,9),b=ri(1,9);if(a===b||DH.gcd(a,b)>1)return null;var k=ri(2,9);
  var c=ri(1,9),d=ri(1,9);if(c===d||DH.gcd(c,d)>1)return null;var m=pick([1,2,3,4,6]),x1=DH.fmt(c*m/10),x2=DH.fmt(d*m/10);if(c*m%10===0&&d*m%10===0)return null;
  var p=ri(2,9),q=ri(2,9);if(p===q||DH.gcd(p,q)>1)return null;
  return {lead:'次の比を、もっとも簡単な整数の比にします。□にあてはまる数を答えなさい。',
   parts:[{q:(a*k)+'：'+(b*k)+'＝'+a+'：□',ans:b,unit:'',steps:['両方を'+k+'でわる',(a*k)+'÷'+k+'＝'+a+'、'+(b*k)+'÷'+k+'＝'+b]},
    {q:x1+'：'+x2+'＝'+c+'：□',ans:d,unit:'',hints:['小数は、両方を10倍すると整数になるよ。'],steps:['両方を10倍：'+(c*m)+'：'+(d*m),'両方を'+m+'でわる → '+c+'：'+d]},
    {q:'1/'+p+'：1/'+q+'＝'+q+'：□',ans:p,unit:'',hints:['分数の比は、分母の数（'+p+'と'+q+'）でわれる数をかけると整数になるよ。'],steps:['両方に'+(p*q)+'をかける','1/'+p+'×'+(p*q)+'＝'+q+'、1/'+q+'×'+(p*q)+'＝'+p,'→ '+q+'：'+p]}]}})}},

/* L 線分を比で分ける */{name:'長さを比で分ける',lv:'w',desc:'比の「1こ分」を先に出すのが、比の問題すべての基本。',
 gen:function(){return search(function(){var m=ri(1,6),n=ri(1,6);if(DH.gcd(m,n)>1)return null;var u=ri(2,9),L=(m+n)*u;if(L>60)return null;
  var x0=30,x1=370,y=60,px=x0+(x1-x0)*m/(m+n),s=S.line([x0,y],[x1,y],{w:2.4})+S.line([x0,y-8],[x0,y+8])+S.line([x1,y-8],[x1,y+8])+S.line([px,y-8],[px,y+8])+
   S.text([x0,y-20],'A',{size:15,bold:true})+S.text([px,y-20],'P',{size:15,bold:true})+S.text([x1,y-20],'B',{size:15,bold:true})+
   '<path d="M'+x0+' '+(y+22)+' Q'+((x0+x1)/2)+' '+(y+44)+' '+x1+' '+(y+22)+'" fill="none" stroke="#666" stroke-width="1.2"/>'+S.text([(x0+x1)/2,y+48],L+'cm',{size:13});
  return {lead:'下の図のように、長さ'+L+'cmの線分ABを、点Pで AP：PB＝'+m+'：'+n+' に分けました。次の問いに答えなさい。',fig:S.svg(400,120,s),
   parts:[{q:'比の「1」にあたる長さは何cmですか。',ans:u,unit:'cm',hints:['全体は '+m+'＋'+n+'＝'+(m+n)+' こ分だよ。'],steps:['全体は'+m+'＋'+n+'＝'+(m+n)+'こ分',L+'÷'+(m+n)+'＝'+u]},
    {q:'APの長さは何cmですか。',ans:m*u,unit:'cm',steps:[u+'×'+m+'＝'+(m*u)]},
    {q:'PBの長さは何cmですか。',ans:n*u,unit:'cm',steps:[u+'×'+n+'＝'+(n*u)]}]}})}},

/* H 高さが同じ */{name:'高さが同じ三角形の面積の比',lv:'k',desc:'高さが同じ三角形は、面積の比＝底辺の比。',
 gen:function(){return search(function(){var m=ri(1,5),n=ri(1,5);if(DH.gcd(m,n)>1)return null;var Sx=(m+n)*ri(3,12);if(Sx>120)return null;
  var Am=[.4,1],Bm=[0,0],Cm=[1.3,0],Dm=[1.3*m/(m+n),0];var f=fit([Am,Bm,Cm],360,220,32),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm);
  var s=S.poly([A,B,D],{fill:'#e3e3e3'})+S.poly([A,B,C])+S.line(A,D)+S.text([A[0],A[1]-14],'A',{size:15,bold:true})+S.text([B[0]-12,B[1]+8],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+8],'C',{size:15,bold:true})+S.text([D[0],D[1]+16],'D',{size:15,bold:true});
  return {lead:'下の図の三角形ABCの面積は'+Sx+'cm²です。点Dは辺BC上の点で、BD：DC＝'+m+'：'+n+'です。次の問いに答えなさい。',fig:S.svg(360,220,s),
   parts:[{q:'色のついた三角形ABDの面積は何cm²ですか。',ans:Sx*m/(m+n),unit:'cm²',hints:['三角形ABDと三角形ADCは、頂点Aからの高さが同じ。','面積の比はBD：DC＝'+m+'：'+n+'。全体は'+m+'＋'+n+'＝'+(m+n)+'こ分だよ。'],
     steps:['高さが同じなので、面積の比＝底辺の比＝'+m+'：'+n,'全体'+Sx+'cm²を'+(m+n)+'等分すると1こ分は'+(Sx/(m+n)),(Sx/(m+n))+'×'+m+'＝'+(Sx*m/(m+n))]},
    {q:'三角形ADCの面積は何cm²ですか。',ans:Sx*n/(m+n),unit:'cm²',steps:[(Sx/(m+n))+'×'+n+'＝'+(Sx*n/(m+n)),'（'+Sx+'−'+(Sx*m/(m+n))+' でもよい）']}]}})}},

/* H 逆から */{name:'一部の面積から全体を求める',lv:'y1',desc:'比の「1こ分」を先に出すと、逆向きにも求められる。',
 gen:function(){return search(function(){var m=ri(1,5),n=ri(1,5);if(m===n||DH.gcd(m,n)>1)return null;var u=ri(2,9),T=m*u;
  var Am=[.9,1],Bm=[0,0],Cm=[1.4,0],Dm=[1.4*m/(m+n),0];var f=fit([Am,Bm,Cm],360,220,32),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm);
  var s=S.poly([A,B,D],{fill:'#e3e3e3'})+S.poly([A,B,C])+S.line(A,D)+S.text([A[0],A[1]-14],'A',{size:15,bold:true})+S.text([B[0]-12,B[1]+8],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+8],'C',{size:15,bold:true})+S.text([D[0],D[1]+16],'D',{size:15,bold:true});
  return {lead:'下の図で、点Dは三角形ABCの辺BC上の点で、BD：DC＝'+m+'：'+n+'です。色のついた三角形ABDの面積は'+T+'cm²です。次の問いに答えなさい。',fig:S.svg(360,220,s),
   parts:[{q:'三角形ADCの面積は何cm²ですか。',ans:n*u,unit:'cm²',hints:['三角形ABDは比の「'+m+'こ分」。まず1こ分は何cm²かな？'],steps:['三角形ABD＝'+m+'こ分＝'+T+'cm² → 1こ分は'+T+'÷'+m+'＝'+u,'三角形ADC＝'+n+'こ分：'+u+'×'+n+'＝'+(n*u)]},
    {q:'三角形ABCの面積は何cm²ですか。',ans:(m+n)*u,unit:'cm²',steps:[T+'＋'+(n*u)+'＝'+((m+n)*u),'（'+(m+n)+'こ分：'+u+'×'+(m+n)+' でもよい）']}]}})}},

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
    {q:'四角形DBCEの面積は何cm²ですか。',ans:rest,unit:'cm²',steps:[Sx+'−'+fmt(ade)+'＝'+fmt(rest)]}]}})}},

/* H ピラミッド */{name:'ピラミッド型の相似',lv:'y1',desc:'平行な線があると、同じ形で大きさのちがう三角形（相似）ができる。',
 gen:function(){return search(function(){var p=ri(2,8),q=ri(2,8);if(DH.gcd(p,q)>1)return null;var L=(p+q)*ri(1,3);if(L<6||L>24)return null;var DE=L*p/(p+q);var r=q*ri(1,3),AE=r*p/q;
  var c=p+q,b=r*(p+q)/q,a=L,xA=(c*c-b*b+a*a)/(2*a),yy=c*c-xA*xA;if(yy<=0)return null;var yA=Math.sqrt(yy);if(yA<0.45*Math.max(a,b,c)||xA<-0.2*a||xA>1.2*a)return null;
  var Am=[xA,yA],Bm=[0,0],Cm=[a,0],t=p/(p+q),Dm=[Am[0]+(Bm[0]-Am[0])*t,Am[1]+(Bm[1]-Am[1])*t],Em=[Am[0]+(Cm[0]-Am[0])*t,Am[1]+(Cm[1]-Am[1])*t];
  var f=fit([Am,Bm,Cm],360,240,34),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm),E=f(Em),G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
  var s=S.poly([A,D,E],{fill:'#efefef'})+S.poly([A,B,C])+S.line(D,E)+S.text([A[0],A[1]-14],'A',{size:15,bold:true})+S.text([B[0]-12,B[1]+8],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+8],'C',{size:15,bold:true})+
   S.text([D[0]-14,D[1]],'D',{size:15,bold:true})+S.text([E[0]+14,E[1]],'E',{size:15,bold:true})+
   S.text([(A[0]+D[0])/2-20,(A[1]+D[1])/2],p+'cm',{size:13})+S.text([(D[0]+B[0])/2-20,(D[1]+B[1])/2],q+'cm',{size:13})+S.text([(B[0]+C[0])/2,B[1]+18],L+'cm',{size:13})+S.text([(E[0]+C[0])/2+22,(E[1]+C[1])/2],r+'cm',{size:13});
  return {lead:'下の図の三角形ABCで、辺DEと辺BCは平行です。AD＝'+p+'cm、DB＝'+q+'cm、BC＝'+L+'cm、EC＝'+r+'cmです。次の問いに答えなさい。',fig:S.svg(360,240,s),
   parts:[{q:'DEの長さは何cmですか。',ans:DE,unit:'cm',hints:['三角形ADEと三角形ABCは同じ形（相似）。','AD：AB＝'+p+'：'+(p+q)+'。DE：BCも同じ比になるよ。'],
     steps:['DEとBCが平行なので、三角形ADEと三角形ABCは相似','AD：AB＝'+p+'：'+(p+q),'DE＝'+L+'×'+p+'/'+(p+q)+'＝'+DH.fmt(DE)]},
    {q:'AEの長さは何cmですか。',ans:AE,unit:'cm',hints:['AE：EC は AD：DB と同じ比になるよ。'],steps:['AE：EC＝AD：DB＝'+p+'：'+q,'EC＝'+r+'cmが'+q+'こ分 → 1こ分は'+DH.fmt(r/q),'AE＝'+DH.fmt(r/q)+'×'+p+'＝'+DH.fmt(AE)]}]}})}},

/* H ちょうちょ */{name:'ちょうちょ型の相似',lv:'y1',desc:'平行な2本の線と、交わる2本の線。向かい合う三角形が相似になる。',
 gen:function(){return search(function(){var p=ri(2,7),q=ri(p+1,10);if(DH.gcd(p,q)>1)return null;var L=(p+q)*ri(1,2),M=(p+q)*ri(1,2);if(L>24||M>24)return null;
  var ao=L*p/(p+q),bo=M*p/(p+q),cosO=(ao*ao+bo*bo-p*p)/(2*ao*bo);if(cosO<=-0.95||cosO>=0.8)return null;var th=Math.acos(cosO);
  var Om=[0,0],Am=[-ao*Math.cos(th/2),ao*Math.sin(th/2)],Bm=[bo*Math.cos(th/2),bo*Math.sin(th/2)],k=q/p,Dm=[-Am[0]*k,-Am[1]*k],Cm=[-Bm[0]*k,-Bm[1]*k];
  var ang=Math.atan2(Bm[1]-Am[1],Bm[0]-Am[0]),rot=function(P){var c=Math.cos(-ang),sn=Math.sin(-ang);return [P[0]*c-P[1]*sn,P[0]*sn+P[1]*c]};Am=rot(Am);Bm=rot(Bm);Cm=rot(Cm);Dm=rot(Dm);
  if(Am[1]<0){Am=[-Am[0],-Am[1]];Bm=[-Bm[0],-Bm[1]];Cm=[-Cm[0],-Cm[1]];Dm=[-Dm[0],-Dm[1]]}
  if(Am[0]>Bm[0]){Am[0]=-Am[0];Bm[0]=-Bm[0];Cm[0]=-Cm[0];Dm[0]=-Dm[0]}
  var f=fit([Am,Bm,Cm,Dm],360,230,32),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm),O=f(Om);
  var s=S.line(A,B)+S.line(C,D)+S.line(A,D)+S.line(B,C)+S.text([A[0]-12,A[1]-8],'A',{size:15,bold:true})+S.text([B[0]+12,B[1]-8],'B',{size:15,bold:true})+S.text([C[0]-12,C[1]+8],'C',{size:15,bold:true})+S.text([D[0]+12,D[1]+8],'D',{size:15,bold:true})+S.text([O[0]+20,O[1]],'O',{size:15,bold:true})+
   S.text([(A[0]+B[0])/2,A[1]-14],p+'cm',{size:13})+S.text([(C[0]+D[0])/2,C[1]+18],q+'cm',{size:13});
  return {lead:'下の図で、ABとCDは平行です。ADとBCは点Oで交わっています。AB＝'+p+'cm、CD＝'+q+'cm、AD＝'+L+'cm、BC＝'+M+'cmです。次の問いに答えなさい。',fig:S.svg(360,230,s),
   parts:[{q:'AOの長さは何cmですか。',ans:L*p/(p+q),unit:'cm',hints:['三角形OABと三角形ODCは相似（ちょうちょ型）。','AO：OD＝AB：DC＝'+p+'：'+q+'。ADは'+(p+q)+'こ分だよ。'],
     steps:['ABとCDが平行なので、三角形OABと三角形ODCは相似','AO：OD＝AB：DC＝'+p+'：'+q,'AO＝'+L+'×'+p+'/'+(p+q)+'＝'+DH.fmt(L*p/(p+q))]},
    {q:'OCの長さは何cmですか。',ans:M*q/(p+q),unit:'cm',steps:['BO：OC＝AB：DC＝'+p+'：'+q,'OC＝'+M+'×'+q+'/'+(p+q)+'＝'+DH.fmt(M*q/(p+q))]}]}})}},

/* H 台形の対角線 */{name:'台形の対角線と面積の比',lv:'y2',desc:'相似の比から、4つの三角形の面積の比がわかる。山手学院の大問レベル。',
 gen:function(){return search(function(){var p=ri(1,4),q=ri(p+1,6);if(DH.gcd(p,q)>1)return null;var k=ri(1,4),T=p*p*k;if((p+q)*(p+q)*k>200)return null;
  var Am=[.25,.75],Dm=[.25+p/q*1.2,.75],Bm=[0,0],Cm=[1.2,0],t=p/(p+q),Om=[Am[0]+(Cm[0]-Am[0])*t,Am[1]+(Cm[1]-Am[1])*t];
  var f=fit([Am,Bm,Cm,Dm],360,220,32),A=f(Am),B=f(Bm),C=f(Cm),D=f(Dm),O=f(Om);
  var s=S.poly([A,O,D],{fill:'#e3e3e3'})+S.poly([A,B,C,D])+S.line(A,C)+S.line(B,D)+S.text([A[0]-10,A[1]-10],'A',{size:15,bold:true})+S.text([D[0]+10,D[1]-10],'D',{size:15,bold:true})+S.text([B[0]-12,B[1]+8],'B',{size:15,bold:true})+S.text([C[0]+12,C[1]+8],'C',{size:15,bold:true})+S.text([O[0],O[1]+18],'O',{size:15,bold:true});
  return {lead:'下の図の四角形ABCDは、ADとBCが平行な台形で、AD：BC＝'+p+'：'+q+'です。対角線ACとBDは点Oで交わっています。色のついた三角形AODの面積は'+T+'cm²です。次の問いに答えなさい。',fig:S.svg(360,220,s),
   parts:[{q:'三角形AOBの面積は何cm²ですか。',ans:p*q*k,unit:'cm²',hints:['三角形AODと三角形COBは相似（ちょうちょ型）なので、AO：OC＝'+p+'：'+q+'。','三角形AODと三角形DOCは高さが同じ。面積の比はAO：OC。三角形AOBは三角形DOCと同じ面積になるよ。'],
     steps:['AO：OC＝AD：BC＝'+p+'：'+q,'三角形AOD：三角形DOC＝'+p+'：'+q+' → 三角形DOC＝'+T+'÷'+p+'×'+q+'＝'+(p*q*k),'三角形ABDと三角形ACDは底辺ADが同じで高さも同じ → 三角形AOB＝三角形DOC＝'+(p*q*k)]},
    {q:'三角形BOCの面積は何cm²ですか。',ans:q*q*k,unit:'cm²',steps:['三角形AOB：三角形BOC＝AO：OC＝'+p+'：'+q,(p*q*k)+'÷'+p+'×'+q+'＝'+(q*q*k)]},
    {q:'台形ABCDの面積は何cm²ですか。',ans:(p+q)*(p+q)*k,unit:'cm²',steps:[T+'＋'+(p*q*k)+'＋'+(p*q*k)+'＋'+(q*q*k)+'＝'+((p+q)*(p+q)*k)]}]}})}}
];

DH.boot({id:'hi',icon:'🔺',title:'平面図形（比）',lead:'比のウォームアップから相似まで8ステップ。山手学院の大問レベルへ。',steps:steps});
})();
