var Ce=Object.defineProperty;var Pe=Object.getOwnPropertyDescriptor;var g=(a,e,t,s)=>{for(var r=s>1?void 0:s?Pe(e,t):e,n=a.length-1,i;n>=0;n--)(i=a[n])&&(r=(s?i(e,t,r):i(r))||r);return s&&r&&Ce(e,t,r),r};var O=globalThis,I=O.ShadowRoot&&(O.ShadyCSS===void 0||O.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,J=Symbol(),he=new WeakMap,R=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==J)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(I&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=he.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&he.set(t,e))}return e}toString(){return this.cssText}},D=a=>new R(typeof a=="string"?a:a+"",void 0,J),Q=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((s,r,n)=>s+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+a[n+1],a[0]);return new R(t,a,J)},ce=(a,e)=>{if(I)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),r=O.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=t.cssText,a.appendChild(s)}},K=I?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return D(t)})(a):a;var{is:Re,defineProperty:je,getOwnPropertyDescriptor:Te,getOwnPropertyNames:qe,getOwnPropertySymbols:ze,getPrototypeOf:Ne}=Object,B=globalThis,de=B.trustedTypes,He=de?de.emptyScript:"",Ue=B.reactiveElementPolyfillSupport,j=(a,e)=>a,T={toAttribute(a,e){switch(e){case Boolean:a=a?He:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},W=(a,e)=>!Re(a,e),pe={attribute:!0,type:String,converter:T,reflect:!1,useDefault:!1,hasChanged:W};Symbol.metadata??=Symbol("metadata"),B.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=pe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(e,s,t);r!==void 0&&je(this.prototype,e,r)}}static getPropertyDescriptor(e,t,s){let{get:r,set:n}=Te(this.prototype,e)??{get(){return this[t]},set(i){this[t]=i}};return{get:r,set(i){let o=r?.call(this);n?.call(this,i),this.requestUpdate(e,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??pe}static _$Ei(){if(this.hasOwnProperty(j("elementProperties")))return;let e=Ne(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(j("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(j("properties"))){let t=this.properties,s=[...qe(t),...ze(t)];for(let r of s)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,r]of t)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let r=this._$Eu(t,s);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let r of s)t.unshift(K(r))}else e!==void 0&&t.push(K(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ce(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,s);if(r!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:T).toAttribute(t,s.type);this._$Em=e,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,t){let s=this.constructor,r=s._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let n=s.getPropertyOptions(r),i=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:T;this._$Em=r;let o=i.fromAttribute(t,n.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(e,t,s,r=!1,n){if(e!==void 0){let i=this.constructor;if(r===!1&&(n=this[e]),s??=i.getPropertyOptions(e),!((s.hasChanged??W)(n,t)||s.useDefault&&s.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(i._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:r,wrapped:n},i){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,i??t??this[e]),n!==!0||i!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,n]of s){let{wrapped:i}=n,o=this[r];i!==!0||this._$AL.has(r)||o===void 0||this.C(r,void 0,n,o)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[j("elementProperties")]=new Map,y[j("finalized")]=new Map,Ue?.({ReactiveElement:y}),(B.reactiveElementVersions??=[]).push("2.1.2");var re=globalThis,ue=a=>a,V=re.trustedTypes,ge=V?V.createPolicy("lit-html",{createHTML:a=>a}):void 0,be="$lit$",v=`lit$${Math.random().toFixed(9).slice(2)}$`,ve="?"+v,Le=`<${ve}>`,S=document,z=()=>S.createComment(""),N=a=>a===null||typeof a!="object"&&typeof a!="function",ae=Array.isArray,Me=a=>ae(a)||typeof a?.[Symbol.iterator]=="function",Y=`[ 	
\f\r]`,q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,me=/-->/g,_e=/>/g,A=RegExp(`>|${Y}(?:([^\\s"'>=/]+)(${Y}*=${Y}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),fe=/'/g,$e=/"/g,xe=/^(?:script|style|textarea|title)$/i,ne=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),h=ne(1),et=ne(2),tt=ne(3),E=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),ye=new WeakMap,w=S.createTreeWalker(S,129);function Ae(a,e){if(!ae(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return ge!==void 0?ge.createHTML(e):e}var Oe=(a,e)=>{let t=a.length-1,s=[],r,n=e===2?"<svg>":e===3?"<math>":"",i=q;for(let o=0;o<t;o++){let l=a[o],p,u,c=-1,$=0;for(;$<l.length&&(i.lastIndex=$,u=i.exec(l),u!==null);)$=i.lastIndex,i===q?u[1]==="!--"?i=me:u[1]!==void 0?i=_e:u[2]!==void 0?(xe.test(u[2])&&(r=RegExp("</"+u[2],"g")),i=A):u[3]!==void 0&&(i=A):i===A?u[0]===">"?(i=r??q,c=-1):u[1]===void 0?c=-2:(c=i.lastIndex-u[2].length,p=u[1],i=u[3]===void 0?A:u[3]==='"'?$e:fe):i===$e||i===fe?i=A:i===me||i===_e?i=q:(i=A,r=void 0);let b=i===A&&a[o+1].startsWith("/>")?" ":"";n+=i===q?l+Le:c>=0?(s.push(p),l.slice(0,c)+be+l.slice(c)+v+b):l+v+(c===-2?o:b)}return[Ae(a,n+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},H=class a{constructor({strings:e,_$litType$:t},s){let r;this.parts=[];let n=0,i=0,o=e.length-1,l=this.parts,[p,u]=Oe(e,t);if(this.el=a.createElement(p,s),w.currentNode=this.el.content,t===2||t===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(r=w.nextNode())!==null&&l.length<o;){if(r.nodeType===1){if(r.hasAttributes())for(let c of r.getAttributeNames())if(c.endsWith(be)){let $=u[i++],b=r.getAttribute(c).split(v),M=/([.?@])?(.*)/.exec($);l.push({type:1,index:n,name:M[2],strings:b,ctor:M[1]==="."?X:M[1]==="?"?ee:M[1]==="@"?te:C}),r.removeAttribute(c)}else c.startsWith(v)&&(l.push({type:6,index:n}),r.removeAttribute(c));if(xe.test(r.tagName)){let c=r.textContent.split(v),$=c.length-1;if($>0){r.textContent=V?V.emptyScript:"";for(let b=0;b<$;b++)r.append(c[b],z()),w.nextNode(),l.push({type:2,index:++n});r.append(c[$],z())}}}else if(r.nodeType===8)if(r.data===ve)l.push({type:2,index:n});else{let c=-1;for(;(c=r.data.indexOf(v,c+1))!==-1;)l.push({type:7,index:n}),c+=v.length-1}n++}}static createElement(e,t){let s=S.createElement("template");return s.innerHTML=e,s}};function k(a,e,t=a,s){if(e===E)return e;let r=s!==void 0?t._$Co?.[s]:t._$Cl,n=N(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(a),r._$AT(a,t,s)),s!==void 0?(t._$Co??=[])[s]=r:t._$Cl=r),r!==void 0&&(e=k(a,r._$AS(a,e.values),r,s)),e}var Z=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,r=(e?.creationScope??S).importNode(t,!0);w.currentNode=r;let n=w.nextNode(),i=0,o=0,l=s[0];for(;l!==void 0;){if(i===l.index){let p;l.type===2?p=new U(n,n.nextSibling,this,e):l.type===1?p=new l.ctor(n,l.name,l.strings,this,e):l.type===6&&(p=new se(n,this,e)),this._$AV.push(p),l=s[++o]}i!==l?.index&&(n=w.nextNode(),i++)}return w.currentNode=S,r}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},U=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,r){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=k(this,e,t),N(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==E&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Me(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,r=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=H.createElement(Ae(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(t);else{let n=new Z(r,this),i=n.u(this.options);n.p(t),this.T(i),this._$AH=n}}_$AC(e){let t=ye.get(e.strings);return t===void 0&&ye.set(e.strings,t=new H(e)),t}k(e){ae(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,r=0;for(let n of e)r===t.length?t.push(s=new a(this.O(z()),this.O(z()),this,this.options)):s=t[r],s._$AI(n),r++;r<t.length&&(this._$AR(s&&s._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=ue(e).nextSibling;ue(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},C=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,r,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=d}_$AI(e,t=this,s,r){let n=this.strings,i=!1;if(n===void 0)e=k(this,e,t,0),i=!N(e)||e!==this._$AH&&e!==E,i&&(this._$AH=e);else{let o=e,l,p;for(e=n[0],l=0;l<n.length-1;l++)p=k(this,o[s+l],t,l),p===E&&(p=this._$AH[l]),i||=!N(p)||p!==this._$AH[l],p===d?e=d:e!==d&&(e+=(p??"")+n[l+1]),this._$AH[l]=p}i&&!r&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},X=class extends C{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}},ee=class extends C{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}},te=class extends C{constructor(e,t,s,r,n){super(e,t,s,r,n),this.type=5}_$AI(e,t=this){if((e=k(this,e,t,0)??d)===E)return;let s=this._$AH,r=e===d&&s!==d||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,n=e!==d&&(s===d||r);r&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},se=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){k(this,e)}};var Ie=re.litHtmlPolyfillSupport;Ie?.(H,U),(re.litHtmlVersions??=[]).push("3.3.3");var we=(a,e,t)=>{let s=t?.renderBefore??e,r=s._$litPart$;if(r===void 0){let n=t?.renderBefore??null;s._$litPart$=r=new U(e.insertBefore(z(),n),n,void 0,t??{})}return r._$AI(a),r};var ie=globalThis,f=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=we(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};f._$litElement$=!0,f.finalized=!0,ie.litElementHydrateSupport?.({LitElement:f});var De=ie.litElementPolyfillSupport;De?.({LitElement:f});(ie.litElementVersions??=[]).push("4.2.2");var F=a=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(a,e)}):customElements.define(a,e)};var Be={attribute:!0,type:String,converter:T,reflect:!1,hasChanged:W},We=(a=Be,e,t)=>{let{kind:s,metadata:r}=t,n=globalThis.litPropertyMetadata.get(r);if(n===void 0&&globalThis.litPropertyMetadata.set(r,n=new Map),s==="setter"&&((a=Object.create(a)).wrapped=!0),n.set(t.name,a),s==="accessor"){let{name:i}=t;return{set(o){let l=e.get.call(this);e.set.call(this,o),this.requestUpdate(i,l,a,!0,o)},init(o){return o!==void 0&&this.C(i,void 0,a,o),o}}}if(s==="setter"){let{name:i}=t;return function(o){let l=this[i];e.call(this,o),this.requestUpdate(i,l,a,!0,o)}}throw Error("Unsupported decorator location: "+s)};function P(a){return(e,t)=>typeof t=="object"?We(a,e,t):((s,r,n)=>{let i=r.hasOwnProperty(n);return r.constructor.createProperty(n,s),i?Object.getOwnPropertyDescriptor(r,n):void 0})(a,e,t)}function _(a){return P({...a,state:!0,attribute:!1})}var oe={en:{surah:"Surah",description:"Read today's portion of the Quran with tajweed colours.",height:"Page height (px, default: 15 lines)",page:"Page",juz:"Juz",portion:"Today's portion: pages {from} to {to}",portion_one:"Today's portion: page {from}",portion_done:"Today's portion is read",khatm_done:"Khatm completed",mark_read:"Mark as read",mark_read_to:"Mark as read up to page {page}",already_read:"Already read",my_page:"My page",previous:"Previous page",next:"Next page",legend:"Legend",no_rule:"No tajweed rule on this page.",generated:"Tajweed colours are generated by software: check them against a printed mushaf before teaching.",no_learner:"You are not a Halaqa learner yet: add one in the integration settings to track your reading.",not_loaded:"Halaqa is not set up.",error:"Could not load the page.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",show_legend:"Show the legend"},fr:{surah:"Sourate",description:"Lire la portion du jour du Coran avec les couleurs du tajwid.",height:"Hauteur de la page (px, par d\xE9faut : 15 lignes)",page:"Page",juz:"Juz",portion:"Portion du jour : pages {from} \xE0 {to}",portion_one:"Portion du jour : page {from}",portion_done:"Portion du jour lue",khatm_done:"Khatm termin\xE9",mark_read:"Marquer comme lu",mark_read_to:"Marquer comme lu jusqu'\xE0 la page {page}",already_read:"D\xE9j\xE0 lu",my_page:"Ma page",previous:"Page pr\xE9c\xE9dente",next:"Page suivante",legend:"L\xE9gende",no_rule:"Aucune r\xE8gle de tajwid sur cette page.",generated:"Les couleurs du tajwid sont g\xE9n\xE9r\xE9es par programme : \xE0 comparer au mushaf papier avant tout usage en cours.",no_learner:"Vous n'\xEAtes pas encore lecteur Halaqa : ajoutez-vous dans les param\xE8tres de l'int\xE9gration pour suivre votre lecture.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger la page.",sources:"Sources",learner:"Lecteur (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me du lecteur)",font_size:"Taille du texte arabe (px)",show_legend:"Afficher la l\xE9gende"},ar:{surah:"\u0633\u0648\u0631\u0629",description:"\u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645 \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646 \u0628\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F.",height:"\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0635\u0641\u062D\u0629 (px\u060C \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0661\u0665 \u0633\u0637\u0631\u064B\u0627)",page:"\u0635\u0641\u062D\u0629",juz:"\u062C\u0632\u0621",portion:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0645\u0646 \u0635\u0641\u062D\u0629 {from} \u0625\u0644\u0649 {to}",portion_one:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0635\u0641\u062D\u0629 {from}",portion_done:"\u062A\u0645\u0651\u062A \u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645",khatm_done:"\u062A\u0645\u0651\u062A \u0627\u0644\u062E\u062A\u0645\u0629",mark_read:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629",mark_read_to:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u062D\u062A\u0649 \u0635\u0641\u062D\u0629 {page}",already_read:"\u0645\u0642\u0631\u0648\u0621\u0629",my_page:"\u0635\u0641\u062D\u062A\u064A",previous:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",next:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",legend:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",no_rule:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062D\u0643\u0627\u0645 \u062A\u062C\u0648\u064A\u062F \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.",generated:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F \u0645\u0648\u0644\u0651\u062F\u0629 \u0622\u0644\u064A\u064B\u0627: \u062A\u064F\u0631\u0627\u062C\u064E\u0639 \u0639\u0644\u0649 \u0645\u0635\u062D\u0641 \u0645\u0637\u0628\u0648\u0639 \u0642\u0628\u0644 \u0627\u0633\u062A\u0639\u0645\u0627\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062A\u0639\u0644\u064A\u0645.",no_learner:"\u0644\u0633\u062A \u0642\u0627\u0631\u0626\u064B\u0627 \u0641\u064A \u062D\u0644\u0642\u0629 \u0628\u0639\u062F: \u0623\u0636\u0641 \u0646\u0641\u0633\u0643 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0642\u0631\u0627\u0621\u062A\u0643.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0642\u0627\u0631\u0626 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0627\u0644\u064A)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0642\u0627\u0631\u0626)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",show_legend:"\u0625\u0638\u0647\u0627\u0631 \u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646"},id:{surah:"Surah",description:"Baca bacaan Al-Qur'an hari ini dengan warna tajwid.",height:"Tinggi halaman (px, bawaan: 15 baris)",page:"Halaman",juz:"Juz",portion:"Bacaan hari ini: halaman {from} sampai {to}",portion_one:"Bacaan hari ini: halaman {from}",portion_done:"Bacaan hari ini sudah selesai",khatm_done:"Khatam selesai",mark_read:"Tandai sudah dibaca",mark_read_to:"Tandai sudah dibaca sampai halaman {page}",already_read:"Sudah dibaca",my_page:"Halaman saya",previous:"Halaman sebelumnya",next:"Halaman berikutnya",legend:"Keterangan",no_rule:"Tidak ada hukum tajwid di halaman ini.",generated:"Warna tajwid dibuat oleh program: periksa dengan mushaf cetak sebelum dipakai mengajar.",no_learner:"Anda belum menjadi pembaca Halaqa: tambahkan diri Anda di pengaturan integrasi untuk mencatat bacaan.",not_loaded:"Halaqa belum diatur.",error:"Halaman tidak dapat dimuat.",sources:"Sumber",learner:"Pembaca (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema pembaca)",font_size:"Ukuran teks Arab (px)",show_legend:"Tampilkan keterangan"}};function le(a){let e=(a||"en").split("-")[0];return e in oe?e:"en"}function L(a,e,t={}){let s=oe[le(a)][e]??oe.en[e];for(let[r,n]of Object.entries(t))s=s.replace(`{${r}}`,String(n));return s}var Ve="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function Se(a){return String(a).replace(/\d/g,e=>Ve[Number(e)])}var Ee=["quran_com","nuraniyah","indonesia"];async function Fe(){if(customElements.get("ha-form")||!window.loadCardHelpers)return;await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.()}var x=class extends f{constructor(){super(...arguments);this._learners=[];this._themeNames={};this._label=t=>L(this.hass?.language,t.name)}setConfig(t){this._config=t}async firstUpdated(){if(await Fe(),!!this.hass){try{let t=await this.hass.callWS({type:"halaqa/learners"});this._learners=t.learners}catch{this._learners=[]}try{let t=await this.hass.callWS({type:"frontend/get_translations",language:this.hass.language,category:"selector",integration:["halaqa"]}),s="component.halaqa.selector.tajweed_theme.options.";this._themeNames=Object.fromEntries(Ee.map(r=>[r,t.resources[s+r]??r]))}catch{this._themeNames={}}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:Ee.map(t=>({value:t,label:this._themeNames[t]??t}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"height",selector:{number:{min:200,max:2e3,mode:"box"}}},{name:"show_legend",selector:{boolean:{}}}]}_changed(t){let s={...t.detail.value};for(let r of["learner","theme","font_size","height"])(s[r]===""||s[r]===void 0||s[r]===null)&&delete s[r];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?d:h`<ha-form
      .hass=${this.hass}
      .data=${{show_legend:!0,...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};g([P({attribute:!1})],x.prototype,"hass",2),g([_()],x.prototype,"_config",2),g([_()],x.prototype,"_learners",2),g([_()],x.prototype,"_themeNames",2),x=g([F("halaqa-khatm-card-editor")],x);var ke="Halaqa Amiri Quran",Ge=28;function Je(){if(document.getElementById("halaqa-font"))return;let a=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),e=document.createElement("style");e.id="halaqa-font",e.textContent=`@font-face{font-family:"${ke}";src:url("${a}") format("woff2");font-display:swap;}`,document.head.appendChild(e)}var m=class extends f{constructor(){super(...arguments);this._busy=!1;this._showLegend=!1;this._translations={};this._request=0}static getConfigElement(){return document.createElement("halaqa-khatm-card-editor")}static getStubConfig(){return{show_legend:!0}}setConfig(t){if(t.font_size!==void 0&&!(Number(t.font_size)>0))throw new Error("font_size must be a positive number");let s=this._config?.learner!==t.learner||this._config?.theme!==t.theme;this._config=t,this._showLegend=t.show_legend!==!1,s&&this.hass&&(this._page=void 0,this._load())}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Je()}updated(t){if(!t.has("hass")||!this.hass||!this._config)return;let s=this._lang;if(s!==this._translationsLang&&(this._translationsLang=s,this._loadTranslations(s)),!this._data&&!this._error&&!this._busy){this._load();return}let r=this._data?.learner?.progress_entity_id,n=r?this.hass.states[r]?.last_updated:void 0;n&&this._progressStamp&&n!==this._progressStamp&&this._load(this._page),this._progressStamp=n}get _lang(){return le(this.hass?.locale?.language??this.hass?.language)}_t(t,s){return L(this._lang,t,s)}async _loadTranslations(t){try{let s=await this.hass.callWS({type:"frontend/get_translations",language:t,category:"selector",integration:["halaqa"]});this._translations=s.resources}catch{this._translations={}}}_ruleName(t){return this._translations[`component.halaqa.selector.tajweed_rule.options.${t}`]??t}async _load(t){if(!this.hass||!this._config)return;this._busy=!0;let s=++this._request;try{let r={type:"halaqa/page"};t&&(r.page=t),this._config.learner&&(r.subentry_id=this._config.learner),this._config.theme&&(r.theme=this._config.theme),this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let n=await this.hass.callWS(r);if(s!==this._request)return;let i=this._data?.page!==n.page;this._data=n,this._page=n.page,i&&(await this.updateComplete,this.shadowRoot?.querySelector(".page")?.scrollTo({top:0})),this._error=void 0;let o=n.learner?.progress_entity_id;this._progressStamp=o?this.hass.states[o]?.last_updated:void 0}catch(r){if(s!==this._request)return;let n=r?.code;this._error=n==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_go(t){!this._data||t<1||t>this._data.page_count||this._load(t)}async _markRead(){let t=this._data;if(!this.hass||!t?.learner)return;let s=t.page,r={to_page:s};this._config?.learner&&t.learner.device_id&&(r.device_id=t.learner.device_id);let n=t.learner.khatm?.portion_to_page??s,i=Math.min(s<n?s+1:s,t.page_count);this._page=i,this._busy=!0;try{await this.hass.callService("halaqa","mark_read",r),await this._load(i)}finally{this._busy=!1}}render(){if(!this._config||!this.hass)return d;if(this._error)return h`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let t=this._data;if(!t)return h`<ha-card><div class="message">…</div></ha-card>`;let s=t.theme,r=Number(this._config.font_size)||Ge,n=Number(this._config.height)||0,i=[`--halaqa-font-size:${r}px`,n?`--halaqa-page-height:${n}px`:"",s.background?`--halaqa-page-bg:${s.background}`:"",s.text_color?`--halaqa-text:${s.text_color}`:""].join(";");return h`
      <ha-card>
        ${this._renderHeader(t)}
        <div class="page ${s.background?"themed":""}" style=${i}>
          ${this._renderVerses(t)}
        </div>
        ${this._renderNav(t)} ${this._renderActions(t)}
        ${this._renderLegend(t)} ${this._renderFooter(t)}
      </ha-card>
    `}_renderHeader(t){let s=this._index,r=t.verses[0]?.surah??t.chapters[0]?.number,n=Array.from({length:t.page_count},(o,l)=>l+1),i=o=>this._go(Number(o.target.value));return h`
      <div class="header">
        <label class="menu surah-menu">
          <span>${this._t("surah")}</span>
          <select @change=${i} ?disabled=${!s}>
            ${(s?.surahs??[]).map(o=>h`<option value=${o.start_page} ?selected=${o.number===r}>
                ${o.number}. ${o.name_ar} · ${o.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("juz")}</span>
          <select @change=${i} ?disabled=${!s}>
            ${(s?.juz_start_pages??[]).map((o,l)=>h`<option value=${o} ?selected=${l+1===t.juz}>
                ${l+1}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("page")}</span>
          <select @change=${i}>
            ${n.map(o=>h`<option value=${o} ?selected=${o===t.page}>${o}</option>`)}
          </select>
        </label>
      </div>
    `}_color(t){return t[1]?this._data.theme.colors[t[1]]??null:null}_renderRuns(t){return t.map(s=>{let r=this._color(s);return r?h`<span class="r" style="color:${r}" title=${this._ruleName(s[1])}
            >${s[0]}</span
          >`:s[0]})}_renderVerses(t){let s=new Map(t.chapters.map(o=>[o.number,o])),r=[],n=[],i=()=>{n.length&&r.push(h`<p class="text" lang="ar" dir="rtl">${n}</p>`),n=[]};for(let o of t.verses)o.ayah===1&&(i(),r.push(this._renderSurahStart(o,s.get(o.surah)?.name_ar))),n.push(h`<span class="verse">${this._renderRuns(o.segments)}<span class="ayah-end"
              >&nbsp;۝${Se(o.ayah)}</span
            ></span>
            `);return i(),r}_renderSurahStart(t,s){return h`
      <div class="surah-banner" lang="ar" dir="rtl">سُورَةُ ${s??""}</div>
      ${t.basmala?h`<div class="basmala" lang="ar" dir="rtl">
            ${this._renderRuns(t.basmala)}
          </div>`:d}
    `}_renderNav(t){let s=t.learner?.khatm?.next_page;return h`
      <div class="nav" dir="rtl">
        <button
          class="icon"
          title=${this._t("previous")}
          ?disabled=${t.page<=1||this._busy}
          @click=${()=>this._go(t.page-1)}
        >
          ›
        </button>
        ${s&&s!==t.page?h`<button class="link" @click=${()=>this._go(s)}>
              ${this._t("my_page")} (${s})
            </button>`:h`<span></span>`}
        <button
          class="icon"
          title=${this._t("next")}
          ?disabled=${t.page>=t.page_count||this._busy}
          @click=${()=>this._go(t.page+1)}
        >
          ‹
        </button>
      </div>
    `}_renderActions(t){let s=t.learner;if(!s)return h`<div class="hint">${this._t("no_learner")}</div>`;let r=s.khatm;if(!r)return d;let n;r.finished?n=this._t("khatm_done"):r.done_today?n=`\u2713 ${this._t("portion_done")}`:r.portion_from_page===r.portion_to_page?n=this._t("portion_one",{from:r.portion_from_page??""}):n=this._t("portion",{from:r.portion_from_page??"",to:r.portion_to_page??""});let i=t.page<=r.position;return h`
      <div class="actions">
        <div class="status">
          <span>${s.name}</span>
          <span>${n}</span>
          <span class="pct">${r.progress.toFixed(1)} %</span>
        </div>
        ${i?h`<div class="read">✓ ${this._t("already_read")}</div>`:h`<button
              class="primary"
              ?disabled=${this._busy}
              @click=${()=>this._markRead()}
            >
              ${t.page>r.position+1?this._t("mark_read_to",{page:t.page}):this._t("mark_read")}
            </button>`}
      </div>
    `}_legendEntries(t){let s=new Map;for(let[r,n]of Object.entries(t.theme.colors)){if(!n)continue;let i=s.get(n)??[],o=this._ruleName(r);i.includes(o)||i.push(o),s.set(n,i)}return[...s.entries()]}_renderLegend(t){let s=this._legendEntries(t),r=t.theme;return h`
      <details class="legend" ?open=${this._showLegend}>
        <summary>${this._t("legend")}</summary>
        ${s.length?h`<ul style=${r.background?`background:${r.background}`:""}>
              ${s.map(([n,i])=>h`<li>
                  <span class="swatch" style="background:${n}"></span>
                  <span
                    class="label"
                    style=${r.text_color?`color:${r.text_color}`:""}
                    title=${r.legend[n]??""}
                    >${i.join(this._lang==="ar"?"\u060C ":", ")}</span
                  >
                </li>`)}
            </ul>`:h`<div class="hint">${this._t("no_rule")}</div>`}
      </details>
    `}_renderFooter(t){return h`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${t.attribution}</p>
        <p>
          <a href="https://tanzil.net" target="_blank" rel="noreferrer">tanzil.net</a> ·
          <a href="https://github.com/cpfair/quran-tajweed" target="_blank" rel="noreferrer"
            >cpfair/quran-tajweed</a
          >
          · Amiri Quran (SIL OFL 1.1)
        </p>
        <p class="warn">${this._t("generated")}</p>
      </details>
    `}};m.styles=Q`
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
      font-family: "${D(ke)}", "Amiri Quran", "Amiri", serif;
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
  `,g([P({attribute:!1})],m.prototype,"hass",2),g([_()],m.prototype,"_config",2),g([_()],m.prototype,"_data",2),g([_()],m.prototype,"_error",2),g([_()],m.prototype,"_busy",2),g([_()],m.prototype,"_showLegend",2),g([_()],m.prototype,"_translations",2),g([_()],m.prototype,"_index",2),m=g([F("halaqa-khatm-card")],m);customElements.define("halaqa-card",class extends m{});window.customCards=window.customCards||[];window.customCards.some(a=>a.type==="halaqa-khatm-card")||window.customCards.push({type:"halaqa-khatm-card",name:"Halaqa Khatm",get description(){let a=document.querySelector("home-assistant")?.hass;return L(a?.locale?.language??a?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});export{m as HalaqaKhatmCard};
