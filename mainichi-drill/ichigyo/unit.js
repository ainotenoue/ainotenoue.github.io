(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,fmt=DH.fmt;
function r4(x){return Math.round(x*10000)/10000}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function table(head,rows){var s='<table class="tb" style="border-collapse:collapse;margin:6px auto;font-size:15px">';[head].concat(rows).forEach(function(r,i){s+='<tr>'+r.map(function(c){return '<td style="border:1.5px solid #555;padding:6px 12px;text-align:center;'+(i===0?'background:#f1f1f6;font-weight:700':'')+'">'+c+'</td>'}).join('')+'</tr>'});return s+'</table>'}
var steps=[
/* 1 */{name:'単位のかん算',lv:'w',desc:'一行題のウォームアップ。1km＝1000m、1m＝100cm、1kg＝1000g、1L＝10dL＝1000mL、1m²＝10000cm²。',
 gen:function(){var T=[
  function(){var a=pick([1.2,2,3.5,0.8,4.25,0.06]);return {q:fmt(a)+'kmは何mですか。',ans:r4(a*1000),unit:'m',steps:['1km＝1000m',fmt(a)+'×1000＝'+fmt(r4(a*1000))]}},
  function(){var a=pick([2,0.3,1.5,0.07]);return {q:fmt(a)+'kmは何cmですか。',ans:r4(a*100000),unit:'cm',hints:['1km＝1000m、1m＝100cm だから 1km＝100000cm。'],steps:[fmt(a)+'km＝'+fmt(r4(a*1000))+'m',fmt(r4(a*1000))+'×100＝'+fmt(r4(a*100000))]}},
  function(){var a=pick([350,1200,85,2050]);return {q:a+'gは何kgですか。',ans:r4(a/1000),unit:'kg',steps:[a+'÷1000＝'+fmt(r4(a/1000))]}},
  function(){var a=pick([1.5,0.4,2.3,0.08]);return {q:fmt(a)+'Lは何mLですか。',ans:r4(a*1000),unit:'mL',steps:['1L＝1000mL',fmt(a)+'×1000＝'+fmt(r4(a*1000))]}},
  function(){var a=pick([3,25,180,7]);return {q:a+'dLは何Lですか。',ans:r4(a/10),unit:'L',steps:['1L＝10dL',a+'÷10＝'+fmt(r4(a/10))]}},
  function(){var a=pick([0.5,2,1.2,0.03]);return {q:fmt(a)+'m²は何cm²ですか。',ans:r4(a*10000),unit:'cm²',hints:['1m²は1辺100cmの正方形 → 100×100＝10000cm²。'],steps:['1m²＝10000cm²',fmt(a)+'×10000＝'+fmt(r4(a*10000))]}},
  function(){var a=pick([2000,500,1500]);return {q:a+'cm³は何Lですか。',ans:r4(a/1000),unit:'L',steps:['1L＝1000cm³',a+'÷1000＝'+fmt(r4(a/1000))]}}];
  return {lead:'次の問いに答えなさい。',parts:shuffle(T).slice(0,4).map(function(f){return f()})}}},

/* 2 */{name:'時刻と時間',lv:'w',desc:'60分で1時間くり上がる・くり下がる。時と分を分けて計算する。',
 gen:function(){return search(function(){var h=ri(7,11),m=ri(5,55),b=ri(m+1,Math.min(80,m+59)),mm=h*60+m-b,H=Math.floor(mm/60),M=mm%60;if(H<6||M<=0)return null;
  var a=ri(65,170),th=Math.floor(a/60),tm=a%60;if(!tm)return null;var x=ri(1,3),y=ri(5,55);
  return {lead:'時刻と時間について、次の問いに答えなさい。',
   parts:[{q:h+'時'+m+'分の'+b+'分前は、何時何分ですか。「時」を答えなさい。',ans:H,unit:'時',hints:[m+'分から'+b+'分はひけないので、1時間＝60分をくり下げよう。'],steps:[h+'時'+m+'分＝'+(h-1)+'時'+(m+60)+'分',(m+60)+'−'+b+'＝'+(m+60-b)+'（分）','→ '+H+'時'+M+'分']},
    {q:'（つづき）そのときの「分」を答えなさい。',ans:M,unit:'分',steps:[H+'時'+M+'分']},
    {q:a+'分は、何時間何分ですか。「分」を答えなさい（'+th+'時間□分）。',ans:tm,unit:'分',steps:[a+'÷60＝'+th+'あまり'+tm,'→ '+th+'時間'+tm+'分']},
    {q:x+'時間'+y+'分は何分ですか。',ans:x*60+y,unit:'分',steps:['60×'+x+'＋'+y+'＝'+(x*60+y)]}]}})}},

/* 3 */{name:'速さの単位',lv:'k',desc:'鎌倉国際R8の形。時速→分速は÷60、分速→秒速は÷60。kmとmもかえる。',
 gen:function(){return search(function(){var a=pick([3,6,9,12,15,18,24,30,36,45,48,54,60,72,90]),v=a*1000/60,s=v/60;if(!Number.isInteger(v))return null;var b=pick([60,80,120,150,240,300]);var c=pick([5,10,12,15,20,25]);
  return {lead:'速さを、べつの単位になおします。次の問いに答えなさい。',
   parts:[{q:'時速'+a+'kmは分速何mですか。',ans:v,unit:'m',hints:['まずkmをmに：'+a+'km＝'+(a*1000)+'m。1時間は60分。'],steps:['時速'+a+'km＝時速'+(a*1000)+'m',(a*1000)+'÷60＝'+v]},
    {q:'分速'+b+'mは時速何kmですか。',ans:r4(b*60/1000),unit:'km',steps:['1時間で '+b+'×60＝'+(b*60)+'m',(b*60)+'m＝'+fmt(r4(b*60/1000))+'km']},
    {q:'秒速'+c+'mは時速何kmですか。',ans:r4(c*3600/1000),unit:'km',hints:['1時間＝3600秒。'],steps:[c+'×3600＝'+(c*3600)+'m',(c*3600)+'m＝'+fmt(r4(c*3600/1000))+'km']}]}})}},

/* 4 */{name:'比例の式（y＝決まった数×x）',lv:'k',desc:'鎌倉国際で毎年出る形。xが2倍、3倍…になるとyも2倍、3倍…。y÷xがいつも同じ数。',
 gen:function(){var T=pick(['hishi','tax','tri','tape']),k,ctx,xn,yn,xu,yu;
  if(T==='hishi'){var d=pick([4,6,8,10,12,14]);k=d/2;ctx='一方の対角線の長さが'+d+'cmのひし形があります。もう一方の対角線の長さを x cm、面積を y cm² とします。';xu='cm';yu='cm²'}
  if(T==='tax'){k=1.1;ctx='消費税が10%のとき、税ぬきの代金 x 円の品物を買うと、税こみの代金は y 円になります。';xu='円';yu='円'}
  if(T==='tri'){k=3;ctx='正三角形の1辺の長さを x cm、まわりの長さを y cm とします。';xu='cm';yu='cm'}
  if(T==='tape'){var g=pick([12,15,18,24,35]);k=g;ctx='1mあたり'+g+'gのはり金があります。はり金の長さを x m、重さを y g とします。';xu='m';yu='g'}
  var x1=T==='tax'?pick([200,350,800,1200]):ri(3,15),y1=r4(k*x1),y2=T==='tax'?pick([330,550,880,1320]):r4(k*ri(16,30)),x2=r4(y2/k);
  return {lead:ctx+'次の問いに答えなさい。',
   parts:[{q:'y を x の式で表すと「y＝□×x」になります。□にあてはまる数を答えなさい。',ans:k,hints:['x が1のときの y を考えよう。'+(T==='hishi'?'ひし形の面積＝対角線×対角線÷2。':'')],steps:[T==='hishi'?'y＝'+(2*k)+'×x÷2 → y＝'+fmt(k)+'×x':T==='tax'?'10%の税を加える → 1＋0.1＝1.1':T==='tri'?'まわり＝1辺×3':'重さ＝'+k+'×長さ','□＝'+fmt(k)]},
    {q:'x が'+x1+'のとき、y はいくつですか。',ans:y1,unit:yu,steps:[fmt(k)+'×'+x1+'＝'+fmt(y1)]},
    {q:'y が'+fmt(y2)+'のとき、x はいくつですか。',ans:x2,unit:xu,steps:['□×x＝y だから x＝y÷□',fmt(y2)+'÷'+fmt(k)+'＝'+fmt(x2)]}]}}},

/* 5 */{name:'平均の基本',lv:'k',desc:'平均＝合計÷個数。合計＝平均×個数。この2つを行ったり来たり。',
 gen:function(){return search(function(){var n=ri(4,6),a=[];for(var i=0;i<n;i++)a.push(ri(55,98));var t=a.reduce(function(x,y){return x+y},0);if(t%n)return null;var av=t/n;var m=ri(4,8),av2=ri(120,260),x=ri(100,300);if((m*av2+x)%(m+1))return null;
  var labels=a.map(function(_,i){return (i+1)+'回目'});
  return {lead:'平均について、次の問いに答えなさい。',fig:table([''].concat(labels),[['点数'].concat(a.map(String))]),note:'表は、Aさんの算数のテストの点数です。',
   parts:[{q:'表のテストの点数の平均は何点ですか。',ans:av,unit:'点',steps:['合計：'+a.join('＋')+'＝'+t,t+'÷'+n+'＝'+av]},
    {q:'りんご'+m+'この重さの平均は'+av2+'gです。りんご'+m+'この重さの合計は何gですか。',ans:m*av2,unit:'g',steps:['合計＝平均×個数',av2+'×'+m+'＝'+(m*av2)]},
    {q:'さらに'+x+'gのりんごを1こ加えると、'+(m+1)+'この重さの平均は何gになりますか。',ans:(m*av2+x)/(m+1),unit:'g',steps:['合計：'+(m*av2)+'＋'+x+'＝'+(m*av2+x),(m*av2+x)+'÷'+(m+1)+'＝'+fmt(r4((m*av2+x)/(m+1)))]}]}})}},

/* 6 */{name:'2つのグループの平均',lv:'k',desc:'鎌倉国際R7・R8の形。平均どうしはたさない。合計にもどしてから考える。',
 gen:function(){return search(function(){var b=ri(10,20),g=ri(10,20),ab=ri(55,80),ag=ri(55,85),N=b+g,T=b*ab+g*ag;if(T%N||ab===ag)return null;var av=T/N;
  var mode=pick([0,1]);
  if(mode===0)return {lead:'あるクラスで算数のテストをしました。男子'+b+'人の平均点は'+ab+'点、女子'+g+'人の平均点は'+ag+'点でした。次の問いに答えなさい。',
   parts:[{q:'男子の点数の合計は何点ですか。',ans:b*ab,unit:'点',steps:[ab+'×'+b+'＝'+(b*ab)]},
    {q:'クラス全体の平均点は何点ですか。',ans:av,unit:'点',hints:['（'+ab+'＋'+ag+'）÷2 ではないよ。人数がちがうからね。'],steps:['女子の合計：'+ag+'×'+g+'＝'+(g*ag),'全体：（'+(b*ab)+'＋'+(g*ag)+'）÷'+N+'＝'+av]}]};
  return {lead:'あるクラス'+N+'人で算数のテストをしたところ、クラス全体の平均点は'+av+'点でした。このうち男子'+b+'人の平均点は'+ab+'点でした。次の問いに答えなさい。',
   parts:[{q:'クラス全体の点数の合計は何点ですか。',ans:T,unit:'点',steps:[av+'×'+N+'＝'+T]},
    {q:'女子'+g+'人の平均点は何点ですか。',ans:ag,unit:'点',steps:['男子の合計：'+ab+'×'+b+'＝'+(b*ab),'女子の合計：'+T+'−'+(b*ab)+'＝'+(g*ag),(g*ag)+'÷'+g+'＝'+ag]}]}})}},

/* 7 */{name:'平均を上げるには',lv:'y1',desc:'目標の平均×回数＝必要な合計。「あと何点」は合計の差で考える。',
 gen:function(){return search(function(){var n=ri(3,6),av=ri(60,85),goal=av+ri(1,4),need=goal*(n+1)-av*n;if(need>100)return null;var p=ri(15,30),q=ri(70,95),r=ri(60,q-3),full=ri(2,5),others=p-full;var T=r*p,o=T-100*full;if(o%others)return null;var ao=o/others;
  return {lead:'平均について、次の問いに答えなさい。',
   parts:[{q:'これまで'+n+'回のテストの平均点は'+av+'点です。次のテストで何点をとれば、'+(n+1)+'回の平均点が'+goal+'点になりますか。',ans:need,unit:'点',hints:[(n+1)+'回で'+goal+'点の平均にするには、合計が'+goal+'×'+(n+1)+'点必要。'],steps:['これまでの合計：'+av+'×'+n+'＝'+(av*n),'必要な合計：'+goal+'×'+(n+1)+'＝'+(goal*(n+1)),(goal*(n+1))+'−'+(av*n)+'＝'+need]},
    {q:p+'人のテストの平均点は'+r+'点で、そのうち'+full+'人が100点（満点）でした。満点以外の人の平均点は何点ですか。',ans:ao,unit:'点',steps:['全員の合計：'+r+'×'+p+'＝'+T,'満点の人の合計：100×'+full+'＝'+(100*full),'満点以外：（'+T+'−'+(100*full)+'）÷'+others+'＝'+ao]}]}})}},

/* 8 */{name:'反比例（y＝決まった数÷x）',lv:'y1',desc:'xが2倍、3倍…になるとyは2分の1、3分の1…。x×yがいつも同じ数。',
 gen:function(){return search(function(){var T=pick(['rect','speed','share']),K=pick([24,36,48,60,72,120]),ds=[];for(var d=1;d<=K;d++)if(K%d===0)ds.push(d);if(ds.length<6)return null;var xs=shuffle(ds.filter(function(v){return v>1&&v<K})).slice(0,3).sort(function(a,b){return a-b});
  var ctx=T==='rect'?'面積が'+K+'cm²の長方形の、たての長さを x cm、横の長さを y cm とします。':T==='speed'?K+'kmの道のりを進むときの、時速を x km、かかる時間を y 時間 とします。':K+'まいの色紙を、x 人で同じ数ずつ分けると、1人分は y まいになります。';
  var x3=xs[2],y3=K/x3,x4=pick(ds.filter(function(v){return v>1&&v<K&&xs.indexOf(v)<0}));if(!x4)return null;
  return {lead:ctx+'次の問いに答えなさい。',fig:table(['x',String(xs[0]),String(xs[1]),'ア'],[['y',String(K/xs[0]),String(K/xs[1]),String(y3)]]),
   parts:[{q:'x と y の関係を「x×y＝□」と表すとき、□にあてはまる数を答えなさい。',ans:K,steps:[xs[0]+'×'+(K/xs[0])+'＝'+K]},
    {q:'表のアにあてはまる数を答えなさい。',ans:x3,steps:['x＝□÷y',K+'÷'+y3+'＝'+x3]},
    {q:'x が'+x4+'のとき、y はいくつですか。',ans:K/x4,hints:['y＝'+K+'÷x'],steps:[K+'÷'+x4+'＝'+(K/x4)]}]}})}}
];
DH.boot({id:'ichigyo',icon:'📏',title:'一行題（単位・比例・平均）',lead:'鎌倉国際の大問2で毎年出る一行題。単位のかん算から反比例まで8レベル。',steps:steps});
})();
