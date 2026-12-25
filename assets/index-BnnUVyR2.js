const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene-DxC1NMKr.js","./three-renderer-eB4g0t9v.js","./three-core-rZhHWY-R.js","./display-CioQFa9p.js","./fallback-DBtJwYfs.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function i(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=i(r);fetch(r.href,s)}})();const lt="modulepreload",ct=function(e,t){return new URL(e,t).href},Pe={},Te=function(t,i,n){let r=Promise.resolve();if(i&&i.length>0){let A=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),d=o?.nonce||o?.getAttribute("nonce");r=A(i.map(h=>{if(h=ct(h,n),h in Pe)return;Pe[h]=!0;const u=h.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(n)for(let g=a.length-1;g>=0;g--){const f=a[g];if(f.href===h&&(!u||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${p}`))return;const c=document.createElement("link");if(c.rel=u?"stylesheet":lt,u||(c.as="script"),c.crossOrigin="",c.href=h,d&&c.setAttribute("nonce",d),document.head.appendChild(c),u)return new Promise((g,f)=>{c.addEventListener("load",g),c.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return t().catch(s)})},dt=""+new URL("cover-D-uK9Whd.webp",import.meta.url).href,We=""+new URL("label-RYij_X7L.webp",import.meta.url).href,ht=""+new URL("turbo-ea8h4G5B.png",import.meta.url).href,At=""+new URL("orbit-t4xucjaM.png",import.meta.url).href,pt=""+new URL("bloom-CDLqkuOE.png",import.meta.url).href,ft=""+new URL("label-D2iEItm4.webp",import.meta.url).href,gt=""+new URL("summit-U4L_gizT.png",import.meta.url).href,ut=""+new URL("sail-CzANT6w2.png",import.meta.url).href,Ye=[{id:"qoobe",name:"QOOBE",type:"品牌官网升级改版"},{id:"zibei",name:"紫贝云",type:"生产管理 App"}],R=[{id:"intention",image:We,name:"Intention",type:"AI 辅助的永续合约交易 App",spine:"2026",preprinted:!0,color:1482740,edge:411796,highlight:7920895,accent:"#72abff"},{id:"orbit",image:At,name:"Lunar Orbit",type:"Digital experience",year:"2025",color:7427810,edge:3547268,highlight:12824063,accent:"#c9b8ff",line:"A pocket-sized journey past a ringed planet.",story:"I used a single diagonal to guide the eye from the rocket plume to the far edge of the rings. Each layer of stars has a different scale, so a small screen still feels like a very large place.",palette:["#100e32","#362074","#804ade","#ce9cff","#faf4ff"]},{id:"zkme",image:ft,name:"zkMe",type:"Website redesign",spine:"2024-2025",color:1620898,edge:219493,highlight:10026978,accent:"#6debc6"},{id:Ye[0].id,image:dt,name:"过往项目",label:"QOOBE",spine:"2022-2024",strip:Ye,color:16753164,edge:11092736,highlight:16767585,accent:"#ffc555"},{id:"sail",image:ut,name:"Azure Sail",type:"Key art",year:"2024",color:15474760,edge:8524336,highlight:16745053,accent:"#78dcff",line:"A stiff breeze and a clear run out of the harbor.",story:"The curve of the mainsail came first. I bent the red stripes around it to show the wind filling the canvas, then used short strokes of white to break the water around the bow.",palette:["#122850","#168feb","#11d9d3","#ff4124","#fffeb9"]}],vt=[{slot:1,id:"turbo",image:ht,name:"Turbo Drift",type:"Visual identity",year:"2026",color:15474760,edge:8524336,highlight:16745053,accent:"#ff9684",line:"An identity built for the last lap before sunset.",story:"The brief was to capture speed in a still image. I started with the low, wide silhouette of the coupe, then stretched the shadows across the road. The broken stripes repeat across the lettering and the cartridge label.",palette:["#2b1259","#8b1952","#ea2a35","#ff9952","#fff9c1"]},{slot:3,id:"bloom",image:pt,name:"Bloom",type:"Art direction",year:"2025",color:1620898,edge:219493,highlight:10026978,accent:"#8df3ce",line:"A quiet spring afternoon, drawn one cluster of petals at a time.",story:"I wanted the flowering tree to be recognizable from across a room. I blocked in the canopy with three shades of pink, then reserved the smallest pixels for loose petals, wildflowers and the highlights on the grass.",palette:["#174f5b","#67c853","#70dfff","#fc85bb","#fff0f2"]},{slot:4,id:"summit",image:gt,name:"Summit Quest",type:"Environmental illustration",year:"2025",color:16753164,edge:11092736,highlight:16767585,accent:"#ffc555",line:"The last patch of sunlight on the way to the summit.",story:"I drew the trail in a few sharp turns so the eye would follow it through the snow. A sliver of gold catches the ridge above the cabin, then the same color turns up in each tiny window.",palette:["#181638","#5951a6","#c6bce7","#ffab57","#fffada"]}],mt=""+new URL("portrait-By_vQjko.png",import.meta.url).href,bt="data:image/png;base64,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",wt="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2033%2033'%20shape-rendering='crispEdges'%3e%3cpath%20fill='%2319151a'%20d='M4%204h7v1h-7ZM13%204h1v1h-1ZM16%204h1v1h-1ZM18%204h1v1h-1ZM22%204h7v1h-7ZM4%205h1v1h-1ZM10%205h1v1h-1ZM13%205h2v1h-2ZM16%205h1v1h-1ZM19%205h2v1h-2ZM22%205h1v1h-1ZM28%205h1v1h-1ZM4%206h1v1h-1ZM6%206h3v1h-3ZM10%206h1v1h-1ZM16%206h1v1h-1ZM22%206h1v1h-1ZM24%206h3v1h-3ZM28%206h1v1h-1ZM4%207h1v1h-1ZM6%207h3v1h-3ZM10%207h1v1h-1ZM15%207h1v1h-1ZM18%207h3v1h-3ZM22%207h1v1h-1ZM24%207h3v1h-3ZM28%207h1v1h-1ZM4%208h1v1h-1ZM6%208h3v1h-3ZM10%208h1v1h-1ZM14%208h1v1h-1ZM17%208h1v1h-1ZM19%208h1v1h-1ZM22%208h1v1h-1ZM24%208h3v1h-3ZM28%208h1v1h-1ZM4%209h1v1h-1ZM10%209h1v1h-1ZM12%209h2v1h-2ZM15%209h1v1h-1ZM17%209h3v1h-3ZM22%209h1v1h-1ZM28%209h1v1h-1ZM4%2010h7v1h-7ZM12%2010h1v1h-1ZM14%2010h1v1h-1ZM16%2010h1v1h-1ZM18%2010h1v1h-1ZM20%2010h1v1h-1ZM22%2010h7v1h-7ZM14%2011h1v1h-1ZM18%2011h1v1h-1ZM4%2012h1v1h-1ZM7%2012h1v1h-1ZM9%2012h2v1h-2ZM12%2012h1v1h-1ZM14%2012h5v1h-5ZM21%2012h1v1h-1ZM23%2012h1v1h-1ZM4%2013h2v1h-2ZM11%2013h1v1h-1ZM15%2013h1v1h-1ZM17%2013h2v1h-2ZM22%2013h2v1h-2ZM25%2013h4v1h-4ZM4%2014h5v1h-5ZM10%2014h1v1h-1ZM12%2014h1v1h-1ZM16%2014h3v1h-3ZM20%2014h1v1h-1ZM24%2014h2v1h-2ZM27%2014h2v1h-2ZM4%2015h1v1h-1ZM8%2015h1v1h-1ZM13%2015h1v1h-1ZM15%2015h1v1h-1ZM17%2015h1v1h-1ZM19%2015h3v1h-3ZM23%2015h2v1h-2ZM27%2015h1v1h-1ZM4%2016h3v1h-3ZM8%2016h6v1h-6ZM15%2016h1v1h-1ZM17%2016h2v1h-2ZM22%2016h2v1h-2ZM28%2016h1v1h-1ZM6%2017h1v1h-1ZM8%2017h2v1h-2ZM12%2017h2v1h-2ZM15%2017h1v1h-1ZM17%2017h1v1h-1ZM20%2017h1v1h-1ZM22%2017h1v1h-1ZM27%2017h2v1h-2ZM4%2018h1v1h-1ZM8%2018h1v1h-1ZM10%2018h1v1h-1ZM13%2018h1v1h-1ZM15%2018h1v1h-1ZM17%2018h2v1h-2ZM20%2018h1v1h-1ZM22%2018h2v1h-2ZM26%2018h1v1h-1ZM28%2018h1v1h-1ZM5%2019h1v1h-1ZM7%2019h3v1h-3ZM11%2019h1v1h-1ZM14%2019h2v1h-2ZM17%2019h1v1h-1ZM19%2019h1v1h-1ZM23%2019h1v1h-1ZM4%2020h2v1h-2ZM8%2020h1v1h-1ZM10%2020h1v1h-1ZM12%2020h1v1h-1ZM14%2020h1v1h-1ZM16%2020h1v1h-1ZM20%2020h8v1h-8ZM12%2021h3v1h-3ZM16%2021h3v1h-3ZM20%2021h1v1h-1ZM24%2021h1v1h-1ZM28%2021h1v1h-1ZM4%2022h7v1h-7ZM13%2022h8v1h-8ZM22%2022h1v1h-1ZM24%2022h1v1h-1ZM26%2022h3v1h-3ZM4%2023h1v1h-1ZM10%2023h1v1h-1ZM12%2023h3v1h-3ZM16%2023h1v1h-1ZM18%2023h3v1h-3ZM24%2023h1v1h-1ZM26%2023h2v1h-2ZM4%2024h1v1h-1ZM6%2024h3v1h-3ZM10%2024h1v1h-1ZM13%2024h1v1h-1ZM16%2024h3v1h-3ZM20%2024h5v1h-5ZM27%2024h1v1h-1ZM4%2025h1v1h-1ZM6%2025h3v1h-3ZM10%2025h1v1h-1ZM12%2025h4v1h-4ZM19%2025h3v1h-3ZM24%2025h1v1h-1ZM26%2025h1v1h-1ZM4%2026h1v1h-1ZM6%2026h3v1h-3ZM10%2026h1v1h-1ZM13%2026h2v1h-2ZM19%2026h1v1h-1ZM21%2026h1v1h-1ZM23%2026h4v1h-4ZM28%2026h1v1h-1ZM4%2027h1v1h-1ZM10%2027h1v1h-1ZM14%2027h1v1h-1ZM16%2027h2v1h-2ZM20%2027h2v1h-2ZM23%2027h1v1h-1ZM25%2027h1v1h-1ZM4%2028h7v1h-7ZM12%2028h1v1h-1ZM14%2028h4v1h-4ZM20%2028h2v1h-2ZM25%2028h1v1h-1ZM27%2028h2v1h-2Z'/%3e%3c/svg%3e",kt=`<svg class="cv-walk" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 380" fill="none" stroke="#251e2a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
  <!-- Three leads fan out from the clasp to the D-rings on the collars. -->
  <path class="leads" d="M255 161C444 38 634 -23 793 93M255 161C345 121 468 100 568 171M255 161Q306 193 348 238" stroke-width="3.7"/>

  <!-- Codex walks heel to toe. The nearer arm and farther leg lead. -->
  <g>
    <!-- Front foot and far leg. -->
    <g transform="translate(189 300) rotate(-14)">
      <path fill="#fffaf0" d="M-13 -24L-11 6H11L7 -24Z"/>
      <path stroke="#477be1" stroke-width="3.3" d="M-9 -8H6"/>
      <path fill="#659ff5" d="M-13 0Q-9 3 -2 2L9 -5Q12 -7 16 -3L29 6C36 8 48 9 48 20L-14 20Q-17 9 -13 0Z"/>
      <path fill="#fffaf0" d="M-15 17Q7 20 47 16C51 17 51 24 46 25Q17 29 -13 26Q-17 26 -15 17Z" stroke-width="3.7"/>
      <path d="M15 7L20 1M23 10L28 5M-12 8Q-6 8 -4 13" stroke-width="3"/>
    </g>
    <path fill="#302c42" d="M116 207L146 208Q154 219 161 232L198 281L168 299C148 272 129 260 107 240Z"/>
    <path stroke="#5f5875" stroke-width="3.4" d="M167 290L189 278"/>

    <!-- The back heel lifts off the ground. -->
    <g transform="translate(43 281) rotate(45)">
      <path fill="#fffaf0" d="M-8 -22L-11 6H10L11 -25Z"/>
      <path stroke="#477be1" stroke-width="3.3" d="M-7 -7H8"/>
      <path fill="#76b1ff" d="M-13 -1Q-7 4 0 1L9 -5Q13 -7 17 -3L30 5Q47 6 48 17L-15 20Q-17 7 -13 -1Z"/>
      <path fill="#fffaf0" d="M-15 16Q15 20 47 13C50 16 49 21 45 22Q25 29 -13 25Q-17 24 -15 16Z" stroke-width="3.7"/>
      <path d="M16 6L21 1M24 9L29 4M-13 7Q-7 7 -4 13" stroke-width="3"/>
    </g>
    <path fill="#423c55" d="M95 205Q88 218 87 233L80 246L46 261L64 291L103 273Q111 269 115 259L135 220L138 211Z"/>
    <path d="M58 261L71 282M99 221Q101 232 112 234" stroke-width="3.3" stroke="#746c8c"/>

    <!-- Back arm and relaxed hand. -->
    <path fill="#fff6e5" d="M45 194L33 205Q22 206 20 216Q18 220 22 224Q22 231 30 231Q37 237 43 231Q52 231 52 220L57 209Z"/>
    <path d="M23 224L28 218M31 230L35 224M43 230L46 225M49 215Q43 210 38 218" stroke-width="3.2"/>
    <path fill="#70a9f9" d="M104 139Q87 143 59 163Q53 168 33 195L56 215Q72 199 80 186L110 174Z"/>
    <path d="M42 186L65 205M76 178L80 186" stroke-width="3.6"/>

    <!-- Hood, loose sweatshirt and ribbed hem. -->
    <path fill="#9dcdff" d="M106 135Q92 146 89 169L82 201Q80 208 93 211Q116 217 155 210Q166 207 161 194Q159 174 164 158Q163 146 145 135Z"/>
    <path fill="#609bf0" d="M87 207Q116 215 158 206L158 218Q118 226 85 217Z"/>
    <path fill="#75b0ff" d="M113 133C91 120 67 126 74 143Q79 154 98 158L125 139Z"/>
    <path d="M111 150L107 169M125 151L123 163M99 198L108 185H132L139 198" stroke-width="3.5"/>

    <!-- Webbing wraps through the palm and converges at the brass ring. -->
    <path fill="#4279d3" d="M208 157Q209 133 227 139L254 158L254 165L224 176L221 170L245 161L225 146Q216 143 216 157Z" stroke-width="3.6"/>
    <path fill="#fff6e5" d="M198 170L205 162Q203 144 211 144Q217 144 216 152C218 145 227 142 230 149Q238 147 237 156Q243 158 240 165Q242 173 233 175Q229 182 219 182L211 185Z"/>
    <path d="M216 152L215 159C227 151 230 161 224 165L220 168M230 149L227 153M237 156L232 158M240 165L232 166" stroke-width="3.2"/>
    <circle cx="254" cy="161" r="6" fill="#ffce57" stroke-width="3.6"/>
    <path fill="#9dcdff" d="M151 138Q159 139 167 151L180 170L199 156L216 182L189 201Q177 209 165 198L136 169Q129 161 134 151"/>
    <path fill="#679df1" d="M190 163L200 155L218 182L208 189Z"/>
    <path d="M180 170L176 180" stroke-width="3.5"/>
    <path d="M72 101L51 95M78 87L66 76M14 185L28 177M11 198L21 194M13 327H34M222 328H241" stroke-width="3.6"/>
  </g>

  <!-- All three pups have the same silhouette. Only the coat colour changes. -->
  <defs>
    <g id="pup" stroke-width="4.6">
      <path class="tail" d="M-36 46C-49 30 -63 37 -51 51Q-60 59 -36 60Z"/>
      <path class="left-paw" d="M-29 0Q-48 6 -72 1C-81 -10 -89 -9 -84 0C-99 -7 -101 4 -90 7C-103 6 -101 16 -90 15C-98 21 -90 28 -76 19Q-60 23 -30 20"/>
      <path class="right-paw" d="M30 23Q60 25 77 20C93 23 97 16 88 13C101 12 100 4 89 5C100 -3 92 -8 83 -1C88 -12 79 -11 72 2Q54 8 30 0"/>
      <path class="far-leg" d="M19 63L48 81Q54 76 62 60C64 55 57 56 50 63L33 47"/>
      <path class="belly" d="M-41 14L-41 57Q-41 66 -31 66L25 65Q38 65 38 55L38 14L32 0Q4 -17 -34 -1Z"/>
      <path class="near-leg" d="M-41 56L-41 86Q-30 88 -15 86Q-11 83 -25 79L-24 56"/>
      <g class="scarf">
        <path d="M-15 7Q-14 26 -24 42L-7 47Q4 25 2 7Z" fill="#efa337"/>
        <path d="M-21 43L-24 50M-15 45L-17 53M-9 47L-11 54" stroke-width="3.4"/>
      </g>
      <path d="M-41 -6C-22 -12 10 1 35 -7Q44 -3 39 9C20 18 -16 10 -39 12Q-46 6 -41 -6Z" fill="#ffb23c"/>
      <circle cx="-42" cy="1" r="6" fill="#ffda64" stroke-width="3.5"/>
    </g>
    <g id="star" stroke-width="4.1">
      <path d="M-8 -9Q-1 -44 5 -11C34 -17 32 -11 14 3Q31 30 2 15C-24 36 -23 26 -15 6Q-44 -8 -8 -9Z" fill="#ffce55"/>
      <path d="M-7 5Q-1 10 6 5" stroke-width="3"/>
      <path d="M-5 -1h.15M3 -2h.15" stroke-width="3.8"/>
    </g>
  </defs>
  <use href="#pup" data-head="Figma" x="390" y="237" fill="#fffaf0"/>
  <use href="#pup" data-head="AE" x="610" y="170" fill="#f5c495"/>
  <use href="#pup" data-head="Blender" x="835" y="92" fill="#b98869"/>
  <use href="#star" transform="translate(318 67) rotate(-12)"/>
  <use href="#star" transform="translate(739 287) rotate(13) scale(1.15)"/>
  <g stroke-width="3.6">
    <path d="M921 25L937 16M925 39L946 38M923 53L937 59M271 111L283 98M282 124L299 119"/>
    <path d="M301 284H316M313 296H328M528 221H544M540 233H550M745 139H761M757 151H769"/>
    <path d="M424 330L445 329M644 263L665 262M869 185L890 184"/>
  </g>
</svg>
`,Mt="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='%23F24E1E'%20d='M32%20.5H21.5a10.5%2010.5%200%200%200%200%2021H32Z'/%3e%3cpath%20fill='%23FF7262'%20d='M32%20.5h10.5a10.5%2010.5%200%200%201%200%2021H32Z'/%3e%3cpath%20fill='%23A259FF'%20d='M32%2021.5H21.5a10.5%2010.5%200%200%200%200%2021H32Z'/%3e%3ccircle%20fill='%231ABCFE'%20cx='42.5'%20cy='32'%20r='10.5'/%3e%3cpath%20fill='%230ACF83'%20d='M32%2042.5H21.5A10.5%2010.5%200%201%200%2032%2053Z'/%3e%3c/svg%3e",yt="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3clinearGradient%20id='codex-cloud'%20x1='58%25'%20y1='0%25'%20x2='42%25'%20y2='100%25'%3e%3cstop%20stop-color='%23BFC7FF'/%3e%3cstop%20offset='.18'%20stop-color='%23C0A5FF'/%3e%3cstop%20offset='.4'%20stop-color='%23657DFF'/%3e%3cstop%20offset='.57'%20stop-color='%2378A0FF'/%3e%3cstop%20offset='.74'%20stop-color='%234958FF'/%3e%3cstop%20offset='.88'%20stop-color='%233023F9'/%3e%3cstop%20offset='1'%20stop-color='%233D32FF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='codex-rim'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%2393ABFF'/%3e%3cstop%20offset='.32'%20stop-color='%23596FFF'/%3e%3cstop%20offset='.74'%20stop-color='%234655FF'/%3e%3cstop%20offset='1'%20stop-color='%2386ACFF'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='url(%23codex-cloud)'%20stroke='url(%23codex-rim)'%20stroke-width='.7'%20d='M12.4%2012.4A15.9%2015.9%200%200%201%2039.1%205.3%2015.9%2015.9%200%200%201%2058.7%2024.9%2015.9%2015.9%200%200%201%2051.6%2051.6%2015.9%2015.9%200%200%201%2024.9%2058.7%2015.9%2015.9%200%200%201%205.3%2039.1%2015.9%2015.9%200%200%201%2012.4%2012.4Z'/%3e%3cpath%20fill='none'%20stroke='%23FFF'%20stroke-width='5'%20stroke-linecap='round'%20d='M17.8%2023.7%2022.3%2031.8Q22.6%2032.4%2022.3%2033L17.8%2040.9M34.2%2040.9H46.1'/%3e%3c/svg%3e",_t="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3crect%20x='4'%20y='4'%20width='56'%20height='56'%20rx='10'%20fill='%2300005B'/%3e%3cpath%20fill='%239999FF'%20fill-rule='evenodd'%20d='M9.1%2045.2%2017.6%2021c.3-.9.4-1.6.4-2.2%200-.2.1-.3.3-.3h6.9c.2%200%20.3.1.4.3L35%2045.2c.1.3%200%20.4-.3.4h-5.5c-.3%200-.4-.1-.5-.3l-2.1-6.4H17l-2%206.4c-.1.2-.2.3-.5.3H9.4c-.3%200-.4-.1-.3-.4Zm9.4-11.5h6.6c-1.2-3.8-2.6-8-3.3-11.1-.7%203.3-2.1%207.5-3.3%2011.1Z'/%3e%3cpath%20fill='%239999FF'%20fill-rule='evenodd'%20d='M41%2036.6c.4%203.2%202.8%204.7%206.5%204.7%202.1%200%203.8-.4%205.5-1.1.2-.1.3%200%20.3.2v4c0%20.3-.1.4-.3.5-1.7.8-3.8%201.2-6.8%201.2-7.1%200-11-4.4-11-10.6%200-6%203.8-11.2%2010.4-11.2%206.4%200%209.2%204.7%209.2%209.3%200%201-.1%201.8-.2%202.3%200%20.2-.1.3-.4.4-1.2.2-2.7.3-5%20.3Zm0-4.1h6.9l1.5-.1c0-1.5-1.1-3.7-4-3.7-2.6%200-4%201.8-4.4%203.8Z'/%3e%3c/svg%3e",Ct="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='%23EA7600'%20d='M19.4%2025H9c-2.5%200-3.4-1.7-2.1-3.6%201-1.5%203.2-2.5%205.5-2.5h24.4l-10-7.4c-1.9-1.4-1.3-3.1.7-3.8%201.9-.7%204.2-.5%205.9.6l22.1%2014.3c5%203.3%207.9%208.4%207.9%2014.2%200%2011.1-10.4%2020-23.2%2020-12.3%200-21.8-7.7-22.6-17.4L7.2%2047c-2.4%201.7-5.3%201.5-6.3-.5-.8-1.7.1-4%202.6-6.1Z'/%3e%3cellipse%20fill='%23FFF'%20cx='40.4'%20cy='37.5'%20rx='14.5'%20ry='11.7'/%3e%3cellipse%20fill='%23265787'%20cx='40.4'%20cy='37.5'%20rx='9.4'%20ry='7.7'/%3e%3c/svg%3e",Lt=[["Codex",yt],["Figma",Mt],["AE",_t],["Blender",Ct]];function Bt(e){return e.innerHTML=`
    <article class="resume-page" lang="zh-CN" aria-labelledby="designer-name">
      <header class="cv-card">
        <div class="cv-portrait">
          <img id="resume-image" src="${mt}" width="660" height="620" alt="张庆灌" draggable="false">
        </div>
        <div class="cv-identity">
          <h3 id="designer-name">张庆灌<small>ZHANG<br>QINGGUAN</small></h3>
          <strong>UI 设计师</strong>
          <p>专注移动端与网页设计，<br>擅长动效与三维视觉。</p>
          <div class="cv-facts">
            <div><b>城市</b> 深圳</div>
            <div><b>微信</b> cheiOuO</div>
            <div><b>QQ</b> 1195760564</div>
            <a href="mailto:1195760564@qq.com" aria-label="给张庆灌发邮件">
              <img src="${wt}" alt="扫码发邮件" draggable="false">
            </a>
          </div>
        </div>
      </header>

      <address class="cv-contact" aria-label="联系方式">
        <a href="tel:+8613823132447">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 2.6C4 1.9 6 1 7.1 2.3L10 7c.8 1.7-2.1 3.1-2.1 4.2 0 1 4 5 5.4 5.2 1.5.1 2.6-3.1 4.4-2.1l4.2 2.8c2.1 1.6-1.9 5.9-4.2 5.7C10.7 22 2 13.7 1.3 6.7c-.1-1.7.6-3.1 1.7-4.1Z"/></svg>
          +86 138 2313 2447
        </a>
        <a href="mailto:1195760564@qq.com">
          <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" fill="none" aria-hidden="true"><rect x="1.5" y="4.5" width="21" height="15" rx="2.4"/><path d="m2 6 10 7 10-7"/></svg>
          1195760564@qq.com
        </a>
      </address>

      <div class="cv-history">
        <section class="cv-work">
          <h4>工作经历</h4>
          <div class="cv-entry">
            <div class="cv-meta"><div class="cv-date">2024.08 - 至今</div><span>UI 设计师</span></div>
            <h5><img src="${bt}" width="200" height="124" alt="" draggable="false">Bit Potential<small>（云数势能科技）</small></h5>
            <p>负责 Intention App 设计，可独立完成<br>产品功能规划、交互设计与开发。<br>同时负责 zkMe 官网视觉升级。</p>
          </div>
          <div class="cv-entry">
            <div class="cv-meta"><div class="cv-date">2024.03 - 2024.06</div><span>UI 设计师</span></div>
            <h5>深圳市紫贝数科科技有限公司</h5>
            <p>设计紫贝云 App 的快速建场流程，<br>让养殖户复用配置、跟踪审核进度。<br>搭建并维护官网和小程序。</p>
          </div>
          <div class="cv-entry">
            <div class="cv-meta"><div class="cv-date">2022.07 - 2024.01</div><span>UI 设计师</span></div>
            <h5>深圳市深南北科技有限公司</h5>
            <p>负责 QOOBE 官网改版与小程序维护，<br>按采购需求重新梳理产品入口。<br>制作电商营销图和产品渲染图。</p>
          </div>
        </section>

        <section class="cv-education">
          <h4>教育经历</h4>
          <div class="cv-entry">
            <div class="cv-date">2018 - 2022</div>
            <h5>深圳大学</h5>
            <p>产品设计专业 · 本科学士学位</p>
          </div>
        </section>

        <section class="cv-skills">
          <h4>专业技能</h4>
          <ul class="cv-notes">
            <li>移动端与网页设计<br>设计规范与组件库</li>
            <li>用户调研<br>交互原型</li>
            <li>动效设计<br>三维建模</li>
            <li>用 AI 构建 Agent，<br>搭建设计体系</li>
          </ul>
        </section>
      </div>

      <section class="cv-software">
        <h4>常用工具</h4>
        <div class="cv-team">
          ${kt}
          <ul class="cv-tools" aria-label="Codex 牵着三只小狗，狗头分别是 Figma、AE 和 Blender 的图标">
            ${Lt.map(([t,i])=>`<li data-tool="${t}"><img src="${i}" alt="" draggable="false"><span>${t}</span></li>`).join("")}
          </ul>
        </div>
      </section>
    </article>`,e.firstElementChild}function Qt(e){const t=matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)"),i=e.querySelectorAll(".folder-back,.folder-front");let n=0,r=0,s=0,a=0,o=0,d=0;function A(){const f=s||a?`perspective(175dvh) rotateX(${-2*a}deg) rotateY(${2.8*s}deg)`:"";for(const m of i)m.style.transform=f}function h(f){const m=1-Math.exp(-Math.max(0,f-r)/68);r=f,s+=(o-s)*m,a+=(d-a)*m,Math.hypot(o-s,d-a)<.002?(s=o,a=d,n=0):n=requestAnimationFrame(h),A()}function u(f,m){o=f,d=m,!n&&(s!==f||a!==m)&&(r=performance.now(),n=requestAnimationFrame(h))}function p(){u(0,0)}function c(f){if(f.pointerType!=="mouse")return p();const m=Math.min(1,1400/innerHeight);u(m*(2*f.clientX/innerWidth-1),m*(2*f.clientY/innerHeight-1))}function g(){if(e.open&&t.matches&&!e.classList.contains("reading")){window.addEventListener("pointermove",c);return}window.removeEventListener("pointermove",c),cancelAnimationFrame(n),n=s=a=o=d=0,A()}document.documentElement.addEventListener("pointerleave",p),window.addEventListener("blur",p),window.addEventListener("resize",p),t.addEventListener("change",g),new MutationObserver(g).observe(e,{attributeFilter:["open","class"]}),g()}const ge=[[6,23,33,35,48,15,49,9,36,17,25,0],[4,23,20,44,44,39,45,34,31,33,27,7],[-2,15,-13,40,13,40,15,35,3,32,18,17],[-16,19,-31,34,-11,44,-4,44,-11,33,8,17],[-14,17,-43,19,-37,38,-32,46,-27,33,6,32],[-8,12,-30,12,-22,30,-16,33,-15,24,20,25],[2,15,6,20,25,30,31,30,22,18,29,9],[14,17,21,27,43,30,47,26,35,18,28,3]];function Fe(e){const t=e*ge.length,i=Math.floor(t),n=ge[(i+1)%ge.length],r=ge[i].map((a,o)=>Math.round((a+(n[o]-a)*(t-i))*100)/100),s=a=>`${r[a]} ${r[a+1]}`;return`M-9 0Q${s(0)} ${s(2)}L${s(4)}Q${s(6)} ${s(8)}Q${s(10)} 9 0`}const be=new WeakMap;function Et(e){const t=e.querySelector("#pup"),i=e.querySelector(".leads"),r={pups:Array.from(e.querySelectorAll("use[data-head]"),s=>{const a=t.cloneNode(!0);a.removeAttribute("id"),a.setAttribute("fill",s.getAttribute("fill")),s.replaceWith(a);const o=u=>a.querySelector("."+u);o("belly").setAttribute("d","M-41 14L-39 41Q-38 55 -24 56L23 56Q37 56 38 43L38 14L32 0Q4 -17 -34 -1Z");const d=o("near-leg"),A=o("far-leg");d.setAttribute("transform","translate(-6 44)"),A.setAttribute("transform","translate(6 44)"),A.style.fill="color-mix(in srgb, "+s.getAttribute("fill")+" 86%, #473549)";const h=e.querySelector(`[data-tool="${s.dataset.head}"] img`);return{body:a,ref:s,head:h,near:d,far:A,x:s.x.baseVal.value,y:s.y.baseVal.value,size:Number(getComputedStyle(h).getPropertyValue("--size")),left:o("left-paw"),right:o("right-paw"),scarf:o("scarf"),tail:o("tail")}}),leads:i,still:i.getAttribute("d")};return be.set(e,r),r}function It(e){const t=be.get(e);if(t){for(const{body:i,ref:n,head:r}of t.pups)i.replaceWith(n),r.style.removeProperty("transform");t.leads.setAttribute("d",t.still),be.delete(e)}}function xt(e,t){const{pups:i,leads:n}=be.get(e)||Et(e),r=i.map((s,a)=>{const o=(t*(a===1?5:6)/3.84+a*.19)%1,d=o*Math.PI*2,A=Math.cos(d),h=2*Math.sin(d),u=-1-4.5*Math.cos(2*d);return s.body.setAttribute("transform",`translate(${s.x+h} ${s.y+u})`),s.near.setAttribute("d",Fe(o)),s.far.setAttribute("d",Fe((o+.5)%1)),s.left.setAttribute("transform",`rotate(${15*A-5} -35 11)`),s.right.setAttribute("transform",`rotate(${16*A+4} 35 11)`),s.scarf.setAttribute("transform",`translate(0 2) rotate(${13+10*Math.sin(2*d-.6)} -7 8) scale(1 .78)`),s.tail.setAttribute("transform",`translate(1 -6) rotate(${22*Math.sin(2*d)} -38 51)`),s.head.style.transform=`translate(${-50+100*h/s.size}%,${-50+100*u/s.size}%) rotate(calc(var(--tilt) + ${3*A}deg))`,`${s.x-42+h} ${s.y+1+u}`});n.setAttribute("d",`M255 161C444 38 634 -23 ${r[2]}M255 161C345 121 468 100 ${r[1]}M255 161Q306 193 ${r[0]}`)}function $t(e,t){const i=matchMedia("screen and (prefers-reduced-motion:no-preference)");let n=0,r=!1;function s(o){xt(t,o/1e3),n=requestAnimationFrame(s)}function a(){r&&e.open&&!e.classList.contains("show-cover")&&!document.hidden&&i.matches?n||(n=requestAnimationFrame(s)):(cancelAnimationFrame(n),n=0,i.matches||It(t))}new IntersectionObserver(([o])=>{r=o.isIntersecting,a()}).observe(t),new MutationObserver(a).observe(e,{attributeFilter:["open","class"]}),document.addEventListener("visibilitychange",a),i.addEventListener("change",a)}function zt(e,t,i,n){const r=e.querySelector("#resume-view");Qt(e);const s=e.querySelector("#resume-zoom"),a=e.querySelector(".folder-index"),o=e.querySelector("#folder-cover"),d=t.querySelector(".folder-cover");for(const c of o.querySelectorAll(".patch"))d.append(c.cloneNode(!0));function A(c,g){if(e.classList.toggle("reading",c),s.setAttribute("aria-pressed",String(c)),s.setAttribute("aria-label",c?"查看整页":"放大简历"),r.tabIndex=c?0:-1,c){if(r.focus({preventScroll:!0}),r.scrollTop=0,g){const f=g.getBoundingClientRect();r.scrollTop=f.top-r.getBoundingClientRect().top-Math.max(0,(r.clientHeight-f.height)/2)}}else r.scrollTop=0,document.activeElement===r&&s.focus({preventScroll:!0})}function h(c){A(!1),e.classList.toggle("show-cover",c),a.setAttribute("aria-expanded",String(c)),a.title=c?"打开简历":"查看封面",a.setAttribute("aria-label",a.title),r.inert=c,o.inert=!c}a.onclick=()=>h(o.inert),o.onclick=()=>{h(!1),a.focus({preventScroll:!0})},t.onclick=()=>{if(i(),!r.firstElementChild){const c=Bt(r);$t(e,c.querySelector(".cv-team"))}h(!1),e.showModal()},e.querySelector("#close").onclick=()=>e.close(),e.onclose=n,e.onclick=c=>{if(c.target!==e)return;const g=e.getBoundingClientRect();(c.clientX<g.left||c.clientY<g.top||c.clientX>g.right||c.clientY>g.bottom)&&e.close()},s.onclick=()=>A(!e.classList.contains("reading")),r.onclick=c=>{p||c.target.closest("a")||A(!e.classList.contains("reading"),c.target.closest(".cv-entry,section,.cv-contact,.cv-card"))};let u,p;r.onpointerdown=c=>{p=!1,!(c.pointerType!=="mouse"||c.button!==0||c.target.closest("a")||!e.classList.contains("reading"))&&(r.setPointerCapture(c.pointerId),u={x:c.clientX,y:c.clientY,left:r.scrollLeft,top:r.scrollTop})},r.onpointermove=c=>{if(!u)return;const g=c.clientX-u.x,f=c.clientY-u.y;!p&&Math.hypot(g,f)<4||(p=!0,r.scrollTo(u.left-g,u.top-f))},r.onlostpointercapture=()=>{u=null}}function q(e,t,i='x2="1" y2="1"',n="linearGradient"){const r=t.map(([s,a,o=1])=>`<stop offset="${s}%" stop-color="#${a}" stop-opacity="${o}"/>`);return`<${n} id="_id-${e}" ${i}>${r.join("")}</${n}>`}const _e=(e,t)=>q(e,[[0,t,.92],[36,t,.46],[70,t,.09],[100,t,0]],"","radialGradient"),Zt=`
  ${q("room",[[0,"082122"],[35,"103232"],[64,"103331"],[100,"061c1d"]])}
  ${q("silver",[[0,"fcffff"],[36,"bbfff4"],[57,"58e2d4"],[85,"cafbed"],[100,"9ad9da"]])}
  ${q("rim",[[0,"f0fffe"],[25,"80eade"],[39,"e9fff9"],[53,"18877d"],[72,"4ddfd8"],[89,"dafffe"],[100,"5e9e9b"]])}
  ${q("edge",[[0,"dffff5"],[8,"67c3c3"],[20,"06484b"],[39,"75cbc5"],[58,"177473"],[80,"093636"],[95,"9bffef"],[100,"548c87"]],'x2="1" y2=".15"')}
  ${q("reflection",[[0,"fffffe",0],[20,"f3fff4",.28],[23,"f3fff4",0],[52,"bafff5",0],[79,"bafff5",.19],[80,"bafff5",0],[100,"ecffff",.15]],'x2=".92" y2=".68"')}
  ${_e("aura","1ceacc")}
  ${_e("light","9ffff0")}
  ${_e("depth","011211")}
  <pattern id="_id-dots" patternUnits="userSpaceOnUse" width="5.5" height="5.5">
    <circle cx="2.75" cy="2.75" r=".8" fill="#9affef"/>
  </pattern>
  <filter id="_id-frost" x="-70%" y="-70%" width="240%" height="240%" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="6"/>
  </filter>
  <filter id="_id-haze" x="-70%" y="-70%" width="240%" height="240%" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="2.4"/>
  </filter>
  <g id="_id-mark">
    <circle r="3.7" cx="4" cy="4"/>
    <circle r="3.7" cx="14" cy="18"/>
    <path d="M.3 8.7a5.5 5.5 0 0 0 7.4 0V18a3.7 3.7 0 0 1-7.4 0zM10.3 13.3a5.5 5.5 0 0 1 7.4 0V4a3.7 3.7 0 0 0-7.4 0z"/>
  </g>`;function St(e){return`<path fill="url(#_id-room)" d="M0 0h390v260H0z"/>
    <g transform="rotate(${[-13,17,-28][e]} 195 130)">
      <ellipse cx="190" cy="130" rx="185" ry="139" fill="url(#_id-aura)" opacity=".37"/>
      <ellipse cx="195" cy="195" rx="141" ry="58" fill="url(#_id-depth)"/>
      <ellipse cx="141" cy="62" rx="142" ry="72" fill="url(#_id-light)" opacity=".23"/>
      <ellipse cx="239" cy="191" rx="98" ry="64" fill="url(#_id-aura)" opacity=".23"/>
    </g>
    <path fill="url(#_id-dots)" opacity=".086" d="M0 0h390v260H0z"/>`}const Ut=`
  <defs>
    ${q("pocket",[[0,"b5ffed",.72],[26,"70e2d9",.5],[58,"218985",.55],[76,"0e645f",.8],[100,"042627",.97]],'x2=".11" y2="1"')}
    ${q("card",[[0,"f3ffff"],[18,"d5fff9"],[54,"72d2c3"],[100,"146369"]])}
    <path id="_id-front" d="M0 0Q-1-9 9-9H85Q91-9 96-5L108 4Q113 8 119 8H179Q190 8 189 18L175 81Q174 90 164 90H2Q-7 90-6 79Z"/>
    <clipPath id="_id-mouth"><path d="M-46 -93H210V-10H193L177 30H0L-12 -10H-46Z"/></clipPath>
    <clipPath id="_id-pane"><use href="#_id-front"/></clipPath>
    <g id="_id-paper">
      <rect x="-44" y="0" width="88" height="110" rx="9" fill="#042526" opacity=".68" filter="url(#_id-haze)"/>
      <rect x="-42" y="-3" width="88" height="110" rx="9" fill="url(#_id-card)" stroke="#edfffd" stroke-width="1"/>
      <path d="M-30 34H26M-30 42H8" fill="none" stroke="#399488" stroke-linecap="round" stroke-opacity=".42" stroke-width="3.2"/>
      <rect x="-42" y="-3" width="88" height="110" rx="9" fill="url(#_id-reflection)"/>
    </g>
    <g id="_id-sheets">
      <g transform="translate(26 -47) rotate(-17)">
        <use href="#_id-paper"/>
        <g stroke="#15736d" fill="none">
          <circle cx="-24" cy="14" r="7"/>
          <ellipse cx="-24" cy="14" rx="3.5" ry="7"/>
          <path d="M-31 14h14"/>
        </g>
      </g>
      <g transform="translate(90 -68) rotate(-2)">
        <use href="#_id-paper"/>
        <path d="M-32 15l7-7 7 7-7 7zM-32 20l7 7 7-7" fill="none" stroke="#126565" stroke-width="1.5"/>
      </g>
      <g transform="translate(151 -45) rotate(21)">
        <use href="#_id-paper"/>
        <g fill="#17635b">
          <circle cx="-25" cy="15" r="7"/>
          <circle cx="-25" cy="15" r="3" fill="#b6fff9"/>
        </g>
      </g>
    </g>
  </defs>
  <g transform="translate(120 137) skewY(-15)">
    <ellipse cx="98" cy="99" rx="147" ry="24" fill="url(#_id-aura)" opacity=".27"/>
    <path d="M-14 81L-39-36Q-41-49-29-49H34Q41-49 47-43L58-34H125Q133-34 135-25L164 69Q167 79 157 79H-6Q-13 79-14 81" fill="url(#_id-pocket)" stroke="url(#_id-rim)"/>
    <path d="M-39-39L-14 81L-5 88L0 0Z" fill="url(#_id-edge)" stroke="#83faf4" stroke-opacity=".64" stroke-width=".6"/>
    <use href="#_id-sheets" clip-path="url(#_id-mouth)"/>
    <use href="#_id-front" y="3" fill="url(#_id-edge)" stroke="#64c5b9" stroke-width=".4"/>
    <g clip-path="url(#_id-pane)">
      <use href="#_id-sheets" y="-21" filter="url(#_id-frost)"/>
      <path d="M0-8H190V25Q159 22 126 14L60 23Q33 25 0 26Z" fill="#d9fff3" filter="url(#_id-frost)" opacity=".53"/>
      <use href="#_id-front" fill="url(#_id-pocket)"/>
      <ellipse cx="5" cy="76" rx="140" ry="53" fill="url(#_id-aura)" opacity=".46"/>
      <ellipse cx="156" cy="97" rx="95" ry="19" fill="url(#_id-aura)" opacity=".82"/>
      <use href="#_id-front" fill="url(#_id-reflection)"/>
      <use href="#_id-front" fill="url(#_id-dots)" opacity=".19"/>
    </g>
    <use href="#_id-front" fill="none" stroke="url(#_id-rim)" stroke-width="1.3"/>
    <path d="M2 1Q2-8 10-8H85Q91-8 96-4L108 5Q113 9 119 9H181" fill="none" stroke="#cff8f4" stroke-opacity=".85" stroke-width=".8"/>
    <use href="#_id-mark" transform="translate(12 48) scale(1.21)" fill="#dcfff9"/>
    <path d="M1 3Q2-7 10-7H78" fill="none" stroke="#f2ffff" stroke-width="1.1"/>
  </g>`,Rt=Array.from({length:32},(e,t)=>`M-12 ${82+t*3}C78 ${208-t*3} 126 ${20+t*5} 240 ${110-t*2}`).join(""),Ht=`
  <defs>
    ${q("glass",[[0,"b8fff4"],[19,"46b6aa"],[39,"145856"],[79,"0d3736"],[100,"34d0ba"]])}
    <rect id="_id-pass" width="218" height="137" rx="15"/>
    <clipPath id="_id-badge"><use href="#_id-pass"/></clipPath>
    <g id="_id-person">
      <circle cx="0" cy="-8" r="12.5"/>
      <path d="M-21 16q1-9 12-9H9q11 0 12 9l-1 2a29 29 0 0 1-40 0Z"/>
    </g>
  </defs>
  <g transform="translate(195 130) rotate(16) skewX(-6) translate(-109 -68)">
    <use href="#_id-pass" x="-4" y="6" fill="#085150" stroke="url(#_id-edge)" stroke-width="2"/>
    <use href="#_id-pass" x="-2.6" y="4" fill="url(#_id-edge)" stroke="#dcfffa" stroke-width=".45"/>
    <use href="#_id-pass" x="-1.3" y="2" fill="url(#_id-edge)" stroke="#4bd2c3"/>
    <g clip-path="url(#_id-badge)">
      <use href="#_id-pass" fill="url(#_id-glass)"/>
      <ellipse cx="80" cy="42" rx="113" ry="90" fill="url(#_id-depth)" opacity=".69"/>
      <path d="${Rt}" stroke="#96fff2" stroke-width=".46" fill="none" opacity=".43"/>
      <use href="#_id-pass" fill="url(#_id-dots)" opacity=".12"/>
      <ellipse cx="202" cy="43" rx="62" ry="109" fill="url(#_id-aura)" opacity=".23"/>
      <path d="M-8 18V-5H130L70 13Q21 27-8 18Z" fill="url(#_id-light)" opacity=".35" filter="url(#_id-haze)"/>
      <use href="#_id-pass" fill="url(#_id-reflection)"/>
      <ellipse cx="241" cy="2" rx="135" ry="87" fill="url(#_id-light)" opacity=".69"/>
      <use href="#_id-mark" x="180" y="16" fill="#ccfff7"/>
      <g transform="translate(52 60)">
        <circle r="34" fill="#063534" fill-opacity=".7" stroke="url(#_id-rim)" stroke-width="1.5"/>
        <circle r="37" stroke="#cefff0" stroke-dasharray=".5 2.1" stroke-width="1.5" fill="none"/>
        <use href="#_id-person" y="2" fill="#0d3c3b"/>
        <use href="#_id-person" fill="url(#_id-silver)" stroke="url(#_id-rim)" stroke-width=".8"/>
      </g>
      <path d="M105 53H176M105 68H149" stroke="url(#_id-silver)" stroke-width="6.5" stroke-linecap="round"/>
      <circle cx="107" cy="84" r="2.3" fill="#bde6d9"/>
      <path d="M116 84H168" stroke="#cbfff2" stroke-width="4.4" stroke-dasharray="0 9" stroke-linecap="round"/>
      <ellipse cx="156" cy="139" rx="102" ry="41" fill="url(#_id-aura)" opacity=".56"/>
    </g>
    <use href="#_id-pass" fill="none" stroke="url(#_id-rim)" stroke-width="1.6"/>
    <path d="M18 1.5H70M217 83V119Q217 136 202 136H187" stroke="#d4fff8" stroke-linecap="round" fill="none"/>
  </g>`,Dt=`
  <defs>
    ${q("medal",[[0,"0c3432"],[44,"115953"],[57,"146c64"],[77,"52dfc7"],[86,"dafffa"],[91,"1fb7a6"],[100,"115f60"]],'cx=".47" cy=".48" r=".54"',"radialGradient")}
    ${q("finish",[[0,"eaffff"],[27,"c7fff2"],[46,"a6ecd6"],[61,"f7ffff"],[100,"93ffdf"]])}
    <path id="_id-tick" d="M-33-2l23 24L35-24" stroke-linecap="round" stroke-linejoin="round" stroke-width="15" fill="none"/>
    <ellipse id="_id-orbit" rx="163" ry="38" fill="none"/>
  </defs>
  <g transform="translate(195 130)">
    <g transform="rotate(-23)" stroke="#4df1de">
      <use href="#_id-orbit" stroke-width="6" filter="url(#_id-frost)" opacity=".75"/>
      <use href="#_id-orbit" stroke-width="1.4" opacity=".46"/>
      <use href="#_id-orbit" transform="scale(1.03 1.2)" stroke-dasharray="1 4" opacity=".8"/>
    </g>
    <g transform="rotate(-13) scale(.94 1)">
      <circle r="91" stroke="#66f6ec" stroke-width="10" fill="none" filter="url(#_id-frost)" opacity=".41"/>
      <circle r="86" cx="5" cy="4" fill="url(#_id-edge)" stroke="url(#_id-rim)"/>
      <circle r="86" cx="2" cy="2" fill="url(#_id-edge)" stroke="#042424"/>
      <circle r="85" fill="url(#_id-medal)" stroke="url(#_id-rim)"/>
      <circle r="80" fill="url(#_id-reflection)" stroke="url(#_id-rim)" stroke-width="3"/>
      <circle r="74" stroke="#b7fff2" opacity=".4" stroke-width="1.7" fill="none"/>
      <circle r="64" fill="#0a4f4b" stroke="url(#_id-rim)" stroke-width=".85"/>
      <circle r="64" fill="url(#_id-dots)" opacity=".16"/>
      <circle r="59" fill="none" stroke="#6ff8eb" stroke-dasharray=".6 3.6" stroke-width="2" opacity=".8"/>
      <ellipse cx="5" cy="-29" rx="73" ry="41" fill="url(#_id-light)" opacity=".4"/>
      <g transform="rotate(13)">
        <use href="#_id-tick" x="1" y="7" stroke="#001814" filter="url(#_id-haze)"/>
        <use href="#_id-tick" stroke="#84fdea" filter="url(#_id-frost)"/>
        <use href="#_id-tick" y="4" stroke="#138973"/>
        <use href="#_id-tick" y="2" stroke="url(#_id-rim)"/>
        <use href="#_id-tick" stroke="url(#_id-finish)"/>
      </g>
      <circle r="85" fill="url(#_id-reflection)" opacity=".57"/>
      <path d="M-82-18A84 84 0 0 1 12-83" stroke="#f6ffff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="rotate(-23)">
      <path d="M-162 4C-145 48 132 50 162 5" fill="none" stroke="#40ffe9" stroke-width="6" filter="url(#_id-frost)"/>
      <path d="M-163 0C-163 51 163 51 163 0" fill="none" stroke="url(#_id-rim)" stroke-width="1.4"/>
      <g transform="translate(118 26)">
        <circle r="16" fill="url(#_id-light)"/>
        <circle r="3.5" fill="white"/>
      </g>
    </g>
  </g>`;function Pt(e){const t=[Ut,Ht,Dt][e];return`<svg class="zk-engraving" xmlns="http://www.w3.org/2000/svg" width="390" height="260"
    viewBox="0 0 390 260" aria-hidden="true" focusable="false" style="display:block;width:100%;height:auto">
    <defs>${Zt}</defs>${St(e)}${t}
  </svg>`.replaceAll("_id-",`zk-engraving-${e}-`)}function Tt(e){const t="zk-person-"+e,i=e?"M10 151Q14 131 45 120L57 102L57 87Q37 65 46 38Q51 18 80 20Q111 21 114 51L113 66L122 79Q123 82 114 83L114 89L110 90L112 94L108 97L108 103Q108 110 98 109L88 108L88 120Q116 132 124 156H10Z":"M15 152Q25 131 52 122L60 102L55 87Q44 59 55 41Q73 17 99 35Q114 43 111 64L118 76Q120 79 112 80L111 85L107 86L110 89L107 93L106 99Q105 106 94 104L85 102L84 118Q121 133 123 152Z";return`<svg class="zk-portrait" viewBox="0 0 150 150" aria-hidden="true">
    <defs>
      <linearGradient id="${t}-bg" x1="0" y1="1" x2=".9" y2="0"><stop stop-color="#114440"/><stop offset="1" stop-color="#98e8d8"/></linearGradient>
      <linearGradient id="${t}-profile" x1=".1" y1=".7" x2=".87" y2=".2"><stop stop-color="#082424"/><stop offset=".54" stop-color="#145552"/><stop offset="1" stop-color="#d8fff1"/></linearGradient>
      <pattern id="${t}-dots" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".85" fill="#082929"/></pattern>
    </defs>
    <rect width="150" height="150" fill="url(#${t}-bg)"/>
    <circle cx="77" cy="72" r="59" stroke="#e1fff79c" stroke-width=".7" fill="none"/>
    <g ${e?'transform="translate(150 0) scale(-1 1)"':""}>
      <path d="${i}" fill="url(#${t}-profile)"/>
      <path d="${i}" fill="url(#${t}-dots)" opacity=".62"/>
      <g fill="#072628">
      ${e?`<path d="M53 92Q32 65 40 34L45 37Q44 22 66 15L87 11L82 16Q109 14 116 29L121 25Q130 44 109 48Q98 48 95 44L90 60L85 70Q76 58 74 74L76 83Q65 82 53 92"/>
        <path d="M18 155L3 145Q18 122 42 118L52 104L94 118L104 125Q124 129 136 155" />
        <path d="M82 67L100 62L118 62L116 75Q108 79 102 74L99 64" fill="none" stroke="#002426" stroke-width="2"/>`:`<path d="M51 117Q39 100 42 79C26 51 47 19 78 20Q110 20 111 49L98 41Q96 54 81 63Q74 56 73 69Q73 80 78 82Q74 101 85 113Q69 120 51 117"/>
        <circle cx="41" cy="65" r="18"/>
        <path d="M13 153Q21 135 47 123L54 110L85 130L85 119L101 130Q119 134 130 151"/>
        <circle cx="79" cy="80" r="2.5" fill="#85efdb"/>`}
      </g>
      <path d="M0 108Q42 76 90 148L92 158H0Z" fill="url(#${t}-dots)" opacity=".45"/>
      <path d="M0 139L72 154H0Z" fill="#13403f"/>
    </g>
  </svg>`}const Yt=""+new URL("home-old-C7EQG_Ir.webp",import.meta.url).href,Ft=""+new URL("home-new-BtE8jwV6.webp",import.meta.url).href,Jt={home:Yt,halo:Ft},ue=(e,t)=>`<div class="zk-running"><span>zkMe</span><span>（ ${e} ）</span><span>${t}</span></div>`,Ot=`<header class="zk-cover">
  <div class="zk-wrap">
    <div class="zk-mast">
      <img data-src="logo" width="80" height="29" alt="zkMe">
      <span>数字身份验证平台</span><span>官网视觉改版</span>
    </div>
    <div class="zk-lead">
      <div>
        <h1>一张凭证，<br><em>能证明什么？</em></h1>
        <p>企业用 zkMe 核验身份、资产和授权。我重做了官网的导航和视觉，让产品经理能按业务找方案，工程师能按名称查凭证。</p>
      </div>
      <figure class="zk-cover-art">
        <picture class="zk-hero">
          <source media="(max-width: 690px)" data-src="mobile" width="600" height="1296">
          <img data-src="wide" width="1600" height="900" fetchpriority="high" alt="官网首屏。墨绿底上的光环围绕可复用身份凭证 zkKYC。">
        </picture>
        <div class="zk-base" aria-hidden="true"></div>
        <figcaption>官网实录截帧　/　个人身份凭证 zkKYC</figcaption>
      </figure>
    </div>
  </div>
</header>`,jt=[["按行业找方案","让业务团队从熟悉的场景出发"],["按名称查凭证","让工程师直接找到要查的条件"],["读懂验证结果","区分提交的资料和对方看到的结论"]],qt=[["钱包产品经理","只知道业务场景","我们要让 AI 替人续费，该用哪张凭证？","评审前，团队还没定技术路线。我让他从行业方案找到凭证名称，带着名字去问工程师。"],["接入工程师","已拿到凭证名","拿到 zkKYA，怎么确认 AI 代表谁、能买什么？","他已经知道要找什么。我把凭证目录提到顶栏，让他跳过选型问答，直接查看授权条件。"]],Gt=`<div class="zk-scope">
  <div class="zk-kicker">项目范围　/　信息架构与视觉设计</div>
  <h2>还不知道凭证名，<br>怎么选对方案？</h2>
  <p>我从接入团队的角度重看旧官网。立项时，团队只说得出要解决的业务问题。到了技术评审，问题变成了某张凭证到底能验证什么。旧版却让两个阶段的人都从「产品」里找答案。</p>
</div>
<div class="zk-plates">
  ${jt.map(([e,t],i)=>`<figure>
    <figcaption><span>0${i+1}</span><h3>${e}</h3><p>${t}</p></figcaption>
    ${Pt(i)}
  </figure>`).join("")}
</div>
<div class="zk-visitors">
  <div class="zk-viewpoint">
    <div class="zk-kicker">用户画像　/　场景推演</div>
    <h2>同一笔续费，<br>两个人在找什么？</h2>
    <p>假设一家钱包要支持 AI 代付。用户只同意给原来的订阅续费，结账时却多了一个加购项。产品经理和工程师打开官网时，手里的线索并不相同。</p>
  </div>
  <div class="zk-people">
    ${qt.map(([e,t,i,n],r)=>`<figure>
      ${Tt(r)}
      <figcaption><small>${e}　/　${t}</small>
        <h3>${i}</h3><p>${n}</p>
      </figcaption>
    </figure>`).join("")}
  </div>
</div>`,Kt=`<div class="zk-opening">
  <header class="zk-pair">
    <div><div class="zk-kicker">改版前后　/　首页导航 · 设计稿</div>
      <h2>顶栏给两条路，<br>首页保留产品总览</h2></div>
    <p>旧版已有智能体方案，只是要先找到「产品」。我把「解决方案」和「凭证」并列放进顶栏。多占一个位置，换来两种找法，产品总览则留在首页正文。</p>
  </header>
  <div class="zk-before-after">
    <figure>
      <img data-src="home" width="1920" height="960" alt="旧版首页完整首屏，顶栏为产品、资源和关于我们，下方是身份徽章。">
      <figcaption><small>旧版顶栏　/　一个选型入口</small><h3 lang="en">Products</h3>
        <p>先进入产品分类，再找对应行业或凭证。</p></figcaption>
    </figure>
    <figure>
      <img data-src="halo" width="1920" height="960" alt="新版首页完整首屏，顶栏并列呈现凭证与解决方案，光环围绕标题。">
      <figcaption><small>新版顶栏　/　两个选型入口</small><h3 lang="en">Credentials <span>·</span> Solutions</h3>
        <p>工程师直接查凭证，产品经理按业务找解决方案。</p></figcaption>
    </figure>
  </div>
  <p class="zk-note">两张设计稿都停在菜单收起时。下方的官网实录保留了这两个入口，首屏文案和菜单中的部分名称与定稿有差异。</p>
</div>
<div class="zk-workflow">
  <div class="zk-kicker">选型工作流　/　从业务评审到技术核对</div>
  <h2>两条路，用同一个名字交接</h2>
  <div class="zk-rails">
    <div><h3>产品经理</h3><ol><li>想做 AI 代付</li><li>查看行业方案</li><li>找到 <b>zkKYA</b></li></ol></div>
    <div><h3>工程师</h3><ol><li>拿到 <b>zkKYA</b></li><li>直查凭证目录</li><li>核对身份与授权</li></ol></div>
  </div>
  <p>产品经理带走一个名字就够了。我让行业标签和凭证目录都写 <strong>zkKYA</strong>，工程师接手后能直接核对它的用途，省去一轮选型问答。</p>
</div>`,Vt=`<div class="zk-family zk-paper">
  <div class="zk-wrap">
    <div class="zk-family-lead">
      <div class="zk-kicker">凭证目录　/　智能体凭证 zkKYA</div>
      <h2>验证了身份，<br>还得查授权</h2>
      <p>如果问答一次列出五个缩写，第一次来的人得先读懂整份目录。我让问答停在凭证类别，把五个子项留在目录里。续费这个例子，先看其中两项。</p>
    </div>
    <div class="zk-family-map">
      <div class="zk-folder-art" aria-hidden="true">
        <i>APC</i><i>APF</i><b>zkKYA</b>
      </div>
      <div class="zk-key-list">
        <div><b>APC</b><h3>谁委托了这个 AI？</h3><p>先确认委托人。知道 AI 代表哪位用户，仍然无法判断它能买什么。</p></div>
        <div><b>APF</b><h3>它获准做什么？</h3><p>再核对允许执行的操作。这次用户只同意续费，加购需要独立判断。</p></div>
      </div>
    </div>
  </div>
</div>`,Wt=""+new URL("live-wide-B1v5MxvH.webp",import.meta.url).href,Nt=""+new URL("live-mobile-27zNBN9u.webp",import.meta.url).href,Xt=""+new URL("desk-CfD4cITw.webp",import.meta.url).href,ei=""+new URL("motion-menu-PF0vJVyS.webp",import.meta.url).href,ti=""+new URL("motion-folders-CcCTvTzc.webp",import.meta.url).href,ii=""+new URL("motion-markets-kZArXIEl.webp",import.meta.url).href,ri=""+new URL("motion-picker-jfDlkJ_M.webp",import.meta.url).href,si=""+new URL("frame-picker-74-Jwsao19W.webp",import.meta.url).href,ni=""+new URL("frame-signal-54-BDeSZGS-.webp",import.meta.url).href,ai=""+new URL("frame-signal-114-D0Jg_b0W.webp",import.meta.url).href,oi=""+new URL("frame-signal-174-CrnbQVwf.webp",import.meta.url).href,li=""+new URL("frame-why-12-DCdiUxzb.webp",import.meta.url).href,ci=""+new URL("frame-why-100--bPvAfP_.webp",import.meta.url).href,di=""+new URL("wallet-MFd70bsT.webp",import.meta.url).href,hi=""+new URL("wallet-portrait-B1mrPtmo.webp",import.meta.url).href,Ai={wide:Wt,mobile:Nt,desk:Xt,menu:ei,folders:ti,markets:ii,question:ri,selection:si,agent:ni,assets:ai,age:oi,separate:li,reuse:ci,wallet:di,walletPortrait:hi},pi=`<figure class="zk-monitor">
  <div class="zk-device">
    <img data-src="desk" width="2400" height="1800" alt="" decoding="async">
    <div class="zk-home">
      <img data-src="menu" alt="显示器上的官网凭证菜单。紫色高亮的 zkKYA 下方说明智能体身份和授权。">
    </div>
  </div>
  <figcaption class="zk-wrap">
    <div class="zk-kicker">新版官网　/　凭证菜单截帧</div>
    <h2>把用途写在缩写旁边</h2>
    <p>我在紫色的 zkKYA 名称下加了一行<strong>「AI 智能体的身份与授权凭证」</strong>。工程师展开菜单，就能核对产品经理说的两件事，AI 代表谁，又能做什么。</p>
  </figcaption>
</figure>`,fi=`<div class="zk-discovery">
  <header>
    <div class="zk-kicker">首页分类　/　官网截帧</div>
    <h2>只知道业务需求，<br>也能找到入口</h2>
    <p>产品经理从首页往下看，会遇到产品、凭证和解决方案三个文件夹。我让标签露在外面，他看到「AI 经济」，就知道该从哪一组开始。</p>
  </header>
  <img class="zk-folders" data-src="folders" width="1360" height="640" alt="官网的产品、凭证和解决方案文件夹。第三只露出 AI 经济等行业标签。">
</div>
<div class="zk-industry">
  <div class="zk-pair">
    <div><div class="zk-kicker">按行业找　/　官网截帧</div>
      <h2>行业给出线索，<br>凭证名用来交接</h2></div>
    <p>我把凭证名放在行业说明下方。中间的 AI 经济只对应一类凭证，产品经理可以直接带着名字去评审。左边的开放金融却有三类，还得知道团队要验证什么。</p>
  </div>
  <figure>
    <img class="zk-markets" data-src="markets" width="1680" height="400" alt="五张行业卡片，开放金融列出三个凭证标签，AI 经济高亮并给出 zkKYA。">
    <figcaption class="zk-industry-key">
      <div><span>开放金融</span><b>zkKYC　zkKYB　KYT</b></div>
      <div><span>AI 经济</span><b>zkKYA</b></div>
    </figcaption>
  </figure>
</div>
<div class="zk-select">
  <div class="zk-wrap">
    <header>
      <div class="zk-kicker">按条件选　/　官网问答截帧</div>
      <h2>还有多个选项时，<br>再问三个问题</h2>
      <p>我在凭证页上方放了三道选答题，下面保留完整目录。以 AI 代付为例，即使没看过行业方案，回答这三题也能找到 zkKYA。</p>
      <ol class="zk-picks">
        <li>验证谁<strong>AI 智能体</strong></li>
        <li>核对什么<strong>授权范围与意图</strong></li>
        <li>部署在哪<strong>EVM 兼容链</strong></li>
      </ol>
    </header>
    <div class="zk-picker-frames">
      <figure><figcaption>起点　/　先说明核验对象</figcaption>
        <img data-src="question" width="1200" height="360" alt="问答第一题，候选项包括智能体、个人、财务状况、企业和链上交易。"></figure>
      <figure><figcaption>推荐结果　/　智能体凭证 zkKYA</figcaption>
        <img data-src="selection" width="1200" height="360" alt="推荐结果为 zkKYA，给出用途与重新选择的入口。"></figure>
    </div>
  </div>
</div>`,gi=[["agent","智能体授权","智能体编号尾号 7F2A","授权范围有效","我把「授权范围」写在「有效」前，明确这次核验的对象。钱包还要逐项核对订单里的商品和金额。"],["assets","资产证明","余额 84,200 美元","余额超过 5 万美元","平台只需判断余额是否达标。我把实际金额留在输入行，结果只显示是否超过门槛。"],["age","年龄验证","出生日期 1990-04-12","已满 18 岁","核验方只关心用户是否成年。它能从结果里得到答案，却看不到用户的出生日期。"]],ui=`<div class="zk-wrap zk-verdict">
  <header class="zk-pair">
    <div><div class="zk-kicker">官网验证示例　/　完整截帧</div>
      <h2>「授权有效」<br>就能一起扣款吗？</h2></div>
    <p>如果只给一个绿色对勾，很容易把「授权范围有效」读成「这笔钱可以扣」。我把输入、核验过程和结论固定在中间三行。换一个场景，沿着同一列就能看清对方最终知道什么。</p>
  </header>
  <div class="zk-proofs">
    ${gi.map(([e,t,i,n,r])=>`<figure>
      <img data-src="${e}" width="1400" height="448" alt="${t}示例。中间依次是输入、核验过程和结论。">
      <figcaption><small>${t}　/　${i}</small><h3>${n}</h3><p>${r}</p></figcaption>
    </figure>`).join("")}
  </div>
</div>
<aside class="zk-boundary">
  <div class="zk-wrap">
    <div class="zk-kicker">回到钱包的续费场景　/　授权判断推演</div>
    <h2>同一个 AI，<br>两项不同的请求</h2>
    <dl>
      <div><dt>原订阅续费</dt><dd>在约定范围内</dd></div>
      <div><dt>额外加购</dt><dd>需要另行同意</dd></div>
    </dl>
    <p>官网能解释凭证验证了什么。钱包仍要核对订单，不能把续费授权沿用到加购上。</p>
  </div>
</aside>
<div class="zk-reuse zk-wrap">
  <header>
    <div class="zk-kicker">凭证复用　/　官网动效分镜</div>
    <h2>换个平台，<br>还要重新验证吗？</h2>
    <p>我让同一张「可复用性」卡片从暗处移到亮处，只换说明，保留标题。读者跟着第三行看，就能比较两种做法。</p>
  </header>
  <div class="zk-states">
    <figure>
      <img data-src="separate" width="1360" height="756" alt="第三行的可复用性卡片在左侧，说明各平台分别核验。">
      <figcaption><small>越过分界线前</small><h3>每个平台各验一次</h3></figcaption>
    </figure>
    <figure>
      <img data-src="reuse" width="1360" height="756" alt="第三行的可复用性卡片移到右侧，说明凭证能在支持它的平台复用。">
      <figcaption><small>越过分界线后</small><h3>支持同一凭证的平台可以复用</h3></figcaption>
    </figure>
  </div>
</div>
<figure class="zk-wallet">
  <picture class="zk-device">
    <source media="(max-width: 760px)" data-src="walletPortrait" width="1851" height="3072">
    <img data-src="wallet" width="2688" height="1536" decoding="async" alt="薄荷青背景下，黑色台座上的笔记本展示 zkMe 的身份钱包。">
  </picture>
  <figcaption>
    <div class="zk-kicker">个人端　/　官网设计稿</div>
    <h3>凭证由谁保管？</h3>
    <p>企业关心能验证什么，个人关心资料交给谁。我把保存、管理与控制写在下载入口上方，介绍 zkMe 自己的身份钱包。</p>
  </figcaption>
</figure>`,vi=""+new URL("direction-globe-CXApM-Tp.webp",import.meta.url).href,mi=""+new URL("direction-hands-B0-OMVMV.webp",import.meta.url).href,bi=""+new URL("phone-new-BWuFN8Rx.webp",import.meta.url).href,wi=""+new URL("board-home-new-CeIZALJG.webp",import.meta.url).href,ki=""+new URL("board-credentials-DUTUBdZE.webp",import.meta.url).href,Mi=""+new URL("board-solutions-DRXpdqpM.webp",import.meta.url).href,yi=""+new URL("signature-C-LSjgE1.webp",import.meta.url).href,_i={globe:vi,hands:mi,phone:bi,homepage:wi,credentials:ki,solutions:Mi,signature:yi},Ci=[["globe","点阵星球","青色点阵勾出地球轮廓，强调跨平台复用。"],["halo","墨绿光环","墨绿点阵背景上的光环围绕可验证的信任这一主题。"],["hands","人机交接","黑色背景下，机械手和人手伸向发光的 zkMe 标志，强调委托关系。"]],Li=[["zkKYA","智能体","#9784ff"],["zkKYC","个人","#8fe3e6"],["zkOBS","开放银行","#bbef61"],["zkKYB","企业","#70baff"],["KYT","交易","#eaf160"]],Ce=[["homepage","首页",1920,10282,"从光环、三组入口和行业选型，到验证、钱包和页尾的三种去向。"],["solutions","解决方案",1922,4725,"开放金融的行业难题、应用案例、三组相关凭证与接入入口。"],["credentials","凭证目录",1922,4823,"从页首选型问答到凭证系列与子项，最后给出文档和销售入口。"]],Le=([e,t,i,n,r])=>`<figure class="zk-page">
  <figcaption>${t}</figcaption>
  <img data-src="${e}" width="${i}" height="${n}" alt="${t}完整设计稿。${r}">
</figure>`,Bi=`<div class="zk-directions">
  <header class="zk-brand-brief zk-wrap">
    <div class="zk-kicker">品牌视觉　/　首屏探索</div>
    <h2>从一枚身份徽章<br>到一道光环</h2>
    <p>旧版的头像徽章很像一张个人证件。要让企业和智能体也能成为主角，我保留了薄荷青和点阵，把具象的头像换成环绕标题的光。换一句主张，画面仍然成立。</p>
  </header>
  <div class="zk-trio">
    ${Ci.map(([e,t,i])=>`<figure${e==="halo"?' class="zk-picked"':""}>
      <img data-src="${e}" alt="${i}">
      <figcaption><h3>${t}</h3><span>${e==="halo"?"设计定稿":"作品集补作"}</span></figcaption>
    </figure>`).join("")}
  </div>
  <p class="zk-note zk-wrap">我在复盘时补画了点阵星球和人机交接。星球适合讲跨平台，双手适合讲委托关系，光环则给不同业务留出了同一块标题空间。</p>
</div>
<div class="zk-identity">
  <div class="zk-wrap">
    <div class="zk-responsive">
      <div>
        <div class="zk-kicker">跨端排版　/　移动端设计稿</div>
        <h2>屏幕变窄，<br>先给标题腾位置</h2>
        <p>桌面端的光沿水平方向展开。手机上的标题要排成三行，我把光环拉高，亮边留在两侧，让文字落在中间的暗部。</p>
        <div class="zk-light-study" aria-hidden="true"><div></div><div></div></div>
      </div>
      <div class="zk-phone"><img data-src="phone" width="375" height="812" alt="移动端首屏完整设计稿。导航收为菜单，三行标题落在纵向光环里，两个操作入口并列。"></div>
    </div>
    <div class="zk-spectrum">
      <div class="zk-pair">
        <div><div class="zk-kicker">目录识别　/　官网实录截帧</div>
          <h2>从菜单到目录，<br>让颜色跟着名称走</h2></div>
        <p>展开菜单，紫色图标指向智能体凭证。翻到目录，同样的颜色又出现在文件夹上。我让颜色帮助扫读，保留名称和用途供人确认。到了验证示例，颜色随场景变化，就不能靠它辨认凭证了。</p>
      </div>
      <div class="zk-palette">
        <ul>${Li.map(([e,t,i])=>`<li><i style="background:${i}"></i><b>${e}</b><span>${t}</span></li>`).join("")}</ul>
        <img data-src="menu" alt="官网的凭证菜单。紫色的 zkKYA、青色的 zkKYC、黄绿色的 zkOBS、蓝色的 zkKYB 和黄色的 KYT。">
      </div>
      <p class="zk-note">复盘时仍能看到一处命名不一致。顶栏已经写着「凭证」，展开后的小标题却沿用了「产品」。两个入口分开后，菜单和目录里的名称也要一起维护。</p>
    </div>
  </div>
</div>
<div class="zk-collection">
  <div class="zk-wrap">
    <header class="zk-pair">
      <div><div class="zk-kicker">官网全貌　/　完整设计稿</div>
        <h2>首页让人记住品牌，<br>内页让人做选择</h2></div>
      <p>首页用深底和光环突出一句主张。内页一打开就要选行业、答问题，我把首屏换成浅底深字，把图形退到文字背后。往下读到密集的案例和目录，再用深色衬出每一组内容。</p>
    </header>
    <div class="zk-spread">
      <div class="zk-index-page">${Le(Ce[0])}</div>
      <div class="zk-reading">
        <div><h3>按业务找</h3><p>这张画板选中的是开放金融。页面先解释行业难题，再给出使用案例，对应三类凭证。</p></div>
        <div><h3>按名称查</h3><p>目录第一组是紫色的 zkKYA。左边介绍用途，右边第一行就能核对 APC 和 APF。</p></div>
        <div><h3>接下来找谁</h3><p>凭证页末尾把技术文档和销售咨询并列。工程师可以查接入方式，评估中的团队可以继续沟通。</p></div>
      </div>
      <div class="zk-pages">${Le(Ce[1])}${Le(Ce[2])}</div>
    </div>
  </div>
</div>`,Qi=`<footer class="zk-finale" aria-label="zkMe">
  <div class="zk-wrap zk-conclusion">
    <div>
      <div class="zk-kicker">设计回顾　/　从选型到接入</div>
      <h3>一张凭证，<br>能证明什么？</h3>
    </div>
    <div>
      <p>产品经理可以带着业务问题找到 zkKYA，工程师能接着查委托人和授权范围。回到开头那笔订单，<strong>续费在约定内，加购要另征同意。</strong></p>
      <p>旧版首页用一个「联系我们」收尾。我把开头按需求分路的做法延续到最后一屏，让企业创建账户、开发者读文档、个人下载身份钱包。</p>
    </div>
  </div>
  <div class="zk-signature"><img data-src="signature" alt="zkMe" width="2400" height="800" decoding="async"></div>
</footer>`,Ei=""+new URL("logo-D60Onj7q.svg",import.meta.url).href,Ii={logo:Ei,...Jt,...Ai,..._i};function xi(e){e.classList.add("zk-case"),e.lang="zh-CN",e.setAttribute("aria-label","zkMe 身份验证平台官网视觉改版"),e.innerHTML=`<article class="zk-book">
    ${Ot}
    <section class="zk-section zk-brief zk-paper">
      <div class="zk-wrap">
        ${ue("01","改版思路")}
        ${Gt}
        ${Kt}
      </div>
    </section>
    <section class="zk-section zk-choice">
      ${pi}
      <div class="zk-wrap">
        ${ue("02","官网选型")}
        ${fi}
      </div>
      ${Vt}
    </section>
    <section class="zk-section zk-verification">
      <div class="zk-wrap">${ue("03","验证与复用")}</div>
      ${ui}
    </section>
    <section class="zk-section zk-visual zk-paper">
      <div class="zk-wrap">${ue("04","品牌与页面设计")}</div>
      ${Bi}
    </section>
    ${Qi}
  </article>`;for(const t of e.querySelectorAll("[data-src]")){const i=Ii[t.dataset.src];t.tagName==="SOURCE"?t.srcset=i:t.src=i,delete t.dataset.src}return()=>{e.removeAttribute("aria-label"),e.removeAttribute("lang"),e.classList.remove("zk-case"),e.replaceChildren()}}const $i=""+new URL("ai-chat-N6lzSOBC.webp",import.meta.url).href,zi=""+new URL("ai-compare-BTgFT6S0.webp",import.meta.url).href,Zi=""+new URL("ai-reprice-D-EW69ek.webp",import.meta.url).href,Si=""+new URL("ai-resume-CobBzh9z.webp",import.meta.url).href,Ui=""+new URL("ai-return-C62rQGS1.webp",import.meta.url).href,Ri=""+new URL("ai-sidebar-S_As43ZE.webp",import.meta.url).href,Hi=""+new URL("ai-simulation-CcUOEpIL.webp",import.meta.url).href,Di=""+new URL("ai-start-CSi1Vj7F.webp",import.meta.url).href,Pi=""+new URL("ai-steps-Du0fsnU5.webp",import.meta.url).href,Ti=""+new URL("ai-update-CMmfXAB5.webp",import.meta.url).href,Yi=""+new URL("ai-updated-alert-Ct4VZ4h0.webp",import.meta.url).href,Fi=""+new URL("ai-updated-confirm-tlBAh-Ql.webp",import.meta.url).href,Ji=""+new URL("book-BKNu1_nQ.webp",import.meta.url).href,Oi=""+new URL("brand-print-B6gj-6uy.webp",import.meta.url).href,ji=""+new URL("buttons-BRjw758K.webp",import.meta.url).href,qi=""+new URL("columns---vQ9eze.webp",import.meta.url).href,Gi=""+new URL("decision-CjS4wwns.webp",import.meta.url).href,Ki=""+new URL("earlier-confirm-Dv85QSWT.webp",import.meta.url).href,Vi=""+new URL("estimate-wait-CYCDpIS0.webp",import.meta.url).href,Wi=""+new URL("event-chat-CUYtEEk5.webp",import.meta.url).href,Ni=""+new URL("event-story-BRr4vAls.webp",import.meta.url).href,Xi=""+new URL("events-Dtg96vu9.webp",import.meta.url).href,er=""+new URL("face-kvW4XJJn.webp",import.meta.url).href,tr=""+new URL("families-Bv-Al6BR.webp",import.meta.url).href,ir=""+new URL("forms-DwSz19Uv.webp",import.meta.url).href,rr=""+new URL("grid-applied-qiutzRlB.webp",import.meta.url).href,sr=""+new URL("grid-draft-65CpFiYF.webp",import.meta.url).href,nr=""+new URL("grid-explain-DePaWp9m.webp",import.meta.url).href,ar=""+new URL("holdings-Nz06l_C5.webp",import.meta.url).href,or=""+new URL("home-pixel-BcIqDaSs.webp",import.meta.url).href,lr=""+new URL("icons-D5EC1YLH.webp",import.meta.url).href,cr=""+new URL("intent-DgxG1KBp.webp",import.meta.url).href,dr=""+new URL("leverage-select-DKtw-jbP.webp",import.meta.url).href,hr=""+new URL("leverage-ten-DzxRmf_J.webp",import.meta.url).href,Ar=""+new URL("nav-D4759YC2.webp",import.meta.url).href,pr=""+new URL("notifications-hZP4wc36.webp",import.meta.url).href,fr=""+new URL("object-direction-B_LMRA4d.webp",import.meta.url).href,gr=""+new URL("object-leverage-CE_toexq.webp",import.meta.url).href,ur=""+new URL("object-lookup-C7iQ2uJ7.webp",import.meta.url).href,vr=""+new URL("object-pending-DSmJfl09.webp",import.meta.url).href,mr=""+new URL("overview-00YKuW2C.webp",import.meta.url).href,br=""+new URL("peer-bn-grid-DZgk7Vy1.webp",import.meta.url).href,wr=""+new URL("peer-ok-grid-C2vVvKDT.webp",import.meta.url).href,kr=""+new URL("preflight-D1OotKLC.webp",import.meta.url).href,Mr=""+new URL("profit-day-C85TSAMB.webp",import.meta.url).href,yr=""+new URL("profit-night-BAJ5M9Zh.webp",import.meta.url).href,_r=""+new URL("protection-Bpd7DgYR.webp",import.meta.url).href,Cr=""+new URL("rejected-BjLIVzF_.webp",import.meta.url).href,Lr=""+new URL("shock-AgxU4vPd.webp",import.meta.url).href,Br=""+new URL("simple-review-CqNw6DD4.webp",import.meta.url).href,Qr=""+new URL("simple-wait-rom_Pg-5.webp",import.meta.url).href,Er=""+new URL("spread-BvDapR0q.webp",import.meta.url).href,Ir=""+new URL("submitted-BNu5HHKn.webp",import.meta.url).href,xr=""+new URL("submitting-DoP3oScw.webp",import.meta.url).href,$r=""+new URL("traders-CohOVsC3.webp",import.meta.url).href;function Me(e,t){return`<div class="it-running"><span>Intention</span><span>（ ${e} ）</span><span>${t}</span></div>`}function zr(e){return`<svg class="it-plate" aria-hidden="true" viewBox="0 0 375 255" fill="none" stroke="currentColor" stroke-width="1.7" stroke-dasharray=".3 4.4" stroke-linecap="round">${Array.from({length:54},(i,n)=>{const r=n/53,s=r*Math.PI*2,a=d=>Math.round(d);if(e===1){const d=a(188+108*Math.cos(s)),A=a(128+60*Math.sin(s));return`<ellipse cx="${d}" cy="${A}" rx="59" ry="38" transform="rotate(${a(360*r+42)} ${d} ${A})"/>`}return`<path d="${[`M-20 ${a(126+r*158)} C80 ${a(-230+r*740)} 196 ${a(500-r*674)} 394 ${a(52+128*r)}`,null,`M${a(187+58*r)} ${a(8+r*168)} l145 62 -193 75 -141 -58 Z`][e]}" opacity="${(.46+.52*Math.sin(r*Math.PI)).toFixed(2)}"/>`}).join("")}</svg>`}function he(e,t,i,n,r){return`<div class="it-full-board">
    <img src="${e(t)}" width="${i}" height="${n}" alt="${r}">
  </div>`}function L(e,t,i){return`<div class="it-phone">
    <img src="${e("face")}" width="860" height="1789" alt="">
    <div class="it-display"><img width="375" height="812" src="${e(t)}" alt="${i}"></div>
  </div>`}const Zr=[["币安","网页端 · BNBUSDT","peer-bn-grid",1600,618,"按运行周期选方案","右侧第一项适合短中期震荡，建议运行 7 至 30 天，分成 33 格。","复制后填写投入金额","选「复制」后，最右侧的创建面板才出现投入金额和杠杆。"],["OKX","移动端 · BTCUSDT","peer-ok-grid",4411,2764,"按交易方向选方案","中间一屏按做多、做空展示回测和网格参数。做多方案分成 31 格。","选用后填写投入金额","选「使用」后，右侧弹出投资额面板，用户在这里核对杠杆、填写金额。"]];function Sr(e){return`<section class="it-paper it-competition"><div class="it-wrap">
    <div class="it-grid-study">
      <div class="it-intro">
        <div><div class="it-kicker">竞品对照　/　AI 推荐合约网格</div>
          <h2>选网格时，<br>能同时核对投入吗？</h2></div>
        <p>预算已经定好，用户想让 AI 推荐挂单区间和格数。我把三款产品从推荐到创建的过程排在一起，看保证金和杠杆最早出现在哪一步。</p>
      </div>
      <div class="it-peers">
        ${Zr.map(([t,i,n,r,s,a,o,d,A])=>`<figure class="it-peer">
          <figcaption>
            <div class="it-peer-name"><strong>${t}</strong><span>${i}</span></div>
            <div><small>AI 推荐</small><h3>${a}</h3><p>${o}</p></div>
            <div><small>核对投入</small><h3>${d}</h3><p>${A}</p></div>
          </figcaption>
          <div class="it-peer-plate">${he(e,n,r,s,t+" 官方教程。"+a+"，"+d+"。")}</div>
        </figure>`).join("")}
      </div>
      <small class="it-source-note">币安与 OKX 的画面均出自官方教程。三个示例的交易对和平台不同，只比较从 AI 推荐到创建网格前的操作顺序。</small>
      </div></div>
    <div class="it-grid-reason"><div class="it-wrap">
        <div class="it-intro">
          <div><div class="it-kicker">Intention　/　移动端设计 · BTC-USDC</div>
            <h3>选方案的同时，<br>核对保证金和杠杆</h3></div>
          <p>先选策略，方便横向比较。但对已经定好预算的人，选方案时就得知道要投入多少。我让 AI 直接预填表单。一次只能细看一套参数，所以我保留了撤销和追问。</p>
        </div>
        <div class="it-grid-flow">
          <div><span>币安</span><span>选运行周期</span><span>复制策略</span><strong>填写投入</strong></div>
          <div><span>OKX</span><span>选交易方向</span><span>使用方案</span><strong>填写投入</strong></div>
          <div><span>Intention</span><span>选风险偏好</span><strong>同屏核对投入</strong><span>起草订单</span></div>
        </div>
        <div class="it-grid-evidence">
          ${[["grid-applied","推荐填回表单","AI 按「均衡」预填 10 格，保证金 1,000 USDC、杠杆 3 倍。三个数同屏可改，也能撤销这次预填。"],["grid-explain","有疑问，沿用参数追问","价格涨出区间，仓位也会关掉吗？AI 沿用上下限解释为什么可能留仓，用户可以回去改退出条件。"],["grid-draft","已选定，核对订单草稿","选「起草订单」会看到同一组参数和退出提示。此时网格还没运行，仍可返回编辑。"]].map(([t,i,n])=>`<figure>
            ${L(e,t,i+"。"+n)}
            <figcaption><h4>${i}</h4><p>${n}</p></figcaption>
          </figure>`).join("")}
        </div>
    </div></div>
  </section>`}function Ur(e){return`<section class="it-app-only it-home">
    <div class="it-front">
      ${[["首页与 Intent","把 AI 放进底栏，合约仍然可以直达","把对话放在消息里就够了吗？改计划的人下次回来，很难记得是从哪条消息开始的。我在底栏中央加了 Intent。合约向右移了一格，老用户要重新熟悉位置。",[["home-pixel","四栏基础版　/　首页行情","首页展示总余额、常用操作、自选和永续合约行情。"],["ai-start","五栏方案　/　Intent","对话入口在中央，右侧保留永续合约入口。"]]],["侧栏与对话记录","再打开时，保留上次没做完的决定","只找回聊天文字，用户还得自己判断哪组参数在用。我让他从「最近」回到 BTC 计划，同时看到原来的止损和还在比较的预览。",[["ai-sidebar","最近对话　/　找到 BTC 计划","最近对话中已置顶 BTC breakout。"],["ai-resume","回到计划　/　尚未更新","原止损 68,000，预览 67,500，仓位保持 0.0142 BTC。"]]]].map(([i,n,r,s])=>`<div class="it-pair">
        <div class="it-pair-head"><div class="it-kicker">${i}</div>
          <h2>${n}</h2><p>${r}</p>
        </div>
        <div class="it-pair-art">${s.map(([a,o,d])=>`<figure>
          ${L(e,a,d)}<figcaption>${o}</figcaption>
        </figure>`).join("")}</div>
      </div>`).join("")}
    </div>
  </section>
  <section class="it-app-only it-market it-paper">
    <div class="it-wrap it-events">
      <div class="it-news-lead">
        <div class="it-kicker">市场资讯　/　只查一次的人</div>
        <h2>有些问题，<br>在消息里就能答完</h2>
        <p>通勤看盘的人在自选里看到 ARB 即将解锁。她首先要确认的是自己有没有这笔仓位。我把自选和持仓分开标注，让她在列表里就能判断要不要继续查。</p>
        <div class="it-news-stat"><strong>6 <span>/ 8</span></strong><p>8 个信源里有 6 个偏空，另外 2 个中性判断也保留下来。消息详情同时写明，账户没有 ARB 持仓。</p></div>
      </div>
      <figure>${L(e,"events","消息列表。ARB 来自自选，ETH 资金流出关联已有多仓。")}<figcaption>行情事件　/　区分自选与持仓</figcaption></figure>
      <figure>${L(e,"event-story","ARB 事件详情同时呈现信源分布与账户关联。")}<figcaption>事件详情　/　核对信源与账户</figcaption></figure>
      <div class="it-news-exit">
        ${L(e,"event-chat","AI 沿用事件摘要解释影响，给出解锁前提醒的选项。")}
        <div><div class="it-kicker">从事件追问</div><h3>下一步可以只设提醒</h3>
          <p>她想知道解锁会不会引起抛售。我把原文带进对话，AI 能解释供应增加的影响，但无法知道有多少人会卖。此时我给出的下一步是「解锁前提醒我」。</p>
          <small class="it-source-note">事件、信源与持仓均为设计示例。</small>
        </div>
      </div>
    </div>
  </section>`}function Rr(e){return`<section class="it-app-only it-paper it-trading">
    <div class="it-wrap">
      ${Me("03","委托与持仓")}
      <div class="it-origin">
        <div class="it-kicker">手动下单　/　BTC-USDC</div>
        <h2><span>计划已定，</span><span>直接手动填单</span></h2>
        <p>方向和金额已经确定时，我让交易者从盘口回到下单页，直接核对这笔订单会占用多少资金。这笔 BTC 示例停在草稿，和前面的 AI 试算相互独立。</p>
      </div>
      <div class="it-desks">
        <figure>${L(e,"book","BTC-USDC 盘口。最优卖价 47,140.10，最优买价 47,139.90，价差 0.20 美元。")}
          <figcaption><h3>先看报价差多少</h3><p>报价不断刷新。我把最优买卖价和 0.20 美元的价差固定在左边，右侧保留各档报价。用户不用在两列滚动数字里来回找。</p></figcaption></figure>
        <figure>${L(e,"preflight","手动下单预检，0.0200 BTC，3 倍逐仓。含预留共需 314.97 美元，可返回修改或创建草稿。")}<figcaption><h3>核对后先建草稿</h3><p>3 倍逐仓需要 314.27 美元保证金，加上预留共需 314.97 美元。我在原表单上弹出预检，方便用户返回修改数量。继续也只保存草稿。</p></figcaption></figure>
      </div>
    </div>
  </section>`}function Hr(e){return`<section class="it-app-only it-assets">
    <div class="it-wrap">
      <div class="it-intro">
        <div><div class="it-kicker">资产与持仓　/　四栏基础版</div><h2>账户余额变了，<br>该去哪里查？</h2></div>
        <p>资金变化可能来自提现，也可能来自订单成交。把所有状态塞进同一条消息流，用户还得凭时间找记录。我把进度放回发起操作的地方，把已发生的成交留给通知。</p>
      </div>
      <div class="it-wallet">
        <figure>
          ${L(e,"overview","资产总览包含总价值、走势、充提与转账，以及处理中的提现。")}
          <figcaption><h3>刚才的提现到哪了？</h3><p>两笔处理中的提现都留在资产总览的提现入口下方。再次进入资产页就能找到进度。</p></figcaption>
        </figure>
        <figure>
          ${L(e,"notifications","通知按时间排列，显示限价单成交的币对和数量。")}
          <figcaption><h3>挂的单成交了吗？</h3><p>委托提交和成交可能相隔很久。通知按发生时间排列，保留币对和成交数量，方便核对刚才的订单。</p></figcaption>
        </figure>
      </div>
      <section class="it-guard">
        <div class="it-intro">
          <div><div class="it-kicker">持仓管理　/　AI 方案 · 测试网</div>
            <h2>两笔都在赚，<br>先检查哪一笔？</h2></div>
          <p>换一个双币持仓的测试场景。账户浮盈 28.40 美元，容易让人忽略其中一笔没设止损。我把止损覆盖情况放在总浮盈旁，用户可以自己设定跌幅，试算后再决定要不要补上保护。</p>
        </div>
        <div class="it-stress">
          <figure class="it-coverage">
            <figcaption><span>查看持仓</span><h3>1 笔未设止损</h3><p>ETH 正浮盈 6.40 美元，止损栏却是橙色。我保留「未设止损」文字，避免只靠颜色传递风险。</p></figcaption>
            ${L(e,"holdings","未实现盈利 28.40 美元，止损覆盖 1 / 2。ETH 多仓账面盈利 6.40 美元，尚无止损。")}
          </figure>
          <figure class="it-impact">
            <figcaption><span>假设止损均未成交</span><h3>−$196.51</h3><p>设定 BTC 跌 10%、ETH 跌 14%，预计合计损失 196.51 美元。ETH 损失更大，下一步可检查它的保护条件。</p></figcaption>
            ${L(e,"shock","压力测试。假设 BTC 下跌 10%，ETH 下跌 14%，预计分别亏损 94.28 美元和 102.23 美元。")}
          </figure>
          <figure class="it-protect">
            <figcaption><span>AI 止损草稿</span><h3>核对触发价</h3><p>压力测试没有改动持仓。我让用户先核对 1,400 美元的触发价，仍可修改，再检查这笔只减仓的订单。</p></figcaption>
            ${L(e,"protection","测试网止损草稿，触发价 1,400 美元，数量 0.5 ETH。订单尚未提交。")}
          </figure>
        </div>
      </section>
    </div>
  </section>`}function Dr(e){const t=[["通勤看盘的持仓者","看行情","界面标出关联持仓","地铁快到站了，自选里跳出一条消息。","这条解锁消息和我的持仓有关吗？","把自选与持仓的关系放在消息旁边。看清关联就能离开，有疑问再问 AI。"],["习惯先写计划的交易者","做计划","AI 试算风险变化","入场价和仓位都定好了，他还想算一遍。","止损再放宽 500 美元，会多亏多少？","把计划留在对话里。追问只改止损，先看两次试算的差额。"],["盯着盘口下单的交易者","发委托","用户确认交易方向","她在盘口按下确认，迟迟没收到回执。","刚才那笔到底发出去了吗？","保留直接交易入口，提交后原地显示进度。结果未知时引导查单。"]];return`<section class="it-app-only it-paper it-product it-overview">
    <div class="it-wrap">
      ${Me("01","产品定位")}
      <div class="it-scope">
        <div class="it-kicker">项目范围　/　移动端产品设计</div>
        <h2>从看盘到下单，<br>哪一步需要 AI？</h2>
        <p>我接手移动端交互与视觉设计时，已有首页、市场、合约和资产四个入口。加入 AI 后，我仍然保留了直达合约的路。已经选好方向和金额的人，为什么还要把订单再说一遍？</p>
      </div>
      <div class="it-fields">
        ${t.map(([,i,n],r)=>`<div><small>0${r+1}</small><h3>${i}</h3><span>${n}</span>${zr(r)}</div>`).join("")}
      </div>
      <div class="it-perspectives">
        <div>
          <div class="it-kicker">用户画像　/　情境推演</div>
          <h2>同样打开行情，<br>还差<em>哪一步</em>？</h2>
          <p>我按用户已经掌握的信息来设计入口。查消息留在列表，反复试算进入对话，看准了就能直接下单。</p>
        </div>
        <div class="it-thesis" style="--traders:url('${e("traders")}')">
          ${t.map(([i,,,n,r,s])=>`<figure>
            <div class="it-portrait" aria-hidden="true"></div>
            <figcaption>
              <small>${i}</small>
              <p>${n}<strong>「${r}」</strong></p>
              <p>${s}</p>
            </figcaption>
          </figure>`).join("")}
        </div>
      </div>
    </div>
  </section>`}function Pr(e){const t=[["earlier-confirm","旧稿","「确认」要确认什么？","用户明明选了做多，标题却写着「确认全部撤单」。手指旁边只剩下「确认」两个字。"],["simple-review","新版","确认做多","我把标题改回「确认订单」，把方向写进按钮。用户低头看最后一眼就能核对方向，不用再过一道弹窗。"]],i=[["submitted","已提交","回到行情，核对成交","交易所收到了委托，成交情况还要单独查。我让用户回到行情页，从下方的订单和历史记录核对。"],["rejected","已拒绝","保留表单，修改金额","余额只有 75 USDC，填的保证金是 100。我保留填过的数值，用户可以对照可用余额直接改。"],["simple-wait","结果未知","先查原订单","保留原来的币种、方向和金额。用户能对照刚才的委托查进度，原来的提交入口也不会再次出现。"]];return`<section class="it-paper it-review">
    <div class="it-wrap">
      <div class="it-confirm-copy">
        <div class="it-kicker">02　核对方向</div>
        <h2>把「做多」写到<br>手指停下的位置</h2>
        <p>市价单留给用户的核对时间很短。多弹一次确认，会打断操作。保留一个弹窗，就要让最后一个按钮本身说清楚交易方向。</p>
        <small class="it-source-note">两版示例的杠杆与金额不同，这里只比较市价做多时的标题和确认动作。</small>
      </div>
      <div class="it-review-plates">${(r=>r.map(([s,a,o,d])=>`<figure>
    ${L(e,s,a+"。"+o)}
    <figcaption><small>${a}</small><h3>${o}</h3><p>${d}</p></figcaption>
  </figure>`).join(""))(t)}</div>
    </div>
  </section>
  <section class="it-receipt">
    <div class="it-wrap">
      <div class="it-wait">
        ${L(e,"submitting","新版提交中的完整订单，按钮原地显示进度。")}
        <div>
          <div class="it-kicker">03　等待回执　/　04　查询订单</div>
          <h2>没收到回执，<br>先别让人再点一次</h2>
          <p>按下「确认做多」，按钮立即显示进度，暂停接收下一次点击。真正难处理的是等待结束以后。交易所可能收到了委托，但回执没能送达。这时如果提示「失败，请重试」，反而会引导用户重复下单。</p>
          <div class="it-branch-table">
            ${i.map(([,r,s])=>`<div><span>${r}</span><strong>${s}</strong></div>`).join("")}
          </div>
        </div>
      </div>
      <div class="it-outcomes">
        ${i.map(([r,s,a,o])=>`<figure>
          ${L(e,r,s+"。"+a)}
          <figcaption><small>${s}</small>${r==="simple-wait"?"<h3>把「再试一次」换成「查看订单」</h3>":""}<p>${o}</p></figcaption>
        </figure>`).join("")}
      </div>
      <aside class="it-limit-note">
        <div class="it-kicker">查单后的设计推演</div>
        <h3>两笔订单看起来一样，怎么查？</h3>
        <p>币种、方向和保证金都相同，用户很难认出刚才那笔。我会用本次提交的唯一标识匹配订单，显示提交时间和成交情况。暂时查不到时仍保留查询入口。</p>
      </aside>
    </div>
  </section>`}function Tr(e){return`<footer class="it-finale">
    <div class="it-wrap">
      <div class="it-kicker">设计回顾</div>
      <h2>把决定留给下单的人</h2>
      <p>看消息的人可以停在提醒，改计划的人可以保留原方案。真正发出委托后，界面只告诉用户已经确认的结果。没收到回执，就先帮他找到那一笔。</p>
      <img width="255" height="49" src="${e}" alt="Intention">
    </div>
  </footer>`}const Yr=[["品牌蓝","#598DA8"],["主操作","#42758F"],["页面底色","#0E0E0B"],["做多","#699E6A"],["做空","#C25F3D"]],Fr=[["buttons",1268,"按钮。主次操作、警告、禁用和加载状态的明暗主题对照。"],["forms",1468,"输入。搜索、邮箱、验证码和数字键盘的明暗主题对照。"],["nav",706,"导航。顶部导航、两级标签和分段选择的明暗主题对照。"]];function Jr(e,t){return`<section class="it-identity it-app-only it-paper">
    <div class="it-wrap">${Me("04","品牌与设计系统")}</div>
    <header class="it-signature-head it-wrap">
      <div class="it-kicker">视觉识别　/　图形语言</div>
      <h2>从整幅点阵，<br>到持仓卡的一角</h2>
      <p>品牌画面里，我用点阵画出柱廊的明暗。到了持仓页，我把纹理收在卡片右上角。刚才那笔 ETH 虽有浮盈，却没有止损，这两条信息都要比装饰更醒目。</p>
    </header>
    <div class="it-signature-print">
      ${he(e,"brand-print",1024,500,"Intention 品牌主视觉。蓝底像素标志和衬线字标，通过模块化竖带连接到点阵柱廊。")}
    </div>
    <div class="it-wrap">
      <div class="it-ink-study">
        <div class="it-mark-drawing">
          <img src="${t}" width="512" height="512" alt="Intention 应用图标。白色方格与竖线构成蓝底标志。">
        </div>
        <div>
          <div class="it-kicker">品牌色与交易色</div>
          <h3>同一种绿色，两种含义</h3>
          <p>下单前，绿色代表做多。回到行情页，绿色横幅表示委托已提交。我把方向写进按钮，把结果写进横幅。状态未知时，「查看订单」用蓝色，避免暗示交易成功。</p>
          <div class="it-ink-line">
            ${Yr.map(([i,n])=>`<div><i style="background:${n}"></i>${i}<small>${n}</small></div>`).join("")}
          </div>
        </div>
      </div>
      <div class="it-icon-atlas">
        <div class="it-icon-rules">
          <div class="it-kicker">122 枚像素图标</div>
          <h3>16 × 16</h3>
          <p>缩到 16 像素，钱包搭扣很容易和外框连在一起。我把轮廓限制在中间的 14 × 14 格，用一格画线，再空一格分开相邻细节。</p>
        </div>
        ${he(e,"icons",1664,1462,"122 枚像素图标完整图谱。上方展示绘制范围、线条间隔、阶梯转角和明暗底色。")}
        <figure>
          ${he(e,"families",832,642,"五组图标的修改前后版本，以及它们在深浅底色上的原尺寸与放大效果。")}
          <figcaption>钱包、入金、圆形操作、文件和关闭状态的五组迭代</figcaption>
        </figure>
      </div>
      <div class="it-kit">
        <header>
          <div>
            <div class="it-kicker">组件节选　/　375 px 基准宽度</div>
            <h3>让反馈留在操作发生的地方</h3>
          </div>
          <p>邮箱填错，提示紧跟输入框。订单发送中，按钮保持原来的尺寸，在原位显示进度。我把这些状态放在深浅两种背景上逐一核对。</p>
        </header>
        <div class="it-parts">
          ${Fr.map(([i,n,r])=>`<figure>${he(e,i,936,n,r)}</figure>`).join("")}
          <div class="it-lettering">
            <div>仓位明细用字 <small>字号 / 行高 · px</small></div>
            <dl>
              <div><dt>标题</dt><dd>Season Sans</dd><dd>16 / 20</dd></div>
              <div><dt>选项</dt><dd>Season Sans</dd><dd>14 / 18</dd></div>
              <div><dt>金额</dt><dd>Roboto Medium</dd><dd>14 / 18</dd></div>
            </dl>
          </div>
        </div>
      </div>
      <div class="it-pnl">
        <div class="it-net">
          <div class="it-kicker">明暗主题　/　仓位明细</div>
          <h3>让每一笔费用都能对得上</h3>
          <p>平仓赚了 18.40 美元，扣掉交易手续费和资金费，实际剩下多少？我把净额放在明细上方。两套主题里，三行金额都沿右边缘对齐，保留正负号，方便逐项验算。</p>
          <div class="it-sum">
            <span>18.40 − 2.20 − 0.85</span>
            <strong>+$15.35</strong>
            <small>已实现盈亏</small>
          </div>
        </div>
        <div class="it-themes">
          ${["day","night"].map((i,n)=>L(e,"profit-"+i,(n?"深":"浅")+"色仓位明细。平仓收益 18.40 美元，交易手续费 2.20 美元，资金费 0.85 美元，已实现盈亏为正 15.35 美元。")).join("")}
        </div>
      </div>
    </div>
  </section>`}function Or(e){return`<section class="it-paper it-sizing">
    <div class="it-wrap">
      ${Me("02","AI 交易推演")}
      <div class="it-request it-intro">
        <div>
          <div class="it-kicker">工作流推演　/　修改一笔计划</div>
          <h2>只问了一句，<br>哪些条件应该<em>保持不变</em>？</h2>
        </div>
        <p>「止损再放宽一点会怎样？」这句话里没有仓位，也没有说要改掉原方案。表单可以保存历史，AI 在这里多做的一步，是从追问里识别变化的条件，把沿用的条件也列出来让人核对。</p>
      </div>
      <div class="it-process">
        <div class="it-lane">
          <h3>手动试算<small>自己核对输入</small></h3>
          <ol>
            <li>记录原计划<span>仓位与预估亏损</span></li>
            <li>修改止损<span>确认仓位未变</span></li>
            <li>重新计算<span>找回上轮结果</span></li>
            <li>自己比较<span>决定是否改计划</span></li>
          </ol>
        </div>
        <div class="it-lane">
          <h3>对话试算<small>AI 识别改动</small></h3>
          <ol>
            <li>留下原计划<span>记住仓位和止损</span></li>
            <li>只追问止损<span>沿用原仓位</span></li>
            <li>预览差额<span>同时保留原值</span></li>
            <li class="it-fork"><span>保留原计划</span><span>更新模拟</span></li>
          </ol>
        </div>
        <div class="it-process-note">
          <strong>AI 先算差额，<br>用户决定改不改。</strong>
          <p>如果 AI 连仓位也一起调整，用户就分不清多亏的钱有多少来自止损变化。所以我让 AI 固定仓位，先给出预览。只有用户选择更新，模拟里的止损才会改变。</p>
        </div>
      </div>
    </div>
    <div class="it-scenario">
      <div class="it-wrap">
        <img src="${e("intent")}" width="1810" height="1991" alt="两台 iPhone 展示 Intent 对话入口，以及用户给出入场、止损与两项上限之后的试算。">
        <div>
          <div class="it-kicker">BTC-USDC　/　用户输入示例</div>
          <blockquote>比特币突破 <b>70,000</b> 时做多，<br>止损放在 <b>68,000</b>。<br>最多亏 <b>100</b> 美元，<br>仓位不超过 <b>1,000</b> 美元，<br>用 3 倍逐仓。</blockquote>
          <p>同一句话里有两个上限。一个约束可能亏多少钱，另一个约束仓位能有多大。先判断哪一个限制更严，才能解释最后的结果。</p>
        </div>
      </div>
    </div>
    <div class="it-wrap">
      <div class="it-math">
        <div class="it-math-device">
          <figure>${L(e,"ai-chat","第一句说明仓位上限先起作用，试算仓位为 0.0142 BTC。")}<figcaption>对话里的结论</figcaption></figure>
          <figure>${L(e,"ai-steps","七步计算明细，从风险预算对应的 0.0500 BTC 调整为 0.0142 BTC。")}<figcaption>同一条回答的计算明细</figcaption></figure>
        </div>
        <div class="it-equation">
          <div class="it-kicker">仓位上限先起作用</div>
          <h3>预估亏损只有<span>$29.78</span></h3>
          <p>预算是 100 美元，结果却不到 30。我把原因放在回答的第一句，七步明细单独保留，方便用户核对 AI 有没有漏掉自己的条件。</p>
          <dl>
            <div><dt>只看风险预算，暂不计费用</dt><dd>0.0500 <small>BTC</small></dd></div>
            <div><dt>再算上仓位上限</dt><dd>0.0142 <small>BTC</small></dd></div>
          </dl>
          <p>只按止损距离算，仓位价值会达到 3,500 美元。按 1,000 美元的仓位上限向下取整，最终是 0.0142 BTC，价值 994 美元。</p>
          <p>按示例止损价估算，价差损失 28.40 美元，加上手续费与滑点 1.38 美元，合计 <strong>29.78 美元</strong>。实际成交仍可能有偏差。</p>
        </div>
      </div>
    </div>
  </section>`}function jr(e){return`<section class="it-choice">
    <div class="it-wrap">
      <div class="it-change">
        <div><div class="it-kicker">原计划　/　追问　/　更新模拟</div>
          <h2>“止损改成 67,500，<br>会怎样？”</h2></div>
        <div class="it-answer"><span>预估多亏</span><strong>$7.10</strong>
          <p>仓位不变，止损价下移 500 美元。AI 先说差额，再把前后两次的预估亏损放在一起。</p></div>
      </div>
      <div class="it-plan-sequence">
        ${[["ai-simulation","原方案","止损 $68,000","先把 0.0142 BTC 的仓位和预估亏损 29.78 美元留在模拟里。"],["ai-compare","追问预览","仍是 0.0142 BTC","我把两条止损线画在同一张图上，原值和试算值并排。此时可以直接保留原计划。"],["ai-update","采用新方案","止损 $67,500","用户选择「更新模拟」后，预估亏损才改成 36.88 美元。这一步仍然没有下单。"]].map(([i,n,r,s])=>`<figure>
          ${L(e,i,n+"。"+s)}
          <figcaption><small>${n}</small><strong>${r}</strong><p>${s}</p></figcaption>
        </figure>`).join("")}
      </div>
    </div>
  </section>`}function qr(e){return`<section class="it-paper it-routes"><div class="it-wrap">
    <div class="it-route-lead">
      <div class="it-kicker">AI 操作权限　/　更新模拟后 · 止损 $67,500</div>
      <h2>同一个触发价，<br>两种不同的授权</h2>
      <p>突破 70,000 美元时，用户可能只想收到通知，也可能想模拟一次买入。如果最后都写「确认」，就得回头读一遍对话。我直接把动作写进按钮。</p>
    </div>
    <div class="it-contrast">
      <figure>
        <figcaption><span>只要通知</span><strong>激活一次提醒</strong>突破 70,000 美元时只通知一次。原先设置的止损仍留在模拟里，提醒不会创建订单。</figcaption>
        <div class="it-route-screen">${L(e,"ai-updated-alert","模拟止损为 67,500 美元，只激活一次提醒。")}</div>
      </figure>
      <figure>
        <figcaption><span>想试试买入</span><strong>确认模拟做多</strong>从草稿进入确认页，核对触发价、止损和预估亏损 <b>$36.88</b>。确认后只运行模拟，不会发出真实委托。</figcaption>
        <div class="it-route-screen">${L(e,"ai-updated-confirm","模拟做多，止损 67,500 美元，预估亏损 36.88 美元。")}</div>
      </figure>
    </div></div>
  </section>`}function Gr(e){return`<section class="it-reprice">
    <div class="it-wrap">
      <div class="it-return-copy">
        <div class="it-kicker">提醒触发后　/　回到原对话</div>
        <h2>两分钟后，<br>这笔试算还准吗？</h2>
        <p>假设用户只开了提醒。触发时标记价是 70,012 美元，两分钟后已经到了 70,100。我让通知带他回原对话，保留止损和数量，再询问是否按新价格试算。</p>
        <p>和原计划的 70,000 美元相比，入场价高了 100 美元。用户点重算，就能看到预估亏损从 36.88 增至 38.30 美元，多了 <strong>1.42 美元</strong>。</p>
      </div>
      <div class="it-return-pair">
        <figure>
          <figcaption>10:18　触发提醒 <span>10:20　回到对话</span></figcaption>
          ${L(e,"ai-return","标记价从触发时的 70,012 美元涨至 70,100 美元，保留止损和数量，可选按新价格重算。")}
        </figure>
        <figure>
          <figcaption>按新入场价重算 <span>模拟未下单</span></figcaption>
          ${L(e,"ai-reprice","试算入场价从 70,000 改成 70,100 美元，止损仍是 67,500，预估亏损从 36.88 增至 38.30 美元。")}
        </figure>
      </div>
      <aside class="it-limit-note">
        <div class="it-kicker">延伸方案　/　仓位超限 · 待验证</div>
        <h3>再涨一点，还能沿用原仓位吗？</h3>
        <p>假设入场价涨到 70,500 美元，原来的 0.0142 BTC 就值 1,001.10 美元，超过用户设定的上限。这时我会暂停沿用原数量，先让用户选择缩小仓位或修改上限，再重新试算。</p>
      </aside>
    </div>
  </section>`}function Kr(e){return Or(e)+jr(e)+qr(e)+Gr(e)}const Vr=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],Wr=[32,88,117],Je=[35,62,76],Nr=[250,249,245],Xr=[48,114,65],es=[174,68,33];async function ts(e){const t=window.matchMedia("(max-width: 440px)").matches?96:128,i=document.createElement("canvas");i.width=i.height=t,i.className=e.className,i.setAttribute("aria-hidden","true");const n=i.getContext("2d");if(n)try{await e.decode(),n.imageSmoothingQuality="high",n.drawImage(e,0,0,t,t);const r=n.getImageData(0,0,t,t),s=r.data;for(let a=0;a<t;a++)for(let o=0;o<t;o++){const d=(a*t+o)*4;if(!s[d+3])continue;const A=s[d],h=s[d+1],u=s[d+2];let p=Je;h-A>18&&h-u>14?p=Xr:A-h>35?p=es:u-A>14&&(p=Wr);const c=(.21*A+.72*h+.07*u)/255,f=(p===Je?Math.min(.93,c*1.23-.17):c*1.34-.38)>(Vr[a%4*4+o%4]+.5)/16?Nr:p;s.set(f,d)}n.putImageData(r,0,0),e.replaceWith(i)}catch(r){if(!(r instanceof DOMException))throw r}}const Oe="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAACVJJREFUeAHt2TtulVcYRuHPkTskqsQVlpwyPgNAKUJERR8picwIqKmhojY1I0CGEdAhuaQGn9JIuDI0IEFrLkOg3Ot5pvD+l6W9d46OT64GAEj5ZQCAHAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIGh3SHt6//9ZxaPnL2d7cTkruHfn5tzaHMwKTs/O58mLV7OCw/29efDv7VnF3cfPhi4nAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIEgAAECQAACAIAEAAEECAACCBAAABAkAAAgSAAAQJAAAIGjn6Pjkasg63N+bVfy1OZjfrl+bFWzfXc724v2s4Psm37dZwYdPn+f0zdtZxdm354yu3SFtpQ/AP39u5vDGGkFz+vp8mW3+3vy+zC7bi0s/TZbhCgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgKDdIe2PG3uzig8fv8x2LmcVq2zz6/Vrs71YY5f3nz4v9c6ssgs/RwDEPfzv9qzi0fOXy3zQ7t25Obc2B7OC07PzH9us4HB/b6l35u7jZ0OXKwAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABAkAAAgSAAAQJAAAIAgAQAAQQIAAIIEAAAECQAACBIAABC0c3R8cjUAQIoTAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAggQAAAQJAAAIEgAAECQAACBIAABAkAAAgCABAABBAgAAgr4CN2NVED5k6qMAAAAASUVORK5CYII=",je=""+new URL("wordmark-CfYxhKRt.svg",import.meta.url).href,is=Object.assign({"./ai-chat.webp":$i,"./ai-compare.webp":zi,"./ai-reprice.webp":Zi,"./ai-resume.webp":Si,"./ai-return.webp":Ui,"./ai-sidebar.webp":Ri,"./ai-simulation.webp":Hi,"./ai-start.webp":Di,"./ai-steps.webp":Pi,"./ai-update.webp":Ti,"./ai-updated-alert.webp":Yi,"./ai-updated-confirm.webp":Fi,"./book.webp":Ji,"./brand-print.webp":Oi,"./buttons.webp":ji,"./columns.webp":qi,"./decision.webp":Gi,"./earlier-confirm.webp":Ki,"./estimate-wait.webp":Vi,"./event-chat.webp":Wi,"./event-story.webp":Ni,"./events.webp":Xi,"./face.webp":er,"./families.webp":tr,"./forms.webp":ir,"./grid-applied.webp":rr,"./grid-draft.webp":sr,"./grid-explain.webp":nr,"./holdings.webp":ar,"./home-pixel.webp":or,"./icons.webp":lr,"./intent.webp":cr,"./label.webp":We,"./leverage-select.webp":dr,"./leverage-ten.webp":hr,"./nav.webp":Ar,"./notifications.webp":pr,"./object-direction.webp":fr,"./object-leverage.webp":gr,"./object-lookup.webp":ur,"./object-pending.webp":vr,"./overview.webp":mr,"./peer-bn-grid.webp":br,"./peer-ok-grid.webp":wr,"./preflight.webp":kr,"./profit-day.webp":Mr,"./profit-night.webp":yr,"./protection.webp":_r,"./rejected.webp":Cr,"./shock.webp":Lr,"./simple-review.webp":Br,"./simple-wait.webp":Qr,"./spread.webp":Er,"./submitted.webp":Ir,"./submitting.webp":xr,"./traders.webp":$r}),O=e=>is["./"+e+".webp"];function rs(){const e=[["leverage","调整杠杆","离强平还有多远？"],["direction","核对方向","做多还是做空？"],["pending","等待回执","刚才那一下点上了吗？"],["lookup","结果未知","还能再下一单吗？"]];return`<section class="it-paper it-index">
    <div class="it-manual-poster">
      <div class="it-wrap">
        <div>
          <div class="it-kicker">手动交易　/　WIF-USDC 市价做多</div>
          <h2>试算失败可以重来<br>订单超时，先查结果</h2>
          <p>调杠杆时重算一次，变的是预估结果。提交市价单后再按一次，可能多一笔委托。为了减少误操作和重复下单，我把确认前后的四个时刻分开处理。</p>
        </div>
        <img src="${O("spread")}" alt="杠杆试算失败时可以重试，委托没有明确回执时先查看订单。">
      </div>
    </div>
    <div class="it-wrap">
      <div class="it-chapters">
        ${e.map(([t,i,n],r)=>`<figure>
          <img class="it-art" width="784" height="784" src="${O("object-"+t)}" alt="">
          <figcaption><small>0${r+1}　${i}</small><strong>${n}</strong></figcaption>
        </figure>`).join("")}
      </div>
    </div>
  </section>`}function ss(){return`<section class="it-paper it-risk">
    <div class="it-wrap">
      <div class="it-intro">
        <div><div class="it-kicker">01　调整杠杆</div>
          <h2>保证金没变，<br>离强平还有多远？</h2></div>
        <p>投入的保证金始终是 100 USDC。把杠杆从 5 倍调到 10 倍，能承受的跌幅却从 18.5% 缩小到 8.5%。我把两条预估强平线放在同一张行情图上，方便用户在确认前看清变化。</p>
      </div>
      <div class="it-estimates">
        ${[["leverage-select","当前 5×","18.5%","订单价值 500 USDC。标记价为 1 美元，跌到 0.8150 美元会触及预估强平价。"],["leverage-ten","试调 10×","8.5%","订单价值增至 1,000 USDC，预估强平价上移到 0.9150 美元。图上仍保留原来的虚线。"],["estimate-wait","10× 预估失败","—","新值暂时算不出来，图上只留 5 倍参考线。用户可以重算，得到新值前无法确认调整。"]].map(([t,i,n,r])=>`<figure>
          <div class="it-measure"><span>${i}　/　距强平的跌幅</span><strong>${n}</strong></div>
          ${L(O,t,i+"。"+r)}
          <figcaption>${r}</figcaption>
        </figure>`).join("")}
      </div>
    </div>
  </section>`}function ns(e){return e.classList.add("it-case"),e.lang="zh-CN",e.setAttribute("aria-label","Intention 永续合约交易 App 产品与视觉设计"),e.innerHTML=`<article>
      <header class="it-hero">
        <div class="it-imprint" aria-hidden="true"></div>
        <div class="it-wrap it-colophon">
          <div class="it-brand"><span><img width="512" height="512" src="${Oe}" alt=""></span><img src="${je}" width="255" height="49" alt="Intention"></div>
          <span>移动端交互与视觉设计</span><span>云数势能科技</span>
        </div>
        <div class="it-wrap it-mast">
          <div class="it-title">
            <div class="it-kicker">AI 交易推演　 /　 手动下单</div><h1>先看清风险<span>再决定下单</span></h1>
            <p>Intention 是一款 AI 辅助的永续合约交易应用。我把试算和下单分开。计划可以反复改，委托发出后，重复一次就可能多下一单。</p>
          </div>
          <img class="it-app-hero" fetchpriority="high" width="2100" height="1500" src="${O("decision")}" alt="三台 iPhone 展示盘口、止损对比与持仓保护。中间的 AI 试算显示放宽止损会多亏 7.10 美元，原计划仍可保留。">
        </div>
      </header>
      ${Dr(O)}
      ${Sr(O)}
      ${Ur(O)}
      ${Kr(O)}
      ${Rr(O)}
      ${rs()}
      ${ss()}
      ${Pr(O)}
      ${Hr(O)}
      ${Jr(O,Oe)}
      ${Tr(je)}
    </article>`,e.querySelectorAll("img.it-art").forEach(ts),()=>{e.classList.remove("it-case"),e.removeAttribute("lang"),e.removeAttribute("aria-label")}}const as=""+new URL("01-D9F1LFOW.webp",import.meta.url).href,os=""+new URL("02-QID7fOQw.webp",import.meta.url).href,ls=""+new URL("03-DTKaCYwt.webp",import.meta.url).href,cs=""+new URL("04-BmuDI34Z.webp",import.meta.url).href,ds=""+new URL("05-GbCq0Yxy.webp",import.meta.url).href,hs=""+new URL("06-9rFWFuJ4.webp",import.meta.url).href,As=""+new URL("07-BRPXwUse.webp",import.meta.url).href,ps=""+new URL("08-D9UnHkml.webp",import.meta.url).href,fs=""+new URL("01-Bx_oSYih.webp",import.meta.url).href,gs=""+new URL("02-B6TTiO6N.webp",import.meta.url).href,us=""+new URL("03-B_d7zuHg.webp",import.meta.url).href,vs=""+new URL("04-CLV4mAsi.webp",import.meta.url).href,ms=""+new URL("05-Bihn9HKS.webp",import.meta.url).href,bs=""+new URL("06-iRpmlweh.webp",import.meta.url).href,ws=""+new URL("07-Bsoj7542.webp",import.meta.url).href,ks=""+new URL("08-Elok9gWO.webp",import.meta.url).href,Ms=""+new URL("09-C-tU0g-X.webp",import.meta.url).href,ys=""+new URL("10-n9o8MTCq.webp",import.meta.url).href,_s=""+new URL("11-CzP4rYBX.webp",import.meta.url).href;let de;function Cs(e,t){if(de?.width===e&&de.height===t)return de.url;const i=document.createElement("canvas");i.width=e,i.height=t;const n=i.getContext("2d"),r=n.createImageData(e,t),s=t/2,a=new Uint32Array(r.data.buffer),o=Math.ceil(s);for(let d=0;d<t;d++){const A=d+.5-s;for(let h=0;h<e;h++){const u=h+.5-Math.max(s,Math.min(e-s,h+.5)),p=Math.hypot(u,A),g=125*Math.max(0,1-(s-p)/(s*.53))**2/Math.max(1,p),f=(d*e+h)*4;if(r.data[f]=128-u*g,r.data[f+1]=128-A*g,r.data[f+3]=255,h===o&&e>2*o){const m=e-o;a.fill(a[d*e+h],d*e+h+1,d*e+m),h=m-1}}}return n.putImageData(r,0,0),de={width:e,height:t,url:i.toDataURL()},de.url}let Ls=0;function Bs(e,t,i=38){let n;const r="glass-lens-"+ ++Ls;if(CSS.supports("backdrop-filter","url(#"+r+")")&&!CSS.supports("-webkit-backdrop-filter","blur(1px)")){e.insertAdjacentHTML("beforeend",`
      <svg width="0" height="0" aria-hidden="true" style="position:absolute">
        <defs>
          <filter id="${r}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
            <feImage preserveAspectRatio="none" result="map"/>
            <feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G" scale="${i}"/>
          </filter>
        </defs>
      </svg>`);const s=e.querySelector("feImage");n=new ResizeObserver(()=>{const a=e.offsetWidth,o=e.offsetHeight;!a||!o||(s.setAttribute("href",Cs(a,o)),e.style.backdropFilter="url(#"+r+") blur(4px) saturate(155%)")}),n.observe(e)}return e.onpointermove=s=>{if(t.matches||s.pointerType==="touch")return;const a=e.getBoundingClientRect();e.style.setProperty("--light-x",s.clientX-a.left+"px"),e.style.setProperty("--light-y",s.clientY-a.top+"px")},()=>{n?.disconnect(),e.onpointermove=null}}const Qs=""+new URL("cover-DMmQ1EAl.mp4",import.meta.url).href,Es=Object.assign({"./qoobe/01.webp":as,"./qoobe/02.webp":os,"./qoobe/03.webp":ls,"./qoobe/04.webp":cs,"./qoobe/05.webp":ds,"./qoobe/06.webp":hs,"./qoobe/07.webp":As,"./qoobe/08.webp":ps,"./zibei/01.webp":fs,"./zibei/02.webp":gs,"./zibei/03.webp":us,"./zibei/04.webp":vs,"./zibei/05.webp":ms,"./zibei/06.webp":bs,"./zibei/07.webp":ws,"./zibei/08.webp":ks,"./zibei/09.webp":Ms,"./zibei/10.webp":ys,"./zibei/11.webp":_s}),Is={qoobe:[[1587,"QOOBE 品牌官网升级改版，立体品牌标志和首页四个业务入口"],[2025,"项目背景，找设备型号和找定制厂商的访客共用首页"],[2911,"官网布局，四个业务入口、产品系列和联系销售的路径"],[1166,"视觉方向，科技感、通透的材质和蓝色光影"],[1258,"品牌色和中英文字体规范"],[2494,"从标志到立体场景，首页细节与四组业务图标"],[960,"QOOBE cover animation",!0],[3966,"完整官网首页，从业务导航、产品展示到联系入口"]],zibei:[[1080,"紫贝云 App v1.0，生产管理首页与新建渔场界面"],[1508,"建场时复用上次配置，核对本次的养殖品种、数量和设备"],[1333,"从业务诉求到设计策略，提交后可查询审核和建设进度"],[1080,"从发起建场、快速创建、核对清单到提交审核和跟进建设"],[996,"项目设计周期"],[1853,"交互流程，从首页进入新建渔场、提交结果和建设详情"],[1629,"紫贝云主要界面总览"],[1150,"首页展示与核心场景数据"],[1150,"新建渔场与快速创建"],[1233,"渔场管控，养殖数据与设备状态"],[1233,"个人中心与常用功能入口"]]},ve=(e,t)=>Es["./"+e+"/"+String(t+1).padStart(2,"0")+".webp"];function xs(e){if(navigator.connection?.saveData)return;const t=new Image;t.src=ve(e,0),t.decode().catch(()=>{})}function $s(e,t){const i=e.querySelector(".strip-panel video"),n=e.querySelector(".strip-toggle");let r=!1,s="auto";i.muted=!0;function a(){n.dataset.playing=String(!i.paused),n.setAttribute("aria-label",(i.paused?"Play":"Pause")+" QOOBE cover animation")}function o(){const A=s==="auto"&&!t.matches&&!navigator.connection?.saveData;if(!r||document.hidden||e.inert||e.hidden||!A&&s!=="play"){i.pause();return}(!i.hasAttribute("src")||i.error)&&(i.src=Qs),i.play().catch(a)}i.onplay=i.onpause=a,i.onplaying=()=>i.classList.add("ready"),i.onerror=()=>{i.classList.remove("ready"),a()},n.onclick=()=>{s=i.paused?"play":"pause",o()};const d=new IntersectionObserver(A=>{r=A.at(-1).isIntersecting,o()});return d.observe(i),document.addEventListener("visibilitychange",o),t.addEventListener("change",o),()=>{d.disconnect(),document.removeEventListener("visibilitychange",o),t.removeEventListener("change",o),i.pause(),i.removeAttribute("src"),i.load()}}function zs(e,t,i){const n=innerHeight*1920/Math.min(innerWidth,1680),r=t.strip.find(l=>location.hash==="#/project/"+l.id)??t.strip[0],s=t.strip.map(({id:l,name:k,type:b})=>{let M=0;const J=Is[l].map(([Z,Y,P],H)=>{const le=l===r.id&&M<n;return M+=Z,`
        <button class="strip-panel" aria-pressed="false" ${P?'lang="en"':""}
          aria-label="${P?"Zoom in on ":"放大查看"}${Y}" style="aspect-ratio:1920/${Z}">
          <img width="1920" height="${Z}" alt="${Y}" draggable="false"
            ${H?'decoding="async"':'fetchpriority="high"'} ${le?'src="'+ve(l,H)+'"':'data-panel="'+H+'"'}>
          ${P?'<video muted playsinline loop preload="none" disablepictureinpicture aria-hidden="true"></video>':""}
        </button>
        ${P?`<div class="strip-playback" lang="en">
          <button type="button" class="strip-toggle" aria-label="Play QOOBE cover animation"></button>
        </div>`:""}`}).join("");return`<section data-case="${l}" aria-labelledby="heading-${l}">
      <h2 class="sr" id="heading-${l}">${k} · ${b}</h2>${J}
    </section>`}).join("");e.classList.add("strip-case"),e.lang="zh-CN",e.setAttribute("aria-label",t.name),e.innerHTML=`
    <h1 class="sr">${t.name}</h1>
    <div class="zk-topbar strip-nav glass-bar" role="navigation" aria-label="Project" lang="en">
      <button id="back" aria-label="All projects">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>
        <span>All projects</span>
      </button>
      <div class="strip-links" lang="zh-CN">
        ${t.strip.map(l=>`<button data-jump="${l.id}" aria-controls="heading-${l.id}">${l.name}</button>`).join("")}
      </div>
      <button id="next" aria-label="Next cartridge">
        <span>Next cartridge</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
      </button>
    </div>
    <div class="strip-window">
      <div class="strip-roll">${s}</div>
    </div>
    <div class="strip-end" lang="en">
      <button class="strip-index">← All projects</button>
      <button class="strip-up">Back to top ↑</button>
    </div>`;const a=l=>e.querySelector(l),o=Bs(a(".strip-nav"),i),d=a(".strip-window"),A=a(".strip-roll"),h=A.querySelectorAll(".strip-panel"),u=$s(e,i);A.style.setProperty("--first",'url("'+ve(t.id,0)+'")');const p=new IntersectionObserver(l=>{for(const{isIntersecting:k,target:b}of l)k&&(p.unobserve(b),b.src=ve(b.closest("section").dataset.case,Number(b.dataset.panel)),b.removeAttribute("data-panel"))},{rootMargin:"440px 0px"});A.querySelectorAll("[data-panel]").forEach(l=>p.observe(l));function c(l,k){const b=A.getBoundingClientRect(),M=(l-b.left)/b.width,J=(k-b.top)/b.height,Z=d.classList.toggle("is-large"),Y=A.getBoundingClientRect();d.scrollLeft=d.scrollLeft+Y.left+M*Y.width-l,scrollBy(0,Y.top+J*Y.height-k);for(const P of h){P.setAttribute("aria-pressed",String(Z));const H=P.lang==="en"?Z?"Zoom out of ":"Zoom in on ":Z?"缩小查看":"放大查看";P.setAttribute("aria-label",H+P.firstElementChild.alt)}}A.onclick=l=>{l.target.closest(".strip-panel")&&c(l.detail?l.clientX:innerWidth/2,l.detail?l.clientY:innerHeight/2)},e.onkeydown=l=>{l.key==="Escape"&&d.classList.contains("is-large")&&(l.stopPropagation(),c(innerWidth/2,innerHeight/2))};const g=[...A.querySelectorAll("section")],f=[...e.querySelectorAll("[data-jump]")];let m;function E(l){if(l!==m){m=l;for(const k of f)k.dataset.jump===l?k.setAttribute("aria-current","location"):k.removeAttribute("aria-current")}}function C(){if(e.inert||e.hidden)return;const l=g.findLast(k=>k.getBoundingClientRect().top<=innerHeight*.25);E(l?.dataset.case??t.id)}function I(l){d.classList.contains("is-large")&&c(innerWidth/2,innerHeight/2);const k=g.find(b=>b.dataset.case===l);scrollTo(0,l===t.id?0:Math.floor(scrollY+k.getBoundingClientRect().top)),E(l)}E(r.id);for(const l of f)l.onclick=()=>I(l.dataset.jump);window.addEventListener("scroll",C,{passive:!0}),window.addEventListener("resize",C),a(".strip-index").onclick=()=>a("#back").click(),a(".strip-up").onclick=()=>{I(t.id),a("#back").focus({preventScroll:!0})};function v(){window.removeEventListener("scroll",C),window.removeEventListener("resize",C),p.disconnect(),u(),o(),e.onkeydown=null,e.removeAttribute("aria-label"),e.removeAttribute("lang"),e.classList.remove("strip-case"),e.replaceChildren()}return{jump:I,destroy:v}}const V=e=>Math.min(1,Math.max(0,e));function T(e,t,i){const n=V((i-e)/(t-e));return n*n*(3-2*n)}const Ne=(e,t)=>e>640&&!t;function Vs(e){const t=document.getElementById("return").getBoundingClientRect().bottom;return Zs(innerWidth,innerHeight,e,t,matchMedia("(pointer: coarse)").matches)}function Zs(e,t,i,n=0,r=!1){const s=e/t,a=s<.94,o=(i-1)/2,d=Math.min((a?.85:.82)/i,.269/s),A=Math.min(d*(a?1.45:1.22),(t<560?.29:.318)/s),h=a?.117:.09,u=Math.max(h,(n+8)/t),p=Math.min(.78,1.52*s,((a?.583:.6)-u)/.665),c=Ne(e,r)?Math.min(.04,48/t):0,g=Math.max(u+p*.36,a?.373:.338)+c,f=(a?.736:t<560?.74:.753)+c;return{middle:o,spacing:d,cardWidth:A,portrait:a,size:p,hinge:g,row:f,top:h}}function Xe(e,t){if(e<.55)return{index:null,focus:0};const i=1.6,n=(e-.55)%(t*i+.65),r=Math.min(t-1,Math.floor(n/i)),s=n-r*i;return{index:r,focus:T(0,.4,s)*(1-T(1.1,1.54,s))}}function Ss(e,t,i){if(e>640&&!(i&&e<=960&&t<=500))return null;const n=t<520,r=Math.min(.53,(n?.3:.38)*t/e);return{face:r,step:r*.87,offset:0,row:n?.72:.736}}const Ie=(e,t)=>e-t*Math.round(e/t);function Ws(e,t){const i=e.cardWidth*t.scale,n=i*(.5-.13*(1-t.focus)),r=V(t.x-n),s=V(t.x+n);return{x:(r+s)/2,y:t.y,width:s-r,height:i*.66}}function re(e,t,i,n,r){const s=1-r;return e*s*s*s+3*t*s*s*r+3*i*s*r*r+n*r*r*r}function Us(e,t){const{middle:i,spacing:n,row:r,hinge:s,portrait:a}=e,o=.5-i*n,d=a?.078:.068,A=a?.143:.165,h=s-.092;if(t<.24){const c=t/.24;return{x:re(.5,.356,A+.087,A,c),y:re(s+.061,s+.061,h,h,c)}}if(t<.414){const c=(t-.24)/.174;return{x:re(A,A-.063,d,d,c),y:re(h,h,.373,.482,c)}}if(t<.6){const c=(t-.414)/.186;return{x:re(d,d,o-n*.45,o,c),y:re(.482,.599,r-.053,r,c)}}const u=(t-.6)/.4,p=Math.max(0,1-4*u);return{x:o+2*i*n*u*(1-.274*p*p),y:r+.054*Math.sin(2*Math.PI*u)}}function qe(e,t,i,n,r,s){const{middle:a,spacing:o,cardWidth:d,row:A,portrait:h}=e,u=n.length-1,p=.6+.4*t/u,c=Math.max(0,(i-.035-(u-t)*.095)/.815),g=.085,f=c<p-g?c:p-g*(1-V((c-p+g)/(2*g)))**2,m=f/p,E=Us(e,f),C=T(p-.115,p,f),I=r?n[t].onPick:n[t].hover,v=.5+(t-a)*o,l=Math.max(0,d*.94-o);let k=0;for(let ce=0;ce<n.length;ce++){const De=t-ce,ot=r?n[ce].onPick:n[ce].hover;k+=Math.sign(De)*ot*Math.max(0,1.42-.42*Math.abs(De))}const b=1-I,M=s===null?0:C*b*(1-T(0,.15,r)),J=s??0,Z=J*(1.14+.123*t)+2.39*t,Y=J*(2.17-.092*t)+4.68*t,P=J*(.72+.069*t)+1.81*t,H=M*(.024*Math.sin(Z)+.012*Math.cos(Y)),le=M*(.0052*Math.cos(Z)+.0025*Math.sin(Y)),ye=Math.sin(Math.PI*T(.04,.68,f))*(1-C),He=T(.36,Math.min(.665,p),f),at=T(.38,Math.min(.7,p),f);return{t:m,focus:I,dest:v,x:E.x+k*l+M*.003*Math.sin(P),y:E.y+(A-E.y)*C+le-I*(h?.027:.031),depth:-3.25*(1-He)+.65*Math.sin(Math.PI*He)+I*.92,scale:(.5+.5*at)*(1+I*(h?.035:.095)),pitch:(-.08-.27*ye)*b+M*.027*Math.sin(Y+P*.5),yaw:(1.125-.52*ye)*b+M*(.032*Math.cos(P)+.015*Math.sin(Y)),roll:(-.012+.33*ye*Math.sin(2*Math.PI*(f-.23)))*b+H}}function Ns(e,t,i,n,r,s=null,a=null){if(!a)return qe(e,t,i,n,r,s);const{active:o,offset:d,face:A,step:h,row:u}=a,p=n.length,c=Ie(t-o,p),g=Ie(c-d,p),f=Math.abs(g),m=T(0,1,f),E=A*(1-.35*m)*(1-T(1.1,1.8,f)),C={t:1,focus:1-m,x:.5+g*h,y:u+.009*m,depth:-1.6*m,scale:E/e.cardWidth,pitch:-.06*m,yaw:-Math.sign(g)*.8*m,roll:.028*m*Math.sign(g)},I=T(.79,.98,i);if(I<1){const v=qe(e,e.middle+c,i,n,r,s);if(!I)return v;for(const l in C)C[l]=v[l]+(C[l]-v[l])*I}return C}const W=e=>Math.max(0,Math.min(1,e)),we=(e,t)=>Math.sin(e*83.17+t*41.81+1.35)*42739.34%1,Ge=[1,1,9],xe=[[79,119,222],[135,108,212],[50,74,171],[160,166,220],[64,100,195]],$e=[223,225,255];function Rs(e,t){const i=innerHeight>innerWidth,n=Math.max(Math.min(innerWidth,innerHeight)/10.25,Math.max(innerWidth,innerHeight)/19),r=innerWidth/(i?n:n*1.18),s=innerHeight/n,a=Math.round(r/2),o=Math.round(s/2),d=document.createElement("canvas");d.width=2*a+1,d.height=2*o+1;const A=d.getContext("2d"),h=A.createImageData(d.width,d.height),u=[];let p=0;for(let v=-o;v<=o;v++)for(let l=-a;l<=a;l++){const k=l===0&&v===0,b=k?0:Math.max(.47,Math.hypot(l,v)+.58*we(l,v)-.28),M=k?$e:xe[Math.floor(Math.abs(we(l+18,v))*xe.length)];u.push({start:b,tint:M}),p=Math.max(p,b)}const c=i?34:40,g=34;e.width=2*Math.round(r*c/2),e.height=2*Math.round(s*g/2);const f=d.width*c,m=d.height*g,E=(e.width-f)/2,C=(e.height-m)/2,I=t.createLinearGradient(0,0,0,g);for(const[v,l]of[[0,.16],[.045,0],[.55,0],[.59,.085],[.64,0],[.97,0],[1,.1]])I.addColorStop(v,"rgba(0,0,36,"+l+")");return v=>{const l=v*(p+3.1),k=h.data;for(let b=0;b<u.length;b++){const{start:M,tint:J}=u[b],Z=l-M,Y=W(Z/(M===0?.92:1.55))**1.45,P=W((Z-1.35)/1.08);for(let H=0;H<3;H++){const le=J[H]+($e[H]-J[H])*P;k[b*4+H]=Ge[H]+Y*(le-Ge[H])}k[b*4+3]=255*W((3.1-Z)/1.65)}A.putImageData(h,0,0),t.clearRect(0,0,e.width,e.height),t.save(),t.translate(E,C),t.imageSmoothingEnabled=!1,t.drawImage(d,0,0,f,m),t.globalCompositeOperation="lighter",t.imageSmoothingEnabled=!0,t.globalAlpha=.12,t.drawImage(d,0,0,f,m),t.globalCompositeOperation="source-atop",t.globalAlpha=1,t.fillStyle=I;for(let b=0;b<d.height;b++)t.fillRect(0,0,f,g),t.translate(0,g);t.restore()}}function Hs(e,t){const i=e.getContext("2d");let n,r,s=0,a;window.addEventListener("resize",()=>{n=null});function o(){a.hidden=!0,a.inert=!1,a.style.clipPath="",a=null,e.hidden=!0,delete e.dataset.phase}function d(h,u){if(t.matches||!i){u();return}a=h,a.inert=!0,u(),n=null;const p=Math.max(innerWidth,innerHeight)/36,c=e.width=Math.max(1,Math.round(innerWidth/p)),g=e.height=Math.max(1,Math.round(innerHeight/p)),f=[...xe,$e].map(C=>"rgb("+C.join(",")+")");e.dataset.phase="sweeping",e.hidden=!1;const m=performance.now();function E(C){const I=W((C-m)/480);if(I===1||t.matches){o();return}const v=I*(g+5)-2.5;a.style.clipPath="inset("+100*W(v/g)+"% 0 0)",i.clearRect(0,0,c,g);for(let l=Math.max(0,Math.floor(v-3));l<Math.min(g,v+3);l++)for(let k=0;k<c;k++){const b=Math.abs(l+.5-v+.84*we(k,l)),M=W((2.04-b)/.68);M&&(i.globalAlpha=M,i.fillStyle=f[Math.floor(Math.abs(we(k+18,l))*f.length)],i.fillRect(k,l,1,1))}r=requestAnimationFrame(E)}E(m)}function A(h,u=310,p=370){cancelAnimationFrame(r),a&&o();const c=performance.now(),g=s;let f;e.hidden=!1,e.dataset.phase="closing";function m(E){const C=t.matches||!i;if(f===void 0&&(s=C||!u?0:W(g-(E-c)/u),s===0&&(f=E,e.dataset.phase="opening",h(E))),f!==void 0&&(s=C?1:W((E-f)/p)),f!==void 0&&s===1){e.hidden=!0,delete e.dataset.phase;return}n??=Rs(e,i),n(s),r=requestAnimationFrame(m)}m(c)}return{play:A,sweep:d,get busy(){return!e.hidden}}}function Ds(e){const t=document.createElement("canvas");t.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",t.setAttribute("aria-hidden","true"),e.prepend(t);const i=t.getContext("2d",{alpha:!1});function n(){const s=640/Math.max(innerWidth,innerHeight),a=t.width=Math.max(1,Math.round(innerWidth*s)),o=t.height=Math.max(1,Math.round(innerHeight*s)),d=g=>{i.fillStyle=g,i.fillRect(0,0,a,o)},A=i.createLinearGradient(0,0,a*.52,o);A.addColorStop(0,"#cedff5"),A.addColorStop(.48,"#deebfb"),A.addColorStop(1,"#b7cfea"),d(A);const h=Math.min(.74,.73*a/o),u=(a+h*o)/(1+h*h),p=i.createLinearGradient(0,o,u,o-u*h);for(const[g,f]of[[0,0],[.16,0],[.23,.14],[.31,.75],[.41,.91],[.49,.22],[.54,.025],[.63,.57],[.73,.33],[.83,0]])p.addColorStop(g,"rgba(255,252,244,"+f+")");d(p);const c=i.createRadialGradient(a*.19,-o*.09,0,a*.19,-o*.09,Math.hypot(a,o)*.72);c.addColorStop(0,"#fffdf0e3"),c.addColorStop(.46,"#ffffff40"),c.addColorStop(1,"#ffffff00"),d(c)}n(),window.addEventListener("resize",n);let r;return function(a){const o=1-T(0,.67,a);o!==r&&(t.style.opacity=r=o)}}const B=e=>document.getElementById(e),Q=matchMedia("(prefers-reduced-motion: reduce)"),G=Hs(B("pixels"),Q),Ps=B("stage"),Ts=B("sky"),Ys=Ds(Ts),F=B("home"),x=B("project"),K=B("about"),Be=B("landing"),Ae=B("library"),et=["Show projects · Drag to rotate","Open Decadriver and eject card","Activate PS5 DualSense controller","Activate Spark Lens","Spin Coca-Cola Zero Sugar can",...R.map(e=>"Insert "+e.name)],X=et.map(()=>({rx:0,ry:0,target:0,hover:0,pose:0,hold:0,spin:0,spun:0})),Fs=(e,t)=>{const i=document.createElement("button");return i.setAttribute("aria-label",t),B(e).appendChild(i),i},pe=et.map((e,t)=>Fs(t<5?"model-buttons":"cartridges",e)),j=pe.slice(5),ae=B("cartridges"),ee=X.slice(5),Js=R.findIndex(e=>e.id==="zkme");let D,z=Math.max(0,Js),S,te=-1/0,$=0,ze=!1,w,U,Se=!1,tt=!1,N=0,Ze=0,Ke=0,Qe=0,Ee=0,_=0;const Os=document.title;history.scrollRestoration="manual";function y(){!Ze&&!F.hidden&&!F.inert&&!document.hidden&&D&&(Ze=requestAnimationFrame(js))}function ie(e){if(U=null,document.hidden||e?.type==="blur"||e?.type==="pointerleave"){for(const t of ee)t.target=0;D?.pausePreview?.()}for(let t=1;t<=4;t++)X[t].hold=0,X[t].target=0;S&&me({pointerId:S.id}),y()}window.addEventListener("blur",ie);document.documentElement.addEventListener("pointerleave",ie);window.addEventListener("resize",ie);function js(e){if(Ze=0,F.hidden||F.inert||document.hidden)return;const t=Math.min(.07,(e-Ke)/1e3),i=$?1:qs(),n=Q.matches?1:V((e-te)/2340),r=Q.matches||D.static?180:3400,s=$?V((e-$)/r):0,a=T(.45,.61,s),o=n===1&&!S&&!U&&!w?.offset&&!$&&Math.abs(i-_)<.001,d=_>.88,A=X.some(v=>!N&&v.hover!==v.target||v.pose>0&&v.pose<1||v.hold||v.spun);if(o&&!A&&!Q.matches&&!K.open&&t<.03&&(_<.001||d)){y();return}Ke=e,Qe+=Q.matches?0:t;const h=Math.min(t*.69,Math.abs(i-_)*(1-Math.exp(-t*12)));_=Q.matches||$?i:_+Math.sign(i-_)*h,Math.abs(_-i)<8e-4&&(_=i),N=tt&&_===1&&i===1&&!$&&!G.busy&&!Q.matches&&!K.open&&!ee.some(v=>v.target)?N+t:0;const p=Xe(N,j.length);let c=!1;w&&!U&&w.offset&&(w.offset*=Math.exp(-t*19),Q.matches||Math.abs(w.offset)<.001?w.offset=0:c=!0);for(const[v,l]of X.entries()){if(v>=1&&v<=3){(i>.01||K.open||$||n<.45)&&(l.hold=l.target=0),e>=l.hold&&(l.hold=0);const M=l.target||l.hold?1:0,J=v===2?.34:.95;l.pose=Q.matches?M:V(l.pose+t*(M?1:-1.43)/J);const Z=l.pose===1?"open":l.pose===0?"rest":M?"opening":"closing";pe[v].dataset.pose!==Z&&(pe[v].dataset.pose=Z),(l.pose!==M||l.hold)&&(c=!0)}const k=Q.matches?1:1-Math.exp(-t*12),b=v-5===p.index?p.focus:l.hold?1:l.target;if(l.hover+=(b-l.hover)*k,!l.hold&&Math.abs(b-l.hover)<1e-4&&(l.hover=b),v!==S?.i){const M=Q.matches?0:Math.exp(-t*5.9);l.rx*=M,l.ry*=M}if(l.spun){const M=V((e-l.spun)/810);l.spin=2*Math.PI*(1-(1-M)**3),M>=1&&(l.spun=l.spin=0)}(l.spun||Math.abs(l.hover-b)+Math.abs(l.rx)+Math.abs(l.ry)>1e-4)&&(c=!0)}Be.style.opacity=1-T(0,.31,_),Be.inert!==_>.23&&(Be.inert=_>.23),B("return").style.opacity=T(.72,1,_)*(1-T(0,.14,s));const g=_<.985||!!$;Ae.inert!==g&&(Ae.inert=g),a===1&&!ze&&(ze=!0,B("status").textContent=R[z].name+" inserted");const f=Q.matches?null:Qe;Q.matches?Ee=0:n>.8&&_<=.6&&!K.open&&(Ee+=t),Ys(_);const m=w&&!s?(z+Math.round(w.offset)+j.length)%j.length:p.index??z,E=ee[z],C=!g&&!Q.matches&&!G.busy&&!K.open&&(w?!U&&!w.offset:p.index!==null||E.target===1&&E.hover>.5);if(D.draw({time:Qe,idleTime:f,gameTime:Ee,opening:n,progress:_,load:Q.matches?0:s,insertion:a,active:z,screen:m,motion:X,cardMotion:ee,preview:C,carousel:w}),s>=.41&&s<1&&x.hidden&&!D.static&&!Q.matches&&(x.inert=!0,Re(R[z],z),x.hidden=!1),n===1&&!$&&!document.body.dataset.ready&&(document.body.dataset.ready="true"),s===1&&!G.busy){G.sweep(F,()=>{location.hash!=="#projects"&&history.replaceState(null,"","#projects"),history.pushState({fromLibrary:!0},"","#/project/"+R[z].id),oe()});return}const I=!Q.matches&&!K.open&&(d||_<=.6);($||n<1||_!==i||c||I)&&y()}function qs(){const e=Math.max(1,document.documentElement.scrollHeight-innerHeight);return scrollY>=e-1?1:V(scrollY/e)}function fe(e){if($)return;ie(),te=-1/0;const t=e?"#projects":location.href.split("#")[0];history.replaceState(null,"",t),window.scrollTo({top:e?innerHeight:0,behavior:Q.matches?"instant":"smooth"}),y()}function it(e){if(!($||_<.84||!D||G.busy)){z=e,R[e].strip&&xs(R[e].id),te=-1/0,ze=!1;for(const t of ee)t.onPick=t.hover;if($=performance.now(),F.classList.add("busy"),B("controls").inert=!0,B("status").textContent="Inserting "+R[e].name,y(),!D.static&&!Q.matches){const t=$,i=()=>{$!==t||!x.hidden||(x.inert=!0,Re(R[e],e))};window.requestIdleCallback?requestIdleCallback(i,{timeout:800}):setTimeout(i,350)}}}function Ue(){w&&(w.active=z),j.forEach((e,t)=>{const i=w&&t!==z;e.tabIndex=i?-1:0,e.setAttribute("aria-label",(i?"Show ":"Insert ")+R[t].name),w&&!i?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current")})}function rt(){const e=matchMedia("(pointer: coarse)").matches;w=Ss(innerWidth,innerHeight,e),tt=Ne(innerWidth,e),N=0,ae.classList.toggle("carousel",!!w);for(const t of ee)t.target=t.hover=0;Ue()}rt();window.addEventListener("resize",rt);function ne(e){$||(N=0,w&&(w.offset-=Ie(e-z,j.length),B("status").textContent=R[e].name+", "+(e+1)+" of "+j.length),z=e,w?Ue():ee.forEach((t,i)=>{t.target=i===e?1:0}),y())}ae.onpointerdown=e=>{!w||!e.isPrimary||e.button!==0||$||Ae.inert||(Se=!1,U={id:e.pointerId,x:e.clientX,y:e.clientY,start:e.timeStamp,offset:w.offset})};ae.onpointermove=e=>{if(U?.id!==e.pointerId)return;const t=e.clientX-U.x,i=e.clientY-U.y;if(!U.moved){if(Math.hypot(t,i)<8)return;if(Se=!0,Math.abs(i)>=Math.abs(t)){U=null,y();return}U.moved=!0,ae.setPointerCapture(e.pointerId)}w.offset=Math.max(-1,Math.min(1,U.offset-t/(innerWidth*w.step))),y()};ae.onpointerup=e=>{if(U?.id!==e.pointerId)return;const{moved:t,x:i,start:n}=U;U=null;const r=i-e.clientX,s=Math.abs(r)>16&&Math.abs(r)/Math.max(1,e.timeStamp-n)>.42;t&&(s||Math.abs(r)>.26*innerWidth*w.step)?ne((z+Math.sign(r)+j.length)%j.length):y()};ae.onpointercancel=e=>{U?.id===e.pointerId&&(U=null,y())};function me(e){if(!S||S.id!==e.pointerId)return;const{i:t,moved:i}=S,n=pe[t];if(n.classList.remove("dragging"),n.hasPointerCapture(e.pointerId)&&n.releasePointerCapture(e.pointerId),i){const r=X[t];r.ry=Math.atan2(Math.sin(r.ry),Math.cos(r.ry)),n.dataset.moved="true"}S=null,y()}pe.forEach((e,t)=>{const i=X[t];t>=5&&e.classList.add("pick"),e.onpointerenter=n=>{n.pointerType==="touch"||S||t>=5&&w||(i.target=1,t>=5?ne(t-5):y())},e.onpointerleave=()=>{e.matches(":focus-visible")||(i.target=0),y()},e.onfocus=()=>{!e.matches(":focus-visible")||t>=5&&w||(t>=5?ne(t-5):t&&(i.target=1,y()))},e.onblur=()=>{e.matches(":hover")||(i.target=0,y())},e.onpointerdown=n=>{if(!(S||!n.isPrimary||n.button!==0)){if(delete e.dataset.moved,t>=5){w||ne(t-5);return}e.setPointerCapture(n.pointerId),e.classList.add("dragging"),S={i:t,id:n.pointerId,x:n.clientX,y:n.clientY,moved:!1},y()}},e.onpointermove=n=>{if(!S||S.id!==n.pointerId)return;const r=n.clientX-S.x,s=n.clientY-S.y;Math.hypot(r,s)<5&&!S.moved||(te=-1/0,S.moved=!0,i.rx=Math.max(-1.95,Math.min(1.95,s*.0095)),i.ry=r*Math.PI/Math.min(innerWidth*.47,326),y())},e.onpointerup=me,e.onlostpointercapture=me,e.onpointercancel=n=>{i.target=0,me(n),y()},e.onclick=n=>{if(n.detail&&e.dataset.moved){delete e.dataset.moved;return}if(!t)fe(!0);else if(t>=5){if(w&&n.detail&&Se)return;w&&z!==t-5?ne(t-5):it(t-5)}else t===4?Q.matches||(i.spun=performance.now()):(n.pointerType==="touch"||!i.target)&&(i.hold=performance.now()+2200),y()}});B("scroll").onclick=()=>fe(!0);B("return").onclick=()=>fe(!1);zt(K,B("about-button"),ie,y);function Gs(e){!_&&!scrollY&&!F.hidden&&!D.static&&!Q.matches&&(te=e+535),y()}let Ve,se,ke,st=!1;function Re(e,t){if(Ve!==e){if(se?.(),se=null,ke=null,Ve=e,!e){x.replaceChildren();return}if(x.style.setProperty("--accent",e.accent),x.style.setProperty("--tint",e.accent+"52"),e.id==="zkme")se=xi(x);else if(e.id==="intention")se=ns(x);else if(e.strip){const i=zs(x,e,Q);se=i.destroy,ke=i.jump}else x.innerHTML=`
    <div class="project-nav">
      <button id="back">← All projects</button>
      <button id="next">Next project →</button>
    </div>
    <div class="project-body">
      <div>
        <small>0${t+1} &nbsp;/&nbsp; ${e.type} &nbsp;·&nbsp; ${e.year}</small>
        <h1>${e.name}</h1>
        <p class="lead">${e.line}</p><p>${e.story}</p>
        <div class="palette" aria-label="Project palette">${e.palette.map(i=>'<i style="background:'+i+'" title="'+i+'"></i>').join("")}</div>
      </div>
      <img src="${e.image}" width="300" height="200" alt="${e.name} pixel artwork" style="height:auto" />
    </div>`}}function nt(){history.state?.fromLibrary?history.back():G.play(()=>{history.replaceState(null,"","#projects"),oe()})}function oe(){K.open&&K.close(),ie(),D?.pausePreview?.();const e=s=>location.hash==="#/project/"+s.id,t=vt.find(e),i=t?t.slot-1:R.findIndex(s=>e(s)||s.strip?.some(e)),n=!x.hidden&&!x.inert,r=t??R[i];x.hidden=i===-1,x.inert=!1,Re(r,i),F.hidden=!x.hidden&&!F.inert,$=0,N=0;for(const s of ee)s.target=s.hover=0;if(F.classList.remove("busy"),B("controls").inert=!1,x.hidden)!D&&!st&&Ks(),w&&(w.offset=0,Ue()),document.title=Os,_=location.hash==="#projects"||n?1:0,n&&(te=-1/0),scrollTo(0,innerHeight*_),n&&(Ae.inert=!1,j[z].hidden=!1,j[z].focus({preventScroll:!0})),D?.resize(),y();else{document.body.dataset.ready="true",z=i,document.title=r.name+" — LIULIU";const s=B("back");s&&(s.onclick=nt);const a=B("next");a&&(a.onclick=()=>G.play(()=>{history.replaceState(history.state,"","#/project/"+R[(i+1)%R.length].id),oe()})),ke?ke(r.strip.find(e).id):scrollTo(0,0),x.focus({preventScroll:!0})}}window.addEventListener("popstate",()=>{D||!x.hidden?G.play(oe):oe()});window.addEventListener("scroll",()=>{scrollY>4&&(te=-1/0),y()},{passive:!0});window.addEventListener("resize",()=>{F.hidden||F.inert||(D?.resize(),y())});document.addEventListener("visibilitychange",ie);Q.onchange=y;document.addEventListener("keydown",e=>{if(K.open||$)return;if(!x.hidden){e.key==="Escape"&&nt();return}if(G.busy)return;const t=Xe(N,j.length).index??z;if(e.key==="Escape"&&fe(!1),!Ae.inert&&["ArrowRight","ArrowLeft"].includes(e.key)){e.preventDefault();const i=(t+(e.key==="ArrowLeft"?-1:1)+R.length)%R.length;ne(i),j[i].focus({preventScroll:!0})}e.key==="Enter"&&e.target===document.body&&(_>.85?it(t):fe(!0))});async function Ks(){st=!0;try{const{createScene:e}=await Te(async()=>{const{createScene:t}=await import("./scene-DxC1NMKr.js");return{createScene:t}},__vite__mapDeps([0,1,2,3]),import.meta.url);D=await e(Ps)}catch(e){console.error(e)}if(!D){const{fallback:e}=await Te(async()=>{const{fallback:t}=await import("./fallback-DBtJwYfs.js");return{fallback:t}},__vite__mapDeps([4,3,1,2]),import.meta.url);D=await e(y)}!F.hidden&&B("pixels").dataset.phase==="boot"?G.play(Gs,0,830):y()}oe();F.hidden&&(se?(B("pixels").hidden=!0,delete B("pixels").dataset.phase):G.play(()=>{},0,350));export{V as a,Ws as c,Ns as f,Ei as l,R as p,T as s,Vs as v};
