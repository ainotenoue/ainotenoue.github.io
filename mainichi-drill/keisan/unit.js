(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,fmt=DH.fmt,gcd=DH.gcd,lcm=DH.lcm;
/* ---- 分数の道具 ---- */
function F(n,d){d=d||1;if(d<0){n=-n;d=-d}var g=gcd(Math.abs(n),d)||1;return {n:n/g,d:d/g}}
function add(a,b){return F(a.n*b.d+b.n*a.d,a.d*b.d)}
function sub(a,b){return F(a.n*b.d-b.n*a.d,a.d*b.d)}
function mul(a,b){return F(a.n*b.n,a.d*b.d)}
function dv(a,b){return F(a.n*b.d,a.d*b.n)}
function val(a){return a.n/a.d}
/* 画面用（たて書きの分数） */
function fr(a,mixed){if(a.d===1)return String(a.n);if(mixed!==false&&a.n>a.d){var w=Math.floor(a.n/a.d);return w+'<span class="fr"><span>'+(a.n-w*a.d)+'</span><span>'+a.d+'</span></span>'}return '<span class="fr"><span>'+a.n+'</span><span>'+a.d+'</span></span>'}
/* 文字用 */
function ft(a){if(a.d===1)return String(a.n);if(a.n>a.d){var w=Math.floor(a.n/a.d);return w+'と'+(a.n-w*a.d)+'/'+a.d}return a.n+'/'+a.d}
function at(a){return a.d===1?String(a.n):(a.n>a.d?ft(a)+'（'+a.n+'/'+a.d+'）':ft(a))}
function ex(h){return '<span class="ex">'+h+'</span>'}
var DEC=[[0.5,1,2],[0.25,1,4],[0.75,3,4],[0.2,1,5],[0.4,2,5],[0.6,3,5],[0.8,4,5],[0.125,1,8],[1.5,3,2],[1.25,5,4],[2.5,5,2]];
var NOTE='答えが分数になるときは、横の「／」ボタンを使って 3/4 のように入力します。帯分数は「と」ボタンを使って 1と3/4 のように入力できます。';

var steps=[
/* 1 */{name:'整数の計算',lv:'w',desc:'計算のウォームアップ。かけ算・わり算は、たし算・ひき算より先。',
 gen:function(){var a=ri(12,49),b=ri(11,39),d=ri(12,38),q=ri(11,29),c=d*q,p=ri(20,90),x=ri(3,9),y=ri(4,9),s=ri(5,p+x*y-1);
  return {lead:'次の計算をしなさい。',
   parts:[{q:a+'×'+b,ans:a*b,steps:[a+'×'+b+'＝'+(a*b)]},
    {q:c+'÷'+d,ans:q,steps:[c+'÷'+d+'＝'+q]},
    {q:p+'＋'+x+'×'+y+'−'+s,ans:p+x*y-s,hints:['かけ算を先に計算しよう。'],steps:['かけ算が先：'+x+'×'+y+'＝'+(x*y),p+'＋'+(x*y)+'−'+s+'＝'+(p+x*y-s)]}]}}},

/* 2 */{name:'小数の計算',lv:'w',desc:'小数点の位置に気をつけて。わり算は、わる数を整数にしてから。',
 gen:function(){var a=ri(11,49),b=ri(11,29),u=ri(2,19),v=ri(2,9),x=ri(101,999),y=ri(11,x-11);
  return {lead:'次の計算をしなさい。',
   parts:[{q:fmt(a/10)+'×'+fmt(b/10),ans:a*b/100,steps:['小数点を考えずに '+a+'×'+b+'＝'+(a*b),'小数点以下は1けた＋1けた＝2けた → '+fmt(a*b/100)]},
    {q:fmt(u*v/100)+'÷'+fmt(v/10),ans:u/10,steps:['わる数とわられる数を10倍：'+fmt(u*v/10)+'÷'+v,'＝'+fmt(u/10)]},
    {q:fmt(x/10)+'−'+fmt(y/100),ans:(10*x-y)/100,steps:['位をそろえて：'+fmt(x/10)+'0−'+fmt(y/100)+' と考える','＝'+fmt((10*x-y)/100)]}]}}},

/* 3 */{name:'分数のたし算・ひき算',lv:'k',desc:'分母をそろえる（通分）。帯分数は整数と分数に分けて考える。',note:NOTE,
 gen:function(){return search(function(){var b=ri(2,9),d=ri(2,9);if(b===d)return null;var a=ri(1,b-1),c=ri(1,d-1);if(gcd(a,b)>1||gcd(c,d)>1)return null;
  var A=F(a,b),C=F(c,d),S1=add(A,C),L=lcm(b,d);
  var w1=ri(2,4),w2=ri(1,w1-1),e=ri(2,9),g=ri(2,9);if(e===g)return null;var p=ri(1,e-1),q=ri(1,g-1);if(gcd(p,e)>1||gcd(q,g)>1)return null;
  var M1=F(w1*e+p,e),M2=F(w2*g+q,g),S2=sub(M1,M2);if(val(S2)<=0)return null;var L2=lcm(e,g);
  return {lead:'次の計算をしなさい。',note:NOTE,
   parts:[{qh:ex(fr(A)+' ＋ '+fr(C)),ans:val(S1),ansText:at(S1),steps:['分母を'+L+'にそろえる：'+(a*L/b)+'/'+L+'＋'+(c*L/d)+'/'+L,'＝'+(a*L/b+c*L/d)+'/'+L+'＝'+ft(S1)]},
    {qh:ex(fr(M1)+' − '+fr(M2)),ans:val(S2),ansText:at(S2),hints:['分数の部分がひけないときは、整数から1かりてこよう。'],steps:['仮分数にすると '+M1.n+'/'+e+' − '+M2.n+'/'+g,'分母を'+L2+'にそろえる：'+(M1.n*L2/e)+'/'+L2+'−'+(M2.n*L2/g)+'/'+L2,'＝'+ft(S2)]}]}})}},

/* 4 */{name:'かっこのある計算',lv:'k',desc:'（　）の中 → { } の中 → かけ算・わり算 → たし算・ひき算。',
 gen:function(){return search(function(){var p=ri(5,30),q=ri(5,30),r=ri(2,9),s=pick([2,3,4,5,6,8]);var m=(p+q)*r,X=m+s*ri(2,12);if((X-m)%s)return null;var A1=(X-m)/s;
  var a=ri(3,12),d=ri(2,9),c=d*ri(2,9),b=c/d+ri(2,15),e=ri(5,60),A2=a*(b-c/d)+e;
  return {lead:'次の計算をしなさい。',
   parts:[{q:'｛'+X+'−（'+p+'＋'+q+'）×'+r+'｝÷'+s,ans:A1,steps:['（　）の中：'+p+'＋'+q+'＝'+(p+q),'｛　｝の中：'+X+'−'+(p+q)+'×'+r+'＝'+X+'−'+m+'＝'+(X-m),(X-m)+'÷'+s+'＝'+A1]},
    {q:a+'×（'+b+'−'+c+'÷'+d+'）＋'+e,ans:A2,hints:['（　）の中でも、わり算が先だよ。'],steps:['（　）の中のわり算：'+c+'÷'+d+'＝'+(c/d),'（　）の中：'+b+'−'+(c/d)+'＝'+(b-c/d),a+'×'+(b-c/d)+'＋'+e+'＝'+A2]}]}})}},

/* 5 */{name:'小数と分数のまじった計算',lv:'y1',desc:'小数を分数になおすと、約分できて計算が楽になる。',note:NOTE,
 gen:function(){return search(function(){var D1=pick(DEC),D2=pick(DEC),D3=pick(DEC);var q1=ri(2,9),p1=ri(1,2*q1);var f1=F(p1,q1);if(f1.d===1)return null;
  var dd1=F(D1[1],D1[2]),R1=mul(dd1,f1);
  var q2=ri(2,9),p2=ri(1,2*q2),f2=F(p2,q2);if(f2.d===1)return null;var dd2=F(D2[1],D2[2]),R2=dv(f2,dd2);
  var q3=ri(2,9),p3=ri(1,3*q3),f3=F(p3,q3),dd3=F(D3[1],D3[2]);if(f3.d===1||val(f3)<=val(dd3))return null;var q4=ri(2,9),f4=F(ri(1,2*q4),q4);if(f4.d===1)return null;var R3=mul(sub(f3,dd3),f4);
  if(R1.d>24||R2.d>24||R3.d>24||R2.n>200)return null;
  return {lead:'次の計算をしなさい。',note:NOTE,
   parts:[{qh:ex(fmt(D1[0])+' × '+fr(f1)),ans:val(R1),ansText:at(R1),steps:[fmt(D1[0])+'＝'+ft(dd1),ft(dd1)+'×'+ft(f1)+'＝'+ft(R1)]},
    {qh:ex(fr(f2)+' ÷ '+fmt(D2[0])),ans:val(R2),ansText:at(R2),hints:['わり算は、わる数の分子と分母を入れかえてかけ算にしよう。'],steps:[fmt(D2[0])+'＝'+ft(dd2),ft(f2)+'÷'+ft(dd2)+'＝'+ft(f2)+'×'+dd2.d+'/'+dd2.n,'＝'+ft(R2)]},
    {qh:ex('（'+fr(f3)+' − '+fmt(D3[0])+'）× '+fr(f4)),ans:val(R3),ansText:at(R3),steps:[fmt(D3[0])+'＝'+ft(dd3),'（　）の中：'+ft(f3)+'−'+ft(dd3)+'＝'+ft(sub(f3,dd3)),ft(sub(f3,dd3))+'×'+ft(f4)+'＝'+ft(R3)]}]}})}},

/* 6 */{name:'□を求める計算（分数・小数）',lv:'y1',desc:'山手学院の大問1(2)の形。最後にした計算から逆にもどす。',note:NOTE,
 gen:function(){return search(function(){var X=F(ri(1,20),pick([1,2,3,4,5,6])),k=F(ri(1,9),ri(2,9));if(k.d===1)return null;var c=F(ri(1,9),pick([1,2,3,4,6]));var d=add(mul(X,k),c);if(d.d>36)return null;
  var x=ri(12,99),y=ri(1,x-2),qq=pick([0.2,0.4,0.5,0.8,1.25,2.5]),r=((x-y)/10)/qq;if(Math.abs(r*1000-Math.round(r*1000))>1e-9)return null;
  return {lead:'次の□にあてはまる数を求めなさい。',note:NOTE,
   parts:[{qh:ex('□ × '+fr(k)+' ＋ '+fr(c)+' ＝ '+fr(d)),ans:val(X),ansText:at(X),steps:['＋'+ft(c)+'をもどす：□×'+ft(k)+'＝'+ft(d)+'−'+ft(c)+'＝'+ft(sub(d,c)),'×'+ft(k)+'をもどす：□＝'+ft(sub(d,c))+'÷'+ft(k)+'＝'+ft(X)]},
    {qh:ex('（□ − '+fmt(y/10)+'）÷ '+fmt(qq)+' ＝ '+fmt(r)),ans:x/10,steps:['÷'+fmt(qq)+'をもどす：□−'+fmt(y/10)+'＝'+fmt(r)+'×'+fmt(qq)+'＝'+fmt((x-y)/10),'−'+fmt(y/10)+'をもどす：□＝'+fmt((x-y)/10)+'＋'+fmt(y/10)+'＝'+fmt(x/10)]}]}})}},

/* 7 */{name:'計算のくふう',lv:'y2',desc:'同じ数をまとめる（分配法則）。3.14や西暦の問題で大きく時間をかせげる。',
 gen:function(){return search(function(){var t=pick([10,20,30,40,50,100]),a=ri(5,40),c=ri(2,20),b=t-a+c;if(b<=1)return null;
  var Y=2027,u=ri(3,9),v=u-ri(1,3),x=ri(11,89),m=pick([12,25,36,48,125]);
  return {lead:'くふうして、次の計算をしなさい。',
   parts:[{q:'3.14×'+a+'＋3.14×'+b+'−3.14×'+c,ans:3.14*t,hints:['3.14がどれにもかかっているね。まとめてみよう。'],steps:['3.14×（'+a+'＋'+b+'−'+c+'）','＝3.14×'+t+'＝'+fmt(3.14*t)]},
    {q:Y+'×'+u+'−'+Y+'×'+v,ans:Y*(u-v),hints:[Y+'でまとめると、かっこの中が小さくなるよ。'],steps:[Y+'×（'+u+'−'+v+'）','＝'+Y+'×'+(u-v)+'＝'+(Y*(u-v))]},
    {q:x+'×'+m+'＋'+(100-x)+'×'+m,ans:100*m,steps:['（'+x+'＋'+(100-x)+'）×'+m,'＝100×'+m+'＝'+(100*m)]}]}})}}
];
/* ADD8：8レベルにそろえるために追加 */
steps.splice(6,0,{name:'□を求める（かっこが2重）',lv:'y1',desc:'外がわのかっこから順にもどす。いちばん最後にした計算が、いちばん最初にもどす計算。',note:NOTE,
 gen:function(){return search(function(){var X=F(ri(2,30),pick([2,3,4,5,6])),p=F(ri(1,9),pick([2,3,4,6]));var y=sub(X,p);if(y.n<=0)return null;var k=pick([2,3,4,5,6]),q=F(ri(1,9),pick([1,2,3,4,6])),m=pick([2,3,4,5]);var inner=add(mul(y,F(k)),q),d=dv(inner,F(m));if(d.d>24||d.n>200)return null;
  var x=ri(11,60)/10,b=pick([0.5,0.25,1.5,2.5,0.4]),c=ri(1,Math.floor(x*b*10)-1)/10,inn=Math.round((x*b-c)*1000)/1000;if(inn<=0)return null;var e=ri(1,30)/10,a=Math.round((inn+e)*1000)/1000;
  return {lead:'次の□にあてはまる数を求めなさい。',note:NOTE,
   parts:[{qh:ex('｛（□ − '+fr(p)+'）× '+k+' ＋ '+fr(q)+'｝÷ '+m+' ＝ '+fr(d)),ans:val(X),ansText:at(X),hints:['いちばん外がわの「÷'+m+'」からもどそう。'],steps:['÷'+m+'をもどす：（□−'+ft(p)+'）×'+k+'＋'+ft(q)+'＝'+ft(d)+'×'+m+'＝'+ft(inner),'＋'+ft(q)+'をもどす：（□−'+ft(p)+'）×'+k+'＝'+ft(sub(inner,q)),'×'+k+'をもどす：□−'+ft(p)+'＝'+ft(y),'−'+ft(p)+'をもどす：□＝'+ft(X)]},
    {qh:ex(fmt(a)+' −（□ × '+fmt(b)+' − '+fmt(c)+'）＝ '+fmt(e)),ans:x,hints:['かっこ全体を1つのかたまりと見る。'+fmt(a)+'からいくつひくと'+fmt(e)+'？'],steps:['かっこの中：'+fmt(a)+'−'+fmt(e)+'＝'+fmt(inn),'□×'+fmt(b)+'＝'+fmt(inn)+'＋'+fmt(c)+'＝'+fmt(Math.round(x*b*1000)/1000),'□＝'+fmt(Math.round(x*b*1000)/1000)+'÷'+fmt(b)+'＝'+fmt(x)]}]}})}});
DH.boot({id:'keisan',icon:'✏️',title:'計算',lead:'整数・小数のウォームアップから、計算のくふうまで8レベル。',steps:steps});
})();
