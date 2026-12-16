(function(){const Q=[78,80,81,82,83,84,85,86,90,91,92],E="cada_dia_con_dios",H="fiestaMostrada",C={es:{escuchar:"Escuchar",ver:"Ver el canto",cerrar:"Cerrar",nochebuena:["\xA1Feliz Nochebuena!","Que en esta Navidad Jes\xFAs pueda nacer nuevamente en tu vida.","Os ha nacido hoy, en la ciudad de David, un Salvador, que es Cristo el Se\xF1or.","Lucas 2:11"],navidad:["\xA1Feliz Navidad!","Que en esta Navidad Jes\xFAs pueda nacer nuevamente en tu vida, y que su amor llene tu coraz\xF3n y tu hogar.","Porque un ni\xF1o nos es nacido, hijo nos es dado.","Isa\xEDas 9:6"],anionuevo:["\xA1Feliz A\xF1o {anio}!","Que este sea el mejor a\xF1o de tu vida espiritual, caminando cada d\xEDa con Dios.","He aqu\xED, yo hago nuevas todas las cosas.","Apocalipsis 21:5"]},en:{escuchar:"Listen",ver:"Open the song",cerrar:"Close",nochebuena:["Merry Christmas Eve!","This Christmas, may Jesus be born anew in your life.","For unto you is born this day in the city of David a Saviour, which is Christ the Lord.","Luke 2:11"],navidad:["Merry Christmas!","This Christmas, may Jesus be born anew in your life, and may his love fill your heart and your home.","For unto us a child is born, unto us a son is given.","Isaiah 9:6"],anionuevo:["Happy New Year {anio}!","May this be the best year of your spiritual life, walking with God every day.","Behold, I make all things new.","Revelation 21:5"]},it:{escuchar:"Ascolta",ver:"Apri il canto",cerrar:"Chiudi",nochebuena:["Buona Vigilia di Natale!","Che in questo Natale Ges\xF9 possa nascere di nuovo nella tua vita.","Oggi, nella citt\xE0 di Davide, v'\xE8 nato un Salvatore, che \xE8 Cristo, il Signore.","Luca 2:11"],navidad:["Buon Natale!","Che in questo Natale Ges\xF9 possa nascere di nuovo nella tua vita, e che il suo amore riempia il tuo cuore e la tua casa.","Poich\xE9 un fanciullo ci \xE8 nato, un figliuolo ci \xE8 stato dato.","Isaia 9:6"],anionuevo:["Felice Anno {anio}!","Che questo sia il migliore anno della tua vita spirituale, camminando ogni giorno con Dio.","Ecco, io fo ogni cosa nuova.","Apocalisse 21:5"]},pt:{escuchar:"Ouvir",ver:"Ver o hino",cerrar:"Fechar",nochebuena:["Feliz V\xE9spera de Natal!","Que neste Natal Jesus possa nascer novamente na sua vida.","Na cidade de Davi, vos nasceu hoje o Salvador, que \xE9 Cristo, o Senhor.","Lucas 2:11"],navidad:["Feliz Natal!","Que neste Natal Jesus possa nascer novamente na sua vida, e que o seu amor encha o seu cora\xE7\xE3o e o seu lar.","Porque um menino nos nasceu, um filho se nos deu.","Isa\xEDas 9:6"],anionuevo:["Feliz Ano {anio}!","Que este seja o melhor ano da sua vida espiritual, caminhando cada dia com Deus.","Eis que fa\xE7o novas todas as coisas.","Apocalipse 21:5"]},fr:{escuchar:"\xC9couter",ver:"Voir le chant",cerrar:"Fermer",nochebuena:["Joyeux r\xE9veillon de No\xEBl !","Qu'en ce No\xEBl, J\xE9sus puisse na\xEEtre de nouveau dans ta vie.","C'est qu'aujourd'hui, dans la ville de David, il vous est n\xE9 un Sauveur, qui est le Christ, le Seigneur.","Luc 2:11"],navidad:["Joyeux No\xEBl !","Qu'en ce No\xEBl, J\xE9sus puisse na\xEEtre de nouveau dans ta vie, et que son amour remplisse ton c\u0153ur et ton foyer.","Car un enfant nous est n\xE9, un fils nous est donn\xE9.","\xC9sa\xEFe 9:6"],anionuevo:["Bonne ann\xE9e {anio} !","Que ce soit la plus belle ann\xE9e de ta vie spirituelle, en marchant chaque jour avec Dieu.","Voici, je fais toutes choses nouvelles.","Apocalypse 21:5"]},de:{escuchar:"Anh\xF6ren",ver:"Lied \xF6ffnen",cerrar:"Schlie\xDFen",nochebuena:["Frohen Heiligabend!","M\xF6ge Jesus in dieser Weihnacht neu in deinem Leben geboren werden.","Denn euch ist heute der Heiland geboren, welcher ist Christus, der Herr, in der Stadt Davids.","Lukas 2:11"],navidad:["Frohe Weihnachten!","M\xF6ge Jesus in dieser Weihnacht neu in deinem Leben geboren werden, und seine Liebe dein Herz und dein Zuhause erf\xFCllen.","Denn uns ist ein Kind geboren, ein Sohn ist uns gegeben.","Jesaja 9:6"],anionuevo:["Frohes neues Jahr {anio}!","M\xF6ge es das beste Jahr deines geistlichen Lebens werden, jeden Tag mit Gott.","Siehe, ich mache alles neu!","Offenbarung 21:5"]}};function J(a){const s=a.getMonth(),e=a.getDate();return s===11&&e===24?"nochebuena":s===11&&e===25?"navidad":s===11&&e===31||s===0&&e===1?"anionuevo":null}const z=a=>a.getFullYear()+(a.getMonth()===11?1:0),O=a=>`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`;function P(a){let s="",e=a?25:24;const r=()=>(e=e*16807%2147483647)/2147483647;for(let c=0;c<70;c++)s+=`<circle class="fi-titila" style="animation-delay:-${(r()*4).toFixed(2)}s" cx="${(r()*360).toFixed(1)}" cy="${(r()*165).toFixed(1)}" r="${(.5+r()*1.1).toFixed(2)}" fill="#fff"/>`;const l=a?["#1c1240","#5b2c6f","#d9844f"]:["#030617","#0b1a46","#27477f"],i=c=>`<g transform="translate(${c} 205) scale(.62)" fill="#1d102f">
      <path d="M0 22C2 10 10 12 14 14C18 0 28 0 32 14C38 14 42 12 45 2C46 -8 49 -14 57 -13L62 -9L61 -5L53 -5C52 8 50 24 38 26L38 46H34L32 28L14 28L12 46H8L7 27C3 27 0 27 0 22Z"/>
      <path d="M18 5C16 -6 18 -16 23 -17C28 -16 30 -6 28 5Z"/><circle cx="23" cy="-22" r="5"/><path d="M17 -25L18 -32L21 -28L23 -34L25 -28L28 -32L29 -25Z" fill="#f4c95d"/></g>`;return`<svg viewBox="0 0 360 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="fiCielo" x2="0" y2="1"><stop stop-color="${l[0]}"/><stop offset=".55" stop-color="${l[1]}"/><stop offset=".85" stop-color="${l[2]}"/></linearGradient>
        <radialGradient id="fiHalo"><stop stop-color="#fffdf0"/><stop offset=".12" stop-color="#ffeaa0" stop-opacity=".85"/><stop offset=".45" stop-color="#ffcf66" stop-opacity=".22"/><stop offset="1" stop-color="#ffcf66" stop-opacity="0"/></radialGradient>
        <linearGradient id="fiRayo" x2="0" y2="1"><stop stop-color="#fff3bd" stop-opacity=".55"/><stop offset="1" stop-color="#fff3bd" stop-opacity=".04"/></linearGradient>
        <radialGradient id="fiLuz" cy=".72"><stop stop-color="#ffe9a3"/><stop offset=".4" stop-color="#e89a3c" stop-opacity=".88"/><stop offset="1" stop-color="#6b3514" stop-opacity=".95"/></radialGradient>
        <linearGradient id="fiMadera" x2="0" y2="1"><stop stop-color="#8b5a2b"/><stop offset="1" stop-color="#4a2b10"/></linearGradient>
        <linearGradient id="fiManto" x2="0" y2="1"><stop stop-color="#6fa0e8"/><stop offset="1" stop-color="#2b4f9e"/></linearGradient>
        <linearGradient id="fiTunica" x2="0" y2="1"><stop stop-color="#a8703f"/><stop offset="1" stop-color="#5e3718"/></linearGradient>
      </defs>
      <rect width="360" height="330" fill="url(#fiCielo)"/>
      ${s}
      <circle class="fi-halo" cx="180" cy="55" r="125" fill="url(#fiHalo)"/>
      <path class="fi-rayo" d="M176 62L184 62L252 275L108 275Z" fill="url(#fiRayo)"/>
      <g transform="translate(180 55)">
        <g class="fi-gira">${Array.from({length:16},(c,d)=>`<path transform="rotate(${d*22.5})" d="M0 0L-${d%2?3:5} -${d%2?112:170}L${d%2?3:5} -${d%2?112:170}Z" fill="#fff0ae" opacity="${d%2?.16:.26}"/>`).join("")}</g>
        <g class="fi-gira2">${Array.from({length:10},(c,d)=>`<path transform="rotate(${d*36})" d="M0 0L-2.500 -92L2.500 -92Z" fill="#fff" opacity=".3"/>`).join("")}</g>
        ${[0,1,2].map(c=>`<circle class="fi-onda" style="animation-delay:-${c*1.2}s" r="34" fill="none" stroke="#fff3bd" stroke-width="1.6"/>`).join("")}
        <circle class="fi-brillo" r="62" fill="url(#fiHalo)"/>
        <g class="fi-estrella">
          <path d="M0 -54C3 -13 7 -7 42 0C7 7 3 13 0 82C-3 13 -7 7 -42 0C-7 -7 -3 -13 0 -54Z" fill="#fff8d6"/>
          <path class="fi-cruz" d="M0 -31C3 -8 8 -3 31 0C8 3 3 8 0 31C-3 8 -8 3 -31 0C-8 -3 -3 -8 0 -31Z" fill="#fff"/>
          <circle r="11" fill="#fff"/></g>
        ${[[-58,-22],[52,-32],[66,26],[-46,36],[-92,6],[97,-4]].map(([c,d],m)=>`<g transform="translate(${c} ${d})"><path class="fi-destello" style="animation-delay:-${m*.55}s" d="M0 -9C1 -2 2 -1 9 0C2 1 1 2 0 9C-1 2 -2 1 -9 0C-2 -1 -1 -2 0 -9Z" fill="#fffbe0"/></g>`).join("")}
      </g>
      <path d="M0 215Q70 178 150 210T360 196V330H0Z" fill="${a?"#3b1d45":"#0b1533"}"/>
      ${a?i(4)+i(38)+i(300):'<g fill="#060d24"><rect x="18" y="190" width="24" height="24"/><path d="M18 190Q30 176 42 190Z"/><rect x="46" y="198" width="28" height="18"/><rect x="306" y="186" width="30" height="26"/><path d="M306 186Q321 170 336 186Z"/></g><g fill="#ffd77a"><rect x="27" y="199" width="5" height="7"/><rect x="56" y="203" width="5" height="6"/><rect x="318" y="195" width="6" height="8"/></g>'}
      <path d="M0 258Q120 232 220 254T360 246V330H0Z" fill="${a?"#231029":"#050a1d"}"/>
      <!-- establo -->
      <path d="M84 165L180 110L276 165V282H84Z" fill="url(#fiLuz)"/>
      <g stroke="#2e1a09" stroke-opacity=".35" stroke-width="2">${[110,136,162,198,224,250].map(c=>`<path d="M${c} 160V276"/>`).join("")}</g>
      <rect x="82" y="158" width="11" height="126" rx="3" fill="url(#fiMadera)"/>
      <rect x="267" y="158" width="11" height="126" rx="3" fill="url(#fiMadera)"/>
      <path d="M58 180L180 100L302 180L292 190L180 119L68 190Z" fill="url(#fiMadera)"/>
      <path d="M58 180L180 100L302 180" fill="none" stroke="#e0b25c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      <circle class="fi-halo" cx="180" cy="228" r="92" fill="url(#fiHalo)"/>
      <!-- Jos\xE9 -->
      <path d="M244 140V280" stroke="#3b220c" stroke-width="4" stroke-linecap="round"/>
      <path d="M244 140Q246 125 233 128" fill="none" stroke="#3b220c" stroke-width="4" stroke-linecap="round"/>
      <path d="M222 176C206 178 202 196 198 222L190 281H252L242 212C240 192 238 178 222 176Z" fill="url(#fiTunica)"/>
      <path d="M222 182C232 210 232 248 236 281H252L242 212C240 195 236 184 222 182Z" fill="#7d8b4f"/>
      <ellipse cx="216" cy="163" rx="14" ry="16" fill="#d9a57c" transform="rotate(-18 216 163)"/>
      <path d="M202 166C203 186 218 190 228 174C220 180 208 178 202 166Z" fill="#4a2a14"/>
      <path d="M202 156C203 138 228 136 232 156L235 180C228 172 228 160 224 154C216 150 208 150 202 156Z" fill="#4a2a14"/>
      <path d="M205 162q4 3 8 0" fill="none" stroke="#3b220c" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M205 206Q214 222 241 214" fill="none" stroke="#5e3718" stroke-width="12" stroke-linecap="round"/>
      <circle cx="243" cy="213" r="7" fill="#d9a57c"/>
      <!-- Mar\xEDa -->
      <path d="M132 194C112 196 108 224 98 248C90 268 92 280 98 282H172C176 266 166 256 156 248C160 222 154 196 132 194Z" fill="#c95f7c"/>
      <ellipse cx="141" cy="186" rx="14" ry="16" fill="#e8b792" transform="rotate(24 141 186)"/>
      <path d="M156 178C152 156 118 154 112 184C106 212 98 244 84 280C110 286 126 280 130 262C124 232 122 204 128 186C132 170 146 168 156 178Z" fill="url(#fiManto)"/>
      <path d="M144 189q4 3 8 -1" fill="none" stroke="#5a3020" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M134 222Q142 242 160 238" fill="none" stroke="#a94866" stroke-width="12" stroke-linecap="round"/>
      <circle cx="163" cy="237" r="7" fill="#e8b792"/>
      <!-- pesebre y Jes\xFAs -->
      <g stroke="#4a2b10" stroke-width="7" stroke-linecap="round"><path d="M158 260L196 292M196 260L158 292"/></g>
      <g stroke="#ffe27a" stroke-width="2.2" stroke-linecap="round">${Array.from({length:22},(c,d)=>`<path d="M${148+d*3} 250L${138+d*4} ${221+d*7%15}"/>`).join("")}</g>
      <circle class="fi-aureola" cx="160" cy="229" r="25" fill="url(#fiHalo)"/>
      <path d="M166 224C182 219 205 224 210 236C205 248 181 251 166 244Z" fill="#fffaf0"/>
      <path d="M178 224Q184 235 178 246M191 225Q197 235 191 246" fill="none" stroke="#e2d3b4" stroke-width="2"/>
      <circle cx="162" cy="231" r="13" fill="#f0c4a0"/>
      <path d="M151 224C154 214 168 213 173 222C165 219 158 220 151 224Z" fill="#7a4a22"/>
      <path d="M154 231q3 2.5 6 0M165 231q3 2.5 6 0M159 238q3.500 2.500 7 0" fill="none" stroke="#6b3b22" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M134 241H226L212 270H148Z" fill="url(#fiMadera)"/>
      <path d="M140 252H220M145 262H216" stroke="#2e1a09" stroke-opacity=".5" stroke-width="1.6"/>
      <path d="M134 241H226" stroke="#e0b25c" stroke-width="3" stroke-linecap="round"/>
      <!-- ovejas -->
      <g transform="translate(42 270)"><path d="M8 14V28M20 16V28M30 16V28M40 13V28" stroke="#2b211b" stroke-width="3.500" stroke-linecap="round"/><g fill="#f3eee4"><circle cx="10" cy="10" r="11"/><circle cx="24" cy="5" r="13"/><circle cx="38" cy="10" r="11"/><circle cx="25" cy="15" r="12"/></g><ellipse cx="50" cy="2" rx="9" ry="11" fill="#2b211b" transform="rotate(-25 50 2)"/></g>
      <g transform="translate(316 278) scale(-.82 .82)"><path d="M8 14V28M20 16V28M30 16V28M40 13V28" stroke="#2b211b" stroke-width="3.500" stroke-linecap="round"/><g fill="#e6ded0"><circle cx="10" cy="10" r="11"/><circle cx="24" cy="5" r="13"/><circle cx="38" cy="10" r="11"/><circle cx="25" cy="15" r="12"/></g><ellipse cx="50" cy="2" rx="9" ry="11" fill="#2b211b" transform="rotate(-25 50 2)"/></g>
    </svg>`}function B(a,s){const e=a.getContext("2d"),r=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;let l=0,i=0,c=0,d=0,m=0,w=[],L=[],S=[];const $=document.createElement("canvas"),g=$.getContext("2d"),q=document.createElement("canvas"),y=(o,n)=>o+Math.random()*(n-o),V=["peonia","peonia","anillo","sauce","doble","crepitar"];function K(){const o=a.getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,2);l=o.width,i=o.height;for(const t of[a,$,q])t.width=l*n,t.height=i*n,t.getContext("2d").setTransform(n,0,0,n,0,0);const u=q.getContext("2d"),p=i*.86;for(let t=-5,h=0;t<l;h++){const b=22+h*37%26,I=26+h*53%58;u.fillStyle="#03050f",u.fillRect(t,p-I,b,I+i),u.fillStyle="rgba(255,210,120,.75)";for(let v=p-I+8;v<p-8;v+=12)for(let x=t+5;x<t+b-6;x+=9)(x*7+v*13|0)%5<2&&u.fillRect(x,v,3,4);t+=b+2}}function D(){const o=y(i*.1,i*.44);w.push({x:y(l*.14,l*.86),y:i*.86,vx:y(-25,25),vy:-Math.sqrt(2*260*(i*.86-o)),tono:y(0,360),tipo:V[Math.random()*V.length|0]})}function R(o){const n=o.tipo==="sauce",u=n?90:120;S.push({x:o.x,y:o.y,tono:n?42:o.tono,v:1});for(let p=0;p<u;p++){const t=o.tipo==="anillo"?p/u*Math.PI*2:y(0,Math.PI*2);let h=o.tipo==="anillo"?175:205*Math.sqrt(Math.random()),b=n?y(36,50):o.tono+y(-14,14);o.tipo==="doble"&&p%2&&(h*=.52,b=o.tono+150),L.push({x:o.x,y:o.y,vx:Math.cos(t)*h,vy:Math.sin(t)*h,tono:b,vida:1,gasto:n?y(.3,.45):y(.55,.9),freno:n?1.25:1.75,g:n?85:70,titila:o.tipo==="crepitar"||Math.random()<.12})}}function A(o){const n=Math.min((o-d)/1e3||.016,.04);d=o,o>m&&(D(),Math.random()<.35&&D(),m=o+y(380,900)),g.globalCompositeOperation="destination-out",g.fillStyle=`rgba(0,0,0,${1-Math.pow(.82,n*60)})`,g.fillRect(0,0,l,i),g.globalCompositeOperation="lighter",w=w.filter(t=>(t.x+=t.vx*n,t.y+=t.vy*n,t.vy+=260*n,g.fillStyle="hsla(42,100%,78%,.95)",g.beginPath(),g.arc(t.x,t.y,2,0,7),g.fill(),t.vy>-25?(R(t),!1):!0)),L=L.filter(t=>{const h=Math.exp(-t.freno*n);return t.vx*=h,t.vy=t.vy*h+t.g*n,t.x+=t.vx*n,t.y+=t.vy*n,t.vida-=t.gasto*n,t.vida<=0?!1:(t.titila&&Math.random()<.35||(g.fillStyle=`hsla(${t.tono},100%,${55+35*t.vida}%,${Math.min(1,t.vida*1.5)})`,g.beginPath(),g.arc(t.x,t.y,.8+1.5*t.vida,0,7),g.fill()),!0)});const u=e.createLinearGradient(0,0,0,i);u.addColorStop(0,"#02030d"),u.addColorStop(.7,"#0a1038"),u.addColorStop(1,"#1d1650"),e.globalCompositeOperation="source-over",e.fillStyle=u,e.fillRect(0,0,l,i),e.globalCompositeOperation="lighter",S=S.filter(t=>{const h=e.createRadialGradient(t.x,t.y,0,t.x,t.y,230);return h.addColorStop(0,`hsla(${t.tono},100%,65%,${.34*t.v})`),h.addColorStop(1,`hsla(${t.tono},100%,50%,0)`),e.fillStyle=h,e.fillRect(0,0,l,i),(t.v-=n*1.3)>0}),e.drawImage($,0,0,l,i),e.globalCompositeOperation="source-over",e.drawImage(q,0,0,l,i),e.save(),e.textAlign="center",e.font=`700 ${Math.round(l*.3)}px Georgia, "Times New Roman", serif`;const p=e.createLinearGradient(0,i*.54,0,i*.76);p.addColorStop(0,"#fff7cf"),p.addColorStop(.5,"#f4c95d"),p.addColorStop(1,"#c8862a"),e.shadowColor="rgba(255,196,80,.9)",e.shadowBlur=22+9*Math.sin(o/500),e.fillStyle=p,e.fillText(s,l/2,i*.76),e.restore(),c=requestAnimationFrame(A)}if(K(),r){for(const[o,n,u]of[[.27,.22,330],[.72,.16,48],[.52,.38,195]])R({x:l*o,y:i*n,tono:u,tipo:"peonia"});for(let o=1;o<=22;o++)A(o*16),cancelAnimationFrame(c),m=1/0}else c=requestAnimationFrame(A);return()=>cancelAnimationFrame(c)}const _=`
  .fi-modal{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:calc(12px + env(safe-area-inset-top)) 14px calc(12px + env(safe-area-inset-bottom));background:rgba(2,4,14,.78);animation:fi-fondo .4s ease both}
  .fi-card{position:relative;width:100%;max-width:390px;max-height:100%;overflow-y:auto;border-radius:28px;color:#fff;text-align:center;background:#070b1f;border:1px solid rgba(244,201,93,.45);box-shadow:0 24px 70px rgba(0,0,0,.65),0 0 45px rgba(244,201,93,.2);animation:fi-entra .65s cubic-bezier(.2,.8,.2,1) both}
  .fi-escena{position:relative;height:min(330px,43vh);min-height:210px;overflow:hidden;border-radius:28px 28px 0 0}
  .fi-escena svg,.fi-escena canvas{display:block;width:100%;height:100%}
  .fi-escena::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:55px;background:linear-gradient(transparent,#070b1f);pointer-events:none}
  .fi-x{position:absolute;top:12px;right:12px;z-index:2;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.42);color:#fff;font-size:17px;cursor:pointer}
  .fi-cuerpo{padding:2px 24px 26px}
  .fi-card .fi-titulo{margin:0 0 10px;font-family:Georgia,"Times New Roman",serif;font-size:31px;line-height:1.15;font-weight:700;background:linear-gradient(#fff7cf,#f4c95d 55%,#d4983b);-webkit-background-clip:text;background-clip:text;color:transparent}
  .fi-msj{margin:0 0 16px;font-size:16.5px;line-height:1.5;color:#f3f0e6}
  .fi-vers{margin:0 0 20px;padding:14px 4px 0;border-top:1px solid rgba(244,201,93,.28);font-family:Georgia,"Times New Roman",serif;font-style:italic;font-size:14.5px;line-height:1.5;color:#c9cee6}
  .fi-vers cite{display:block;margin-top:5px;font-style:normal;font-size:12.5px;letter-spacing:.06em;color:#f4c95d}
  .fi-canto{width:100%;padding:13px 16px;border:0;border-radius:999px;cursor:pointer;font-size:15px;font-weight:600;color:#251700;background:linear-gradient(#ffe391,#eab13f);box-shadow:0 6px 22px rgba(234,177,63,.35);transition:transform .15s}
  .fi-canto:active{transform:scale(.97)}
  .fi-titila{animation:fi-titila 4s ease-in-out infinite}
  .fi-halo{animation:fi-halo 5s ease-in-out infinite}
  .fi-aureola{animation:fi-halo 3.5s ease-in-out infinite}
  .fi-rayo{animation:fi-halo 6s ease-in-out infinite}
  .fi-estrella{animation:fi-estrella 2.8s ease-in-out infinite}
  .fi-cruz{animation:fi-cruz 14s linear infinite}
  .fi-gira{animation:fi-gira 38s linear infinite}
  .fi-gira2{animation:fi-gira 26s linear infinite reverse}
  .fi-onda{animation:fi-onda 3.6s ease-out infinite}
  .fi-brillo{animation:fi-brillo 2.8s ease-in-out infinite}
  .fi-destello{animation:fi-destello 3.3s ease-in-out infinite}
  @keyframes fi-fondo{from{opacity:0}}
  @keyframes fi-entra{from{opacity:0;transform:translateY(26px) scale(.95)}}
  @keyframes fi-titila{50%{opacity:.2}}
  @keyframes fi-halo{50%{opacity:.62}}
  @keyframes fi-estrella{50%{transform:scale(1.28);filter:drop-shadow(0 0 9px #ffe27a)}}
  @keyframes fi-cruz{from{transform:rotate(45deg)}to{transform:rotate(405deg)}}
  @keyframes fi-gira{to{transform:rotate(360deg)}}
  @keyframes fi-onda{from{transform:scale(.35);opacity:.9}to{transform:scale(3.1);opacity:0}}
  @keyframes fi-brillo{50%{transform:scale(1.55)}}
  @keyframes fi-destello{0%,100%{transform:scale(.15);opacity:0}50%{transform:scale(1.15);opacity:1}}
  @media (prefers-reduced-motion:reduce){.fi-modal,.fi-modal *{animation:none!important}}
  `;let f=null;function Y(a){if(a==="anionuevo")return E;try{const s=getLibroSongs("himnario"),e=Q.map(r=>s.find(l=>String(l.idiomas?.es?.numero_himno??"").trim()===String(r))?.id).filter(Boolean);return e[Math.random()*e.length|0]||null}catch{return null}}function F(a){try{return typeof rpTrack=="function"&&!!rpTrack(a)?.mp3s.length}catch{return!1}}function N(){if(!f)return;const a=typeof conFallbackIdioma=="function"?conFallbackIdioma(C):C.es,[s,e,r,l]=a[f.tipo],i=m=>f.el.querySelector(m);i(".fi-titulo").textContent=s.replace("{anio}",z(f.d)),i(".fi-msj").textContent=e,i(".fi-vers span").textContent=`\xAB${r}\xBB`,i(".fi-vers cite").textContent=l,i(".fi-x").setAttribute("aria-label",a.cerrar),f.songId||(f.songId=Y(f.tipo));const c=i(".fi-canto"),d=f.songId&&typeof getSongPorIdRapido=="function"?getSongPorIdRapido(f.songId):null;if(c.hidden=!d,d){const m=F(f.songId);c.textContent=`${m?"\u{1F3A7}":"\u{1F3B5}"} ${m?a.escuchar:a.ver} \xAB${getSongTitle(d)}\xBB`}}function M(){f&&(f.parar?.(),f.el.remove(),f=null)}function Z(a,s){if(M(),!document.getElementById("fiestasCss")){const r=document.createElement("style");r.id="fiestasCss",r.textContent=_,document.head.appendChild(r)}const e=document.createElement("div");e.id="fiestaModal",e.className="fi-modal",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby","fiestaTitulo"),e.innerHTML=`<div class="fi-card">
      <button type="button" class="fi-x">\u2715</button>
      <div class="fi-escena">${a==="anionuevo"?"<canvas></canvas>":P(a==="navidad")}</div>
      <div class="fi-cuerpo">
        <h2 class="fi-titulo" id="fiestaTitulo"></h2>
        <p class="fi-msj"></p>
        <blockquote class="fi-vers"><span></span><cite></cite></blockquote>
        <button type="button" class="fi-canto"></button>
      </div></div>`,e.addEventListener("click",r=>{(r.target===e||r.target.closest(".fi-x"))&&M()}),e.querySelector(".fi-canto").addEventListener("click",()=>{const r=f?.songId;M(),r&&(F(r)&&typeof rpReproducirCancion=="function"?rpReproducirCancion(r,!0):typeof openSong=="function"&&openSong(r))}),document.body.appendChild(e),f={el:e,tipo:a,d:s,songId:null,parar:null},N(),a==="anionuevo"&&(f.parar=B(e.querySelector("canvas"),String(z(s))))}function G(){try{return(localStorage.getItem(H)||"").split(" ")}catch{return[]}}function W(...a){try{localStorage.setItem(H,[...new Set([...G(),...a])].filter(Boolean).slice(-12).join(" "))}catch{}}let j=new Set;function k(){if(document.hidden)return;const a=new Date,s=J(a);if(!s)return;const e=O(a),r=e+"+sabado",l=document.getElementById("sabadoModal")?.style.display==="block",i=new Set([...G(),...j]);if(i.has(e)&&(!l||i.has(r)))return;const c=l?[e,r]:[e];c.forEach(d=>j.add(d)),W(...c),!(f&&f.tipo===s)&&Z(s,a)}function T(){let a=null;try{a=new URLSearchParams(location.search).get("fiesta")}catch{}if(a&&C.es[a]){Z(a,new Date);return}k(),setInterval(k,5e3),document.addEventListener("visibilitychange",k)}document.addEventListener("audios-listos",N),document.readyState==="complete"?setTimeout(T,1700):window.addEventListener("load",()=>setTimeout(T,1700))})();
