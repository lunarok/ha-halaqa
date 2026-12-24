var vt=Object.defineProperty;var yt=Object.getOwnPropertyDescriptor;var c=(n,r,e,t)=>{for(var a=t>1?void 0:t?yt(r,e):r,s=n.length-1,o;s>=0;s--)(o=n[s])&&(a=(t?o(r,e,a):o(a))||a);return t&&a&&vt(r,e,a),a};var he=globalThis,ue=he.ShadowRoot&&(he.ShadyCSS===void 0||he.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,be=Symbol(),Ke=new WeakMap,ee=class{constructor(r,e,t){if(this._$cssResult$=!0,t!==be)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=e}get styleSheet(){let r=this.o,e=this.t;if(ue&&r===void 0){let t=e!==void 0&&e.length===1;t&&(r=Ke.get(e)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),t&&Ke.set(e,r))}return r}toString(){return this.cssText}},E=n=>new ee(typeof n=="string"?n:n+"",void 0,be),S=(n,...r)=>{let e=n.length===1?n[0]:r.reduce((t,a,s)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+n[s+1],n[0]);return new ee(e,n,be)},Be=(n,r)=>{if(ue)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of r){let t=document.createElement("style"),a=he.litNonce;a!==void 0&&t.setAttribute("nonce",a),t.textContent=e.cssText,n.appendChild(t)}},ve=ue?n=>n:n=>n instanceof CSSStyleSheet?(r=>{let e="";for(let t of r.cssRules)e+=t.cssText;return E(e)})(n):n;var{is:$t,defineProperty:wt,getOwnPropertyDescriptor:xt,getOwnPropertyNames:kt,getOwnPropertySymbols:St,getPrototypeOf:At}=Object,pe=globalThis,We=pe.trustedTypes,Tt=We?We.emptyScript:"",zt=pe.reactiveElementPolyfillSupport,te=(n,r)=>n,ae={toAttribute(n,r){switch(r){case Boolean:n=n?Tt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,r){let e=n;switch(r){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},ge=(n,r)=>!$t(n,r),Ge={attribute:!0,type:String,converter:ae,reflect:!1,useDefault:!1,hasChanged:ge};Symbol.metadata??=Symbol("metadata"),pe.litPropertyMetadata??=new WeakMap;var q=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,e=Ge){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(r,e),!e.noAccessor){let t=Symbol(),a=this.getPropertyDescriptor(r,t,e);a!==void 0&&wt(this.prototype,r,a)}}static getPropertyDescriptor(r,e,t){let{get:a,set:s}=xt(this.prototype,r)??{get(){return this[e]},set(o){this[e]=o}};return{get:a,set(o){let d=a?.call(this);s?.call(this,o),this.requestUpdate(r,d,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??Ge}static _$Ei(){if(this.hasOwnProperty(te("elementProperties")))return;let r=At(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(te("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(te("properties"))){let e=this.properties,t=[...kt(e),...St(e)];for(let a of t)this.createProperty(a,e[a])}let r=this[Symbol.metadata];if(r!==null){let e=litPropertyMetadata.get(r);if(e!==void 0)for(let[t,a]of e)this.elementProperties.set(t,a)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let a=this._$Eu(e,t);a!==void 0&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let e=[];if(Array.isArray(r)){let t=new Set(r.flat(1/0).reverse());for(let a of t)e.unshift(ve(a))}else r!==void 0&&e.push(ve(r));return e}static _$Eu(r,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(r.set(t,this[t]),delete this[t]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Be(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,e,t){this._$AK(r,t)}_$ET(r,e){let t=this.constructor.elementProperties.get(r),a=this.constructor._$Eu(r,t);if(a!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:ae).toAttribute(e,t.type);this._$Em=r,s==null?this.removeAttribute(a):this.setAttribute(a,s),this._$Em=null}}_$AK(r,e){let t=this.constructor,a=t._$Eh.get(r);if(a!==void 0&&this._$Em!==a){let s=t.getPropertyOptions(a),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:ae;this._$Em=a;let d=o.fromAttribute(e,s.type);this[a]=d??this._$Ej?.get(a)??d,this._$Em=null}}requestUpdate(r,e,t,a=!1,s){if(r!==void 0){let o=this.constructor;if(a===!1&&(s=this[r]),t??=o.getPropertyOptions(r),!((t.hasChanged??ge)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(r)&&!this.hasAttribute(o._$Eu(r,t))))return;this.C(r,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,e,{useDefault:t,reflect:a,wrapped:s},o){t&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,o??e??this[r]),s!==!0||o!==void 0)||(this._$AL.has(r)||(this.hasUpdated||t||(e=void 0),this._$AL.set(r,e)),a===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,s]of this._$Ep)this[a]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[a,s]of t){let{wrapped:o}=s,d=this[a];o!==!0||this._$AL.has(a)||d===void 0||this.C(a,void 0,s,d)}}let r=!1,e=this._$AL;try{r=this.shouldUpdate(e),r?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw r=!1,this._$EM(),t}r&&this._$AE(e)}willUpdate(r){}_$AE(r){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(r){}firstUpdated(r){}};q.elementStyles=[],q.shadowRootOptions={mode:"open"},q[te("elementProperties")]=new Map,q[te("finalized")]=new Map,zt?.({ReactiveElement:q}),(pe.reactiveElementVersions??=[]).push("2.1.2");var Ae=globalThis,Ve=n=>n,_e=Ae.trustedTypes,Qe=_e?_e.createPolicy("lit-html",{createHTML:n=>n}):void 0,tt="$lit$",I=`lit$${Math.random().toFixed(9).slice(2)}$`,at="?"+I,Et=`<${at}>`,B=document,se=()=>B.createComment(""),ie=n=>n===null||typeof n!="object"&&typeof n!="function",Te=Array.isArray,Rt=n=>Te(n)||typeof n?.[Symbol.iterator]=="function",ye=`[ 	
\f\r]`,re=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Je=/-->/g,Ye=/>/g,D=RegExp(`>|${ye}(?:([^\\s"'>=/]+)(${ye}*=${ye}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ze=/'/g,Xe=/"/g,rt=/^(?:script|style|textarea|title)$/i,ze=n=>(r,...e)=>({_$litType$:n,strings:r,values:e}),i=ze(1),oa=ze(2),la=ze(3),W=Symbol.for("lit-noChange"),l=Symbol.for("lit-nothing"),et=new WeakMap,K=B.createTreeWalker(B,129);function st(n,r){if(!Te(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qe!==void 0?Qe.createHTML(r):r}var Pt=(n,r)=>{let e=n.length-1,t=[],a,s=r===2?"<svg>":r===3?"<math>":"",o=re;for(let d=0;d<e;d++){let h=n[d],g,m,p=-1,_=0;for(;_<h.length&&(o.lastIndex=_,m=o.exec(h),m!==null);)_=o.lastIndex,o===re?m[1]==="!--"?o=Je:m[1]!==void 0?o=Ye:m[2]!==void 0?(rt.test(m[2])&&(a=RegExp("</"+m[2],"g")),o=D):m[3]!==void 0&&(o=D):o===D?m[0]===">"?(o=a??re,p=-1):m[1]===void 0?p=-2:(p=o.lastIndex-m[2].length,g=m[1],o=m[3]===void 0?D:m[3]==='"'?Xe:Ze):o===Xe||o===Ze?o=D:o===Je||o===Ye?o=re:(o=D,a=void 0);let $=o===D&&n[d+1].startsWith("/>")?" ":"";s+=o===re?h+Et:p>=0?(t.push(g),h.slice(0,p)+tt+h.slice(p)+I+$):h+I+(p===-2?d:$)}return[st(n,s+(n[e]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),t]},ne=class n{constructor({strings:r,_$litType$:e},t){let a;this.parts=[];let s=0,o=0,d=r.length-1,h=this.parts,[g,m]=Pt(r,e);if(this.el=n.createElement(g,t),K.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(a=K.nextNode())!==null&&h.length<d;){if(a.nodeType===1){if(a.hasAttributes())for(let p of a.getAttributeNames())if(p.endsWith(tt)){let _=m[o++],$=a.getAttribute(p).split(I),A=/([.?@])?(.*)/.exec(_);h.push({type:1,index:s,name:A[2],strings:$,ctor:A[1]==="."?we:A[1]==="?"?xe:A[1]==="@"?ke:Z}),a.removeAttribute(p)}else p.startsWith(I)&&(h.push({type:6,index:s}),a.removeAttribute(p));if(rt.test(a.tagName)){let p=a.textContent.split(I),_=p.length-1;if(_>0){a.textContent=_e?_e.emptyScript:"";for(let $=0;$<_;$++)a.append(p[$],se()),K.nextNode(),h.push({type:2,index:++s});a.append(p[_],se())}}}else if(a.nodeType===8)if(a.data===at)h.push({type:2,index:s});else{let p=-1;for(;(p=a.data.indexOf(I,p+1))!==-1;)h.push({type:7,index:s}),p+=I.length-1}s++}}static createElement(r,e){let t=B.createElement("template");return t.innerHTML=r,t}};function Y(n,r,e=n,t){if(r===W)return r;let a=t!==void 0?e._$Co?.[t]:e._$Cl,s=ie(r)?void 0:r._$litDirective$;return a?.constructor!==s&&(a?._$AO?.(!1),s===void 0?a=void 0:(a=new s(n),a._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=a:e._$Cl=a),a!==void 0&&(r=Y(n,a._$AS(n,r.values),a,t)),r}var $e=class{constructor(r,e){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:e},parts:t}=this._$AD,a=(r?.creationScope??B).importNode(e,!0);K.currentNode=a;let s=K.nextNode(),o=0,d=0,h=t[0];for(;h!==void 0;){if(o===h.index){let g;h.type===2?g=new oe(s,s.nextSibling,this,r):h.type===1?g=new h.ctor(s,h.name,h.strings,this,r):h.type===6&&(g=new Se(s,this,r)),this._$AV.push(g),h=t[++d]}o!==h?.index&&(s=K.nextNode(),o++)}return K.currentNode=B,a}p(r){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(r,t,e),e+=t.strings.length-2):t._$AI(r[e])),e++}},oe=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,e,t,a){this.type=2,this._$AH=l,this._$AN=void 0,this._$AA=r,this._$AB=e,this._$AM=t,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,e=this._$AM;return e!==void 0&&r?.nodeType===11&&(r=e.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,e=this){r=Y(this,r,e),ie(r)?r===l||r==null||r===""?(this._$AH!==l&&this._$AR(),this._$AH=l):r!==this._$AH&&r!==W&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):Rt(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==l&&ie(this._$AH)?this._$AA.nextSibling.data=r:this.T(B.createTextNode(r)),this._$AH=r}$(r){let{values:e,_$litType$:t}=r,a=typeof t=="number"?this._$AC(r):(t.el===void 0&&(t.el=ne.createElement(st(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===a)this._$AH.p(e);else{let s=new $e(a,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(r){let e=et.get(r.strings);return e===void 0&&et.set(r.strings,e=new ne(r)),e}k(r){Te(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,a=0;for(let s of r)a===e.length?e.push(t=new n(this.O(se()),this.O(se()),this,this.options)):t=e[a],t._$AI(s),a++;a<e.length&&(this._$AR(t&&t._$AB.nextSibling,a),e.length=a)}_$AR(r=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);r!==this._$AB;){let t=Ve(r).nextSibling;Ve(r).remove(),r=t}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},Z=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,e,t,a,s){this.type=1,this._$AH=l,this._$AN=void 0,this.element=r,this.name=e,this._$AM=a,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=l}_$AI(r,e=this,t,a){let s=this.strings,o=!1;if(s===void 0)r=Y(this,r,e,0),o=!ie(r)||r!==this._$AH&&r!==W,o&&(this._$AH=r);else{let d=r,h,g;for(r=s[0],h=0;h<s.length-1;h++)g=Y(this,d[t+h],e,h),g===W&&(g=this._$AH[h]),o||=!ie(g)||g!==this._$AH[h],g===l?r=l:r!==l&&(r+=(g??"")+s[h+1]),this._$AH[h]=g}o&&!a&&this.j(r)}j(r){r===l?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},we=class extends Z{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===l?void 0:r}},xe=class extends Z{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==l)}},ke=class extends Z{constructor(r,e,t,a,s){super(r,e,t,a,s),this.type=5}_$AI(r,e=this){if((r=Y(this,r,e,0)??l)===W)return;let t=this._$AH,a=r===l&&t!==l||r.capture!==t.capture||r.once!==t.once||r.passive!==t.passive,s=r!==l&&(t===l||a);a&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},Se=class{constructor(r,e,t){this.element=r,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(r){Y(this,r)}};var Lt=Ae.litHtmlPolyfillSupport;Lt?.(ne,oe),(Ae.litHtmlVersions??=[]).push("3.3.3");var it=(n,r,e)=>{let t=e?.renderBefore??r,a=t._$litPart$;if(a===void 0){let s=e?.renderBefore??null;t._$litPart$=a=new oe(r.insertBefore(se(),s),s,void 0,e??{})}return a._$AI(n),a};var Ee=globalThis,y=class extends q{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=it(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};y._$litElement$=!0,y.finalized=!0,Ee.litElementHydrateSupport?.({LitElement:y});var Ct=Ee.litElementPolyfillSupport;Ct?.({LitElement:y});(Ee.litElementVersions??=[]).push("4.2.2");var w=n=>(r,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(n,r)}):customElements.define(n,r)};var jt={attribute:!0,type:String,converter:ae,reflect:!1,hasChanged:ge},qt=(n=jt,r,e)=>{let{kind:t,metadata:a}=e,s=globalThis.litPropertyMetadata.get(a);if(s===void 0&&globalThis.litPropertyMetadata.set(a,s=new Map),t==="setter"&&((n=Object.create(n)).wrapped=!0),s.set(e.name,n),t==="accessor"){let{name:o}=e;return{set(d){let h=r.get.call(this);r.set.call(this,d),this.requestUpdate(o,h,n,!0,d)},init(d){return d!==void 0&&this.C(o,void 0,n,d),d}}}if(t==="setter"){let{name:o}=e;return function(d){let h=this[o];r.call(this,d),this.requestUpdate(o,h,n,!0,d)}}throw Error("Unsupported decorator location: "+t)};function f(n){return(r,e)=>typeof e=="object"?qt(n,r,e):((t,a,s)=>{let o=a.hasOwnProperty(s);return a.constructor.createProperty(s,t),o?Object.getOwnPropertyDescriptor(a,s):void 0})(n,r,e)}function u(n){return f({...n,state:!0,attribute:!1})}var fe=["full","title","progress","none"];function T(n){let r=n?.header;return r&&fe.includes(r)?r:n?.show_name===!1?"title":"full"}function H(n){if(n.header&&!fe.includes(n.header))throw new Error(`header must be one of ${fe.join(", ")}`)}function U(n){return{name:"header",selector:{select:{mode:"dropdown",options:fe.map(r=>({value:r,label:n(r)}))}}}}var Re={en:{machine_badge:"Machine translation",tafsir:"Tafsir shown under the verses",no_tafsir:"None",tafsir_jalalayn:"Tafsir al-Jalalayn",tafsir_ibn_kathir:"Tafsir Ibn Kathir",tafsir_lang:"Tafsir language (default: Home Assistant's language)",tafsir_display:"Tafsir display",tafsir_collapsed:"Folded under each verse (tap to open)",tafsir_expanded:"Open under each verse",lang_ar:"Arabic",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",tafsir_verses:"Tafsir, verses {from}\u2013{to}",tafsir_verse:"Tafsir, verse {from}",machine_translation:"Machine translation, not yet reviewed by a teacher.",tafsir_fallback:"Not translated yet: this part of the tafsir is shown in Arabic.",tafsir_error:"The tafsir could not be downloaded.",tafsir_credit:"Tafsir: {title} ({author}), Arabic text from {source} ({licence}).",tafsir_translation_credit:"French, English and Indonesian: machine translations made for Halaqa, reviewed surah by surah.",translation:"Translation shown under each verse",no_translation:"None (Arabic only)",downloading:"Downloading the translation ({progress}/{total})\u2026",translation_error:"The translation could not be downloaded.",translation_credit:"Translation: {title}, version {version}, {source}. Unchanged text.",footnotes:"Notes",surah:"Surah",description:"Read today's portion of the Quran with tajweed colours.",height:"Page height (px, default: 15 lines)",page:"Page",juz:"Juz",portion:"Today's portion: pages {from} to {to}",hizb:"Hizb",portion_hizb:"Today's portion: hizb {units}, from {start} (page {from}) to {end} (page {to})",portion_hizb_rest:"Today's portion: hizb {units}, from page {from} to {end} (page {to})",hizb_continue:"Hizb {hizb} starts on this page: continue",portion_one:"Today's portion: page {from}",portion_done:"Today's portion is read",khatm_done:"Khatm completed",mark_read:"Mark as read",mark_read_to:"Mark as read up to page {page}",already_read:"Already read",my_page:"My page",previous:"Previous page",next:"Next page",legend:"Legend",no_rule:"No tajweed rule on this page.",generated:"Tajweed colours are generated by software: check them against a printed mushaf before teaching.",no_learner:"You are not a Halaqa learner yet: add one in the integration settings to track your reading.",not_loaded:"Halaqa is not set up.",error:"Could not load the page.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",show_legend:"Show the legend",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",title:"Khatm",progress:"{surahs} surahs \xB7 {pct} % of the Quran"},fr:{machine_badge:"Traduction automatique",tafsir:"Tafsir affich\xE9 sous les versets",no_tafsir:"Aucun",tafsir_jalalayn:"Tafsir al-Jalalayn",tafsir_ibn_kathir:"Tafsir Ibn Kathir",tafsir_lang:"Langue du tafsir (par d\xE9faut : celle de Home Assistant)",tafsir_display:"Affichage du tafsir",tafsir_collapsed:"Repli\xE9 sous chaque verset (toucher pour ouvrir)",tafsir_expanded:"D\xE9pli\xE9 sous chaque verset",lang_ar:"Arabe",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",tafsir_verses:"Tafsir, versets {from} \xE0 {to}",tafsir_verse:"Tafsir, verset {from}",machine_translation:"Traduction automatique, pas encore relue par un enseignant.",tafsir_fallback:"Pas encore traduit : cette partie du tafsir est affich\xE9e en arabe.",tafsir_error:"Le tafsir n'a pas pu \xEAtre t\xE9l\xE9charg\xE9.",tafsir_credit:"Tafsir : {title} ({author}), texte arabe de {source} ({licence}).",tafsir_translation_credit:"Fran\xE7ais, anglais et indon\xE9sien : traductions automatiques faites pour Halaqa, relues sourate par sourate.",translation:"Traduction affich\xE9e sous chaque verset",no_translation:"Aucune (arabe seul)",downloading:"T\xE9l\xE9chargement de la traduction ({progress}/{total})\u2026",translation_error:"La traduction n'a pas pu \xEAtre t\xE9l\xE9charg\xE9e.",translation_credit:"Traduction : {title}, version {version}, {source}. Texte non modifi\xE9.",footnotes:"Notes",surah:"Sourate",description:"Lire la portion du jour du Coran avec les couleurs du tajwid.",height:"Hauteur de la page (px, par d\xE9faut : 15 lignes)",page:"Page",juz:"Juz",portion:"Portion du jour : pages {from} \xE0 {to}",hizb:"Hizb",portion_hizb:"Portion du jour : hizb {units}, de {start} (page {from}) \xE0 {end} (page {to})",portion_hizb_rest:"Portion du jour : hizb {units}, de la page {from} \xE0 {end} (page {to})",hizb_continue:"Le hizb {hizb} commence sur cette page : continuer",portion_one:"Portion du jour : page {from}",portion_done:"Portion du jour lue",khatm_done:"Khatm termin\xE9",mark_read:"Marquer comme lu",mark_read_to:"Marquer comme lu jusqu'\xE0 la page {page}",already_read:"D\xE9j\xE0 lu",my_page:"Ma page",previous:"Page pr\xE9c\xE9dente",next:"Page suivante",legend:"L\xE9gende",no_rule:"Aucune r\xE8gle de tajwid sur cette page.",generated:"Les couleurs du tajwid sont g\xE9n\xE9r\xE9es par programme : \xE0 comparer au mushaf papier avant tout usage en cours.",no_learner:"Vous n'\xEAtes pas encore lecteur Halaqa : ajoutez-vous dans les param\xE8tres de l'int\xE9gration pour suivre votre lecture.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger la page.",sources:"Sources",learner:"Lecteur (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me du lecteur)",font_size:"Taille du texte arabe (px)",show_legend:"Afficher la l\xE9gende",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",title:"Khatm",progress:"{surahs} sourates \xB7 {pct} % du Coran"},ar:{machine_badge:"\u062A\u0631\u062C\u0645\u0629 \u0622\u0644\u064A\u0629",tafsir:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631 \u0627\u0644\u0645\u0639\u0631\u0648\u0636 \u062A\u062D\u062A \u0627\u0644\u0622\u064A\u0627\u062A",no_tafsir:"\u0628\u0644\u0627 \u062A\u0641\u0633\u064A\u0631",tafsir_jalalayn:"\u062A\u0641\u0633\u064A\u0631 \u0627\u0644\u062C\u0644\u0627\u0644\u064A\u0646",tafsir_ibn_kathir:"\u062A\u0641\u0633\u064A\u0631 \u0627\u0628\u0646 \u0643\u062B\u064A\u0631",tafsir_lang:"\u0644\u063A\u0629 \u0627\u0644\u062A\u0641\u0633\u064A\u0631 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 Home Assistant)",tafsir_display:"\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0633\u064A\u0631",tafsir_collapsed:"\u0645\u0637\u0648\u064A\u0651 \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629 (\u0627\u0644\u0645\u0633 \u0644\u0644\u0641\u062A\u062D)",tafsir_expanded:"\u0645\u0641\u062A\u0648\u062D \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",tafsir_verses:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631\u060C \u0627\u0644\u0622\u064A\u0627\u062A {from}\u2013{to}",tafsir_verse:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631\u060C \u0627\u0644\u0622\u064A\u0629 {from}",machine_translation:"\u062A\u0631\u062C\u0645\u0629 \u0622\u0644\u064A\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647\u0627 \u0645\u0639\u0644\u0651\u0645 \u0628\u0639\u062F.",tafsir_fallback:"\u0644\u0645 \u062A\u064F\u062A\u0631\u062C\u0645 \u0628\u0639\u062F: \u064A\u064F\u0639\u0631\u0636 \u0647\u0630\u0627 \u0627\u0644\u062C\u0632\u0621 \u0645\u0646 \u0627\u0644\u062A\u0641\u0633\u064A\u0631 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629.",tafsir_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0641\u0633\u064A\u0631.",tafsir_credit:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631: {title} ({author})\u060C \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0645\u0646 {source} ({licence}).",tafsir_translation_credit:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629: \u062A\u0631\u062C\u0645\u0627\u062A \u0622\u0644\u064A\u0629 \u0623\u064F\u0639\u062F\u0651\u062A \u0644\u062D\u0644\u0642\u0629\u060C \u062A\u064F\u0631\u0627\u062C\u0639 \u0633\u0648\u0631\u0629\u064B \u0633\u0648\u0631\u0629.",translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u062A\u062D\u062A \u0643\u0644 \u0622\u064A\u0629",no_translation:"\u0628\u0644\u0627 \u062A\u0631\u062C\u0645\u0629 (\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637)",downloading:"\u062C\u0627\u0631\u064D \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629 ({progress}/{total})\u2026",translation_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u062A\u0631\u062C\u0645\u0629.",translation_credit:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {title}\u060C \u0627\u0644\u0625\u0635\u062F\u0627\u0631 {version}\u060C {source}. \u0646\u0635 \u063A\u064A\u0631 \u0645\u0639\u062F\u064E\u0651\u0644.",footnotes:"\u062D\u0648\u0627\u0634\u064D",surah:"\u0633\u0648\u0631\u0629",description:"\u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645 \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646 \u0628\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F.",height:"\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0635\u0641\u062D\u0629 (px\u060C \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0661\u0665 \u0633\u0637\u0631\u064B\u0627)",page:"\u0635\u0641\u062D\u0629",juz:"\u062C\u0632\u0621",portion:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0645\u0646 \u0635\u0641\u062D\u0629 {from} \u0625\u0644\u0649 {to}",hizb:"\u0627\u0644\u062D\u0632\u0628",portion_hizb:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0627\u0644\u062D\u0632\u0628 {units}\u060C \u0645\u0646 {start} (\u0635\u0641\u062D\u0629 {from}) \u0625\u0644\u0649 {end} (\u0635\u0641\u062D\u0629 {to})",portion_hizb_rest:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0627\u0644\u062D\u0632\u0628 {units}\u060C \u0645\u0646 \u0635\u0641\u062D\u0629 {from} \u0625\u0644\u0649 {end} (\u0635\u0641\u062D\u0629 {to})",hizb_continue:"\u064A\u0628\u062F\u0623 \u0627\u0644\u062D\u0632\u0628 {hizb} \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629: \u0645\u062A\u0627\u0628\u0639\u0629",portion_one:"\u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645: \u0635\u0641\u062D\u0629 {from}",portion_done:"\u062A\u0645\u0651\u062A \u0642\u0631\u0627\u0621\u0629 \u0648\u0631\u062F \u0627\u0644\u064A\u0648\u0645",khatm_done:"\u062A\u0645\u0651\u062A \u0627\u0644\u062E\u062A\u0645\u0629",mark_read:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629",mark_read_to:"\u062A\u0645\u0651\u062A \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u062D\u062A\u0649 \u0635\u0641\u062D\u0629 {page}",already_read:"\u0645\u0642\u0631\u0648\u0621\u0629",my_page:"\u0635\u0641\u062D\u062A\u064A",previous:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",next:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",legend:"\u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",no_rule:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062D\u0643\u0627\u0645 \u062A\u062C\u0648\u064A\u062F \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.",generated:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F \u0645\u0648\u0644\u0651\u062F\u0629 \u0622\u0644\u064A\u064B\u0627: \u062A\u064F\u0631\u0627\u062C\u064E\u0639 \u0639\u0644\u0649 \u0645\u0635\u062D\u0641 \u0645\u0637\u0628\u0648\u0639 \u0642\u0628\u0644 \u0627\u0633\u062A\u0639\u0645\u0627\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062A\u0639\u0644\u064A\u0645.",no_learner:"\u0644\u0633\u062A \u0642\u0627\u0631\u0626\u064B\u0627 \u0641\u064A \u062D\u0644\u0642\u0629 \u0628\u0639\u062F: \u0623\u0636\u0641 \u0646\u0641\u0633\u0643 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0642\u0631\u0627\u0621\u062A\u0643.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0642\u0627\u0631\u0626 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0627\u0644\u064A)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0642\u0627\u0631\u0626)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",show_legend:"\u0625\u0638\u0647\u0627\u0631 \u062F\u0644\u064A\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",title:"\u0627\u0644\u062E\u062A\u0645\u0629",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646"},id:{machine_badge:"Terjemahan mesin",tafsir:"Tafsir di bawah ayat",no_tafsir:"Tidak ada",tafsir_jalalayn:"Tafsir al-Jalalain",tafsir_ibn_kathir:"Tafsir Ibnu Katsir",tafsir_lang:"Bahasa tafsir (bawaan: bahasa Home Assistant)",tafsir_display:"Tampilan tafsir",tafsir_collapsed:"Terlipat di bawah setiap ayat (ketuk untuk membuka)",tafsir_expanded:"Terbuka di bawah setiap ayat",lang_ar:"Arab",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",tafsir_verses:"Tafsir, ayat {from}\u2013{to}",tafsir_verse:"Tafsir, ayat {from}",machine_translation:"Terjemahan mesin, belum diperiksa oleh guru.",tafsir_fallback:"Belum diterjemahkan: bagian tafsir ini ditampilkan dalam bahasa Arab.",tafsir_error:"Tafsir tidak dapat diunduh.",tafsir_credit:"Tafsir: {title} ({author}), teks Arab dari {source} ({licence}).",tafsir_translation_credit:"Prancis, Inggris, dan Indonesia: terjemahan mesin yang dibuat untuk Halaqa, diperiksa surah demi surah.",translation:"Terjemahan di bawah setiap ayat",no_translation:"Tidak ada (hanya bahasa Arab)",downloading:"Mengunduh terjemahan ({progress}/{total})\u2026",translation_error:"Terjemahan tidak dapat diunduh.",translation_credit:"Terjemahan: {title}, versi {version}, {source}. Teks tidak diubah.",footnotes:"Catatan",surah:"Surah",description:"Baca bacaan Al-Qur'an hari ini dengan warna tajwid.",height:"Tinggi halaman (px, bawaan: 15 baris)",page:"Halaman",juz:"Juz",portion:"Bacaan hari ini: halaman {from} sampai {to}",hizb:"Hizb",portion_hizb:"Bacaan hari ini: hizb {units}, dari {start} (halaman {from}) sampai {end} (halaman {to})",portion_hizb_rest:"Bacaan hari ini: hizb {units}, dari halaman {from} sampai {end} (halaman {to})",hizb_continue:"Hizb {hizb} dimulai di halaman ini: lanjutkan",portion_one:"Bacaan hari ini: halaman {from}",portion_done:"Bacaan hari ini sudah selesai",khatm_done:"Khatam selesai",mark_read:"Tandai sudah dibaca",mark_read_to:"Tandai sudah dibaca sampai halaman {page}",already_read:"Sudah dibaca",my_page:"Halaman saya",previous:"Halaman sebelumnya",next:"Halaman berikutnya",legend:"Keterangan",no_rule:"Tidak ada hukum tajwid di halaman ini.",generated:"Warna tajwid dibuat oleh program: periksa dengan mushaf cetak sebelum dipakai mengajar.",no_learner:"Anda belum menjadi pembaca Halaqa: tambahkan diri Anda di pengaturan integrasi untuk mencatat bacaan.",not_loaded:"Halaqa belum diatur.",error:"Halaman tidak dapat dimuat.",sources:"Sumber",learner:"Pembaca (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema pembaca)",font_size:"Ukuran teks Arab (px)",show_legend:"Tampilkan keterangan",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",title:"Khatam",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an"}};function Pe(n){let r=(n||"en").split("-")[0];return r in Re?r:"en"}function b(n,r,e={}){let t=Re[Pe(n)][r]??Re.en[r];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var Nt="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";function N(n){return String(n).replace(/\d/g,r=>Nt[Number(r)])}var Le={en:{rec_new:"New",rec_review:"Review",rec_good:"Known well",rec_hesitant:"Hesitant",rec_forgotten:"Forgotten",rec_record:"Record",rec_recording:"Recording\u2026 {time}",rec_stop:"Stop",rec_retry:"Start again",rec_keep:"Keep",rec_saving:"Saving\u2026",rec_send:"Share",rec_send_original:"Share the original (test)",rec_download:"Download",rec_whatsapp:"Open WhatsApp (text only)",rec_delete:"Delete",rec_confirm_delete:"Delete?",rec_list:"Recordings of this text ({count})",rec_all:"Recordings ({count})",rec_no_mic:"No microphone here: recording needs an HTTPS connection and a browser that can record.",rec_denied:"Microphone access was refused. Allow the microphone for Home Assistant (browser or app settings), then try again.",rec_error:"The recording failed.",rec_upload_error:"The recording could not be kept ({code}).",rec_share_unavailable:"This browser cannot share files (Home Assistant app view?). Download the file and share it from your files, or open this dashboard in Chrome.",rec_share_again:"File ready: tap \xAB Share \xBB again.",rec_share_error:"Sharing failed ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Surah {surah}",rec_surah_verses:"Surah {surah}, verses {from}-{to}",rec_retention:"Kept {days} days on Home Assistant, with no public link.",rec_retention_forever:"Kept on Home Assistant, with no public link.",rec_max:"Maximum length reached ({minutes} min).",rec_option:"Recording (record, listen, download, share)",rec_free:"Free recording",rec_free_open:"Free recording (lesson, tafsir\u2026)",rec_free_back:"Back to the text",rec_title:"Title (optional): tafsir of\u2026, lesson of\u2026",rec_page:"Page {page}"},fr:{rec_new:"Nouveau",rec_review:"R\xE9vision",rec_good:"Bien su",rec_hesitant:"H\xE9sitant",rec_forgotten:"Oubli\xE9",rec_record:"Enregistrer",rec_recording:"Enregistrement\u2026 {time}",rec_stop:"Arr\xEAter",rec_retry:"Recommencer",rec_keep:"Garder",rec_saving:"Sauvegarde\u2026",rec_send:"Partager",rec_send_original:"Partager l'original (test)",rec_download:"T\xE9l\xE9charger",rec_whatsapp:"Ouvrir WhatsApp (texte seul)",rec_delete:"Supprimer",rec_confirm_delete:"Supprimer ?",rec_list:"Enregistrements de ce texte ({count})",rec_all:"Enregistrements ({count})",rec_no_mic:"Pas de micro ici : l'enregistrement demande une connexion HTTPS et un navigateur qui sait enregistrer.",rec_denied:"L'acc\xE8s au micro a \xE9t\xE9 refus\xE9. Autorisez le micro pour Home Assistant (r\xE9glages du navigateur ou de l'appli), puis r\xE9essayez.",rec_error:"L'enregistrement a \xE9chou\xE9.",rec_upload_error:"L'enregistrement n'a pas pu \xEAtre gard\xE9 ({code}).",rec_share_unavailable:"Ce navigateur ne sait pas partager de fichier (vue de l'appli Home Assistant ?). T\xE9l\xE9chargez le fichier puis partagez-le depuis vos fichiers, ou ouvrez ce tableau de bord dans Chrome.",rec_share_again:"Fichier pr\xEAt : touchez \xE0 nouveau \xAB Partager \xBB.",rec_share_error:"Le partage a \xE9chou\xE9 ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Sourate {surah}",rec_surah_verses:"Sourate {surah}, versets {from}-{to}",rec_retention:"Gard\xE9s {days} jours sur Home Assistant, sans lien public.",rec_retention_forever:"Gard\xE9s sur Home Assistant, sans lien public.",rec_max:"Dur\xE9e maximale atteinte ({minutes} min).",rec_option:"Enregistrement (enregistrer, \xE9couter, t\xE9l\xE9charger, partager)",rec_free:"Enregistrement libre",rec_free_open:"Enregistrement libre (cours, tafsir\u2026)",rec_free_back:"Revenir au texte",rec_title:"Titre (facultatif) : tafsir de\u2026, cours du\u2026",rec_page:"Page {page}"},id:{rec_new:"Baru",rec_review:"Murajaah",rec_good:"Lancar",rec_hesitant:"Ragu-ragu",rec_forgotten:"Lupa",rec_record:"Rekam",rec_recording:"Merekam\u2026 {time}",rec_stop:"Berhenti",rec_retry:"Ulangi",rec_keep:"Simpan",rec_saving:"Menyimpan\u2026",rec_send:"Bagikan",rec_send_original:"Bagikan berkas asli (uji)",rec_download:"Unduh",rec_whatsapp:"Buka WhatsApp (teks saja)",rec_delete:"Hapus",rec_confirm_delete:"Hapus?",rec_list:"Rekaman teks ini ({count})",rec_all:"Rekaman ({count})",rec_no_mic:"Mikrofon tidak tersedia: perekaman memerlukan koneksi HTTPS dan peramban yang bisa merekam.",rec_denied:"Akses mikrofon ditolak. Izinkan mikrofon untuk Home Assistant (pengaturan peramban atau aplikasi), lalu coba lagi.",rec_error:"Perekaman gagal.",rec_upload_error:"Rekaman tidak dapat disimpan ({code}).",rec_share_unavailable:"Peramban ini tidak bisa membagikan berkas (tampilan aplikasi Home Assistant?). Unduh berkas lalu bagikan dari aplikasi berkas, atau buka dasbor ini di Chrome.",rec_share_again:"Berkas siap: ketuk \xAB Bagikan \xBB sekali lagi.",rec_share_error:"Gagal membagikan ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"Surah {surah}",rec_surah_verses:"Surah {surah}, ayat {from}-{to}",rec_retention:"Disimpan {days} hari di Home Assistant, tanpa tautan publik.",rec_retention_forever:"Disimpan di Home Assistant, tanpa tautan publik.",rec_max:"Durasi maksimum tercapai ({minutes} menit).",rec_option:"Rekaman (rekam, dengar, unduh, bagikan)",rec_free:"Rekaman bebas",rec_free_open:"Rekaman bebas (kajian, tafsir\u2026)",rec_free_back:"Kembali ke teks",rec_title:"Judul (opsional): tafsir\u2026, kajian\u2026",rec_page:"Halaman {page}"},ar:{rec_new:"\u062C\u062F\u064A\u062F",rec_review:"\u0645\u0631\u0627\u062C\u0639\u0629",rec_good:"\u0645\u062A\u0642\u0646",rec_hesitant:"\u0645\u062A\u0631\u062F\u0651\u062F",rec_forgotten:"\u0645\u0646\u0633\u064A",rec_record:"\u062A\u0633\u062C\u064A\u0644",rec_recording:"\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u0633\u062C\u064A\u0644\u2026 {time}",rec_stop:"\u0625\u064A\u0642\u0627\u0641",rec_retry:"\u0625\u0639\u0627\u062F\u0629",rec_keep:"\u062D\u0641\u0638 \u0627\u0644\u062A\u0633\u062C\u064A\u0644",rec_saving:"\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026",rec_send:"\u0645\u0634\u0627\u0631\u0643\u0629",rec_send_original:"\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0623\u0635\u0644\u064A (\u062A\u062C\u0631\u0628\u0629)",rec_download:"\u062A\u0646\u0632\u064A\u0644",rec_whatsapp:"\u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628 (\u0646\u0635 \u0641\u0642\u0637)",rec_delete:"\u062D\u0630\u0641",rec_confirm_delete:"\u062D\u0630\u0641\u061F",rec_list:"\u062A\u0633\u062C\u064A\u0644\u0627\u062A \u0647\u0630\u0627 \u0627\u0644\u0646\u0635 ({count})",rec_all:"\u0627\u0644\u062A\u0633\u062C\u064A\u0644\u0627\u062A ({count})",rec_no_mic:"\u0644\u0627 \u064A\u062A\u0648\u0641\u0631 \u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0647\u0646\u0627: \u064A\u062A\u0637\u0644\u0628 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u062A\u0635\u0627\u0644 HTTPS \u0648\u0645\u062A\u0635\u0641\u062D\u064B\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u0633\u062C\u064A\u0644.",rec_denied:"\u0631\u064F\u0641\u0636 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646. \u0627\u0633\u0645\u062D \u0628\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0644\u0640 Home Assistant (\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0623\u0648 \u0627\u0644\u062A\u0637\u0628\u064A\u0642) \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",rec_error:"\u0641\u0634\u0644 \u0627\u0644\u062A\u0633\u062C\u064A\u0644.",rec_upload_error:"\u062A\u0639\u0630\u0651\u0631 \u062D\u0641\u0638 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 ({code}).",rec_share_unavailable:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u062F\u0639\u0645 \u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0645\u0644\u0641\u0627\u062A (\u0648\u0627\u062C\u0647\u0629 \u062A\u0637\u0628\u064A\u0642 Home Assistant\u061F). \u0646\u0632\u0651\u0644 \u0627\u0644\u0645\u0644\u0641 \u062B\u0645 \u0634\u0627\u0631\u0643\u0647 \u0645\u0646 \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u0644\u0641\u0627\u062A\u060C \u0623\u0648 \u0627\u0641\u062A\u062D \u0647\u0630\u0647 \u0627\u0644\u0644\u0648\u062D\u0629 \u0641\u064A Chrome.",rec_share_again:"\u0627\u0644\u0645\u0644\u0641 \u062C\u0627\u0647\u0632: \u0627\u0636\u063A\u0637 \xAB \u0645\u0634\u0627\u0631\u0643\u0629 \xBB \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",rec_share_error:"\u0641\u0634\u0644\u062A \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 ({code}).",rec_text:"{name} \u2013 {passage} \u2013 {date}",rec_surah:"\u0633\u0648\u0631\u0629 {surah}",rec_surah_verses:"\u0633\u0648\u0631\u0629 {surah}\u060C \u0627\u0644\u0622\u064A\u0627\u062A {from}-{to}",rec_retention:"\u062A\u064F\u062D\u0641\u0638 {days} \u064A\u0648\u0645\u064B\u0627 \u0639\u0644\u0649 Home Assistant \u062F\u0648\u0646 \u0631\u0627\u0628\u0637 \u0639\u0627\u0645.",rec_retention_forever:"\u062A\u064F\u062D\u0641\u0638 \u0639\u0644\u0649 Home Assistant \u062F\u0648\u0646 \u0631\u0627\u0628\u0637 \u0639\u0627\u0645.",rec_max:"\u0628\u0644\u063A\u062A \u0627\u0644\u0645\u062F\u0629 \u0627\u0644\u0642\u0635\u0648\u0649 ({minutes} \u062F\u0642\u064A\u0642\u0629).",rec_option:"\u0627\u0644\u062A\u0633\u062C\u064A\u0644 (\u062A\u0633\u062C\u064A\u0644\u060C \u0627\u0633\u062A\u0645\u0627\u0639\u060C \u062A\u0646\u0632\u064A\u0644\u060C \u0645\u0634\u0627\u0631\u0643\u0629)",rec_free:"\u062A\u0633\u062C\u064A\u0644 \u062D\u0631",rec_free_open:"\u062A\u0633\u062C\u064A\u0644 \u062D\u0631 (\u062F\u0631\u0633\u060C \u062A\u0641\u0633\u064A\u0631\u2026)",rec_free_back:"\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0646\u0635",rec_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A): \u062A\u0641\u0633\u064A\u0631\u2026\u060C \u062F\u0631\u0633\u2026",rec_page:"\u0627\u0644\u0635\u0641\u062D\u0629 {page}"}};function Mt(n){let r=(n||"en").split("-")[0];return r in Le?r:"en"}function j(n,r,e={}){let t=Le[Mt(n)][r]??Le.en[r];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var nt=["quran_com","nuraniyah","indonesia"];async function It(){if(customElements.get("ha-form")||!window.loadCardHelpers)return;await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.()}var M=class extends y{constructor(){super(...arguments);this._learners=[];this._themeNames={};this._quranTranslations=[];this._label=e=>e.name==="recording"?j(this.hass?.language,"rec_option"):b(this.hass?.language,e.name)}setConfig(e){this._config=e}async firstUpdated(){if(await It(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/learners"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}try{let e=await this.hass.callWS({type:"frontend/get_translations",language:this.hass.language,category:"selector",integration:["halaqa"]}),t="component.halaqa.selector.tajweed_theme.options.";this._themeNames=Object.fromEntries(nt.map(a=>[a,e.resources[t+a]??a]))}catch{this._themeNames={}}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:nt.map(e=>({value:e,label:this._themeNames[e]??e}))}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:b(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"tafsir",selector:{select:{mode:"dropdown",options:[{value:"",label:b(this.hass?.language,"no_tafsir")},{value:"jalalayn",label:b(this.hass?.language,"tafsir_jalalayn")},{value:"ibn_kathir",label:b(this.hass?.language,"tafsir_ibn_kathir")}]}}},...this._config?.tafsir?[{name:"tafsir_lang",selector:{select:{mode:"dropdown",options:[{value:"",label:"\u2014"},...["ar","fr","en","id"].map(e=>({value:e,label:b(this.hass?.language,`lang_${e}`)}))]}}},{name:"tafsir_display",selector:{select:{mode:"dropdown",options:[{value:"collapsed",label:b(this.hass?.language,"tafsir_collapsed")},{value:"expanded",label:b(this.hass?.language,"tafsir_expanded")}]}}}]:[],{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"height",selector:{number:{min:200,max:2e3,mode:"box"}}},{name:"show_legend",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},U(e=>b(this.hass?.language,`header_${e}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","tafsir","tafsir_lang","tafsir_display","font_size","height"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:i`<ha-form
      .hass=${this.hass}
      .data=${{show_legend:!0,recording:!0,tafsir_display:"collapsed",header:T(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};c([f({attribute:!1})],M.prototype,"hass",2),c([u()],M.prototype,"_config",2),c([u()],M.prototype,"_learners",2),c([u()],M.prototype,"_themeNames",2),c([u()],M.prototype,"_quranTranslations",2),M=c([w("halaqa-khatm-card-editor")],M);var ot=900,lt=48e3,Ht=["audio/ogg;codecs=opus","audio/webm;codecs=opus","audio/webm","audio/mp4"],X="free";function Ut(){if(!(typeof MediaRecorder>"u"))return Ht.find(n=>MediaRecorder.isTypeSupported?.(n))}function dt(n){let r=Math.max(0,Math.round(n));return`${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`}function Ce(n){return n.includes("ogg")?"ogg":n.includes("webm")?"webm":n.includes("mp4")||n.includes("aac")?"m4a":"audio"}function Ft(n){return n.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"")}var v=class extends y{constructor(){super(...arguments);this.module="hifz";this.kind="free";this.learnerName="";this.surahName=String;this.shareOriginal=!1;this._phase="idle";this._elapsed=0;this._items=[];this._retention=90;this._free=!1;this._title="";this._phone=null;this._chunks=[];this._started=0;this._files=new Map}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return j(this._lang,e,t)}get _key(){return this.passageKey&&!this._free?this.passageKey:X}get _listKey(){return this.passageKey&&!this._free?this.passageKey:void 0}disconnectedCallback(){super.disconnectedCallback(),this._cancel(),this._revokePlaying()}updated(){let e=`${this.module}|${this.subentryId??""}|${this._listKey??""}`;this.hass&&this._loadedKey!==e&&(this._loadedKey=e,this._phase==="recorded"&&this._discard(),this._files.clear(),this._revokePlaying(),this._list())}async _list(){if(!this.hass)return;let e={type:"halaqa/recordings/list",module:this.module};this.subentryId&&(e.subentry_id=this.subentryId);let t=this._listKey;t&&(e.key=t);try{let a=await this.hass.callWS(e);this._items=a.recordings,this._retention=a.retention,this._phone=a.phone??null}catch{this._items=[]}}async _start(){this._message=void 0,this._shareFailed=void 0;let e=Ut();if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){this._message=this._t("rec_no_mic");return}try{this._stream=await navigator.mediaDevices.getUserMedia({audio:!0})}catch(a){let s=a?.name;this._message=s==="NotAllowedError"||s==="SecurityError"?this._t("rec_denied"):this._t("rec_no_mic");return}this._chunks=[];try{this._recorder=new MediaRecorder(this._stream,e?{mimeType:e,audioBitsPerSecond:lt}:{audioBitsPerSecond:lt})}catch{this._release(),this._message=this._t("rec_error");return}let t=this._recorder;t.addEventListener("dataavailable",a=>{a.data.size&&this._chunks.push(a.data)}),t.addEventListener("stop",()=>this._stopped(t)),t.addEventListener("error",()=>{this._message=this._t("rec_error"),this._cancel()}),t.start(1e3),this._started=Date.now(),this._elapsed=0,this._phase="recording",this._timer=window.setInterval(()=>{this._elapsed=(Date.now()-this._started)/1e3,this._elapsed>=ot&&(this._message=this._t("rec_max",{minutes:ot/60}),this._stop())},250)}_stop(){window.clearInterval(this._timer),this._recorder?.state==="recording"&&this._recorder.stop()}_stopped(e){if(e!==this._recorder)return;let t=(Date.now()-this._started)/1e3;this._release();let a=e.mimeType||this._chunks[0]?.type||"audio/webm",s=new Blob(this._chunks,{type:a});if(this._chunks=[],this._recorder=void 0,!s.size){this._phase="idle",this._message=this._t("rec_error");return}this._local={blob:s,url:URL.createObjectURL(s),duration:t},this._phase="recorded"}_release(){window.clearInterval(this._timer),this._stream?.getTracks().forEach(e=>e.stop()),this._stream=void 0}_cancel(){let e=this._recorder;this._recorder=void 0,e?.state==="recording"&&e.stop(),this._release(),this._discard()}_discard(){this._local&&URL.revokeObjectURL(this._local.url),this._local=void 0,this._phase="idle"}async _keep(){let e=this._local;if(!this.hass||!e)return;this._phase="saving";let t=this._key,a=new FormData;a.append("file",e.blob,`recording.${Ce(e.blob.type)}`),a.append("key",t),a.append("module",this.module),a.append("duration",String(e.duration)),a.append("kind",t===X?"free":this.kind),t===X&&this._title.trim()&&a.append("title",this._title.trim()),this.subentryId&&a.append("subentry_id",this.subentryId);try{let s=await this.hass.fetchWithAuth("/api/halaqa/recordings",{method:"POST",body:a}),o=await s.json().catch(()=>({}));if(!s.ok)throw new Error(o.message??String(s.status));this._discard(),this._title="",this._items=[o,...this._items]}catch(s){this._phase="recorded",this._message=this._t("rec_upload_error",{code:s.message})}}async _file(e){let t=this._files.get(e.id);if(t)return t;let a=await this.hass.fetchWithAuth(e.url);if(!a.ok)throw new Error(String(a.status));let s=await a.blob(),o=new File([s],this._fileName(e),{type:e.content_type||s.type});return this._files.set(e.id,o),o}_fileName(e){let t=[this.learnerName,this._describe(e),e.date];return`${Ft(t.filter(Boolean).join(" ")).slice(0,100)}.${Ce(e.content_type)}`}_describe(e){if(e.key===X)return e.title||this._t("rec_free");let t=e.key.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+)|page:(\d+))$/);if(t?.[5])return this._t("rec_page",{page:t[5]});if(t){let a=this.surahName(Number(t[1]??t[2]));return t[3]?this._t("rec_surah_verses",{surah:a,from:t[3],to:t[4]}):this._t("rec_surah",{surah:a})}return this.itemName?.(e.key)||e.title||e.key}_date(e){return new Date(e).toLocaleDateString(this._lang,{day:"numeric",month:"long",year:"numeric"})}_text(e){return this._t("rec_text",{name:this.learnerName,passage:this._describe(e),date:this._date(e.created)})}async _play(e){if(this._playing?.id===e.id){this._revokePlaying();return}try{let t=await this._file(e);this._revokePlaying(),this._playing={id:e.id,url:URL.createObjectURL(t)}}catch(t){this._message=this._t("rec_share_error",{code:t.message})}}_revokePlaying(){this._playing&&URL.revokeObjectURL(this._playing.url),this._playing=void 0}async _share(e){this._message=void 0;let t=this._files.has(e.id),a;try{a=await this._file(e)}catch(s){this._message=this._t("rec_share_error",{code:s.message});return}await this._shareFile(a,this._text(e),e.id,t)}async _shareLocal(){let e=this._local;if(!e)return;let t={key:this._key,title:this._title.trim()||null,created:new Date().toISOString()},a=new File([e.blob],`original.${Ce(e.blob.type)}`,{type:e.blob.type});await this._shareFile(a,this._text(t),"local",!0)}async _shareFile(e,t,a,s){let o={files:[e],text:t,title:t};if(!navigator.canShare?.({files:[e]})||!navigator.share){this._shareFailed=a,this._message=this._t("rec_share_unavailable");return}try{await navigator.share(o),this._shareFailed=void 0}catch(d){let h=d?.name;if(h==="AbortError")return;if(h==="NotAllowedError"&&!s){this._message=this._t("rec_share_again");return}this._shareFailed=a,this._message=this._t("rec_share_error",{code:h||String(d)})}}async _download(e){try{let t=await this._file(e),a=URL.createObjectURL(t),s=document.createElement("a");s.href=a,s.download=t.name,s.rel="noopener",document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(a),6e4)}catch(t){this._message=this._t("rec_share_error",{code:t.message})}}_whatsapp(e){return`https://wa.me/${this._whatsappPhone}?text=${encodeURIComponent(this._text(e))}`}get _whatsappPhone(){return this.ustadhPhone||this._phone}async _delete(e){if(this._confirm!==e.id){this._confirm=e.id;return}this._confirm=void 0;let t={type:"halaqa/recordings/delete",recording_id:e.id};this.subentryId&&(t.subentry_id=this.subentryId);try{await this.hass.callWS(t),this._items=this._items.filter(a=>a.id!==e.id),this._files.delete(e.id),this._playing?.id===e.id&&this._revokePlaying()}catch(a){this._message=this._t("rec_share_error",{code:a?.code??String(a)})}}render(){return this.hass?i`
      ${this._renderRecorder()}
      ${this._message?i`<div class="msg">${this._message}</div>`:l}
      ${this._renderList()}
    `:l}_renderRecorder(){switch(this._phase){case"recording":return i`<div class="row">
          <span class="dot"></span>
          <span>${this._t("rec_recording",{time:dt(this._elapsed)})}</span>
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
        </div>`;default:return i`${this._key===X?i`<input
                class="title"
                type="text"
                maxlength="120"
                .value=${this._title}
                placeholder=${this._t("rec_title")}
                @input=${e=>this._title=e.target.value}
              />`:l}
          <div class="row">
            <button class="main" @click=${()=>this._start()}>
              🎙️ ${this._t(this._key===X?"rec_free":"rec_record")}
            </button>
            ${this.passageKey?i`<button class="link" @click=${()=>this._toggleFree()}>
                  ${this._t(this._free?"rec_free_back":"rec_free_open")}
                </button>`:l}
          </div>`}}_toggleFree(){this._message=void 0,this._free=!this._free}_renderList(){let e=this._items;if(!e.length)return l;let t=this._listKey?"rec_list":"rec_all";return i`<details ?open=${!this._listKey||e.length<=3}>
      <summary>${this._t(t,{count:e.length})}</summary>
      <ul>
        ${e.map(a=>this._renderItem(a))}
      </ul>
      <div class="note">
        ${this._retention>0?this._t("rec_retention",{days:this._retention}):this._t("rec_retention_forever")}
      </div>
    </details>`}_renderItem(e){let t=new Date(e.created).toLocaleString(this._lang,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),a=this._listKey?"":`${this._describe(e)} \xB7 `;return i`<li>
      <div class="meta">
        <span>${a}${t}</span>
        ${e.duration?i`<span class="dim">${dt(e.duration)}</span>`:l}
        ${e.kind!=="free"?i`<span class="tag">${this._t(`rec_${e.kind}`)}</span>`:l}
        ${e.grade?i`<span class="tag ${e.grade}">${this._t(`rec_${e.grade}`)}</span>`:l}
      </div>
      <div class="row">
        <button @click=${()=>this._play(e)}>
          ${this._playing?.id===e.id?"\u25A0":"\u25B6"}
        </button>
        <button class="main" @click=${()=>this._share(e)}>📤 ${this._t("rec_send")}</button>
        ${this._shareFailed===e.id?i`<button @click=${()=>this._download(e)}>⬇ ${this._t("rec_download")}</button>
              ${this._whatsappPhone?i`<a class="button" href=${this._whatsapp(e)} target="_blank" rel="noreferrer"
                    >${this._t("rec_whatsapp")}</a
                  >`:l}`:l}
        <button class="del" @click=${()=>this._delete(e)}>
          ${this._confirm===e.id?this._t("rec_confirm_delete"):"\u{1F5D1}"}
        </button>
      </div>
      ${this._playing?.id===e.id?i`<audio controls autoplay src=${this._playing.url}></audio>`:l}
    </li>`}};v.styles=S`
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
  `,c([f({attribute:!1})],v.prototype,"hass",2),c([f({attribute:!1})],v.prototype,"module",2),c([f({attribute:!1})],v.prototype,"subentryId",2),c([f({attribute:!1})],v.prototype,"passageKey",2),c([f({attribute:!1})],v.prototype,"kind",2),c([f({attribute:!1})],v.prototype,"learnerName",2),c([f({attribute:!1})],v.prototype,"surahName",2),c([f({attribute:!1})],v.prototype,"itemName",2),c([f({attribute:!1})],v.prototype,"ustadhPhone",2),c([f({attribute:!1})],v.prototype,"shareOriginal",2),c([u()],v.prototype,"_phase",2),c([u()],v.prototype,"_elapsed",2),c([u()],v.prototype,"_local",2),c([u()],v.prototype,"_items",2),c([u()],v.prototype,"_retention",2),c([u()],v.prototype,"_message",2),c([u()],v.prototype,"_playing",2),c([u()],v.prototype,"_confirm",2),c([u()],v.prototype,"_shareFailed",2),c([u()],v.prototype,"_free",2),c([u()],v.prototype,"_title",2),c([u()],v.prototype,"_phone",2),v=c([w("halaqa-recorder")],v);var ct={en:{title:"Validation of the contents",description:"Check the texts, translations and tajweed colours, one by one",lang_ar:"Arabic",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",module_fiqh:"Fiqh",module_hadith:"Hadith",module_tafsir:"Tafsir",module_tajweed:"Tajweed",theme_quran_com:"Quran.com colours",theme_nuraniyah:"Nuraniyah colours",theme_indonesia:"Indonesian colours",part_arabic:"Arabic text",part_translation:"Translation ({lang})",part_tajweed:"Tajweed colours, page {page}",draft:"Draft, not yet checked",draft_by:"To be corrected, according to {by} ({date})",reviewed:"Reviewed by {by} ({date})",validated:"Validated by {by} ({date})",source:"From the publisher",reviewed_plain:"Reviewed",validated_plain:"Validated",outdated:"The text has changed since {by} checked it ({date}).",note:"Remark: {note}",review:"Validate this content",by:"Checked by",remark:"Remark (what has to be corrected\u2026)",set_reviewed:"Reviewed",set_validated:"Validated",set_draft:"To be corrected",set_error:"Could not be recorded.",language:"Language checked",choose:"Choose what to check",progress:"{done} of {total}",checked:"{done} checked",surah:"Surah",remaining_only:"Only what is left to check",all_done:"Everything is checked here.",empty:"Nothing available in this language.",previous:"Previous",next:"Next",back:"All contents",position:"{n} of {total}",explanation:"Explanation",notes_ar:"Notes on the Arabic text",not_allowed:"Only the administrators and the people chosen in Halaqa's options can validate.",not_loaded:"Halaqa is not set up.",error:"The contents could not be loaded."},fr:{title:"Validation des contenus",description:"V\xE9rifier les textes, les traductions et les couleurs du tajwid, un par un",lang_ar:"Arabe",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",module_fiqh:"Fiqh",module_hadith:"Hadith",module_tafsir:"Tafsir",module_tajweed:"Tajwid",theme_quran_com:"Couleurs Quran.com",theme_nuraniyah:"Couleurs Nuraniyah",theme_indonesia:"Couleurs indon\xE9siennes",part_arabic:"Texte arabe",part_translation:"Traduction ({lang})",part_tajweed:"Couleurs du tajwid, page {page}",draft:"Brouillon, pas encore v\xE9rifi\xE9",draft_by:"\xC0 corriger, selon {by} ({date})",reviewed:"Relu par {by} ({date})",validated:"Valid\xE9 par {by} ({date})",source:"Texte de l'\xE9diteur",reviewed_plain:"Relu",validated_plain:"Valid\xE9",outdated:"Le texte a chang\xE9 depuis la v\xE9rification de {by} ({date}).",note:"Remarque : {note}",review:"Valider ce contenu",by:"V\xE9rifi\xE9 par",remark:"Remarque (ce qui est \xE0 corriger\u2026)",set_reviewed:"Relu",set_validated:"Valid\xE9",set_draft:"\xC0 corriger",set_error:"L'enregistrement a \xE9chou\xE9.",language:"Langue v\xE9rifi\xE9e",choose:"Choisir ce qu'il faut v\xE9rifier",progress:"{done} sur {total}",checked:"{done} v\xE9rifi\xE9s",surah:"Sourate",remaining_only:"Seulement ce qui reste \xE0 v\xE9rifier",all_done:"Tout est v\xE9rifi\xE9 ici.",empty:"Rien de disponible dans cette langue.",previous:"Pr\xE9c\xE9dent",next:"Suivant",back:"Tous les contenus",position:"{n} sur {total}",explanation:"Explication",notes_ar:"Notes sur le texte arabe",not_allowed:"Seuls les administrateurs et les personnes choisies dans les options de Halaqa peuvent valider.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Les contenus n'ont pas pu \xEAtre charg\xE9s."},id:{title:"Pengesahan konten",description:"Memeriksa teks, terjemahan, dan warna tajwid satu per satu",lang_ar:"Arab",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",module_fiqh:"Fikih",module_hadith:"Hadis",module_tafsir:"Tafsir",module_tajweed:"Tajwid",theme_quran_com:"Warna Quran.com",theme_nuraniyah:"Warna Nuraniyah",theme_indonesia:"Warna Indonesia",part_arabic:"Teks Arab",part_translation:"Terjemahan ({lang})",part_tajweed:"Warna tajwid, halaman {page}",draft:"Draf, belum diperiksa",draft_by:"Perlu dikoreksi, menurut {by} ({date})",reviewed:"Dibaca ulang oleh {by} ({date})",validated:"Disahkan oleh {by} ({date})",source:"Teks dari penerbit",reviewed_plain:"Sudah dibaca ulang",validated_plain:"Disahkan",outdated:"Teks berubah sejak diperiksa oleh {by} ({date}).",note:"Catatan: {note}",review:"Sahkan konten ini",by:"Diperiksa oleh",remark:"Catatan (yang perlu dikoreksi\u2026)",set_reviewed:"Sudah dibaca ulang",set_validated:"Disahkan",set_draft:"Perlu dikoreksi",set_error:"Gagal disimpan.",language:"Bahasa yang diperiksa",choose:"Pilih yang akan diperiksa",progress:"{done} dari {total}",checked:"{done} diperiksa",surah:"Surah",remaining_only:"Hanya yang belum diperiksa",all_done:"Semua di sini sudah diperiksa.",empty:"Tidak ada yang tersedia dalam bahasa ini.",previous:"Sebelumnya",next:"Berikutnya",back:"Semua konten",position:"{n} dari {total}",explanation:"Penjelasan",notes_ar:"Catatan tentang teks Arab",not_allowed:"Hanya administrator dan orang yang dipilih dalam opsi Halaqa yang dapat mengesahkan.",not_loaded:"Halaqa belum diatur.",error:"Konten tidak dapat dimuat."},ar:{title:"\u0627\u0639\u062A\u0645\u0627\u062F \u0627\u0644\u0645\u062D\u062A\u0648\u0649",description:"\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0627\u062A \u0648\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F \u0648\u0627\u062D\u062F\u064B\u0627 \u0648\u0627\u062D\u062F\u064B\u0627",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",module_fiqh:"\u0627\u0644\u0641\u0642\u0647",module_hadith:"\u0627\u0644\u062D\u062F\u064A\u062B",module_tafsir:"\u0627\u0644\u062A\u0641\u0633\u064A\u0631",module_tajweed:"\u0627\u0644\u062A\u062C\u0648\u064A\u062F",theme_quran_com:"\u0623\u0644\u0648\u0627\u0646 Quran.com",theme_nuraniyah:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0646\u0648\u0631\u0627\u0646\u064A\u0629",theme_indonesia:"\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",part_arabic:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A",part_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 ({lang})",part_tajweed:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F\u060C \u0627\u0644\u0635\u0641\u062D\u0629 {page}",draft:"\u0645\u0633\u0648\u062F\u0629 \u0644\u0645 \u062A\u064F\u0631\u0627\u062C\u0639 \u0628\u0639\u062F",draft_by:"\u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u062A\u0635\u062D\u064A\u062D\u060C \u0628\u062D\u0633\u0628 {by} ({date})",reviewed:"\u0631\u0627\u062C\u0639\u0647 {by} ({date})",validated:"\u0627\u0639\u062A\u0645\u062F\u0647 {by} ({date})",source:"\u0646\u0635 \u0627\u0644\u0646\u0627\u0634\u0631",reviewed_plain:"\u0631\u064F\u0648\u062C\u0639",validated_plain:"\u0645\u0639\u062A\u0645\u062F",outdated:"\u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0646\u0635 \u0645\u0646\u0630 \u0623\u0646 \u0631\u0627\u062C\u0639\u0647 {by} ({date}).",note:"\u0645\u0644\u0627\u062D\u0638\u0629: {note}",review:"\u0627\u0639\u062A\u0645\u0627\u062F \u0647\u0630\u0627 \u0627\u0644\u0645\u062D\u062A\u0648\u0649",by:"\u0631\u0627\u062C\u0639\u0647",remark:"\u0645\u0644\u0627\u062D\u0638\u0629 (\u0645\u0627 \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u062A\u0635\u062D\u064A\u062D\u2026)",set_reviewed:"\u0631\u064F\u0648\u062C\u0639",set_validated:"\u0645\u0639\u062A\u0645\u062F",set_draft:"\u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u062A\u0635\u062D\u064A\u062D",set_error:"\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u062D\u0641\u0638.",language:"\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0645\u0631\u0627\u062C\u064E\u0639\u0629",choose:"\u0627\u062E\u062A\u0631 \u0645\u0627 \u062A\u0631\u064A\u062F \u0645\u0631\u0627\u062C\u0639\u062A\u0647",progress:"{done} \u0645\u0646 {total}",checked:"\u0631\u064F\u0648\u062C\u0639 {done}",surah:"\u0627\u0644\u0633\u0648\u0631\u0629",remaining_only:"\u0645\u0627 \u0628\u0642\u064A \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0641\u0642\u0637",all_done:"\u0631\u064F\u0648\u062C\u0639 \u0643\u0644 \u0634\u064A\u0621 \u0647\u0646\u0627.",empty:"\u0644\u0627 \u0634\u064A\u0621 \u0645\u062A\u0627\u062D \u0628\u0647\u0630\u0647 \u0627\u0644\u0644\u063A\u0629.",previous:"\u0627\u0644\u0633\u0627\u0628\u0642",next:"\u0627\u0644\u062A\u0627\u0644\u064A",back:"\u0643\u0644 \u0627\u0644\u0645\u062D\u062A\u0648\u0649",position:"{n} \u0645\u0646 {total}",explanation:"\u0627\u0644\u0634\u0631\u062D",notes_ar:"\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0639\u0644\u0649 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A",not_allowed:"\u0644\u0627 \u064A\u0639\u062A\u0645\u062F \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0625\u0644\u0627 \u0627\u0644\u0645\u0634\u0631\u0641\u0648\u0646 \u0648\u0627\u0644\u0623\u0634\u062E\u0627\u0635 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0648\u0646 \u0641\u064A \u062E\u064A\u0627\u0631\u0627\u062A \u062D\u0644\u0642\u0629.",not_loaded:"\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0644\u0642\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062D\u062A\u0648\u0649."}};function G(n,r,e={}){let t=(n||"en").split("-")[0],a=(ct[t]??ct.en)[r];for(let[s,o]of Object.entries(e))a=a.replace(`{${s}}`,()=>String(o));return a}var je=["validated","source"],ht="halaqa-validation-by",R=class extends y{constructor(){super(...arguments);this.items=[];this.expanded=!1;this._notes={};this._busy=!1;this._failed=!1;this._loaded=""}willUpdate(e){if(!e.has("items")&&!e.has("hass"))return;let t=JSON.stringify(this.items);!this.hass||t===this._loaded||(this._loaded=t,this._result=void 0,this._notes={},this._failed=!1,this._load(t))}async _load(e){if(!(!this.items.length||!this.hass))try{let t=await this.hass.callWS({type:"halaqa/validation/get",keys:[...new Set(this.items.map(a=>a.key))],languages:[...new Set(this.items.map(a=>a.language))]});e===this._loaded&&(this._result=t)}catch{}}_t(e,t){return G(this.hass?.locale?.language??this.hass?.language,e,t)}get _name(){return this._by??localStorage.getItem(ht)??this._result?.user_name??""}async _set(e,t){if(!this.hass)return;let a=this._loaded,s=`${e.key} ${e.language}`;this._busy=!0,this._failed=!1;try{let o=this._name.trim(),{state:d}=await this.hass.callWS({type:"halaqa/validation/set",...e,status:t,by:o,note:this._notes[s]??""});if(this._by!==void 0&&localStorage.setItem(ht,o),a===this._loaded&&this._result){let h={...this._result.states};h[e.key]={...h[e.key],[e.language]:d},this._result={...this._result,states:h},this._notes={...this._notes,[s]:""}}this.dispatchEvent(new CustomEvent("halaqa-validation-changed",{detail:{...e,state:d},bubbles:!0,composed:!0}))}catch{this._failed=!0}finally{this._busy=!1}}_label(e){return e.key.startsWith("tajweed:")?this._t("part_tajweed",{page:e.key.split(":")[2]}):e.language==="ar"?this._t("part_arabic"):this._t("part_translation",{lang:this._t(`lang_${e.language}`)})}_date(e){if(!e)return"\u2014";let t=new Date(`${e}T00:00:00`);return Number.isNaN(t.getTime())?e:t.toLocaleDateString(this.hass?.locale?.language??this.hass?.language)}_describe(e){let t={by:e.by??"",date:this._date(e.date)};return e.status==="source"?this._t("source"):e.status==="draft"?this._t(e.by?"draft_by":"draft",t):this._t(e.by?e.status:`${e.status}_plain`,t)}_renderState(e,t){let a=t.outdated;return i`<div class="state ${t.status}">
      ${t.trusted?"\u2713 ":""}${this._label(e)}${" \xB7 "}${this._describe(t)}
      ${t.note?i`<div class="note">${this._t("note",{note:t.note})}</div>`:l}
      ${a?i`<div class="note">
            ${this._t("outdated",{by:a.by??"\u2014",date:this._date(a.date)})}
          </div>`:l}
    </div>`}_renderForm(e){let t=[["validated","set_validated"],["reviewed","set_reviewed"],["draft","set_draft"]];return i`
      <label>
        <span>${this._t("by")}</span>
        <input
          type="text"
          maxlength="100"
          .value=${this._name}
          @input=${a=>this._by=a.target.value}
        />
      </label>
      ${e.map(([a,s])=>{let o=`${a.key} ${a.language}`;return i`<div class="part">
          ${this._renderState(a,s)}
          <textarea
            rows="1"
            maxlength="1000"
            aria-label=${this._t("remark")}
            placeholder=${this._t("remark")}
            .value=${this._notes[o]??""}
            @input=${d=>this._notes={...this._notes,[o]:d.target.value}}
          ></textarea>
          <div class="buttons">
            ${t.map(([d,h])=>i`<button
                  class=${d}
                  ?disabled=${this._busy}
                  @click=${()=>this._set(a,d)}
                >
                  ${this._t(h)}
                </button>`)}
          </div>
        </div>`})}
      ${this._failed?i`<div class="error">${this._t("set_error")}</div>`:l}
    `}render(){let e=this._result;if(!e)return l;let t=this.items.map(s=>[s,e.states[s.key]?.[s.language]]).filter(s=>!!s[1]);if(!t.length)return l;if(this.expanded&&e.can_validate)return this._renderForm(t);let a=t.filter(([,s])=>s.status==="validated"||s.status==="reviewed");return i`
      ${a.map(([s,o])=>this._renderState(s,o))}
      ${e.can_validate?i`<details>
            <summary>${this._t("review")}</summary>
            ${this._renderForm(t)}
          </details>`:l}
    `}};R.styles=S`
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
  `,c([f({attribute:!1})],R.prototype,"hass",2),c([f({attribute:!1})],R.prototype,"items",2),c([f({type:Boolean})],R.prototype,"expanded",2),c([u()],R.prototype,"_result",2),c([u()],R.prototype,"_by",2),c([u()],R.prototype,"_notes",2),c([u()],R.prototype,"_busy",2),c([u()],R.prototype,"_failed",2),R=c([w("halaqa-validation")],R);var ut=["ar","fr","en","id"],pt="Halaqa Amiri Quran",Ot=28;function Dt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),r=document.createElement("style");r.id="halaqa-font",r.textContent=`@font-face{font-family:"${pt}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(r)}var z=class extends y{constructor(){super(...arguments);this._busy=!1;this._showLegend=!1;this._translations={};this._request=0}static getConfigElement(){return document.createElement("halaqa-khatm-card-editor")}static getStubConfig(){return{show_legend:!0}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");H(e);let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation||this._config?.tafsir!==e.tafsir||this._config?.tafsir_lang!==e.tafsir_lang;this._config=e,this._showLegend=e.show_legend!==!1,t&&this.hass&&(this._page=void 0,this._load())}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Dt()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;let t=this._lang;if(t!==this._translationsLang&&(this._translationsLang=t,this._loadTranslations(t)),!this._data&&!this._error&&!this._busy){this._load();return}let a=this._data?.learner?.progress_entity_id,s=a?this.hass.states[a]?.last_updated:void 0;s&&this._progressStamp&&s!==this._progressStamp&&this._load(this._page),this._progressStamp=s}get _lang(){return Pe(this.hass?.locale?.language??this.hass?.language)}get _tafsirLang(){let e=this._config?.tafsir_lang;if(e&&ut.includes(e))return e;let t=this._lang;return ut.includes(t)?t:"ar"}_t(e,t){return b(this._lang,e,t)}async _loadTranslations(e){try{let t=await this.hass.callWS({type:"frontend/get_translations",language:e,category:"selector",integration:["halaqa"]});this._translations=t.resources}catch{this._translations={}}}_ruleName(e){return this._translations[`component.halaqa.selector.tajweed_rule.options.${e}`]??e}async _load(e){if(!this.hass||!this._config)return;this._busy=!0;let t=++this._request;try{let a={type:"halaqa/page"};e&&(a.page=e),this._config.learner&&(a.subentry_id=this._config.learner),this._config.theme&&(a.theme=this._config.theme),this._config.translation&&(a.translation=this._config.translation),this._config.tafsir&&(a.tafsir=this._config.tafsir,a.tafsir_lang=this._tafsirLang),this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let s=await this.hass.callWS(a);if(t!==this._request)return;let o=this._data?.page!==s.page;this._data=s,this._page=s.page,o&&(await this.updateComplete,this.shadowRoot?.querySelector(".page")?.scrollTo({top:0})),this._error=void 0,this._pollTranslation(s);let d=s.learner?.progress_entity_id;this._progressStamp=d?this.hass.states[d]?.last_updated:void 0}catch(a){if(t!==this._request)return;let s=a?.code;this._error=s==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_pollTranslation(e){window.clearTimeout(this._poll),(e.translation?.state==="downloading"||e.translation?.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._load(this._page)},3e3))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}_go(e){!this._data||e<1||e>this._data.page_count||this._load(e)}async _markRead(){let e=this._data;if(!this.hass||!e?.learner)return;let t=e.page,a={to_page:t};this._config?.learner&&e.learner.device_id&&(a.device_id=e.learner.device_id);let s=e.learner.khatm?.portion_to_page??t,o=Math.min(t<s?t+1:t,e.page_count);this._page=o,this._busy=!0;try{await this.hass.callService("halaqa","mark_read",a),await this._load(o)}finally{this._busy=!1}}render(){if(!this._config||!this.hass)return l;if(this._error)return i`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._data;if(!e)return i`<ha-card><div class="message">…</div></ha-card>`;let t=e.theme,a=Number(this._config.font_size)||Ot,s=Number(this._config.height)||0,o=[`--halaqa-font-size:${a}px`,s?`--halaqa-page-height:${s}px`:"",t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";");return i`
      <ha-card>
        ${this._renderTitle(e)} ${this._renderHeader(e)}
        <div class="page ${t.background?"themed":""}" style=${o}>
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
    `}_renderTitle(e){let t=e.learner,a=T(this._config);if(a==="none")return l;let s=t?.khatm,o=s?(this._index?.surahs??[]).filter(d=>d.end_page<=s.position).length:0;return i`<div class="top">
      ${a==="progress"?l:i`<div class="title">
            ${this._t("title")}${t&&a==="full"?i` · ${t.name}`:l}
          </div>`}
      ${s?i`<div class="sub">
            ${this._t("progress",{surahs:o,pct:s.progress.toFixed(1)})}
          </div>`:l}
    </div>`}_renderHeader(e){let t=this._index,a=e.verses[0]?.surah??e.chapters[0]?.number,s=Array.from({length:e.page_count},(d,h)=>h+1),o=d=>this._go(Number(d.target.value));return i`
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
            ${(t?.juz_start_pages??[]).map((d,h)=>i`<option value=${d} ?selected=${h+1===e.juz}>
                ${h+1}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${this._t("page")}</span>
          <select @change=${o}>
            ${s.map(d=>i`<option value=${d} ?selected=${d===e.page}>${d}</option>`)}
          </select>
        </label>
      </div>
    `}_color(e){return e[1]?this._data.theme.colors[e[1]]??null:null}_renderRuns(e){return e.map(t=>{let a=this._color(t);return a?i`<span class="r" style="color:${a}" title=${this._ruleName(t[1])}
            >${t[0]}</span
          >`:t[0]})}_renderVerses(e){let t=e.translation;if(t?.state==="ready"&&t.verses)return this._renderBilingual(e,t.verses);if(e.tafsir){let s=t&&t.state!=="ready"?i`<div class="tr-notice ${t.state==="error"?"warn":""}">
              ${t.state==="error"?this._t("translation_error"):this._t("downloading",{progress:t.progress??0,total:t.total??114})}
            </div>`:l;return i`${s}${this._renderBilingual(e)}`}let a=t?.state==="downloading"||t?.state==="missing"?i`<div class="tr-notice">
            ${this._t("downloading",{progress:t.progress??0,total:t.total??114})}
          </div>`:t?.state==="error"?i`<div class="tr-notice warn">${this._t("translation_error")}</div>`:l;return i`${a}${this._renderMushaf(e)}`}_tafsirPlaces(e){let t=new Map,a=new Map;for(let s of e.verses)a.set(s.surah,Math.max(a.get(s.surah)??0,s.ayah));for(let s of e.tafsir?.entries??[]){let o=Math.min(s.to,a.get(s.surah)??s.to),d=`${s.surah}:${o}`;t.set(d,[...t.get(d)??[],s])}return t}_renderTafsir(e){let t=e.lang==="ar",a=e.from===e.to?this._t("tafsir_verse",{from:e.from}):this._t("tafsir_verses",{from:e.from,to:e.to}),s=i`
      ${e.reviewed?l:i`<p class="machine">${this._t("machine_translation")}</p>`}
      <p class="tafsir-text" lang=${e.lang} dir=${t?"rtl":"ltr"}>${e.text}</p>
    `;return i`<details
      class="tafsir"
      ?open=${this._config?.tafsir_display==="expanded"}
    >
      <summary>
        ${a}${e.reviewed?l:i` <span class="badge">${this._t("machine_badge")}</span>`}
      </summary>
      ${s}
    </details>`}_renderBilingual(e,t){let a=new Map(e.chapters.map(g=>[g.number,g])),s=e.translation?.info?.language??"",o=this._tafsirPlaces(e),d=e.tafsir?.fallback??[],h=e.tafsir?.state==="error"?i`<div class="tr-notice warn">${this._t("tafsir_error")}</div>`:d.length?i`<div class="tr-notice">${this._t("tafsir_fallback")}</div>`:l;return i`${h}${e.verses.map((g,m)=>{let[p,_]=t?.[m]??["",""];return i`
        ${g.ayah===1?this._renderSurahStart(g,a.get(g.surah)?.name_ar):l}
        <div class="bi">
          <p class="text" lang="ar" dir="rtl">
            ${this._renderHizbStart(e,g)}${this._renderRuns(g.segments)}<span class="ayah-end"
              >&nbsp;۝${N(g.ayah)}</span
            >
          </p>
          ${t?i`<p class="tr" lang=${s} dir="ltr">
                <span class="tr-num">${g.surah}:${g.ayah}</span> ${p}
              </p>`:l}
          ${_?i`<details class="notes" lang=${s} dir="ltr">
                <summary>${this._t("footnotes")}</summary>
                <p>${_}</p>
              </details>`:l}
          ${(o.get(`${g.surah}:${g.ayah}`)??[]).map($=>this._renderTafsir($))}
        </div>
      `})}`}_renderMushaf(e){let t=new Map(e.chapters.map(d=>[d.number,d])),a=[],s=[],o=()=>{s.length&&a.push(i`<p class="text" lang="ar" dir="rtl">${s}</p>`),s=[]};for(let d of e.verses)d.ayah===1&&(o(),a.push(this._renderSurahStart(d,t.get(d.surah)?.name_ar))),s.push(i`<span class="verse">${this._renderHizbStart(e,d)}${this._renderRuns(d.segments)}<span class="ayah-end"
              >&nbsp;۝${N(d.ayah)}</span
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
    `}_renderActions(e){let t=e.learner;if(!t)return i`<div class="hint">${this._t("no_learner")}</div>`;let a=t.khatm;if(!a)return l;let s;a.finished?s=this._t("khatm_done"):a.done_today?s=`\u2713 ${this._t("portion_done")}`:a.unit==="hizb"?s=this._hizbPortion(a):a.portion_from_page===a.portion_to_page?s=this._t("portion_one",{from:a.portion_from_page??""}):s=this._t("portion",{from:a.portion_from_page??"",to:a.portion_to_page??""});let o=e.page<=a.position,d=o&&!a.done_today&&e.page===a.next_page;return i`
      <div class="actions">
        <div class="status">
          ${T(this._config)==="full"?i`<span>${t.name}</span>`:l}
          <span>${s}</span>
          <span class="pct">${a.progress.toFixed(1)} %</span>
        </div>
        ${d?i`<button
              class="primary"
              ?disabled=${this._busy}
              @click=${()=>this._go(e.page+1)}
            >
              ${this._t("hizb_continue",{hizb:Object.values(e.hizb_starts)[0]??""})}
            </button>`:o?i`<div class="read">✓ ${this._t("already_read")}</div>`:i`<button
                class="primary"
                ?disabled=${this._busy}
                @click=${()=>this._markRead()}
              >
                ${e.page>a.position+1?this._t("mark_read_to",{page:e.page}):this._t("mark_read")}
              </button>`}
      </div>
    `}_hizbPortion(e){let[t,a]=[e.portion_from_unit??"",e.portion_to_unit??""];return this._t(e.portion_from_verse?"portion_hizb":"portion_hizb_rest",{units:t===a?t:`${t}\u2013${a}`,start:e.portion_from_verse??"",from:e.portion_from_page??"",end:e.portion_to_verse??"",to:e.portion_to_page??""})}_renderHizbStart(e,t){let a=e.hizb_starts[`${t.surah}:${t.ayah}`];return!a||e.learner?.khatm?.unit!=="hizb"?l:i`<span class="hizb" lang=${this._lang} dir="auto"
      >${this._t("hizb")} ${a}</span
    > `}_renderRecorder(e){let t=e.learner;return this._config?.recording===!1||!t?l:i`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"khatm"}
        .subentryId=${this._config?.learner}
        .passageKey=${`quran:page:${e.page}`}
        .learnerName=${t.name}
      ></halaqa-recorder>
    </div>`}_legendEntries(e){let t=new Map;for(let[a,s]of Object.entries(e.theme.colors)){if(!s)continue;let o=t.get(s)??[],d=this._ruleName(a);o.includes(d)||o.push(d),t.set(s,o)}return[...t.entries()]}_renderLegend(e){let t=this._legendEntries(e),a=e.theme;return i`
      <details class="legend" ?open=${this._showLegend}>
        <summary>${this._t("legend")}</summary>
        ${t.length?i`<ul style=${a.background?`background:${a.background}`:""}>
              ${t.map(([s,o])=>i`<li>
                  <span class="swatch" style="background:${s}"></span>
                  <span
                    class="label"
                    style=${a.text_color?`color:${a.text_color}`:""}
                    title=${a.legend[s]??""}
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
        ${e.tafsir?i`<p>
                ${this._t("tafsir_credit",{title:e.tafsir.info.title,author:e.tafsir.info.author,source:e.tafsir.info.source,licence:e.tafsir.info.licence})}
                <a href=${e.tafsir.info.source_url} target="_blank" rel="noreferrer"
                  >${e.tafsir.info.source}</a
                >
              </p>
              <p>${this._t("tafsir_translation_credit")}</p>`:l}
        <p class="warn">${this._t("generated")}</p>
      </details>
    `}};z.styles=S`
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
      font-family: "${E(pt)}", "Amiri Quran", "Amiri", serif;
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
  `,c([f({attribute:!1})],z.prototype,"hass",2),c([u()],z.prototype,"_config",2),c([u()],z.prototype,"_data",2),c([u()],z.prototype,"_error",2),c([u()],z.prototype,"_busy",2),c([u()],z.prototype,"_showLegend",2),c([u()],z.prototype,"_translations",2),c([u()],z.prototype,"_index",2),z=c([w("halaqa-khatm-card")],z);customElements.define("halaqa-card",class extends z{});window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-khatm-card")||window.customCards.push({type:"halaqa-khatm-card",name:"Halaqa Khatm",get description(){let n=document.querySelector("home-assistant")?.hass;return b(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var qe={en:{listen:"Listen",stop:"Stop",listen_browser:"Listen here",audio_error:"The audio could not be played in this browser.",audio_credit:"Audio: EveryAyah.com, verse by verse.",media_player:"Speaker for \xAB Listen \xBB (default: the hifz speaker)",description:"Memorize the Quran: today's new passages and spaced reviews.",today:"Today",new:"New",review:"Review",overdue:"{days} d late",stage_learning:"learning",stage_young:"consolidating",stage_mature:"well known",verses:"verses {from}\u2013{to}",whole:"whole surah",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite from memory, starting with:",memorized:"Memorized",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hifz is done",next_review:"Next review: {date}",plan_finished:"The whole Quran is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{surahs} surahs \xB7 {pct} % of the Quran",reviewed:"{count} recited today",no_learner:"You do not follow the hifz yet: add a \xAB Hifz \xBB device in the integration settings.",not_loaded:"Halaqa is not set up.",error:"Could not load the hifz.",sources:"Sources",learner:"Learner (default: the logged-in user)",theme:"Tajweed colours (default: the learner's theme)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",browse:"Read a surah",back_today:"Back to today's work",close:"Close"},fr:{listen:"\xC9couter",stop:"Arr\xEAter",listen_browser:"\xC9couter ici",audio_error:"L'audio n'a pas pu \xEAtre lu dans ce navigateur.",audio_credit:"Audio : EveryAyah.com, verset par verset.",media_player:"Enceinte pour \xAB \xC9couter \xBB (par d\xE9faut : celle du hifz)",description:"M\xE9moriser le Coran : les nouveaux passages du jour et les r\xE9visions espac\xE9es.",today:"Aujourd'hui",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",stage_learning:"en apprentissage",stage_young:"en consolidation",stage_mature:"bien ancr\xE9",verses:"versets {from} \xE0 {to}",whole:"sourate enti\xE8re",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez de m\xE9moire, en commen\xE7ant par :",memorized:"M\xE9moris\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Hifz du jour termin\xE9",next_review:"Prochaine r\xE9vision : {date}",plan_finished:"Tout le Coran est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{surahs} sourates \xB7 {pct} % du Coran",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",no_learner:"Vous ne suivez pas encore le hifz : ajoutez un \xE9quipement \xAB Hifz \xBB dans les param\xE8tres de l'int\xE9gration.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le hifz.",sources:"Sources",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",theme:"Couleurs du tajwid (par d\xE9faut : le th\xE8me de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",browse:"Lire une sourate",back_today:"Revenir au programme du jour",close:"Fermer"},id:{listen:"Dengarkan",stop:"Hentikan",listen_browser:"Dengarkan di sini",audio_error:"Audio tidak dapat diputar di peramban ini.",audio_credit:"Audio: EveryAyah.com, per ayat.",media_player:"Speaker untuk \xAB Dengarkan \xBB (bawaan: speaker hifz)",description:"Menghafal Al-Qur'an: bagian baru hari ini dan murajaah berjarak.",today:"Hari ini",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",stage_learning:"sedang dihafal",stage_young:"sedang dikuatkan",stage_mature:"sudah kuat",verses:"ayat {from}\u2013{to}",whole:"satu surah",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Baca dari hafalan, dimulai dengan:",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hifz hari ini selesai",next_review:"Murajaah berikutnya: {date}",plan_finished:"Seluruh Al-Qur'an ada dalam murajaah Anda. Masya Allah!",progress:"{surahs} surah \xB7 {pct} % Al-Qur'an",reviewed:"{count} disetor hari ini",no_learner:"Anda belum mengikuti hifz: tambahkan perangkat \xAB Hifz \xBB di pengaturan integrasi.",not_loaded:"Halaqa belum diatur.",error:"Gagal memuat hifz.",sources:"Sumber",learner:"Santri (bawaan: pengguna yang masuk)",theme:"Warna tajwid (bawaan: tema santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (baca dari hafalan)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",browse:"Baca surah",back_today:"Kembali ke program hari ini",close:"Tutup"},ar:{listen:"\u0627\u0633\u062A\u0645\u0627\u0639",stop:"\u0625\u064A\u0642\u0627\u0641",listen_browser:"\u0627\u0633\u062A\u0645\u0627\u0639 \u0647\u0646\u0627",audio_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u0648\u062A \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D.",audio_credit:"\u0627\u0644\u0635\u0648\u062A: EveryAyah.com\u060C \u0622\u064A\u0629 \u0628\u0622\u064A\u0629.",media_player:"\u0645\u0643\u0628\u0651\u0631 \u0627\u0644\u0635\u0648\u062A \u0644\u0632\u0631 \xAB \u0627\u0633\u062A\u0645\u0627\u0639 \xBB (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0645\u0643\u0628\u0651\u0631 \u0635\u0648\u062A \u0627\u0644\u062D\u0641\u0638)",description:"\u062D\u0641\u0638 \u0627\u0644\u0642\u0631\u0622\u0646: \u0645\u0642\u0627\u0637\u0639 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u062A\u0628\u0627\u0639\u062F\u0629.",today:"\u0627\u0644\u064A\u0648\u0645",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",stage_learning:"\u0642\u064A\u062F \u0627\u0644\u062D\u0641\u0638",stage_young:"\u0642\u064A\u062F \u0627\u0644\u062A\u062B\u0628\u064A\u062A",stage_mature:"\u0645\u062A\u0642\u0646",verses:"\u0627\u0644\u0622\u064A\u0627\u062A {from}\u2013{to}",whole:"\u0627\u0644\u0633\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0651\u0639 \u0645\u0646 \u062D\u0641\u0638\u0643\u060C \u0628\u062F\u0621\u064B\u0627 \u0628\u0640:",memorized:"\u062D\u064F\u0641\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u0651\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u064F\u0646\u062C\u0632 \u062D\u0641\u0638 \u0627\u0644\u064A\u0648\u0645",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",plan_finished:"\u0627\u0644\u0642\u0631\u0622\u0646 \u0643\u0644\u0647 \u0641\u064A \u0645\u0631\u0627\u062C\u0639\u062A\u0643. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{surahs} \u0633\u0648\u0631\u0629 \xB7 {pct} % \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u062D\u0641\u0638 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u0641\u0638 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0641\u0638.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",theme:"\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062A\u062C\u0648\u064A\u062F (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0633\u0645\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",browse:"\u0642\u0631\u0627\u0621\u0629 \u0633\u0648\u0631\u0629",back_today:"\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u064A\u0648\u0645",close:"\u0625\u063A\u0644\u0627\u0642"}};function Kt(n){let r=(n||"en").split("-")[0];return r in qe?r:"en"}function le(n,r,e={}){let t=qe[Kt(n)][r]??qe.en[r];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var Ne="Halaqa Amiri Quran",gt=28,Bt=["quran_com","nuraniyah","indonesia"],Wt=3;function Gt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),r=document.createElement("style");r.id="halaqa-font",r.textContent=`@font-face{font-family:"${Ne}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(r)}var x=class extends y{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._audioError=!1;this._queue=[];this._request=0;this._surahLabel=e=>{let t=this._status?.surahs[String(e)];return t?(this._lang??"").startsWith("ar")?t.name_ar:t.name:String(e)}}static getConfigElement(){return document.createElement("halaqa-hifz-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");H(e);let t=this._config?.learner!==e.learner||this._config?.theme!==e.theme||this._config?.translation!==e.translation;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Gt()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll),this._stopLocal()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return le(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hifz/status"};this._config.learner&&(t.subentry_id=this._config.learner);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let s=a.learner?.due_entity_id;this._stamp=s?this.hass.states[s]?.last_updated:void 0,this._index||(this._index=await this.hass.callWS({type:"halaqa/index"}));let o=this._items();!this._browse&&!o.some(d=>d.key===this._selected)&&await this._select(o[0]?.key)}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.key===e)}async _select(e){e!==this._local?.key&&this._stopLocal(),this._browse=void 0,this._selected=e,this._passage=void 0,this._hidden=!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadPassage()}async _loadPassage(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hifz/passage",key:e};this._config?.theme&&(t.theme=this._config.theme),this._config?.translation&&(t.translation=this._config.translation);try{let a=await this.hass.callWS(t);if(this._selected!==e)return;this._passage=a;let s=a.translation?.state;(s==="downloading"||s==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadPassage()},3e3))}catch{this._error="error"}}async _openPage(e){if(!this.hass||!(e>=1))return;window.clearTimeout(this._poll);let t={type:"halaqa/page",page:e},a=this._config?.theme??this._status?.learner?.tajweed_theme;a&&(t.theme=a),this._config?.translation&&(t.translation=this._config.translation),this._selected=void 0,this._passage=void 0,this._stopLocal();try{let s=await this.hass.callWS(t);this._browse=s;let o=s.translation?.state;(o==="downloading"||o==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._browse?.page===e&&this._openPage(e)},3e3))}catch{this._error="error"}}get _player(){return this._config?.media_player||this._status?.learner?.media_player||void 0}_playButtons(e){return i`${this._player?this._playing===e?i`<button class="link" @click=${()=>this._stop()}>■ ${this._t("stop")}</button>`:i`<button class="link" @click=${()=>this._listen(e)}>
            ▶ ${this._t("listen")}
          </button>`:l}
    ${this._local?.key===e?i`<button class="link" @click=${()=>this._stopLocal()}>
          ■ ${this._t("stop")} (${this._local.index+1}/${this._local.total})
        </button>`:i`<button class="link" @click=${()=>this._listenLocal(e)}>
          🎧 ${this._t("listen_browser")}
        </button>`}`}_pageKey(e){let t=new Map;for(let g of e.verses)t.set(g.surah,[...t.get(g.surah)??[],g.ayah]);let a=this._browseSurah;(!a||!t.has(a))&&(a=[...t.entries()].sort((g,m)=>m[1].length-g[1].length)[0]?.[0]);let s=a?t.get(a):void 0;if(!a||!s?.length)return;let o=Math.min(...s),d=Math.max(...s),h=this._status?.surahs[String(a)]?.ayahs;return o===1&&d===h?`quran:surah:${a}`:`quran:range:${a}:${o}-${a}:${d}`}_passageLabel(e){let t=e.match(/^quran:(?:surah:(\d+)|range:(\d+):(\d+)-\d+:(\d+))$/);if(!t)return"";let a=Number(t[1]??t[2]),s=this._status?.surahs[String(a)]?.name??String(a);return t[1]?`${s} \xB7 ${this._t("whole")}`:`${s} \xB7 ${this._t("verses",{from:t[3],to:t[4]})}`}async _listen(e=this._selected){let t=this._player;if(!this.hass||!e||!t)return;let a={item:e,media_player:t},s=this._status?.learner;this._config?.learner&&s?.device_id&&(a.device_id=s.device_id);try{await this.hass.callService("halaqa","play",a),this._playing=e}catch{this._playing=void 0}}async _listenLocal(e=this._selected){if(!this.hass||!e)return;this._stopLocal();let t={type:"halaqa/hifz/playlist",key:e};this._config?.learner&&(t.subentry_id=this._config.learner);try{let a=await this.hass.callWS(t);if(!a.urls.length)return;this._queue=a.urls,this._audio=new Audio,this._audio.addEventListener("ended",()=>this._playLocal((this._local?.index??0)+1)),this._audio.addEventListener("error",()=>{this._audioError=!0,this._stopLocal()}),this._audioError=!1,this._local={key:e,index:0,total:a.urls.length},this._playLocal(0)}catch{this._audioError=!0,this._stopLocal()}}_playLocal(e){let t=this._audio;if(!(!t||!this._local)){if(e>=this._queue.length){this._stopLocal();return}this._local={...this._local,index:e},t.src=this._queue[e],t.play().catch(()=>{this._audioError=!0,this._stopLocal()})}}_stopLocal(){this._audio&&(this._audio.pause(),this._audio.removeAttribute("src"),this._audio=void 0),this._queue=[],this._local=void 0}async _stop(){let e=this._player;this._playing=void 0,this.hass&&e&&await this.hass.callService("halaqa","stop",{media_player:e})}async _grade(e){let t=this._selected;if(!this.hass||!t)return;let a={type:"halaqa/hifz/review",key:t,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,await this._load()}finally{this._busy=!1}}_recorder(e,t="free"){let a=this._status?.learner;return this._config?.recording===!1||!a?l:i`<halaqa-recorder
      .hass=${this.hass}
      .module=${"hifz"}
      .subentryId=${this._config?.learner}
      .passageKey=${e}
      .kind=${t}
      .learnerName=${a.name}
      .surahName=${this._surahLabel}
      .ustadhPhone=${a.ustadh_phone}
      .shareOriginal=${this._config?.share_original===!0}
    ></halaqa-recorder>`}_validation(e,t){return i`<halaqa-validation
      .hass=${this.hass}
      .items=${t.map(a=>({key:`tajweed:${e.id}:${a}`,language:"ar"}))}
    ></halaqa-validation>`}_surahName(e){let t=this._status?.surahs[String(e)];return t?`${t.name_ar} \xB7 ${t.name}`:String(e)}_range(e){let t=this._status?.surahs[String(e.surah)]?.ayahs;return e.from_ayah===1&&e.to_ayah===t?this._t("whole"):this._t("verses",{from:e.from_ayah,to:e.to_ayah})}render(){if(!this._config||!this.hass)return l;if(this._error)return i`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return i`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner;if(!t)return i`<ha-card><div class="message">${this._t("no_learner")}</div></ha-card>`;let a=T(this._config);return i`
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
        ${t.map(a=>{let s=e.new.some(o=>o.key===a.key);return i`<li>
            <button
              class="item ${a.key===this._selected?"selected":""}"
              @click=${()=>this._select(a.key)}
            >
              <span class="badge ${s?"new":""}"
                >${s?this._t("new"):this._t("review")}</span
              >
              <span class="name" lang="ar">${this._surahName(a.surah)}</span>
              <span class="range">${this._range(a)}</span>
              ${!s&&a.overdue_days?i`<span class="late">${this._t("overdue",{days:a.overdue_days})}</span>`:l}
            </button>
          </li>`})}
      </ul>
    `}_renderBrowse(e){let t=this._index;if(!t)return l;let a=this._browse?.page,s=this._browse?this._pageKey(this._browse):void 0,o=s?Number(s.split(":")[2]):void 0,d=this._browse?.juz,h=new Set(e.memorized_surahs),g=_=>{this._browseSurah=void 0,this._openPage(Number(_.target.value))},m=_=>{let $=Number(_.target.value),A=t.surahs.find(ce=>ce.number===$)?.start_page;A&&(this._browseSurah=$,this._openPage(A))},p=Array.from({length:t.page_count},(_,$)=>$+1);return i`<div class="browse">
      <div class="sub">${this._t("browse")}</div>
      <div class="menus">
        <label class="menu surah-menu">
          <span>${b(this._lang,"surah")}</span>
          <select @change=${m}>
            <option value="" ?selected=${!o}>—</option>
            ${t.surahs.map(_=>i`<option value=${_.number} ?selected=${_.number===o}>
                ${h.has(_.number)?"\u2713 ":""}${_.number}. ${_.name_ar} · ${_.name}
              </option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${b(this._lang,"juz")}</span>
          <select @change=${g}>
            <option value="" ?selected=${!d}>—</option>
            ${t.juz_start_pages.map((_,$)=>i`<option value=${_} ?selected=${$+1===d}>${$+1}</option>`)}
          </select>
        </label>
        <label class="menu">
          <span>${b(this._lang,"page")}</span>
          <select @change=${g}>
            <option value="" ?selected=${!a}>—</option>
            ${p.map(_=>i`<option value=${_} ?selected=${_===a}>${_}</option>`)}
          </select>
        </label>
      </div>
    </div>`}_style(e){return[`--halaqa-font-size:${Number(this._config?.font_size)||gt}px`,e.background?`--halaqa-page-bg:${e.background}`:"",e.text_color?`--halaqa-text:${e.text_color}`:""].join(";")}_renderPage(e){let t=this._pageKey(e),a=e.theme,s=e.translation,o=s?.info?.language??"",d=s?.state==="ready"?s.verses:void 0;return i`<div class="passage">
      <div class="page" style=${this._style(a)}>
        ${e.verses.map((h,g)=>{let m=h.ayah===1?i`<div class="surah-banner" lang="ar" dir="rtl">
                سُورَةُ ${this._status?.surahs[String(h.surah)]?.name_ar??""}
              </div>
              ${h.basmala?i`<div class="basmala" lang="ar" dir="rtl">${this._runs(a,h.basmala)}</div>`:l}`:l,[p,_]=d?.[g]??["",""];return i`${m}
            <div class=${d?"bi":"flow"}>
              <p class="text" lang="ar" dir="rtl">
                ${this._runs(a,h.segments)}<span class="ayah-end"
                  >&nbsp;۝${N(h.ayah)}</span
                >
              </p>
              ${d?i`<p class="tr" lang=${o} dir="ltr">
                      <span class="tr-num">${h.surah}:${h.ayah}</span> ${p}
                    </p>
                    ${_?i`<details class="notes" lang=${o} dir="ltr">
                          <summary>${b(this._lang,"footnotes")}</summary>
                          <p>${_}</p>
                        </details>`:l}`:l}
            </div>`})}
      </div>
      ${s?.state==="downloading"||s?.state==="missing"?i`<div class="sub">
            ${b(this._lang,"downloading",{progress:s.progress??0,total:s.total??114})}
          </div>`:l}
      ${t?i`<div class="tools">
            <span class="sub">${this._passageLabel(t)}</span>
            ${this._playButtons(t)}
          </div>
          ${this._recorder(t)}`:l}
      ${this._audioError?i`<div class="sub warn center">${this._t("audio_error")}</div>`:l}
      ${this._validation(e.theme,[e.page])}
      <div class="tools">
        ${e.page>1?i`<button class="link" @click=${()=>this._openPage(e.page-1)}>
              ‹ ${b(this._lang,"previous")}
            </button>`:l}
        ${this._items().length?i`<button class="link" @click=${()=>this._select(this._items()[0]?.key)}>
              ${this._t("back_today")}
            </button>`:i`<button class="link" @click=${()=>this._browse=void 0}>
              ${this._t("close")}
            </button>`}
        ${e.page<e.page_count?i`<button class="link" @click=${()=>this._openPage(e.page+1)}>
              ${b(this._lang,"next")} ›
            </button>`:l}
      </div>
    </div>`}_color(e,t){return t[1]?e.colors[t[1]]??null:null}_runs(e,t){return t.map(a=>{let s=this._color(e,a);return s?i`<span style="color:${s}">${a[0]}</span>`:a[0]})}_cue(e){return e.segments.map(a=>a[0]).join("").split(" ").slice(0,Wt).join(" ")+" \u2026"}_renderPassage(){let e=this._passage;if(!this._selected)return l;if(!e)return i`<div class="message">…</div>`;let t=e.theme,s=[`--halaqa-font-size:${Number(this._config?.font_size)||gt}px`,t.background?`--halaqa-page-bg:${t.background}`:"",t.text_color?`--halaqa-text:${t.text_color}`:""].join(";"),o=this._isNew(this._selected),d=e.verses[0],h=e.translation,g=h?.info?.language??"",m=h?.state==="ready"?h.verses:void 0;return i`
      <div class="passage">
        ${this._hidden&&d?i`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="text" lang="ar" dir="rtl" style=${s}>${this._cue(d)}</p>
            </div>`:i`<div class="page" style=${s}>
              ${d?.basmala?i`<div class="basmala" lang="ar" dir="rtl">
                    ${this._runs(t,d.basmala)}
                  </div>`:l}
              ${m?e.verses.map((p,_)=>{let[$,A]=m[_]??["",""];return i`<div class="bi">
                      <p class="text" lang="ar" dir="rtl">
                        ${this._runs(t,p.segments)}<span class="ayah-end"
                          >&nbsp;۝${N(p.ayah)}</span
                        >
                      </p>
                      <p class="tr" lang=${g} dir="ltr">
                        <span class="tr-num">${p.surah}:${p.ayah}</span> ${$}
                      </p>
                      ${A?i`<details class="notes" lang=${g} dir="ltr">
                            <summary>${b(this._lang,"footnotes")}</summary>
                            <p>${A}</p>
                          </details>`:l}
                    </div>`}):i`<p class="text" lang="ar" dir="rtl">
                    ${e.verses.map(p=>i`<span>${this._runs(t,p.segments)}<span class="ayah-end"
                            >&nbsp;۝${N(p.ayah)}</span
                          ></span>
                          `)}
                  </p>`}
            </div>
            ${h?.state==="downloading"||h?.state==="missing"?i`<div class="sub">
                  ${b(this._lang,"downloading",{progress:h.progress??0,total:h.total??114})}
                </div>`:h?.state==="error"?i`<div class="sub warn">${b(this._lang,"translation_error")}</div>`:l}`}
        <div class="tools">
          <button class="link" @click=${()=>this._hidden=!this._hidden}>
            ${this._hidden?this._t("show_text"):this._t("hide_text")}
          </button>
          ${this._selected?this._playButtons(this._selected):l}
        </div>
        ${this._audioError?i`<div class="sub warn center">${this._t("audio_error")}</div>`:l}
        ${this._recorder(this._selected,o?"new":"review")}
        ${this._validation(t,e.pages)}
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
              ${b(this._lang,"translation_credit",{title:this._passage.translation.info.title,version:this._passage.translation.info.version??"?",source:this._passage.translation.info.source})}
              <a href=${this._passage.translation.info.source_url} target="_blank" rel="noreferrer"
                >${this._passage.translation.info.source}</a
              >
            </p>`:l}
        <p>${this._t("audio_credit")}</p>
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};x.styles=S`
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
      font-family: "${E(Ne)}", "Amiri Quran", "Amiri", serif;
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
      font-family: "${E(Ne)}", "Amiri Quran", "Amiri", serif;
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
  `,c([f({attribute:!1})],x.prototype,"hass",2),c([u()],x.prototype,"_config",2),c([u()],x.prototype,"_status",2),c([u()],x.prototype,"_passage",2),c([u()],x.prototype,"_selected",2),c([u()],x.prototype,"_hidden",2),c([u()],x.prototype,"_error",2),c([u()],x.prototype,"_busy",2),c([u()],x.prototype,"_playing",2),c([u()],x.prototype,"_local",2),c([u()],x.prototype,"_audioError",2),c([u()],x.prototype,"_browse",2),c([u()],x.prototype,"_index",2),x=c([w("halaqa-hifz-card")],x);var F=class extends y{constructor(){super(...arguments);this._learners=[];this._quranTranslations=[];this._label=e=>{if(e.name==="translation")return b(this.hass?.language,"translation");if(e.name==="recording")return j(this.hass?.language,"rec_option");let t=e.name==="hide_text"?"hide_text_default":e.name;return le(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass){try{let e=await this.hass.callWS({type:"halaqa/hifz/status"});this._learners=e.learners}catch{this._learners=[]}try{let e=await this.hass.callWS({type:"halaqa/translations"});this._quranTranslations=e.translations}catch{this._quranTranslations=[]}}}get _schema(){return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(e=>({value:e.subentry_id,label:e.name}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:Bt}}},{name:"translation",selector:{select:{mode:"dropdown",options:[{value:"",label:b(this.hass?.language,"no_translation")},...this._quranTranslations.map(e=>({value:e.key,label:`${e.language.toUpperCase()} \xB7 ${e.title}${e.version?` (v${e.version})`:""}`}))]}}},{name:"media_player",selector:{entity:{domain:"media_player"}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"hide_text",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},U(e=>le(this.hass?.language,`header_${e}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","theme","translation","media_player","font_size"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:i`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,recording:!0,header:T(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};c([f({attribute:!1})],F.prototype,"hass",2),c([u()],F.prototype,"_config",2),c([u()],F.prototype,"_learners",2),c([u()],F.prototype,"_quranTranslations",2),F=c([w("halaqa-hifz-card-editor")],F);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-hifz-card")||window.customCards.push({type:"halaqa-hifz-card",name:"Halaqa Hifz",get description(){let n=document.querySelector("home-assistant")?.hass;return le(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Me={en:{description:"Learn An-Nawawi's 40 hadiths: Arabic, translation, explanation and reviews.",title:"An-Nawawi's 40 hadiths",number:"Hadith {n}",new:"New",review:"Review",overdue:"{days} d late",show_text:"Show the text",hide_text:"Hide the text",cue:"Recite the hadith from memory:",explanation:"Explanation",benefits:"Benefits",words:"Meaning of words",memorized:"Learned",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's hadiths are done",next_new:"Next hadith: {date}",next_review:"Next review: {date}",finished:"All {total} hadiths are in your reviews. M\u0101 sh\u0101' All\u0101h!",not_translated:"Not translated into your language on HadeethEnc yet: English text.",progress:"{count} / {total} hadiths",reviewed:"{count} recited today",browse:"Read a hadith",today:"Today's work",downloading:"Downloading the hadiths from HadeethEnc\u2026 {progress} / {total}",download_error:"The hadiths could not be downloaded. Halaqa will try again.",no_learner:"You do not follow the hadiths yet: add a \xAB Hadith \xBB device in the integration settings. You can still read them.",not_loaded:"Halaqa is not set up.",error:"Could not load the hadiths.",sources:"Sources",source_credit:"Texts, translations and explanations: {source}, unchanged. Downloaded on {date}.",learner:"Learner (default: the logged-in user)",language:"Translation (default: the learner's language)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recite from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"Apprendre les 40 hadiths de Nawawi : arabe, traduction, explication et r\xE9visions.",title:"Les 40 hadiths de Nawawi",number:"Hadith {n}",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"R\xE9citez le hadith de m\xE9moire :",explanation:"Explication",benefits:"Enseignements",words:"Sens des mots",memorized:"Appris",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Les hadiths du jour sont termin\xE9s",next_new:"Prochain hadith : {date}",next_review:"Prochaine r\xE9vision : {date}",finished:"Les {total} hadiths sont dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",not_translated:"Pas encore traduit dans votre langue sur HadeethEnc : texte en anglais.",progress:"{count} / {total} hadiths",reviewed:"{count} r\xE9cit\xE9(s) aujourd'hui",browse:"Lire un hadith",today:"Programme du jour",downloading:"T\xE9l\xE9chargement des hadiths depuis HadeethEnc\u2026 {progress} / {total}",download_error:"Les hadiths n'ont pas pu \xEAtre t\xE9l\xE9charg\xE9s. Halaqa r\xE9essaiera.",no_learner:"Vous ne suivez pas encore les hadiths : ajoutez un \xE9quipement \xAB Hadith \xBB dans les r\xE9glages de l'int\xE9gration. Vous pouvez quand m\xEAme les lire.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger les hadiths.",sources:"Sources",source_credit:"Textes, traductions et explications : {source}, sans modification. T\xE9l\xE9charg\xE9s le {date}.",learner:"\xC9l\xE8ve (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue de l'\xE9l\xE8ve)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (r\xE9citer de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Menghafal 40 hadits Nawawi: teks Arab, terjemahan, penjelasan dan murajaah.",title:"40 Hadits Nawawi",number:"Hadits {n}",new:"Baru",review:"Murajaah",overdue:"terlambat {days} hari",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Hafalkan hadits ini tanpa melihat:",explanation:"Penjelasan",benefits:"Faedah",words:"Arti kata",memorized:"Sudah hafal",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Hadits hari ini selesai",next_new:"Hadits berikutnya: {date}",next_review:"Murajaah berikutnya: {date}",finished:"Ke-{total} hadits sudah masuk murajaah. Masya Allah!",not_translated:"Belum diterjemahkan ke bahasa Anda di HadeethEnc: teks bahasa Inggris.",progress:"{count} / {total} hadits",reviewed:"{count} disetorkan hari ini",browse:"Baca hadits",today:"Program hari ini",downloading:"Mengunduh hadits dari HadeethEnc\u2026 {progress} / {total}",download_error:"Hadits gagal diunduh. Halaqa akan mencoba lagi.",no_learner:"Anda belum mengikuti hadits: tambahkan perangkat \xAB Hadits \xBB di pengaturan integrasi. Anda tetap bisa membacanya.",not_loaded:"Halaqa belum diatur.",error:"Hadits gagal dimuat.",sources:"Sumber",source_credit:"Teks, terjemahan dan penjelasan: {source}, tanpa perubahan. Diunduh pada {date}.",learner:"Santri (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa santri)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks murajaah (hafalan tanpa melihat)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Hanya Arab",display_translation:"Hanya terjemahan",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Arab saja"},ar:{description:"\u062D\u0641\u0638 \u0627\u0644\u0623\u0631\u0628\u0639\u064A\u0646 \u0627\u0644\u0646\u0648\u0648\u064A\u0629: \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u0644\u0634\u0631\u062D \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",title:"\u0627\u0644\u0623\u0631\u0628\u0639\u0648\u0646 \u0627\u0644\u0646\u0648\u0648\u064A\u0629",number:"\u0627\u0644\u062D\u062F\u064A\u062B {n}",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0633\u0645\u0650\u0651\u0639 \u0627\u0644\u062D\u062F\u064A\u062B \u0645\u0646 \u062D\u0641\u0638\u0643:",explanation:"\u0627\u0644\u0634\u0631\u062D",benefits:"\u0645\u0646 \u0641\u0648\u0627\u0626\u062F \u0627\u0644\u062D\u062F\u064A\u062B",words:"\u0645\u0639\u0627\u0646\u064A \u0627\u0644\u0643\u0644\u0645\u0627\u062A",memorized:"\u062D\u064F\u0641\u0650\u0638",good:"\u0645\u062A\u0642\u0646",hesitant:"\u0645\u062A\u0631\u062F\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0623\u062D\u0627\u062F\u064A\u062B \u0627\u0644\u064A\u0648\u0645 \u0645\u0646\u062C\u0632\u0629",next_new:"\u0627\u0644\u062D\u062F\u064A\u062B \u0627\u0644\u0642\u0627\u062F\u0645: {date}",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629: {date}",finished:"\u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0643\u0644\u0647\u0627 ({total}) \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",not_translated:"\u0644\u0645 \u064A\u064F\u062A\u0631\u062C\u0645 \u0625\u0644\u0649 \u0644\u063A\u062A\u0643 \u0641\u064A HadeethEnc \u0628\u0639\u062F: \u0627\u0644\u0646\u0635 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629.",progress:"{count} / {total} \u062D\u062F\u064A\u062B\u064B\u0627",reviewed:"{count} \u0645\u064F\u0633\u0645\u064E\u0651\u0639 \u0627\u0644\u064A\u0648\u0645",browse:"\u0642\u0631\u0627\u0621\u0629 \u062D\u062F\u064A\u062B",today:"\u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u064A\u0648\u0645",downloading:"\u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0645\u0646 HadeethEnc\u2026 {progress} / {total}",download_error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B. \u0633\u062A\u0639\u064A\u062F \u062D\u0644\u0642\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u062D\u062F\u064A\u062B \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644. \u064A\u0645\u0643\u0646\u0643 \u0642\u0631\u0627\u0621\u062A\u0647\u0627 \u0645\u0639 \u0630\u0644\u0643.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0623\u062D\u0627\u062F\u064A\u062B.",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_credit:"\u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0627\u062A \u0648\u0627\u0644\u0634\u0631\u0648\u062D: {source}\u060C \u062F\u0648\u0646 \u062A\u0639\u062F\u064A\u0644. \u0646\u064F\u0632\u0651\u0644\u062A \u0641\u064A {date}.",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function Vt(n){let r=(n||"en").split("-")[0];return r in Me?r:"en"}function V(n,r,e={}){let t=Me[Vt(n)][r]??Me.en[r];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var _t="Halaqa Amiri Quran",Qt=24,Ie=["fr","en","id","ar"],He=["both","arabic","translation"];function Jt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),r=document.createElement("style");r.id="halaqa-font",r.textContent=`@font-face{font-family:"${_t}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(r)}var P=class extends y{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._request=0;this._itemName=e=>{let t=Number(e.split(":").pop());if(!t)return;let a=this._title(t);return`${this._t("number",{n:t})}${a?` \xB7 ${a}`:""}`}}static getConfigElement(){return document.createElement("halaqa-hadith-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!Ie.includes(e.language))throw new Error(`language must be one of ${Ie.join(", ")}`);if(H(e),e.display&&!He.includes(e.display))throw new Error(`display must be one of ${He.join(", ")}`);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Jt()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._poll)}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return V(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/hadith/status"};this._config.learner&&(t.subentry_id=this._config.learner),this._config.language&&(t.language=this._config.language);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let s=a.learner?.due_entity_id;this._stamp=s?this.hass.states[s]?.last_updated:void 0;let o=this._items();if(this._selected===void 0||!this._text){let d=a.learner?.learned??[];await this._select(o[0]?.number??d[d.length-1]??1)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due,...e.new]:[]}_isNew(e){return!!this._status?.learner?.new.some(t=>t.number===e)}_isToday(e){return this._items().some(t=>t.number===e)}async _select(e){this._selected=e,this._text=void 0,this._hidden=this._isToday(e)&&!this._isNew(e)&&this._config?.hide_text!==!1,await this._loadText()}async _loadText(){let e=this._selected;if(window.clearTimeout(this._poll),!e||!this.hass)return;let t={type:"halaqa/hadith/text",number:e},a=this._config?.language;a&&(t.language=a);let s=this._status?.collection.id;s&&(t.collection=s);let o=this._config?.learner??this._status?.learner?.subentry_id;o&&(t.subentry_id=o);try{let d=await this.hass.callWS(t);if(this._selected!==e)return;this._text=d,(d.state==="downloading"||d.state==="missing")&&(this._poll=window.setTimeout(()=>{this.isConnected&&this._loadText().then(()=>{this._text?.state==="ready"&&this._load()})},3e3))}catch{this._error="error"}}async _grade(e){let t=this._selected,a=this._items().find(o=>o.number===t);if(!this.hass||!a)return;let s={type:"halaqa/hadith/review",key:a.key,grade:e};this._config?.learner&&(s.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(s),this._selected=void 0,this._text=void 0,await this._load()}finally{this._busy=!1}}_title(e){return this._status?.titles[String(e)]??""}_date(e){return new Date(e.length===10?e+"T00:00:00":e).toLocaleDateString(this._lang,{weekday:e.length===10?"long":void 0,day:"numeric",month:"long",year:e.length===10?void 0:"numeric"})}render(){if(!this._config||!this.hass)return l;if(this._error)return i`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return i`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=T(this._config),s=e.language==="ar"||(this._config.display??"both")==="arabic";return i`
      <ha-card>
        ${a==="none"&&t?l:i`<div class="header">
          ${a==="full"||a==="title"?i`<div class="title" lang=${s?"ar":l} dir=${s?"rtl":l}>
                ${s?e.collection.title_ar:e.collection.name||this._t("title")}${t&&a==="full"?i` · ${t.name}`:l}
              </div>`:l}
          ${t?i`<div class="sub">
                ${this._t("progress",{count:t.learned.length,total:t.total})}
                ${t.reviewed_today?i` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
              </div>`:i`<div class="sub">${this._t("no_learner")}</div>`}
        </div>`}
        ${t?t.done_today?this._renderDone(t):this._renderToday(t):l}
        ${this._renderBrowse()} ${this._renderHadith()} ${this._renderRecorder()}
        ${this._renderFooter()}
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
        ${this._items().map(t=>{let a=e.new.some(s=>s.number===t.number);return i`<li>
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
    `}_renderBrowse(){let e=this._status?.collection,t=e?.numbers??Array.from({length:e?.count??42},(s,o)=>o+1),a=new Set(this._status?.learner?.learned??[]);return i`<div class="browse">
      <label>
        <span class="sub">${this._t("browse")}</span>
        <select
          .value=${String(this._selected??"")}
          @change=${s=>this._select(Number(s.target.value))}
        >
          ${t.map(s=>i`<option value=${s} ?selected=${s===this._selected}>
                ${a.has(s)?"\u2713 ":""}${s}. ${this._title(s)}
              </option>`)}
        </select>
      </label>
    </div>`}_renderHadith(){let e=this._text;if(!this._selected)return l;if(!e)return i`<div class="message">…</div>`;if(!e.hadith)return i`<div class="message sub ${e.state==="error"?"warn":""}">
        ${e.state==="error"?this._t("download_error"):this._t("downloading",{progress:e.progress??0,total:e.total??42})}
      </div>`;let t=e.hadith,a=e.arabic_only,s=a?"ar":e.text_language??e.language,o=a?"rtl":"ltr",d=!a&&!!e.text_language&&e.text_language!==e.language,h=Number(this._config?.font_size)||Qt,g=this._isToday(this._selected),m=this._isNew(this._selected),p=a?t.explanation_ar:t.explanation,_=(a?t.hints_ar:t.hints)??[],$=this._config?.display??"both",A=a||$!=="translation",ce=!a&&$!=="arabic",De=A?(t.words_meanings_ar??[]).filter(C=>C&&(C.word||C.meaning)):[];return i`
      <div class="hadith" style="--halaqa-font-size:${h}px">
        <div class="name">
          ${this._t("number",{n:e.number})}${e.ref?i` <span class="sub">(${e.ref})</span>`:l}${this._title(e.number)&&!(a&&this._hidden)?i` · <span class="htitle" lang=${s} dir="auto">${this._title(e.number)}</span>`:l}
        </div>
        ${d&&!this._hidden?i`<div class="sub">${this._t("not_translated")}</div>`:l}
        ${this._hidden?i`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="htitle" lang=${s} dir=${o}>${a?this._title(e.number):t.title}</p>
            </div>`:i`
              ${A?i`<p class="ar" lang="ar" dir="rtl">${t.hadeeth_ar}</p>`:l}
              ${ce?i`<p class="tr" lang=${s} dir="ltr">${t.hadeeth}</p>
                    <p class="meta" lang=${s} dir="ltr">
                      ${t.attribution}${t.grade?i` · ${t.grade}`:l}
                    </p>`:i`<p class="meta" lang="ar" dir="rtl">
                    ${t.attribution_ar}${t.grade_ar?i` · ${t.grade_ar}`:l}
                  </p>`}
              ${p||_.length?i`<details class="explain" lang=${s} dir=${o}>
                    <summary>${this._t("explanation")}</summary>
                    ${p?i`<p class="pre">${p}</p>`:l}
                    ${_.length?i`<div class="sub">${this._t("benefits")}</div>
                          <ul>
                            ${_.map(C=>i`<li class="pre">${C}</li>`)}
                          </ul>`:l}
                  </details>`:l}
              ${De.length?i`<details class="explain" lang="ar" dir="rtl">
                    <summary>${this._t("words")}</summary>
                    <dl>
                      ${De.map(C=>i`<dt>${C.word??""}</dt>
                          <dd>${C.meaning??""}</dd>`)}
                    </dl>
                  </details>`:l}
            `}
        <halaqa-validation
          .hass=${this.hass}
          .items=${[...A?[{key:e.key,language:"ar"}]:[],...ce&&!d?[{key:e.key,language:e.language}]:[]]}
        ></halaqa-validation>
        ${g?i`<div class="tools">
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
                    `:["good","hesitant","forgotten"].map(C=>i`<button
                          class="g ${C}"
                          ?disabled=${this._busy}
                          @click=${()=>this._grade(C)}
                        >
                          ${this._t(C)}
                        </button>`)}
              </div>`:l}
      </div>
    `}_renderRecorder(){let e=this._status?.learner;if(this._config?.recording===!1||!e)return l;let t=this._text,a=this._selected&&t?.hadith?t.key:void 0,s=!a||!this._isToday(this._selected)?"free":this._isNew(this._selected)?"new":"review";return i`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"hadith"}
        .subentryId=${this._config?.learner}
        .passageKey=${a}
        .kind=${s}
        .learnerName=${e.name}
        .itemName=${this._itemName}
      ></halaqa-recorder>
    </div>`}_renderFooter(){let e=this._text;return i`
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
    `}};P.styles=S`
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
  `,c([f({attribute:!1})],P.prototype,"hass",2),c([u()],P.prototype,"_config",2),c([u()],P.prototype,"_status",2),c([u()],P.prototype,"_text",2),c([u()],P.prototype,"_selected",2),c([u()],P.prototype,"_hidden",2),c([u()],P.prototype,"_error",2),c([u()],P.prototype,"_busy",2),P=c([w("halaqa-hadith-card")],P);var Q=class extends y{constructor(){super(...arguments);this._learners=[];this._label=e=>{if(e.name==="recording")return j(this.hass?.language,"rec_option");let t=e.name==="hide_text"?"hide_text_default":e.name;return V(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/hadith/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language;return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.collection_name?`${t.name} \xB7 ${t.collection_name}`:t.name}))}}},{name:"language",selector:{select:{mode:"dropdown",options:Ie.map(t=>({value:t,label:V(e,`lang_${t}`)}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"display",selector:{select:{mode:"dropdown",options:He.map(t=>({value:t,label:V(e,`display_${t}`)}))}}},{name:"hide_text",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},U(t=>V(e,`header_${t}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:i`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,display:"both",recording:!0,header:T(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};c([f({attribute:!1})],Q.prototype,"hass",2),c([u()],Q.prototype,"_config",2),c([u()],Q.prototype,"_learners",2),Q=c([w("halaqa-hadith-card-editor")],Q);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-hadith-card")||window.customCards.push({type:"halaqa-hadith-card",name:"Halaqa Hadith",get description(){let n=document.querySelector("home-assistant")?.hass;return V(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var Ue={en:{description:"Study a Shafi'i fiqh matn section by section: Arabic, translation and reviews.",title:"Fiqh",new:"New",review:"Review",overdue:"{days} d late",show_text:"Show the text",hide_text:"Hide the text",cue:"Recall this section from memory:",memorized:"Studied",good:"Known well",hesitant:"Hesitant",forgotten:"Forgotten",done:"Today's fiqh is done",next_new:"Next section: {date}",next_review:"Next review: {date}",finished:"The whole plan is in your reviews. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} sections",reviewed:"{count} revised today",browse:"Read a section",no_learner:"You do not follow a fiqh book yet: add a \xAB Fiqh \xBB device in the integration settings.",no_book:"The fiqh book of this learner could not be read.",not_loaded:"Halaqa is not set up.",error:"Could not load the fiqh book.",draft_ar:"Arabic text to check against the institute's copy.",draft_tr:"Draft translation, not yet checked by a teacher.",reviewed_tr:"Translation reviewed, not yet validated by a teacher.",tag_historique:"Historical passage (slavery)",tag_sensible:"To study with a teacher",quran:"Quran {ref}",notes_ar:"Corrections made to the Arabic text",list:"To remember",sources:"Sources",source_ar:"Arabic text: {source} ({license}).",source_tr:"Translation: {by}, {date}.",custom_book:"Book of the institute, added in the configuration.",learner:"Learner (default: the logged-in user)",language:"Translation (default: the learner's language)",font_size:"Arabic text size (px)",hide_text_default:"Hide the text of reviews (recall from memory)",header:"Header",header_full:"Title, name and progress",header_title:"Title and progress (without the name)",header_progress:"Progress only",header_none:"None",display:"Text shown",display_both:"Arabic and translation",display_arabic:"Arabic only",display_translation:"Translation only",lang_fr:"French",lang_en:"English",lang_id:"Indonesian",lang_ar:"Arabic only"},fr:{description:"\xC9tudier un matn de fiqh chafiite fasl par fasl : arabe, traduction et r\xE9visions.",title:"Fiqh",new:"Nouveau",review:"R\xE9vision",overdue:"{days} j de retard",show_text:"Afficher le texte",hide_text:"Masquer le texte",cue:"Rappelez-vous ce fasl de m\xE9moire :",memorized:"\xC9tudi\xE9",good:"Bien su",hesitant:"H\xE9sitant",forgotten:"Oubli\xE9",done:"Le fiqh du jour est termin\xE9",next_new:"Prochain fasl : {date}",next_review:"Prochaine r\xE9vision : {date}",finished:"Tout le programme est dans vos r\xE9visions. M\u0101 sh\u0101' All\u0101h !",progress:"{count} / {total} fasl",reviewed:"{count} r\xE9vis\xE9(s) aujourd'hui",browse:"Lire un fasl",no_learner:"Vous ne suivez pas encore de livre de fiqh : ajoutez un \xE9quipement \xAB Fiqh \xBB dans les r\xE9glages de l'int\xE9gration.",no_book:"Le livre de fiqh de cet apprenant n'a pas pu \xEAtre lu.",not_loaded:"Halaqa n'est pas configur\xE9.",error:"Impossible de charger le livre de fiqh.",draft_ar:"Texte arabe \xE0 v\xE9rifier sur la copie de l'institut.",draft_tr:"Traduction en brouillon, pas encore relue par un enseignant.",reviewed_tr:"Traduction relue, pas encore valid\xE9e par un enseignant.",tag_historique:"Passage historique (esclavage)",tag_sensible:"\xC0 \xE9tudier avec un enseignant",quran:"Coran {ref}",notes_ar:"Corrections apport\xE9es au texte arabe",list:"\xC0 retenir",sources:"Sources",source_ar:"Texte arabe : {source} ({license}).",source_tr:"Traduction : {by}, {date}.",custom_book:"Livret de l'institut, ajout\xE9 dans la configuration.",learner:"Apprenant (par d\xE9faut : l'utilisateur connect\xE9)",language:"Traduction (par d\xE9faut : la langue de l'apprenant)",font_size:"Taille du texte arabe (px)",hide_text_default:"Masquer le texte des r\xE9visions (de m\xE9moire)",header:"En-t\xEAte",header_full:"Titre, nom et progression",header_title:"Titre et progression (sans le nom)",header_progress:"Progression seule",header_none:"Aucun",display:"Texte affich\xE9",display_both:"Arabe et traduction",display_arabic:"Arabe seul",display_translation:"Traduction seule",lang_fr:"Fran\xE7ais",lang_en:"Anglais",lang_id:"Indon\xE9sien",lang_ar:"Arabe seul"},id:{description:"Mempelajari matan fikih Syafi'i pasal demi pasal: teks Arab, terjemahan, dan pengulangan.",title:"Fikih",new:"Baru",review:"Ulangan",overdue:"terlambat {days} hari",show_text:"Tampilkan teks",hide_text:"Sembunyikan teks",cue:"Ingat kembali pasal ini dari hafalan:",memorized:"Sudah dipelajari",good:"Lancar",hesitant:"Ragu-ragu",forgotten:"Lupa",done:"Fikih hari ini selesai",next_new:"Pasal berikutnya: {date}",next_review:"Pengulangan berikutnya: {date}",finished:"Seluruh rencana sudah masuk pengulangan. M\u0101 sh\u0101' All\u0101h!",progress:"{count} / {total} pasal",reviewed:"{count} diulang hari ini",browse:"Baca sebuah pasal",no_learner:"Anda belum mengikuti kitab fikih: tambahkan perangkat \xAB Fiqh \xBB di pengaturan integrasi.",no_book:"Kitab fikih pelajar ini tidak dapat dibaca.",not_loaded:"Halaqa belum dikonfigurasi.",error:"Kitab fikih tidak dapat dimuat.",draft_ar:"Teks Arab perlu dicocokkan dengan naskah lembaga.",draft_tr:"Terjemahan masih draf, belum diperiksa oleh guru.",reviewed_tr:"Terjemahan sudah dibaca ulang, belum disahkan oleh guru.",tag_historique:"Bagian sejarah (perbudakan)",tag_sensible:"Dipelajari bersama guru",quran:"Al-Qur'an {ref}",notes_ar:"Koreksi pada teks Arab",list:"Untuk diingat",sources:"Sumber",source_ar:"Teks Arab: {source} ({license}).",source_tr:"Terjemahan: {by}, {date}.",custom_book:"Kitab lembaga, ditambahkan di konfigurasi.",learner:"Pelajar (bawaan: pengguna yang masuk)",language:"Terjemahan (bawaan: bahasa pelajar)",font_size:"Ukuran teks Arab (px)",hide_text_default:"Sembunyikan teks pengulangan (dari hafalan)",header:"Judul kartu",header_full:"Judul, nama dan kemajuan",header_title:"Judul dan kemajuan (tanpa nama)",header_progress:"Hanya kemajuan",header_none:"Tidak ada",display:"Teks yang ditampilkan",display_both:"Arab dan terjemahan",display_arabic:"Hanya Arab",display_translation:"Hanya terjemahan",lang_fr:"Prancis",lang_en:"Inggris",lang_id:"Indonesia",lang_ar:"Hanya bahasa Arab"},ar:{description:"\u062F\u0631\u0627\u0633\u0629 \u0645\u062A\u0646 \u0641\u064A \u0627\u0644\u0641\u0642\u0647 \u0627\u0644\u0634\u0627\u0641\u0639\u064A \u0641\u0635\u0644\u064B\u0627 \u0641\u0635\u0644\u064B\u0627: \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",title:"\u0627\u0644\u0641\u0642\u0647",new:"\u062C\u062F\u064A\u062F",review:"\u0645\u0631\u0627\u062C\u0639\u0629",overdue:"\u0645\u062A\u0623\u062E\u0631 {days} \u064A\u0648\u0645",show_text:"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0646\u0635",hide_text:"\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0646\u0635",cue:"\u0627\u0633\u062A\u062D\u0636\u0631 \u0647\u0630\u0627 \u0627\u0644\u0641\u0635\u0644 \u0645\u0646 \u062D\u0641\u0638\u0643:",memorized:"\u062F\u064F\u0631\u0633",good:"\u0645\u062D\u0641\u0648\u0638 \u062C\u064A\u062F\u064B\u0627",hesitant:"\u0645\u062A\u0631\u062F\u062F",forgotten:"\u0645\u0646\u0633\u064A",done:"\u0627\u0646\u062A\u0647\u0649 \u0641\u0642\u0647 \u0627\u0644\u064A\u0648\u0645",next_new:"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062A\u0627\u0644\u064A: {date}",next_review:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629: {date}",finished:"\u0627\u0644\u062E\u0637\u0629 \u0643\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647!",progress:"{count} / {total} \u0641\u0635\u0644\u064B\u0627",reviewed:"{count} \u0631\u064F\u0648\u062C\u0639 \u0627\u0644\u064A\u0648\u0645",browse:"\u0642\u0631\u0627\u0621\u0629 \u0641\u0635\u0644",no_learner:"\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0643\u062A\u0627\u0628 \u0641\u0642\u0647 \u0628\u0639\u062F: \u0623\u0636\u0641 \u062C\u0647\u0627\u0632 \xAB \u0627\u0644\u0641\u0642\u0647 \xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0643\u0627\u0645\u0644.",no_book:"\u062A\u0639\u0630\u0651\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0643\u062A\u0627\u0628 \u0627\u0644\u0641\u0642\u0647 \u0644\u0647\u0630\u0627 \u0627\u0644\u0637\u0627\u0644\u0628.",not_loaded:"\u062D\u0644\u0642\u0629 \u063A\u064A\u0631 \u0645\u064F\u0639\u062F\u0651\u0629.",error:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0643\u062A\u0627\u0628 \u0627\u0644\u0641\u0642\u0647.",draft_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A \u064A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0642\u0627\u0628\u0644\u0629 \u0628\u0646\u0633\u062E\u0629 \u0627\u0644\u0645\u0639\u0647\u062F.",draft_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0645\u0633\u0648\u062F\u0629 \u0644\u0645 \u064A\u0631\u0627\u062C\u0639\u0647\u0627 \u0645\u062F\u0631\u0651\u0633 \u0628\u0639\u062F.",reviewed_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0631\u064F\u0648\u062C\u0639\u062A \u0648\u0644\u0645 \u064A\u0639\u062A\u0645\u062F\u0647\u0627 \u0645\u062F\u0631\u0651\u0633 \u0628\u0639\u062F.",tag_historique:"\u0645\u0642\u0637\u0639 \u062A\u0627\u0631\u064A\u062E\u064A (\u0627\u0644\u0631\u0642)",tag_sensible:"\u064A\u064F\u062F\u0631\u0633 \u0645\u0639 \u0645\u062F\u0631\u0651\u0633",quran:"\u0627\u0644\u0642\u0631\u0622\u0646 {ref}",notes_ar:"\u062A\u0635\u062D\u064A\u062D\u0627\u062A \u0641\u064A \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A",list:"\u0644\u0644\u062D\u0641\u0638",sources:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631",source_ar:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A: {source} ({license}).",source_tr:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629: {by}\u060C {date}.",custom_book:"\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u0639\u0647\u062F\u060C \u0623\u064F\u0636\u064A\u0641 \u0641\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.",learner:"\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u062A\u0635\u0644)",language:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 (\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u064B\u0627: \u0644\u063A\u0629 \u0627\u0644\u0637\u0627\u0644\u0628)",font_size:"\u062D\u062C\u0645 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064A (px)",hide_text_default:"\u0625\u062E\u0641\u0627\u0621 \u0646\u0635 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A (\u0627\u0644\u0627\u0633\u062A\u062D\u0636\u0627\u0631 \u0645\u0646 \u0627\u0644\u062D\u0641\u0638)",header:"\u0631\u0623\u0633 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",header_full:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645",header_title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0642\u062F\u0651\u0645 (\u062F\u0648\u0646 \u0627\u0644\u0627\u0633\u0645)",header_progress:"\u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0641\u0642\u0637",header_none:"\u0628\u0644\u0627 \u0631\u0623\u0633",display:"\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0639\u0631\u0648\u0636",display_both:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629",display_arabic:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637",display_translation:"\u0627\u0644\u062A\u0631\u062C\u0645\u0629 \u0641\u0642\u0637",lang_fr:"\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",lang_en:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",lang_id:"\u0627\u0644\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0629",lang_ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637"}};function Yt(n){let r=(n||"en").split("-")[0];return r in Ue?r:"en"}function O(n,r,e={}){let t=Ue[Yt(n)][r]??Ue.en[r];for(let[a,s]of Object.entries(e))t=t.replace(`{${a}}`,String(s));return t}var ft="Halaqa Amiri Quran",Zt=22,Fe=["fr","en","id","ar"],Oe=["both","arabic","translation"],mt=["validated","source"];function Xt(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),r=document.createElement("style");r.id="halaqa-font",r.textContent=`@font-face{font-family:"${ft}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(r)}var L=class extends y{constructor(){super(...arguments);this._hidden=!0;this._busy=!1;this._request=0;this._itemName=e=>{let t=e.startsWith("fiqh:")?e.slice(5):e,a=this._title(t);return a===t?void 0:a}}static getConfigElement(){return document.createElement("halaqa-fiqh-card-editor")}static getStubConfig(){return{}}setConfig(e){if(e.font_size!==void 0&&!(Number(e.font_size)>0))throw new Error("font_size must be a positive number");if(e.language&&!Fe.includes(e.language))throw new Error(`language must be one of ${Fe.join(", ")}`);if(H(e),e.display&&!Oe.includes(e.display))throw new Error(`display must be one of ${Oe.join(", ")}`);let t=this._config?.learner!==e.learner||this._config?.language!==e.language;this._config=e,t&&this.hass&&(this._selected=void 0,this._load())}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),Xt()}updated(e){if(!e.has("hass")||!this.hass||!this._config)return;if(!this._status&&!this._error&&!this._busy){this._load();return}let t=this._status?.learner?.due_entity_id,a=t?this.hass.states[t]?.last_updated:void 0;a&&this._stamp&&a!==this._stamp&&!this._busy&&this._load(),this._stamp=a}get _lang(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return O(this._lang,e,t)}async _load(){if(!this.hass||!this._config)return;this._busy=!0;let e=++this._request;try{let t={type:"halaqa/fiqh/status"};this._config.learner&&(t.subentry_id=this._config.learner),this._config.language&&(t.language=this._config.language);let a=await this.hass.callWS(t);if(e!==this._request)return;this._status=a,this._error=void 0;let s=a.learner?.due_entity_id;if(this._stamp=s?this.hass.states[s]?.last_updated:void 0,this._selected===void 0||!this._unit){let o=a.learner?.learned??[],d=a.book?.kitabs[0]?.units[0]?.id,h=this._items()[0]?.unit??o[o.length-1]??d;h&&await this._select(h)}}catch(t){if(e!==this._request)return;let a=t?.code;this._error=a==="not_loaded"?"not_loaded":"error"}finally{this._busy=!1}}_items(){let e=this._status?.learner;return e?[...e.due??[],...e.new??[]]:[]}_isNew(e){return!!this._status?.learner?.new?.some(t=>t.unit===e)}_isToday(e){return this._items().some(t=>t.unit===e)}async _select(e){this._selected=e,this._unit=void 0,this._hidden=this._isToday(e)&&!this._isNew(e)&&this._config?.hide_text!==!1,await this._fetchUnit(e)}async _fetchUnit(e){if(!e||!this.hass)return;let t={type:"halaqa/fiqh/unit",unit:e};this._config?.learner&&(t.subentry_id=this._config.learner),this._config?.language&&(t.language=this._config.language);try{let a=await this.hass.callWS(t);this._selected===e&&(this._unit=a)}catch{this._error="error"}}async _grade(e){let t=this._items().find(s=>s.unit===this._selected);if(!this.hass||!t)return;let a={type:"halaqa/fiqh/review",key:t.key,grade:e};this._config?.learner&&(a.subentry_id=this._config.learner),this._busy=!0;try{await this.hass.callWS(a),this._selected=void 0,this._unit=void 0,await this._load()}finally{this._busy=!1}}_renderRecorder(){let e=this._status?.learner;if(this._config?.recording===!1||!e)return l;let t=this._unit,a=t&&this._selected===t.unit.id?t.unit.id:void 0,s=!a||!this._isToday(a)?"free":this._isNew(a)?"new":"review";return i`<div class="rec">
      <halaqa-recorder
        .hass=${this.hass}
        .module=${"fiqh"}
        .subentryId=${this._config?.learner}
        .passageKey=${a?t.key:void 0}
        .kind=${s}
        .learnerName=${e.name}
        .itemName=${this._itemName}
      ></halaqa-recorder>
    </div>`}_title(e){for(let t of this._status?.book?.kitabs??[]){let a=t.units.find(s=>s.id===e);if(a)return a.title}return e}_date(e){return new Date(e+"T00:00:00").toLocaleDateString(this._lang,{weekday:"long",day:"numeric",month:"long"})}render(){if(!this._config||!this.hass)return l;if(this._error)return i`<ha-card><div class="message">${this._t(this._error)}</div></ha-card>`;let e=this._status;if(!e)return i`<ha-card><div class="message">…</div></ha-card>`;let t=e.learner,a=e.book,s=T(this._config),o=e.language==="ar"?"arabic":this._config.display??"both",d=o==="arabic"&&!!a?.title_ar;return i`
      <ha-card>
        ${s==="none"&&t?.book_available?l:i`<div class="header">
          ${s==="full"||s==="title"?i`<div class="title" lang=${d?"ar":l} dir=${d?"rtl":l}>
                  ${a?d?a.title_ar:a.title:this._t("title")}${t&&s==="full"?i` · ${t.name}`:l}
                </div>
                ${a?.title_ar&&o==="both"?i`<div class="sub" lang="ar" dir="rtl">${a.title_ar}</div>`:l}`:l}
          ${t?.book_available?i`<div class="sub">
                ${this._t("progress",{count:t.learned?.length??0,total:t.total??0})}
                ${t.reviewed_today?i` · ${this._t("reviewed",{count:t.reviewed_today})}`:l}
              </div>`:i`<div class="sub">${this._t(t?"no_book":"no_learner")}</div>`}
        </div>`}
        ${t?.book_available?t.done_today?this._renderDone(t):this._renderToday():l}
        ${a?this._renderBrowse(a,t):l} ${this._renderUnit()}
        ${this._renderRecorder()} ${this._renderFooter()}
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
          @change=${s=>this._select(s.target.value)}
        >
          ${e.kitabs.map(s=>i`<optgroup label=${s.title}>
                ${s.units.map(o=>i`<option value=${o.id} ?selected=${o.id===this._selected}>
                      ${a.has(o.id)?"\u2713 ":""}${o.title}
                    </option>`)}
              </optgroup>`)}
        </select>
      </label>
    </div>`}_renderWarnings(e,t=!0,a=!0){let s=[];return t&&!mt.includes(e.validation_ar)&&s.push("draft_ar"),a&&e.validation&&!mt.includes(e.validation)&&s.push(e.validation==="reviewed"?"reviewed_tr":"draft_tr"),!s.length&&!e.tags.length?l:i`<div class="warnings">
      ${s.map(o=>i`<div class="warn">⚠ ${this._t(o)}</div>`)}
      ${e.tags.length?i`<div class="tags">
            ${e.tags.map(o=>{let d=`tag_${o}`;return i`<span class="tag">${O(this._lang,d)||o}</span>`})}
          </div>`:l}
    </div>`}_renderUnit(){let e=this._unit;if(!this._selected)return l;if(!e)return i`<div class="message">…</div>`;let t=e.unit,a=e.language==="ar"||!t.text,s=a?"ar":e.language,o=Number(this._config?.font_size)||Zt,d=this._isToday(t.id),h=this._isNew(t.id),g=this._config?.display??"both",m=a||g!=="translation",p=!a&&g!=="arabic";return i`
      <div class="unit" style="--halaqa-font-size:${o}px">
        <div class="kitab sub">${e.kitab.title??e.kitab.id}</div>
        <div class="name">
          ${!p&&t.title_ar?i`<span lang="ar" dir="rtl">${t.title_ar}</span>`:i`${t.title}${t.title_ar&&m&&!a?i` · <span lang="ar" dir="rtl">${t.title_ar}</span>`:l}`}
        </div>
        ${this._renderWarnings(t,m,p)}
        ${this._hidden?i`<div class="cue">
              <div class="sub">${this._t("cue")}</div>
              <p class="utitle" lang=${s} dir=${a?"rtl":"ltr"}>
                ${a?t.title_ar??t.title:t.title}
              </p>
            </div>`:i`
              ${m?i`<p class="ar" lang="ar" dir="rtl">${t.text_ar}</p>`:l}
              ${p?i`<p class="tr pre" lang=${s} dir="ltr">${t.text}</p>`:l}
              ${t.items.length&&(a||p)?i`<div class="items" lang=${s} dir=${a?"rtl":"ltr"}>
                    <div class="sub">${this._t("list")}</div>
                    <ol>
                      ${t.items.map(_=>i`<li>${_}</li>`)}
                    </ol>
                  </div>`:l}
              ${t.quran_refs.length?i`<div class="refs sub">
                    ${t.quran_refs.map(_=>this._t("quran",{ref:_})).join(" \xB7 ")}
                  </div>`:l}
              ${t.notes_ar.length&&m?i`<details class="notes">
                    <summary>${this._t("notes_ar")}</summary>
                    <ul lang="ar" dir="rtl">
                      ${t.notes_ar.map(_=>i`<li>${_}</li>`)}
                    </ul>
                  </details>`:l}
            `}
        <halaqa-validation
          .hass=${this.hass}
          .items=${[...m?[{key:e.key,language:"ar"}]:[],...p?[{key:e.key,language:e.language}]:[]]}
          @halaqa-validation-changed=${()=>this._fetchUnit(t.id)}
        ></halaqa-validation>
        ${d?i`<div class="tools">
                <button class="link" @click=${()=>this._hidden=!this._hidden}>
                  ${this._hidden?this._t("show_text"):this._t("hide_text")}
                </button>
              </div>
              <div class="grades">
                ${(h?["good","hesitant"]:["good","hesitant","forgotten"]).map(_=>i`<button
                      class="g ${_}"
                      ?disabled=${this._busy}
                      @click=${()=>this._grade(_)}
                    >
                      ${h&&_==="good"?this._t("memorized"):this._t(_)}
                    </button>`)}
              </div>`:l}
      </div>
    `}_renderFooter(){let e=this._unit,t=this._status?.book,a=e?.provenance.text_ar,s=e?.provenance.translations;return i`
      <details class="footer">
        <summary>${this._t("sources")}</summary>
        ${t?.author?i`<p>${t.title} · ${t.author}</p>`:l}
        ${t?.custom?i`<p>${this._t("custom_book")}</p>`:l}
        ${a?.source?i`<p>
              ${this._t("source_ar",{source:a.source,license:a.license??"\u2014"})}
              ${a.url?i`<a href=${a.url} target="_blank" rel="noreferrer">${a.url}</a>`:l}
            </p>`:l}
        ${s?.by&&e?.language!=="ar"?i`<p>${this._t("source_tr",{by:s.by,date:s.date??"\u2014"})}</p>`:l}
        <p>Amiri Quran (SIL OFL 1.1)</p>
      </details>
    `}};L.styles=S`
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
      font-family: "${E(ft)}", "Amiri Quran", "Amiri", serif;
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
  `,c([f({attribute:!1})],L.prototype,"hass",2),c([u()],L.prototype,"_config",2),c([u()],L.prototype,"_status",2),c([u()],L.prototype,"_unit",2),c([u()],L.prototype,"_selected",2),c([u()],L.prototype,"_hidden",2),c([u()],L.prototype,"_error",2),c([u()],L.prototype,"_busy",2),L=c([w("halaqa-fiqh-card")],L);var J=class extends y{constructor(){super(...arguments);this._learners=[];this._label=e=>{if(e.name==="recording")return j(this.hass?.language,"rec_option");let t=e.name==="hide_text"?"hide_text_default":e.name;return O(this.hass?.language,t)}}setConfig(e){this._config=e}async firstUpdated(){if(!customElements.get("ha-form")&&window.loadCardHelpers&&await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement?.(),!!this.hass)try{let e=await this.hass.callWS({type:"halaqa/fiqh/status"});this._learners=e.learners}catch{this._learners=[]}}get _schema(){let e=this.hass?.language;return[{name:"learner",selector:{select:{mode:"dropdown",options:this._learners.map(t=>({value:t.subentry_id,label:t.name}))}}},{name:"language",selector:{select:{mode:"dropdown",options:Fe.map(t=>({value:t,label:O(e,`lang_${t}`)}))}}},{name:"font_size",selector:{number:{min:16,max:64,mode:"box"}}},{name:"display",selector:{select:{mode:"dropdown",options:Oe.map(t=>({value:t,label:O(e,`display_${t}`)}))}}},{name:"hide_text",selector:{boolean:{}}},{name:"recording",selector:{boolean:{}}},U(t=>O(e,`header_${t}`))]}_changed(e){let t={...e.detail.value};for(let a of["learner","language","font_size","display"])(t[a]===""||t[a]===void 0||t[a]===null)&&delete t[a];this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?l:i`<ha-form
      .hass=${this.hass}
      .data=${{hide_text:!0,display:"both",recording:!0,header:T(this._config),...this._config}}
      .schema=${this._schema}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`}};c([f({attribute:!1})],J.prototype,"hass",2),c([u()],J.prototype,"_config",2),c([u()],J.prototype,"_learners",2),J=c([w("halaqa-fiqh-card-editor")],J);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-fiqh-card")||window.customCards.push({type:"halaqa-fiqh-card",name:"Halaqa Fiqh",get description(){let n=document.querySelector("home-assistant")?.hass;return O(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});var bt="Halaqa Amiri Quran",de=["ar","fr","en","id"],ea=["fiqh","tafsir","hadith","tajweed"];function ta(){if(document.getElementById("halaqa-font"))return;let n=new URL("./fonts/amiri-quran-arabic-400-normal.woff2",import.meta.url),r=document.createElement("style");r.id="halaqa-font",r.textContent=`@font-face{font-family:"${bt}";src:url("${n}") format("woff2");font-display:swap;}`,document.head.appendChild(r)}var k=class extends y{constructor(){super(...arguments);this._allowed=!1;this._surahs=[];this._language="";this._surah=1;this._remainingOnly=!0;this._started=!1;this._request=0}setConfig(e){if(e.language&&!de.includes(e.language))throw new Error(`language must be one of ${de.join(", ")}`);this._config=e,e.language&&(this._language=e.language)}static getStubConfig(){return{}}static getConfigForm(){let e=document.querySelector("home-assistant")?.hass?.language;return{schema:[{name:"language",selector:{select:{mode:"dropdown",options:de.map(t=>({value:t,label:G(e,`lang_${t}`)}))}}}],computeLabel:()=>G(e,"language")}}getCardSize(){return 10}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),ta()}updated(e){if(!(!e.has("hass")||!this.hass||!this._config||this._started)){if(this._started=!0,!this._language){let t=(this._ui??"").split("-")[0];this._language=de.includes(t)?t:"en"}this._loadSummary()}}get _ui(){return this.hass?.locale?.language??this.hass?.language}_t(e,t){return G(this._ui,e,t)}async _loadSummary(){try{let[e,t]=await Promise.all([this.hass.callWS({type:"halaqa/validation/summary"}),this._surahs.length?void 0:this.hass.callWS({type:"halaqa/index"})]);this._corpora=e.corpora,this._allowed=e.can_validate,t&&(this._surahs=t.surahs),this._error=void 0}catch(e){this._error=e?.code==="not_loaded"?"not_loaded":"error"}}async _open(e){this._corpus=e,await this._loadItems()}_close(){this._request++,this._corpus=void 0,this._items=void 0,this._current=void 0,this._detail=void 0,this._loadSummary()}_languageOf(e){return e.module==="tajweed"?"ar":this._language}async _loadItems(){let e=this._corpus;if(!e||!this.hass)return;let t=++this._request;this._items=void 0,this._current=void 0,this._detail=void 0;let a=[];try{a=(await this.hass.callWS({type:"halaqa/validation/items",corpus:e.module==="tafsir"?`${e.id}:${this._surah}`:e.id,language:this._languageOf(e)})).items}catch{}if(t!==this._request)return;this._items=a;let s=this._shown[0];s&&await this._show(s.key)}get _shown(){return(this._items??[]).filter(e=>!this._remainingOnly||!je.includes(e.status)||e.key===this._current)}async _show(e){if(this._current=e,this._detail=void 0,!(!e||!this.hass||!this._corpus))try{let t=await this.hass.callWS({type:"halaqa/validation/item",key:e,language:this._languageOf(this._corpus)});this._current===e&&(this._detail=t)}catch{this._current===e&&(this._error="error")}}_changed(e){let{key:t,state:a}=e.detail,s=this._shown,o=s[s.findIndex(d=>d.key===t)+1];this._items=this._items?.map(d=>d.key===t?{...d,status:a.status}:d),t===this._current&&a.status!=="draft"&&o&&this._show(o.key)}_name(e){let t=`theme_${e.id.split(":")[1]}`;if(e.module==="tajweed")return this._t(t)??e.id;let a=(this._ui??"en").split("-")[0],{titles:s}=e;return s[a]??s.en??s.fr??s.ar??e.id}render(){return!this._config||!this.hass?l:i`<ha-card>
      <div class="content">
        <div class="title">${this._t("title")}</div>
        ${this._error?i`<div>${this._t(this._error)}</div>`:this._corpora?this._corpus?this._renderCorpus(this._corpus):this._renderSummary(this._corpora):i`<div>…</div>`}
      </div>
    </ha-card>`}_renderLanguage(e){return i`<label>
      <span>${this._t("language")}</span>
      <select
        @change=${t=>{this._language=t.target.value,e()}}
      >
        ${de.map(t=>i`<option value=${t} ?selected=${t===this._language}>
              ${this._t(`lang_${t}`)}
            </option>`)}
      </select>
    </label>`}_renderSummary(e){return i`
      ${this._renderLanguage(()=>{})}
      ${this._allowed?l:i`<div class="sub">${this._t("not_allowed")}</div>`}
      ${ea.map(t=>{let a=e.filter(s=>s.module===t);return a.length?i`<div class="module">${this._t(`module_${t}`)}</div>
              ${a.map(s=>this._renderRow(s))}`:l})}
    `}_renderRow(e){let t=e.languages[this._languageOf(e)],a=t?t.validated+t.source:0,s=t?.total,o=d=>s?100*d/s:0;return i`<button
      class="row"
      ?disabled=${!this._allowed||!t}
      @click=${()=>this._open(e)}
    >
      <span class="name">${this._name(e)}</span>
      <span class="count"
        >${t?s?this._t("progress",{done:a,total:s}):this._t("checked",{done:a+t.reviewed}):"\u2014"}</span
      >
      ${s?i`<span class="bar" aria-hidden="true"
            ><span class="ok" style="width:${o(a)}%"></span
            ><span class="half" style="width:${o(t.reviewed)}%"></span
          ></span>`:l}
    </button>`}_renderCorpus(e){return i`
      <div class="head">
        <button @click=${()=>this._close()}>${this._t("back")}</button>
        <span class="name">${this._name(e)}</span>
      </div>
      ${e.module==="tajweed"?l:this._renderLanguage(()=>void this._loadItems())}
      ${e.module==="tafsir"?i`<label>
            <span>${this._t("surah")}</span>
            <select
              @change=${t=>{this._surah=Number(t.target.value),this._loadItems()}}
            >
              ${this._surahs.map(t=>i`<option value=${t.number} ?selected=${t.number===this._surah}>
                    ${t.number}. ${t.name} · ${t.name_ar}
                  </option>`)}
            </select>
          </label>`:l}
      <label class="check">
        <input
          type="checkbox"
          .checked=${this._remainingOnly}
          @change=${t=>{this._remainingOnly=t.target.checked,!this._current&&this._shown[0]&&this._show(this._shown[0].key)}}
        />
        <span>${this._t("remaining_only")}</span>
      </label>
      ${this._renderWalk(e)}
    `}_renderWalk(e){if(!this._items)return i`<div>…</div>`;if(!this._items.length)return i`<div>${this._t("empty")}</div>`;let t=this._shown;if(!t.length)return i`<div class="ok-text">✓ ${this._t("all_done")}</div>`;let a=t.findIndex(s=>s.key===this._current);return i`
      <div class="nav">
        <button ?disabled=${a<=0} @click=${()=>this._show(t[a-1]?.key)}>
          ${this._t("previous")}
        </button>
        <select
          aria-label=${this._t("choose")}
          .value=${this._current??""}
          @change=${s=>this._show(s.target.value)}
        >
          ${t.map(s=>i`<option value=${s.key} ?selected=${s.key===this._current}>
                ${je.includes(s.status)?"\u2713 ":""}${s.title}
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
      ${this._detail?this._renderDetail(this._detail):i`<div>…</div>`}
      ${this._current?i`<halaqa-validation
            expanded
            .hass=${this.hass}
            .items=${[{key:this._current,language:this._languageOf(e)}]}
            @halaqa-validation-changed=${this._changed}
          ></halaqa-validation>`:l}
    `}_renderDetail(e){let{theme:t}=e,a=e.language==="ar"?"rtl":"ltr";return i`
      ${e.verses&&t?i`<p
            class="ar page"
            lang="ar"
            dir="rtl"
            style="background:${t.background??"none"};color:${t.text_color??"inherit"}"
          >
            ${e.verses.map(s=>i`${s.segments.map(([o,d])=>{let h=d?t.colors[d]:null;return h?i`<span style="color:${h}">${o}</span>`:o})}<span>&nbsp;۝${N(s.ayah)} </span>`)}
          </p>`:l}
      ${e.text_ar?i`<p class="ar" lang="ar" dir="rtl">${e.text_ar}</p>`:l}
      ${e.text?i`<p class="tr" lang=${e.language} dir="ltr">${e.text}</p>`:l}
      ${e.items?.length?i`<ol lang=${e.language} dir=${a}>
            ${e.items.map(s=>i`<li>${s}</li>`)}
          </ol>`:l}
      ${e.explanation?i`<details>
            <summary>${this._t("explanation")}</summary>
            <p class="tr" lang=${e.language} dir=${a}>${e.explanation}</p>
          </details>`:l}
      ${e.notes_ar?.length?i`<details>
            <summary>${this._t("notes_ar")}</summary>
            <ul lang="ar" dir="rtl">
              ${e.notes_ar.map(s=>i`<li>${s}</li>`)}
            </ul>
          </details>`:l}
    `}};k.styles=S`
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
      font-family: "${E(bt)}", "Amiri Quran", "Amiri", serif;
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
  `,c([f({attribute:!1})],k.prototype,"hass",2),c([u()],k.prototype,"_config",2),c([u()],k.prototype,"_corpora",2),c([u()],k.prototype,"_allowed",2),c([u()],k.prototype,"_surahs",2),c([u()],k.prototype,"_language",2),c([u()],k.prototype,"_corpus",2),c([u()],k.prototype,"_surah",2),c([u()],k.prototype,"_items",2),c([u()],k.prototype,"_current",2),c([u()],k.prototype,"_detail",2),c([u()],k.prototype,"_remainingOnly",2),c([u()],k.prototype,"_error",2),k=c([w("halaqa-validation-card")],k);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="halaqa-validation-card")||window.customCards.push({type:"halaqa-validation-card",name:"Halaqa Validation",get description(){let n=document.querySelector("home-assistant")?.hass;return G(n?.locale?.language??n?.language??navigator.language,"description")},preview:!1,documentationURL:"https://github.com/lunarok/ha-halaqa"});
