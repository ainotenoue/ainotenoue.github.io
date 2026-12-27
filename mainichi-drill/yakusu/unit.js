(function(){
function mul(n,L){var r=[];for(var k=n;k<=L+n*2;k+=n)r.push(k);return r}
var ri=DH.ri,pick=DH.pick,search=DH.search,gcd=DH.gcd,lcm=DH.lcm,S=DH.S;
function divs(n){var d=[];for(var i=1;i<=n;i++)if(n%i===0)d.push(i);return d}
function sum(a){return a.reduce(function(s,x){return s+x},0)}
function cnt(A,B,k){return Math.floor(B/k)-Math.floor((A-1)/k)}
function frt(n,d){var g=gcd(n,d);n/=g;d/=g;if(d===1)return String(n);if(n>d){var w=Math.floor(n/d);return w+'と'+(n-w*d)+'/'+d+'（'+n+'/'+d+'）'}return n+'/'+d}

var steps=[
/* 1 */{name:'約数を書き出す',lv:'w',desc:'約数のウォームアップ。かけ算のペアで書き出すと、もれがない。',
 gen:function(){var N=pick([12,18,20,24,28,30,32,36,40,42,45,48,50,54,56,60,72]),d=divs(N),pairs=[];for(var i=0;i<d.length&&d[i]*d[i]<=N;i++)pairs.push(d[i]+'×'+(N/d[i]));
  return {lead:N+'の約数について、次の問いに答えなさい。',
   parts:[{q:N+'の約数は、全部で何個ありますか。',ans:d.length,unit:'個',hints:['「□×□＝'+N+'」になるペアを探す。1×'+N+'から始める。'],steps:['かけ算のペア：'+pairs.join('、'),'約数：'+d.join('、'),'全部で'+d.length+'個']},
    {q:N+'の約数を全て足すと、いくつですか。',ans:sum(d),steps:[d.join('＋')+'＝'+sum(d)]}]}}},

/* 2 */{name:'公約数と公倍数',lv:'w',desc:'最大公約数と最小公倍数。すだれ算（れんじょ法）で求められる。',
 gen:function(){return search(function(){var g=ri(2,12),x=ri(2,9),y=ri(2,9);if(x===y||gcd(x,y)>1)return null;var a=g*x,b=g*y;if(a>99||b>99)return null;
  return {lead:a+'と'+b+'について、次の問いに答えなさい。',
   parts:[{q:a+'と'+b+'の最大公約数は何ですか。',ans:g,steps:['すだれ算：'+a+'と'+b+'を共通の数で割っていく','わった数をかけると最大公約数 → '+g,'（'+a+'＝'+g+'×'+x+'、'+b+'＝'+g+'×'+y+'）']},
    {q:a+'と'+b+'の最小公倍数は何ですか。',ans:g*x*y,steps:['最大公約数×残りの数','＝'+g+'×'+x+'×'+y+'＝'+(g*x*y)]},
    {q:a+'と'+b+'の公約数は、全部で何個ありますか。',ans:divs(g).length,unit:'個',hints:['公約数は、最大公約数の約数。'],steps:['公約数＝最大公約数'+g+'の約数','→ '+divs(g).join('、')+'の'+divs(g).length+'個']}]}})}},

/* 3 */{name:'倍数の個数',lv:'k',desc:'1から□までにある○の倍数の個数は、□÷○の商。',
 gen:function(){return search(function(){var a=ri(2,9),b=ri(3,12);if(a===b||b%a===0||a%b===0)return null;var N=ri(60,300),L=lcm(a,b);if(L>N/2)return null;
  return {lead:'1から'+N+'までの整数について、次の問いに答えなさい。',
   parts:[{q:a+'の倍数は何個ありますか。',ans:Math.floor(N/a),unit:'個',steps:[N+'÷'+a+'＝'+Math.floor(N/a)+'余り'+(N%a),'商が個数 → '+Math.floor(N/a)+'個']},
    {q:b+'の倍数は何個ありますか。',ans:Math.floor(N/b),unit:'個',steps:[N+'÷'+b+'＝'+Math.floor(N/b)+'余り'+(N%b)]},
    {q:a+'の倍数でもあり、'+b+'の倍数でもある数は何個ありますか。',ans:Math.floor(N/L),unit:'個',hints:['両方の倍数は、'+a+'と'+b+'の最小公倍数の倍数。'],steps:['最小公倍数は'+L,N+'÷'+L+'＝'+Math.floor(N/L)+'余り'+(N%L)]}]}})}},

/* 4 */{name:'ベン図で倍数を数える',lv:'y1',desc:'山手学院2023・2024年度の形。重なりを引いて「または」「どちらでもない」を出す。',
 gen:function(){return search(function(){var a=ri(2,9),b=ri(3,12);if(a===b||b%a===0||a%b===0)return null;var L=lcm(a,b),A=ri(20,150),B=A+ri(80,300);if(L>(B-A)/2)return null;
  var ca=cnt(A,B,a),cb=cnt(A,B,b),cl=cnt(A,B,L),tot=B-A+1,or=ca+cb-cl,no=tot-or;
  var s='<rect x="10" y="10" width="340" height="180" rx="10" fill="#fff" stroke="#222" stroke-width="1.6"/>'+S.circle([145,108],52,{fill:'#00000008'})+S.circle([215,108],52,{fill:'#00000008'})+S.text([110,40],a+'の倍数',{size:13})+S.text([250,40],b+'の倍数',{size:13})+S.text([22,176],'全体：'+A+'〜'+B,{size:12,a:'start'});
  return {lead:A+'から'+B+'までの整数について、次の問いに答えなさい。',fig:S.svg(360,200,s,'ベン図'),
   parts:[{q:a+'の倍数は何個ありますか。',ans:ca,unit:'個',hints:['1から'+B+'までの個数から、1から'+(A-1)+'までの個数を引く。'],steps:['1〜'+B+'：'+B+'÷'+a+'の商 '+Math.floor(B/a),'1〜'+(A-1)+'：'+(A-1)+'÷'+a+'の商 '+Math.floor((A-1)/a),Math.floor(B/a)+'−'+Math.floor((A-1)/a)+'＝'+ca]},
    {q:a+'の倍数または'+b+'の倍数である数は何個ありますか。',ans:or,unit:'個',hints:[b+'の倍数の個数と、両方の倍数（'+L+'の倍数）の個数も出す。'],steps:[b+'の倍数：'+cb+'個、'+L+'の倍数（重なり）：'+cl+'個',ca+'＋'+cb+'−'+cl+'＝'+or]},
    {q:a+'の倍数でも'+b+'の倍数でもない数は何個ありますか。',ans:no,unit:'個',steps:['全部で '+B+'−'+A+'＋1＝'+tot+'個',tot+'−'+or+'＝'+no]}]}})}},

/* 5 */{name:'余りから、割る数を見つける',lv:'y1',desc:'山手学院2025年度の形。余りを引くと、割り切れる数になる。',
 gen:function(){return search(function(){var g=ri(6,24),r1=ri(1,g-1),r2=ri(1,g-1),X=g*ri(4,15)+r1,Y=g*ri(4,15)+r2;if(X===Y)return null;var G=gcd(X-r1,Y-r2);if(G!==g)return null;var c=divs(G).filter(function(d){return d>Math.max(r1,r2)});if(c.length<2)return null;
  return {lead:'ある整数□で'+X+'を割ると'+r1+'余り、'+Y+'を割ると'+r2+'余ります。次の問いに答えなさい。',
   parts:[{q:X+'から'+r1+'を引いた'+(X-r1)+'は、□で割り切れます。同じように、'+Y+'から余りを引くと、□で割り切れる数になります。その数は何ですか。',ans:Y-r2,hints:[Y+'を割った余りは'+r2+'。'],steps:['余りを引くと、割り切れる数になる',Y+'−'+r2+'＝'+(Y-r2)]},
    {q:'□に当てはまる整数のうち、一番大きい数は何ですか。',ans:G,hints:['□は、'+(X-r1)+'と'+(Y-r2)+'の両方を割り切る数。'],steps:[X+'−'+r1+'＝'+(X-r1)+'、'+Y+'−'+r2+'＝'+(Y-r2)+' は□で割り切れる','□は'+(X-r1)+'と'+(Y-r2)+'の公約数','一番大きいのは最大公約数 '+G]},
    {q:'□に当てはまる整数は、全部で何個ありますか。',ans:c.length,unit:'個',hints:['公約数のうち、余り（'+Math.max(r1,r2)+'）より大きいものだけが□になれる。'],steps:['公約数：'+divs(G).join('、'),'割る数は余りより大きいので、'+Math.max(r1,r2)+'より大きいもの','→ '+c.join('、')+' の'+c.length+'個']}]}})}},

/* 6 */{name:'タイルのしきつめ',lv:'y1',desc:'正方形でしきつめる→最大公約数。長方形を並べて正方形→最小公倍数。',
 gen:function(){return search(function(){var g=ri(3,15),x=ri(2,9),y=ri(2,9);if(x===y||gcd(x,y)>1)return null;var W=g*x,H=g*y;if(W>150||H>150)return null;
  var w=ri(2,12),h=ri(2,12);if(w===h||w%h===0||h%w===0)return null;var L=lcm(w,h);if(L>60)return null;
  var sc=Math.min(260/W,140/H),s='<rect x="20" y="14" width="'+DH.fmt(W*sc)+'" height="'+DH.fmt(H*sc)+'" fill="#fff" stroke="#222" stroke-width="2"/>'+S.text([20+W*sc/2,14+H*sc+16],W+'cm',{size:13})+S.text([20+W*sc+26,14+H*sc/2],H+'cm',{size:13});
  return {lead:'縦'+H+'cm、横'+W+'cmの長方形の板があります。次の問いに答えなさい。',fig:S.svg(Math.round(20+W*sc+60),Math.round(14+H*sc+30),s,'長方形の板'),
   parts:[{q:'この板に、同じ大きさの正方形のタイルをすきまなくしきつめます。できるだけ大きいタイルを使うとき、タイルの1辺は何cmですか。',ans:g,unit:'cm',hints:['タイルの1辺は、'+H+'も'+W+'も割り切る長さ。'],steps:['1辺は'+H+'と'+W+'の公約数','一番大きいのは最大公約数 '+g+'cm'],
     guide:['正方形のタイルの1辺は、縦の'+H+'cmも横の'+W+'cmも、ぴったり割り切る長さ（割り切れないと、はしにすきまができる）。','つまり、'+H+'と'+W+'の公約数。',H+'の約数：'+divs(H).join('、'),W+'の約数：'+divs(W).join('、'),{t:'両方に入っている数で一番大きいのは□',a:g},'これが'+H+'と'+W+'の最大公約数。']},
    {q:'（1）のとき、タイルは何枚要りますか。',ans:x*y,unit:'枚',steps:['横に '+W+'÷'+g+'＝'+x+'枚、縦に '+H+'÷'+g+'＝'+y+'枚',x+'×'+y+'＝'+(x*y)+'枚'],
     guide:[{t:'横に並ぶ枚数：'+W+'÷'+g+'＝□枚',a:x},{t:'縦に並ぶ枚数：'+H+'÷'+g+'＝□枚',a:y},{t:'全部で '+x+'×'+y+'＝□枚',a:x*y}]},
    {q:'こんどは、縦'+h+'cm、横'+w+'cmの長方形のカードを同じ向きにすきまなく並べて、できるだけ小さい正方形を作ります。正方形の1辺は何cmですか。',ans:L,unit:'cm',hints:['正方形の1辺は、'+h+'でも'+w+'でも割り切れる長さ。'],steps:['1辺は'+h+'と'+w+'の公倍数','一番小さいのは最小公倍数 '+L+'cm'],
     guide:['カードを縦に何枚か重ねた長さは、'+h+'の倍数。横に何枚か並べた長さは、'+w+'の倍数。','正方形は縦と横が同じ長さなので、1辺は'+h+'の倍数でもあり'+w+'の倍数でもある（公倍数）。',h+'の倍数：'+mul(h,L).join('、')+'、…',w+'の倍数：'+mul(w,L).join('、')+'、…',{t:'両方に入っている数で一番小さいのは□',a:L}]}]}})}},

/* 7 */{name:'カードの裏返し（約数の個数）',lv:'y2',desc:'山手学院2025年度の形。裏返す回数＝約数の個数。約数が奇数個→平方数。',
 gen:function(){return search(function(){var N=ri(30,120),m=ri(12,N);var dm=divs(m).length;var sq=Math.floor(Math.sqrt(N));var p2=0;for(var p=2;p*p<=N;p++){if(divs(p).length===2)p2++}if(p2<2)return null;
  return {lead:'1から'+N+'までの番号が書かれたカードが1枚ずつ、全て表を上にして並んでいます。1回目は1の倍数、2回目は2の倍数、3回目は3の倍数、…と、'+N+'回目まで、その倍数の番号のカードを全て裏返します。次の問いに答えなさい。',
   parts:[{q:m+'のカードは、全部で何回裏返されますか。',ans:dm,unit:'回',hints:[m+'のカードは、'+m+'を割り切る数の回に裏返される。'],steps:[m+'がその数の倍数になる回 → '+m+'の約数の回',m+'の約数：'+divs(m).join('、'),dm+'回'],
     guide:[m+'のカードが裏返されるのは、'+m+'が「その回の数」の倍数になっている回。','例：6のカードは、1回目・2回目・3回目・6回目に裏返される。1、2、3、6は、6の約数。','つまり、裏返される回数＝'+m+'の約数の個数。','約数は「1×'+m+'」のように、かけて'+m+'になるペアをさがすと、もれなく見つかる。',{t:m+'の約数を全部書き出すと、個数は□個',a:dm}]},
    {q:'さいごに、裏になっているカードは何枚ですか。',ans:sq,unit:'枚',hints:['裏返す回数が奇数なら裏。約数の個数が奇数になるのは、どんな数か。','約数はふつうペアで出てくる。ペアができないのは「□×□」の数（平方数）。'],steps:['約数の個数が奇数の数が裏になる','約数の個数が奇数 → 同じ数どうしのかけ算（平方数）','1、4、9、…、'+(sq*sq)+' の'+sq+'枚'],
     guide:['表から始めて、1回裏返すと裏、2回で表、3回で裏…。奇数回裏返したカードが裏になる。','裏返す回数は約数の個数なので、約数の個数が奇数のカードをさがす。',{t:'12の約数は 1、2、3、4、6、12。個数は□個',a:6},'12は偶数回なので、表にもどる。',{t:'9の約数は 1、3、9。個数は□個',a:3},'9は奇数回なので、裏になる。','約数はふつう「1と12」「2と6」「3と4」のようにペアで見つかるので、偶数個になる。','9は「1と9」と「3と3」。3は相手が自分なので1個しか数えない。だから奇数個になる。','→ 約数が奇数個になるのは、同じ数どうしのかけ算（□×□）でできる数。','1×1＝1、2×2＝4、3×3＝9、… と順に調べる。',{t:'□×□が'+N+'以下になる、一番大きい□は {}',a:sq},{t:'答え：□枚',a:sq}]},
    {q:'ちょうど3回裏返されたカードは何枚ですか。',ans:p2,unit:'枚',hints:['約数がちょうど3個。平方数のうち、約数が1と□と□×□だけの数。'],steps:['約数が3個 → 素数×素数（同じ素数）の数','4、9、25、49、…のうち'+N+'以下','→ '+p2+'枚'],
     guide:['ちょうど3回 → 約数がちょうど3個の数をさがす。','約数が奇数個なので、□×□の形の数（1、4、9、16、25、…）の中にある。',{t:'4の約数は 1、2、4。個数は□個',a:3},{t:'9の約数は 1、3、9。個数は□個',a:3},{t:'16の約数は 1、2、4、8、16。個数は□個',a:5},'16＝4×4 の4は素数ではないので、約数がふえる。','→ 約数が3個になるのは、2×2、3×3、5×5、7×7 のように「素数×同じ素数」の数。',{t:'2×2、3×3、5×5、7×7、11×11、… のうち、'+N+'以下のものは□個',a:p2},{t:'答え：□枚',a:p2}]}]}})}},

/* 8 */{name:'約数の和と逆数の和',lv:'y2',desc:'山手学院2021年度の形。逆数の和は、約数の和÷もとの数になる。',
 gen:function(){var N=pick([6,8,10,12,15,16,18,20,24,28,30]),d=divs(N),s=sum(d),k=pick([3,4,6,8]);var mn=1;while(divs(mn).length!==k)mn++;
  return {lead:'整数の約数について、次の問いに答えなさい。',note:'分数で答えるときは、横の「分の」ボタンを使って「4」「分の」「7」の順に入力します。',
   parts:[{q:N+'の約数を全て足すと、いくつですか。',ans:s,steps:[d.join('＋')+'＝'+s]},
    {q:N+'の約数の逆数を全て足すと、いくつですか。（例：2の逆数は1/2）',ans:s/N,ansText:frt(s,N),hints:['分母を'+N+'にそろえてみる。1/'+d[1]+'＝'+(N/d[1])+'/'+N+' のように、分子に約数が出てくる。'],steps:['分母を'+N+'にそろえると、分子は'+N+'の約数が並ぶ','分子の和は（1）の'+s,s+'/'+N+'＝'+frt(s,N)]},
    {q:'約数がちょうど'+k+'個ある整数のうち、一番小さい数は何ですか。',ans:mn,hints:['小さい数から順に、約数の個数を調べる。'],steps:['小さい順に約数の個数を数える',mn+'の約数：'+divs(mn).join('、')+'（'+k+'個）']}]}}}
];
DH.boot({id:'yakusu',icon:'🔢',title:'約数と倍数',lead:'約数のウォームアップから、カードの裏返しまで8レベル。',steps:steps});
})();
