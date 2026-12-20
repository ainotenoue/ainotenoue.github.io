(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S;
/* カードの絵 */
function cards(list){var w=46,h=60,g=12,W=list.length*(w+g)-g+20,s='';
 list.forEach(function(t,i){var x=10+i*(w+g);s+='<rect x="'+x+'" y="8" width="'+w+'" height="'+h+'" rx="6" fill="#fff" stroke="#222" stroke-width="2"/>'+S.text([x+w/2,8+h/2+1],String(t),{size:24,bold:true})});
 return S.svg(W,h+16,s,'カード')}
/* 並べ方をすべて書き出す */
function perms(arr,r){var out=[];(function go(pre,rest){if(pre.length===r){out.push(pre.slice());return}rest.forEach(function(x,i){go(pre.concat([x]),rest.slice(0,i).concat(rest.slice(i+1)))})})([],arr);return out}
function uniq(a){var o={};a.forEach(function(x){o[x]=1});return Object.keys(o)}
function fact(n){return n<=1?1:n*fact(n-1)}

var steps=[
/* 1 */{name:'書き出して数える',lv:'w',desc:'場合の数のウォームアップ。樹形図で、もれなく・だぶらず。',
 gen:function(){var n=pick([3,4]),ds=[1,2,3,4,5,6,7,8,9].sort(function(){return Math.random()-.5}).slice(0,n).sort();
  var first=ds[0],c1=fact(n-1),all=fact(n);
  return {lead:'下の'+n+'まいのカードをすべて1列にならべて、'+n+'けたの整数をつくります。次の問いに答えなさい。',fig:cards(ds),
   parts:[{q:'いちばん上の位が'+first+'になる整数は何通りできますか。',ans:c1,unit:'通り',hints:['樹形図をかこう。'+first+'のあとに、残りの'+(n-1)+'まいをならべるよ。'],steps:['いちばん上の位を'+first+'に決めると、残りの'+(n-1)+'まいのならべ方',(n===3?'2×1':'3×2×1')+'＝'+c1+'通り']},
    {q:n+'けたの整数は、全部で何通りできますか。',ans:all,unit:'通り',steps:['いちばん上の位は'+n+'通り、どれも'+c1+'通りずつ',n+'×'+c1+'＝'+all+'通り']}]}}},

/* 2 */{name:'えらぶ（順番を考えない）',lv:'w',desc:'AとBをえらぶのと、BとAをえらぶのは同じ。',
 gen:function(){var n=ri(4,7),names='ABCDEFG'.slice(0,n).split('');
  return {lead:names.join('、')+'の'+n+'人の中から、そうじ当番を2人えらびます。次の問いに答えなさい。',
   parts:[{q:'Aがふくまれるえらび方は何通りですか。',ans:n-1,unit:'通り',steps:['Aといっしょにえらぶのは、のこりの'+(n-1)+'人のだれか',(n-1)+'通り']},
    {q:'えらび方は、全部で何通りですか。',ans:n*(n-1)/2,unit:'通り',hints:['ならべる（1番目・2番目）と考えると '+n+'×'+(n-1)+' 通り。でも「AとB」と「BとA」は同じえらび方だよ。'],steps:['ならべ方なら '+n+'×'+(n-1)+'＝'+(n*(n-1)),'順番を考えないので2でわる',(n*(n-1))+'÷2＝'+(n*(n-1)/2)+'通り']}]}}},

/* 3 */{name:'カードをならべる',lv:'k',desc:'位ごとに「何通り」を考えて、かけ算する。',
 gen:function(){var n=ri(4,6),r=pick([2,3]),ds=[1,2,3,4,5,6,7,8,9].sort(function(){return Math.random()-.5}).slice(0,n).sort();var all=1;for(var i=0;i<r;i++)all*=n-i;
  var top=r===2?'十':'百';
  return {lead:'下の'+n+'まいのカードから'+r+'まいをえらんでならべ、'+r+'けたの整数をつくります。次の問いに答えなさい。',fig:cards(ds),
   parts:[{q:top+'の位の数のえらび方は何通りですか。',ans:n,unit:'通り',steps:['どのカードでもよいので'+n+'通り']},
    {q:r+'けたの整数は、全部で何通りできますか。',ans:all,unit:'通り',steps:[r===2?(top+'の位'+n+'通り×一の位'+(n-1)+'通り'):(top+'の位'+n+'通り×十の位'+(n-1)+'通り×一の位'+(n-2)+'通り'),'＝'+all+'通り']}]}}},

/* 4 */{name:'0をふくむカード',lv:'k',desc:'0はいちばん上の位に使えない。そこだけ気をつければ同じ考え方。',
 gen:function(){var n=pick([4,5]),r=pick([3,n===4?4:3]),others=[1,2,3,4,5,6,7,8,9].sort(function(){return Math.random()-.5}).slice(0,n-1).sort(),ds=[0].concat(others);
  var list=perms(ds,r).filter(function(p){return p[0]!==0}),all=list.length;
  var mid=r===3?'十':'百';
  return {lead:'下の'+n+'まいのカードから'+r+'まいをえらんでならべ、'+r+'けたの整数をつくります。次の問いに答えなさい。',fig:cards(ds),
   parts:[{q:'いちばん上の位の数のえらび方は何通りですか。',ans:n-1,unit:'通り',steps:['0はいちばん上の位に使えない','0以外の'+(n-1)+'通り']},
    {q:r+'けたの整数は、全部で何通りできますか。',ans:all,unit:'通り',hints:['2番目の位には、0も使えるよ。のこりは何まいかな？'],steps:['いちばん上の位：'+(n-1)+'通り','2番目の位：0をふくめたのこり'+(n-1)+'通り',(r===4?'3番目：'+(n-2)+'通り、4番目：'+(n-3)+'通り':'3番目の位：'+(n-2)+'通り'),'全部で'+all+'通り']}]}}},

/* 5 */{name:'総当たり戦（リーグ戦）',lv:'k',desc:'どのチームとも1回ずつ。2チームをえらぶのと同じ考え方。',
 gen:function(){var n=ri(5,9),m=n*(n-1)/2;
  return {lead:n+'チームで、どのチームとも1回ずつ試合をする総当たり戦（リーグ戦）を行います。次の問いに答えなさい。',
   parts:[{q:'1つのチームは、何試合しますか。',ans:n-1,unit:'試合',steps:['自分以外の'+(n-1)+'チームと1回ずつ']},
    {q:'試合は全部で何試合ありますか。',ans:m,unit:'試合',hints:['A対BとB対Aは同じ試合。'+n+'×'+(n-1)+'では2回ずつ数えてしまうよ。'],steps:[n+'×'+(n-1)+'＝'+(n*(n-1))+'（同じ試合を2回ずつ数えている）',(n*(n-1))+'÷2＝'+m+'試合']}]}}},

/* 6 */{name:'小さい順に何番目',lv:'y1',desc:'いちばん上の位ごとに何こあるかを、まとめて数える。',
 gen:function(){return search(function(){var n=pick([4,5]),r=pick([3,4]);if(r>n)return null;var ds=[1,2,3,4,5,6,7,8,9].sort(function(){return Math.random()-.5}).slice(0,n).sort(function(a,b){return a-b});
  var list=perms(ds,r).map(function(p){return +p.join('')}).sort(function(a,b){return a-b});var per=list.length/n,k=ri(per+2,Math.min(list.length,per*2+per-1)),ansN=list[k-1];
  var target=list[ri(per,list.length-1)],pos=list.indexOf(target)+1;if(target===ansN)return null;
  return {lead:'下の'+n+'まいのカードから'+r+'まいをえらんでならべ、'+r+'けたの整数をつくります。できた整数を小さい順にならべます。次の問いに答えなさい。',fig:cards(ds),
   parts:[{q:'いちばん上の位が'+ds[0]+'の整数は、何こありますか。',ans:per,unit:'こ',steps:['いちばん上を'+ds[0]+'に決めて、のこり'+(n-1)+'まいから'+(r-1)+'まいならべる','＝'+per+'こ']},
    {q:k+'番目の整数は何ですか。',ans:ansN,unit:'',hints:['いちばん上の位が'+ds[0]+'の整数が'+per+'こ。その次は、いちばん上が'+ds[1]+'の整数だよ。'],steps:['いちばん上が'+ds[0]+'：1〜'+per+'番目','いちばん上が'+ds[1]+'：'+(per+1)+'〜'+(2*per)+'番目'+(k>2*per?'、'+ds[2]+'：'+(2*per+1)+'〜'+(3*per)+'番目':''),'小さい順に数えて、'+k+'番目は'+ansN]},
    {q:target+'は、小さいほうから何番目ですか。',ans:pos,unit:'番目',steps:['いちばん上の位が'+String(target)[0]+'より小さい数のまとまりを先に数える','そのあと、'+String(target)[0]+'で始まる数を小さい順に数える',target+'は'+pos+'番目']}]}})}},

/* 7 */{name:'倍数になるならべ方',lv:'y1',desc:'偶数は一の位、3の倍数は各位の数の和に注目。',
 gen:function(){return search(function(){var n=pick([4,5]),ds=[0,1,2,3,4,5,6,7,8,9].sort(function(){return Math.random()-.5}).slice(0,n).sort(function(a,b){return a-b});if(ds[0]!==0&&Math.random()<.5)return null;
  var list=perms(ds,3).filter(function(p){return p[0]!==0}),all=list.length,ev=list.filter(function(p){return p[2]%2===0}).length,t3=list.filter(function(p){return (p[0]+p[1]+p[2])%3===0}).length;
  if(ev===0||t3<2||t3===all)return null;
  return {lead:'下の'+n+'まいのカードから3まいをえらんでならべ、3けたの整数をつくります。次の問いに答えなさい。',fig:cards(ds),
   parts:[{q:'3けたの整数は、全部で何通りできますか。',ans:all,unit:'通り',steps:[ds[0]===0?'百の位に0は使えない':'どのカードも百の位に使える','全部で'+all+'通り']},
    {q:'そのうち、偶数は何通りですか。',ans:ev,unit:'通り',hints:['偶数は、一の位が偶数（0、2、4、6、8）。一の位から先に決めよう。'+(ds[0]===0?'一の位が0のときと、それ以外で分けて考えるよ。':'')],steps:['一の位が偶数のものを数える'+(ds[0]===0?'（一の位が0のときは、百の位に0を使う心配がない）':''),'全部で'+ev+'通り']},
    {q:'そのうち、3の倍数は何通りですか。',ans:t3,unit:'通り',hints:['3の倍数は、各位の数の和が3の倍数。まず、和が3の倍数になる3まいの組を見つけよう。'],steps:['和が3の倍数になる3まいの組をさがす：'+uniq(list.filter(function(p){return (p[0]+p[1]+p[2])%3===0}).map(function(p){return p.slice().sort().join('・')})).join('、'),'それぞれの組のならべ方を数える（0があれば百の位に注意）','全部で'+t3+'通り']}]}})}},

/* 8 */{name:'色のぬり分け',lv:'y2',desc:'となり合う部分は別の色。はしから順に「何通り」をかけていく。',
 gen:function(){var n=pick([4,5]),k=3,labels='ABCDE'.slice(0,n).split(''),cols=['赤','青','黄','緑'].slice(0,k);
  var tot=k*Math.pow(k-1,n-1),useAll=0;
  (function go(pre){if(pre.length===n){if(uniq(pre).length===k)useAll++;return}for(var c=0;c<k;c++){if(pre.length&&pre[pre.length-1]===c)continue;go(pre.concat([c]))}})([]);
  var w=64,s='';labels.forEach(function(l,i){s+='<rect x="'+(10+i*w)+'" y="10" width="'+w+'" height="70" fill="#fff" stroke="#222" stroke-width="2"/>'+S.text([10+i*w+w/2,45],l,{size:20,bold:true})});
  return {lead:'下の図のように、横一列にならんだ'+n+'つの部分'+labels.join('、')+'を、'+cols.join('・')+'の'+k+'色でぬり分けます。となり合う部分は、ちがう色でぬります。同じ色を何回使ってもかまいません。次の問いに答えなさい。',fig:S.svg(20+n*w,90,s,'ぬり分けの図'),
   parts:[{q:'Aのぬり方は何通りですか。',ans:k,unit:'通り',steps:['Aはどの色でもよいので'+k+'通り']},
    {q:'ぬり分け方は、全部で何通りですか。',ans:tot,unit:'通り',hints:['Bは「Aとちがう色」なので'+(k-1)+'通り。Cは「Bとちがう色」なので…？'],steps:['A：'+k+'通り、B〜'+labels[n-1]+'：それぞれ前とちがう色で'+(k-1)+'通りずつ',k+'×'+Array(n).join((k-1)+'×').slice(0,-1)+'＝'+tot+'通り']},
    {q:k+'色すべてを使うぬり分け方は、何通りですか。',ans:useAll,unit:'通り',hints:['全部から、「使わない色がある」ぬり方を引こう。','2色だけでぬると、色が交互になる。2色のえらび方ごとに2通りずつだよ。'+(k===4?'3色だけでぬる場合も考えよう。':'')],
     steps:k===3?['2色だけでぬる：色のえらび方3通り×交互のぬり方2通り＝6通り',tot+'−6＝'+useAll+'通り']:['使わない色がある場合を全部から引く','（3色だけ・2色だけでぬる場合）','答えは'+useAll+'通り']}]}}}
];
DH.boot({id:'baai',icon:'🎲',title:'場合の数',lead:'書き出すウォームアップから、ぬり分けまで8ステップ。',steps:steps});
})();
