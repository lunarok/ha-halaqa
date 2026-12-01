var je=Object.defineProperty;var qe=Object.getOwnPropertyDescriptor;var u=(n,s,e,t)=>{for(var a=t>1?void 0:t?qe(s,e):s,r=n.length-1,i;r>=0;r--)(i=n[r])&&(a=(t?i(s,e,a):i(a))||a);return t&&a&&je(s,e,a),a};var V=globalThis,Q=V.ShadowRoot&&(V.ShadyCSS===void 0||V.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,X=Symbol(),ge=new WeakMap,M=class{constructor(s,e,t){if(this._$cssResult$=!0,t!==X)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=e}get styleSheet(){let s=this.o,e=this.t;if(Q&&s===void 0){let t=e!==void 0&&e.length===1;t&&(s=ge.get(e)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),t&&ge.set(e,s))}return s}toString(){return this.cssText}},j=n=>new M(typeof n=="string"?n:n+"",void 0,X),U=(n,...s)=>{let e=n.length===1?n[0]:s.reduce((t,a,r)=>t+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+n[r+1],n[0]);return new M(e,n,X)},me=(n,s)=>{if(Q)n.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of s){let t=document.createElement("style"),a=V.litNonce;a!==void 0&&t.setAttribute("nonce",a),t.textContent=e.cssText,n.appendChild(t)}},ee=Q?n=>n:n=>n instanceof CSSStyleSheet?(s=>{let e="";for(let t of s.cssRules)e+=t.cssText;return j(e)})(n):n;var{is:Ne,defineProperty:Le,getOwnPropertyDescriptor:Me,getOwnPropertyNames:Ue,getOwnPropertySymbols:He,getPrototypeOf:Oe}=Object,G=globalThis,_e=G.trustedTypes,Ie=_e?_e.emptyScript:"",De=G.reactiveElementPolyfillSupport,H=(n,s)=>n,O={toAttribute(n,s){switch(s){case Boolean:n=n?Ie:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,s){let e=n;switch(s){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},K=(n,s)=>!Ne(n,s),fe={attribute:!0,type:String,converter:O,reflect:!1,useDefault:!1,hasChanged:K};Symbol.metadata??=Symbol("metadata"),G.litPropertyMetadata??=new WeakMap;var x=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,e=fe){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(s,e),!e.noAccessor){let t=Symbol(),a=this.getPropertyDescriptor(s,t,e);a!==void 0&&Le(this.prototype,s,a)}}static getPropertyDescriptor(s,e,t){let{get:a,set:r}=Me(this.prototype,s)??{get(){return this[e]},set(i){this[e]=i}};return{get:a,set(i){let o=a?.call(this);r?.call(this,i),this.requestUpdate(s,o,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??fe}static _$Ei(){if(this.hasOwnProperty(H("elementProperties")))return;let s=Oe(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(H("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(H("properties"))){let e=this.properties,t=[...Ue(e),...He(e)];for(let a of t)this.createProperty(a,e[a])}let s=this[Symbol.metadata];if(s!==null){let e=litPropertyMetadata.get(s);if(e!==void 0)for(let[t,a]of e)this.elementProperties.set(t,a)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let a=this._$Eu(e,t);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let e=[];if(Array.isArray(s)){let t=new Set(s.flat(1/0).reverse());for(let a of t)e.unshift(ee(a))}else s!==void 0&&e.push(ee(s));return e}static _$Eu(s,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(s.set(t,this[t]),delete this[t]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return me(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,e,t){this._$AK(s,t)}_$ET(s,e){let t=this.constructor.elementProperties.get(s),a=this.constructor._$Eu(s,t);if(a!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:O).toAttribute(e,t.type);this._$Em=s,r==null?this.removeAttribute(a):this.setAttribute(a,r),this._$Em=null}}_$AK(s,e){let t=this.constructor,a=t._$Eh.get(s);if(a!==void 0&&this._$Em!==a){let r=t.getPropertyOptions(a),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:O;this._$Em=a;let o=i.fromAttribute(e,r.type);this[a]=o??this._$Ej?.get(a)??o,this._$Em=null}}requestUpdate(s,e,t,a=!1,r){if(s!==void 0){let i=this.constructor;if(a===!1&&(r=this[s]),t??=i.getPropertyOptions(s),!((t.hasChanged??K)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(i._$Eu(s,t))))return;this.C(s,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,e,{useDefault:t,reflect:a,wrapped:r},i){t&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,i??e??this[s]),r!==!0||i!==void 0)||(this._$AL.has(s)||(this.hasUpdated||t||(e=void 0),this._$AL.set(s,e)),a===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,r]of this._$Ep)this[a]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[a,r]of t){let{wrapped:i}=r,o=this[a];i!==!0||this._$AL.has(a)||o===void 0||this.C(a,void 0,r,o)}}let s=!1,e=this._$AL;try{s=this.shouldUpdate(e),s?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw s=!1,this._$EM(),t}s&&this._$AE(e)}willUpdate(s){}_$AE(s){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(s){}firstUpdated(s){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[H("elementProperties")]=new Map,x[H("finalized")]=new Map,De?.({ReactiveElement:x}),(G.reactiveElementVersions??=[]).push("2.1.2");var oe=globalThis,ye=n=>n,J=oe.trustedTypes,ve=J?J.createPolicy("lit-html",{createHTML:n=>n}):void 0,Se="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,ke="?"+S,Be=`<${ke}>`,P=document,D=()=>P.createComment(""),B=n=>n===null||typeof n!="object"&&typeof n!="function",le=Array.isArray,We=n=>le(n)||typeof n?.[Symbol.iterator]=="function",te=`[ 	
\f\r]`,I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,be=/-->/g,$e=/>/g,z=RegExp(`>|${te}(?:([^\\s"'>=/]+)(${te}*=${te}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xe=/'/g,we=/"/g,Ee=/^(?:script|style|textarea|title)$/i,de=n=>(s,...e)=>({_$litType$:n,strings:s,values:e}),l=de(1),ht=de(2),ct=de(3),T=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Ae=new WeakMap,C=P.createTreeWalker(P,129);function ze(n,s){if(!le(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ve!==void 0?ve.createHTML(s):s}var Fe=(n,s)=>{let e=n.length-1,t=[],a,r=s===2?"<svg>":s===3?"<math>":"",i=I;for(let o=0;o<e;o++){let d=n[o],g,m,c=-1,b=0;for(;b<d.length&&(i.lastIndex=b,m=i.exec(d),m!==null);)b=i.lastIndex,i===I?m[1]==="!--"?i=be:m[1]!==void 0?i=$e:m[2]!==void 0?(Ee.test(m[2])&&(a=RegExp("</"+m[2],"g")),i=z):m[3]!==void 0&&(i=z):i===z?m[0]===">"?(i=a??I,c=-1):m[1]===void 0?c=-2:(c=i.lastIndex-m[2].length,g=m[1],i=m[3]===void 0?z:m[3]==='"'?we:xe):i===we||i===xe?i=z:i===be||i===$e?i=I:(i=z,a=void 0);let $=i===z&&n[o+1].startsWith("/>")?" ":"";r+=i===I?d+Be:c>=0?(t.push(g),d.slice(0,c)+Se+d.slice(c)+S+$):d+S+(c===-2?o:$)}return[ze(n,r+(n[e]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),t]},W=class n{constructor({strings:s,_$litType$:e},t){let a;this.parts=[];let r=0,i=0,o=s.length-1,d=this.parts,[g,m]=Fe(s,e);if(this.el=n.createElement(g,t),C.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(a=C.nextNode())!==null&&d.length<o;){if(a.nodeType===1){if(a.hasAttributes())for(let c of a.getAttributeNames())if(c.endsWith(Se)){let b=m[i++],$=a.getAttribute(c).split(S),E=/([.?@])?(.*)/.exec(b);d.push({type:1,index:r,name:E[2],strings:$,ctor:E[1]==="."?ae:E[1]==="?"?re:E[1]==="@"?ne:N}),a.removeAttribute(c)}else c.startsWith(S)&&(d.push({type:6,index:r}),a.removeAttribute(c));if(Ee.test(a.tagName)){let c=a.textContent.split(S),b=c.length-1;if(b>0){a.textContent=J?J.emptyScript:"";for(let $=0;$<b;$++)a.append(c[$],D()),C.nextNode(),d.push({type:2,index:++r});a.append(c[b],D())}}}else if(a.nodeType===8)if(a.data===ke)d.push({type:2,index:r});else{let c=-1;for(;(c=a.data.indexOf(S,c+1))!==-1;)d.push({type:7,index:r}),c+=S.length-1}r++}}static createElement(s,e){let t=P.createElement("template");return t.innerHTML=s,t}};function q(n,s,e=n,t){if(s===T)return s;let a=t!==void 0?e._$Co?.[t]:e._$Cl,r=B(s)?void 0:s._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),r===void 0?a=void 0:(a=new r(n),a._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=a:e._$Cl=a),a!==void 0&&(s=q(n,a._$AS(n,s.values),a,t)),s}var se=class{constructor(s,e){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:e},parts:t}=this._$AD,a=(s?.creationScope??P).importNode(e,!0);C.currentNode=a;let r=C.nextNode(),i=0,o=0,d=t[0];for(;d!==void 0;){if(i===d.index){let g;d.type===2?g=new F(r,r.nextSibling,this,s):d.type===1?g=new d.ctor(r,d.name,d.strings,this,s):d.type===6&&(g=new ie(r,this,s)),this._$AV.push(g),d=t[++o]}i!==d?.index&&(r=C.nextNode(),i++)}return C.currentNode=P,a}p(s){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(s,t,e),e+=t.strings.length-2):t._$AI(s[e])),e++}},F=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,e,t,a){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=s,this._$AB=e,this._$AM=t,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,e=this._$AM;return e!==void 0&&s?.nodeType===11&&(s=e.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,e=this){s=q(this,s,e),B(s)?s===h||s==null||s===""?(this._$AH!==h&&this._$AR(),this._$AH=h):s!==this._$AH&&s!==T&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):We(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==h&&B(this._$AH)?this._$AA.nextSibling.data=s:this.T(P.createTextNode(s)),this._$AH=s}$(s){let{values:e,_$litType$:t}=s,a=typeof t=="number"?this._$AC(s):(t.el===void 0&&(t.el=W.createElement(ze(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===a)this._$AH.p(e);else{let r=new se(a,this),i=r.u(this.options);r.p(e),this.T(i),this._$AH=r}}_$AC(s){let e=Ae.get(s.strings);return e===void 0&&Ae.set(s.strings,e=new W(s)),e}k(s){le(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,a=0;for(let r of s)a===e.length?e.push(t=new n(this.O(D()),this.O(D()),this,this.options)):t=e[a],t._$AI(r),a++;a<e.length&&(this._$AR(t&&t._$AB.nextSibling,a),e.length=a)}_$AR(s=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);s!==this._$AB;){let t=ye(s).nextSibling;ye(s).remove(),s=t}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},N=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,e,t,a,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=s,this.name=e,this._$AM=a,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=h}_$AI(s,e=this,t,a){let r=this.strings,i=!1;if(r===void 0)s=q(this,s,e,0),i=!B(s)||s!==this._$AH&&s!==T,i&&(this._$AH=s);else{let o=s,d,g;for(s=r[0],d=0;d<r.length-1;d++)g=q(this,o[t+d],e,d),g===T&&(g=this._$AH[d]),i||=!B(g)||g!==this._$AH[d],g===h?s=h:s!==h&&(s+=(g??"")+r[d+1]),this._$AH[d]=g}i&&!a&&this.j(s)}j(s){s===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},ae=class extends N{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===h?void 0:s}},re=class extends N{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==h)}},ne=class extends N{constructor(s,e,t,a,r){super(s,e,t,a,r),this.type=5}_$AI(s,e=this){if((s=q(this,s,e,0)??h)===T)return;let t=this._$AH,a=s===h&&t!==h||s.capture!==t.capture||s.once!==t.once||s.passive!==t.passive,r=s!==h&&(t===h||a);a&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},ie=class{constructor(s,e,t){this.element=s,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(s){q(this,s)}};var Ve=oe.litHtmlPolyfillSupport;Ve?.(W,F),(oe.litHtmlVersions??=[]).push("3.3.3");var Ce=(n,s,e)=>{let t=e?.renderBefore??s,a=t._$litPart$;if(a===void 0){let r=e?.renderBefore??null;t._$litPart$=a=new F(s.insertBefore(D(),r),r,void 0,e??{})}return a._$AI(n),a};var he=globalThis,y=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Ce(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return T}};y._$litElement$=!0,y.finalized=!0,he.litElementHydrateSupport?.({LitElement:y});var Qe=he.litElementPolyfillSupport;Qe?.({LitElement:y});(he.litElementVersions??=[]).push("4.2.2");var R=n=>(s,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(n,s)}):customElements.define(n,s)};var Ge={attribute:!0,type:String,converter:O,reflect:!1,hasChanged:K},Ke=(n=Ge,s,e)=>{let{kind:t,metadata:a}=e,r=globalThis.litPropertyMetadata.get(a);if(r===void 0&&globalThis.litPropertyMetadata.set(a,r=new Map),t==="setter"&&((n=Object.create(n)).wrapped=!0),r.set(e.name,n),t==="accessor"){let{name:i}=e;return{set(o){let d=s.get.call(this);s.set.call(this,o),this.requestUpdate(i,d,n,!0,o)},init(o){return o!==void 0&&this.C(i,void 0,n,o),o}}}if(t==="setter"){let{name:i}=e;return function(o){let d=this[i];s.call(this,o),this.requestUpdate(i,d,n,!0,o)}}throw Error("Unsupported decorator location: "+t)};function w(n){return(s,e)=>typeof e=="object"?Ke(n,s,e):((t,a,r)=>{let i=a.hasOwnProperty(r);return a.constructor.createProperty(r,t),i?Object.getOwnPropertyDescriptor(a,r):void 0})(n,s,e)}function p(n){return w({...n,state:!0,attribute:!1})}var ce={en:{translation:"Translation shown under each verse",no_translation:"None (Arabic only)",downloading:"Downloading the translation ({progress}/{total})\u2026",translation_error:"The translation could not be downloaded.",translation_credit:"Translation: {title}, version {version}, {source}. Unchanged text.",footnotes:"Notes",surah:"Surah",description:"Read today's portion of the Quran with tajweed colours.",height:"Page height (px, default: 15 lines)",page:"Page",juz:"Juz",portion:"Today's portion: pages {from} to {to}",portion_one:"Today's portion: page {from}",portion_done:"Today's portion is read",khatm_done:"Khatm completed",mark_read:"Mark as read",mark_read_to:"Mark as read up to page {page}",already_read:"Already read",my_page:"My page",previous:"Previous page",next:"Next page",legend:"Legend",no_rule:"No tajweed rule on this page.",generated:"Tajweed colours are generated by software: check them against a printed mushaf before teaching.",no_learner:"You are not a Halaqa learner yet: add one in the integration settings to track your reading.",not_loaded:"Halaqa is not set up.",error:"Could not load the page.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",show_legend:"Show the legend"},fr:{translation:"Traduction affich\xE9e sous chaque verset",no_translation:"Aucune (arabe seul)",downloading:"T\xE9l\xE9chargement de la traduction ({progress}/{total})\u2026",translation_error:"La traduction n'a pas pu \xEAtre t\xE9l\xE9charg\xE9e.",translation_credit:"Traduction : {title}, version {version}, {source}. Texte non modifi\xE9.",footnotes:"Notes",surah:"Sourate",description:"Lire la portion du jour du Coran avec les couleurs du tajwid.",height:"Hauteur de la page (px, par d\xE9faut : 15 lignes)",page:"Page",juz:"Juz",portion:"Portion du jour : pages {from} \xE0 {to}",portion_one:"Portion du jour : page {from}",portion_done:"Portion du jour lue",khatm_done:"Khatm termin\xE9",mark_read:"Marquer comme lu",mark_read_to:"Marquer comme lu jusqu'\xE0 la page {page}",already_read:"D\xE9j\xE0 lu",my_page:"Ma page",previous:"Page pr\xE9c\xE9dente",next:"Page suivante",legend:"L\xE9gende",no_rule:"Aucune r\xE8gle de tajwid sur cette page.",generated:"Les couleurs du tajwid sont g\xE9n\xE9r\xE9es par programme : \xE0 comparer au mushaf papier avant tout usage en cours.",no_learner:"Vous n'\xEAtes pas encore lecteur Halaqa : ajoutez-vous dans les param\xE8tres de l'int\xE9gration pour suivre votre lecture.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger la page.",sources:"Sources",learner:"Lecteur (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me du lecteur)",font_size:"Taille du texte arabe (px)",show_legend:"Afficher la l\xE9gende"},ar:{translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629",no_translation:"\u0628\u0644\u0627 \u062A\u0631\u062C\u0645\u0629 (\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637)",downloading:"\u062C\u0627\u0631\u064D \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629 ({progress}/{total})\u2026",translation_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629.",translation_credit:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {title}\u060C \u0627\u0644\u0625\u0635\u062F\u0627\u0631 {version}\u060C {source}. \u0646\u0635 \u063A\u064A\u0631 \u0645\u0639\u062F\u064E\u0651\u0644.",footnotes:"\u062D\u0648\u0627\u0634\u064D",surah:"\u0633\u0648\u0631\u0629",description:"\u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645 \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646 \u0628\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F.",height:"\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0635\u0641\u062D\u0629 (px\u060C \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0661\u0665 \u0633\u0637\u0631\u064B\u0627)",page:"\u0635\u0641\u062D\u0629",juz:"\u062C\u0632\u0621",portion:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0645\u0646 \u0635\u0641\u062D\u0629 {from} \u0625\u0644\u0649 {to}",portion_one:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0635\u0641\u062D\u0629 {from}",portion_done:"\u062A\u0645\u0651\u062A \u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645",khatm_done:"\u062A\u0645\u0651\u062A \u0627\u0644\u062E\u062A\u0645\u0629",mark_read:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629",mark_read_to:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u062D\u062A\u0649 \u0635\u0641\u062D\u0629 {page}",already_read:"\u0645\u0642\u0631\u0648\u0621\u0629",my_page:"\u0635\u0641\u062D\u062A\u064A",previous:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",next:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",legend:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",no_rule:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062D\u0643\u0627\u0645 \u062A\u062C\u0648\u064A\u062F \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.",generated:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F \u0645\u0648\u0644\u0651\u062F\u0629 \u0622\u0644\u064A\u064B\u0627: \u062A\u064F\u0631\u0627\u062C\u064E\u0639 \u0639\u0644\u0649 \u0645\u0635\u062D\u0641 \u0645\u0637\u0628\u0648\u0639 \u0642\u0628\u0644 \u0627\u0633\u062A\u0639\u0645\u0627\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062A\u0639\u0644\u064A\u0645.",no_learner:"\u0644\u0633\u062A \u0642\u0627\u0631\u0626\u064B\u0627 \u0641\u064A \u062D\u0644\u0642\u0629 \u0628\u0639\u062F: \u0623\u0636\u0641 \u0646\u0641\u0633\u0643 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0642\u0631\u0627\u0621\u062A\u0643.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0642\u0627\u0631\u0626 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0627\u0644\u064A)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0642\u0627\u0631\u0626)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",show_legend:"\u0625\u0638\u0647\u0627\u0631 \u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646"},id:{translation:"Terjemahan di bawah setiap ayat",no_translation:"Tidak ada (hanya bahasa Arab)",downloading:"Mengunduh terjemahan ({progress}/{total})\u2026",translation_error:"Terjemahan tidak dapat diunduh.",translation_credit:"Terjemahan: {title}, versi {version}, {source}. Teks tidak diubah.",footnotes:"Catatan",surah:"Surah",description:"Baca bacaan Al-Qur'an hari ini dengan warna tajwid.",height:"Tinggi halaman (px, bawaan: 15 baris)",page:"Halaman",juz:"Juz",portion:"Bacaan hari ini: halaman {from} sampai {to}",portion_one:"Bacaan hari ini: halaman {from}",portion_done:"Bacaan hari ini sudah selesai",khatm_done:"Khatam selesai",mark_read:"Tandai sudah dibaca",mark_read_to:"Tandai sudah dibaca sampai halaman {page}",already_read:"Sudah dibaca",my_page:"Halaman saya",previous:"Halaman sebelumnya",next:"Halaman berikutnya",legend:"Keterangan",no_rule:"Tidak ada hukum tajwid di halaman ini.",generated:"Warna tajwid dibuat oleh program: periksa dengan mushaf cetak sebelum dipakai mengajar.",no_learner:"Anda belum menjadi pembaca Halaqa: tambahkan diri Anda di pengaturan integrasi untuk mencatat bacaan.",not_loaded:"Halaqa belum diatur.",error:"Halaman tidak dapat dimuat.",sources:"Sumber",learner:"Pembaca (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema pembaca)",font_size:"Ukuran teks Arab (px)",show_legend:"Tampilkan keterangan"}};function ue(n){let s=(n||"en").split("-")[0];return s in ce?s:"en"}function v(n,s,e={}){let t=ce[ue(n)][s]??ce.en[s];for(let[a,r]of Object.entries(e))t=t.replace(`{${a}}`,String(r));return t}var Je="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function L(n){return String(n).replace(/\d/g,s=>Je[Number(s)])}var Pe=["quran_com","nuraniyah","indonesia"];async function Ye(){if(customElements.get("ha-form")||!window.loadCardHelpers)return;await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.()}var A=class extends y{constructor(){super(...arguments);this._learners=[];this._themeNames={};this._quranTranslations=[];this._label=e=>v(this.hass?.language,e.name)}setConfig(e){this._config=e}async firstUpdated(){if(await Ye(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/learners"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}try{let e=await this.hass.callWS({type:"frontend/get_translations",language:this.hass.language,category:"selector",integration:["halaqa"]}),t="component.halaqa.selector.tajweed_theme.options.";this._themeNames=Object.fromEntries(Pe.map(a=>[a,e.resources[t+a]??a]))}catch{this._themeNames={}}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:Pe.map(e=>({value:e,label:this._themeNames[e]??e}))}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:v(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"height",selector:{number:{min:200,max:2e3,mode:"box"}}},{name:"show_legend",selector:{boolean:{}}}]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","font_size","height"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?h:l`<ha-form
      .hass=${this.hass}
      .data=${{show_legend:!0,...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};u([w({attribute:!1})],A.prototype,"hass",2),u([p()],A.prototype,"_config",2),u([p()],A.prototype,"_learners",2),u([p()],A.prototype,"_themeNames",2),u([p()],A.prototype,"_quranTranslations",2),A=u([R("halaqa-khatm-card-editor")],A);var Te="Halaqa Amiri Quran",Ze=28;function Xe(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${Te}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var _=class extends y{constructor(){super(...arguments);this._busy=!1;this._showLegend=!1;this._translations={};this._request=0}static getConfigElement(){return document.createElement("halaqa-khatm-card-editor")}static getStubConfig(){return{show_legend:!0}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation;this._config=e,this._showLegend=e.show_legend!==!1,t&&this.hass&&(this._page=void 0,this._load())}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Xe()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;let t=this._lang;if(t!==this._translationsLang&&(this._translationsLang=t,this._loadTranslations(t)),!this._data&&!this._error&&!this._busy){this._load();return}let a=this._data?.learner?.progress_entity_id,r=a?this.hass.states[a]?.last_updated:void 0;r&&this._progressStamp&&r!==this._progressStamp&&this._load(this._page),this._progressStamp=r}get _lang(){return ue(this.hass?.locale?.language??this.hass?.language)}_t(e,t){return v(this._lang,e,t)}async _loadTranslations(e){try{let t=await this.hass.callWS({type:"frontend/get_translations",language:e,category:"selector",integration:["halaqa"]});this._translations=t.resources}catch{this._translations={}}}_ruleName(e){return this._translations[`component.halaqa.selector.tajweed_rule.options.${e}`]??e}async _load(e){if(!this.hass||!this._config)return;this._busy=!0;let t=++this._request;try{let a={type:"halaqa/page"};e&&(a.page=e),this._config.learner&&(a.subentry_id=this._config.learner),this._config.theme&&(a.theme=this._config.theme),this._config.translation&&(a.translation=this._config.translation),this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let r=await this.hass.callWS(a);if(t!==this._request)return;let i=this._data?.page!==r.page;this._data=r,this._page=r.page,i&&(await this.updateComplete,this.shadowRoot?.querySelector(".page")?.scrollTo({top:0})),this._error=void 0,this._pollTranslation(r);let o=r.learner?.progress_entity_id;this._progressStamp=o?this.hass.states[o]?.last_updated:void 0}catch(a){if(t!==this._request)return;let r=a?.code;this._error=r==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_pollTranslation(e){window.clearTimeout(this._poll),(e.translation?.state==="downloading"||e.translation?.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._load(this._page)},3e3))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}_go(e){!this._data||e<1||e>this._data.page_count||this._load(e)}async _markRead(){let e=this._data;if(!this.hass||!e?.learner)return;let t=e.page,a={to_page:t};this._config?.learner&&e.learner.device_id&&(a.device_id=e.learner.device_id);let r=e.learner.khatm?.portion_to_page??t,i=Math.min(t<r?t+1:t,e.page_count);this._page=i,this._busy=!0;try{await this.hass.callService("halaqa","mark_read",a),await this._load(i)}finally{this._busy=!1}}render(){if(!this._config||!this.hass)return h;if(this._error)return l`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._data;if(!e)return l`<ha-card><div class="message">…</div></ha-card>`;let t=e.theme,a=Number(this._config.font_size)||Ze,r=Number(this._config.height)||0,i=[`--halaqa-font-size:${a}px`,r?`--halaqa-page-height:${r}px`:"",t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";");return l`
      <ha-card>
        ${this._renderHeader(e)}
        <div class="page ${t.background?"themed":""}" style=${i}>
          ${this._renderVerses(e)}
        </div>
        ${this._renderNav(e)} ${this._renderActions(e)}
        ${this._renderLegend(e)} ${this._renderFooter(e)}
      </ha-card>
    `}_renderHeader(e){let t=this._index,a=e.verses[0]?.surah??e.chapters[0]?.number,r=Array.from({length:e.page_count},(o,d)=>d+1),i=o=>this._go(Number(o.target.value));return l`
      <div class="header">
        <label class="menu surah-menu">
          <span>${this._t("surah")}</span>
          <select @change=${i} ?disabled=${!t}>
            ${(t?.surahs??[]).map(o=>l`<option value=${o.start_page} ?selected=${o.number===a}>
                ${o.number}. ${o.name_ar} · ${o.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("juz")}</span>
          <select @change=${i} ?disabled=${!t}>
            ${(t?.juz_start_pages??[]).map((o,d)=>l`<option value=${o} ?selected=${d+1===e.juz}>
                ${d+1}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("page")}</span>
          <select @change=${i}>
            ${r.map(o=>l`<option value=${o} ?selected=${o===e.page}>${o}</option>`)}
          </select>
        </label>
      </div>
    `}_color(e){return e[1]?this._data.theme.colors[e[1]]??null:null}_renderRuns(e){return e.map(t=>{let a=this._color(t);return a?l`<span class="r" style="color:${a}" title=${this._ruleName(t[1])}
            >${t[0]}</span
          >`:t[0]})}_renderVerses(e){let t=e.translation;if(t?.state==="ready"&&t.verses)return this._renderBilingual(e,t.verses);let a=t?.state==="downloading"||t?.state==="missing"?l`<div class="tr-notice">
            ${this._t("downloading",{progress:t.progress??0,total:t.total??114})}
          </div>`:t?.state==="error"?l`<div class="tr-notice warn">${this._t("translation_error")}</div>`:h;return l`${a}${this._renderMushaf(e)}`}_renderBilingual(e,t){let a=new Map(e.chapters.map(i=>[i.number,i])),r=e.translation?.info?.language??"";return e.verses.map((i,o)=>{let[d,g]=t[o]??["",""];return l`
        ${i.ayah===1?this._renderSurahStart(i,a.get(i.surah)?.name_ar):h}
        <div class="bi">
          <p class="text" lang="ar" dir="rtl">
            ${this._renderRuns(i.segments)}<span class="ayah-end"
              >&nbsp;۝${L(i.ayah)}</span
            >
          </p>
          <p class="tr" lang=${r} dir="ltr">
            <span class="tr-num">${i.surah}:${i.ayah}</span> ${d}
          </p>
          ${g?l`<details class="notes" lang=${r} dir="ltr">
                <summary>${this._t("footnotes")}</summary>
                <p>${g}</p>
              </details>`:h}
        </div>
      `})}_renderMushaf(e){let t=new Map(e.chapters.map(o=>[o.number,o])),a=[],r=[],i=()=>{r.length&&a.push(l`<p class="text" lang="ar" dir="rtl">${r}</p>`),r=[]};for(let o of e.verses)o.ayah===1&&(i(),a.push(this._renderSurahStart(o,t.get(o.surah)?.name_ar))),r.push(l`<span class="verse">${this._renderRuns(o.segments)}<span class="ayah-end"
              >&nbsp;۝${L(o.ayah)}</span
            ></span>
            `);return i(),a}_renderSurahStart(e,t){return l`
      <div class="surah-banner" lang="ar" dir="rtl">سُورَةُ ${t??""}</div>
      ${e.basmala?l`<div class="basmala" lang="ar" dir="rtl">
            ${this._renderRuns(e.basmala)}
          </div>`:h}
    `}_renderNav(e){let t=e.learner?.khatm?.next_page;return l`
      <div class="nav" dir="rtl">
        <button
          class="icon"
          title=${this._t("previous")}
          ?disabled=${e.page<=1||this._busy}
          @click=${()=>this._go(e.page-1)}
        >
          ›
        </button>
        ${t&&t!==e.page?l`<button class="link" @click=${()=>this._go(t)}>
              ${this._t("my_page")} (${t})
            </button>`:l`<span></span>`}
        <button
          class="icon"
          title=${this._t("next")}
          ?disabled=${e.page>=e.page_count||this._busy}
          @click=${()=>this._go(e.page+1)}
        >
          ‹
        </button>
      </div>
    `}_renderActions(e){let t=e.learner;if(!t)return l`<div class="hint">${this._t("no_learner")}</div>`;let a=t.khatm;if(!a)return h;let r;a.finished?r=this._t("khatm_done"):a.done_today?r=`\u2713 ${this._t("portion_done")}`:a.portion_from_page===a.portion_to_page?r=this._t("portion_one",{from:a.portion_from_page??""}):r=this._t("portion",{from:a.portion_from_page??"",to:a.portion_to_page??""});let i=e.page<=a.position;return l`
      <div class="actions">
        <div class="status">
          <span>${t.name}</span>
          <span>${r}</span>
          <span class="pct">${a.progress.toFixed(1)} %</span>
        </div>
        ${i?l`<div class="read">✓ ${this._t("already_read")}</div>`:l`<button
              class="primary"
              ?disabled=${this._busy}
              @click=${()=>this._markRead()}
            >
              ${e.page>a.position+1?this._t("mark_read_to",{page:e.page}):this._t("mark_read")}
            </button>`}
      </div>
    `}_legendEntries(e){let t=new Map;for(let[a,r]of Object.entries(e.theme.colors)){if(!r)continue;let i=t.get(r)??[],o=this._ruleName(a);i.includes(o)||i.push(o),t.set(r,i)}return[...t.entries()]}_renderLegend(e){let t=this._legendEntries(e),a=e.theme;return l`
      <details class="legend" ?open=${this._showLegend}>
        <summary>${this._t("legend")}</summary>
        ${t.length?l`<ul style=${a.background?`background:${a.background}`:""}>
              ${t.map(([r,i])=>l`<li>
                  <span class="swatch" style="background:${r}"></span>
                  <span
                    class="label"
                    style=${a.text_color?`color:${a.text_color}`:""}
                    title=${a.legend[r]??""}
                    >${i.join(this._lang==="ar"?"\u060C ":", ")}</span
                  >
                </li>`)}
            </ul>`:l`<div class="hint">${this._t("no_rule")}</div>`}
      </details>
    `}_renderFooter(e){return l`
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
        ${e.translation?.info?l`<p>
              ${this._t("translation_credit",{title:e.translation.info.title,version:e.translation.info.version??"?",source:e.translation.info.source})}
              <a href=${e.translation.info.source_url} target="_blank" rel="noreferrer"
                >${e.translation.info.source}</a
              >
            </p>`:h}
        <p class="warn">${this._t("generated")}</p>
      </details>
    `}};_.styles=U`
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
      font-family: "${j(Te)}", "Amiri Quran", "Amiri", serif;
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
  `,u([w({attribute:!1})],_.prototype,"hass",2),u([p()],_.prototype,"_config",2),u([p()],_.prototype,"_data",2),u([p()],_.prototype,"_error",2),u([p()],_.prototype,"_busy",2),u([p()],_.prototype,"_showLegend",2),u([p()],_.prototype,"_translations",2),u([p()],_.prototype,"_index",2),_=u([R("halaqa-khatm-card")],_);customElements.define("halaqa-card",class extends _{});window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-khatm-card")||window.customCards.push({type:"halaqa-khatm-card",name:"Halaqa Khatm",get description(){let n=document.querySelector("home-assistant")?.hass;return v(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var pe={en:{listen:"Listen",stop:"Stop",audio_credit:"Audio: EveryAyah.com, verse by verse.",media_player:"Speaker for \xAB Listen \xBB (default: the hifz speaker)",description:"Memorize the Quran: today's new passages and spaced reviews.",today:"Today",new:"New",review:"Review",overdue:"{days} d late",stage_learning:"learning",stage_young:"consolidating",stage_mature:"well known",verses:"verses {from}\u2013{to}",whole:"whole surah",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite from memory, starting with:",memorized:"Memorized",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hifz is done",next_review:"Next review: {date}",plan_finished:"The whole Quran is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{surahs} surahs \xB7 {pct} % of the Quran",reviewed:"{count} recited today",no_learner:"You do not follow the hifz yet: add a \xAB Hifz \xBB device in the integration settings.",not_loaded:"Halaqa is not set up.",error:"Could not load the hifz.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)"},fr:{listen:"\xC9couter",stop:"Arr\xEAter",audio_credit:"Audio : EveryAyah.com, verset par verset.",media_player:"Enceinte pour \xAB \xC9couter \xBB (par d\xE9faut : celle du hifz)",description:"M\xE9moriser le Coran : les nouveaux passages du jour et les r\xE9visions espac\xE9es.",today:"Aujourd'hui",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",stage_learning:"en apprentissage",stage_young:"en consolidation",stage_mature:"bien ancr\xE9",verses:"versets {from} \xE0 {to}",whole:"sourate enti\xE8re",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez de m\xE9moire, en commen\xE7ant par :",memorized:"M\xE9moris\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Hifz du jour termin\xE9",next_review:"Prochaine r\xE9vision : {date}",plan_finished:"Tout le Coran est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{surahs} sourates \xB7 {pct} % du Coran",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",no_learner:"Vous ne suivez pas encore le hifz : ajoutez un \xE9quipement \xAB Hifz \xBB dans les param\xE8tres de l'int\xE9gration.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le hifz.",sources:"Sources",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)"},id:{listen:"Dengarkan",stop:"Hentikan",audio_credit:"Audio: EveryAyah.com, per ayat.",media_player:"Speaker untuk \xAB Dengarkan \xBB (bawaan: speaker hifz)",description:"Menghafal Al-Qur'an: bagian baru hari ini dan murajaah berjarak.",today:"Hari ini",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",stage_learning:"sedang dihafal",stage_young:"sedang dikuatkan",stage_mature:"sudah kuat",verses:"ayat {from}\u2013{to}",whole:"satu surah",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Baca dari hafalan, dimulai dengan:",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hifz hari ini selesai",next_review:"Murajaah berikutnya: {date}",plan_finished:"Seluruh Al-Qur'an ada dalam murajaah Anda. Masya Allah!",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an",reviewed:"{count} disetor hari ini",no_learner:"Anda belum mengikuti hifz: tambahkan perangkat \xAB Hifz \xBB di pengaturan integrasi.",not_loaded:"Halaqa belum diatur.",error:"Gagal memuat hifz.",sources:"Sumber",learner:"Santri (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (baca dari hafalan)"},ar:{listen:"\u0627\u0633\u062A\u0645\u0627\u0639",stop:"\u0625\u064A\u0642\u0627\u0641",audio_credit:"\u0627\u0644\u0635\u0648\u062A: EveryAyah.com\u060C \u0622\u064A\u0629 \u0628\u0622\u064A\u0629.",media_player:"\u0645\u0643\u0628\u0651\u0631 \u0627\u0644\u0635\u0648\u062A \u0644\u0632\u0631 \xAB \u0627\u0633\u062A\u0645\u0627\u0639 \xBB (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0645\u0643\u0628\u0651\u0631 \u0635\u0648\u062A \u0627\u0644\u062D\u0641\u0638)",description:"\u062D\u0641\u0638 \u0627\u0644\u0642\u0631\u0622\u0646: \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u062A\u0628\u0627\u0639\u062F\u0629.",today:"\u0627\u0644\u064A\u0648\u0645",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",stage_learning:"\u0642\u064A\u062F \u0627\u0644\u062D\u0641\u0638",stage_young:"\u0642\u064A\u062F \u0627\u0644\u062A\u062B\u0628\u064A\u062A",stage_mature:"\u0645\u062A\u0642\u0646",verses:"\u0627\u0644\u0622\u064A\u0627\u062A {from}\u2013{to}",whole:"\u0627\u0644\u0633\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0651\u0639 \u0645\u0646 \u062D\u0641\u0638\u0643\u060C \u0628\u062F\u0621\u064B\u0627 \u0628\u0640:",memorized:"\u062D\u064F\u0641\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u0651\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u064F\u0646\u062C\u0632 \u062D\u0641\u0638 \u0627\u0644\u064A\u0648\u0645",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",plan_finished:"\u0627\u0644\u0642\u0631\u0622\u0646 \u0643\u0644\u0647 \u0641\u064A \u0645\u0631\u0627\u062C\u0639\u062A\u0643. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u062D\u0641\u0638 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u0641\u0638 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0641\u0638.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0633\u0645\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)"}};function et(n){let s=(n||"en").split("-")[0];return s in pe?s:"en"}function Z(n,s,e={}){let t=pe[et(n)][s]??pe.en[s];for(let[a,r]of Object.entries(e))t=t.replace(`{${a}}`,String(r));return t}var Re="Halaqa Amiri Quran",tt=28,st=["quran_com","nuraniyah","indonesia"],at=3;function rt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${Re}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var f=class extends y{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._request=0}static getConfigElement(){return document.createElement("halaqa-hifz-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),rt()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return Z(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hifz/status"};this._config.learner&&(t.subentry_id=this._config.learner);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let r=a.learner?.due_entity_id;this._stamp=r?this.hass.states[r]?.last_updated:void 0;let i=this._items();i.some(o=>o.key===this._selected)||await this._select(i[0]?.key)}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.key===e)}async _select(e){this._selected=e,this._passage=void 0,this._hidden=!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadPassage()}async _loadPassage(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hifz/passage",key:e};this._config?.theme&&(t.theme=this._config.theme),this._config?.translation&&(t.translation=this._config.translation);try{let a=await this.hass.callWS(t);if(this._selected!==e)return;this._passage=a;let r=a.translation?.state;(r==="downloading"||r==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadPassage()},3e3))}catch{this._error="error"}}get _player(){return this._config?.media_player||this._status?.learner?.media_player||void 0}async _listen(){let e=this._selected,t=this._player;if(!this.hass||!e||!t)return;let a={item:e,media_player:t},r=this._status?.learner;this._config?.learner&&r?.device_id&&(a.device_id=r.device_id);try{await this.hass.callService("halaqa","play",a),this._playing=e}catch{this._playing=void 0}}async _stop(){let e=this._player;this._playing=void 0,this.hass&&e&&await this.hass.callService("halaqa","stop",{media_player:e})}async _grade(e){let t=this._selected;if(!this.hass||!t)return;let a={type:"halaqa/hifz/review",key:t,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,await this._load()}finally{this._busy=!1}}_surahName(e){let t=this._status?.surahs[String(e)];return t?`${t.name_ar} \xB7 ${t.name}`:String(e)}_range(e){let t=this._status?.surahs[String(e.surah)]?.ayahs;return e.from_ayah===1&&e.to_ayah===t?this._t("whole"):this._t("verses",{from:e.from_ayah,to:e.to_ayah})}render(){if(!this._config||!this.hass)return h;if(this._error)return l`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return l`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner;return t?l`
      <ha-card>
        <div class="header">
          <div class="title">Hifz · ${t.name}</div>
          <div class="sub">
            ${this._t("progress",{surahs:t.memorized_surahs.length,pct:t.progress.toFixed(1)})}
            ${t.reviewed_today?l` · ${this._t("reviewed",{count:t.reviewed_today})}`:h}
          </div>
        </div>
        ${t.done_today?this._renderDone(t):this._renderToday(t)}
        ${this._renderFooter()}
      </ha-card>
    `:l`<ha-card><div class="message">${this._t("no_learner")}</div></ha-card>`}_renderDone(e){let t=e.next_review?new Date(e.next_review+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"}):void 0;return l`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.plan_finished?l`<div>${this._t("plan_finished")}</div>`:h}
      ${t?l`<div class="sub">${this._t("next_review",{date:t})}</div>`:h}
    </div>`}_renderToday(e){let t=this._items();return l`
      <ul class="list">
        ${t.map(a=>{let r=e.new.some(i=>i.key===a.key);return l`<li>
            <button
              class="item ${a.key===this._selected?"selected":""}"
              @click=${()=>this._select(a.key)}
            >
              <span class="badge ${r?"new":""}"
                >${r?this._t("new"):this._t("review")}</span
              >
              <span class="name" lang="ar">${this._surahName(a.surah)}</span>
              <span class="range">${this._range(a)}</span>
              ${!r&&a.overdue_days?l`<span class="late">${this._t("overdue",{days:a.overdue_days})}</span>`:h}
            </button>
          </li>`})}
      </ul>
      ${this._renderPassage()}
    `}_color(e,t){return t[1]?e.colors[t[1]]??null:null}_runs(e,t){return t.map(a=>{let r=this._color(e,a);return r?l`<span style="color:${r}">${a[0]}</span>`:a[0]})}_cue(e){return e.segments.map(a=>a[0]).join("").split(" ").slice(0,at).join(" ")+" \u2026"}_renderPassage(){let e=this._passage;if(!this._selected)return h;if(!e)return l`<div class="message">…</div>`;let t=e.theme,r=[`--halaqa-font-size:${Number(this._config?.font_size)||tt}px`,t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";"),i=this._isNew(this._selected),o=e.verses[0],d=e.translation,g=d?.info?.language??"",m=d?.state==="ready"?d.verses:void 0;return l`
      <div class="passage">
        ${this._hidden&&o?l`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="text" lang="ar" dir="rtl" style=${r}>${this._cue(o)}</p>
            </div>`:l`<div class="page" style=${r}>
              ${o?.basmala?l`<div class="basmala" lang="ar" dir="rtl">
                    ${this._runs(t,o.basmala)}
                  </div>`:h}
              ${m?e.verses.map((c,b)=>{let[$,E]=m[b]??["",""];return l`<div class="bi">
                      <p class="text" lang="ar" dir="rtl">
                        ${this._runs(t,c.segments)}<span class="ayah-end"
                          >&nbsp;۝${L(c.ayah)}</span
                        >
                      </p>
                      <p class="tr" lang=${g} dir="ltr">
                        <span class="tr-num">${c.surah}:${c.ayah}</span> ${$}
                      </p>
                      ${E?l`<details class="notes" lang=${g} dir="ltr">
                            <summary>${v(this._lang,"footnotes")}</summary>
                            <p>${E}</p>
                          </details>`:h}
                    </div>`}):l`<p class="text" lang="ar" dir="rtl">
                    ${e.verses.map(c=>l`<span>${this._runs(t,c.segments)}<span class="ayah-end"
                            >&nbsp;۝${L(c.ayah)}</span
                          ></span>
                          `)}
                  </p>`}
            </div>
            ${d?.state==="downloading"||d?.state==="missing"?l`<div class="sub">
                  ${v(this._lang,"downloading",{progress:d.progress??0,total:d.total??114})}
                </div>`:d?.state==="error"?l`<div class="sub warn">${v(this._lang,"translation_error")}</div>`:h}`}
        <div class="tools">
          <button class="link" @click=${()=>this._hidden=!this._hidden}>
            ${this._hidden?this._t("show_text"):this._t("hide_text")}
          </button>
          ${this._player?this._playing===this._selected?l`<button class="link" @click=${()=>this._stop()}>■ ${this._t("stop")}</button>`:l`<button class="link" @click=${()=>this._listen()}>
                  ▶ ${this._t("listen")}
                </button>`:h}
        </div>
        <div class="grades">
          ${i?l`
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
              `:["good","hesitant","forgotten"].map(c=>l`<button class="g ${c}" ?disabled=${this._busy} @click=${()=>this._grade(c)}>
                    ${this._t(c)}
                  </button>`)}
        </div>
      </div>
    `}_renderFooter(){return l`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${this._passage?.attribution??""}</p>
        ${this._passage?.translation?.info?l`<p>
              ${v(this._lang,"translation_credit",{title:this._passage.translation.info.title,version:this._passage.translation.info.version??"?",source:this._passage.translation.info.source})}
              <a href=${this._passage.translation.info.source_url} target="_blank" rel="noreferrer"
                >${this._passage.translation.info.source}</a
              >
            </p>`:h}
        <p>${this._t("audio_credit")}</p>
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};f.styles=U`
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
      font-family: "${j(Re)}", "Amiri Quran", "Amiri", serif;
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
  `,u([w({attribute:!1})],f.prototype,"hass",2),u([p()],f.prototype,"_config",2),u([p()],f.prototype,"_status",2),u([p()],f.prototype,"_passage",2),u([p()],f.prototype,"_selected",2),u([p()],f.prototype,"_hidden",2),u([p()],f.prototype,"_error",2),u([p()],f.prototype,"_busy",2),u([p()],f.prototype,"_playing",2),f=u([R("halaqa-hifz-card")],f);var k=class extends y{constructor(){super(...arguments);this._learners=[];this._quranTranslations=[];this._label=e=>{if(e.name==="translation")return v(this.hass?.language,"translation");let t=e.name==="hide_text"?"hide_text_default":e.name;return Z(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/hifz/status"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:st}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:v(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"media_player",selector:{entity:{domain:"media_player"}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"hide_text",selector:{boolean:{}}}]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","media_player","font_size"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?h:l`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};u([w({attribute:!1})],k.prototype,"hass",2),u([p()],k.prototype,"_config",2),u([p()],k.prototype,"_learners",2),u([p()],k.prototype,"_quranTranslations",2),k=u([R("halaqa-hifz-card-editor")],k);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-hifz-card")||window.customCards.push({type:"halaqa-hifz-card",name:"Halaqa Hifz",get description(){let n=document.querySelector("home-assistant")?.hass;return Z(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});
