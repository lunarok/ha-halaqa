var je=Object.defineProperty;var qe=Object.getOwnPropertyDescriptor;var c=(n,t,e,s)=>{for(var r=s>1?void 0:s?qe(t,e):t,a=n.length-1,i;a>=0;a--)(i=n[a])&&(r=(s?i(t,e,r):i(r))||r);return s&&r&&je(t,e,r),r};var V=globalThis,Q=V.ShadowRoot&&(V.ShadyCSS===void 0||V.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,X=Symbol(),ge=new WeakMap,N=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==X)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(Q&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=ge.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&ge.set(e,t))}return t}toString(){return this.cssText}},T=n=>new N(typeof n=="string"?n:n+"",void 0,X),L=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,r,a)=>s+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[a+1],n[0]);return new N(e,n,X)},me=(n,t)=>{if(Q)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),r=V.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=e.cssText,n.appendChild(s)}},ee=Q?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return T(e)})(n):n;var{is:Ne,defineProperty:Le,getOwnPropertyDescriptor:Me,getOwnPropertyNames:He,getOwnPropertySymbols:Ue,getPrototypeOf:Oe}=Object,G=globalThis,_e=G.trustedTypes,Ie=_e?_e.emptyScript:"",De=G.reactiveElementPolyfillSupport,M=(n,t)=>n,H={toAttribute(n,t){switch(t){case Boolean:n=n?Ie:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},K=(n,t)=>!Ne(n,t),fe={attribute:!0,type:String,converter:H,reflect:!1,useDefault:!1,hasChanged:K};Symbol.metadata??=Symbol("metadata"),G.litPropertyMetadata??=new WeakMap;var b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=fe){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(t,s,e);r!==void 0&&Le(this.prototype,t,r)}}static getPropertyDescriptor(t,e,s){let{get:r,set:a}=Me(this.prototype,t)??{get(){return this[e]},set(i){this[e]=i}};return{get:r,set(i){let o=r?.call(this);a?.call(this,i),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??fe}static _$Ei(){if(this.hasOwnProperty(M("elementProperties")))return;let t=Oe(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(M("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(M("properties"))){let e=this.properties,s=[...He(e),...Ue(e)];for(let r of s)this.createProperty(r,e[r])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,r]of e)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let r=this._$Eu(e,s);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let r of s)e.unshift(ee(r))}else t!==void 0&&e.push(ee(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return me(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,s);if(r!==void 0&&s.reflect===!0){let a=(s.converter?.toAttribute!==void 0?s.converter:H).toAttribute(e,s.type);this._$Em=t,a==null?this.removeAttribute(r):this.setAttribute(r,a),this._$Em=null}}_$AK(t,e){let s=this.constructor,r=s._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let a=s.getPropertyOptions(r),i=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:H;this._$Em=r;let o=i.fromAttribute(e,a.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(t,e,s,r=!1,a){if(t!==void 0){let i=this.constructor;if(r===!1&&(a=this[t]),s??=i.getPropertyOptions(t),!((s.hasChanged??K)(a,e)||s.useDefault&&s.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:r,wrapped:a},i){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??e??this[t]),a!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,a]of this._$Ep)this[r]=a;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,a]of s){let{wrapped:i}=a,o=this[r];i!==!0||this._$AL.has(r)||o===void 0||this.C(r,void 0,a,o)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[M("elementProperties")]=new Map,b[M("finalized")]=new Map,De?.({ReactiveElement:b}),(G.reactiveElementVersions??=[]).push("2.1.2");var oe=globalThis,ye=n=>n,J=oe.trustedTypes,ve=J?J.createPolicy("lit-html",{createHTML:n=>n}):void 0,Se="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,ke="?"+A,Be=`<${ke}>`,E=document,O=()=>E.createComment(""),I=n=>n===null||typeof n!="object"&&typeof n!="function",le=Array.isArray,Fe=n=>le(n)||typeof n?.[Symbol.iterator]=="function",te=`[ 	
\f\r]`,U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,be=/-->/g,$e=/>/g,S=RegExp(`>|${te}(?:([^\\s"'>=/]+)(${te}*=${te}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xe=/'/g,we=/"/g,Ee=/^(?:script|style|textarea|title)$/i,de=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),l=de(1),ht=de(2),ct=de(3),z=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Ae=new WeakMap,k=E.createTreeWalker(E,129);function ze(n,t){if(!le(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ve!==void 0?ve.createHTML(t):t}var We=(n,t)=>{let e=n.length-1,s=[],r,a=t===2?"<svg>":t===3?"<math>":"",i=U;for(let o=0;o<e;o++){let d=n[o],g,m,u=-1,v=0;for(;v<d.length&&(i.lastIndex=v,m=i.exec(d),m!==null);)v=i.lastIndex,i===U?m[1]==="!--"?i=be:m[1]!==void 0?i=$e:m[2]!==void 0?(Ee.test(m[2])&&(r=RegExp("</"+m[2],"g")),i=S):m[3]!==void 0&&(i=S):i===S?m[0]===">"?(i=r??U,u=-1):m[1]===void 0?u=-2:(u=i.lastIndex-m[2].length,g=m[1],i=m[3]===void 0?S:m[3]==='"'?we:xe):i===we||i===xe?i=S:i===be||i===$e?i=U:(i=S,r=void 0);let w=i===S&&n[o+1].startsWith("/>")?" ":"";a+=i===U?d+Be:u>=0?(s.push(g),d.slice(0,u)+Se+d.slice(u)+A+w):d+A+(u===-2?o:w)}return[ze(n,a+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},D=class n{constructor({strings:t,_$litType$:e},s){let r;this.parts=[];let a=0,i=0,o=t.length-1,d=this.parts,[g,m]=We(t,e);if(this.el=n.createElement(g,s),k.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=k.nextNode())!==null&&d.length<o;){if(r.nodeType===1){if(r.hasAttributes())for(let u of r.getAttributeNames())if(u.endsWith(Se)){let v=m[i++],w=r.getAttribute(u).split(A),W=/([.?@])?(.*)/.exec(v);d.push({type:1,index:a,name:W[2],strings:w,ctor:W[1]==="."?re:W[1]==="?"?ae:W[1]==="@"?ne:j}),r.removeAttribute(u)}else u.startsWith(A)&&(d.push({type:6,index:a}),r.removeAttribute(u));if(Ee.test(r.tagName)){let u=r.textContent.split(A),v=u.length-1;if(v>0){r.textContent=J?J.emptyScript:"";for(let w=0;w<v;w++)r.append(u[w],O()),k.nextNode(),d.push({type:2,index:++a});r.append(u[v],O())}}}else if(r.nodeType===8)if(r.data===ke)d.push({type:2,index:a});else{let u=-1;for(;(u=r.data.indexOf(A,u+1))!==-1;)d.push({type:7,index:a}),u+=A.length-1}a++}}static createElement(t,e){let s=E.createElement("template");return s.innerHTML=t,s}};function R(n,t,e=n,s){if(t===z)return t;let r=s!==void 0?e._$Co?.[s]:e._$Cl,a=I(t)?void 0:t._$litDirective$;return r?.constructor!==a&&(r?._$AO?.(!1),a===void 0?r=void 0:(r=new a(n),r._$AT(n,e,s)),s!==void 0?(e._$Co??=[])[s]=r:e._$Cl=r),r!==void 0&&(t=R(n,r._$AS(n,t.values),r,s)),t}var se=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,r=(t?.creationScope??E).importNode(e,!0);k.currentNode=r;let a=k.nextNode(),i=0,o=0,d=s[0];for(;d!==void 0;){if(i===d.index){let g;d.type===2?g=new B(a,a.nextSibling,this,t):d.type===1?g=new d.ctor(a,d.name,d.strings,this,t):d.type===6&&(g=new ie(a,this,t)),this._$AV.push(g),d=s[++o]}i!==d?.index&&(a=k.nextNode(),i++)}return k.currentNode=E,r}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},B=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,r){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=R(this,t,e),I(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==z&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Fe(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&I(this._$AH)?this._$AA.nextSibling.data=t:this.T(E.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,r=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=D.createElement(ze(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(e);else{let a=new se(r,this),i=a.u(this.options);a.p(e),this.T(i),this._$AH=a}}_$AC(t){let e=Ae.get(t.strings);return e===void 0&&Ae.set(t.strings,e=new D(t)),e}k(t){le(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,r=0;for(let a of t)r===e.length?e.push(s=new n(this.O(O()),this.O(O()),this,this.options)):s=e[r],s._$AI(a),r++;r<e.length&&(this._$AR(s&&s._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=ye(t).nextSibling;ye(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},j=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,r,a){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=a,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=h}_$AI(t,e=this,s,r){let a=this.strings,i=!1;if(a===void 0)t=R(this,t,e,0),i=!I(t)||t!==this._$AH&&t!==z,i&&(this._$AH=t);else{let o=t,d,g;for(t=a[0],d=0;d<a.length-1;d++)g=R(this,o[s+d],e,d),g===z&&(g=this._$AH[d]),i||=!I(g)||g!==this._$AH[d],g===h?t=h:t!==h&&(t+=(g??"")+a[d+1]),this._$AH[d]=g}i&&!r&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},re=class extends j{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}},ae=class extends j{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}},ne=class extends j{constructor(t,e,s,r,a){super(t,e,s,r,a),this.type=5}_$AI(t,e=this){if((t=R(this,t,e,0)??h)===z)return;let s=this._$AH,r=t===h&&s!==h||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,a=t!==h&&(s===h||r);r&&this.element.removeEventListener(this.name,this,s),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ie=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){R(this,t)}};var Ve=oe.litHtmlPolyfillSupport;Ve?.(D,B),(oe.litHtmlVersions??=[]).push("3.3.3");var Ce=(n,t,e)=>{let s=e?.renderBefore??t,r=s._$litPart$;if(r===void 0){let a=e?.renderBefore??null;s._$litPart$=r=new B(t.insertBefore(O(),a),a,void 0,e??{})}return r._$AI(n),r};var he=globalThis,f=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ce(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return z}};f._$litElement$=!0,f.finalized=!0,he.litElementHydrateSupport?.({LitElement:f});var Qe=he.litElementPolyfillSupport;Qe?.({LitElement:f});(he.litElementVersions??=[]).push("4.2.2");var C=n=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(n,t)}):customElements.define(n,t)};var Ge={attribute:!0,type:String,converter:H,reflect:!1,hasChanged:K},Ke=(n=Ge,t,e)=>{let{kind:s,metadata:r}=e,a=globalThis.litPropertyMetadata.get(r);if(a===void 0&&globalThis.litPropertyMetadata.set(r,a=new Map),s==="setter"&&((n=Object.create(n)).wrapped=!0),a.set(e.name,n),s==="accessor"){let{name:i}=e;return{set(o){let d=t.get.call(this);t.set.call(this,o),this.requestUpdate(i,d,n,!0,o)},init(o){return o!==void 0&&this.C(i,void 0,n,o),o}}}if(s==="setter"){let{name:i}=e;return function(o){let d=this[i];t.call(this,o),this.requestUpdate(i,d,n,!0,o)}}throw Error("Unsupported decorator location: "+s)};function $(n){return(t,e)=>typeof e=="object"?Ke(n,t,e):((s,r,a)=>{let i=r.hasOwnProperty(a);return r.constructor.createProperty(a,s),i?Object.getOwnPropertyDescriptor(r,a):void 0})(n,t,e)}function p(n){return $({...n,state:!0,attribute:!1})}var ce={en:{translation:"Translation shown under each verse",no_translation:"None (Arabic only)",downloading:"Downloading the translation ({progress}/{total})\u2026",translation_error:"The translation could not be downloaded.",translation_credit:"Translation: {title}, version {version}, {source}. Unchanged text.",footnotes:"Notes",surah:"Surah",description:"Read today's portion of the Quran with tajweed colours.",height:"Page height (px, default: 15 lines)",page:"Page",juz:"Juz",portion:"Today's portion: pages {from} to {to}",portion_one:"Today's portion: page {from}",portion_done:"Today's portion is read",khatm_done:"Khatm completed",mark_read:"Mark as read",mark_read_to:"Mark as read up to page {page}",already_read:"Already read",my_page:"My page",previous:"Previous page",next:"Next page",legend:"Legend",no_rule:"No tajweed rule on this page.",generated:"Tajweed colours are generated by software: check them against a printed mushaf before teaching.",no_learner:"You are not a Halaqa learner yet: add one in the integration settings to track your reading.",not_loaded:"Halaqa is not set up.",error:"Could not load the page.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",show_legend:"Show the legend"},fr:{translation:"Traduction affich\xE9e sous chaque verset",no_translation:"Aucune (arabe seul)",downloading:"T\xE9l\xE9chargement de la traduction ({progress}/{total})\u2026",translation_error:"La traduction n'a pas pu \xEAtre t\xE9l\xE9charg\xE9e.",translation_credit:"Traduction : {title}, version {version}, {source}. Texte non modifi\xE9.",footnotes:"Notes",surah:"Sourate",description:"Lire la portion du jour du Coran avec les couleurs du tajwid.",height:"Hauteur de la page (px, par d\xE9faut : 15 lignes)",page:"Page",juz:"Juz",portion:"Portion du jour : pages {from} \xE0 {to}",portion_one:"Portion du jour : page {from}",portion_done:"Portion du jour lue",khatm_done:"Khatm termin\xE9",mark_read:"Marquer comme lu",mark_read_to:"Marquer comme lu jusqu'\xE0 la page {page}",already_read:"D\xE9j\xE0 lu",my_page:"Ma page",previous:"Page pr\xE9c\xE9dente",next:"Page suivante",legend:"L\xE9gende",no_rule:"Aucune r\xE8gle de tajwid sur cette page.",generated:"Les couleurs du tajwid sont g\xE9n\xE9r\xE9es par programme : \xE0 comparer au mushaf papier avant tout usage en cours.",no_learner:"Vous n'\xEAtes pas encore lecteur Halaqa : ajoutez-vous dans les param\xE8tres de l'int\xE9gration pour suivre votre lecture.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger la page.",sources:"Sources",learner:"Lecteur (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me du lecteur)",font_size:"Taille du texte arabe (px)",show_legend:"Afficher la l\xE9gende"},ar:{translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629",no_translation:"\u0628\u0644\u0627 \u062A\u0631\u062C\u0645\u0629 (\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637)",downloading:"\u062C\u0627\u0631\u064D \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629 ({progress}/{total})\u2026",translation_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629.",translation_credit:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {title}\u060C \u0627\u0644\u0625\u0635\u062F\u0627\u0631 {version}\u060C {source}. \u0646\u0635 \u063A\u064A\u0631 \u0645\u0639\u062F\u064E\u0651\u0644.",footnotes:"\u062D\u0648\u0627\u0634\u064D",surah:"\u0633\u0648\u0631\u0629",description:"\u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645 \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646 \u0628\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F.",height:"\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0635\u0641\u062D\u0629 (px\u060C \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0661\u0665 \u0633\u0637\u0631\u064B\u0627)",page:"\u0635\u0641\u062D\u0629",juz:"\u062C\u0632\u0621",portion:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0645\u0646 \u0635\u0641\u062D\u0629 {from} \u0625\u0644\u0649 {to}",portion_one:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0635\u0641\u062D\u0629 {from}",portion_done:"\u062A\u0645\u0651\u062A \u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645",khatm_done:"\u062A\u0645\u0651\u062A \u0627\u0644\u062E\u062A\u0645\u0629",mark_read:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629",mark_read_to:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u062D\u062A\u0649 \u0635\u0641\u062D\u0629 {page}",already_read:"\u0645\u0642\u0631\u0648\u0621\u0629",my_page:"\u0635\u0641\u062D\u062A\u064A",previous:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",next:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",legend:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",no_rule:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062D\u0643\u0627\u0645 \u062A\u062C\u0648\u064A\u062F \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.",generated:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F \u0645\u0648\u0644\u0651\u062F\u0629 \u0622\u0644\u064A\u064B\u0627: \u062A\u064F\u0631\u0627\u062C\u064E\u0639 \u0639\u0644\u0649 \u0645\u0635\u062D\u0641 \u0645\u0637\u0628\u0648\u0639 \u0642\u0628\u0644 \u0627\u0633\u062A\u0639\u0645\u0627\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062A\u0639\u0644\u064A\u0645.",no_learner:"\u0644\u0633\u062A \u0642\u0627\u0631\u0626\u064B\u0627 \u0641\u064A \u062D\u0644\u0642\u0629 \u0628\u0639\u062F: \u0623\u0636\u0641 \u0646\u0641\u0633\u0643 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0642\u0631\u0627\u0621\u062A\u0643.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0642\u0627\u0631\u0626 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0627\u0644\u064A)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0642\u0627\u0631\u0626)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",show_legend:"\u0625\u0638\u0647\u0627\u0631 \u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646"},id:{translation:"Terjemahan di bawah setiap ayat",no_translation:"Tidak ada (hanya bahasa Arab)",downloading:"Mengunduh terjemahan ({progress}/{total})\u2026",translation_error:"Terjemahan tidak dapat diunduh.",translation_credit:"Terjemahan: {title}, versi {version}, {source}. Teks tidak diubah.",footnotes:"Catatan",surah:"Surah",description:"Baca bacaan Al-Qur'an hari ini dengan warna tajwid.",height:"Tinggi halaman (px, bawaan: 15 baris)",page:"Halaman",juz:"Juz",portion:"Bacaan hari ini: halaman {from} sampai {to}",portion_one:"Bacaan hari ini: halaman {from}",portion_done:"Bacaan hari ini sudah selesai",khatm_done:"Khatam selesai",mark_read:"Tandai sudah dibaca",mark_read_to:"Tandai sudah dibaca sampai halaman {page}",already_read:"Sudah dibaca",my_page:"Halaman saya",previous:"Halaman sebelumnya",next:"Halaman berikutnya",legend:"Keterangan",no_rule:"Tidak ada hukum tajwid di halaman ini.",generated:"Warna tajwid dibuat oleh program: periksa dengan mushaf cetak sebelum dipakai mengajar.",no_learner:"Anda belum menjadi pembaca Halaqa: tambahkan diri Anda di pengaturan integrasi untuk mencatat bacaan.",not_loaded:"Halaqa belum diatur.",error:"Halaman tidak dapat dimuat.",sources:"Sumber",learner:"Pembaca (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema pembaca)",font_size:"Ukuran teks Arab (px)",show_legend:"Tampilkan keterangan"}};function ue(n){let t=(n||"en").split("-")[0];return t in ce?t:"en"}function q(n,t,e={}){let s=ce[ue(n)][t]??ce.en[t];for(let[r,a]of Object.entries(e))s=s.replace(`{${r}}`,String(a));return s}var Je="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function F(n){return String(n).replace(/\d/g,t=>Je[Number(t)])}var Pe=["quran_com","nuraniyah","indonesia"];async function Ye(){if(customElements.get("ha-form")||!window.loadCardHelpers)return;await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.()}var x=class extends f{constructor(){super(...arguments);this._learners=[];this._themeNames={};this._quranTranslations=[];this._label=e=>q(this.hass?.language,e.name)}setConfig(e){this._config=e}async firstUpdated(){if(await Ye(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/learners"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}try{let e=await this.hass.callWS({type:"frontend/get_translations",language:this.hass.language,category:"selector",integration:["halaqa"]}),s="component.halaqa.selector.tajweed_theme.options.";this._themeNames=Object.fromEntries(Pe.map(r=>[r,e.resources[s+r]??r]))}catch{this._themeNames={}}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:Pe.map(e=>({value:e,label:this._themeNames[e]??e}))}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:q(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"height",selector:{number:{min:200,max:2e3,mode:"box"}}},{name:"show_legend",selector:{boolean:{}}}]}_changed(e){let s={...e.detail.value};for(let r of["learner","theme","translation","font_size","height"])(s[r]===""||s[r]===void 0||s[r]===null)&&delete s[r];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?h:l`<ha-form
      .hass=${this.hass}
      .data=${{show_legend:!0,...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};c([$({attribute:!1})],x.prototype,"hass",2),c([p()],x.prototype,"_config",2),c([p()],x.prototype,"_learners",2),c([p()],x.prototype,"_themeNames",2),c([p()],x.prototype,"_quranTranslations",2),x=c([C("halaqa-khatm-card-editor")],x);var Te="Halaqa Amiri Quran",Ze=28;function Xe(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),t=document.createElement("style");t.id="halaqa-font",t.textContent=`@font-face{font-family:"${Te}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(t)}var _=class extends f{constructor(){super(...arguments);this._busy=!1;this._showLegend=!1;this._translations={};this._request=0}static getConfigElement(){return document.createElement("halaqa-khatm-card-editor")}static getStubConfig(){return{show_legend:!0}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");let s=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation;this._config=e,this._showLegend=e.show_legend!==!1,s&&this.hass&&(this._page=void 0,this._load())}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Xe()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;let s=this._lang;if(s!==this._translationsLang&&(this._translationsLang=s,this._loadTranslations(s)),!this._data&&!this._error&&!this._busy){this._load();return}let r=this._data?.learner?.progress_entity_id,a=r?this.hass.states[r]?.last_updated:void 0;a&&this._progressStamp&&a!==this._progressStamp&&this._load(this._page),this._progressStamp=a}get _lang(){return ue(this.hass?.locale?.language??this.hass?.language)}_t(e,s){return q(this._lang,e,s)}async _loadTranslations(e){try{let s=await this.hass.callWS({type:"frontend/get_translations",language:e,category:"selector",integration:["halaqa"]});this._translations=s.resources}catch{this._translations={}}}_ruleName(e){return this._translations[`component.halaqa.selector.tajweed_rule.options.${e}`]??e}async _load(e){if(!this.hass||!this._config)return;this._busy=!0;let s=++this._request;try{let r={type:"halaqa/page"};e&&(r.page=e),this._config.learner&&(r.subentry_id=this._config.learner),this._config.theme&&(r.theme=this._config.theme),this._config.translation&&(r.translation=this._config.translation),this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let a=await this.hass.callWS(r);if(s!==this._request)return;let i=this._data?.page!==a.page;this._data=a,this._page=a.page,i&&(await this.updateComplete,this.shadowRoot?.querySelector(".page")?.scrollTo({top:0})),this._error=void 0,this._pollTranslation(a);let o=a.learner?.progress_entity_id;this._progressStamp=o?this.hass.states[o]?.last_updated:void 0}catch(r){if(s!==this._request)return;let a=r?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_pollTranslation(e){window.clearTimeout(this._poll),(e.translation?.state==="downloading"||e.translation?.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._load(this._page)},3e3))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}_go(e){!this._data||e<1||e>this._data.page_count||this._load(e)}async _markRead(){let e=this._data;if(!this.hass||!e?.learner)return;let s=e.page,r={to_page:s};this._config?.learner&&e.learner.device_id&&(r.device_id=e.learner.device_id);let a=e.learner.khatm?.portion_to_page??s,i=Math.min(s<a?s+1:s,e.page_count);this._page=i,this._busy=!0;try{await this.hass.callService("halaqa","mark_read",r),await this._load(i)}finally{this._busy=!1}}render(){if(!this._config||!this.hass)return h;if(this._error)return l`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._data;if(!e)return l`<ha-card><div class="message">…</div></ha-card>`;let s=e.theme,r=Number(this._config.font_size)||Ze,a=Number(this._config.height)||0,i=[`--halaqa-font-size:${r}px`,a?`--halaqa-page-height:${a}px`:"",s.background?`--halaqa-page-bg:${s.background}`:"",s.text_color?`--halaqa-text:${s.text_color}`:""].join(";");return l`
      <ha-card>
        ${this._renderHeader(e)}
        <div class="page ${s.background?"themed":""}" style=${i}>
          ${this._renderVerses(e)}
        </div>
        ${this._renderNav(e)} ${this._renderActions(e)}
        ${this._renderLegend(e)} ${this._renderFooter(e)}
      </ha-card>
    `}_renderHeader(e){let s=this._index,r=e.verses[0]?.surah??e.chapters[0]?.number,a=Array.from({length:e.page_count},(o,d)=>d+1),i=o=>this._go(Number(o.target.value));return l`
      <div class="header">
        <label class="menu surah-menu">
          <span>${this._t("surah")}</span>
          <select @change=${i} ?disabled=${!s}>
            ${(s?.surahs??[]).map(o=>l`<option value=${o.start_page} ?selected=${o.number===r}>
                ${o.number}. ${o.name_ar} · ${o.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("juz")}</span>
          <select @change=${i} ?disabled=${!s}>
            ${(s?.juz_start_pages??[]).map((o,d)=>l`<option value=${o} ?selected=${d+1===e.juz}>
                ${d+1}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("page")}</span>
          <select @change=${i}>
            ${a.map(o=>l`<option value=${o} ?selected=${o===e.page}>${o}</option>`)}
          </select>
        </label>
      </div>
    `}_color(e){return e[1]?this._data.theme.colors[e[1]]??null:null}_renderRuns(e){return e.map(s=>{let r=this._color(s);return r?l`<span class="r" style="color:${r}" title=${this._ruleName(s[1])}
            >${s[0]}</span
          >`:s[0]})}_renderVerses(e){let s=e.translation;if(s?.state==="ready"&&s.verses)return this._renderBilingual(e,s.verses);let r=s?.state==="downloading"||s?.state==="missing"?l`<div class="tr-notice">
            ${this._t("downloading",{progress:s.progress??0,total:s.total??114})}
          </div>`:s?.state==="error"?l`<div class="tr-notice warn">${this._t("translation_error")}</div>`:h;return l`${r}${this._renderMushaf(e)}`}_renderBilingual(e,s){let r=new Map(e.chapters.map(i=>[i.number,i])),a=e.translation?.info?.language??"";return e.verses.map((i,o)=>{let[d,g]=s[o]??["",""];return l`
        ${i.ayah===1?this._renderSurahStart(i,r.get(i.surah)?.name_ar):h}
        <div class="bi">
          <p class="text" lang="ar" dir="rtl">
            ${this._renderRuns(i.segments)}<span class="ayah-end"
              >&nbsp;۝${F(i.ayah)}</span
            >
          </p>
          <p class="tr" lang=${a} dir="ltr">
            <span class="tr-num">${i.surah}:${i.ayah}</span> ${d}
          </p>
          ${g?l`<details class="notes" lang=${a} dir="ltr">
                <summary>${this._t("footnotes")}</summary>
                <p>${g}</p>
              </details>`:h}
        </div>
      `})}_renderMushaf(e){let s=new Map(e.chapters.map(o=>[o.number,o])),r=[],a=[],i=()=>{a.length&&r.push(l`<p class="text" lang="ar" dir="rtl">${a}</p>`),a=[]};for(let o of e.verses)o.ayah===1&&(i(),r.push(this._renderSurahStart(o,s.get(o.surah)?.name_ar))),a.push(l`<span class="verse">${this._renderRuns(o.segments)}<span class="ayah-end"
              >&nbsp;۝${F(o.ayah)}</span
            ></span>
            `);return i(),r}_renderSurahStart(e,s){return l`
      <div class="surah-banner" lang="ar" dir="rtl">سُورَةُ ${s??""}</div>
      ${e.basmala?l`<div class="basmala" lang="ar" dir="rtl">
            ${this._renderRuns(e.basmala)}
          </div>`:h}
    `}_renderNav(e){let s=e.learner?.khatm?.next_page;return l`
      <div class="nav" dir="rtl">
        <button
          class="icon"
          title=${this._t("previous")}
          ?disabled=${e.page<=1||this._busy}
          @click=${()=>this._go(e.page-1)}
        >
          ›
        </button>
        ${s&&s!==e.page?l`<button class="link" @click=${()=>this._go(s)}>
              ${this._t("my_page")} (${s})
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
    `}_renderActions(e){let s=e.learner;if(!s)return l`<div class="hint">${this._t("no_learner")}</div>`;let r=s.khatm;if(!r)return h;let a;r.finished?a=this._t("khatm_done"):r.done_today?a=`\u2713 ${this._t("portion_done")}`:r.portion_from_page===r.portion_to_page?a=this._t("portion_one",{from:r.portion_from_page??""}):a=this._t("portion",{from:r.portion_from_page??"",to:r.portion_to_page??""});let i=e.page<=r.position;return l`
      <div class="actions">
        <div class="status">
          <span>${s.name}</span>
          <span>${a}</span>
          <span class="pct">${r.progress.toFixed(1)} %</span>
        </div>
        ${i?l`<div class="read">✓ ${this._t("already_read")}</div>`:l`<button
              class="primary"
              ?disabled=${this._busy}
              @click=${()=>this._markRead()}
            >
              ${e.page>r.position+1?this._t("mark_read_to",{page:e.page}):this._t("mark_read")}
            </button>`}
      </div>
    `}_legendEntries(e){let s=new Map;for(let[r,a]of Object.entries(e.theme.colors)){if(!a)continue;let i=s.get(a)??[],o=this._ruleName(r);i.includes(o)||i.push(o),s.set(a,i)}return[...s.entries()]}_renderLegend(e){let s=this._legendEntries(e),r=e.theme;return l`
      <details class="legend" ?open=${this._showLegend}>
        <summary>${this._t("legend")}</summary>
        ${s.length?l`<ul style=${r.background?`background:${r.background}`:""}>
              ${s.map(([a,i])=>l`<li>
                  <span class="swatch" style="background:${a}"></span>
                  <span
                    class="label"
                    style=${r.text_color?`color:${r.text_color}`:""}
                    title=${r.legend[a]??""}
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
    `}};_.styles=L`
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
      font-family: "${T(Te)}", "Amiri Quran", "Amiri", serif;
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
  `,c([$({attribute:!1})],_.prototype,"hass",2),c([p()],_.prototype,"_config",2),c([p()],_.prototype,"_data",2),c([p()],_.prototype,"_error",2),c([p()],_.prototype,"_busy",2),c([p()],_.prototype,"_showLegend",2),c([p()],_.prototype,"_translations",2),c([p()],_.prototype,"_index",2),_=c([C("halaqa-khatm-card")],_);customElements.define("halaqa-card",class extends _{});window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-khatm-card")||window.customCards.push({type:"halaqa-khatm-card",name:"Halaqa Khatm",get description(){let n=document.querySelector("home-assistant")?.hass;return q(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var pe={en:{description:"Memorize the Quran: today's new passages and spaced reviews.",today:"Today",new:"New",review:"Review",overdue:"{days} d late",stage_learning:"learning",stage_young:"consolidating",stage_mature:"well known",verses:"verses {from}\u2013{to}",whole:"whole surah",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite from memory, starting with:",memorized:"Memorized",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hifz is done",next_review:"Next review: {date}",plan_finished:"The whole Quran is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{surahs} surahs \xB7 {pct} % of the Quran",reviewed:"{count} recited today",no_learner:"You do not follow the hifz yet: add a \xAB Hifz \xBB device in the integration settings.",not_loaded:"Halaqa is not set up.",error:"Could not load the hifz.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)"},fr:{description:"M\xE9moriser le Coran : les nouveaux passages du jour et les r\xE9visions espac\xE9es.",today:"Aujourd'hui",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",stage_learning:"en apprentissage",stage_young:"en consolidation",stage_mature:"bien ancr\xE9",verses:"versets {from} \xE0 {to}",whole:"sourate enti\xE8re",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez de m\xE9moire, en commen\xE7ant par :",memorized:"M\xE9moris\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Hifz du jour termin\xE9",next_review:"Prochaine r\xE9vision : {date}",plan_finished:"Tout le Coran est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{surahs} sourates \xB7 {pct} % du Coran",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",no_learner:"Vous ne suivez pas encore le hifz : ajoutez un \xE9quipement \xAB Hifz \xBB dans les param\xE8tres de l'int\xE9gration.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le hifz.",sources:"Sources",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)"},id:{description:"Menghafal Al-Qur'an: bagian baru hari ini dan murajaah berjarak.",today:"Hari ini",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",stage_learning:"sedang dihafal",stage_young:"sedang dikuatkan",stage_mature:"sudah kuat",verses:"ayat {from}\u2013{to}",whole:"satu surah",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Baca dari hafalan, dimulai dengan:",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hifz hari ini selesai",next_review:"Murajaah berikutnya: {date}",plan_finished:"Seluruh Al-Qur'an ada dalam murajaah Anda. Masya Allah!",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an",reviewed:"{count} disetor hari ini",no_learner:"Anda belum mengikuti hifz: tambahkan perangkat \xAB Hifz \xBB di pengaturan integrasi.",not_loaded:"Halaqa belum diatur.",error:"Gagal memuat hifz.",sources:"Sumber",learner:"Santri (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (baca dari hafalan)"},ar:{description:"\u062D\u0641\u0638 \u0627\u0644\u0642\u0631\u0622\u0646: \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u062A\u0628\u0627\u0639\u062F\u0629.",today:"\u0627\u0644\u064A\u0648\u0645",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",stage_learning:"\u0642\u064A\u062F \u0627\u0644\u062D\u0641\u0638",stage_young:"\u0642\u064A\u062F \u0627\u0644\u062A\u062B\u0628\u064A\u062A",stage_mature:"\u0645\u062A\u0642\u0646",verses:"\u0627\u0644\u0622\u064A\u0627\u062A {from}\u2013{to}",whole:"\u0627\u0644\u0633\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0651\u0639 \u0645\u0646 \u062D\u0641\u0638\u0643\u060C \u0628\u062F\u0621\u064B\u0627 \u0628\u0640:",memorized:"\u062D\u064F\u0641\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u0651\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u064F\u0646\u062C\u0632 \u062D\u0641\u0638 \u0627\u0644\u064A\u0648\u0645",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",plan_finished:"\u0627\u0644\u0642\u0631\u0622\u0646 \u0643\u0644\u0647 \u0641\u064A \u0645\u0631\u0627\u062C\u0639\u062A\u0643. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u062D\u0641\u0638 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u0641\u0638 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0641\u0638.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0633\u0645\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)"}};function et(n){let t=(n||"en").split("-")[0];return t in pe?t:"en"}function Z(n,t,e={}){let s=pe[et(n)][t]??pe.en[t];for(let[r,a]of Object.entries(e))s=s.replace(`{${r}}`,String(a));return s}var Re="Halaqa Amiri Quran",tt=28,st=["quran_com","nuraniyah","indonesia"],rt=3;function at(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),t=document.createElement("style");t.id="halaqa-font",t.textContent=`@font-face{font-family:"${Re}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(t)}var y=class extends f{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._request=0}static getConfigElement(){return document.createElement("halaqa-hifz-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");let s=this._config?.learner!==e.learner||this._config?.theme!==e.theme;this._config=e,s&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),at()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let s=this._status?.learner?.due_entity_id,r=s?this.hass.states[s]?.last_updated:void 0;r&&this._stamp&&r!==this._stamp&&!this._busy&&this._load(),this._stamp=r}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,s){return Z(this._lang,e,s)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let s={type:"halaqa/hifz/status"};this._config.learner&&(s.subentry_id=this._config.learner);let r=await this.hass.callWS(s);if(e!==this._request)return;this._status=r,this._error=void 0;let a=r.learner?.due_entity_id;this._stamp=a?this.hass.states[a]?.last_updated:void 0;let i=this._items();i.some(o=>o.key===this._selected)||await this._select(i[0]?.key)}catch(s){if(e!==this._request)return;let r=s?.code;this._error=r==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(s=>s.key===e)}async _select(e){if(this._selected=e,this._passage=void 0,this._hidden=!this._isNew(e)&&this._config?.hide_text!==!1,!e||!this.hass)return;let s={type:"halaqa/hifz/passage",key:e};this._config?.theme&&(s.theme=this._config.theme);try{let r=await this.hass.callWS(s);this._selected===e&&(this._passage=r)}catch{this._error="error"}}async _grade(e){let s=this._selected;if(!this.hass||!s)return;let r={type:"halaqa/hifz/review",key:s,grade:e};this._config?.learner&&(r.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(r),this._selected=void 0,await this._load()}finally{this._busy=!1}}_surahName(e){let s=this._status?.surahs[String(e)];return s?`${s.name_ar} \xB7 ${s.name}`:String(e)}_range(e){let s=this._status?.surahs[String(e.surah)]?.ayahs;return e.from_ayah===1&&e.to_ayah===s?this._t("whole"):this._t("verses",{from:e.from_ayah,to:e.to_ayah})}render(){if(!this._config||!this.hass)return h;if(this._error)return l`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return l`<ha-card><div class="message">…</div></ha-card>`;let s=e.learner;return s?l`
      <ha-card>
        <div class="header">
          <div class="title">Hifz · ${s.name}</div>
          <div class="sub">
            ${this._t("progress",{surahs:s.memorized_surahs.length,pct:s.progress.toFixed(1)})}
            ${s.reviewed_today?l` · ${this._t("reviewed",{count:s.reviewed_today})}`:h}
          </div>
        </div>
        ${s.done_today?this._renderDone(s):this._renderToday(s)}
        ${this._renderFooter()}
      </ha-card>
    `:l`<ha-card><div class="message">${this._t("no_learner")}</div></ha-card>`}_renderDone(e){let s=e.next_review?new Date(e.next_review+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"}):void 0;return l`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.plan_finished?l`<div>${this._t("plan_finished")}</div>`:h}
      ${s?l`<div class="sub">${this._t("next_review",{date:s})}</div>`:h}
    </div>`}_renderToday(e){let s=this._items();return l`
      <ul class="list">
        ${s.map(r=>{let a=e.new.some(i=>i.key===r.key);return l`<li>
            <button
              class="item ${r.key===this._selected?"selected":""}"
              @click=${()=>this._select(r.key)}
            >
              <span class="badge ${a?"new":""}"
                >${a?this._t("new"):this._t("review")}</span
              >
              <span class="name" lang="ar">${this._surahName(r.surah)}</span>
              <span class="range">${this._range(r)}</span>
              ${!a&&r.overdue_days?l`<span class="late">${this._t("overdue",{days:r.overdue_days})}</span>`:h}
            </button>
          </li>`})}
      </ul>
      ${this._renderPassage()}
    `}_color(e,s){return s[1]?e.colors[s[1]]??null:null}_runs(e,s){return s.map(r=>{let a=this._color(e,r);return a?l`<span style="color:${a}">${r[0]}</span>`:r[0]})}_cue(e){return e.segments.map(r=>r[0]).join("").split(" ").slice(0,rt).join(" ")+" \u2026"}_renderPassage(){let e=this._passage;if(!this._selected)return h;if(!e)return l`<div class="message">…</div>`;let s=e.theme,a=[`--halaqa-font-size:${Number(this._config?.font_size)||tt}px`,s.background?`--halaqa-page-bg:${s.background}`:"",s.text_color?`--halaqa-text:${s.text_color}`:""].join(";"),i=this._isNew(this._selected),o=e.verses[0];return l`
      <div class="passage">
        ${this._hidden&&o?l`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="text" lang="ar" dir="rtl" style=${a}>${this._cue(o)}</p>
            </div>`:l`<div class="page" style=${a}>
              ${o?.basmala?l`<div class="basmala" lang="ar" dir="rtl">
                    ${this._runs(s,o.basmala)}
                  </div>`:h}
              <p class="text" lang="ar" dir="rtl">
                ${e.verses.map(d=>l`<span>${this._runs(s,d.segments)}<span class="ayah-end"
                        >&nbsp;۝${F(d.ayah)}</span
                      ></span>
                      `)}
              </p>
            </div>`}
        <button class="link" @click=${()=>this._hidden=!this._hidden}>
          ${this._hidden?this._t("show_text"):this._t("hide_text")}
        </button>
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
              `:["good","hesitant","forgotten"].map(d=>l`<button class="g ${d}" ?disabled=${this._busy} @click=${()=>this._grade(d)}>
                    ${this._t(d)}
                  </button>`)}
        </div>
      </div>
    `}_renderFooter(){return l`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${this._passage?.attribution??""}</p>
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};y.styles=L`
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
      font-family: "${T(Re)}", "Amiri Quran", "Amiri", serif;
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
      align-self: center;
      border: none;
      color: var(--primary-color);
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
  `,c([$({attribute:!1})],y.prototype,"hass",2),c([p()],y.prototype,"_config",2),c([p()],y.prototype,"_status",2),c([p()],y.prototype,"_passage",2),c([p()],y.prototype,"_selected",2),c([p()],y.prototype,"_hidden",2),c([p()],y.prototype,"_error",2),c([p()],y.prototype,"_busy",2),y=c([C("halaqa-hifz-card")],y);var P=class extends f{constructor(){super(...arguments);this._learners=[];this._label=e=>{let s=e.name==="hide_text"?"hide_text_default":e.name;return Z(this.hass?.language,s)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/hifz/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:st}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"hide_text",selector:{boolean:{}}}]}_changed(e){let s={...e.detail.value};for(let r of["learner","theme","font_size"])(s[r]===""||s[r]===void 0||s[r]===null)&&delete s[r];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?h:l`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};c([$({attribute:!1})],P.prototype,"hass",2),c([p()],P.prototype,"_config",2),c([p()],P.prototype,"_learners",2),P=c([C("halaqa-hifz-card-editor")],P);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-hifz-card")||window.customCards.push({type:"halaqa-hifz-card",name:"Halaqa Hifz",get description(){let n=document.querySelector("home-assistant")?.hass;return Z(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});
