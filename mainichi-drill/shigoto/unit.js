(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,gcd=DH.gcd,lcm=DH.lcm,fmt=DH.fmt;
function frt(n,d){var g=gcd(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d}
var NOTE='分数で答えるときは、横の「／」ボタンを使って 3/4 のように入力します。';

var steps=[
/* 1 */{name:'全体を1とする',lv:'w',desc:'仕事算のウォームアップ。a日で終わる仕事は、1日に全体の1/a。',
 gen:function(){return search(function(){var a=ri(4,15),x=ri(2,a-1),b=ri(3,12);if(a===b)return null;
  return {lead:'ある仕事を、Aさん1人ですると'+a+'日、Bさん1人ですると'+b+'日かかります。仕事全体の量を1として、次の問いに答えなさい。',note:NOTE,
   parts:[{q:'Aさんが1日にする仕事は、全体の何分のいくつですか。',ans:1/a,ansText:frt(1,a),steps:['全体1を'+a+'日でするので、1÷'+a+'＝'+frt(1,a)]},
    {q:'Aさんが'+x+'日でする仕事は、全体の何分のいくつですか。',ans:x/a,ansText:frt(x,a),steps:[frt(1,a)+'×'+x+'＝'+frt(x,a)]},
    {q:'AさんとBさんの2人で1日にする仕事は、全体の何分のいくつですか。',ans:1/a+1/b,ansText:frt(a+b,a*b),steps:[frt(1,a)+'＋'+frt(1,b)+'＝'+frt(a+b,a*b)]}]}})}},

/* 2 */{name:'2人でする（全体を最小公倍数に）',lv:'k',desc:'全体を「日数の最小公倍数」にすると、整数で計算できる。',
 gen:function(){return search(function(){var a=ri(4,20),b=ri(4,20);if(a===b)return null;var L=lcm(a,b),pa=L/a,pb=L/b;if(L%(pa+pb)||L>180)return null;var d=L/(pa+pb);
  return {lead:'ある仕事を、Aさん1人ですると'+a+'日、Bさん1人ですると'+b+'日かかります。仕事全体の量を、'+a+'と'+b+'の最小公倍数の'+L+'として、次の問いに答えなさい。',
   parts:[{q:'Aさんが1日にする仕事の量はいくつですか。',ans:pa,steps:[L+'÷'+a+'＝'+pa]},
    {q:'Bさんが1日にする仕事の量はいくつですか。',ans:pb,steps:[L+'÷'+b+'＝'+pb]},
    {q:'2人でいっしょにすると、何日で終わりますか。',ans:d,unit:'日',steps:['2人で1日に '+pa+'＋'+pb+'＝'+(pa+pb),L+'÷'+(pa+pb)+'＝'+d+'日']}]}})}},

/* 3 */{name:'とちゅうで交代する',lv:'k',desc:'したぶんを引いて、のこりの仕事を次の人の1日分でわる。',
 gen:function(){return search(function(){var a=ri(6,20),b=ri(6,24);if(a===b)return null;var L=lcm(a,b),pa=L/a,pb=L/b;if(L>240)return null;var x=ri(1,a-1),rest=L-pa*x;if(rest%pb)return null;var y=rest/pb;
  return {lead:'ある仕事を、Aさん1人ですると'+a+'日、Bさん1人ですると'+b+'日かかります。この仕事をはじめにAさんが'+x+'日し、のこりをBさんがしました。仕事全体の量を'+L+'として、次の問いに答えなさい。',
   parts:[{q:'Aさんが'+x+'日でした仕事の量はいくつですか。',ans:pa*x,steps:['Aの1日分：'+L+'÷'+a+'＝'+pa,pa+'×'+x+'＝'+(pa*x)]},
    {q:'のこりの仕事の量はいくつですか。',ans:rest,steps:[L+'−'+(pa*x)+'＝'+rest]},
    {q:'Bさんは何日でのこりの仕事を終えましたか。',ans:y,unit:'日',steps:['Bの1日分：'+L+'÷'+b+'＝'+pb,rest+'÷'+pb+'＝'+y+'日']}]}})}},

/* 4 */{name:'とちゅうで休む',lv:'y1',desc:'休まなかった人の仕事を先に引く。のこりが休んだ人のした仕事。',
 gen:function(){return search(function(){var a=ri(6,20),b=ri(8,24);if(a===b)return null;var L=lcm(a,b),pa=L/a,pb=L/b;if(L>240)return null;var T=ri(3,b-1),wb=pb*T,ra=L-wb;if(ra<=0||ra%pa)return null;var wa=ra/pa,off=T-wa;if(off<1)return null;
  return {lead:'ある仕事を、Aさん1人ですると'+a+'日、Bさん1人ですると'+b+'日かかります。この仕事を2人でいっしょに始めましたが、Aさんがとちゅうで何日か休んだので、仕事を始めてから終わるまでに'+T+'日かかりました。Bさんは1日も休みませんでした。次の問いに答えなさい。',
   parts:[{q:'仕事全体の量を'+L+'とします。Bさんが'+T+'日でした仕事の量はいくつですか。',ans:wb,steps:['Bの1日分：'+L+'÷'+b+'＝'+pb,pb+'×'+T+'＝'+wb]},
    {q:'Aさんは何日はたらきましたか。',ans:wa,unit:'日',hints:['Aさんがした仕事は、全体からBさんのした分を引いたのこり。'],steps:['Aがした仕事：'+L+'−'+wb+'＝'+ra,'Aの1日分は'+pa+' → '+ra+'÷'+pa+'＝'+wa+'日']},
    {q:'Aさんは何日休みましたか。',ans:off,unit:'日',steps:[T+'−'+wa+'＝'+off+'日']}]}})}},

/* 5 */{name:'2人ずつの組（3人の仕事算）',lv:'y1',desc:'山手学院2026年度の形。3つの組を合わせると、3人の2日分。',
 gen:function(){return search(function(){var a=ri(1,6),b=ri(1,6),c=ri(1,6);if(a===b||b===c||a===c)return null;var L=lcm(a+b,b+c,c+a,a+b+c,a);if(L>360)return null;
  var x=L/(a+b),y=L/(b+c),z=L/(c+a),t3=L/(a+b+c),ta=L/a;
  return {lead:'ある仕事を、AさんとBさんの2人ですると'+x+'日、BさんとCさんの2人ですると'+y+'日、CさんとAさんの2人ですると'+z+'日かかります。仕事全体の量を'+L+'として、次の問いに答えなさい。',
   parts:[{q:'Aさん、Bさん、Cさんの3人が1日にする仕事の量の和はいくつですか。',ans:a+b+c,hints:['A＋B、B＋C、C＋Aを全部たすと、だれが何回出てくるかな？'],steps:['A＋B＝'+L+'÷'+x+'＝'+(a+b)+'、B＋C＝'+(b+c)+'、C＋A＝'+(c+a),'3つをたすと（A＋B＋C）の2倍：'+(2*(a+b+c)),(2*(a+b+c))+'÷2＝'+(a+b+c)]},
    {q:'3人でいっしょにすると、何日で終わりますか。',ans:t3,unit:'日',steps:[L+'÷'+(a+b+c)+'＝'+t3+'日']},
    {q:'Aさん1人ですると、何日で終わりますか。',ans:ta,unit:'日',hints:['3人の1日分から、BさんとCさんの1日分を引くと、Aさんの1日分。'],steps:['A＝（A＋B＋C）−（B＋C）＝'+(a+b+c)+'−'+(b+c)+'＝'+a,L+'÷'+a+'＝'+ta+'日']}]}})}},

/* 6 */{name:'1こあたりの時間（皮むき）',lv:'y2',desc:'山手学院2024年度の形。1分あたりに何こできるかにそろえる。',
 gen:function(){return search(function(){var p=pick([10,12,15,20,30]),q=pick([12,15,20,30,60]);if(p>=q)return null;var ra=60/p,rb=60/q,r=ra+rb,N=r*ri(6,20),T=N/r;var t=ri(2,T-2),left=N-r*t;if(left%ra)return null;var tt=t+left/ra;
  return {lead:'じゃがいもの皮を、Aさんは1こ'+p+'秒、Bさんは1こ'+q+'秒でむきます。じゃがいもが'+N+'こあります。次の問いに答えなさい。',
   parts:[{q:'2人が同時にむくと、1分間に合わせて何こむけますか。',ans:r,unit:'こ',steps:['A：60÷'+p+'＝'+ra+'こ、B：60÷'+q+'＝'+rb+'こ',ra+'＋'+rb+'＝'+r+'こ']},
    {q:N+'こ全部を2人でむくと、何分かかりますか。',ans:T,unit:'分',steps:[N+'÷'+r+'＝'+T+'分']},
    {q:'はじめの'+t+'分は2人でむき、そのあとBさんがぬけて、のこりをAさん1人でむきました。全部むき終わるのは、むき始めてから何分後ですか。',ans:tt,unit:'分後',hints:['2人で'+t+'分にむいた数を引いて、のこりをAさんの1分あたりの数でわろう。'],steps:['2人で'+t+'分：'+r+'×'+t+'＝'+(r*t)+'こ','のこり：'+N+'−'+(r*t)+'＝'+left+'こ','A1人で '+left+'÷'+ra+'＝'+(left/ra)+'分',t+'＋'+(left/ra)+'＝'+tt+'分後']}]}})}},

/* 7 */{name:'回数で考える（切り上げ）',lv:'y2',desc:'山手学院2020年度の形。「何回で運べるか」は、あまりが出たら1回ふやす。',
 gen:function(){return search(function(){var a=ri(6,20),b=ri(a+2,30);var L=lcm(a,b);if(L>300)return null;var pa=L/a,pb=L/b,s=pa+pb;if(L%s===0)return null;var n=Math.ceil(L/s);
  return {lead:'ある荷物を全部運ぶのに、大型トラック1台だと'+a+'回、小型トラック1台だと'+b+'回かかります。荷物全体の量を'+L+'として、次の問いに答えなさい。',
   parts:[{q:'大型トラックが1回に運ぶ量はいくつですか。',ans:pa,steps:[L+'÷'+a+'＝'+pa]},
    {q:'小型トラックが1回に運ぶ量はいくつですか。',ans:pb,steps:[L+'÷'+b+'＝'+pb]},
    {q:'大型と小型を1台ずつ使って同時に運ぶと、全部運ぶのに何回かかりますか。',ans:n,unit:'回',hints:['2台で1回に'+s+'運べる。わり切れないとき、のこった荷物も運ばないといけないよ。'],steps:['2台で1回に '+pa+'＋'+pb+'＝'+s,L+'÷'+s+'＝'+Math.floor(L/s)+'あまり'+(L%s),'あまりの荷物にもう1回 → '+n+'回']}]}})}},

/* 8 */{name:'ニュートン算（行列と窓口）',lv:'y2',desc:'山手学院2022年度の形。ふえる人数と、へる人数の差で考える。',
 gen:function(){return search(function(){var r=ri(4,12),x=ri(1,r-1),t1=ri(10,40),N=(r-x)*t1;if(N%(2*r-x)||N%(3*r-x))return null;var t2=N/(2*r-x),t3=N/(3*r-x);if(t2===t1||t3===t2)return null;
  return {lead:'ある窓口の前に'+N+'人の行列があります。行列には毎分同じ人数ずつ人が加わります。窓口を1つ開けると'+t1+'分で行列がなくなり、2つ開けると'+t2+'分で行列がなくなります。窓口1つが1分に受けつける人数はどれも同じです。次の問いに答えなさい。',
   parts:[{q:'窓口を1つ開けたとき、行列は1分に何人ずつへりますか。',ans:r-x,unit:'人',steps:[N+'人が'+t1+'分でなくなる',N+'÷'+t1+'＝'+(r-x)+'人']},
    {q:'窓口1つが1分に受けつける人数は何人ですか。',ans:r,unit:'人',hints:['2つ開けたときは1分に'+N+'÷'+t2+'＝'+(2*r-x)+'人へる。窓口を1つふやすと、へる人数がいくつふえたかな？'],steps:['2つのとき：'+N+'÷'+t2+'＝'+(2*r-x)+'人ずつへる','窓口が1つふえて、へる人数が '+(2*r-x)+'−'+(r-x)+'＝'+r+'人ふえた','→ 窓口1つで1分に'+r+'人']},
    {q:'窓口を3つ開けると、何分で行列がなくなりますか。',ans:t3,unit:'分',steps:['1分にふえる人数：'+r+'−'+(r-x)+'＝'+x+'人','3つのとき1分にへる人数：'+r+'×3−'+x+'＝'+(3*r-x)+'人',N+'÷'+(3*r-x)+'＝'+t3+'分']}]}})}}
];
DH.boot({id:'shigoto',icon:'🤝',title:'仕事算',lead:'全体を1とするウォームアップから、ニュートン算まで8ステップ。',steps:steps});
})();
