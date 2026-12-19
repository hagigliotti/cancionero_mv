function hasHymnNumbersInCurrentLanguage(){return getLibroSongs(libroActual).some(a=>{const n=parseInt(a.idiomas?.[idiomaActual]?.numero_himno,10);return!isNaN(n)&&n>0})}function naturalSort(a,n){const e=a.match(/(\D+)|(\d+)/g),r=n.match(/(\D+)|(\d+)/g),i=Math.min(e.length,r.length);for(let o=0;o<i;o++){const s=e[o],d=r[o],l=Number(s),m=Number(d);if(!isNaN(l)&&!isNaN(m)){if(l!==m)return l-m}else if(s!==d)return s.localeCompare(d,void 0,{sensitivity:"base"})}return e.length-r.length}function cleanTitleForIndex(a){return normalize(a).trim().replace(/^[¿¡!?"'“”‘’()\[\]\s]+/,"")}function getIndexLetter(a){const e=cleanTitleForIndex(a).charAt(0).toUpperCase();return e.match(/[A-ZÁÉÍÓÚÑ0-9]/i)?e:"#"}function normalizePersonField(a){return a?(Array.isArray(a)?a:[a]).map(e=>(e||"").trim()).filter(e=>e&&e!=="-"):[]}const ORDEN_LIBROS_EQUIV=["himnario","himnario_1962","melodias_de_victoria","cancionero","innario"];function calcularBanderasEquivalentes(a){const n=new Set(Object.keys(a.idiomas||{}).map(i=>a.idiomas[i]?.idioma_real||i)),e=ORDEN_LIBROS_EQUIV,r=new Map;return getEquivalenciasDe(a).forEach(i=>{const o=getSongPorIdRapido(i.id);o&&Object.keys(o.idiomas||{}).forEach(s=>{const d=o.idiomas[s];if(!d?.titulo)return;const l=d.idioma_real||s;if(n.has(l))return;const m=e.indexOf(i.libro),u=r.get(l);(!u||m<u.rank)&&r.set(l,{eq:i,lang:s,rank:m,audio:!!d.audio_url})})}),r}function renderBanderasEquivalentes(a,n=!1){const e=calcularBanderasEquivalentes(a),r=marcasEquivalentesPorIdioma(a);return[...e.entries()].sort((i,o)=>(FLAG_NAMES[i[0]]||i[0]).localeCompare(FLAG_NAMES[o[0]]||o[0])).map(([i,o])=>{const s=getLibroDef(o.eq.libro),d=ladoBanderaHtml(n&&o.audio,marcasLibrosHtml(r.get(i))),l=`${IDIOMA_NOMBRES[i]||i} \u2014 ${s?.nombre||o.eq.libro}${o.eq.numero?" #"+o.eq.numero:""}`;return`<span class="flag flag-lado" ${dataAction("abrirEquivalente",[o.eq.id,o.lang])} title="${escapeHtml(l)}"><span class="flag-emoji" data-flag-lang="${i}">${getFlagEmoji(i)}</span>${d}</span>`}).join("")}function marcasEquivalentesPorIdioma(a){const n=new Map,e=getLibroIdDeSong(a),r=getLibroDef(e);if(e&&e!==libroActual&&r?.marca){const i=r.idiomaDefault||"es",o=Object.keys(a.idiomas||{}).find(s=>a.idiomas[s]?.titulo&&(a.idiomas[s].idioma_real||s)===i);if(o){const s=a.idiomas[o].numero_himno;n.set(i,[{eq:{id:a.id,libro:e,numero:s},lang:o,numeros:s?[s]:[],propio:!0}])}}return getEquivalenciasDe(a).forEach(i=>{const o=getSongPorIdRapido(i.id);if(!o)return;const s=getLibroDef(i.libro)?.idiomaDefault||"es";Object.keys(o.idiomas||{}).forEach(d=>{const l=o.idiomas[d];if(!l?.titulo)return;const m=l.idioma_real||d;if(m!==s)return;const u=n.get(m)||[],p=u.find($=>$.eq.libro===i.libro);p?i.numero&&p.numeros.push(i.numero):u.push({eq:i,lang:d,numeros:i.numero?[i.numero]:[]}),n.set(m,u)})}),n.forEach(i=>i.sort((o,s)=>(s.propio?1:0)-(o.propio?1:0)||ORDEN_LIBROS_EQUIV.indexOf(o.eq.libro)-ORDEN_LIBROS_EQUIV.indexOf(s.eq.libro))),n}function marcasLibrosHtml(a){return a?.length?a.map(n=>{const e=getLibroDef(n.eq.libro);if(!e?.marca)return"";const r=`${e.nombre}${n.numeros.length?" #"+n.numeros.join(", #"):""}`;return`<small class="libro-marca marca-equiv" ${dataAction("abrirEquivalente",[n.eq.id,n.lang])} title="${escapeHtml(r)}">${escapeHtml(e.marca)}</small>`}).join(""):""}function ladoBanderaHtml(a,n){const e=a?'<span class="flag-audio-note">\u266A</span>':"";return e||n?`<span class="flag-side">${e}${n}</span>`:""}function renderEquivalenciasHtml(a){const n=getEquivalenciasDe(a);if(!n.length)return"";const e=n.map(r=>{const i=getLibroDef(r.libro)?.nombre||r.libro,o=r.numero?`${i} #${r.numero}`:`${i}: ${r.titulo}`,s=[r.tipo==="parcial"?"Letra o m\xFAsica con diferencias, u otra traducci\xF3n":"Mismo canto",r.confianza==="baja"?"a confirmar":"",r.nota||""].filter(Boolean).join(" \xB7 ");return`<span class="equiv-link" ${dataAction("abrirEquivalente",[r.id])} title="${escapeHtml(s)}">${escapeHtml(o)}</span>`}).join(", ");return`<div><b>${t("tambien_en")}:</b> ${e}</div>`}function openSong(a,n){mostrarCancionActual();const e=getTodasLasCanciones().find(c=>c.id===a||c.slug===a);if(!e){document.getElementById("contenido").innerHTML=`<p>${t("cancion_no_disp_libro")}</p>`,updateClearSearchBtn();return}const r=detectLibroBySong(e);cancionAbiertaId=e.id,libroActual===r&&(renderAlphabet(),updateAppTitle());const i=varianteDeCancion(e);let o=e?.idiomas?.[i];if(!o){const c=Object.keys(e.idiomas||{}).filter(f=>!esVarianteRegional(f));c.length>0&&(idiomaActual=c[0],o=e.idiomas[idiomaActual])}if(!o){document.getElementById("contenido").innerHTML=`<p>${t("cancion_no_disp_idioma")}</p>`,updateClearSearchBtn();return}closeList(),listaVisible=!1,letraActiva=null,ocultarMensajeInicio(),stopTeleprompter(),teleprompterSpeedMult=1;const s=getNumeroHimno(e),d=o.titulo||e.titulo_original||"Sin t\xEDtulo",l=s?`${s} - ${d}`:d,m=getLibroDef(getLibroIdDeSong(e)),u=m?.marca&&getEquivalenciasDe(e).length?`<small class="libro-marca titulo-libro-marca" title="${escapeHtml(m.nombre)}">${escapeHtml(m.marca)}</small>`:"",p=(o.titulo2||[]).map(c=>(c||"").trim()).filter(c=>c&&c!=="-"),$=p.length?` | <b>${t("otros_titulos")}:</b> ${p.join(", ")}`:"",A=(Array.isArray(e.titulo_original)?e.titulo_original:e.titulo_original?[e.titulo_original]:[]).map(c=>(c||"").trim()).filter(c=>c&&c!=="-"),v=normalizePersonField(o.traductor),L=v.length?`${renderPersonLinks("Traductor",v)} | `:"",h=normalizePersonField(o.arreglo),y=h.length?`${renderPersonLinks("Arreglo",h)} | `:"",E=normalizeArrayField(o.partitura).map(rutaPartituraExistente).filter(Boolean).length?`<button type="button" class="partitura-btn" ${dataAction("abrirPartituraCancion",[e.id,i])}>${t("click_aqui")}</button>`:t("no"),M=`
    <div class="song-meta">

      <div class="flags">
        <b>${t("idiomas")}:</b> ${renderLanguageFlags(e,!1,!0)}${renderBanderasEquivalentes(e)}
      </div>

      <div>
        <b>${t("original")}:</b>
          ${A.length?`
              <i><span class="original-title">"${A.join(", ")}"</span></i>
            `:""}
        ${$}
      </div>

      <div>
        ${renderPersonLinks("Autor",e.autor)}
        ${e.autor?" | ":""}

        ${renderPersonLinks("Coautor",e.coautor)}
        ${e.coautor?" | ":""}

        ${renderPersonLinks("Compositor",e.compositor)}
        ${e.compositor?" | ":""}

        ${y}

        ${L}

        <b>${t("anio")}:</b> ${traducirValorFijo(normalizeSimple(e.year))}
      </div>

      <div>
        <b>${t("referencia_biblica")}:</b>
        ${normalizeReferenciaBiblica(e.referencia_biblica).length?typeof bibLinkearTexto=="function"?bibLinkearTexto(normalizeReferenciaBiblica(e.referencia_biblica).join(", ")):normalizeReferenciaBiblica(e.referencia_biblica).map(c=>`<a href="${`https://www.biblegateway.com/passage/?search=${encodeURIComponent(c)}&version=RVR1960`}" target="_blank">${c}</a>`).join(", "):t("no")}
      </div>

      <div class="song-metro" ${dataAction("abrirMetronomoDesdeMenu")} style="cursor:pointer;">

        ${normalizeMeta(e,"tonalidad")&&normalize(normalizeMeta(e,"tonalidad"))!=="DESCONOCIDO"?`
            <b>${t("tonalidad")}:</b>
            <span class="meta-link tonalidad-link"
              data-tonalidad="${normalizeMeta(e,"tonalidad")}"
              data-bpm="${normalizeMeta(e,"tempo_bpm")||""}"
              data-compas="${normalizeMeta(e,"compas")||""}"
              ${dataAction("abrirAfinadorDesdeElemento",["tonalidad","@el"])}>
              ${escapeHtml(tonalidadParaMostrar(normalizeMeta(e,"tonalidad")))}
            </span> |
          `:`
            <b>${t("tonalidad")}:</b>
            <span class="meta-normal">${t("desconocido")}</span> |
          `}

        ${normalizeMeta(e,"tempo_bpm")&&normalize(normalizeMeta(e,"tempo_bpm"))!=="DESCONOCIDO"?`
            <b>${t("bpm")}:</b>
            <span class="meta-link bpm-link"
              data-tonalidad="${normalizeMeta(e,"tonalidad")||""}"
              data-bpm="${normalizeMeta(e,"tempo_bpm")}"
              data-compas="${normalizeMeta(e,"compas")||""}"
              ${dataAction("abrirAfinadorDesdeElemento",["bpm","@el"])}>
              ${normalizeMeta(e,"tempo_bpm")}
            </span> |
          `:`
          <b>${t("bpm")}:</b>
          <span class="meta-unknown">${t("desconocido")}</span> |
        `}

        ${normalizeMeta(e,"compas")&&normalize(normalizeMeta(e,"compas"))!=="DESCONOCIDO"?`
            <b>${t("compas")}:</b>
            <span class="meta-link compas-link"
              data-tonalidad="${normalizeMeta(e,"tonalidad")||""}"
              data-bpm="${normalizeMeta(e,"tempo_bpm")||""}"
              data-compas="${normalizeMeta(e,"compas")}"
              ${dataAction("abrirAfinadorDesdeElemento",["compas","@el"])}>
              ${normalizeMeta(e,"compas")}
            </span> |
          `:`
          <b>${t("compas")}:</b>
          <span class="meta-unknown">${t("desconocido")}</span> |
        `}

        <b>${t("ritmo")}:</b> ${traducirValorFijo(ritmoParaMostrar(formatRitmo(e.ritmo)))||t("desconocido")} |

        <b>${t("partitura")}:</b> ${E}
      </div>

      <div>
        <b class="temas-label-link" ${dataAction("abrirValoresModal",["tags",null,{fromInfo:!1}])} title="Ver todos los tags">${t("temas")}:</b>
        ${e.tags?.length?[...e.tags].map(c=>c?.toString().trim()).filter(Boolean).sort((c,f)=>getTagDisplay(c,idiomaApp).localeCompare(getTagDisplay(f,idiomaApp),idiomaApp,{sensitivity:"base"})).map(c=>{const f=getTagDisplay(c,idiomaApp);return`<span class="tag-link" ${dataAction("openPersonModal",[c,"tags",{tipo:"tags",filtroIdioma:idiomaActual,fromInfo:!1}])}>${f}</span>`}).join(", "):t("desconocido")} |

        <b>${t("revisado")}:</b>
          <span
            class="song-meta-revisado"
            data-revisado='${JSON.stringify(o.revisado)}'
            ${dataAction("openRevisadoList",["@el"])}
          >
            ${formatRevisadoEstado(o.revisado)}
          </span>

          <span class="revisado-personas">
            ${renderRevisadoPersonas(o.revisado)}
          </span>


        ${renderAudioLink(e,o)}
      </div>

      ${renderEquivalenciasHtml(e)}

    </div>

  `,g=e.idiomas?.[idiomaActual]?.nota,b=Array.isArray(g)?g.map(c=>(c||"").trim()).filter(c=>c!==""):typeof g=="string"?g.trim():"",T=Array.isArray(b)?b.length>0:b!=="";if(document.getElementById("contenido").innerHTML=`
  <div class="song-title-row" id="songTitleRow" data-song-id="${escapeHtml(e.id)}" data-lang="${escapeHtml(idiomaActual)}">
    <h2 class="song-title-text">${l}${u}</h2>
    <button type="button" class="fav-add-btn" ${dataAction("abrirMisListas",[e.id])} title="Agregar a una lista">\u2B50</button>
    ${Array.isArray(o.letra)&&o.letra.length&&typeof editorAcordesActivo=="function"&&editorAcordesActivo()?`<button type="button" class="editar-acordes-btn" ${dataAction("edTocarLapiz")} title="${escapeHtml(tEd("editar"))}" aria-label="${escapeHtml(tEd("editar"))}">\u270F\uFE0F</button>`:""}

    <div class="teleprompter-bar" id="teleprompterBar" data-bpm="${normalizeMeta(e,"tempo_bpm")||""}">
      <span class="teleprompter-label">${t("teleprompter")}</span>
      <button type="button" class="teleprompter-play-btn" id="teleprompterPlayBtn" ${dataAction("toggleTeleprompter")} title="Teleprompter: scroll autom\xE1tico de la letra">\u25B6</button>
      <div class="teleprompter-speed">
        <button type="button" ${dataAction("adjustTeleprompterSpeed",[-1])} title="M\xE1s lento">\u2212</button>
        <span id="teleprompterSpeedLabel">1.0x</span>
        <button type="button" ${dataAction("adjustTeleprompterSpeed",[1])} title="M\xE1s r\xE1pido">+</button>
      </div>
    </div>
  </div>

  ${M}

  <div class="lyrics">
    ${renderLyrics(o.letra)}
  </div>

  ${T?`
        <div class="song-note">
          ${Array.isArray(b)?b.map(c=>`<p>${c}</p>`).join(""):b.split(`
`).map(c=>`<p>${c}</p>`).join("")}
        </div>
      `:""}
`,applyTablaturaState(),applyTeleprompterBarVisibility(),n?.conservar){transposeLevel=n.conservar.nivel,applyTranspose(),window.scrollTo({top:n.conservar.y,behavior:"auto"}),updateClearSearchBtn();return}resetTranspose(),window.scrollTo({top:0,behavior:"smooth"}),updateClearSearchBtn(),tablaturaVisible&&!document.body.classList.contains("tv")&&typeof avisoTablaturaMenu=="function"&&setTimeout(()=>{tablaturaVisible&&(typeof hayCancionAbierta!="function"||hayCancionAbierta())&&avisoTablaturaMenu()},900)}function refrescarVistaPorIdiomaApp(){if(listaVisible){renderList(letraActiva);return}const a=document.getElementById("contenido");!cancionAbiertaId||!a||a.style.display==="none"||!a.querySelector("#songTitleRow")||openSong(cancionAbiertaId,{conservar:{y:window.scrollY,nivel:transposeLevel}})}function selectLetter(a){if(letraActiva===a&&listaVisible){closeList(),letraActiva=null,highlightLetter(null),document.getElementById("contenido").innerHTML.trim()?mostrarCancionActual():mostrarMensajeInicio();return}abrirLetra(a)}function abrirLetra(a){letraActiva=a,listaVisible=!0,ocultarMensajeInicio(),ocultarCancionActual(),openList(),renderList(a),highlightLetter(a),window.scrollTo({top:0,behavior:"smooth"})}function renderList(a){const n=document.getElementById("indice");let e=getSortedData(),r=[];e.forEach(i=>{getAllSongTitles(i,idiomaListaLibro()).forEach(s=>{r.push({song:i,displayTitle:buildDisplayTitle(i,s),rawTitle:s})})}),a&&a!=="*"&&(r=r.filter(i=>{const o=cleanTitleForIndex(i.rawTitle);return a==="#"?/^\d/.test(o):getIndexLetter(o)===a})),r.sort((i,o)=>naturalSort(cleanTitleForIndex(i.displayTitle),cleanTitleForIndex(o.displayTitle))),n.innerHTML=r.map(i=>`
    <li ${dataAction("openSong",[i.song.id])}>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="list-row-title">${i.displayTitle}</span>
        <span class="list-row-flags">
          ${renderLanguageFlags(i.song,!0,!1,!0)}${renderBanderasEquivalentes(i.song,!0)}
        </span>
      </div>
    </li>
  `).join("")}function buildDisplayTitle(a,n){const e=a?.idiomas?.[idiomaListaLibro()];if(getLibroDef(libroActual)?.numeroHimno){const r=parseInt(e?.numero_himno,10);if(!isNaN(r)&&r>0)return`${r} - ${n}`}return n}function getHymnNumbersByLanguage(a){return getLibroSongs(libroActual).map(n=>parseInt(n.idiomas?.[a]?.numero_himno,10)).filter(n=>!isNaN(n)).sort((n,e)=>n-e)}function buildHymnRanges(a){const n=getHymnNumbersByLanguage(a);if(!n.length)return[];const e=n[0],r=n[n.length-1],i=50,o=[];for(let s=Math.floor(e/i)*i+1;s<=r;s+=i){const d=Math.min(s+i-1,r);n.some(m=>m>=s&&m<=d)&&o.push([s,d])}return o}function expandSongTitles(a){const n=a.idiomas?.[idiomaActual]||{},e=n.titulo||[],r=n.titulo2||[];return[...normalizeField(e),...normalizeField(r)].map(o=>(o||"").trim()).filter(Boolean).map(o=>({song:a,title:o}))}function getSortedData(){const a=[...getDataActual()];if(getLibroDef(libroActual)?.numeroHimno){const n=idiomaListaLibro();return a.sort((e,r)=>{const i=parseInt(e.idiomas?.[n]?.numero_himno||0,10),o=parseInt(r.idiomas?.[n]?.numero_himno||0,10);return i-o})}return a.sort((n,e)=>{const r=getSongSortKey(n).num,i=getSongSortKey(e).num;return r-i})}function getSongSortKey(a){const e=(a.idiomas?.[idiomaListaLibro()]?.titulo||"").match(/^(\d+)/);return e?{type:"number",num:parseInt(e[1],10)}:{type:"text",num:999999}}function renderAlphabet(){const a=document.getElementById("alfabeto"),n=getDataActual();let e=new Set;const r=idiomaListaLibro();n.forEach(l=>{const m=l.idiomas?.[r]?.titulo;if(!m)return;const u=m.replace(/^[¿¡!?\s"'“”‘’]+/,""),p=normalize(u.charAt(0));p&&(/^\d/.test(p)?e.add("#"):e.add(p))});let i=Array.from(e).sort();getLibroDef(libroActual)?.numeroHimno?i=i.filter(l=>l!=="#"):i.includes("#")||i.unshift("#"),i.unshift("*"),a.innerHTML=`
    <div class="alpha-row">

      ${i.map(l=>`
        <button class="alpha" data-letter="${l}" ${dataAction("selectLetter",[l])}>
          ${l==="*"?"\u{1F524}":l==="#"?"#\uFE0F\u20E3":l}
        </button>
      `).join("")}

    </div>
  `;const o=document.getElementById("himnoRangosNav"),s=document.getElementById("himnoRangos");if(o&&s){const l=getLibroDef(libroActual)?.numeroHimno?buildHymnRanges(r):[];l.length>0?(o.classList.remove("hidden"),s.innerHTML=`
        <div class="alpha-row">
          ${l.map(m=>`
            <button class="alpha" ${dataAction("selectRange",[m[0],m[1]])}>
              ${m[0]}-${m[1]}
            </button>
          `).join("")}
        </div>
      `):(o.classList.add("hidden"),s.innerHTML=""),window.syncHeaderOffsets?.()}const d=document.getElementById("letterRail");d&&(d.innerHTML=i.map(l=>`
      <span data-letter="${l}">${l==="*"?"\u25CF":l==="#"?"#":l}</span>
    `).join("")),highlightLetter(letraActiva)}function highlightLetter(a){let n=null;document.querySelectorAll("#alfabeto [data-letter]").forEach(e=>{const r=a!==null&&e.dataset.letter===a;e.classList.toggle("active",r),r&&(n=e)}),document.querySelectorAll("#letterRail [data-letter]").forEach(e=>{e.classList.toggle("active",a!==null&&e.dataset.letter===a)}),n&&n.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function selectRange(a,n){stopTeleprompter(),ocultarMensajeInicio(),ocultarCancionActual(),openList(),renderHymnRange(a,n),letraActiva=null,highlightLetter(null),listaVisible=!0,window.scrollTo({top:0,behavior:"smooth"})}function renderHymnRange(a,n){const e=document.getElementById("indice"),r=idiomaListaLibro(),i=getLibroSongs(libroActual).map(o=>{const s=parseInt(o.idiomas?.[r]?.numero_himno,10);return{song:o,num:s}}).filter(o=>o.num>=a&&o.num<=n).sort((o,s)=>o.num-s.num);e.innerHTML=i.map(o=>{const s=o.song.idiomas?.[r]||{},d=parseInt(s.numero_himno,10),l=s.titulo||o.song.titulo_original||"Sin t\xEDtulo",m=isNaN(d)?`${l}`:`${d} - ${l}`;return`
      <li ${dataAction("openSong",[o.song.id])}>
        <div style="display:flex; justify-content:space-between;">
          <span class="list-row-title">${m}</span>
          <span class="lang-flags-list">
            ${renderLanguageFlags(o.song,!0,!1,!0)}${renderBanderasEquivalentes(o.song,!0)}
          </span>
        </div>
      </li>
    `}).join("")}function getAlphabetData(){return getLibroSongs(libroActual)}let teleprompterActive=!1,teleprompterSpeedMult=1,teleprompterLastTs=null,teleprompterRAF=null,teleprompterRestante=0;const TELEPROMPTER_DEFAULT_BPM=80,TELEPROMPTER_PX_PER_BEAT=10;function getTeleprompterPxPerSecond(){const a=document.getElementById("teleprompterBar"),n=parseInt(a?.dataset.bpm,10);return(!isNaN(n)&&n>0?n:TELEPROMPTER_DEFAULT_BPM)/60*TELEPROMPTER_PX_PER_BEAT*teleprompterSpeedMult}function toggleTeleprompter(){teleprompterActive?stopTeleprompter():startTeleprompter()}function startTeleprompter(){const a=document.getElementById("teleprompterBar");if(!a)return;teleprompterActive=!0,teleprompterLastTs=null,teleprompterRestante=0;const n=document.getElementById("teleprompterPlayBtn");n&&(n.textContent="\u23F8",n.classList.add("active")),a.classList.add("active");const e=r=>{if(teleprompterActive){if(teleprompterLastTs!==null){const i=(r-teleprompterLastTs)/1e3;teleprompterRestante+=getTeleprompterPxPerSecond()*i;const o=Math.floor(teleprompterRestante);if(o>=1&&(window.scrollBy(0,o),teleprompterRestante-=o),window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2){stopTeleprompter();return}}teleprompterLastTs=r,teleprompterRAF=requestAnimationFrame(e)}};teleprompterRAF=requestAnimationFrame(e)}function stopTeleprompter(){teleprompterActive=!1,teleprompterLastTs=null,teleprompterRAF&&(cancelAnimationFrame(teleprompterRAF),teleprompterRAF=null);const a=document.getElementById("teleprompterPlayBtn");a&&(a.textContent="\u25B6",a.classList.remove("active")),document.getElementById("teleprompterBar")?.classList.remove("active")}function adjustTeleprompterSpeed(a){teleprompterSpeedMult=Math.min(3,Math.max(.4,+(teleprompterSpeedMult+a*.1).toFixed(1)));const n=document.getElementById("teleprompterSpeedLabel");n&&(n.textContent=teleprompterSpeedMult.toFixed(1)+"x")}
