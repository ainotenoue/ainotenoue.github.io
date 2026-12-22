/* メダルの図（SVG）。tier: b=銅 s=銀 g=金 */
var MEDAL=(function(){
 var C={b:{rim:['#f3c29a','#b86e3c','#f0b98d','#7d4321'],face:['#e7a774','#9a5a2c'],star:['#ffe2c8','#c98048'],line:'#6e3a18',rib:['#7c1f2a','#b4343f']},
        s:{rim:['#ffffff','#a8b0bd','#eef1f5','#6f7887'],face:['#e3e7ee','#9aa3b1'],star:['#ffffff','#b9c1cd'],line:'#5c6574',rib:['#1d3a72','#3460b3']},
        g:{rim:['#fff6c2','#d9a514','#ffe680','#9c6a00'],face:['#ffd84d','#c48a08'],star:['#fffbe0','#f0b915'],line:'#865600',rib:['#9b1022','#d8283b']}};
 function defs(){var s='';for(var t in C){var c=C[t];
  s+='<linearGradient id="mR'+t+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c.rim[0]+'"/><stop offset=".45" stop-color="'+c.rim[1]+'"/><stop offset=".7" stop-color="'+c.rim[2]+'"/><stop offset="1" stop-color="'+c.rim[3]+'"/></linearGradient>'+
   '<radialGradient id="mF'+t+'" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="'+c.face[0]+'"/><stop offset="1" stop-color="'+c.face[1]+'"/></radialGradient>'+
   '<linearGradient id="mS'+t+'" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="'+c.star[0]+'"/><stop offset="1" stop-color="'+c.star[1]+'"/></linearGradient>'+
   '<linearGradient id="mB'+t+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+c.rib[0]+'"/><stop offset=".5" stop-color="'+c.rib[1]+'"/><stop offset="1" stop-color="'+c.rib[0]+'"/></linearGradient>'}
  return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+s+'</defs></svg>'}
 function pts(n,R,r,cx,cy,rot){var p=[];for(var i=0;i<2*n;i++){var a=(i*Math.PI/n)+(rot||0),q=i%2?r:R;p.push((cx+q*Math.sin(a)).toFixed(2)+','+(cy-q*Math.cos(a)).toFixed(2))}return p.join(' ')}
 function svg(t){var c=C[t],cx=30,cy=28;
  var rib='<polygon points="19,36 27,40 21,66 16,60 11,64" fill="url(#mB'+t+')"/><polygon points="41,36 33,40 39,66 44,60 49,64" fill="url(#mB'+t+')"/>'+
   '<polyline points="19,36 11,64" stroke="#0003" stroke-width="1" fill="none"/><polyline points="41,36 49,64" stroke="#0003" stroke-width="1" fill="none"/>'+(t!=='b'?'<polygon points="22.2,37.6 24.6,38.8 18.6,64.6 17.2,63.2" fill="'+(t==='g'?'#ffd84d':'#fff')+'"/><polygon points="37.8,37.6 35.4,38.8 41.4,64.6 42.8,63.2" fill="'+(t==='g'?'#ffd84d':'#fff')+'"/>':'');
  var rim='<polygon points="'+pts(24,24.5,22.6,cx,cy)+'" fill="url(#mR'+t+')" stroke="'+c.line+'" stroke-width=".7"/>';
  var face='<circle cx="'+cx+'" cy="'+cy+'" r="19" fill="url(#mF'+t+')" stroke="'+c.line+'" stroke-width="1"/><circle cx="'+cx+'" cy="'+cy+'" r="16" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".9"/>';
  var star='<polygon points="'+pts(5,11,4.6,cx,cy+.6)+'" fill="url(#mS'+t+')" stroke="'+c.line+'" stroke-width=".9" stroke-linejoin="round"/>';
  var extra=t==='g'?'<polygon points="'+pts(4,3.2,.9,cx+12.5,cy-11)+'" fill="#fff"/><polygon points="'+pts(4,2.2,.6,cx-11,cy+12)+'" fill="#fff" opacity=".8"/>':t==='s'?'<polygon points="'+pts(4,2.6,.7,cx+12,cy-11)+'" fill="#fff"/>':'';
  var shine='<path d="M'+(cx-14)+' '+(cy-6)+' A16 16 0 0 1 '+(cx+4)+' '+(cy-16)+'" stroke="#fff" stroke-opacity=".7" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  return '<svg viewBox="0 0 60 68" class="msvg" aria-hidden="true">'+rib+rim+face+star+extra+shine+'</svg>'}
 return {defs:defs,svg:svg}})();
