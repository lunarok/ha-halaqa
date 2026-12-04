var ot=Object.defineProperty;var lt=Object.getOwnPropertyDescriptor;var h=(n,s,e,t)=>{for(var a=t>1?void 0:t?lt(s,e):s,r=n.length-1,o;r>=0;r--)(o=n[r])&&(a=(t?o(s,e,a):o(a))||a);return t&&a&&ot(s,e,a),a};var re=globalThis,ie=re.ShadowRoot&&(re.ShadyCSS===void 0||re.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ue=Symbol(),qe=new WeakMap,J=class{constructor(s,e,t){if(this._$cssResult$=!0,t!==ue)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=e}get styleSheet(){let s=this.o,e=this.t;if(ie&&s===void 0){let t=e!==void 0&&e.length===1;t&&(s=qe.get(e)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),t&&qe.set(e,s))}return s}toString(){return this.cssText}},P=n=>new J(typeof n=="string"?n:n+"",void 0,ue),R=(n,...s)=>{let e=n.length===1?n[0]:s.reduce((t,a,r)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+n[r+1],n[0]);return new J(e,n,ue)},Me=(n,s)=>{if(ie)n.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of s){let t=document.createElement("style"),a=re.litNonce;a!==void 0&&t.setAttribute("nonce",a),t.textContent=e.cssText,n.appendChild(t)}},pe=ie?n=>n:n=>n instanceof CSSStyleSheet?(s=>{let e="";for(let t of s.cssRules)e+=t.cssText;return P(e)})(n):n;var{is:dt,defineProperty:ht,getOwnPropertyDescriptor:ct,getOwnPropertyNames:ut,getOwnPropertySymbols:pt,getPrototypeOf:gt}=Object,ne=globalThis,He=ne.trustedTypes,_t=He?He.emptyScript:"",mt=ne.reactiveElementPolyfillSupport,Y=(n,s)=>n,Z={toAttribute(n,s){switch(s){case Boolean:n=n?_t:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,s){let e=n;switch(s){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},oe=(n,s)=>!dt(n,s),Ue={attribute:!0,type:String,converter:Z,reflect:!1,useDefault:!1,hasChanged:oe};Symbol.metadata??=Symbol("metadata"),ne.litPropertyMetadata??=new WeakMap;var L=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,e=Ue){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(s,e),!e.noAccessor){let t=Symbol(),a=this.getPropertyDescriptor(s,t,e);a!==void 0&&ht(this.prototype,s,a)}}static getPropertyDescriptor(s,e,t){let{get:a,set:r}=ct(this.prototype,s)??{get(){return this[e]},set(o){this[e]=o}};return{get:a,set(o){let d=a?.call(this);r?.call(this,o),this.requestUpdate(s,d,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Ue}static _$Ei(){if(this.hasOwnProperty(Y("elementProperties")))return;let s=gt(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(Y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Y("properties"))){let e=this.properties,t=[...ut(e),...pt(e)];for(let a of t)this.createProperty(a,e[a])}let s=this[Symbol.metadata];if(s!==null){let e=litPropertyMetadata.get(s);if(e!==void 0)for(let[t,a]of e)this.elementProperties.set(t,a)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let a=this._$Eu(e,t);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let e=[];if(Array.isArray(s)){let t=new Set(s.flat(1/0).reverse());for(let a of t)e.unshift(pe(a))}else s!==void 0&&e.push(pe(s));return e}static _$Eu(s,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(s.set(t,this[t]),delete this[t]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Me(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,e,t){this._$AK(s,t)}_$ET(s,e){let t=this.constructor.elementProperties.get(s),a=this.constructor._$Eu(s,t);if(a!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:Z).toAttribute(e,t.type);this._$Em=s,r==null?this.removeAttribute(a):this.setAttribute(a,r),this._$Em=null}}_$AK(s,e){let t=this.constructor,a=t._$Eh.get(s);if(a!==void 0&&this._$Em!==a){let r=t.getPropertyOptions(a),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Z;this._$Em=a;let d=o.fromAttribute(e,r.type);this[a]=d??this._$Ej?.get(a)??d,this._$Em=null}}requestUpdate(s,e,t,a=!1,r){if(s!==void 0){let o=this.constructor;if(a===!1&&(r=this[s]),t??=o.getPropertyOptions(s),!((t.hasChanged??oe)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(o._$Eu(s,t))))return;this.C(s,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,e,{useDefault:t,reflect:a,wrapped:r},o){t&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,o??e??this[s]),r!==!0||o!==void 0)||(this._$AL.has(s)||(this.hasUpdated||t||(e=void 0),this._$AL.set(s,e)),a===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,r]of this._$Ep)this[a]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[a,r]of t){let{wrapped:o}=r,d=this[a];o!==!0||this._$AL.has(a)||d===void 0||this.C(a,void 0,r,d)}}let s=!1,e=this._$AL;try{s=this.shouldUpdate(e),s?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw s=!1,this._$EM(),t}s&&this._$AE(e)}willUpdate(s){}_$AE(s){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(s){}firstUpdated(s){}};L.elementStyles=[],L.shadowRootOptions={mode:"open"},L[Y("elementProperties")]=new Map,L[Y("finalized")]=new Map,mt?.({ReactiveElement:L}),(ne.reactiveElementVersions??=[]).push("2.1.2");var ye=globalThis,Ie=n=>n,le=ye.trustedTypes,Oe=le?le.createPolicy("lit-html",{createHTML:n=>n}):void 0,Ge="$lit$",j=`lit$${Math.random().toFixed(9).slice(2)}$`,Ve="?"+j,ft=`<${Ve}>`,F=document,ee=()=>F.createComment(""),te=n=>n===null||typeof n!="object"&&typeof n!="function",we=Array.isArray,bt=n=>we(n)||typeof n?.[Symbol.iterator]=="function",ge=`[ 	
\f\r]`,X=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Fe=/-->/g,De=/>/g,I=RegExp(`>|${ge}(?:([^\\s"'>=/]+)(${ge}*=${ge}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ke=/'/g,Be=/"/g,Qe=/^(?:script|style|textarea|title)$/i,$e=n=>(s,...e)=>({_$litType$:n,strings:s,values:e}),i=$e(1),Wt=$e(2),Gt=$e(3),D=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),We=new WeakMap,O=F.createTreeWalker(F,129);function Je(n,s){if(!we(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Oe!==void 0?Oe.createHTML(s):s}var vt=(n,s)=>{let e=n.length-1,t=[],a,r=s===2?"<svg>":s===3?"<math>":"",o=X;for(let d=0;d<e;d++){let c=n[d],_,m,p=-1,g=0;for(;g<c.length&&(o.lastIndex=g,m=o.exec(c),m!==null);)g=o.lastIndex,o===X?m[1]==="!--"?o=Fe:m[1]!==void 0?o=De:m[2]!==void 0?(Qe.test(m[2])&&(a=RegExp("</"+m[2],"g")),o=I):m[3]!==void 0&&(o=I):o===I?m[0]===">"?(o=a??X,p=-1):m[1]===void 0?p=-2:(p=o.lastIndex-m[2].length,_=m[1],o=m[3]===void 0?I:m[3]==='"'?Be:Ke):o===Be||o===Ke?o=I:o===Fe||o===De?o=X:(o=I,a=void 0);let v=o===I&&n[d+1].startsWith("/>")?" ":"";r+=o===X?c+ft:p>=0?(t.push(_),c.slice(0,p)+Ge+c.slice(p)+j+v):c+j+(p===-2?d:v)}return[Je(n,r+(n[e]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),t]},ae=class n{constructor({strings:s,_$litType$:e},t){let a;this.parts=[];let r=0,o=0,d=s.length-1,c=this.parts,[_,m]=vt(s,e);if(this.el=n.createElement(_,t),O.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(a=O.nextNode())!==null&&c.length<d;){if(a.nodeType===1){if(a.hasAttributes())for(let p of a.getAttributeNames())if(p.endsWith(Ge)){let g=m[o++],v=a.getAttribute(p).split(j),S=/([.?@])?(.*)/.exec(g);c.push({type:1,index:r,name:S[2],strings:v,ctor:S[1]==="."?me:S[1]==="?"?fe:S[1]==="@"?be:Q}),a.removeAttribute(p)}else p.startsWith(j)&&(c.push({type:6,index:r}),a.removeAttribute(p));if(Qe.test(a.tagName)){let p=a.textContent.split(j),g=p.length-1;if(g>0){a.textContent=le?le.emptyScript:"";for(let v=0;v<g;v++)a.append(p[v],ee()),O.nextNode(),c.push({type:2,index:++r});a.append(p[g],ee())}}}else if(a.nodeType===8)if(a.data===Ve)c.push({type:2,index:r});else{let p=-1;for(;(p=a.data.indexOf(j,p+1))!==-1;)c.push({type:7,index:r}),p+=j.length-1}r++}}static createElement(s,e){let t=F.createElement("template");return t.innerHTML=s,t}};function V(n,s,e=n,t){if(s===D)return s;let a=t!==void 0?e._$Co?.[t]:e._$Cl,r=te(s)?void 0:s._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),r===void 0?a=void 0:(a=new r(n),a._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=a:e._$Cl=a),a!==void 0&&(s=V(n,a._$AS(n,s.values),a,t)),s}var _e=class{constructor(s,e){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:e},parts:t}=this._$AD,a=(s?.creationScope??F).importNode(e,!0);O.currentNode=a;let r=O.nextNode(),o=0,d=0,c=t[0];for(;c!==void 0;){if(o===c.index){let _;c.type===2?_=new se(r,r.nextSibling,this,s):c.type===1?_=new c.ctor(r,c.name,c.strings,this,s):c.type===6&&(_=new ve(r,this,s)),this._$AV.push(_),c=t[++d]}o!==c?.index&&(r=O.nextNode(),o++)}return O.currentNode=F,a}p(s){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(s,t,e),e+=t.strings.length-2):t._$AI(s[e])),e++}},se=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,e,t,a){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=s,this._$AB=e,this._$AM=t,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,e=this._$AM;return e!==void 0&&s?.nodeType===11&&(s=e.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,e=this){s=V(this,s,e),te(s)?s===l||s==null||s===""?(this._$AH!==l&&this._$AR(),this._$AH=l):s!==this._$AH&&s!==D&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):bt(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==l&&te(this._$AH)?this._$AA.nextSibling.data=s:this.T(F.createTextNode(s)),this._$AH=s}$(s){let{values:e,_$litType$:t}=s,a=typeof t=="number"?this._$AC(s):(t.el===void 0&&(t.el=ae.createElement(Je(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===a)this._$AH.p(e);else{let r=new _e(a,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(s){let e=We.get(s.strings);return e===void 0&&We.set(s.strings,e=new ae(s)),e}k(s){we(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,a=0;for(let r of s)a===e.length?e.push(t=new n(this.O(ee()),this.O(ee()),this,this.options)):t=e[a],t._$AI(r),a++;a<e.length&&(this._$AR(t&&t._$AB.nextSibling,a),e.length=a)}_$AR(s=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);s!==this._$AB;){let t=Ie(s).nextSibling;Ie(s).remove(),s=t}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},Q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,e,t,a,r){this.type=1,this._$AH=l,this._$AN=void 0,this.element=s,this.name=e,this._$AM=a,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=l}_$AI(s,e=this,t,a){let r=this.strings,o=!1;if(r===void 0)s=V(this,s,e,0),o=!te(s)||s!==this._$AH&&s!==D,o&&(this._$AH=s);else{let d=s,c,_;for(s=r[0],c=0;c<r.length-1;c++)_=V(this,d[t+c],e,c),_===D&&(_=this._$AH[c]),o||=!te(_)||_!==this._$AH[c],_===l?s=l:s!==l&&(s+=(_??"")+r[c+1]),this._$AH[c]=_}o&&!a&&this.j(s)}j(s){s===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},me=class extends Q{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===l?void 0:s}},fe=class extends Q{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==l)}},be=class extends Q{constructor(s,e,t,a,r){super(s,e,t,a,r),this.type=5}_$AI(s,e=this){if((s=V(this,s,e,0)??l)===D)return;let t=this._$AH,a=s===l&&t!==l||s.capture!==t.capture||s.once!==t.once||s.passive!==t.passive,r=s!==l&&(t===l||a);a&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},ve=class{constructor(s,e,t){this.element=s,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(s){V(this,s)}};var yt=ye.litHtmlPolyfillSupport;yt?.(ae,se),(ye.litHtmlVersions??=[]).push("3.3.3");var Ye=(n,s,e)=>{let t=e?.renderBefore??s,a=t._$litPart$;if(a===void 0){let r=e?.renderBefore??null;t._$litPart$=a=new se(s.insertBefore(ee(),r),r,void 0,e??{})}return a._$AI(n),a};var xe=globalThis,y=class extends L{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Ye(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};y._$litElement$=!0,y.finalized=!0,xe.litElementHydrateSupport?.({LitElement:y});var wt=xe.litElementPolyfillSupport;wt?.({LitElement:y});(xe.litElementVersions??=[]).push("4.2.2");var x=n=>(s,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(n,s)}):customElements.define(n,s)};var $t={attribute:!0,type:String,converter:Z,reflect:!1,hasChanged:oe},xt=(n=$t,s,e)=>{let{kind:t,metadata:a}=e,r=globalThis.litPropertyMetadata.get(a);if(r===void 0&&globalThis.litPropertyMetadata.set(a,r=new Map),t==="setter"&&((n=Object.create(n)).wrapped=!0),r.set(e.name,n),t==="accessor"){let{name:o}=e;return{set(d){let c=s.get.call(this);s.set.call(this,d),this.requestUpdate(o,c,n,!0,d)},init(d){return d!==void 0&&this.C(o,void 0,n,d),d}}}if(t==="setter"){let{name:o}=e;return function(d){let c=this[o];s.call(this,d),this.requestUpdate(o,c,n,!0,d)}}throw Error("Unsupported decorator location: "+t)};function f(n){return(s,e)=>typeof e=="object"?xt(n,s,e):((t,a,r)=>{let o=a.hasOwnProperty(r);return a.constructor.createProperty(r,t),o?Object.getOwnPropertyDescriptor(a,r):void 0})(n,s,e)}function u(n){return f({...n,state:!0,attribute:!1})}var he=["full","title","progress","none"];function k(n){let s=n?.header;return s&&he.includes(s)?s:n?.show_name===!1?"title":"full"}function N(n){if(n.header&&!he.includes(n.header))throw new Error(`header must be one of ${he.join(", ")}`)}function q(n){return{name:"header",selector:{select:{mode:"dropdown",options:he.map(s=>({value:s,label:n(s)}))}}}}var ke={en:{translation:"Translation shown under each verse",no_translation:"None (Arabic only)",downloading:"Downloading the translation ({progress}/{total})\u2026",translation_error:"The translation could not be downloaded.",translation_credit:"Translation: {title}, version {version}, {source}. Unchanged text.",footnotes:"Notes",surah:"Surah",description:"Read today's portion of the Quran with tajweed colours.",height:"Page height (px, default: 15 lines)",page:"Page",juz:"Juz",portion:"Today's portion: pages {from} to {to}",portion_one:"Today's portion: page {from}",portion_done:"Today's portion is read",khatm_done:"Khatm completed",mark_read:"Mark as read",mark_read_to:"Mark as read up to page {page}",already_read:"Already read",my_page:"My page",previous:"Previous page",next:"Next page",legend:"Legend",no_rule:"No tajweed rule on this page.",generated:"Tajweed colours are generated by software: check them against a printed mushaf before teaching.",no_learner:"You are not a Halaqa learner yet: add one in the integration settings to track your reading.",not_loaded:"Halaqa is not set up.",error:"Could not load the page.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",show_legend:"Show the legend",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",title:"Khatm",progress:"{surahs} surahs \xB7 {pct} % of the Quran"},fr:{translation:"Traduction affich\xE9e sous chaque verset",no_translation:"Aucune (arabe seul)",downloading:"T\xE9l\xE9chargement de la traduction ({progress}/{total})\u2026",translation_error:"La traduction n'a pas pu \xEAtre t\xE9l\xE9charg\xE9e.",translation_credit:"Traduction : {title}, version {version}, {source}. Texte non modifi\xE9.",footnotes:"Notes",surah:"Sourate",description:"Lire la portion du jour du Coran avec les couleurs du tajwid.",height:"Hauteur de la page (px, par d\xE9faut : 15 lignes)",page:"Page",juz:"Juz",portion:"Portion du jour : pages {from} \xE0 {to}",portion_one:"Portion du jour : page {from}",portion_done:"Portion du jour lue",khatm_done:"Khatm termin\xE9",mark_read:"Marquer comme lu",mark_read_to:"Marquer comme lu jusqu'\xE0 la page {page}",already_read:"D\xE9j\xE0 lu",my_page:"Ma page",previous:"Page pr\xE9c\xE9dente",next:"Page suivante",legend:"L\xE9gende",no_rule:"Aucune r\xE8gle de tajwid sur cette page.",generated:"Les couleurs du tajwid sont g\xE9n\xE9r\xE9es par programme : \xE0 comparer au mushaf papier avant tout usage en cours.",no_learner:"Vous n'\xEAtes pas encore lecteur Halaqa : ajoutez-vous dans les param\xE8tres de l'int\xE9gration pour suivre votre lecture.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger la page.",sources:"Sources",learner:"Lecteur (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me du lecteur)",font_size:"Taille du texte arabe (px)",show_legend:"Afficher la l\xE9gende",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",title:"Khatm",progress:"{surahs} sourates \xB7 {pct} % du Coran"},ar:{translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629",no_translation:"\u0628\u0644\u0627 \u062A\u0631\u062C\u0645\u0629 (\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637)",downloading:"\u062C\u0627\u0631\u064D \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629 ({progress}/{total})\u2026",translation_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629.",translation_credit:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {title}\u060C \u0627\u0644\u0625\u0635\u062F\u0627\u0631 {version}\u060C {source}. \u0646\u0635 \u063A\u064A\u0631 \u0645\u0639\u062F\u064E\u0651\u0644.",footnotes:"\u062D\u0648\u0627\u0634\u064D",surah:"\u0633\u0648\u0631\u0629",description:"\u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645 \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646 \u0628\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F.",height:"\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0635\u0641\u062D\u0629 (px\u060C \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0661\u0665 \u0633\u0637\u0631\u064B\u0627)",page:"\u0635\u0641\u062D\u0629",juz:"\u062C\u0632\u0621",portion:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0645\u0646 \u0635\u0641\u062D\u0629 {from} \u0625\u0644\u0649 {to}",portion_one:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0635\u0641\u062D\u0629 {from}",portion_done:"\u062A\u0645\u0651\u062A \u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645",khatm_done:"\u062A\u0645\u0651\u062A \u0627\u0644\u062E\u062A\u0645\u0629",mark_read:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629",mark_read_to:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u062D\u062A\u0649 \u0635\u0641\u062D\u0629 {page}",already_read:"\u0645\u0642\u0631\u0648\u0621\u0629",my_page:"\u0635\u0641\u062D\u062A\u064A",previous:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",next:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",legend:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",no_rule:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062D\u0643\u0627\u0645 \u062A\u062C\u0648\u064A\u062F \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.",generated:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F \u0645\u0648\u0644\u0651\u062F\u0629 \u0622\u0644\u064A\u064B\u0627: \u062A\u064F\u0631\u0627\u062C\u064E\u0639 \u0639\u0644\u0649 \u0645\u0635\u062D\u0641 \u0645\u0637\u0628\u0648\u0639 \u0642\u0628\u0644 \u0627\u0633\u062A\u0639\u0645\u0627\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062A\u0639\u0644\u064A\u0645.",no_learner:"\u0644\u0633\u062A \u0642\u0627\u0631\u0626\u064B\u0627 \u0641\u064A \u062D\u0644\u0642\u0629 \u0628\u0639\u062F: \u0623\u0636\u0641 \u0646\u0641\u0633\u0643 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0642\u0631\u0627\u0621\u062A\u0643.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0642\u0627\u0631\u0626 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0627\u0644\u064A)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0642\u0627\u0631\u0626)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",show_legend:"\u0625\u0638\u0647\u0627\u0631 \u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",title:"\u0627\u0644\u062E\u062A\u0645\u0629",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646"},id:{translation:"Terjemahan di bawah setiap ayat",no_translation:"Tidak ada (hanya bahasa Arab)",downloading:"Mengunduh terjemahan ({progress}/{total})\u2026",translation_error:"Terjemahan tidak dapat diunduh.",translation_credit:"Terjemahan: {title}, versi {version}, {source}. Teks tidak diubah.",footnotes:"Catatan",surah:"Surah",description:"Baca bacaan Al-Qur'an hari ini dengan warna tajwid.",height:"Tinggi halaman (px, bawaan: 15 baris)",page:"Halaman",juz:"Juz",portion:"Bacaan hari ini: halaman {from} sampai {to}",portion_one:"Bacaan hari ini: halaman {from}",portion_done:"Bacaan hari ini sudah selesai",khatm_done:"Khatam selesai",mark_read:"Tandai sudah dibaca",mark_read_to:"Tandai sudah dibaca sampai halaman {page}",already_read:"Sudah dibaca",my_page:"Halaman saya",previous:"Halaman sebelumnya",next:"Halaman berikutnya",legend:"Keterangan",no_rule:"Tidak ada hukum tajwid di halaman ini.",generated:"Warna tajwid dibuat oleh program: periksa dengan mushaf cetak sebelum dipakai mengajar.",no_learner:"Anda belum menjadi pembaca Halaqa: tambahkan diri Anda di pengaturan integrasi untuk mencatat bacaan.",not_loaded:"Halaqa belum diatur.",error:"Halaman tidak dapat dimuat.",sources:"Sumber",learner:"Pembaca (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema pembaca)",font_size:"Ukuran teks Arab (px)",show_legend:"Tampilkan keterangan",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",title:"Khatam",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an"}};function Ae(n){let s=(n||"en").split("-")[0];return s in ke?s:"en"}function w(n,s,e={}){let t=ke[Ae(n)][s]??ke.en[s];for(let[a,r]of Object.entries(e))t=t.replace(`{${a}}`,String(r));return t}var kt="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function K(n){return String(n).replace(/\d/g,s=>kt[Number(s)])}var Ze=["quran_com","nuraniyah","indonesia"];async function At(){if(customElements.get("ha-form")||!window.loadCardHelpers)return;await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.()}var C=class extends y{constructor(){super(...arguments);this._learners=[];this._themeNames={};this._quranTranslations=[];this._label=e=>w(this.hass?.language,e.name)}setConfig(e){this._config=e}async firstUpdated(){if(await At(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/learners"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}try{let e=await this.hass.callWS({type:"frontend/get_translations",language:this.hass.language,category:"selector",integration:["halaqa"]}),t="component.halaqa.selector.tajweed_theme.options.";this._themeNames=Object.fromEntries(Ze.map(a=>[a,e.resources[t+a]??a]))}catch{this._themeNames={}}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:Ze.map(e=>({value:e,label:this._themeNames[e]??e}))}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:w(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"height",selector:{number:{min:200,max:2e3,mode:"box"}}},{name:"show_legend",selector:{boolean:{}}},q(e=>w(this.hass?.language,`header_${e}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","font_size","height"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:i`<ha-form
      .hass=${this.hass}
      .data=${{show_legend:!0,header:k(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};h([f({attribute:!1})],C.prototype,"hass",2),h([u()],C.prototype,"_config",2),h([u()],C.prototype,"_learners",2),h([u()],C.prototype,"_themeNames",2),h([u()],C.prototype,"_quranTranslations",2),C=h([x("halaqa-khatm-card-editor")],C);var Xe="Halaqa Amiri Quran",St=28;function Tt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${Xe}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var A=class extends y{constructor(){super(...arguments);this._busy=!1;this._showLegend=!1;this._translations={};this._request=0}static getConfigElement(){return document.createElement("halaqa-khatm-card-editor")}static getStubConfig(){return{show_legend:!0}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");N(e);let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation;this._config=e,this._showLegend=e.show_legend!==!1,t&&this.hass&&(this._page=void 0,this._load())}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Tt()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;let t=this._lang;if(t!==this._translationsLang&&(this._translationsLang=t,this._loadTranslations(t)),!this._data&&!this._error&&!this._busy){this._load();return}let a=this._data?.learner?.progress_entity_id,r=a?this.hass.states[a]?.last_updated:void 0;r&&this._progressStamp&&r!==this._progressStamp&&this._load(this._page),this._progressStamp=r}get _lang(){return Ae(this.hass?.locale?.language??this.hass?.language)}_t(e,t){return w(this._lang,e,t)}async _loadTranslations(e){try{let t=await this.hass.callWS({type:"frontend/get_translations",language:e,category:"selector",integration:["halaqa"]});this._translations=t.resources}catch{this._translations={}}}_ruleName(e){return this._translations[`component.halaqa.selector.tajweed_rule.options.${e}`]??e}async _load(e){if(!this.hass||!this._config)return;this._busy=!0;let t=++this._request;try{let a={type:"halaqa/page"};e&&(a.page=e),this._config.learner&&(a.subentry_id=this._config.learner),this._config.theme&&(a.theme=this._config.theme),this._config.translation&&(a.translation=this._config.translation),this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let r=await this.hass.callWS(a);if(t!==this._request)return;let o=this._data?.page!==r.page;this._data=r,this._page=r.page,o&&(await this.updateComplete,this.shadowRoot?.querySelector(".page")?.scrollTo({top:0})),this._error=void 0,this._pollTranslation(r);let d=r.learner?.progress_entity_id;this._progressStamp=d?this.hass.states[d]?.last_updated:void 0}catch(a){if(t!==this._request)return;let r=a?.code;this._error=r==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_pollTranslation(e){window.clearTimeout(this._poll),(e.translation?.state==="downloading"||e.translation?.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._load(this._page)},3e3))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}_go(e){!this._data||e<1||e>this._data.page_count||this._load(e)}async _markRead(){let e=this._data;if(!this.hass||!e?.learner)return;let t=e.page,a={to_page:t};this._config?.learner&&e.learner.device_id&&(a.device_id=e.learner.device_id);let r=e.learner.khatm?.portion_to_page??t,o=Math.min(t<r?t+1:t,e.page_count);this._page=o,this._busy=!0;try{await this.hass.callService("halaqa","mark_read",a),await this._load(o)}finally{this._busy=!1}}render(){if(!this._config||!this.hass)return l;if(this._error)return i`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._data;if(!e)return i`<ha-card><div class="message">…</div></ha-card>`;let t=e.theme,a=Number(this._config.font_size)||St,r=Number(this._config.height)||0,o=[`--halaqa-font-size:${a}px`,r?`--halaqa-page-height:${r}px`:"",t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";");return i`
      <ha-card>
        ${this._renderTitle(e)} ${this._renderHeader(e)}
        <div class="page ${t.background?"themed":""}" style=${o}>
          ${this._renderVerses(e)}
        </div>
        ${this._renderNav(e)} ${this._renderActions(e)}
        ${this._renderLegend(e)} ${this._renderFooter(e)}
      </ha-card>
    `}_renderTitle(e){let t=e.learner,a=k(this._config);if(a==="none")return l;let r=t?.khatm,o=r?(this._index?.surahs??[]).filter(d=>d.end_page<=r.position).length:0;return i`<div class="top">
      ${a==="progress"?l:i`<div class="title">
            ${this._t("title")}${t&&a==="full"?i` · ${t.name}`:l}
          </div>`}
      ${r?i`<div class="sub">
            ${this._t("progress",{surahs:o,pct:r.progress.toFixed(1)})}
          </div>`:l}
    </div>`}_renderHeader(e){let t=this._index,a=e.verses[0]?.surah??e.chapters[0]?.number,r=Array.from({length:e.page_count},(d,c)=>c+1),o=d=>this._go(Number(d.target.value));return i`
      <div class="header">
        <label class="menu surah-menu">
          <span>${this._t("surah")}</span>
          <select @change=${o} ?disabled=${!t}>
            ${(t?.surahs??[]).map(d=>i`<option value=${d.start_page} ?selected=${d.number===a}>
                ${d.number}. ${d.name_ar} · ${d.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("juz")}</span>
          <select @change=${o} ?disabled=${!t}>
            ${(t?.juz_start_pages??[]).map((d,c)=>i`<option value=${d} ?selected=${c+1===e.juz}>
                ${c+1}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("page")}</span>
          <select @change=${o}>
            ${r.map(d=>i`<option value=${d} ?selected=${d===e.page}>${d}</option>`)}
          </select>
        </label>
      </div>
    `}_color(e){return e[1]?this._data.theme.colors[e[1]]??null:null}_renderRuns(e){return e.map(t=>{let a=this._color(t);return a?i`<span class="r" style="color:${a}" title=${this._ruleName(t[1])}
            >${t[0]}</span
          >`:t[0]})}_renderVerses(e){let t=e.translation;if(t?.state==="ready"&&t.verses)return this._renderBilingual(e,t.verses);let a=t?.state==="downloading"||t?.state==="missing"?i`<div class="tr-notice">
            ${this._t("downloading",{progress:t.progress??0,total:t.total??114})}
          </div>`:t?.state==="error"?i`<div class="tr-notice warn">${this._t("translation_error")}</div>`:l;return i`${a}${this._renderMushaf(e)}`}_renderBilingual(e,t){let a=new Map(e.chapters.map(o=>[o.number,o])),r=e.translation?.info?.language??"";return e.verses.map((o,d)=>{let[c,_]=t[d]??["",""];return i`
        ${o.ayah===1?this._renderSurahStart(o,a.get(o.surah)?.name_ar):l}
        <div class="bi">
          <p class="text" lang="ar" dir="rtl">
            ${this._renderRuns(o.segments)}<span class="ayah-end"
              >&nbsp;۝${K(o.ayah)}</span
            >
          </p>
          <p class="tr" lang=${r} dir="ltr">
            <span class="tr-num">${o.surah}:${o.ayah}</span> ${c}
          </p>
          ${_?i`<details class="notes" lang=${r} dir="ltr">
                <summary>${this._t("footnotes")}</summary>
                <p>${_}</p>
              </details>`:l}
        </div>
      `})}_renderMushaf(e){let t=new Map(e.chapters.map(d=>[d.number,d])),a=[],r=[],o=()=>{r.length&&a.push(i`<p class="text" lang="ar" dir="rtl">${r}</p>`),r=[]};for(let d of e.verses)d.ayah===1&&(o(),a.push(this._renderSurahStart(d,t.get(d.surah)?.name_ar))),r.push(i`<span class="verse">${this._renderRuns(d.segments)}<span class="ayah-end"
              >&nbsp;۝${K(d.ayah)}</span
            ></span>
            `);return o(),a}_renderSurahStart(e,t){return i`
      <div class="surah-banner" lang="ar" dir="rtl">سُورَةُ ${t??""}</div>
      ${e.basmala?i`<div class="basmala" lang="ar" dir="rtl">
            ${this._renderRuns(e.basmala)}
          </div>`:l}
    `}_renderNav(e){let t=e.learner?.khatm?.next_page;return i`
      <div class="nav" dir="rtl">
        <button
          class="icon"
          title=${this._t("previous")}
          ?disabled=${e.page<=1||this._busy}
          @click=${()=>this._go(e.page-1)}
        >
          ›
        </button>
        ${t&&t!==e.page?i`<button class="link" @click=${()=>this._go(t)}>
              ${this._t("my_page")} (${t})
            </button>`:i`<span></span>`}
        <button
          class="icon"
          title=${this._t("next")}
          ?disabled=${e.page>=e.page_count||this._busy}
          @click=${()=>this._go(e.page+1)}
        >
          ‹
        </button>
      </div>
    `}_renderActions(e){let t=e.learner;if(!t)return i`<div class="hint">${this._t("no_learner")}</div>`;let a=t.khatm;if(!a)return l;let r;a.finished?r=this._t("khatm_done"):a.done_today?r=`\u2713 ${this._t("portion_done")}`:a.portion_from_page===a.portion_to_page?r=this._t("portion_one",{from:a.portion_from_page??""}):r=this._t("portion",{from:a.portion_from_page??"",to:a.portion_to_page??""});let o=e.page<=a.position;return i`
      <div class="actions">
        <div class="status">
          ${k(this._config)==="full"?i`<span>${t.name}</span>`:l}
          <span>${r}</span>
          <span class="pct">${a.progress.toFixed(1)} %</span>
        </div>
        ${o?i`<div class="read">✓ ${this._t("already_read")}</div>`:i`<button
              class="primary"
              ?disabled=${this._busy}
              @click=${()=>this._markRead()}
            >
              ${e.page>a.position+1?this._t("mark_read_to",{page:e.page}):this._t("mark_read")}
            </button>`}
      </div>
    `}_legendEntries(e){let t=new Map;for(let[a,r]of Object.entries(e.theme.colors)){if(!r)continue;let o=t.get(r)??[],d=this._ruleName(a);o.includes(d)||o.push(d),t.set(r,o)}return[...t.entries()]}_renderLegend(e){let t=this._legendEntries(e),a=e.theme;return i`
      <details class="legend" ?open=${this._showLegend}>
        <summary>${this._t("legend")}</summary>
        ${t.length?i`<ul style=${a.background?`background:${a.background}`:""}>
              ${t.map(([r,o])=>i`<li>
                  <span class="swatch" style="background:${r}"></span>
                  <span
                    class="label"
                    style=${a.text_color?`color:${a.text_color}`:""}
                    title=${a.legend[r]??""}
                    >${o.join(this._lang==="ar"?"\u060C ":", ")}</span
                  >
                </li>`)}
            </ul>`:i`<div class="hint">${this._t("no_rule")}</div>`}
      </details>
    `}_renderFooter(e){return i`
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
        ${e.translation?.info?i`<p>
              ${this._t("translation_credit",{title:e.translation.info.title,version:e.translation.info.version??"?",source:e.translation.info.source})}
              <a href=${e.translation.info.source_url} target="_blank" rel="noreferrer"
                >${e.translation.info.source}</a
              >
            </p>`:l}
        <p class="warn">${this._t("generated")}</p>
      </details>
    `}};A.styles=R`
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
      font-family: "${P(Xe)}", "Amiri Quran", "Amiri", serif;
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
  `,h([f({attribute:!1})],A.prototype,"hass",2),h([u()],A.prototype,"_config",2),h([u()],A.prototype,"_data",2),h([u()],A.prototype,"_error",2),h([u()],A.prototype,"_busy",2),h([u()],A.prototype,"_showLegend",2),h([u()],A.prototype,"_translations",2),h([u()],A.prototype,"_index",2),A=h([x("halaqa-khatm-card")],A);customElements.define("halaqa-card",class extends A{});window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-khatm-card")||window.customCards.push({type:"halaqa-khatm-card",name:"Halaqa Khatm",get description(){let n=document.querySelector("home-assistant")?.hass;return w(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Se={en:{listen:"Listen",stop:"Stop",listen_browser:"Listen here",audio_error:"The audio could not be played in this browser.",audio_credit:"Audio: EveryAyah.com, verse by verse.",media_player:"Speaker for \xAB Listen \xBB (default: the hifz speaker)",description:"Memorize the Quran: today's new passages and spaced reviews.",today:"Today",new:"New",review:"Review",overdue:"{days} d late",stage_learning:"learning",stage_young:"consolidating",stage_mature:"well known",verses:"verses {from}\u2013{to}",whole:"whole surah",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite from memory, starting with:",memorized:"Memorized",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hifz is done",next_review:"Next review: {date}",plan_finished:"The whole Quran is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{surahs} surahs \xB7 {pct} % of the Quran",reviewed:"{count} recited today",no_learner:"You do not follow the hifz yet: add a \xAB Hifz \xBB device in the integration settings.",not_loaded:"Halaqa is not set up.",error:"Could not load the hifz.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",browse:"Read a surah",back_today:"Back to today's work",close:"Close",rec_record:"Record",rec_recording:"Recording\u2026 {time}",rec_stop:"Stop",rec_retry:"Start again",rec_keep:"Keep",rec_saving:"Saving\u2026",rec_send:"Send to the teacher",rec_send_original:"Send the original (test)",rec_download:"Download",rec_whatsapp:"Open WhatsApp (text only)",rec_delete:"Delete",rec_confirm_delete:"Delete?",rec_list:"Recordings of this passage ({count})",rec_all:"All my recordings ({count})",rec_no_mic:"No microphone here: recording needs an HTTPS connection and a browser that can record.",rec_denied:"Microphone access was refused. Allow the microphone for Home Assistant (browser or app settings), then try again.",rec_error:"The recording failed.",rec_upload_error:"The recording could not be kept ({code}).",rec_share_unavailable:"This browser cannot share files (Home Assistant app view?). Download the file and share it from your files, or open this dashboard in Chrome.",rec_share_again:"File ready: tap \xAB Send \xBB again.",rec_share_error:"Sharing failed ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Surah {surah}",rec_surah_verses:"Surah {surah}, verses {from}-{to}",rec_retention:"Kept {days} days on Home Assistant, with no public link.",rec_retention_forever:"Kept on Home Assistant, with no public link.",rec_max:"Maximum length reached ({minutes} min).",rec_option:"Record the recitation (button under the passage)"},fr:{listen:"\xC9couter",stop:"Arr\xEAter",listen_browser:"\xC9couter ici",audio_error:"L'audio n'a pas pu \xEAtre lu dans ce navigateur.",audio_credit:"Audio : EveryAyah.com, verset par verset.",media_player:"Enceinte pour \xAB \xC9couter \xBB (par d\xE9faut : celle du hifz)",description:"M\xE9moriser le Coran : les nouveaux passages du jour et les r\xE9visions espac\xE9es.",today:"Aujourd'hui",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",stage_learning:"en apprentissage",stage_young:"en consolidation",stage_mature:"bien ancr\xE9",verses:"versets {from} \xE0 {to}",whole:"sourate enti\xE8re",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez de m\xE9moire, en commen\xE7ant par :",memorized:"M\xE9moris\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Hifz du jour termin\xE9",next_review:"Prochaine r\xE9vision : {date}",plan_finished:"Tout le Coran est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{surahs} sourates \xB7 {pct} % du Coran",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",no_learner:"Vous ne suivez pas encore le hifz : ajoutez un \xE9quipement \xAB Hifz \xBB dans les param\xE8tres de l'int\xE9gration.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le hifz.",sources:"Sources",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",browse:"Lire une sourate",back_today:"Revenir au programme du jour",close:"Fermer",rec_record:"Enregistrer",rec_recording:"Enregistrement\u2026 {time}",rec_stop:"Arr\xEAter",rec_retry:"Recommencer",rec_keep:"Garder",rec_saving:"Sauvegarde\u2026",rec_send:"Envoyer \xE0 l'ustadh",rec_send_original:"Envoyer l'original (test)",rec_download:"T\xE9l\xE9charger",rec_whatsapp:"Ouvrir WhatsApp (texte seul)",rec_delete:"Supprimer",rec_confirm_delete:"Supprimer ?",rec_list:"Enregistrements de ce passage ({count})",rec_all:"Tous mes enregistrements ({count})",rec_no_mic:"Pas de micro ici : l'enregistrement demande une connexion HTTPS et un navigateur qui sait enregistrer.",rec_denied:"L'acc\xE8s au micro a \xE9t\xE9 refus\xE9. Autorisez le micro pour Home Assistant (r\xE9glages du navigateur ou de l'appli), puis r\xE9essayez.",rec_error:"L'enregistrement a \xE9chou\xE9.",rec_upload_error:"L'enregistrement n'a pas pu \xEAtre gard\xE9 ({code}).",rec_share_unavailable:"Ce navigateur ne sait pas partager de fichier (vue de l'appli Home Assistant ?). T\xE9l\xE9chargez le fichier puis partagez-le depuis vos fichiers, ou ouvrez ce tableau de bord dans Chrome.",rec_share_again:"Fichier pr\xEAt : touchez \xE0 nouveau \xAB Envoyer \xBB.",rec_share_error:"Le partage a \xE9chou\xE9 ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Sourate {surah}",rec_surah_verses:"Sourate {surah}, versets {from}-{to}",rec_retention:"Gard\xE9s {days} jours sur Home Assistant, sans lien public.",rec_retention_forever:"Gard\xE9s sur Home Assistant, sans lien public.",rec_max:"Dur\xE9e maximale atteinte ({minutes} min).",rec_option:"Enregistrer la r\xE9citation (bouton sous le passage)"},id:{listen:"Dengarkan",stop:"Hentikan",listen_browser:"Dengarkan di sini",audio_error:"Audio tidak dapat diputar di peramban ini.",audio_credit:"Audio: EveryAyah.com, per ayat.",media_player:"Speaker untuk \xAB Dengarkan \xBB (bawaan: speaker hifz)",description:"Menghafal Al-Qur'an: bagian baru hari ini dan murajaah berjarak.",today:"Hari ini",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",stage_learning:"sedang dihafal",stage_young:"sedang dikuatkan",stage_mature:"sudah kuat",verses:"ayat {from}\u2013{to}",whole:"satu surah",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Baca dari hafalan, dimulai dengan:",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hifz hari ini selesai",next_review:"Murajaah berikutnya: {date}",plan_finished:"Seluruh Al-Qur'an ada dalam murajaah Anda. Masya Allah!",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an",reviewed:"{count} disetor hari ini",no_learner:"Anda belum mengikuti hifz: tambahkan perangkat \xAB Hifz \xBB di pengaturan integrasi.",not_loaded:"Halaqa belum diatur.",error:"Gagal memuat hifz.",sources:"Sumber",learner:"Santri (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (baca dari hafalan)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",browse:"Baca surah",back_today:"Kembali ke program hari ini",close:"Tutup",rec_record:"Rekam",rec_recording:"Merekam\u2026 {time}",rec_stop:"Berhenti",rec_retry:"Ulangi",rec_keep:"Simpan",rec_saving:"Menyimpan\u2026",rec_send:"Kirim ke ustadz",rec_send_original:"Kirim berkas asli (uji)",rec_download:"Unduh",rec_whatsapp:"Buka WhatsApp (teks saja)",rec_delete:"Hapus",rec_confirm_delete:"Hapus?",rec_list:"Rekaman bagian ini ({count})",rec_all:"Semua rekaman saya ({count})",rec_no_mic:"Mikrofon tidak tersedia: perekaman memerlukan koneksi HTTPS dan peramban yang bisa merekam.",rec_denied:"Akses mikrofon ditolak. Izinkan mikrofon untuk Home Assistant (pengaturan peramban atau aplikasi), lalu coba lagi.",rec_error:"Perekaman gagal.",rec_upload_error:"Rekaman tidak dapat disimpan ({code}).",rec_share_unavailable:"Peramban ini tidak bisa membagikan berkas (tampilan aplikasi Home Assistant?). Unduh berkas lalu bagikan dari aplikasi berkas, atau buka dasbor ini di Chrome.",rec_share_again:"Berkas siap: ketuk \xAB Kirim \xBB sekali lagi.",rec_share_error:"Gagal membagikan ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Surah {surah}",rec_surah_verses:"Surah {surah}, ayat {from}-{to}",rec_retention:"Disimpan {days} hari di Home Assistant, tanpa tautan publik.",rec_retention_forever:"Disimpan di Home Assistant, tanpa tautan publik.",rec_max:"Durasi maksimum tercapai ({minutes} menit).",rec_option:"Rekam bacaan (tombol di bawah bagian)"},ar:{listen:"\u0627\u0633\u062A\u0645\u0627\u0639",stop:"\u0625\u064A\u0642\u0627\u0641",listen_browser:"\u0627\u0633\u062A\u0645\u0627\u0639 \u0647\u0646\u0627",audio_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u0648\u062A \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D.",audio_credit:"\u0627\u0644\u0635\u0648\u062A: EveryAyah.com\u060C \u0622\u064A\u0629 \u0628\u0622\u064A\u0629.",media_player:"\u0645\u0643\u0628\u0651\u0631 \u0627\u0644\u0635\u0648\u062A \u0644\u0632\u0631 \xAB \u0627\u0633\u062A\u0645\u0627\u0639 \xBB (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0645\u0643\u0628\u0651\u0631 \u0635\u0648\u062A \u0627\u0644\u062D\u0641\u0638)",description:"\u062D\u0641\u0638 \u0627\u0644\u0642\u0631\u0622\u0646: \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u062A\u0628\u0627\u0639\u062F\u0629.",today:"\u0627\u0644\u064A\u0648\u0645",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",stage_learning:"\u0642\u064A\u062F \u0627\u0644\u062D\u0641\u0638",stage_young:"\u0642\u064A\u062F \u0627\u0644\u062A\u062B\u0628\u064A\u062A",stage_mature:"\u0645\u062A\u0642\u0646",verses:"\u0627\u0644\u0622\u064A\u0627\u062A {from}\u2013{to}",whole:"\u0627\u0644\u0633\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0651\u0639 \u0645\u0646 \u062D\u0641\u0638\u0643\u060C \u0628\u062F\u0621\u064B\u0627 \u0628\u0640:",memorized:"\u062D\u064F\u0641\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u0651\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u064F\u0646\u062C\u0632 \u062D\u0641\u0638 \u0627\u0644\u064A\u0648\u0645",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",plan_finished:"\u0627\u0644\u0642\u0631\u0622\u0646 \u0643\u0644\u0647 \u0641\u064A \u0645\u0631\u0627\u062C\u0639\u062A\u0643. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u062D\u0641\u0638 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u0641\u0638 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0641\u0638.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0633\u0645\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",browse:"\u0642\u0631\u0627\u0621\u0629 \u0633\u0648\u0631\u0629",back_today:"\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u064A\u0648\u0645",close:"\u0625\u063A\u0644\u0627\u0642",rec_record:"\u062A\u0633\u062C\u064A\u0644",rec_recording:"\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u0633\u062C\u064A\u0644\u2026 {time}",rec_stop:"\u0625\u064A\u0642\u0627\u0641",rec_retry:"\u0625\u0639\u0627\u062F\u0629",rec_keep:"\u062D\u0641\u0638 \u0627\u0644\u062A\u0633\u062C\u064A\u0644",rec_saving:"\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026",rec_send:"\u0625\u0631\u0633\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u0623\u0633\u062A\u0627\u0630",rec_send_original:"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0635\u0644\u064A (\u062A\u062C\u0631\u0628\u0629)",rec_download:"\u062A\u0646\u0632\u064A\u0644",rec_whatsapp:"\u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628 (\u0646\u0635 \u0641\u0642\u0637)",rec_delete:"\u062D\u0630\u0641",rec_confirm_delete:"\u062D\u0630\u0641\u061F",rec_list:"\u062A\u0633\u062C\u064A\u0644\u0627\u062A \u0647\u0630\u0627 \u0627\u0644\u0645\u0642\u0637\u0639 ({count})",rec_all:"\u0643\u0644 \u062A\u0633\u062C\u064A\u0644\u0627\u062A\u064A ({count})",rec_no_mic:"\u0644\u0627 \u064A\u062A\u0648\u0641\u0631 \u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0647\u0646\u0627: \u064A\u062A\u0637\u0644\u0628 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u062A\u0635\u0627\u0644 HTTPS \u0648\u0645\u062A\u0635\u0641\u062D\u064B\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u0633\u062C\u064A\u0644.",rec_denied:"\u0631\u064F\u0641\u0636 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646. \u0627\u0633\u0645\u062D \u0628\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0644\u0640 Home Assistant (\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0623\u0648 \u0627\u0644\u062A\u0637\u0628\u064A\u0642) \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",rec_error:"\u0641\u0634\u0644 \u0627\u0644\u062A\u0633\u062C\u064A\u0644.",rec_upload_error:"\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 ({code}).",rec_share_unavailable:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u062F\u0639\u0645 \u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0645\u0644\u0641\u0627\u062A (\u0648\u0627\u062C\u0647\u0629 \u062A\u0637\u0628\u064A\u0642 Home Assistant\u061F). \u0646\u0632\u0651\u0644 \u0627\u0644\u0645\u0644\u0641 \u062B\u0645 \u0634\u0627\u0631\u0643\u0647 \u0645\u0646 \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u0644\u0641\u0627\u062A\u060C \u0623\u0648 \u0627\u0641\u062A\u062D \u0647\u0630\u0647 \u0627\u0644\u0644\u0648\u062D\u0629 \u0641\u064A Chrome.",rec_share_again:"\u0627\u0644\u0645\u0644\u0641 \u062C\u0627\u0647\u0632: \u0627\u0636\u063A\u0637 \xAB \u0625\u0631\u0633\u0627\u0644 \xBB \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",rec_share_error:"\u0641\u0634\u0644\u062A \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"\u0633\u0648\u0631\u0629 {surah}",rec_surah_verses:"\u0633\u0648\u0631\u0629 {surah}\u060C \u0627\u0644\u0622\u064A\u0627\u062A {from}-{to}",rec_retention:"\u062A\u064F\u062D\u0641\u0638 {days} \u064A\u0648\u0645\u064B\u0627 \u0639\u0644\u0649 Home Assistant \u062F\u0648\u0646 \u0631\u0627\u0628\u0637 \u0639\u0627\u0645.",rec_retention_forever:"\u062A\u064F\u062D\u0641\u0638 \u0639\u0644\u0649 Home Assistant \u062F\u0648\u0646 \u0631\u0627\u0628\u0637 \u0639\u0627\u0645.",rec_max:"\u0628\u0644\u063A\u062A \u0627\u0644\u0645\u062F\u0629 \u0627\u0644\u0642\u0635\u0648\u0649 ({minutes} \u062F\u0642\u064A\u0642\u0629).",rec_option:"\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062A\u0644\u0627\u0648\u0629 (\u0632\u0631 \u062A\u062D\u062A \u0627\u0644\u0645\u0642\u0637\u0639)"}};function zt(n){let s=(n||"en").split("-")[0];return s in Se?s:"en"}function M(n,s,e={}){let t=Se[zt(n)][s]??Se.en[s];for(let[a,r]of Object.entries(e))t=t.replace(`{${a}}`,String(r));return t}var et=900,tt=48e3,Et=["audio/ogg;codecs=opus","audio/webm;codecs=opus","audio/webm","audio/mp4"];function Pt(){if(!(typeof MediaRecorder>"u"))return Et.find(n=>MediaRecorder.isTypeSupported?.(n))}function at(n){let s=Math.max(0,Math.round(n));return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}function Te(n){return n.includes("ogg")?"ogg":n.includes("webm")?"webm":n.includes("mp4")||n.includes("aac")?"m4a":"audio"}function Rt(n){return n.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")}var b=class extends y{constructor(){super(...arguments);this.kind="free";this.learnerName="";this.surahName=String;this.shareOriginal=!1;this._phase="idle";this._elapsed=0;this._items=[];this._retention=90;this._chunks=[];this._started=0;this._files=new Map}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return M(this._lang,e,t)}disconnectedCallback(){super.disconnectedCallback(),this._cancel(),this._revokePlaying()}updated(){let e=this.passageKey??null;this.hass&&this._loadedKey!==e&&(this._loadedKey=e,this._phase==="recorded"&&this._discard(),this._files.clear(),this._revokePlaying(),this._list())}async _list(){if(!this.hass)return;let e={type:"halaqa/recordings/list"};this.subentryId&&(e.subentry_id=this.subentryId),this.passageKey&&(e.key=this.passageKey);try{let t=await this.hass.callWS(e);this._items=t.recordings,this._retention=t.retention}catch{this._items=[]}}async _start(){this._message=void 0,this._shareFailed=void 0;let e=Pt();if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){this._message=this._t("rec_no_mic");return}try{this._stream=await navigator.mediaDevices.getUserMedia({audio:!0})}catch(a){let r=a?.name;this._message=r==="NotAllowedError"||r==="SecurityError"?this._t("rec_denied"):this._t("rec_no_mic");return}this._chunks=[];try{this._recorder=new MediaRecorder(this._stream,e?{mimeType:e,audioBitsPerSecond:tt}:{audioBitsPerSecond:tt})}catch{this._release(),this._message=this._t("rec_error");return}let t=this._recorder;t.addEventListener("dataavailable",a=>{a.data.size&&this._chunks.push(a.data)}),t.addEventListener("stop",()=>this._stopped(t)),t.addEventListener("error",()=>{this._message=this._t("rec_error"),this._cancel()}),t.start(1e3),this._started=Date.now(),this._elapsed=0,this._phase="recording",this._timer=window.setInterval(()=>{this._elapsed=(Date.now()-this._started)/1e3,this._elapsed>=et&&(this._message=this._t("rec_max",{minutes:et/60}),this._stop())},250)}_stop(){window.clearInterval(this._timer),this._recorder?.state==="recording"&&this._recorder.stop()}_stopped(e){if(e!==this._recorder)return;let t=(Date.now()-this._started)/1e3;this._release();let a=e.mimeType||this._chunks[0]?.type||"audio/webm",r=new Blob(this._chunks,{type:a});if(this._chunks=[],this._recorder=void 0,!r.size){this._phase="idle",this._message=this._t("rec_error");return}this._local={blob:r,url:URL.createObjectURL(r),duration:t},this._phase="recorded"}_release(){window.clearInterval(this._timer),this._stream?.getTracks().forEach(e=>e.stop()),this._stream=void 0}_cancel(){let e=this._recorder;this._recorder=void 0,e?.state==="recording"&&e.stop(),this._release(),this._discard()}_discard(){this._local&&URL.revokeObjectURL(this._local.url),this._local=void 0,this._phase="idle"}async _keep(){let e=this._local;if(!this.hass||!e||!this.passageKey)return;this._phase="saving";let t=new FormData;t.append("file",e.blob,`recitation.${Te(e.blob.type)}`),t.append("key",this.passageKey),t.append("duration",String(e.duration)),t.append("kind",this.kind),this.subentryId&&t.append("subentry_id",this.subentryId);try{let a=await this.hass.fetchWithAuth("/api/halaqa/recordings",{method:"POST",body:t}),r=await a.json().catch(()=>({}));if(!a.ok)throw new Error(r.message??String(a.status));this._discard(),this._items=[r,...this._items]}catch(a){this._phase="recorded",this._message=this._t("rec_upload_error",{code:a.message})}}async _file(e){let t=this._files.get(e.id);if(t)return t;let a=await this.hass.fetchWithAuth(e.url);if(!a.ok)throw new Error(String(a.status));let r=await a.blob(),o=new File([r],this._fileName(e),{type:e.content_type||r.type});return this._files.set(e.id,o),o}_fileName(e){let t=[this.learnerName,this.surahName(e.surah),e.from_ayah?`${e.from_ayah}-${e.to_ayah}`:"",e.date];return`${Rt(t.filter(Boolean).join(" "))}.${Te(e.content_type)}`}_date(e){return new Date(e).toLocaleDateString(this._lang,{day:"numeric",month:"long",year:"numeric"})}_text(e){let t=this.surahName(e.surah),a=e.from_ayah?this._t("rec_surah_verses",{surah:t,from:e.from_ayah,to:e.to_ayah??""}):this._t("rec_surah",{surah:t});return this._t("rec_text",{name:this.learnerName,passage:a,date:this._date(e.created)})}async _play(e){if(this._playing?.id===e.id){this._revokePlaying();return}try{let t=await this._file(e);this._revokePlaying(),this._playing={id:e.id,url:URL.createObjectURL(t)}}catch(t){this._message=this._t("rec_share_error",{code:t.message})}}_revokePlaying(){this._playing&&URL.revokeObjectURL(this._playing.url),this._playing=void 0}async _share(e){this._message=void 0;let t=this._files.has(e.id),a;try{a=await this._file(e)}catch(r){this._message=this._t("rec_share_error",{code:r.message});return}await this._shareFile(a,this._text(e),e.id,t)}async _shareLocal(){let e=this._local;if(!e||!this.passageKey)return;let t=this.passageKey.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+))$/),a={surah:Number(t?.[1]??t?.[2]??0),from_ayah:t?.[3]?Number(t[3]):null,to_ayah:t?.[4]?Number(t[4]):null,created:new Date().toISOString()},r=new File([e.blob],`original.${Te(e.blob.type)}`,{type:e.blob.type});await this._shareFile(r,this._text(a),"local",!0)}async _shareFile(e,t,a,r){let o={files:[e],text:t,title:t};if(!navigator.canShare?.({files:[e]})||!navigator.share){this._shareFailed=a,this._message=this._t("rec_share_unavailable");return}try{await navigator.share(o),this._shareFailed=void 0}catch(d){let c=d?.name;if(c==="AbortError")return;if(c==="NotAllowedError"&&!r){this._message=this._t("rec_share_again");return}this._shareFailed=a,this._message=this._t("rec_share_error",{code:c||String(d)})}}async _download(e){try{let t=await this._file(e),a=URL.createObjectURL(t),r=document.createElement("a");r.href=a,r.download=t.name,r.rel="noopener",document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(a),6e4)}catch(t){this._message=this._t("rec_share_error",{code:t.message})}}_whatsapp(e){return`https://wa.me/${this.ustadhPhone}?text=${encodeURIComponent(this._text(e))}`}async _delete(e){if(this._confirm!==e.id){this._confirm=e.id;return}this._confirm=void 0;let t={type:"halaqa/recordings/delete",recording_id:e.id};this.subentryId&&(t.subentry_id=this.subentryId);try{await this.hass.callWS(t),this._items=this._items.filter(a=>a.id!==e.id),this._files.delete(e.id),this._playing?.id===e.id&&this._revokePlaying()}catch(a){this._message=this._t("rec_share_error",{code:a?.code??String(a)})}}render(){return this.hass?i`
      ${this.passageKey?this._renderRecorder():l}
      ${this._message?i`<div class="msg">${this._message}</div>`:l}
      ${this._renderList()}
    `:l}_renderRecorder(){switch(this._phase){case"recording":return i`<div class="row">
          <span class="dot"></span>
          <span>${this._t("rec_recording",{time:at(this._elapsed)})}</span>
          <button class="main" @click=${()=>this._stop()}>⏹ ${this._t("rec_stop")}</button>
        </div>`;case"recorded":case"saving":return i`<div class="col">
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
            ${this.shareOriginal?i`<button @click=${()=>this._shareLocal()}>
                  📤 ${this._t("rec_send_original")}
                </button>`:l}
          </div>
        </div>`;default:return i`<div class="row">
          <button class="main" @click=${()=>this._start()}>🎙️ ${this._t("rec_record")}</button>
        </div>`}}_renderList(){let e=this._items;if(!e.length)return l;let t=this.passageKey?"rec_list":"rec_all";return i`<details ?open=${!this.passageKey||e.length<=3}>
      <summary>${this._t(t,{count:e.length})}</summary>
      <ul>
        ${e.map(a=>this._renderItem(a))}
      </ul>
      <div class="note">
        ${this._retention>0?this._t("rec_retention",{days:this._retention}):this._t("rec_retention_forever")}
      </div>
    </details>`}_renderItem(e){let t=new Date(e.created).toLocaleString(this._lang,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),a=this.passageKey?"":e.from_ayah?`${this.surahName(e.surah)} ${e.from_ayah}-${e.to_ayah} \xB7 `:`${this.surahName(e.surah)} \xB7 `;return i`<li>
      <div class="meta">
        <span>${a}${t}</span>
        ${e.duration?i`<span class="dim">${at(e.duration)}</span>`:l}
        ${e.kind!=="free"?i`<span class="tag">${this._t(e.kind)}</span>`:l}
        ${e.grade?i`<span class="tag ${e.grade}">${this._t(e.grade)}</span>`:l}
      </div>
      <div class="row">
        <button @click=${()=>this._play(e)}>
          ${this._playing?.id===e.id?"\u25A0":"\u25B6"}
        </button>
        <button class="main" @click=${()=>this._share(e)}>📤 ${this._t("rec_send")}</button>
        ${this._shareFailed===e.id?i`<button @click=${()=>this._download(e)}>⬇ ${this._t("rec_download")}</button>
              ${this.ustadhPhone?i`<a class="button" href=${this._whatsapp(e)} target="_blank" rel="noreferrer"
                    >${this._t("rec_whatsapp")}</a
                  >`:l}`:l}
        <button class="del" @click=${()=>this._delete(e)}>
          ${this._confirm===e.id?this._t("rec_confirm_delete"):"\u{1F5D1}"}
        </button>
      </div>
      ${this._playing?.id===e.id?i`<audio controls autoplay src=${this._playing.url}></audio>`:l}
    </li>`}};b.styles=R`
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
  `,h([f({attribute:!1})],b.prototype,"hass",2),h([f({attribute:!1})],b.prototype,"subentryId",2),h([f({attribute:!1})],b.prototype,"passageKey",2),h([f({attribute:!1})],b.prototype,"kind",2),h([f({attribute:!1})],b.prototype,"learnerName",2),h([f({attribute:!1})],b.prototype,"surahName",2),h([f({attribute:!1})],b.prototype,"ustadhPhone",2),h([f({attribute:!1})],b.prototype,"shareOriginal",2),h([u()],b.prototype,"_phase",2),h([u()],b.prototype,"_elapsed",2),h([u()],b.prototype,"_local",2),h([u()],b.prototype,"_items",2),h([u()],b.prototype,"_retention",2),h([u()],b.prototype,"_message",2),h([u()],b.prototype,"_playing",2),h([u()],b.prototype,"_confirm",2),h([u()],b.prototype,"_shareFailed",2),b=h([x("halaqa-recorder")],b);var ze="Halaqa Amiri Quran",st=28,Lt=["quran_com","nuraniyah","indonesia"],Ct=3;function jt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${ze}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var $=class extends y{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._audioError=!1;this._queue=[];this._request=0;this._surahLabel=e=>{let t=this._status?.surahs[String(e)];return t?(this._lang??"").startsWith("ar")?t.name_ar:t.name:String(e)}}static getConfigElement(){return document.createElement("halaqa-hifz-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");N(e);let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),jt()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll),this._stopLocal()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return M(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hifz/status"};this._config.learner&&(t.subentry_id=this._config.learner);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let r=a.learner?.due_entity_id;this._stamp=r?this.hass.states[r]?.last_updated:void 0,this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let o=this._items();!this._browse&&!o.some(d=>d.key===this._selected)&&await this._select(o[0]?.key)}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.key===e)}async _select(e){e!==this._local?.key&&this._stopLocal(),this._browse=void 0,this._selected=e,this._passage=void 0,this._hidden=!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadPassage()}async _loadPassage(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hifz/passage",key:e};this._config?.theme&&(t.theme=this._config.theme),this._config?.translation&&(t.translation=this._config.translation);try{let a=await this.hass.callWS(t);if(this._selected!==e)return;this._passage=a;let r=a.translation?.state;(r==="downloading"||r==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadPassage()},3e3))}catch{this._error="error"}}async _openPage(e){if(!this.hass||!(e>=1))return;window.clearTimeout(this._poll);let t={type:"halaqa/page",page:e},a=this._config?.theme??this._status?.learner?.tajweed_theme;a&&(t.theme=a),this._config?.translation&&(t.translation=this._config.translation),this._selected=void 0,this._passage=void 0,this._stopLocal();try{let r=await this.hass.callWS(t);this._browse=r;let o=r.translation?.state;(o==="downloading"||o==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._browse?.page===e&&this._openPage(e)},3e3))}catch{this._error="error"}}get _player(){return this._config?.media_player||this._status?.learner?.media_player||void 0}_playButtons(e){return i`${this._player?this._playing===e?i`<button class="link" @click=${()=>this._stop()}>■ ${this._t("stop")}</button>`:i`<button class="link" @click=${()=>this._listen(e)}>
            ▶ ${this._t("listen")}
          </button>`:l}
    ${this._local?.key===e?i`<button class="link" @click=${()=>this._stopLocal()}>
          ■ ${this._t("stop")} (${this._local.index+1}/${this._local.total})
        </button>`:i`<button class="link" @click=${()=>this._listenLocal(e)}>
          🎧 ${this._t("listen_browser")}
        </button>`}`}_pageKey(e){let t=new Map;for(let _ of e.verses)t.set(_.surah,[...t.get(_.surah)??[],_.ayah]);let a=this._browseSurah;(!a||!t.has(a))&&(a=[...t.entries()].sort((_,m)=>m[1].length-_[1].length)[0]?.[0]);let r=a?t.get(a):void 0;if(!a||!r?.length)return;let o=Math.min(...r),d=Math.max(...r),c=this._status?.surahs[String(a)]?.ayahs;return o===1&&d===c?`quran:surah:${a}`:`quran:range:${a}:${o}-${a}:${d}`}_passageLabel(e){let t=e.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+))$/);if(!t)return"";let a=Number(t[1]??t[2]),r=this._status?.surahs[String(a)]?.name??String(a);return t[1]?`${r} \xB7 ${this._t("whole")}`:`${r} \xB7 ${this._t("verses",{from:t[3],to:t[4]})}`}async _listen(e=this._selected){let t=this._player;if(!this.hass||!e||!t)return;let a={item:e,media_player:t},r=this._status?.learner;this._config?.learner&&r?.device_id&&(a.device_id=r.device_id);try{await this.hass.callService("halaqa","play",a),this._playing=e}catch{this._playing=void 0}}async _listenLocal(e=this._selected){if(!this.hass||!e)return;this._stopLocal();let t={type:"halaqa/hifz/playlist",key:e};this._config?.learner&&(t.subentry_id=this._config.learner);try{let a=await this.hass.callWS(t);if(!a.urls.length)return;this._queue=a.urls,this._audio=new Audio,this._audio.addEventListener("ended",()=>this._playLocal((this._local?.index??0)+1)),this._audio.addEventListener("error",()=>{this._audioError=!0,this._stopLocal()}),this._audioError=!1,this._local={key:e,index:0,total:a.urls.length},this._playLocal(0)}catch{this._audioError=!0,this._stopLocal()}}_playLocal(e){let t=this._audio;if(!(!t||!this._local)){if(e>=this._queue.length){this._stopLocal();return}this._local={...this._local,index:e},t.src=this._queue[e],t.play().catch(()=>{this._audioError=!0,this._stopLocal()})}}_stopLocal(){this._audio&&(this._audio.pause(),this._audio.removeAttribute("src"),this._audio=void 0),this._queue=[],this._local=void 0}async _stop(){let e=this._player;this._playing=void 0,this.hass&&e&&await this.hass.callService("halaqa","stop",{media_player:e})}async _grade(e){let t=this._selected;if(!this.hass||!t)return;let a={type:"halaqa/hifz/review",key:t,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,await this._load()}finally{this._busy=!1}}_recorder(e,t="free"){let a=this._status?.learner;return this._config?.recording===!1||!a?l:i`<halaqa-recorder
      .hass=${this.hass}
      .subentryId=${this._config?.learner}
      .passageKey=${e}
      .kind=${t}
      .learnerName=${a.name}
      .surahName=${this._surahLabel}
      .ustadhPhone=${a.ustadh_phone}
      .shareOriginal=${this._config?.share_original===!0}
    ></halaqa-recorder>`}_surahName(e){let t=this._status?.surahs[String(e)];return t?`${t.name_ar} \xB7 ${t.name}`:String(e)}_range(e){let t=this._status?.surahs[String(e.surah)]?.ayahs;return e.from_ayah===1&&e.to_ayah===t?this._t("whole"):this._t("verses",{from:e.from_ayah,to:e.to_ayah})}render(){if(!this._config||!this.hass)return l;if(this._error)return i`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return i`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner;if(!t)return i`<ha-card><div class="message">${this._t("no_learner")}</div></ha-card>`;let a=k(this._config);return i`
      <ha-card>
        ${a==="none"?l:i`<div class="header">
          ${a==="progress"?l:i`<div class="title">
                Hifz${a==="full"?i` · ${t.name}`:l}
              </div>`}
          <div class="sub">
            ${this._t("progress",{surahs:t.memorized_surahs.length,pct:t.progress.toFixed(1)})}
            ${t.reviewed_today?i` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
          </div>
        </div>`}
        ${t.done_today?this._renderDone(t):this._renderToday(t)}
        ${this._renderBrowse(t)}
        ${this._browse?this._renderPage(this._browse):this._renderPassage()}
        ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){let t=e.next_review?new Date(e.next_review+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"}):void 0;return i`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.plan_finished?i`<div>${this._t("plan_finished")}</div>`:l}
      ${t?i`<div class="sub">${this._t("next_review",{date:t})}</div>`:l}
      ${this._browse?l:this._recorder()}
    </div>`}_renderToday(e){let t=this._items();return i`
      <ul class="list">
        ${t.map(a=>{let r=e.new.some(o=>o.key===a.key);return i`<li>
            <button
              class="item ${a.key===this._selected?"selected":""}"
              @click=${()=>this._select(a.key)}
            >
              <span class="badge ${r?"new":""}"
                >${r?this._t("new"):this._t("review")}</span
              >
              <span class="name" lang="ar">${this._surahName(a.surah)}</span>
              <span class="range">${this._range(a)}</span>
              ${!r&&a.overdue_days?i`<span class="late">${this._t("overdue",{days:a.overdue_days})}</span>`:l}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(e){let t=this._index;if(!t)return l;let a=this._browse?.page,r=this._browse?this._pageKey(this._browse):void 0,o=r?Number(r.split(":")[2]):void 0,d=this._browse?.juz,c=new Set(e.memorized_surahs),_=g=>{this._browseSurah=void 0,this._openPage(Number(g.target.value))},m=g=>{let v=Number(g.target.value),S=t.surahs.find(ce=>ce.number===v)?.start_page;S&&(this._browseSurah=v,this._openPage(S))},p=Array.from({length:t.page_count},(g,v)=>v+1);return i`<div class="browse">
      <div class="sub">${this._t("browse")}</div>
      <div class="menus">
        <label class="menu surah-menu">
          <span>${w(this._lang,"surah")}</span>
          <select @change=${m}>
            <option value="" ?selected=${!o}>—</option>
            ${t.surahs.map(g=>i`<option value=${g.number} ?selected=${g.number===o}>
                ${c.has(g.number)?"\u2713 ":""}${g.number}. ${g.name_ar} · ${g.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${w(this._lang,"juz")}</span>
          <select @change=${_}>
            <option value="" ?selected=${!d}>—</option>
            ${t.juz_start_pages.map((g,v)=>i`<option value=${g} ?selected=${v+1===d}>${v+1}</option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${w(this._lang,"page")}</span>
          <select @change=${_}>
            <option value="" ?selected=${!a}>—</option>
            ${p.map(g=>i`<option value=${g} ?selected=${g===a}>${g}</option>`)}
          </select>
        </label>
      </div>
    </div>`}_style(e){return[`--halaqa-font-size:${Number(this._config?.font_size)||st}px`,e.background?`--halaqa-page-bg:${e.background}`:"",e.text_color?`--halaqa-text:${e.text_color}`:""].join(";")}_renderPage(e){let t=this._pageKey(e),a=e.theme,r=e.translation,o=r?.info?.language??"",d=r?.state==="ready"?r.verses:void 0;return i`<div class="passage">
      <div class="page" style=${this._style(a)}>
        ${e.verses.map((c,_)=>{let m=c.ayah===1?i`<div class="surah-banner" lang="ar" dir="rtl">
                سُورَةُ ${this._status?.surahs[String(c.surah)]?.name_ar??""}
              </div>
              ${c.basmala?i`<div class="basmala" lang="ar" dir="rtl">${this._runs(a,c.basmala)}</div>`:l}`:l,[p,g]=d?.[_]??["",""];return i`${m}
            <div class=${d?"bi":"flow"}>
              <p class="text" lang="ar" dir="rtl">
                ${this._runs(a,c.segments)}<span class="ayah-end"
                  >&nbsp;۝${K(c.ayah)}</span
                >
              </p>
              ${d?i`<p class="tr" lang=${o} dir="ltr">
                      <span class="tr-num">${c.surah}:${c.ayah}</span> ${p}
                    </p>
                    ${g?i`<details class="notes" lang=${o} dir="ltr">
                          <summary>${w(this._lang,"footnotes")}</summary>
                          <p>${g}</p>
                        </details>`:l}`:l}
            </div>`})}
      </div>
      ${r?.state==="downloading"||r?.state==="missing"?i`<div class="sub">
            ${w(this._lang,"downloading",{progress:r.progress??0,total:r.total??114})}
          </div>`:l}
      ${t?i`<div class="tools">
            <span class="sub">${this._passageLabel(t)}</span>
            ${this._playButtons(t)}
          </div>
          ${this._recorder(t)}`:l}
      ${this._audioError?i`<div class="sub warn center">${this._t("audio_error")}</div>`:l}
      <div class="tools">
        ${e.page>1?i`<button class="link" @click=${()=>this._openPage(e.page-1)}>
              ‹ ${w(this._lang,"previous")}
            </button>`:l}
        ${this._items().length?i`<button class="link" @click=${()=>this._select(this._items()[0]?.key)}>
              ${this._t("back_today")}
            </button>`:i`<button class="link" @click=${()=>this._browse=void 0}>
              ${this._t("close")}
            </button>`}
        ${e.page<e.page_count?i`<button class="link" @click=${()=>this._openPage(e.page+1)}>
              ${w(this._lang,"next")} ›
            </button>`:l}
      </div>
    </div>`}_color(e,t){return t[1]?e.colors[t[1]]??null:null}_runs(e,t){return t.map(a=>{let r=this._color(e,a);return r?i`<span style="color:${r}">${a[0]}</span>`:a[0]})}_cue(e){return e.segments.map(a=>a[0]).join("").split(" ").slice(0,Ct).join(" ")+" \u2026"}_renderPassage(){let e=this._passage;if(!this._selected)return l;if(!e)return i`<div class="message">…</div>`;let t=e.theme,r=[`--halaqa-font-size:${Number(this._config?.font_size)||st}px`,t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";"),o=this._isNew(this._selected),d=e.verses[0],c=e.translation,_=c?.info?.language??"",m=c?.state==="ready"?c.verses:void 0;return i`
      <div class="passage">
        ${this._hidden&&d?i`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="text" lang="ar" dir="rtl" style=${r}>${this._cue(d)}</p>
            </div>`:i`<div class="page" style=${r}>
              ${d?.basmala?i`<div class="basmala" lang="ar" dir="rtl">
                    ${this._runs(t,d.basmala)}
                  </div>`:l}
              ${m?e.verses.map((p,g)=>{let[v,S]=m[g]??["",""];return i`<div class="bi">
                      <p class="text" lang="ar" dir="rtl">
                        ${this._runs(t,p.segments)}<span class="ayah-end"
                          >&nbsp;۝${K(p.ayah)}</span
                        >
                      </p>
                      <p class="tr" lang=${_} dir="ltr">
                        <span class="tr-num">${p.surah}:${p.ayah}</span> ${v}
                      </p>
                      ${S?i`<details class="notes" lang=${_} dir="ltr">
                            <summary>${w(this._lang,"footnotes")}</summary>
                            <p>${S}</p>
                          </details>`:l}
                    </div>`}):i`<p class="text" lang="ar" dir="rtl">
                    ${e.verses.map(p=>i`<span>${this._runs(t,p.segments)}<span class="ayah-end"
                            >&nbsp;۝${K(p.ayah)}</span
                          ></span>
                          `)}
                  </p>`}
            </div>
            ${c?.state==="downloading"||c?.state==="missing"?i`<div class="sub">
                  ${w(this._lang,"downloading",{progress:c.progress??0,total:c.total??114})}
                </div>`:c?.state==="error"?i`<div class="sub warn">${w(this._lang,"translation_error")}</div>`:l}`}
        <div class="tools">
          <button class="link" @click=${()=>this._hidden=!this._hidden}>
            ${this._hidden?this._t("show_text"):this._t("hide_text")}
          </button>
          ${this._selected?this._playButtons(this._selected):l}
        </div>
        ${this._audioError?i`<div class="sub warn center">${this._t("audio_error")}</div>`:l}
        ${this._recorder(this._selected,o?"new":"review")}
        <div class="grades">
          ${o?i`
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
              `:["good","hesitant","forgotten"].map(p=>i`<button class="g ${p}" ?disabled=${this._busy} @click=${()=>this._grade(p)}>
                    ${this._t(p)}
                  </button>`)}
        </div>
      </div>
    `}_renderFooter(){return i`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${this._passage?.attribution??""}</p>
        ${this._passage?.translation?.info?i`<p>
              ${w(this._lang,"translation_credit",{title:this._passage.translation.info.title,version:this._passage.translation.info.version??"?",source:this._passage.translation.info.source})}
              <a href=${this._passage.translation.info.source_url} target="_blank" rel="noreferrer"
                >${this._passage.translation.info.source}</a
              >
            </p>`:l}
        <p>${this._t("audio_credit")}</p>
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};$.styles=R`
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
      font-family: "${P(ze)}", "Amiri Quran", "Amiri", serif;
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
      font-family: "${P(ze)}", "Amiri Quran", "Amiri", serif;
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
  `,h([f({attribute:!1})],$.prototype,"hass",2),h([u()],$.prototype,"_config",2),h([u()],$.prototype,"_status",2),h([u()],$.prototype,"_passage",2),h([u()],$.prototype,"_selected",2),h([u()],$.prototype,"_hidden",2),h([u()],$.prototype,"_error",2),h([u()],$.prototype,"_busy",2),h([u()],$.prototype,"_playing",2),h([u()],$.prototype,"_local",2),h([u()],$.prototype,"_audioError",2),h([u()],$.prototype,"_browse",2),h([u()],$.prototype,"_index",2),$=h([x("halaqa-hifz-card")],$);var H=class extends y{constructor(){super(...arguments);this._learners=[];this._quranTranslations=[];this._label=e=>{if(e.name==="translation")return w(this.hass?.language,"translation");if(e.name==="recording")return M(this.hass?.language,"rec_option");let t=e.name==="hide_text"?"hide_text_default":e.name;return M(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/hifz/status"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:Lt}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:w(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"media_player",selector:{entity:{domain:"media_player"}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"hide_text",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},q(e=>M(this.hass?.language,`header_${e}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","media_player","font_size"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:i`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,recording:!0,header:k(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};h([f({attribute:!1})],H.prototype,"hass",2),h([u()],H.prototype,"_config",2),h([u()],H.prototype,"_learners",2),h([u()],H.prototype,"_quranTranslations",2),H=h([x("halaqa-hifz-card-editor")],H);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-hifz-card")||window.customCards.push({type:"halaqa-hifz-card",name:"Halaqa Hifz",get description(){let n=document.querySelector("home-assistant")?.hass;return M(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Ee={en:{description:"Learn An-Nawawi's 40 hadiths: Arabic, translation, explanation and reviews.",title:"An-Nawawi's 40 hadiths",number:"Hadith {n}",new:"New",review:"Review",overdue:"{days} d late",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite the hadith from memory:",explanation:"Explanation",benefits:"Benefits",words:"Meaning of words",memorized:"Learned",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hadiths are done",next_new:"Next hadith: {date}",next_review:"Next review: {date}",finished:"All {total} hadiths are in your reviews. M\u0101 sh\u0101' All\u0101h!",not_translated:"Not translated into your language on HadeethEnc yet: English text.",progress:"{count} / {total} hadiths",reviewed:"{count} recited today",browse:"Read a hadith",today:"Today's work",downloading:"Downloading the hadiths from HadeethEnc\u2026 {progress} / {total}",download_error:"The hadiths could not be downloaded. Halaqa will try again.",no_learner:"You do not follow the hadiths yet: add a \xAB Hadith \xBB device in the integration settings. You can still read them.",not_loaded:"Halaqa is not set up.",error:"Could not load the hadiths.",sources:"Sources",source_credit:"Texts, translations and explanations: {source}, unchanged. Downloaded on {date}.",learner:"Learner (default: the logged-in user)",language:"Translation (default: the learner's language)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"Apprendre les 40 hadiths de Nawawi : arabe, traduction, explication et r\xE9visions.",title:"Les 40 hadiths de Nawawi",number:"Hadith {n}",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez le hadith de m\xE9moire :",explanation:"Explication",benefits:"Enseignements",words:"Sens des mots",memorized:"Appris",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Les hadiths du jour sont termin\xE9s",next_new:"Prochain hadith : {date}",next_review:"Prochaine r\xE9vision : {date}",finished:"Les {total} hadiths sont dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",not_translated:"Pas encore traduit dans votre langue sur HadeethEnc : texte en anglais.",progress:"{count} / {total} hadiths",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",browse:"Lire un hadith",today:"Programme du jour",downloading:"T\xE9l\xE9chargement des hadiths depuis HadeethEnc\u2026 {progress} / {total}",download_error:"Les hadiths n'ont pas pu \xEAtre t\xE9l\xE9charg\xE9s. Halaqa r\xE9essaiera.",no_learner:"Vous ne suivez pas encore les hadiths : ajoutez un \xE9quipement \xAB Hadith \xBB dans les r\xE9glages de l'int\xE9gration. Vous pouvez quand m\xEAme les lire.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger les hadiths.",sources:"Sources",source_credit:"Textes, traductions et explications : {source}, sans modification. T\xE9l\xE9charg\xE9s le {date}.",learner:"\xC9l\xE8ve (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue de l'\xE9l\xE8ve)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Menghafal 40 hadits Nawawi: teks Arab, terjemahan, penjelasan dan murajaah.",title:"40 Hadits Nawawi",number:"Hadits {n}",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Hafalkan hadits ini tanpa melihat:",explanation:"Penjelasan",benefits:"Faedah",words:"Arti kata",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hadits hari ini selesai",next_new:"Hadits berikutnya: {date}",next_review:"Murajaah berikutnya: {date}",finished:"Ke-{total} hadits sudah masuk murajaah. Masya Allah!",not_translated:"Belum diterjemahkan ke bahasa Anda di HadeethEnc: teks bahasa Inggris.",progress:"{count} / {total} hadits",reviewed:"{count} disetorkan hari ini",browse:"Baca hadits",today:"Program hari ini",downloading:"Mengunduh hadits dari HadeethEnc\u2026 {progress} / {total}",download_error:"Hadits gagal diunduh. Halaqa akan mencoba lagi.",no_learner:"Anda belum mengikuti hadits: tambahkan perangkat \xAB Hadits \xBB di pengaturan integrasi. Anda tetap bisa membacanya.",not_loaded:"Halaqa belum diatur.",error:"Hadits gagal dimuat.",sources:"Sumber",source_credit:"Teks, terjemahan dan penjelasan: {source}, tanpa perubahan. Diunduh pada {date}.",learner:"Santri (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (hafalan tanpa melihat)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Hanya Arab",display_translation:"Hanya terjemahan",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Arab saja"},ar:{description:"\u062D\u0641\u0638 \u0627\u0644\u0623\u0631\u0628\u0639\u064A\u0646 \u0627\u0644\u0646\u0648\u0648\u064A\u0629: \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u0644\u0634\u0631\u062D \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",title:"\u0627\u0644\u0623\u0631\u0628\u0639\u0648\u0646 \u0627\u0644\u0646\u0648\u0648\u064A\u0629",number:"\u0627\u0644\u062D\u062F\u064A\u062B {n}",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0650\u0651\u0639 \u0627\u0644\u062D\u062F\u064A\u062B \u0645\u0646 \u062D\u0641\u0638\u0643:",explanation:"\u0627\u0644\u0634\u0631\u062D",benefits:"\u0645\u0646 \u0641\u0648\u0627\u0626\u062F \u0627\u0644\u062D\u062F\u064A\u062B",words:"\u0645\u0639\u0627\u0646\u064A \u0627\u0644\u0643\u0644\u0645\u0627\u062A",memorized:"\u062D\u064F\u0641\u0650\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u062D\u0627\u062F\u064A\u062B \u0627\u0644\u064A\u0648\u0645 \u0645\u0646\u062C\u0632\u0629",next_new:"\u0627\u0644\u062D\u062F\u064A\u062B \u0627\u0644\u0642\u0627\u062F\u0645: {date}",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629: {date}",finished:"\u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0643\u0644\u0647\u0627 ({total}) \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",not_translated:"\u0644\u0645 \u064A\u064F\u062A\u0631\u062C\u0645 \u0625\u0644\u0649 \u0644\u063A\u062A\u0643 \u0641\u064A HadeethEnc \u0628\u0639\u062F: \u0627\u0644\u0646\u0635 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629.",progress:"{count} / {total} \u062D\u062F\u064A\u062B\u064B\u0627",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",browse:"\u0642\u0631\u0627\u0621\u0629 \u062D\u062F\u064A\u062B",today:"\u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u064A\u0648\u0645",downloading:"\u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0645\u0646 HadeethEnc\u2026 {progress} / {total}",download_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B. \u0633\u062A\u0639\u064A\u062F \u062D\u0644\u0642\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u062F\u064A\u062B \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644. \u064A\u0645\u0643\u0646\u0643 \u0642\u0631\u0627\u0621\u062A\u0647\u0627 \u0645\u0639 \u0630\u0644\u0643.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_credit:"\u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0627\u062A \u0648\u0627\u0644\u0634\u0631\u0648\u062D: {source}\u060C \u062F\u0648\u0646 \u062A\u0639\u062F\u064A\u0644. \u0646\u064F\u0632\u0651\u0644\u062A \u0641\u064A {date}.",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function Nt(n){let s=(n||"en").split("-")[0];return s in Ee?s:"en"}function B(n,s,e={}){let t=Ee[Nt(n)][s]??Ee.en[s];for(let[a,r]of Object.entries(e))t=t.replace(`{${a}}`,String(r));return t}var rt="Halaqa Amiri Quran",qt=24,Pe=["fr","en","id","ar"],Re=["both","arabic","translation"];function Mt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${rt}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var T=class extends y{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._request=0}static getConfigElement(){return document.createElement("halaqa-hadith-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!Pe.includes(e.language))throw new Error(`language must be one of ${Pe.join(", ")}`);if(N(e),e.display&&!Re.includes(e.display))throw new Error(`display must be one of ${Re.join(", ")}`);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Mt()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return B(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hadith/status"};this._config.learner&&(t.subentry_id=this._config.learner),this._config.language&&(t.language=this._config.language);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let r=a.learner?.due_entity_id;this._stamp=r?this.hass.states[r]?.last_updated:void 0;let o=this._items();if(this._selected===void 0||!this._text){let d=a.learner?.learned??[];await this._select(o[0]?.number??d[d.length-1]??1)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.number===e)}_isToday(e){return this._items().some(t=>t.number===e)}async _select(e){this._selected=e,this._text=void 0,this._hidden=this._isToday(e)&&!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadText()}async _loadText(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hadith/text",number:e},a=this._config?.language;a&&(t.language=a);let r=this._status?.collection.id;r&&(t.collection=r);let o=this._config?.learner??this._status?.learner?.subentry_id;o&&(t.subentry_id=o);try{let d=await this.hass.callWS(t);if(this._selected!==e)return;this._text=d,(d.state==="downloading"||d.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadText().then(()=>{this._text?.state==="ready"&&this._load()})},3e3))}catch{this._error="error"}}async _grade(e){let t=this._selected,a=this._items().find(o=>o.number===t);if(!this.hass||!a)return;let r={type:"halaqa/hadith/review",key:a.key,grade:e};this._config?.learner&&(r.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(r),this._selected=void 0,this._text=void 0,await this._load()}finally{this._busy=!1}}_title(e){return this._status?.titles[String(e)]??""}_date(e){return new Date(e.length===10?e+"T00:00:00":e).toLocaleDateString(this._lang,{weekday:e.length===10?"long":void 0,day:"numeric",month:"long",year:e.length===10?void 0:"numeric"})}render(){if(!this._config||!this.hass)return l;if(this._error)return i`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return i`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=k(this._config),r=e.language==="ar"||(this._config.display??"both")==="arabic";return i`
      <ha-card>
        ${a==="none"&&t?l:i`<div class="header">
          ${a==="full"||a==="title"?i`<div class="title" lang=${r?"ar":l} dir=${r?"rtl":l}>
                ${r?e.collection.title_ar:e.collection.name||this._t("title")}${t&&a==="full"?i` · ${t.name}`:l}
              </div>`:l}
          ${t?i`<div class="sub">
                ${this._t("progress",{count:t.learned.length,total:t.total})}
                ${t.reviewed_today?i` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
              </div>`:i`<div class="sub">${this._t("no_learner")}</div>`}
        </div>`}
        ${t?t.done_today?this._renderDone(t):this._renderToday(t):l}
        ${this._renderBrowse()} ${this._renderHadith()} ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){return i`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.finished?i`<div>${this._t("finished",{total:e.total})}</div>`:l}
      ${e.next_new&&!e.finished?i`<div class="sub">${this._t("next_new",{date:this._date(e.next_new)})}</div>`:l}
      ${e.next_review?i`<div class="sub">
            ${this._t("next_review",{date:this._date(e.next_review)})}
          </div>`:l}
    </div>`}_renderToday(e){return i`
      <ul class="list">
        ${this._items().map(t=>{let a=e.new.some(r=>r.number===t.number);return i`<li>
            <button
              class="item ${t.number===this._selected?"selected":""}"
              @click=${()=>this._select(t.number)}
            >
              <span class="badge ${a?"new":""}"
                >${a?this._t("new"):this._t("review")}</span
              >
              <span class="name">${this._t("number",{n:t.number})}</span>
              <span class="range">${this._title(t.number)}</span>
              ${!a&&t.overdue_days?i`<span class="late">${this._t("overdue",{days:t.overdue_days})}</span>`:l}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(){let e=this._status?.collection,t=e?.numbers??Array.from({length:e?.count??42},(r,o)=>o+1),a=new Set(this._status?.learner?.learned??[]);return i`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          .value=${String(this._selected??"")}
          @change=${r=>this._select(Number(r.target.value))}
        >
          ${t.map(r=>i`<option value=${r} ?selected=${r===this._selected}>
                ${a.has(r)?"\u2713 ":""}${r}. ${this._title(r)}
              </option>`)}
        </select>
      </label>
    </div>`}_renderHadith(){let e=this._text;if(!this._selected)return l;if(!e)return i`<div class="message">…</div>`;if(!e.hadith)return i`<div class="message sub ${e.state==="error"?"warn":""}">
        ${e.state==="error"?this._t("download_error"):this._t("downloading",{progress:e.progress??0,total:e.total??42})}
      </div>`;let t=e.hadith,a=e.arabic_only,r=a?"ar":e.text_language??e.language,o=a?"rtl":"ltr",d=!a&&!!e.text_language&&e.text_language!==e.language,c=Number(this._config?.font_size)||qt,_=this._isToday(this._selected),m=this._isNew(this._selected),p=a?t.explanation_ar:t.explanation,g=(a?t.hints_ar:t.hints)??[],v=this._config?.display??"both",S=a||v!=="translation",ce=!a&&v!=="arabic",Ne=S?(t.words_meanings_ar??[]).filter(E=>E&&(E.word||E.meaning)):[];return i`
      <div class="hadith" style="--halaqa-font-size:${c}px">
        <div class="name">
          ${this._t("number",{n:e.number})}${e.ref?i` <span class="sub">(${e.ref})</span>`:l}${this._title(e.number)&&!(a&&this._hidden)?i` · <span class="htitle" lang=${r} dir="auto">${this._title(e.number)}</span>`:l}
        </div>
        ${d&&!this._hidden?i`<div class="sub">${this._t("not_translated")}</div>`:l}
        ${this._hidden?i`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="htitle" lang=${r} dir=${o}>${a?this._title(e.number):t.title}</p>
            </div>`:i`
              ${S?i`<p class="ar" lang="ar" dir="rtl">${t.hadeeth_ar}</p>`:l}
              ${ce?i`<p class="tr" lang=${r} dir="ltr">${t.hadeeth}</p>
                    <p class="meta" lang=${r} dir="ltr">
                      ${t.attribution}${t.grade?i` · ${t.grade}`:l}
                    </p>`:i`<p class="meta" lang="ar" dir="rtl">
                    ${t.attribution_ar}${t.grade_ar?i` · ${t.grade_ar}`:l}
                  </p>`}
              ${p||g.length?i`<details class="explain" lang=${r} dir=${o}>
                    <summary>${this._t("explanation")}</summary>
                    ${p?i`<p class="pre">${p}</p>`:l}
                    ${g.length?i`<div class="sub">${this._t("benefits")}</div>
                          <ul>
                            ${g.map(E=>i`<li class="pre">${E}</li>`)}
                          </ul>`:l}
                  </details>`:l}
              ${Ne.length?i`<details class="explain" lang="ar" dir="rtl">
                    <summary>${this._t("words")}</summary>
                    <dl>
                      ${Ne.map(E=>i`<dt>${E.word??""}</dt>
                          <dd>${E.meaning??""}</dd>`)}
                    </dl>
                  </details>`:l}
            `}
        ${_?i`<div class="tools">
                <button class="link" @click=${()=>this._hidden=!this._hidden}>
                  ${this._hidden?this._t("show_text"):this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${m?i`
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
                    `:["good","hesitant","forgotten"].map(E=>i`<button
                          class="g ${E}"
                          ?disabled=${this._busy}
                          @click=${()=>this._grade(E)}
                        >
                          ${this._t(E)}
                        </button>`)}
              </div>`:l}
      </div>
    `}_renderFooter(){let e=this._text;return i`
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
    `}};T.styles=R`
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
      font-family: "${P(rt)}", "Amiri Quran", "Amiri", serif;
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
  `,h([f({attribute:!1})],T.prototype,"hass",2),h([u()],T.prototype,"_config",2),h([u()],T.prototype,"_status",2),h([u()],T.prototype,"_text",2),h([u()],T.prototype,"_selected",2),h([u()],T.prototype,"_hidden",2),h([u()],T.prototype,"_error",2),h([u()],T.prototype,"_busy",2),T=h([x("halaqa-hadith-card")],T);var W=class extends y{constructor(){super(...arguments);this._learners=[];this._label=e=>{let t=e.name==="hide_text"?"hide_text_default":e.name;return B(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/hadith/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language;return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.collection_name?`${t.name} \xB7 ${t.collection_name}`:t.name}))}}},{name:"language",selector:{select:{mode:"dropdown",options:Pe.map(t=>({value:t,label:B(e,`lang_${t}`)}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"display",selector:{select:{mode:"dropdown",options:Re.map(t=>({value:t,label:B(e,`display_${t}`)}))}}},{name:"hide_text",selector:{boolean:{}}},q(t=>B(e,`header_${t}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:i`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,display:"both",header:k(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};h([f({attribute:!1})],W.prototype,"hass",2),h([u()],W.prototype,"_config",2),h([u()],W.prototype,"_learners",2),W=h([x("halaqa-hadith-card-editor")],W);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-hadith-card")||window.customCards.push({type:"halaqa-hadith-card",name:"Halaqa Hadith",get description(){let n=document.querySelector("home-assistant")?.hass;return B(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Le={en:{description:"Study a Shafi'i fiqh matn section by section: Arabic, translation and reviews.",title:"Fiqh",new:"New",review:"Review",overdue:"{days} d late",show_text:"Show the text",hide_text:"Hide the text",cue:"Recall this section from memory:",memorized:"Studied",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's fiqh is done",next_new:"Next section: {date}",next_review:"Next review: {date}",finished:"The whole plan is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} sections",reviewed:"{count} revised today",browse:"Read a section",no_learner:"You do not follow a fiqh book yet: add a \xAB Fiqh \xBB device in the integration settings.",no_book:"The fiqh book of this learner could not be read.",not_loaded:"Halaqa is not set up.",error:"Could not load the fiqh book.",draft_ar:"Arabic text to check against the institute's copy.",draft_tr:"Draft translation, not yet checked by a teacher.",reviewed_tr:"Translation reviewed, not yet validated by a teacher.",tag_historique:"Historical passage (slavery)",tag_sensible:"To study with a teacher",quran:"Quran {ref}",notes_ar:"Corrections made to the Arabic text",list:"To remember",sources:"Sources",source_ar:"Arabic text: {source} ({license}).",source_tr:"Translation: {by}, {date}.",custom_book:"Book of the institute, added in the configuration.",learner:"Learner (default: the logged-in user)",language:"Translation (default: the learner's language)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recall from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"\xC9tudier un matn de fiqh chafiite fasl par fasl : arabe, traduction et r\xE9visions.",title:"Fiqh",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"Rappelez-vous ce fasl de m\xE9moire :",memorized:"\xC9tudi\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Le fiqh du jour est termin\xE9",next_new:"Prochain fasl : {date}",next_review:"Prochaine r\xE9vision : {date}",finished:"Tout le programme est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{count} / {total} fasl",reviewed:"{count} r\xE9vis\xE9(s) aujourd'hui",browse:"Lire un fasl",no_learner:"Vous ne suivez pas encore de livre de fiqh : ajoutez un \xE9quipement \xAB Fiqh \xBB dans les r\xE9glages de l'int\xE9gration.",no_book:"Le livre de fiqh de cet apprenant n'a pas pu \xEAtre lu.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le livre de fiqh.",draft_ar:"Texte arabe \xE0 v\xE9rifier sur la copie de l'institut.",draft_tr:"Traduction en brouillon, pas encore relue par un enseignant.",reviewed_tr:"Traduction relue, pas encore valid\xE9e par un enseignant.",tag_historique:"Passage historique (esclavage)",tag_sensible:"\xC0 \xE9tudier avec un enseignant",quran:"Coran {ref}",notes_ar:"Corrections apport\xE9es au texte arabe",list:"\xC0 retenir",sources:"Sources",source_ar:"Texte arabe : {source} ({license}).",source_tr:"Traduction : {by}, {date}.",custom_book:"Livret de l'institut, ajout\xE9 dans la configuration.",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Mempelajari matan fikih Syafi'i pasal demi pasal: teks Arab, terjemahan, dan pengulangan.",title:"Fikih",new:"Baru",review:"Ulangan",overdue:"terlambat {days} hari",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Ingat kembali pasal ini dari hafalan:",memorized:"Sudah dipelajari",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Fikih hari ini selesai",next_new:"Pasal berikutnya: {date}",next_review:"Pengulangan berikutnya: {date}",finished:"Seluruh rencana sudah masuk pengulangan. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} pasal",reviewed:"{count} diulang hari ini",browse:"Baca sebuah pasal",no_learner:"Anda belum mengikuti kitab fikih: tambahkan perangkat \xAB Fiqh \xBB di pengaturan integrasi.",no_book:"Kitab fikih pelajar ini tidak dapat dibaca.",not_loaded:"Halaqa belum dikonfigurasi.",error:"Kitab fikih tidak dapat dimuat.",draft_ar:"Teks Arab perlu dicocokkan dengan naskah lembaga.",draft_tr:"Terjemahan masih draf, belum diperiksa oleh guru.",reviewed_tr:"Terjemahan sudah dibaca ulang, belum disahkan oleh guru.",tag_historique:"Bagian sejarah (perbudakan)",tag_sensible:"Dipelajari bersama guru",quran:"Al-Qur'an {ref}",notes_ar:"Koreksi pada teks Arab",list:"Untuk diingat",sources:"Sumber",source_ar:"Teks Arab: {source} ({license}).",source_tr:"Terjemahan: {by}, {date}.",custom_book:"Kitab lembaga, ditambahkan di konfigurasi.",learner:"Pelajar (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa pelajar)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks pengulangan (dari hafalan)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Hanya Arab",display_translation:"Hanya terjemahan",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Hanya bahasa Arab"},ar:{description:"\u062F\u0631\u0627\u0633\u0629 \u0645\u062A\u0646 \u0641\u064A \u0627\u0644\u0641\u0642\u0647 \u0627\u0644\u0634\u0627\u0641\u0639\u064A \u0641\u0635\u0644\u064B\u0627 \u0641\u0635\u0644\u064B\u0627: \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",title:"\u0627\u0644\u0641\u0642\u0647",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0627\u0633\u062A\u062D\u0636\u0631 \u0647\u0630\u0627 \u0627\u0644\u0641\u0635\u0644 \u0645\u0646 \u062D\u0641\u0638\u0643:",memorized:"\u062F\u064F\u0631\u0633",good:"\u0645\u062D\u0641\u0648\u0638 \u062C\u064A\u062F\u064B\u0627",hesitant:"\u0645\u062A\u0631\u062F\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0627\u0646\u062A\u0647\u0649 \u0641\u0642\u0647 \u0627\u0644\u064A\u0648\u0645",next_new:"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062A\u0627\u0644\u064A: {date}",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",finished:"\u0627\u0644\u062E\u0637\u0629 \u0643\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{count} / {total} \u0641\u0635\u0644\u064B\u0627",reviewed:"{count} \u0631\u064F\u0648\u062C\u0639 \u0627\u0644\u064A\u0648\u0645",browse:"\u0642\u0631\u0627\u0621\u0629 \u0641\u0635\u0644",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0643\u062A\u0627\u0628 \u0641\u0642\u0647 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u0641\u0642\u0647 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",no_book:"\u062A\u0639\u0630\u0651\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0643\u062A\u0627\u0628 \u0627\u0644\u0641\u0642\u0647 \u0644\u0647\u0630\u0627 \u0627\u0644\u0637\u0627\u0644\u0628.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0643\u062A\u0627\u0628 \u0627\u0644\u0641\u0642\u0647.",draft_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0642\u0627\u0628\u0644\u0629 \u0628\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0647\u062F.",draft_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0645\u0633\u0648\u062F\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647\u0627 \u0645\u062F\u0631\u0651\u0633 \u0628\u0639\u062F.",reviewed_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0631\u064F\u0648\u062C\u0639\u062A \u0648\u0644\u0645 \u064A\u0639\u062A\u0645\u062F\u0647\u0627 \u0645\u062F\u0631\u0651\u0633 \u0628\u0639\u062F.",tag_historique:"\u0645\u0642\u0637\u0639 \u062A\u0627\u0631\u064A\u062E\u064A (\u0627\u0644\u0631\u0642)",tag_sensible:"\u064A\u064F\u062F\u0631\u0633 \u0645\u0639 \u0645\u062F\u0631\u0651\u0633",quran:"\u0627\u0644\u0642\u0631\u0622\u0646 {ref}",notes_ar:"\u062A\u0635\u062D\u064A\u062D\u0627\u062A \u0641\u064A \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A",list:"\u0644\u0644\u062D\u0641\u0638",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A: {source} ({license}).",source_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {by}\u060C {date}.",custom_book:"\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u0639\u0647\u062F\u060C \u0623\u064F\u0636\u064A\u0641 \u0641\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u0627\u0633\u062A\u062D\u0636\u0627\u0631 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function Ht(n){let s=(n||"en").split("-")[0];return s in Le?s:"en"}function U(n,s,e={}){let t=Le[Ht(n)][s]??Le.en[s];for(let[a,r]of Object.entries(e))t=t.replace(`{${a}}`,String(r));return t}var nt="Halaqa Amiri Quran",Ut=22,Ce=["fr","en","id","ar"],je=["both","arabic","translation"],it=["validated","source"];function It(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${nt}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var z=class extends y{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._request=0}static getConfigElement(){return document.createElement("halaqa-fiqh-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!Ce.includes(e.language))throw new Error(`language must be one of ${Ce.join(", ")}`);if(N(e),e.display&&!je.includes(e.display))throw new Error(`display must be one of ${je.join(", ")}`);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),It()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return U(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/fiqh/status"};this._config.learner&&(t.subentry_id=this._config.learner),this._config.language&&(t.language=this._config.language);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let r=a.learner?.due_entity_id;if(this._stamp=r?this.hass.states[r]?.last_updated:void 0,this._selected===void 0||!this._unit){let o=a.learner?.learned??[],d=a.book?.kitabs[0]?.units[0]?.id,c=this._items()[0]?.unit??o[o.length-1]??d;c&&await this._select(c)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due??[],...e.new??[]]:[]}_isNew(e){return!!this._status?.learner?.new?.some(t=>t.unit===e)}_isToday(e){return this._items().some(t=>t.unit===e)}async _select(e){if(this._selected=e,this._unit=void 0,this._hidden=this._isToday(e)&&!this._isNew(e)&&this._config?.hide_text!==!1,!e||!this.hass)return;let t={type:"halaqa/fiqh/unit",unit:e};this._config?.learner&&(t.subentry_id=this._config.learner),this._config?.language&&(t.language=this._config.language);try{let a=await this.hass.callWS(t);this._selected===e&&(this._unit=a)}catch{this._error="error"}}async _grade(e){let t=this._items().find(r=>r.unit===this._selected);if(!this.hass||!t)return;let a={type:"halaqa/fiqh/review",key:t.key,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,this._unit=void 0,await this._load()}finally{this._busy=!1}}_title(e){for(let t of this._status?.book?.kitabs??[]){let a=t.units.find(r=>r.id===e);if(a)return a.title}return e}_date(e){return new Date(e+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"})}render(){if(!this._config||!this.hass)return l;if(this._error)return i`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return i`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=e.book,r=k(this._config),o=e.language==="ar"?"arabic":this._config.display??"both",d=o==="arabic"&&!!a?.title_ar;return i`
      <ha-card>
        ${r==="none"&&t?.book_available?l:i`<div class="header">
          ${r==="full"||r==="title"?i`<div class="title" lang=${d?"ar":l} dir=${d?"rtl":l}>
                  ${a?d?a.title_ar:a.title:this._t("title")}${t&&r==="full"?i` · ${t.name}`:l}
                </div>
                ${a?.title_ar&&o==="both"?i`<div class="sub" lang="ar" dir="rtl">${a.title_ar}</div>`:l}`:l}
          ${t?.book_available?i`<div class="sub">
                ${this._t("progress",{count:t.learned?.length??0,total:t.total??0})}
                ${t.reviewed_today?i` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
              </div>`:i`<div class="sub">${this._t(t?"no_book":"no_learner")}</div>`}
        </div>`}
        ${t?.book_available?t.done_today?this._renderDone(t):this._renderToday():l}
        ${a?this._renderBrowse(a,t):l} ${this._renderUnit()}
        ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){return i`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.finished?i`<div>${this._t("finished")}</div>`:l}
      ${e.next_new&&!e.finished?i`<div class="sub">${this._t("next_new",{date:this._date(e.next_new)})}</div>`:l}
      ${e.next_review?i`<div class="sub">
            ${this._t("next_review",{date:this._date(e.next_review)})}
          </div>`:l}
    </div>`}_renderToday(){return i`
      <ul class="list">
        ${this._items().map(e=>{let t=this._isNew(e.unit);return i`<li>
            <button
              class="item ${e.unit===this._selected?"selected":""}"
              @click=${()=>this._select(e.unit)}
            >
              <span class="badge ${t?"new":""}"
                >${t?this._t("new"):this._t("review")}</span
              >
              <span class="name">${this._title(e.unit)}</span>
              ${!t&&e.overdue_days?i`<span class="late">${this._t("overdue",{days:e.overdue_days})}</span>`:l}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(e,t){let a=new Set(t?.learned??[]);return i`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          @change=${r=>this._select(r.target.value)}
        >
          ${e.kitabs.map(r=>i`<optgroup label=${r.title}>
                ${r.units.map(o=>i`<option value=${o.id} ?selected=${o.id===this._selected}>
                      ${a.has(o.id)?"\u2713 ":""}${o.title}
                    </option>`)}
              </optgroup>`)}
        </select>
      </label>
    </div>`}_renderWarnings(e,t=!0,a=!0){let r=[];return t&&!it.includes(e.validation_ar)&&r.push("draft_ar"),a&&e.validation&&!it.includes(e.validation)&&r.push(e.validation==="reviewed"?"reviewed_tr":"draft_tr"),!r.length&&!e.tags.length?l:i`<div class="warnings">
      ${r.map(o=>i`<div class="warn">⚠ ${this._t(o)}</div>`)}
      ${e.tags.length?i`<div class="tags">
            ${e.tags.map(o=>{let d=`tag_${o}`;return i`<span class="tag">${U(this._lang,d)||o}</span>`})}
          </div>`:l}
    </div>`}_renderUnit(){let e=this._unit;if(!this._selected)return l;if(!e)return i`<div class="message">…</div>`;let t=e.unit,a=e.language==="ar"||!t.text,r=a?"ar":e.language,o=Number(this._config?.font_size)||Ut,d=this._isToday(t.id),c=this._isNew(t.id),_=this._config?.display??"both",m=a||_!=="translation",p=!a&&_!=="arabic";return i`
      <div class="unit" style="--halaqa-font-size:${o}px">
        <div class="kitab sub">${e.kitab.title??e.kitab.id}</div>
        <div class="name">
          ${!p&&t.title_ar?i`<span lang="ar" dir="rtl">${t.title_ar}</span>`:i`${t.title}${t.title_ar&&m&&!a?i` · <span lang="ar" dir="rtl">${t.title_ar}</span>`:l}`}
        </div>
        ${this._renderWarnings(t,m,p)}
        ${this._hidden?i`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="utitle" lang=${r} dir=${a?"rtl":"ltr"}>
                ${a?t.title_ar??t.title:t.title}
              </p>
            </div>`:i`
              ${m?i`<p class="ar" lang="ar" dir="rtl">${t.text_ar}</p>`:l}
              ${p?i`<p class="tr pre" lang=${r} dir="ltr">${t.text}</p>`:l}
              ${t.items.length&&(a||p)?i`<div class="items" lang=${r} dir=${a?"rtl":"ltr"}>
                    <div class="sub">${this._t("list")}</div>
                    <ol>
                      ${t.items.map(g=>i`<li>${g}</li>`)}
                    </ol>
                  </div>`:l}
              ${t.quran_refs.length?i`<div class="refs sub">
                    ${t.quran_refs.map(g=>this._t("quran",{ref:g})).join(" \xB7 ")}
                  </div>`:l}
              ${t.notes_ar.length&&m?i`<details class="notes">
                    <summary>${this._t("notes_ar")}</summary>
                    <ul lang="ar" dir="rtl">
                      ${t.notes_ar.map(g=>i`<li>${g}</li>`)}
                    </ul>
                  </details>`:l}
            `}
        ${d?i`<div class="tools">
                <button class="link" @click=${()=>this._hidden=!this._hidden}>
                  ${this._hidden?this._t("show_text"):this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${(c?["good","hesitant"]:["good","hesitant","forgotten"]).map(g=>i`<button
                      class="g ${g}"
                      ?disabled=${this._busy}
                      @click=${()=>this._grade(g)}
                    >
                      ${c&&g==="good"?this._t("memorized"):this._t(g)}
                    </button>`)}
              </div>`:l}
      </div>
    `}_renderFooter(){let e=this._unit,t=this._status?.book,a=e?.provenance.text_ar,r=e?.provenance.translations;return i`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        ${t?.author?i`<p>${t.title} · ${t.author}</p>`:l}
        ${t?.custom?i`<p>${this._t("custom_book")}</p>`:l}
        ${a?.source?i`<p>
              ${this._t("source_ar",{source:a.source,license:a.license??"\u2014"})}
              ${a.url?i`<a href=${a.url} target="_blank" rel="noreferrer">${a.url}</a>`:l}
            </p>`:l}
        ${r?.by&&e?.language!=="ar"?i`<p>${this._t("source_tr",{by:r.by,date:r.date??"\u2014"})}</p>`:l}
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};z.styles=R`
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
      font-family: "${P(nt)}", "Amiri Quran", "Amiri", serif;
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
  `,h([f({attribute:!1})],z.prototype,"hass",2),h([u()],z.prototype,"_config",2),h([u()],z.prototype,"_status",2),h([u()],z.prototype,"_unit",2),h([u()],z.prototype,"_selected",2),h([u()],z.prototype,"_hidden",2),h([u()],z.prototype,"_error",2),h([u()],z.prototype,"_busy",2),z=h([x("halaqa-fiqh-card")],z);var G=class extends y{constructor(){super(...arguments);this._learners=[];this._label=e=>{let t=e.name==="hide_text"?"hide_text_default":e.name;return U(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/fiqh/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language;return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.name}))}}},{name:"language",selector:{select:{mode:"dropdown",options:Ce.map(t=>({value:t,label:U(e,`lang_${t}`)}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"display",selector:{select:{mode:"dropdown",options:je.map(t=>({value:t,label:U(e,`display_${t}`)}))}}},{name:"hide_text",selector:{boolean:{}}},q(t=>U(e,`header_${t}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:i`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,display:"both",header:k(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};h([f({attribute:!1})],G.prototype,"hass",2),h([u()],G.prototype,"_config",2),h([u()],G.prototype,"_learners",2),G=h([x("halaqa-fiqh-card-editor")],G);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-fiqh-card")||window.customCards.push({type:"halaqa-fiqh-card",name:"Halaqa Fiqh",get description(){let n=document.querySelector("home-assistant")?.hass;return U(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});
