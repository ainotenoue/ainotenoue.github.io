/* 立体の図（見取図）を描く道具。見える辺は実線、見えない辺は点線。 */
(function(){
var S=DH.S;
var DX=0.5,DY=0.32; /* おく行き方向（右上） */
function P3(p){return [p[0]+p[2]*DX,-(p[1]+p[2]*DY)]}
/* 描いた点を枠に収める */
function frame(pts,maxW,maxH,pad){var xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]});
 var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
 var k=Math.min((maxW-2*pad)/((x1-x0)||1),(maxH-2*pad)/((y1-y0)||1));
 return {k:k,W:Math.round((x1-x0)*k+2*pad),H:Math.round((y1-y0)*k+2*pad),f:function(p){return [pad+(p[0]-x0)*k,pad+(p[1]-y0)*k]}}}
/* 角柱：front＝手前の面の頂点（x,y、左回り）、L＝おく行き */
function prism(front,L,o){o=o||{};var n=front.length;
 var F=front.map(function(p){return [p[0],p[1],0]}),B=front.map(function(p){return [p[0],p[1],L]});
 var vis=[];for(var i=0;i<n;i++){var a=front[i],b=front[(i+1)%n],nx=b[1]-a[1],ny=-(b[0]-a[0]);vis.push(nx*DX+ny*DY>1e-9)}
 var all=F.concat(B).map(P3),fr=frame(all.concat((o.extra||[]).map(P3)),o.w||360,o.h||230,o.pad||46),f=function(p){return fr.f(P3(p))};
 var dash='',solid='';
 for(i=0;i<n;i++){var j=(i+1)%n;
  solid+=S.line(f(F[i]),f(F[j]),{w:2});
  (vis[i]?function(s){solid+=s}:function(s){dash+=s})(S.line(f(B[i]),f(B[j]),vis[i]?{w:2}:{w:1.2,dash:'5 4',c:'#555'}));
  var cv=vis[i]||vis[(i-1+n)%n];(cv?function(s){solid+=s}:function(s){dash+=s})(S.line(f(F[i]),f(B[i]),cv?{w:2}:{w:1.2,dash:'5 4',c:'#555'}))}
 var fill=o.fill?S.poly(F.map(f),{fill:o.fill,w:0}):'';
 return {svg:fill+dash+solid,f:f,W:fr.W,H:fr.H,F:F,B:B}}
/* 円柱（たて置き） */
function cylinder(r,h,o){o=o||{};var k=Math.min((o.w||300)/(2*r+2),(o.h||240)/(h+r*0.8+1)),cx=(o.w||300)/2,ry=r*k*0.32,rx=r*k,top=20+ry,bot=top+h*k;
 var s='<ellipse cx="'+cx+'" cy="'+top+'" rx="'+rx+'" ry="'+ry+'" fill="'+(o.fill||'none')+'" stroke="#222" stroke-width="2"/>'+
  '<path d="M'+(cx-rx)+' '+bot+' A'+rx+' '+ry+' 0 0 0 '+(cx+rx)+' '+bot+'" fill="none" stroke="#222" stroke-width="2"/>'+
  '<path d="M'+(cx-rx)+' '+bot+' A'+rx+' '+ry+' 0 0 1 '+(cx+rx)+' '+bot+'" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="5 4"/>'+
  S.line([cx-rx,top],[cx-rx,bot])+S.line([cx+rx,top],[cx+rx,bot]);
 return {svg:s,W:o.w||300,H:Math.round(bot+ry+30),cx:cx,top:top,bot:bot,rx:rx,ry:ry,k:k}}
/* 円すい（たて置き） */
function cone(r,h,o){o=o||{};var k=Math.min((o.w||300)/(2*r+2),(o.h||240)/(h+r*0.8+1)),cx=(o.w||300)/2,ry=r*k*0.32,rx=r*k,apex=20,bot=apex+h*k;
 var s='<path d="M'+(cx-rx)+' '+bot+' A'+rx+' '+ry+' 0 0 0 '+(cx+rx)+' '+bot+'" fill="none" stroke="#222" stroke-width="2"/>'+
  '<path d="M'+(cx-rx)+' '+bot+' A'+rx+' '+ry+' 0 0 1 '+(cx+rx)+' '+bot+'" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="5 4"/>'+
  S.line([cx,apex],[cx-rx,bot])+S.line([cx,apex],[cx+rx,bot]);
 return {svg:s,W:o.w||300,H:Math.round(bot+ry+30),cx:cx,apex:apex,bot:bot,rx:rx,ry:ry,k:k}}
/* 単位立方体を積んだ図。hm[z][x]＝高さ（zは手前0→おく） */
function blocks(hm,o){o=o||{};var nz=hm.length,nx=hm[0].length,cubes=[];
 for(var z=nz-1;z>=0;z--)for(var x=0;x<nx;x++)for(var y=0;y<hm[z][x];y++)cubes.push([x,y,z]);
 /* 描く順番：おく→手前、左→右、下→上 */
 cubes.sort(function(a,b){return (b[2]-a[2])||(a[0]-b[0])||(a[1]-b[1])});
 var pts=[];cubes.forEach(function(c){[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]].forEach(function(d){pts.push(P3([c[0]+d[0],c[1]+d[1],c[2]+d[2]]))})});
 if(!pts.length)pts=[[0,0],[1,1]];
 var fr=frame(pts,o.w||320,o.h||230,o.pad||16),f=function(p){return fr.f(P3(p))},s='';
 var col=o.color||function(){return ['#ffffff','#e6e6e6','#cfcfcf']};
 cubes.forEach(function(c){var x=c[0],y=c[1],z=c[2],cs=col(c);
  s+=S.poly([f([x,y,z]),f([x+1,y,z]),f([x+1,y+1,z]),f([x,y+1,z])],{fill:cs[0],w:1.4})+
   S.poly([f([x+1,y,z]),f([x+1,y,z+1]),f([x+1,y+1,z+1]),f([x+1,y+1,z])],{fill:cs[2],w:1.4})+
   S.poly([f([x,y+1,z]),f([x+1,y+1,z]),f([x+1,y+1,z+1]),f([x,y+1,z+1])],{fill:cs[1],w:1.4})});
 return {svg:s,W:fr.W,H:fr.H,f:f}}
DH.SOLID={P3:P3,frame:frame,prism:prism,cylinder:cylinder,cone:cone,blocks:blocks};
})();
