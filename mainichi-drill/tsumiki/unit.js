(function(){
var ri=DH.ri,pick=DH.pick,search=DH.search,S=DH.S,SD=DH.SOLID;
/* 見えないかくれ方をしない積み方（おくほど高い・左ほど高い） hm[z][x]、z=0が手前 */
function stairs(nz,nx,mx){return search(function(){var hm=[];for(var z=0;z<nz;z++){hm.push([]);for(var x=0;x<nx;x++)hm[z].push(ri(0,mx))}
 for(z=0;z<nz;z++)for(x=0;x<nx;x++){if(z>0&&hm[z][x]<hm[z-1][x])return null;if(x>0&&hm[z][x]>hm[z][x-1])return null}
 var tot=sum(hm);if(tot<5||hm[nz-1][0]<2)return null;var nzc=0;hm.forEach(function(r){r.forEach(function(v){if(v)nzc++})});if(nzc<nz*nx-2)return null;return hm})}
function sum(hm){var t=0;hm.forEach(function(r){r.forEach(function(v){t+=v})});return t}
function exposed(hm,floor){var nz=hm.length,nx=hm[0].length,F=0,h=function(z,x){return z<0||x<0||z>=nz||x>=nx?0:hm[z][x]};
 for(var z=0;z<nz;z++)for(var x=0;x<nx;x++)for(var y=0;y<hm[z][x];y++){
  if(y===hm[z][x]-1)F++;if(y===0&&floor)F++;
  [[0,1],[0,-1],[1,0],[-1,0]].forEach(function(d){if(h(z+d[0],x+d[1])<=y)F++})}
 return F}
function views(hm){var nz=hm.length,nx=hm[0].length,front=[],side=[],top=[];
 for(var x=0;x<nx;x++){var m=0;for(var z=0;z<nz;z++)m=Math.max(m,hm[z][x]);front.push(m)}
 for(z=0;z<nz;z++){m=0;for(x=0;x<nx;x++)m=Math.max(m,hm[z][x]);side.push(m)}
 for(z=0;z<nz;z++){top.push([]);for(x=0;x<nx;x++)top[z].push(hm[z][x]>0)}
 return {front:front,side:side,top:top}}
function fig(hm,o){var B=SD.blocks(hm,o);return S.svg(B.W,B.H,B.svg,'積み木の図')}
/* 投影図（正面・上・右） */
function viewFig(v,nz,nx,mh){var u=22,g=36,s='',x0=14,y0=20,H=mh*u;
 v.front.forEach(function(h,x){for(var y=0;y<h;y++)s+='<rect x="'+(x0+x*u)+'" y="'+(y0+H-(y+1)*u)+'" width="'+u+'" height="'+u+'" fill="#ddd" stroke="#222" stroke-width="1.6"/>'});
 s+=S.text([x0+nx*u/2,y0+H+16],'正面から見た図',{size:12});
 var x1=x0+nx*u+g;v.top.forEach(function(r,z){r.forEach(function(on,x){if(on)s+='<rect x="'+(x1+x*u)+'" y="'+(y0+H-(z+1)*u)+'" width="'+u+'" height="'+u+'" fill="#ddd" stroke="#222" stroke-width="1.6"/>'})});
 s+=S.text([x1+nx*u/2,y0+H+16],'真上から見た図',{size:12});
 var x2=x1+nx*u+g;v.side.forEach(function(h,z){for(var y=0;y<h;y++)s+='<rect x="'+(x2+z*u)+'" y="'+(y0+H-(y+1)*u)+'" width="'+u+'" height="'+u+'" fill="#ddd" stroke="#222" stroke-width="1.6"/>'});
 s+=S.text([x2+nz*u/2,y0+H+16],'右から見た図',{size:12});
 return S.svg(x2+nz*u+16,y0+H+28,s,'投影図')}
/* 投影図に合う積み方をすべて調べて、最大と最小 */
function maxmin(v,nz,nx,mh){var cells=[];for(var z=0;z<nz;z++)for(var x=0;x<nx;x++)if(v.top[z][x])cells.push([z,x]);var mx=-1,mn=1e9,cur=[];
 (function go(i){if(i===cells.length){var hm=[];for(var z=0;z<nz;z++){hm.push([]);for(var x=0;x<nx;x++)hm[z].push(0)}cur.forEach(function(h,k){hm[cells[k][0]][cells[k][1]]=h});var w=views(hm);if(''+w.front===''+v.front&&''+w.side===''+v.side){var t=sum(hm);mx=Math.max(mx,t);mn=Math.min(mn,t)}return}
  var c=cells[i],lim=Math.min(v.front[c[1]],v.side[c[0]]);for(var h=1;h<=lim;h++){cur[i]=h;go(i+1)}})(0);return [mx,mn]}

var steps=[
/* 1 */{name:'積み木を数える',lv:'w',desc:'積み木のウォームアップ。列ごとに「何こ積んであるか」を数えてたす。',
 gen:function(){var hm=stairs(3,3,3);
  return {lead:'1辺1cmの立方体の積み木を、下の図のように積みました。見えないところにも、積み木はすき間なくつまっています。次の問いに答えなさい。',fig:fig(hm),
   parts:[{q:'積み木は全部で何こありますか。',ans:sum(hm),unit:'こ',hints:['おくの列、まん中の列、手前の列に分けて数えよう。'],steps:['手前の列から：'+hm.map(function(r){return '（'+r.join('＋')+'）'}).join('＋'),'＝'+sum(hm)+'こ']}]}}},

/* 2 */{name:'3つの方向から見る',lv:'w',desc:'正面・真上・右から見たとき、見える正方形の数を考える。',
 gen:function(){var hm=stairs(3,3,3),v=views(hm),tp=0;v.top.forEach(function(r){r.forEach(function(b){if(b)tp++})});
  return {lead:'1辺1cmの立方体の積み木を、下の図のように積みました。見えないところにも、積み木はすき間なくつまっています。次の問いに答えなさい。',fig:fig(hm),
   parts:[{q:'真上から見ると、正方形はいくつ見えますか。',ans:tp,unit:'こ',steps:['積み木がのっているマスの数','→ '+tp+'こ']},
    {q:'正面から見ると、正方形はいくつ見えますか。',ans:v.front.reduce(function(a,b){return a+b},0),unit:'こ',hints:['正面から見ると、たての列ごとにいちばん高いところまで見えるよ。'],steps:['左の列から、いちばん高い数：'+v.front.join('、'),v.front.join('＋')+'＝'+v.front.reduce(function(a,b){return a+b},0)]},
    {q:'右から見ると、正方形はいくつ見えますか。',ans:v.side.reduce(function(a,b){return a+b},0),unit:'こ',steps:['手前の列から、いちばん高い数：'+v.side.join('、'),v.side.join('＋')+'＝'+v.side.reduce(function(a,b){return a+b},0)]}]}}},

/* 3 */{name:'積み木の表面積',lv:'k',desc:'6つの方向（上・下・前・後・左・右）から見える面を数えてたす。',
 gen:function(){var hm=stairs(3,3,3),v=views(hm),tp=0;v.top.forEach(function(r){r.forEach(function(b){if(b)tp++})});var F=exposed(hm,true),s0=pick([1,2,3]);
  return {lead:'1辺'+s0+'cmの立方体の積み木を、下の図のように積みました。見えないところにも、積み木はすき間なくつまっています。この立体の表面（床についている面もふくめる）について、次の問いに答えなさい。',fig:fig(hm),
   parts:[{q:'上から見える面と下から見える面は、合わせて正方形いくつ分ですか。',ans:2*tp,unit:'こ',steps:['真上から見て'+tp+'こ、真下からも同じ'+tp+'こ',tp+'×2＝'+(2*tp)]},
    {q:'表面全体は、正方形いくつ分ですか。',ans:F,unit:'こ',hints:['前と後ろ、左と右も、見える正方形の数は同じ。ただし、へこんだところがあると見えない面もあるので注意。'],steps:['上下：'+(2*tp)+'、前後：'+(2*v.front.reduce(function(a,b){return a+b},0))+'、左右：'+(2*v.side.reduce(function(a,b){return a+b},0)),'合計 '+F+'こ（このならべ方では、かくれた面はない）']},
    {q:'この立体の表面積は何cm²ですか。',ans:F*s0*s0,unit:'cm²',steps:['正方形1つは '+s0+'×'+s0+'＝'+(s0*s0)+'cm²',F+'×'+(s0*s0)+'＝'+(F*s0*s0)]}]}}},

/* 4 */{name:'投影図から個数を考える',lv:'y1',desc:'山手学院2020年度の形。3方向の図に合う積み方の、いちばん多い場合と少ない場合。',
 gen:function(){return search(function(){var nz=3,nx=3,hm=[];for(var z=0;z<nz;z++){hm.push([]);for(var x=0;x<nx;x++)hm[z].push(Math.random()<.2?0:ri(1,3))}
  var v=views(hm),r=maxmin(v,nz,nx,3);if(r[0]===r[1]||r[0]<6)return null;
  return {lead:'1辺1cmの立方体の積み木をいくつか積んで立体をつくりました。下の図は、この立体を正面、真上、右から見た図です。次の問いに答えなさい。',fig:viewFig(v,nz,nx,3),
   parts:[{q:'積み木の数がいちばん多い場合、何こですか。',ans:r[0],unit:'こ',hints:['真上から見た図の各マスに、正面と右から見た高さのうち低いほうまで積めるよ。'],steps:['真上の図の各マスに「正面の高さ」と「右の高さ」の小さいほうを書く','それをすべてたす → '+r[0]+'こ']},
    {q:'積み木の数がいちばん少ない場合、何こですか。',ans:r[1],unit:'こ',hints:['正面と右から見た高さが、どこか1つの列で出ていればいいよ。高い列を同じマスで兼ねられないか考えよう。'],steps:['正面・右から見た高さを、できるだけ少ないマスで実現する','ほかのマスは1こずつ','→ '+r[1]+'こ']}]}})}},

/* 5 */{name:'色をぬった立方体を切る',lv:'y1',desc:'大きな立方体の表面に色をぬって小さく切る。かど・辺・面のまん中・中で分ける。',
 gen:function(){var n=ri(3,6),hm=[];for(var z=0;z<n;z++){hm.push([]);for(var x=0;x<n;x++)hm[z].push(n)}
  var B=SD.blocks(hm,{w:220,h:200,color:function(){return ['#bdbdbd','#d6d6d6','#a8a8a8']}});
  return {lead:'1辺1cmの立方体を'+(n*n*n)+'こ使って、1辺'+n+'cmの大きな立方体をつくり、表面（底もふくむ6つの面）全体に色をぬりました。これをもとの1辺1cmの立方体にばらばらにします。次の問いに答えなさい。',fig:S.svg(B.W,B.H,B.svg,'大きな立方体'),
   parts:[{q:'2つの面だけに色がぬられている立方体は何こですか。',ans:12*(n-2),unit:'こ',hints:['2面ぬられているのは、大きな立方体の「辺」の上（かどをのぞく）にある立方体。辺は12本あるよ。'],steps:['1本の辺に、かどをのぞいて '+n+'−2＝'+(n-2)+'こ','辺は12本 → '+(n-2)+'×12＝'+(12*(n-2))]},
    {q:'1つの面だけに色がぬられている立方体は何こですか。',ans:6*(n-2)*(n-2),unit:'こ',steps:['1つの面のまん中の部分：'+(n-2)+'×'+(n-2)+'＝'+((n-2)*(n-2)),'面は6つ → ×6＝'+(6*(n-2)*(n-2))]},
    {q:'どの面にも色がぬられていない立方体は何こですか。',ans:Math.pow(n-2,3),unit:'こ',steps:['中にかくれている部分は1辺'+(n-2)+'の立方体',(n-2)+'×'+(n-2)+'×'+(n-2)+'＝'+Math.pow(n-2,3)]}]}}},

/* 6 */{name:'くりぬいた立方体',lv:'y2',desc:'くりぬいた穴が重なるところは、2回数えないように。1だんずつ考えるとわかりやすい。',
 gen:function(){return search(function(){var n=pick([3,4,5]),k=n===3?1:ri(1,2);
  function pickSq(){var a=[];while(a.length<k){var c=[ri(0,n-1),ri(0,n-1)],s=c.join();if(a.indexOf(s)<0)a.push(s)}return a}
  var fr=pickSq(),tp=pickSq(),rt=pickSq(); /* fr: x,y ／ tp: x,z ／ rt: z,y */
  var removed=0,frOnly=0;for(var x=0;x<n;x++)for(var y=0;y<n;y++)for(var z=0;z<n;z++){var a=fr.indexOf(x+','+y)>=0,b=tp.indexOf(x+','+z)>=0,c=rt.indexOf(z+','+y)>=0;if(a||b||c)removed++}
  var left=n*n*n-removed;if(left<=0)return null;
  var hm=[];for(var zz=0;zz<n;zz++){hm.push([]);for(var xx=0;xx<n;xx++)hm[zz].push(n)}
  var B=SD.blocks(hm,{w:330,h:300,color:function(cb){var X=cb[0],Y=cb[1],Z=cb[2];return [Z===0&&fr.indexOf(X+','+Y)>=0?'#222':'#fff',Y===n-1&&tp.indexOf(X+','+Z)>=0?'#222':'#e6e6e6',X===n-1&&rt.indexOf(Z+','+Y)>=0?'#222':'#cfcfcf']}});
  return {lead:'1辺1cmの立方体を'+(n*n*n)+'こ積んで、1辺'+n+'cmの大きな立方体をつくりました。図の黒い正方形の部分を、それぞれ反対がわの面まで、まっすぐくりぬきます（正面・上・右の3つの方向）。次の問いに答えなさい。',fig:S.svg(B.W,B.H,B.svg,'くりぬく立方体'),
   parts:[{q:'正面の黒い部分だけを反対がわまでくりぬくと、取りのぞかれる立方体は何こですか。',ans:k*n,unit:'こ',steps:['黒い正方形1つにつき、おく行き'+n+'こ',k+'×'+n+'＝'+(k*n)]},
    {q:'3つの方向すべてをくりぬいたあと、のこる立方体は何こですか。',ans:left,unit:'こ',hints:['上から1だんずつ、真上から見た図をかいて、くりぬかれる場所に×をつけよう。','穴が交わるところは、1回しか取りのぞかれないよ。'],steps:['1だんずつ、くりぬかれる立方体に×をつけて数える','取りのぞかれる立方体は全部で'+removed+'こ',(n*n*n)+'−'+removed+'＝'+left+'こ']}]}})}}
];
/* ADD8：8レベルにそろえるために追加 */
steps.splice(5,0,
{name:'立方体にするには何こ必要か',lv:'y1',desc:'まず、いちばん小さい立方体の1辺を決める。そこから、今ある積み木をひく。',
 gen:function(){var hm=search(function(){var h=stairs(3,3,3);return sum(h)<27?h:null}),t=sum(hm);
  return {lead:'1辺1cmの立方体の積み木を、下の図のように積みました。見えないところにも、積み木はすき間なくつまっています。この形に積み木を加えて、できるだけ小さい立方体をつくります。次の問いに答えなさい。',fig:fig(hm),
   parts:[{q:'今、積み木は何こありますか。',ans:t,unit:'こ',steps:['列ごとにたす → '+t+'こ']},
    {q:'できる立方体の1辺は何cmですか。',ans:3,unit:'cm',hints:['たて・横・高さのうち、いちばん長いところに合わせる。'],steps:['たて3、横3、高さ3 → 1辺3cm']},
    {q:'積み木をあと何こ加えればよいですか。',ans:27-t,unit:'こ',steps:['3×3×3＝27','27−'+t+'＝'+(27-t)]}]}}},
{name:'階段の形の積み木',lv:'y1',desc:'段の数がふえるきまりを見つける。表面は6つの方向から見て数える。',
 gen:function(){var n=ri(4,9),row=[];for(var i=n;i>=1;i--)row.push(i);var hm=[row],ex=[[4,3,2,1]];var B=SD.blocks(ex,{w:240,h:170});
  return {lead:'1辺1cmの立方体の積み木を、下の図のように1列の階段の形に積みます。図は4段の例です（1段目が4こ、2段目が3こ、…）。これと同じようにして、'+n+'段の階段をつくります。床についている面もふくめて考えます。次の問いに答えなさい。',fig:S.svg(B.W,B.H,B.svg,'4段の階段の例'),
   parts:[{q:n+'段の階段には、積み木が何こ必要ですか。',ans:n*(n+1)/2,unit:'こ',steps:['1＋2＋…＋'+n,'＝（1＋'+n+'）×'+n+'÷2＝'+(n*(n+1)/2)]},
    {q:'この立体の表面積は何cm²ですか。',ans:exposed(hm,true),unit:'cm²',hints:['前と後ろから見ると、どちらも積み木の数と同じ'+(n*(n+1)/2)+'こ。','上と下からは'+n+'こずつ、左と右からも'+n+'こずつ見える。'],steps:['前後：'+(n*(n+1)/2)+'×2＝'+(n*(n+1)),'上下：'+n+'×2、左右：'+n+'×2','合計 '+(n*(n+1))+'＋'+(4*n)+'＝'+(n*(n+1)+4*n)]}]}}});
DH.boot({id:'tsumiki',icon:'🧱',title:'積み木',lead:'積み木を数えるウォームアップから、くりぬいた立方体まで8レベル。',steps:steps});
})();
