var Kt=Object.defineProperty;var Ft=Object.getOwnPropertyDescriptor;var d=(n,i,e,t)=>{for(var a=t>1?void 0:t?Ft(i,e):i,s=n.length-1,l;s>=0;s--)(l=n[s])&&(a=(t?l(i,e,a):l(a))||a);return t&&a&&Kt(i,e,a),a};var me=globalThis,fe=me.ShadowRoot&&(me.ShadyCSS===void 0||me.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ze=Symbol(),rt=new WeakMap,re=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==ze)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(fe&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=rt.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&rt.set(e,i))}return i}toString(){return this.cssText}},q=n=>new re(typeof n=="string"?n:n+"",void 0,ze),k=(n,...i)=>{let e=n.length===1?n[0]:i.reduce((t,a,s)=>t+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+n[s+1],n[0]);return new re(e,n,ze)},nt=(n,i)=>{if(fe)n.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),a=me.litNonce;a!==void 0&&t.setAttribute("nonce",a),t.textContent=e.cssText,n.appendChild(t)}},Se=fe?n=>n:n=>n instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return q(e)})(n):n;var{is:Ot,defineProperty:Ut,getOwnPropertyDescriptor:Ht,getOwnPropertyNames:Dt,getOwnPropertySymbols:Bt,getPrototypeOf:Wt}=Object,be=globalThis,ot=be.trustedTypes,Gt=ot?ot.emptyScript:"",Qt=be.reactiveElementPolyfillSupport,ne=(n,i)=>n,oe={toAttribute(n,i){switch(i){case Boolean:n=n?Gt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,i){let e=n;switch(i){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},ve=(n,i)=>!Ot(n,i),lt={attribute:!0,type:String,converter:oe,reflect:!1,useDefault:!1,hasChanged:ve};Symbol.metadata??=Symbol("metadata"),be.litPropertyMetadata??=new WeakMap;var F=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=lt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),a=this.getPropertyDescriptor(i,t,e);a!==void 0&&Ut(this.prototype,i,a)}}static getPropertyDescriptor(i,e,t){let{get:a,set:s}=Ht(this.prototype,i)??{get(){return this[e]},set(l){this[e]=l}};return{get:a,set(l){let u=a?.call(this);s?.call(this,l),this.requestUpdate(i,u,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??lt}static _$Ei(){if(this.hasOwnProperty(ne("elementProperties")))return;let i=Wt(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(ne("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ne("properties"))){let e=this.properties,t=[...Dt(e),...Bt(e)];for(let a of t)this.createProperty(a,e[a])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,a]of e)this.elementProperties.set(t,a)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let a=this._$Eu(e,t);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let a of t)e.unshift(Se(a))}else i!==void 0&&e.push(Se(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return nt(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),a=this.constructor._$Eu(i,t);if(a!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:oe).toAttribute(e,t.type);this._$Em=i,s==null?this.removeAttribute(a):this.setAttribute(a,s),this._$Em=null}}_$AK(i,e){let t=this.constructor,a=t._$Eh.get(i);if(a!==void 0&&this._$Em!==a){let s=t.getPropertyOptions(a),l=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:oe;this._$Em=a;let u=l.fromAttribute(e,s.type);this[a]=u??this._$Ej?.get(a)??u,this._$Em=null}}requestUpdate(i,e,t,a=!1,s){if(i!==void 0){let l=this.constructor;if(a===!1&&(s=this[i]),t??=l.getPropertyOptions(i),!((t.hasChanged??ve)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(i)&&!this.hasAttribute(l._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:a,wrapped:s},l){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,l??e??this[i]),s!==!0||l!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),a===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,s]of this._$Ep)this[a]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[a,s]of t){let{wrapped:l}=s,u=this[a];l!==!0||this._$AL.has(a)||u===void 0||this.C(a,void 0,s,u)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};F.elementStyles=[],F.shadowRootOptions={mode:"open"},F[ne("elementProperties")]=new Map,F[ne("finalized")]=new Map,Qt?.({ReactiveElement:F}),(be.reactiveElementVersions??=[]).push("2.1.2");var Le=globalThis,dt=n=>n,ye=Le.trustedTypes,ut=ye?ye.createPolicy("lit-html",{createHTML:n=>n}):void 0,mt="$lit$",B=`lit$${Math.random().toFixed(9).slice(2)}$`,ft="?"+B,Vt=`<${ft}>`,J=document,de=()=>J.createComment(""),ue=n=>n===null||typeof n!="object"&&typeof n!="function",Ce=Array.isArray,Jt=n=>Ce(n)||typeof n?.[Symbol.iterator]=="function",qe=`[ 	
\f\r]`,le=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ht=/-->/g,ct=/>/g,Q=RegExp(`>|${qe}(?:([^\\s"'>=/]+)(${qe}*=${qe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),pt=/'/g,_t=/"/g,bt=/^(?:script|style|textarea|title)$/i,je=n=>(i,...e)=>({_$litType$:n,strings:i,values:e}),r=je(1),Pa=je(2),La=je(3),Y=Symbol.for("lit-noChange"),o=Symbol.for("lit-nothing"),gt=new WeakMap,V=J.createTreeWalker(J,129);function vt(n,i){if(!Ce(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ut!==void 0?ut.createHTML(i):i}var Yt=(n,i)=>{let e=n.length-1,t=[],a,s=i===2?"<svg>":i===3?"<math>":"",l=le;for(let u=0;u<e;u++){let c=n[u],_,f,p=-1,g=0;for(;g<c.length&&(l.lastIndex=g,f=l.exec(c),f!==null);)g=l.lastIndex,l===le?f[1]==="!--"?l=ht:f[1]!==void 0?l=ct:f[2]!==void 0?(bt.test(f[2])&&(a=RegExp("</"+f[2],"g")),l=Q):f[3]!==void 0&&(l=Q):l===Q?f[0]===">"?(l=a??le,p=-1):f[1]===void 0?p=-2:(p=l.lastIndex-f[2].length,_=f[1],l=f[3]===void 0?Q:f[3]==='"'?_t:pt):l===_t||l===pt?l=Q:l===ht||l===ct?l=le:(l=Q,a=void 0);let x=l===Q&&n[u+1].startsWith("/>")?" ":"";s+=l===le?c+Vt:p>=0?(t.push(_),c.slice(0,p)+mt+c.slice(p)+B+x):c+B+(p===-2?u:x)}return[vt(n,s+(n[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},he=class n{constructor({strings:i,_$litType$:e},t){let a;this.parts=[];let s=0,l=0,u=i.length-1,c=this.parts,[_,f]=Yt(i,e);if(this.el=n.createElement(_,t),V.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(a=V.nextNode())!==null&&c.length<u;){if(a.nodeType===1){if(a.hasAttributes())for(let p of a.getAttributeNames())if(p.endsWith(mt)){let g=f[l++],x=a.getAttribute(p).split(B),T=/([.?@])?(.*)/.exec(g);c.push({type:1,index:s,name:T[2],strings:x,ctor:T[1]==="."?Te:T[1]==="?"?Re:T[1]==="@"?Ee:ie}),a.removeAttribute(p)}else p.startsWith(B)&&(c.push({type:6,index:s}),a.removeAttribute(p));if(bt.test(a.tagName)){let p=a.textContent.split(B),g=p.length-1;if(g>0){a.textContent=ye?ye.emptyScript:"";for(let x=0;x<g;x++)a.append(p[x],de()),V.nextNode(),c.push({type:2,index:++s});a.append(p[g],de())}}}else if(a.nodeType===8)if(a.data===ft)c.push({type:2,index:s});else{let p=-1;for(;(p=a.data.indexOf(B,p+1))!==-1;)c.push({type:7,index:s}),p+=B.length-1}s++}}static createElement(i,e){let t=J.createElement("template");return t.innerHTML=i,t}};function ae(n,i,e=n,t){if(i===Y)return i;let a=t!==void 0?e._$Co?.[t]:e._$Cl,s=ue(i)?void 0:i._$litDirective$;return a?.constructor!==s&&(a?._$AO?.(!1),s===void 0?a=void 0:(a=new s(n),a._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=a:e._$Cl=a),a!==void 0&&(i=ae(n,a._$AS(n,i.values),a,t)),i}var Ae=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,a=(i?.creationScope??J).importNode(e,!0);V.currentNode=a;let s=V.nextNode(),l=0,u=0,c=t[0];for(;c!==void 0;){if(l===c.index){let _;c.type===2?_=new ce(s,s.nextSibling,this,i):c.type===1?_=new c.ctor(s,c.name,c.strings,this,i):c.type===6&&(_=new Pe(s,this,i)),this._$AV.push(_),c=t[++u]}l!==c?.index&&(s=V.nextNode(),l++)}return V.currentNode=J,a}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},ce=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,a){this.type=2,this._$AH=o,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=ae(this,i,e),ue(i)?i===o||i==null||i===""?(this._$AH!==o&&this._$AR(),this._$AH=o):i!==this._$AH&&i!==Y&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Jt(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==o&&ue(this._$AH)?this._$AA.nextSibling.data=i:this.T(J.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,a=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=he.createElement(vt(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===a)this._$AH.p(e);else{let s=new Ae(a,this),l=s.u(this.options);s.p(e),this.T(l),this._$AH=s}}_$AC(i){let e=gt.get(i.strings);return e===void 0&&gt.set(i.strings,e=new he(i)),e}k(i){Ce(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,a=0;for(let s of i)a===e.length?e.push(t=new n(this.O(de()),this.O(de()),this,this.options)):t=e[a],t._$AI(s),a++;a<e.length&&(this._$AR(t&&t._$AB.nextSibling,a),e.length=a)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=dt(i).nextSibling;dt(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},ie=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,a,s){this.type=1,this._$AH=o,this._$AN=void 0,this.element=i,this.name=e,this._$AM=a,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=o}_$AI(i,e=this,t,a){let s=this.strings,l=!1;if(s===void 0)i=ae(this,i,e,0),l=!ue(i)||i!==this._$AH&&i!==Y,l&&(this._$AH=i);else{let u=i,c,_;for(i=s[0],c=0;c<s.length-1;c++)_=ae(this,u[t+c],e,c),_===Y&&(_=this._$AH[c]),l||=!ue(_)||_!==this._$AH[c],_===o?i=o:i!==o&&(i+=(_??"")+s[c+1]),this._$AH[c]=_}l&&!a&&this.j(i)}j(i){i===o?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},Te=class extends ie{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===o?void 0:i}},Re=class extends ie{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==o)}},Ee=class extends ie{constructor(i,e,t,a,s){super(i,e,t,a,s),this.type=5}_$AI(i,e=this){if((i=ae(this,i,e,0)??o)===Y)return;let t=this._$AH,a=i===o&&t!==o||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,s=i!==o&&(t===o||a);a&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},Pe=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){ae(this,i)}};var Zt=Le.litHtmlPolyfillSupport;Zt?.(he,ce),(Le.litHtmlVersions??=[]).push("3.3.3");var yt=(n,i,e)=>{let t=e?.renderBefore??i,a=t._$litPart$;if(a===void 0){let s=e?.renderBefore??null;t._$litPart$=a=new ce(i.insertBefore(de(),s),s,void 0,e??{})}return a._$AI(n),a};var Ne=globalThis,b=class extends F{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=yt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Y}};b._$litElement$=!0,b.finalized=!0,Ne.litElementHydrateSupport?.({LitElement:b});var Xt=Ne.litElementPolyfillSupport;Xt?.({LitElement:b});(Ne.litElementVersions??=[]).push("4.2.2");var v=n=>(i,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(n,i)}):customElements.define(n,i)};var ea={attribute:!0,type:String,converter:oe,reflect:!1,hasChanged:ve},ta=(n=ea,i,e)=>{let{kind:t,metadata:a}=e,s=globalThis.litPropertyMetadata.get(a);if(s===void 0&&globalThis.litPropertyMetadata.set(a,s=new Map),t==="setter"&&((n=Object.create(n)).wrapped=!0),s.set(e.name,n),t==="accessor"){let{name:l}=e;return{set(u){let c=i.get.call(this);i.set.call(this,u),this.requestUpdate(l,c,n,!0,u)},init(u){return u!==void 0&&this.C(l,void 0,n,u),u}}}if(t==="setter"){let{name:l}=e;return function(u){let c=this[l];i.call(this,u),this.requestUpdate(l,c,n,!0,u)}}throw Error("Unsupported decorator location: "+t)};function m(n){return(i,e)=>typeof e=="object"?ta(n,i,e):((t,a,s)=>{let l=a.hasOwnProperty(s);return a.constructor.createProperty(s,t),l?Object.getOwnPropertyDescriptor(a,s):void 0})(n,i,e)}function h(n){return m({...n,state:!0,attribute:!1})}var xe=["full","title","progress","none"];function A(n){let i=n?.header;return i&&xe.includes(i)?i:n?.show_name===!1?"title":"full"}function N(n){if(n.header&&!xe.includes(n.header))throw new Error(`header must be one of ${xe.join(", ")}`)}function M(n){return{name:"header",selector:{select:{mode:"dropdown",options:xe.map(i=>({value:i,label:n(i)}))}}}}var Me={en:{machine_badge:"Machine translation",tafsir:"Tafsir shown under the verses",no_tafsir:"None",tafsir_jalalayn:"Tafsir al-Jalalayn",tafsir_ibn_kathir:"Tafsir Ibn Kathir",tafsir_lang:"Tafsir language (default: Home Assistant's language)",tafsir_display:"Tafsir display",tafsir_collapsed:"Folded under each verse (tap to open)",tafsir_expanded:"Open under each verse",lang_ar:"Arabic",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",tafsir_verses:"Tafsir, verses {from}\u2013{to}",tafsir_verse:"Tafsir, verse {from}",machine_translation:"Machine translation, not yet reviewed by a teacher.",tafsir_fallback:"Not translated yet: this part of the tafsir is shown in Arabic.",tafsir_error:"The tafsir could not be downloaded.",tafsir_credit:"Tafsir: {title} ({author}), Arabic text from {source} ({licence}).",tafsir_translation_credit:"French, English and Indonesian: machine translations made for Halaqa, reviewed surah by surah.",translation:"Translation shown under each verse",no_translation:"None (Arabic only)",downloading:"Downloading the translation ({progress}/{total})\u2026",translation_error:"The translation could not be downloaded.",translation_credit:"Translation: {title}, version {version}, {source}. Unchanged text.",footnotes:"Notes",surah:"Surah",description:"Read today's portion of the Quran with tajweed colours.",height:"Page height (px, default: 15 lines)",page:"Page",juz:"Juz",portion:"Today's portion: pages {from} to {to}",hizb:"Hizb",portion_hizb:"Today's portion: hizb {units}, from {start} (page {from}) to {end} (page {to})",portion_hizb_rest:"Today's portion: hizb {units}, from page {from} to {end} (page {to})",hizb_continue:"Hizb {hizb} starts on this page: continue",portion_one:"Today's portion: page {from}",portion_done:"Today's portion is read",khatm_done:"Khatm completed",mark_read:"Mark as read",mark_read_to:"Mark as read up to page {page}",already_read:"Already read",my_page:"My page",previous:"Previous page",next:"Next page",legend:"Legend",no_rule:"No tajweed rule on this page.",generated:"Tajweed colours are generated by software: check them against a printed mushaf before teaching.",no_learner:"You are not a Halaqa learner yet: add one in the integration settings to track your reading.",not_loaded:"Halaqa is not set up.",error:"Could not load the page.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",show_legend:"Show the legend",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",title:"Khatm",progress:"{surahs} surahs \xB7 {pct} % of the Quran"},fr:{machine_badge:"Traduction automatique",tafsir:"Tafsir affich\xE9 sous les versets",no_tafsir:"Aucun",tafsir_jalalayn:"Tafsir al-Jalalayn",tafsir_ibn_kathir:"Tafsir Ibn Kathir",tafsir_lang:"Langue du tafsir (par d\xE9faut : celle de Home Assistant)",tafsir_display:"Affichage du tafsir",tafsir_collapsed:"Repli\xE9 sous chaque verset (toucher pour ouvrir)",tafsir_expanded:"D\xE9pli\xE9 sous chaque verset",lang_ar:"Arabe",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",tafsir_verses:"Tafsir, versets {from} \xE0 {to}",tafsir_verse:"Tafsir, verset {from}",machine_translation:"Traduction automatique, pas encore relue par un enseignant.",tafsir_fallback:"Pas encore traduit : cette partie du tafsir est affich\xE9e en arabe.",tafsir_error:"Le tafsir n'a pas pu \xEAtre t\xE9l\xE9charg\xE9.",tafsir_credit:"Tafsir : {title} ({author}), texte arabe de {source} ({licence}).",tafsir_translation_credit:"Fran\xE7ais, anglais et indon\xE9sien : traductions automatiques faites pour Halaqa, relues sourate par sourate.",translation:"Traduction affich\xE9e sous chaque verset",no_translation:"Aucune (arabe seul)",downloading:"T\xE9l\xE9chargement de la traduction ({progress}/{total})\u2026",translation_error:"La traduction n'a pas pu \xEAtre t\xE9l\xE9charg\xE9e.",translation_credit:"Traduction : {title}, version {version}, {source}. Texte non modifi\xE9.",footnotes:"Notes",surah:"Sourate",description:"Lire la portion du jour du Coran avec les couleurs du tajwid.",height:"Hauteur de la page (px, par d\xE9faut : 15 lignes)",page:"Page",juz:"Juz",portion:"Portion du jour : pages {from} \xE0 {to}",hizb:"Hizb",portion_hizb:"Portion du jour : hizb {units}, de {start} (page {from}) \xE0 {end} (page {to})",portion_hizb_rest:"Portion du jour : hizb {units}, de la page {from} \xE0 {end} (page {to})",hizb_continue:"Le hizb {hizb} commence sur cette page : continuer",portion_one:"Portion du jour : page {from}",portion_done:"Portion du jour lue",khatm_done:"Khatm termin\xE9",mark_read:"Marquer comme lu",mark_read_to:"Marquer comme lu jusqu'\xE0 la page {page}",already_read:"D\xE9j\xE0 lu",my_page:"Ma page",previous:"Page pr\xE9c\xE9dente",next:"Page suivante",legend:"L\xE9gende",no_rule:"Aucune r\xE8gle de tajwid sur cette page.",generated:"Les couleurs du tajwid sont g\xE9n\xE9r\xE9es par programme : \xE0 comparer au mushaf papier avant tout usage en cours.",no_learner:"Vous n'\xEAtes pas encore lecteur Halaqa : ajoutez-vous dans les param\xE8tres de l'int\xE9gration pour suivre votre lecture.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger la page.",sources:"Sources",learner:"Lecteur (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me du lecteur)",font_size:"Taille du texte arabe (px)",show_legend:"Afficher la l\xE9gende",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",title:"Khatm",progress:"{surahs} sourates \xB7 {pct} % du Coran"},ar:{machine_badge:"\u062A\u0631\u062C\u0645\u0629 \u0622\u0644\u064A\u0629",tafsir:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631 \u0627\u0644\u0645\u0639\u0631\u0648\u0636 \u062A\u062D\u062A \u0627\u0644\u0622\u064A\u0627\u062A",no_tafsir:"\u0628\u0644\u0627 \u062A\u0641\u0633\u064A\u0631",tafsir_jalalayn:"\u062A\u0641\u0633\u064A\u0631 \u0627\u0644\u062C\u0644\u0627\u0644\u064A\u0646",tafsir_ibn_kathir:"\u062A\u0641\u0633\u064A\u0631 \u0627\u0628\u0646 \u0643\u062B\u064A\u0631",tafsir_lang:"\u0644\u063A\u0629 \u0627\u0644\u062A\u0641\u0633\u064A\u0631 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 Home Assistant)",tafsir_display:"\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0633\u064A\u0631",tafsir_collapsed:"\u0645\u0637\u0648\u064A\u0651 \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629 (\u0627\u0644\u0645\u0633 \u0644\u0644\u0641\u062A\u062D)",tafsir_expanded:"\u0645\u0641\u062A\u0648\u062D \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",tafsir_verses:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631\u060C \u0627\u0644\u0622\u064A\u0627\u062A {from}\u2013{to}",tafsir_verse:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631\u060C \u0627\u0644\u0622\u064A\u0629 {from}",machine_translation:"\u062A\u0631\u062C\u0645\u0629 \u0622\u0644\u064A\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647\u0627 \u0645\u0639\u0644\u0651\u0645 \u0628\u0639\u062F.",tafsir_fallback:"\u0644\u0645 \u062A\u064F\u062A\u0631\u062C\u0645 \u0628\u0639\u062F: \u064A\u064F\u0639\u0631\u0636 \u0647\u0630\u0627 \u0627\u0644\u062C\u0632\u0621 \u0645\u0646 \u0627\u0644\u062A\u0641\u0633\u064A\u0631 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629.",tafsir_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0641\u0633\u064A\u0631.",tafsir_credit:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631: {title} ({author})\u060C \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0645\u0646 {source} ({licence}).",tafsir_translation_credit:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629: \u062A\u0631\u062C\u0645\u0627\u062A \u0622\u0644\u064A\u0629 \u0623\u064F\u0639\u062F\u0651\u062A \u0644\u062D\u0644\u0642\u0629\u060C \u062A\u064F\u0631\u0627\u062C\u0639 \u0633\u0648\u0631\u0629\u064B \u0633\u0648\u0631\u0629.",translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629",no_translation:"\u0628\u0644\u0627 \u062A\u0631\u062C\u0645\u0629 (\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637)",downloading:"\u062C\u0627\u0631\u064D \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629 ({progress}/{total})\u2026",translation_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629.",translation_credit:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {title}\u060C \u0627\u0644\u0625\u0635\u062F\u0627\u0631 {version}\u060C {source}. \u0646\u0635 \u063A\u064A\u0631 \u0645\u0639\u062F\u064E\u0651\u0644.",footnotes:"\u062D\u0648\u0627\u0634\u064D",surah:"\u0633\u0648\u0631\u0629",description:"\u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645 \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646 \u0628\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F.",height:"\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0635\u0641\u062D\u0629 (px\u060C \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0661\u0665 \u0633\u0637\u0631\u064B\u0627)",page:"\u0635\u0641\u062D\u0629",juz:"\u062C\u0632\u0621",portion:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0645\u0646 \u0635\u0641\u062D\u0629 {from} \u0625\u0644\u0649 {to}",hizb:"\u0627\u0644\u062D\u0632\u0628",portion_hizb:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0627\u0644\u062D\u0632\u0628 {units}\u060C \u0645\u0646 {start} (\u0635\u0641\u062D\u0629 {from}) \u0625\u0644\u0649 {end} (\u0635\u0641\u062D\u0629 {to})",portion_hizb_rest:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0627\u0644\u062D\u0632\u0628 {units}\u060C \u0645\u0646 \u0635\u0641\u062D\u0629 {from} \u0625\u0644\u0649 {end} (\u0635\u0641\u062D\u0629 {to})",hizb_continue:"\u064A\u0628\u062F\u0623 \u0627\u0644\u062D\u0632\u0628 {hizb} \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629: \u0645\u062A\u0627\u0628\u0639\u0629",portion_one:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0635\u0641\u062D\u0629 {from}",portion_done:"\u062A\u0645\u0651\u062A \u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645",khatm_done:"\u062A\u0645\u0651\u062A \u0627\u0644\u062E\u062A\u0645\u0629",mark_read:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629",mark_read_to:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u062D\u062A\u0649 \u0635\u0641\u062D\u0629 {page}",already_read:"\u0645\u0642\u0631\u0648\u0621\u0629",my_page:"\u0635\u0641\u062D\u062A\u064A",previous:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",next:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",legend:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",no_rule:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062D\u0643\u0627\u0645 \u062A\u062C\u0648\u064A\u062F \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.",generated:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F \u0645\u0648\u0644\u0651\u062F\u0629 \u0622\u0644\u064A\u064B\u0627: \u062A\u064F\u0631\u0627\u062C\u064E\u0639 \u0639\u0644\u0649 \u0645\u0635\u062D\u0641 \u0645\u0637\u0628\u0648\u0639 \u0642\u0628\u0644 \u0627\u0633\u062A\u0639\u0645\u0627\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062A\u0639\u0644\u064A\u0645.",no_learner:"\u0644\u0633\u062A \u0642\u0627\u0631\u0626\u064B\u0627 \u0641\u064A \u062D\u0644\u0642\u0629 \u0628\u0639\u062F: \u0623\u0636\u0641 \u0646\u0641\u0633\u0643 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0642\u0631\u0627\u0621\u062A\u0643.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0642\u0627\u0631\u0626 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0627\u0644\u064A)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0642\u0627\u0631\u0626)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",show_legend:"\u0625\u0638\u0647\u0627\u0631 \u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",title:"\u0627\u0644\u062E\u062A\u0645\u0629",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646"},id:{machine_badge:"Terjemahan mesin",tafsir:"Tafsir di bawah ayat",no_tafsir:"Tidak ada",tafsir_jalalayn:"Tafsir al-Jalalain",tafsir_ibn_kathir:"Tafsir Ibnu Katsir",tafsir_lang:"Bahasa tafsir (bawaan: bahasa Home Assistant)",tafsir_display:"Tampilan tafsir",tafsir_collapsed:"Terlipat di bawah setiap ayat (ketuk untuk membuka)",tafsir_expanded:"Terbuka di bawah setiap ayat",lang_ar:"Arab",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",tafsir_verses:"Tafsir, ayat {from}\u2013{to}",tafsir_verse:"Tafsir, ayat {from}",machine_translation:"Terjemahan mesin, belum diperiksa oleh guru.",tafsir_fallback:"Belum diterjemahkan: bagian tafsir ini ditampilkan dalam bahasa Arab.",tafsir_error:"Tafsir tidak dapat diunduh.",tafsir_credit:"Tafsir: {title} ({author}), teks Arab dari {source} ({licence}).",tafsir_translation_credit:"Prancis, Inggris, dan Indonesia: terjemahan mesin yang dibuat untuk Halaqa, diperiksa surah demi surah.",translation:"Terjemahan di bawah setiap ayat",no_translation:"Tidak ada (hanya bahasa Arab)",downloading:"Mengunduh terjemahan ({progress}/{total})\u2026",translation_error:"Terjemahan tidak dapat diunduh.",translation_credit:"Terjemahan: {title}, versi {version}, {source}. Teks tidak diubah.",footnotes:"Catatan",surah:"Surah",description:"Baca bacaan Al-Qur'an hari ini dengan warna tajwid.",height:"Tinggi halaman (px, bawaan: 15 baris)",page:"Halaman",juz:"Juz",portion:"Bacaan hari ini: halaman {from} sampai {to}",hizb:"Hizb",portion_hizb:"Bacaan hari ini: hizb {units}, dari {start} (halaman {from}) sampai {end} (halaman {to})",portion_hizb_rest:"Bacaan hari ini: hizb {units}, dari halaman {from} sampai {end} (halaman {to})",hizb_continue:"Hizb {hizb} dimulai di halaman ini: lanjutkan",portion_one:"Bacaan hari ini: halaman {from}",portion_done:"Bacaan hari ini sudah selesai",khatm_done:"Khatam selesai",mark_read:"Tandai sudah dibaca",mark_read_to:"Tandai sudah dibaca sampai halaman {page}",already_read:"Sudah dibaca",my_page:"Halaman saya",previous:"Halaman sebelumnya",next:"Halaman berikutnya",legend:"Keterangan",no_rule:"Tidak ada hukum tajwid di halaman ini.",generated:"Warna tajwid dibuat oleh program: periksa dengan mushaf cetak sebelum dipakai mengajar.",no_learner:"Anda belum menjadi pembaca Halaqa: tambahkan diri Anda di pengaturan integrasi untuk mencatat bacaan.",not_loaded:"Halaqa belum diatur.",error:"Halaman tidak dapat dimuat.",sources:"Sumber",learner:"Pembaca (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema pembaca)",font_size:"Ukuran teks Arab (px)",show_legend:"Tampilkan keterangan",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",title:"Khatam",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an"}};function Ie(n){let i=(n||"en").split("-")[0];return i in Me?i:"en"}function y(n,i,e={}){let t=Me[Ie(n)][i]??Me.en[i];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var aa="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function O(n){return String(n).replace(/\d/g,i=>aa[Number(i)])}var Ke={en:{rec_new:"New",rec_review:"Review",rec_good:"Known well",rec_hesitant:"Hesitant",rec_forgotten:"Forgotten",rec_record:"Record",rec_recording:"Recording\u2026 {time}",rec_stop:"Stop",rec_retry:"Start again",rec_keep:"Keep",rec_saving:"Saving\u2026",rec_send:"Share",rec_send_original:"Share the original (test)",rec_download:"Download",rec_whatsapp:"Open WhatsApp (text only)",rec_delete:"Delete",rec_confirm_delete:"Delete?",rec_list:"Recordings of this text ({count})",rec_all:"Recordings ({count})",rec_no_mic:"No microphone here: recording needs an HTTPS connection and a browser that can record.",rec_denied:"Microphone access was refused. Allow the microphone for Home Assistant (browser or app settings), then try again.",rec_error:"The recording failed.",rec_upload_error:"The recording could not be kept ({code}).",rec_share_unavailable:"This browser cannot share files (Home Assistant app view?). Download the file and share it from your files, or open this dashboard in Chrome.",rec_share_again:"File ready: tap \xAB Share \xBB again.",rec_share_error:"Sharing failed ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Surah {surah}",rec_surah_verses:"Surah {surah}, verses {from}-{to}",rec_retention:"Kept {days} days on Home Assistant, with no public link.",rec_retention_forever:"Kept on Home Assistant, with no public link.",rec_max:"Maximum length reached ({minutes} min).",rec_option:"Recording (record, listen, download, share)",rec_free:"Free recording",rec_free_open:"Free recording (lesson, tafsir\u2026)",rec_free_back:"Back to the text",rec_title:"Title (optional): tafsir of\u2026, lesson of\u2026",rec_page:"Page {page}"},fr:{rec_new:"Nouveau",rec_review:"R\xE9vision",rec_good:"Bien su",rec_hesitant:"H\xE9sitant",rec_forgotten:"Oubli\xE9",rec_record:"Enregistrer",rec_recording:"Enregistrement\u2026 {time}",rec_stop:"Arr\xEAter",rec_retry:"Recommencer",rec_keep:"Garder",rec_saving:"Sauvegarde\u2026",rec_send:"Partager",rec_send_original:"Partager l'original (test)",rec_download:"T\xE9l\xE9charger",rec_whatsapp:"Ouvrir WhatsApp (texte seul)",rec_delete:"Supprimer",rec_confirm_delete:"Supprimer ?",rec_list:"Enregistrements de ce texte ({count})",rec_all:"Enregistrements ({count})",rec_no_mic:"Pas de micro ici : l'enregistrement demande une connexion HTTPS et un navigateur qui sait enregistrer.",rec_denied:"L'acc\xE8s au micro a \xE9t\xE9 refus\xE9. Autorisez le micro pour Home Assistant (r\xE9glages du navigateur ou de l'appli), puis r\xE9essayez.",rec_error:"L'enregistrement a \xE9chou\xE9.",rec_upload_error:"L'enregistrement n'a pas pu \xEAtre gard\xE9 ({code}).",rec_share_unavailable:"Ce navigateur ne sait pas partager de fichier (vue de l'appli Home Assistant ?). T\xE9l\xE9chargez le fichier puis partagez-le depuis vos fichiers, ou ouvrez ce tableau de bord dans Chrome.",rec_share_again:"Fichier pr\xEAt : touchez \xE0 nouveau \xAB Partager \xBB.",rec_share_error:"Le partage a \xE9chou\xE9 ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Sourate {surah}",rec_surah_verses:"Sourate {surah}, versets {from}-{to}",rec_retention:"Gard\xE9s {days} jours sur Home Assistant, sans lien public.",rec_retention_forever:"Gard\xE9s sur Home Assistant, sans lien public.",rec_max:"Dur\xE9e maximale atteinte ({minutes} min).",rec_option:"Enregistrement (enregistrer, \xE9couter, t\xE9l\xE9charger, partager)",rec_free:"Enregistrement libre",rec_free_open:"Enregistrement libre (cours, tafsir\u2026)",rec_free_back:"Revenir au texte",rec_title:"Titre (facultatif) : tafsir de\u2026, cours du\u2026",rec_page:"Page {page}"},id:{rec_new:"Baru",rec_review:"Murajaah",rec_good:"Lancar",rec_hesitant:"Ragu-ragu",rec_forgotten:"Lupa",rec_record:"Rekam",rec_recording:"Merekam\u2026 {time}",rec_stop:"Berhenti",rec_retry:"Ulangi",rec_keep:"Simpan",rec_saving:"Menyimpan\u2026",rec_send:"Bagikan",rec_send_original:"Bagikan berkas asli (uji)",rec_download:"Unduh",rec_whatsapp:"Buka WhatsApp (teks saja)",rec_delete:"Hapus",rec_confirm_delete:"Hapus?",rec_list:"Rekaman teks ini ({count})",rec_all:"Rekaman ({count})",rec_no_mic:"Mikrofon tidak tersedia: perekaman memerlukan koneksi HTTPS dan peramban yang bisa merekam.",rec_denied:"Akses mikrofon ditolak. Izinkan mikrofon untuk Home Assistant (pengaturan peramban atau aplikasi), lalu coba lagi.",rec_error:"Perekaman gagal.",rec_upload_error:"Rekaman tidak dapat disimpan ({code}).",rec_share_unavailable:"Peramban ini tidak bisa membagikan berkas (tampilan aplikasi Home Assistant?). Unduh berkas lalu bagikan dari aplikasi berkas, atau buka dasbor ini di Chrome.",rec_share_again:"Berkas siap: ketuk \xAB Bagikan \xBB sekali lagi.",rec_share_error:"Gagal membagikan ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Surah {surah}",rec_surah_verses:"Surah {surah}, ayat {from}-{to}",rec_retention:"Disimpan {days} hari di Home Assistant, tanpa tautan publik.",rec_retention_forever:"Disimpan di Home Assistant, tanpa tautan publik.",rec_max:"Durasi maksimum tercapai ({minutes} menit).",rec_option:"Rekaman (rekam, dengar, unduh, bagikan)",rec_free:"Rekaman bebas",rec_free_open:"Rekaman bebas (kajian, tafsir\u2026)",rec_free_back:"Kembali ke teks",rec_title:"Judul (opsional): tafsir\u2026, kajian\u2026",rec_page:"Halaman {page}"},ar:{rec_new:"\u062C\u062F\u064A\u062F",rec_review:"\u0645\u0631\u0627\u062C\u0639\u0629",rec_good:"\u0645\u062A\u0642\u0646",rec_hesitant:"\u0645\u062A\u0631\u062F\u0651\u062F",rec_forgotten:"\u0645\u0646\u0633\u064A",rec_record:"\u062A\u0633\u062C\u064A\u0644",rec_recording:"\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u0633\u062C\u064A\u0644\u2026 {time}",rec_stop:"\u0625\u064A\u0642\u0627\u0641",rec_retry:"\u0625\u0639\u0627\u062F\u0629",rec_keep:"\u062D\u0641\u0638 \u0627\u0644\u062A\u0633\u062C\u064A\u0644",rec_saving:"\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026",rec_send:"\u0645\u0634\u0627\u0631\u0643\u0629",rec_send_original:"\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0635\u0644\u064A (\u062A\u062C\u0631\u0628\u0629)",rec_download:"\u062A\u0646\u0632\u064A\u0644",rec_whatsapp:"\u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628 (\u0646\u0635 \u0641\u0642\u0637)",rec_delete:"\u062D\u0630\u0641",rec_confirm_delete:"\u062D\u0630\u0641\u061F",rec_list:"\u062A\u0633\u062C\u064A\u0644\u0627\u062A \u0647\u0630\u0627 \u0627\u0644\u0646\u0635 ({count})",rec_all:"\u0627\u0644\u062A\u0633\u062C\u064A\u0644\u0627\u062A ({count})",rec_no_mic:"\u0644\u0627 \u064A\u062A\u0648\u0641\u0631 \u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0647\u0646\u0627: \u064A\u062A\u0637\u0644\u0628 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u062A\u0635\u0627\u0644 HTTPS \u0648\u0645\u062A\u0635\u0641\u062D\u064B\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u0633\u062C\u064A\u0644.",rec_denied:"\u0631\u064F\u0641\u0636 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646. \u0627\u0633\u0645\u062D \u0628\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0644\u0640 Home Assistant (\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0623\u0648 \u0627\u0644\u062A\u0637\u0628\u064A\u0642) \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",rec_error:"\u0641\u0634\u0644 \u0627\u0644\u062A\u0633\u062C\u064A\u0644.",rec_upload_error:"\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 ({code}).",rec_share_unavailable:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u062F\u0639\u0645 \u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0645\u0644\u0641\u0627\u062A (\u0648\u0627\u062C\u0647\u0629 \u062A\u0637\u0628\u064A\u0642 Home Assistant\u061F). \u0646\u0632\u0651\u0644 \u0627\u0644\u0645\u0644\u0641 \u062B\u0645 \u0634\u0627\u0631\u0643\u0647 \u0645\u0646 \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u0644\u0641\u0627\u062A\u060C \u0623\u0648 \u0627\u0641\u062A\u062D \u0647\u0630\u0647 \u0627\u0644\u0644\u0648\u062D\u0629 \u0641\u064A Chrome.",rec_share_again:"\u0627\u0644\u0645\u0644\u0641 \u062C\u0627\u0647\u0632: \u0627\u0636\u063A\u0637 \xAB \u0645\u0634\u0627\u0631\u0643\u0629 \xBB \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",rec_share_error:"\u0641\u0634\u0644\u062A \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"\u0633\u0648\u0631\u0629 {surah}",rec_surah_verses:"\u0633\u0648\u0631\u0629 {surah}\u060C \u0627\u0644\u0622\u064A\u0627\u062A {from}-{to}",rec_retention:"\u062A\u064F\u062D\u0641\u0638 {days} \u064A\u0648\u0645\u064B\u0627 \u0639\u0644\u0649 Home Assistant \u062F\u0648\u0646 \u0631\u0627\u0628\u0637 \u0639\u0627\u0645.",rec_retention_forever:"\u062A\u064F\u062D\u0641\u0638 \u0639\u0644\u0649 Home Assistant \u062F\u0648\u0646 \u0631\u0627\u0628\u0637 \u0639\u0627\u0645.",rec_max:"\u0628\u0644\u063A\u062A \u0627\u0644\u0645\u062F\u0629 \u0627\u0644\u0642\u0635\u0648\u0649 ({minutes} \u062F\u0642\u064A\u0642\u0629).",rec_option:"\u0627\u0644\u062A\u0633\u062C\u064A\u0644 (\u062A\u0633\u062C\u064A\u0644\u060C \u0627\u0633\u062A\u0645\u0627\u0639\u060C \u062A\u0646\u0632\u064A\u0644\u060C \u0645\u0634\u0627\u0631\u0643\u0629)",rec_free:"\u062A\u0633\u062C\u064A\u0644 \u062D\u0631",rec_free_open:"\u062A\u0633\u062C\u064A\u0644 \u062D\u0631 (\u062F\u0631\u0633\u060C \u062A\u0641\u0633\u064A\u0631\u2026)",rec_free_back:"\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0646\u0635",rec_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A): \u062A\u0641\u0633\u064A\u0631\u2026\u060C \u062F\u0631\u0633\u2026",rec_page:"\u0627\u0644\u0635\u0641\u062D\u0629 {page}"}};function ia(n){let i=(n||"en").split("-")[0];return i in Ke?i:"en"}function I(n,i,e={}){let t=Ke[ia(n)][i]??Ke.en[i];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var $t=["quran_com","nuraniyah","indonesia"];async function sa(){if(customElements.get("ha-form")||!window.loadCardHelpers)return;await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.()}var U=class extends b{constructor(){super(...arguments);this._learners=[];this._themeNames={};this._quranTranslations=[];this._label=e=>e.name==="recording"?I(this.hass?.language,"rec_option"):y(this.hass?.language,e.name)}setConfig(e){this._config=e}async firstUpdated(){if(await sa(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/learners"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}try{let e=await this.hass.callWS({type:"frontend/get_translations",language:this.hass.language,category:"selector",integration:["halaqa"]}),t="component.halaqa.selector.tajweed_theme.options.";this._themeNames=Object.fromEntries($t.map(a=>[a,e.resources[t+a]??a]))}catch{this._themeNames={}}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:$t.map(e=>({value:e,label:this._themeNames[e]??e}))}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:y(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"tafsir",selector:{select:{mode:"dropdown",options:[{value:"",label:y(this.hass?.language,"no_tafsir")},{value:"jalalayn",label:y(this.hass?.language,"tafsir_jalalayn")},{value:"ibn_kathir",label:y(this.hass?.language,"tafsir_ibn_kathir")}]}}},...this._config?.tafsir?[{name:"tafsir_lang",selector:{select:{mode:"dropdown",options:[{value:"",label:"\u2014"},...["ar","fr","en","id"].map(e=>({value:e,label:y(this.hass?.language,`lang_${e}`)}))]}}},{name:"tafsir_display",selector:{select:{mode:"dropdown",options:[{value:"collapsed",label:y(this.hass?.language,"tafsir_collapsed")},{value:"expanded",label:y(this.hass?.language,"tafsir_expanded")}]}}}]:[],{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"height",selector:{number:{min:200,max:2e3,mode:"box"}}},{name:"show_legend",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},M(e=>y(this.hass?.language,`header_${e}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","tafsir","tafsir_lang","tafsir_display","font_size","height"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?o:r`<ha-form
      .hass=${this.hass}
      .data=${{show_legend:!0,recording:!0,tafsir_display:"collapsed",header:A(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};d([m({attribute:!1})],U.prototype,"hass",2),d([h()],U.prototype,"_config",2),d([h()],U.prototype,"_learners",2),d([h()],U.prototype,"_themeNames",2),d([h()],U.prototype,"_quranTranslations",2),U=d([v("halaqa-khatm-card-editor")],U);var xt=900,wt=48e3,ra=["audio/ogg;codecs=opus","audio/webm;codecs=opus","audio/webm","audio/mp4"],se="free";function na(){if(!(typeof MediaRecorder>"u"))return ra.find(n=>MediaRecorder.isTypeSupported?.(n))}function kt(n){let i=Math.max(0,Math.round(n));return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}function Fe(n){return n.includes("ogg")?"ogg":n.includes("webm")?"webm":n.includes("mp4")||n.includes("aac")?"m4a":"audio"}function oa(n){return n.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")}var $=class extends b{constructor(){super(...arguments);this.module="hifz";this.kind="free";this.learnerName="";this.surahName=String;this.shareOriginal=!1;this._phase="idle";this._elapsed=0;this._items=[];this._retention=90;this._free=!1;this._title="";this._phone=null;this._chunks=[];this._started=0;this._files=new Map}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return I(this._lang,e,t)}get _key(){return this.passageKey&&!this._free?this.passageKey:se}get _listKey(){return this.passageKey&&!this._free?this.passageKey:void 0}disconnectedCallback(){super.disconnectedCallback(),this._cancel(),this._revokePlaying()}updated(){let e=`${this.module}|${this.subentryId??""}|${this._listKey??""}`;this.hass&&this._loadedKey!==e&&(this._loadedKey=e,this._phase==="recorded"&&this._discard(),this._files.clear(),this._revokePlaying(),this._list())}async _list(){if(!this.hass)return;let e={type:"halaqa/recordings/list",module:this.module};this.subentryId&&(e.subentry_id=this.subentryId);let t=this._listKey;t&&(e.key=t);try{let a=await this.hass.callWS(e);this._items=a.recordings,this._retention=a.retention,this._phone=a.phone??null}catch{this._items=[]}}async _start(){this._message=void 0,this._shareFailed=void 0;let e=na();if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){this._message=this._t("rec_no_mic");return}try{this._stream=await navigator.mediaDevices.getUserMedia({audio:!0})}catch(a){let s=a?.name;this._message=s==="NotAllowedError"||s==="SecurityError"?this._t("rec_denied"):this._t("rec_no_mic");return}this._chunks=[];try{this._recorder=new MediaRecorder(this._stream,e?{mimeType:e,audioBitsPerSecond:wt}:{audioBitsPerSecond:wt})}catch{this._release(),this._message=this._t("rec_error");return}let t=this._recorder;t.addEventListener("dataavailable",a=>{a.data.size&&this._chunks.push(a.data)}),t.addEventListener("stop",()=>this._stopped(t)),t.addEventListener("error",()=>{this._message=this._t("rec_error"),this._cancel()}),t.start(1e3),this._started=Date.now(),this._elapsed=0,this._phase="recording",this._timer=window.setInterval(()=>{this._elapsed=(Date.now()-this._started)/1e3,this._elapsed>=xt&&(this._message=this._t("rec_max",{minutes:xt/60}),this._stop())},250)}_stop(){window.clearInterval(this._timer),this._recorder?.state==="recording"&&this._recorder.stop()}_stopped(e){if(e!==this._recorder)return;let t=(Date.now()-this._started)/1e3;this._release();let a=e.mimeType||this._chunks[0]?.type||"audio/webm",s=new Blob(this._chunks,{type:a});if(this._chunks=[],this._recorder=void 0,!s.size){this._phase="idle",this._message=this._t("rec_error");return}this._local={blob:s,url:URL.createObjectURL(s),duration:t},this._phase="recorded"}_release(){window.clearInterval(this._timer),this._stream?.getTracks().forEach(e=>e.stop()),this._stream=void 0}_cancel(){let e=this._recorder;this._recorder=void 0,e?.state==="recording"&&e.stop(),this._release(),this._discard()}_discard(){this._local&&URL.revokeObjectURL(this._local.url),this._local=void 0,this._phase="idle"}async _keep(){let e=this._local;if(!this.hass||!e)return;this._phase="saving";let t=this._key,a=new FormData;a.append("file",e.blob,`recording.${Fe(e.blob.type)}`),a.append("key",t),a.append("module",this.module),a.append("duration",String(e.duration)),a.append("kind",t===se?"free":this.kind),t===se&&this._title.trim()&&a.append("title",this._title.trim()),this.subentryId&&a.append("subentry_id",this.subentryId);try{let s=await this.hass.fetchWithAuth("/api/halaqa/recordings",{method:"POST",body:a}),l=await s.json().catch(()=>({}));if(!s.ok)throw new Error(l.message??String(s.status));this._discard(),this._title="",this._items=[l,...this._items]}catch(s){this._phase="recorded",this._message=this._t("rec_upload_error",{code:s.message})}}async _file(e){let t=this._files.get(e.id);if(t)return t;let a=await this.hass.fetchWithAuth(e.url);if(!a.ok)throw new Error(String(a.status));let s=await a.blob(),l=new File([s],this._fileName(e),{type:e.content_type||s.type});return this._files.set(e.id,l),l}_fileName(e){let t=[this.learnerName,this._describe(e),e.date];return`${oa(t.filter(Boolean).join(" ")).slice(0,100)}.${Fe(e.content_type)}`}_describe(e){if(e.key===se)return e.title||this._t("rec_free");let t=e.key.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+)|page:(\d+))$/);if(t?.[5])return this._t("rec_page",{page:t[5]});if(t){let a=this.surahName(Number(t[1]??t[2]));return t[3]?this._t("rec_surah_verses",{surah:a,from:t[3],to:t[4]}):this._t("rec_surah",{surah:a})}return this.itemName?.(e.key)||e.title||e.key}_date(e){return new Date(e).toLocaleDateString(this._lang,{day:"numeric",month:"long",year:"numeric"})}_text(e){return this._t("rec_text",{name:this.learnerName,passage:this._describe(e),date:this._date(e.created)})}async _play(e){if(this._playing?.id===e.id){this._revokePlaying();return}try{let t=await this._file(e);this._revokePlaying(),this._playing={id:e.id,url:URL.createObjectURL(t)}}catch(t){this._message=this._t("rec_share_error",{code:t.message})}}_revokePlaying(){this._playing&&URL.revokeObjectURL(this._playing.url),this._playing=void 0}async _share(e){this._message=void 0;let t=this._files.has(e.id),a;try{a=await this._file(e)}catch(s){this._message=this._t("rec_share_error",{code:s.message});return}await this._shareFile(a,this._text(e),e.id,t)}async _shareLocal(){let e=this._local;if(!e)return;let t={key:this._key,title:this._title.trim()||null,created:new Date().toISOString()},a=new File([e.blob],`original.${Fe(e.blob.type)}`,{type:e.blob.type});await this._shareFile(a,this._text(t),"local",!0)}async _shareFile(e,t,a,s){let l={files:[e],text:t,title:t};if(!navigator.canShare?.({files:[e]})||!navigator.share){this._shareFailed=a,this._message=this._t("rec_share_unavailable");return}try{await navigator.share(l),this._shareFailed=void 0}catch(u){let c=u?.name;if(c==="AbortError")return;if(c==="NotAllowedError"&&!s){this._message=this._t("rec_share_again");return}this._shareFailed=a,this._message=this._t("rec_share_error",{code:c||String(u)})}}async _download(e){try{let t=await this._file(e),a=URL.createObjectURL(t),s=document.createElement("a");s.href=a,s.download=t.name,s.rel="noopener",document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(a),6e4)}catch(t){this._message=this._t("rec_share_error",{code:t.message})}}_whatsapp(e){return`https://wa.me/${this._whatsappPhone}?text=${encodeURIComponent(this._text(e))}`}get _whatsappPhone(){return this.ustadhPhone||this._phone}async _delete(e){if(this._confirm!==e.id){this._confirm=e.id;return}this._confirm=void 0;let t={type:"halaqa/recordings/delete",recording_id:e.id};this.subentryId&&(t.subentry_id=this.subentryId);try{await this.hass.callWS(t),this._items=this._items.filter(a=>a.id!==e.id),this._files.delete(e.id),this._playing?.id===e.id&&this._revokePlaying()}catch(a){this._message=this._t("rec_share_error",{code:a?.code??String(a)})}}render(){return this.hass?r`
      ${this._renderRecorder()}
      ${this._message?r`<div class="msg">${this._message}</div>`:o}
      ${this._renderList()}
    `:o}_renderRecorder(){switch(this._phase){case"recording":return r`<div class="row">
          <span class="dot"></span>
          <span>${this._t("rec_recording",{time:kt(this._elapsed)})}</span>
          <button class="main" @click=${()=>this._stop()}>⏹ ${this._t("rec_stop")}</button>
        </div>`;case"recorded":case"saving":return r`<div class="col">
          <audio controls preload="metadata" src=${this._local?.url??""}></audio>
          <div class="row">
            <button ?disabled=${this._phase==="saving"} @click=${()=>this._discard()}>
              ↺ ${this._t("rec_retry")}
            </button>
            <button
              class="main"
              ?disabled=${this._phase==="saving"}
              @click=${()=>this._keep()}
            >
              ${this._phase==="saving"?this._t("rec_saving"):`\u2713 ${this._t("rec_keep")}`}
            </button>
            ${this.shareOriginal?r`<button @click=${()=>this._shareLocal()}>
                  📤 ${this._t("rec_send_original")}
                </button>`:o}
          </div>
        </div>`;default:return r`${this._key===se?r`<input
                class="title"
                type="text"
                maxlength="120"
                .value=${this._title}
                placeholder=${this._t("rec_title")}
                @input=${e=>this._title=e.target.value}
              />`:o}
          <div class="row">
            <button class="main" @click=${()=>this._start()}>
              🎙️ ${this._t(this._key===se?"rec_free":"rec_record")}
            </button>
            ${this.passageKey?r`<button class="link" @click=${()=>this._toggleFree()}>
                  ${this._t(this._free?"rec_free_back":"rec_free_open")}
                </button>`:o}
          </div>`}}_toggleFree(){this._message=void 0,this._free=!this._free}_renderList(){let e=this._items;if(!e.length)return o;let t=this._listKey?"rec_list":"rec_all";return r`<details ?open=${!this._listKey||e.length<=3}>
      <summary>${this._t(t,{count:e.length})}</summary>
      <ul>
        ${e.map(a=>this._renderItem(a))}
      </ul>
      <div class="note">
        ${this._retention>0?this._t("rec_retention",{days:this._retention}):this._t("rec_retention_forever")}
      </div>
    </details>`}_renderItem(e){let t=new Date(e.created).toLocaleString(this._lang,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),a=this._listKey?"":`${this._describe(e)} \xB7 `;return r`<li>
      <div class="meta">
        <span>${a}${t}</span>
        ${e.duration?r`<span class="dim">${kt(e.duration)}</span>`:o}
        ${e.kind!=="free"?r`<span class="tag">${this._t(`rec_${e.kind}`)}</span>`:o}
        ${e.grade?r`<span class="tag ${e.grade}">${this._t(`rec_${e.grade}`)}</span>`:o}
      </div>
      <div class="row">
        <button @click=${()=>this._play(e)}>
          ${this._playing?.id===e.id?"\u25A0":"\u25B6"}
        </button>
        <button class="main" @click=${()=>this._share(e)}>📤 ${this._t("rec_send")}</button>
        ${this._shareFailed===e.id?r`<button @click=${()=>this._download(e)}>⬇ ${this._t("rec_download")}</button>
              ${this._whatsappPhone?r`<a class="button" href=${this._whatsapp(e)} target="_blank" rel="noreferrer"
                    >${this._t("rec_whatsapp")}</a
                  >`:o}`:o}
        <button class="del" @click=${()=>this._delete(e)}>
          ${this._confirm===e.id?this._t("rec_confirm_delete"):"\u{1F5D1}"}
        </button>
      </div>
      ${this._playing?.id===e.id?r`<audio controls autoplay src=${this._playing.url}></audio>`:o}
    </li>`}};$.styles=k`
    :host {
      display: block;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .col {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    audio {
      width: 100%;
    }
    button,
    a.button {
      font: inherit;
      cursor: pointer;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
      padding: 6px 14px;
      text-decoration: none;
    }
    button.main {
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }
    button.link {
      border: none;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      text-decoration: underline;
    }
    input.title {
      box-sizing: border-box;
      width: 100%;
      margin-bottom: 8px;
      padding: 6px 10px;
      font: inherit;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color);
    }
    button.del {
      border: none;
      color: var(--secondary-text-color);
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--error-color, #db4437);
      animation: blink 1s infinite;
    }
    @keyframes blink {
      50% {
        opacity: 0.2;
      }
    }
    .msg {
      margin-top: 6px;
      text-align: center;
      font-size: 0.9em;
      color: var(--warning-color, #b26a00);
    }
    details {
      margin-top: 8px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 4px 0;
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    li {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 6px 0;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
      font-size: 0.9em;
    }
    .dim,
    .note {
      color: var(--secondary-text-color);
      font-size: 0.85em;
    }
    .note {
      margin-top: 4px;
    }
    .tag {
      font-size: 0.75em;
      border-radius: 10px;
      padding: 1px 8px;
      background: var(--secondary-background-color, #eee);
      color: var(--secondary-text-color);
    }
    .tag.good {
      background: var(--success-color, #43a047);
      color: #fff;
    }
    .tag.hesitant {
      background: var(--warning-color, #ffa600);
      color: #fff;
    }
    .tag.forgotten {
      background: var(--error-color, #db4437);
      color: #fff;
    }
  `,d([m({attribute:!1})],$.prototype,"hass",2),d([m({attribute:!1})],$.prototype,"module",2),d([m({attribute:!1})],$.prototype,"subentryId",2),d([m({attribute:!1})],$.prototype,"passageKey",2),d([m({attribute:!1})],$.prototype,"kind",2),d([m({attribute:!1})],$.prototype,"learnerName",2),d([m({attribute:!1})],$.prototype,"surahName",2),d([m({attribute:!1})],$.prototype,"itemName",2),d([m({attribute:!1})],$.prototype,"ustadhPhone",2),d([m({attribute:!1})],$.prototype,"shareOriginal",2),d([h()],$.prototype,"_phase",2),d([h()],$.prototype,"_elapsed",2),d([h()],$.prototype,"_local",2),d([h()],$.prototype,"_items",2),d([h()],$.prototype,"_retention",2),d([h()],$.prototype,"_message",2),d([h()],$.prototype,"_playing",2),d([h()],$.prototype,"_confirm",2),d([h()],$.prototype,"_shareFailed",2),d([h()],$.prototype,"_free",2),d([h()],$.prototype,"_title",2),d([h()],$.prototype,"_phone",2),$=d([v("halaqa-recorder")],$);var zt={en:{title:"Validation of the contents",description:"Check the texts, translations and tajweed colours, one by one",lang_ar:"Arabic",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",module_fiqh:"Fiqh",module_anbiya:"Stories of the prophets",module_sira:"Life of the Prophet \uFDFA",module_hadith:"Hadith",module_tafsir:"Tafsir",module_tajweed:"Tajweed",theme_quran_com:"Quran.com colours",theme_nuraniyah:"Nuraniyah colours",theme_indonesia:"Indonesian colours",part_arabic:"Arabic text",part_translation:"Translation ({lang})",part_tajweed:"Tajweed colours, page {page}",draft:"Draft, not yet checked",draft_by:"To be corrected, according to {by} ({date})",reviewed:"Reviewed by {by} ({date})",validated:"Validated by {by} ({date})",source:"From the publisher",reviewed_plain:"Reviewed",validated_plain:"Validated",outdated:"The text has changed since {by} checked it ({date}).",note:"Remark: {note}",review:"Validate this content",by:"Checked by",remark:"Remark (what has to be corrected\u2026)",set_reviewed:"Reviewed",set_validated:"Validated",set_draft:"To be corrected",set_error:"Could not be recorded.",language:"Language checked",choose:"Choose what to check",progress:"{done} of {total}",checked:"{done} checked",surah:"Surah",remaining_only:"Only what is left to check",all_done:"Everything is checked here.",empty:"Nothing available in this language.",previous:"Previous",next:"Next",back:"All contents",position:"{n} of {total}",explanation:"Explanation",notes_ar:"Notes on the Arabic text",not_allowed:"Only the administrators and the people chosen in Halaqa's options can validate.",not_loaded:"Halaqa is not set up.",error:"The contents could not be loaded."},fr:{title:"Validation des contenus",description:"V\xE9rifier les textes, les traductions et les couleurs du tajwid, un par un",lang_ar:"Arabe",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",module_fiqh:"Fiqh",module_anbiya:"Histoires des proph\xE8tes",module_sira:"Vie du Proph\xE8te \uFDFA",module_hadith:"Hadith",module_tafsir:"Tafsir",module_tajweed:"Tajwid",theme_quran_com:"Couleurs Quran.com",theme_nuraniyah:"Couleurs Nuraniyah",theme_indonesia:"Couleurs indon\xE9siennes",part_arabic:"Texte arabe",part_translation:"Traduction ({lang})",part_tajweed:"Couleurs du tajwid, page {page}",draft:"Brouillon, pas encore v\xE9rifi\xE9",draft_by:"\xC0 corriger, selon {by} ({date})",reviewed:"Relu par {by} ({date})",validated:"Valid\xE9 par {by} ({date})",source:"Texte de l'\xE9diteur",reviewed_plain:"Relu",validated_plain:"Valid\xE9",outdated:"Le texte a chang\xE9 depuis la v\xE9rification de {by} ({date}).",note:"Remarque : {note}",review:"Valider ce contenu",by:"V\xE9rifi\xE9 par",remark:"Remarque (ce qui est \xE0 corriger\u2026)",set_reviewed:"Relu",set_validated:"Valid\xE9",set_draft:"\xC0 corriger",set_error:"L'enregistrement a \xE9chou\xE9.",language:"Langue v\xE9rifi\xE9e",choose:"Choisir ce qu'il faut v\xE9rifier",progress:"{done} sur {total}",checked:"{done} v\xE9rifi\xE9s",surah:"Sourate",remaining_only:"Seulement ce qui reste \xE0 v\xE9rifier",all_done:"Tout est v\xE9rifi\xE9 ici.",empty:"Rien de disponible dans cette langue.",previous:"Pr\xE9c\xE9dent",next:"Suivant",back:"Tous les contenus",position:"{n} sur {total}",explanation:"Explication",notes_ar:"Notes sur le texte arabe",not_allowed:"Seuls les administrateurs et les personnes choisies dans les options de Halaqa peuvent valider.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Les contenus n'ont pas pu \xEAtre charg\xE9s."},id:{title:"Pengesahan konten",description:"Memeriksa teks, terjemahan, dan warna tajwid satu per satu",lang_ar:"Arab",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",module_fiqh:"Fikih",module_anbiya:"Kisah para nabi",module_sira:"Riwayat hidup Nabi \uFDFA",module_hadith:"Hadis",module_tafsir:"Tafsir",module_tajweed:"Tajwid",theme_quran_com:"Warna Quran.com",theme_nuraniyah:"Warna Nuraniyah",theme_indonesia:"Warna Indonesia",part_arabic:"Teks Arab",part_translation:"Terjemahan ({lang})",part_tajweed:"Warna tajwid, halaman {page}",draft:"Draf, belum diperiksa",draft_by:"Perlu dikoreksi, menurut {by} ({date})",reviewed:"Dibaca ulang oleh {by} ({date})",validated:"Disahkan oleh {by} ({date})",source:"Teks dari penerbit",reviewed_plain:"Sudah dibaca ulang",validated_plain:"Disahkan",outdated:"Teks berubah sejak diperiksa oleh {by} ({date}).",note:"Catatan: {note}",review:"Sahkan konten ini",by:"Diperiksa oleh",remark:"Catatan (yang perlu dikoreksi\u2026)",set_reviewed:"Sudah dibaca ulang",set_validated:"Disahkan",set_draft:"Perlu dikoreksi",set_error:"Gagal disimpan.",language:"Bahasa yang diperiksa",choose:"Pilih yang akan diperiksa",progress:"{done} dari {total}",checked:"{done} diperiksa",surah:"Surah",remaining_only:"Hanya yang belum diperiksa",all_done:"Semua di sini sudah diperiksa.",empty:"Tidak ada yang tersedia dalam bahasa ini.",previous:"Sebelumnya",next:"Berikutnya",back:"Semua konten",position:"{n} dari {total}",explanation:"Penjelasan",notes_ar:"Catatan tentang teks Arab",not_allowed:"Hanya administrator dan orang yang dipilih dalam opsi Halaqa yang dapat mengesahkan.",not_loaded:"Halaqa belum diatur.",error:"Konten tidak dapat dimuat."},ar:{title:"\u0627\u0639\u062A\u0645\u0627\u062F \u0627\u0644\u0645\u062D\u062A\u0648\u0649",description:"\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0627\u062A \u0648\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F \u0648\u0627\u062D\u062F\u064B\u0627 \u0648\u0627\u062D\u062F\u064B\u0627",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",module_fiqh:"\u0627\u0644\u0641\u0642\u0647",module_anbiya:"\u0642\u0635\u0635 \u0627\u0644\u0623\u0646\u0628\u064A\u0627\u0621",module_sira:"\u0633\u064A\u0631\u0629 \u0627\u0644\u0646\u0628\u064A \uFDFA",module_hadith:"\u0627\u0644\u062D\u062F\u064A\u062B",module_tafsir:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631",module_tajweed:"\u0627\u0644\u062A\u062C\u0648\u064A\u062F",theme_quran_com:"\u0623\u0644\u0648\u0627\u0646 Quran.com",theme_nuraniyah:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0646\u0648\u0631\u0627\u0646\u064A\u0629",theme_indonesia:"\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",part_arabic:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A",part_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 ({lang})",part_tajweed:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F\u060C \u0627\u0644\u0635\u0641\u062D\u0629 {page}",draft:"\u0645\u0633\u0648\u062F\u0629 \u0644\u0645 \u062A\u064F\u0631\u0627\u062C\u0639 \u0628\u0639\u062F",draft_by:"\u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u062A\u0635\u062D\u064A\u062D\u060C \u0628\u062D\u0633\u0628 {by} ({date})",reviewed:"\u0631\u0627\u062C\u0639\u0647 {by} ({date})",validated:"\u0627\u0639\u062A\u0645\u062F\u0647 {by} ({date})",source:"\u0646\u0635 \u0627\u0644\u0646\u0627\u0634\u0631",reviewed_plain:"\u0631\u064F\u0648\u062C\u0639",validated_plain:"\u0645\u0639\u062A\u0645\u062F",outdated:"\u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0646\u0635 \u0645\u0646\u0630 \u0623\u0646 \u0631\u0627\u062C\u0639\u0647 {by} ({date}).",note:"\u0645\u0644\u0627\u062D\u0638\u0629: {note}",review:"\u0627\u0639\u062A\u0645\u0627\u062F \u0647\u0630\u0627 \u0627\u0644\u0645\u062D\u062A\u0648\u0649",by:"\u0631\u0627\u062C\u0639\u0647",remark:"\u0645\u0644\u0627\u062D\u0638\u0629 (\u0645\u0627 \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u062A\u0635\u062D\u064A\u062D\u2026)",set_reviewed:"\u0631\u064F\u0648\u062C\u0639",set_validated:"\u0645\u0639\u062A\u0645\u062F",set_draft:"\u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u062A\u0635\u062D\u064A\u062D",set_error:"\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u062D\u0641\u0638.",language:"\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0645\u0631\u0627\u062C\u064E\u0639\u0629",choose:"\u0627\u062E\u062A\u0631 \u0645\u0627 \u062A\u0631\u064A\u062F \u0645\u0631\u0627\u062C\u0639\u062A\u0647",progress:"{done} \u0645\u0646 {total}",checked:"\u0631\u064F\u0648\u062C\u0639 {done}",surah:"\u0627\u0644\u0633\u0648\u0631\u0629",remaining_only:"\u0645\u0627 \u0628\u0642\u064A \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0641\u0642\u0637",all_done:"\u0631\u064F\u0648\u062C\u0639 \u0643\u0644 \u0634\u064A\u0621 \u0647\u0646\u0627.",empty:"\u0644\u0627 \u0634\u064A\u0621 \u0645\u062A\u0627\u062D \u0628\u0647\u0630\u0647 \u0627\u0644\u0644\u063A\u0629.",previous:"\u0627\u0644\u0633\u0627\u0628\u0642",next:"\u0627\u0644\u062A\u0627\u0644\u064A",back:"\u0643\u0644 \u0627\u0644\u0645\u062D\u062A\u0648\u0649",position:"{n} \u0645\u0646 {total}",explanation:"\u0627\u0644\u0634\u0631\u062D",notes_ar:"\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0639\u0644\u0649 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A",not_allowed:"\u0644\u0627 \u064A\u0639\u062A\u0645\u062F \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0625\u0644\u0627 \u0627\u0644\u0645\u0634\u0631\u0641\u0648\u0646 \u0648\u0627\u0644\u0623\u0634\u062E\u0627\u0635 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0648\u0646 \u0641\u064A \u062E\u064A\u0627\u0631\u0627\u062A \u062D\u0644\u0642\u0629.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062D\u062A\u0648\u0649."}};function Z(n,i,e={}){let t=(n||"en").split("-")[0],a=(zt[t]??zt.en)[i];for(let[s,l]of Object.entries(e))a=a.replace(`{${s}}`,()=>String(l));return a}var Oe=["validated","source"],St="halaqa-validation-by",C=class extends b{constructor(){super(...arguments);this.items=[];this.expanded=!1;this._notes={};this._busy=!1;this._failed=!1;this._loaded=""}willUpdate(e){if(!e.has("items")&&!e.has("hass"))return;let t=JSON.stringify(this.items);!this.hass||t===this._loaded||(this._loaded=t,this._result=void 0,this._notes={},this._failed=!1,this._load(t))}async _load(e){if(!(!this.items.length||!this.hass))try{let t=await this.hass.callWS({type:"halaqa/validation/get",keys:[...new Set(this.items.map(a=>a.key))],languages:[...new Set(this.items.map(a=>a.language))]});e===this._loaded&&(this._result=t)}catch{}}_t(e,t){return Z(this.hass?.locale?.language??this.hass?.language,e,t)}get _name(){return this._by??localStorage.getItem(St)??this._result?.user_name??""}async _set(e,t){if(!this.hass)return;let a=this._loaded,s=`${e.key} ${e.language}`;this._busy=!0,this._failed=!1;try{let l=this._name.trim(),{state:u}=await this.hass.callWS({type:"halaqa/validation/set",...e,status:t,by:l,note:this._notes[s]??""});if(this._by!==void 0&&localStorage.setItem(St,l),a===this._loaded&&this._result){let c={...this._result.states};c[e.key]={...c[e.key],[e.language]:u},this._result={...this._result,states:c},this._notes={...this._notes,[s]:""}}this.dispatchEvent(new CustomEvent("halaqa-validation-changed",{detail:{...e,state:u},bubbles:!0,composed:!0}))}catch{this._failed=!0}finally{this._busy=!1}}_label(e){return e.key.startsWith("tajweed:")?this._t("part_tajweed",{page:e.key.split(":")[2]}):e.language==="ar"?this._t("part_arabic"):this._t("part_translation",{lang:this._t(`lang_${e.language}`)})}_date(e){if(!e)return"\u2014";let t=new Date(`${e}T00:00:00`);return Number.isNaN(t.getTime())?e:t.toLocaleDateString(this.hass?.locale?.language??this.hass?.language)}_describe(e){let t={by:e.by??"",date:this._date(e.date)};return e.status==="source"?this._t("source"):e.status==="draft"?this._t(e.by?"draft_by":"draft",t):this._t(e.by?e.status:`${e.status}_plain`,t)}_renderState(e,t){let a=t.outdated;return r`<div class="state ${t.status}">
      ${t.trusted?"\u2713 ":""}${this._label(e)}${" \xB7 "}${this._describe(t)}
      ${t.note?r`<div class="note">${this._t("note",{note:t.note})}</div>`:o}
      ${a?r`<div class="note">
            ${this._t("outdated",{by:a.by??"\u2014",date:this._date(a.date)})}
          </div>`:o}
    </div>`}_renderForm(e){let t=[["validated","set_validated"],["reviewed","set_reviewed"],["draft","set_draft"]];return r`
      <label>
        <span>${this._t("by")}</span>
        <input
          type="text"
          maxlength="100"
          .value=${this._name}
          @input=${a=>this._by=a.target.value}
        />
      </label>
      ${e.map(([a,s])=>{let l=`${a.key} ${a.language}`;return r`<div class="part">
          ${this._renderState(a,s)}
          <textarea
            rows="1"
            maxlength="1000"
            aria-label=${this._t("remark")}
            placeholder=${this._t("remark")}
            .value=${this._notes[l]??""}
            @input=${u=>this._notes={...this._notes,[l]:u.target.value}}
          ></textarea>
          <div class="buttons">
            ${t.map(([u,c])=>r`<button
                  class=${u}
                  ?disabled=${this._busy}
                  @click=${()=>this._set(a,u)}
                >
                  ${this._t(c)}
                </button>`)}
          </div>
        </div>`})}
      ${this._failed?r`<div class="error">${this._t("set_error")}</div>`:o}
    `}render(){let e=this._result;if(!e)return o;let t=this.items.map(s=>[s,e.states[s.key]?.[s.language]]).filter(s=>!!s[1]);if(!t.length)return o;if(this.expanded&&e.can_validate)return this._renderForm(t);let a=t.filter(([,s])=>s.status==="validated"||s.status==="reviewed");return r`
      ${a.map(([s,l])=>this._renderState(s,l))}
      ${e.can_validate?r`<details>
            <summary>${this._t("review")}</summary>
            ${this._renderForm(t)}
          </details>`:o}
    `}};C.styles=k`
    :host {
      display: block;
      font-size: 0.9em;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      padding: 4px 0;
    }
    .state {
      color: var(--secondary-text-color);
      overflow-wrap: anywhere;
    }
    .state.validated {
      color: var(--success-color, #43a047);
    }
    .state.draft {
      color: var(--warning-color, #b26a00);
    }
    .note {
      color: var(--primary-text-color);
      white-space: pre-line;
    }
    .part {
      margin-top: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 2px;
      color: var(--secondary-text-color);
    }
    input,
    textarea {
      font: inherit;
      box-sizing: border-box;
      width: 100%;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      resize: vertical;
    }
    .buttons {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }
    button {
      font: inherit;
      font-weight: 500;
      cursor: pointer;
      min-height: 40px;
      padding: 4px 8px;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
    }
    button.validated {
      border-color: var(--success-color, #43a047);
      color: var(--success-color, #43a047);
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .error {
      color: var(--error-color, #db4437);
    }
  `,d([m({attribute:!1})],C.prototype,"hass",2),d([m({attribute:!1})],C.prototype,"items",2),d([m({type:Boolean})],C.prototype,"expanded",2),d([h()],C.prototype,"_result",2),d([h()],C.prototype,"_by",2),d([h()],C.prototype,"_notes",2),d([h()],C.prototype,"_busy",2),d([h()],C.prototype,"_failed",2),C=d([v("halaqa-validation")],C);var qt=["ar","fr","en","id"],At="Halaqa Amiri Quran",la=28;function da(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),i=document.createElement("style");i.id="halaqa-font",i.textContent=`@font-face{font-family:"${At}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(i)}var E=class extends b{constructor(){super(...arguments);this._busy=!1;this._showLegend=!1;this._translations={};this._request=0}static getConfigElement(){return document.createElement("halaqa-khatm-card-editor")}static getStubConfig(){return{show_legend:!0}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");N(e);let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation||this._config?.tafsir!==e.tafsir||this._config?.tafsir_lang!==e.tafsir_lang;this._config=e,this._showLegend=e.show_legend!==!1,t&&this.hass&&(this._page=void 0,this._load())}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),da()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;let t=this._lang;if(t!==this._translationsLang&&(this._translationsLang=t,this._loadTranslations(t)),!this._data&&!this._error&&!this._busy){this._load();return}let a=this._data?.learner?.progress_entity_id,s=a?this.hass.states[a]?.last_updated:void 0;s&&this._progressStamp&&s!==this._progressStamp&&this._load(this._page),this._progressStamp=s}get _lang(){return Ie(this.hass?.locale?.language??this.hass?.language)}get _tafsirLang(){let e=this._config?.tafsir_lang;if(e&&qt.includes(e))return e;let t=this._lang;return qt.includes(t)?t:"ar"}_t(e,t){return y(this._lang,e,t)}async _loadTranslations(e){try{let t=await this.hass.callWS({type:"frontend/get_translations",language:e,category:"selector",integration:["halaqa"]});this._translations=t.resources}catch{this._translations={}}}_ruleName(e){return this._translations[`component.halaqa.selector.tajweed_rule.options.${e}`]??e}async _load(e){if(!this.hass||!this._config)return;this._busy=!0;let t=++this._request;try{let a={type:"halaqa/page"};e&&(a.page=e),this._config.learner&&(a.subentry_id=this._config.learner),this._config.theme&&(a.theme=this._config.theme),this._config.translation&&(a.translation=this._config.translation),this._config.tafsir&&(a.tafsir=this._config.tafsir,a.tafsir_lang=this._tafsirLang),this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let s=await this.hass.callWS(a);if(t!==this._request)return;let l=this._data?.page!==s.page;this._data=s,this._page=s.page,l&&(await this.updateComplete,this.shadowRoot?.querySelector(".page")?.scrollTo({top:0})),this._error=void 0,this._pollTranslation(s);let u=s.learner?.progress_entity_id;this._progressStamp=u?this.hass.states[u]?.last_updated:void 0}catch(a){if(t!==this._request)return;let s=a?.code;this._error=s==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_pollTranslation(e){window.clearTimeout(this._poll),(e.translation?.state==="downloading"||e.translation?.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._load(this._page)},3e3))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}_go(e){!this._data||e<1||e>this._data.page_count||this._load(e)}async _markRead(){let e=this._data;if(!this.hass||!e?.learner)return;let t=e.page,a={to_page:t};this._config?.learner&&e.learner.device_id&&(a.device_id=e.learner.device_id);let s=e.learner.khatm?.portion_to_page??t,l=Math.min(t<s?t+1:t,e.page_count);this._page=l,this._busy=!0;try{await this.hass.callService("halaqa","mark_read",a),await this._load(l)}finally{this._busy=!1}}render(){if(!this._config||!this.hass)return o;if(this._error)return r`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._data;if(!e)return r`<ha-card><div class="message">…</div></ha-card>`;let t=e.theme,a=Number(this._config.font_size)||la,s=Number(this._config.height)||0,l=[`--halaqa-font-size:${a}px`,s?`--halaqa-page-height:${s}px`:"",t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";");return r`
      <ha-card>
        ${this._renderTitle(e)} ${this._renderHeader(e)}
        <div class="page ${t.background?"themed":""}" style=${l}>
          ${this._renderVerses(e)}
        </div>
        ${this._renderNav(e)} ${this._renderActions(e)} ${this._renderRecorder(e)}
        ${this._renderLegend(e)}
        <halaqa-validation
          class="validation"
          .hass=${this.hass}
          .items=${[{key:`tajweed:${e.theme.id}:${e.page}`,language:"ar"}]}
        ></halaqa-validation>
        ${this._renderFooter(e)}
      </ha-card>
    `}_renderTitle(e){let t=e.learner,a=A(this._config);if(a==="none")return o;let s=t?.khatm,l=s?(this._index?.surahs??[]).filter(u=>u.end_page<=s.position).length:0;return r`<div class="top">
      ${a==="progress"?o:r`<div class="title">
            ${this._t("title")}${t&&a==="full"?r` · ${t.name}`:o}
          </div>`}
      ${s?r`<div class="sub">
            ${this._t("progress",{surahs:l,pct:s.progress.toFixed(1)})}
          </div>`:o}
    </div>`}_renderHeader(e){let t=this._index,a=e.verses[0]?.surah??e.chapters[0]?.number,s=Array.from({length:e.page_count},(u,c)=>c+1),l=u=>this._go(Number(u.target.value));return r`
      <div class="header">
        <label class="menu surah-menu">
          <span>${this._t("surah")}</span>
          <select @change=${l} ?disabled=${!t}>
            ${(t?.surahs??[]).map(u=>r`<option value=${u.start_page} ?selected=${u.number===a}>
                ${u.number}. ${u.name_ar} · ${u.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("juz")}</span>
          <select @change=${l} ?disabled=${!t}>
            ${(t?.juz_start_pages??[]).map((u,c)=>r`<option value=${u} ?selected=${c+1===e.juz}>
                ${c+1}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("page")}</span>
          <select @change=${l}>
            ${s.map(u=>r`<option value=${u} ?selected=${u===e.page}>${u}</option>`)}
          </select>
        </label>
      </div>
    `}_color(e){return e[1]?this._data.theme.colors[e[1]]??null:null}_renderRuns(e){return e.map(t=>{let a=this._color(t);return a?r`<span class="r" style="color:${a}" title=${this._ruleName(t[1])}
            >${t[0]}</span
          >`:t[0]})}_renderVerses(e){let t=e.translation;if(t?.state==="ready"&&t.verses)return this._renderBilingual(e,t.verses);if(e.tafsir){let s=t&&t.state!=="ready"?r`<div class="tr-notice ${t.state==="error"?"warn":""}">
              ${t.state==="error"?this._t("translation_error"):this._t("downloading",{progress:t.progress??0,total:t.total??114})}
            </div>`:o;return r`${s}${this._renderBilingual(e)}`}let a=t?.state==="downloading"||t?.state==="missing"?r`<div class="tr-notice">
            ${this._t("downloading",{progress:t.progress??0,total:t.total??114})}
          </div>`:t?.state==="error"?r`<div class="tr-notice warn">${this._t("translation_error")}</div>`:o;return r`${a}${this._renderMushaf(e)}`}_tafsirPlaces(e){let t=new Map,a=new Map;for(let s of e.verses)a.set(s.surah,Math.max(a.get(s.surah)??0,s.ayah));for(let s of e.tafsir?.entries??[]){let l=Math.min(s.to,a.get(s.surah)??s.to),u=`${s.surah}:${l}`;t.set(u,[...t.get(u)??[],s])}return t}_renderTafsir(e){let t=e.lang==="ar",a=e.from===e.to?this._t("tafsir_verse",{from:e.from}):this._t("tafsir_verses",{from:e.from,to:e.to}),s=r`
      ${e.reviewed?o:r`<p class="machine">${this._t("machine_translation")}</p>`}
      <p class="tafsir-text" lang=${e.lang} dir=${t?"rtl":"ltr"}>${e.text}</p>
    `;return r`<details
      class="tafsir"
      ?open=${this._config?.tafsir_display==="expanded"}
    >
      <summary>
        ${a}${e.reviewed?o:r` <span class="badge">${this._t("machine_badge")}</span>`}
      </summary>
      ${s}
    </details>`}_renderBilingual(e,t){let a=new Map(e.chapters.map(_=>[_.number,_])),s=e.translation?.info?.language??"",l=this._tafsirPlaces(e),u=e.tafsir?.fallback??[],c=e.tafsir?.state==="error"?r`<div class="tr-notice warn">${this._t("tafsir_error")}</div>`:u.length?r`<div class="tr-notice">${this._t("tafsir_fallback")}</div>`:o;return r`${c}${e.verses.map((_,f)=>{let[p,g]=t?.[f]??["",""];return r`
        ${_.ayah===1?this._renderSurahStart(_,a.get(_.surah)?.name_ar):o}
        <div class="bi">
          <p class="text" lang="ar" dir="rtl">
            ${this._renderHizbStart(e,_)}${this._renderRuns(_.segments)}<span class="ayah-end"
              >&nbsp;۝${O(_.ayah)}</span
            >
          </p>
          ${t?r`<p class="tr" lang=${s} dir="ltr">
                <span class="tr-num">${_.surah}:${_.ayah}</span> ${p}
              </p>`:o}
          ${g?r`<details class="notes" lang=${s} dir="ltr">
                <summary>${this._t("footnotes")}</summary>
                <p>${g}</p>
              </details>`:o}
          ${(l.get(`${_.surah}:${_.ayah}`)??[]).map(x=>this._renderTafsir(x))}
        </div>
      `})}`}_renderMushaf(e){let t=new Map(e.chapters.map(u=>[u.number,u])),a=[],s=[],l=()=>{s.length&&a.push(r`<p class="text" lang="ar" dir="rtl">${s}</p>`),s=[]};for(let u of e.verses)u.ayah===1&&(l(),a.push(this._renderSurahStart(u,t.get(u.surah)?.name_ar))),s.push(r`<span class="verse">${this._renderHizbStart(e,u)}${this._renderRuns(u.segments)}<span class="ayah-end"
              >&nbsp;۝${O(u.ayah)}</span
            ></span>
            `);return l(),a}_renderSurahStart(e,t){return r`
      <div class="surah-banner" lang="ar" dir="rtl">سُورَةُ ${t??""}</div>
      ${e.basmala?r`<div class="basmala" lang="ar" dir="rtl">
            ${this._renderRuns(e.basmala)}
          </div>`:o}
    `}_renderNav(e){let t=e.learner?.khatm?.next_page;return r`
      <div class="nav" dir="rtl">
        <button
          class="icon"
          title=${this._t("previous")}
          ?disabled=${e.page<=1||this._busy}
          @click=${()=>this._go(e.page-1)}
        >
          ›
        </button>
        ${t&&t!==e.page?r`<button class="link" @click=${()=>this._go(t)}>
              ${this._t("my_page")} (${t})
            </button>`:r`<span></span>`}
        <button
          class="icon"
          title=${this._t("next")}
          ?disabled=${e.page>=e.page_count||this._busy}
          @click=${()=>this._go(e.page+1)}
        >
          ‹
        </button>
      </div>
    `}_renderActions(e){let t=e.learner;if(!t)return r`<div class="hint">${this._t("no_learner")}</div>`;let a=t.khatm;if(!a)return o;let s;a.finished?s=this._t("khatm_done"):a.done_today?s=`\u2713 ${this._t("portion_done")}`:a.unit==="hizb"?s=this._hizbPortion(a):a.portion_from_page===a.portion_to_page?s=this._t("portion_one",{from:a.portion_from_page??""}):s=this._t("portion",{from:a.portion_from_page??"",to:a.portion_to_page??""});let l=e.page<=a.position,u=l&&!a.done_today&&e.page===a.next_page;return r`
      <div class="actions">
        <div class="status">
          ${A(this._config)==="full"?r`<span>${t.name}</span>`:o}
          <span>${s}</span>
          <span class="pct">${a.progress.toFixed(1)} %</span>
        </div>
        ${u?r`<button
              class="primary"
              ?disabled=${this._busy}
              @click=${()=>this._go(e.page+1)}
            >
              ${this._t("hizb_continue",{hizb:Object.values(e.hizb_starts)[0]??""})}
            </button>`:l?r`<div class="read">✓ ${this._t("already_read")}</div>`:r`<button
                class="primary"
                ?disabled=${this._busy}
                @click=${()=>this._markRead()}
              >
                ${e.page>a.position+1?this._t("mark_read_to",{page:e.page}):this._t("mark_read")}
              </button>`}
      </div>
    `}_hizbPortion(e){let[t,a]=[e.portion_from_unit??"",e.portion_to_unit??""];return this._t(e.portion_from_verse?"portion_hizb":"portion_hizb_rest",{units:t===a?t:`${t}\u2013${a}`,start:e.portion_from_verse??"",from:e.portion_from_page??"",end:e.portion_to_verse??"",to:e.portion_to_page??""})}_renderHizbStart(e,t){let a=e.hizb_starts[`${t.surah}:${t.ayah}`];return!a||e.learner?.khatm?.unit!=="hizb"?o:r`<span class="hizb" lang=${this._lang} dir="auto"
      >${this._t("hizb")} ${a}</span
    > `}_renderRecorder(e){let t=e.learner;return this._config?.recording===!1||!t?o:r`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"khatm"}
        .subentryId=${this._config?.learner}
        .passageKey=${`quran:page:${e.page}`}
        .learnerName=${t.name}
      ></halaqa-recorder>
    </div>`}_legendEntries(e){let t=new Map;for(let[a,s]of Object.entries(e.theme.colors)){if(!s)continue;let l=t.get(s)??[],u=this._ruleName(a);l.includes(u)||l.push(u),t.set(s,l)}return[...t.entries()]}_renderLegend(e){let t=this._legendEntries(e),a=e.theme;return r`
      <details class="legend" ?open=${this._showLegend}>
        <summary>${this._t("legend")}</summary>
        ${t.length?r`<ul style=${a.background?`background:${a.background}`:""}>
              ${t.map(([s,l])=>r`<li>
                  <span class="swatch" style="background:${s}"></span>
                  <span
                    class="label"
                    style=${a.text_color?`color:${a.text_color}`:""}
                    title=${a.legend[s]??""}
                    >${l.join(this._lang==="ar"?"\u060C ":", ")}</span
                  >
                </li>`)}
            </ul>`:r`<div class="hint">${this._t("no_rule")}</div>`}
      </details>
    `}_renderFooter(e){return r`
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
        ${e.translation?.info?r`<p>
              ${this._t("translation_credit",{title:e.translation.info.title,version:e.translation.info.version??"?",source:e.translation.info.source})}
              <a href=${e.translation.info.source_url} target="_blank" rel="noreferrer"
                >${e.translation.info.source}</a
              >
            </p>`:o}
        ${e.tafsir?r`<p>
                ${this._t("tafsir_credit",{title:e.tafsir.info.title,author:e.tafsir.info.author,source:e.tafsir.info.source,licence:e.tafsir.info.licence})}
                <a href=${e.tafsir.info.source_url} target="_blank" rel="noreferrer"
                  >${e.tafsir.info.source}</a
                >
              </p>
              <p>${this._t("tafsir_translation_credit")}</p>`:o}
        <p class="warn">${this._t("generated")}</p>
      </details>
    `}};E.styles=k`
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
    .validation {
      padding: 0 16px;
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
      font-family: "${q(At)}", "Amiri Quran", "Amiri", serif;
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
    .tafsir {
      margin: 6px 0 0;
      padding: 4px 8px;
      border-inline-start: 3px solid var(--primary-color, #3b7a57);
      background: rgba(127, 127, 127, 0.06);
      border-radius: 4px;
      font-size: 0.9em;
    }
    .tafsir summary {
      cursor: pointer;
      opacity: 0.8;
    }
    .tafsir .badge {
      font-size: 0.8em;
      padding: 0 6px;
      border-radius: 8px;
      background: rgba(255, 152, 0, 0.2);
    }
    .tafsir-text {
      margin: 4px 0;
      line-height: 1.6;
      white-space: pre-line;
    }
    .tafsir-text[dir="rtl"] {
      font-size: 1.1em;
      line-height: 1.9;
    }
    .machine {
      margin: 4px 0 0;
      font-size: 0.85em;
      font-style: italic;
      opacity: 0.75;
    }
    .tr-notice {
      font-size: 0.9em;
      padding: 6px 0;
      opacity: 0.8;
    }
    .hizb {
      display: inline-block;
      font-family: var(--ha-font-family-body, sans-serif);
      font-size: 12px;
      line-height: 1.6;
      vertical-align: middle;
      padding: 0 8px;
      border: 1px solid currentColor;
      border-radius: 10px;
      opacity: 0.75;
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
    .rec {
      padding: 4px 16px 8px;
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
  `,d([m({attribute:!1})],E.prototype,"hass",2),d([h()],E.prototype,"_config",2),d([h()],E.prototype,"_data",2),d([h()],E.prototype,"_error",2),d([h()],E.prototype,"_busy",2),d([h()],E.prototype,"_showLegend",2),d([h()],E.prototype,"_translations",2),d([h()],E.prototype,"_index",2),E=d([v("halaqa-khatm-card")],E);customElements.define("halaqa-card",class extends E{});window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-khatm-card")||window.customCards.push({type:"halaqa-khatm-card",name:"Halaqa Khatm",get description(){let n=document.querySelector("home-assistant")?.hass;return y(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Ue={en:{listen:"Listen",stop:"Stop",listen_browser:"Listen here",audio_error:"The audio could not be played in this browser.",audio_credit:"Audio: EveryAyah.com, verse by verse.",media_player:"Speaker for \xAB Listen \xBB (default: the hifz speaker)",description:"Memorize the Quran: today's new passages and spaced reviews.",today:"Today",new:"New",review:"Review",overdue:"{days} d late",stage_learning:"learning",stage_young:"consolidating",stage_mature:"well known",verses:"verses {from}\u2013{to}",whole:"whole surah",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite from memory, starting with:",memorized:"Memorized",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hifz is done",next_review:"Next review: {date}",plan_finished:"The whole Quran is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{surahs} surahs \xB7 {pct} % of the Quran",reviewed:"{count} recited today",no_learner:"You do not follow the hifz yet: add a \xAB Hifz \xBB device in the integration settings.",not_loaded:"Halaqa is not set up.",error:"Could not load the hifz.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",browse:"Read a surah",back_today:"Back to today's work",close:"Close"},fr:{listen:"\xC9couter",stop:"Arr\xEAter",listen_browser:"\xC9couter ici",audio_error:"L'audio n'a pas pu \xEAtre lu dans ce navigateur.",audio_credit:"Audio : EveryAyah.com, verset par verset.",media_player:"Enceinte pour \xAB \xC9couter \xBB (par d\xE9faut : celle du hifz)",description:"M\xE9moriser le Coran : les nouveaux passages du jour et les r\xE9visions espac\xE9es.",today:"Aujourd'hui",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",stage_learning:"en apprentissage",stage_young:"en consolidation",stage_mature:"bien ancr\xE9",verses:"versets {from} \xE0 {to}",whole:"sourate enti\xE8re",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez de m\xE9moire, en commen\xE7ant par :",memorized:"M\xE9moris\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Hifz du jour termin\xE9",next_review:"Prochaine r\xE9vision : {date}",plan_finished:"Tout le Coran est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{surahs} sourates \xB7 {pct} % du Coran",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",no_learner:"Vous ne suivez pas encore le hifz : ajoutez un \xE9quipement \xAB Hifz \xBB dans les param\xE8tres de l'int\xE9gration.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le hifz.",sources:"Sources",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",browse:"Lire une sourate",back_today:"Revenir au programme du jour",close:"Fermer"},id:{listen:"Dengarkan",stop:"Hentikan",listen_browser:"Dengarkan di sini",audio_error:"Audio tidak dapat diputar di peramban ini.",audio_credit:"Audio: EveryAyah.com, per ayat.",media_player:"Speaker untuk \xAB Dengarkan \xBB (bawaan: speaker hifz)",description:"Menghafal Al-Qur'an: bagian baru hari ini dan murajaah berjarak.",today:"Hari ini",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",stage_learning:"sedang dihafal",stage_young:"sedang dikuatkan",stage_mature:"sudah kuat",verses:"ayat {from}\u2013{to}",whole:"satu surah",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Baca dari hafalan, dimulai dengan:",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hifz hari ini selesai",next_review:"Murajaah berikutnya: {date}",plan_finished:"Seluruh Al-Qur'an ada dalam murajaah Anda. Masya Allah!",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an",reviewed:"{count} disetor hari ini",no_learner:"Anda belum mengikuti hifz: tambahkan perangkat \xAB Hifz \xBB di pengaturan integrasi.",not_loaded:"Halaqa belum diatur.",error:"Gagal memuat hifz.",sources:"Sumber",learner:"Santri (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (baca dari hafalan)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",browse:"Baca surah",back_today:"Kembali ke program hari ini",close:"Tutup"},ar:{listen:"\u0627\u0633\u062A\u0645\u0627\u0639",stop:"\u0625\u064A\u0642\u0627\u0641",listen_browser:"\u0627\u0633\u062A\u0645\u0627\u0639 \u0647\u0646\u0627",audio_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u0648\u062A \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D.",audio_credit:"\u0627\u0644\u0635\u0648\u062A: EveryAyah.com\u060C \u0622\u064A\u0629 \u0628\u0622\u064A\u0629.",media_player:"\u0645\u0643\u0628\u0651\u0631 \u0627\u0644\u0635\u0648\u062A \u0644\u0632\u0631 \xAB \u0627\u0633\u062A\u0645\u0627\u0639 \xBB (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0645\u0643\u0628\u0651\u0631 \u0635\u0648\u062A \u0627\u0644\u062D\u0641\u0638)",description:"\u062D\u0641\u0638 \u0627\u0644\u0642\u0631\u0622\u0646: \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u062A\u0628\u0627\u0639\u062F\u0629.",today:"\u0627\u0644\u064A\u0648\u0645",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",stage_learning:"\u0642\u064A\u062F \u0627\u0644\u062D\u0641\u0638",stage_young:"\u0642\u064A\u062F \u0627\u0644\u062A\u062B\u0628\u064A\u062A",stage_mature:"\u0645\u062A\u0642\u0646",verses:"\u0627\u0644\u0622\u064A\u0627\u062A {from}\u2013{to}",whole:"\u0627\u0644\u0633\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0651\u0639 \u0645\u0646 \u062D\u0641\u0638\u0643\u060C \u0628\u062F\u0621\u064B\u0627 \u0628\u0640:",memorized:"\u062D\u064F\u0641\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u0651\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u064F\u0646\u062C\u0632 \u062D\u0641\u0638 \u0627\u0644\u064A\u0648\u0645",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",plan_finished:"\u0627\u0644\u0642\u0631\u0622\u0646 \u0643\u0644\u0647 \u0641\u064A \u0645\u0631\u0627\u062C\u0639\u062A\u0643. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u062D\u0641\u0638 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u0641\u0638 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0641\u0638.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0633\u0645\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",browse:"\u0642\u0631\u0627\u0621\u0629 \u0633\u0648\u0631\u0629",back_today:"\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u064A\u0648\u0645",close:"\u0625\u063A\u0644\u0627\u0642"}};function ua(n){let i=(n||"en").split("-")[0];return i in Ue?i:"en"}function pe(n,i,e={}){let t=Ue[ua(n)][i]??Ue.en[i];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var He={en:{quiz_intro_read:"Questions on the episodes you have read, more often on those you missed.",quiz_empty_read:"Nothing to ask yet: read a first episode and mark it as read, then come back.",q_story:"What does the story say?",quiz_missed_read:"To read again:",quiz_open:"Quiz: test what I know",quiz_title:"Quiz",quiz_intro:"Questions on what you have already learned, the weakest points first. The quiz does not change the dates of your reviews.",quiz_count:"{n} questions",quiz_last:"Last quiz, {date}: {points} / {total}",quiz_empty:"Nothing to ask yet: learn a first passage, hadith or section, then come back.",quiz_downloading:"The hadiths are being downloaded, try again in a minute.",quiz_error:"The quiz could not be loaded.",quiz_save_error:"The result could not be saved.",quiz_position:"Question {n} of {total}",q_next_verse:"Which verse comes next?",q_missing_word:"Which word is missing?",q_which_surah:"Which surah is this verse from?",q_hadith_next:"How does this hadith go on?",q_hadith_title:"Which hadith is this?",q_count:"How many are there?",q_list:"Name the {n}, from memory:",q_recall:"Recite from memory:",ctx_verse:"{name}, verse {ayah}",ctx_hadith:"Hadith {n}",quiz_show:"Show the answer",quiz_tick:"Tick the ones you had named:",quiz_right:"Right",quiz_wrong:"Not this one",quiz_full:"Full text",quiz_next:"Next",quiz_finish:"See the result",quiz_quit:"Stop the quiz",quiz_close:"Close",quiz_result:"{points} / {total}",quiz_all_good:"Everything is known. M\u0101 sh\u0101' All\u0101h!",quiz_missed:"To revise again:",quiz_revise:"Revise them today",quiz_revised:"Added to today's reviews.",quiz_again:"Another quiz",quiz_good:"Known well",quiz_hesitant:"Hesitant",quiz_forgotten:"Forgotten",quiz_draft:"Draft text, not yet checked by a teacher: if in doubt, ask before learning the answer.",quiz_reviewed:"Text reviewed, not yet validated by a teacher.",quiz_option:"Quiz (test what is already learned)"},fr:{quiz_intro_read:"Des questions sur les \xE9pisodes que vous avez lus, en donnant plus de chances \xE0 ceux que vous avez manqu\xE9s.",quiz_empty_read:"Rien \xE0 demander pour l'instant : lisez un premier \xE9pisode, marquez-le comme lu, puis revenez.",q_story:"Que dit le r\xE9cit ?",quiz_missed_read:"\xC0 relire :",quiz_open:"Quiz : tester ce que je sais",quiz_title:"Quiz",quiz_intro:"Des questions sur ce que vous avez d\xE9j\xE0 appris, en commen\xE7ant par vos points faibles. Le quiz ne change pas les dates de vos r\xE9visions.",quiz_count:"{n} questions",quiz_last:"Dernier quiz, {date} : {points} / {total}",quiz_empty:"Rien \xE0 demander pour l'instant : apprenez un premier passage, hadith ou fasl, puis revenez.",quiz_downloading:"Les hadiths sont en cours de t\xE9l\xE9chargement, r\xE9essayez dans une minute.",quiz_error:"Le quiz n'a pas pu \xEAtre charg\xE9.",quiz_save_error:"Le r\xE9sultat n'a pas pu \xEAtre enregistr\xE9.",quiz_position:"Question {n} sur {total}",q_next_verse:"Quel verset vient ensuite ?",q_missing_word:"Quel mot manque ?",q_which_surah:"De quelle sourate est ce verset ?",q_hadith_next:"Quelle est la suite de ce hadith ?",q_hadith_title:"Quel est ce hadith ?",q_count:"Combien y en a-t-il ?",q_list:"Citez les {n}, de m\xE9moire :",q_recall:"R\xE9citez de m\xE9moire :",ctx_verse:"{name}, verset {ayah}",ctx_hadith:"Hadith {n}",quiz_show:"Afficher la r\xE9ponse",quiz_tick:"Cochez ceux que vous aviez cit\xE9s :",quiz_right:"Juste",quiz_wrong:"Ce n'est pas \xE7a",quiz_full:"Texte complet",quiz_next:"Suivant",quiz_finish:"Voir le r\xE9sultat",quiz_quit:"Quitter le quiz",quiz_close:"Fermer",quiz_result:"{points} / {total}",quiz_all_good:"Tout est su. M\u0101 sh\u0101' All\u0101h !",quiz_missed:"\xC0 revoir :",quiz_revise:"Les r\xE9viser aujourd'hui",quiz_revised:"Ajout\xE9 aux r\xE9visions du jour.",quiz_again:"Refaire un quiz",quiz_good:"Bien su",quiz_hesitant:"H\xE9sitant",quiz_forgotten:"Oubli\xE9",quiz_draft:"Texte en brouillon, pas encore v\xE9rifi\xE9 par un enseignant : en cas de doute, demandez avant de retenir la r\xE9ponse.",quiz_reviewed:"Texte relu, pas encore valid\xE9 par un enseignant.",quiz_option:"Quiz (tester ce qui est d\xE9j\xE0 appris)"},id:{quiz_intro_read:"Pertanyaan tentang episode yang sudah Anda baca, terutama yang pernah salah dijawab.",quiz_empty_read:"Belum ada yang bisa ditanyakan: baca satu episode, tandai sudah dibaca, lalu kembali.",q_story:"Apa yang dikatakan kisah itu?",quiz_missed_read:"Untuk dibaca lagi:",quiz_open:"Kuis: menguji hafalan dan ilmu saya",quiz_title:"Kuis",quiz_intro:"Pertanyaan tentang apa yang sudah dipelajari, mulai dari yang paling lemah. Kuis tidak mengubah jadwal murajaah.",quiz_count:"{n} pertanyaan",quiz_last:"Kuis terakhir, {date}: {points} / {total}",quiz_empty:"Belum ada yang bisa ditanyakan: pelajari dulu satu bagian, hadits atau pasal, lalu kembali.",quiz_downloading:"Hadits sedang diunduh, coba lagi sebentar.",quiz_error:"Kuis tidak dapat dimuat.",quiz_save_error:"Hasil tidak dapat disimpan.",quiz_position:"Pertanyaan {n} dari {total}",q_next_verse:"Ayat apa yang berikutnya?",q_missing_word:"Kata apa yang hilang?",q_which_surah:"Ayat ini dari surah apa?",q_hadith_next:"Bagaimana kelanjutan hadits ini?",q_hadith_title:"Hadits apakah ini?",q_count:"Ada berapa?",q_list:"Sebutkan {n} hal ini di luar kepala:",q_recall:"Bacakan di luar kepala:",ctx_verse:"{name}, ayat {ayah}",ctx_hadith:"Hadits {n}",quiz_show:"Tampilkan jawaban",quiz_tick:"Centang yang tadi Anda sebutkan:",quiz_right:"Benar",quiz_wrong:"Belum tepat",quiz_full:"Teks lengkap",quiz_next:"Lanjut",quiz_finish:"Lihat hasil",quiz_quit:"Hentikan kuis",quiz_close:"Tutup",quiz_result:"{points} / {total}",quiz_all_good:"Semuanya dikuasai. Masya Allah!",quiz_missed:"Perlu diulang:",quiz_revise:"Murajaah hari ini",quiz_revised:"Ditambahkan ke murajaah hari ini.",quiz_again:"Kuis lagi",quiz_good:"Hafal",quiz_hesitant:"Ragu-ragu",quiz_forgotten:"Lupa",quiz_draft:"Teks masih draf, belum diperiksa guru: jika ragu, tanyakan dulu sebelum menghafal jawabannya.",quiz_reviewed:"Teks sudah ditinjau, belum disahkan guru.",quiz_option:"Kuis (menguji yang sudah dipelajari)"},ar:{quiz_intro_read:"\u0623\u0633\u0626\u0644\u0629 \u0639\u0646 \u0627\u0644\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u062A\u064A \u0642\u0631\u0623\u062A\u0647\u0627\u060C \u0645\u0639 \u062A\u0642\u062F\u064A\u0645 \u0645\u0627 \u0623\u062E\u0637\u0623\u062A \u0641\u064A\u0647.",quiz_empty_read:"\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0627 \u064A\u064F\u0633\u0623\u0644 \u0639\u0646\u0647 \u0628\u0639\u062F: \u0627\u0642\u0631\u0623 \u062D\u0644\u0642\u0629 \u0623\u0648\u0644\u0649 \u0648\u0639\u0644\u0651\u0645\u0647\u0627 \u0643\u0645\u0642\u0631\u0648\u0621\u0629 \u062B\u0645 \u0639\u062F.",q_story:"\u0645\u0627\u0630\u0627 \u062A\u0642\u0648\u0644 \u0627\u0644\u0642\u0635\u0629\u061F",quiz_missed_read:"\u0644\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0642\u0631\u0627\u0621\u0629:",quiz_open:"\u0627\u062E\u062A\u0628\u0627\u0631: \u0645\u0627\u0630\u0627 \u0623\u062D\u0641\u0638\u061F",quiz_title:"\u0627\u062E\u062A\u0628\u0627\u0631",quiz_intro:"\u0623\u0633\u0626\u0644\u0629 \u0639\u0645\u0627 \u062A\u0639\u0644\u0645\u062A\u0647 \u0645\u0646 \u0642\u0628\u0644\u060C \u062A\u0628\u062F\u0623 \u0628\u0627\u0644\u0623\u0636\u0639\u0641. \u0644\u0627 \u064A\u063A\u064A\u0631 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631 \u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",quiz_count:"{n} \u0623\u0633\u0626\u0644\u0629",quiz_last:"\u0622\u062E\u0631 \u0627\u062E\u062A\u0628\u0627\u0631\u060C {date}: {points} / {total}",quiz_empty:"\u0644\u0627 \u0633\u0624\u0627\u0644 \u0627\u0644\u0622\u0646: \u062A\u0639\u0644\u0645 \u0623\u0648\u0644 \u0645\u0642\u0637\u0639 \u0623\u0648 \u062D\u062F\u064A\u062B \u0623\u0648 \u0641\u0635\u0644 \u062B\u0645 \u0639\u062F.",quiz_downloading:"\u064A\u062C\u0631\u064A \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B\u060C \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0628\u0639\u062F \u062F\u0642\u064A\u0642\u0629.",quiz_error:"\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631.",quiz_save_error:"\u062A\u0639\u0630\u0631 \u062D\u0641\u0638 \u0627\u0644\u0646\u062A\u064A\u062C\u0629.",quiz_position:"\u0627\u0644\u0633\u0624\u0627\u0644 {n} \u0645\u0646 {total}",q_next_verse:"\u0645\u0627 \u0627\u0644\u0622\u064A\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629\u061F",q_missing_word:"\u0645\u0627 \u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u0646\u0627\u0642\u0635\u0629\u061F",q_which_surah:"\u0645\u0646 \u0623\u064A \u0633\u0648\u0631\u0629 \u0647\u0630\u0647 \u0627\u0644\u0622\u064A\u0629\u061F",q_hadith_next:"\u0645\u0627 \u062A\u062A\u0645\u0629 \u0647\u0630\u0627 \u0627\u0644\u062D\u062F\u064A\u062B\u061F",q_hadith_title:"\u0645\u0627 \u0647\u0630\u0627 \u0627\u0644\u062D\u062F\u064A\u062B\u061F",q_count:"\u0643\u0645 \u0639\u062F\u062F\u0647\u0627\u061F",q_list:"\u0627\u0630\u0643\u0631 \u0627\u0644\u0639\u0646\u0627\u0635\u0631 \u0645\u0646 \u062D\u0641\u0638\u0643\u060C \u0648\u0639\u062F\u062F\u0647\u0627 {n}:",q_recall:"\u0627\u0642\u0631\u0623 \u0645\u0646 \u062D\u0641\u0638\u0643:",ctx_verse:"{name}\u060C \u0627\u0644\u0622\u064A\u0629 {ayah}",ctx_hadith:"\u0627\u0644\u062D\u062F\u064A\u062B {n}",quiz_show:"\u0623\u0638\u0647\u0631 \u0627\u0644\u062C\u0648\u0627\u0628",quiz_tick:"\u0636\u0639 \u0639\u0644\u0627\u0645\u0629 \u0639\u0644\u0649 \u0645\u0627 \u0630\u0643\u0631\u062A\u0647:",quiz_right:"\u0635\u062D\u064A\u062D",quiz_wrong:"\u0644\u064A\u0633 \u0647\u0630\u0627",quiz_full:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0643\u0627\u0645\u0644",quiz_next:"\u0627\u0644\u062A\u0627\u0644\u064A",quiz_finish:"\u0627\u0644\u0646\u062A\u064A\u062C\u0629",quiz_quit:"\u0625\u0646\u0647\u0627\u0621 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631",quiz_close:"\u0625\u063A\u0644\u0627\u0642",quiz_result:"{points} / {total}",quiz_all_good:"\u0643\u0644 \u0634\u064A\u0621 \u0645\u062D\u0641\u0648\u0638. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",quiz_missed:"\u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629:",quiz_revise:"\u0631\u0627\u062C\u0639\u0647\u0627 \u0627\u0644\u064A\u0648\u0645",quiz_revised:"\u0623\u0636\u064A\u0641\u062A \u0625\u0644\u0649 \u0645\u0631\u0627\u062C\u0639\u0627\u062A \u0627\u0644\u064A\u0648\u0645.",quiz_again:"\u0627\u062E\u062A\u0628\u0627\u0631 \u0622\u062E\u0631",quiz_good:"\u0645\u062A\u0642\u0646",quiz_hesitant:"\u0645\u062A\u0631\u062F\u062F",quiz_forgotten:"\u0646\u0633\u064A\u062A\u0647",quiz_draft:"\u0646\u0635 \u0645\u0633\u0648\u062F\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647 \u0645\u0639\u0644\u0645 \u0628\u0639\u062F: \u0625\u0646 \u0634\u0643\u0643\u062A \u0641\u0627\u0633\u0623\u0644 \u0642\u0628\u0644 \u0623\u0646 \u062A\u062D\u0641\u0638 \u0627\u0644\u062C\u0648\u0627\u0628.",quiz_reviewed:"\u0646\u0635 \u0645\u0631\u0627\u062C\u064E\u0639 \u0644\u0645 \u064A\u0639\u062A\u0645\u062F\u0647 \u0645\u0639\u0644\u0645 \u0628\u0639\u062F.",quiz_option:"\u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631 (\u0641\u064A\u0645\u0627 \u0633\u0628\u0642 \u062A\u0639\u0644\u0645\u0647)"}};function ha(n){let i=(n||"en").split("-")[0];return i in He?i:"en"}function K(n,i,e={}){let t=He[ha(n)][i]??He.en[i];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var ca="Halaqa Amiri Quran",pa=[5,10,20],Tt=["validated","source"],_a=["which_surah","hadith_title","story"],w=class extends b{constructor(){super(...arguments);this.module="hifz";this.fontSize=24;this._open=!1;this._busy=!1;this._questions=[];this._index=0;this._ticked=new Set;this._revised=!1;this._answers=[]}get _lang(){return this.hass?.locale?.language??this.hass?.language}get _isStory(){return this.module==="anbiya"||this.module==="sira"}_t(e,t){return K(this._lang,e,t)}_number(e){return e.toLocaleString(this._lang,{maximumFractionDigits:1})}updated(e){e.has("subentryId")&&e.get("subentryId")!==void 0&&this._close()}_call(e,t={}){let a={type:`halaqa/quiz/${e}`,module:this.module,...t};return this.subentryId&&(a.subentry_id=this.subentryId),this.hass.callWS(a)}_toggle(e){this._open=e,this.dispatchEvent(new CustomEvent("quiz-open",{detail:e}))}_reset(){this._questions=[],this._answers=[],this._index=0,this._given=void 0,this._ticked=new Set,this._result=void 0,this._revised=!1,this._message=void 0}async _openPanel(){this._reset(),this._toggle(!0);try{let e=await this._call("history");this._last=e.history[0]}catch{this._message="quiz_error"}}_close(){this._reset(),this._open&&this._toggle(!1)}async _start(e){this._reset(),this._busy=!0;try{let t={count:e};this.language&&this.module!=="hifz"&&(t.language=this.language);let a=await this._call("start",t);this._questions=a.questions,a.state==="empty"?this._message=this._isStory?"quiz_empty_read":"quiz_empty":a.state==="downloading"?this._message="quiz_downloading":a.state!=="ready"&&(this._message="quiz_error")}catch{this._message="quiz_error"}finally{this._busy=!1}}async _answer(e){if(this._answers.push({key:this._questions[this._index].key,points:e}),this._given=void 0,this._ticked=new Set,this._index+1<this._questions.length){this._index+=1;return}await this._finish()}async _finish(){this._busy=!0;try{this._result=await this._call("finish",{answers:this._answers}),this._last=this._result.history[0]}catch{this._message="quiz_save_error",this._questions=[]}finally{this._busy=!1}}async _revise(){if(this._result){this._busy=!0;try{await this._call("revise",{keys:this._result.missed}),this._revised=!0}catch{this._message="quiz_save_error"}finally{this._busy=!1}}}_tick(e){let t=new Set(this._ticked);t.delete(e)||t.add(e),this._ticked=t}render(){if(!this.hass)return o;if(!this._open)return r`<button class="link" @click=${()=>this._openPanel()}>
        🎯 ${this._t("quiz_open")}
      </button>`;let e=this._questions[this._index];return r`<section aria-label=${this._t("quiz_title")}>
      ${this._result?this._renderResult(this._result):e?this._renderQuestion(e):this._renderIntro()}
      ${this._message?r`<div class="sub" role="status">${this._t(this._message)}</div>`:o}
      <button class="link" @click=${()=>this._close()}>
        ${this._t(e&&!this._result?"quiz_quit":"quiz_close")}
      </button>
    </section>`}_renderCounts(){return r`<div class="row">
      ${pa.map(e=>r`<button ?disabled=${this._busy} @click=${()=>this._start(e)}>
          ${this._t("quiz_count",{n:e})}
        </button>`)}
    </div>`}_renderIntro(){let e=this._last;return r`<div class="title">${this._t("quiz_title")}</div>
      <div class="sub">${this._t(this._isStory?"quiz_intro_read":"quiz_intro")}</div>
      ${e?r`<div class="sub">
            ${this._t("quiz_last",{date:new Date(e.date+"T00:00:00").toLocaleDateString(this._lang,{day:"numeric",month:"long"}),points:this._number(e.points),total:e.questions})}
          </div>`:o}
      ${this._renderCounts()}`}_text(e,t,a=""){let s=t==="ar";return r`<p
      class="${s?"ar":""} ${a}"
      style=${s?`font-size:${this.fontSize}px`:o}
      lang=${t||o}
      dir=${s?"rtl":"auto"}
    >${e}</p>`}_context(e){let t=e.context;return t.name?this._t("ctx_verse",{name:`\u2068${t.name}\u2069`,ayah:t.ayah??""}):t.number?this._t("ctx_hadith",{n:t.number}):t.title&&t.title!==e.prompt?t.title:""}_renderQuestion(e){let a=this._given!==void 0||!_a.includes(e.kind)?this._context(e):"";return r`
      <div class="sub">
        ${this._t("quiz_position",{n:this._index+1,total:this._questions.length})}
      </div>
      <div class="title">
        ${this._t(`q_${e.kind}`,{n:e.items.length})}
      </div>
      ${a?r`<div class="sub"><bdi>${a}</bdi></div>`:o}
      ${Tt.includes(e.validation)?o:r`<div class="warn">
            ⚠ ${this._t(e.validation==="reviewed"?"quiz_reviewed":"quiz_draft")}
          </div>`}
      ${this._text(e.prompt,e.prompt_lang,"prompt")}
      ${e.shape==="choice"?this._renderChoice(e):this._renderFromMemory(e)}
    `}_nextLabel(){let e=this._index+1===this._questions.length;return this._t(e?"quiz_finish":"quiz_next")}_renderFull(e){return e.text?e.kind==="next_verse"?this._text(e.text,e.text_lang):r`<details>
      <summary>${this._t("quiz_full")}</summary>
      ${this._text(e.text,e.text_lang,"pre")}
    </details>`:o}_renderChoice(e){let t=this._given,a=t===e.answer;return r`
      <div class="options">
        ${e.options.map((s,l)=>{let u=t===void 0?"":l===e.answer?"right":l===t?"wrong":"";return r`<button
            class="option ${u}"
            ?disabled=${t!==void 0}
            @click=${()=>this._given=l}
          >
            ${u?r`<span>${u==="right"?"\u2713":"\u2717"}</span>`:o}
            ${this._text(s,e.options_lang)}
          </button>`})}
      </div>
      ${t===void 0?o:r`<div class="verdict ${a?"right":"wrong"}" role="status">
              ${this._t(a?"quiz_right":"quiz_wrong")}
            </div>
            ${this._renderFull(e)}
            <button class="main" ?disabled=${this._busy} @click=${()=>this._answer(a?1:0)}>
              ${this._nextLabel()}
            </button>`}
    `}_renderFromMemory(e){if(this._given===void 0)return r`<button class="main" @click=${()=>this._given=-1}>
        ${this._t("quiz_show")}
      </button>`;if(e.shape==="list"){let a=e.prompt_lang==="ar";return r`
        <div class="sub">${this._t("quiz_tick")}</div>
        <div class="options" dir=${a?"rtl":"ltr"}>
          ${e.items.map((s,l)=>r`<label class="option">
              <input
                type="checkbox"
                .checked=${this._ticked.has(l)}
                @change=${()=>this._tick(l)}
              />
              ${this._text(s,e.prompt_lang)}
            </label>`)}
        </div>
        ${this._renderFull(e)}
        <button
          class="main"
          ?disabled=${this._busy}
          @click=${()=>this._answer(this._ticked.size/e.items.length)}
        >
          ${this._ticked.size} / ${e.items.length} · ${this._nextLabel()}
        </button>
      `}let t=[["quiz_good","good",1],["quiz_hesitant","hesitant",.5],["quiz_forgotten","forgotten",0]];return r`${this._text(e.text,e.text_lang,"pre")}
      <div class="row grades">
        ${t.map(([a,s,l])=>r`<button
            class="g ${s}"
            ?disabled=${this._busy}
            @click=${()=>this._answer(l)}
          >
            ${this._t(a)}
          </button>`)}
      </div>`}_renderResult(e){let t=this._questions.some(a=>!Tt.includes(a.validation));return r`
      <div class="score">
        ${this._t("quiz_result",{points:this._number(e.points),total:e.questions})}
      </div>
      ${t?r`<div class="warn">⚠ ${this._t("quiz_draft")}</div>`:o}
      ${e.missed.length?r`<div>
              <div class="title">${this._t(this._isStory?"quiz_missed_read":"quiz_missed")}</div>
              <ul>
                ${e.missed.map(a=>r`<li><bdi>${this.itemName?.(a)??a}</bdi></li>`)}
              </ul>
            </div>
            ${this._isStory?o:this._revised?r`<div class="sub" role="status">✓ ${this._t("quiz_revised")}</div>`:r`<button class="main" ?disabled=${this._busy} @click=${()=>this._revise()}>
                  ${this._t("quiz_revise")}
                </button>`}`:r`<div class="verdict right">${this._t("quiz_all_good")}</div>`}
      <div class="sub">${this._t("quiz_again")}</div>
      ${this._renderCounts()}
    `}};w.styles=k`
    :host {
      display: block;
    }
    section {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .title {
      font-weight: 500;
    }
    .sub {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .warn {
      font-size: 0.85em;
      color: var(--warning-color, #b26a00);
    }
    p {
      margin: 0;
      line-height: 1.6;
    }
    .pre {
      white-space: pre-line;
    }
    .ar {
      font-family: "${q(ca)}", "Amiri Quran", "Amiri", serif;
      line-height: 2;
      text-align: right;
    }
    .prompt {
      padding: 4px 0;
    }
    button {
      font: inherit;
      cursor: pointer;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
      padding: 6px 14px;
      min-height: 40px;
    }
    button:disabled {
      cursor: default;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .link {
      border: none;
      color: var(--primary-color, #03a9f4);
      align-self: center;
    }
    :host > .link {
      display: block;
      margin: 0 auto;
    }
    .main {
      background: var(--primary-color, #03a9f4);
      border-color: transparent;
      color: var(--text-primary-color, #fff);
      align-self: center;
      min-width: 50%;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .row button {
      flex: 1;
      white-space: nowrap;
    }
    .options {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .option {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      box-sizing: border-box;
      padding: 6px 12px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 10px;
      text-align: start;
      cursor: pointer;
    }
    .option p {
      flex: 1;
    }
    .option input {
      width: 20px;
      height: 20px;
      flex: none;
    }
    .option.right {
      border: 2px solid var(--success-color, #43a047);
    }
    .option.wrong {
      border: 2px solid var(--error-color, #db4437);
    }
    .option.right span,
    .verdict.right {
      color: var(--success-color, #43a047);
    }
    .option.wrong span,
    .verdict.wrong {
      color: var(--error-color, #db4437);
    }
    .verdict {
      font-weight: 500;
      text-align: center;
    }
    .score {
      font-size: 2em;
      text-align: center;
    }
    .g {
      color: #fff;
      border: none;
      font-weight: 500;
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
    ul {
      margin: 4px 0;
      padding-inline-start: 24px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 4px 0;
    }
  `,d([m({attribute:!1})],w.prototype,"hass",2),d([m()],w.prototype,"module",2),d([m()],w.prototype,"subentryId",2),d([m()],w.prototype,"language",2),d([m({type:Number})],w.prototype,"fontSize",2),d([m({attribute:!1})],w.prototype,"itemName",2),d([h()],w.prototype,"_open",2),d([h()],w.prototype,"_busy",2),d([h()],w.prototype,"_message",2),d([h()],w.prototype,"_last",2),d([h()],w.prototype,"_questions",2),d([h()],w.prototype,"_index",2),d([h()],w.prototype,"_given",2),d([h()],w.prototype,"_ticked",2),d([h()],w.prototype,"_result",2),d([h()],w.prototype,"_revised",2),w=d([v("halaqa-quiz")],w);var Be="Halaqa Amiri Quran",De=28,ga=["quran_com","nuraniyah","indonesia"],ma=3;function fa(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),i=document.createElement("style");i.id="halaqa-font",i.textContent=`@font-face{font-family:"${Be}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(i)}var z=class extends b{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._quizOpen=!1;this._audioError=!1;this._queue=[];this._request=0;this._surahLabel=e=>{let t=this._status?.surahs[String(e)];return t?(this._lang??"").startsWith("ar")?t.name_ar:t.name:String(e)};this._quizItemName=e=>this._passageLabel(e)||void 0}static getConfigElement(){return document.createElement("halaqa-hifz-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");N(e);let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),fa()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll),this._stopLocal()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return pe(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hifz/status"};this._config.learner&&(t.subentry_id=this._config.learner);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let s=a.learner?.due_entity_id;this._stamp=s?this.hass.states[s]?.last_updated:void 0,this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let l=this._items();!this._browse&&!l.some(u=>u.key===this._selected)&&await this._select(l[0]?.key)}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.key===e)}async _select(e){e!==this._local?.key&&this._stopLocal(),this._browse=void 0,this._selected=e,this._passage=void 0,this._hidden=!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadPassage()}async _loadPassage(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hifz/passage",key:e};this._config?.theme&&(t.theme=this._config.theme),this._config?.translation&&(t.translation=this._config.translation);try{let a=await this.hass.callWS(t);if(this._selected!==e)return;this._passage=a;let s=a.translation?.state;(s==="downloading"||s==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadPassage()},3e3))}catch{this._error="error"}}async _openPage(e){if(!this.hass||!(e>=1))return;window.clearTimeout(this._poll);let t={type:"halaqa/page",page:e},a=this._config?.theme??this._status?.learner?.tajweed_theme;a&&(t.theme=a),this._config?.translation&&(t.translation=this._config.translation),this._selected=void 0,this._passage=void 0,this._stopLocal();try{let s=await this.hass.callWS(t);this._browse=s;let l=s.translation?.state;(l==="downloading"||l==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._browse?.page===e&&this._openPage(e)},3e3))}catch{this._error="error"}}get _player(){return this._config?.media_player||this._status?.learner?.media_player||void 0}_playButtons(e){return r`${this._player?this._playing===e?r`<button class="link" @click=${()=>this._stop()}>■ ${this._t("stop")}</button>`:r`<button class="link" @click=${()=>this._listen(e)}>
            ▶ ${this._t("listen")}
          </button>`:o}
    ${this._local?.key===e?r`<button class="link" @click=${()=>this._stopLocal()}>
          ■ ${this._t("stop")} (${this._local.index+1}/${this._local.total})
        </button>`:r`<button class="link" @click=${()=>this._listenLocal(e)}>
          🎧 ${this._t("listen_browser")}
        </button>`}`}_pageKey(e){let t=new Map;for(let _ of e.verses)t.set(_.surah,[...t.get(_.surah)??[],_.ayah]);let a=this._browseSurah;(!a||!t.has(a))&&(a=[...t.entries()].sort((_,f)=>f[1].length-_[1].length)[0]?.[0]);let s=a?t.get(a):void 0;if(!a||!s?.length)return;let l=Math.min(...s),u=Math.max(...s),c=this._status?.surahs[String(a)]?.ayahs;return l===1&&u===c?`quran:surah:${a}`:`quran:range:${a}:${l}-${a}:${u}`}_passageLabel(e){let t=e.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+))$/);if(!t)return"";let a=Number(t[1]??t[2]),s=this._status?.surahs[String(a)]?.name??String(a);return t[1]?`${s} \xB7 ${this._t("whole")}`:`${s} \xB7 ${this._t("verses",{from:t[3],to:t[4]})}`}async _listen(e=this._selected){let t=this._player;if(!this.hass||!e||!t)return;let a={item:e,media_player:t},s=this._status?.learner;this._config?.learner&&s?.device_id&&(a.device_id=s.device_id);try{await this.hass.callService("halaqa","play",a),this._playing=e}catch{this._playing=void 0}}async _listenLocal(e=this._selected){if(!this.hass||!e)return;this._stopLocal();let t={type:"halaqa/hifz/playlist",key:e};this._config?.learner&&(t.subentry_id=this._config.learner);try{let a=await this.hass.callWS(t);if(!a.urls.length)return;this._queue=a.urls,this._audio=new Audio,this._audio.addEventListener("ended",()=>this._playLocal((this._local?.index??0)+1)),this._audio.addEventListener("error",()=>{this._audioError=!0,this._stopLocal()}),this._audioError=!1,this._local={key:e,index:0,total:a.urls.length},this._playLocal(0)}catch{this._audioError=!0,this._stopLocal()}}_playLocal(e){let t=this._audio;if(!(!t||!this._local)){if(e>=this._queue.length){this._stopLocal();return}this._local={...this._local,index:e},t.src=this._queue[e],t.play().catch(()=>{this._audioError=!0,this._stopLocal()})}}_stopLocal(){this._audio&&(this._audio.pause(),this._audio.removeAttribute("src"),this._audio=void 0),this._queue=[],this._local=void 0}async _stop(){let e=this._player;this._playing=void 0,this.hass&&e&&await this.hass.callService("halaqa","stop",{media_player:e})}async _grade(e){let t=this._selected;if(!this.hass||!t)return;let a={type:"halaqa/hifz/review",key:t,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,await this._load()}finally{this._busy=!1}}_recorder(e,t="free"){let a=this._status?.learner;return this._config?.recording===!1||!a?o:r`<halaqa-recorder
      .hass=${this.hass}
      .module=${"hifz"}
      .subentryId=${this._config?.learner}
      .passageKey=${e}
      .kind=${t}
      .learnerName=${a.name}
      .surahName=${this._surahLabel}
      .ustadhPhone=${a.ustadh_phone}
      .shareOriginal=${this._config?.share_original===!0}
    ></halaqa-recorder>`}_validation(e,t){return r`<halaqa-validation
      .hass=${this.hass}
      .items=${t.map(a=>({key:`tajweed:${e.id}:${a}`,language:"ar"}))}
    ></halaqa-validation>`}_surahName(e){let t=this._status?.surahs[String(e)];return t?`${t.name_ar} \xB7 ${t.name}`:String(e)}_range(e){let t=this._status?.surahs[String(e.surah)]?.ayahs;return e.from_ayah===1&&e.to_ayah===t?this._t("whole"):this._t("verses",{from:e.from_ayah,to:e.to_ayah})}render(){if(!this._config||!this.hass)return o;if(this._error)return r`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return r`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner;if(!t)return r`<ha-card><div class="message">${this._t("no_learner")}</div></ha-card>`;let a=A(this._config);return r`
      <ha-card>
        ${a==="none"?o:r`<div class="header">
          ${a==="progress"?o:r`<div class="title">
                Hifz${a==="full"?r` · ${t.name}`:o}
              </div>`}
          <div class="sub">
            ${this._t("progress",{surahs:t.memorized_surahs.length,pct:t.progress.toFixed(1)})}
            ${t.reviewed_today?r` · ${this._t("reviewed",{count:t.reviewed_today})}`:o}
          </div>
        </div>`}
        ${this._quizOpen?o:r`${t.done_today?this._renderDone(t):this._renderToday(t)}
            ${this._renderBrowse(t)}
            ${this._browse?this._renderPage(this._browse):this._renderPassage()}`}
        ${this._renderQuiz()} ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){let t=e.next_review?new Date(e.next_review+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"}):void 0;return r`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.plan_finished?r`<div>${this._t("plan_finished")}</div>`:o}
      ${t?r`<div class="sub">${this._t("next_review",{date:t})}</div>`:o}
      ${this._browse?o:this._recorder()}
    </div>`}_renderToday(e){let t=this._items();return r`
      <ul class="list">
        ${t.map(a=>{let s=e.new.some(l=>l.key===a.key);return r`<li>
            <button
              class="item ${a.key===this._selected?"selected":""}"
              @click=${()=>this._select(a.key)}
            >
              <span class="badge ${s?"new":""}"
                >${s?this._t("new"):this._t("review")}</span
              >
              <span class="name" lang="ar">${this._surahName(a.surah)}</span>
              <span class="range">${this._range(a)}</span>
              ${!s&&a.overdue_days?r`<span class="late">${this._t("overdue",{days:a.overdue_days})}</span>`:o}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(e){let t=this._index;if(!t)return o;let a=this._browse?.page,s=this._browse?this._pageKey(this._browse):void 0,l=s?Number(s.split(":")[2]):void 0,u=this._browse?.juz,c=new Set(e.memorized_surahs),_=g=>{this._browseSurah=void 0,this._openPage(Number(g.target.value))},f=g=>{let x=Number(g.target.value),T=t.surahs.find(ge=>ge.number===x)?.start_page;T&&(this._browseSurah=x,this._openPage(T))},p=Array.from({length:t.page_count},(g,x)=>x+1);return r`<div class="browse">
      <div class="sub">${this._t("browse")}</div>
      <div class="menus">
        <label class="menu surah-menu">
          <span>${y(this._lang,"surah")}</span>
          <select @change=${f}>
            <option value="" ?selected=${!l}>—</option>
            ${t.surahs.map(g=>r`<option value=${g.number} ?selected=${g.number===l}>
                ${c.has(g.number)?"\u2713 ":""}${g.number}. ${g.name_ar} · ${g.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${y(this._lang,"juz")}</span>
          <select @change=${_}>
            <option value="" ?selected=${!u}>—</option>
            ${t.juz_start_pages.map((g,x)=>r`<option value=${g} ?selected=${x+1===u}>${x+1}</option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${y(this._lang,"page")}</span>
          <select @change=${_}>
            <option value="" ?selected=${!a}>—</option>
            ${p.map(g=>r`<option value=${g} ?selected=${g===a}>${g}</option>`)}
          </select>
        </label>
      </div>
    </div>`}_style(e){return[`--halaqa-font-size:${Number(this._config?.font_size)||De}px`,e.background?`--halaqa-page-bg:${e.background}`:"",e.text_color?`--halaqa-text:${e.text_color}`:""].join(";")}_renderPage(e){let t=this._pageKey(e),a=e.theme,s=e.translation,l=s?.info?.language??"",u=s?.state==="ready"?s.verses:void 0;return r`<div class="passage">
      <div class="page" style=${this._style(a)}>
        ${e.verses.map((c,_)=>{let f=c.ayah===1?r`<div class="surah-banner" lang="ar" dir="rtl">
                سُورَةُ ${this._status?.surahs[String(c.surah)]?.name_ar??""}
              </div>
              ${c.basmala?r`<div class="basmala" lang="ar" dir="rtl">${this._runs(a,c.basmala)}</div>`:o}`:o,[p,g]=u?.[_]??["",""];return r`${f}
            <div class=${u?"bi":"flow"}>
              <p class="text" lang="ar" dir="rtl">
                ${this._runs(a,c.segments)}<span class="ayah-end"
                  >&nbsp;۝${O(c.ayah)}</span
                >
              </p>
              ${u?r`<p class="tr" lang=${l} dir="ltr">
                      <span class="tr-num">${c.surah}:${c.ayah}</span> ${p}
                    </p>
                    ${g?r`<details class="notes" lang=${l} dir="ltr">
                          <summary>${y(this._lang,"footnotes")}</summary>
                          <p>${g}</p>
                        </details>`:o}`:o}
            </div>`})}
      </div>
      ${s?.state==="downloading"||s?.state==="missing"?r`<div class="sub">
            ${y(this._lang,"downloading",{progress:s.progress??0,total:s.total??114})}
          </div>`:o}
      ${t?r`<div class="tools">
            <span class="sub">${this._passageLabel(t)}</span>
            ${this._playButtons(t)}
          </div>
          ${this._recorder(t)}`:o}
      ${this._audioError?r`<div class="sub warn center">${this._t("audio_error")}</div>`:o}
      ${this._validation(e.theme,[e.page])}
      <div class="tools">
        ${e.page>1?r`<button class="link" @click=${()=>this._openPage(e.page-1)}>
              ‹ ${y(this._lang,"previous")}
            </button>`:o}
        ${this._items().length?r`<button class="link" @click=${()=>this._select(this._items()[0]?.key)}>
              ${this._t("back_today")}
            </button>`:r`<button class="link" @click=${()=>this._browse=void 0}>
              ${this._t("close")}
            </button>`}
        ${e.page<e.page_count?r`<button class="link" @click=${()=>this._openPage(e.page+1)}>
              ${y(this._lang,"next")} ›
            </button>`:o}
      </div>
    </div>`}_color(e,t){return t[1]?e.colors[t[1]]??null:null}_runs(e,t){return t.map(a=>{let s=this._color(e,a);return s?r`<span style="color:${s}">${a[0]}</span>`:a[0]})}_cue(e){return e.segments.map(a=>a[0]).join("").split(" ").slice(0,ma).join(" ")+" \u2026"}_renderPassage(){let e=this._passage;if(!this._selected)return o;if(!e)return r`<div class="message">…</div>`;let t=e.theme,s=[`--halaqa-font-size:${Number(this._config?.font_size)||De}px`,t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";"),l=this._isNew(this._selected),u=e.verses[0],c=e.translation,_=c?.info?.language??"",f=c?.state==="ready"?c.verses:void 0;return r`
      <div class="passage">
        ${this._hidden&&u?r`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="text" lang="ar" dir="rtl" style=${s}>${this._cue(u)}</p>
            </div>`:r`<div class="page" style=${s}>
              ${u?.basmala?r`<div class="basmala" lang="ar" dir="rtl">
                    ${this._runs(t,u.basmala)}
                  </div>`:o}
              ${f?e.verses.map((p,g)=>{let[x,T]=f[g]??["",""];return r`<div class="bi">
                      <p class="text" lang="ar" dir="rtl">
                        ${this._runs(t,p.segments)}<span class="ayah-end"
                          >&nbsp;۝${O(p.ayah)}</span
                        >
                      </p>
                      <p class="tr" lang=${_} dir="ltr">
                        <span class="tr-num">${p.surah}:${p.ayah}</span> ${x}
                      </p>
                      ${T?r`<details class="notes" lang=${_} dir="ltr">
                            <summary>${y(this._lang,"footnotes")}</summary>
                            <p>${T}</p>
                          </details>`:o}
                    </div>`}):r`<p class="text" lang="ar" dir="rtl">
                    ${e.verses.map(p=>r`<span>${this._runs(t,p.segments)}<span class="ayah-end"
                            >&nbsp;۝${O(p.ayah)}</span
                          ></span>
                          `)}
                  </p>`}
            </div>
            ${c?.state==="downloading"||c?.state==="missing"?r`<div class="sub">
                  ${y(this._lang,"downloading",{progress:c.progress??0,total:c.total??114})}
                </div>`:c?.state==="error"?r`<div class="sub warn">${y(this._lang,"translation_error")}</div>`:o}`}
        <div class="tools">
          <button class="link" @click=${()=>this._hidden=!this._hidden}>
            ${this._hidden?this._t("show_text"):this._t("hide_text")}
          </button>
          ${this._selected?this._playButtons(this._selected):o}
        </div>
        ${this._audioError?r`<div class="sub warn center">${this._t("audio_error")}</div>`:o}
        ${this._recorder(this._selected,l?"new":"review")}
        ${this._validation(t,e.pages)}
        <div class="grades">
          ${l?r`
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
              `:["good","hesitant","forgotten"].map(p=>r`<button class="g ${p}" ?disabled=${this._busy} @click=${()=>this._grade(p)}>
                    ${this._t(p)}
                  </button>`)}
        </div>
      </div>
    `}_renderQuiz(){let e=this._status?.learner;return this._config?.quiz===!1||!e?o:r`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${"hifz"}
        .subentryId=${this._config?.learner}
        .fontSize=${Number(this._config?.font_size)||De}
        .itemName=${this._quizItemName}
        @quiz-open=${t=>this._quizOpen=t.detail}
      ></halaqa-quiz>
    </div>`}_renderFooter(){return r`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${this._passage?.attribution??""}</p>
        ${this._passage?.translation?.info?r`<p>
              ${y(this._lang,"translation_credit",{title:this._passage.translation.info.title,version:this._passage.translation.info.version??"?",source:this._passage.translation.info.source})}
              <a href=${this._passage.translation.info.source_url} target="_blank" rel="noreferrer"
                >${this._passage.translation.info.source}</a
              >
            </p>`:o}
        <p>${this._t("audio_credit")}</p>
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};z.styles=k`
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
      font-family: "${q(Be)}", "Amiri Quran", "Amiri", serif;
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
      font-family: "${q(Be)}", "Amiri Quran", "Amiri", serif;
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
    .quiz {
      padding: 8px 16px;
    }
    .footer p {
      margin: 4px 0;
      font-size: 0.8em;
      color: var(--secondary-text-color);
    }
  `,d([m({attribute:!1})],z.prototype,"hass",2),d([h()],z.prototype,"_config",2),d([h()],z.prototype,"_status",2),d([h()],z.prototype,"_passage",2),d([h()],z.prototype,"_selected",2),d([h()],z.prototype,"_hidden",2),d([h()],z.prototype,"_error",2),d([h()],z.prototype,"_busy",2),d([h()],z.prototype,"_quizOpen",2),d([h()],z.prototype,"_playing",2),d([h()],z.prototype,"_local",2),d([h()],z.prototype,"_audioError",2),d([h()],z.prototype,"_browse",2),d([h()],z.prototype,"_index",2),z=d([v("halaqa-hifz-card")],z);var W=class extends b{constructor(){super(...arguments);this._learners=[];this._quranTranslations=[];this._label=e=>{if(e.name==="translation")return y(this.hass?.language,"translation");if(e.name==="recording")return I(this.hass?.language,"rec_option");if(e.name==="quiz")return K(this.hass?.language,"quiz_option");let t=e.name==="hide_text"?"hide_text_default":e.name;return pe(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/hifz/status"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:ga}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:y(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"media_player",selector:{entity:{domain:"media_player"}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"hide_text",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},{name:"quiz",selector:{boolean:{}}},M(e=>pe(this.hass?.language,`header_${e}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","media_player","font_size"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?o:r`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,recording:!0,quiz:!0,header:A(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};d([m({attribute:!1})],W.prototype,"hass",2),d([h()],W.prototype,"_config",2),d([h()],W.prototype,"_learners",2),d([h()],W.prototype,"_quranTranslations",2),W=d([v("halaqa-hifz-card-editor")],W);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-hifz-card")||window.customCards.push({type:"halaqa-hifz-card",name:"Halaqa Hifz",get description(){let n=document.querySelector("home-assistant")?.hass;return pe(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var We={en:{description:"Learn An-Nawawi's 40 hadiths: Arabic, translation, explanation and reviews.",title:"An-Nawawi's 40 hadiths",number:"Hadith {n}",new:"New",review:"Review",overdue:"{days} d late",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite the hadith from memory:",explanation:"Explanation",benefits:"Benefits",words:"Meaning of words",memorized:"Learned",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hadiths are done",next_new:"Next hadith: {date}",next_review:"Next review: {date}",finished:"All {total} hadiths are in your reviews. M\u0101 sh\u0101' All\u0101h!",not_translated:"Not translated into your language on HadeethEnc yet: English text.",progress:"{count} / {total} hadiths",reviewed:"{count} recited today",browse:"Read a hadith",today:"Today's work",downloading:"Downloading the hadiths from HadeethEnc\u2026 {progress} / {total}",download_error:"The hadiths could not be downloaded. Halaqa will try again.",no_learner:"You do not follow the hadiths yet: add a \xAB Hadith \xBB device in the integration settings. You can still read them.",not_loaded:"Halaqa is not set up.",error:"Could not load the hadiths.",sources:"Sources",source_credit:"Texts, translations and explanations: {source}, unchanged. Downloaded on {date}.",learner:"Learner (default: the logged-in user)",language:"Translation (default: the learner's language)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"Apprendre les 40 hadiths de Nawawi : arabe, traduction, explication et r\xE9visions.",title:"Les 40 hadiths de Nawawi",number:"Hadith {n}",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez le hadith de m\xE9moire :",explanation:"Explication",benefits:"Enseignements",words:"Sens des mots",memorized:"Appris",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Les hadiths du jour sont termin\xE9s",next_new:"Prochain hadith : {date}",next_review:"Prochaine r\xE9vision : {date}",finished:"Les {total} hadiths sont dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",not_translated:"Pas encore traduit dans votre langue sur HadeethEnc : texte en anglais.",progress:"{count} / {total} hadiths",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",browse:"Lire un hadith",today:"Programme du jour",downloading:"T\xE9l\xE9chargement des hadiths depuis HadeethEnc\u2026 {progress} / {total}",download_error:"Les hadiths n'ont pas pu \xEAtre t\xE9l\xE9charg\xE9s. Halaqa r\xE9essaiera.",no_learner:"Vous ne suivez pas encore les hadiths : ajoutez un \xE9quipement \xAB Hadith \xBB dans les r\xE9glages de l'int\xE9gration. Vous pouvez quand m\xEAme les lire.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger les hadiths.",sources:"Sources",source_credit:"Textes, traductions et explications : {source}, sans modification. T\xE9l\xE9charg\xE9s le {date}.",learner:"\xC9l\xE8ve (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue de l'\xE9l\xE8ve)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Menghafal 40 hadits Nawawi: teks Arab, terjemahan, penjelasan dan murajaah.",title:"40 Hadits Nawawi",number:"Hadits {n}",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Hafalkan hadits ini tanpa melihat:",explanation:"Penjelasan",benefits:"Faedah",words:"Arti kata",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hadits hari ini selesai",next_new:"Hadits berikutnya: {date}",next_review:"Murajaah berikutnya: {date}",finished:"Ke-{total} hadits sudah masuk murajaah. Masya Allah!",not_translated:"Belum diterjemahkan ke bahasa Anda di HadeethEnc: teks bahasa Inggris.",progress:"{count} / {total} hadits",reviewed:"{count} disetorkan hari ini",browse:"Baca hadits",today:"Program hari ini",downloading:"Mengunduh hadits dari HadeethEnc\u2026 {progress} / {total}",download_error:"Hadits gagal diunduh. Halaqa akan mencoba lagi.",no_learner:"Anda belum mengikuti hadits: tambahkan perangkat \xAB Hadits \xBB di pengaturan integrasi. Anda tetap bisa membacanya.",not_loaded:"Halaqa belum diatur.",error:"Hadits gagal dimuat.",sources:"Sumber",source_credit:"Teks, terjemahan dan penjelasan: {source}, tanpa perubahan. Diunduh pada {date}.",learner:"Santri (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (hafalan tanpa melihat)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Hanya Arab",display_translation:"Hanya terjemahan",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Arab saja"},ar:{description:"\u062D\u0641\u0638 \u0627\u0644\u0623\u0631\u0628\u0639\u064A\u0646 \u0627\u0644\u0646\u0648\u0648\u064A\u0629: \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u0644\u0634\u0631\u062D \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",title:"\u0627\u0644\u0623\u0631\u0628\u0639\u0648\u0646 \u0627\u0644\u0646\u0648\u0648\u064A\u0629",number:"\u0627\u0644\u062D\u062F\u064A\u062B {n}",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0650\u0651\u0639 \u0627\u0644\u062D\u062F\u064A\u062B \u0645\u0646 \u062D\u0641\u0638\u0643:",explanation:"\u0627\u0644\u0634\u0631\u062D",benefits:"\u0645\u0646 \u0641\u0648\u0627\u0626\u062F \u0627\u0644\u062D\u062F\u064A\u062B",words:"\u0645\u0639\u0627\u0646\u064A \u0627\u0644\u0643\u0644\u0645\u0627\u062A",memorized:"\u062D\u064F\u0641\u0650\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u062D\u0627\u062F\u064A\u062B \u0627\u0644\u064A\u0648\u0645 \u0645\u0646\u062C\u0632\u0629",next_new:"\u0627\u0644\u062D\u062F\u064A\u062B \u0627\u0644\u0642\u0627\u062F\u0645: {date}",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629: {date}",finished:"\u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0643\u0644\u0647\u0627 ({total}) \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",not_translated:"\u0644\u0645 \u064A\u064F\u062A\u0631\u062C\u0645 \u0625\u0644\u0649 \u0644\u063A\u062A\u0643 \u0641\u064A HadeethEnc \u0628\u0639\u062F: \u0627\u0644\u0646\u0635 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629.",progress:"{count} / {total} \u062D\u062F\u064A\u062B\u064B\u0627",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",browse:"\u0642\u0631\u0627\u0621\u0629 \u062D\u062F\u064A\u062B",today:"\u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u064A\u0648\u0645",downloading:"\u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0645\u0646 HadeethEnc\u2026 {progress} / {total}",download_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B. \u0633\u062A\u0639\u064A\u062F \u062D\u0644\u0642\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u062F\u064A\u062B \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644. \u064A\u0645\u0643\u0646\u0643 \u0642\u0631\u0627\u0621\u062A\u0647\u0627 \u0645\u0639 \u0630\u0644\u0643.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_credit:"\u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0627\u062A \u0648\u0627\u0644\u0634\u0631\u0648\u062D: {source}\u060C \u062F\u0648\u0646 \u062A\u0639\u062F\u064A\u0644. \u0646\u064F\u0632\u0651\u0644\u062A \u0641\u064A {date}.",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function ba(n){let i=(n||"en").split("-")[0];return i in We?i:"en"}function X(n,i,e={}){let t=We[ba(n)][i]??We.en[i];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var Et="Halaqa Amiri Quran",Rt=24,Ge=["fr","en","id","ar"],Qe=["both","arabic","translation"];function va(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),i=document.createElement("style");i.id="halaqa-font",i.textContent=`@font-face{font-family:"${Et}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(i)}var P=class extends b{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._quizOpen=!1;this._request=0;this._itemName=e=>{let t=Number(e.split(":").pop());if(!t)return;let a=this._title(t);return`${this._t("number",{n:t})}${a?` \xB7 ${a}`:""}`}}static getConfigElement(){return document.createElement("halaqa-hadith-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!Ge.includes(e.language))throw new Error(`language must be one of ${Ge.join(", ")}`);if(N(e),e.display&&!Qe.includes(e.display))throw new Error(`display must be one of ${Qe.join(", ")}`);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),va()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return X(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hadith/status"};this._config.learner&&(t.subentry_id=this._config.learner),this._config.language&&(t.language=this._config.language);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let s=a.learner?.due_entity_id;this._stamp=s?this.hass.states[s]?.last_updated:void 0;let l=this._items();if(this._selected===void 0||!this._text){let u=a.learner?.learned??[];await this._select(l[0]?.number??u[u.length-1]??1)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.number===e)}_isToday(e){return this._items().some(t=>t.number===e)}async _select(e){this._selected=e,this._text=void 0,this._hidden=this._isToday(e)&&!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadText()}async _loadText(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hadith/text",number:e},a=this._config?.language;a&&(t.language=a);let s=this._status?.collection.id;s&&(t.collection=s);let l=this._config?.learner??this._status?.learner?.subentry_id;l&&(t.subentry_id=l);try{let u=await this.hass.callWS(t);if(this._selected!==e)return;this._text=u,(u.state==="downloading"||u.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadText().then(()=>{this._text?.state==="ready"&&this._load()})},3e3))}catch{this._error="error"}}async _grade(e){let t=this._selected,a=this._items().find(l=>l.number===t);if(!this.hass||!a)return;let s={type:"halaqa/hadith/review",key:a.key,grade:e};this._config?.learner&&(s.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(s),this._selected=void 0,this._text=void 0,await this._load()}finally{this._busy=!1}}_title(e){return this._status?.titles[String(e)]??""}_date(e){return new Date(e.length===10?e+"T00:00:00":e).toLocaleDateString(this._lang,{weekday:e.length===10?"long":void 0,day:"numeric",month:"long",year:e.length===10?void 0:"numeric"})}render(){if(!this._config||!this.hass)return o;if(this._error)return r`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return r`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=A(this._config),s=e.language==="ar"||(this._config.display??"both")==="arabic";return r`
      <ha-card>
        ${a==="none"&&t?o:r`<div class="header">
          ${a==="full"||a==="title"?r`<div class="title" lang=${s?"ar":o} dir=${s?"rtl":o}>
                ${s?e.collection.title_ar:e.collection.name||this._t("title")}${t&&a==="full"?r` · ${t.name}`:o}
              </div>`:o}
          ${t?r`<div class="sub">
                ${this._t("progress",{count:t.learned.length,total:t.total})}
                ${t.reviewed_today?r` · ${this._t("reviewed",{count:t.reviewed_today})}`:o}
              </div>`:r`<div class="sub">${this._t("no_learner")}</div>`}
        </div>`}
        ${this._quizOpen?o:r`${t?t.done_today?this._renderDone(t):this._renderToday(t):o}
            ${this._renderBrowse()} ${this._renderHadith()} ${this._renderRecorder()}`}
        ${this._renderQuiz()} ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){return r`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.finished?r`<div>${this._t("finished",{total:e.total})}</div>`:o}
      ${e.next_new&&!e.finished?r`<div class="sub">${this._t("next_new",{date:this._date(e.next_new)})}</div>`:o}
      ${e.next_review?r`<div class="sub">
            ${this._t("next_review",{date:this._date(e.next_review)})}
          </div>`:o}
    </div>`}_renderToday(e){return r`
      <ul class="list">
        ${this._items().map(t=>{let a=e.new.some(s=>s.number===t.number);return r`<li>
            <button
              class="item ${t.number===this._selected?"selected":""}"
              @click=${()=>this._select(t.number)}
            >
              <span class="badge ${a?"new":""}"
                >${a?this._t("new"):this._t("review")}</span
              >
              <span class="name">${this._t("number",{n:t.number})}</span>
              <span class="range">${this._title(t.number)}</span>
              ${!a&&t.overdue_days?r`<span class="late">${this._t("overdue",{days:t.overdue_days})}</span>`:o}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(){let e=this._status?.collection,t=e?.numbers??Array.from({length:e?.count??42},(s,l)=>l+1),a=new Set(this._status?.learner?.learned??[]);return r`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          .value=${String(this._selected??"")}
          @change=${s=>this._select(Number(s.target.value))}
        >
          ${t.map(s=>r`<option value=${s} ?selected=${s===this._selected}>
                ${a.has(s)?"\u2713 ":""}${s}. ${this._title(s)}
              </option>`)}
        </select>
      </label>
    </div>`}_renderHadith(){let e=this._text;if(!this._selected)return o;if(!e)return r`<div class="message">…</div>`;if(!e.hadith)return r`<div class="message sub ${e.state==="error"?"warn":""}">
        ${e.state==="error"?this._t("download_error"):this._t("downloading",{progress:e.progress??0,total:e.total??42})}
      </div>`;let t=e.hadith,a=e.arabic_only,s=a?"ar":e.text_language??e.language,l=a?"rtl":"ltr",u=!a&&!!e.text_language&&e.text_language!==e.language,c=Number(this._config?.font_size)||Rt,_=this._isToday(this._selected),f=this._isNew(this._selected),p=a?t.explanation_ar:t.explanation,g=(a?t.hints_ar:t.hints)??[],x=this._config?.display??"both",T=a||x!=="translation",ge=!a&&x!=="arabic",st=T?(t.words_meanings_ar??[]).filter(j=>j&&(j.word||j.meaning)):[];return r`
      <div class="hadith" style="--halaqa-font-size:${c}px">
        <div class="name">
          ${this._t("number",{n:e.number})}${e.ref?r` <span class="sub">(${e.ref})</span>`:o}${this._title(e.number)&&!(a&&this._hidden)?r` · <span class="htitle" lang=${s} dir="auto">${this._title(e.number)}</span>`:o}
        </div>
        ${u&&!this._hidden?r`<div class="sub">${this._t("not_translated")}</div>`:o}
        ${this._hidden?r`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="htitle" lang=${s} dir=${l}>${a?this._title(e.number):t.title}</p>
            </div>`:r`
              ${T?r`<p class="ar" lang="ar" dir="rtl">${t.hadeeth_ar}</p>`:o}
              ${ge?r`<p class="tr" lang=${s} dir="ltr">${t.hadeeth}</p>
                    <p class="meta" lang=${s} dir="ltr">
                      ${t.attribution}${t.grade?r` · ${t.grade}`:o}
                    </p>`:r`<p class="meta" lang="ar" dir="rtl">
                    ${t.attribution_ar}${t.grade_ar?r` · ${t.grade_ar}`:o}
                  </p>`}
              ${p||g.length?r`<details class="explain" lang=${s} dir=${l}>
                    <summary>${this._t("explanation")}</summary>
                    ${p?r`<p class="pre">${p}</p>`:o}
                    ${g.length?r`<div class="sub">${this._t("benefits")}</div>
                          <ul>
                            ${g.map(j=>r`<li class="pre">${j}</li>`)}
                          </ul>`:o}
                  </details>`:o}
              ${st.length?r`<details class="explain" lang="ar" dir="rtl">
                    <summary>${this._t("words")}</summary>
                    <dl>
                      ${st.map(j=>r`<dt>${j.word??""}</dt>
                          <dd>${j.meaning??""}</dd>`)}
                    </dl>
                  </details>`:o}
            `}
        <halaqa-validation
          .hass=${this.hass}
          .items=${[...T?[{key:e.key,language:"ar"}]:[],...ge&&!u?[{key:e.key,language:e.language}]:[]]}
        ></halaqa-validation>
        ${_?r`<div class="tools">
                <button class="link" @click=${()=>this._hidden=!this._hidden}>
                  ${this._hidden?this._t("show_text"):this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${f?r`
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
                    `:["good","hesitant","forgotten"].map(j=>r`<button
                          class="g ${j}"
                          ?disabled=${this._busy}
                          @click=${()=>this._grade(j)}
                        >
                          ${this._t(j)}
                        </button>`)}
              </div>`:o}
      </div>
    `}_renderRecorder(){let e=this._status?.learner;if(this._config?.recording===!1||!e)return o;let t=this._text,a=this._selected&&t?.hadith?t.key:void 0,s=!a||!this._isToday(this._selected)?"free":this._isNew(this._selected)?"new":"review";return r`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"hadith"}
        .subentryId=${this._config?.learner}
        .passageKey=${a}
        .kind=${s}
        .learnerName=${e.name}
        .itemName=${this._itemName}
      ></halaqa-recorder>
    </div>`}_renderQuiz(){let e=this._status?.learner;return this._config?.quiz===!1||!e?o:r`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${"hadith"}
        .subentryId=${this._config?.learner}
        .language=${this._config?.display==="arabic"?"ar":this._config?.language}
        .fontSize=${Number(this._config?.font_size)||Rt}
        .itemName=${this._itemName}
        @quiz-open=${t=>this._quizOpen=t.detail}
      ></halaqa-quiz>
    </div>`}_renderFooter(){let e=this._text;return r`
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
    `}};P.styles=k`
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
      font-family: "${q(Et)}", "Amiri Quran", "Amiri", serif;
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
    .quiz {
      padding: 8px 16px;
    }
    .footer {
      padding: 4px 16px 8px;
    }
    .rec {
      padding: 8px 16px;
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
  `,d([m({attribute:!1})],P.prototype,"hass",2),d([h()],P.prototype,"_config",2),d([h()],P.prototype,"_status",2),d([h()],P.prototype,"_text",2),d([h()],P.prototype,"_selected",2),d([h()],P.prototype,"_hidden",2),d([h()],P.prototype,"_error",2),d([h()],P.prototype,"_busy",2),d([h()],P.prototype,"_quizOpen",2),P=d([v("halaqa-hadith-card")],P);var ee=class extends b{constructor(){super(...arguments);this._learners=[];this._label=e=>{if(e.name==="recording")return I(this.hass?.language,"rec_option");if(e.name==="quiz")return K(this.hass?.language,"quiz_option");let t=e.name==="hide_text"?"hide_text_default":e.name;return X(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/hadith/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language;return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.collection_name?`${t.name} \xB7 ${t.collection_name}`:t.name}))}}},{name:"language",selector:{select:{mode:"dropdown",options:Ge.map(t=>({value:t,label:X(e,`lang_${t}`)}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"display",selector:{select:{mode:"dropdown",options:Qe.map(t=>({value:t,label:X(e,`display_${t}`)}))}}},{name:"hide_text",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},{name:"quiz",selector:{boolean:{}}},M(t=>X(e,`header_${t}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?o:r`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,display:"both",recording:!0,quiz:!0,header:A(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};d([m({attribute:!1})],ee.prototype,"hass",2),d([h()],ee.prototype,"_config",2),d([h()],ee.prototype,"_learners",2),ee=d([v("halaqa-hadith-card-editor")],ee);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-hadith-card")||window.customCards.push({type:"halaqa-hadith-card",name:"Halaqa Hadith",get description(){let n=document.querySelector("home-assistant")?.hass;return X(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Ve={en:{description:"Study a Shafi'i fiqh matn section by section: Arabic, translation and reviews.",title:"Fiqh",new:"New",review:"Review",overdue:"{days} d late",show_text:"Show the text",hide_text:"Hide the text",cue:"Recall this section from memory:",memorized:"Studied",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's fiqh is done",next_new:"Next section: {date}",next_review:"Next review: {date}",finished:"The whole plan is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} sections",reviewed:"{count} revised today",browse:"Read a section",no_learner:"You do not follow a fiqh book yet: add a \xAB Fiqh \xBB device in the integration settings.",no_book:"The fiqh book of this learner could not be read.",not_loaded:"Halaqa is not set up.",error:"Could not load the fiqh book.",draft_ar:"Arabic text to check against the institute's copy.",draft_tr:"Draft translation, not yet checked by a teacher.",reviewed_tr:"Translation reviewed, not yet validated by a teacher.",tag_historique:"Historical passage (slavery)",tag_sensible:"To study with a teacher",quran:"Quran {ref}",notes_ar:"Corrections made to the Arabic text",list:"To remember",sources:"Sources",source_ar:"Arabic text: {source} ({license}).",source_tr:"Translation: {by}, {date}.",custom_book:"Book of the institute, added in the configuration.",learner:"Learner (default: the logged-in user)",language:"Translation (default: the learner's language)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recall from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"\xC9tudier un matn de fiqh chafiite fasl par fasl : arabe, traduction et r\xE9visions.",title:"Fiqh",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"Rappelez-vous ce fasl de m\xE9moire :",memorized:"\xC9tudi\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Le fiqh du jour est termin\xE9",next_new:"Prochain fasl : {date}",next_review:"Prochaine r\xE9vision : {date}",finished:"Tout le programme est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{count} / {total} fasl",reviewed:"{count} r\xE9vis\xE9(s) aujourd'hui",browse:"Lire un fasl",no_learner:"Vous ne suivez pas encore de livre de fiqh : ajoutez un \xE9quipement \xAB Fiqh \xBB dans les r\xE9glages de l'int\xE9gration.",no_book:"Le livre de fiqh de cet apprenant n'a pas pu \xEAtre lu.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le livre de fiqh.",draft_ar:"Texte arabe \xE0 v\xE9rifier sur la copie de l'institut.",draft_tr:"Traduction en brouillon, pas encore relue par un enseignant.",reviewed_tr:"Traduction relue, pas encore valid\xE9e par un enseignant.",tag_historique:"Passage historique (esclavage)",tag_sensible:"\xC0 \xE9tudier avec un enseignant",quran:"Coran {ref}",notes_ar:"Corrections apport\xE9es au texte arabe",list:"\xC0 retenir",sources:"Sources",source_ar:"Texte arabe : {source} ({license}).",source_tr:"Traduction : {by}, {date}.",custom_book:"Livret de l'institut, ajout\xE9 dans la configuration.",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Mempelajari matan fikih Syafi'i pasal demi pasal: teks Arab, terjemahan, dan pengulangan.",title:"Fikih",new:"Baru",review:"Ulangan",overdue:"terlambat {days} hari",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Ingat kembali pasal ini dari hafalan:",memorized:"Sudah dipelajari",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Fikih hari ini selesai",next_new:"Pasal berikutnya: {date}",next_review:"Pengulangan berikutnya: {date}",finished:"Seluruh rencana sudah masuk pengulangan. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} pasal",reviewed:"{count} diulang hari ini",browse:"Baca sebuah pasal",no_learner:"Anda belum mengikuti kitab fikih: tambahkan perangkat \xAB Fiqh \xBB di pengaturan integrasi.",no_book:"Kitab fikih pelajar ini tidak dapat dibaca.",not_loaded:"Halaqa belum dikonfigurasi.",error:"Kitab fikih tidak dapat dimuat.",draft_ar:"Teks Arab perlu dicocokkan dengan naskah lembaga.",draft_tr:"Terjemahan masih draf, belum diperiksa oleh guru.",reviewed_tr:"Terjemahan sudah dibaca ulang, belum disahkan oleh guru.",tag_historique:"Bagian sejarah (perbudakan)",tag_sensible:"Dipelajari bersama guru",quran:"Al-Qur'an {ref}",notes_ar:"Koreksi pada teks Arab",list:"Untuk diingat",sources:"Sumber",source_ar:"Teks Arab: {source} ({license}).",source_tr:"Terjemahan: {by}, {date}.",custom_book:"Kitab lembaga, ditambahkan di konfigurasi.",learner:"Pelajar (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa pelajar)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks pengulangan (dari hafalan)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Hanya Arab",display_translation:"Hanya terjemahan",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Hanya bahasa Arab"},ar:{description:"\u062F\u0631\u0627\u0633\u0629 \u0645\u062A\u0646 \u0641\u064A \u0627\u0644\u0641\u0642\u0647 \u0627\u0644\u0634\u0627\u0641\u0639\u064A \u0641\u0635\u0644\u064B\u0627 \u0641\u0635\u0644\u064B\u0627: \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",title:"\u0627\u0644\u0641\u0642\u0647",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0627\u0633\u062A\u062D\u0636\u0631 \u0647\u0630\u0627 \u0627\u0644\u0641\u0635\u0644 \u0645\u0646 \u062D\u0641\u0638\u0643:",memorized:"\u062F\u064F\u0631\u0633",good:"\u0645\u062D\u0641\u0648\u0638 \u062C\u064A\u062F\u064B\u0627",hesitant:"\u0645\u062A\u0631\u062F\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0627\u0646\u062A\u0647\u0649 \u0641\u0642\u0647 \u0627\u0644\u064A\u0648\u0645",next_new:"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062A\u0627\u0644\u064A: {date}",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",finished:"\u0627\u0644\u062E\u0637\u0629 \u0643\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{count} / {total} \u0641\u0635\u0644\u064B\u0627",reviewed:"{count} \u0631\u064F\u0648\u062C\u0639 \u0627\u0644\u064A\u0648\u0645",browse:"\u0642\u0631\u0627\u0621\u0629 \u0641\u0635\u0644",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0643\u062A\u0627\u0628 \u0641\u0642\u0647 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u0641\u0642\u0647 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",no_book:"\u062A\u0639\u0630\u0651\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0643\u062A\u0627\u0628 \u0627\u0644\u0641\u0642\u0647 \u0644\u0647\u0630\u0627 \u0627\u0644\u0637\u0627\u0644\u0628.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0643\u062A\u0627\u0628 \u0627\u0644\u0641\u0642\u0647.",draft_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0642\u0627\u0628\u0644\u0629 \u0628\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0647\u062F.",draft_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0645\u0633\u0648\u062F\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647\u0627 \u0645\u062F\u0631\u0651\u0633 \u0628\u0639\u062F.",reviewed_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0631\u064F\u0648\u062C\u0639\u062A \u0648\u0644\u0645 \u064A\u0639\u062A\u0645\u062F\u0647\u0627 \u0645\u062F\u0631\u0651\u0633 \u0628\u0639\u062F.",tag_historique:"\u0645\u0642\u0637\u0639 \u062A\u0627\u0631\u064A\u062E\u064A (\u0627\u0644\u0631\u0642)",tag_sensible:"\u064A\u064F\u062F\u0631\u0633 \u0645\u0639 \u0645\u062F\u0631\u0651\u0633",quran:"\u0627\u0644\u0642\u0631\u0622\u0646 {ref}",notes_ar:"\u062A\u0635\u062D\u064A\u062D\u0627\u062A \u0641\u064A \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A",list:"\u0644\u0644\u062D\u0641\u0638",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A: {source} ({license}).",source_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {by}\u060C {date}.",custom_book:"\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u0639\u0647\u062F\u060C \u0623\u064F\u0636\u064A\u0641 \u0641\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u0627\u0633\u062A\u062D\u0636\u0627\u0631 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function ya(n){let i=(n||"en").split("-")[0];return i in Ve?i:"en"}function G(n,i,e={}){let t=Ve[ya(n)][i]??Ve.en[i];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var Ct="Halaqa Amiri Quran",Pt=22,Je=["fr","en","id","ar"],Ye=["both","arabic","translation"],Lt=["validated","source"];function $a(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),i=document.createElement("style");i.id="halaqa-font",i.textContent=`@font-face{font-family:"${Ct}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(i)}var L=class extends b{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._quizOpen=!1;this._request=0;this._itemName=e=>{let t=e.startsWith("fiqh:")?e.slice(5):e,a=this._title(t);return a===t?void 0:a}}static getConfigElement(){return document.createElement("halaqa-fiqh-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!Je.includes(e.language))throw new Error(`language must be one of ${Je.join(", ")}`);if(N(e),e.display&&!Ye.includes(e.display))throw new Error(`display must be one of ${Ye.join(", ")}`);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),$a()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return G(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/fiqh/status"};this._config.learner&&(t.subentry_id=this._config.learner),this._config.language&&(t.language=this._config.language);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let s=a.learner?.due_entity_id;if(this._stamp=s?this.hass.states[s]?.last_updated:void 0,this._selected===void 0||!this._unit){let l=a.learner?.learned??[],u=a.book?.kitabs[0]?.units[0]?.id,c=this._items()[0]?.unit??l[l.length-1]??u;c&&await this._select(c)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due??[],...e.new??[]]:[]}_isNew(e){return!!this._status?.learner?.new?.some(t=>t.unit===e)}_isToday(e){return this._items().some(t=>t.unit===e)}async _select(e){this._selected=e,this._unit=void 0,this._hidden=this._isToday(e)&&!this._isNew(e)&&this._config?.hide_text!==!1,await this._fetchUnit(e)}async _fetchUnit(e){if(!e||!this.hass)return;let t={type:"halaqa/fiqh/unit",unit:e};this._config?.learner&&(t.subentry_id=this._config.learner),this._config?.language&&(t.language=this._config.language);try{let a=await this.hass.callWS(t);this._selected===e&&(this._unit=a)}catch{this._error="error"}}async _grade(e){let t=this._items().find(s=>s.unit===this._selected);if(!this.hass||!t)return;let a={type:"halaqa/fiqh/review",key:t.key,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,this._unit=void 0,await this._load()}finally{this._busy=!1}}_renderRecorder(){let e=this._status?.learner;if(this._config?.recording===!1||!e)return o;let t=this._unit,a=t&&this._selected===t.unit.id?t.unit.id:void 0,s=!a||!this._isToday(a)?"free":this._isNew(a)?"new":"review";return r`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"fiqh"}
        .subentryId=${this._config?.learner}
        .passageKey=${a?t.key:void 0}
        .kind=${s}
        .learnerName=${e.name}
        .itemName=${this._itemName}
      ></halaqa-recorder>
    </div>`}_title(e){for(let t of this._status?.book?.kitabs??[]){let a=t.units.find(s=>s.id===e);if(a)return a.title}return e}_date(e){return new Date(e+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"})}render(){if(!this._config||!this.hass)return o;if(this._error)return r`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return r`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=e.book,s=A(this._config),l=e.language==="ar"?"arabic":this._config.display??"both",u=l==="arabic"&&!!a?.title_ar;return r`
      <ha-card>
        ${s==="none"&&t?.book_available?o:r`<div class="header">
          ${s==="full"||s==="title"?r`<div class="title" lang=${u?"ar":o} dir=${u?"rtl":o}>
                  ${a?u?a.title_ar:a.title:this._t("title")}${t&&s==="full"?r` · ${t.name}`:o}
                </div>
                ${a?.title_ar&&l==="both"?r`<div class="sub" lang="ar" dir="rtl">${a.title_ar}</div>`:o}`:o}
          ${t?.book_available?r`<div class="sub">
                ${this._t("progress",{count:t.learned?.length??0,total:t.total??0})}
                ${t.reviewed_today?r` · ${this._t("reviewed",{count:t.reviewed_today})}`:o}
              </div>`:r`<div class="sub">${this._t(t?"no_book":"no_learner")}</div>`}
        </div>`}
        ${this._quizOpen?o:r`${t?.book_available?t.done_today?this._renderDone(t):this._renderToday():o}
            ${a?this._renderBrowse(a,t):o} ${this._renderUnit()}
            ${this._renderRecorder()}`}
        ${this._renderQuiz()} ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){return r`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.finished?r`<div>${this._t("finished")}</div>`:o}
      ${e.next_new&&!e.finished?r`<div class="sub">${this._t("next_new",{date:this._date(e.next_new)})}</div>`:o}
      ${e.next_review?r`<div class="sub">
            ${this._t("next_review",{date:this._date(e.next_review)})}
          </div>`:o}
    </div>`}_renderToday(){return r`
      <ul class="list">
        ${this._items().map(e=>{let t=this._isNew(e.unit);return r`<li>
            <button
              class="item ${e.unit===this._selected?"selected":""}"
              @click=${()=>this._select(e.unit)}
            >
              <span class="badge ${t?"new":""}"
                >${t?this._t("new"):this._t("review")}</span
              >
              <span class="name">${this._title(e.unit)}</span>
              ${!t&&e.overdue_days?r`<span class="late">${this._t("overdue",{days:e.overdue_days})}</span>`:o}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(e,t){let a=new Set(t?.learned??[]);return r`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          @change=${s=>this._select(s.target.value)}
        >
          ${e.kitabs.map(s=>r`<optgroup label=${s.title}>
                ${s.units.map(l=>r`<option value=${l.id} ?selected=${l.id===this._selected}>
                      ${a.has(l.id)?"\u2713 ":""}${l.title}
                    </option>`)}
              </optgroup>`)}
        </select>
      </label>
    </div>`}_renderWarnings(e,t=!0,a=!0){let s=[];return t&&!Lt.includes(e.validation_ar)&&s.push("draft_ar"),a&&e.validation&&!Lt.includes(e.validation)&&s.push(e.validation==="reviewed"?"reviewed_tr":"draft_tr"),!s.length&&!e.tags.length?o:r`<div class="warnings">
      ${s.map(l=>r`<div class="warn">⚠ ${this._t(l)}</div>`)}
      ${e.tags.length?r`<div class="tags">
            ${e.tags.map(l=>{let u=`tag_${l}`;return r`<span class="tag">${G(this._lang,u)||l}</span>`})}
          </div>`:o}
    </div>`}_renderUnit(){let e=this._unit;if(!this._selected)return o;if(!e)return r`<div class="message">…</div>`;let t=e.unit,a=e.language==="ar"||!t.text,s=a?"ar":e.language,l=Number(this._config?.font_size)||Pt,u=this._isToday(t.id),c=this._isNew(t.id),_=this._config?.display??"both",f=a||_!=="translation",p=!a&&_!=="arabic";return r`
      <div class="unit" style="--halaqa-font-size:${l}px">
        <div class="kitab sub">${e.kitab.title??e.kitab.id}</div>
        <div class="name">
          ${!p&&t.title_ar?r`<span lang="ar" dir="rtl">${t.title_ar}</span>`:r`${t.title}${t.title_ar&&f&&!a?r` · <span lang="ar" dir="rtl">${t.title_ar}</span>`:o}`}
        </div>
        ${this._renderWarnings(t,f,p)}
        ${this._hidden?r`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="utitle" lang=${s} dir=${a?"rtl":"ltr"}>
                ${a?t.title_ar??t.title:t.title}
              </p>
            </div>`:r`
              ${f?r`<p class="ar" lang="ar" dir="rtl">${t.text_ar}</p>`:o}
              ${p?r`<p class="tr pre" lang=${s} dir="ltr">${t.text}</p>`:o}
              ${t.items.length&&(a||p)?r`<div class="items" lang=${s} dir=${a?"rtl":"ltr"}>
                    <div class="sub">${this._t("list")}</div>
                    <ol>
                      ${t.items.map(g=>r`<li>${g}</li>`)}
                    </ol>
                  </div>`:o}
              ${t.quran_refs.length?r`<div class="refs sub">
                    ${t.quran_refs.map(g=>this._t("quran",{ref:g})).join(" \xB7 ")}
                  </div>`:o}
              ${t.notes_ar.length&&f?r`<details class="notes">
                    <summary>${this._t("notes_ar")}</summary>
                    <ul lang="ar" dir="rtl">
                      ${t.notes_ar.map(g=>r`<li>${g}</li>`)}
                    </ul>
                  </details>`:o}
            `}
        <halaqa-validation
          .hass=${this.hass}
          .items=${[...f?[{key:e.key,language:"ar"}]:[],...p?[{key:e.key,language:e.language}]:[]]}
          @halaqa-validation-changed=${()=>this._fetchUnit(t.id)}
        ></halaqa-validation>
        ${u?r`<div class="tools">
                <button class="link" @click=${()=>this._hidden=!this._hidden}>
                  ${this._hidden?this._t("show_text"):this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${(c?["good","hesitant"]:["good","hesitant","forgotten"]).map(g=>r`<button
                      class="g ${g}"
                      ?disabled=${this._busy}
                      @click=${()=>this._grade(g)}
                    >
                      ${c&&g==="good"?this._t("memorized"):this._t(g)}
                    </button>`)}
              </div>`:o}
      </div>
    `}_renderQuiz(){let e=this._status?.learner;return this._config?.quiz===!1||!e?.book_available?o:r`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${"fiqh"}
        .subentryId=${this._config?.learner}
        .language=${this._config?.display==="arabic"?"ar":this._config?.language}
        .fontSize=${Number(this._config?.font_size)||Pt}
        .itemName=${this._itemName}
        @quiz-open=${t=>this._quizOpen=t.detail}
      ></halaqa-quiz>
    </div>`}_renderFooter(){let e=this._unit,t=this._status?.book,a=e?.provenance.text_ar,s=e?.provenance.translations;return r`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        ${t?.author?r`<p>${t.title} · ${t.author}</p>`:o}
        ${t?.custom?r`<p>${this._t("custom_book")}</p>`:o}
        ${a?.source?r`<p>
              ${this._t("source_ar",{source:a.source,license:a.license??"\u2014"})}
              ${a.url?r`<a href=${a.url} target="_blank" rel="noreferrer">${a.url}</a>`:o}
            </p>`:o}
        ${s?.by&&e?.language!=="ar"?r`<p>${this._t("source_tr",{by:s.by,date:s.date??"\u2014"})}</p>`:o}
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};L.styles=k`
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
      font-family: "${q(Ct)}", "Amiri Quran", "Amiri", serif;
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
    .quiz {
      padding: 8px 16px;
    }
    .footer {
      padding: 4px 16px 8px;
    }
    .rec {
      padding: 8px 16px;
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
  `,d([m({attribute:!1})],L.prototype,"hass",2),d([h()],L.prototype,"_config",2),d([h()],L.prototype,"_status",2),d([h()],L.prototype,"_unit",2),d([h()],L.prototype,"_selected",2),d([h()],L.prototype,"_hidden",2),d([h()],L.prototype,"_error",2),d([h()],L.prototype,"_busy",2),d([h()],L.prototype,"_quizOpen",2),L=d([v("halaqa-fiqh-card")],L);var te=class extends b{constructor(){super(...arguments);this._learners=[];this._label=e=>{if(e.name==="recording")return I(this.hass?.language,"rec_option");if(e.name==="quiz")return K(this.hass?.language,"quiz_option");let t=e.name==="hide_text"?"hide_text_default":e.name;return G(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/fiqh/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language;return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.name}))}}},{name:"language",selector:{select:{mode:"dropdown",options:Je.map(t=>({value:t,label:G(e,`lang_${t}`)}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"display",selector:{select:{mode:"dropdown",options:Ye.map(t=>({value:t,label:G(e,`display_${t}`)}))}}},{name:"hide_text",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},{name:"quiz",selector:{boolean:{}}},M(t=>G(e,`header_${t}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?o:r`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,display:"both",recording:!0,quiz:!0,header:A(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};d([m({attribute:!1})],te.prototype,"hass",2),d([h()],te.prototype,"_config",2),d([h()],te.prototype,"_learners",2),te=d([v("halaqa-fiqh-card-editor")],te);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-fiqh-card")||window.customCards.push({type:"halaqa-fiqh-card",name:"Halaqa Fiqh",get description(){let n=document.querySelector("home-assistant")?.hass;return G(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Ze={en:{description:"Read the stories of the prophets by Ibn Kathir, episode by episode.",title:"Stories of the prophets",today:"Today",next_new:"Next episode: {date}",done:"Today's reading is done",finished:"Every episode available is read. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} episodes",browse:"Read an episode",mark_read:"Mark as read",mark_unread:"Mark as not read",read_already:"Read",next:"Next episode",previous:"Previous episode",kind_text:"Passage",kind_verses:"Verses quoted",kind_chain:"Chains of transmission",kind_hadith:"Hadiths and their assessment",kind_variant:"Variants",kind_discussion:"Discussion",kind_israiliyyat:"Transmitted reports, some from the people of the Book",kind_more:"Go further",more_untranslated:"This passage is not translated yet.",page:"p. {page}",draft_tr:"Draft translation, not yet checked by a teacher.",reviewed_tr:"Translation reviewed, not yet validated by a teacher.",no_translation:"This episode is not translated into this language yet.",no_learner:"You do not follow this module yet: add an \xAB Anbiya \xBB device in the integration settings.",unavailable:"The stories could not be read.",not_loaded:"Halaqa is not set up.",error:"Could not load the stories.",sources:"Sources",source_ar:"Arabic text: {source} ({license}).",source_tr:"Translation: {by}, {date} ({license}).",learner:"Reader (default: the logged-in user)",language:"Translation (default: the reader's language)",font_size:"Arabic text size (px)",expand:"Open the secondary passages",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"Lire les histoires des proph\xE8tes d'Ibn Kathir, \xE9pisode par \xE9pisode.",title:"Histoires des proph\xE8tes",today:"Aujourd'hui",next_new:"Prochain \xE9pisode : {date}",done:"La lecture du jour est termin\xE9e",finished:"Tous les \xE9pisodes disponibles sont lus. M\u0101 sh\u0101' All\u0101h !",progress:"{count} / {total} \xE9pisodes",browse:"Lire un \xE9pisode",mark_read:"Marquer comme lu",mark_unread:"Marquer comme non lu",read_already:"Lu",next:"\xC9pisode suivant",previous:"\xC9pisode pr\xE9c\xE9dent",kind_text:"Passage",kind_verses:"Versets cit\xE9s",kind_chain:"Cha\xEEnes de transmission",kind_hadith:"Hadiths et leur \xE9valuation",kind_variant:"Variantes",kind_discussion:"Discussion",kind_israiliyyat:"R\xE9cits rapport\xE9s, dont ceux des gens du Livre",kind_more:"Approfondir",more_untranslated:"Ce passage n'est pas encore traduit.",page:"p. {page}",draft_tr:"Traduction en brouillon, pas encore relue par un enseignant.",reviewed_tr:"Traduction relue, pas encore valid\xE9e par un enseignant.",no_translation:"Cet \xE9pisode n'est pas encore traduit dans cette langue.",no_learner:"Vous ne suivez pas encore ce module : ajoutez un \xE9quipement \xAB Anbiya \xBB dans les param\xE8tres de l'int\xE9gration.",unavailable:"Les r\xE9cits n'ont pas pu \xEAtre lus.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger les r\xE9cits.",sources:"Sources",source_ar:"Texte arabe : {source} ({license}).",source_tr:"Traduction : {by}, {date} ({license}).",learner:"Lecteur (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue du lecteur)",font_size:"Taille du texte arabe (px)",expand:"Ouvrir les passages secondaires",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Membaca kisah para nabi karya Ibnu Katsir, episode demi episode.",title:"Kisah para nabi",today:"Hari ini",next_new:"Episode berikutnya: {date}",done:"Bacaan hari ini selesai",finished:"Semua episode yang tersedia sudah dibaca. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} episode",browse:"Baca sebuah episode",mark_read:"Tandai sudah dibaca",mark_unread:"Tandai belum dibaca",read_already:"Sudah dibaca",next:"Episode berikutnya",previous:"Episode sebelumnya",kind_text:"Bagian teks",kind_verses:"Ayat yang dikutip",kind_chain:"Sanad",kind_hadith:"Hadis dan penilaiannya",kind_variant:"Riwayat lain",kind_discussion:"Pembahasan",kind_israiliyyat:"Riwayat yang dinukil, termasuk dari ahli Kitab",kind_more:"Pendalaman",more_untranslated:"Bagian ini belum diterjemahkan.",page:"hlm. {page}",draft_tr:"Terjemahan masih draf, belum diperiksa oleh guru.",reviewed_tr:"Terjemahan sudah dibaca ulang, belum disahkan oleh guru.",no_translation:"Episode ini belum diterjemahkan ke bahasa ini.",no_learner:"Anda belum mengikuti modul ini: tambahkan perangkat \xAB Anbiya \xBB di pengaturan integrasi.",unavailable:"Kisah-kisah tidak dapat dibaca.",not_loaded:"Halaqa belum dikonfigurasi.",error:"Kisah-kisah tidak dapat dimuat.",sources:"Sumber",source_ar:"Teks Arab: {source} ({license}).",source_tr:"Terjemahan: {by}, {date} ({license}).",learner:"Pembaca (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa pembaca)",font_size:"Ukuran teks Arab (px)",expand:"Buka bagian sekunder",header:"Kepala kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Kemajuan saja",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Arab saja",display_translation:"Terjemahan saja",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Arab saja"},ar:{description:"\u0642\u0631\u0627\u0621\u0629 \u0642\u0635\u0635 \u0627\u0644\u0623\u0646\u0628\u064A\u0627\u0621 \u0644\u0627\u0628\u0646 \u0643\u062B\u064A\u0631\u060C \u062D\u0644\u0642\u0629 \u062D\u0644\u0642\u0629.",title:"\u0642\u0635\u0635 \u0627\u0644\u0623\u0646\u0628\u064A\u0627\u0621",today:"\u0627\u0644\u064A\u0648\u0645",next_new:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629: {date}",done:"\u0627\u0643\u062A\u0645\u0644\u062A \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u064A\u0648\u0645",finished:"\u0642\u0631\u0626\u062A \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{count} / {total} \u062D\u0644\u0642\u0629",browse:"\u0642\u0631\u0627\u0621\u0629 \u062D\u0644\u0642\u0629",mark_read:"\u062A\u0639\u0644\u064A\u0645 \u0643\u0645\u0642\u0631\u0648\u0621\u0629",mark_unread:"\u062A\u0639\u0644\u064A\u0645 \u0643\u063A\u064A\u0631 \u0645\u0642\u0631\u0648\u0621\u0629",read_already:"\u0645\u0642\u0631\u0648\u0621\u0629",next:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",previous:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",kind_text:"\u0645\u0642\u0637\u0639",kind_verses:"\u0627\u0644\u0622\u064A\u0627\u062A \u0627\u0644\u0645\u0630\u0643\u0648\u0631\u0629",kind_chain:"\u0627\u0644\u0623\u0633\u0627\u0646\u064A\u062F",kind_hadith:"\u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0648\u0627\u0644\u062D\u0643\u0645 \u0639\u0644\u064A\u0647\u0627",kind_variant:"\u0623\u0642\u0648\u0627\u0644 \u0623\u062E\u0631\u0649",kind_discussion:"\u0645\u0646\u0627\u0642\u0634\u0629",kind_israiliyyat:"\u0623\u062E\u0628\u0627\u0631 \u0645\u0646\u0642\u0648\u0644\u0629\u060C \u0648\u0645\u0646\u0647\u0627 \u0645\u0627 \u0639\u0646 \u0623\u0647\u0644 \u0627\u0644\u0643\u062A\u0627\u0628",kind_more:"\u0644\u0644\u062A\u0648\u0633\u0639",more_untranslated:"\u0644\u0645 \u064A\u062A\u0631\u062C\u0645 \u0647\u0630\u0627 \u0627\u0644\u0645\u0642\u0637\u0639 \u0628\u0639\u062F.",page:"\u0635 {page}",draft_tr:"\u062A\u0631\u062C\u0645\u0629 \u0623\u0648\u0644\u064A\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647\u0627 \u0645\u0639\u0644\u0645 \u0628\u0639\u062F.",reviewed_tr:"\u062A\u0631\u062C\u0645\u0629 \u0645\u0631\u0627\u062C\u0639\u0629\u060C \u0644\u0645 \u064A\u0639\u062A\u0645\u062F\u0647\u0627 \u0645\u0639\u0644\u0645 \u0628\u0639\u062F.",no_translation:"\u0644\u0645 \u062A\u062A\u0631\u062C\u0645 \u0647\u0630\u0647 \u0627\u0644\u062D\u0644\u0642\u0629 \u0625\u0644\u0649 \u0647\u0630\u0647 \u0627\u0644\u0644\u063A\u0629 \u0628\u0639\u062F.",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0647\u0630\u0647 \u0627\u0644\u0648\u062D\u062F\u0629 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB Anbiya \xBB \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",unavailable:"\u062A\u0639\u0630\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0642\u0635\u0635.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0642\u0635\u0635.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A: {source} ({license}).",source_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {by}\u060C {date} ({license}).",learner:"\u0627\u0644\u0642\u0627\u0631\u0626 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0627: \u0644\u063A\u0629 \u0627\u0644\u0642\u0627\u0631\u0626)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",expand:"\u0641\u062A\u062D \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629",header:"\u0627\u0644\u0631\u0623\u0633",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0645 \u0641\u0642\u0637",header_none:"\u0628\u062F\u0648\u0646",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function Xe(n){let i=(n||"en").split("-")[0];return i in Ze?i:"en"}function H(n,i,e={}){let t=Ze[Xe(n)][i]??Ze.en[i];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var Mt="Halaqa Amiri Quran",jt=22,et=["fr","en","id","ar"],tt=["both","arabic","translation"];function xa(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),i=document.createElement("style");i.id="halaqa-font",i.textContent=`@font-face{font-family:"${Mt}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(i)}var wa=n=>n.replace(/\s*§([^§]+)§\s*/g,`

$1

`).trim();function Nt(n){return n.split(/(﴿[^﴾]*﴾|\{[^}]*\})/).map(i=>/^[﴿{]/.test(i)?r`<span class="verse">${i}</span>`:i)}var R=class extends b{constructor(){super(...arguments);this.module="anbiya";this.labels=H;this._busy=!1;this._quizOpen=!1;this._request=0;this._itemName=e=>{let t=e.replace(/^\w+:/,"");for(let a of this._status?.prophets??[]){let s=a.episodes.find(l=>l.id===t);if(s)return`${a.title} \xB7 ${s.title}`}}}static getConfigElement(){return document.createElement("halaqa-anbiya-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!et.includes(e.language))throw new Error(`language must be one of ${et.join(", ")}`);if(e.display&&!tt.includes(e.display))throw new Error(`display must be one of ${tt.join(", ")}`);N(e);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),xa()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.read_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return this.labels(this._lang,e,t)}_message(e,t={}){let a={type:`halaqa/anbiya/${e}`,module:this.module,...t};return this._config?.learner&&(a.subentry_id=this._config.learner),a}get _language(){return this._config?.language?{language:this._config.language}:{}}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t=await this.hass.callWS(this._message("status",this._language));if(e!==this._request)return;this._status=t,this._error=void 0;let a=t.learner;if(this._stamp=a?.read_entity_id?this.hass.states[a.read_entity_id]?.last_updated:void 0,this._selected===void 0){let s=a?.new??a?.read?.slice(-1)[0]??this._order[0];s&&await this._select(s)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}get _order(){return(this._status?.prophets??[]).flatMap(e=>e.episodes.map(t=>t.id))}async _select(e,t=!1){if(this._selected=e,this._data=void 0,!!this.hass)try{let a=await this.hass.callWS(this._message("episode",{episode:e,...this._language}));if(this._selected!==e)return;this._data=a,t&&(await this.updateComplete,this.renderRoot.querySelector(".episode")?.scrollIntoView({block:"start"}))}catch{this._error="error"}}async _mark(e,t){if(this.hass){this._busy=!0;try{await this.hass.callWS(this._message("mark",{episode:e,read:t})),await this._load()}catch{this._error="error"}finally{this._busy=!1}}}_date(e){return new Date(e+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"})}render(){if(!this._config||!this.hass)return o;if(this._error)return r`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return r`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=A(this._config);return r`
      <ha-card>
        ${a==="none"&&t?.available?o:r`<div class="header">
              ${a==="full"||a==="title"?r`<div class="title">
                    ${this._t("title")}${t&&a==="full"?r` · ${t.name}`:o}
                  </div>`:o}
              <div class="sub">
                ${t?.available?this._t("progress",{count:t.read?.length??0,total:t.total??0}):this._t(t?"unavailable":"no_learner")}
              </div>
            </div>`}
        ${t?.available?r`${this._quizOpen?o:r`${t.done_today?this._renderDone(t):o}
                  ${this._renderBrowse(e.prophets,t)} ${this._renderEpisode(t)}`}
              ${this._renderQuiz()} ${this._renderFooter()}`:o}
      </ha-card>
    `}_renderDone(e){return r`<div class="done">
      <div class="big">✓ ${this._t(e.finished?"finished":"done")}</div>
      ${e.next_date&&!e.finished?r`<div class="sub">
            ${this._t("next_new",{date:this._date(e.next_date)})}
          </div>`:o}
    </div>`}_renderBrowse(e,t){let a=new Set(t.read??[]);return r`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select @change=${s=>this._select(s.target.value)}>
          ${e.map(s=>r`<optgroup label=${s.title}>
                ${s.episodes.map((l,u)=>r`<option value=${l.id} .selected=${l.id===this._selected}>
                      ${a.has(l.id)?"\u2713 ":""}${u+1}. ${l.title}
                    </option>`)}
              </optgroup>`)}
        </select>
      </label>
    </div>`}_renderEpisode(e){if(!this._selected)return o;let t=this._data;if(!t)return r`<div class="message">…</div>`;let{episode:a}=t,s=this._config?.language??e.language,l=t.language!=="ar",u=this._config?.display??"both",c=!l||u!=="translation",_=l&&u!=="arabic",f=this._order,p=f.indexOf(a.id),g=!!e.read?.includes(a.id),x=Number(this._config?.font_size)||jt;return r`
      <div class="episode" style="--halaqa-font-size:${x}px">
        <div class="sub">
          ${t.prophet}
          ${a.id===e.new?r`<span class="badge new">${this._t("today")}</span>`:o}
          ${g?r`<span class="badge">✓ ${this._t("read_already")}</span>`:o}
        </div>
        ${_?r`<div class="name">${a.title}</div>`:o}
        ${c&&a.title_ar?r`<div class="name" lang="ar" dir="rtl">${a.title_ar}</div>`:o}
        ${!l&&s!=="ar"?r`<div class="warn">⚠ ${this._t("no_translation")}</div>`:o}
        ${a.blocks.map(T=>this._renderBlock(T,t.language,c,_))}
        <halaqa-validation
          .hass=${this.hass}
          .items=${[...c?[{key:t.key,language:"ar"}]:[],..._?[{key:t.key,language:t.language}]:[]]}
        ></halaqa-validation>
        <div class="actions">
          <button
            ?disabled=${p<=0}
            aria-label=${this._t("previous")}
            title=${this._t("previous")}
            @click=${()=>this._select(f[p-1],!0)}
          >
            ‹
          </button>
          <button
            class=${g?"":"primary"}
            ?disabled=${this._busy}
            @click=${()=>this._mark(a.id,!g)}
          >
            ${this._t(g?"mark_unread":"mark_read")}
          </button>
          <button
            ?disabled=${p<0||p>=f.length-1}
            aria-label=${this._t("next")}
            title=${this._t("next")}
            @click=${()=>this._select(f[p+1],!0)}
          >
            ›
          </button>
        </div>
      </div>
    `}_renderBlock(e,t,a,s){let l=s&&!e.text,u=r`
      ${l?r`<p class="sub">${this._t("more_untranslated")}</p>`:o}
      ${a||l?r`<p class="ar" lang="ar" dir="rtl">${Nt(wa(e.text_ar))}</p>`:o}
      ${s&&e.text?r`<p class="tr" lang=${t} dir="ltr">${Nt(e.text)}</p>`:o}
    `;if(!e.folded)return u;let c=e.page?` \xB7 ${this._t("page",{page:e.page})}`:"";return r`<details class="block" ?open=${this._config?.expand===!0}>
      <summary>${this._t(`kind_${e.kind}`)}${c}</summary>
      ${u}
    </details>`}_renderQuiz(){return this._config?.quiz===!1?o:r`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${this.module}
        .subentryId=${this._config?.learner}
        .language=${this._config?.display==="arabic"?"ar":this._config?.language}
        .fontSize=${Number(this._config?.font_size)||jt}
        .itemName=${this._itemName}
        @quiz-open=${e=>this._quizOpen=e.detail}
      ></halaqa-quiz>
    </div>`}_renderFooter(){let e=this._data?.provenance.text_ar,t=this._data?.provenance.translations;return r`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        ${e?.source?r`<p>
              ${this._t("source_ar",{source:e.source,license:e.license??"\u2014"})}
              ${e.url?r`<a href=${e.url} target="_blank" rel="noreferrer">Wikisource</a>`:o}
            </p>`:o}
        ${t?.by&&this._data?.language!=="ar"?r`<p>
              ${this._t("source_tr",{by:t.by,date:t.date??"\u2014",license:t.license??"\u2014"})}
            </p>`:o}
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};R.styles=k`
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
    .done {
      padding: 8px 16px;
      text-align: center;
    }
    .done .big {
      color: var(--success-color, #43a047);
      font-size: 1.1em;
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
    .episode {
      padding: 8px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .name {
      font-weight: 500;
      font-size: 1.15em;
    }
    .badge {
      font-size: 0.8em;
      border-radius: 10px;
      padding: 1px 8px;
      margin-inline-start: 6px;
      background: var(--secondary-background-color, #eee);
    }
    .badge.new {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }
    .warn {
      font-size: 0.85em;
      color: var(--warning-color, #b26a00);
    }
    .ar {
      font-family: "${q(Mt)}", "Amiri Quran", "Amiri", serif;
      font-size: var(--halaqa-font-size);
      line-height: 2;
      margin: 0;
      text-align: right;
      white-space: pre-line;
    }
    .tr {
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
    .verse {
      color: var(--primary-color, #03a9f4);
    }
    .block {
      border-inline-start: 3px solid var(--divider-color, #ccc);
      padding-inline-start: 12px;
    }
    .block[open] > p {
      margin-top: 8px;
    }
    summary {
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 0.9em;
      padding: 8px 0;
    }
    .actions {
      display: grid;
      grid-template-columns: 48px 1fr 48px;
      gap: 8px;
    }
    button {
      font: inherit;
      cursor: pointer;
      height: 44px;
      border-radius: 22px;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-text-color);
    }
    button.primary {
      background: var(--primary-color, #03a9f4);
      border-color: transparent;
      color: var(--text-primary-color, #fff);
      font-weight: 500;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .quiz {
      padding: 8px 16px;
    }
    .footer {
      padding: 4px 16px 8px;
    }
    .footer p {
      margin: 4px 0;
      font-size: 0.8em;
      color: var(--secondary-text-color);
      overflow-wrap: anywhere;
    }
  `,d([m({attribute:!1})],R.prototype,"hass",2),d([h()],R.prototype,"_config",2),d([h()],R.prototype,"_status",2),d([h()],R.prototype,"_data",2),d([h()],R.prototype,"_selected",2),d([h()],R.prototype,"_error",2),d([h()],R.prototype,"_busy",2),d([h()],R.prototype,"_quizOpen",2),R=d([v("halaqa-anbiya-card")],R);var D=class extends b{constructor(){super(...arguments);this.module="anbiya";this._learners=[];this._label=e=>e.name==="quiz"?K(this.hass?.language,"quiz_option"):H(this.hass?.language,e.name)}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/anbiya/status",module:this.module});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language,t=(a,s)=>({name:a,selector:{select:{mode:"dropdown",options:s}}});return[t("learner",this._learners.map(a=>({value:a.subentry_id,label:a.name}))),t("language",et.map(a=>({value:a,label:H(e,`lang_${a}`)}))),{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},t("display",tt.map(a=>({value:a,label:H(e,`display_${a}`)}))),{name:"expand",selector:{boolean:{}}},{name:"quiz",selector:{boolean:{}}},M(a=>H(e,`header_${a}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])t[a]||delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?o:r`<ha-form
      .hass=${this.hass}
      .data=${{display:"both",expand:!1,quiz:!0,header:A(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};d([m({attribute:!1})],D.prototype,"hass",2),d([h()],D.prototype,"_config",2),d([h()],D.prototype,"_learners",2),D=d([v("halaqa-anbiya-card-editor")],D);function at(n,i,e){window.customCards=window.customCards||[],!window.customCards.some(t=>t.type===n)&&window.customCards.push({type:n,name:i,get description(){let t=document.querySelector("home-assistant")?.hass;return e(t?.locale?.language??t?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"})}at("halaqa-anbiya-card","Halaqa Anbiya",H);var ka={en:{description:"Read the life of the Prophet Muhammad \uFDFA by Ibn Kathir, episode by episode.",title:"Life of the Prophet \uFDFA",no_learner:"You do not follow this module yet: add a \xAB Sira \xBB device in the integration settings.",unavailable:"The text could not be read.",error:"Could not load the text."},fr:{description:"Lire la vie du Proph\xE8te Muhammad \uFDFA par Ibn Kathir, \xE9pisode par \xE9pisode.",title:"Vie du Proph\xE8te \uFDFA",no_learner:"Vous ne suivez pas encore ce module : ajoutez un \xE9quipement \xAB Sira \xBB dans les param\xE8tres de l'int\xE9gration.",unavailable:"Le texte n'a pas pu \xEAtre lu.",error:"Impossible de charger le texte."},id:{description:"Membaca riwayat hidup Nabi Muhammad \uFDFA karya Ibnu Katsir, episode demi episode.",title:"Riwayat hidup Nabi \uFDFA",no_learner:"Anda belum mengikuti modul ini: tambahkan perangkat \xAB Sira \xBB di pengaturan integrasi.",unavailable:"Teks tidak dapat dibaca.",error:"Teks tidak dapat dimuat."},ar:{description:"\u0642\u0631\u0627\u0621\u0629 \u0633\u064A\u0631\u0629 \u0627\u0644\u0646\u0628\u064A \u0645\u062D\u0645\u062F \uFDFA \u0644\u0627\u0628\u0646 \u0643\u062B\u064A\u0631\u060C \u062D\u0644\u0642\u0629 \u062D\u0644\u0642\u0629.",title:"\u0633\u064A\u0631\u0629 \u0627\u0644\u0646\u0628\u064A \uFDFA",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0647\u0630\u0647 \u0627\u0644\u0648\u062D\u062F\u0629 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB Sira \xBB \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",unavailable:"\u062A\u0639\u0630\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0646\u0635.",error:"\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0646\u0635."}};function it(n,i,e={}){return ka[Xe(n)][i]??H(n,i,e)}var we=class extends R{constructor(){super(...arguments);this.module="sira";this.labels=it}static getConfigElement(){return document.createElement("halaqa-sira-card-editor")}};we=d([v("halaqa-sira-card")],we);var ke=class extends D{constructor(){super(...arguments);this.module="sira"}};ke=d([v("halaqa-sira-card-editor")],ke);at("halaqa-sira-card","Halaqa Sira",it);var It="Halaqa Amiri Quran",_e=["ar","fr","en","id"],za=["fiqh","anbiya","sira","tafsir","hadith","tajweed"];function Sa(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),i=document.createElement("style");i.id="halaqa-font",i.textContent=`@font-face{font-family:"${It}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(i)}var S=class extends b{constructor(){super(...arguments);this._allowed=!1;this._surahs=[];this._language="";this._surah=1;this._remainingOnly=!0;this._started=!1;this._request=0}setConfig(e){if(e.language&&!_e.includes(e.language))throw new Error(`language must be one of ${_e.join(", ")}`);this._config=e,e.language&&(this._language=e.language)}static getStubConfig(){return{}}static getConfigForm(){let e=document.querySelector("home-assistant")?.hass?.language;return{schema:[{name:"language",selector:{select:{mode:"dropdown",options:_e.map(t=>({value:t,label:Z(e,`lang_${t}`)}))}}}],computeLabel:()=>Z(e,"language")}}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Sa()}updated(e){if(!(!e.has("hass")||!this.hass||!this._config||this._started)){if(this._started=!0,!this._language){let t=(this._ui??"").split("-")[0];this._language=_e.includes(t)?t:"en"}this._loadSummary()}}get _ui(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return Z(this._ui,e,t)}async _loadSummary(){try{let[e,t]=await Promise.all([this.hass.callWS({type:"halaqa/validation/summary"}),this._surahs.length?void 0:this.hass.callWS({type:"halaqa/index"})]);this._corpora=e.corpora,this._allowed=e.can_validate,t&&(this._surahs=t.surahs),this._error=void 0}catch(e){this._error=e?.code==="not_loaded"?"not_loaded":"error"}}async _open(e){this._corpus=e,await this._loadItems()}_close(){this._request++,this._corpus=void 0,this._items=void 0,this._current=void 0,this._detail=void 0,this._loadSummary()}_languageOf(e){return e.module==="tajweed"?"ar":this._language}async _loadItems(){let e=this._corpus;if(!e||!this.hass)return;let t=++this._request;this._items=void 0,this._current=void 0,this._detail=void 0;let a=[];try{a=(await this.hass.callWS({type:"halaqa/validation/items",corpus:e.module==="tafsir"?`${e.id}:${this._surah}`:e.id,language:this._languageOf(e)})).items}catch{}if(t!==this._request)return;this._items=a;let s=this._shown[0];s&&await this._show(s.key)}get _shown(){return(this._items??[]).filter(e=>!this._remainingOnly||!Oe.includes(e.status)||e.key===this._current)}async _show(e){if(this._current=e,this._detail=void 0,!(!e||!this.hass||!this._corpus))try{let t=await this.hass.callWS({type:"halaqa/validation/item",key:e,language:this._languageOf(this._corpus)});this._current===e&&(this._detail=t)}catch{this._current===e&&(this._error="error")}}_changed(e){let{key:t,state:a}=e.detail,s=this._shown,l=s[s.findIndex(u=>u.key===t)+1];this._items=this._items?.map(u=>u.key===t?{...u,status:a.status}:u),t===this._current&&a.status!=="draft"&&l&&this._show(l.key)}_name(e){let t=`theme_${e.id.split(":")[1]}`;if(e.module==="tajweed")return this._t(t)??e.id;let a=(this._ui??"en").split("-")[0],{titles:s}=e;return s[a]??s.en??s.fr??s.ar??e.id}render(){return!this._config||!this.hass?o:r`<ha-card>
      <div class="content">
        <div class="title">${this._t("title")}</div>
        ${this._error?r`<div>${this._t(this._error)}</div>`:this._corpora?this._corpus?this._renderCorpus(this._corpus):this._renderSummary(this._corpora):r`<div>…</div>`}
      </div>
    </ha-card>`}_renderLanguage(e){return r`<label>
      <span>${this._t("language")}</span>
      <select
        @change=${t=>{this._language=t.target.value,e()}}
      >
        ${_e.map(t=>r`<option value=${t} ?selected=${t===this._language}>
              ${this._t(`lang_${t}`)}
            </option>`)}
      </select>
    </label>`}_renderSummary(e){return r`
      ${this._renderLanguage(()=>{})}
      ${this._allowed?o:r`<div class="sub">${this._t("not_allowed")}</div>`}
      ${za.map(t=>{let a=e.filter(s=>s.module===t);return a.length?r`<div class="module">${this._t(`module_${t}`)}</div>
              ${a.map(s=>this._renderRow(s))}`:o})}
    `}_renderRow(e){let t=e.languages[this._languageOf(e)],a=t?t.validated+t.source:0,s=t?.total,l=u=>s?100*u/s:0;return r`<button
      class="row"
      ?disabled=${!this._allowed||!t}
      @click=${()=>this._open(e)}
    >
      <span class="name">${this._name(e)}</span>
      <span class="count"
        >${t?s?this._t("progress",{done:a,total:s}):this._t("checked",{done:a+t.reviewed}):"\u2014"}</span
      >
      ${s?r`<span class="bar" aria-hidden="true"
            ><span class="ok" style="width:${l(a)}%"></span
            ><span class="half" style="width:${l(t.reviewed)}%"></span
          ></span>`:o}
    </button>`}_renderCorpus(e){return r`
      <div class="head">
        <button @click=${()=>this._close()}>${this._t("back")}</button>
        <span class="name">${this._name(e)}</span>
      </div>
      ${e.module==="tajweed"?o:this._renderLanguage(()=>void this._loadItems())}
      ${e.module==="tafsir"?r`<label>
            <span>${this._t("surah")}</span>
            <select
              @change=${t=>{this._surah=Number(t.target.value),this._loadItems()}}
            >
              ${this._surahs.map(t=>r`<option value=${t.number} ?selected=${t.number===this._surah}>
                    ${t.number}. ${t.name} · ${t.name_ar}
                  </option>`)}
            </select>
          </label>`:o}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this._remainingOnly}
          @change=${t=>{this._remainingOnly=t.target.checked,!this._current&&this._shown[0]&&this._show(this._shown[0].key)}}
        />
        <span>${this._t("remaining_only")}</span>
      </label>
      ${this._renderWalk(e)}
    `}_renderWalk(e){if(!this._items)return r`<div>…</div>`;if(!this._items.length)return r`<div>${this._t("empty")}</div>`;let t=this._shown;if(!t.length)return r`<div class="ok-text">✓ ${this._t("all_done")}</div>`;let a=t.findIndex(s=>s.key===this._current);return r`
      <div class="nav">
        <button ?disabled=${a<=0} @click=${()=>this._show(t[a-1]?.key)}>
          ${this._t("previous")}
        </button>
        <select
          aria-label=${this._t("choose")}
          .value=${this._current??""}
          @change=${s=>this._show(s.target.value)}
        >
          ${t.map(s=>r`<option value=${s.key} ?selected=${s.key===this._current}>
                ${Oe.includes(s.status)?"\u2713 ":""}${s.title}
              </option>`)}
        </select>
        <button
          ?disabled=${a<0||a>=t.length-1}
          @click=${()=>this._show(t[a+1]?.key)}
        >
          ${this._t("next")}
        </button>
      </div>
      <div class="sub center">${this._t("position",{n:a+1,total:t.length})}</div>
      ${this._detail?this._renderDetail(this._detail):r`<div>…</div>`}
      ${this._current?r`<halaqa-validation
            expanded
            .hass=${this.hass}
            .items=${[{key:this._current,language:this._languageOf(e)}]}
            @halaqa-validation-changed=${this._changed}
          ></halaqa-validation>`:o}
    `}_renderDetail(e){let{theme:t}=e,a=e.language==="ar"?"rtl":"ltr";return r`
      ${e.verses&&t?r`<p
            class="ar page"
            lang="ar"
            dir="rtl"
            style="background:${t.background??"none"};color:${t.text_color??"inherit"}"
          >
            ${e.verses.map(s=>r`${s.segments.map(([l,u])=>{let c=u?t.colors[u]:null;return c?r`<span style="color:${c}">${l}</span>`:l})}<span>&nbsp;۝${O(s.ayah)} </span>`)}
          </p>`:o}
      ${e.text_ar?r`<p class="ar" lang="ar" dir="rtl">${e.text_ar}</p>`:o}
      ${e.text?r`<p class="tr" lang=${e.language} dir="ltr">${e.text}</p>`:o}
      ${e.items?.length?r`<ol lang=${e.language} dir=${a}>
            ${e.items.map(s=>r`<li>${s}</li>`)}
          </ol>`:o}
      ${e.explanation?r`<details>
            <summary>${this._t("explanation")}</summary>
            <p class="tr" lang=${e.language} dir=${a}>${e.explanation}</p>
          </details>`:o}
      ${e.notes_ar?.length?r`<details>
            <summary>${this._t("notes_ar")}</summary>
            <ul lang="ar" dir="rtl">
              ${e.notes_ar.map(s=>r`<li>${s}</li>`)}
            </ul>
          </details>`:o}
    `}};S.styles=k`
    ha-card {
      overflow: hidden;
    }
    .content {
      padding: 12px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .title {
      font-size: 1.2em;
      font-weight: 500;
    }
    .sub,
    .count,
    summary,
    label {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .center {
      text-align: center;
    }
    .module {
      font-weight: 500;
      margin-top: 8px;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    label.check {
      flex-direction: row;
      align-items: center;
      gap: 8px;
    }
    select {
      font: inherit;
      min-width: 0;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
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
      cursor: default;
      opacity: 0.6;
    }
    .row {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 6px 12px;
      text-align: start;
      border-radius: 12px;
      padding: 10px 12px;
    }
    .bar {
      grid-column: 1 / -1;
      display: flex;
      height: 6px;
      border-radius: 3px;
      overflow: hidden;
      background: var(--divider-color, #ddd);
    }
    .ok {
      background: var(--success-color, #43a047);
    }
    .half {
      background: var(--success-color, #43a047);
      opacity: 0.45;
    }
    .ok-text {
      color: var(--success-color, #43a047);
    }
    .head {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .name {
      font-weight: 500;
    }
    .nav {
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 8px;
    }
    .ar {
      font-family: "${q(It)}", "Amiri Quran", "Amiri", serif;
      font-size: 22px;
      line-height: 2;
      margin: 0;
      white-space: pre-line;
    }
    .page {
      white-space: normal;
      padding: 8px 12px;
      border-radius: 8px;
    }
    .tr {
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
    ol,
    ul {
      margin: 0;
      padding-inline-start: 24px;
    }
    summary {
      cursor: pointer;
    }
  `,d([m({attribute:!1})],S.prototype,"hass",2),d([h()],S.prototype,"_config",2),d([h()],S.prototype,"_corpora",2),d([h()],S.prototype,"_allowed",2),d([h()],S.prototype,"_surahs",2),d([h()],S.prototype,"_language",2),d([h()],S.prototype,"_corpus",2),d([h()],S.prototype,"_surah",2),d([h()],S.prototype,"_items",2),d([h()],S.prototype,"_current",2),d([h()],S.prototype,"_detail",2),d([h()],S.prototype,"_remainingOnly",2),d([h()],S.prototype,"_error",2),S=d([v("halaqa-validation-card")],S);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-validation-card")||window.customCards.push({type:"halaqa-validation-card",name:"Halaqa Validation",get description(){let n=document.querySelector("home-assistant")?.hass;return Z(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});
