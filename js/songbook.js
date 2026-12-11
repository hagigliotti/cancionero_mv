function hasHymnNumbersInCurrentLanguage(){return getLibroSongs(libroActual).some(a=>{const e=parseInt(a.idiomas?.[idiomaActual]?.numero_himno,10);return!isNaN(e)&&e>0})}function naturalSort(a,e){const i=a.match(/(\D+)|(\d+)/g),r=e.match(/(\D+)|(\d+)/g),o=Math.min(i.length,r.length);for(let n=0;n<o;n++){const s=i[n],d=r[n],l=Number(s),m=Number(d);if(!isNaN(l)&&!isNaN(m)){if(l!==m)return l-m}else if(s!==d)return s.localeCompare(d,void 0,{sensitivity:"base"})}return i.length-r.length}function cleanTitleForIndex(a){return normalize(a).trim().replace(/^[¿¡!?"'“”‘’()\[\]\s]+/,"")}function getIndexLetter(a){const i=cleanTitleForIndex(a).charAt(0).toUpperCase();return i.match(/[A-ZÁÉÍÓÚÑ0-9]/i)?i:"#"}function normalizePersonField(a){return a?(Array.isArray(a)?a:[a]).map(i=>(i||"").trim()).filter(i=>i&&i!=="-"):[]}const ORDEN_LIBROS_EQUIV=["himnario","himnario_1962","melodias_de_victoria","cancionero","innario"];function calcularBanderasEquivalentes(a){const e=new Set(Object.keys(a.idiomas||{}).map(o=>a.idiomas[o]?.idioma_real||o)),i=ORDEN_LIBROS_EQUIV,r=new Map;return getEquivalenciasDe(a).forEach(o=>{const n=getSongPorIdRapido(o.id);n&&Object.keys(n.idiomas||{}).forEach(s=>{const d=n.idiomas[s];if(!d?.titulo)return;const l=d.idioma_real||s;if(e.has(l))return;const m=i.indexOf(o.libro),u=r.get(l);(!u||m<u.rank)&&r.set(l,{eq:o,lang:s,rank:m,audio:!!d.audio_url})})}),r}function renderBanderasEquivalentes(a,e=!1){const i=calcularBanderasEquivalentes(a),r=marcasEquivalentesPorIdioma(a);return[...i.entries()].sort((o,n)=>(FLAG_NAMES[o[0]]||o[0]).localeCompare(FLAG_NAMES[n[0]]||n[0])).map(([o,n])=>{const s=getLibroDef(n.eq.libro),d=ladoBanderaHtml(e&&n.audio,marcasLibrosHtml(r.get(o))),l=`${IDIOMA_NOMBRES[o]||o} \u2014 ${s?.nombre||n.eq.libro}${n.eq.numero?" #"+n.eq.numero:""}`;return`<span class="flag flag-lado" ${dataAction("abrirEquivalente",[n.eq.id,n.lang])} title="${escapeHtml(l)}"><span class="flag-emoji" data-flag-lang="${o}">${getFlagEmoji(o)}</span>${d}</span>`}).join("")}function marcasEquivalentesPorIdioma(a){const e=new Map,i=getLibroIdDeSong(a),r=getLibroDef(i);if(i&&i!==libroActual&&r?.marca){const o=r.idiomaDefault||"es",n=Object.keys(a.idiomas||{}).find(s=>a.idiomas[s]?.titulo&&(a.idiomas[s].idioma_real||s)===o);if(n){const s=a.idiomas[n].numero_himno;e.set(o,[{eq:{id:a.id,libro:i,numero:s},lang:n,numeros:s?[s]:[],propio:!0}])}}return getEquivalenciasDe(a).forEach(o=>{const n=getSongPorIdRapido(o.id);if(!n)return;const s=getLibroDef(o.libro)?.idiomaDefault||"es";Object.keys(n.idiomas||{}).forEach(d=>{const l=n.idiomas[d];if(!l?.titulo)return;const m=l.idioma_real||d;if(m!==s)return;const u=e.get(m)||[],p=u.find($=>$.eq.libro===o.libro);p?o.numero&&p.numeros.push(o.numero):u.push({eq:o,lang:d,numeros:o.numero?[o.numero]:[]}),e.set(m,u)})}),e.forEach(o=>o.sort((n,s)=>(s.propio?1:0)-(n.propio?1:0)||ORDEN_LIBROS_EQUIV.indexOf(n.eq.libro)-ORDEN_LIBROS_EQUIV.indexOf(s.eq.libro))),e}function marcasLibrosHtml(a){return a?.length?a.map(e=>{const i=getLibroDef(e.eq.libro);if(!i?.marca)return"";const r=`${i.nombre}${e.numeros.length?" #"+e.numeros.join(", #"):""}`;return`<small class="libro-marca marca-equiv" ${dataAction("abrirEquivalente",[e.eq.id,e.lang])} title="${escapeHtml(r)}">${escapeHtml(i.marca)}</small>`}).join(""):""}function ladoBanderaHtml(a,e){const i=a?'<span class="flag-audio-note">\u266A</span>':"";return i||e?`<span class="flag-side">${i}${e}</span>`:""}function renderEquivalenciasHtml(a){const e=getEquivalenciasDe(a);if(!e.length)return"";const i=e.map(r=>{const o=getLibroDef(r.libro)?.nombre||r.libro,n=r.numero?`${o} #${r.numero}`:`${o}: ${r.titulo}`,s=[r.tipo==="parcial"?"Letra o m\xFAsica con diferencias, u otra traducci\xF3n":"Mismo canto",r.confianza==="baja"?"a confirmar":"",r.nota||""].filter(Boolean).join(" \xB7 ");return`<span class="equiv-link" ${dataAction("abrirEquivalente",[r.id])} title="${escapeHtml(s)}">${escapeHtml(n)}</span>`}).join(", ");return`<div><b>${t("tambien_en")}:</b> ${i}</div>`}function openSong(a){mostrarCancionActual();const e=getTodasLasCanciones().find(c=>c.id===a||c.slug===a);if(!e){document.getElementById("contenido").innerHTML=`<p>${t("cancion_no_disp_libro")}</p>`,updateClearSearchBtn();return}const i=detectLibroBySong(e);cancionAbiertaId=e.id,libroActual===i&&(renderAlphabet(),updateAppTitle());const r=varianteDeCancion(e);let o=e?.idiomas?.[r];if(!o){const c=Object.keys(e.idiomas||{}).filter(f=>!esVarianteRegional(f));c.length>0&&(idiomaActual=c[0],o=e.idiomas[idiomaActual])}if(!o){document.getElementById("contenido").innerHTML=`<p>${t("cancion_no_disp_idioma")}</p>`,updateClearSearchBtn();return}closeList(),listaVisible=!1,letraActiva=null,ocultarMensajeInicio(),stopTeleprompter(),teleprompterSpeedMult=1;const n=getNumeroHimno(e),s=o.titulo||e.titulo_original||"Sin t\xEDtulo",d=n?`${n} - ${s}`:s,l=getLibroDef(getLibroIdDeSong(e)),m=l?.marca&&getEquivalenciasDe(e).length?`<small class="libro-marca titulo-libro-marca" title="${escapeHtml(l.nombre)}">${escapeHtml(l.marca)}</small>`:"",u=(o.titulo2||[]).map(c=>(c||"").trim()).filter(c=>c&&c!=="-"),p=u.length?` | <b>${t("otros_titulos")}:</b> ${u.join(", ")}`:"",A=(Array.isArray(e.titulo_original)?e.titulo_original:e.titulo_original?[e.titulo_original]:[]).map(c=>(c||"").trim()).filter(c=>c&&c!=="-"),h=normalizePersonField(o.traductor),v=h.length?`${renderPersonLinks("Traductor",h)} | `:"",L=normalizePersonField(o.arreglo),y=L.length?`${renderPersonLinks("Arreglo",L)} | `:"",E=normalizeArrayField(o.partitura).map(rutaPartituraExistente).filter(Boolean).length?`<button type="button" class="partitura-btn" ${dataAction("abrirPartituraCancion",[e.id,r])}>${t("click_aqui")}</button>`:t("no"),M=`
    <div class="song-meta">

      <div class="flags">
        <b>${t("idiomas")}:</b> ${renderLanguageFlags(e,!1,!0)}${renderBanderasEquivalentes(e)}
      </div>

      <div>
        <b>${t("original")}:</b>
          ${A.length?`
              <i><span class="original-title">"${A.join(", ")}"</span></i>
            `:""}
        ${p}
      </div>

      <div>
        ${renderPersonLinks("Autor",e.autor)}
        ${e.autor?" | ":""}

        ${renderPersonLinks("Coautor",e.coautor)}
        ${e.coautor?" | ":""}

        ${renderPersonLinks("Compositor",e.compositor)}
        ${e.compositor?" | ":""}

        ${y}

        ${v}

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
              ${normalizeMeta(e,"tonalidad")}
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

        <b>${t("ritmo")}:</b> ${traducirValorFijo(formatRitmo(e.ritmo))||t("desconocido")} |

        <b>${t("partitura")}:</b> ${E}
      </div>

      <div>
        <b class="temas-label-link" ${dataAction("abrirValoresModal",["tags",null,{fromInfo:!1}])} title="Ver todos los tags">${t("temas")}:</b>
        ${e.tags?.length?[...e.tags].map(c=>c?.toString().trim()).filter(Boolean).sort((c,f)=>getTagDisplay(c,idiomaActual).localeCompare(getTagDisplay(f,idiomaActual),"es",{sensitivity:"base"})).map(c=>{const f=getTagDisplay(c,idiomaActual);return`<span class="tag-link" ${dataAction("openPersonModal",[c,"tags",{tipo:"tags",filtroIdioma:idiomaActual,fromInfo:!1}])}>${f}</span>`}).join(", "):t("desconocido")} |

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

  `,g=e.idiomas?.[idiomaActual]?.nota,b=Array.isArray(g)?g.map(c=>(c||"").trim()).filter(c=>c!==""):typeof g=="string"?g.trim():"",T=Array.isArray(b)?b.length>0:b!=="";document.getElementById("contenido").innerHTML=`
  <div class="song-title-row" id="songTitleRow" data-song-id="${escapeHtml(e.id)}" data-lang="${escapeHtml(idiomaActual)}">
    <h2 class="song-title-text">${d}${m}</h2>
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
`,applyTablaturaState(),applyTeleprompterBarVisibility(),resetTranspose(),window.scrollTo({top:0,behavior:"smooth"}),updateClearSearchBtn(),tablaturaVisible&&!document.body.classList.contains("tv")&&typeof avisoTablaturaMenu=="function"&&setTimeout(()=>{tablaturaVisible&&(typeof hayCancionAbierta!="function"||hayCancionAbierta())&&avisoTablaturaMenu()},900)}function selectLetter(a){if(letraActiva===a&&listaVisible){closeList(),letraActiva=null,highlightLetter(null),document.getElementById("contenido").innerHTML.trim()?mostrarCancionActual():mostrarMensajeInicio();return}abrirLetra(a)}function abrirLetra(a){letraActiva=a,listaVisible=!0,ocultarMensajeInicio(),ocultarCancionActual(),openList(),renderList(a),highlightLetter(a),window.scrollTo({top:0,behavior:"smooth"})}function renderList(a){const e=document.getElementById("indice");let i=getSortedData(),r=[];i.forEach(o=>{getAllSongTitles(o,idiomaListaLibro()).forEach(s=>{r.push({song:o,displayTitle:buildDisplayTitle(o,s),rawTitle:s})})}),a&&a!=="*"&&(r=r.filter(o=>{const n=cleanTitleForIndex(o.rawTitle);return a==="#"?/^\d/.test(n):getIndexLetter(n)===a})),r.sort((o,n)=>naturalSort(cleanTitleForIndex(o.displayTitle),cleanTitleForIndex(n.displayTitle))),e.innerHTML=r.map(o=>`
    <li ${dataAction("openSong",[o.song.id])}>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="list-row-title">${o.displayTitle}</span>
        <span class="list-row-flags">
          ${renderLanguageFlags(o.song,!0,!1,!0)}${renderBanderasEquivalentes(o.song,!0)}
        </span>
      </div>
    </li>
  `).join("")}function buildDisplayTitle(a,e){const i=a?.idiomas?.[idiomaListaLibro()];if(getLibroDef(libroActual)?.numeroHimno){const r=parseInt(i?.numero_himno,10);if(!isNaN(r)&&r>0)return`${r} - ${e}`}return e}function getHymnNumbersByLanguage(a){return getLibroSongs(libroActual).map(e=>parseInt(e.idiomas?.[a]?.numero_himno,10)).filter(e=>!isNaN(e)).sort((e,i)=>e-i)}function buildHymnRanges(a){const e=getHymnNumbersByLanguage(a);if(!e.length)return[];const i=e[0],r=e[e.length-1],o=50,n=[];for(let s=Math.floor(i/o)*o+1;s<=r;s+=o){const d=Math.min(s+o-1,r);e.some(m=>m>=s&&m<=d)&&n.push([s,d])}return n}function expandSongTitles(a){const e=a.idiomas?.[idiomaActual]||{},i=e.titulo||[],r=e.titulo2||[];return[...normalizeField(i),...normalizeField(r)].map(n=>(n||"").trim()).filter(Boolean).map(n=>({song:a,title:n}))}function getSortedData(){const a=[...getDataActual()];if(getLibroDef(libroActual)?.numeroHimno){const e=idiomaListaLibro();return a.sort((i,r)=>{const o=parseInt(i.idiomas?.[e]?.numero_himno||0,10),n=parseInt(r.idiomas?.[e]?.numero_himno||0,10);return o-n})}return a.sort((e,i)=>{const r=getSongSortKey(e).num,o=getSongSortKey(i).num;return r-o})}function getSongSortKey(a){const i=(a.idiomas?.[idiomaListaLibro()]?.titulo||"").match(/^(\d+)/);return i?{type:"number",num:parseInt(i[1],10)}:{type:"text",num:999999}}function renderAlphabet(){const a=document.getElementById("alfabeto"),e=getDataActual();let i=new Set;const r=idiomaListaLibro();e.forEach(l=>{const m=l.idiomas?.[r]?.titulo;if(!m)return;const u=m.replace(/^[¿¡!?\s"'“”‘’]+/,""),p=normalize(u.charAt(0));p&&(/^\d/.test(p)?i.add("#"):i.add(p))});let o=Array.from(i).sort();getLibroDef(libroActual)?.numeroHimno?o=o.filter(l=>l!=="#"):o.includes("#")||o.unshift("#"),o.unshift("*"),a.innerHTML=`
    <div class="alpha-row">

      ${o.map(l=>`
        <button class="alpha" data-letter="${l}" ${dataAction("selectLetter",[l])}>
          ${l==="*"?"\u{1F524}":l==="#"?"#\uFE0F\u20E3":l}
        </button>
      `).join("")}

    </div>
  `;const n=document.getElementById("himnoRangosNav"),s=document.getElementById("himnoRangos");if(n&&s){const l=getLibroDef(libroActual)?.numeroHimno?buildHymnRanges(r):[];l.length>0?(n.classList.remove("hidden"),s.innerHTML=`
        <div class="alpha-row">
          ${l.map(m=>`
            <button class="alpha" ${dataAction("selectRange",[m[0],m[1]])}>
              ${m[0]}-${m[1]}
            </button>
          `).join("")}
        </div>
      `):(n.classList.add("hidden"),s.innerHTML=""),window.syncHeaderOffsets?.()}const d=document.getElementById("letterRail");d&&(d.innerHTML=o.map(l=>`
      <span data-letter="${l}">${l==="*"?"\u25CF":l==="#"?"#":l}</span>
    `).join("")),highlightLetter(letraActiva)}function highlightLetter(a){let e=null;document.querySelectorAll("#alfabeto [data-letter]").forEach(i=>{const r=a!==null&&i.dataset.letter===a;i.classList.toggle("active",r),r&&(e=i)}),document.querySelectorAll("#letterRail [data-letter]").forEach(i=>{i.classList.toggle("active",a!==null&&i.dataset.letter===a)}),e&&e.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function selectRange(a,e){stopTeleprompter(),ocultarMensajeInicio(),ocultarCancionActual(),openList(),renderHymnRange(a,e),letraActiva=null,highlightLetter(null),listaVisible=!0,window.scrollTo({top:0,behavior:"smooth"})}function renderHymnRange(a,e){const i=document.getElementById("indice"),r=idiomaListaLibro(),o=getLibroSongs(libroActual).map(n=>{const s=parseInt(n.idiomas?.[r]?.numero_himno,10);return{song:n,num:s}}).filter(n=>n.num>=a&&n.num<=e).sort((n,s)=>n.num-s.num);i.innerHTML=o.map(n=>{const s=n.song.idiomas?.[r]||{},d=parseInt(s.numero_himno,10),l=s.titulo||n.song.titulo_original||"Sin t\xEDtulo",m=isNaN(d)?`${l}`:`${d} - ${l}`;return`
      <li ${dataAction("openSong",[n.song.id])}>
        <div style="display:flex; justify-content:space-between;">
          <span class="list-row-title">${m}</span>
          <span class="lang-flags-list">
            ${renderLanguageFlags(n.song,!0,!1,!0)}${renderBanderasEquivalentes(n.song,!0)}
          </span>
        </div>
      </li>
    `}).join("")}function getAlphabetData(){return getLibroSongs(libroActual)}let teleprompterActive=!1,teleprompterSpeedMult=1,teleprompterLastTs=null,teleprompterRAF=null,teleprompterRestante=0;const TELEPROMPTER_DEFAULT_BPM=80,TELEPROMPTER_PX_PER_BEAT=10;function getTeleprompterPxPerSecond(){const a=document.getElementById("teleprompterBar"),e=parseInt(a?.dataset.bpm,10);return(!isNaN(e)&&e>0?e:TELEPROMPTER_DEFAULT_BPM)/60*TELEPROMPTER_PX_PER_BEAT*teleprompterSpeedMult}function toggleTeleprompter(){teleprompterActive?stopTeleprompter():startTeleprompter()}function startTeleprompter(){const a=document.getElementById("teleprompterBar");if(!a)return;teleprompterActive=!0,teleprompterLastTs=null,teleprompterRestante=0;const e=document.getElementById("teleprompterPlayBtn");e&&(e.textContent="\u23F8",e.classList.add("active")),a.classList.add("active");const i=r=>{if(teleprompterActive){if(teleprompterLastTs!==null){const o=(r-teleprompterLastTs)/1e3;teleprompterRestante+=getTeleprompterPxPerSecond()*o;const n=Math.floor(teleprompterRestante);if(n>=1&&(window.scrollBy(0,n),teleprompterRestante-=n),window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2){stopTeleprompter();return}}teleprompterLastTs=r,teleprompterRAF=requestAnimationFrame(i)}};teleprompterRAF=requestAnimationFrame(i)}function stopTeleprompter(){teleprompterActive=!1,teleprompterLastTs=null,teleprompterRAF&&(cancelAnimationFrame(teleprompterRAF),teleprompterRAF=null);const a=document.getElementById("teleprompterPlayBtn");a&&(a.textContent="\u25B6",a.classList.remove("active")),document.getElementById("teleprompterBar")?.classList.remove("active")}function adjustTeleprompterSpeed(a){teleprompterSpeedMult=Math.min(3,Math.max(.4,+(teleprompterSpeedMult+a*.1).toFixed(1)));const e=document.getElementById("teleprompterSpeedLabel");e&&(e.textContent=teleprompterSpeedMult.toFixed(1)+"x")}
