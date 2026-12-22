(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,fmt=DH.fmt;
/* 線分図（電車とトンネルなど）：長さの帯を2本 */
function bars(items){var W=320,x0=30,s='',y=20,mx=Math.max.apply(0,items.map(function(i){return i.x+i.len}));var k=W/mx;
 items.forEach(function(it){s+='<rect x="'+(x0+it.x*k)+'" y="'+y+'" width="'+it.len*k+'" height="22" rx="'+(it.round?8:2)+'" fill="'+it.c+'" stroke="#222" stroke-width="1.6"/>'+(it.len*k<96?S.text([x0+it.x*k-6,y+11],it.t,{size:13,bold:true,a:'end'}):S.text([x0+(it.x+it.len/2)*k,y+11],it.t,{size:13,bold:true}));y+=40});
 return S.svg(x0*2+W,y,s,'線分図')}
var steps=[
/* 1 */{name:'つるかめ算の基本',lv:'w',desc:'特殊算のウォームアップ。「全部がつるだったら」と考えて、足の数の差で調べる。',
 gen:function(){var n=ri(8,20),k=ri(1,n-1),legs=2*(n-k)+4*k;
  return {lead:'つるとかめが合わせて'+n+'ひきいます。足の数は合わせて'+legs+'本です。次の問いに答えなさい。',
   parts:[{q:'全部がつるだとすると、足は何本になりますか。',ans:2*n,unit:'本',steps:['2×'+n+'＝'+(2*n)]},
    {q:'実際の足の数とのちがいは何本ですか。',ans:legs-2*n,unit:'本',steps:[legs+'−'+(2*n)+'＝'+(legs-2*n)]},
    {q:'かめは何びきいますか。',ans:k,unit:'ひき',hints:['つるを1ぴきかめにかえると、足は 4−2＝2本ふえる。'],steps:[(legs-2*n)+'÷（4−2）＝'+k]}]}}},

/* 2 */{name:'お金のつるかめ算',lv:'k',desc:'鎌倉国際R8の形。値段のちがう2種類を「全部安いほう」と考える。',
 gen:function(){return search(function(){var coin=Math.random()<.5,P=coin?pick([[10,50],[10,100],[50,100],[100,500]]):pick([[60,90],[80,120],[50,130],[70,110]]),A=P[0],B=P[1],n=ri(10,30),b=ri(1,n-1),T=A*(n-b)+B*b,U=coin?'まい':'こ';
  var ctx=coin?A+'円玉と'+B+'円玉':'1こ'+A+'円のガムと1こ'+B+'円のチョコ';
  return {lead:ctx+'を合わせて'+n+U+(coin?'集めたら、合計金額は':'買ったら、代金は')+T+'円でした。次の問いに答えなさい。',
   parts:[{q:(coin?B+'円玉':'チョコ')+'は何'+U+'ですか。',ans:b,unit:U,hints:['全部'+A+'円のほうだとすると、'+A+'×'+n+'＝'+(A*n)+'円。','1つ'+B+'円のほうにかえるごとに '+(B-A)+'円ふえる。'],steps:['全部'+A+'円なら '+(A*n)+'円','ちがい：'+T+'−'+(A*n)+'＝'+(T-A*n),(T-A*n)+'÷（'+B+'−'+A+'）＝'+b]},
    {q:(coin?A+'円玉':'ガム')+'の合計金額は何円ですか。',ans:A*(n-b),unit:'円',steps:[A+'×'+(n-b)+'＝'+(A*(n-b))]}]}})}},

/* 3 */{name:'植木算',lv:'k',desc:'まっすぐな道で両はしに植えると「間の数＋1」本。池のまわり（円）は「間の数」と同じ本数。',
 gen:function(){return search(function(){var g=pick([2,3,4,5,6,8,10]),n=ri(8,30),L=g*n,P=g*ri(10,40),e=ri(4,12),d=ri(15,40),m=ri(5,20);
  return {lead:'植木算について、次の問いに答えなさい。',
   parts:[{q:'長さ'+L+'mのまっすぐな道に、はしからはしまで'+g+'mおきに木を植えます。両はしにも植えるとき、木は何本必要ですか。',ans:n+1,unit:'本',steps:['間の数：'+L+'÷'+g+'＝'+n,'両はしに植える → '+n+'＋1＝'+(n+1)]},
    {q:'まわりの長さが'+P+'mの池のまわりに、'+g+'mおきに木を植えます。木は何本必要ですか。',ans:P/g,unit:'本',hints:['1周すると、さいしょの木にもどってくる。'],steps:['池のまわりは 間の数＝本数',P+'÷'+g+'＝'+(P/g)]},
    {q:'はば'+d+'cmのテープ'+m+'まいを、'+e+'cmずつ重ねて1列につなぎます。全体の長さは何cmですか。',ans:d*m-e*(m-1),unit:'cm',hints:['重なりは、テープの数より1つ少ない。'],steps:['テープ：'+d+'×'+m+'＝'+(d*m),'重なり：'+e+'×'+(m-1)+'＝'+(e*(m-1)),(d*m)+'−'+(e*(m-1))+'＝'+(d*m-e*(m-1))]}]}})}},

/* 4 */{name:'過不足算',lv:'k',desc:'配る数の差1人分 × 人数 ＝ あまりと不足の合計。',
 gen:function(){return search(function(){var p=ri(6,25),a=ri(3,7),b=a+ri(1,3),N=ri(a*p+1,b*p-1),r1=N-a*p,r2=b*p-N;if(r1<1||r2<1)return null;
  return {lead:'何人かの子どもにあめを配ります。1人に'+a+'こずつ配ると'+r1+'こあまり、1人に'+b+'こずつ配ると'+r2+'こたりません。次の問いに答えなさい。',
   parts:[{q:'2つの配り方で、必要なあめの数のちがいは何こですか。',ans:r1+r2,unit:'こ',hints:['あまり'+r1+'こと、不足'+r2+'こを合わせたもの。'],steps:[r1+'＋'+r2+'＝'+(r1+r2)]},
    {q:'子どもは何人いますか。',ans:p,unit:'人',steps:['1人あたりのちがい：'+b+'−'+a+'＝'+(b-a),(r1+r2)+'÷'+(b-a)+'＝'+p]},
    {q:'あめは何こありますか。',ans:N,unit:'こ',steps:[a+'×'+p+'＋'+r1+'＝'+N]}]}})}},

/* 5 */{name:'長いすにすわる',lv:'y1',desc:'山手学院2022年度の形。植木算と過不足算の組み合わせ。最後の1きゃくに何人すわるかに注意。',
 gen:function(){return search(function(){var c=ri(8,25),a=ri(3,5),b=a+ri(1,2),left=ri(1,a*2),N=a*c+left;var full=Math.floor(N/b),rem=N%b;if(rem===0)return null;var empty=c-full-1;if(empty<1)return null;
  return {lead:'長いすが何きゃくかあります。生徒が1きゃくに'+a+'人ずつすわると'+left+'人がすわれません。1きゃくに'+b+'人ずつすわると、'+b+'人すわる長いすのほかに、'+rem+'人だけがすわる長いすが1きゃくでき、さらに長いすが'+empty+'きゃくあまります。次の問いに答えなさい。',
   parts:[{q:b+'人ずつすわるとき、あと何人いれば長いすがすべてうまりますか。',ans:b-rem+b*empty,unit:'人',hints:[''+rem+'人の長いすをうめるのに '+(b-rem)+'人、あまった'+empty+'きゃくをうめるのに '+b+'×'+empty+'人。'],steps:[(b-rem)+'＋'+b+'×'+empty+'＝'+(b-rem+b*empty)]},
    {q:'長いすは何きゃくありますか。',ans:c,unit:'きゃく',hints:['「'+left+'人あまる」と「'+(b-rem+b*empty)+'人たりない」の過不足算。'],steps:['あまりと不足の合計：'+left+'＋'+(b-rem+b*empty)+'＝'+(left+b-rem+b*empty),'1きゃくあたりのちがい：'+b+'−'+a+'＝'+(b-a),(left+b-rem+b*empty)+'÷'+(b-a)+'＝'+c]},
    {q:'生徒は何人いますか。',ans:N,unit:'人',steps:[a+'×'+c+'＋'+left+'＝'+N]}]}})}},

/* 6 */{name:'通過算（鉄橋・トンネル）',lv:'y1',desc:'山手学院2021年度の形。電車が通りすぎる長さ＝橋の長さ＋電車の長さ。',
 gen:function(){return search(function(){var v=pick([10,12,15,18,20,24,25]),L=pick([100,120,150,160,180,200]),B=pick([300,400,450,500,600,750,800,900]);var t=(B+L)/v,t2=L/v;if(!Number.isInteger(t)||!Number.isInteger(t2))return null;var T=pick([600,700,800,1000,1200]),t3=(T-L)/v;if(!Number.isInteger(t3)||t3<=0)return null;
  return {lead:'長さ'+L+'mの電車が、秒速'+v+'mで走っています。次の問いに答えなさい。',fig:bars([{x:0,len:B,t:'鉄橋 '+B+'m',c:'#e9e2d2'},{x:B,len:L,t:'電車 '+L+'m',c:'#cfe3ff',round:1}]),note:'図は、電車の先頭が鉄橋をわたり始めてから、最後尾がわたり終えるまでに進む長さを表しています。',
   parts:[{q:'電車が、ある地点にいる人の前を通りすぎるのに何秒かかりますか。',ans:t2,unit:'秒',steps:['電車の長さ分だけ進む',L+'÷'+v+'＝'+t2]},
    {q:'長さ'+B+'mの鉄橋をわたり始めてからわたり終わるまでに何秒かかりますか。',ans:t,unit:'秒',hints:['先頭がわたり始めてから、最後尾がわたり終わるまで。'],steps:['進む長さ：'+B+'＋'+L+'＝'+(B+L),(B+L)+'÷'+v+'＝'+t]},
    {q:'長さ'+T+'mのトンネルで、電車が完全にかくれているのは何秒間ですか。',ans:t3,unit:'秒',hints:['最後尾が入ってから、先頭が出るまで。'],steps:['進む長さ：'+T+'−'+L+'＝'+(T-L),(T-L)+'÷'+v+'＝'+t3]}]}})}},

/* 7 */{name:'通過算（すれちがい・追いこし）',lv:'y1',desc:'すれちがいは速さの和、追いこしは速さの差。進む長さは2本の電車の長さの和。',
 gen:function(){return search(function(){var L1=pick([120,150,160,180,200,240]),L2=pick([100,120,140,160,180]),v1=pick([15,18,20,22,25]),v2=pick([10,12,13,15]);if(v2>=v1)return null;var D=L1+L2,t1=D/(v1+v2),t2=D/(v1-v2);if(!Number.isInteger(t1)||!Number.isInteger(t2))return null;
  return {lead:'長さ'+L1+'mの急行電車が秒速'+v1+'m、長さ'+L2+'mのふつう電車が秒速'+v2+'mで、平行な線路を走っています。次の問いに答えなさい。',
   parts:[{q:'2つの電車が出会ってから、すれちがい終わるまでに何秒かかりますか。',ans:t1,unit:'秒',hints:['2つの電車が近づく速さは、速さの和。'],steps:['長さの和：'+L1+'＋'+L2+'＝'+D,'速さの和：'+v1+'＋'+v2+'＝'+(v1+v2),D+'÷'+(v1+v2)+'＝'+t1]},
    {q:'同じ向きに走るとき、急行電車がふつう電車に追いついてから追いこすまでに何秒かかりますか。',ans:t2,unit:'秒',steps:['速さの差：'+v1+'−'+v2+'＝'+(v1-v2),D+'÷'+(v1-v2)+'＝'+t2]}]}})}},

/* 8 */{name:'硬貨の組み合わせ',lv:'y2',desc:'鎌倉国際R8 大問5の形。最少まい数→つるかめ算→何通り、と条件を整理して調べる。',
 gen:function(){return search(function(){var C=pick([[100,50,10],[50,10,5],[500,100,50]]),a=C[0],b=C[1],c=C[2],T=c*ri(15,60);
  var best=1e9,ways=0;for(var x=0;x*a<=T;x++)for(var y=0;x*a+y*b<=T;y++){var rest=T-x*a-y*b;if(rest%c)continue;var z=rest/c;ways++;best=Math.min(best,x+y+z)}
  if(ways<5||ways>40)return null;
  var n=ri(best+2,best+10),sol=[];for(x=0;x*a<=T;x++)for(y=0;x*a+y*b<=T;y++){rest=T-x*a-y*b;if(rest%c)continue;z=rest/c;if(x+y+z===n&&x===0)sol.push(y)}
  if(sol.length!==1||sol[0]<1||n-sol[0]<1)return null;var y0=sol[0],z0=n-y0;
  return {lead:a+'円玉、'+b+'円玉、'+c+'円玉がたくさんあります。これらを使って、ちょうど'+T+'円をはらいます。次の問いに答えなさい。',note:'使わない硬貨があってもかまいません。',
   parts:[{q:'硬貨のまい数をできるだけ少なくすると、何まいですか。',ans:best,unit:'まい',hints:['大きい硬貨から、できるだけ多く使おう。'],steps:['大きい硬貨からできるだけ使う','→ '+best+'まい']},
    {q:a+'円玉を使わずに、'+b+'円玉と'+c+'円玉を合わせて'+n+'まい使ってはらいます。'+b+'円玉は何まいですか。',ans:y0,unit:'まい',hints:['つるかめ算。全部'+c+'円玉だと '+c+'×'+n+'＝'+(c*n)+'円。'],steps:['全部'+c+'円玉なら '+(c*n)+'円','ちがい：'+T+'−'+(c*n)+'＝'+(T-c*n),(T-c*n)+'÷（'+b+'−'+c+'）＝'+y0]},
    {q:'はらい方は全部で何通りありますか。',ans:ways,unit:'通り',hints:[a+'円玉のまい数で場合分けして、それぞれ'+b+'円玉が何まいまで使えるか数えよう。'],steps:[a+'円玉を0まい、1まい、…と決める','そのたびに'+b+'円玉のまい数を0から数え、のこりを'+c+'円玉にする','合計 '+ways+'通り']}]}})}}
];
DH.boot({id:'tokushu',icon:'🐢',title:'特殊算',lead:'つるかめ算・植木算・過不足算・通過算。ウォームアップから硬貨の組み合わせまで8レベル。',steps:steps});
})();
