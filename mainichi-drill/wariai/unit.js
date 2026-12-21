(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,fmt=DH.fmt,gcd=DH.gcd,S=DH.S;
/* 20 → 2割、25 → 2割5分 */
function wari(p){var a=Math.floor(p/10),b=p%10;return (a?a+'割':'')+(b?b+'分':'')}
function frt(n,d){var g=gcd(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d}
function frh(n,d){var g=gcd(n,d);n/=g;d/=g;return d===1?String(n):'<span class="fr"><span>'+n+'</span><span>'+d+'</span></span>'}

var steps=[
/* 1 */{name:'割合の3つの公式',lv:'w',desc:'割合のウォームアップ。くらべる量＝もとにする量×割合。',
 gen:function(){return search(function(){var M=50*ri(2,20),p=5*ri(1,18);if((M*p)%100)return null;
  var b=ri(20,200),q=pick([5,10,15,20,25,30,40,50,60,75,80]);if((b*q)%100)return null;var a=b*q/100;
  var X=10*ri(3,60),r=pick([10,20,25,30,40,60,75]);if((X*r)%100)return null;var v=X*r/100;
  return {lead:'次の問いに答えなさい。',
   parts:[{q:M+'円の'+p+'%は何円ですか。',ans:M*p/100,unit:'円',steps:['くらべる量＝もとにする量×割合',M+'×'+fmt(p/100)+'＝'+(M*p/100)]},
    {q:a+'は'+b+'の何%ですか。',ans:q,unit:'%',steps:['割合＝くらべる量÷もとにする量',a+'÷'+b+'＝'+fmt(q/100),'→ '+q+'%']},
    {q:'□円の'+r+'%は'+v+'円です。□にあてはまる数を答えなさい。',ans:X,unit:'',hints:['もとにする量＝くらべる量÷割合'],steps:['もとにする量＝くらべる量÷割合',v+'÷'+fmt(r/100)+'＝'+X]}]}})}},

/* 2 */{name:'百分率と歩合',lv:'w',desc:'1＝100%＝10割。0.1＝10%＝1割、0.01＝1%＝1分。',
 gen:function(){var k=ri(1,99),a=ri(1,9),b=ri(0,9),c=10*ri(1,9);
  return {lead:'次の□にあてはまる数を答えなさい。',
   parts:[{q:fmt(k/100)+'を百分率で表すと□%です。',ans:k,unit:'%',steps:['小数を100倍すると百分率',fmt(k/100)+'×100＝'+k+'%']},
    {q:wari(10*a+b)+'を小数で表すと□です。',ans:(10*a+b)/100,unit:'',steps:['1割＝0.1、1分＝0.01',(b?a+'割'+b+'分＝0.'+a+b:a+'割＝0.'+a)]},
    {q:c+'%は□割です。',ans:c/10,unit:'割',steps:['10%＝1割',c+'÷10＝'+(c/10)+'割']}]}}},

/* 3 */{name:'割引と消費税',lv:'k',desc:'鎌倉国際の大問2(5)の形。割合を順番にかける。もどすときは逆の順にわる。',
 gen:function(){return search(function(){var x=100*ri(8,60),d=pick([10,15,20,25,30]),af=x*(100-d)/100;if(af%10)return null;var tx=af*11/10;
  var y=100*ri(8,60),e=pick([10,15,20,25,30]),ay=y*(100-e)/100;if(ay%10)return null;var Z=ay*11/10;if(y===x)return null;
  return {lead:'次の問いに答えなさい。ただし、消費税は10%とします。',
   parts:[{q:'定価'+x+'円の品物を、'+d+'%引きで買います。消費税をふくめないねだんは何円ですか。',ans:af,unit:'円',steps:[d+'%引き → 定価の'+(100-d)+'%',x+'×'+fmt((100-d)/100)+'＝'+af]},
    {q:'（1）のねだんに消費税をふくめると、何円はらいますか。',ans:tx,unit:'円',steps:['消費税10%をふくめる → ×1.1',af+'×1.1＝'+tx]},
    {q:'ある品物を'+e+'%引きで買い、消費税をふくめて'+Z+'円はらいました。この品物の定価（税ぬき）は何円ですか。',ans:y,unit:'円',hints:['定価×'+fmt((100-e)/100)+'×1.1＝'+Z+' だよ。かけた順と逆にわってもどそう。'],steps:['定価×'+fmt((100-e)/100)+'×1.1＝'+Z,Z+'÷1.1＝'+ay,ay+'÷'+fmt((100-e)/100)+'＝'+y]}]}})}},

/* 4 */{name:'のこりの何%・何分のいくつ',lv:'k',desc:'「のこりの」は、そのときののこりがもとにする量。',
 gen:function(){return search(function(){var a=pick([2,3,4,5]),b=pick([10,20,25,30,40,50,60]),M=100*ri(5,40);if(M%a)return null;var r1=M-M/a;if((r1*b)%100)return null;var u2=r1*b/100;
  return {lead:'Aさんは'+M+'円持って買い物に行きました。はじめに所持金の1/'+a+'で本を買い、次にのこりのお金の'+b+'%でノートを買いました。次の問いに答えなさい。',
   parts:[{q:'本を買ったあと、のこりは何円ですか。',ans:r1,unit:'円',steps:['本：'+M+'×1/'+a+'＝'+(M/a)+'円',M+'−'+(M/a)+'＝'+r1+'円']},
    {q:'ノートは何円でしたか。',ans:u2,unit:'円',hints:['「のこりのお金の'+b+'%」。もとにする量は'+M+'円ではなく、本を買ったあとののこりだよ。'],steps:['もとにする量は（1）ののこり'+r1+'円',r1+'×'+fmt(b/100)+'＝'+u2]},
    {q:'さいごに、のこりは何円ですか。',ans:r1-u2,unit:'円',steps:[r1+'−'+u2+'＝'+(r1-u2)]}]}})}},

/* 5 */{name:'原価・定価・売り値',lv:'y1',desc:'原価に利益を見こんで定価、定価から割引して売り値。利益＝売り値−原価。',
 gen:function(){return search(function(){var C=100*ri(2,30),r=pick([20,25,30,40,50]),d=pick([10,15,20,25]);var T=C*(100+r)/100,Sv=T*(100-d)/100;if(T%10||Sv%1||Sv<=C)return null;
  return {lead:'原価'+C+'円の品物に、原価の'+wari(r)+'の利益を見こんで定価をつけました。しかし売れなかったので、定価の'+wari(d)+'引きで売りました。次の問いに答えなさい。',
   parts:[{q:'定価は何円ですか。',ans:T,unit:'円',steps:[wari(r)+'の利益を見こむ → 原価の'+fmt((100+r)/100)+'倍',C+'×'+fmt((100+r)/100)+'＝'+T]},
    {q:'売り値は何円ですか。',ans:Sv,unit:'円',steps:[wari(d)+'引き → 定価の'+fmt((100-d)/100)+'倍',T+'×'+fmt((100-d)/100)+'＝'+Sv]},
    {q:'利益は何円ですか。',ans:Sv-C,unit:'円',steps:['利益＝売り値−原価',Sv+'−'+C+'＝'+(Sv-C)]}]}})}},

/* 6 */{name:'利益から原価をもとめる',lv:'y1',desc:'原価を「1」と考えて、売り値が原価の何倍かを出す。',
 gen:function(){return search(function(){var r=pick([20,25,30,40,50]),d=pick([10,15,20]),f=(100+r)*(100-d)/10000;if(f<=1.001)return null;var C=100*ri(3,40),P=C*(f-1);if(Math.abs(P-Math.round(P))>1e-9||P<10)return null;P=Math.round(P);
  return {lead:'ある品物に、原価の'+wari(r)+'の利益を見こんで定価をつけ、定価の'+wari(d)+'引きで売ったところ、利益は'+P+'円でした。次の問いに答えなさい。',
   parts:[{q:'定価は、原価の何倍ですか。',ans:(100+r)/100,unit:'倍',steps:['原価を1とすると、'+wari(r)+'の利益を見こんだ定価は 1＋'+fmt(r/100)+'＝'+fmt((100+r)/100)]},
    {q:'売り値は、原価の何倍ですか。',ans:f,unit:'倍',steps:[fmt((100+r)/100)+'×'+fmt((100-d)/100)+'＝'+fmt(f)]},
    {q:'原価は何円ですか。',ans:C,unit:'円',hints:['利益は原価の（'+fmt(f)+'−1）倍。それが'+P+'円にあたるよ。'],steps:['利益は原価の '+fmt(f)+'−1＝'+fmt(f-1)+'倍','原価＝'+P+'÷'+fmt(f-1)+'＝'+C]}]}})}},

/* 7 */{name:'たくさん仕入れて売る',lv:'y2',desc:'山手学院の大問の形。売れた個数ごとに分けて、売り上げを合計する。',
 gen:function(){return search(function(){var N=10*ri(4,20),c=10*ri(8,50),r=pick([20,25,30,40,50]),T=c*(100+r)/100;if(T%10)return null;var d=pick([10,20,30,40,50]),D=T*(100-d)/100;if(D%1)return null;var k=ri(Math.ceil(N*0.4),N-5);
  var all=N*(T-c),real=k*T+(N-k)*D-N*c;if(real<=0)return null;
  return {lead:'ある店で、品物を1個'+c+'円で'+N+'個仕入れ、原価の'+wari(r)+'の利益を見こんで定価をつけました。次の問いに答えなさい。',
   parts:[{q:'定価は1個何円ですか。',ans:T,unit:'円',steps:[c+'×'+fmt((100+r)/100)+'＝'+T]},
    {q:'すべて定価で売れたとすると、利益は全部で何円ですか。',ans:all,unit:'円',steps:['1個あたりの利益：'+T+'−'+c+'＝'+(T-c)+'円',(T-c)+'×'+N+'＝'+all]},
    {q:'実際には、'+k+'個を定価で売り、のこりは定価の'+wari(d)+'引きで全部売りました。利益は全部で何円ですか。',ans:real,unit:'円',hints:['定価で売った分と、割引で売った分に分けて、売り上げを出そう。','割引した売り値は '+T+'×'+fmt((100-d)/100)+'＝'+D+'円。仕入れ値の合計は '+c+'×'+N+'。'],
     steps:['定価で売った分：'+T+'×'+k+'＝'+(T*k),'割引の売り値：'+T+'×'+fmt((100-d)/100)+'＝'+D+'円、'+D+'×'+(N-k)+'＝'+(D*(N-k)),'売り上げ合計：'+(T*k+D*(N-k)),'仕入れ値の合計：'+c+'×'+N+'＝'+(c*N),'利益：'+(T*k+D*(N-k))+'−'+(c*N)+'＝'+real]}]}})}},

/* 8 */{name:'相当算（線分図）',lv:'y2',desc:'全体を「1」として、のこりが全体の何分のいくつかを線分図で考える。',
 gen:function(){return search(function(){var a=pick([3,4,5,6]),c=pick([3,4,5,7]),b=ri(1,c-1);if(gcd(b,c)>1)return null;var n2=(a-1)*(c-b),d2=a*c,g=gcd(n2,d2);var M=d2/g*ri(2,40)*(a===6?1:1);if(M<200||M>6000||M%10)return null;var X=M*n2/d2;
  var W=360,x0=20,y=40,w1=W/a,rest=W-w1,w2=rest*b/c;
  var s='<rect x="'+x0+'" y="'+y+'" width="'+W+'" height="26" fill="#fff" stroke="#222" stroke-width="2"/>'+
   '<rect x="'+x0+'" y="'+y+'" width="'+DH.fmt(w1)+'" height="26" fill="#ddd" stroke="#222" stroke-width="2"/>'+
   '<rect x="'+DH.fmt(x0+w1)+'" y="'+y+'" width="'+DH.fmt(w2)+'" height="26" fill="#eee" stroke="#222" stroke-width="2"/>'+
   S.text([x0+w1/2,y-12],'1/'+a,{size:14})+S.text([x0+w1+w2/2,y-12],'のこりの'+b+'/'+c,{size:13})+S.text([x0+w1+w2+(rest-w2)/2,y+13],X+'円',{size:14,bold:true})+
   '<path d="M'+x0+' '+(y+34)+' Q'+(x0+W/2)+' '+(y+60)+' '+(x0+W)+' '+(y+34)+'" fill="none" stroke="#666" stroke-width="1.2"/>'+S.text([x0+W/2,y+62],'所持金（全体）',{size:13});
  return {lead:'Bさんは、所持金の1/'+a+'で本を買い、次にのこりの'+b+'/'+c+'でくつを買ったところ、'+X+'円のこりました。次の問いに答えなさい。',fig:S.svg(400,120,s,'線分図'),
   note:'分数で答えるときは 2/5 のように、横の「／」ボタンを使って入力します。',
   parts:[{q:'本を買ったあとののこりは、所持金の何分のいくつですか。',ans:(a-1)/a,ansText:frt(a-1,a),unit:'',steps:['所持金を1とすると、1−1/'+a+'＝'+frt(a-1,a)]},
    {q:'さいごにのこった'+X+'円は、所持金の何分のいくつですか。',ans:n2/d2,ansText:frt(n2,d2),unit:'',hints:['くつを買ったあとは「のこりの'+(c-b)+'/'+c+'」がのこっているよ。'],steps:['くつを買ったあと、のこりの 1−'+b+'/'+c+'＝'+frt(c-b,c)+' がのこる',frt(a-1,a)+'×'+frt(c-b,c)+'＝'+frt(n2,d2)]},
    {q:'所持金は何円でしたか。',ans:M,unit:'円',steps:[X+'円が所持金の'+frt(n2,d2)+'にあたる',X+'÷'+frt(n2,d2)+'＝'+M]}]}})}}
];
DH.boot({id:'wariai',icon:'🏷️',title:'割合と売買',lead:'割合のウォームアップから、売買損益・相当算まで8ステップ。',steps:steps});
})();
