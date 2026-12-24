var ft=Object.defineProperty;var bt=Object.getOwnPropertyDescriptor;var d=(n,s,e,t)=>{for(var a=t>1?void 0:t?bt(s,e):s,i=n.length-1,o;i>=0;i--)(o=n[i])&&(a=(t?o(s,e,a):o(a))||a);return t&&a&&ft(s,e,a),a};var le=globalThis,de=le.ShadowRoot&&(le.ShadyCSS===void 0||le.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,me=Symbol(),Ke=new WeakMap,X=class{constructor(s,e,t){if(this._$cssResult$=!0,t!==me)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=e}get styleSheet(){let s=this.o,e=this.t;if(de&&s===void 0){let t=e!==void 0&&e.length===1;t&&(s=Ke.get(e)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),t&&Ke.set(e,s))}return s}toString(){return this.cssText}},E=n=>new X(typeof n=="string"?n:n+"",void 0,me),R=(n,...s)=>{let e=n.length===1?n[0]:s.reduce((t,a,i)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+n[i+1],n[0]);return new X(e,n,me)},De=(n,s)=>{if(de)n.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of s){let t=document.createElement("style"),a=le.litNonce;a!==void 0&&t.setAttribute("nonce",a),t.textContent=e.cssText,n.appendChild(t)}},fe=de?n=>n:n=>n instanceof CSSStyleSheet?(s=>{let e="";for(let t of s.cssRules)e+=t.cssText;return E(e)})(n):n;var{is:vt,defineProperty:yt,getOwnPropertyDescriptor:$t,getOwnPropertyNames:xt,getOwnPropertySymbols:wt,getPrototypeOf:kt}=Object,he=globalThis,Be=he.trustedTypes,zt=Be?Be.emptyScript:"",qt=he.reactiveElementPolyfillSupport,ee=(n,s)=>n,te={toAttribute(n,s){switch(s){case Boolean:n=n?zt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,s){let e=n;switch(s){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},ue=(n,s)=>!vt(n,s),We={attribute:!0,type:String,converter:te,reflect:!1,useDefault:!1,hasChanged:ue};Symbol.metadata??=Symbol("metadata"),he.litPropertyMetadata??=new WeakMap;var j=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,e=We){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(s,e),!e.noAccessor){let t=Symbol(),a=this.getPropertyDescriptor(s,t,e);a!==void 0&&yt(this.prototype,s,a)}}static getPropertyDescriptor(s,e,t){let{get:a,set:i}=$t(this.prototype,s)??{get(){return this[e]},set(o){this[e]=o}};return{get:a,set(o){let h=a?.call(this);i?.call(this,o),this.requestUpdate(s,h,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??We}static _$Ei(){if(this.hasOwnProperty(ee("elementProperties")))return;let s=kt(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(ee("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ee("properties"))){let e=this.properties,t=[...xt(e),...wt(e)];for(let a of t)this.createProperty(a,e[a])}let s=this[Symbol.metadata];if(s!==null){let e=litPropertyMetadata.get(s);if(e!==void 0)for(let[t,a]of e)this.elementProperties.set(t,a)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let a=this._$Eu(e,t);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let e=[];if(Array.isArray(s)){let t=new Set(s.flat(1/0).reverse());for(let a of t)e.unshift(fe(a))}else s!==void 0&&e.push(fe(s));return e}static _$Eu(s,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(s.set(t,this[t]),delete this[t]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return De(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,e,t){this._$AK(s,t)}_$ET(s,e){let t=this.constructor.elementProperties.get(s),a=this.constructor._$Eu(s,t);if(a!==void 0&&t.reflect===!0){let i=(t.converter?.toAttribute!==void 0?t.converter:te).toAttribute(e,t.type);this._$Em=s,i==null?this.removeAttribute(a):this.setAttribute(a,i),this._$Em=null}}_$AK(s,e){let t=this.constructor,a=t._$Eh.get(s);if(a!==void 0&&this._$Em!==a){let i=t.getPropertyOptions(a),o=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:te;this._$Em=a;let h=o.fromAttribute(e,i.type);this[a]=h??this._$Ej?.get(a)??h,this._$Em=null}}requestUpdate(s,e,t,a=!1,i){if(s!==void 0){let o=this.constructor;if(a===!1&&(i=this[s]),t??=o.getPropertyOptions(s),!((t.hasChanged??ue)(i,e)||t.useDefault&&t.reflect&&i===this._$Ej?.get(s)&&!this.hasAttribute(o._$Eu(s,t))))return;this.C(s,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,e,{useDefault:t,reflect:a,wrapped:i},o){t&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,o??e??this[s]),i!==!0||o!==void 0)||(this._$AL.has(s)||(this.hasUpdated||t||(e=void 0),this._$AL.set(s,e)),a===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,i]of this._$Ep)this[a]=i;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[a,i]of t){let{wrapped:o}=i,h=this[a];o!==!0||this._$AL.has(a)||h===void 0||this.C(a,void 0,i,h)}}let s=!1,e=this._$AL;try{s=this.shouldUpdate(e),s?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw s=!1,this._$EM(),t}s&&this._$AE(e)}willUpdate(s){}_$AE(s){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(s){}firstUpdated(s){}};j.elementStyles=[],j.shadowRootOptions={mode:"open"},j[ee("elementProperties")]=new Map,j[ee("finalized")]=new Map,qt?.({ReactiveElement:j}),(he.reactiveElementVersions??=[]).push("2.1.2");var ke=globalThis,Qe=n=>n,ce=ke.trustedTypes,Ge=ce?ce.createPolicy("lit-html",{createHTML:n=>n}):void 0,et="$lit$",N=`lit$${Math.random().toFixed(9).slice(2)}$`,tt="?"+N,St=`<${tt}>`,D=document,se=()=>D.createComment(""),ie=n=>n===null||typeof n!="object"&&typeof n!="function",ze=Array.isArray,At=n=>ze(n)||typeof n?.[Symbol.iterator]=="function",be=`[ 	
\f\r]`,ae=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ve=/-->/g,Je=/>/g,O=RegExp(`>|${be}(?:([^\\s"'>=/]+)(${be}*=${be}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ye=/'/g,Ze=/"/g,at=/^(?:script|style|textarea|title)$/i,qe=n=>(s,...e)=>({_$litType$:n,strings:s,values:e}),r=qe(1),ra=qe(2),na=qe(3),B=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),Xe=new WeakMap,K=D.createTreeWalker(D,129);function st(n,s){if(!ze(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ge!==void 0?Ge.createHTML(s):s}var Tt=(n,s)=>{let e=n.length-1,t=[],a,i=s===2?"<svg>":s===3?"<math>":"",o=ae;for(let h=0;h<e;h++){let u=n[h],p,m,_=-1,g=0;for(;g<u.length&&(o.lastIndex=g,m=o.exec(u),m!==null);)g=o.lastIndex,o===ae?m[1]==="!--"?o=Ve:m[1]!==void 0?o=Je:m[2]!==void 0?(at.test(m[2])&&(a=RegExp("</"+m[2],"g")),o=O):m[3]!==void 0&&(o=O):o===O?m[0]===">"?(o=a??ae,_=-1):m[1]===void 0?_=-2:(_=o.lastIndex-m[2].length,p=m[1],o=m[3]===void 0?O:m[3]==='"'?Ze:Ye):o===Ze||o===Ye?o=O:o===Ve||o===Je?o=ae:(o=O,a=void 0);let y=o===O&&n[h+1].startsWith("/>")?" ":"";i+=o===ae?u+St:_>=0?(t.push(p),u.slice(0,_)+et+u.slice(_)+N+y):u+N+(_===-2?h:y)}return[st(n,i+(n[e]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),t]},re=class n{constructor({strings:s,_$litType$:e},t){let a;this.parts=[];let i=0,o=0,h=s.length-1,u=this.parts,[p,m]=Tt(s,e);if(this.el=n.createElement(p,t),K.currentNode=this.el.content,e===2||e===3){let _=this.el.content.firstChild;_.replaceWith(..._.childNodes)}for(;(a=K.nextNode())!==null&&u.length<h;){if(a.nodeType===1){if(a.hasAttributes())for(let _ of a.getAttributeNames())if(_.endsWith(et)){let g=m[o++],y=a.getAttribute(_).split(N),T=/([.?@])?(.*)/.exec(g);u.push({type:1,index:i,name:T[2],strings:y,ctor:T[1]==="."?ye:T[1]==="?"?$e:T[1]==="@"?xe:Y}),a.removeAttribute(_)}else _.startsWith(N)&&(u.push({type:6,index:i}),a.removeAttribute(_));if(at.test(a.tagName)){let _=a.textContent.split(N),g=_.length-1;if(g>0){a.textContent=ce?ce.emptyScript:"";for(let y=0;y<g;y++)a.append(_[y],se()),K.nextNode(),u.push({type:2,index:++i});a.append(_[g],se())}}}else if(a.nodeType===8)if(a.data===tt)u.push({type:2,index:i});else{let _=-1;for(;(_=a.data.indexOf(N,_+1))!==-1;)u.push({type:7,index:i}),_+=N.length-1}i++}}static createElement(s,e){let t=D.createElement("template");return t.innerHTML=s,t}};function J(n,s,e=n,t){if(s===B)return s;let a=t!==void 0?e._$Co?.[t]:e._$Cl,i=ie(s)?void 0:s._$litDirective$;return a?.constructor!==i&&(a?._$AO?.(!1),i===void 0?a=void 0:(a=new i(n),a._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=a:e._$Cl=a),a!==void 0&&(s=J(n,a._$AS(n,s.values),a,t)),s}var ve=class{constructor(s,e){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:e},parts:t}=this._$AD,a=(s?.creationScope??D).importNode(e,!0);K.currentNode=a;let i=K.nextNode(),o=0,h=0,u=t[0];for(;u!==void 0;){if(o===u.index){let p;u.type===2?p=new ne(i,i.nextSibling,this,s):u.type===1?p=new u.ctor(i,u.name,u.strings,this,s):u.type===6&&(p=new we(i,this,s)),this._$AV.push(p),u=t[++h]}o!==u?.index&&(i=K.nextNode(),o++)}return K.currentNode=D,a}p(s){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(s,t,e),e+=t.strings.length-2):t._$AI(s[e])),e++}},ne=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,e,t,a){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=s,this._$AB=e,this._$AM=t,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,e=this._$AM;return e!==void 0&&s?.nodeType===11&&(s=e.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,e=this){s=J(this,s,e),ie(s)?s===l||s==null||s===""?(this._$AH!==l&&this._$AR(),this._$AH=l):s!==this._$AH&&s!==B&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):At(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==l&&ie(this._$AH)?this._$AA.nextSibling.data=s:this.T(D.createTextNode(s)),this._$AH=s}$(s){let{values:e,_$litType$:t}=s,a=typeof t=="number"?this._$AC(s):(t.el===void 0&&(t.el=re.createElement(st(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===a)this._$AH.p(e);else{let i=new ve(a,this),o=i.u(this.options);i.p(e),this.T(o),this._$AH=i}}_$AC(s){let e=Xe.get(s.strings);return e===void 0&&Xe.set(s.strings,e=new re(s)),e}k(s){ze(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,a=0;for(let i of s)a===e.length?e.push(t=new n(this.O(se()),this.O(se()),this,this.options)):t=e[a],t._$AI(i),a++;a<e.length&&(this._$AR(t&&t._$AB.nextSibling,a),e.length=a)}_$AR(s=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);s!==this._$AB;){let t=Qe(s).nextSibling;Qe(s).remove(),s=t}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},Y=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,e,t,a,i){this.type=1,this._$AH=l,this._$AN=void 0,this.element=s,this.name=e,this._$AM=a,this.options=i,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=l}_$AI(s,e=this,t,a){let i=this.strings,o=!1;if(i===void 0)s=J(this,s,e,0),o=!ie(s)||s!==this._$AH&&s!==B,o&&(this._$AH=s);else{let h=s,u,p;for(s=i[0],u=0;u<i.length-1;u++)p=J(this,h[t+u],e,u),p===B&&(p=this._$AH[u]),o||=!ie(p)||p!==this._$AH[u],p===l?s=l:s!==l&&(s+=(p??"")+i[u+1]),this._$AH[u]=p}o&&!a&&this.j(s)}j(s){s===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},ye=class extends Y{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===l?void 0:s}},$e=class extends Y{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==l)}},xe=class extends Y{constructor(s,e,t,a,i){super(s,e,t,a,i),this.type=5}_$AI(s,e=this){if((s=J(this,s,e,0)??l)===B)return;let t=this._$AH,a=s===l&&t!==l||s.capture!==t.capture||s.once!==t.once||s.passive!==t.passive,i=s!==l&&(t===l||a);a&&this.element.removeEventListener(this.name,this,t),i&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},we=class{constructor(s,e,t){this.element=s,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(s){J(this,s)}};var Et=ke.litHtmlPolyfillSupport;Et?.(re,ne),(ke.litHtmlVersions??=[]).push("3.3.3");var it=(n,s,e)=>{let t=e?.renderBefore??s,a=t._$litPart$;if(a===void 0){let i=e?.renderBefore??null;t._$litPart$=a=new ne(s.insertBefore(se(),i),i,void 0,e??{})}return a._$AI(n),a};var Se=globalThis,$=class extends j{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=it(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};$._$litElement$=!0,$.finalized=!0,Se.litElementHydrateSupport?.({LitElement:$});var Rt=Se.litElementPolyfillSupport;Rt?.({LitElement:$});(Se.litElementVersions??=[]).push("4.2.2");var k=n=>(s,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(n,s)}):customElements.define(n,s)};var Pt={attribute:!0,type:String,converter:te,reflect:!1,hasChanged:ue},Lt=(n=Pt,s,e)=>{let{kind:t,metadata:a}=e,i=globalThis.litPropertyMetadata.get(a);if(i===void 0&&globalThis.litPropertyMetadata.set(a,i=new Map),t==="setter"&&((n=Object.create(n)).wrapped=!0),i.set(e.name,n),t==="accessor"){let{name:o}=e;return{set(h){let u=s.get.call(this);s.set.call(this,h),this.requestUpdate(o,u,n,!0,h)},init(h){return h!==void 0&&this.C(o,void 0,n,h),h}}}if(t==="setter"){let{name:o}=e;return function(h){let u=this[o];s.call(this,h),this.requestUpdate(o,u,n,!0,h)}}throw Error("Unsupported decorator location: "+t)};function f(n){return(s,e)=>typeof e=="object"?Lt(n,s,e):((t,a,i)=>{let o=a.hasOwnProperty(i);return a.constructor.createProperty(i,t),o?Object.getOwnPropertyDescriptor(a,i):void 0})(n,s,e)}function c(n){return f({...n,state:!0,attribute:!1})}var pe=["full","title","progress","none"];function z(n){let s=n?.header;return s&&pe.includes(s)?s:n?.show_name===!1?"title":"full"}function M(n){if(n.header&&!pe.includes(n.header))throw new Error(`header must be one of ${pe.join(", ")}`)}function I(n){return{name:"header",selector:{select:{mode:"dropdown",options:pe.map(s=>({value:s,label:n(s)}))}}}}var Ae={en:{machine_badge:"Machine translation",tafsir:"Tafsir shown under the verses",no_tafsir:"None",tafsir_jalalayn:"Tafsir al-Jalalayn",tafsir_ibn_kathir:"Tafsir Ibn Kathir",tafsir_lang:"Tafsir language (default: Home Assistant's language)",tafsir_display:"Tafsir display",tafsir_collapsed:"Folded under each verse (tap to open)",tafsir_expanded:"Open under each verse",lang_ar:"Arabic",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",tafsir_verses:"Tafsir, verses {from}\u2013{to}",tafsir_verse:"Tafsir, verse {from}",machine_translation:"Machine translation, not yet reviewed by a teacher.",tafsir_fallback:"Not translated yet: this part of the tafsir is shown in Arabic.",tafsir_error:"The tafsir could not be downloaded.",tafsir_credit:"Tafsir: {title} ({author}), Arabic text from {source} ({licence}).",tafsir_translation_credit:"French, English and Indonesian: machine translations made for Halaqa, reviewed surah by surah.",translation:"Translation shown under each verse",no_translation:"None (Arabic only)",downloading:"Downloading the translation ({progress}/{total})\u2026",translation_error:"The translation could not be downloaded.",translation_credit:"Translation: {title}, version {version}, {source}. Unchanged text.",footnotes:"Notes",surah:"Surah",description:"Read today's portion of the Quran with tajweed colours.",height:"Page height (px, default: 15 lines)",page:"Page",juz:"Juz",portion:"Today's portion: pages {from} to {to}",portion_one:"Today's portion: page {from}",portion_done:"Today's portion is read",khatm_done:"Khatm completed",mark_read:"Mark as read",mark_read_to:"Mark as read up to page {page}",already_read:"Already read",my_page:"My page",previous:"Previous page",next:"Next page",legend:"Legend",no_rule:"No tajweed rule on this page.",generated:"Tajweed colours are generated by software: check them against a printed mushaf before teaching.",no_learner:"You are not a Halaqa learner yet: add one in the integration settings to track your reading.",not_loaded:"Halaqa is not set up.",error:"Could not load the page.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",show_legend:"Show the legend",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",title:"Khatm",progress:"{surahs} surahs \xB7 {pct} % of the Quran"},fr:{machine_badge:"Traduction automatique",tafsir:"Tafsir affich\xE9 sous les versets",no_tafsir:"Aucun",tafsir_jalalayn:"Tafsir al-Jalalayn",tafsir_ibn_kathir:"Tafsir Ibn Kathir",tafsir_lang:"Langue du tafsir (par d\xE9faut : celle de Home Assistant)",tafsir_display:"Affichage du tafsir",tafsir_collapsed:"Repli\xE9 sous chaque verset (toucher pour ouvrir)",tafsir_expanded:"D\xE9pli\xE9 sous chaque verset",lang_ar:"Arabe",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",tafsir_verses:"Tafsir, versets {from} \xE0 {to}",tafsir_verse:"Tafsir, verset {from}",machine_translation:"Traduction automatique, pas encore relue par un enseignant.",tafsir_fallback:"Pas encore traduit : cette partie du tafsir est affich\xE9e en arabe.",tafsir_error:"Le tafsir n'a pas pu \xEAtre t\xE9l\xE9charg\xE9.",tafsir_credit:"Tafsir : {title} ({author}), texte arabe de {source} ({licence}).",tafsir_translation_credit:"Fran\xE7ais, anglais et indon\xE9sien : traductions automatiques faites pour Halaqa, relues sourate par sourate.",translation:"Traduction affich\xE9e sous chaque verset",no_translation:"Aucune (arabe seul)",downloading:"T\xE9l\xE9chargement de la traduction ({progress}/{total})\u2026",translation_error:"La traduction n'a pas pu \xEAtre t\xE9l\xE9charg\xE9e.",translation_credit:"Traduction : {title}, version {version}, {source}. Texte non modifi\xE9.",footnotes:"Notes",surah:"Sourate",description:"Lire la portion du jour du Coran avec les couleurs du tajwid.",height:"Hauteur de la page (px, par d\xE9faut : 15 lignes)",page:"Page",juz:"Juz",portion:"Portion du jour : pages {from} \xE0 {to}",portion_one:"Portion du jour : page {from}",portion_done:"Portion du jour lue",khatm_done:"Khatm termin\xE9",mark_read:"Marquer comme lu",mark_read_to:"Marquer comme lu jusqu'\xE0 la page {page}",already_read:"D\xE9j\xE0 lu",my_page:"Ma page",previous:"Page pr\xE9c\xE9dente",next:"Page suivante",legend:"L\xE9gende",no_rule:"Aucune r\xE8gle de tajwid sur cette page.",generated:"Les couleurs du tajwid sont g\xE9n\xE9r\xE9es par programme : \xE0 comparer au mushaf papier avant tout usage en cours.",no_learner:"Vous n'\xEAtes pas encore lecteur Halaqa : ajoutez-vous dans les param\xE8tres de l'int\xE9gration pour suivre votre lecture.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger la page.",sources:"Sources",learner:"Lecteur (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me du lecteur)",font_size:"Taille du texte arabe (px)",show_legend:"Afficher la l\xE9gende",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",title:"Khatm",progress:"{surahs} sourates \xB7 {pct} % du Coran"},ar:{machine_badge:"\u062A\u0631\u062C\u0645\u0629 \u0622\u0644\u064A\u0629",tafsir:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631 \u0627\u0644\u0645\u0639\u0631\u0648\u0636 \u062A\u062D\u062A \u0627\u0644\u0622\u064A\u0627\u062A",no_tafsir:"\u0628\u0644\u0627 \u062A\u0641\u0633\u064A\u0631",tafsir_jalalayn:"\u062A\u0641\u0633\u064A\u0631 \u0627\u0644\u062C\u0644\u0627\u0644\u064A\u0646",tafsir_ibn_kathir:"\u062A\u0641\u0633\u064A\u0631 \u0627\u0628\u0646 \u0643\u062B\u064A\u0631",tafsir_lang:"\u0644\u063A\u0629 \u0627\u0644\u062A\u0641\u0633\u064A\u0631 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 Home Assistant)",tafsir_display:"\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0633\u064A\u0631",tafsir_collapsed:"\u0645\u0637\u0648\u064A\u0651 \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629 (\u0627\u0644\u0645\u0633 \u0644\u0644\u0641\u062A\u062D)",tafsir_expanded:"\u0645\u0641\u062A\u0648\u062D \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",tafsir_verses:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631\u060C \u0627\u0644\u0622\u064A\u0627\u062A {from}\u2013{to}",tafsir_verse:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631\u060C \u0627\u0644\u0622\u064A\u0629 {from}",machine_translation:"\u062A\u0631\u062C\u0645\u0629 \u0622\u0644\u064A\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647\u0627 \u0645\u0639\u0644\u0651\u0645 \u0628\u0639\u062F.",tafsir_fallback:"\u0644\u0645 \u062A\u064F\u062A\u0631\u062C\u0645 \u0628\u0639\u062F: \u064A\u064F\u0639\u0631\u0636 \u0647\u0630\u0627 \u0627\u0644\u062C\u0632\u0621 \u0645\u0646 \u0627\u0644\u062A\u0641\u0633\u064A\u0631 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629.",tafsir_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0641\u0633\u064A\u0631.",tafsir_credit:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631: {title} ({author})\u060C \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0645\u0646 {source} ({licence}).",tafsir_translation_credit:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629: \u062A\u0631\u062C\u0645\u0627\u062A \u0622\u0644\u064A\u0629 \u0623\u064F\u0639\u062F\u0651\u062A \u0644\u062D\u0644\u0642\u0629\u060C \u062A\u064F\u0631\u0627\u062C\u0639 \u0633\u0648\u0631\u0629\u064B \u0633\u0648\u0631\u0629.",translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629",no_translation:"\u0628\u0644\u0627 \u062A\u0631\u062C\u0645\u0629 (\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637)",downloading:"\u062C\u0627\u0631\u064D \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629 ({progress}/{total})\u2026",translation_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629.",translation_credit:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {title}\u060C \u0627\u0644\u0625\u0635\u062F\u0627\u0631 {version}\u060C {source}. \u0646\u0635 \u063A\u064A\u0631 \u0645\u0639\u062F\u064E\u0651\u0644.",footnotes:"\u062D\u0648\u0627\u0634\u064D",surah:"\u0633\u0648\u0631\u0629",description:"\u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645 \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646 \u0628\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F.",height:"\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0635\u0641\u062D\u0629 (px\u060C \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0661\u0665 \u0633\u0637\u0631\u064B\u0627)",page:"\u0635\u0641\u062D\u0629",juz:"\u062C\u0632\u0621",portion:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0645\u0646 \u0635\u0641\u062D\u0629 {from} \u0625\u0644\u0649 {to}",portion_one:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0635\u0641\u062D\u0629 {from}",portion_done:"\u062A\u0645\u0651\u062A \u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645",khatm_done:"\u062A\u0645\u0651\u062A \u0627\u0644\u062E\u062A\u0645\u0629",mark_read:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629",mark_read_to:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u062D\u062A\u0649 \u0635\u0641\u062D\u0629 {page}",already_read:"\u0645\u0642\u0631\u0648\u0621\u0629",my_page:"\u0635\u0641\u062D\u062A\u064A",previous:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",next:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",legend:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",no_rule:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062D\u0643\u0627\u0645 \u062A\u062C\u0648\u064A\u062F \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.",generated:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F \u0645\u0648\u0644\u0651\u062F\u0629 \u0622\u0644\u064A\u064B\u0627: \u062A\u064F\u0631\u0627\u062C\u064E\u0639 \u0639\u0644\u0649 \u0645\u0635\u062D\u0641 \u0645\u0637\u0628\u0648\u0639 \u0642\u0628\u0644 \u0627\u0633\u062A\u0639\u0645\u0627\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062A\u0639\u0644\u064A\u0645.",no_learner:"\u0644\u0633\u062A \u0642\u0627\u0631\u0626\u064B\u0627 \u0641\u064A \u062D\u0644\u0642\u0629 \u0628\u0639\u062F: \u0623\u0636\u0641 \u0646\u0641\u0633\u0643 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0642\u0631\u0627\u0621\u062A\u0643.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0642\u0627\u0631\u0626 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0627\u0644\u064A)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0642\u0627\u0631\u0626)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",show_legend:"\u0625\u0638\u0647\u0627\u0631 \u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",title:"\u0627\u0644\u062E\u062A\u0645\u0629",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646"},id:{machine_badge:"Terjemahan mesin",tafsir:"Tafsir di bawah ayat",no_tafsir:"Tidak ada",tafsir_jalalayn:"Tafsir al-Jalalain",tafsir_ibn_kathir:"Tafsir Ibnu Katsir",tafsir_lang:"Bahasa tafsir (bawaan: bahasa Home Assistant)",tafsir_display:"Tampilan tafsir",tafsir_collapsed:"Terlipat di bawah setiap ayat (ketuk untuk membuka)",tafsir_expanded:"Terbuka di bawah setiap ayat",lang_ar:"Arab",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",tafsir_verses:"Tafsir, ayat {from}\u2013{to}",tafsir_verse:"Tafsir, ayat {from}",machine_translation:"Terjemahan mesin, belum diperiksa oleh guru.",tafsir_fallback:"Belum diterjemahkan: bagian tafsir ini ditampilkan dalam bahasa Arab.",tafsir_error:"Tafsir tidak dapat diunduh.",tafsir_credit:"Tafsir: {title} ({author}), teks Arab dari {source} ({licence}).",tafsir_translation_credit:"Prancis, Inggris, dan Indonesia: terjemahan mesin yang dibuat untuk Halaqa, diperiksa surah demi surah.",translation:"Terjemahan di bawah setiap ayat",no_translation:"Tidak ada (hanya bahasa Arab)",downloading:"Mengunduh terjemahan ({progress}/{total})\u2026",translation_error:"Terjemahan tidak dapat diunduh.",translation_credit:"Terjemahan: {title}, versi {version}, {source}. Teks tidak diubah.",footnotes:"Catatan",surah:"Surah",description:"Baca bacaan Al-Qur'an hari ini dengan warna tajwid.",height:"Tinggi halaman (px, bawaan: 15 baris)",page:"Halaman",juz:"Juz",portion:"Bacaan hari ini: halaman {from} sampai {to}",portion_one:"Bacaan hari ini: halaman {from}",portion_done:"Bacaan hari ini sudah selesai",khatm_done:"Khatam selesai",mark_read:"Tandai sudah dibaca",mark_read_to:"Tandai sudah dibaca sampai halaman {page}",already_read:"Sudah dibaca",my_page:"Halaman saya",previous:"Halaman sebelumnya",next:"Halaman berikutnya",legend:"Keterangan",no_rule:"Tidak ada hukum tajwid di halaman ini.",generated:"Warna tajwid dibuat oleh program: periksa dengan mushaf cetak sebelum dipakai mengajar.",no_learner:"Anda belum menjadi pembaca Halaqa: tambahkan diri Anda di pengaturan integrasi untuk mencatat bacaan.",not_loaded:"Halaqa belum diatur.",error:"Halaman tidak dapat dimuat.",sources:"Sumber",learner:"Pembaca (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema pembaca)",font_size:"Ukuran teks Arab (px)",show_legend:"Tampilkan keterangan",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",title:"Khatam",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an"}};function Te(n){let s=(n||"en").split("-")[0];return s in Ae?s:"en"}function b(n,s,e={}){let t=Ae[Te(n)][s]??Ae.en[s];for(let[a,i]of Object.entries(e))t=t.replace(`{${a}}`,String(i));return t}var jt="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function W(n){return String(n).replace(/\d/g,s=>jt[Number(s)])}var Ee={en:{rec_new:"New",rec_review:"Review",rec_good:"Known well",rec_hesitant:"Hesitant",rec_forgotten:"Forgotten",rec_record:"Record",rec_recording:"Recording\u2026 {time}",rec_stop:"Stop",rec_retry:"Start again",rec_keep:"Keep",rec_saving:"Saving\u2026",rec_send:"Share",rec_send_original:"Share the original (test)",rec_download:"Download",rec_whatsapp:"Open WhatsApp (text only)",rec_delete:"Delete",rec_confirm_delete:"Delete?",rec_list:"Recordings of this text ({count})",rec_all:"Recordings ({count})",rec_no_mic:"No microphone here: recording needs an HTTPS connection and a browser that can record.",rec_denied:"Microphone access was refused. Allow the microphone for Home Assistant (browser or app settings), then try again.",rec_error:"The recording failed.",rec_upload_error:"The recording could not be kept ({code}).",rec_share_unavailable:"This browser cannot share files (Home Assistant app view?). Download the file and share it from your files, or open this dashboard in Chrome.",rec_share_again:"File ready: tap \xAB Share \xBB again.",rec_share_error:"Sharing failed ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Surah {surah}",rec_surah_verses:"Surah {surah}, verses {from}-{to}",rec_retention:"Kept {days} days on Home Assistant, with no public link.",rec_retention_forever:"Kept on Home Assistant, with no public link.",rec_max:"Maximum length reached ({minutes} min).",rec_option:"Recording (record, listen, download, share)",rec_free:"Free recording",rec_free_open:"Free recording (lesson, tafsir\u2026)",rec_free_back:"Back to the text",rec_title:"Title (optional): tafsir of\u2026, lesson of\u2026",rec_page:"Page {page}"},fr:{rec_new:"Nouveau",rec_review:"R\xE9vision",rec_good:"Bien su",rec_hesitant:"H\xE9sitant",rec_forgotten:"Oubli\xE9",rec_record:"Enregistrer",rec_recording:"Enregistrement\u2026 {time}",rec_stop:"Arr\xEAter",rec_retry:"Recommencer",rec_keep:"Garder",rec_saving:"Sauvegarde\u2026",rec_send:"Partager",rec_send_original:"Partager l'original (test)",rec_download:"T\xE9l\xE9charger",rec_whatsapp:"Ouvrir WhatsApp (texte seul)",rec_delete:"Supprimer",rec_confirm_delete:"Supprimer ?",rec_list:"Enregistrements de ce texte ({count})",rec_all:"Enregistrements ({count})",rec_no_mic:"Pas de micro ici : l'enregistrement demande une connexion HTTPS et un navigateur qui sait enregistrer.",rec_denied:"L'acc\xE8s au micro a \xE9t\xE9 refus\xE9. Autorisez le micro pour Home Assistant (r\xE9glages du navigateur ou de l'appli), puis r\xE9essayez.",rec_error:"L'enregistrement a \xE9chou\xE9.",rec_upload_error:"L'enregistrement n'a pas pu \xEAtre gard\xE9 ({code}).",rec_share_unavailable:"Ce navigateur ne sait pas partager de fichier (vue de l'appli Home Assistant ?). T\xE9l\xE9chargez le fichier puis partagez-le depuis vos fichiers, ou ouvrez ce tableau de bord dans Chrome.",rec_share_again:"Fichier pr\xEAt : touchez \xE0 nouveau \xAB Partager \xBB.",rec_share_error:"Le partage a \xE9chou\xE9 ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Sourate {surah}",rec_surah_verses:"Sourate {surah}, versets {from}-{to}",rec_retention:"Gard\xE9s {days} jours sur Home Assistant, sans lien public.",rec_retention_forever:"Gard\xE9s sur Home Assistant, sans lien public.",rec_max:"Dur\xE9e maximale atteinte ({minutes} min).",rec_option:"Enregistrement (enregistrer, \xE9couter, t\xE9l\xE9charger, partager)",rec_free:"Enregistrement libre",rec_free_open:"Enregistrement libre (cours, tafsir\u2026)",rec_free_back:"Revenir au texte",rec_title:"Titre (facultatif) : tafsir de\u2026, cours du\u2026",rec_page:"Page {page}"},id:{rec_new:"Baru",rec_review:"Murajaah",rec_good:"Lancar",rec_hesitant:"Ragu-ragu",rec_forgotten:"Lupa",rec_record:"Rekam",rec_recording:"Merekam\u2026 {time}",rec_stop:"Berhenti",rec_retry:"Ulangi",rec_keep:"Simpan",rec_saving:"Menyimpan\u2026",rec_send:"Bagikan",rec_send_original:"Bagikan berkas asli (uji)",rec_download:"Unduh",rec_whatsapp:"Buka WhatsApp (teks saja)",rec_delete:"Hapus",rec_confirm_delete:"Hapus?",rec_list:"Rekaman teks ini ({count})",rec_all:"Rekaman ({count})",rec_no_mic:"Mikrofon tidak tersedia: perekaman memerlukan koneksi HTTPS dan peramban yang bisa merekam.",rec_denied:"Akses mikrofon ditolak. Izinkan mikrofon untuk Home Assistant (pengaturan peramban atau aplikasi), lalu coba lagi.",rec_error:"Perekaman gagal.",rec_upload_error:"Rekaman tidak dapat disimpan ({code}).",rec_share_unavailable:"Peramban ini tidak bisa membagikan berkas (tampilan aplikasi Home Assistant?). Unduh berkas lalu bagikan dari aplikasi berkas, atau buka dasbor ini di Chrome.",rec_share_again:"Berkas siap: ketuk \xAB Bagikan \xBB sekali lagi.",rec_share_error:"Gagal membagikan ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Surah {surah}",rec_surah_verses:"Surah {surah}, ayat {from}-{to}",rec_retention:"Disimpan {days} hari di Home Assistant, tanpa tautan publik.",rec_retention_forever:"Disimpan di Home Assistant, tanpa tautan publik.",rec_max:"Durasi maksimum tercapai ({minutes} menit).",rec_option:"Rekaman (rekam, dengar, unduh, bagikan)",rec_free:"Rekaman bebas",rec_free_open:"Rekaman bebas (kajian, tafsir\u2026)",rec_free_back:"Kembali ke teks",rec_title:"Judul (opsional): tafsir\u2026, kajian\u2026",rec_page:"Halaman {page}"},ar:{rec_new:"\u062C\u062F\u064A\u062F",rec_review:"\u0645\u0631\u0627\u062C\u0639\u0629",rec_good:"\u0645\u062A\u0642\u0646",rec_hesitant:"\u0645\u062A\u0631\u062F\u0651\u062F",rec_forgotten:"\u0645\u0646\u0633\u064A",rec_record:"\u062A\u0633\u062C\u064A\u0644",rec_recording:"\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u0633\u062C\u064A\u0644\u2026 {time}",rec_stop:"\u0625\u064A\u0642\u0627\u0641",rec_retry:"\u0625\u0639\u0627\u062F\u0629",rec_keep:"\u062D\u0641\u0638 \u0627\u0644\u062A\u0633\u062C\u064A\u0644",rec_saving:"\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026",rec_send:"\u0645\u0634\u0627\u0631\u0643\u0629",rec_send_original:"\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0635\u0644\u064A (\u062A\u062C\u0631\u0628\u0629)",rec_download:"\u062A\u0646\u0632\u064A\u0644",rec_whatsapp:"\u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628 (\u0646\u0635 \u0641\u0642\u0637)",rec_delete:"\u062D\u0630\u0641",rec_confirm_delete:"\u062D\u0630\u0641\u061F",rec_list:"\u062A\u0633\u062C\u064A\u0644\u0627\u062A \u0647\u0630\u0627 \u0627\u0644\u0646\u0635 ({count})",rec_all:"\u0627\u0644\u062A\u0633\u062C\u064A\u0644\u0627\u062A ({count})",rec_no_mic:"\u0644\u0627 \u064A\u062A\u0648\u0641\u0631 \u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0647\u0646\u0627: \u064A\u062A\u0637\u0644\u0628 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u062A\u0635\u0627\u0644 HTTPS \u0648\u0645\u062A\u0635\u0641\u062D\u064B\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u0633\u062C\u064A\u0644.",rec_denied:"\u0631\u064F\u0641\u0636 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646. \u0627\u0633\u0645\u062D \u0628\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0644\u0640 Home Assistant (\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0623\u0648 \u0627\u0644\u062A\u0637\u0628\u064A\u0642) \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",rec_error:"\u0641\u0634\u0644 \u0627\u0644\u062A\u0633\u062C\u064A\u0644.",rec_upload_error:"\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 ({code}).",rec_share_unavailable:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u062F\u0639\u0645 \u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0645\u0644\u0641\u0627\u062A (\u0648\u0627\u062C\u0647\u0629 \u062A\u0637\u0628\u064A\u0642 Home Assistant\u061F). \u0646\u0632\u0651\u0644 \u0627\u0644\u0645\u0644\u0641 \u062B\u0645 \u0634\u0627\u0631\u0643\u0647 \u0645\u0646 \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u0644\u0641\u0627\u062A\u060C \u0623\u0648 \u0627\u0641\u062A\u062D \u0647\u0630\u0647 \u0627\u0644\u0644\u0648\u062D\u0629 \u0641\u064A Chrome.",rec_share_again:"\u0627\u0644\u0645\u0644\u0641 \u062C\u0627\u0647\u0632: \u0627\u0636\u063A\u0637 \xAB \u0645\u0634\u0627\u0631\u0643\u0629 \xBB \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",rec_share_error:"\u0641\u0634\u0644\u062A \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"\u0633\u0648\u0631\u0629 {surah}",rec_surah_verses:"\u0633\u0648\u0631\u0629 {surah}\u060C \u0627\u0644\u0622\u064A\u0627\u062A {from}-{to}",rec_retention:"\u062A\u064F\u062D\u0641\u0638 {days} \u064A\u0648\u0645\u064B\u0627 \u0639\u0644\u0649 Home Assistant \u062F\u0648\u0646 \u0631\u0627\u0628\u0637 \u0639\u0627\u0645.",rec_retention_forever:"\u062A\u064F\u062D\u0641\u0638 \u0639\u0644\u0649 Home Assistant \u062F\u0648\u0646 \u0631\u0627\u0628\u0637 \u0639\u0627\u0645.",rec_max:"\u0628\u0644\u063A\u062A \u0627\u0644\u0645\u062F\u0629 \u0627\u0644\u0642\u0635\u0648\u0649 ({minutes} \u062F\u0642\u064A\u0642\u0629).",rec_option:"\u0627\u0644\u062A\u0633\u062C\u064A\u0644 (\u062A\u0633\u062C\u064A\u0644\u060C \u0627\u0633\u062A\u0645\u0627\u0639\u060C \u062A\u0646\u0632\u064A\u0644\u060C \u0645\u0634\u0627\u0631\u0643\u0629)",rec_free:"\u062A\u0633\u062C\u064A\u0644 \u062D\u0631",rec_free_open:"\u062A\u0633\u062C\u064A\u0644 \u062D\u0631 (\u062F\u0631\u0633\u060C \u062A\u0641\u0633\u064A\u0631\u2026)",rec_free_back:"\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0646\u0635",rec_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A): \u062A\u0641\u0633\u064A\u0631\u2026\u060C \u062F\u0631\u0633\u2026",rec_page:"\u0627\u0644\u0635\u0641\u062D\u0629 {page}"}};function Ct(n){let s=(n||"en").split("-")[0];return s in Ee?s:"en"}function L(n,s,e={}){let t=Ee[Ct(n)][s]??Ee.en[s];for(let[a,i]of Object.entries(e))t=t.replace(`{${a}}`,String(i));return t}var rt=["quran_com","nuraniyah","indonesia"];async function Nt(){if(customElements.get("ha-form")||!window.loadCardHelpers)return;await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.()}var C=class extends ${constructor(){super(...arguments);this._learners=[];this._themeNames={};this._quranTranslations=[];this._label=e=>e.name==="recording"?L(this.hass?.language,"rec_option"):b(this.hass?.language,e.name)}setConfig(e){this._config=e}async firstUpdated(){if(await Nt(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/learners"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}try{let e=await this.hass.callWS({type:"frontend/get_translations",language:this.hass.language,category:"selector",integration:["halaqa"]}),t="component.halaqa.selector.tajweed_theme.options.";this._themeNames=Object.fromEntries(rt.map(a=>[a,e.resources[t+a]??a]))}catch{this._themeNames={}}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:rt.map(e=>({value:e,label:this._themeNames[e]??e}))}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:b(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"tafsir",selector:{select:{mode:"dropdown",options:[{value:"",label:b(this.hass?.language,"no_tafsir")},{value:"jalalayn",label:b(this.hass?.language,"tafsir_jalalayn")},{value:"ibn_kathir",label:b(this.hass?.language,"tafsir_ibn_kathir")}]}}},...this._config?.tafsir?[{name:"tafsir_lang",selector:{select:{mode:"dropdown",options:[{value:"",label:"\u2014"},...["ar","fr","en","id"].map(e=>({value:e,label:b(this.hass?.language,`lang_${e}`)}))]}}},{name:"tafsir_display",selector:{select:{mode:"dropdown",options:[{value:"collapsed",label:b(this.hass?.language,"tafsir_collapsed")},{value:"expanded",label:b(this.hass?.language,"tafsir_expanded")}]}}}]:[],{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"height",selector:{number:{min:200,max:2e3,mode:"box"}}},{name:"show_legend",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},I(e=>b(this.hass?.language,`header_${e}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","tafsir","tafsir_lang","tafsir_display","font_size","height"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:r`<ha-form
      .hass=${this.hass}
      .data=${{show_legend:!0,recording:!0,tafsir_display:"collapsed",header:z(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};d([f({attribute:!1})],C.prototype,"hass",2),d([c()],C.prototype,"_config",2),d([c()],C.prototype,"_learners",2),d([c()],C.prototype,"_themeNames",2),d([c()],C.prototype,"_quranTranslations",2),C=d([k("halaqa-khatm-card-editor")],C);var nt=900,ot=48e3,Mt=["audio/ogg;codecs=opus","audio/webm;codecs=opus","audio/webm","audio/mp4"],Z="free";function It(){if(!(typeof MediaRecorder>"u"))return Mt.find(n=>MediaRecorder.isTypeSupported?.(n))}function lt(n){let s=Math.max(0,Math.round(n));return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}function Re(n){return n.includes("ogg")?"ogg":n.includes("webm")?"webm":n.includes("mp4")||n.includes("aac")?"m4a":"audio"}function Ht(n){return n.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")}var v=class extends ${constructor(){super(...arguments);this.module="hifz";this.kind="free";this.learnerName="";this.surahName=String;this.shareOriginal=!1;this._phase="idle";this._elapsed=0;this._items=[];this._retention=90;this._free=!1;this._title="";this._phone=null;this._chunks=[];this._started=0;this._files=new Map}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return L(this._lang,e,t)}get _key(){return this.passageKey&&!this._free?this.passageKey:Z}get _listKey(){return this.passageKey&&!this._free?this.passageKey:void 0}disconnectedCallback(){super.disconnectedCallback(),this._cancel(),this._revokePlaying()}updated(){let e=`${this.module}|${this.subentryId??""}|${this._listKey??""}`;this.hass&&this._loadedKey!==e&&(this._loadedKey=e,this._phase==="recorded"&&this._discard(),this._files.clear(),this._revokePlaying(),this._list())}async _list(){if(!this.hass)return;let e={type:"halaqa/recordings/list",module:this.module};this.subentryId&&(e.subentry_id=this.subentryId);let t=this._listKey;t&&(e.key=t);try{let a=await this.hass.callWS(e);this._items=a.recordings,this._retention=a.retention,this._phone=a.phone??null}catch{this._items=[]}}async _start(){this._message=void 0,this._shareFailed=void 0;let e=It();if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){this._message=this._t("rec_no_mic");return}try{this._stream=await navigator.mediaDevices.getUserMedia({audio:!0})}catch(a){let i=a?.name;this._message=i==="NotAllowedError"||i==="SecurityError"?this._t("rec_denied"):this._t("rec_no_mic");return}this._chunks=[];try{this._recorder=new MediaRecorder(this._stream,e?{mimeType:e,audioBitsPerSecond:ot}:{audioBitsPerSecond:ot})}catch{this._release(),this._message=this._t("rec_error");return}let t=this._recorder;t.addEventListener("dataavailable",a=>{a.data.size&&this._chunks.push(a.data)}),t.addEventListener("stop",()=>this._stopped(t)),t.addEventListener("error",()=>{this._message=this._t("rec_error"),this._cancel()}),t.start(1e3),this._started=Date.now(),this._elapsed=0,this._phase="recording",this._timer=window.setInterval(()=>{this._elapsed=(Date.now()-this._started)/1e3,this._elapsed>=nt&&(this._message=this._t("rec_max",{minutes:nt/60}),this._stop())},250)}_stop(){window.clearInterval(this._timer),this._recorder?.state==="recording"&&this._recorder.stop()}_stopped(e){if(e!==this._recorder)return;let t=(Date.now()-this._started)/1e3;this._release();let a=e.mimeType||this._chunks[0]?.type||"audio/webm",i=new Blob(this._chunks,{type:a});if(this._chunks=[],this._recorder=void 0,!i.size){this._phase="idle",this._message=this._t("rec_error");return}this._local={blob:i,url:URL.createObjectURL(i),duration:t},this._phase="recorded"}_release(){window.clearInterval(this._timer),this._stream?.getTracks().forEach(e=>e.stop()),this._stream=void 0}_cancel(){let e=this._recorder;this._recorder=void 0,e?.state==="recording"&&e.stop(),this._release(),this._discard()}_discard(){this._local&&URL.revokeObjectURL(this._local.url),this._local=void 0,this._phase="idle"}async _keep(){let e=this._local;if(!this.hass||!e)return;this._phase="saving";let t=this._key,a=new FormData;a.append("file",e.blob,`recording.${Re(e.blob.type)}`),a.append("key",t),a.append("module",this.module),a.append("duration",String(e.duration)),a.append("kind",t===Z?"free":this.kind),t===Z&&this._title.trim()&&a.append("title",this._title.trim()),this.subentryId&&a.append("subentry_id",this.subentryId);try{let i=await this.hass.fetchWithAuth("/api/halaqa/recordings",{method:"POST",body:a}),o=await i.json().catch(()=>({}));if(!i.ok)throw new Error(o.message??String(i.status));this._discard(),this._title="",this._items=[o,...this._items]}catch(i){this._phase="recorded",this._message=this._t("rec_upload_error",{code:i.message})}}async _file(e){let t=this._files.get(e.id);if(t)return t;let a=await this.hass.fetchWithAuth(e.url);if(!a.ok)throw new Error(String(a.status));let i=await a.blob(),o=new File([i],this._fileName(e),{type:e.content_type||i.type});return this._files.set(e.id,o),o}_fileName(e){let t=[this.learnerName,this._describe(e),e.date];return`${Ht(t.filter(Boolean).join(" ")).slice(0,100)}.${Re(e.content_type)}`}_describe(e){if(e.key===Z)return e.title||this._t("rec_free");let t=e.key.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+)|page:(\d+))$/);if(t?.[5])return this._t("rec_page",{page:t[5]});if(t){let a=this.surahName(Number(t[1]??t[2]));return t[3]?this._t("rec_surah_verses",{surah:a,from:t[3],to:t[4]}):this._t("rec_surah",{surah:a})}return this.itemName?.(e.key)||e.title||e.key}_date(e){return new Date(e).toLocaleDateString(this._lang,{day:"numeric",month:"long",year:"numeric"})}_text(e){return this._t("rec_text",{name:this.learnerName,passage:this._describe(e),date:this._date(e.created)})}async _play(e){if(this._playing?.id===e.id){this._revokePlaying();return}try{let t=await this._file(e);this._revokePlaying(),this._playing={id:e.id,url:URL.createObjectURL(t)}}catch(t){this._message=this._t("rec_share_error",{code:t.message})}}_revokePlaying(){this._playing&&URL.revokeObjectURL(this._playing.url),this._playing=void 0}async _share(e){this._message=void 0;let t=this._files.has(e.id),a;try{a=await this._file(e)}catch(i){this._message=this._t("rec_share_error",{code:i.message});return}await this._shareFile(a,this._text(e),e.id,t)}async _shareLocal(){let e=this._local;if(!e)return;let t={key:this._key,title:this._title.trim()||null,created:new Date().toISOString()},a=new File([e.blob],`original.${Re(e.blob.type)}`,{type:e.blob.type});await this._shareFile(a,this._text(t),"local",!0)}async _shareFile(e,t,a,i){let o={files:[e],text:t,title:t};if(!navigator.canShare?.({files:[e]})||!navigator.share){this._shareFailed=a,this._message=this._t("rec_share_unavailable");return}try{await navigator.share(o),this._shareFailed=void 0}catch(h){let u=h?.name;if(u==="AbortError")return;if(u==="NotAllowedError"&&!i){this._message=this._t("rec_share_again");return}this._shareFailed=a,this._message=this._t("rec_share_error",{code:u||String(h)})}}async _download(e){try{let t=await this._file(e),a=URL.createObjectURL(t),i=document.createElement("a");i.href=a,i.download=t.name,i.rel="noopener",document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(a),6e4)}catch(t){this._message=this._t("rec_share_error",{code:t.message})}}_whatsapp(e){return`https://wa.me/${this._whatsappPhone}?text=${encodeURIComponent(this._text(e))}`}get _whatsappPhone(){return this.ustadhPhone||this._phone}async _delete(e){if(this._confirm!==e.id){this._confirm=e.id;return}this._confirm=void 0;let t={type:"halaqa/recordings/delete",recording_id:e.id};this.subentryId&&(t.subentry_id=this.subentryId);try{await this.hass.callWS(t),this._items=this._items.filter(a=>a.id!==e.id),this._files.delete(e.id),this._playing?.id===e.id&&this._revokePlaying()}catch(a){this._message=this._t("rec_share_error",{code:a?.code??String(a)})}}render(){return this.hass?r`
      ${this._renderRecorder()}
      ${this._message?r`<div class="msg">${this._message}</div>`:l}
      ${this._renderList()}
    `:l}_renderRecorder(){switch(this._phase){case"recording":return r`<div class="row">
          <span class="dot"></span>
          <span>${this._t("rec_recording",{time:lt(this._elapsed)})}</span>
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
                </button>`:l}
          </div>
        </div>`;default:return r`${this._key===Z?r`<input
                class="title"
                type="text"
                maxlength="120"
                .value=${this._title}
                placeholder=${this._t("rec_title")}
                @input=${e=>this._title=e.target.value}
              />`:l}
          <div class="row">
            <button class="main" @click=${()=>this._start()}>
              🎙️ ${this._t(this._key===Z?"rec_free":"rec_record")}
            </button>
            ${this.passageKey?r`<button class="link" @click=${()=>this._toggleFree()}>
                  ${this._t(this._free?"rec_free_back":"rec_free_open")}
                </button>`:l}
          </div>`}}_toggleFree(){this._message=void 0,this._free=!this._free}_renderList(){let e=this._items;if(!e.length)return l;let t=this._listKey?"rec_list":"rec_all";return r`<details ?open=${!this._listKey||e.length<=3}>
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
        ${e.duration?r`<span class="dim">${lt(e.duration)}</span>`:l}
        ${e.kind!=="free"?r`<span class="tag">${this._t(`rec_${e.kind}`)}</span>`:l}
        ${e.grade?r`<span class="tag ${e.grade}">${this._t(`rec_${e.grade}`)}</span>`:l}
      </div>
      <div class="row">
        <button @click=${()=>this._play(e)}>
          ${this._playing?.id===e.id?"\u25A0":"\u25B6"}
        </button>
        <button class="main" @click=${()=>this._share(e)}>📤 ${this._t("rec_send")}</button>
        ${this._shareFailed===e.id?r`<button @click=${()=>this._download(e)}>⬇ ${this._t("rec_download")}</button>
              ${this._whatsappPhone?r`<a class="button" href=${this._whatsapp(e)} target="_blank" rel="noreferrer"
                    >${this._t("rec_whatsapp")}</a
                  >`:l}`:l}
        <button class="del" @click=${()=>this._delete(e)}>
          ${this._confirm===e.id?this._t("rec_confirm_delete"):"\u{1F5D1}"}
        </button>
      </div>
      ${this._playing?.id===e.id?r`<audio controls autoplay src=${this._playing.url}></audio>`:l}
    </li>`}};v.styles=R`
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
  `,d([f({attribute:!1})],v.prototype,"hass",2),d([f({attribute:!1})],v.prototype,"module",2),d([f({attribute:!1})],v.prototype,"subentryId",2),d([f({attribute:!1})],v.prototype,"passageKey",2),d([f({attribute:!1})],v.prototype,"kind",2),d([f({attribute:!1})],v.prototype,"learnerName",2),d([f({attribute:!1})],v.prototype,"surahName",2),d([f({attribute:!1})],v.prototype,"itemName",2),d([f({attribute:!1})],v.prototype,"ustadhPhone",2),d([f({attribute:!1})],v.prototype,"shareOriginal",2),d([c()],v.prototype,"_phase",2),d([c()],v.prototype,"_elapsed",2),d([c()],v.prototype,"_local",2),d([c()],v.prototype,"_items",2),d([c()],v.prototype,"_retention",2),d([c()],v.prototype,"_message",2),d([c()],v.prototype,"_playing",2),d([c()],v.prototype,"_confirm",2),d([c()],v.prototype,"_shareFailed",2),d([c()],v.prototype,"_free",2),d([c()],v.prototype,"_title",2),d([c()],v.prototype,"_phone",2),v=d([k("halaqa-recorder")],v);var dt=["ar","fr","en","id"],ht="Halaqa Amiri Quran",Ft=28;function Ut(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${ht}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var q=class extends ${constructor(){super(...arguments);this._busy=!1;this._showLegend=!1;this._translations={};this._request=0}static getConfigElement(){return document.createElement("halaqa-khatm-card-editor")}static getStubConfig(){return{show_legend:!0}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");M(e);let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation||this._config?.tafsir!==e.tafsir||this._config?.tafsir_lang!==e.tafsir_lang;this._config=e,this._showLegend=e.show_legend!==!1,t&&this.hass&&(this._page=void 0,this._load())}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Ut()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;let t=this._lang;if(t!==this._translationsLang&&(this._translationsLang=t,this._loadTranslations(t)),!this._data&&!this._error&&!this._busy){this._load();return}let a=this._data?.learner?.progress_entity_id,i=a?this.hass.states[a]?.last_updated:void 0;i&&this._progressStamp&&i!==this._progressStamp&&this._load(this._page),this._progressStamp=i}get _lang(){return Te(this.hass?.locale?.language??this.hass?.language)}get _tafsirLang(){let e=this._config?.tafsir_lang;if(e&&dt.includes(e))return e;let t=this._lang;return dt.includes(t)?t:"ar"}_t(e,t){return b(this._lang,e,t)}async _loadTranslations(e){try{let t=await this.hass.callWS({type:"frontend/get_translations",language:e,category:"selector",integration:["halaqa"]});this._translations=t.resources}catch{this._translations={}}}_ruleName(e){return this._translations[`component.halaqa.selector.tajweed_rule.options.${e}`]??e}async _load(e){if(!this.hass||!this._config)return;this._busy=!0;let t=++this._request;try{let a={type:"halaqa/page"};e&&(a.page=e),this._config.learner&&(a.subentry_id=this._config.learner),this._config.theme&&(a.theme=this._config.theme),this._config.translation&&(a.translation=this._config.translation),this._config.tafsir&&(a.tafsir=this._config.tafsir,a.tafsir_lang=this._tafsirLang),this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let i=await this.hass.callWS(a);if(t!==this._request)return;let o=this._data?.page!==i.page;this._data=i,this._page=i.page,o&&(await this.updateComplete,this.shadowRoot?.querySelector(".page")?.scrollTo({top:0})),this._error=void 0,this._pollTranslation(i);let h=i.learner?.progress_entity_id;this._progressStamp=h?this.hass.states[h]?.last_updated:void 0}catch(a){if(t!==this._request)return;let i=a?.code;this._error=i==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_pollTranslation(e){window.clearTimeout(this._poll),(e.translation?.state==="downloading"||e.translation?.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._load(this._page)},3e3))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}_go(e){!this._data||e<1||e>this._data.page_count||this._load(e)}async _markRead(){let e=this._data;if(!this.hass||!e?.learner)return;let t=e.page,a={to_page:t};this._config?.learner&&e.learner.device_id&&(a.device_id=e.learner.device_id);let i=e.learner.khatm?.portion_to_page??t,o=Math.min(t<i?t+1:t,e.page_count);this._page=o,this._busy=!0;try{await this.hass.callService("halaqa","mark_read",a),await this._load(o)}finally{this._busy=!1}}render(){if(!this._config||!this.hass)return l;if(this._error)return r`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._data;if(!e)return r`<ha-card><div class="message">…</div></ha-card>`;let t=e.theme,a=Number(this._config.font_size)||Ft,i=Number(this._config.height)||0,o=[`--halaqa-font-size:${a}px`,i?`--halaqa-page-height:${i}px`:"",t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";");return r`
      <ha-card>
        ${this._renderTitle(e)} ${this._renderHeader(e)}
        <div class="page ${t.background?"themed":""}" style=${o}>
          ${this._renderVerses(e)}
        </div>
        ${this._renderNav(e)} ${this._renderActions(e)} ${this._renderRecorder(e)}
        ${this._renderLegend(e)} ${this._renderFooter(e)}
      </ha-card>
    `}_renderTitle(e){let t=e.learner,a=z(this._config);if(a==="none")return l;let i=t?.khatm,o=i?(this._index?.surahs??[]).filter(h=>h.end_page<=i.position).length:0;return r`<div class="top">
      ${a==="progress"?l:r`<div class="title">
            ${this._t("title")}${t&&a==="full"?r` · ${t.name}`:l}
          </div>`}
      ${i?r`<div class="sub">
            ${this._t("progress",{surahs:o,pct:i.progress.toFixed(1)})}
          </div>`:l}
    </div>`}_renderHeader(e){let t=this._index,a=e.verses[0]?.surah??e.chapters[0]?.number,i=Array.from({length:e.page_count},(h,u)=>u+1),o=h=>this._go(Number(h.target.value));return r`
      <div class="header">
        <label class="menu surah-menu">
          <span>${this._t("surah")}</span>
          <select @change=${o} ?disabled=${!t}>
            ${(t?.surahs??[]).map(h=>r`<option value=${h.start_page} ?selected=${h.number===a}>
                ${h.number}. ${h.name_ar} · ${h.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("juz")}</span>
          <select @change=${o} ?disabled=${!t}>
            ${(t?.juz_start_pages??[]).map((h,u)=>r`<option value=${h} ?selected=${u+1===e.juz}>
                ${u+1}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("page")}</span>
          <select @change=${o}>
            ${i.map(h=>r`<option value=${h} ?selected=${h===e.page}>${h}</option>`)}
          </select>
        </label>
      </div>
    `}_color(e){return e[1]?this._data.theme.colors[e[1]]??null:null}_renderRuns(e){return e.map(t=>{let a=this._color(t);return a?r`<span class="r" style="color:${a}" title=${this._ruleName(t[1])}
            >${t[0]}</span
          >`:t[0]})}_renderVerses(e){let t=e.translation;if(t?.state==="ready"&&t.verses)return this._renderBilingual(e,t.verses);if(e.tafsir){let i=t&&t.state!=="ready"?r`<div class="tr-notice ${t.state==="error"?"warn":""}">
              ${t.state==="error"?this._t("translation_error"):this._t("downloading",{progress:t.progress??0,total:t.total??114})}
            </div>`:l;return r`${i}${this._renderBilingual(e)}`}let a=t?.state==="downloading"||t?.state==="missing"?r`<div class="tr-notice">
            ${this._t("downloading",{progress:t.progress??0,total:t.total??114})}
          </div>`:t?.state==="error"?r`<div class="tr-notice warn">${this._t("translation_error")}</div>`:l;return r`${a}${this._renderMushaf(e)}`}_tafsirPlaces(e){let t=new Map,a=new Map;for(let i of e.verses)a.set(i.surah,Math.max(a.get(i.surah)??0,i.ayah));for(let i of e.tafsir?.entries??[]){let o=Math.min(i.to,a.get(i.surah)??i.to),h=`${i.surah}:${o}`;t.set(h,[...t.get(h)??[],i])}return t}_renderTafsir(e){let t=e.lang==="ar",a=e.from===e.to?this._t("tafsir_verse",{from:e.from}):this._t("tafsir_verses",{from:e.from,to:e.to}),i=r`
      ${e.reviewed?l:r`<p class="machine">${this._t("machine_translation")}</p>`}
      <p class="tafsir-text" lang=${e.lang} dir=${t?"rtl":"ltr"}>${e.text}</p>
    `;return r`<details
      class="tafsir"
      ?open=${this._config?.tafsir_display==="expanded"}
    >
      <summary>
        ${a}${e.reviewed?l:r` <span class="badge">${this._t("machine_badge")}</span>`}
      </summary>
      ${i}
    </details>`}_renderBilingual(e,t){let a=new Map(e.chapters.map(p=>[p.number,p])),i=e.translation?.info?.language??"",o=this._tafsirPlaces(e),h=e.tafsir?.fallback??[],u=e.tafsir?.state==="error"?r`<div class="tr-notice warn">${this._t("tafsir_error")}</div>`:h.length?r`<div class="tr-notice">${this._t("tafsir_fallback")}</div>`:l;return r`${u}${e.verses.map((p,m)=>{let[_,g]=t?.[m]??["",""];return r`
        ${p.ayah===1?this._renderSurahStart(p,a.get(p.surah)?.name_ar):l}
        <div class="bi">
          <p class="text" lang="ar" dir="rtl">
            ${this._renderRuns(p.segments)}<span class="ayah-end"
              >&nbsp;۝${W(p.ayah)}</span
            >
          </p>
          ${t?r`<p class="tr" lang=${i} dir="ltr">
                <span class="tr-num">${p.surah}:${p.ayah}</span> ${_}
              </p>`:l}
          ${g?r`<details class="notes" lang=${i} dir="ltr">
                <summary>${this._t("footnotes")}</summary>
                <p>${g}</p>
              </details>`:l}
          ${(o.get(`${p.surah}:${p.ayah}`)??[]).map(y=>this._renderTafsir(y))}
        </div>
      `})}`}_renderMushaf(e){let t=new Map(e.chapters.map(h=>[h.number,h])),a=[],i=[],o=()=>{i.length&&a.push(r`<p class="text" lang="ar" dir="rtl">${i}</p>`),i=[]};for(let h of e.verses)h.ayah===1&&(o(),a.push(this._renderSurahStart(h,t.get(h.surah)?.name_ar))),i.push(r`<span class="verse">${this._renderRuns(h.segments)}<span class="ayah-end"
              >&nbsp;۝${W(h.ayah)}</span
            ></span>
            `);return o(),a}_renderSurahStart(e,t){return r`
      <div class="surah-banner" lang="ar" dir="rtl">سُورَةُ ${t??""}</div>
      ${e.basmala?r`<div class="basmala" lang="ar" dir="rtl">
            ${this._renderRuns(e.basmala)}
          </div>`:l}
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
    `}_renderActions(e){let t=e.learner;if(!t)return r`<div class="hint">${this._t("no_learner")}</div>`;let a=t.khatm;if(!a)return l;let i;a.finished?i=this._t("khatm_done"):a.done_today?i=`\u2713 ${this._t("portion_done")}`:a.portion_from_page===a.portion_to_page?i=this._t("portion_one",{from:a.portion_from_page??""}):i=this._t("portion",{from:a.portion_from_page??"",to:a.portion_to_page??""});let o=e.page<=a.position;return r`
      <div class="actions">
        <div class="status">
          ${z(this._config)==="full"?r`<span>${t.name}</span>`:l}
          <span>${i}</span>
          <span class="pct">${a.progress.toFixed(1)} %</span>
        </div>
        ${o?r`<div class="read">✓ ${this._t("already_read")}</div>`:r`<button
              class="primary"
              ?disabled=${this._busy}
              @click=${()=>this._markRead()}
            >
              ${e.page>a.position+1?this._t("mark_read_to",{page:e.page}):this._t("mark_read")}
            </button>`}
      </div>
    `}_renderRecorder(e){let t=e.learner;return this._config?.recording===!1||!t?l:r`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"khatm"}
        .subentryId=${this._config?.learner}
        .passageKey=${`quran:page:${e.page}`}
        .learnerName=${t.name}
      ></halaqa-recorder>
    </div>`}_legendEntries(e){let t=new Map;for(let[a,i]of Object.entries(e.theme.colors)){if(!i)continue;let o=t.get(i)??[],h=this._ruleName(a);o.includes(h)||o.push(h),t.set(i,o)}return[...t.entries()]}_renderLegend(e){let t=this._legendEntries(e),a=e.theme;return r`
      <details class="legend" ?open=${this._showLegend}>
        <summary>${this._t("legend")}</summary>
        ${t.length?r`<ul style=${a.background?`background:${a.background}`:""}>
              ${t.map(([i,o])=>r`<li>
                  <span class="swatch" style="background:${i}"></span>
                  <span
                    class="label"
                    style=${a.text_color?`color:${a.text_color}`:""}
                    title=${a.legend[i]??""}
                    >${o.join(this._lang==="ar"?"\u060C ":", ")}</span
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
            </p>`:l}
        ${e.tafsir?r`<p>
                ${this._t("tafsir_credit",{title:e.tafsir.info.title,author:e.tafsir.info.author,source:e.tafsir.info.source,licence:e.tafsir.info.licence})}
                <a href=${e.tafsir.info.source_url} target="_blank" rel="noreferrer"
                  >${e.tafsir.info.source}</a
                >
              </p>
              <p>${this._t("tafsir_translation_credit")}</p>`:l}
        <p class="warn">${this._t("generated")}</p>
      </details>
    `}};q.styles=R`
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
      font-family: "${E(ht)}", "Amiri Quran", "Amiri", serif;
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
  `,d([f({attribute:!1})],q.prototype,"hass",2),d([c()],q.prototype,"_config",2),d([c()],q.prototype,"_data",2),d([c()],q.prototype,"_error",2),d([c()],q.prototype,"_busy",2),d([c()],q.prototype,"_showLegend",2),d([c()],q.prototype,"_translations",2),d([c()],q.prototype,"_index",2),q=d([k("halaqa-khatm-card")],q);customElements.define("halaqa-card",class extends q{});window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-khatm-card")||window.customCards.push({type:"halaqa-khatm-card",name:"Halaqa Khatm",get description(){let n=document.querySelector("home-assistant")?.hass;return b(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Pe={en:{listen:"Listen",stop:"Stop",listen_browser:"Listen here",audio_error:"The audio could not be played in this browser.",audio_credit:"Audio: EveryAyah.com, verse by verse.",media_player:"Speaker for \xAB Listen \xBB (default: the hifz speaker)",description:"Memorize the Quran: today's new passages and spaced reviews.",today:"Today",new:"New",review:"Review",overdue:"{days} d late",stage_learning:"learning",stage_young:"consolidating",stage_mature:"well known",verses:"verses {from}\u2013{to}",whole:"whole surah",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite from memory, starting with:",memorized:"Memorized",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hifz is done",next_review:"Next review: {date}",plan_finished:"The whole Quran is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{surahs} surahs \xB7 {pct} % of the Quran",reviewed:"{count} recited today",no_learner:"You do not follow the hifz yet: add a \xAB Hifz \xBB device in the integration settings.",not_loaded:"Halaqa is not set up.",error:"Could not load the hifz.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",browse:"Read a surah",back_today:"Back to today's work",close:"Close"},fr:{listen:"\xC9couter",stop:"Arr\xEAter",listen_browser:"\xC9couter ici",audio_error:"L'audio n'a pas pu \xEAtre lu dans ce navigateur.",audio_credit:"Audio : EveryAyah.com, verset par verset.",media_player:"Enceinte pour \xAB \xC9couter \xBB (par d\xE9faut : celle du hifz)",description:"M\xE9moriser le Coran : les nouveaux passages du jour et les r\xE9visions espac\xE9es.",today:"Aujourd'hui",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",stage_learning:"en apprentissage",stage_young:"en consolidation",stage_mature:"bien ancr\xE9",verses:"versets {from} \xE0 {to}",whole:"sourate enti\xE8re",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez de m\xE9moire, en commen\xE7ant par :",memorized:"M\xE9moris\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Hifz du jour termin\xE9",next_review:"Prochaine r\xE9vision : {date}",plan_finished:"Tout le Coran est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{surahs} sourates \xB7 {pct} % du Coran",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",no_learner:"Vous ne suivez pas encore le hifz : ajoutez un \xE9quipement \xAB Hifz \xBB dans les param\xE8tres de l'int\xE9gration.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le hifz.",sources:"Sources",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",browse:"Lire une sourate",back_today:"Revenir au programme du jour",close:"Fermer"},id:{listen:"Dengarkan",stop:"Hentikan",listen_browser:"Dengarkan di sini",audio_error:"Audio tidak dapat diputar di peramban ini.",audio_credit:"Audio: EveryAyah.com, per ayat.",media_player:"Speaker untuk \xAB Dengarkan \xBB (bawaan: speaker hifz)",description:"Menghafal Al-Qur'an: bagian baru hari ini dan murajaah berjarak.",today:"Hari ini",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",stage_learning:"sedang dihafal",stage_young:"sedang dikuatkan",stage_mature:"sudah kuat",verses:"ayat {from}\u2013{to}",whole:"satu surah",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Baca dari hafalan, dimulai dengan:",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hifz hari ini selesai",next_review:"Murajaah berikutnya: {date}",plan_finished:"Seluruh Al-Qur'an ada dalam murajaah Anda. Masya Allah!",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an",reviewed:"{count} disetor hari ini",no_learner:"Anda belum mengikuti hifz: tambahkan perangkat \xAB Hifz \xBB di pengaturan integrasi.",not_loaded:"Halaqa belum diatur.",error:"Gagal memuat hifz.",sources:"Sumber",learner:"Santri (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (baca dari hafalan)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",browse:"Baca surah",back_today:"Kembali ke program hari ini",close:"Tutup"},ar:{listen:"\u0627\u0633\u062A\u0645\u0627\u0639",stop:"\u0625\u064A\u0642\u0627\u0641",listen_browser:"\u0627\u0633\u062A\u0645\u0627\u0639 \u0647\u0646\u0627",audio_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u0648\u062A \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D.",audio_credit:"\u0627\u0644\u0635\u0648\u062A: EveryAyah.com\u060C \u0622\u064A\u0629 \u0628\u0622\u064A\u0629.",media_player:"\u0645\u0643\u0628\u0651\u0631 \u0627\u0644\u0635\u0648\u062A \u0644\u0632\u0631 \xAB \u0627\u0633\u062A\u0645\u0627\u0639 \xBB (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0645\u0643\u0628\u0651\u0631 \u0635\u0648\u062A \u0627\u0644\u062D\u0641\u0638)",description:"\u062D\u0641\u0638 \u0627\u0644\u0642\u0631\u0622\u0646: \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u062A\u0628\u0627\u0639\u062F\u0629.",today:"\u0627\u0644\u064A\u0648\u0645",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",stage_learning:"\u0642\u064A\u062F \u0627\u0644\u062D\u0641\u0638",stage_young:"\u0642\u064A\u062F \u0627\u0644\u062A\u062B\u0628\u064A\u062A",stage_mature:"\u0645\u062A\u0642\u0646",verses:"\u0627\u0644\u0622\u064A\u0627\u062A {from}\u2013{to}",whole:"\u0627\u0644\u0633\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0651\u0639 \u0645\u0646 \u062D\u0641\u0638\u0643\u060C \u0628\u062F\u0621\u064B\u0627 \u0628\u0640:",memorized:"\u062D\u064F\u0641\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u0651\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u064F\u0646\u062C\u0632 \u062D\u0641\u0638 \u0627\u0644\u064A\u0648\u0645",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",plan_finished:"\u0627\u0644\u0642\u0631\u0622\u0646 \u0643\u0644\u0647 \u0641\u064A \u0645\u0631\u0627\u062C\u0639\u062A\u0643. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u062D\u0641\u0638 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u0641\u0638 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0641\u0638.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0633\u0645\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",browse:"\u0642\u0631\u0627\u0621\u0629 \u0633\u0648\u0631\u0629",back_today:"\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u064A\u0648\u0645",close:"\u0625\u063A\u0644\u0627\u0642"}};function Ot(n){let s=(n||"en").split("-")[0];return s in Pe?s:"en"}function oe(n,s,e={}){let t=Pe[Ot(n)][s]??Pe.en[s];for(let[a,i]of Object.entries(e))t=t.replace(`{${a}}`,String(i));return t}var Le={en:{quiz_open:"Quiz: test what I know",quiz_title:"Quiz",quiz_intro:"Questions on what you have already learned, the weakest points first. The quiz does not change the dates of your reviews.",quiz_count:"{n} questions",quiz_last:"Last quiz, {date}: {points} / {total}",quiz_empty:"Nothing to ask yet: learn a first passage, hadith or section, then come back.",quiz_downloading:"The hadiths are being downloaded, try again in a minute.",quiz_error:"The quiz could not be loaded.",quiz_save_error:"The result could not be saved.",quiz_position:"Question {n} of {total}",q_next_verse:"Which verse comes next?",q_missing_word:"Which word is missing?",q_which_surah:"Which surah is this verse from?",q_hadith_next:"How does this hadith go on?",q_hadith_title:"Which hadith is this?",q_count:"How many are there?",q_list:"Name the {n}, from memory:",q_recall:"Recite from memory:",ctx_verse:"{name}, verse {ayah}",ctx_hadith:"Hadith {n}",quiz_show:"Show the answer",quiz_tick:"Tick the ones you had named:",quiz_right:"Right",quiz_wrong:"Not this one",quiz_full:"Full text",quiz_next:"Next",quiz_finish:"See the result",quiz_quit:"Stop the quiz",quiz_close:"Close",quiz_result:"{points} / {total}",quiz_all_good:"Everything is known. M\u0101 sh\u0101' All\u0101h!",quiz_missed:"To revise again:",quiz_revise:"Revise them today",quiz_revised:"Added to today's reviews.",quiz_again:"Another quiz",quiz_good:"Known well",quiz_hesitant:"Hesitant",quiz_forgotten:"Forgotten",quiz_draft:"Draft text, not yet checked by a teacher: if in doubt, ask before learning the answer.",quiz_reviewed:"Text reviewed, not yet validated by a teacher.",quiz_option:"Quiz (test what is already learned)"},fr:{quiz_open:"Quiz : tester ce que je sais",quiz_title:"Quiz",quiz_intro:"Des questions sur ce que vous avez d\xE9j\xE0 appris, en commen\xE7ant par vos points faibles. Le quiz ne change pas les dates de vos r\xE9visions.",quiz_count:"{n} questions",quiz_last:"Dernier quiz, {date} : {points} / {total}",quiz_empty:"Rien \xE0 demander pour l'instant : apprenez un premier passage, hadith ou fasl, puis revenez.",quiz_downloading:"Les hadiths sont en cours de t\xE9l\xE9chargement, r\xE9essayez dans une minute.",quiz_error:"Le quiz n'a pas pu \xEAtre charg\xE9.",quiz_save_error:"Le r\xE9sultat n'a pas pu \xEAtre enregistr\xE9.",quiz_position:"Question {n} sur {total}",q_next_verse:"Quel verset vient ensuite ?",q_missing_word:"Quel mot manque ?",q_which_surah:"De quelle sourate est ce verset ?",q_hadith_next:"Quelle est la suite de ce hadith ?",q_hadith_title:"Quel est ce hadith ?",q_count:"Combien y en a-t-il ?",q_list:"Citez les {n}, de m\xE9moire :",q_recall:"R\xE9citez de m\xE9moire :",ctx_verse:"{name}, verset {ayah}",ctx_hadith:"Hadith {n}",quiz_show:"Afficher la r\xE9ponse",quiz_tick:"Cochez ceux que vous aviez cit\xE9s :",quiz_right:"Juste",quiz_wrong:"Ce n'est pas \xE7a",quiz_full:"Texte complet",quiz_next:"Suivant",quiz_finish:"Voir le r\xE9sultat",quiz_quit:"Quitter le quiz",quiz_close:"Fermer",quiz_result:"{points} / {total}",quiz_all_good:"Tout est su. M\u0101 sh\u0101' All\u0101h !",quiz_missed:"\xC0 revoir :",quiz_revise:"Les r\xE9viser aujourd'hui",quiz_revised:"Ajout\xE9 aux r\xE9visions du jour.",quiz_again:"Refaire un quiz",quiz_good:"Bien su",quiz_hesitant:"H\xE9sitant",quiz_forgotten:"Oubli\xE9",quiz_draft:"Texte en brouillon, pas encore v\xE9rifi\xE9 par un enseignant : en cas de doute, demandez avant de retenir la r\xE9ponse.",quiz_reviewed:"Texte relu, pas encore valid\xE9 par un enseignant.",quiz_option:"Quiz (tester ce qui est d\xE9j\xE0 appris)"},id:{quiz_open:"Kuis: menguji hafalan dan ilmu saya",quiz_title:"Kuis",quiz_intro:"Pertanyaan tentang apa yang sudah dipelajari, mulai dari yang paling lemah. Kuis tidak mengubah jadwal murajaah.",quiz_count:"{n} pertanyaan",quiz_last:"Kuis terakhir, {date}: {points} / {total}",quiz_empty:"Belum ada yang bisa ditanyakan: pelajari dulu satu bagian, hadits atau pasal, lalu kembali.",quiz_downloading:"Hadits sedang diunduh, coba lagi sebentar.",quiz_error:"Kuis tidak dapat dimuat.",quiz_save_error:"Hasil tidak dapat disimpan.",quiz_position:"Pertanyaan {n} dari {total}",q_next_verse:"Ayat apa yang berikutnya?",q_missing_word:"Kata apa yang hilang?",q_which_surah:"Ayat ini dari surah apa?",q_hadith_next:"Bagaimana kelanjutan hadits ini?",q_hadith_title:"Hadits apakah ini?",q_count:"Ada berapa?",q_list:"Sebutkan {n} hal ini di luar kepala:",q_recall:"Bacakan di luar kepala:",ctx_verse:"{name}, ayat {ayah}",ctx_hadith:"Hadits {n}",quiz_show:"Tampilkan jawaban",quiz_tick:"Centang yang tadi Anda sebutkan:",quiz_right:"Benar",quiz_wrong:"Belum tepat",quiz_full:"Teks lengkap",quiz_next:"Lanjut",quiz_finish:"Lihat hasil",quiz_quit:"Hentikan kuis",quiz_close:"Tutup",quiz_result:"{points} / {total}",quiz_all_good:"Semuanya dikuasai. Masya Allah!",quiz_missed:"Perlu diulang:",quiz_revise:"Murajaah hari ini",quiz_revised:"Ditambahkan ke murajaah hari ini.",quiz_again:"Kuis lagi",quiz_good:"Hafal",quiz_hesitant:"Ragu-ragu",quiz_forgotten:"Lupa",quiz_draft:"Teks masih draf, belum diperiksa guru: jika ragu, tanyakan dulu sebelum menghafal jawabannya.",quiz_reviewed:"Teks sudah ditinjau, belum disahkan guru.",quiz_option:"Kuis (menguji yang sudah dipelajari)"},ar:{quiz_open:"\u0627\u062E\u062A\u0628\u0627\u0631: \u0645\u0627\u0630\u0627 \u0623\u062D\u0641\u0638\u061F",quiz_title:"\u0627\u062E\u062A\u0628\u0627\u0631",quiz_intro:"\u0623\u0633\u0626\u0644\u0629 \u0639\u0645\u0627 \u062A\u0639\u0644\u0645\u062A\u0647 \u0645\u0646 \u0642\u0628\u0644\u060C \u062A\u0628\u062F\u0623 \u0628\u0627\u0644\u0623\u0636\u0639\u0641. \u0644\u0627 \u064A\u063A\u064A\u0631 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631 \u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",quiz_count:"{n} \u0623\u0633\u0626\u0644\u0629",quiz_last:"\u0622\u062E\u0631 \u0627\u062E\u062A\u0628\u0627\u0631\u060C {date}: {points} / {total}",quiz_empty:"\u0644\u0627 \u0633\u0624\u0627\u0644 \u0627\u0644\u0622\u0646: \u062A\u0639\u0644\u0645 \u0623\u0648\u0644 \u0645\u0642\u0637\u0639 \u0623\u0648 \u062D\u062F\u064A\u062B \u0623\u0648 \u0641\u0635\u0644 \u062B\u0645 \u0639\u062F.",quiz_downloading:"\u064A\u062C\u0631\u064A \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B\u060C \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0628\u0639\u062F \u062F\u0642\u064A\u0642\u0629.",quiz_error:"\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631.",quiz_save_error:"\u062A\u0639\u0630\u0631 \u062D\u0641\u0638 \u0627\u0644\u0646\u062A\u064A\u062C\u0629.",quiz_position:"\u0627\u0644\u0633\u0624\u0627\u0644 {n} \u0645\u0646 {total}",q_next_verse:"\u0645\u0627 \u0627\u0644\u0622\u064A\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629\u061F",q_missing_word:"\u0645\u0627 \u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u0646\u0627\u0642\u0635\u0629\u061F",q_which_surah:"\u0645\u0646 \u0623\u064A \u0633\u0648\u0631\u0629 \u0647\u0630\u0647 \u0627\u0644\u0622\u064A\u0629\u061F",q_hadith_next:"\u0645\u0627 \u062A\u062A\u0645\u0629 \u0647\u0630\u0627 \u0627\u0644\u062D\u062F\u064A\u062B\u061F",q_hadith_title:"\u0645\u0627 \u0647\u0630\u0627 \u0627\u0644\u062D\u062F\u064A\u062B\u061F",q_count:"\u0643\u0645 \u0639\u062F\u062F\u0647\u0627\u061F",q_list:"\u0627\u0630\u0643\u0631 \u0627\u0644\u0639\u0646\u0627\u0635\u0631 \u0645\u0646 \u062D\u0641\u0638\u0643\u060C \u0648\u0639\u062F\u062F\u0647\u0627 {n}:",q_recall:"\u0627\u0642\u0631\u0623 \u0645\u0646 \u062D\u0641\u0638\u0643:",ctx_verse:"{name}\u060C \u0627\u0644\u0622\u064A\u0629 {ayah}",ctx_hadith:"\u0627\u0644\u062D\u062F\u064A\u062B {n}",quiz_show:"\u0623\u0638\u0647\u0631 \u0627\u0644\u062C\u0648\u0627\u0628",quiz_tick:"\u0636\u0639 \u0639\u0644\u0627\u0645\u0629 \u0639\u0644\u0649 \u0645\u0627 \u0630\u0643\u0631\u062A\u0647:",quiz_right:"\u0635\u062D\u064A\u062D",quiz_wrong:"\u0644\u064A\u0633 \u0647\u0630\u0627",quiz_full:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0643\u0627\u0645\u0644",quiz_next:"\u0627\u0644\u062A\u0627\u0644\u064A",quiz_finish:"\u0627\u0644\u0646\u062A\u064A\u062C\u0629",quiz_quit:"\u0625\u0646\u0647\u0627\u0621 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631",quiz_close:"\u0625\u063A\u0644\u0627\u0642",quiz_result:"{points} / {total}",quiz_all_good:"\u0643\u0644 \u0634\u064A\u0621 \u0645\u062D\u0641\u0648\u0638. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",quiz_missed:"\u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629:",quiz_revise:"\u0631\u0627\u062C\u0639\u0647\u0627 \u0627\u0644\u064A\u0648\u0645",quiz_revised:"\u0623\u0636\u064A\u0641\u062A \u0625\u0644\u0649 \u0645\u0631\u0627\u062C\u0639\u0627\u062A \u0627\u0644\u064A\u0648\u0645.",quiz_again:"\u0627\u062E\u062A\u0628\u0627\u0631 \u0622\u062E\u0631",quiz_good:"\u0645\u062A\u0642\u0646",quiz_hesitant:"\u0645\u062A\u0631\u062F\u062F",quiz_forgotten:"\u0646\u0633\u064A\u062A\u0647",quiz_draft:"\u0646\u0635 \u0645\u0633\u0648\u062F\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647 \u0645\u0639\u0644\u0645 \u0628\u0639\u062F: \u0625\u0646 \u0634\u0643\u0643\u062A \u0641\u0627\u0633\u0623\u0644 \u0642\u0628\u0644 \u0623\u0646 \u062A\u062D\u0641\u0638 \u0627\u0644\u062C\u0648\u0627\u0628.",quiz_reviewed:"\u0646\u0635 \u0645\u0631\u0627\u062C\u064E\u0639 \u0644\u0645 \u064A\u0639\u062A\u0645\u062F\u0647 \u0645\u0639\u0644\u0645 \u0628\u0639\u062F.",quiz_option:"\u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631 (\u0641\u064A\u0645\u0627 \u0633\u0628\u0642 \u062A\u0639\u0644\u0645\u0647)"}};function Kt(n){let s=(n||"en").split("-")[0];return s in Le?s:"en"}function H(n,s,e={}){let t=Le[Kt(n)][s]??Le.en[s];for(let[a,i]of Object.entries(e))t=t.replace(`{${a}}`,String(i));return t}var Dt="Halaqa Amiri Quran",Bt=[5,10,20],ut=["validated","source"],Wt=["which_surah","hadith_title"],x=class extends ${constructor(){super(...arguments);this.module="hifz";this.fontSize=24;this._open=!1;this._busy=!1;this._questions=[];this._index=0;this._ticked=new Set;this._revised=!1;this._answers=[]}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return H(this._lang,e,t)}_number(e){return e.toLocaleString(this._lang,{maximumFractionDigits:1})}updated(e){e.has("subentryId")&&e.get("subentryId")!==void 0&&this._close()}_call(e,t={}){let a={type:`halaqa/quiz/${e}`,module:this.module,...t};return this.subentryId&&(a.subentry_id=this.subentryId),this.hass.callWS(a)}_toggle(e){this._open=e,this.dispatchEvent(new CustomEvent("quiz-open",{detail:e}))}_reset(){this._questions=[],this._answers=[],this._index=0,this._given=void 0,this._ticked=new Set,this._result=void 0,this._revised=!1,this._message=void 0}async _openPanel(){this._reset(),this._toggle(!0);try{let e=await this._call("history");this._last=e.history[0]}catch{this._message="quiz_error"}}_close(){this._reset(),this._open&&this._toggle(!1)}async _start(e){this._reset(),this._busy=!0;try{let t={count:e};this.language&&this.module!=="hifz"&&(t.language=this.language);let a=await this._call("start",t);this._questions=a.questions,a.state==="empty"?this._message="quiz_empty":a.state==="downloading"?this._message="quiz_downloading":a.state!=="ready"&&(this._message="quiz_error")}catch{this._message="quiz_error"}finally{this._busy=!1}}async _answer(e){if(this._answers.push({key:this._questions[this._index].key,points:e}),this._given=void 0,this._ticked=new Set,this._index+1<this._questions.length){this._index+=1;return}await this._finish()}async _finish(){this._busy=!0;try{this._result=await this._call("finish",{answers:this._answers}),this._last=this._result.history[0]}catch{this._message="quiz_save_error",this._questions=[]}finally{this._busy=!1}}async _revise(){if(this._result){this._busy=!0;try{await this._call("revise",{keys:this._result.missed}),this._revised=!0}catch{this._message="quiz_save_error"}finally{this._busy=!1}}}_tick(e){let t=new Set(this._ticked);t.delete(e)||t.add(e),this._ticked=t}render(){if(!this.hass)return l;if(!this._open)return r`<button class="link" @click=${()=>this._openPanel()}>
        🎯 ${this._t("quiz_open")}
      </button>`;let e=this._questions[this._index];return r`<section aria-label=${this._t("quiz_title")}>
      ${this._result?this._renderResult(this._result):e?this._renderQuestion(e):this._renderIntro()}
      ${this._message?r`<div class="sub" role="status">${this._t(this._message)}</div>`:l}
      <button class="link" @click=${()=>this._close()}>
        ${this._t(e&&!this._result?"quiz_quit":"quiz_close")}
      </button>
    </section>`}_renderCounts(){return r`<div class="row">
      ${Bt.map(e=>r`<button ?disabled=${this._busy} @click=${()=>this._start(e)}>
          ${this._t("quiz_count",{n:e})}
        </button>`)}
    </div>`}_renderIntro(){let e=this._last;return r`<div class="title">${this._t("quiz_title")}</div>
      <div class="sub">${this._t("quiz_intro")}</div>
      ${e?r`<div class="sub">
            ${this._t("quiz_last",{date:new Date(e.date+"T00:00:00").toLocaleDateString(this._lang,{day:"numeric",month:"long"}),points:this._number(e.points),total:e.questions})}
          </div>`:l}
      ${this._renderCounts()}`}_text(e,t,a=""){let i=t==="ar";return r`<p
      class="${i?"ar":""} ${a}"
      style=${i?`font-size:${this.fontSize}px`:l}
      lang=${t||l}
      dir=${i?"rtl":"auto"}
    >${e}</p>`}_context(e){let t=e.context;return t.name?this._t("ctx_verse",{name:`\u2068${t.name}\u2069`,ayah:t.ayah??""}):t.number?this._t("ctx_hadith",{n:t.number}):t.title&&t.title!==e.prompt?t.title:""}_renderQuestion(e){let a=this._given!==void 0||!Wt.includes(e.kind)?this._context(e):"";return r`
      <div class="sub">
        ${this._t("quiz_position",{n:this._index+1,total:this._questions.length})}
      </div>
      <div class="title">
        ${this._t(`q_${e.kind}`,{n:e.items.length})}
      </div>
      ${a?r`<div class="sub"><bdi>${a}</bdi></div>`:l}
      ${ut.includes(e.validation)?l:r`<div class="warn">
            ⚠ ${this._t(e.validation==="reviewed"?"quiz_reviewed":"quiz_draft")}
          </div>`}
      ${this._text(e.prompt,e.prompt_lang,"prompt")}
      ${e.shape==="choice"?this._renderChoice(e):this._renderFromMemory(e)}
    `}_nextLabel(){let e=this._index+1===this._questions.length;return this._t(e?"quiz_finish":"quiz_next")}_renderFull(e){return e.text?e.kind==="next_verse"?this._text(e.text,e.text_lang):r`<details>
      <summary>${this._t("quiz_full")}</summary>
      ${this._text(e.text,e.text_lang,"pre")}
    </details>`:l}_renderChoice(e){let t=this._given,a=t===e.answer;return r`
      <div class="options">
        ${e.options.map((i,o)=>{let h=t===void 0?"":o===e.answer?"right":o===t?"wrong":"";return r`<button
            class="option ${h}"
            ?disabled=${t!==void 0}
            @click=${()=>this._given=o}
          >
            ${h?r`<span>${h==="right"?"\u2713":"\u2717"}</span>`:l}
            ${this._text(i,e.options_lang)}
          </button>`})}
      </div>
      ${t===void 0?l:r`<div class="verdict ${a?"right":"wrong"}" role="status">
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
          ${e.items.map((i,o)=>r`<label class="option">
              <input
                type="checkbox"
                .checked=${this._ticked.has(o)}
                @change=${()=>this._tick(o)}
              />
              ${this._text(i,e.prompt_lang)}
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
        ${t.map(([a,i,o])=>r`<button
            class="g ${i}"
            ?disabled=${this._busy}
            @click=${()=>this._answer(o)}
          >
            ${this._t(a)}
          </button>`)}
      </div>`}_renderResult(e){let t=this._questions.some(a=>!ut.includes(a.validation));return r`
      <div class="score">
        ${this._t("quiz_result",{points:this._number(e.points),total:e.questions})}
      </div>
      ${t?r`<div class="warn">⚠ ${this._t("quiz_draft")}</div>`:l}
      ${e.missed.length?r`<div>
              <div class="title">${this._t("quiz_missed")}</div>
              <ul>
                ${e.missed.map(a=>r`<li><bdi>${this.itemName?.(a)??a}</bdi></li>`)}
              </ul>
            </div>
            ${this._revised?r`<div class="sub" role="status">✓ ${this._t("quiz_revised")}</div>`:r`<button class="main" ?disabled=${this._busy} @click=${()=>this._revise()}>
                  ${this._t("quiz_revise")}
                </button>`}`:r`<div class="verdict right">${this._t("quiz_all_good")}</div>`}
      <div class="sub">${this._t("quiz_again")}</div>
      ${this._renderCounts()}
    `}};x.styles=R`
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
      font-family: "${E(Dt)}", "Amiri Quran", "Amiri", serif;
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
  `,d([f({attribute:!1})],x.prototype,"hass",2),d([f()],x.prototype,"module",2),d([f()],x.prototype,"subentryId",2),d([f()],x.prototype,"language",2),d([f({type:Number})],x.prototype,"fontSize",2),d([f({attribute:!1})],x.prototype,"itemName",2),d([c()],x.prototype,"_open",2),d([c()],x.prototype,"_busy",2),d([c()],x.prototype,"_message",2),d([c()],x.prototype,"_last",2),d([c()],x.prototype,"_questions",2),d([c()],x.prototype,"_index",2),d([c()],x.prototype,"_given",2),d([c()],x.prototype,"_ticked",2),d([c()],x.prototype,"_result",2),d([c()],x.prototype,"_revised",2),x=d([k("halaqa-quiz")],x);var Ce="Halaqa Amiri Quran",je=28,Qt=["quran_com","nuraniyah","indonesia"],Gt=3;function Vt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${Ce}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var w=class extends ${constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._quizOpen=!1;this._audioError=!1;this._queue=[];this._request=0;this._surahLabel=e=>{let t=this._status?.surahs[String(e)];return t?(this._lang??"").startsWith("ar")?t.name_ar:t.name:String(e)};this._quizItemName=e=>this._passageLabel(e)||void 0}static getConfigElement(){return document.createElement("halaqa-hifz-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");M(e);let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Vt()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll),this._stopLocal()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return oe(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hifz/status"};this._config.learner&&(t.subentry_id=this._config.learner);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let i=a.learner?.due_entity_id;this._stamp=i?this.hass.states[i]?.last_updated:void 0,this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let o=this._items();!this._browse&&!o.some(h=>h.key===this._selected)&&await this._select(o[0]?.key)}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.key===e)}async _select(e){e!==this._local?.key&&this._stopLocal(),this._browse=void 0,this._selected=e,this._passage=void 0,this._hidden=!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadPassage()}async _loadPassage(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hifz/passage",key:e};this._config?.theme&&(t.theme=this._config.theme),this._config?.translation&&(t.translation=this._config.translation);try{let a=await this.hass.callWS(t);if(this._selected!==e)return;this._passage=a;let i=a.translation?.state;(i==="downloading"||i==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadPassage()},3e3))}catch{this._error="error"}}async _openPage(e){if(!this.hass||!(e>=1))return;window.clearTimeout(this._poll);let t={type:"halaqa/page",page:e},a=this._config?.theme??this._status?.learner?.tajweed_theme;a&&(t.theme=a),this._config?.translation&&(t.translation=this._config.translation),this._selected=void 0,this._passage=void 0,this._stopLocal();try{let i=await this.hass.callWS(t);this._browse=i;let o=i.translation?.state;(o==="downloading"||o==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._browse?.page===e&&this._openPage(e)},3e3))}catch{this._error="error"}}get _player(){return this._config?.media_player||this._status?.learner?.media_player||void 0}_playButtons(e){return r`${this._player?this._playing===e?r`<button class="link" @click=${()=>this._stop()}>■ ${this._t("stop")}</button>`:r`<button class="link" @click=${()=>this._listen(e)}>
            ▶ ${this._t("listen")}
          </button>`:l}
    ${this._local?.key===e?r`<button class="link" @click=${()=>this._stopLocal()}>
          ■ ${this._t("stop")} (${this._local.index+1}/${this._local.total})
        </button>`:r`<button class="link" @click=${()=>this._listenLocal(e)}>
          🎧 ${this._t("listen_browser")}
        </button>`}`}_pageKey(e){let t=new Map;for(let p of e.verses)t.set(p.surah,[...t.get(p.surah)??[],p.ayah]);let a=this._browseSurah;(!a||!t.has(a))&&(a=[...t.entries()].sort((p,m)=>m[1].length-p[1].length)[0]?.[0]);let i=a?t.get(a):void 0;if(!a||!i?.length)return;let o=Math.min(...i),h=Math.max(...i),u=this._status?.surahs[String(a)]?.ayahs;return o===1&&h===u?`quran:surah:${a}`:`quran:range:${a}:${o}-${a}:${h}`}_passageLabel(e){let t=e.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+))$/);if(!t)return"";let a=Number(t[1]??t[2]),i=this._status?.surahs[String(a)]?.name??String(a);return t[1]?`${i} \xB7 ${this._t("whole")}`:`${i} \xB7 ${this._t("verses",{from:t[3],to:t[4]})}`}async _listen(e=this._selected){let t=this._player;if(!this.hass||!e||!t)return;let a={item:e,media_player:t},i=this._status?.learner;this._config?.learner&&i?.device_id&&(a.device_id=i.device_id);try{await this.hass.callService("halaqa","play",a),this._playing=e}catch{this._playing=void 0}}async _listenLocal(e=this._selected){if(!this.hass||!e)return;this._stopLocal();let t={type:"halaqa/hifz/playlist",key:e};this._config?.learner&&(t.subentry_id=this._config.learner);try{let a=await this.hass.callWS(t);if(!a.urls.length)return;this._queue=a.urls,this._audio=new Audio,this._audio.addEventListener("ended",()=>this._playLocal((this._local?.index??0)+1)),this._audio.addEventListener("error",()=>{this._audioError=!0,this._stopLocal()}),this._audioError=!1,this._local={key:e,index:0,total:a.urls.length},this._playLocal(0)}catch{this._audioError=!0,this._stopLocal()}}_playLocal(e){let t=this._audio;if(!(!t||!this._local)){if(e>=this._queue.length){this._stopLocal();return}this._local={...this._local,index:e},t.src=this._queue[e],t.play().catch(()=>{this._audioError=!0,this._stopLocal()})}}_stopLocal(){this._audio&&(this._audio.pause(),this._audio.removeAttribute("src"),this._audio=void 0),this._queue=[],this._local=void 0}async _stop(){let e=this._player;this._playing=void 0,this.hass&&e&&await this.hass.callService("halaqa","stop",{media_player:e})}async _grade(e){let t=this._selected;if(!this.hass||!t)return;let a={type:"halaqa/hifz/review",key:t,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,await this._load()}finally{this._busy=!1}}_recorder(e,t="free"){let a=this._status?.learner;return this._config?.recording===!1||!a?l:r`<halaqa-recorder
      .hass=${this.hass}
      .module=${"hifz"}
      .subentryId=${this._config?.learner}
      .passageKey=${e}
      .kind=${t}
      .learnerName=${a.name}
      .surahName=${this._surahLabel}
      .ustadhPhone=${a.ustadh_phone}
      .shareOriginal=${this._config?.share_original===!0}
    ></halaqa-recorder>`}_surahName(e){let t=this._status?.surahs[String(e)];return t?`${t.name_ar} \xB7 ${t.name}`:String(e)}_range(e){let t=this._status?.surahs[String(e.surah)]?.ayahs;return e.from_ayah===1&&e.to_ayah===t?this._t("whole"):this._t("verses",{from:e.from_ayah,to:e.to_ayah})}render(){if(!this._config||!this.hass)return l;if(this._error)return r`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return r`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner;if(!t)return r`<ha-card><div class="message">${this._t("no_learner")}</div></ha-card>`;let a=z(this._config);return r`
      <ha-card>
        ${a==="none"?l:r`<div class="header">
          ${a==="progress"?l:r`<div class="title">
                Hifz${a==="full"?r` · ${t.name}`:l}
              </div>`}
          <div class="sub">
            ${this._t("progress",{surahs:t.memorized_surahs.length,pct:t.progress.toFixed(1)})}
            ${t.reviewed_today?r` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
          </div>
        </div>`}
        ${this._quizOpen?l:r`${t.done_today?this._renderDone(t):this._renderToday(t)}
            ${this._renderBrowse(t)}
            ${this._browse?this._renderPage(this._browse):this._renderPassage()}`}
        ${this._renderQuiz()} ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){let t=e.next_review?new Date(e.next_review+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"}):void 0;return r`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.plan_finished?r`<div>${this._t("plan_finished")}</div>`:l}
      ${t?r`<div class="sub">${this._t("next_review",{date:t})}</div>`:l}
      ${this._browse?l:this._recorder()}
    </div>`}_renderToday(e){let t=this._items();return r`
      <ul class="list">
        ${t.map(a=>{let i=e.new.some(o=>o.key===a.key);return r`<li>
            <button
              class="item ${a.key===this._selected?"selected":""}"
              @click=${()=>this._select(a.key)}
            >
              <span class="badge ${i?"new":""}"
                >${i?this._t("new"):this._t("review")}</span
              >
              <span class="name" lang="ar">${this._surahName(a.surah)}</span>
              <span class="range">${this._range(a)}</span>
              ${!i&&a.overdue_days?r`<span class="late">${this._t("overdue",{days:a.overdue_days})}</span>`:l}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(e){let t=this._index;if(!t)return l;let a=this._browse?.page,i=this._browse?this._pageKey(this._browse):void 0,o=i?Number(i.split(":")[2]):void 0,h=this._browse?.juz,u=new Set(e.memorized_surahs),p=g=>{this._browseSurah=void 0,this._openPage(Number(g.target.value))},m=g=>{let y=Number(g.target.value),T=t.surahs.find(ge=>ge.number===y)?.start_page;T&&(this._browseSurah=y,this._openPage(T))},_=Array.from({length:t.page_count},(g,y)=>y+1);return r`<div class="browse">
      <div class="sub">${this._t("browse")}</div>
      <div class="menus">
        <label class="menu surah-menu">
          <span>${b(this._lang,"surah")}</span>
          <select @change=${m}>
            <option value="" ?selected=${!o}>—</option>
            ${t.surahs.map(g=>r`<option value=${g.number} ?selected=${g.number===o}>
                ${u.has(g.number)?"\u2713 ":""}${g.number}. ${g.name_ar} · ${g.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${b(this._lang,"juz")}</span>
          <select @change=${p}>
            <option value="" ?selected=${!h}>—</option>
            ${t.juz_start_pages.map((g,y)=>r`<option value=${g} ?selected=${y+1===h}>${y+1}</option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${b(this._lang,"page")}</span>
          <select @change=${p}>
            <option value="" ?selected=${!a}>—</option>
            ${_.map(g=>r`<option value=${g} ?selected=${g===a}>${g}</option>`)}
          </select>
        </label>
      </div>
    </div>`}_style(e){return[`--halaqa-font-size:${Number(this._config?.font_size)||je}px`,e.background?`--halaqa-page-bg:${e.background}`:"",e.text_color?`--halaqa-text:${e.text_color}`:""].join(";")}_renderPage(e){let t=this._pageKey(e),a=e.theme,i=e.translation,o=i?.info?.language??"",h=i?.state==="ready"?i.verses:void 0;return r`<div class="passage">
      <div class="page" style=${this._style(a)}>
        ${e.verses.map((u,p)=>{let m=u.ayah===1?r`<div class="surah-banner" lang="ar" dir="rtl">
                سُورَةُ ${this._status?.surahs[String(u.surah)]?.name_ar??""}
              </div>
              ${u.basmala?r`<div class="basmala" lang="ar" dir="rtl">${this._runs(a,u.basmala)}</div>`:l}`:l,[_,g]=h?.[p]??["",""];return r`${m}
            <div class=${h?"bi":"flow"}>
              <p class="text" lang="ar" dir="rtl">
                ${this._runs(a,u.segments)}<span class="ayah-end"
                  >&nbsp;۝${W(u.ayah)}</span
                >
              </p>
              ${h?r`<p class="tr" lang=${o} dir="ltr">
                      <span class="tr-num">${u.surah}:${u.ayah}</span> ${_}
                    </p>
                    ${g?r`<details class="notes" lang=${o} dir="ltr">
                          <summary>${b(this._lang,"footnotes")}</summary>
                          <p>${g}</p>
                        </details>`:l}`:l}
            </div>`})}
      </div>
      ${i?.state==="downloading"||i?.state==="missing"?r`<div class="sub">
            ${b(this._lang,"downloading",{progress:i.progress??0,total:i.total??114})}
          </div>`:l}
      ${t?r`<div class="tools">
            <span class="sub">${this._passageLabel(t)}</span>
            ${this._playButtons(t)}
          </div>
          ${this._recorder(t)}`:l}
      ${this._audioError?r`<div class="sub warn center">${this._t("audio_error")}</div>`:l}
      <div class="tools">
        ${e.page>1?r`<button class="link" @click=${()=>this._openPage(e.page-1)}>
              ‹ ${b(this._lang,"previous")}
            </button>`:l}
        ${this._items().length?r`<button class="link" @click=${()=>this._select(this._items()[0]?.key)}>
              ${this._t("back_today")}
            </button>`:r`<button class="link" @click=${()=>this._browse=void 0}>
              ${this._t("close")}
            </button>`}
        ${e.page<e.page_count?r`<button class="link" @click=${()=>this._openPage(e.page+1)}>
              ${b(this._lang,"next")} ›
            </button>`:l}
      </div>
    </div>`}_color(e,t){return t[1]?e.colors[t[1]]??null:null}_runs(e,t){return t.map(a=>{let i=this._color(e,a);return i?r`<span style="color:${i}">${a[0]}</span>`:a[0]})}_cue(e){return e.segments.map(a=>a[0]).join("").split(" ").slice(0,Gt).join(" ")+" \u2026"}_renderPassage(){let e=this._passage;if(!this._selected)return l;if(!e)return r`<div class="message">…</div>`;let t=e.theme,i=[`--halaqa-font-size:${Number(this._config?.font_size)||je}px`,t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";"),o=this._isNew(this._selected),h=e.verses[0],u=e.translation,p=u?.info?.language??"",m=u?.state==="ready"?u.verses:void 0;return r`
      <div class="passage">
        ${this._hidden&&h?r`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="text" lang="ar" dir="rtl" style=${i}>${this._cue(h)}</p>
            </div>`:r`<div class="page" style=${i}>
              ${h?.basmala?r`<div class="basmala" lang="ar" dir="rtl">
                    ${this._runs(t,h.basmala)}
                  </div>`:l}
              ${m?e.verses.map((_,g)=>{let[y,T]=m[g]??["",""];return r`<div class="bi">
                      <p class="text" lang="ar" dir="rtl">
                        ${this._runs(t,_.segments)}<span class="ayah-end"
                          >&nbsp;۝${W(_.ayah)}</span
                        >
                      </p>
                      <p class="tr" lang=${p} dir="ltr">
                        <span class="tr-num">${_.surah}:${_.ayah}</span> ${y}
                      </p>
                      ${T?r`<details class="notes" lang=${p} dir="ltr">
                            <summary>${b(this._lang,"footnotes")}</summary>
                            <p>${T}</p>
                          </details>`:l}
                    </div>`}):r`<p class="text" lang="ar" dir="rtl">
                    ${e.verses.map(_=>r`<span>${this._runs(t,_.segments)}<span class="ayah-end"
                            >&nbsp;۝${W(_.ayah)}</span
                          ></span>
                          `)}
                  </p>`}
            </div>
            ${u?.state==="downloading"||u?.state==="missing"?r`<div class="sub">
                  ${b(this._lang,"downloading",{progress:u.progress??0,total:u.total??114})}
                </div>`:u?.state==="error"?r`<div class="sub warn">${b(this._lang,"translation_error")}</div>`:l}`}
        <div class="tools">
          <button class="link" @click=${()=>this._hidden=!this._hidden}>
            ${this._hidden?this._t("show_text"):this._t("hide_text")}
          </button>
          ${this._selected?this._playButtons(this._selected):l}
        </div>
        ${this._audioError?r`<div class="sub warn center">${this._t("audio_error")}</div>`:l}
        ${this._recorder(this._selected,o?"new":"review")}
        <div class="grades">
          ${o?r`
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
              `:["good","hesitant","forgotten"].map(_=>r`<button class="g ${_}" ?disabled=${this._busy} @click=${()=>this._grade(_)}>
                    ${this._t(_)}
                  </button>`)}
        </div>
      </div>
    `}_renderQuiz(){let e=this._status?.learner;return this._config?.quiz===!1||!e?l:r`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${"hifz"}
        .subentryId=${this._config?.learner}
        .fontSize=${Number(this._config?.font_size)||je}
        .itemName=${this._quizItemName}
        @quiz-open=${t=>this._quizOpen=t.detail}
      ></halaqa-quiz>
    </div>`}_renderFooter(){return r`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        <p>${this._passage?.attribution??""}</p>
        ${this._passage?.translation?.info?r`<p>
              ${b(this._lang,"translation_credit",{title:this._passage.translation.info.title,version:this._passage.translation.info.version??"?",source:this._passage.translation.info.source})}
              <a href=${this._passage.translation.info.source_url} target="_blank" rel="noreferrer"
                >${this._passage.translation.info.source}</a
              >
            </p>`:l}
        <p>${this._t("audio_credit")}</p>
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};w.styles=R`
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
      font-family: "${E(Ce)}", "Amiri Quran", "Amiri", serif;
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
      font-family: "${E(Ce)}", "Amiri Quran", "Amiri", serif;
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
  `,d([f({attribute:!1})],w.prototype,"hass",2),d([c()],w.prototype,"_config",2),d([c()],w.prototype,"_status",2),d([c()],w.prototype,"_passage",2),d([c()],w.prototype,"_selected",2),d([c()],w.prototype,"_hidden",2),d([c()],w.prototype,"_error",2),d([c()],w.prototype,"_busy",2),d([c()],w.prototype,"_quizOpen",2),d([c()],w.prototype,"_playing",2),d([c()],w.prototype,"_local",2),d([c()],w.prototype,"_audioError",2),d([c()],w.prototype,"_browse",2),d([c()],w.prototype,"_index",2),w=d([k("halaqa-hifz-card")],w);var F=class extends ${constructor(){super(...arguments);this._learners=[];this._quranTranslations=[];this._label=e=>{if(e.name==="translation")return b(this.hass?.language,"translation");if(e.name==="recording")return L(this.hass?.language,"rec_option");if(e.name==="quiz")return H(this.hass?.language,"quiz_option");let t=e.name==="hide_text"?"hide_text_default":e.name;return oe(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/hifz/status"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:Qt}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:b(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"media_player",selector:{entity:{domain:"media_player"}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"hide_text",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},{name:"quiz",selector:{boolean:{}}},I(e=>oe(this.hass?.language,`header_${e}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","media_player","font_size"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:r`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,recording:!0,quiz:!0,header:z(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};d([f({attribute:!1})],F.prototype,"hass",2),d([c()],F.prototype,"_config",2),d([c()],F.prototype,"_learners",2),d([c()],F.prototype,"_quranTranslations",2),F=d([k("halaqa-hifz-card-editor")],F);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-hifz-card")||window.customCards.push({type:"halaqa-hifz-card",name:"Halaqa Hifz",get description(){let n=document.querySelector("home-assistant")?.hass;return oe(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Ne={en:{description:"Learn An-Nawawi's 40 hadiths: Arabic, translation, explanation and reviews.",title:"An-Nawawi's 40 hadiths",number:"Hadith {n}",new:"New",review:"Review",overdue:"{days} d late",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite the hadith from memory:",explanation:"Explanation",benefits:"Benefits",words:"Meaning of words",memorized:"Learned",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hadiths are done",next_new:"Next hadith: {date}",next_review:"Next review: {date}",finished:"All {total} hadiths are in your reviews. M\u0101 sh\u0101' All\u0101h!",not_translated:"Not translated into your language on HadeethEnc yet: English text.",progress:"{count} / {total} hadiths",reviewed:"{count} recited today",browse:"Read a hadith",today:"Today's work",downloading:"Downloading the hadiths from HadeethEnc\u2026 {progress} / {total}",download_error:"The hadiths could not be downloaded. Halaqa will try again.",no_learner:"You do not follow the hadiths yet: add a \xAB Hadith \xBB device in the integration settings. You can still read them.",not_loaded:"Halaqa is not set up.",error:"Could not load the hadiths.",sources:"Sources",source_credit:"Texts, translations and explanations: {source}, unchanged. Downloaded on {date}.",learner:"Learner (default: the logged-in user)",language:"Translation (default: the learner's language)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"Apprendre les 40 hadiths de Nawawi : arabe, traduction, explication et r\xE9visions.",title:"Les 40 hadiths de Nawawi",number:"Hadith {n}",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez le hadith de m\xE9moire :",explanation:"Explication",benefits:"Enseignements",words:"Sens des mots",memorized:"Appris",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Les hadiths du jour sont termin\xE9s",next_new:"Prochain hadith : {date}",next_review:"Prochaine r\xE9vision : {date}",finished:"Les {total} hadiths sont dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",not_translated:"Pas encore traduit dans votre langue sur HadeethEnc : texte en anglais.",progress:"{count} / {total} hadiths",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",browse:"Lire un hadith",today:"Programme du jour",downloading:"T\xE9l\xE9chargement des hadiths depuis HadeethEnc\u2026 {progress} / {total}",download_error:"Les hadiths n'ont pas pu \xEAtre t\xE9l\xE9charg\xE9s. Halaqa r\xE9essaiera.",no_learner:"Vous ne suivez pas encore les hadiths : ajoutez un \xE9quipement \xAB Hadith \xBB dans les r\xE9glages de l'int\xE9gration. Vous pouvez quand m\xEAme les lire.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger les hadiths.",sources:"Sources",source_credit:"Textes, traductions et explications : {source}, sans modification. T\xE9l\xE9charg\xE9s le {date}.",learner:"\xC9l\xE8ve (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue de l'\xE9l\xE8ve)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Menghafal 40 hadits Nawawi: teks Arab, terjemahan, penjelasan dan murajaah.",title:"40 Hadits Nawawi",number:"Hadits {n}",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Hafalkan hadits ini tanpa melihat:",explanation:"Penjelasan",benefits:"Faedah",words:"Arti kata",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hadits hari ini selesai",next_new:"Hadits berikutnya: {date}",next_review:"Murajaah berikutnya: {date}",finished:"Ke-{total} hadits sudah masuk murajaah. Masya Allah!",not_translated:"Belum diterjemahkan ke bahasa Anda di HadeethEnc: teks bahasa Inggris.",progress:"{count} / {total} hadits",reviewed:"{count} disetorkan hari ini",browse:"Baca hadits",today:"Program hari ini",downloading:"Mengunduh hadits dari HadeethEnc\u2026 {progress} / {total}",download_error:"Hadits gagal diunduh. Halaqa akan mencoba lagi.",no_learner:"Anda belum mengikuti hadits: tambahkan perangkat \xAB Hadits \xBB di pengaturan integrasi. Anda tetap bisa membacanya.",not_loaded:"Halaqa belum diatur.",error:"Hadits gagal dimuat.",sources:"Sumber",source_credit:"Teks, terjemahan dan penjelasan: {source}, tanpa perubahan. Diunduh pada {date}.",learner:"Santri (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (hafalan tanpa melihat)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Hanya Arab",display_translation:"Hanya terjemahan",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Arab saja"},ar:{description:"\u062D\u0641\u0638 \u0627\u0644\u0623\u0631\u0628\u0639\u064A\u0646 \u0627\u0644\u0646\u0648\u0648\u064A\u0629: \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u0644\u0634\u0631\u062D \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",title:"\u0627\u0644\u0623\u0631\u0628\u0639\u0648\u0646 \u0627\u0644\u0646\u0648\u0648\u064A\u0629",number:"\u0627\u0644\u062D\u062F\u064A\u062B {n}",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0650\u0651\u0639 \u0627\u0644\u062D\u062F\u064A\u062B \u0645\u0646 \u062D\u0641\u0638\u0643:",explanation:"\u0627\u0644\u0634\u0631\u062D",benefits:"\u0645\u0646 \u0641\u0648\u0627\u0626\u062F \u0627\u0644\u062D\u062F\u064A\u062B",words:"\u0645\u0639\u0627\u0646\u064A \u0627\u0644\u0643\u0644\u0645\u0627\u062A",memorized:"\u062D\u064F\u0641\u0650\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u062D\u0627\u062F\u064A\u062B \u0627\u0644\u064A\u0648\u0645 \u0645\u0646\u062C\u0632\u0629",next_new:"\u0627\u0644\u062D\u062F\u064A\u062B \u0627\u0644\u0642\u0627\u062F\u0645: {date}",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629: {date}",finished:"\u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0643\u0644\u0647\u0627 ({total}) \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",not_translated:"\u0644\u0645 \u064A\u064F\u062A\u0631\u062C\u0645 \u0625\u0644\u0649 \u0644\u063A\u062A\u0643 \u0641\u064A HadeethEnc \u0628\u0639\u062F: \u0627\u0644\u0646\u0635 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629.",progress:"{count} / {total} \u062D\u062F\u064A\u062B\u064B\u0627",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",browse:"\u0642\u0631\u0627\u0621\u0629 \u062D\u062F\u064A\u062B",today:"\u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u064A\u0648\u0645",downloading:"\u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0645\u0646 HadeethEnc\u2026 {progress} / {total}",download_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B. \u0633\u062A\u0639\u064A\u062F \u062D\u0644\u0642\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u062F\u064A\u062B \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644. \u064A\u0645\u0643\u0646\u0643 \u0642\u0631\u0627\u0621\u062A\u0647\u0627 \u0645\u0639 \u0630\u0644\u0643.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_credit:"\u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0627\u062A \u0648\u0627\u0644\u0634\u0631\u0648\u062D: {source}\u060C \u062F\u0648\u0646 \u062A\u0639\u062F\u064A\u0644. \u0646\u064F\u0632\u0651\u0644\u062A \u0641\u064A {date}.",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function Jt(n){let s=(n||"en").split("-")[0];return s in Ne?s:"en"}function Q(n,s,e={}){let t=Ne[Jt(n)][s]??Ne.en[s];for(let[a,i]of Object.entries(e))t=t.replace(`{${a}}`,String(i));return t}var _t="Halaqa Amiri Quran",ct=24,Me=["fr","en","id","ar"],Ie=["both","arabic","translation"];function Yt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${_t}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var S=class extends ${constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._quizOpen=!1;this._request=0;this._itemName=e=>{let t=Number(e.split(":").pop());if(!t)return;let a=this._title(t);return`${this._t("number",{n:t})}${a?` \xB7 ${a}`:""}`}}static getConfigElement(){return document.createElement("halaqa-hadith-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!Me.includes(e.language))throw new Error(`language must be one of ${Me.join(", ")}`);if(M(e),e.display&&!Ie.includes(e.display))throw new Error(`display must be one of ${Ie.join(", ")}`);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Yt()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return Q(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hadith/status"};this._config.learner&&(t.subentry_id=this._config.learner),this._config.language&&(t.language=this._config.language);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let i=a.learner?.due_entity_id;this._stamp=i?this.hass.states[i]?.last_updated:void 0;let o=this._items();if(this._selected===void 0||!this._text){let h=a.learner?.learned??[];await this._select(o[0]?.number??h[h.length-1]??1)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.number===e)}_isToday(e){return this._items().some(t=>t.number===e)}async _select(e){this._selected=e,this._text=void 0,this._hidden=this._isToday(e)&&!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadText()}async _loadText(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hadith/text",number:e},a=this._config?.language;a&&(t.language=a);let i=this._status?.collection.id;i&&(t.collection=i);let o=this._config?.learner??this._status?.learner?.subentry_id;o&&(t.subentry_id=o);try{let h=await this.hass.callWS(t);if(this._selected!==e)return;this._text=h,(h.state==="downloading"||h.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadText().then(()=>{this._text?.state==="ready"&&this._load()})},3e3))}catch{this._error="error"}}async _grade(e){let t=this._selected,a=this._items().find(o=>o.number===t);if(!this.hass||!a)return;let i={type:"halaqa/hadith/review",key:a.key,grade:e};this._config?.learner&&(i.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(i),this._selected=void 0,this._text=void 0,await this._load()}finally{this._busy=!1}}_title(e){return this._status?.titles[String(e)]??""}_date(e){return new Date(e.length===10?e+"T00:00:00":e).toLocaleDateString(this._lang,{weekday:e.length===10?"long":void 0,day:"numeric",month:"long",year:e.length===10?void 0:"numeric"})}render(){if(!this._config||!this.hass)return l;if(this._error)return r`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return r`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=z(this._config),i=e.language==="ar"||(this._config.display??"both")==="arabic";return r`
      <ha-card>
        ${a==="none"&&t?l:r`<div class="header">
          ${a==="full"||a==="title"?r`<div class="title" lang=${i?"ar":l} dir=${i?"rtl":l}>
                ${i?e.collection.title_ar:e.collection.name||this._t("title")}${t&&a==="full"?r` · ${t.name}`:l}
              </div>`:l}
          ${t?r`<div class="sub">
                ${this._t("progress",{count:t.learned.length,total:t.total})}
                ${t.reviewed_today?r` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
              </div>`:r`<div class="sub">${this._t("no_learner")}</div>`}
        </div>`}
        ${this._quizOpen?l:r`${t?t.done_today?this._renderDone(t):this._renderToday(t):l}
            ${this._renderBrowse()} ${this._renderHadith()} ${this._renderRecorder()}`}
        ${this._renderQuiz()} ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){return r`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.finished?r`<div>${this._t("finished",{total:e.total})}</div>`:l}
      ${e.next_new&&!e.finished?r`<div class="sub">${this._t("next_new",{date:this._date(e.next_new)})}</div>`:l}
      ${e.next_review?r`<div class="sub">
            ${this._t("next_review",{date:this._date(e.next_review)})}
          </div>`:l}
    </div>`}_renderToday(e){return r`
      <ul class="list">
        ${this._items().map(t=>{let a=e.new.some(i=>i.number===t.number);return r`<li>
            <button
              class="item ${t.number===this._selected?"selected":""}"
              @click=${()=>this._select(t.number)}
            >
              <span class="badge ${a?"new":""}"
                >${a?this._t("new"):this._t("review")}</span
              >
              <span class="name">${this._t("number",{n:t.number})}</span>
              <span class="range">${this._title(t.number)}</span>
              ${!a&&t.overdue_days?r`<span class="late">${this._t("overdue",{days:t.overdue_days})}</span>`:l}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(){let e=this._status?.collection,t=e?.numbers??Array.from({length:e?.count??42},(i,o)=>o+1),a=new Set(this._status?.learner?.learned??[]);return r`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          .value=${String(this._selected??"")}
          @change=${i=>this._select(Number(i.target.value))}
        >
          ${t.map(i=>r`<option value=${i} ?selected=${i===this._selected}>
                ${a.has(i)?"\u2713 ":""}${i}. ${this._title(i)}
              </option>`)}
        </select>
      </label>
    </div>`}_renderHadith(){let e=this._text;if(!this._selected)return l;if(!e)return r`<div class="message">…</div>`;if(!e.hadith)return r`<div class="message sub ${e.state==="error"?"warn":""}">
        ${e.state==="error"?this._t("download_error"):this._t("downloading",{progress:e.progress??0,total:e.total??42})}
      </div>`;let t=e.hadith,a=e.arabic_only,i=a?"ar":e.text_language??e.language,o=a?"rtl":"ltr",h=!a&&!!e.text_language&&e.text_language!==e.language,u=Number(this._config?.font_size)||ct,p=this._isToday(this._selected),m=this._isNew(this._selected),_=a?t.explanation_ar:t.explanation,g=(a?t.hints_ar:t.hints)??[],y=this._config?.display??"both",T=a||y!=="translation",ge=!a&&y!=="arabic",Oe=T?(t.words_meanings_ar??[]).filter(P=>P&&(P.word||P.meaning)):[];return r`
      <div class="hadith" style="--halaqa-font-size:${u}px">
        <div class="name">
          ${this._t("number",{n:e.number})}${e.ref?r` <span class="sub">(${e.ref})</span>`:l}${this._title(e.number)&&!(a&&this._hidden)?r` · <span class="htitle" lang=${i} dir="auto">${this._title(e.number)}</span>`:l}
        </div>
        ${h&&!this._hidden?r`<div class="sub">${this._t("not_translated")}</div>`:l}
        ${this._hidden?r`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="htitle" lang=${i} dir=${o}>${a?this._title(e.number):t.title}</p>
            </div>`:r`
              ${T?r`<p class="ar" lang="ar" dir="rtl">${t.hadeeth_ar}</p>`:l}
              ${ge?r`<p class="tr" lang=${i} dir="ltr">${t.hadeeth}</p>
                    <p class="meta" lang=${i} dir="ltr">
                      ${t.attribution}${t.grade?r` · ${t.grade}`:l}
                    </p>`:r`<p class="meta" lang="ar" dir="rtl">
                    ${t.attribution_ar}${t.grade_ar?r` · ${t.grade_ar}`:l}
                  </p>`}
              ${_||g.length?r`<details class="explain" lang=${i} dir=${o}>
                    <summary>${this._t("explanation")}</summary>
                    ${_?r`<p class="pre">${_}</p>`:l}
                    ${g.length?r`<div class="sub">${this._t("benefits")}</div>
                          <ul>
                            ${g.map(P=>r`<li class="pre">${P}</li>`)}
                          </ul>`:l}
                  </details>`:l}
              ${Oe.length?r`<details class="explain" lang="ar" dir="rtl">
                    <summary>${this._t("words")}</summary>
                    <dl>
                      ${Oe.map(P=>r`<dt>${P.word??""}</dt>
                          <dd>${P.meaning??""}</dd>`)}
                    </dl>
                  </details>`:l}
            `}
        ${p?r`<div class="tools">
                <button class="link" @click=${()=>this._hidden=!this._hidden}>
                  ${this._hidden?this._t("show_text"):this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${m?r`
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
                    `:["good","hesitant","forgotten"].map(P=>r`<button
                          class="g ${P}"
                          ?disabled=${this._busy}
                          @click=${()=>this._grade(P)}
                        >
                          ${this._t(P)}
                        </button>`)}
              </div>`:l}
      </div>
    `}_renderRecorder(){let e=this._status?.learner;if(this._config?.recording===!1||!e)return l;let t=this._text,a=this._selected&&t?.hadith?t.key:void 0,i=!a||!this._isToday(this._selected)?"free":this._isNew(this._selected)?"new":"review";return r`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"hadith"}
        .subentryId=${this._config?.learner}
        .passageKey=${a}
        .kind=${i}
        .learnerName=${e.name}
        .itemName=${this._itemName}
      ></halaqa-recorder>
    </div>`}_renderQuiz(){let e=this._status?.learner;return this._config?.quiz===!1||!e?l:r`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${"hadith"}
        .subentryId=${this._config?.learner}
        .language=${this._config?.display==="arabic"?"ar":this._config?.language}
        .fontSize=${Number(this._config?.font_size)||ct}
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
    `}};S.styles=R`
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
      font-family: "${E(_t)}", "Amiri Quran", "Amiri", serif;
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
  `,d([f({attribute:!1})],S.prototype,"hass",2),d([c()],S.prototype,"_config",2),d([c()],S.prototype,"_status",2),d([c()],S.prototype,"_text",2),d([c()],S.prototype,"_selected",2),d([c()],S.prototype,"_hidden",2),d([c()],S.prototype,"_error",2),d([c()],S.prototype,"_busy",2),d([c()],S.prototype,"_quizOpen",2),S=d([k("halaqa-hadith-card")],S);var G=class extends ${constructor(){super(...arguments);this._learners=[];this._label=e=>{if(e.name==="recording")return L(this.hass?.language,"rec_option");if(e.name==="quiz")return H(this.hass?.language,"quiz_option");let t=e.name==="hide_text"?"hide_text_default":e.name;return Q(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/hadith/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language;return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.collection_name?`${t.name} \xB7 ${t.collection_name}`:t.name}))}}},{name:"language",selector:{select:{mode:"dropdown",options:Me.map(t=>({value:t,label:Q(e,`lang_${t}`)}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"display",selector:{select:{mode:"dropdown",options:Ie.map(t=>({value:t,label:Q(e,`display_${t}`)}))}}},{name:"hide_text",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},{name:"quiz",selector:{boolean:{}}},I(t=>Q(e,`header_${t}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:r`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,display:"both",recording:!0,quiz:!0,header:z(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};d([f({attribute:!1})],G.prototype,"hass",2),d([c()],G.prototype,"_config",2),d([c()],G.prototype,"_learners",2),G=d([k("halaqa-hadith-card-editor")],G);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-hadith-card")||window.customCards.push({type:"halaqa-hadith-card",name:"Halaqa Hadith",get description(){let n=document.querySelector("home-assistant")?.hass;return Q(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var He={en:{description:"Study a Shafi'i fiqh matn section by section: Arabic, translation and reviews.",title:"Fiqh",new:"New",review:"Review",overdue:"{days} d late",show_text:"Show the text",hide_text:"Hide the text",cue:"Recall this section from memory:",memorized:"Studied",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's fiqh is done",next_new:"Next section: {date}",next_review:"Next review: {date}",finished:"The whole plan is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} sections",reviewed:"{count} revised today",browse:"Read a section",no_learner:"You do not follow a fiqh book yet: add a \xAB Fiqh \xBB device in the integration settings.",no_book:"The fiqh book of this learner could not be read.",not_loaded:"Halaqa is not set up.",error:"Could not load the fiqh book.",draft_ar:"Arabic text to check against the institute's copy.",draft_tr:"Draft translation, not yet checked by a teacher.",reviewed_tr:"Translation reviewed, not yet validated by a teacher.",tag_historique:"Historical passage (slavery)",tag_sensible:"To study with a teacher",quran:"Quran {ref}",notes_ar:"Corrections made to the Arabic text",list:"To remember",sources:"Sources",source_ar:"Arabic text: {source} ({license}).",source_tr:"Translation: {by}, {date}.",custom_book:"Book of the institute, added in the configuration.",learner:"Learner (default: the logged-in user)",language:"Translation (default: the learner's language)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recall from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"\xC9tudier un matn de fiqh chafiite fasl par fasl : arabe, traduction et r\xE9visions.",title:"Fiqh",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"Rappelez-vous ce fasl de m\xE9moire :",memorized:"\xC9tudi\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Le fiqh du jour est termin\xE9",next_new:"Prochain fasl : {date}",next_review:"Prochaine r\xE9vision : {date}",finished:"Tout le programme est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{count} / {total} fasl",reviewed:"{count} r\xE9vis\xE9(s) aujourd'hui",browse:"Lire un fasl",no_learner:"Vous ne suivez pas encore de livre de fiqh : ajoutez un \xE9quipement \xAB Fiqh \xBB dans les r\xE9glages de l'int\xE9gration.",no_book:"Le livre de fiqh de cet apprenant n'a pas pu \xEAtre lu.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le livre de fiqh.",draft_ar:"Texte arabe \xE0 v\xE9rifier sur la copie de l'institut.",draft_tr:"Traduction en brouillon, pas encore relue par un enseignant.",reviewed_tr:"Traduction relue, pas encore valid\xE9e par un enseignant.",tag_historique:"Passage historique (esclavage)",tag_sensible:"\xC0 \xE9tudier avec un enseignant",quran:"Coran {ref}",notes_ar:"Corrections apport\xE9es au texte arabe",list:"\xC0 retenir",sources:"Sources",source_ar:"Texte arabe : {source} ({license}).",source_tr:"Traduction : {by}, {date}.",custom_book:"Livret de l'institut, ajout\xE9 dans la configuration.",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Mempelajari matan fikih Syafi'i pasal demi pasal: teks Arab, terjemahan, dan pengulangan.",title:"Fikih",new:"Baru",review:"Ulangan",overdue:"terlambat {days} hari",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Ingat kembali pasal ini dari hafalan:",memorized:"Sudah dipelajari",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Fikih hari ini selesai",next_new:"Pasal berikutnya: {date}",next_review:"Pengulangan berikutnya: {date}",finished:"Seluruh rencana sudah masuk pengulangan. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} pasal",reviewed:"{count} diulang hari ini",browse:"Baca sebuah pasal",no_learner:"Anda belum mengikuti kitab fikih: tambahkan perangkat \xAB Fiqh \xBB di pengaturan integrasi.",no_book:"Kitab fikih pelajar ini tidak dapat dibaca.",not_loaded:"Halaqa belum dikonfigurasi.",error:"Kitab fikih tidak dapat dimuat.",draft_ar:"Teks Arab perlu dicocokkan dengan naskah lembaga.",draft_tr:"Terjemahan masih draf, belum diperiksa oleh guru.",reviewed_tr:"Terjemahan sudah dibaca ulang, belum disahkan oleh guru.",tag_historique:"Bagian sejarah (perbudakan)",tag_sensible:"Dipelajari bersama guru",quran:"Al-Qur'an {ref}",notes_ar:"Koreksi pada teks Arab",list:"Untuk diingat",sources:"Sumber",source_ar:"Teks Arab: {source} ({license}).",source_tr:"Terjemahan: {by}, {date}.",custom_book:"Kitab lembaga, ditambahkan di konfigurasi.",learner:"Pelajar (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa pelajar)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks pengulangan (dari hafalan)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Hanya Arab",display_translation:"Hanya terjemahan",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Hanya bahasa Arab"},ar:{description:"\u062F\u0631\u0627\u0633\u0629 \u0645\u062A\u0646 \u0641\u064A \u0627\u0644\u0641\u0642\u0647 \u0627\u0644\u0634\u0627\u0641\u0639\u064A \u0641\u0635\u0644\u064B\u0627 \u0641\u0635\u0644\u064B\u0627: \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",title:"\u0627\u0644\u0641\u0642\u0647",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0627\u0633\u062A\u062D\u0636\u0631 \u0647\u0630\u0627 \u0627\u0644\u0641\u0635\u0644 \u0645\u0646 \u062D\u0641\u0638\u0643:",memorized:"\u062F\u064F\u0631\u0633",good:"\u0645\u062D\u0641\u0648\u0638 \u062C\u064A\u062F\u064B\u0627",hesitant:"\u0645\u062A\u0631\u062F\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0627\u0646\u062A\u0647\u0649 \u0641\u0642\u0647 \u0627\u0644\u064A\u0648\u0645",next_new:"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062A\u0627\u0644\u064A: {date}",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",finished:"\u0627\u0644\u062E\u0637\u0629 \u0643\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{count} / {total} \u0641\u0635\u0644\u064B\u0627",reviewed:"{count} \u0631\u064F\u0648\u062C\u0639 \u0627\u0644\u064A\u0648\u0645",browse:"\u0642\u0631\u0627\u0621\u0629 \u0641\u0635\u0644",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0643\u062A\u0627\u0628 \u0641\u0642\u0647 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u0641\u0642\u0647 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",no_book:"\u062A\u0639\u0630\u0651\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0643\u062A\u0627\u0628 \u0627\u0644\u0641\u0642\u0647 \u0644\u0647\u0630\u0627 \u0627\u0644\u0637\u0627\u0644\u0628.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0643\u062A\u0627\u0628 \u0627\u0644\u0641\u0642\u0647.",draft_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0642\u0627\u0628\u0644\u0629 \u0628\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0647\u062F.",draft_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0645\u0633\u0648\u062F\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647\u0627 \u0645\u062F\u0631\u0651\u0633 \u0628\u0639\u062F.",reviewed_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0631\u064F\u0648\u062C\u0639\u062A \u0648\u0644\u0645 \u064A\u0639\u062A\u0645\u062F\u0647\u0627 \u0645\u062F\u0631\u0651\u0633 \u0628\u0639\u062F.",tag_historique:"\u0645\u0642\u0637\u0639 \u062A\u0627\u0631\u064A\u062E\u064A (\u0627\u0644\u0631\u0642)",tag_sensible:"\u064A\u064F\u062F\u0631\u0633 \u0645\u0639 \u0645\u062F\u0631\u0651\u0633",quran:"\u0627\u0644\u0642\u0631\u0622\u0646 {ref}",notes_ar:"\u062A\u0635\u062D\u064A\u062D\u0627\u062A \u0641\u064A \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A",list:"\u0644\u0644\u062D\u0641\u0638",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A: {source} ({license}).",source_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {by}\u060C {date}.",custom_book:"\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u0639\u0647\u062F\u060C \u0623\u064F\u0636\u064A\u0641 \u0641\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u0627\u0633\u062A\u062D\u0636\u0627\u0631 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function Zt(n){let s=(n||"en").split("-")[0];return s in He?s:"en"}function U(n,s,e={}){let t=He[Zt(n)][s]??He.en[s];for(let[a,i]of Object.entries(e))t=t.replace(`{${a}}`,String(i));return t}var mt="Halaqa Amiri Quran",pt=22,Fe=["fr","en","id","ar"],Ue=["both","arabic","translation"],gt=["validated","source"];function Xt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),s=document.createElement("style");s.id="halaqa-font",s.textContent=`@font-face{font-family:"${mt}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(s)}var A=class extends ${constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._quizOpen=!1;this._request=0;this._itemName=e=>{let t=e.startsWith("fiqh:")?e.slice(5):e,a=this._title(t);return a===t?void 0:a}}static getConfigElement(){return document.createElement("halaqa-fiqh-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!Fe.includes(e.language))throw new Error(`language must be one of ${Fe.join(", ")}`);if(M(e),e.display&&!Ue.includes(e.display))throw new Error(`display must be one of ${Ue.join(", ")}`);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Xt()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return U(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/fiqh/status"};this._config.learner&&(t.subentry_id=this._config.learner),this._config.language&&(t.language=this._config.language);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let i=a.learner?.due_entity_id;if(this._stamp=i?this.hass.states[i]?.last_updated:void 0,this._selected===void 0||!this._unit){let o=a.learner?.learned??[],h=a.book?.kitabs[0]?.units[0]?.id,u=this._items()[0]?.unit??o[o.length-1]??h;u&&await this._select(u)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due??[],...e.new??[]]:[]}_isNew(e){return!!this._status?.learner?.new?.some(t=>t.unit===e)}_isToday(e){return this._items().some(t=>t.unit===e)}async _select(e){if(this._selected=e,this._unit=void 0,this._hidden=this._isToday(e)&&!this._isNew(e)&&this._config?.hide_text!==!1,!e||!this.hass)return;let t={type:"halaqa/fiqh/unit",unit:e};this._config?.learner&&(t.subentry_id=this._config.learner),this._config?.language&&(t.language=this._config.language);try{let a=await this.hass.callWS(t);this._selected===e&&(this._unit=a)}catch{this._error="error"}}async _grade(e){let t=this._items().find(i=>i.unit===this._selected);if(!this.hass||!t)return;let a={type:"halaqa/fiqh/review",key:t.key,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,this._unit=void 0,await this._load()}finally{this._busy=!1}}_renderRecorder(){let e=this._status?.learner;if(this._config?.recording===!1||!e)return l;let t=this._unit,a=t&&this._selected===t.unit.id?t.unit.id:void 0,i=!a||!this._isToday(a)?"free":this._isNew(a)?"new":"review";return r`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"fiqh"}
        .subentryId=${this._config?.learner}
        .passageKey=${a?t.key:void 0}
        .kind=${i}
        .learnerName=${e.name}
        .itemName=${this._itemName}
      ></halaqa-recorder>
    </div>`}_title(e){for(let t of this._status?.book?.kitabs??[]){let a=t.units.find(i=>i.id===e);if(a)return a.title}return e}_date(e){return new Date(e+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"})}render(){if(!this._config||!this.hass)return l;if(this._error)return r`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return r`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=e.book,i=z(this._config),o=e.language==="ar"?"arabic":this._config.display??"both",h=o==="arabic"&&!!a?.title_ar;return r`
      <ha-card>
        ${i==="none"&&t?.book_available?l:r`<div class="header">
          ${i==="full"||i==="title"?r`<div class="title" lang=${h?"ar":l} dir=${h?"rtl":l}>
                  ${a?h?a.title_ar:a.title:this._t("title")}${t&&i==="full"?r` · ${t.name}`:l}
                </div>
                ${a?.title_ar&&o==="both"?r`<div class="sub" lang="ar" dir="rtl">${a.title_ar}</div>`:l}`:l}
          ${t?.book_available?r`<div class="sub">
                ${this._t("progress",{count:t.learned?.length??0,total:t.total??0})}
                ${t.reviewed_today?r` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
              </div>`:r`<div class="sub">${this._t(t?"no_book":"no_learner")}</div>`}
        </div>`}
        ${this._quizOpen?l:r`${t?.book_available?t.done_today?this._renderDone(t):this._renderToday():l}
            ${a?this._renderBrowse(a,t):l} ${this._renderUnit()}
            ${this._renderRecorder()}`}
        ${this._renderQuiz()} ${this._renderFooter()}
      </ha-card>
    `}_renderDone(e){return r`<div class="done">
      <div class="big">✓ ${this._t("done")}</div>
      ${e.finished?r`<div>${this._t("finished")}</div>`:l}
      ${e.next_new&&!e.finished?r`<div class="sub">${this._t("next_new",{date:this._date(e.next_new)})}</div>`:l}
      ${e.next_review?r`<div class="sub">
            ${this._t("next_review",{date:this._date(e.next_review)})}
          </div>`:l}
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
              ${!t&&e.overdue_days?r`<span class="late">${this._t("overdue",{days:e.overdue_days})}</span>`:l}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(e,t){let a=new Set(t?.learned??[]);return r`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          @change=${i=>this._select(i.target.value)}
        >
          ${e.kitabs.map(i=>r`<optgroup label=${i.title}>
                ${i.units.map(o=>r`<option value=${o.id} ?selected=${o.id===this._selected}>
                      ${a.has(o.id)?"\u2713 ":""}${o.title}
                    </option>`)}
              </optgroup>`)}
        </select>
      </label>
    </div>`}_renderWarnings(e,t=!0,a=!0){let i=[];return t&&!gt.includes(e.validation_ar)&&i.push("draft_ar"),a&&e.validation&&!gt.includes(e.validation)&&i.push(e.validation==="reviewed"?"reviewed_tr":"draft_tr"),!i.length&&!e.tags.length?l:r`<div class="warnings">
      ${i.map(o=>r`<div class="warn">⚠ ${this._t(o)}</div>`)}
      ${e.tags.length?r`<div class="tags">
            ${e.tags.map(o=>{let h=`tag_${o}`;return r`<span class="tag">${U(this._lang,h)||o}</span>`})}
          </div>`:l}
    </div>`}_renderUnit(){let e=this._unit;if(!this._selected)return l;if(!e)return r`<div class="message">…</div>`;let t=e.unit,a=e.language==="ar"||!t.text,i=a?"ar":e.language,o=Number(this._config?.font_size)||pt,h=this._isToday(t.id),u=this._isNew(t.id),p=this._config?.display??"both",m=a||p!=="translation",_=!a&&p!=="arabic";return r`
      <div class="unit" style="--halaqa-font-size:${o}px">
        <div class="kitab sub">${e.kitab.title??e.kitab.id}</div>
        <div class="name">
          ${!_&&t.title_ar?r`<span lang="ar" dir="rtl">${t.title_ar}</span>`:r`${t.title}${t.title_ar&&m&&!a?r` · <span lang="ar" dir="rtl">${t.title_ar}</span>`:l}`}
        </div>
        ${this._renderWarnings(t,m,_)}
        ${this._hidden?r`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="utitle" lang=${i} dir=${a?"rtl":"ltr"}>
                ${a?t.title_ar??t.title:t.title}
              </p>
            </div>`:r`
              ${m?r`<p class="ar" lang="ar" dir="rtl">${t.text_ar}</p>`:l}
              ${_?r`<p class="tr pre" lang=${i} dir="ltr">${t.text}</p>`:l}
              ${t.items.length&&(a||_)?r`<div class="items" lang=${i} dir=${a?"rtl":"ltr"}>
                    <div class="sub">${this._t("list")}</div>
                    <ol>
                      ${t.items.map(g=>r`<li>${g}</li>`)}
                    </ol>
                  </div>`:l}
              ${t.quran_refs.length?r`<div class="refs sub">
                    ${t.quran_refs.map(g=>this._t("quran",{ref:g})).join(" \xB7 ")}
                  </div>`:l}
              ${t.notes_ar.length&&m?r`<details class="notes">
                    <summary>${this._t("notes_ar")}</summary>
                    <ul lang="ar" dir="rtl">
                      ${t.notes_ar.map(g=>r`<li>${g}</li>`)}
                    </ul>
                  </details>`:l}
            `}
        ${h?r`<div class="tools">
                <button class="link" @click=${()=>this._hidden=!this._hidden}>
                  ${this._hidden?this._t("show_text"):this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${(u?["good","hesitant"]:["good","hesitant","forgotten"]).map(g=>r`<button
                      class="g ${g}"
                      ?disabled=${this._busy}
                      @click=${()=>this._grade(g)}
                    >
                      ${u&&g==="good"?this._t("memorized"):this._t(g)}
                    </button>`)}
              </div>`:l}
      </div>
    `}_renderQuiz(){let e=this._status?.learner;return this._config?.quiz===!1||!e?.book_available?l:r`<div class="quiz">
      <halaqa-quiz
        .hass=${this.hass}
        .module=${"fiqh"}
        .subentryId=${this._config?.learner}
        .language=${this._config?.display==="arabic"?"ar":this._config?.language}
        .fontSize=${Number(this._config?.font_size)||pt}
        .itemName=${this._itemName}
        @quiz-open=${t=>this._quizOpen=t.detail}
      ></halaqa-quiz>
    </div>`}_renderFooter(){let e=this._unit,t=this._status?.book,a=e?.provenance.text_ar,i=e?.provenance.translations;return r`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        ${t?.author?r`<p>${t.title} · ${t.author}</p>`:l}
        ${t?.custom?r`<p>${this._t("custom_book")}</p>`:l}
        ${a?.source?r`<p>
              ${this._t("source_ar",{source:a.source,license:a.license??"\u2014"})}
              ${a.url?r`<a href=${a.url} target="_blank" rel="noreferrer">${a.url}</a>`:l}
            </p>`:l}
        ${i?.by&&e?.language!=="ar"?r`<p>${this._t("source_tr",{by:i.by,date:i.date??"\u2014"})}</p>`:l}
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};A.styles=R`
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
      font-family: "${E(mt)}", "Amiri Quran", "Amiri", serif;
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
  `,d([f({attribute:!1})],A.prototype,"hass",2),d([c()],A.prototype,"_config",2),d([c()],A.prototype,"_status",2),d([c()],A.prototype,"_unit",2),d([c()],A.prototype,"_selected",2),d([c()],A.prototype,"_hidden",2),d([c()],A.prototype,"_error",2),d([c()],A.prototype,"_busy",2),d([c()],A.prototype,"_quizOpen",2),A=d([k("halaqa-fiqh-card")],A);var V=class extends ${constructor(){super(...arguments);this._learners=[];this._label=e=>{if(e.name==="recording")return L(this.hass?.language,"rec_option");if(e.name==="quiz")return H(this.hass?.language,"quiz_option");let t=e.name==="hide_text"?"hide_text_default":e.name;return U(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/fiqh/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language;return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.name}))}}},{name:"language",selector:{select:{mode:"dropdown",options:Fe.map(t=>({value:t,label:U(e,`lang_${t}`)}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"display",selector:{select:{mode:"dropdown",options:Ue.map(t=>({value:t,label:U(e,`display_${t}`)}))}}},{name:"hide_text",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},{name:"quiz",selector:{boolean:{}}},I(t=>U(e,`header_${t}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:r`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,display:"both",recording:!0,quiz:!0,header:z(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};d([f({attribute:!1})],V.prototype,"hass",2),d([c()],V.prototype,"_config",2),d([c()],V.prototype,"_learners",2),V=d([k("halaqa-fiqh-card-editor")],V);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-fiqh-card")||window.customCards.push({type:"halaqa-fiqh-card",name:"Halaqa Fiqh",get description(){let n=document.querySelector("home-assistant")?.hass;return U(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});
