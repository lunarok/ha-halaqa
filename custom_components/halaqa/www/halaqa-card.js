var at=Object.defineProperty;var st=Object.getOwnPropertyDescriptor;var c=(i,s,e,t)=>{for(var a=t>1?void 0:t?st(s,e):s,r=i.length-1,o;r>=0;r--)(o=i[r])&&(a=(t?o(s,e,a):o(a))||a);return t&&a&&at(s,e,a),a};var se=globalThis,re=se.ShadowRoot&&(se.ShadyCSS===void 0||se.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ce=Symbol(),Le=new WeakMap,V=class{constructor(s,e,t){if(this._$cssResult$=!0,t!==ce)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=e}get styleSheet(){let s=this.o,e=this.t;if(re&&s===void 0){let t=e!==void 0&&e.length===1;t&&(s=Le.get(e)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),t&&Le.set(e,s))}return s}toString(){return this.cssText}},E=i=>new V(typeof i=="string"?i:i+"",void 0,ce),P=(i,...s)=>{let e=i.length===1?i[0]:s.reduce((t,a,r)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+i[r+1],i[0]);return new V(e,i,ce)},je=(i,s)=>{if(re)i.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of s){let t=document.createElement("style"),a=se.litNonce;a!==void 0&&t.setAttribute("nonce",a),t.textContent=e.cssText,i.appendChild(t)}},ue=re?i=>i:i=>i instanceof CSSStyleSheet?(s=>{let e="";for(let t of s.cssRules)e+=t.cssText;return E(e)})(i):i;var{is:rt,defineProperty:nt,getOwnPropertyDescriptor:it,getOwnPropertyNames:ot,getOwnPropertySymbols:lt,getPrototypeOf:dt}=Object,ne=globalThis,Ne=ne.trustedTypes,ht=Ne?Ne.emptyScript:"",ct=ne.reactiveElementPolyfillSupport,Q=(i,s)=>i,J={toAttribute(i,s){switch(s){case Boolean:i=i?ht:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,s){let e=i;switch(s){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},ie=(i,s)=>!rt(i,s),He={attribute:!0,type:String,converter:J,reflect:!1,useDefault:!1,hasChanged:ie};Symbol.metadata??=Symbol("metadata"),ne.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,e=He){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(s,e),!e.noAccessor){let t=Symbol(),a=this.getPropertyDescriptor(s,t,e);a!==void 0&&nt(this.prototype,s,a)}}static getPropertyDescriptor(s,e,t){let{get:a,set:r}=it(this.prototype,s)??{get(){return this[e]},set(o){this[e]=o}};return{get:a,set(o){let d=a?.call(this);r?.call(this,o),this.requestUpdate(s,d,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??He}static _$Ei(){if(this.hasOwnProperty(Q("elementProperties")))return;let s=dt(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(Q("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Q("properties"))){let e=this.properties,t=[...ot(e),...lt(e)];for(let a of t)this.createProperty(a,e[a])}let s=this[Symbol.metadata];if(s!==null){let e=litPropertyMetadata.get(s);if(e!==void 0)for(let[t,a]of e)this.elementProperties.set(t,a)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let a=this._$Eu(e,t);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let e=[];if(Array.isArray(s)){let t=new Set(s.flat(1/0).reverse());for(let a of t)e.unshift(ue(a))}else s!==void 0&&e.push(ue(s));return e}static _$Eu(s,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(s.set(t,this[t]),delete this[t]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return je(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,e,t){this._$AK(s,t)}_$ET(s,e){let t=this.constructor.elementProperties.get(s),a=this.constructor._$Eu(s,t);if(a!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:J).toAttribute(e,t.type);this._$Em=s,r==null?this.removeAttribute(a):this.setAttribute(a,r),this._$Em=null}}_$AK(s,e){let t=this.constructor,a=t._$Eh.get(s);if(a!==void 0&&this._$Em!==a){let r=t.getPropertyOptions(a),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:J;this._$Em=a;let d=o.fromAttribute(e,r.type);this[a]=d??this._$Ej?.get(a)??d,this._$Em=null}}requestUpdate(s,e,t,a=!1,r){if(s!==void 0){let o=this.constructor;if(a===!1&&(r=this[s]),t??=o.getPropertyOptions(s),!((t.hasChanged??ie)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(o._$Eu(s,t))))return;this.C(s,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,e,{useDefault:t,reflect:a,wrapped:r},o){t&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,o??e??this[s]),r!==!0||o!==void 0)||(this._$AL.has(s)||(this.hasUpdated||t||(e=void 0),this._$AL.set(s,e)),a===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,r]of this._$Ep)this[a]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[a,r]of t){let{wrapped:o}=r,d=this[a];o!==!0||this._$AL.has(a)||d===void 0||this.C(a,void 0,r,d)}}let s=!1,e=this._$AL;try{s=this.shouldUpdate(e),s?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw s=!1,this._$EM(),t}s&&this._$AE(e)}willUpdate(s){}_$AE(s){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(s){}firstUpdated(s){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[Q("elementProperties")]=new Map,R[Q("finalized")]=new Map,ct?.({ReactiveElement:R}),(ne.reactiveElementVersions??=[]).push("2.1.2");var ye=globalThis,Me=i=>i,oe=ye.trustedTypes,Ue=oe?oe.createPolicy("lit-html",{createHTML:i=>i}):void 0,Ke="$lit$",q=`lit$${Math.random().toFixed(9).slice(2)}$`,We="?"+q,ut=`<${We}>`,I=document,Z=()=>I.createComment(""),X=i=>i===null||typeof i!="object"&&typeof i!="function",ve=Array.isArray,pt=i=>ve(i)||typeof i?.[Symbol.iterator]=="function",pe=`[ 	
\f\r]`,Y=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ie=/-->/g,Oe=/>/g,M=RegExp(`>|${pe}(?:([^\\s"'>=/]+)(${pe}*=${pe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Fe=/'/g,De=/"/g,Ge=/^(?:script|style|textarea|title)$/i,xe=i=>(s,...e)=>({_$litType$:i,strings:s,values:e}),n=xe(1),Mt=xe(2),Ut=xe(3),O=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),Be=new WeakMap,U=I.createTreeWalker(I,129);function Ve(i,s){if(!ve(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ue!==void 0?Ue.createHTML(s):s}var gt=(i,s)=>{let e=i.length-1,t=[],a,r=s===2?"<svg>":s===3?"<math>":"",o=Y;for(let d=0;d<e;d++){let h=i[d],_,m,u=-1,g=0;for(;g<h.length&&(o.lastIndex=g,m=o.exec(h),m!==null);)g=o.lastIndex,o===Y?m[1]==="!--"?o=Ie:m[1]!==void 0?o=Oe:m[2]!==void 0?(Ge.test(m[2])&&(a=RegExp("</"+m[2],"g")),o=M):m[3]!==void 0&&(o=M):o===M?m[0]===">"?(o=a??Y,u=-1):m[1]===void 0?u=-2:(u=o.lastIndex-m[2].length,_=m[1],o=m[3]===void 0?M:m[3]==='"'?De:Fe):o===De||o===Fe?o=M:o===Ie||o===Oe?o=Y:(o=M,a=void 0);let f=o===M&&i[d+1].startsWith("/>")?" ":"";r+=o===Y?h+ut:u>=0?(t.push(_),h.slice(0,u)+Ke+h.slice(u)+q+f):h+q+(u===-2?d:f)}return[Ve(i,r+(i[e]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),t]},ee=class i{constructor({strings:s,_$litType$:e},t){let a;this.parts=[];let r=0,o=0,d=s.length-1,h=this.parts,[_,m]=gt(s,e);if(this.el=i.createElement(_,t),U.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(a=U.nextNode())!==null&&h.length<d;){if(a.nodeType===1){if(a.hasAttributes())for(let u of a.getAttributeNames())if(u.endsWith(Ke)){let g=m[o++],f=a.getAttribute(u).split(q),k=/([.?@])?(.*)/.exec(g);h.push({type:1,index:r,name:k[2],strings:f,ctor:k[1]==="."?_e:k[1]==="?"?me:k[1]==="@"?fe:G}),a.removeAttribute(u)}else u.startsWith(q)&&(h.push({type:6,index:r}),a.removeAttribute(u));if(Ge.test(a.tagName)){let u=a.textContent.split(q),g=u.length-1;if(g>0){a.textContent=oe?oe.emptyScript:"";for(let f=0;f<g;f++)a.append(u[f],Z()),U.nextNode(),h.push({type:2,index:++r});a.append(u[g],Z())}}}else if(a.nodeType===8)if(a.data===We)h.push({type:2,index:r});else{let u=-1;for(;(u=a.data.indexOf(q,u+1))!==-1;)h.push({type:7,index:r}),u+=q.length-1}r++}}static createElement(s,e){let t=I.createElement("template");return t.innerHTML=s,t}};function W(i,s,e=i,t){if(s===O)return s;let a=t!==void 0?e._$Co?.[t]:e._$Cl,r=X(s)?void 0:s._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),r===void 0?a=void 0:(a=new r(i),a._$AT(i,e,t)),t!==void 0?(e._$Co??=[])[t]=a:e._$Cl=a),a!==void 0&&(s=W(i,a._$AS(i,s.values),a,t)),s}var ge=class{constructor(s,e){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:e},parts:t}=this._$AD,a=(s?.creationScope??I).importNode(e,!0);U.currentNode=a;let r=U.nextNode(),o=0,d=0,h=t[0];for(;h!==void 0;){if(o===h.index){let _;h.type===2?_=new te(r,r.nextSibling,this,s):h.type===1?_=new h.ctor(r,h.name,h.strings,this,s):h.type===6&&(_=new be(r,this,s)),this._$AV.push(_),h=t[++d]}o!==h?.index&&(r=U.nextNode(),o++)}return U.currentNode=I,a}p(s){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(s,t,e),e+=t.strings.length-2):t._$AI(s[e])),e++}},te=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,e,t,a){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=s,this._$AB=e,this._$AM=t,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,e=this._$AM;return e!==void 0&&s?.nodeType===11&&(s=e.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,e=this){s=W(this,s,e),X(s)?s===l||s==null||s===""?(this._$AH!==l&&this._$AR(),this._$AH=l):s!==this._$AH&&s!==O&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):pt(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==l&&X(this._$AH)?this._$AA.nextSibling.data=s:this.T(I.createTextNode(s)),this._$AH=s}$(s){let{values:e,_$litType$:t}=s,a=typeof t=="number"?this._$AC(s):(t.el===void 0&&(t.el=ee.createElement(Ve(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===a)this._$AH.p(e);else{let r=new ge(a,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(s){let e=Be.get(s.strings);return e===void 0&&Be.set(s.strings,e=new ee(s)),e}k(s){ve(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,a=0;for(let r of s)a===e.length?e.push(t=new i(this.O(Z()),this.O(Z()),this,this.options)):t=e[a],t._$AI(r),a++;a<e.length&&(this._$AR(t&&t._$AB.nextSibling,a),e.length=a)}_$AR(s=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);s!==this._$AB;){let t=Me(s).nextSibling;Me(s).remove(),s=t}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},G=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,e,t,a,r){this.type=1,this._$AH=l,this._$AN=void 0,this.element=s,this.name=e,this._$AM=a,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=l}_$AI(s,e=this,t,a){let r=this.strings,o=!1;if(r===void 0)s=W(this,s,e,0),o=!X(s)||s!==this._$AH&&s!==O,o&&(this._$AH=s);else{let d=s,h,_;for(s=r[0],h=0;h<r.length-1;h++)_=W(this,d[t+h],e,h),_===O&&(_=this._$AH[h]),o||=!X(_)||_!==this._$AH[h],_===l?s=l:s!==l&&(s+=(_??"")+r[h+1]),this._$AH[h]=_}o&&!a&&this.j(s)}j(s){s===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},_e=class extends G{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===l?void 0:s}},me=class extends G{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==l)}},fe=class extends G{constructor(s,e,t,a,r){super(s,e,t,a,r),this.type=5}_$AI(s,e=this){if((s=W(this,s,e,0)??l)===O)return;let t=this._$AH,a=s===l&&t!==l||s.capture!==t.capture||s.once!==t.once||s.passive!==t.passive,r=s!==l&&(t===l||a);a&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},be=class{constructor(s,e,t){this.element=s,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(s){W(this,s)}};var _t=ye.litHtmlPolyfillSupport;_t?.(ee,te),(ye.litHtmlVersions??=[]).push("3.3.3");var Qe=(i,s,e)=>{let t=e?.renderBefore??s,a=t._$litPart$;if(a===void 0){let r=e?.renderBefore??null;t._$litPart$=a=new te(s.insertBefore(Z(),r),r,void 0,e??{})}return a._$AI(i),a};var $e=globalThis,y=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Qe(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};y._$litElement$=!0,y.finalized=!0,$e.litElementHydrateSupport?.({LitElement:y});var mt=$e.litElementPolyfillSupport;mt?.({LitElement:y});($e.litElementVersions??=[]).push("4.2.2");var A=i=>(s,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(i,s)}):customElements.define(i,s)};var ft={attribute:!0,type:String,converter:J,reflect:!1,hasChanged:ie},bt=(i=ft,s,e)=>{let{kind:t,metadata:a}=e,r=globalThis.litPropertyMetadata.get(a);if(r===void 0&&globalThis.litPropertyMetadata.set(a,r=new Map),t==="setter"&&((i=Object.create(i)).wrapped=!0),r.set(e.name,i),t==="accessor"){let{name:o}=e;return{set(d){let h=s.get.call(this);s.set.call(this,d),this.requestUpdate(o,h,i,!0,d)},init(d){return d!==void 0&&this.C(o,void 0,i,d),d}}}if(t==="setter"){let{name:o}=e;return function(d){let h=this[o];s.call(this,d),this.requestUpdate(o,h,i,!0,d)}}throw Error("Unsupported decorator location: "+t)};function x(i){return(s,e)=>typeof e=="object"?bt(i,s,e):((t,a,r)=>{let o=a.hasOwnProperty(r);return a.constructor.createProperty(r,t),o?Object.getOwnPropertyDescriptor(a,r):void 0})(i,s,e)}function p(i){return x({...i,state:!0,attribute:!1})}var de=["full","title","progress","none"];function $(i){let s=i?.header;return s&&de.includes(s)?s:i?.show_name===!1?"title":"full"}function L(i){if(i.header&&!de.includes(i.header))throw new Error(`header must be one of ${de.join(", ")}`)}function j(i){return{name:"header",selector:{select:{mode:"dropdown",options:de.map(s=>({value:s,label:i(s)}))}}}}var we={en:{translation:"Translation shown under each verse",no_translation:"None (Arabic only)",downloading:"Downloading the translation ({progress}/{total})\u2026",translation_error:"The translation could not be downloaded.",translation_credit:"Translation: {title}, version {version}, {source}. Unchanged text.",footnotes:"Notes",surah:"Surah",description:"Read today's portion of the Quran with tajweed colours.",height:"Page height (px, default: 15 lines)",page:"Page",juz:"Juz",portion:"Today's portion: pages {from} to {to}",portion_one:"Today's portion: page {from}",portion_done:"Today's portion is read",khatm_done:"Khatm completed",mark_read:"Mark as read",mark_read_to:"Mark as read up to page {page}",already_read:"Already read",my_page:"My page",previous:"Previous page",next:"Next page",legend:"Legend",no_rule:"No tajweed rule on this page.",generated:"Tajweed colours are generated by software: check them against a printed mushaf before teaching.",no_learner:"You are not a Halaqa learner yet: add one in the integration settings to track your reading.",not_loaded:"Halaqa is not set up.",error:"Could not load the page.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",show_legend:"Show the legend",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",title:"Khatm",progress:"{surahs} surahs \xB7 {pct} % of the Quran"},fr:{translation:"Traduction affich\xE9e sous chaque verset",no_translation:"Aucune (arabe seul)",downloading:"T\xE9l\xE9chargement de la traduction ({progress}/{total})\u2026",translation_error:"La traduction n'a pas pu \xEAtre t\xE9l\xE9charg\xE9e.",translation_credit:"Traduction : {title}, version {version}, {source}. Texte non modifi\xE9.",footnotes:"Notes",surah:"Sourate",description:"Lire la portion du jour du Coran avec les couleurs du tajwid.",height:"Hauteur de la page (px, par d\xE9faut : 15 lignes)",page:"Page",juz:"Juz",portion:"Portion du jour : pages {from} \xE0 {to}",portion_one:"Portion du jour : page {from}",portion_done:"Portion du jour lue",khatm_done:"Khatm termin\xE9",mark_read:"Marquer comme lu",mark_read_to:"Marquer comme lu jusqu'\xE0 la page {page}",already_read:"D\xE9j\xE0 lu",my_page:"Ma page",previous:"Page pr\xE9c\xE9dente",next:"Page suivante",legend:"L\xE9gende",no_rule:"Aucune r\xE8gle de tajwid sur cette page.",generated:"Les couleurs du tajwid sont g\xE9n\xE9r\xE9es par programme : \xE0 comparer au mushaf papier avant tout usage en cours.",no_learner:"Vous n'\xEAtes pas encore lecteur Halaqa : ajoutez-vous dans les param\xE8tres de l'int\xE9gration pour suivre votre lecture.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger la page.",sources:"Sources",learner:"Lecteur (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me du lecteur)",font_size:"Taille du texte arabe (px)",show_legend:"Afficher la l\xE9gende",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",title:"Khatm",progress:"{surahs} sourates \xB7 {pct} % du Coran"},ar:{translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629",no_translation:"\u0628\u0644\u0627 \u062A\u0631\u062C\u0645\u0629 (\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637)",downloading:"\u062C\u0627\u0631\u064D \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629 ({progress}/{total})\u2026",translation_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629.",translation_credit:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {title}\u060C \u0627\u0644\u0625\u0635\u062F\u0627\u0631 {version}\u060C {source}. \u0646\u0635 \u063A\u064A\u0631 \u0645\u0639\u062F\u064E\u0651\u0644.",footnotes:"\u062D\u0648\u0627\u0634\u064D",surah:"\u0633\u0648\u0631\u0629",description:"\u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645 \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646 \u0628\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F.",height:"\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0635\u0641\u062D\u0629 (px\u060C \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0661\u0665 \u0633\u0637\u0631\u064B\u0627)",page:"\u0635\u0641\u062D\u0629",juz:"\u062C\u0632\u0621",portion:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0645\u0646 \u0635\u0641\u062D\u0629 {from} \u0625\u0644\u0649 {to}",portion_one:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0635\u0641\u062D\u0629 {from}",portion_done:"\u062A\u0645\u0651\u062A \u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645",khatm_done:"\u062A\u0645\u0651\u062A \u0627\u0644\u062E\u062A\u0645\u0629",mark_read:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629",mark_read_to:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u062D\u062A\u0649 \u0635\u0641\u062D\u0629 {page}",already_read:"\u0645\u0642\u0631\u0648\u0621\u0629",my_page:"\u0635\u0641\u062D\u062A\u064A",previous:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",next:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",legend:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",no_rule:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062D\u0643\u0627\u0645 \u062A\u062C\u0648\u064A\u062F \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.",generated:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F \u0645\u0648\u0644\u0651\u062F\u0629 \u0622\u0644\u064A\u064B\u0627: \u062A\u064F\u0631\u0627\u062C\u064E\u0639 \u0639\u0644\u0649 \u0645\u0635\u062D\u0641 \u0645\u0637\u0628\u0648\u0639 \u0642\u0628\u0644 \u0627\u0633\u062A\u0639\u0645\u0627\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062A\u0639\u0644\u064A\u0645.",no_learner:"\u0644\u0633\u062A \u0642\u0627\u0631\u0626\u064B\u0627 \u0641\u064A \u062D\u0644\u0642\u0629 \u0628\u0639\u062F: \u0623\u0636\u0641 \u0646\u0641\u0633\u0643 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0642\u0631\u0627\u0621\u062A\u0643.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0642\u0627\u0631\u0626 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0627\u0644\u064A)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0642\u0627\u0631\u0626)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",show_legend:"\u0625\u0638\u0647\u0627\u0631 \u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",title:"\u0627\u0644\u062E\u062A\u0645\u0629",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646"},id:{translation:"Terjemahan di bawah setiap ayat",no_translation:"Tidak ada (hanya bahasa Arab)",downloading:"Mengunduh terjemahan ({progress}/{total})\u2026",translation_error:"Terjemahan tidak dapat diunduh.",translation_credit:"Terjemahan: {title}, versi {version}, {source}. Teks tidak diubah.",footnotes:"Catatan",surah:"Surah",description:"Baca bacaan Al-Qur'an hari ini dengan warna tajwid.",height:"Tinggi halaman (px, bawaan: 15 baris)",page:"Halaman",juz:"Juz",portion:"Bacaan hari ini: halaman {from} sampai {to}",portion_one:"Bacaan hari ini: halaman {from}",portion_done:"Bacaan hari ini sudah selesai",khatm_done:"Khatam selesai",mark_read:"Tandai sudah dibaca",mark_read_to:"Tandai sudah dibaca sampai halaman {page}",already_read:"Sudah dibaca",my_page:"Halaman saya",previous:"Halaman sebelumnya",next:"Halaman berikutnya",legend:"Keterangan",no_rule:"Tidak ada hukum tajwid di halaman ini.",generated:"Warna tajwid dibuat oleh program: periksa dengan mushaf cetak sebelum dipakai mengajar.",no_learner:"Anda belum menjadi pembaca Halaqa: tambahkan diri Anda di pengaturan integrasi untuk mencatat bacaan.",not_loaded:"Halaqa belum diatur.",error:"Halaman tidak dapat dimuat.",sources:"Sumber",learner:"Pembaca (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema pembaca)",font_size:"Ukuran teks Arab (px)",show_legend:"Tampilkan keterangan",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",title:"Khatam",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an"}};function ke(i){let s=(i||"en").split("-")[0];return s in we?s:"en"}function b(i,s,e={}){let t=we[ke(i)][s]??we.en[s];for(let[a,r]of Object.entries(e))t=t.replace(`{${a}}`,String(r));return t}var yt="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function F(i){return String(i).replace(/\d/g,s=>yt[Number(s)])}var Je=["quran_com","nuraniyah","indonesia"];async function vt(){if(customElements.get("ha-form")||!window.loadCardHelpers)return;await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.()}var C=class extends y{constructor(){super(...arguments);this._learners=[];this._themeNames={};this._quranTranslations=[];this._label=e=>b(this.hass?.language,e.name)}setConfig(e){this._config=e}async firstUpdated(){if(await vt(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/learners"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}try{let e=await this.hass.callWS({type:"frontend/get_translations",language:this.hass.language,category:"selector",integration:["halaqa"]}),t="component.halaqa.selector.tajweed_theme.options.";this._themeNames=Object.fromEntries(Je.map(a=>[a,e.resources[t+a]??a]))}catch{this._themeNames={}}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:Je.map(e=>({value:e,label:this._themeNames[e]??e}))}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:b(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"height",selector:{number:{min:200,max:2e3,mode:"box"}}},{name:"show_legend",selector:{boolean:{}}},j(e=>b(this.hass?.language,`header_${e}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","font_size","height"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:n`<ha-form
      .hass=${this.hass}
      .data=${{show_legend:!0,header:$(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};c([x({attribute:!1})],C.prototype,"hass",2),c([p()],C.prototype,"_config",2),c([p()],C.prototype,"_learners",2),c([p()],C.prototype,"_themeNames",2),c([p()],C.prototype,"_quranTranslations",2),C=c([A("halaqa-khatm-card-editor")],C);var Ye="Halaqa Amiri Quran",xt=28;function $t(){if(document.getElementById("halaqa-font"))return;let i=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${Ye}";src:url("${i}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var w=class extends y{constructor(){super(...arguments);this._busy=!1;this._showLegend=!1;this._translations={};this._request=0}static getConfigElement(){return document.createElement("halaqa-khatm-card-editor")}static getStubConfig(){return{show_legend:!0}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");L(e);let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation;this._config=e,this._showLegend=e.show_legend!==!1,t&&this.hass&&(this._page=void 0,this._load())}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),$t()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;let t=this._lang;if(t!==this._translationsLang&&(this._translationsLang=t,this._loadTranslations(t)),!this._data&&!this._error&&!this._busy){this._load();return}let a=this._data?.learner?.progress_entity_id,r=a?this.hass.states[a]?.last_updated:void 0;r&&this._progressStamp&&r!==this._progressStamp&&this._load(this._page),this._progressStamp=r}get _lang(){return ke(this.hass?.locale?.language??this.hass?.language)}_t(e,t){return b(this._lang,e,t)}async _loadTranslations(e){try{let t=await this.hass.callWS({type:"frontend/get_translations",language:e,category:"selector",integration:["halaqa"]});this._translations=t.resources}catch{this._translations={}}}_ruleName(e){return this._translations[`component.halaqa.selector.tajweed_rule.options.${e}`]??e}async _load(e){if(!this.hass||!this._config)return;this._busy=!0;let t=++this._request;try{let a={type:"halaqa/page"};e&&(a.page=e),this._config.learner&&(a.subentry_id=this._config.learner),this._config.theme&&(a.theme=this._config.theme),this._config.translation&&(a.translation=this._config.translation),this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let r=await this.hass.callWS(a);if(t!==this._request)return;let o=this._data?.page!==r.page;this._data=r,this._page=r.page,o&&(await this.updateComplete,this.shadowRoot?.querySelector(".page")?.scrollTo({top:0})),this._error=void 0,this._pollTranslation(r);let d=r.learner?.progress_entity_id;this._progressStamp=d?this.hass.states[d]?.last_updated:void 0}catch(a){if(t!==this._request)return;let r=a?.code;this._error=r==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_pollTranslation(e){window.clearTimeout(this._poll),(e.translation?.state==="downloading"||e.translation?.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._load(this._page)},3e3))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}_go(e){!this._data||e<1||e>this._data.page_count||this._load(e)}async _markRead(){let e=this._data;if(!this.hass||!e?.learner)return;let t=e.page,a={to_page:t};this._config?.learner&&e.learner.device_id&&(a.device_id=e.learner.device_id);let r=e.learner.khatm?.portion_to_page??t,o=Math.min(t<r?t+1:t,e.page_count);this._page=o,this._busy=!0;try{await this.hass.callService("halaqa","mark_read",a),await this._load(o)}finally{this._busy=!1}}render(){if(!this._config||!this.hass)return l;if(this._error)return n`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._data;if(!e)return n`<ha-card><div class="message">…</div></ha-card>`;let t=e.theme,a=Number(this._config.font_size)||xt,r=Number(this._config.height)||0,o=[`--halaqa-font-size:${a}px`,r?`--halaqa-page-height:${r}px`:"",t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";");return n`
      <ha-card>
        ${this._renderTitle(e)} ${this._renderHeader(e)}
        <div class="page ${t.background?"themed":""}" style=${o}>
          ${this._renderVerses(e)}
        </div>
        ${this._renderNav(e)} ${this._renderActions(e)}
        ${this._renderLegend(e)} ${this._renderFooter(e)}
      </ha-card>
    `}_renderTitle(e){let t=e.learner,a=$(this._config);if(a==="none")return l;let r=t?.khatm,o=r?(this._index?.surahs??[]).filter(d=>d.end_page<=r.position).length:0;return n`<div class="top">
      ${a==="progress"?l:n`<div class="title">
            ${this._t("title")}${t&&a==="full"?n` · ${t.name}`:l}
          </div>`}
      ${r?n`<div class="sub">
            ${this._t("progress",{surahs:o,pct:r.progress.toFixed(1)})}
          </div>`:l}
    </div>`}_renderHeader(e){let t=this._index,a=e.verses[0]?.surah??e.chapters[0]?.number,r=Array.from({length:e.page_count},(d,h)=>h+1),o=d=>this._go(Number(d.target.value));return n`
      <div class="header">
        <label class="menu surah-menu">
          <span>${this._t("surah")}</span>
          <select @change=${o} ?disabled=${!t}>
            ${(t?.surahs??[]).map(d=>n`<option value=${d.start_page} ?selected=${d.number===a}>
                ${d.number}. ${d.name_ar} · ${d.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("juz")}</span>
          <select @change=${o} ?disabled=${!t}>
            ${(t?.juz_start_pages??[]).map((d,h)=>n`<option value=${d} ?selected=${h+1===e.juz}>
                ${h+1}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("page")}</span>
          <select @change=${o}>
            ${r.map(d=>n`<option value=${d} ?selected=${d===e.page}>${d}</option>`)}
          </select>
        </label>
      </div>
    `}_color(e){return e[1]?this._data.theme.colors[e[1]]??null:null}_renderRuns(e){return e.map(t=>{let a=this._color(t);return a?n`<span class="r" style="color:${a}" title=${this._ruleName(t[1])}
            >${t[0]}</span
          >`:t[0]})}_renderVerses(e){let t=e.translation;if(t?.state==="ready"&&t.verses)return this._renderBilingual(e,t.verses);let a=t?.state==="downloading"||t?.state==="missing"?n`<div class="tr-notice">
            ${this._t("downloading",{progress:t.progress??0,total:t.total??114})}
          </div>`:t?.state==="error"?n`<div class="tr-notice warn">${this._t("translation_error")}</div>`:l;return n`${a}${this._renderMushaf(e)}`}_renderBilingual(e,t){let a=new Map(e.chapters.map(o=>[o.number,o])),r=e.translation?.info?.language??"";return e.verses.map((o,d)=>{let[h,_]=t[d]??["",""];return n`
        ${o.ayah===1?this._renderSurahStart(o,a.get(o.surah)?.name_ar):l}
        <div class="bi">
          <p class="text" lang="ar" dir="rtl">
            ${this._renderRuns(o.segments)}<span class="ayah-end"
              >&nbsp;۝${F(o.ayah)}</span
            >
          </p>
          <p class="tr" lang=${r} dir="ltr">
            <span class="tr-num">${o.surah}:${o.ayah}</span> ${h}
          </p>
          ${_?n`<details class="notes" lang=${r} dir="ltr">
                <summary>${this._t("footnotes")}</summary>
                <p>${_}</p>
              </details>`:l}
        </div>
      `})}_renderMushaf(e){let t=new Map(e.chapters.map(d=>[d.number,d])),a=[],r=[],o=()=>{r.length&&a.push(n`<p class="text" lang="ar" dir="rtl">${r}</p>`),r=[]};for(let d of e.verses)d.ayah===1&&(o(),a.push(this._renderSurahStart(d,t.get(d.surah)?.name_ar))),r.push(n`<span class="verse">${this._renderRuns(d.segments)}<span class="ayah-end"
              >&nbsp;۝${F(d.ayah)}</span
            ></span>
            `);return o(),a}_renderSurahStart(e,t){return n`
      <div class="surah-banner" lang="ar" dir="rtl">سُورَةُ ${t??""}</div>
      ${e.basmala?n`<div class="basmala" lang="ar" dir="rtl">
            ${this._renderRuns(e.basmala)}
          </div>`:l}
    `}_renderNav(e){let t=e.learner?.khatm?.next_page;return n`
      <div class="nav" dir="rtl">
        <button
          class="icon"
          title=${this._t("previous")}
          ?disabled=${e.page<=1||this._busy}
          @click=${()=>this._go(e.page-1)}
        >
          ›
        </button>
        ${t&&t!==e.page?n`<button class="link" @click=${()=>this._go(t)}>
              ${this._t("my_page")} (${t})
            </button>`:n`<span></span>`}
        <button
          class="icon"
          title=${this._t("next")}
          ?disabled=${e.page>=e.page_count||this._busy}
          @click=${()=>this._go(e.page+1)}
        >
          ‹
        </button>
      </div>
    `}_renderActions(e){let t=e.learner;if(!t)return n`<div class="hint">${this._t("no_learner")}</div>`;let a=t.khatm;if(!a)return l;let r;a.finished?r=this._t("khatm_done"):a.done_today?r=`\u2713 ${this._t("portion_done")}`:a.portion_from_page===a.portion_to_page?r=this._t("portion_one",{from:a.portion_from_page??""}):r=this._t("portion",{from:a.portion_from_page??"",to:a.portion_to_page??""});let o=e.page<=a.position;return n`
      <div class="actions">
        <div class="status">
          ${$(this._config)==="full"?n`<span>${t.name}</span>`:l}
          <span>${r}</span>
          <span class="pct">${a.progress.toFixed(1)} %</span>
        </div>
        ${o?n`<div class="read">✓ ${this._t("already_read")}</div>`:n`<button
              class="primary"
              ?disabled=${this._busy}
              @click=${()=>this._markRead()}
            >
              ${e.page>a.position+1?this._t("mark_read_to",{page:e.page}):this._t("mark_read")}
            </button>`}
      </div>
    `}_legendEntries(e){let t=new Map;for(let[a,r]of Object.entries(e.theme.colors)){if(!r)continue;let o=t.get(r)??[],d=this._ruleName(a);o.includes(d)||o.push(d),t.set(r,o)}return[...t.entries()]}_renderLegend(e){let t=this._legendEntries(e),a=e.theme;return n`
      <details class="legend" ?open=${this._showLegend}>
        <summary>${this._t("legend")}</summary>
        ${t.length?n`<ul style=${a.background?`background:${a.background}`:""}>
              ${t.map(([r,o])=>n`<li>
                  <span class="swatch" style="background:${r}"></span>
                  <span
                    class="label"
                    style=${a.text_color?`color:${a.text_color}`:""}
                    title=${a.legend[r]??""}
                    >${o.join(this._lang==="ar"?"\u060C ":", ")}</span
                  >
                </li>`)}
            </ul>`:n`<div class="hint">${this._t("no_rule")}</div>`}
      </details>
    `}_renderFooter(e){return n`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${e.attribution}</p>
        <p>
          <a href="https://tanzil.net" target="_blank" rel="noreferrer">tanzil.net</a> ·
          <a href="https://github.com/cpfair/quran-tajweed" target="_blank" rel="noreferrer"
            >cpfair/quran-tajweed</a
          >
          · Amiri Quran (SIL OFL 1.1)
        </p>
        ${e.translation?.info?n`<p>
              ${this._t("translation_credit",{title:e.translation.info.title,version:e.translation.info.version??"?",source:e.translation.info.source})}
              <a href=${e.translation.info.source_url} target="_blank" rel="noreferrer"
                >${e.translation.info.source}</a
              >
            </p>`:l}
        <p class="warn">${this._t("generated")}</p>
      </details>
    `}};w.styles=P`
    :host {
      --halaqa-page-bg: var(--card-background-color, #fff);
      --halaqa-text: var(--primary-text-color);
    }
    ha-card {
      overflow: hidden;
    }
    .message {
      padding: 16px;
    }
    .top {
      padding: 12px 16px 0;
    }
    .title {
      font-size: 1.2em;
      font-weight: 500;
    }
    .sub {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto;
      align-items: end;
      gap: 8px;
      padding: 12px 16px 8px;
    }
    .menu {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      color: var(--secondary-text-color);
      font-size: 0.8em;
    }
    .menu select {
      font: inherit;
      font-size: 1.15em;
      color: var(--primary-text-color);
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      padding: 6px 8px;
      min-width: 0;
      max-width: 100%;
      cursor: pointer;
    }
    .page {
      /* Fixed height (15 lines by default) so the card does not jump from page
         to page; a longer page scrolls inside. */
      height: var(
        --halaqa-page-height,
        calc(var(--halaqa-font-size) * 2.3 * 15 + 16px)
      );
      overflow-y: auto;
      box-sizing: border-box;
      background: var(--halaqa-page-bg);
      color: var(--halaqa-text);
      padding: 8px 16px;
      margin: 0 8px;
      border-radius: 8px;
    }
    .page.themed {
      box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
    }
    .text,
    .basmala,
    .surah-banner {
      font-family: "${E(Ye)}", "Amiri Quran", "Amiri", serif;
      font-size: var(--halaqa-font-size);
    }
    .text {
      margin: 0;
      line-height: 2.3;
      text-align: justify;
      text-align-last: center;
    }
    .basmala {
      text-align: center;
      line-height: 2.2;
    }
    .surah-banner {
      text-align: center;
      font-size: calc(var(--halaqa-font-size) * 0.85);
      margin: 12px 0 4px;
      padding: 4px 0;
      border-top: 1px solid currentColor;
      border-bottom: 1px solid currentColor;
      opacity: 0.85;
    }
    .bi {
      padding: 4px 0 10px;
      border-bottom: 1px solid rgba(127, 127, 127, 0.2);
    }
    .bi .text {
      text-align: right;
      text-align-last: auto;
    }
    .tr {
      margin: 2px 0 0;
      font-size: 0.95em;
      line-height: 1.5;
    }
    .tr-num {
      opacity: 0.6;
      font-size: 0.85em;
    }
    .notes {
      padding: 2px 0 0;
      font-size: 0.85em;
      opacity: 0.85;
    }
    .notes p {
      margin: 4px 0;
      white-space: pre-line;
    }
    .tr-notice {
      font-size: 0.9em;
      padding: 6px 0;
      opacity: 0.8;
    }
    .ayah-end {
      white-space: nowrap;
    }
    .nav {
      box-sizing: content-box;
      height: 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 16px 0;
    }
    button {
      font: inherit;
      cursor: pointer;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
      padding: 6px 14px;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    button.icon {
      font-size: 1.4em;
      line-height: 1;
      padding: 4px 14px 6px;
    }
    button.link {
      border: none;
      color: var(--primary-color);
    }
    button.primary {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-weight: 500;
      width: 100%;
      padding: 10px 16px;
    }
    .actions {
      padding: 8px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .status {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 12px;
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .status .pct {
      margin-inline-start: auto;
    }
    .read,
    button.primary {
      /* Same height read or not, so the card keeps its size. */
      box-sizing: border-box;
      height: 44px;
    }
    .read {
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--success-color, #43a047);
      padding: 6px;
    }
    .hint {
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 8px 16px;
    }
    details {
      padding: 4px 16px 8px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 4px 0;
    }
    .legend ul {
      list-style: none;
      margin: 4px 0 0;
      padding: 8px;
      border-radius: 6px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 6px 12px;
    }
    .legend li {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.9em;
    }
    .swatch {
      flex: none;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25);
    }
    .warn {
      color: var(--warning-color, #b26a00);
      font-size: 0.85em;
    }
    .footer p {
      margin: 4px 0;
      font-size: 0.8em;
      color: var(--secondary-text-color);
    }
    .footer a {
      color: var(--primary-color);
    }
  `,c([x({attribute:!1})],w.prototype,"hass",2),c([p()],w.prototype,"_config",2),c([p()],w.prototype,"_data",2),c([p()],w.prototype,"_error",2),c([p()],w.prototype,"_busy",2),c([p()],w.prototype,"_showLegend",2),c([p()],w.prototype,"_translations",2),c([p()],w.prototype,"_index",2),w=c([A("halaqa-khatm-card")],w);customElements.define("halaqa-card",class extends w{});window.customCards=window.customCards||[];window.customCards.some(i=>i.type==="halaqa-khatm-card")||window.customCards.push({type:"halaqa-khatm-card",name:"Halaqa Khatm",get description(){let i=document.querySelector("home-assistant")?.hass;return b(i?.locale?.language??i?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Ae={en:{listen:"Listen",stop:"Stop",listen_browser:"Listen here",audio_error:"The audio could not be played in this browser.",audio_credit:"Audio: EveryAyah.com, verse by verse.",media_player:"Speaker for \xAB Listen \xBB (default: the hifz speaker)",description:"Memorize the Quran: today's new passages and spaced reviews.",today:"Today",new:"New",review:"Review",overdue:"{days} d late",stage_learning:"learning",stage_young:"consolidating",stage_mature:"well known",verses:"verses {from}\u2013{to}",whole:"whole surah",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite from memory, starting with:",memorized:"Memorized",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hifz is done",next_review:"Next review: {date}",plan_finished:"The whole Quran is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{surahs} surahs \xB7 {pct} % of the Quran",reviewed:"{count} recited today",no_learner:"You do not follow the hifz yet: add a \xAB Hifz \xBB device in the integration settings.",not_loaded:"Halaqa is not set up.",error:"Could not load the hifz.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",browse:"Read a surah",back_today:"Back to today's work",close:"Close"},fr:{listen:"\xC9couter",stop:"Arr\xEAter",listen_browser:"\xC9couter ici",audio_error:"L'audio n'a pas pu \xEAtre lu dans ce navigateur.",audio_credit:"Audio : EveryAyah.com, verset par verset.",media_player:"Enceinte pour \xAB \xC9couter \xBB (par d\xE9faut : celle du hifz)",description:"M\xE9moriser le Coran : les nouveaux passages du jour et les r\xE9visions espac\xE9es.",today:"Aujourd'hui",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",stage_learning:"en apprentissage",stage_young:"en consolidation",stage_mature:"bien ancr\xE9",verses:"versets {from} \xE0 {to}",whole:"sourate enti\xE8re",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez de m\xE9moire, en commen\xE7ant par :",memorized:"M\xE9moris\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Hifz du jour termin\xE9",next_review:"Prochaine r\xE9vision : {date}",plan_finished:"Tout le Coran est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{surahs} sourates \xB7 {pct} % du Coran",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",no_learner:"Vous ne suivez pas encore le hifz : ajoutez un \xE9quipement \xAB Hifz \xBB dans les param\xE8tres de l'int\xE9gration.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le hifz.",sources:"Sources",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",browse:"Lire une sourate",back_today:"Revenir au programme du jour",close:"Fermer"},id:{listen:"Dengarkan",stop:"Hentikan",listen_browser:"Dengarkan di sini",audio_error:"Audio tidak dapat diputar di peramban ini.",audio_credit:"Audio: EveryAyah.com, per ayat.",media_player:"Speaker untuk \xAB Dengarkan \xBB (bawaan: speaker hifz)",description:"Menghafal Al-Qur'an: bagian baru hari ini dan murajaah berjarak.",today:"Hari ini",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",stage_learning:"sedang dihafal",stage_young:"sedang dikuatkan",stage_mature:"sudah kuat",verses:"ayat {from}\u2013{to}",whole:"satu surah",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Baca dari hafalan, dimulai dengan:",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hifz hari ini selesai",next_review:"Murajaah berikutnya: {date}",plan_finished:"Seluruh Al-Qur'an ada dalam murajaah Anda. Masya Allah!",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an",reviewed:"{count} disetor hari ini",no_learner:"Anda belum mengikuti hifz: tambahkan perangkat \xAB Hifz \xBB di pengaturan integrasi.",not_loaded:"Halaqa belum diatur.",error:"Gagal memuat hifz.",sources:"Sumber",learner:"Santri (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (baca dari hafalan)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",browse:"Baca surah",back_today:"Kembali ke program hari ini",close:"Tutup"},ar:{listen:"\u0627\u0633\u062A\u0645\u0627\u0639",stop:"\u0625\u064A\u0642\u0627\u0641",listen_browser:"\u0627\u0633\u062A\u0645\u0627\u0639 \u0647\u0646\u0627",audio_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u0648\u062A \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D.",audio_credit:"\u0627\u0644\u0635\u0648\u062A: EveryAyah.com\u060C \u0622\u064A\u0629 \u0628\u0622\u064A\u0629.",media_player:"\u0645\u0643\u0628\u0651\u0631 \u0627\u0644\u0635\u0648\u062A \u0644\u0632\u0631 \xAB \u0627\u0633\u062A\u0645\u0627\u0639 \xBB (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0645\u0643\u0628\u0651\u0631 \u0635\u0648\u062A \u0627\u0644\u062D\u0641\u0638)",description:"\u062D\u0641\u0638 \u0627\u0644\u0642\u0631\u0622\u0646: \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u062A\u0628\u0627\u0639\u062F\u0629.",today:"\u0627\u0644\u064A\u0648\u0645",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",stage_learning:"\u0642\u064A\u062F \u0627\u0644\u062D\u0641\u0638",stage_young:"\u0642\u064A\u062F \u0627\u0644\u062A\u062B\u0628\u064A\u062A",stage_mature:"\u0645\u062A\u0642\u0646",verses:"\u0627\u0644\u0622\u064A\u0627\u062A {from}\u2013{to}",whole:"\u0627\u0644\u0633\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0651\u0639 \u0645\u0646 \u062D\u0641\u0638\u0643\u060C \u0628\u062F\u0621\u064B\u0627 \u0628\u0640:",memorized:"\u062D\u064F\u0641\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u0651\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u064F\u0646\u062C\u0632 \u062D\u0641\u0638 \u0627\u0644\u064A\u0648\u0645",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",plan_finished:"\u0627\u0644\u0642\u0631\u0622\u0646 \u0643\u0644\u0647 \u0641\u064A \u0645\u0631\u0627\u062C\u0639\u062A\u0643. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u062D\u0641\u0638 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u0641\u0638 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0641\u0638.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0633\u0645\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",browse:"\u0642\u0631\u0627\u0621\u0629 \u0633\u0648\u0631\u0629",back_today:"\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u064A\u0648\u0645",close:"\u0625\u063A\u0644\u0627\u0642"}};function wt(i){let s=(i||"en").split("-")[0];return s in Ae?s:"en"}function ae(i,s,e={}){let t=Ae[wt(i)][s]??Ae.en[s];for(let[a,r]of Object.entries(e))t=t.replace(`{${a}}`,String(r));return t}var Se="Halaqa Amiri Quran",Ze=28,kt=["quran_com","nuraniyah","indonesia"],At=3;function St(){if(document.getElementById("halaqa-font"))return;let i=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${Se}";src:url("${i}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var v=class extends y{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._audioError=!1;this._queue=[];this._request=0}static getConfigElement(){return document.createElement("halaqa-hifz-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");L(e);let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),St()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll),this._stopLocal()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return ae(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hifz/status"};this._config.learner&&(t.subentry_id=this._config.learner);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let r=a.learner?.due_entity_id;this._stamp=r?this.hass.states[r]?.last_updated:void 0,this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let o=this._items();!this._browse&&!o.some(d=>d.key===this._selected)&&await this._select(o[0]?.key)}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.key===e)}async _select(e){e!==this._local?.key&&this._stopLocal(),this._browse=void 0,this._selected=e,this._passage=void 0,this._hidden=!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadPassage()}async _loadPassage(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hifz/passage",key:e};this._config?.theme&&(t.theme=this._config.theme),this._config?.translation&&(t.translation=this._config.translation);try{let a=await this.hass.callWS(t);if(this._selected!==e)return;this._passage=a;let r=a.translation?.state;(r==="downloading"||r==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadPassage()},3e3))}catch{this._error="error"}}async _openPage(e){if(!this.hass||!(e>=1))return;window.clearTimeout(this._poll);let t={type:"halaqa/page",page:e},a=this._config?.theme??this._status?.learner?.tajweed_theme;a&&(t.theme=a),this._config?.translation&&(t.translation=this._config.translation),this._selected=void 0,this._passage=void 0,this._stopLocal();try{let r=await this.hass.callWS(t);this._browse=r;let o=r.translation?.state;(o==="downloading"||o==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._browse?.page===e&&this._openPage(e)},3e3))}catch{this._error="error"}}get _player(){return this._config?.media_player||this._status?.learner?.media_player||void 0}_playButtons(e){return n`${this._player?this._playing===e?n`<button class="link" @click=${()=>this._stop()}>■ ${this._t("stop")}</button>`:n`<button class="link" @click=${()=>this._listen(e)}>
            ▶ ${this._t("listen")}
          </button>`:l}
    ${this._local?.key===e?n`<button class="link" @click=${()=>this._stopLocal()}>
          ■ ${this._t("stop")} (${this._local.index+1}/${this._local.total})
        </button>`:n`<button class="link" @click=${()=>this._listenLocal(e)}>
          🎧 ${this._t("listen_browser")}
        </button>`}`}_pageKey(e){let t=new Map;for(let _ of e.verses)t.set(_.surah,[...t.get(_.surah)??[],_.ayah]);let a=this._browseSurah;(!a||!t.has(a))&&(a=[...t.entries()].sort((_,m)=>m[1].length-_[1].length)[0]?.[0]);let r=a?t.get(a):void 0;if(!a||!r?.length)return;let o=Math.min(...r),d=Math.max(...r),h=this._status?.surahs[String(a)]?.ayahs;return o===1&&d===h?`quran:surah:${a}`:`quran:range:${a}:${o}-${a}:${d}`}_passageLabel(e){let t=e.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+))$/);if(!t)return"";let a=Number(t[1]??t[2]),r=this._status?.surahs[String(a)]?.name??String(a);return t[1]?`${r} \xB7 ${this._t("whole")}`:`${r} \xB7 ${this._t("verses",{from:t[3],to:t[4]})}`}async _listen(e=this._selected){let t=this._player;if(!this.hass||!e||!t)return;let a={item:e,media_player:t},r=this._status?.learner;this._config?.learner&&r?.device_id&&(a.device_id=r.device_id);try{await this.hass.callService("halaqa","play",a),this._playing=e}catch{this._playing=void 0}}async _listenLocal(e=this._selected){if(!this.hass||!e)return;this._stopLocal();let t={type:"halaqa/hifz/playlist",key:e};this._config?.learner&&(t.subentry_id=this._config.learner);try{let a=await this.hass.callWS(t);if(!a.urls.length)return;this._queue=a.urls,this._audio=new Audio,this._audio.addEventListener("ended",()=>this._playLocal((this._local?.index??0)+1)),this._audio.addEventListener("error",()=>{this._audioError=!0,this._stopLocal()}),this._audioError=!1,this._local={key:e,index:0,total:a.urls.length},this._playLocal(0)}catch{this._audioError=!0,this._stopLocal()}}_playLocal(e){let t=this._audio;if(!(!t||!this._local)){if(e>=this._queue.length){this._stopLocal();return}this._local={...this._local,index:e},t.src=this._queue[e],t.play().catch(()=>{this._audioError=!0,this._stopLocal()})}}_stopLocal(){this._audio&&(this._audio.pause(),this._audio.removeAttribute("src"),this._audio=void 0),this._queue=[],this._local=void 0}async _stop(){let e=this._player;this._playing=void 0,this.hass&&e&&await this.hass.callService("halaqa","stop",{media_player:e})}async _grade(e){let t=this._selected;if(!this.hass||!t)return;let a={type:"halaqa/hifz/review",key:t,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,await this._load()}finally{this._busy=!1}}_surahName(e){let t=this._status?.surahs[String(e)];return t?`${t.name_ar} \xB7 ${t.name}`:String(e)}_range(e){let t=this._status?.surahs[String(e.surah)]?.ayahs;return e.from_ayah===1&&e.to_ayah===t?this._t("whole"):this._t("verses",{from:e.from_ayah,to:e.to_ayah})}render(){if(!this._config||!this.hass)return l;if(this._error)return n`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return n`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner;if(!t)return n`<ha-card><div class="message">${this._t("no_learner")}</div></ha-card>`;let a=$(this._config);return n`
      <ha-card>
        ${a==="none"?l:n`<div class="header">
          ${a==="progress"?l:n`<div class="title">
                Hifz${a==="full"?n` · ${t.name}`:l}
              </div>`}
          <div class="sub">
            ${this._t("progress",{surahs:t.memorized_surahs.length,pct:t.progress.toFixed(1)})}
            ${t.reviewed_today?n` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
          </div>
        </div>`}
        ${t.done_today?this._renderDone(t):this._renderToday(t)}
        ${this._renderBrowse(t)}
        ${this._browse?this._renderPage(this._browse):this._renderPassage()}
        ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){let t=e.next_review?new Date(e.next_review+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"}):void 0;return n`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.plan_finished?n`<div>${this._t("plan_finished")}</div>`:l}
      ${t?n`<div class="sub">${this._t("next_review",{date:t})}</div>`:l}
    </div>`}_renderToday(e){let t=this._items();return n`
      <ul class="list">
        ${t.map(a=>{let r=e.new.some(o=>o.key===a.key);return n`<li>
            <button
              class="item ${a.key===this._selected?"selected":""}"
              @click=${()=>this._select(a.key)}
            >
              <span class="badge ${r?"new":""}"
                >${r?this._t("new"):this._t("review")}</span
              >
              <span class="name" lang="ar">${this._surahName(a.surah)}</span>
              <span class="range">${this._range(a)}</span>
              ${!r&&a.overdue_days?n`<span class="late">${this._t("overdue",{days:a.overdue_days})}</span>`:l}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(e){let t=this._index;if(!t)return l;let a=this._browse?.page,r=this._browse?this._pageKey(this._browse):void 0,o=r?Number(r.split(":")[2]):void 0,d=this._browse?.juz,h=new Set(e.memorized_surahs),_=g=>{this._browseSurah=void 0,this._openPage(Number(g.target.value))},m=g=>{let f=Number(g.target.value),k=t.surahs.find(he=>he.number===f)?.start_page;k&&(this._browseSurah=f,this._openPage(k))},u=Array.from({length:t.page_count},(g,f)=>f+1);return n`<div class="browse">
      <div class="sub">${this._t("browse")}</div>
      <div class="menus">
        <label class="menu surah-menu">
          <span>${b(this._lang,"surah")}</span>
          <select @change=${m}>
            <option value="" ?selected=${!o}>—</option>
            ${t.surahs.map(g=>n`<option value=${g.number} ?selected=${g.number===o}>
                ${h.has(g.number)?"\u2713 ":""}${g.number}. ${g.name_ar} · ${g.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${b(this._lang,"juz")}</span>
          <select @change=${_}>
            <option value="" ?selected=${!d}>—</option>
            ${t.juz_start_pages.map((g,f)=>n`<option value=${g} ?selected=${f+1===d}>${f+1}</option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${b(this._lang,"page")}</span>
          <select @change=${_}>
            <option value="" ?selected=${!a}>—</option>
            ${u.map(g=>n`<option value=${g} ?selected=${g===a}>${g}</option>`)}
          </select>
        </label>
      </div>
    </div>`}_style(e){return[`--halaqa-font-size:${Number(this._config?.font_size)||Ze}px`,e.background?`--halaqa-page-bg:${e.background}`:"",e.text_color?`--halaqa-text:${e.text_color}`:""].join(";")}_renderPage(e){let t=this._pageKey(e),a=e.theme,r=e.translation,o=r?.info?.language??"",d=r?.state==="ready"?r.verses:void 0;return n`<div class="passage">
      <div class="page" style=${this._style(a)}>
        ${e.verses.map((h,_)=>{let m=h.ayah===1?n`<div class="surah-banner" lang="ar" dir="rtl">
                سُورَةُ ${this._status?.surahs[String(h.surah)]?.name_ar??""}
              </div>
              ${h.basmala?n`<div class="basmala" lang="ar" dir="rtl">${this._runs(a,h.basmala)}</div>`:l}`:l,[u,g]=d?.[_]??["",""];return n`${m}
            <div class=${d?"bi":"flow"}>
              <p class="text" lang="ar" dir="rtl">
                ${this._runs(a,h.segments)}<span class="ayah-end"
                  >&nbsp;۝${F(h.ayah)}</span
                >
              </p>
              ${d?n`<p class="tr" lang=${o} dir="ltr">
                      <span class="tr-num">${h.surah}:${h.ayah}</span> ${u}
                    </p>
                    ${g?n`<details class="notes" lang=${o} dir="ltr">
                          <summary>${b(this._lang,"footnotes")}</summary>
                          <p>${g}</p>
                        </details>`:l}`:l}
            </div>`})}
      </div>
      ${r?.state==="downloading"||r?.state==="missing"?n`<div class="sub">
            ${b(this._lang,"downloading",{progress:r.progress??0,total:r.total??114})}
          </div>`:l}
      ${t?n`<div class="tools">
            <span class="sub">${this._passageLabel(t)}</span>
            ${this._playButtons(t)}
          </div>`:l}
      ${this._audioError?n`<div class="sub warn center">${this._t("audio_error")}</div>`:l}
      <div class="tools">
        ${e.page>1?n`<button class="link" @click=${()=>this._openPage(e.page-1)}>
              ‹ ${b(this._lang,"previous")}
            </button>`:l}
        ${this._items().length?n`<button class="link" @click=${()=>this._select(this._items()[0]?.key)}>
              ${this._t("back_today")}
            </button>`:n`<button class="link" @click=${()=>this._browse=void 0}>
              ${this._t("close")}
            </button>`}
        ${e.page<e.page_count?n`<button class="link" @click=${()=>this._openPage(e.page+1)}>
              ${b(this._lang,"next")} ›
            </button>`:l}
      </div>
    </div>`}_color(e,t){return t[1]?e.colors[t[1]]??null:null}_runs(e,t){return t.map(a=>{let r=this._color(e,a);return r?n`<span style="color:${r}">${a[0]}</span>`:a[0]})}_cue(e){return e.segments.map(a=>a[0]).join("").split(" ").slice(0,At).join(" ")+" \u2026"}_renderPassage(){let e=this._passage;if(!this._selected)return l;if(!e)return n`<div class="message">…</div>`;let t=e.theme,r=[`--halaqa-font-size:${Number(this._config?.font_size)||Ze}px`,t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";"),o=this._isNew(this._selected),d=e.verses[0],h=e.translation,_=h?.info?.language??"",m=h?.state==="ready"?h.verses:void 0;return n`
      <div class="passage">
        ${this._hidden&&d?n`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="text" lang="ar" dir="rtl" style=${r}>${this._cue(d)}</p>
            </div>`:n`<div class="page" style=${r}>
              ${d?.basmala?n`<div class="basmala" lang="ar" dir="rtl">
                    ${this._runs(t,d.basmala)}
                  </div>`:l}
              ${m?e.verses.map((u,g)=>{let[f,k]=m[g]??["",""];return n`<div class="bi">
                      <p class="text" lang="ar" dir="rtl">
                        ${this._runs(t,u.segments)}<span class="ayah-end"
                          >&nbsp;۝${F(u.ayah)}</span
                        >
                      </p>
                      <p class="tr" lang=${_} dir="ltr">
                        <span class="tr-num">${u.surah}:${u.ayah}</span> ${f}
                      </p>
                      ${k?n`<details class="notes" lang=${_} dir="ltr">
                            <summary>${b(this._lang,"footnotes")}</summary>
                            <p>${k}</p>
                          </details>`:l}
                    </div>`}):n`<p class="text" lang="ar" dir="rtl">
                    ${e.verses.map(u=>n`<span>${this._runs(t,u.segments)}<span class="ayah-end"
                            >&nbsp;۝${F(u.ayah)}</span
                          ></span>
                          `)}
                  </p>`}
            </div>
            ${h?.state==="downloading"||h?.state==="missing"?n`<div class="sub">
                  ${b(this._lang,"downloading",{progress:h.progress??0,total:h.total??114})}
                </div>`:h?.state==="error"?n`<div class="sub warn">${b(this._lang,"translation_error")}</div>`:l}`}
        <div class="tools">
          <button class="link" @click=${()=>this._hidden=!this._hidden}>
            ${this._hidden?this._t("show_text"):this._t("hide_text")}
          </button>
          ${this._selected?this._playButtons(this._selected):l}
        </div>
        ${this._audioError?n`<div class="sub warn center">${this._t("audio_error")}</div>`:l}
        <div class="grades">
          ${o?n`
                <button class="g good" ?disabled=${this._busy} @click=${()=>this._grade("good")}>
                  ${this._t("memorized")}
                </button>
                <button
                  class="g hesitant"
                  ?disabled=${this._busy}
                  @click=${()=>this._grade("hesitant")}
                >
                  ${this._t("hesitant")}
                </button>
              `:["good","hesitant","forgotten"].map(u=>n`<button class="g ${u}" ?disabled=${this._busy} @click=${()=>this._grade(u)}>
                    ${this._t(u)}
                  </button>`)}
        </div>
      </div>
    `}_renderFooter(){return n`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${this._passage?.attribution??""}</p>
        ${this._passage?.translation?.info?n`<p>
              ${b(this._lang,"translation_credit",{title:this._passage.translation.info.title,version:this._passage.translation.info.version??"?",source:this._passage.translation.info.source})}
              <a href=${this._passage.translation.info.source_url} target="_blank" rel="noreferrer"
                >${this._passage.translation.info.source}</a
              >
            </p>`:l}
        <p>${this._t("audio_credit")}</p>
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};v.styles=P`
    :host {
      --halaqa-page-bg: var(--card-background-color, #fff);
      --halaqa-text: var(--primary-text-color);
    }
    ha-card {
      overflow: hidden;
    }
    .message {
      padding: 16px;
    }
    .header {
      padding: 12px 16px 4px;
    }
    .title {
      font-size: 1.2em;
      font-weight: 500;
    }
    .sub {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .list {
      list-style: none;
      margin: 8px 0 0;
      padding: 0 8px;
      max-height: 220px;
      overflow-y: auto;
    }
    button {
      font: inherit;
      cursor: pointer;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
      padding: 6px 14px;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .item {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 10px;
      border: none;
      border-radius: 8px;
      text-align: start;
      padding: 8px;
    }
    .item.selected {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.12);
    }
    .badge {
      font-size: 0.75em;
      border-radius: 10px;
      padding: 1px 8px;
      background: var(--secondary-background-color, #eee);
      color: var(--secondary-text-color);
    }
    .badge.new {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }
    .name {
      font-weight: 500;
    }
    .range,
    .late {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .late {
      color: var(--warning-color, #b26a00);
    }
    .passage {
      padding: 8px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .page {
      max-height: calc(var(--halaqa-font-size) * 2.3 * 10);
      overflow-y: auto;
      background: var(--halaqa-page-bg);
      color: var(--halaqa-text);
      padding: 8px 16px;
      border-radius: 8px;
    }
    .text,
    .basmala {
      font-family: "${E(Se)}", "Amiri Quran", "Amiri", serif;
      font-size: var(--halaqa-font-size);
    }
    .text {
      margin: 0;
      line-height: 2.3;
      text-align: justify;
      text-align-last: center;
    }
    .basmala {
      text-align: center;
      line-height: 2.2;
    }
    .ayah-end {
      white-space: nowrap;
    }
    .cue {
      padding: 8px 0;
    }
    .cue .text {
      text-align: center;
      opacity: 0.8;
    }
    button.link {
      border: none;
      color: var(--primary-color, #03a9f4);
    }
    .tools {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px;
    }
    .browse {
      padding: 8px 16px 0;
    }
    .menus {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto;
      gap: 8px;
      margin-top: 4px;
    }
    .menu {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      color: var(--secondary-text-color);
      font-size: 0.8em;
    }
    .menu select {
      font: inherit;
      font-size: 1.15em;
      color: var(--primary-text-color);
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      padding: 6px 8px;
      min-width: 0;
      max-width: 100%;
    }
    .surah-banner {
      text-align: center;
      font-family: "${E(Se)}", "Amiri Quran", "Amiri", serif;
      font-size: calc(var(--halaqa-font-size) * 0.9);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      margin: 8px 0 4px;
    }
    .flow {
      display: inline;
    }
    .flow .text {
      display: inline;
    }
    .bi {
      padding: 4px 0 8px;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    }
    .bi .text {
      text-align: right;
      text-align-last: auto;
    }
    .tr {
      margin: 2px 0 0;
      line-height: 1.5;
      font-size: 0.95em;
    }
    .tr-num {
      color: var(--secondary-text-color);
      font-size: 0.8em;
    }
    .notes summary {
      font-size: 0.8em;
    }
    .notes p {
      font-size: 0.85em;
      color: var(--secondary-text-color);
    }
    .center {
      text-align: center;
    }
    .warn {
      color: var(--warning-color, #b26a00);
    }
    .grades {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
      gap: 8px;
    }
    .g {
      height: 44px;
      font-weight: 500;
      color: #fff;
      border: none;
    }
    .g.good {
      background: var(--success-color, #43a047);
    }
    .g.hesitant {
      background: var(--warning-color, #ffa600);
    }
    .g.forgotten {
      background: var(--error-color, #db4437);
    }
    .done {
      padding: 24px 16px;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .done .big {
      color: var(--success-color, #43a047);
      font-size: 1.2em;
    }
    details {
      padding: 4px 16px 8px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 4px 0;
    }
    .footer p {
      margin: 4px 0;
      font-size: 0.8em;
      color: var(--secondary-text-color);
    }
  `,c([x({attribute:!1})],v.prototype,"hass",2),c([p()],v.prototype,"_config",2),c([p()],v.prototype,"_status",2),c([p()],v.prototype,"_passage",2),c([p()],v.prototype,"_selected",2),c([p()],v.prototype,"_hidden",2),c([p()],v.prototype,"_error",2),c([p()],v.prototype,"_busy",2),c([p()],v.prototype,"_playing",2),c([p()],v.prototype,"_local",2),c([p()],v.prototype,"_audioError",2),c([p()],v.prototype,"_browse",2),c([p()],v.prototype,"_index",2),v=c([A("halaqa-hifz-card")],v);var N=class extends y{constructor(){super(...arguments);this._learners=[];this._quranTranslations=[];this._label=e=>{if(e.name==="translation")return b(this.hass?.language,"translation");let t=e.name==="hide_text"?"hide_text_default":e.name;return ae(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/hifz/status"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:kt}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:b(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"media_player",selector:{entity:{domain:"media_player"}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"hide_text",selector:{boolean:{}}},j(e=>ae(this.hass?.language,`header_${e}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","media_player","font_size"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:n`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,header:$(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};c([x({attribute:!1})],N.prototype,"hass",2),c([p()],N.prototype,"_config",2),c([p()],N.prototype,"_learners",2),c([p()],N.prototype,"_quranTranslations",2),N=c([A("halaqa-hifz-card-editor")],N);window.customCards=window.customCards||[];window.customCards.some(i=>i.type==="halaqa-hifz-card")||window.customCards.push({type:"halaqa-hifz-card",name:"Halaqa Hifz",get description(){let i=document.querySelector("home-assistant")?.hass;return ae(i?.locale?.language??i?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Te={en:{description:"Learn An-Nawawi's 40 hadiths: Arabic, translation, explanation and reviews.",title:"An-Nawawi's 40 hadiths",number:"Hadith {n}",new:"New",review:"Review",overdue:"{days} d late",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite the hadith from memory:",explanation:"Explanation",benefits:"Benefits",words:"Meaning of words",memorized:"Learned",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hadiths are done",next_new:"Next hadith: {date}",next_review:"Next review: {date}",finished:"All {total} hadiths are in your reviews. M\u0101 sh\u0101' All\u0101h!",not_translated:"Not translated into your language on HadeethEnc yet: English text.",progress:"{count} / {total} hadiths",reviewed:"{count} recited today",browse:"Read a hadith",today:"Today's work",downloading:"Downloading the hadiths from HadeethEnc\u2026 {progress} / {total}",download_error:"The hadiths could not be downloaded. Halaqa will try again.",no_learner:"You do not follow the hadiths yet: add a \xAB Hadith \xBB device in the integration settings. You can still read them.",not_loaded:"Halaqa is not set up.",error:"Could not load the hadiths.",sources:"Sources",source_credit:"Texts, translations and explanations: {source}, unchanged. Downloaded on {date}.",learner:"Learner (default: the logged-in user)",language:"Translation (default: the learner's language)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"Apprendre les 40 hadiths de Nawawi : arabe, traduction, explication et r\xE9visions.",title:"Les 40 hadiths de Nawawi",number:"Hadith {n}",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez le hadith de m\xE9moire :",explanation:"Explication",benefits:"Enseignements",words:"Sens des mots",memorized:"Appris",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Les hadiths du jour sont termin\xE9s",next_new:"Prochain hadith : {date}",next_review:"Prochaine r\xE9vision : {date}",finished:"Les {total} hadiths sont dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",not_translated:"Pas encore traduit dans votre langue sur HadeethEnc : texte en anglais.",progress:"{count} / {total} hadiths",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",browse:"Lire un hadith",today:"Programme du jour",downloading:"T\xE9l\xE9chargement des hadiths depuis HadeethEnc\u2026 {progress} / {total}",download_error:"Les hadiths n'ont pas pu \xEAtre t\xE9l\xE9charg\xE9s. Halaqa r\xE9essaiera.",no_learner:"Vous ne suivez pas encore les hadiths : ajoutez un \xE9quipement \xAB Hadith \xBB dans les r\xE9glages de l'int\xE9gration. Vous pouvez quand m\xEAme les lire.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger les hadiths.",sources:"Sources",source_credit:"Textes, traductions et explications : {source}, sans modification. T\xE9l\xE9charg\xE9s le {date}.",learner:"\xC9l\xE8ve (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue de l'\xE9l\xE8ve)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Menghafal 40 hadits Nawawi: teks Arab, terjemahan, penjelasan dan murajaah.",title:"40 Hadits Nawawi",number:"Hadits {n}",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Hafalkan hadits ini tanpa melihat:",explanation:"Penjelasan",benefits:"Faedah",words:"Arti kata",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hadits hari ini selesai",next_new:"Hadits berikutnya: {date}",next_review:"Murajaah berikutnya: {date}",finished:"Ke-{total} hadits sudah masuk murajaah. Masya Allah!",not_translated:"Belum diterjemahkan ke bahasa Anda di HadeethEnc: teks bahasa Inggris.",progress:"{count} / {total} hadits",reviewed:"{count} disetorkan hari ini",browse:"Baca hadits",today:"Program hari ini",downloading:"Mengunduh hadits dari HadeethEnc\u2026 {progress} / {total}",download_error:"Hadits gagal diunduh. Halaqa akan mencoba lagi.",no_learner:"Anda belum mengikuti hadits: tambahkan perangkat \xAB Hadits \xBB di pengaturan integrasi. Anda tetap bisa membacanya.",not_loaded:"Halaqa belum diatur.",error:"Hadits gagal dimuat.",sources:"Sumber",source_credit:"Teks, terjemahan dan penjelasan: {source}, tanpa perubahan. Diunduh pada {date}.",learner:"Santri (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (hafalan tanpa melihat)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Hanya Arab",display_translation:"Hanya terjemahan",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Arab saja"},ar:{description:"\u062D\u0641\u0638 \u0627\u0644\u0623\u0631\u0628\u0639\u064A\u0646 \u0627\u0644\u0646\u0648\u0648\u064A\u0629: \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u0644\u0634\u0631\u062D \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",title:"\u0627\u0644\u0623\u0631\u0628\u0639\u0648\u0646 \u0627\u0644\u0646\u0648\u0648\u064A\u0629",number:"\u0627\u0644\u062D\u062F\u064A\u062B {n}",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0650\u0651\u0639 \u0627\u0644\u062D\u062F\u064A\u062B \u0645\u0646 \u062D\u0641\u0638\u0643:",explanation:"\u0627\u0644\u0634\u0631\u062D",benefits:"\u0645\u0646 \u0641\u0648\u0627\u0626\u062F \u0627\u0644\u062D\u062F\u064A\u062B",words:"\u0645\u0639\u0627\u0646\u064A \u0627\u0644\u0643\u0644\u0645\u0627\u062A",memorized:"\u062D\u064F\u0641\u0650\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u062D\u0627\u062F\u064A\u062B \u0627\u0644\u064A\u0648\u0645 \u0645\u0646\u062C\u0632\u0629",next_new:"\u0627\u0644\u062D\u062F\u064A\u062B \u0627\u0644\u0642\u0627\u062F\u0645: {date}",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629: {date}",finished:"\u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0643\u0644\u0647\u0627 ({total}) \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",not_translated:"\u0644\u0645 \u064A\u064F\u062A\u0631\u062C\u0645 \u0625\u0644\u0649 \u0644\u063A\u062A\u0643 \u0641\u064A HadeethEnc \u0628\u0639\u062F: \u0627\u0644\u0646\u0635 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629.",progress:"{count} / {total} \u062D\u062F\u064A\u062B\u064B\u0627",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",browse:"\u0642\u0631\u0627\u0621\u0629 \u062D\u062F\u064A\u062B",today:"\u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u064A\u0648\u0645",downloading:"\u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0645\u0646 HadeethEnc\u2026 {progress} / {total}",download_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B. \u0633\u062A\u0639\u064A\u062F \u062D\u0644\u0642\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u062F\u064A\u062B \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644. \u064A\u0645\u0643\u0646\u0643 \u0642\u0631\u0627\u0621\u062A\u0647\u0627 \u0645\u0639 \u0630\u0644\u0643.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_credit:"\u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0627\u062A \u0648\u0627\u0644\u0634\u0631\u0648\u062D: {source}\u060C \u062F\u0648\u0646 \u062A\u0639\u062F\u064A\u0644. \u0646\u064F\u0632\u0651\u0644\u062A \u0641\u064A {date}.",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function Tt(i){let s=(i||"en").split("-")[0];return s in Te?s:"en"}function D(i,s,e={}){let t=Te[Tt(i)][s]??Te.en[s];for(let[a,r]of Object.entries(e))t=t.replace(`{${a}}`,String(r));return t}var Xe="Halaqa Amiri Quran",zt=24,ze=["fr","en","id","ar"],Ee=["both","arabic","translation"];function Et(){if(document.getElementById("halaqa-font"))return;let i=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${Xe}";src:url("${i}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var S=class extends y{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._request=0}static getConfigElement(){return document.createElement("halaqa-hadith-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!ze.includes(e.language))throw new Error(`language must be one of ${ze.join(", ")}`);if(L(e),e.display&&!Ee.includes(e.display))throw new Error(`display must be one of ${Ee.join(", ")}`);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Et()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return D(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hadith/status"};this._config.learner&&(t.subentry_id=this._config.learner),this._config.language&&(t.language=this._config.language);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let r=a.learner?.due_entity_id;this._stamp=r?this.hass.states[r]?.last_updated:void 0;let o=this._items();if(this._selected===void 0||!this._text){let d=a.learner?.learned??[];await this._select(o[0]?.number??d[d.length-1]??1)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.number===e)}_isToday(e){return this._items().some(t=>t.number===e)}async _select(e){this._selected=e,this._text=void 0,this._hidden=this._isToday(e)&&!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadText()}async _loadText(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hadith/text",number:e},a=this._config?.language;a&&(t.language=a);let r=this._status?.collection.id;r&&(t.collection=r);let o=this._config?.learner??this._status?.learner?.subentry_id;o&&(t.subentry_id=o);try{let d=await this.hass.callWS(t);if(this._selected!==e)return;this._text=d,(d.state==="downloading"||d.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadText().then(()=>{this._text?.state==="ready"&&this._load()})},3e3))}catch{this._error="error"}}async _grade(e){let t=this._selected,a=this._items().find(o=>o.number===t);if(!this.hass||!a)return;let r={type:"halaqa/hadith/review",key:a.key,grade:e};this._config?.learner&&(r.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(r),this._selected=void 0,this._text=void 0,await this._load()}finally{this._busy=!1}}_title(e){return this._status?.titles[String(e)]??""}_date(e){return new Date(e.length===10?e+"T00:00:00":e).toLocaleDateString(this._lang,{weekday:e.length===10?"long":void 0,day:"numeric",month:"long",year:e.length===10?void 0:"numeric"})}render(){if(!this._config||!this.hass)return l;if(this._error)return n`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return n`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=$(this._config),r=e.language==="ar"||(this._config.display??"both")==="arabic";return n`
      <ha-card>
        ${a==="none"&&t?l:n`<div class="header">
          ${a==="full"||a==="title"?n`<div class="title" lang=${r?"ar":l} dir=${r?"rtl":l}>
                ${r?e.collection.title_ar:e.collection.name||this._t("title")}${t&&a==="full"?n` · ${t.name}`:l}
              </div>`:l}
          ${t?n`<div class="sub">
                ${this._t("progress",{count:t.learned.length,total:t.total})}
                ${t.reviewed_today?n` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
              </div>`:n`<div class="sub">${this._t("no_learner")}</div>`}
        </div>`}
        ${t?t.done_today?this._renderDone(t):this._renderToday(t):l}
        ${this._renderBrowse()} ${this._renderHadith()} ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){return n`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.finished?n`<div>${this._t("finished",{total:e.total})}</div>`:l}
      ${e.next_new&&!e.finished?n`<div class="sub">${this._t("next_new",{date:this._date(e.next_new)})}</div>`:l}
      ${e.next_review?n`<div class="sub">
            ${this._t("next_review",{date:this._date(e.next_review)})}
          </div>`:l}
    </div>`}_renderToday(e){return n`
      <ul class="list">
        ${this._items().map(t=>{let a=e.new.some(r=>r.number===t.number);return n`<li>
            <button
              class="item ${t.number===this._selected?"selected":""}"
              @click=${()=>this._select(t.number)}
            >
              <span class="badge ${a?"new":""}"
                >${a?this._t("new"):this._t("review")}</span
              >
              <span class="name">${this._t("number",{n:t.number})}</span>
              <span class="range">${this._title(t.number)}</span>
              ${!a&&t.overdue_days?n`<span class="late">${this._t("overdue",{days:t.overdue_days})}</span>`:l}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(){let e=this._status?.collection,t=e?.numbers??Array.from({length:e?.count??42},(r,o)=>o+1),a=new Set(this._status?.learner?.learned??[]);return n`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          .value=${String(this._selected??"")}
          @change=${r=>this._select(Number(r.target.value))}
        >
          ${t.map(r=>n`<option value=${r} ?selected=${r===this._selected}>
                ${a.has(r)?"\u2713 ":""}${r}. ${this._title(r)}
              </option>`)}
        </select>
      </label>
    </div>`}_renderHadith(){let e=this._text;if(!this._selected)return l;if(!e)return n`<div class="message">…</div>`;if(!e.hadith)return n`<div class="message sub ${e.state==="error"?"warn":""}">
        ${e.state==="error"?this._t("download_error"):this._t("downloading",{progress:e.progress??0,total:e.total??42})}
      </div>`;let t=e.hadith,a=e.arabic_only,r=a?"ar":e.text_language??e.language,o=a?"rtl":"ltr",d=!a&&!!e.text_language&&e.text_language!==e.language,h=Number(this._config?.font_size)||zt,_=this._isToday(this._selected),m=this._isNew(this._selected),u=a?t.explanation_ar:t.explanation,g=(a?t.hints_ar:t.hints)??[],f=this._config?.display??"both",k=a||f!=="translation",he=!a&&f!=="arabic",qe=k?(t.words_meanings_ar??[]).filter(z=>z&&(z.word||z.meaning)):[];return n`
      <div class="hadith" style="--halaqa-font-size:${h}px">
        <div class="name">
          ${this._t("number",{n:e.number})}${e.ref?n` <span class="sub">(${e.ref})</span>`:l}${this._title(e.number)&&!(a&&this._hidden)?n` · <span class="htitle" lang=${r} dir="auto">${this._title(e.number)}</span>`:l}
        </div>
        ${d&&!this._hidden?n`<div class="sub">${this._t("not_translated")}</div>`:l}
        ${this._hidden?n`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="htitle" lang=${r} dir=${o}>${a?this._title(e.number):t.title}</p>
            </div>`:n`
              ${k?n`<p class="ar" lang="ar" dir="rtl">${t.hadeeth_ar}</p>`:l}
              ${he?n`<p class="tr" lang=${r} dir="ltr">${t.hadeeth}</p>
                    <p class="meta" lang=${r} dir="ltr">
                      ${t.attribution}${t.grade?n` · ${t.grade}`:l}
                    </p>`:n`<p class="meta" lang="ar" dir="rtl">
                    ${t.attribution_ar}${t.grade_ar?n` · ${t.grade_ar}`:l}
                  </p>`}
              ${u||g.length?n`<details class="explain" lang=${r} dir=${o}>
                    <summary>${this._t("explanation")}</summary>
                    ${u?n`<p class="pre">${u}</p>`:l}
                    ${g.length?n`<div class="sub">${this._t("benefits")}</div>
                          <ul>
                            ${g.map(z=>n`<li class="pre">${z}</li>`)}
                          </ul>`:l}
                  </details>`:l}
              ${qe.length?n`<details class="explain" lang="ar" dir="rtl">
                    <summary>${this._t("words")}</summary>
                    <dl>
                      ${qe.map(z=>n`<dt>${z.word??""}</dt>
                          <dd>${z.meaning??""}</dd>`)}
                    </dl>
                  </details>`:l}
            `}
        ${_?n`<div class="tools">
                <button class="link" @click=${()=>this._hidden=!this._hidden}>
                  ${this._hidden?this._t("show_text"):this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${m?n`
                      <button
                        class="g good"
                        ?disabled=${this._busy}
                        @click=${()=>this._grade("good")}
                      >
                        ${this._t("memorized")}
                      </button>
                      <button
                        class="g hesitant"
                        ?disabled=${this._busy}
                        @click=${()=>this._grade("hesitant")}
                      >
                        ${this._t("hesitant")}
                      </button>
                    `:["good","hesitant","forgotten"].map(z=>n`<button
                          class="g ${z}"
                          ?disabled=${this._busy}
                          @click=${()=>this._grade(z)}
                        >
                          ${this._t(z)}
                        </button>`)}
              </div>`:l}
      </div>
    `}_renderFooter(){let e=this._text;return n`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>
          ${this._t("source_credit",{source:e?.source??"HadeethEnc.com",date:e?.downloaded?this._date(e.downloaded):"\u2014"})}
          <a href=${e?.source_url??"https://hadeethenc.com"} target="_blank" rel="noreferrer"
            >${e?.source??"HadeethEnc.com"}</a
          >
        </p>
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};S.styles=P`
    ha-card {
      overflow: hidden;
    }
    .message {
      padding: 16px;
    }
    .header {
      padding: 12px 16px 4px;
    }
    .title {
      font-size: 1.2em;
      font-weight: 500;
    }
    .sub {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .warn {
      color: var(--warning-color, #b26a00);
    }
    .list {
      list-style: none;
      margin: 8px 0 0;
      padding: 0 8px;
      max-height: 200px;
      overflow-y: auto;
    }
    button {
      font: inherit;
      cursor: pointer;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
      padding: 6px 14px;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .item {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 10px;
      border: none;
      border-radius: 8px;
      text-align: start;
      padding: 8px;
    }
    .item.selected {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.12);
    }
    .badge {
      font-size: 0.75em;
      border-radius: 10px;
      padding: 1px 8px;
      background: var(--secondary-background-color, #eee);
      color: var(--secondary-text-color);
    }
    .badge.new {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }
    .name {
      font-weight: 500;
    }
    .range,
    .late {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .late {
      color: var(--warning-color, #b26a00);
    }
    .browse {
      padding: 4px 16px;
    }
    .browse label {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    select {
      font: inherit;
      padding: 6px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      max-width: 100%;
    }
    .hadith {
      padding: 8px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .ar {
      font-family: "${E(Xe)}", "Amiri Quran", "Amiri", serif;
      font-size: var(--halaqa-font-size);
      line-height: 2;
      margin: 0;
      text-align: right;
    }
    .tr {
      margin: 0;
      line-height: 1.6;
    }
    .meta {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: 0.85em;
    }
    .htitle {
      font-style: italic;
    }
    .cue {
      padding: 8px 0;
      text-align: center;
    }
    .pre {
      white-space: pre-line;
    }
    .explain summary {
      font-size: 0.9em;
    }
    .explain p,
    .explain li,
    .explain dd {
      line-height: 1.6;
    }
    .explain dt {
      font-weight: 500;
    }
    button.link {
      border: none;
      color: var(--primary-color, #03a9f4);
    }
    .tools {
      display: flex;
      justify-content: center;
      gap: 8px;
    }
    .grades {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
      gap: 8px;
    }
    .g {
      height: 44px;
      font-weight: 500;
      color: #fff;
      border: none;
    }
    .g.good {
      background: var(--success-color, #43a047);
    }
    .g.hesitant {
      background: var(--warning-color, #ffa600);
    }
    .g.forgotten {
      background: var(--error-color, #db4437);
    }
    .done {
      padding: 16px;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .done .big {
      color: var(--success-color, #43a047);
      font-size: 1.2em;
    }
    details {
      padding: 4px 0;
    }
    .footer {
      padding: 4px 16px 8px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 4px 0;
    }
    .footer p {
      margin: 4px 0;
      font-size: 0.8em;
      color: var(--secondary-text-color);
    }
  `,c([x({attribute:!1})],S.prototype,"hass",2),c([p()],S.prototype,"_config",2),c([p()],S.prototype,"_status",2),c([p()],S.prototype,"_text",2),c([p()],S.prototype,"_selected",2),c([p()],S.prototype,"_hidden",2),c([p()],S.prototype,"_error",2),c([p()],S.prototype,"_busy",2),S=c([A("halaqa-hadith-card")],S);var B=class extends y{constructor(){super(...arguments);this._learners=[];this._label=e=>{let t=e.name==="hide_text"?"hide_text_default":e.name;return D(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/hadith/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language;return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.collection_name?`${t.name} \xB7 ${t.collection_name}`:t.name}))}}},{name:"language",selector:{select:{mode:"dropdown",options:ze.map(t=>({value:t,label:D(e,`lang_${t}`)}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"display",selector:{select:{mode:"dropdown",options:Ee.map(t=>({value:t,label:D(e,`display_${t}`)}))}}},{name:"hide_text",selector:{boolean:{}}},j(t=>D(e,`header_${t}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:n`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,display:"both",header:$(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};c([x({attribute:!1})],B.prototype,"hass",2),c([p()],B.prototype,"_config",2),c([p()],B.prototype,"_learners",2),B=c([A("halaqa-hadith-card-editor")],B);window.customCards=window.customCards||[];window.customCards.some(i=>i.type==="halaqa-hadith-card")||window.customCards.push({type:"halaqa-hadith-card",name:"Halaqa Hadith",get description(){let i=document.querySelector("home-assistant")?.hass;return D(i?.locale?.language??i?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Pe={en:{description:"Study a Shafi'i fiqh matn section by section: Arabic, translation and reviews.",title:"Fiqh",new:"New",review:"Review",overdue:"{days} d late",show_text:"Show the text",hide_text:"Hide the text",cue:"Recall this section from memory:",memorized:"Studied",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's fiqh is done",next_new:"Next section: {date}",next_review:"Next review: {date}",finished:"The whole plan is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} sections",reviewed:"{count} revised today",browse:"Read a section",no_learner:"You do not follow a fiqh book yet: add a \xAB Fiqh \xBB device in the integration settings.",no_book:"The fiqh book of this learner could not be read.",not_loaded:"Halaqa is not set up.",error:"Could not load the fiqh book.",draft_ar:"Arabic text to check against the institute's copy.",draft_tr:"Draft translation, not yet checked by a teacher.",reviewed_tr:"Translation reviewed, not yet validated by a teacher.",tag_historique:"Historical passage (slavery)",tag_sensible:"To study with a teacher",quran:"Quran {ref}",notes_ar:"Corrections made to the Arabic text",list:"To remember",sources:"Sources",source_ar:"Arabic text: {source} ({license}).",source_tr:"Translation: {by}, {date}.",custom_book:"Book of the institute, added in the configuration.",learner:"Learner (default: the logged-in user)",language:"Translation (default: the learner's language)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recall from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"\xC9tudier un matn de fiqh chafiite fasl par fasl : arabe, traduction et r\xE9visions.",title:"Fiqh",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"Rappelez-vous ce fasl de m\xE9moire :",memorized:"\xC9tudi\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Le fiqh du jour est termin\xE9",next_new:"Prochain fasl : {date}",next_review:"Prochaine r\xE9vision : {date}",finished:"Tout le programme est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{count} / {total} fasl",reviewed:"{count} r\xE9vis\xE9(s) aujourd'hui",browse:"Lire un fasl",no_learner:"Vous ne suivez pas encore de livre de fiqh : ajoutez un \xE9quipement \xAB Fiqh \xBB dans les r\xE9glages de l'int\xE9gration.",no_book:"Le livre de fiqh de cet apprenant n'a pas pu \xEAtre lu.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le livre de fiqh.",draft_ar:"Texte arabe \xE0 v\xE9rifier sur la copie de l'institut.",draft_tr:"Traduction en brouillon, pas encore relue par un enseignant.",reviewed_tr:"Traduction relue, pas encore valid\xE9e par un enseignant.",tag_historique:"Passage historique (esclavage)",tag_sensible:"\xC0 \xE9tudier avec un enseignant",quran:"Coran {ref}",notes_ar:"Corrections apport\xE9es au texte arabe",list:"\xC0 retenir",sources:"Sources",source_ar:"Texte arabe : {source} ({license}).",source_tr:"Traduction : {by}, {date}.",custom_book:"Livret de l'institut, ajout\xE9 dans la configuration.",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Mempelajari matan fikih Syafi'i pasal demi pasal: teks Arab, terjemahan, dan pengulangan.",title:"Fikih",new:"Baru",review:"Ulangan",overdue:"terlambat {days} hari",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Ingat kembali pasal ini dari hafalan:",memorized:"Sudah dipelajari",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Fikih hari ini selesai",next_new:"Pasal berikutnya: {date}",next_review:"Pengulangan berikutnya: {date}",finished:"Seluruh rencana sudah masuk pengulangan. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} pasal",reviewed:"{count} diulang hari ini",browse:"Baca sebuah pasal",no_learner:"Anda belum mengikuti kitab fikih: tambahkan perangkat \xAB Fiqh \xBB di pengaturan integrasi.",no_book:"Kitab fikih pelajar ini tidak dapat dibaca.",not_loaded:"Halaqa belum dikonfigurasi.",error:"Kitab fikih tidak dapat dimuat.",draft_ar:"Teks Arab perlu dicocokkan dengan naskah lembaga.",draft_tr:"Terjemahan masih draf, belum diperiksa oleh guru.",reviewed_tr:"Terjemahan sudah dibaca ulang, belum disahkan oleh guru.",tag_historique:"Bagian sejarah (perbudakan)",tag_sensible:"Dipelajari bersama guru",quran:"Al-Qur'an {ref}",notes_ar:"Koreksi pada teks Arab",list:"Untuk diingat",sources:"Sumber",source_ar:"Teks Arab: {source} ({license}).",source_tr:"Terjemahan: {by}, {date}.",custom_book:"Kitab lembaga, ditambahkan di konfigurasi.",learner:"Pelajar (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa pelajar)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks pengulangan (dari hafalan)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Hanya Arab",display_translation:"Hanya terjemahan",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Hanya bahasa Arab"},ar:{description:"\u062F\u0631\u0627\u0633\u0629 \u0645\u062A\u0646 \u0641\u064A \u0627\u0644\u0641\u0642\u0647 \u0627\u0644\u0634\u0627\u0641\u0639\u064A \u0641\u0635\u0644\u064B\u0627 \u0641\u0635\u0644\u064B\u0627: \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",title:"\u0627\u0644\u0641\u0642\u0647",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0627\u0633\u062A\u062D\u0636\u0631 \u0647\u0630\u0627 \u0627\u0644\u0641\u0635\u0644 \u0645\u0646 \u062D\u0641\u0638\u0643:",memorized:"\u062F\u064F\u0631\u0633",good:"\u0645\u062D\u0641\u0648\u0638 \u062C\u064A\u062F\u064B\u0627",hesitant:"\u0645\u062A\u0631\u062F\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0627\u0646\u062A\u0647\u0649 \u0641\u0642\u0647 \u0627\u0644\u064A\u0648\u0645",next_new:"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062A\u0627\u0644\u064A: {date}",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",finished:"\u0627\u0644\u062E\u0637\u0629 \u0643\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{count} / {total} \u0641\u0635\u0644\u064B\u0627",reviewed:"{count} \u0631\u064F\u0648\u062C\u0639 \u0627\u0644\u064A\u0648\u0645",browse:"\u0642\u0631\u0627\u0621\u0629 \u0641\u0635\u0644",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0643\u062A\u0627\u0628 \u0641\u0642\u0647 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u0641\u0642\u0647 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",no_book:"\u062A\u0639\u0630\u0651\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0643\u062A\u0627\u0628 \u0627\u0644\u0641\u0642\u0647 \u0644\u0647\u0630\u0627 \u0627\u0644\u0637\u0627\u0644\u0628.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0643\u062A\u0627\u0628 \u0627\u0644\u0641\u0642\u0647.",draft_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0642\u0627\u0628\u0644\u0629 \u0628\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0647\u062F.",draft_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0645\u0633\u0648\u062F\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647\u0627 \u0645\u062F\u0631\u0651\u0633 \u0628\u0639\u062F.",reviewed_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0631\u064F\u0648\u062C\u0639\u062A \u0648\u0644\u0645 \u064A\u0639\u062A\u0645\u062F\u0647\u0627 \u0645\u062F\u0631\u0651\u0633 \u0628\u0639\u062F.",tag_historique:"\u0645\u0642\u0637\u0639 \u062A\u0627\u0631\u064A\u062E\u064A (\u0627\u0644\u0631\u0642)",tag_sensible:"\u064A\u064F\u062F\u0631\u0633 \u0645\u0639 \u0645\u062F\u0631\u0651\u0633",quran:"\u0627\u0644\u0642\u0631\u0622\u0646 {ref}",notes_ar:"\u062A\u0635\u062D\u064A\u062D\u0627\u062A \u0641\u064A \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A",list:"\u0644\u0644\u062D\u0641\u0638",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A: {source} ({license}).",source_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {by}\u060C {date}.",custom_book:"\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u0639\u0647\u062F\u060C \u0623\u064F\u0636\u064A\u0641 \u0641\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u0627\u0633\u062A\u062D\u0636\u0627\u0631 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function Pt(i){let s=(i||"en").split("-")[0];return s in Pe?s:"en"}function H(i,s,e={}){let t=Pe[Pt(i)][s]??Pe.en[s];for(let[a,r]of Object.entries(e))t=t.replace(`{${a}}`,String(r));return t}var tt="Halaqa Amiri Quran",Rt=22,Re=["fr","en","id","ar"],Ce=["both","arabic","translation"],et=["validated","source"];function Ct(){if(document.getElementById("halaqa-font"))return;let i=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${tt}";src:url("${i}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var T=class extends y{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._request=0}static getConfigElement(){return document.createElement("halaqa-fiqh-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!Re.includes(e.language))throw new Error(`language must be one of ${Re.join(", ")}`);if(L(e),e.display&&!Ce.includes(e.display))throw new Error(`display must be one of ${Ce.join(", ")}`);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Ct()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return H(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/fiqh/status"};this._config.learner&&(t.subentry_id=this._config.learner),this._config.language&&(t.language=this._config.language);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let r=a.learner?.due_entity_id;if(this._stamp=r?this.hass.states[r]?.last_updated:void 0,this._selected===void 0||!this._unit){let o=a.learner?.learned??[],d=a.book?.kitabs[0]?.units[0]?.id,h=this._items()[0]?.unit??o[o.length-1]??d;h&&await this._select(h)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due??[],...e.new??[]]:[]}_isNew(e){return!!this._status?.learner?.new?.some(t=>t.unit===e)}_isToday(e){return this._items().some(t=>t.unit===e)}async _select(e){if(this._selected=e,this._unit=void 0,this._hidden=this._isToday(e)&&!this._isNew(e)&&this._config?.hide_text!==!1,!e||!this.hass)return;let t={type:"halaqa/fiqh/unit",unit:e};this._config?.learner&&(t.subentry_id=this._config.learner),this._config?.language&&(t.language=this._config.language);try{let a=await this.hass.callWS(t);this._selected===e&&(this._unit=a)}catch{this._error="error"}}async _grade(e){let t=this._items().find(r=>r.unit===this._selected);if(!this.hass||!t)return;let a={type:"halaqa/fiqh/review",key:t.key,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,this._unit=void 0,await this._load()}finally{this._busy=!1}}_title(e){for(let t of this._status?.book?.kitabs??[]){let a=t.units.find(r=>r.id===e);if(a)return a.title}return e}_date(e){return new Date(e+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"})}render(){if(!this._config||!this.hass)return l;if(this._error)return n`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return n`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=e.book,r=$(this._config),o=e.language==="ar"?"arabic":this._config.display??"both",d=o==="arabic"&&!!a?.title_ar;return n`
      <ha-card>
        ${r==="none"&&t?.book_available?l:n`<div class="header">
          ${r==="full"||r==="title"?n`<div class="title" lang=${d?"ar":l} dir=${d?"rtl":l}>
                  ${a?d?a.title_ar:a.title:this._t("title")}${t&&r==="full"?n` · ${t.name}`:l}
                </div>
                ${a?.title_ar&&o==="both"?n`<div class="sub" lang="ar" dir="rtl">${a.title_ar}</div>`:l}`:l}
          ${t?.book_available?n`<div class="sub">
                ${this._t("progress",{count:t.learned?.length??0,total:t.total??0})}
                ${t.reviewed_today?n` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
              </div>`:n`<div class="sub">${this._t(t?"no_book":"no_learner")}</div>`}
        </div>`}
        ${t?.book_available?t.done_today?this._renderDone(t):this._renderToday():l}
        ${a?this._renderBrowse(a,t):l} ${this._renderUnit()}
        ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){return n`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.finished?n`<div>${this._t("finished")}</div>`:l}
      ${e.next_new&&!e.finished?n`<div class="sub">${this._t("next_new",{date:this._date(e.next_new)})}</div>`:l}
      ${e.next_review?n`<div class="sub">
            ${this._t("next_review",{date:this._date(e.next_review)})}
          </div>`:l}
    </div>`}_renderToday(){return n`
      <ul class="list">
        ${this._items().map(e=>{let t=this._isNew(e.unit);return n`<li>
            <button
              class="item ${e.unit===this._selected?"selected":""}"
              @click=${()=>this._select(e.unit)}
            >
              <span class="badge ${t?"new":""}"
                >${t?this._t("new"):this._t("review")}</span
              >
              <span class="name">${this._title(e.unit)}</span>
              ${!t&&e.overdue_days?n`<span class="late">${this._t("overdue",{days:e.overdue_days})}</span>`:l}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(e,t){let a=new Set(t?.learned??[]);return n`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          @change=${r=>this._select(r.target.value)}
        >
          ${e.kitabs.map(r=>n`<optgroup label=${r.title}>
                ${r.units.map(o=>n`<option value=${o.id} ?selected=${o.id===this._selected}>
                      ${a.has(o.id)?"\u2713 ":""}${o.title}
                    </option>`)}
              </optgroup>`)}
        </select>
      </label>
    </div>`}_renderWarnings(e,t=!0,a=!0){let r=[];return t&&!et.includes(e.validation_ar)&&r.push("draft_ar"),a&&e.validation&&!et.includes(e.validation)&&r.push(e.validation==="reviewed"?"reviewed_tr":"draft_tr"),!r.length&&!e.tags.length?l:n`<div class="warnings">
      ${r.map(o=>n`<div class="warn">⚠ ${this._t(o)}</div>`)}
      ${e.tags.length?n`<div class="tags">
            ${e.tags.map(o=>{let d=`tag_${o}`;return n`<span class="tag">${H(this._lang,d)||o}</span>`})}
          </div>`:l}
    </div>`}_renderUnit(){let e=this._unit;if(!this._selected)return l;if(!e)return n`<div class="message">…</div>`;let t=e.unit,a=e.language==="ar"||!t.text,r=a?"ar":e.language,o=Number(this._config?.font_size)||Rt,d=this._isToday(t.id),h=this._isNew(t.id),_=this._config?.display??"both",m=a||_!=="translation",u=!a&&_!=="arabic";return n`
      <div class="unit" style="--halaqa-font-size:${o}px">
        <div class="kitab sub">${e.kitab.title??e.kitab.id}</div>
        <div class="name">
          ${!u&&t.title_ar?n`<span lang="ar" dir="rtl">${t.title_ar}</span>`:n`${t.title}${t.title_ar&&m&&!a?n` · <span lang="ar" dir="rtl">${t.title_ar}</span>`:l}`}
        </div>
        ${this._renderWarnings(t,m,u)}
        ${this._hidden?n`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="utitle" lang=${r} dir=${a?"rtl":"ltr"}>
                ${a?t.title_ar??t.title:t.title}
              </p>
            </div>`:n`
              ${m?n`<p class="ar" lang="ar" dir="rtl">${t.text_ar}</p>`:l}
              ${u?n`<p class="tr pre" lang=${r} dir="ltr">${t.text}</p>`:l}
              ${t.items.length&&(a||u)?n`<div class="items" lang=${r} dir=${a?"rtl":"ltr"}>
                    <div class="sub">${this._t("list")}</div>
                    <ol>
                      ${t.items.map(g=>n`<li>${g}</li>`)}
                    </ol>
                  </div>`:l}
              ${t.quran_refs.length?n`<div class="refs sub">
                    ${t.quran_refs.map(g=>this._t("quran",{ref:g})).join(" \xB7 ")}
                  </div>`:l}
              ${t.notes_ar.length&&m?n`<details class="notes">
                    <summary>${this._t("notes_ar")}</summary>
                    <ul lang="ar" dir="rtl">
                      ${t.notes_ar.map(g=>n`<li>${g}</li>`)}
                    </ul>
                  </details>`:l}
            `}
        ${d?n`<div class="tools">
                <button class="link" @click=${()=>this._hidden=!this._hidden}>
                  ${this._hidden?this._t("show_text"):this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${(h?["good","hesitant"]:["good","hesitant","forgotten"]).map(g=>n`<button
                      class="g ${g}"
                      ?disabled=${this._busy}
                      @click=${()=>this._grade(g)}
                    >
                      ${h&&g==="good"?this._t("memorized"):this._t(g)}
                    </button>`)}
              </div>`:l}
      </div>
    `}_renderFooter(){let e=this._unit,t=this._status?.book,a=e?.provenance.text_ar,r=e?.provenance.translations;return n`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        ${t?.author?n`<p>${t.title} · ${t.author}</p>`:l}
        ${t?.custom?n`<p>${this._t("custom_book")}</p>`:l}
        ${a?.source?n`<p>
              ${this._t("source_ar",{source:a.source,license:a.license??"\u2014"})}
              ${a.url?n`<a href=${a.url} target="_blank" rel="noreferrer">${a.url}</a>`:l}
            </p>`:l}
        ${r?.by&&e?.language!=="ar"?n`<p>${this._t("source_tr",{by:r.by,date:r.date??"\u2014"})}</p>`:l}
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};T.styles=P`
    ha-card {
      overflow: hidden;
    }
    .message {
      padding: 16px;
    }
    .header {
      padding: 12px 16px 4px;
    }
    .title {
      font-size: 1.2em;
      font-weight: 500;
    }
    .sub {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .list {
      list-style: none;
      margin: 8px 0 0;
      padding: 0 8px;
      max-height: 200px;
      overflow-y: auto;
    }
    button {
      font: inherit;
      cursor: pointer;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
      padding: 6px 14px;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .item {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 10px;
      border: none;
      border-radius: 8px;
      text-align: start;
      padding: 8px;
    }
    .item.selected {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.12);
    }
    .badge {
      font-size: 0.75em;
      border-radius: 10px;
      padding: 1px 8px;
      background: var(--secondary-background-color, #eee);
      color: var(--secondary-text-color);
    }
    .badge.new {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }
    .name {
      font-weight: 500;
    }
    .late {
      color: var(--warning-color, #b26a00);
      font-size: 0.9em;
    }
    .browse {
      padding: 4px 16px;
    }
    .browse label {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    select {
      font: inherit;
      padding: 6px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      max-width: 100%;
    }
    .unit {
      padding: 8px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .warnings {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .warn {
      font-size: 0.85em;
      color: var(--warning-color, #b26a00);
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .tag {
      font-size: 0.75em;
      border-radius: 10px;
      padding: 1px 8px;
      border: 1px solid var(--warning-color, #b26a00);
      color: var(--warning-color, #b26a00);
    }
    .ar {
      font-family: "${E(tt)}", "Amiri Quran", "Amiri", serif;
      font-size: var(--halaqa-font-size);
      line-height: 2;
      margin: 0;
      text-align: right;
      white-space: pre-line;
    }
    .tr {
      margin: 0;
      line-height: 1.6;
    }
    .pre {
      white-space: pre-line;
    }
    .items ol {
      margin: 4px 0;
      padding-inline-start: 24px;
    }
    .utitle {
      font-style: italic;
    }
    .cue {
      padding: 8px 0;
      text-align: center;
    }
    .notes summary {
      font-size: 0.85em;
    }
    .notes li {
      line-height: 1.8;
    }
    button.link {
      border: none;
      color: var(--primary-color, #03a9f4);
    }
    .tools {
      display: flex;
      justify-content: center;
      gap: 8px;
    }
    .grades {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
      gap: 8px;
    }
    .g {
      height: 44px;
      font-weight: 500;
      color: #fff;
      border: none;
    }
    .g.good {
      background: var(--success-color, #43a047);
    }
    .g.hesitant {
      background: var(--warning-color, #ffa600);
    }
    .g.forgotten {
      background: var(--error-color, #db4437);
    }
    .done {
      padding: 16px;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .done .big {
      color: var(--success-color, #43a047);
      font-size: 1.2em;
    }
    details {
      padding: 4px 0;
    }
    .footer {
      padding: 4px 16px 8px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 4px 0;
    }
    .footer p {
      margin: 4px 0;
      font-size: 0.8em;
      color: var(--secondary-text-color);
      overflow-wrap: anywhere;
    }
  `,c([x({attribute:!1})],T.prototype,"hass",2),c([p()],T.prototype,"_config",2),c([p()],T.prototype,"_status",2),c([p()],T.prototype,"_unit",2),c([p()],T.prototype,"_selected",2),c([p()],T.prototype,"_hidden",2),c([p()],T.prototype,"_error",2),c([p()],T.prototype,"_busy",2),T=c([A("halaqa-fiqh-card")],T);var K=class extends y{constructor(){super(...arguments);this._learners=[];this._label=e=>{let t=e.name==="hide_text"?"hide_text_default":e.name;return H(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/fiqh/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language;return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.name}))}}},{name:"language",selector:{select:{mode:"dropdown",options:Re.map(t=>({value:t,label:H(e,`lang_${t}`)}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"display",selector:{select:{mode:"dropdown",options:Ce.map(t=>({value:t,label:H(e,`display_${t}`)}))}}},{name:"hide_text",selector:{boolean:{}}},j(t=>H(e,`header_${t}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:n`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,display:"both",header:$(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};c([x({attribute:!1})],K.prototype,"hass",2),c([p()],K.prototype,"_config",2),c([p()],K.prototype,"_learners",2),K=c([A("halaqa-fiqh-card-editor")],K);window.customCards=window.customCards||[];window.customCards.some(i=>i.type==="halaqa-fiqh-card")||window.customCards.push({type:"halaqa-fiqh-card",name:"Halaqa Fiqh",get description(){let i=document.querySelector("home-assistant")?.hass;return H(i?.locale?.language??i?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});
