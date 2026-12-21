(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,gcd=DH.gcd,lcm=DH.lcm,S=DH.S;
function divs(n){var d=[];for(var i=1;i<=n;i++)if(n%i===0)d.push(i);return d}
function sum(a){return a.reduce(function(s,x){return s+x},0)}
function cnt(A,B,k){return Math.floor(B/k)-Math.floor((A-1)/k)}
function frt(n,d){var g=gcd(n,d);n/=g;d/=g;if(d===1)return String(n);if(n>d){var w=Math.floor(n/d);return w+'と'+(n-w*d)+'/'+d+'（'+n+'/'+d+'）'}return n+'/'+d}

var steps=[
/* 1 */{name:'約数を書き出す',lv:'w',desc:'約数のウォームアップ。かけ算のペアで書き出すと、もれがない。',
 gen:function(){var N=pick([12,18,20,24,28,30,32,36,40,42,45,48,50,54,56,60,72]),d=divs(N),pairs=[];for(var i=0;i<d.length&&d[i]*d[i]<=N;i++)pairs.push(d[i]+'×'+(N/d[i]));
  return {lead:N+'の約数について、次の問いに答えなさい。',
   parts:[{q:N+'の約数は、全部で何こありますか。',ans:d.length,unit:'こ',hints:['「□×□＝'+N+'」になるペアをさがそう。1×'+N+'から始めるよ。'],steps:['かけ算のペア：'+pairs.join('、'),'約数：'+d.join('、'),'全部で'+d.length+'こ']},
    {q:N+'の約数をすべてたすと、いくつですか。',ans:sum(d),steps:[d.join('＋')+'＝'+sum(d)]}]}}},

/* 2 */{name:'公約数と公倍数',lv:'w',desc:'最大公約数と最小公倍数。すだれ算（れんじょ法）で求められる。',
 gen:function(){return search(function(){var g=ri(2,12),x=ri(2,9),y=ri(2,9);if(x===y||gcd(x,y)>1)return null;var a=g*x,b=g*y;if(a>99||b>99)return null;
  return {lead:a+'と'+b+'について、次の問いに答えなさい。',
   parts:[{q:a+'と'+b+'の最大公約数は何ですか。',ans:g,steps:['すだれ算：'+a+'と'+b+'を共通の数でわっていく','わった数をかけると最大公約数 → '+g,'（'+a+'＝'+g+'×'+x+'、'+b+'＝'+g+'×'+y+'）']},
    {q:a+'と'+b+'の最小公倍数は何ですか。',ans:g*x*y,steps:['最大公約数×のこりの数','＝'+g+'×'+x+'×'+y+'＝'+(g*x*y)]},
    {q:a+'と'+b+'の公約数は、全部で何こありますか。',ans:divs(g).length,unit:'こ',hints:['公約数は、最大公約数の約数だよ。'],steps:['公約数＝最大公約数'+g+'の約数','→ '+divs(g).join('、')+'の'+divs(g).length+'こ']}]}})}},

/* 3 */{name:'倍数の個数',lv:'k',desc:'1から□までにある○の倍数の個数は、□÷○の商。',
 gen:function(){return search(function(){var a=ri(2,9),b=ri(3,12);if(a===b||b%a===0||a%b===0)return null;var N=ri(60,300),L=lcm(a,b);if(L>N/2)return null;
  return {lead:'1から'+N+'までの整数について、次の問いに答えなさい。',
   parts:[{q:a+'の倍数は何こありますか。',ans:Math.floor(N/a),unit:'こ',steps:[N+'÷'+a+'＝'+Math.floor(N/a)+'あまり'+(N%a),'商が個数 → '+Math.floor(N/a)+'こ']},
    {q:b+'の倍数は何こありますか。',ans:Math.floor(N/b),unit:'こ',steps:[N+'÷'+b+'＝'+Math.floor(N/b)+'あまり'+(N%b)]},
    {q:a+'の倍数でもあり、'+b+'の倍数でもある数は何こありますか。',ans:Math.floor(N/L),unit:'こ',hints:['両方の倍数は、'+a+'と'+b+'の最小公倍数の倍数だよ。'],steps:['最小公倍数は'+L,N+'÷'+L+'＝'+Math.floor(N/L)+'あまり'+(N%L)]}]}})}},

/* 4 */{name:'ベン図で倍数を数える',lv:'y1',desc:'山手学院2023・2024年度の形。重なりを引いて「または」「どちらでもない」を出す。',
 gen:function(){return search(function(){var a=ri(2,9),b=ri(3,12);if(a===b||b%a===0||a%b===0)return null;var L=lcm(a,b),A=ri(20,150),B=A+ri(80,300);if(L>(B-A)/2)return null;
  var ca=cnt(A,B,a),cb=cnt(A,B,b),cl=cnt(A,B,L),tot=B-A+1,or=ca+cb-cl,no=tot-or;
  var s='<rect x="10" y="10" width="340" height="180" rx="10" fill="#fff" stroke="#222" stroke-width="1.6"/>'+S.circle([145,108],52,{fill:'#00000008'})+S.circle([215,108],52,{fill:'#00000008'})+S.text([110,40],a+'の倍数',{size:13})+S.text([250,40],b+'の倍数',{size:13})+S.text([22,176],'全体：'+A+'〜'+B,{size:12,a:'start'});
  return {lead:A+'から'+B+'までの整数について、次の問いに答えなさい。',fig:S.svg(360,200,s,'ベン図'),
   parts:[{q:a+'の倍数は何こありますか。',ans:ca,unit:'こ',hints:['1から'+B+'までの個数から、1から'+(A-1)+'までの個数を引こう。'],steps:['1〜'+B+'：'+B+'÷'+a+'の商 '+Math.floor(B/a),'1〜'+(A-1)+'：'+(A-1)+'÷'+a+'の商 '+Math.floor((A-1)/a),Math.floor(B/a)+'−'+Math.floor((A-1)/a)+'＝'+ca]},
    {q:a+'の倍数または'+b+'の倍数である数は何こありますか。',ans:or,unit:'こ',hints:[b+'の倍数の個数と、両方の倍数（'+L+'の倍数）の個数も出そう。'],steps:[b+'の倍数：'+cb+'こ、'+L+'の倍数（重なり）：'+cl+'こ',ca+'＋'+cb+'−'+cl+'＝'+or]},
    {q:a+'の倍数でも'+b+'の倍数でもない数は何こありますか。',ans:no,unit:'こ',steps:['全部で '+B+'−'+A+'＋1＝'+tot+'こ',tot+'−'+or+'＝'+no]}]}})}},

/* 5 */{name:'あまりから、わる数を見つける',lv:'y1',desc:'山手学院2025年度の形。あまりを引くと、わり切れる数になる。',
 gen:function(){return search(function(){var g=ri(6,24),r1=ri(1,g-1),r2=ri(1,g-1),X=g*ri(4,15)+r1,Y=g*ri(4,15)+r2;if(X===Y)return null;var G=gcd(X-r1,Y-r2);if(G!==g)return null;var c=divs(G).filter(function(d){return d>Math.max(r1,r2)});if(c.length<2)return null;
  return {lead:'ある整数□で'+X+'をわると'+r1+'あまり、'+Y+'をわると'+r2+'あまります。次の問いに答えなさい。',
   parts:[{q:X+'から'+r1+'を引いた'+(X-r1)+'は、□でわり切れます。同じように、'+Y+'からあまりを引くと、□でわり切れる数になります。その数は何ですか。',ans:Y-r2,hints:[Y+'をわったあまりは'+r2+'だったね。'],steps:['あまりを引くと、わり切れる数になる',Y+'−'+r2+'＝'+(Y-r2)]},
    {q:'□にあてはまる整数のうち、いちばん大きい数は何ですか。',ans:G,hints:['□は、'+(X-r1)+'と'+(Y-r2)+'の両方をわり切る数。'],steps:[X+'−'+r1+'＝'+(X-r1)+'、'+Y+'−'+r2+'＝'+(Y-r2)+' は□でわり切れる','□は'+(X-r1)+'と'+(Y-r2)+'の公約数','いちばん大きいのは最大公約数 '+G]},
    {q:'□にあてはまる整数は、全部で何こありますか。',ans:c.length,unit:'こ',hints:['公約数のうち、あまり（'+Math.max(r1,r2)+'）より大きいものだけが□になれるよ。'],steps:['公約数：'+divs(G).join('、'),'わる数はあまりより大きいので、'+Math.max(r1,r2)+'より大きいもの','→ '+c.join('、')+' の'+c.length+'こ']}]}})}},

/* 6 */{name:'タイルのしきつめ',lv:'y1',desc:'正方形でしきつめる→最大公約数。長方形をならべて正方形→最小公倍数。',
 gen:function(){return search(function(){var g=ri(3,15),x=ri(2,9),y=ri(2,9);if(x===y||gcd(x,y)>1)return null;var W=g*x,H=g*y;if(W>150||H>150)return null;
  var w=ri(2,12),h=ri(2,12);if(w===h||w%h===0||h%w===0)return null;var L=lcm(w,h);if(L>60)return null;
  var sc=Math.min(260/W,140/H),s='<rect x="20" y="14" width="'+DH.fmt(W*sc)+'" height="'+DH.fmt(H*sc)+'" fill="#fff" stroke="#222" stroke-width="2"/>'+S.text([20+W*sc/2,14+H*sc+16],W+'cm',{size:13})+S.text([20+W*sc+26,14+H*sc/2],H+'cm',{size:13});
  return {lead:'たて'+H+'cm、横'+W+'cmの長方形の板があります。次の問いに答えなさい。',fig:S.svg(Math.round(20+W*sc+60),Math.round(14+H*sc+30),s,'長方形の板'),
   parts:[{q:'この板に、同じ大きさの正方形のタイルをすきまなくしきつめます。できるだけ大きいタイルを使うとき、タイルの1辺は何cmですか。',ans:g,unit:'cm',hints:['タイルの1辺は、'+H+'も'+W+'もわり切る長さ。'],steps:['1辺は'+H+'と'+W+'の公約数','いちばん大きいのは最大公約数 '+g+'cm']},
    {q:'（1）のとき、タイルは何まいいりますか。',ans:x*y,unit:'まい',steps:['横に '+W+'÷'+g+'＝'+x+'まい、たてに '+H+'÷'+g+'＝'+y+'まい',x+'×'+y+'＝'+(x*y)+'まい']},
    {q:'こんどは、たて'+h+'cm、横'+w+'cmの長方形のカードを同じ向きにすきまなくならべて、できるだけ小さい正方形をつくります。正方形の1辺は何cmですか。',ans:L,unit:'cm',hints:['正方形の1辺は、'+h+'でも'+w+'でもわり切れる長さ。'],steps:['1辺は'+h+'と'+w+'の公倍数','いちばん小さいのは最小公倍数 '+L+'cm']}]}})}},

/* 7 */{name:'カードのうら返し（約数の個数）',lv:'y2',desc:'山手学院2025年度の形。うら返す回数＝約数の個数。約数が奇数こ→平方数。',
 gen:function(){return search(function(){var N=ri(30,120),m=ri(12,N);var dm=divs(m).length;var sq=Math.floor(Math.sqrt(N));var p2=0;for(var p=2;p*p<=N;p++){if(divs(p).length===2)p2++}if(p2<2)return null;
  return {lead:'1から'+N+'までの番号が書かれたカードが1まいずつ、すべて表を上にしてならんでいます。1回目は1の倍数、2回目は2の倍数、3回目は3の倍数、…と、'+N+'回目まで、その倍数の番号のカードをすべてうら返します。次の問いに答えなさい。',
   parts:[{q:m+'のカードは、全部で何回うら返されますか。',ans:dm,unit:'回',hints:[m+'のカードは、'+m+'をわり切る数の回にうら返されるよ。'],steps:[m+'がその数の倍数になる回 → '+m+'の約数の回',m+'の約数：'+divs(m).join('、'),dm+'回']},
    {q:'さいごに、うらになっているカードは何まいですか。',ans:sq,unit:'まい',hints:['うら返す回数が奇数ならうら。約数の個数が奇数になるのは、どんな数かな？','約数はふつうペアで出てくる。ペアができないのは「□×□」の数（平方数）。'],steps:['約数の個数が奇数の数がうらになる','約数の個数が奇数 → 同じ数どうしのかけ算（平方数）','1、4、9、…、'+(sq*sq)+' の'+sq+'まい']},
    {q:'ちょうど3回うら返されたカードは何まいですか。',ans:p2,unit:'まい',hints:['約数がちょうど3こ。平方数のうち、約数が1と□と□×□だけの数だよ。'],steps:['約数が3こ → 素数×素数（同じ素数）の数','4、9、25、49、…のうち'+N+'以下','→ '+p2+'まい']}]}})}},

/* 8 */{name:'約数の和と逆数の和',lv:'y2',desc:'山手学院2021年度の形。逆数の和は、約数の和÷もとの数になる。',
 gen:function(){var N=pick([6,8,10,12,15,16,18,20,24,28,30]),d=divs(N),s=sum(d),k=pick([3,4,6,8]);var mn=1;while(divs(mn).length!==k)mn++;
  return {lead:'整数の約数について、次の問いに答えなさい。',note:'分数で答えるときは 7/4 のように、横の「／」ボタンを使って入力します。',
   parts:[{q:N+'の約数をすべてたすと、いくつですか。',ans:s,steps:[d.join('＋')+'＝'+s]},
    {q:N+'の約数の逆数をすべてたすと、いくつですか。（例：2の逆数は1/2）',ans:s/N,ansText:frt(s,N),hints:['分母を'+N+'にそろえてみよう。1/'+d[1]+'＝'+(N/d[1])+'/'+N+' のように、分子に約数が出てくるよ。'],steps:['分母を'+N+'にそろえると、分子は'+N+'の約数がならぶ','分子の和は（1）の'+s,s+'/'+N+'＝'+frt(s,N)]},
    {q:'約数がちょうど'+k+'こある整数のうち、いちばん小さい数は何ですか。',ans:mn,hints:['小さい数から順に、約数の個数を調べよう。'],steps:['小さい順に約数の個数を数える',mn+'の約数：'+divs(mn).join('、')+'（'+k+'こ）']}]}}}
];
DH.boot({id:'yakusu',icon:'🔢',title:'約数と倍数',lead:'約数のウォームアップから、カードのうら返しまで8ステップ。',steps:steps});
})();
