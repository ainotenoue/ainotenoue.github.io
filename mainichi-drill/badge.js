/* まいにちドリル：GOLDコインと、全レベルクリアのハンコ（猫） */
var BADGE=(function(){
 function defs(){return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
  '<radialGradient id="bgCoin" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff6c4"/><stop offset=".45" stop-color="#f3c43a"/><stop offset="1" stop-color="#b9800a"/></radialGradient>'+
  '<linearGradient id="bgRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe98a"/><stop offset=".5" stop-color="#c8900f"/><stop offset="1" stop-color="#8a5c00"/></linearGradient>'+
  /* ハンコのかすれ */
  '<filter id="bgInk" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="4" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -6 4.1" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>'+
  '</defs></svg>'}
 /* GOLDコイン */
 function coin(){var s='<svg viewBox="0 0 64 64" class="coin" aria-hidden="true">';
  s+='<circle cx="32" cy="33.5" r="29" fill="#8a5c00" opacity=".35"/>';
  s+='<circle cx="32" cy="32" r="29" fill="url(#bgRim)"/>';
  for(var i=0;i<36;i++){var a=i*Math.PI/18,x1=32+27.2*Math.cos(a),y1=32+27.2*Math.sin(a),x2=32+29*Math.cos(a),y2=32+29*Math.sin(a);s+='<line x1="'+x1.toFixed(2)+'" y1="'+y1.toFixed(2)+'" x2="'+x2.toFixed(2)+'" y2="'+y2.toFixed(2)+'" stroke="#8a5c00" stroke-opacity=".45" stroke-width="1"/>'}
  s+='<circle cx="32" cy="32" r="23.5" fill="url(#bgCoin)" stroke="#9c6a00" stroke-width="1.2"/><circle cx="32" cy="32" r="20.5" fill="none" stroke="#fff3b8" stroke-opacity=".8" stroke-width=".9"/>';
  s+='<text x="32" y="36.4" text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" font-weight="700" font-size="13.6" letter-spacing="0" fill="#fff6c8" opacity=".9">GOLD</text>';
  s+='<text x="32" y="35.4" text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" font-weight="700" font-size="13.6" letter-spacing="0" fill="#7a4a00">GOLD</text>';
  s+='<path d="M14 25 A20 20 0 0 1 30 12.5" stroke="#fff" stroke-opacity=".75" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  return s+'</svg>'}
 /* 猫のハンコ（赤） */
 function stamp(){var R='#d3263a',s='<svg viewBox="0 0 64 64" class="stamp" aria-hidden="true"><g filter="url(#bgInk)" transform="rotate(-10 32 32)">';
  s+='<circle cx="32" cy="32" r="28.5" fill="none" stroke="'+R+'" stroke-width="3.4"/><circle cx="32" cy="32" r="24" fill="none" stroke="'+R+'" stroke-width="1.3"/>';
  /* 顔と耳 */
  s+='<path d="M17.5 31 L19 16.5 L27 23 Q32 21.6 37 23 L45 16.5 L46.5 31 Q47.5 44.5 32 45.5 Q16.5 44.5 17.5 31 Z" fill="'+R+'"/>';
  s+='<path d="M20.4 20.8 L21 26 L24.6 23.4 Z" fill="#fff"/><path d="M43.6 20.8 L43 26 L39.4 23.4 Z" fill="#fff"/>';
  /* 目（にっこり）・鼻・口・ほお・ひげ */
  s+='<path d="M23.6 31.6 Q26.4 28.4 29.2 31.6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M34.8 31.6 Q37.6 28.4 40.4 31.6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  s+='<path d="M30.6 34.6 L33.4 34.6 L32 36.2 Z" fill="#fff"/><path d="M32 36.2 Q30.6 38.9 28.6 37.6 M32 36.2 Q33.4 38.9 35.4 37.6" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
  s+='<circle cx="22.6" cy="36" r="1.9" fill="#fff" opacity=".55"/><circle cx="41.4" cy="36" r="1.9" fill="#fff" opacity=".55"/>';
  s+='<path d="M12.5 33 L20 34.2 M12.8 37.6 L20 36.8 M51.5 33 L44 34.2 M51.2 37.6 L44 36.8" stroke="'+R+'" stroke-width="1.3" stroke-linecap="round"/>';
  /* 肉球（下） */
  s+='<g fill="'+R+'"><ellipse cx="32" cy="52.2" rx="2.9" ry="2.3"/><circle cx="28.6" cy="49.4" r="1.1"/><circle cx="31.1" cy="48.5" r="1.1"/><circle cx="33.6" cy="48.5" r="1.1"/><circle cx="36.1" cy="49.4" r="1.1"/></g>';
  return s+'</g></svg>'}
 return {defs:defs,coin:coin,stamp:stamp}})();
