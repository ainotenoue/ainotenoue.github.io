(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,fmt=DH.fmt;
var WS=[100,150,200,240,250,300,360,400,450,500,600];
function I(x){return Math.abs(x-Math.round(x))<1e-9}
function pc(p){return fmt(p/100)}
/* ビーカーの図：items＝[{t:'食塩水 300g',sub:'8%'}…]、ops＝矢印の上の文字 */
function beaker(x,lab1,lab2,color){var w=96,h=112,y=24,s='<path d="M'+x+' '+y+' L'+x+' '+(y+h)+' Q'+x+' '+(y+h+10)+' '+(x+10)+' '+(y+h+10)+' L'+(x+w-10)+' '+(y+h+10)+' Q'+(x+w)+' '+(y+h+10)+' '+(x+w)+' '+(y+h)+' L'+(x+w)+' '+y+'" fill="none" stroke="#222" stroke-width="2.2"/>'+
 '<rect x="'+(x+2)+'" y="'+(y+30)+'" width="'+(w-4)+'" height="'+(h+8-30)+'" rx="8" fill="'+(color||'#d9ecff')+'"/>';
 s+=S.text([x+w/2,y+66],lab1,{size:15,bold:true})+(lab2?S.text([x+w/2,y+92],lab2,{size:15}):'');return s}
function arrow(x,lab){return S.line([x,84],[x+56,84],{w:2})+'<path d="M'+(x+56)+' 84 l-9 -5 v10z" fill="#222"/>'+S.text([x+28,70],lab,{size:13})}
/* 左から順に ビーカー → 矢印 → ビーカー … */
function flow(seq){var x=10,s='';seq.forEach(function(e){if(e.b){s+=beaker(x,e.b,e.p,e.c);x+=96+8}else{s+=arrow(x,e.a);x+=56+16}});return S.svg(x+4,170,s,'食塩水の図')}
/* 面積図：A g・p% と B g・r%（右は ? 可）→ q% */
function area(A,p,B,r,q,lab){lab=lab||{};var tot=A+B,W=300,k=W/tot,mx=Math.max(p,r,q),hk=120/mx,x0=46,y0=150,s='';
 var wa=A*k,wb=B*k;
 s+='<rect x="'+x0+'" y="'+(y0-p*hk)+'" width="'+wa+'" height="'+(p*hk)+'" fill="#ffe2c2" stroke="#222" stroke-width="2"/>'+
  '<rect x="'+(x0+wa)+'" y="'+(y0-r*hk)+'" width="'+wb+'" height="'+(r*hk)+'" fill="#d9ecff" stroke="#222" stroke-width="2"/>'+
  S.line([x0,y0-q*hk],[x0+W,y0-q*hk],{w:1.6,dash:'6 4',c:'#c33'})+S.line([x0,y0],[x0,y0-mx*hk-8],{w:1.4})+
  S.text([x0-6,y0-p*hk],lab.p||p+'%',{size:13,a:'end'})+S.text([x0+W+6,y0-r*hk],lab.r||r+'%',{size:13,a:'start'})+S.text([x0+W+6,y0-q*hk+(Math.abs(q-r)*hk<16?16:0)],lab.q||q+'%',{size:13,a:'start',c:'#c33'})+
  S.text([x0+wa/2,y0+16],lab.A||A+'g',{size:13})+S.text([x0+wa+wb/2,y0+16],lab.B||B+'g',{size:13});
 return S.svg(x0+W+56,y0+28,s,'面積図')}

var steps=[
/* 1 */{name:'食塩の量・濃度',lv:'w',desc:'食塩水のウォームアップ。食塩の量＝食塩水の重さ×濃度。食塩水の重さ＝水＋食塩。',
 gen:function(){return search(function(){var W=pick(WS),p=ri(2,20);if(W*p%100)return null;var s=W*p/100,T2=pick([100,200,250,300,400,500]),q=ri(2,20);if(T2*q%100)return null;var s2=T2*q/100,w2=T2-s2;
  return {lead:'食塩水について、次の問いに答えなさい。',fig:flow([{b:'食塩水 '+W+'g',p:p+'%'}]),
   parts:[{q:p+'%の食塩水'+W+'gには、食塩が何gふくまれていますか。',ans:s,unit:'g',hints:['食塩の量＝食塩水の重さ×濃度。'+p+'%は小数で'+pc(p)+'。'],steps:[W+'×'+pc(p)+'＝'+s+'g']},
    {q:'水'+w2+'gに食塩'+s2+'gをとかすと、何%の食塩水になりますか。',ans:q,unit:'%',hints:['食塩水の重さは「水＋食塩」。水だけでわらないように。'],steps:['食塩水：'+w2+'＋'+s2+'＝'+T2+'g',s2+'÷'+T2+'＝'+pc(q)+' → '+q+'%']},
    {q:'食塩'+s+'gをとかして'+p+'%の食塩水をつくるには、水を何gにとかせばよいですか。',ans:W-s,unit:'g',hints:['まず食塩水全体の重さを出そう：食塩÷濃度。'],steps:['食塩水：'+s+'÷'+pc(p)+'＝'+W+'g','水：'+W+'−'+s+'＝'+(W-s)+'g']}]}})}},

/* 2 */{name:'水を加える・蒸発させる',lv:'w',desc:'水を加えても、蒸発させても、食塩の量は変わらない。',
 gen:function(){return search(function(){var A=pick(WS),p=ri(4,20);if(A*p%100)return null;var s=A*p/100,q=ri(2,p-1),F=s*100/q;if(!I(F)||F-A>500)return null;var u=ri(p+1,30),G=s*100/u;if(!I(G)||G<s*2)return null;
  return {lead:p+'%の食塩水が'+A+'gあります。次の問いに答えなさい。',fig:flow([{b:'食塩水 '+A+'g',p:p+'%'},{a:'水を加える'},{b:'?g',p:q+'%'}]),
   parts:[{q:'水を何g加えると、'+q+'%の食塩水になりますか。',ans:F-A,unit:'g',hints:['水を加えても、食塩の量は変わらないよ。'],steps:['食塩：'+A+'×'+pc(p)+'＝'+s+'g（変わらない）',q+'%の食塩水の重さ：'+s+'÷'+pc(q)+'＝'+F+'g','加える水：'+F+'−'+A+'＝'+(F-A)+'g']},
    {q:'（はじめの'+p+'%の食塩水'+A+'gから）水を何g蒸発させると、'+u+'%の食塩水になりますか。',ans:A-G,unit:'g',steps:['食塩'+s+'gは変わらない',u+'%の食塩水の重さ：'+s+'÷'+pc(u)+'＝'+G+'g','蒸発させる水：'+A+'−'+G+'＝'+(A-G)+'g']}]}})}},

/* 3 */{name:'食塩を加える',lv:'k',desc:'食塩を加えると、食塩も食塩水も両方ふえる。',
 gen:function(){return search(function(){var A=pick(WS),p=ri(2,15);if(A*p%100)return null;var s0=A*p/100,s=ri(5,60),F=A+s,q=(s0+s)*100/F;if(!I(q))return null;
  return {lead:p+'%の食塩水'+A+'gに、食塩を'+s+'g加えてよくかきまぜました。次の問いに答えなさい。',fig:flow([{b:'食塩水 '+A+'g',p:p+'%'},{a:'食塩'+s+'g'},{b:'?g',p:'?%',c:'#cfe6ff'}]),
   parts:[{q:'できた食塩水にふくまれる食塩は何gですか。',ans:s0+s,unit:'g',steps:['はじめの食塩：'+A+'×'+pc(p)+'＝'+s0+'g',s0+'＋'+s+'＝'+(s0+s)+'g']},
    {q:'できた食塩水の濃度は何%ですか。',ans:q,unit:'%',hints:['食塩を加えると、食塩水の重さも'+s+'gふえるよ。'],steps:['食塩水：'+A+'＋'+s+'＝'+F+'g',(s0+s)+'÷'+F+'＝'+pc(q)+' → '+q+'%']}]}})}},

/* 4 */{name:'2つの食塩水を混ぜる',lv:'k',desc:'混ぜたら、食塩どうし・食塩水どうしをたす。濃度はたさない。',
 gen:function(){return search(function(){var A=pick(WS),p=ri(2,16),B=pick(WS),r=ri(2,16);if(p===r||A*p%100||B*r%100)return null;var a=A*p/100,b=B*r/100,T=A+B,q=(a+b)*100/T;if(!I(q))return null;
  return {lead:p+'%の食塩水'+A+'gと、'+r+'%の食塩水'+B+'gを混ぜます。次の問いに答えなさい。',fig:flow([{b:'食塩水 '+A+'g',p:p+'%',c:'#ffe2c2'},{a:'＋'},{b:'食塩水 '+B+'g',p:r+'%'}]),
   parts:[{q:'混ぜた食塩水にふくまれる食塩は何gですか。',ans:a+b,unit:'g',steps:[A+'×'+pc(p)+'＝'+a+'g',B+'×'+pc(r)+'＝'+b+'g','合計 '+(a+b)+'g']},
    {q:'混ぜた食塩水の濃度は何%ですか。',ans:q,unit:'%',hints:[p+'%と'+r+'%をたしたり、平均したりしてはだめ。食塩÷食塩水で求めよう。'],steps:['食塩水：'+A+'＋'+B+'＝'+T+'g',(a+b)+'÷'+T+'＝'+pc(q)+' → '+q+'%']}]}})}},

/* 5 */{name:'何g混ぜればよいか',lv:'k',desc:'鎌倉国際R8の形。面積図で、はみ出た部分と足りない部分の面積が等しい。',
 gen:function(){return search(function(){var A=pick(WS),p=ri(2,18),r=ri(2,18),q=ri(Math.min(p,r)+1,Math.max(p,r)-1);if(Math.abs(p-r)<3||A*p%100)return null;var B=A*(p-q)/(q-r);if(!I(B)||B<50||B>900)return null;
  return {lead:p+'%の食塩水'+A+'gに、'+r+'%の食塩水を何gか混ぜたところ、'+q+'%の食塩水ができました。次の問いに答えなさい。',fig:area(A,p,B,r,q,{B:'?g'}),note:'図は面積図です。たてが濃度、横が食塩水の重さ、面積が食塩の量を表します。',
   parts:[{q:p+'%の食塩水の、'+q+'%の線から'+(p>q?'はみ出た':'足りない')+'部分の面積（食塩の量）は何gですか。',ans:A*Math.abs(p-q)/100,unit:'g',steps:[A+'×'+pc(Math.abs(p-q))+'＝'+fmt(A*Math.abs(p-q)/100)+'g']},
    {q:r+'%の食塩水を何g混ぜましたか。',ans:B,unit:'g',hints:['2つの長方形の「はみ出た部分」と「足りない部分」の面積は等しい。','たての長さは '+Math.abs(r-q)+'%、面積は'+fmt(A*Math.abs(p-q)/100)+'g。'],steps:['はみ出た部分＝足りない部分',fmt(A*Math.abs(p-q)/100)+'÷'+pc(Math.abs(q-r))+'＝'+B+'g']}]}})}},

/* 6 */{name:'加えたあとから、もとを求める',lv:'k',desc:'鎌倉国際R6・R7の形。できた食塩水の食塩から、加えた食塩をひいて、もとにもどる。',
 gen:function(){return search(function(){var A=pick(WS),p=ri(2,14);if(A*p%100)return null;var s0=A*p/100,w=pick([20,30,40,50,60,80,100,150]),s=ri(5,40),F=A+w+s,q=(s0+s)*100/F;if(!I(q))return null;
  return {lead:'ある濃度の食塩水'+A+'gに、水'+w+'gと食塩'+s+'gを加えたところ、'+q+'%の食塩水になりました。次の問いに答えなさい。',fig:flow([{b:'食塩水 '+A+'g',p:'?%'},{a:'水'+w+'g・食塩'+s+'g'},{b:F+'g',p:q+'%'}]),
   parts:[{q:'できた食塩水にふくまれる食塩は何gですか。',ans:s0+s,unit:'g',steps:['食塩水：'+A+'＋'+w+'＋'+s+'＝'+F+'g',F+'×'+pc(q)+'＝'+(s0+s)+'g']},
    {q:'はじめの食塩水にふくまれていた食塩は何gですか。',ans:s0,unit:'g',steps:[(s0+s)+'−'+s+'＝'+s0+'g']},
    {q:'はじめの食塩水の濃度は何%でしたか。',ans:p,unit:'%',steps:[s0+'÷'+A+'＝'+pc(p)+' → '+p+'%']}]}})}},

/* 7 */{name:'混合比（てんびん図）',lv:'y1',desc:'山手学院の形。てんびん図のうでの長さの比と、重さの比は逆になる。',
 gen:function(){return search(function(){var p=ri(2,10),r=ri(p+4,20),q=ri(p+1,r-1),g=DH.gcd(q-p,r-q),x=(r-q)/g,y=(q-p)/g;if(x+y>9)return null;var T=pick([200,240,300,360,400,450,500,600,720,800,900]);if(T%(x+y))return null;var A=T/(x+y)*x,B=T/(x+y)*y;
  var bx=40,len=280,k=len/(r-p),X=function(c){return bx+(c-p)*k},s=S.line([bx,70],[bx+len,70],{w:3})+'<path d="M'+X(q)+' 70 l-10 22 h20z" fill="#888"/>'+
   S.line([bx,70],[bx,100],{w:1.6})+S.line([bx+len,70],[bx+len,100],{w:1.6})+'<rect x="'+(bx-24)+'" y="100" width="48" height="30" rx="6" fill="#ffe2c2" stroke="#222" stroke-width="1.6"/><rect x="'+(bx+len-24)+'" y="100" width="48" height="30" rx="6" fill="#d9ecff" stroke="#222" stroke-width="1.6"/>'+
   S.text([bx,115],'?g',{size:13})+S.text([bx+len,115],'?g',{size:13})+S.text([bx,54],p+'%',{size:14,bold:true})+S.text([bx+len,54],r+'%',{size:14,bold:true})+S.text([X(q),54],q+'%',{size:14,bold:true,c:'#c33'})+
   S.text([(bx+X(q))/2,84],'ア',{size:13})+S.text([(X(q)+bx+len)/2,84],'イ',{size:13});
  return {lead:p+'%の食塩水と'+r+'%の食塩水を混ぜて、'+q+'%の食塩水を'+T+'gつくります。次の問いに答えなさい。',fig:S.svg(bx+len+40,140,s,'てんびん図'),note:'図はてんびん図です。ア：イ を最も簡単な整数の比で考えましょう。',
   parts:[{q:'てんびん図のうでの長さ ア：イ を最も簡単な整数の比で表すと、アはいくつですか（ア：イ ＝ □：'+x+'）。',ans:y,unit:'',steps:['ア＝'+q+'−'+p+'＝'+(q-p)+'、イ＝'+r+'−'+q+'＝'+(r-q),'ア：イ＝'+((q-p)/g)+'：'+((r-q)/g)]},
    {q:p+'%の食塩水は何g使いますか。',ans:A,unit:'g',hints:['重さの比は、うでの長さの比の逆。'+p+'%：'+r+'%＝'+x+'：'+y+'。'],steps:['重さの比 '+p+'%：'+r+'%＝イ：ア＝'+x+'：'+y,T+'×'+x+'／'+(x+y)+'＝'+A+'g']}]}})}},

/* 8 */{name:'3つの食塩水',lv:'y2',desc:'山手学院2022年度の形。2つずつ順に混ぜて、表に「食塩水・食塩」を整理する。',
 gen:function(){return search(function(){var A=pick(WS),p=ri(2,15),B=pick(WS),r=ri(2,15),C=pick([100,150,200,250,300,400]),t=ri(2,20);if(new Set([p,r,t]).size<3||A*p%100||B*r%100||C*t%100)return null;
  var a=A*p/100,b=B*r/100,c=C*t/100,q1=(a+b)*100/(A+B),q2=(a+b+c)*100/(A+B+C);if(!I(q1)||!I(q2)||q1===q2)return null;
  /* さいごに水を加えて ある濃度にする */
  var u=pick([1,2,3].map(function(d){return q2-d}).filter(function(v){return v>0})),F=(a+b+c)*100/u;if(!I(F))return null;var w=F-(A+B+C);
  return {lead:'容器Aには'+p+'%の食塩水が'+A+'g、容器Bには'+r+'%の食塩水が'+B+'g、容器Cには'+t+'%の食塩水が'+C+'g入っています。次の問いに答えなさい。',fig:flow([{b:'A '+A+'g',p:p+'%',c:'#ffe2c2'},{b:'B '+B+'g',p:r+'%'},{b:'C '+C+'g',p:t+'%',c:'#e3f6e3'}]),
   parts:[{q:'AとBをすべて混ぜると、何%の食塩水になりますか。',ans:q1,unit:'%',steps:['食塩：'+a+'＋'+b+'＝'+(a+b)+'g、食塩水：'+A+'＋'+B+'＝'+(A+B)+'g',(a+b)+'÷'+(A+B)+' → '+q1+'%']},
    {q:'さらにCもすべて混ぜると、何%の食塩水になりますか。',ans:q2,unit:'%',steps:['食塩：'+(a+b)+'＋'+c+'＝'+(a+b+c)+'g、食塩水：'+(A+B)+'＋'+C+'＝'+(A+B+C)+'g',(a+b+c)+'÷'+(A+B+C)+' → '+q2+'%']},
    {q:'3つを混ぜた食塩水に水を何g加えると、'+u+'%の食塩水になりますか。',ans:w,unit:'g',hints:['水を加えても食塩'+(a+b+c)+'gは変わらない。'],steps:[u+'%の食塩水の重さ：'+(a+b+c)+'÷'+pc(u)+'＝'+F+'g',F+'−'+(A+B+C)+'＝'+w+'g']}]}})}}
];
DH.boot({id:'shokuensui',icon:'🧪',title:'食塩水',lead:'食塩の量と濃度のウォームアップから、3つの食塩水まで8ステップ。',steps:steps});
})();
