(function(){
var ri=DH.ri,pick=DH.pick,lcm=DH.lcm,search=DH.search,graph=DH.graph;

var steps=[
/* 1 */{name:'グラフから速さを読む',lv:'k',desc:'1本のグラフ。道のり÷時間で速さを出す。',
 gen:function(){return search(function(){var v=pick([50,60,70,75,80,90,100,120]),t=ri(6,20),d=v*t,m=ri(2,t-2);if(d>2400)return null;
  return {lead:'下のグラフは、Aさんが家から図書館まで一定の速さで歩いたときの、出発してからの時間と家からの道のりの関係を表したものです。次の問いに答えなさい。',
   fig:graph({tmax:t*1.15,dmax:d*1.15,yname:'家からの道のり',lines:[{pts:[[0,0],[t,d]],lab:'A'}],xt:[{v:t,lab:t,y:d}],yt:[{v:d,lab:d,x:t}]}),
   parts:[{q:'Aさんの歩く速さは分速何mですか。',pre:'分速',ans:v,unit:'m',steps:['速さ＝道のり÷時間',d+'÷'+t+'＝'+v,'→ 分速'+v+'m']},
    {q:'出発してから'+m+'分後、Aさんは家から何mのところにいますか。',ans:v*m,unit:'m',steps:['道のり＝速さ×時間',v+'×'+m+'＝'+(v*m)+'m']}]}})}},

/* 2 */{name:'とちゅうで止まる・速さが変わる',lv:'k',desc:'グラフが平らなところは止まっている。区間ごとに速さを出す。',
 gen:function(){return search(function(){var v1=pick([50,60,70,80]),t1=ri(5,12),d1=v1*t1,s=ri(2,6),v2=pick([100,120,150,160,180,200]),t3=ri(3,8),d3=d1+v2*t3,T=t1+s+t3;if(d3>3000)return null;
  return {lead:'Aさんは家から公園へ向かいました。はじめは歩き、とちゅうで友だちと話すために立ち止まり、そのあとは走って公園に着きました。下のグラフは、出発してからの時間と家からの道のりの関係を表したものです。次の問いに答えなさい。',
   fig:graph({tmax:T*1.12,dmax:d3*1.15,yname:'家からの道のり',lines:[{pts:[[0,0],[t1,d1],[t1+s,d1],[T,d3]],lab:'A'}],xt:[{v:t1,lab:t1,y:d1},{v:t1+s,lab:t1+s,y:d1},{v:T,lab:T,y:d3}],yt:[{v:d1,lab:d1,x:t1+s},{v:d3,lab:d3,x:T}]}),
   parts:[{q:'はじめに歩いた速さは分速何mですか。',pre:'分速',ans:v1,unit:'m',steps:['0分から'+t1+'分までに'+d1+'m進んだ',d1+'÷'+t1+'＝'+v1]},
    {q:'立ち止まっていたのは何分間ですか。',ans:s,unit:'分間',steps:['グラフが平らなところは、道のりが変わらない＝止まっている',(t1+s)+'−'+t1+'＝'+s+'分間']},
    {q:'走った速さは分速何mですか。',pre:'分速',ans:v2,unit:'m',steps:['走った道のり：'+d3+'−'+d1+'＝'+(d3-d1)+'m','走った時間：'+T+'−'+(t1+s)+'＝'+t3+'分',(d3-d1)+'÷'+t3+'＝'+v2]}]}})}},

/* 3 */{name:'往復のグラフ',lv:'k',desc:'グラフが下がるのは家にもどっているところ。',
 gen:function(){return search(function(){var v1=pick([60,70,80,90,100]),t1=ri(8,15),d=v1*t1,s=ri(5,15),v2=pick([50,60,75,80,100,120,150]);if(v2===v1||d%v2)return null;var b=d/v2;if(b<4||b>25)return null;var T=t1+s+b;
  return {lead:'Aさんは家から店まで一定の速さで歩き、店で買い物をしたあと、帰りは分速'+v2+'mで家までもどりました。下のグラフは、出発してからの時間と家からの道のりの関係を表したものです。次の問いに答えなさい。',
   fig:graph({tmax:T*1.12,dmax:d*1.25,yname:'家からの道のり',lines:[{pts:[[0,0],[t1,d],[t1+s,d],[T,0]]}],xt:[{v:t1,lab:t1,y:d},{v:t1+s,lab:t1+s,y:d},{v:T,lab:'ア',key:1}],yt:[{v:d,lab:d,x:t1+s}]}),
   parts:[{q:'行きの速さは分速何mですか。',pre:'分速',ans:v1,unit:'m',steps:[d+'÷'+t1+'＝'+v1]},
    {q:'帰りにかかった時間は何分ですか。',ans:b,unit:'分',steps:['帰りも'+d+'m','時間＝道のり÷速さ＝'+d+'÷'+v2+'＝'+b+'分']},
    {q:'グラフのアにあてはまる数を答えなさい。',ans:T,unit:'',steps:['店を出たのは'+(t1+s)+'分','帰りに'+b+'分かかる',(t1+s)+'＋'+b+'＝'+T]}]}})}},

/* 4 */{name:'2人が出会う',lv:'y1',desc:'向かい合って進むと、2人の間は「速さの和」ずつちぢまる。',
 gen:function(){return search(function(){var a=pick([50,60,70,80,90]),b=pick([60,70,80,90,100,120,150]);if(a===b)return null;var base=lcm(a,b,a+b),k=Math.ceil(600/base),L=base*k;if(L>3000)return null;var ta=L/a,tb=L/b;if(Math.max(ta,tb)>60)return null;var m=L/(a+b);
  var tm=Math.max(ta,tb);
  return {lead:'家と駅は'+L+'mはなれています。Aさんは家から駅へ、Bさんは駅から家へ同時に出発し、それぞれ一定の速さで進みました。下のグラフは、出発してからの時間と家からの道のりの関係を表したものです。次の問いに答えなさい。',
   fig:graph({tmax:tm*1.15,dmax:L*1.18,yname:'家からの道のり',lines:[{pts:[[0,0],[ta,L]],lab:'A'},{pts:[[0,L],[tb,0]],lab:'B',dy:-12,dx:8}],xt:[{v:ta,lab:ta,y:L},{v:tb,lab:tb}],yt:[{v:L,lab:L,x:ta}]}),
   parts:[{q:'Aさんの速さは分速何mですか。',pre:'分速',ans:a,unit:'m',steps:['Aは'+ta+'分で'+L+'m進んだ',L+'÷'+ta+'＝'+a]},
    {q:'Bさんの速さは分速何mですか。',pre:'分速',ans:b,unit:'m',steps:['Bは'+tb+'分で'+L+'m進んだ',L+'÷'+tb+'＝'+b]},
    {q:'2人が出会うのは、出発してから何分後ですか。',ans:m,unit:'分後',hints:['2人は向かい合って進むので、1分間に2人の間は（Aの速さ＋Bの速さ）だけちぢまるよ。','1分間に '+a+'＋'+b+'＝'+(a+b)+'m ちぢまる。はじめの間は'+L+'m。'],
     steps:['1分間にちぢまる道のり：'+a+'＋'+b+'＝'+(a+b)+'m',L+'÷'+(a+b)+'＝'+m+'分後']}]}})}},

/* 5 */{name:'追いかける',lv:'y1',desc:'同じ向きに進むと、2人の差は「速さの差」ずつちぢまる。',
 gen:function(){return search(function(){var a=pick([50,60,70,80]),b=pick([100,120,140,150,160,180,200,240]),s=ri(3,10);var gap=a*s;if(gap%(b-a))return null;var k=gap/(b-a),c=b*k;var L=lcm(a,b)*ri(1,8);if(L<=c+200||L>3600)return null;var ta=L/a,tb=s+L/b;if(tb>=ta||ta>60)return null;
  return {lead:'Aさんが家を出発してから何分かあとに、Bさんが家を出発して同じ道を自転車で追いかけ、2人とも'+L+'mはなれた公園に向かいました。下のグラフは、Aさんが出発してからの時間と、家からの道のりの関係を表したものです。次の問いに答えなさい。',
   fig:graph({tmax:ta*1.12,dmax:L*1.18,yname:'家からの道のり',lines:[{pts:[[0,0],[ta,L]],lab:'A'},{pts:[[s,0],[tb,L]],lab:'B',dx:-14,dy:-12}],xt:[{v:s,lab:s},{v:tb,lab:tb,y:L},{v:ta,lab:ta,y:L}],yt:[{v:L,lab:L,x:ta}]}),
   parts:[{q:'Aさんの速さは分速何mですか。',pre:'分速',ans:a,unit:'m',steps:['Aは'+ta+'分で'+L+'m進んだ',L+'÷'+ta+'＝'+a]},
    {q:'Bさんの速さは分速何mですか。',pre:'分速',ans:b,unit:'m',steps:['Bは'+s+'分に出発して'+tb+'分に着いた → '+(tb-s)+'分で'+L+'m',L+'÷'+(tb-s)+'＝'+b]},
    {q:'BさんがAさんに追いつくのは、家から何mのところですか。',ans:c,unit:'m',hints:['Bさんが出発したとき、Aさんはもう何m先にいるかな？','そのとき2人の差は '+a+'×'+s+'＝'+gap+'m。1分間に '+b+'−'+a+'＝'+(b-a)+'m ずつちぢまるよ。'],
     steps:['Bが出発したときの差：'+a+'×'+s+'＝'+gap+'m','1分でちぢまる差：'+b+'−'+a+'＝'+(b-a)+'m','追いつくのはBの出発から '+gap+'÷'+(b-a)+'＝'+k+'分後','家からの道のり：'+b+'×'+k+'＝'+c+'m']}]}})}},

/* 6 */{name:'落とし物で引き返す',lv:'y2',desc:'行く・もどる・また行く。グラフの区間ごとに読み取る。',
 gen:function(){return search(function(){var v1=pick([180,200,240,250,300]),t1=ri(3,8),d1=v1*t1,v2=pick([60,70,80,90,100]),t2=ri(2,5),d2=d1-v2*t2;if(d2<=200)return null;var k=ri(3,10),L=d2+v1*k;if(L<=d1+300||L>4000)return null;var T=t1+t2+k;
  return {lead:'Aさんは自転車で家から図書館へ向かいました。とちゅうで落とし物に気づき、自転車をおりて歩いてさがしながら引き返しました。落とし物を見つけたところから、再び同じ速さで自転車に乗って図書館へ向かいました。下のグラフは、出発してからの時間と家からの道のりの関係を表したものです。次の問いに答えなさい。',
   fig:graph({tmax:T*1.12,dmax:L*1.15,yname:'家からの道のり',lines:[{pts:[[0,0],[t1,d1],[t1+t2,d2],[T,L]]}],xt:[{v:t1,lab:t1,y:d1},{v:t1+t2,lab:t1+t2,y:d2},{v:T,lab:'ア',y:L,key:1}],yt:[{v:d2,lab:d2,x:t1+t2},{v:d1,lab:d1,x:t1},{v:L,lab:L,x:T}]}),
   parts:[{q:'自転車の速さは分速何mですか。',pre:'分速',ans:v1,unit:'m',steps:['はじめの'+t1+'分で'+d1+'m',d1+'÷'+t1+'＝'+v1]},
    {q:'歩いて引き返した速さは分速何mですか。',pre:'分速',ans:v2,unit:'m',hints:['グラフが下がっているところが、引き返しているところ。','もどった道のりは '+d1+'−'+d2+'、かかった時間は '+(t1+t2)+'−'+t1+'。'],
     steps:['もどった道のり：'+d1+'−'+d2+'＝'+(d1-d2)+'m','かかった時間：'+(t1+t2)+'−'+t1+'＝'+t2+'分',(d1-d2)+'÷'+t2+'＝'+v2]},
    {q:'グラフのアにあてはまる数を答えなさい。',ans:T,unit:'',hints:['見つけたところ（'+d2+'m）から図書館（'+L+'m）まで、自転車で何分かかるかな？'],
     steps:['残りの道のり：'+L+'−'+d2+'＝'+(L-d2)+'m',(L-d2)+'÷'+v1+'＝'+k+'分',(t1+t2)+'＋'+k+'＝'+T]}]}})}},

/* 7 */{name:'2人の間の距離のグラフ',lv:'y2',desc:'たて軸が「2人の間の距離」。グラフの折れ目で何が起きたかを考える。',
 gen:function(){return search(function(){var a=pick([40,50,60,70,80]),b=pick([60,70,80,90,100,120]);if(b<=a)return null;var base=lcm(a,b,a+b),k=Math.ceil(900/base),L=base*k;if(L>3600)return null;var t1=L/(a+b),t2=L/b,t3=L/a;if(t3>60)return null;var D2=a*t2;
  return {lead:'P地点とQ地点は'+L+'mはなれています。AさんはPからQへ、BさんはQからPへ同時に出発し、それぞれ一定の速さで進みました。BさんはAさんより速く、先に着いてそこで止まりました。下のグラフは、出発してからの時間と2人の間の距離の関係を表したものです。次の問いに答えなさい。',
   fig:graph({tmax:t3*1.12,dmax:L*1.18,ylab:'(m)',yname:'2人の間の距離',lines:[{pts:[[0,L],[t1,0],[t2,D2],[t3,L]]}],xt:[{v:t1,lab:t1},{v:t2,lab:'ア',y:D2,key:1},{v:t3,lab:t3,y:L}],yt:[{v:L,lab:L,x:t3}]}),
   parts:[{q:'2人の速さの和は分速何mですか。',pre:'分速',ans:a+b,unit:'m',hints:['グラフが0になったところで、2人は出会っている。'],steps:['出発から'+t1+'分で2人の間が'+L+'mから0になった＝出会った','速さの和：'+L+'÷'+t1+'＝'+(a+b)]},
    {q:'Bさんの速さは分速何mですか。',pre:'分速',ans:b,unit:'m',hints:['グラフがさいごに'+L+'mになったのは、AさんがQに着いたとき。','Aさんは'+t3+'分で'+L+'m進んだ。'],
     steps:['AはQまで'+t3+'分 → Aの速さ：'+L+'÷'+t3+'＝'+a,'Bの速さ：'+(a+b)+'−'+a+'＝'+b]},
    {q:'グラフのアにあてはまる数を答えなさい。',ans:t2,unit:'',hints:['アのところでグラフのかたむきが変わる。Bさんに何が起きたかな？'],
     steps:['アはBがP地点に着いて止まったとき','Bは'+L+'mを分速'+b+'mで進む',L+'÷'+b+'＝'+t2]}]}})}}
];

/* ADD8：8レベルにそろえるために追加 */
steps.splice(5,0,{name:'流水算（上りと下り）',lv:'y1',desc:'山手学院2020年度の形。下り＝静水＋流れ、上り＝静水−流れ。静水の速さは（上り＋下り）÷2。',
 gen:function(){return DH.search(function(){var u=DH.ri(4,16),w=DH.ri(u+2,24);if((w-u)%2)return null;var L=DH.lcm(u,w);var D=L*DH.ri(1,3);if(D>72||D/u>12)return null;var v=(u+w)/2,c=(w-u)/2,S=DH.S;
  var s='<rect x="20" y="40" width="320" height="56" fill="#d9ecff" stroke="none"/>'+S.line([20,40],[340,40],{w:2})+S.line([20,96],[340,96],{w:2})+S.dot([40,68],5)+S.dot([320,68],5)+S.text([40,24],'A町（上流）',{size:13})+S.text([320,24],'B町（下流）',{size:13})+
   S.line([140,68],[220,68],{w:2,c:'#2a6fb0'})+'<path d="M220 68 l-9 -5 v10z" fill="#2a6fb0"/>'+S.text([180,84],'川の流れ',{size:12,c:'#2a6fb0'})+S.text([180,116],D+'km',{size:14});
  return {lead:'川の上流にあるA町と、下流にあるB町は'+D+'kmはなれています。ある船でA町からB町へ下ると'+(D/w)+'時間、B町からA町へ上ると'+(D/u)+'時間かかります。船の静水での速さと川の流れの速さは、それぞれ一定とします。次の問いに答えなさい。',fig:S.svg(360,130,s,'川と2つの町'),
   parts:[{q:'下りの速さは時速何kmですか。',ans:w,unit:'km',pre:'時速',steps:[D+'÷'+(D/w)+'＝'+w]},
    {q:'上りの速さは時速何kmですか。',ans:u,unit:'km',pre:'時速',steps:[D+'÷'+(D/u)+'＝'+u]},
    {q:'船の静水での速さは時速何kmですか。',ans:v,unit:'km',pre:'時速',hints:['下り＝静水＋流れ、上り＝静水−流れ。2つをたすと、静水の速さの2倍になるよ。'],steps:['（'+w+'＋'+u+'）÷2＝'+v]},
    {q:'川の流れの速さは時速何kmですか。',ans:c,unit:'km',pre:'時速',hints:['下りと上りの差は、流れの速さの2倍。'],steps:['（'+w+'−'+u+'）÷2＝'+c]}]}})}});
DH.boot({id:'hayasa',icon:'🏃‍♀️',title:'速さとグラフ',lead:'鎌倉国際から、山手学院の大問まで8レベル。数字は毎回かわるよ。',steps:steps});
})();
