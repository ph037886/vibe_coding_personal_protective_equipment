/* V2: self-contained cartoon SVG; clothing and anatomy share one pose rig.
   No raster faces. Identical arm transforms and hand paths for every layer. */
(function () {
'use strict';
const C={ink:'#294653',skin:'#f6c8a5',skinShade:'#e9aa8b',teal:'#318e99',tealDark:'#237582',hair:'#51403c',hairLight:'#70554a'};
const HAND='M-10 145 L-12 159 L-19 170 Q-23 177 -19 180 Q-16 182 -12 174 L-10 171 L-10 190 Q-10 196 -6 196 Q-2 196 -2 190 L-2 176 L0 198 Q1 203 5 201 Q8 200 7 195 L6 176 L10 195 Q12 200 15 197 Q18 196 16 190 L12 172 L17 185 Q20 189 23 186 Q25 184 21 177 L14 161 L10 145Z';
const ARM='M-15 -10 Q-18 40 -14 90 L-11 151 Q0 155 11 151 L15 91 Q18 40 15 -10Z';
const SLEEVE='M-23 -20 Q-27 19 -22 60 L-16 136 Q0 143 16 136 L22 60 Q26 19 23 -20Z';
const CUFF='M-16 132 Q0 138 16 132 L14 151 Q0 156 -14 151Z';
const SHOES='M144 555 L187 555 L190 581 Q188 594 170 595 L135 595 Q126 594 130 585 L142 573Z M213 555 L256 555 L258 573 L270 585 Q274 594 265 595 L230 595 Q212 594 210 581Z';
const TROUSERS='M146 350 Q200 362 254 350 L257 426 L253 565 Q232 572 211 565 L204 424 Q200 410 196 424 L189 565 Q168 572 147 565 L143 426Z';
const arms=part=>`<g transform="translate(145 210) rotate(18)">${part}</g><g transform="translate(400 0) scale(-1 1)"><g transform="translate(145 210) rotate(18)">${part}</g></g>`;
const path=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
window.avatarSVG=function(gender,worn={}){
 const female=gender==='female',covered=!!(worn.cap||worn.coverall),suit=!!worn.coverall,gown=!!worn.gown;
 const uid='ppe'+Math.random().toString(36).slice(2);
 const jacket='M176 178 L147 184 Q129 188 123 208 L134 244 L151 249 L147 296 L145 366 Q200 380 255 366 L253 296 L249 249 L266 244 L277 208 Q271 188 253 184 L224 178 L200 199Z';
 const robe='M176 176 L147 184 Q130 188 125 207 L144 251 L147 303 L134 511 Q164 529 200 525 Q236 529 266 511 L253 303 L256 251 L275 207 Q270 188 253 184 L224 176 Q200 189 176 176Z';
 const suitBody='M176 176 L147 184 Q131 188 126 207 L145 254 L145 365 L142 426 L143 563 Q167 571 190 565 L197 421 Q200 413 203 421 L210 565 Q233 571 257 563 L258 426 L255 365 L255 254 L274 207 Q269 188 253 184 L224 176 Q200 186 176 176Z';
 const head='M151 80 Q151 52 175 47 Q200 39 225 47 Q249 52 249 80 L248 119 Q245 151 219 166 Q200 177 181 166 Q155 151 152 119Z';
 const hairBack=covered?'':female?`<path d="M234 63 Q264 42 275 74 Q285 99 269 130 Q260 159 275 190 Q242 190 237 154 Q231 128 248 104Z" fill="${C.hair}"/><path d="M251 79 Q266 96 254 126 Q246 152 259 173" fill="none" stroke="${C.hairLight}" stroke-width="5"/><ellipse cx="244" cy="72" rx="8" ry="12" fill="#df8e78"/>`:'';
 const hairFront=covered?'':female?`<path d="M150 112 Q137 80 151 57 Q166 30 201 37 Q237 28 253 59 Q264 83 249 112 L244 78 Q224 76 219 55 Q196 87 158 86Z" fill="${C.hair}"/><path d="M158 66 Q176 45 201 46" stroke="${C.hairLight}" stroke-width="5" fill="none"/>`:`<path d="M151 109 Q139 90 145 68 Q138 53 155 49 Q164 27 187 38 Q211 22 230 40 Q257 40 257 67 Q264 86 249 109 L244 78 Q223 84 217 62 Q193 83 177 68 Q168 84 155 83Z" fill="${C.hair}"/><path d="M157 61 Q174 43 188 49 M198 48 Q211 39 227 48" fill="none" stroke="${C.hairLight}" stroke-width="5"/>`;
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="55 12 290 600" role="img" aria-label="${female?'女性':'男性'}卡通角色目前穿戴狀態" data-art-version="2"><defs><linearGradient id="${uid}cloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fafdff"/><stop offset="1" stop-color="#e5eff5"/></linearGradient><linearGradient id="${uid}gown" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#badff0"/><stop offset=".5" stop-color="#d6edf6"/><stop offset="1" stop-color="#abd4e8"/></linearGradient></defs><ellipse cx="200" cy="598" rx="83" ry="10" fill="#dbe8e3"/><g stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${hairBack}`;
 // Base body, limbs and shoes. Clothing always covers these same rig coordinates.
 svg+=path(SHOES,'#fcfdfd')+'<path d="M132 588 Q158 594 187 584 M213 584 Q242 594 268 588" fill="none" stroke="#b9cdcf"/>';
 svg+=path(TROUSERS,C.teal)+'<path d="M156 379 Q176 385 189 380 M211 380 Q230 385 244 379 M156 552 L183 554 M217 554 L245 552" fill="none" stroke="#247783"/>';
 svg+=arms(path(ARM,C.skin));
 svg+=path('M180 151 L179 183 Q200 204 221 183 L220 151Z',C.skin);
 svg+=path(jacket,C.teal)+'<path d="M177 180 L200 202 L223 180 M161 312 L185 312 L185 338 Q171 347 160 337Z M217 218 L241 218 L241 241 Q228 250 217 241Z" fill="none" stroke="#226f7b"/><path d="M157 355 Q200 363 243 355" fill="none" stroke="#54a5ac"/>';
 svg+=arms(path('M-23 -20 Q-29 0 -24 42 Q0 53 24 42 Q28 0 23 -20Z',C.teal)+'<path d="M-23 38 Q0 48 23 38" stroke="#54a5ac" fill="none"/>');
 if(worn.shoe)svg+=path(SHOES,'#a5ddef','stroke="#4d8ca4" stroke-width="3"')+'<path d="M145 556 Q165 563 187 556 M213 556 Q235 563 255 556 M137 582 Q150 586 160 581 M241 581 Q254 586 266 582" fill="none" stroke="#70b2cb"/>';
 if(suit){
  svg+=path(suitBody,`url(#${uid}cloth)`)+arms(path(SLEEVE,`url(#${uid}cloth)`));
  svg+='<g stroke="#7cb4d3" stroke-width="5" fill="none"><path d="M200 184 L200 387 M153 193 L143 228 M247 193 L257 228 M149 363 Q200 374 251 363 M151 419 L154 552 M249 419 L246 552"/></g><path d="M194 192 L194 356 L206 356 L206 192" fill="#f9fcff" stroke="#adc5d3" stroke-width="1.2"/><rect x="198" y="201" width="4" height="12" rx="2" fill="#7695a9" stroke="none"/><path d="M157 396 L180 407 M220 407 L243 396 M150 552 Q168 557 188 552 M212 552 Q234 557 250 552" fill="none" stroke="#becfdc"/>';
  svg+=arms(path(CUFF,'#ecf4f8','stroke="#7192a5"')+'<path d="M-10 137 L-9 149 M-4 139 L-4 150 M3 139 L3 150 M10 137 L9 149" stroke="#b2c9d5" stroke-width="1"/>');
 }
 if(gown){
  svg+=path(robe,`url(#${uid}gown)`)+arms(path(SLEEVE,`url(#${uid}gown)`));
  svg+='<path d="M176 180 Q200 194 224 180 M153 305 Q200 312 247 305" fill="none" stroke="#77abc3"/><path d="M158 322 Q164 405 151 504 M181 330 L177 511 M219 330 L223 511 M242 322 Q236 405 249 504" fill="none" stroke="#a2cce0" stroke-width="2"/><path d="M143 510 Q200 523 257 510" fill="none" stroke="#87b6cb"/>';
  svg+=arms(path(CUFF,'#f8fbfc','stroke="#7192a5"')+'<path d="M-10 137 L-9 149 M-4 139 L-4 150 M3 139 L3 150 M10 137 L9 149" stroke="#c0d4dd" stroke-width="1"/>');
 }
 // One hand silhouette means gloves meet the exact wrists, including finger edges.
 let handColor=C.skin;if(worn.latex)handColor=worn.latex>1?'#dcefeb':'#fff0d3';if(worn.rubber)handColor='#ee4366';
 svg+=arms(path(HAND,handColor));
 if(worn.latex&&!worn.rubber)svg+=arms(path('M-13 137 Q0 141 13 137 L12 158 Q0 162 -12 158Z',handColor,'stroke-width="1.7"')+(worn.latex>1?'<path d="M-12 146 Q0 150 12 146" fill="none" stroke="#78aba3" stroke-width="1.5"/>':''));
 if(worn.rubber)svg+=arms(path('M-18 111 Q0 116 18 111 L15 160 Q0 165 -15 160Z','#f6e4a9','stroke-width="2"')+'<path d="M-15 118 Q0 122 15 118" fill="none" stroke="#d5bd79" stroke-width="1.5"/><path d="M-5 170 L7 170 M-5 175 L8 175" stroke="#ce3051" stroke-width="1.2"/>');
 // Hood sits behind face; the rim finishes above it. Hair is absent in covered states.
 if(suit)svg+=path('M161 174 Q130 156 130 100 Q128 32 174 26 Q200 17 226 26 Q272 32 270 100 Q270 156 239 174 L225 185 L175 185Z',`url(#${uid}cloth)`)+'<path d="M200 24 L200 48 M153 163 L174 178 M247 163 L226 178" fill="none" stroke="#7cb4d3" stroke-width="5"/>';
 if(!suit)svg+='<ellipse cx="150" cy="114" rx="10" ry="15" fill="'+C.skin+'"/><ellipse cx="250" cy="114" rx="10" ry="15" fill="'+C.skin+'"/>';
 svg+=path(head,C.skin)+'<path d="M158 120 Q160 146 184 158 Q200 166 216 158" fill="none" stroke="#edb395" stroke-width="3"/>';
 // Deliberately simple cartoon face: vector eyes, soft cheeks and one smile.
 svg+='<path d="M168 91 Q177 86 185 90 M215 90 Q224 86 232 91" fill="none" stroke="#654b43" stroke-width="3"/><ellipse cx="177" cy="107" rx="6" ry="8" fill="#304452" stroke="none"/><ellipse cx="223" cy="107" rx="6" ry="8" fill="#304452" stroke="none"/><circle cx="179" cy="104" r="2" fill="white" stroke="none"/><circle cx="225" cy="104" r="2" fill="white" stroke="none"/><ellipse cx="165" cy="124" rx="8" ry="4" fill="#ee9e94" opacity=".6" stroke="none"/><ellipse cx="235" cy="124" rx="8" ry="4" fill="#ee9e94" opacity=".6" stroke="none"/><path d="M199 115 L196 124 Q200 127 204 124" fill="none" stroke="#d29377" stroke-width="2"/><path d="M188 139 Q200 149 212 139" fill="none" stroke="#96544c" stroke-width="2.6"/>';
 if(female)svg+='<path d="M171 103 L167 101 M229 103 L233 101" fill="none" stroke="#304452" stroke-width="2"/>';
 svg+=hairFront;
 if(suit)svg+='<path d="M152 80 Q151 53 175 48 Q200 40 225 48 Q249 53 248 80 L247 119 Q244 150 219 165 Q200 176 181 165 Q156 150 153 119Z" fill="none" stroke="#96b9cd" stroke-width="5"/>';
 if(worn.cap&&!suit)svg+=path('M144 106 Q127 94 133 76 Q121 57 141 46 Q140 30 161 29 Q171 16 190 22 Q208 10 224 24 Q244 18 254 35 Q278 39 270 59 Q284 77 267 94 L256 106 L248 79 Q200 59 152 79Z','#b6e1f1','stroke="#528aa2"')+'<path d="M152 79 Q200 59 248 79" fill="none" stroke="#f0fbff" stroke-width="4"/><path d="M157 43 L165 66 M182 31 L184 62 M211 29 L210 61 M241 42 L234 66" stroke="#90c8df" stroke-width="2" fill="none"/>';
 if(worn.surgical)svg+='<path d="M160 121 Q144 112 145 126 Q145 141 163 145 M240 121 Q256 112 255 126 Q255 141 237 145" fill="none" stroke="#83b7c6" stroke-width="2"/>'+path('M160 116 Q200 121 240 116 L237 147 Q200 166 163 147Z','#92d5e6','stroke="#507f92"')+'<path d="M169 127 L231 127 M169 135 L231 135 M171 143 Q200 150 229 143" fill="none" stroke="#c8edf7" stroke-width="2"/>';
 if(worn.n95)svg+='<path d="M162 126 L146 100 M238 126 L254 100 M168 150 L149 142 M232 150 L251 142" fill="none" stroke="#cfb974" stroke-width="3"/>'+path('M162 128 Q172 117 200 113 Q228 117 238 128 L231 149 Q200 171 169 149Z','#fffcf0','stroke="#889da6"')+'<path d="M188 119 Q200 113 212 119 M200 120 L200 156" fill="none" stroke="#bfcbc9" stroke-width="2"/>';
 if(worn.goggles)svg+='<path d="M152 98 L143 99 M248 98 L257 99" stroke="#577c92" stroke-width="5"/><path d="M157 94 Q174 87 191 94 L200 98 L209 94 Q226 87 243 94 L241 117 Q226 124 210 117 L200 113 L190 117 Q174 124 159 117Z" fill="#b9edfc" fill-opacity=".38" stroke="#4c7b94" stroke-width="3"/><path d="M167 98 L178 96 M219 98 L230 96" stroke="white" stroke-width="2" opacity=".8"/>';
 if(worn.shield)svg+='<path d="M135 78 Q200 65 265 78 L266 174 Q200 205 134 174Z" fill="#d5f5ff" fill-opacity=".22" stroke="#78abc0" stroke-width="2"/>'+path('M135 69 Q200 56 265 69 L265 82 Q200 69 135 82Z','#3888ad','stroke="#3d708c"')+'<path d="M145 92 L144 158 M153 169 L165 176" stroke="white" opacity=".8" stroke-width="4" fill="none"/><circle cx="144" cy="76" r="2" fill="#e6f5fb" stroke="none"/><circle cx="256" cy="76" r="2" fill="#e6f5fb" stroke="none"/>';
 return svg+'</g></svg>';
};
})();
