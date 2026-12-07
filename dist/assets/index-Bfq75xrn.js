const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/workWorld-DYjh9030.js","assets/three.module-CKw2FmzU.js","assets/threeBackground-CgY9i4mr.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const Te="modulepreload",Ce=function(s){return"/"+s},me={},be=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let c=function(p){return Promise.all(p.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),o=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));i=c(t.map(p=>{if(p=Ce(p),p in me)return;me[p]=!0;const u=p.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${d}`))return;const g=document.createElement("link");if(g.rel=u?"stylesheet":Te,u||(g.as="script"),g.crossOrigin="",g.href=p,o&&g.setAttribute("nonce",o),document.head.appendChild(g),u)return new Promise((x,v)=>{g.addEventListener("load",x),g.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${p}`)))})}))}function a(c){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=c,window.dispatchEvent(r),!r.defaultPrevented)throw c}return i.then(c=>{for(const r of c||[])r.status==="rejected"&&a(r.reason);return e().catch(a)})};class Me{constructor(){this.enabled=!0,this.volume=.35,this.ctx=null,this.masterGain=null,this.worldAudio=null}init(){if(!this.ctx&&typeof window<"u"){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?this.volume:0,this.masterGain.connect(this.ctx.destination))}}toggleSound(){return this.enabled=!this.enabled,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.enabled?this.volume:0,this.ctx.currentTime,.04),this.enabled}setVolume(e){return this.volume=Math.min(1,Math.max(0,Number(e))),Number.isFinite(this.volume)||(this.volume=.35),this.masterGain&&this.ctx&&this.enabled&&this.masterGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.04),this.volume}startWorldAmbience(){if(!this.enabled||this.worldAudio||(this.init(),!this.ctx||!this.masterGain))return;const e=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),t=e.getChannelData(0);for(let o=0;o<t.length;o+=1)t[o]=(Math.random()*2-1)*.18;const n=this.ctx.createBufferSource();n.buffer=e,n.loop=!0;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=420;const a=this.ctx.createGain();a.gain.value=.05,n.connect(i),i.connect(a),a.connect(this.masterGain);const c=this.ctx.createOscillator();c.type="sine",c.frequency.value=58;const r=this.ctx.createGain();r.gain.value=.018,c.connect(r),r.connect(this.masterGain),n.start(),c.start(),this.worldAudio={noise:n,filter:i,noiseGain:a,drone:c,droneGain:r,region:"lowlands"},this.ctx.resume().catch(o=>{console.error("Unable to start Signal Ridge ambience:",o)})}setWorldRegion(e,t=0){if(!this.worldAudio||!this.ctx)return;const n={lowlands:{cutoff:420,drone:58,noise:.035},riverlands:{cutoff:780,drone:72,noise:.075},ashen:{cutoff:250,drone:49,noise:.028},ashenCoast:{cutoff:880,drone:66,noise:.068},fossil:{cutoff:1100,drone:64,noise:.06},signal:{cutoff:560,drone:82,noise:.048},highPass:{cutoff:1350,drone:92,noise:.065},motorYard:{cutoff:340,drone:54,noise:.025}},i=n[e]??n.lowlands,a=this.ctx.currentTime;this.worldAudio.filter.frequency.setTargetAtTime(i.cutoff,a,1.4),this.worldAudio.drone.frequency.setTargetAtTime(i.drone,a,1.4),this.worldAudio.noiseGain.gain.setTargetAtTime(i.noise+Math.min(.035,Math.abs(t)*.001),a,.5),this.worldAudio.region=e}stopWorldAmbience(){this.worldAudio&&(this.worldAudio.noise.stop(),this.worldAudio.drone.stop(),this.worldAudio=null)}playKeySound(){if(this.enabled&&(this.init(),!!this.ctx))try{const e=this.ctx.createOscillator(),t=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(600+Math.random()*200,this.ctx.currentTime),t.gain.setValueAtTime(.015,this.ctx.currentTime),t.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+.04),e.connect(t),t.connect(this.masterGain),e.start(),e.stop(this.ctx.currentTime+.04)}catch{}}playWindowOpen(){if(this.enabled&&(this.init(),!!this.ctx))try{const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(320,e),t.frequency.exponentialRampToValueAtTime(640,e+.12),n.gain.setValueAtTime(.04,e),n.gain.exponentialRampToValueAtTime(.001,e+.14),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.14)}catch{}}playWindowClose(){if(this.enabled&&(this.init(),!!this.ctx))try{const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(520,e),t.frequency.exponentialRampToValueAtTime(260,e+.1),n.gain.setValueAtTime(.03,e),n.gain.exponentialRampToValueAtTime(.001,e+.1),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.1)}catch{}}playSuccess(){if(this.enabled&&(this.init(),!!this.ctx))try{[440,554.37,659.25,880].forEach((t,n)=>{const i=this.ctx.currentTime+n*.08,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(t,i),c.gain.setValueAtTime(.05,i),c.gain.exponentialRampToValueAtTime(.001,i+.18),a.connect(c),c.connect(this.masterGain),a.start(i),a.stop(i+.18)})}catch{}}playHonk(){if(this.enabled&&(this.init(),!!this.ctx))try{const e=this.ctx.currentTime;[380,475].forEach(t=>{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(t,e),i.gain.setValueAtTime(.06,e),i.gain.exponentialRampToValueAtTime(.001,e+.22),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+.22)})}catch{}}playCrash(){if(this.enabled&&(this.init(),!!this.ctx))try{const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(140,e),t.frequency.exponentialRampToValueAtTime(40,e+.15),n.gain.setValueAtTime(.12,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.16)}catch{}}playDiscovery(){if(this.enabled&&(this.init(),!!this.ctx))try{const e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((t,n)=>{const i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(t,e+n*.05),a.gain.setValueAtTime(.05,e+n*.05),a.gain.exponentialRampToValueAtTime(1e-4,e+n*.05+.3),i.connect(a),a.connect(this.masterGain),i.start(e+n*.05),i.stop(e+n*.05+.3)})}catch{}}playSignal(e){if(!this.enabled||(this.init(),!this.ctx))return;const n={trailhead:392,crossing:440,settlement:494,bones:523.25,signal:587.33,"high-pass":659.25}[e];if(!n)return;const i=this.ctx.currentTime,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(n*.72,i),a.frequency.exponentialRampToValueAtTime(n,i+.32),c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(.08,i+.08),c.gain.exponentialRampToValueAtTime(1e-4,i+1.25),a.connect(c),c.connect(this.masterGain),a.start(i),a.stop(i+1.26)}playWhoosh(){if(this.enabled&&(this.init(),!!this.ctx))try{const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(200,e),t.frequency.exponentialRampToValueAtTime(450,e+.12),n.gain.setValueAtTime(.03,e),n.gain.exponentialRampToValueAtTime(.001,e+.15),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.15)}catch{}}}const q=new Me;class Pe{constructor(e,t){var n,i;this.desktop=e,this.dock=(n=t==null?void 0:t.classList)!=null&&n.contains("os-dock-container")?t:((i=t==null?void 0:t.closest)==null?void 0:i.call(t,".os-dock-container"))||document.querySelector(".os-dock-container"),this.windows=new Map,this.activeWindow=null,this.highestZIndex=100,this.cascadeOffset=0,window.addEventListener("resize",()=>this.constrainWindowsToViewport())}createWindow({id:e,title:t,iconSvg:n,content:i,width:a=850,height:c=580,isTerminal:r=!1}){if(this.windows.has(e)){const b=this.windows.get(e);return b.closeTimer!==null&&(clearTimeout(b.closeTimer),b.closeTimer=null,b.element.classList.remove("is-closing")),this.focusWindow(e),this.restoreWindow(e),b}const o=document.createElement("div"),p=["projects","resume","contact"].includes(e),u=e==="projects";o.className=`os-window ${r?"terminal-window-style":""} ${p?"portfolio-workspace":""} ${u?"portfolio-immersive-workspace":""}`,o.id=`win-${e}`;const d=window.innerWidth,g=window.innerHeight;let x=Math.min(a,d-32),v=Math.min(c,g-100),k,P;u?(x=d,v=g,k=0,P=0):(k=Math.max(20,Math.floor((d-x)/2)+this.cascadeOffset),P=Math.max(40,Math.floor((g-v)/2-20)+this.cascadeOffset),this.cascadeOffset=(this.cascadeOffset+24)%120),o.style.width=`${x}px`,o.style.height=`${v}px`,o.style.left=`${k}px`,o.style.top=`${P}px`,this.highestZIndex+=1,o.style.zIndex=this.highestZIndex,o.innerHTML=`
      <div class="window-header">
        <div class="window-title">
          <span class="window-title-icon">${n||""}</span>
          <span class="window-title-text">${t}</span>
        </div>

        <div class="window-actions">
          <button class="window-action-btn" type="button" aria-label="Minimize window" title="Minimize to Dock" data-action="minimize">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><path d="M5 12h14"></path></svg>
          </button>
          <button class="window-action-btn" type="button" aria-label="Maximize window" title="Maximize / Restore" data-action="maximize">
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><rect x="5" y="5" width="14" height="14" rx="1"></rect></svg>
          </button>
          <button class="window-action-btn window-action-close" type="button" aria-label="Close window" title="Close Window" data-action="close">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><path d="m6 6 12 12M18 6 6 18"></path></svg>
          </button>
        </div>
      </div>

      <div class="window-body">
        ${typeof i=="string"?i:""}
      </div>

      <div class="window-resize-handle"></div>
    `,typeof i!="string"&&i instanceof HTMLElement&&o.querySelector(".window-body").appendChild(i),this.desktop.appendChild(o);const C={id:e,title:t,iconSvg:n,element:o,preferredWidth:a,preferredHeight:c,isMaximized:!1,isMinimized:!1,closeTimer:null,prevBounds:null};return this.windows.set(e,C),this.setupWindowEvents(C),this.focusWindow(e),this.updateDockState(),q.playWindowOpen(),C}constrainWindowsToViewport(){this.windows.forEach(e=>{const{element:t}=e;if(e.isMaximized||t.style.width.startsWith("calc("))return;const n=Math.min(e.preferredWidth,window.innerWidth-16),i=Math.min(e.preferredHeight,window.innerHeight-80),a=t.classList.contains("portfolio-immersive-workspace"),c=a?Math.max(8,Math.floor((window.innerWidth-n)/2)):Math.min(Math.max(8,parseFloat(t.style.left)||0),window.innerWidth-n-8),r=a?Math.max(36,Math.floor((window.innerHeight-i)/2-20)):Math.min(Math.max(36,parseFloat(t.style.top)||0),window.innerHeight-i-44);t.style.width=`${n}px`,t.style.height=`${i}px`,t.style.left=`${c}px`,t.style.top=`${r}px`})}setupWindowEvents(e){const{id:t,element:n}=e,i=n.querySelector(".window-header");n.addEventListener("mousedown",()=>this.focusWindow(t)),i.addEventListener("click",f=>{const O=f.target.closest("button");if(!O)return;const N=O.dataset.action;N==="close"&&this.closeWindow(t),N==="minimize"&&this.minimizeWindow(t),N==="maximize"&&this.toggleMaximize(t)}),i.addEventListener("dblclick",f=>{f.target.closest("button")||this.toggleMaximize(t)});let a=!1,c,r,o,p;const u=f=>{f.target.closest("button")||e.isMaximized||(a=!0,c=f.clientX||f.touches&&f.touches[0].clientX,r=f.clientY||f.touches&&f.touches[0].clientY,o=parseInt(n.style.left,10)||0,p=parseInt(n.style.top,10)||0,n.classList.add("is-dragging"),document.addEventListener("mousemove",d),document.addEventListener("mouseup",g),document.addEventListener("touchmove",d),document.addEventListener("touchend",g))},d=f=>{if(!a)return;const O=f.clientX||f.touches&&f.touches[0].clientX,N=f.clientY||f.touches&&f.touches[0].clientY,K=O-c,Q=N-r;let D=o+K,E=p+Q;E=Math.max(34,E),D=Math.max(-n.offsetWidth+80,Math.min(D,window.innerWidth-80)),n.style.left=`${D}px`,n.style.top=`${E}px`},g=()=>{a&&(a=!1,n.classList.remove("is-dragging"),document.removeEventListener("mousemove",d),document.removeEventListener("mouseup",g),document.removeEventListener("touchmove",d),document.removeEventListener("touchend",g))};i.addEventListener("mousedown",u),i.addEventListener("touchstart",u,{passive:!0});const x=n.querySelector(".window-resize-handle");let v=!1,k,P;const C=f=>{e.isMaximized||(f.stopPropagation(),v=!0,c=f.clientX,r=f.clientY,k=n.offsetWidth,P=n.offsetHeight,document.addEventListener("mousemove",b),document.addEventListener("mouseup",W))},b=f=>{if(!v)return;const O=Math.max(360,k+(f.clientX-c)),N=Math.max(260,P+(f.clientY-r));n.style.width=`${O}px`,n.style.height=`${N}px`},W=()=>{v=!1,document.removeEventListener("mousemove",b),document.removeEventListener("mouseup",W)};x.addEventListener("mousedown",C)}focusWindow(e){const t=this.windows.get(e);!t||t.element.classList.contains("is-closing")||(this.highestZIndex+=1,t.element.style.zIndex=this.highestZIndex,this.windows.forEach(n=>{n.element.classList.remove("active-window")}),t.element.classList.add("active-window"),this.activeWindow=e,this.updateImmersiveState(),this.updateDockState())}toggleMaximize(e){const t=this.windows.get(e);t&&(t.isMaximized?(t.element.style.width=`${t.prevBounds.width}px`,t.element.style.height=`${t.prevBounds.height}px`,t.element.style.left=`${t.prevBounds.left}px`,t.element.style.top=`${t.prevBounds.top}px`,t.element.classList.remove("is-maximized"),t.isMaximized=!1):(t.prevBounds={width:t.element.offsetWidth,height:t.element.offsetHeight,left:parseInt(t.element.style.left,10),top:parseInt(t.element.style.top,10)},t.element.style.left="0px",t.element.style.top="36px",t.element.style.width="100vw",t.element.style.height="calc(100vh - 96px)",t.element.classList.add("is-maximized"),t.isMaximized=!0))}minimizeWindow(e){const t=this.windows.get(e);if(t){if(t.element.classList.add("is-minimized"),t.isMinimized=!0,this.activeWindow===e){const n=[...this.windows.values()].filter(i=>i.id!==e&&!i.isMinimized&&!i.element.classList.contains("is-closing")).sort((i,a)=>Number(a.element.style.zIndex)-Number(i.element.style.zIndex))[0];this.activeWindow=n?n.id:null}this.updateImmersiveState(),this.updateDockState(),q.playWindowClose()}}restoreWindow(e){const t=this.windows.get(e);t&&(t.element.classList.remove("is-minimized"),t.isMinimized=!1,this.focusWindow(e))}closeWindow(e){const t=this.windows.get(e);!t||t.element.classList.contains("is-closing")||(t.element.classList.add("is-closing"),q.playWindowClose(),t.closeTimer=setTimeout(()=>{if(t.closeTimer=null,this.windows.get(e)===t){if(t.element.parentNode&&t.element.parentNode.removeChild(t.element),this.windows.delete(e),this.updateDockState(),this.onWindowClosed&&this.onWindowClosed(e),this.activeWindow===e){const n=[...this.windows.values()].filter(i=>!i.isMinimized&&!i.element.classList.contains("is-closing")).sort((i,a)=>Number(a.element.style.zIndex)-Number(i.element.style.zIndex))[0];n?this.focusWindow(n.id):this.activeWindow=null}this.updateImmersiveState(),this.updateDockState()}},200))}updateImmersiveState(){const e=this.activeWindow&&this.windows.get(this.activeWindow),t=!!(e&&!e.isMinimized&&!e.element.classList.contains("is-closing")&&e.element.classList.contains("portfolio-immersive-workspace"));this.desktop.classList.toggle("immersive-experience-active",t)}updateDockState(){if(!this.dock)return;this.dock.querySelectorAll("[data-launch-app]").forEach(t=>{const n=t.dataset.launchApp,i=this.windows.get(n),a=!!(i&&!i.element.classList.contains("is-closing")),c=a&&this.activeWindow===n&&!i.isMinimized,r=a&&i.isMinimized;t.classList.toggle("is-open",a),t.classList.toggle("is-active",c),t.classList.toggle("is-minimized",r),c?t.setAttribute("aria-current","true"):t.removeAttribute("aria-current")})}}const S={personal:{name:"Aditya Shinde",title:"Backend / Full-Stack Software Engineer",email:"aditya12rash@gmail.com",phone:"+91 93242 84783",location:"Virar, Maharashtra, India",githubUrl:"https://github.com/AdityaShinde-git",linkedinUrl:"https://linkedin.com/in/aditya-shinde-5a031b305",cgpa:"8.0 / 10",degree:"Bachelor of Science in Information Technology",university:"University of Mumbai",educationPeriod:"Aug 2022 – Apr 2025",summary:"Backend / Full Stack Developer with 1+ year of experience building web applications, REST APIs and database-driven systems with PHP/Laravel, CodeIgniter 4, Python/FastAPI and React. Built a Rust Change Data Capture (CDC) service syncing PostgreSQL to Neo4j, plus projects in database engines, inventory management and hybrid search."},experience:[{id:"vk-lalco",company:"V.K. Lalco",role:"Software Developer",period:"Jun 2026 – Present",status:"Current Role",technologies:["PHP","Laravel","MySQL","CodeIgniter","React","TypeScript"],highlights:["Built a centralized Update Management System in PHP/Laravel and MySQL that records module-level changes, responsible users and timestamps, giving every change an audit trail.","Implemented role-based access control (RBAC) across application modules, limiting features by user role.","Built update-completion emails with configurable recipients, CC/BCC and delivery-status tracking.","Delivered backend features, REST API integrations, database changes and validation, plus React/TypeScript enhancements, across existing Laravel and CodeIgniter modules; fixed production issues."]},{id:"volody",company:"Volody",role:"Software Developer Intern",period:"Mar 2026 – Jun 2026",status:"Internship",technologies:["PHP","Laravel","React","JavaScript","TypeScript","MySQL","PostgreSQL"],highlights:["Built and integrated REST APIs with CRUD operations, request validation and business logic using PHP/Laravel, React and MySQL/PostgreSQL.","Improved database queries and fixed application issues across MVC-based modules."]},{id:"k2s2",company:"K2S2 Digistrat",role:"Software Developer Intern",period:"Sep 2025 – Feb 2026",status:"Internship",technologies:["Rust","PostgreSQL","Neo4j","CodeIgniter 4","PHP","REST APIs"],highlights:["Built a Rust microservice that syncs PostgreSQL to a Neo4j graph database using Change Data Capture (CDC), reading changes from the Write-Ahead Log (WAL) and applying matching updates to the graph.","Designed YAML configuration that maps relational tables to Neo4j nodes and relationships, so sync rules are defined independently of application code.","Implemented event batching to execute WAL changes against Neo4j in bulk.","Built CodeIgniter 4 REST APIs and Lead Management System features (nested CRUD, relational data handling, validation); contributed database, backend and UI changes to the Railway Management System."]}],projects:[{id:"thesagra",title:"THESAGRA — Relational Database Engine",subtitle:"Relational database engine built from scratch",overview:"A relational database engine in Python with a custom SQL parser, execution layer, catalog and primary-key indexing. Includes page-based storage, transactions and write-ahead logging with crash recovery, plus a threaded TCP server with TLS, authentication, audit logging and a Python driver.",tech:["Python","SQL","TCP","WAL"],highlights:["Built a relational database engine in Python with a custom SQL parser, execution layer, catalog and primary-key indexing.","Implemented page-based storage, transactions and write-ahead logging (WAL) with crash recovery; added a threaded TCP server with TLS, authentication, audit logging and a Python driver."],github:"https://github.com/AdityaShinde-git/THESAGRA-",weight:100,source:"Resume · Projects"},{id:"stockroom",title:"Stockroom — Inventory and Order Management",subtitle:"Inventory and order management on THESAGRA",overview:"A FastAPI application covering products, suppliers, purchase orders, partial receiving, stock adjustments and stock-movement history, with THESAGRA as its database engine.",tech:["Python","FastAPI","Pydantic","JavaScript"],highlights:["Developed a FastAPI application covering products, suppliers, purchase orders, partial receiving, stock adjustments and stock-movement history, with THESAGRA as its database engine.","Added workspace role permissions, password authentication, sessions, CSRF protection and idempotent order workflows."],github:"https://github.com/AdityaShinde-git/stockroom",liveUrl:"https://stockroom-production-ac27cb95.up.railway.app",weight:92,source:"Resume · Projects"},{id:"mnemosyne",title:"Mnemosyne — Knowledge Management and Retrieval",subtitle:"Knowledge management with hybrid search",overview:"A knowledge-management app with revision history; ingests documents and URLs through a PostgreSQL-backed job queue, background workers, embeddings and retries. Hybrid search combines PostgreSQL full-text search and pgvector similarity with Reciprocal Rank Fusion.",tech:["FastAPI","PostgreSQL","pgvector","Alembic","Docker"],highlights:["Built a knowledge-management app with revision history; ingested PDF, Markdown, text and URL sources via a PostgreSQL-backed job queue with background workers, embeddings and retries.","Implemented hybrid search fusing PostgreSQL full-text search and pgvector similarity with Reciprocal Rank Fusion."],github:"https://github.com/AdityaShinde-git/Mnemosyne",liveUrl:"https://mnemosyne-teal.vercel.app",weight:88,source:"Resume · Projects"},{id:"oms-hrms",title:"Office / HR Management System (OMS)",subtitle:"Portfolio project · HR management",overview:"An HR system covering attendance, leave and payroll, built in CodeIgniter 4 with MVC architecture, role-based access and audit logging.",tech:["PHP","CodeIgniter 4","MySQL","Bootstrap 5"],highlights:["Built an HR system covering attendance, leave and payroll in CodeIgniter 4 with MVC, RBAC and audit logging."],weight:70,source:"Resume · Projects"}],skills:{languages:["Python","PHP","JavaScript","TypeScript","Rust","SQL"],backend:["Laravel","CodeIgniter 4","FastAPI","REST APIs","Pydantic","SQLAlchemy","Alembic","MVC","RBAC"],frontend:["React.js","HTML5","CSS3","Bootstrap"],databases:["PostgreSQL","MySQL","Neo4j","pgvector","Full-Text Search"],architecture:["Change Data Capture (CDC)","Write-Ahead Logging (WAL)","Authentication","Background Workers","Docker"],toolsAndDevops:["Git","Docker","Postman"]}},ge=["about","experience","projects","skills","resume.pdf","contact"];function y(s){return String(s).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}class $e{constructor(e,t){this.container=e,this.wm=t,this.history=[],this.historyIndex=-1,this.commands={},this.initDOM(),this.registerCommands()}initDOM(){this.container.innerHTML=`
      <div class="terminal-body" id="term-body">
        <header class="terminal-welcome">
          <span class="terminal-kicker">ADITYA SHINDE / PORTFOLIO CONSOLE</span>
          <p>A command-line index to the projects, experience, and resume on this site.</p>
          <p class="terminal-hint">Type <kbd>help</kbd> to see commands, or <kbd>open work</kbd> to browse selected work.</p>
        </header>
        <div id="term-output" aria-live="polite"></div>
        <div class="term-input-line">
          <label class="term-prompt" for="term-input"><span aria-hidden="true">$</span><span>aditya</span></label>
          <input type="text" class="term-input" id="term-input" autocomplete="off" spellcheck="false" aria-label="Enter a portfolio command" placeholder="Type a command…" autofocus />
        </div>
      </div>
    `,this.output=this.container.querySelector("#term-output"),this.input=this.container.querySelector("#term-input"),this.body=this.container.querySelector("#term-body"),this.setupListeners()}setupListeners(){this.container.addEventListener("click",e=>{e.target!==this.input&&!e.target.closest("a")&&this.input.focus()}),this.input.addEventListener("keydown",e=>{if(e.key==="Enter"){const t=this.input.value.trim();this.input.value="",t&&(this.history.push(t),this.historyIndex=this.history.length,this.executeCommand(t))}else e.key==="ArrowUp"?(e.preventDefault(),this.historyIndex>0&&(this.input.value=this.history[--this.historyIndex])):e.key==="ArrowDown"?(e.preventDefault(),this.historyIndex<this.history.length-1?this.input.value=this.history[++this.historyIndex]:(this.historyIndex=this.history.length,this.input.value="")):e.key==="Tab"&&(e.preventDefault(),this.handleTabAutocomplete());(e.key.length===1||e.key==="Backspace")&&q.playKeySound()})}handleTabAutocomplete(){const e=this.input.value.trim().toLowerCase();if(!e)return;const t=[...Object.keys(this.commands),...ge],n=[...new Set(t)].filter(i=>i.startsWith(e));n.length===1?this.input.value=n[0]:n.length>1&&this.printLine(`Suggestions: ${n.map(y).join(" · ")}`,"term-muted")}registerCommands(){this.commands={help:()=>this.cmdHelp(),about:()=>this.cmdAbout(),bio:()=>this.cmdAbout(),skills:()=>this.cmdSkills(),experience:()=>this.cmdExperience(),work:()=>this.cmdProjects(),projects:()=>this.cmdProjects(),open:e=>this.cmdOpen(e),ls:()=>this.cmdList(),cat:e=>this.cmdRead(e),contact:()=>this.cmdContact(),hire:()=>this.cmdContact(),clear:()=>this.cmdClear(),whoami:()=>this.printLine(`${y(S.personal.name)} — ${y(S.personal.title)}`),date:()=>this.printLine(y(new Date().toLocaleString())),echo:e=>this.printLine(y(e.join(" ")))}}executeCommand(e){this.printPromptLine(e);const[t,...n]=e.split(/\s+/),i=this.commands[t.toLowerCase()];i?i(n):this.printLine(`Unknown command: ${y(t)}. Type <span class="term-command">help</span> for the available commands.`,"term-error")}printPromptLine(e){const t=document.createElement("div");t.className="term-command-line",t.innerHTML=`<span class="term-command-prompt">$ aditya</span><span>${y(e)}</span>`,this.output.appendChild(t),this.scrollToBottom()}printLine(e,t=""){const n=document.createElement("div");n.className=`term-line ${t}`,n.innerHTML=e,this.output.appendChild(n),this.scrollToBottom()}scrollToBottom(){this.body.scrollTop=this.body.scrollHeight}cmdHelp(){const e=[["about","Read the professional summary"],["experience","Browse roles and documented contributions"],["projects","View projects listed on the resume"],["skills","List the resume skills by category"],["open [section]","Open work, resume, skills, contact, or terminal"],["ls","List the available portfolio sections"],["cat [section]","Read about, skills, projects, experience, or resume PDF"],["contact","Show direct contact details"],["date","Show the current local date and time"],["clear","Clear the console"]];this.printLine(`<section class="term-card"><h2>COMMANDS</h2><dl>${e.map(([t,n])=>`<div><dt>${y(t)}</dt><dd>${y(n)}</dd></div>`).join("")}</dl></section>`)}cmdAbout(){this.printLine(`<section class="term-card"><h2>ABOUT</h2><p>${y(S.personal.summary)}</p></section>`)}cmdSkills(){const e=[["Languages",S.skills.languages],["Backend",S.skills.backend],["Frontend",S.skills.frontend],["Databases",S.skills.databases],["Architecture",S.skills.architecture],["Tools",S.skills.toolsAndDevops]];this.printLine(`<section class="term-card"><h2>SKILLS · RESUME INVENTORY</h2>${e.map(([t,n])=>`<div class="term-skill-group"><h3>${y(t)}</h3><p>${n.map(y).join(" · ")}</p></div>`).join("")}</section>`)}cmdExperience(){this.printLine(`<section class="term-card"><h2>EXPERIENCE</h2>${S.experience.map(e=>`
      <article class="term-record">
        <h3>${y(e.role)} · ${y(e.company)}</h3>
        <p class="term-muted">${y(e.period)}</p>
        <ul>${e.highlights.map(t=>`<li>${y(t)}</li>`).join("")}</ul>
      </article>
    `).join("")}</section>`)}cmdProjects(){this.printLine(`<section class="term-card"><h2>PROJECTS · RESUME LISTING</h2>${S.projects.map(e=>`
      <article class="term-record">
        <h3>${y(e.title)}</h3>
        ${e.period?`<p class="term-muted">${y(e.period)}</p>`:""}
        <p>${y(e.tech.join(" · "))}</p>
        <ul>${e.highlights.map(t=>`<li>${y(t)}</li>`).join("")}</ul>
      </article>
    `).join("")}</section>`)}cmdList(){this.printLine(`<section class="term-card"><h2>AVAILABLE PORTFOLIO SECTIONS</h2><ul class="term-section-list">${ge.map(e=>`<li>${y(e)}</li>`).join("")}</ul><p class="term-muted">Use <code>open [section]</code> to navigate.</p></section>`)}cmdRead(e){const t=(e[0]||"").toLowerCase(),n={about:()=>this.cmdAbout(),skills:()=>this.cmdSkills(),experience:()=>this.cmdExperience(),projects:()=>this.cmdProjects(),work:()=>this.cmdProjects()};n[t]?n[t]():t==="resume.pdf"||t==="resume"?this.printLine('<a class="term-download-link" href="/Aditya-Shinde-Resume.pdf" download="Aditya-Shinde-Resume.pdf">Download the verified PDF resume ↓</a>'):this.printLine(`No readable portfolio section named "${y(t)}". Try <span class="term-command">ls</span>.`,"term-error")}cmdOpen(e){const t=(e[0]||"").toLowerCase();if(t==="resume.pdf"){this.cmdRead(["resume.pdf"]);return}const n=t==="work"?"projects":t;["projects","resume","skills","contact","terminal"].includes(n)&&window.openAppByName?(window.openAppByName(n),this.printLine(`Opened ${y(t)}.`,"term-success")):this.printLine("Usage: open [work|projects|resume|skills|contact|terminal]","term-error")}cmdContact(){const e=S.personal;this.printLine(`<section class="term-card"><h2>CONTACT</h2><p><a href="mailto:${y(e.email)}">${y(e.email)}</a></p><p>${y(e.phone)}</p><p>${y(e.location)}</p></section>`),window.openAppByName&&window.openAppByName("contact")}cmdClear(){this.output.replaceChildren()}}const Ie=[{name:"Selected work",app:"projects",desc:"Case studies in product and systems engineering",keywords:S.projects.flatMap(s=>[s.title,...s.tech,...s.highlights]).join(" ")},{name:"Career profile",app:"resume",desc:"Resume, experience, education, and a downloadable text profile",keywords:`resume cv ${S.personal.name} ${S.experience.map(s=>`${s.company} ${s.role} ${s.technologies.join(" ")}`).join(" ")}`},{name:"Contact",app:"contact",desc:"Email, phone, location, and professional links",keywords:`${S.personal.email} ${S.personal.phone} ${S.personal.location} github linkedin`},{name:"Files",app:"files",desc:"Browse portfolio files and places"},{name:"Notes",app:"notes",desc:"Write notes saved on this device"},{name:"Calendar",app:"calendar",desc:"View dates in a monthly calendar"},{name:"Calculator",app:"calculator",desc:"A simple desktop calculator"},{name:"Settings",app:"settings",desc:"Personalize desktop, sound, and motion"},{name:"Terminal",app:"terminal",desc:"A small interactive developer terminal"}];class Re{constructor(e){this.container=e,this.isOpen=!1,this.initDOM()}initDOM(){this.overlay=document.createElement("div"),this.overlay.className="control-center-modal",this.overlay.style.display="none",this.overlay.innerHTML=`
      <section class="control-center-card" role="dialog" aria-modal="true" aria-labelledby="preferences-title">
        <header class="preferences-heading">
          <div><span>DESKTOP / SEARCH</span><h2 id="preferences-title">Find an app or page.</h2></div>
          <button class="preferences-close" type="button" aria-label="Close preferences">×</button>
        </header>
        <label class="spotlight-search-bar">
          <span class="spotlight-icon" aria-hidden="true">⌕</span>
          <input type="search" id="spotlight-input" placeholder="Search apps and pages…" autocomplete="off" />
          <kbd class="spotlight-kbd">ESC</kbd>
        </label>
        <div class="spotlight-results" id="spotlight-results" style="display:none;"></div>
        <footer class="preferences-footer"><span>SEARCH APPS AND PORTFOLIO PAGES.</span><span>CTRL / ⌘ + K</span></footer>
      </section>
    `,this.container.appendChild(this.overlay),this.setupListeners()}setupListeners(){this.overlay.addEventListener("click",n=>{(n.target===this.overlay||n.target.closest(".preferences-close"))&&this.close()}),window.addEventListener("keydown",n=>{n.key==="Escape"&&this.isOpen&&this.close()}),this.overlay.querySelector(".preferences-close").addEventListener("click",()=>this.close());const e=this.overlay.querySelector("#spotlight-input"),t=this.overlay.querySelector("#spotlight-results");e.addEventListener("input",()=>{const n=e.value.trim().toLowerCase();if(!n){t.style.display="none",t.replaceChildren();return}const i=Ie.filter(a=>`${a.name} ${a.desc} ${a.keywords||""}`.toLowerCase().includes(n));t.innerHTML=i.length?i.map(a=>`
          <button class="spotlight-item" type="button" data-app="${a.app}">
            <span class="spotlight-title">${a.name}</span>
            <span class="spotlight-desc">${a.desc}</span>
            <span aria-hidden="true">↗</span>
          </button>`).join(""):'<p class="spotlight-empty">No matching pages.</p>',t.style.display="flex",t.querySelectorAll("[data-app]").forEach(a=>{a.addEventListener("click",()=>{this.close(),window.openAppByName&&window.openAppByName(a.dataset.app,!0,!0)})})})}toggle(){this.isOpen?this.close():this.open()}open(){this.isOpen=!0,this.overlay.style.display="flex";const e=this.overlay.querySelector("#spotlight-input");setTimeout(()=>e.focus(),50)}close(){this.isOpen=!1,this.overlay.style.display="none"}}const B={terminal:`
    <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
      <defs>
        <linearGradient id="termGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#termGrad)"/>
      <rect width="62" height="62" x="1" y="1" rx="15" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" fill="none"/>
      <path d="M18 22L28 32L18 42" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="32" y1="42" x2="46" y2="42" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `,projects:`
    <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
      <defs>
        <linearGradient id="projGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4c1d95"/>
          <stop offset="100%" stop-color="#7c3aed"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#projGrad)"/>
      <rect width="62" height="62" x="1" y="1" rx="15" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" fill="none"/>
      <path d="M32 16L48 24L32 32L16 24L32 16Z" stroke="#a78bfa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="rgba(167,139,250,0.2)"/>
      <path d="M16 32L32 40L48 32" stroke="#c4b5fd" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M16 40L32 48L48 40" stroke="#ddd6fe" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,resume:`
    <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
      <defs>
        <linearGradient id="resGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0369a1"/>
          <stop offset="100%" stop-color="#0ea5e9"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#resGrad)"/>
      <rect width="62" height="62" x="1" y="1" rx="15" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" fill="none"/>
      <rect x="20" y="14" width="24" height="36" rx="4" fill="rgba(255,255,255,0.15)" stroke="#fff" stroke-width="2.5"/>
      <line x1="26" y1="22" x2="38" y2="22" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="26" y1="28" x2="38" y2="28" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="26" y1="34" x2="34" y2="34" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="36" cy="40" r="4" fill="#38bdf8"/>
    </svg>
  `,contact:`
    <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
      <defs>
        <linearGradient id="cntGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#be185d"/>
          <stop offset="100%" stop-color="#f43f5e"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#cntGrad)"/>
      <rect width="62" height="62" x="1" y="1" rx="15" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" fill="none"/>
      <rect x="16" y="20" width="32" height="24" rx="4" stroke="#fff" stroke-width="2.5" fill="rgba(255,255,255,0.15)"/>
      <path d="M17 22L32 33L47 22" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,settings:`
    <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
      <defs>
        <linearGradient id="setGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#setGrad)"/>
      <rect width="62" height="62" x="1" y="1" rx="15" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" fill="none"/>
      <circle cx="32" cy="32" r="10" stroke="#cbd5e1" stroke-width="3" fill="none"/>
      <path d="M32 14V18M32 46V50M14 32H18M46 32H50M19 19L22 22M42 42L45 45M19 45L22 42M42 22L45 19" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `,files:`
    <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
      <rect x="7" y="13" width="50" height="40" rx="8" fill="#355b42"/>
      <path d="M7 22h50" stroke="#a9d2a7" stroke-width="2"/>
      <circle cx="15" cy="18" r="1.5" fill="#d7edbd"/><circle cx="21" cy="18" r="1.5" fill="#d7edbd"/>
      <path d="M17 33h30M17 40h22" stroke="#d7edbd" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `,notes:`
    <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
      <rect x="13" y="8" width="38" height="48" rx="8" fill="#c8a95e"/>
      <path d="M21 21h22M21 29h22M21 37h15" stroke="#fff6d8" stroke-width="3" stroke-linecap="round"/>
      <path d="M39 48l8-8v8h-8Z" fill="#fff0bd"/>
    </svg>
  `,calendar:`
    <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
      <rect x="9" y="13" width="46" height="42" rx="8" fill="#376b85"/>
      <path d="M9 25h46M21 8v11M43 8v11" stroke="#d6edf3" stroke-width="3" stroke-linecap="round"/>
      <path d="M19 34h6M30 34h6M41 34h5M19 43h6M30 43h6" stroke="#d6edf3" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `,calculator:`
    <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
      <rect x="14" y="7" width="36" height="50" rx="8" fill="#565d68"/>
      <rect x="20" y="14" width="24" height="10" rx="2" fill="#dce8d3"/>
      <path d="M22 33h4M31 33h4M40 33h2M22 42h4M31 42h4M40 42h2M22 50h4M31 50h4M40 50h2" stroke="#dce8d3" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `},se={wallpaper:"default",customWallpaper:"",reducedMotion:!1,soundEnabled:!0},ye="aditya-os-preferences";function ve(){const s=localStorage.getItem(ye);if(!s)return{...se};try{const e=JSON.parse(s);return{...se,...e,wallpaper:["default","forest","dusk","ocean","custom"].includes(e.wallpaper)?e.wallpaper:"default",customWallpaper:typeof e.customWallpaper=="string"&&e.customWallpaper.length<=4e6&&/^data:image\/(?:jpeg|png|webp);base64,/.test(e.customWallpaper)?e.customWallpaper:"",reducedMotion:e.reducedMotion===!0,soundEnabled:e.soundEnabled!==!1}}catch(e){return console.error("Unable to read saved desktop preferences:",e),{...se}}}function De(s){localStorage.setItem(ye,JSON.stringify(s))}function ae(s,e){if(e.wallpaper==="custom"&&e.customWallpaper){s.style.backgroundImage=`linear-gradient(rgba(8, 12, 10, .38), rgba(8, 12, 10, .38)), url("${e.customWallpaper}")`,s.style.backgroundSize="cover",s.style.backgroundPosition="center";return}const t={forest:"radial-gradient(ellipse at 75% 30%, #536e48, transparent 48%), linear-gradient(145deg, #18251c, #0b100d 68%)",dusk:"radial-gradient(ellipse at 72% 25%, #725b66, transparent 48%), linear-gradient(145deg, #28202d, #101117 68%)",ocean:"radial-gradient(ellipse at 72% 30%, #426b75, transparent 48%), linear-gradient(145deg, #15272d, #0b1115 68%)"};s.style.backgroundImage=t[e.wallpaper]||"",s.style.backgroundSize="",s.style.backgroundPosition=""}function M(s){return String(s).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Oe(){const s=S.personal,e=document.createElement("div");return e.className="career-experience",e.innerHTML=`
    <header class="career-nav">
      <a class="career-wordmark" href="#home" aria-label="Return home">AS<span> / PROFILE</span></a>
      <a class="career-nav-link" href="#contact" data-portfolio-route="contact">GET IN TOUCH <span>↗</span></a>
    </header>
    <div class="career-scroll">
      <section class="career-opening">
        <div class="career-opening-aside"><span>ENGINEERING<br />PROFILE</span><span>UPDATED<br />DEC 2026</span></div>
        <div class="career-opening-main">
          <p class="career-kicker">ADITYA SHINDE <span>·</span> ${M(s.location)}</p>
          <h1>Building for<br /><em>the real world.</em></h1>
          <p class="career-summary">${M(s.summary)}</p>
          <a class="career-download" href="/Aditya-Shinde-Resume.pdf" download="Aditya-Shinde-Resume.pdf">Download resume <span>.pdf</span> <b>↓</b></a>
        </div>
        <div class="career-opening-mark" aria-hidden="true">AS</div>
      </section>

      <section class="career-section">
        <div class="career-section-heading"><span>01 / EXPERIENCE</span><h2>Where I’ve<br /><em>made a difference.</em></h2></div>
        <div class="career-timeline">
          ${S.experience.map((t,n)=>`
            <article class="career-role">
              <div class="career-role-meta"><span>0${n+1}</span><span>${M(t.period)}</span></div>
              <div class="career-role-content">
                <div class="career-role-heading">
                  <div><h3>${M(t.role)}</h3><p>${M(t.company)}</p></div>
                  <span class="career-status">${M(t.status)}</span>
                </div>
                <ul>${t.highlights.map(i=>`<li>${M(i)}</li>`).join("")}</ul>
                <div class="career-tech">${t.technologies.map(i=>`<span>${M(i)}</span>`).join("")}</div>
              </div>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="career-education">
        <div><span class="career-section-label">02 / EDUCATION</span><h2>Education<br /><em>& foundations.</em></h2></div>
        <div class="career-education-detail">
          <span>${M(s.university)} · ${M(s.educationPeriod)}</span>
          <h3>${M(s.degree)}</h3>
          <p>CGPA <b>${M(s.cgpa)}</b></p>
        </div>
      </section>
      <section class="career-projects">
        <div class="career-projects-heading"><span>03 / PROJECTS</span><h2>Built from<br /><em>the ground up.</em></h2></div>
        <div class="career-project-list">
          ${S.projects.map((t,n)=>`
            <article class="career-project">
              <span class="career-project-number">0${n+1}</span>
              <div>
                <h3>${M(t.title)}</h3>
                <p>${M(t.overview)}</p>
                <div class="career-tech">${t.tech.map(i=>`<span>${M(i)}</span>`).join("")}</div>
                <div class="career-project-links">
                  ${t.github?`<a href="${M(t.github)}" target="_blank" rel="noreferrer">SOURCE ↗</a>`:""}
                  ${t.liveUrl?`<a href="${M(t.liveUrl)}" target="_blank" rel="noreferrer">LIVE ↗</a>`:""}
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      </section>
      <footer class="career-footer"><span>GOOD WORK IS A TEAM SPORT.</span><a href="#work" data-portfolio-route="projects">VIEW SELECTED PROJECTS ↗</a></footer>
    </div>
  `,e}function X(s){return String(s).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const H=s=>String(s).padStart(2,"0"),Ne=1200,fe=["#3fd0c4","#ff5a4f","#e0a860","#8a7bff","#6fe0c0","#f06fb0"],We=`
@import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@300;400;500&display=swap');

.wx-shell{position:relative;width:100%;height:100%;min-height:520px;overflow:hidden;background:#040a10;color:var(--wx-ink);
  font-family:ui-monospace,"JetBrains Mono","SF Mono",Menlo,Consolas,"Courier New",monospace;font-size:12px;letter-spacing:.06em;text-transform:uppercase;
  --wx-ink:#eaf2f6;--wx-dim:#8aa6b4;--wx-line:rgba(140,200,220,.28);
  --wx-serif:"Chakra Petch","Space Grotesk",ui-monospace,Menlo,Consolas,monospace}
.wx-shell *{box-sizing:border-box}
.has-static-scene .wx-shell{background:radial-gradient(60% 50% at 70% 30%,rgba(60,140,200,.16),transparent 70%),radial-gradient(50% 50% at 30% 80%,rgba(98,224,230,.1),transparent 70%),#040a10}
.wx-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.wx-vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 55% 50%,transparent 48%,rgba(2,5,8,.7)),linear-gradient(90deg,rgba(4,10,16,.55),transparent 36%)}
.wx-scroll{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
.wx-scroll::-webkit-scrollbar{display:none}
.wx-spacer{height:100%}

/* HUD layer ------------------------------------------------------- */
.wx-hud{position:absolute;inset:0;pointer-events:none}
.wx-hud>*{transition:opacity .4s ease}
.wx-shell.is-study .wx-hud>*{opacity:0!important;visibility:hidden;pointer-events:none!important;transition:opacity .3s ease,visibility 0s .3s}

.wx-fade{transition:opacity .45s ease,visibility 0s}
.wx-fade.is-hidden{opacity:0;visibility:hidden;pointer-events:none;transition:opacity .35s ease,visibility 0s .35s}

.wx-block{position:absolute;left:clamp(46px,5.2vw,78px);bottom:clamp(100px,17vh,160px);width:min(430px,calc(100% - 90px));
  transition:opacity .45s ease,transform .45s ease,visibility 0s}
.wx-block.is-hidden{opacity:0;transform:translateY(14px);visibility:hidden;pointer-events:none;transition:opacity .35s ease,transform .35s ease,visibility 0s .35s}
.wx-block button,.wx-block a{pointer-events:auto}
.wx-meta{margin:0;color:var(--wx-dim);font-size:10.5px;letter-spacing:.14em}

/* intro: big editorial headline, inverted where it crosses the strand */
.wx-intro{width:min(820px,calc(100% - 110px));mix-blend-mode:difference;color:#fff}
.wx-h1{margin:.5em 0 .45em;font-family:var(--wx-serif);font-weight:400;text-transform:none;letter-spacing:-.025em;
  font-size:clamp(40px,6.6vw,104px);line-height:.98;text-transform:uppercase;letter-spacing:.01em}
.wx-h1 em{font-style:normal;opacity:.7}
.wx-intro .wx-overview{max-width:380px;color:#fff;opacity:.85;-webkit-line-clamp:unset;display:block}
.wx-cta{display:inline-flex;align-items:center;gap:14px;padding:13px 24px;border:1px solid rgba(255,255,255,.55);border-radius:999px;background:none;color:#fff;
  font:inherit;letter-spacing:.12em;text-transform:inherit;cursor:pointer;transition:background .25s,color .25s}
.wx-cta:hover,.wx-cta:focus-visible{background:#fff;color:#000;outline:none}
.wx-cta span{display:inline-block;animation:wx-bob 1.8s ease-in-out infinite}
@keyframes wx-bob{0%,100%{transform:translateY(-2px)}50%{transform:translateY(3px)}}

.wx-intro>*{animation:wx-rise 1s cubic-bezier(.2,.7,.2,1) both}
.wx-intro>*:nth-child(2){animation-delay:.12s}
.wx-intro>*:nth-child(3){animation-delay:.26s}
.wx-intro>*:nth-child(4){animation-delay:.38s}
@keyframes wx-rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}

/* project info */
.wx-num{display:flex;align-items:center;gap:14px;color:var(--wx-dim);font-size:10.5px;letter-spacing:.14em}
.wx-num i{display:block;width:44px;height:1px;background:var(--wx-line)}
.wx-title{margin:.5em 0 .35em;font-family:var(--wx-serif);font-weight:400;font-size:clamp(28px,3vw,44px);line-height:1;letter-spacing:.01em;text-transform:uppercase}
.wx-sub{margin:0 0 1.7em;color:var(--wx-dim);font-size:11px;letter-spacing:.1em}
.wx-overview{margin:0 0 1.3em;line-height:1.8;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;font-size:11.5px}
.wx-tags{display:flex;flex-wrap:wrap;gap:4px 16px;margin:0 0 1.5em;color:var(--wx-dim);font-size:10.5px}
.wx-tags span::before{content:"-> "}
.wx-link{background:none;border:0;padding:0;color:var(--wx-ink);font:inherit;letter-spacing:.12em;text-transform:inherit;
  text-decoration:underline;text-underline-offset:6px;text-decoration-color:var(--wx-line);cursor:pointer;display:inline-block;transition:text-decoration-color .25s}
.wx-link:hover,.wx-link:focus-visible{text-decoration-color:#fff;outline:none}

.wx-pill{position:absolute;left:clamp(46px,5.2vw,78px);bottom:clamp(24px,5vh,44px);pointer-events:auto;display:inline-flex;align-items:center;
  padding:13px 24px;border:1px solid var(--wx-line);border-radius:999px;color:var(--wx-dim);text-decoration:none;font-size:11px;letter-spacing:.12em;
  background:rgba(6,14,22,.6);transition:color .25s,border-color .25s,background .25s}
.wx-pill:hover,.wx-pill:focus-visible{color:#fff;border-color:rgba(170,225,240,.7);background:rgba(90,170,210,.14);outline:none}

/* depth gauge: scroll progress as a descent */
.wx-gauge{position:absolute;left:clamp(14px,1.9vw,26px);top:clamp(70px,14vh,120px);bottom:clamp(100px,17vh,160px);display:flex;flex-direction:column;align-items:flex-start;gap:10px;
  color:var(--wx-dim);font-size:9px;letter-spacing:.14em}
.wx-gauge-ticks{position:relative;flex:1;width:10px;
  background:repeating-linear-gradient(to bottom,rgba(140,200,220,.38) 0 1px,transparent 1px 9px)}
.wx-gauge-ticks::before{content:"";position:absolute;inset:0;width:17px;
  background:repeating-linear-gradient(to bottom,rgba(190,230,240,.6) 0 1px,transparent 1px 45px)}
.wx-gauge-mark{position:absolute;left:0;top:0;width:26px;height:1px;background:#fff;box-shadow:0 0 8px rgba(255,255,255,.8);transition:top .12s linear}
.wx-gauge-val{color:var(--wx-ink)}

/* project index (intro only) */
.wx-toc{position:absolute;right:clamp(16px,3vw,40px);bottom:clamp(100px,17vh,160px);width:min(310px,26vw);pointer-events:auto}
.wx-toc .wx-meta{margin-bottom:12px}
.wx-toc button{display:grid;grid-template-columns:2.4em 1fr auto;align-items:baseline;gap:8px;width:100%;padding:13px 0;background:none;border:0;border-top:1px solid rgba(140,200,220,.2);
  color:var(--wx-dim);font:inherit;font-size:11px;letter-spacing:.1em;text-transform:inherit;text-align:left;cursor:pointer;transition:color .25s,padding-left .25s,opacity .3s}
.wx-toc button:last-child{border-bottom:1px solid rgba(140,200,220,.2)}
.wx-toc button b{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--wx-ink)}
.wx-toc button em{font-style:normal;font-size:10px}
.wx-toc button:hover,.wx-toc button:focus-visible{color:#fff;padding-left:8px;outline:none}

/* scroll cue (intro only) */
.wx-cue{position:absolute;right:clamp(16px,3vw,40px);bottom:clamp(24px,5vh,44px);display:flex;align-items:center;gap:12px;color:var(--wx-dim);font-size:10px;letter-spacing:.16em}
.wx-cue i{position:relative;display:block;width:1px;height:46px;background:var(--wx-line);overflow:hidden}
.wx-cue i::after{content:"";position:absolute;left:0;top:-40%;width:1px;height:40%;background:#fff;animation:wx-drop 1.9s cubic-bezier(.5,0,.2,1) infinite}
@keyframes wx-drop{to{top:110%}}

/* rail + counter (project mode) */
.wx-rail{position:absolute;right:clamp(16px,3vw,40px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:12px;align-items:flex-end;pointer-events:auto}
.wx-rail button{display:flex;align-items:center;gap:12px;background:none;border:0;padding:4px 0;color:var(--wx-dim);font:inherit;font-size:10.5px;letter-spacing:.12em;text-transform:inherit;cursor:pointer;transition:opacity .3s}
.wx-rail b{font-weight:500;max-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;opacity:0;transition:max-width .35s ease,opacity .35s ease}
.wx-rail em{font-style:normal}
.wx-rail i{display:block;width:14px;height:1px;background:currentColor;transition:width .35s ease}
.wx-rail button:hover b,.wx-rail button.is-active b,.wx-rail button:focus-visible b{max-width:190px;opacity:1}
.wx-rail button.is-active{color:var(--wx-ink)}
.wx-rail button.is-active i{width:38px}
.wx-rail button:focus-visible{outline:none;color:#fff}

.wx-count{position:absolute;right:clamp(16px,3vw,40px);bottom:clamp(28px,5vh,48px);display:flex;align-items:center;gap:12px;color:var(--wx-dim);font-size:10.5px}
.wx-count-bar{width:90px;height:1px;background:var(--wx-line);position:relative;overflow:hidden}
.wx-count-bar span{position:absolute;inset:0;background:var(--wx-ink);transform-origin:left;transform:scaleX(0)}

/* case study: one calm screen -------------------------------------- */
.wx-study{position:absolute;inset:0;z-index:5;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .5s ease,visibility 0s .5s;--wx-accent:#7fb4ff}
.wx-study.is-open{opacity:1;visibility:visible;transition:opacity .5s ease}
.wx-study-fx{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(90% 80% at 58% 48%,color-mix(in srgb,var(--wx-accent) 24%,transparent),transparent 72%),
    linear-gradient(0deg,color-mix(in srgb,var(--wx-accent) 18%,transparent),transparent 42%)}
.wx-study-fx::before{content:"";position:absolute;inset:-40px;opacity:.13;will-change:transform;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='600'%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.0035 0.55' numOctaves='2' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 1.5 0 0 0 -0.62'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E");background-size:900px 600px;
  -webkit-mask-image:radial-gradient(ellipse 40% 44% at 57% 50%,transparent 58%,#000 100%);mask-image:radial-gradient(ellipse 40% 44% at 57% 50%,transparent 58%,#000 100%);
  animation:wx-streak 1.1s steps(5) infinite}
@keyframes wx-streak{0%{transform:translate(0,0)}25%{transform:translate(-14px,6px)}50%{transform:translate(9px,-9px)}75%{transform:translate(-6px,12px)}100%{transform:translate(0,0)}}
.wx-study-scrim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(2,5,8,.5) 0,rgba(2,5,8,.28) 26%,rgba(2,5,8,0) 46%)}
.wx-study button,.wx-study a{pointer-events:auto}
.wx-study-hint{position:absolute;top:clamp(18px,4.5vh,40px);left:50%;transform:translateX(-50%);font-size:10px;color:var(--wx-dim);letter-spacing:.16em;white-space:nowrap}

.wx-st{position:absolute;left:clamp(58px,5vw,84px);bottom:clamp(84px,15vh,140px);width:min(330px,calc(100% - 120px));outline:none}
.wx-st-kicker{display:flex;align-items:center;gap:14px;margin:0 0 18px;color:var(--wx-dim);font-size:10.5px;letter-spacing:.16em}
.wx-st-kicker::before{content:"";width:34px;height:1px;background:var(--wx-dim)}
.wx-st-title{margin:0 0 .55em;font-family:var(--wx-serif);font-weight:500;font-size:clamp(20px,1.7vw,26px);line-height:1.15;letter-spacing:.08em;text-transform:uppercase;color:#fff}
.wx-st-sub{margin:0 0 1.4em;color:var(--wx-accent);font-size:11.5px;letter-spacing:.14em;line-height:1.7}
.wx-st-desc{margin:0 0 1.7em;color:color-mix(in srgb,var(--wx-accent) 22%,#fff);font-size:12px;line-height:1.95;letter-spacing:.07em}
.wx-st-desc .wx-ghost{visibility:hidden}
.wx-st .wx-tags{margin:0 0 1.9em}
.wx-st-links{display:flex;flex-wrap:wrap;align-items:center;gap:12px 30px}
.wx-st-links a,.wx-st-links button{background:none;border:0;padding:0;color:var(--wx-accent);font:inherit;letter-spacing:.12em;text-transform:inherit;text-decoration:underline;
  text-underline-offset:6px;text-decoration-color:color-mix(in srgb,var(--wx-accent) 45%,transparent);cursor:pointer;transition:text-decoration-color .25s,color .25s}
.wx-st-links a:hover,.wx-st-links button:hover,.wx-st-links a:focus-visible,.wx-st-links button:focus-visible{color:#fff;text-decoration-color:#fff;outline:none}
.wx-fadein{opacity:0;animation:wx-fadein .8s ease forwards}
@keyframes wx-fadein{to{opacity:1}}

@media (max-width:900px){
  .wx-toc{display:none}
}
@media (max-width:760px){
  .wx-rail,.wx-count,.wx-gauge,.wx-cue{display:none}
  .wx-block{left:20px;bottom:92px;width:calc(100% - 40px)}
  .wx-intro{width:calc(100% - 40px)}
  .wx-pill{left:20px}
  .wx-study-scrim{background:linear-gradient(0deg,rgba(4,10,16,.95) 0,rgba(4,10,16,.86) 56%,rgba(4,10,16,.1) 82%,transparent)}
  .wx-st{left:20px;width:calc(100% - 40px);bottom:56px}
  .wx-study-fx::before{-webkit-mask-image:none;mask-image:none;opacity:.3}
  .wx-study-hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .wx-block,.wx-study,.wx-rail b,.wx-rail i,.wx-fade{transition:none}
  .wx-intro>*,.wx-cta span,.wx-cue i::after,.wx-study-fx::before{animation:none!important}
  .wx-fadein{animation:none;opacity:1}
}
`,we="▌▐░▒#/\\<>_-+*0123456789ABCDEFXYZ",xe="#/\\<>_-+*0123456789ABCDEFXYZ";function te(s,e,t,n=520){if(cancelAnimationFrame(s._wxRaf),t||!e){s.textContent=e;return}const i=performance.now(),a=c=>{const r=Math.min(1,(c-i)/n),o=Math.floor(r*e.length);let p="";for(let u=0;u<e.length;u+=1){const d=e[u];p+=u<o||d===" "?d:we[Math.floor(Math.random()*we.length)]}s.textContent=r<1?p:e,r<1&&(s._wxRaf=requestAnimationFrame(a))};s._wxRaf=requestAnimationFrame(a)}function Be(s,e,t,{delay:n=0,cps:i=90,tail:a=5}={}){if(cancelAnimationFrame(s._wxRaf),clearTimeout(s._wxT),t||!e){s.textContent=e;return}const c=document.createTextNode(""),r=document.createElement("span");r.className="wx-ghost",r.textContent=e,s.replaceChildren(c,r);const o=()=>{const p=performance.now(),u=d=>{const g=Math.min(e.length,Math.floor((d-p)/1e3*i));if(g>=e.length){s.textContent=e;return}const x=Math.min(a,e.length-g);let v=e.slice(0,g);for(let k=0;k<x;k+=1){const P=e[g+k];v+=P===" "?" ":xe[Math.floor(Math.random()*xe.length)]}c.nodeValue=v,r.textContent=e.slice(g+x),s._wxRaf=requestAnimationFrame(u)};s._wxRaf=requestAnimationFrame(u)};n?s._wxT=setTimeout(o,n):o()}const He=s=>typeof s=="string"&&/^(https?:\/\/|\/|#)/.test(s);function Fe(s){const e=[],t=(n,i)=>{He(i)&&!e.some(a=>a.url===i)&&e.push({label:n,url:i})};return t("OPEN PROJECT",s.liveUrl||s.live||s.demo||s.demoUrl||s.website||s.url||s.link||s.href),t("VIEW SOURCE",s.github||s.repo||s.repoUrl||s.source||s.code),Array.isArray(s.links)&&s.links.forEach(n=>typeof n=="string"?t("OPEN LINK",n):t(String(n.label||n.title||n.name||"OPEN LINK").toUpperCase(),n.url||n.href)),e}const Ge={id:"mnemosyne",title:"Mnemosyne — Local-first Personal Knowledge Graph",subtitle:"Local-first personal knowledge graph",period:"2026",tech:["Python","FastAPI","PostgreSQL/pgvector","SQLAlchemy","Typer","JavaScript"],overview:"A knowledge-management application for capturing, organizing, searching and connecting notes, documents, bookmarks and decisions. Ingestion and indexing run asynchronously on a PostgreSQL job queue with concurrent-safe job claiming, retries and backoff. Retrieval is text, vector or hybrid, fusing ranked results with Reciprocal Rank Fusion. An editable natural-language graph-drafting workflow validates structured output and evidence, with human approval before anything is saved. REST API and CLI workflows cover capture, search, ingestion, folder watching and reindexing.",liveUrl:"https://mnemosyne-teal.vercel.app/",github:"https://github.com/AdityaShinde-git/Mnemosyne"},je={id:"thesagra",title:"THESAGRA – Relational Database Engine",subtitle:"Relational database engine built from scratch",period:"2026",tech:["Python","SQL","TCP","WAL"],overview:"A relational database engine in Python with a custom SQL parser, query execution layer, catalog management and primary-key indexing. It has page-based storage, transactions and write-ahead logging (WAL) with crash recovery, and a threaded TCP server with TLS, authentication, audit logging and a Python driver.",github:"https://github.com/AdityaShinde-git/THESAGRA-",weight:100},qe={id:"stockroom",title:"Stockroom – Inventory and Order Management",subtitle:"Inventory and order management on THESAGRA",period:"2026",tech:["Python","FastAPI","Pydantic","JavaScript"],overview:"A FastAPI application covering products, suppliers, purchase orders, partial receiving, stock adjustments and stock-movement history, with THESAGRA as its database engine. Secured with workspace-based role permissions, password authentication, sessions, CSRF protection and idempotent order workflows.",liveUrl:"https://stockroom-production-ac27cb95.up.railway.app",github:"https://github.com/AdityaShinde-git/stockroom",weight:92},ze={id:"dafca",title:"Dafca – Real-Time Chat Application",subtitle:"Real-time messaging with persistent conversations and file sharing",period:"Jan 2025 – Apr 2025",tech:["React","Express.js","MongoDB"],overview:"A real-time messaging platform with persistent conversations, file sharing, and backend APIs for real-time communication.",weight:62},Ue=[[/thesagra/i,100],[/stockroom/i,92],[/mnemosyne/i,88],[/oms|hr management/i,70],[/dafca|chat/i,62]],Ve=[je,qe,Ge,ze];function Ye(s){const e=t=>s.some(n=>new RegExp(t,"i").test(n.title||""));return[...s,...Ve.filter(t=>!e(t.id))]}function _e(s){const e=(t,n)=>{if(typeof t.weight=="number")return t.weight;const i=Ue.find(([a])=>a.test(t.title||""));return i?i[1]:50-n*.01};return s.map((t,n)=>({p:t,i:n,w:e(t,n)})).sort((t,n)=>n.w-t.w||t.i-n.i).map(t=>t.p)}function Ke(s=""){var de;const e=_e(Ye(S.projects)),t=e.length,n=!!((de=window.matchMedia)!=null&&de.call(window,"(prefers-reduced-motion: reduce)").matches),i=document.createElement("div");i.className="work-experience study-experience at-walk-experience",i.innerHTML=`
    <style>${We}</style>
    <div class="wx-shell">
      <canvas class="wx-canvas" aria-label="A 3D strand with one floating panel per project, following the scroll"></canvas>
      <div class="wx-vignette" aria-hidden="true"></div>

      <main class="wx-scroll" aria-label="Selected work">
        ${'<section class="wx-spacer"></section>'.repeat(t+2)}
      </main>

      <div class="wx-hud">
        <div class="wx-gauge" aria-hidden="true">
          <span>DEPTH</span>
          <div class="wx-gauge-ticks"><i class="wx-gauge-mark"></i></div>
          <span class="wx-gauge-val">0000M</span>
        </div>

        <section class="wx-block wx-intro">
          <p class="wx-meta" style="color:inherit;opacity:.7">SELECTED ENGINEERING · ${H(t)} CASE STUDIES</p>
          <h1 class="wx-h1">Built around<br><em>real work.</em></h1>
          <p class="wx-overview">Follow the strand down through selected work. Hover a panel and click to open its case study.</p>
          <div><button class="wx-cta" type="button" data-wx-go="0">DESCEND INTO THE WORK <span aria-hidden="true">↓</span></button></div>
        </section>

        <section class="wx-block wx-info is-hidden" aria-live="polite">
          <div class="wx-num"><span class="wx-info-meta"></span><i></i><span class="wx-info-period"></span></div>
          <h2 class="wx-title wx-info-title"></h2>
          <p class="wx-sub wx-info-sub"></p>
          <button class="wx-link" type="button" data-wx-open>-&gt; OPEN CASE STUDY</button>
        </section>

        <section class="wx-block wx-outro is-hidden">
          <p class="wx-meta">END OF THE PATH</p>
          <h2 class="wx-h1" style="font-size:clamp(34px,4.6vw,72px)">More good work<br>starts with a<br><em>conversation.</em></h2>
          <a class="wx-link" href="#contact" data-portfolio-route="contact">-&gt; GET IN TOUCH ↗</a>
        </section>

        <nav class="wx-toc wx-fade" aria-label="Project index">
          <p class="wx-meta">INDEX</p>
          ${e.map((l,m)=>`<button type="button" data-wx-go="${m}"><span>${H(m+1)}</span><b>${X(l.title)}</b><em>${X(l.period||"")}</em></button>`).join("")}
        </nav>

        <div class="wx-cue wx-fade" aria-hidden="true"><span>SCROLL</span><i></i></div>

        <a class="wx-pill" href="#contact" data-portfolio-route="contact">DISCUSS A PROJECT...</a>

        <nav class="wx-rail wx-fade is-hidden" aria-label="Projects">
          ${e.map((l,m)=>`<button type="button" data-wx-go="${m}" aria-label="${X(l.title)}"><b>${X(l.title)}</b><em>${H(m+1)}</em><i></i></button>`).join("")}
        </nav>

        <div class="wx-count" aria-hidden="true">
          <span class="wx-count-now">00</span>
          <div class="wx-count-bar"><span></span></div>
          <span>${H(t)}</span>
        </div>
      </div>

      <aside class="wx-study" aria-hidden="true">
        <div class="wx-study-fx" aria-hidden="true"></div>
        <div class="wx-study-scrim"></div>
        <div class="wx-study-hint">SCROLL OR ESC TO RETURN</div>
        <section class="wx-st" role="dialog" aria-modal="true" aria-label="Case study" tabindex="-1">
          <p class="wx-st-kicker"></p>
          <h2 class="wx-st-title"></h2>
          <p class="wx-st-sub"></p>
          <p class="wx-st-desc"></p>
          <div class="wx-tags wx-st-tags"></div>
          <div class="wx-st-links"></div>
        </section>
      </aside>
    </div>
  `;const a=l=>i.querySelector(l),c=a(".wx-shell"),r=a(".wx-canvas"),o=a(".wx-scroll"),p=a(".wx-intro"),u=a(".wx-info"),d=a(".wx-outro"),g=a(".wx-toc"),x=a(".wx-cue"),v=a(".wx-info-meta"),k=a(".wx-info-period"),P=a(".wx-info-title"),C=a(".wx-info-sub"),b=a("[data-wx-open]"),W=a(".wx-rail"),f=[...i.querySelectorAll(".wx-rail [data-wx-go]")],O=a(".wx-count-now"),N=a(".wx-count-bar span"),K=a(".wx-gauge-mark"),Q=a(".wx-gauge-val"),D=a(".wx-study"),E={root:a(".wx-st"),kicker:a(".wx-st-kicker"),title:a(".wx-st-title"),sub:a(".wx-st-sub"),desc:a(".wx-st-desc"),tags:a(".wx-st-tags"),links:a(".wx-st-links")};let R=null,z=!1,J=-2,h=-1,w=null,$=0,L=0,I=0,A=null;const U=(l,m="smooth")=>{o.scrollTo({top:(l+1)*o.clientHeight,behavior:m})},G=l=>{if(l===J)return;J=l;const m=l>=0&&l<t;if(p.classList.toggle("is-hidden",l!==-1),d.classList.toggle("is-hidden",l!==t),u.classList.toggle("is-hidden",!m),g.classList.toggle("is-hidden",l!==-1),x.classList.toggle("is-hidden",l!==-1),W.classList.toggle("is-hidden",l===-1),f.forEach((Y,_)=>Y.classList.toggle("is-active",_===l)),O.textContent=H(Math.max(0,Math.min(t,l+1))),!m)return;const T=e[l];v.textContent=`${H(l+1)} / ${H(t)}`,k.textContent=T.period||"SELECTED WORK",te(P,T.title||"",n),te(C,T.subtitle||"",n,640),b.dataset.wxOpen=String(l)},V=()=>{const l=o.scrollHeight-o.clientHeight,m=l>0?o.scrollTop/l:0,T=Math.max(0,Math.min(1,m));N.style.transform=`scaleX(${T})`,K.style.top=`${T*100}%`,Q.textContent=`${String(Math.round(T*Ne)).padStart(4,"0")}M`,G(Math.max(-1,Math.min(t,Math.round(m*(t+1))-1)))},j=(l,m)=>{l.classList.add("wx-fadein"),l.style.animationDelay=`${Math.max(0,m)}ms`},Se=l=>{const m=e[l];D.style.setProperty("--wx-accent",fe[l%fe.length]),E.root.setAttribute("aria-label",`Case study: ${m.title}`),E.kicker.textContent=`CASE STUDY ${H(l+1)} / ${H(t)} · ${m.period||"SELECTED WORK"}`,te(E.title,m.title||"",n,700),te(E.sub,m.subtitle||"",n,800);const T=m.overview||m.subtitle||"",Y=420,_=90;Be(E.desc,T,n,{delay:Y,cps:_});const pe=n?0:Y+T.length/_*1e3;E.tags.replaceChildren(...(m.tech||[]).slice(0,6).map((ee,ue)=>{const ie=document.createElement("span");return ie.textContent=ee,n||j(ie,pe-250+ue*70),ie}));const he=Fe(m),Le=he.length?he.map((ee,ue)=>`<a href="${X(ee.url)}" target="_blank" rel="noopener noreferrer">-&gt; ${X(ee.label)} ↗</a>`).join(""):'<a href="#contact" data-portfolio-route="contact">-&gt; DISCUSS THIS PROJECT ↗</a>';E.links.innerHTML=`${Le}<button type="button" data-wx-close>&lt;- CLOSE</button>`,E.links.classList.remove("wx-fadein"),E.links.style.animationDelay="",n||j(E.links,pe+100)},Z=()=>{h<0||(cancelAnimationFrame(E.desc._wxRaf),clearTimeout(E.desc._wxT),h=-1,L=0,D.classList.remove("is-open"),D.setAttribute("aria-hidden","true"),c.classList.remove("is-study"),o.style.overflowY="",R==null||R.setFocus(-1),w!=null&&w.isConnected&&w.focus())},oe=l=>{e[l]&&(w=document.activeElement instanceof HTMLElement&&i.contains(document.activeElement)?document.activeElement:null,h=l,$=performance.now(),L=0,D.classList.add("is-open"),D.setAttribute("aria-hidden","false"),c.classList.add("is-study"),o.style.overflowY="hidden",Se(l),R==null||R.setFocus(l),E.root.focus({preventScroll:!0}))},ne=700,re=l=>{if(h<0)return;if(l.code==="Escape"){Z();return}if(["ArrowDown","ArrowUp","PageDown","PageUp"].includes(l.code)){performance.now()-$>ne&&Z();return}if(l.code!=="Tab")return;const m=[...D.querySelectorAll("button, a[href]")].filter(_=>!_.hasAttribute("disabled")&&_.getClientRects().length);if(!m.length)return;const T=m[0],Y=m[m.length-1];l.shiftKey&&(document.activeElement===T||document.activeElement===E.root)?(l.preventDefault(),Y.focus()):!l.shiftKey&&document.activeElement===Y&&(l.preventDefault(),T.focus())},Ae=l=>{h<0||performance.now()-$<ne||(L+=l.deltaY,clearTimeout(I),I=setTimeout(()=>{L=0},220),Math.abs(L)>=60&&Z())};o.addEventListener("scroll",V,{passive:!0}),c.addEventListener("wheel",Ae,{passive:!0}),c.addEventListener("touchstart",l=>{h>=0&&(A=l.touches[0].clientY)},{passive:!0}),c.addEventListener("touchend",l=>{if(h<0||A==null)return;const m=A-l.changedTouches[0].clientY;A=null,Math.abs(m)>50&&performance.now()-$>ne&&Z()},{passive:!0});const le=l=>o.scrollBy({top:l.deltaY});W.addEventListener("wheel",le,{passive:!0}),g.addEventListener("wheel",le,{passive:!0}),i.querySelectorAll(".wx-hud [data-wx-go]").forEach(l=>{l.addEventListener("click",()=>U(Number(l.dataset.wxGo)))}),b.addEventListener("click",()=>oe(Number(b.dataset.wxOpen))),D.addEventListener("click",l=>{l.target.closest("[data-wx-close]")&&Z()}),window.addEventListener("keydown",re),V(),requestAnimationFrame(()=>{z||V()}),requestAnimationFrame(()=>{if(!(z||!r.isConnected)){if(n){r.hidden=!0,i.classList.add("has-static-scene");return}be(async()=>{const{WorkWorld:l}=await import("./workWorld-DYjh9030.js");return{WorkWorld:l}},__vite__mapDeps([0,1])).then(({WorkWorld:l})=>{z||!r.isConnected||(R=new l(r,o,()=>{const m=o.scrollHeight-o.clientHeight;return m>0?o.scrollTop/m:0},{projects:e.map((m,T)=>({id:m.id,title:m.title,subtitle:m.subtitle,period:m.period,tech:m.tech,overview:m.overview,image:m.image||m.cover||m.screenshot||null,progress:(T+1)/(t+1)})),onSelect:(m,T)=>oe(T)}),r._workWorld=R,h>=0&&R.setFocus(h))}).catch(l=>{r.hidden=!0,i.classList.add("has-static-scene"),console.error("Failed to load the 3D work experience:",l)})}});const ce=new MutationObserver(()=>{i.isConnected||(z=!0,cancelAnimationFrame(E.desc._wxRaf),clearTimeout(E.desc._wxT),clearTimeout(I),R==null||R.dispose(),o.removeEventListener("scroll",V),window.removeEventListener("keydown",re),ce.disconnect())});return ce.observe(document.body,{childList:!0,subtree:!0}),i.navigateToProject=l=>{const m=e.findIndex(T=>T.id===l);m>=0&&U(m)},s&&requestAnimationFrame(()=>{const l=e.findIndex(m=>m.id===s);l>=0&&U(l,"instant")}),i}function F(s){return String(s).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Qe(){const s=S.personal,e=document.createElement("div");return e.className="contact-experience",e.innerHTML=`
    <header class="contact-nav">
      <a class="contact-wordmark" href="#home" aria-label="Return home">AS<span> / CONTACT</span></a>
      <span class="contact-nav-note">ADITYA SHINDE · ${F(s.location.split(",")[0])}</span>
      <a href="#work" data-portfolio-route="projects" class="contact-nav-link">SEE MY WORK ↗</a>
    </header>
    <div class="contact-scroll">
      <section class="contact-opening">
        <div class="contact-opening-copy">
          <p class="contact-kicker">FOR GOOD QUESTIONS & GOOD WORK</p>
          <h1>Have something<br />worth <em>building?</em></h1>
          <p class="contact-lede">I’m a backend and full-stack software engineer working across applications, APIs, and data systems. If there’s a role or a problem you think could be a fit, I’d be glad to hear from you.</p>
          <a class="contact-email-cta" href="mailto:${F(s.email)}">Write me an email <span>↗</span></a>
        </div>
        <div class="contact-orbit-art" aria-hidden="true">
          <div class="contact-orbit orbit-a"></div><div class="contact-orbit orbit-b"></div>
          <div class="contact-orbit-core"><span>AS</span><small>OPEN CHANNEL</small></div>
          <span class="contact-orbit-label orbit-label-a">SOFTWARE</span>
          <span class="contact-orbit-label orbit-label-b">SYSTEMS</span>
        </div>
      </section>
      <section class="contact-details">
        <div><span>EMAIL</span><a href="mailto:${F(s.email)}">${F(s.email)} <b>↗</b></a></div>
        <div><span>PHONE</span><a href="tel:${F(s.phone.replace(/[^0-9+]/g,""))}">${F(s.phone)} <b>↗</b></a></div>
        <div><span>LOCATION</span><p>${F(s.location)}</p></div>
        <div><span>ELSEWHERE</span><p><a href="${F(s.githubUrl)}" target="_blank" rel="noreferrer">GitHub ↗</a><a href="${F(s.linkedinUrl)}" target="_blank" rel="noreferrer">LinkedIn ↗</a></p></div>
      </section>
      <footer class="contact-footer"><span>THANK YOU FOR TAKING A LOOK.</span><a href="#resume" data-portfolio-route="resume">A LITTLE MORE ABOUT ME ↗</a></footer>
    </div>
  `,e}const Xe=[{id:"default",label:"Default",preview:"linear-gradient(145deg, #26352b, #0d120f)"},{id:"forest",label:"Forest",preview:"radial-gradient(at 75% 25%, #82966d, #16231b 68%)"},{id:"dusk",label:"Dusk",preview:"radial-gradient(at 75% 25%, #9b788a, #201d29 68%)"},{id:"ocean",label:"Ocean",preview:"radial-gradient(at 75% 25%, #6f9da7, #14252d 68%)"}];function Je(s){const e=document.createElement("div");e.className="settings-app",e.innerHTML=`
    <aside class="settings-sidebar">
      <div class="settings-sidebar-heading"><span> SYSTEM </span><strong>Settings</strong></div>
      <nav class="settings-tabs" role="tablist" aria-label="Settings categories" aria-orientation="vertical">
        <button type="button" role="tab" id="settings-tab-appearance" aria-selected="true" aria-controls="settings-panel" data-settings-tab="appearance"><span>◐</span> Appearance</button>
        <button type="button" role="tab" id="settings-tab-desktop" aria-selected="false" aria-controls="settings-panel" data-settings-tab="desktop"><span>▧</span> Desktop</button>
        <button type="button" role="tab" id="settings-tab-sound" aria-selected="false" aria-controls="settings-panel" data-settings-tab="sound"><span>◖</span> Sound & motion</button>
        <button type="button" role="tab" id="settings-tab-about" aria-selected="false" aria-controls="settings-panel" data-settings-tab="about"><span>ⓘ</span> About</button>
      </nav>
    </aside>
    <section class="settings-main" id="settings-panel" role="tabpanel" aria-labelledby="settings-tab-appearance" tabindex="0">
      <div class="settings-panel-content"></div>
      <p class="settings-status" role="status" aria-live="polite"></p>
    </section>
  `;let t,n=!1;const i=e.querySelector(".settings-status"),a=e.querySelector(".settings-panel-content"),c=e.querySelector(".settings-main");try{t=ve(),q.enabled=t.soundEnabled,document.body.dataset.motionPreference=t.reducedMotion?"reduced":"standard",document.body.dataset.reducedMotion=String(t.reducedMotion),ae(document.getElementById("os-desktop"),t)}catch(p){t={wallpaper:"default",customWallpaper:"",reducedMotion:!1,soundEnabled:!0},i.textContent=`Could not load saved settings: ${p.message}`}function r(p="Settings saved on this device."){try{De(t),ae(document.getElementById("os-desktop"),t),i.textContent=p}catch(u){i.textContent=`Could not save settings: ${u.message}`}}function o(p){var u;if(e.querySelectorAll("[data-settings-tab]").forEach(d=>{const g=d.dataset.settingsTab===p;d.setAttribute("aria-selected",String(g)),d.tabIndex=g?0:-1}),c.setAttribute("aria-labelledby",`settings-tab-${p}`),p==="appearance"||p==="desktop"){a.innerHTML=`
        <header class="settings-page-heading"><span>PERSONALIZATION</span><h2>${p==="desktop"?"Desktop":"Appearance"}</h2><p>Choose how your desktop looks. Preferences stay in this browser.</p></header>
        <section class="settings-group">
          <h3>Wallpaper</h3>
          <div class="wallpaper-options">
            ${Xe.map(d=>`
              <button type="button" class="wallpaper-choice" data-wallpaper="${d.id}" aria-pressed="${t.wallpaper===d.id&&!t.customWallpaper}" style="--wallpaper-preview:${d.preview}">
                <span class="wallpaper-preview"></span><span>${d.label}</span>
              </button>
            `).join("")}
            <label class="wallpaper-upload">
              <span class="wallpaper-preview wallpaper-preview-upload">＋</span><span>Choose image</span>
              <input type="file" accept="image/*" aria-label="Choose desktop wallpaper image" />
            </label>
          </div>
          <button type="button" class="settings-secondary" data-reset-wallpaper>Restore default wallpaper</button>
        </section>
        ${p==="appearance"?`
          <section class="settings-group settings-toggle-group">
            <h3>Interface</h3>
            <label class="settings-switch-row"><span><strong>Reduce motion</strong><small>Limit animated transitions and movement</small></span><input type="checkbox" data-setting="reducedMotion" ${t.reducedMotion?"checked":""} /></label>
          </section>
        `:""}
      `,a.querySelectorAll("[data-wallpaper]").forEach(d=>{d.addEventListener("click",()=>{t.wallpaper=d.dataset.wallpaper,t.customWallpaper="",r(),o(p)})}),a.querySelector("[data-reset-wallpaper]").addEventListener("click",()=>{t.wallpaper="default",t.customWallpaper="",r("Default wallpaper restored."),o(p)}),a.querySelector('input[type="file"]').addEventListener("change",async d=>{const[g]=d.target.files;if(g){if(!g.type.startsWith("image/")){i.textContent="Choose an image file for your wallpaper.";return}try{const x=await createImageBitmap(g),v=Math.min(1,1800/Math.max(x.width,x.height)),k=document.createElement("canvas");k.width=Math.max(1,Math.round(x.width*v)),k.height=Math.max(1,Math.round(x.height*v)),k.getContext("2d").drawImage(x,0,0,k.width,k.height),x.close(),t.customWallpaper=k.toDataURL("image/jpeg",.78),t.wallpaper="custom",r("Wallpaper saved on this device."),o(p)}catch(x){i.textContent=`Could not use that image: ${x.message}`}}}),(u=a.querySelector('[data-setting="reducedMotion"]'))==null||u.addEventListener("change",d=>{t.reducedMotion=d.target.checked,document.body.dataset.motionPreference=t.reducedMotion?"reduced":"standard",document.body.dataset.reducedMotion=String(t.reducedMotion),r()});return}if(p==="sound"){a.innerHTML=`
        <header class="settings-page-heading"><span>BEHAVIOR</span><h2>Sound & motion</h2><p>Adjust interface feedback and background effects.</p></header>
        <section class="settings-group settings-toggle-group">
          <label class="settings-switch-row"><span><strong>Interface sounds</strong><small>Subtle sounds for window actions</small></span><input type="checkbox" data-setting="soundEnabled" ${t.soundEnabled?"checked":""} /></label>
          <label class="settings-switch-row"><span><strong>Reduce motion</strong><small>Limit animated transitions and movement</small></span><input type="checkbox" data-setting="reducedMotion" ${t.reducedMotion?"checked":""} /></label>
          <label class="settings-switch-row"><span><strong>Ambient 3D scene</strong><small>Optional interactive background canvas</small></span><input type="checkbox" data-setting="ambientScene" ${n?"checked":""} /></label>
        </section>
      `,a.querySelectorAll('input[type="checkbox"]').forEach(d=>{d.addEventListener("change",async()=>{if(d.dataset.setting==="ambientScene"){d.disabled=!0;try{await s.setEnabled(d.checked),n=d.checked,i.textContent=`Ambient scene ${n?"enabled":"disabled"}.`}catch(g){d.checked=!1,i.textContent=`Could not change the ambient scene: ${g.message}`}finally{d.disabled=!1}return}d.dataset.setting==="soundEnabled"?(t.soundEnabled=d.checked,q.enabled!==d.checked&&q.toggleSound()):(t.reducedMotion=d.checked,document.body.dataset.motionPreference=d.checked?"reduced":"standard",document.body.dataset.reducedMotion=String(d.checked)),r()})});return}a.innerHTML=`
      <header class="settings-page-heading"><span>DEVICE</span><h2>About this desktop</h2><p>A small, browser-based portfolio desktop.</p></header>
      <section class="settings-about-card"><span class="settings-about-mark">AS</span><div><strong>Aditya's Desktop</strong><small>Preferences and notes are stored locally in this browser. No database or account required.</small></div></section>
    `}return e.querySelector(".settings-tabs").addEventListener("click",p=>{const u=p.target.closest("[data-settings-tab]");u&&o(u.dataset.settingsTab)}),e.querySelector(".settings-tabs").addEventListener("keydown",p=>{if(!["ArrowDown","ArrowUp"].includes(p.key))return;p.preventDefault();const u=[...e.querySelectorAll("[data-settings-tab]")],g=(u.indexOf(p.target.closest("[data-settings-tab]"))+(p.key==="ArrowDown"?1:-1)+u.length)%u.length;u[g].focus(),o(u[g].dataset.settingsTab)}),o("appearance"),e}const ke="aditya-os-notes";function Ee(){return localStorage.getItem(ke)||""}function Ze(s){var e;(e=window.openAppByName)==null||e.call(window,s,!0,!0)}function et(){const s=document.createElement("div");return s.className="system-app files-app",s.innerHTML=`
    <header class="system-app-heading"><div><span>HOME</span><h2>Files</h2></div><p>Browse portfolio files and places.</p></header>
    <section class="files-location"><span>⌂</span><span>Home</span><span>/</span><strong>Aditya's Desktop</strong></section>
    <div class="files-grid">
      <button type="button" class="file-card" data-open-app="resume"><span class="file-icon file-icon-pdf">PDF</span><strong>Resume</strong><small>Updated resume · PDF</small></button>
      <button type="button" class="file-card" data-open-app="projects"><span class="file-icon">▰</span><strong>Projects</strong><small>Selected engineering work</small></button>
      <button type="button" class="file-card" data-open-app="notes"><span class="file-icon file-icon-note">▤</span><strong>Notes</strong><small>Saved on this device</small></button>
      <button type="button" class="file-card" data-open-app="contact"><span class="file-icon file-icon-contact">✉</span><strong>Contact</strong><small>Get in touch</small></button>
    </div>
  `,s.addEventListener("click",e=>{const t=e.target.closest("[data-open-app]");t&&Ze(t.dataset.openApp)}),s}function tt(){const s=document.createElement("div");s.className="system-app notes-app",s.innerHTML=`
    <header class="system-app-heading"><div><span>ON THIS DEVICE</span><h2>Notes</h2></div><span class="notes-save-state" role="status">Saved locally</span></header>
    <label class="visually-hidden" for="desktop-note">Your note</label>
    <textarea id="desktop-note" placeholder="Write a note..."></textarea>
    <footer><span>Notes are stored in this browser only.</span><button type="button" class="settings-secondary" data-clear-note>Clear note</button></footer>
  `;const e=s.querySelector("#desktop-note"),t=s.querySelector(".notes-save-state");try{e.value=Ee()}catch(n){t.textContent=`Could not load: ${n.message}`}return e.addEventListener("input",()=>{try{localStorage.setItem(ke,e.value),t.textContent="Saved locally",window.dispatchEvent(new CustomEvent("desktop-note-updated"))}catch(n){t.textContent=`Could not save: ${n.message}`}}),s.querySelector("[data-clear-note]").addEventListener("click",()=>{e.value="",e.dispatchEvent(new Event("input")),e.focus()}),s}function nt(){const s=document.createElement("div");s.className="system-app calendar-app";let e=new Date,t=new Date;const n=()=>{const i=e.getFullYear(),a=e.getMonth(),c=new Date(i,a,1).getDay(),r=new Date(i,a+1,0).getDate(),o=new Date,p=[...Array(c).fill(null),...Array.from({length:r},(u,d)=>d+1)];for(;p.length%7;)p.push(null);s.innerHTML=`
      <header class="system-app-heading calendar-heading"><div><span>CALENDAR</span><h2>${e.toLocaleDateString(void 0,{month:"long",year:"numeric"})}</h2></div>
        <div><button type="button" aria-label="Previous month" data-month="-1">‹</button><button type="button" aria-label="Next month" data-month="1">›</button></div>
      </header>
      <div class="calendar-grid calendar-weekdays">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(u=>`<span>${u}</span>`).join("")}</div>
      <div class="calendar-grid">${p.map(u=>u?`<button type="button" data-day="${u}" class="${u===o.getDate()&&a===o.getMonth()&&i===o.getFullYear()?"is-today":""} ${u===t.getDate()&&a===t.getMonth()&&i===t.getFullYear()?"is-selected":""}">${u}</button>`:"<span></span>").join("")}</div>
      <p class="calendar-selected">Selected: ${t.toLocaleDateString(void 0,{weekday:"long",month:"long",day:"numeric",year:"numeric"})}</p>
    `,s.querySelectorAll("[data-month]").forEach(u=>{u.addEventListener("click",()=>{e=new Date(i,a+Number(u.dataset.month),1),n()})}),s.querySelectorAll("[data-day]").forEach(u=>{u.addEventListener("click",()=>{t=new Date(i,a,Number(u.dataset.day)),n()})})};return n(),s}function it(){const s=document.createElement("div");s.className="system-app calculator-app";let e="0",t=null,n=null,i=!1;const a=()=>{s.innerHTML=`
      <output class="calculator-display" aria-live="polite">${e}</output>
      <div class="calculator-keys">
        ${["C","±","%","÷","7","8","9","×","4","5","6","−","1","2","3","+","0",".","="].map(r=>`<button type="button" data-key="${r}" class="${["÷","×","−","+","="].includes(r)?"is-operation":""}">${r}</button>`).join("")}
      </div>
    `,s.querySelectorAll("[data-key]").forEach(r=>r.addEventListener("click",()=>c(r.dataset.key)))},c=r=>{if(/^\d$/.test(r))e=i||e==="0"?r:e+r,i=!1;else if(r===".")i&&(e="0"),e.includes(".")||(e+="."),i=!1;else if(r==="C")e="0",t=null,n=null,i=!1;else if(r==="±")e=String(Number(e)*-1);else if(r==="%")e=String(Number(e)/100);else if(r==="="){if(n&&t!==null){const o=t,p=Number(e),d={"+":o+p,"−":o-p,"×":o*p,"÷":p===0?NaN:o/p}[n];e=Number.isFinite(d)?String(Number(d.toPrecision(10))):"Error",t=null,n=null,i=!0}}else t=Number(e),n=r,i=!0;a()};return a(),s}function st(){var r;const s=document.getElementById("home-stage");if(!s)return;const e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>document.body.dataset.reducedMotion==="true"||document.body.dataset.motionPreference!=="standard"&&e.matches,n=s.querySelectorAll(".home-stat-card");let i=0,a=null;const c=()=>{i&&window.cancelAnimationFrame(i),i=0,a=null,s.style.setProperty("--pointer-x","68%"),s.style.setProperty("--pointer-y","50%"),s.style.setProperty("--atmosphere-x","0px"),s.style.setProperty("--atmosphere-y","0px"),n.forEach(o=>{o.style.setProperty("--tilt-x","0deg"),o.style.setProperty("--tilt-y","0deg"),o.style.setProperty("--card-light-x","50%"),o.style.setProperty("--card-light-y","50%")})};document.addEventListener("pointermove",o=>{if(t()||o.pointerType==="touch")return;const p=o.target instanceof Element?o.target:null,u=s.getBoundingClientRect(),d=o.clientX>=u.left&&o.clientX<=u.right&&o.clientY>=u.top&&o.clientY<=u.bottom,g=p==null?void 0:p.closest(".os-top-bar, .desktop-icons-container, .os-dock-container, .os-window, .control-center-modal");if(!d||g){c();return}a={x:o.clientX,y:o.clientY,target:o.target},!i&&(i=window.requestAnimationFrame(()=>{if(i=0,!a)return;const x=a,v=s.getBoundingClientRect(),k=Math.max(0,Math.min(1,(x.x-v.left)/v.width)),P=Math.max(0,Math.min(1,(x.y-v.top)/v.height));s.style.setProperty("--pointer-x",`${(k*100).toFixed(1)}%`),s.style.setProperty("--pointer-y",`${(P*100).toFixed(1)}%`),s.style.setProperty("--atmosphere-x",`${((k-.5)*24).toFixed(1)}px`),s.style.setProperty("--atmosphere-y",`${((P-.5)*18).toFixed(1)}px`);const C=x.target.closest(".home-stat-card");if(n.forEach(b=>{b!==C&&(b.style.setProperty("--tilt-x","0deg"),b.style.setProperty("--tilt-y","0deg"),b.style.setProperty("--card-light-x","50%"),b.style.setProperty("--card-light-y","50%"))}),C){const b=C.getBoundingClientRect(),W=Math.max(0,Math.min(1,(x.x-b.left)/b.width)),f=Math.max(0,Math.min(1,(x.y-b.top)/b.height));C.style.setProperty("--tilt-x",`${((W-.5)*4).toFixed(2)}deg`),C.style.setProperty("--tilt-y",`${((.5-f)*4).toFixed(2)}deg`),C.style.setProperty("--card-light-x",`${(W*100).toFixed(1)}%`),C.style.setProperty("--card-light-y",`${(f*100).toFixed(1)}%`)}a=null}))}),window.addEventListener("blur",c),document.addEventListener("visibilitychange",()=>{document.hidden&&c()}),(r=e.addEventListener)==null||r.call(e,"change",o=>{o.matches&&c()}),requestAnimationFrame(()=>s.classList.add("home-motion-ready"))}(function(){const e=document.getElementById("site-loader"),t=document.getElementById("loader-status-text");e&&(t&&(t.textContent="PORTFOLIO READY"),window.addEventListener("DOMContentLoaded",()=>{window.setTimeout(()=>{e.classList.add("hidden"),window.setTimeout(()=>e.remove(),700)},180)},{once:!0}))})();document.addEventListener("DOMContentLoaded",()=>{var K,Q,D,E,R,z,J;const s=document.getElementById("os-desktop"),e=document.getElementById("os-dock-container")||document.querySelector(".os-dock-container"),t=document.getElementById("three-canvas-container");st();const n=new Pe(s,e);try{const h=ve();q.enabled=h.soundEnabled,document.body.dataset.motionPreference=h.reducedMotion?"reduced":"standard",document.body.dataset.reducedMotion=String(h.reducedMotion),ae(s,h)}catch(h){console.error("Unable to apply saved desktop preferences:",h)}let i=null;const a={isEnabled:()=>!!(i&&i.isEnabled),async setEnabled(h){if(!h){i&&i.setEnabled(!1);return}if(i)i.setEnabled(!0);else{const{ThreeBackground:w}=await be(async()=>{const{ThreeBackground:$}=await import("./threeBackground-CgY9i4mr.js");return{ThreeBackground:$}},__vite__mapDeps([2,1]));i=new w(t)}}},c=new Re(s),r={terminal:{title:"Portfolio console",iconSvg:B.terminal,width:860,height:540,isTerminal:!0,createContent:()=>{const h=document.createElement("div");return h.style.height="100%",setTimeout(()=>{new $e(h,n)},0),h}},resume:{title:"Aditya Shinde — Career profile",iconSvg:B.resume,width:1240,height:760,createContent:Oe},files:{title:"Files",iconSvg:B.files,width:780,height:540,createContent:et},notes:{title:"Notes",iconSvg:B.notes,width:700,height:540,createContent:tt},calendar:{title:"Calendar",iconSvg:B.calendar,width:560,height:540,createContent:nt},calculator:{title:"Calculator",iconSvg:B.calculator,width:340,height:500,createContent:it},settings:{title:"Settings",iconSvg:B.settings,width:900,height:650,createContent:()=>Je(a)},projects:{title:"Selected projects — Aditya Shinde",iconSvg:B.projects,width:1320,height:780,createContent:h=>Ke(h)},contact:{title:"Contact — Aditya Shinde",iconSvg:B.contact,width:1240,height:760,createContent:Qe}},o={projects:"work",resume:"resume",contact:"contact"},p=Object.fromEntries(Object.entries(o).map(([h,w])=>[w,h])),u=[["files","Files"],["notes","Notes"],["calendar","Calendar"],["calculator","Calculator"],["projects","Work"],["resume","Resume"],["contact","Contact"],["terminal","Terminal"],["settings","Settings"]],d=document.getElementById("desktop-app-shortcuts"),g=document.getElementById("dock-app-shortcuts");u.forEach(([h,w])=>{const $=r[h];if(!$)return;const L=document.createElement("button");L.type="button",L.className="desktop-icon-item",L.dataset.launchApp=h,L.setAttribute("aria-label",`Open ${w}`),L.innerHTML=`<span class="icon-svg-wrap">${$.iconSvg}</span><span class="icon-label">${w}</span>`,d.appendChild(L);const I=document.createElement("button");I.type="button",I.className="dock-item",I.dataset.launchApp=h,I.title=`Open ${w}`,I.setAttribute("aria-label",`Open ${w}`),I.innerHTML=`${$.iconSvg}<span class="dock-tooltip">${w}</span>`,g.appendChild(I)});const x=document.getElementById("system-clock"),v=()=>{const h=new Date;x.dateTime=h.toISOString(),x.textContent=new Intl.DateTimeFormat("en-IN",{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}).format(h)};v(),setInterval(v,3e4);const k=document.getElementById("desktop-widget-time"),P=document.getElementById("desktop-widget-date"),C=()=>{const h=new Date;k&&(k.textContent=new Intl.DateTimeFormat("en-IN",{hour:"numeric",minute:"2-digit"}).format(h)),P&&(P.textContent=new Intl.DateTimeFormat("en-IN",{weekday:"long",month:"long",day:"numeric"}).format(h))};C(),setInterval(C,3e4);const b=document.getElementById("desktop-note-preview"),W=()=>{if(b)try{const h=Ee().trim();b.textContent=h?h.slice(0,100):"Nothing saved yet."}catch(h){b.textContent="Notes are unavailable in this browser.",console.error("Unable to read desktop note:",h)}};W(),window.addEventListener("desktop-note-updated",W);function f(h,w=!0,$=!1,L=""){var U;const I=h.toLowerCase().trim(),A=I==="work"?"projects":I;if(A==="control-center"){c.toggle();return}if(r[A]){if($&&Object.keys(o).forEach(j=>{j!==A&&n.closeWindow(j)}),w&&o[A]){const j=`#${o[A]}`;window.location.hash!==j&&window.history.pushState(null,"",j)}const G=r[A],V=n.windows.get(A);A==="projects"&&L&&V&&((U=V.element.querySelector(".study-experience"))==null||U.navigateToProject(L)),n.createWindow({id:A,title:G.title,iconSvg:G.iconSvg,content:G.createContent(L),width:G.width,height:G.height,isTerminal:!!G.isTerminal})}}window.openAppByName=f;function O(h=!0){Object.keys(o).forEach(w=>n.closeWindow(w)),h&&window.location.hash!=="#home"&&window.history.pushState(null,"","#home")}function N(){const h=window.location.hash.slice(1).split("/")[0].toLowerCase();if(!h||h==="home"){O(!1);return}const w=p[h];w&&f(w,!1,!0)}window.addEventListener("hashchange",N),n.onWindowClosed=h=>{const w=o[h];w&&window.location.hash===`#${w}`&&window.history.replaceState(null,"",`${window.location.pathname}${window.location.search}`)},s.addEventListener("click",h=>{const w=h.target.closest("[data-launch-app]");if(w){const I=!!w.closest(".os-dock-container"),A=w.dataset.launchApp;if(I&&n.windows.has(A)){n.windows.get(A).isMinimized?n.restoreWindow(A):n.activeWindow===A?n.minimizeWindow(A):n.focusWindow(A);return}f(w.dataset.launchApp,!0,!1,w.dataset.projectTarget||"");return}const $=h.target.closest('a[href^="#"]');if(!$)return;h.preventDefault();const L=$.dataset.portfolioRoute||$.getAttribute("href").slice(1);L==="home"?O():f(L,!0,!0)}),(K=document.getElementById("top-control-center-btn"))==null||K.addEventListener("click",O),(Q=document.getElementById("top-spotlight-trigger"))==null||Q.addEventListener("click",()=>c.open()),(D=document.getElementById("top-open-terminal"))==null||D.addEventListener("click",()=>f("terminal")),(E=document.getElementById("top-open-projects"))==null||E.addEventListener("click",()=>f("projects",!0,!0)),(R=document.getElementById("top-open-resume"))==null||R.addEventListener("click",()=>f("resume",!0,!0)),(z=document.getElementById("top-open-settings"))==null||z.addEventListener("click",()=>f("settings")),(J=document.getElementById("top-recruit-btn"))==null||J.addEventListener("click",()=>f("contact",!0,!0)),window.addEventListener("keydown",h=>{(h.metaKey||h.ctrlKey)&&h.key.toLowerCase()==="k"&&(h.preventDefault(),c.toggle())}),N()});
