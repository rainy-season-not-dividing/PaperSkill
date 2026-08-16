(function(){const h=document.createElement("link").relList;if(h&&h.supports&&h.supports("modulepreload"))return;for(const p of document.querySelectorAll('link[rel="modulepreload"]'))d(p);new MutationObserver(p=>{for(const u of p)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&d(f)}).observe(document,{childList:!0,subtree:!0});function o(p){const u={};return p.integrity&&(u.integrity=p.integrity),p.referrerPolicy&&(u.referrerPolicy=p.referrerPolicy),p.crossOrigin==="use-credentials"?u.credentials="include":p.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function d(p){if(p.ep)return;p.ep=!0;const u=o(p);fetch(p.href,u)}})();function ju(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Io={exports:{}},tl={},Do={exports:{}},ie={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bc;function xf(){if(Bc)return ie;Bc=1;var t=Symbol.for("react.element"),h=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),p=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),f=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),c=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),P=Symbol.iterator;function k(b){return b===null||typeof b!="object"?null:(b=P&&b[P]||b["@@iterator"],typeof b=="function"?b:null)}var W={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,F={};function $(b,I,te){this.props=b,this.context=I,this.refs=F,this.updater=te||W}$.prototype.isReactComponent={},$.prototype.setState=function(b,I){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,I,"setState")},$.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function X(){}X.prototype=$.prototype;function ae(b,I,te){this.props=b,this.context=I,this.refs=F,this.updater=te||W}var E=ae.prototype=new X;E.constructor=ae,M(E,$.prototype),E.isPureReactComponent=!0;var C=Array.isArray,ne=Object.prototype.hasOwnProperty,A={current:null},ce={key:!0,ref:!0,__self:!0,__source:!0};function Ne(b,I,te){var se,ue={},he=null,xe=null;if(I!=null)for(se in I.ref!==void 0&&(xe=I.ref),I.key!==void 0&&(he=""+I.key),I)ne.call(I,se)&&!ce.hasOwnProperty(se)&&(ue[se]=I[se]);var ye=arguments.length-2;if(ye===1)ue.children=te;else if(1<ye){for(var Pe=Array(ye),gn=0;gn<ye;gn++)Pe[gn]=arguments[gn+2];ue.children=Pe}if(b&&b.defaultProps)for(se in ye=b.defaultProps,ye)ue[se]===void 0&&(ue[se]=ye[se]);return{$$typeof:t,type:b,key:he,ref:xe,props:ue,_owner:A.current}}function He(b,I){return{$$typeof:t,type:b.type,key:I,ref:b.ref,props:b.props,_owner:b._owner}}function nn(b){return typeof b=="object"&&b!==null&&b.$$typeof===t}function Bn(b){var I={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(te){return I[te]})}var $e=/\/+/g;function ze(b,I){return typeof b=="object"&&b!==null&&b.key!=null?Bn(""+b.key):I.toString(36)}function rn(b,I,te,se,ue){var he=typeof b;(he==="undefined"||he==="boolean")&&(b=null);var xe=!1;if(b===null)xe=!0;else switch(he){case"string":case"number":xe=!0;break;case"object":switch(b.$$typeof){case t:case h:xe=!0}}if(xe)return xe=b,ue=ue(xe),b=se===""?"."+ze(xe,0):se,C(ue)?(te="",b!=null&&(te=b.replace($e,"$&/")+"/"),rn(ue,I,te,"",function(gn){return gn})):ue!=null&&(nn(ue)&&(ue=He(ue,te+(!ue.key||xe&&xe.key===ue.key?"":(""+ue.key).replace($e,"$&/")+"/")+b)),I.push(ue)),1;if(xe=0,se=se===""?".":se+":",C(b))for(var ye=0;ye<b.length;ye++){he=b[ye];var Pe=se+ze(he,ye);xe+=rn(he,I,te,Pe,ue)}else if(Pe=k(b),typeof Pe=="function")for(b=Pe.call(b),ye=0;!(he=b.next()).done;)he=he.value,Pe=se+ze(he,ye++),xe+=rn(he,I,te,Pe,ue);else if(he==="object")throw I=String(b),Error("Objects are not valid as a React child (found: "+(I==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":I)+"). If you meant to render a collection of children, use an array instead.");return xe}function mn(b,I,te){if(b==null)return b;var se=[],ue=0;return rn(b,se,"","",function(he){return I.call(te,he,ue++)}),se}function Xe(b){if(b._status===-1){var I=b._result;I=I(),I.then(function(te){(b._status===0||b._status===-1)&&(b._status=1,b._result=te)},function(te){(b._status===0||b._status===-1)&&(b._status=2,b._result=te)}),b._status===-1&&(b._status=0,b._result=I)}if(b._status===1)return b._result.default;throw b._result}var ge={current:null},V={transition:null},Z={ReactCurrentDispatcher:ge,ReactCurrentBatchConfig:V,ReactCurrentOwner:A};function Y(){throw Error("act(...) is not supported in production builds of React.")}return ie.Children={map:mn,forEach:function(b,I,te){mn(b,function(){I.apply(this,arguments)},te)},count:function(b){var I=0;return mn(b,function(){I++}),I},toArray:function(b){return mn(b,function(I){return I})||[]},only:function(b){if(!nn(b))throw Error("React.Children.only expected to receive a single React element child.");return b}},ie.Component=$,ie.Fragment=o,ie.Profiler=p,ie.PureComponent=ae,ie.StrictMode=d,ie.Suspense=g,ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Z,ie.act=Y,ie.cloneElement=function(b,I,te){if(b==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+b+".");var se=M({},b.props),ue=b.key,he=b.ref,xe=b._owner;if(I!=null){if(I.ref!==void 0&&(he=I.ref,xe=A.current),I.key!==void 0&&(ue=""+I.key),b.type&&b.type.defaultProps)var ye=b.type.defaultProps;for(Pe in I)ne.call(I,Pe)&&!ce.hasOwnProperty(Pe)&&(se[Pe]=I[Pe]===void 0&&ye!==void 0?ye[Pe]:I[Pe])}var Pe=arguments.length-2;if(Pe===1)se.children=te;else if(1<Pe){ye=Array(Pe);for(var gn=0;gn<Pe;gn++)ye[gn]=arguments[gn+2];se.children=ye}return{$$typeof:t,type:b.type,key:ue,ref:he,props:se,_owner:xe}},ie.createContext=function(b){return b={$$typeof:f,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},b.Provider={$$typeof:u,_context:b},b.Consumer=b},ie.createElement=Ne,ie.createFactory=function(b){var I=Ne.bind(null,b);return I.type=b,I},ie.createRef=function(){return{current:null}},ie.forwardRef=function(b){return{$$typeof:y,render:b}},ie.isValidElement=nn,ie.lazy=function(b){return{$$typeof:S,_payload:{_status:-1,_result:b},_init:Xe}},ie.memo=function(b,I){return{$$typeof:c,type:b,compare:I===void 0?null:I}},ie.startTransition=function(b){var I=V.transition;V.transition={};try{b()}finally{V.transition=I}},ie.unstable_act=Y,ie.useCallback=function(b,I){return ge.current.useCallback(b,I)},ie.useContext=function(b){return ge.current.useContext(b)},ie.useDebugValue=function(){},ie.useDeferredValue=function(b){return ge.current.useDeferredValue(b)},ie.useEffect=function(b,I){return ge.current.useEffect(b,I)},ie.useId=function(){return ge.current.useId()},ie.useImperativeHandle=function(b,I,te){return ge.current.useImperativeHandle(b,I,te)},ie.useInsertionEffect=function(b,I){return ge.current.useInsertionEffect(b,I)},ie.useLayoutEffect=function(b,I){return ge.current.useLayoutEffect(b,I)},ie.useMemo=function(b,I){return ge.current.useMemo(b,I)},ie.useReducer=function(b,I,te){return ge.current.useReducer(b,I,te)},ie.useRef=function(b){return ge.current.useRef(b)},ie.useState=function(b){return ge.current.useState(b)},ie.useSyncExternalStore=function(b,I,te){return ge.current.useSyncExternalStore(b,I,te)},ie.useTransition=function(){return ge.current.useTransition()},ie.version="18.3.1",ie}var Kc;function Xo(){return Kc||(Kc=1,Do.exports=xf()),Do.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qc;function kf(){if(Qc)return tl;Qc=1;var t=Xo(),h=Symbol.for("react.element"),o=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,p=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function f(y,g,c){var S,P={},k=null,W=null;c!==void 0&&(k=""+c),g.key!==void 0&&(k=""+g.key),g.ref!==void 0&&(W=g.ref);for(S in g)d.call(g,S)&&!u.hasOwnProperty(S)&&(P[S]=g[S]);if(y&&y.defaultProps)for(S in g=y.defaultProps,g)P[S]===void 0&&(P[S]=g[S]);return{$$typeof:h,type:y,key:k,ref:W,props:P,_owner:p.current}}return tl.Fragment=o,tl.jsx=f,tl.jsxs=f,tl}var Xc;function bf(){return Xc||(Xc=1,Io.exports=kf()),Io.exports}var r=bf(),R=Xo();const wr=ju(R);var ks={},_o={exports:{}},fn={},Fo={exports:{}},Go={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qc;function wf(){return qc||(qc=1,(function(t){function h(V,Z){var Y=V.length;V.push(Z);e:for(;0<Y;){var b=Y-1>>>1,I=V[b];if(0<p(I,Z))V[b]=Z,V[Y]=I,Y=b;else break e}}function o(V){return V.length===0?null:V[0]}function d(V){if(V.length===0)return null;var Z=V[0],Y=V.pop();if(Y!==Z){V[0]=Y;e:for(var b=0,I=V.length,te=I>>>1;b<te;){var se=2*(b+1)-1,ue=V[se],he=se+1,xe=V[he];if(0>p(ue,Y))he<I&&0>p(xe,ue)?(V[b]=xe,V[he]=Y,b=he):(V[b]=ue,V[se]=Y,b=se);else if(he<I&&0>p(xe,Y))V[b]=xe,V[he]=Y,b=he;else break e}}return Z}function p(V,Z){var Y=V.sortIndex-Z.sortIndex;return Y!==0?Y:V.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;t.unstable_now=function(){return u.now()}}else{var f=Date,y=f.now();t.unstable_now=function(){return f.now()-y}}var g=[],c=[],S=1,P=null,k=3,W=!1,M=!1,F=!1,$=typeof setTimeout=="function"?setTimeout:null,X=typeof clearTimeout=="function"?clearTimeout:null,ae=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function E(V){for(var Z=o(c);Z!==null;){if(Z.callback===null)d(c);else if(Z.startTime<=V)d(c),Z.sortIndex=Z.expirationTime,h(g,Z);else break;Z=o(c)}}function C(V){if(F=!1,E(V),!M)if(o(g)!==null)M=!0,Xe(ne);else{var Z=o(c);Z!==null&&ge(C,Z.startTime-V)}}function ne(V,Z){M=!1,F&&(F=!1,X(Ne),Ne=-1),W=!0;var Y=k;try{for(E(Z),P=o(g);P!==null&&(!(P.expirationTime>Z)||V&&!Bn());){var b=P.callback;if(typeof b=="function"){P.callback=null,k=P.priorityLevel;var I=b(P.expirationTime<=Z);Z=t.unstable_now(),typeof I=="function"?P.callback=I:P===o(g)&&d(g),E(Z)}else d(g);P=o(g)}if(P!==null)var te=!0;else{var se=o(c);se!==null&&ge(C,se.startTime-Z),te=!1}return te}finally{P=null,k=Y,W=!1}}var A=!1,ce=null,Ne=-1,He=5,nn=-1;function Bn(){return!(t.unstable_now()-nn<He)}function $e(){if(ce!==null){var V=t.unstable_now();nn=V;var Z=!0;try{Z=ce(!0,V)}finally{Z?ze():(A=!1,ce=null)}}else A=!1}var ze;if(typeof ae=="function")ze=function(){ae($e)};else if(typeof MessageChannel<"u"){var rn=new MessageChannel,mn=rn.port2;rn.port1.onmessage=$e,ze=function(){mn.postMessage(null)}}else ze=function(){$($e,0)};function Xe(V){ce=V,A||(A=!0,ze())}function ge(V,Z){Ne=$(function(){V(t.unstable_now())},Z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(V){V.callback=null},t.unstable_continueExecution=function(){M||W||(M=!0,Xe(ne))},t.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):He=0<V?Math.floor(1e3/V):5},t.unstable_getCurrentPriorityLevel=function(){return k},t.unstable_getFirstCallbackNode=function(){return o(g)},t.unstable_next=function(V){switch(k){case 1:case 2:case 3:var Z=3;break;default:Z=k}var Y=k;k=Z;try{return V()}finally{k=Y}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(V,Z){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var Y=k;k=V;try{return Z()}finally{k=Y}},t.unstable_scheduleCallback=function(V,Z,Y){var b=t.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?b+Y:b):Y=b,V){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=Y+I,V={id:S++,callback:Z,priorityLevel:V,startTime:Y,expirationTime:I,sortIndex:-1},Y>b?(V.sortIndex=Y,h(c,V),o(g)===null&&V===o(c)&&(F?(X(Ne),Ne=-1):F=!0,ge(C,Y-b))):(V.sortIndex=I,h(g,V),M||W||(M=!0,Xe(ne))),V},t.unstable_shouldYield=Bn,t.unstable_wrapCallback=function(V){var Z=k;return function(){var Y=k;k=Z;try{return V.apply(this,arguments)}finally{k=Y}}}})(Go)),Go}var Jc;function Mf(){return Jc||(Jc=1,Fo.exports=wf()),Fo.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zc;function Nf(){if(Zc)return fn;Zc=1;var t=Xo(),h=Mf();function o(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,l=1;l<arguments.length;l++)n+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,p={};function u(e,n){f(e,n),f(e+"Capture",n)}function f(e,n){for(p[e]=n,e=0;e<n.length;e++)d.add(n[e])}var y=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),g=Object.prototype.hasOwnProperty,c=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,S={},P={};function k(e){return g.call(P,e)?!0:g.call(S,e)?!1:c.test(e)?P[e]=!0:(S[e]=!0,!1)}function W(e,n,l,s){if(l!==null&&l.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return s?!1:l!==null?!l.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function M(e,n,l,s){if(n===null||typeof n>"u"||W(e,n,l,s))return!0;if(s)return!1;if(l!==null)switch(l.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function F(e,n,l,s,i,a,m){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=s,this.attributeNamespace=i,this.mustUseProperty=l,this.propertyName=e,this.type=n,this.sanitizeURL=a,this.removeEmptyString=m}var $={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){$[e]=new F(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];$[n]=new F(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){$[e]=new F(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){$[e]=new F(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){$[e]=new F(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){$[e]=new F(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){$[e]=new F(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){$[e]=new F(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){$[e]=new F(e,5,!1,e.toLowerCase(),null,!1,!1)});var X=/[\-:]([a-z])/g;function ae(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(X,ae);$[n]=new F(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(X,ae);$[n]=new F(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(X,ae);$[n]=new F(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){$[e]=new F(e,1,!1,e.toLowerCase(),null,!1,!1)}),$.xlinkHref=new F("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){$[e]=new F(e,1,!1,e.toLowerCase(),null,!0,!0)});function E(e,n,l,s){var i=$.hasOwnProperty(n)?$[n]:null;(i!==null?i.type!==0:s||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(M(n,l,i,s)&&(l=null),s||i===null?k(n)&&(l===null?e.removeAttribute(n):e.setAttribute(n,""+l)):i.mustUseProperty?e[i.propertyName]=l===null?i.type===3?!1:"":l:(n=i.attributeName,s=i.attributeNamespace,l===null?e.removeAttribute(n):(i=i.type,l=i===3||i===4&&l===!0?"":""+l,s?e.setAttributeNS(s,n,l):e.setAttribute(n,l))))}var C=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ne=Symbol.for("react.element"),A=Symbol.for("react.portal"),ce=Symbol.for("react.fragment"),Ne=Symbol.for("react.strict_mode"),He=Symbol.for("react.profiler"),nn=Symbol.for("react.provider"),Bn=Symbol.for("react.context"),$e=Symbol.for("react.forward_ref"),ze=Symbol.for("react.suspense"),rn=Symbol.for("react.suspense_list"),mn=Symbol.for("react.memo"),Xe=Symbol.for("react.lazy"),ge=Symbol.for("react.offscreen"),V=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=V&&e[V]||e["@@iterator"],typeof e=="function"?e:null)}var Y=Object.assign,b;function I(e){if(b===void 0)try{throw Error()}catch(l){var n=l.stack.trim().match(/\n( *(at )?)/);b=n&&n[1]||""}return`
`+b+e}var te=!1;function se(e,n){if(!e||te)return"";te=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(T){var s=T}Reflect.construct(e,[],n)}else{try{n.call()}catch(T){s=T}e.call(n.prototype)}else{try{throw Error()}catch(T){s=T}e()}}catch(T){if(T&&s&&typeof T.stack=="string"){for(var i=T.stack.split(`
`),a=s.stack.split(`
`),m=i.length-1,v=a.length-1;1<=m&&0<=v&&i[m]!==a[v];)v--;for(;1<=m&&0<=v;m--,v--)if(i[m]!==a[v]){if(m!==1||v!==1)do if(m--,v--,0>v||i[m]!==a[v]){var j=`
`+i[m].replace(" at new "," at ");return e.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",e.displayName)),j}while(1<=m&&0<=v);break}}}finally{te=!1,Error.prepareStackTrace=l}return(e=e?e.displayName||e.name:"")?I(e):""}function ue(e){switch(e.tag){case 5:return I(e.type);case 16:return I("Lazy");case 13:return I("Suspense");case 19:return I("SuspenseList");case 0:case 2:case 15:return e=se(e.type,!1),e;case 11:return e=se(e.type.render,!1),e;case 1:return e=se(e.type,!0),e;default:return""}}function he(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ce:return"Fragment";case A:return"Portal";case He:return"Profiler";case Ne:return"StrictMode";case ze:return"Suspense";case rn:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Bn:return(e.displayName||"Context")+".Consumer";case nn:return(e._context.displayName||"Context")+".Provider";case $e:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case mn:return n=e.displayName||null,n!==null?n:he(e.type)||"Memo";case Xe:n=e._payload,e=e._init;try{return he(e(n))}catch{}}return null}function xe(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return he(n);case 8:return n===Ne?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ye(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Pe(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function gn(e){var n=Pe(e)?"checked":"value",l=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),s=""+e[n];if(!e.hasOwnProperty(n)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var i=l.get,a=l.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(m){s=""+m,a.call(this,m)}}),Object.defineProperty(e,n,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(m){s=""+m},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function hl(e){e._valueTracker||(e._valueTracker=gn(e))}function Zo(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var l=n.getValue(),s="";return e&&(s=Pe(e)?e.checked?"true":"false":e.value),e=s,e!==l?(n.setValue(e),!0):!1}function fl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Hs(e,n){var l=n.checked;return Y({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??e._wrapperState.initialChecked})}function ea(e,n){var l=n.defaultValue==null?"":n.defaultValue,s=n.checked!=null?n.checked:n.defaultChecked;l=ye(n.value!=null?n.value:l),e._wrapperState={initialChecked:s,initialValue:l,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function na(e,n){n=n.checked,n!=null&&E(e,"checked",n,!1)}function As(e,n){na(e,n);var l=ye(n.value),s=n.type;if(l!=null)s==="number"?(l===0&&e.value===""||e.value!=l)&&(e.value=""+l):e.value!==""+l&&(e.value=""+l);else if(s==="submit"||s==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Vs(e,n.type,l):n.hasOwnProperty("defaultValue")&&Vs(e,n.type,ye(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function ra(e,n,l){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var s=n.type;if(!(s!=="submit"&&s!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,l||n===e.value||(e.value=n),e.defaultValue=n}l=e.name,l!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,l!==""&&(e.name=l)}function Vs(e,n,l){(n!=="number"||fl(e.ownerDocument)!==e)&&(l==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+l&&(e.defaultValue=""+l))}var vt=Array.isArray;function Vr(e,n,l,s){if(e=e.options,n){n={};for(var i=0;i<l.length;i++)n["$"+l[i]]=!0;for(l=0;l<e.length;l++)i=n.hasOwnProperty("$"+e[l].value),e[l].selected!==i&&(e[l].selected=i),i&&s&&(e[l].defaultSelected=!0)}else{for(l=""+ye(l),n=null,i=0;i<e.length;i++){if(e[i].value===l){e[i].selected=!0,s&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function Ys(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(o(91));return Y({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ta(e,n){var l=n.value;if(l==null){if(l=n.children,n=n.defaultValue,l!=null){if(n!=null)throw Error(o(92));if(vt(l)){if(1<l.length)throw Error(o(93));l=l[0]}n=l}n==null&&(n=""),l=n}e._wrapperState={initialValue:ye(l)}}function la(e,n){var l=ye(n.value),s=ye(n.defaultValue);l!=null&&(l=""+l,l!==e.value&&(e.value=l),n.defaultValue==null&&e.defaultValue!==l&&(e.defaultValue=l)),s!=null&&(e.defaultValue=""+s)}function sa(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function ia(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $s(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?ia(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var pl,oa=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,l,s,i){MSApp.execUnsafeLocalFunction(function(){return e(n,l,s,i)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(pl=pl||document.createElement("div"),pl.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=pl.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function jt(e,n){if(n){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=n;return}}e.textContent=n}var St={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},wu=["Webkit","ms","Moz","O"];Object.keys(St).forEach(function(e){wu.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),St[n]=St[e]})});function aa(e,n,l){return n==null||typeof n=="boolean"||n===""?"":l||typeof n!="number"||n===0||St.hasOwnProperty(e)&&St[e]?(""+n).trim():n+"px"}function da(e,n){e=e.style;for(var l in n)if(n.hasOwnProperty(l)){var s=l.indexOf("--")===0,i=aa(l,n[l],s);l==="float"&&(l="cssFloat"),s?e.setProperty(l,i):e[l]=i}}var Mu=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zs(e,n){if(n){if(Mu[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(o(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(o(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(o(61))}if(n.style!=null&&typeof n.style!="object")throw Error(o(62))}}function Os(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Us=null;function Bs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ks=null,Yr=null,$r=null;function ca(e){if(e=Yt(e)){if(typeof Ks!="function")throw Error(o(280));var n=e.stateNode;n&&(n=Gl(n),Ks(e.stateNode,e.type,n))}}function ua(e){Yr?$r?$r.push(e):$r=[e]:Yr=e}function ha(){if(Yr){var e=Yr,n=$r;if($r=Yr=null,ca(e),n)for(e=0;e<n.length;e++)ca(n[e])}}function fa(e,n){return e(n)}function pa(){}var Qs=!1;function ma(e,n,l){if(Qs)return e(n,l);Qs=!0;try{return fa(e,n,l)}finally{Qs=!1,(Yr!==null||$r!==null)&&(pa(),ha())}}function xt(e,n){var l=e.stateNode;if(l===null)return null;var s=Gl(l);if(s===null)return null;l=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(o(231,n,typeof l));return l}var Xs=!1;if(y)try{var kt={};Object.defineProperty(kt,"passive",{get:function(){Xs=!0}}),window.addEventListener("test",kt,kt),window.removeEventListener("test",kt,kt)}catch{Xs=!1}function Nu(e,n,l,s,i,a,m,v,j){var T=Array.prototype.slice.call(arguments,3);try{n.apply(l,T)}catch(_){this.onError(_)}}var bt=!1,ml=null,gl=!1,qs=null,Pu={onError:function(e){bt=!0,ml=e}};function Tu(e,n,l,s,i,a,m,v,j){bt=!1,ml=null,Nu.apply(Pu,arguments)}function Wu(e,n,l,s,i,a,m,v,j){if(Tu.apply(this,arguments),bt){if(bt){var T=ml;bt=!1,ml=null}else throw Error(o(198));gl||(gl=!0,qs=T)}}function Mr(e){var n=e,l=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(l=n.return),e=n.return;while(e)}return n.tag===3?l:null}function ga(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ya(e){if(Mr(e)!==e)throw Error(o(188))}function Ru(e){var n=e.alternate;if(!n){if(n=Mr(e),n===null)throw Error(o(188));return n!==e?null:e}for(var l=e,s=n;;){var i=l.return;if(i===null)break;var a=i.alternate;if(a===null){if(s=i.return,s!==null){l=s;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===l)return ya(i),e;if(a===s)return ya(i),n;a=a.sibling}throw Error(o(188))}if(l.return!==s.return)l=i,s=a;else{for(var m=!1,v=i.child;v;){if(v===l){m=!0,l=i,s=a;break}if(v===s){m=!0,s=i,l=a;break}v=v.sibling}if(!m){for(v=a.child;v;){if(v===l){m=!0,l=a,s=i;break}if(v===s){m=!0,s=a,l=i;break}v=v.sibling}if(!m)throw Error(o(189))}}if(l.alternate!==s)throw Error(o(190))}if(l.tag!==3)throw Error(o(188));return l.stateNode.current===l?e:n}function va(e){return e=Ru(e),e!==null?ja(e):null}function ja(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=ja(e);if(n!==null)return n;e=e.sibling}return null}var Sa=h.unstable_scheduleCallback,xa=h.unstable_cancelCallback,Eu=h.unstable_shouldYield,Cu=h.unstable_requestPaint,Ce=h.unstable_now,Iu=h.unstable_getCurrentPriorityLevel,Js=h.unstable_ImmediatePriority,ka=h.unstable_UserBlockingPriority,yl=h.unstable_NormalPriority,Du=h.unstable_LowPriority,ba=h.unstable_IdlePriority,vl=null,Hn=null;function _u(e){if(Hn&&typeof Hn.onCommitFiberRoot=="function")try{Hn.onCommitFiberRoot(vl,e,void 0,(e.current.flags&128)===128)}catch{}}var Rn=Math.clz32?Math.clz32:Lu,Fu=Math.log,Gu=Math.LN2;function Lu(e){return e>>>=0,e===0?32:31-(Fu(e)/Gu|0)|0}var jl=64,Sl=4194304;function wt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function xl(e,n){var l=e.pendingLanes;if(l===0)return 0;var s=0,i=e.suspendedLanes,a=e.pingedLanes,m=l&268435455;if(m!==0){var v=m&~i;v!==0?s=wt(v):(a&=m,a!==0&&(s=wt(a)))}else m=l&~i,m!==0?s=wt(m):a!==0&&(s=wt(a));if(s===0)return 0;if(n!==0&&n!==s&&(n&i)===0&&(i=s&-s,a=n&-n,i>=a||i===16&&(a&4194240)!==0))return n;if((s&4)!==0&&(s|=l&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=s;0<n;)l=31-Rn(n),i=1<<l,s|=e[l],n&=~i;return s}function Hu(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Au(e,n){for(var l=e.suspendedLanes,s=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var m=31-Rn(a),v=1<<m,j=i[m];j===-1?((v&l)===0||(v&s)!==0)&&(i[m]=Hu(v,n)):j<=n&&(e.expiredLanes|=v),a&=~v}}function Zs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function wa(){var e=jl;return jl<<=1,(jl&4194240)===0&&(jl=64),e}function ei(e){for(var n=[],l=0;31>l;l++)n.push(e);return n}function Mt(e,n,l){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Rn(n),e[n]=l}function Vu(e,n){var l=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var s=e.eventTimes;for(e=e.expirationTimes;0<l;){var i=31-Rn(l),a=1<<i;n[i]=0,s[i]=-1,e[i]=-1,l&=~a}}function ni(e,n){var l=e.entangledLanes|=n;for(e=e.entanglements;l;){var s=31-Rn(l),i=1<<s;i&n|e[s]&n&&(e[s]|=n),l&=~i}}var ve=0;function Ma(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Na,ri,Pa,Ta,Wa,ti=!1,kl=[],tr=null,lr=null,sr=null,Nt=new Map,Pt=new Map,ir=[],Yu="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ra(e,n){switch(e){case"focusin":case"focusout":tr=null;break;case"dragenter":case"dragleave":lr=null;break;case"mouseover":case"mouseout":sr=null;break;case"pointerover":case"pointerout":Nt.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pt.delete(n.pointerId)}}function Tt(e,n,l,s,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:l,eventSystemFlags:s,nativeEvent:a,targetContainers:[i]},n!==null&&(n=Yt(n),n!==null&&ri(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function $u(e,n,l,s,i){switch(n){case"focusin":return tr=Tt(tr,e,n,l,s,i),!0;case"dragenter":return lr=Tt(lr,e,n,l,s,i),!0;case"mouseover":return sr=Tt(sr,e,n,l,s,i),!0;case"pointerover":var a=i.pointerId;return Nt.set(a,Tt(Nt.get(a)||null,e,n,l,s,i)),!0;case"gotpointercapture":return a=i.pointerId,Pt.set(a,Tt(Pt.get(a)||null,e,n,l,s,i)),!0}return!1}function Ea(e){var n=Nr(e.target);if(n!==null){var l=Mr(n);if(l!==null){if(n=l.tag,n===13){if(n=ga(l),n!==null){e.blockedOn=n,Wa(e.priority,function(){Pa(l)});return}}else if(n===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function bl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var l=si(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(l===null){l=e.nativeEvent;var s=new l.constructor(l.type,l);Us=s,l.target.dispatchEvent(s),Us=null}else return n=Yt(l),n!==null&&ri(n),e.blockedOn=l,!1;n.shift()}return!0}function Ca(e,n,l){bl(e)&&l.delete(n)}function zu(){ti=!1,tr!==null&&bl(tr)&&(tr=null),lr!==null&&bl(lr)&&(lr=null),sr!==null&&bl(sr)&&(sr=null),Nt.forEach(Ca),Pt.forEach(Ca)}function Wt(e,n){e.blockedOn===n&&(e.blockedOn=null,ti||(ti=!0,h.unstable_scheduleCallback(h.unstable_NormalPriority,zu)))}function Rt(e){function n(i){return Wt(i,e)}if(0<kl.length){Wt(kl[0],e);for(var l=1;l<kl.length;l++){var s=kl[l];s.blockedOn===e&&(s.blockedOn=null)}}for(tr!==null&&Wt(tr,e),lr!==null&&Wt(lr,e),sr!==null&&Wt(sr,e),Nt.forEach(n),Pt.forEach(n),l=0;l<ir.length;l++)s=ir[l],s.blockedOn===e&&(s.blockedOn=null);for(;0<ir.length&&(l=ir[0],l.blockedOn===null);)Ea(l),l.blockedOn===null&&ir.shift()}var zr=C.ReactCurrentBatchConfig,wl=!0;function Ou(e,n,l,s){var i=ve,a=zr.transition;zr.transition=null;try{ve=1,li(e,n,l,s)}finally{ve=i,zr.transition=a}}function Uu(e,n,l,s){var i=ve,a=zr.transition;zr.transition=null;try{ve=4,li(e,n,l,s)}finally{ve=i,zr.transition=a}}function li(e,n,l,s){if(wl){var i=si(e,n,l,s);if(i===null)ki(e,n,s,Ml,l),Ra(e,s);else if($u(i,e,n,l,s))s.stopPropagation();else if(Ra(e,s),n&4&&-1<Yu.indexOf(e)){for(;i!==null;){var a=Yt(i);if(a!==null&&Na(a),a=si(e,n,l,s),a===null&&ki(e,n,s,Ml,l),a===i)break;i=a}i!==null&&s.stopPropagation()}else ki(e,n,s,null,l)}}var Ml=null;function si(e,n,l,s){if(Ml=null,e=Bs(s),e=Nr(e),e!==null)if(n=Mr(e),n===null)e=null;else if(l=n.tag,l===13){if(e=ga(n),e!==null)return e;e=null}else if(l===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Ml=e,null}function Ia(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Iu()){case Js:return 1;case ka:return 4;case yl:case Du:return 16;case ba:return 536870912;default:return 16}default:return 16}}var or=null,ii=null,Nl=null;function Da(){if(Nl)return Nl;var e,n=ii,l=n.length,s,i="value"in or?or.value:or.textContent,a=i.length;for(e=0;e<l&&n[e]===i[e];e++);var m=l-e;for(s=1;s<=m&&n[l-s]===i[a-s];s++);return Nl=i.slice(e,1<s?1-s:void 0)}function Pl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Tl(){return!0}function _a(){return!1}function yn(e){function n(l,s,i,a,m){this._reactName=l,this._targetInst=i,this.type=s,this.nativeEvent=a,this.target=m,this.currentTarget=null;for(var v in e)e.hasOwnProperty(v)&&(l=e[v],this[v]=l?l(a):a[v]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Tl:_a,this.isPropagationStopped=_a,this}return Y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Tl)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Tl)},persist:function(){},isPersistent:Tl}),n}var Or={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},oi=yn(Or),Et=Y({},Or,{view:0,detail:0}),Bu=yn(Et),ai,di,Ct,Wl=Y({},Et,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ui,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ct&&(Ct&&e.type==="mousemove"?(ai=e.screenX-Ct.screenX,di=e.screenY-Ct.screenY):di=ai=0,Ct=e),ai)},movementY:function(e){return"movementY"in e?e.movementY:di}}),Fa=yn(Wl),Ku=Y({},Wl,{dataTransfer:0}),Qu=yn(Ku),Xu=Y({},Et,{relatedTarget:0}),ci=yn(Xu),qu=Y({},Or,{animationName:0,elapsedTime:0,pseudoElement:0}),Ju=yn(qu),Zu=Y({},Or,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),eh=yn(Zu),nh=Y({},Or,{data:0}),Ga=yn(nh),rh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},th={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sh(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=lh[e])?!!n[e]:!1}function ui(){return sh}var ih=Y({},Et,{key:function(e){if(e.key){var n=rh[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Pl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?th[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ui,charCode:function(e){return e.type==="keypress"?Pl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Pl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),oh=yn(ih),ah=Y({},Wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),La=yn(ah),dh=Y({},Et,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ui}),ch=yn(dh),uh=Y({},Or,{propertyName:0,elapsedTime:0,pseudoElement:0}),hh=yn(uh),fh=Y({},Wl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ph=yn(fh),mh=[9,13,27,32],hi=y&&"CompositionEvent"in window,It=null;y&&"documentMode"in document&&(It=document.documentMode);var gh=y&&"TextEvent"in window&&!It,Ha=y&&(!hi||It&&8<It&&11>=It),Aa=" ",Va=!1;function Ya(e,n){switch(e){case"keyup":return mh.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $a(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ur=!1;function yh(e,n){switch(e){case"compositionend":return $a(n);case"keypress":return n.which!==32?null:(Va=!0,Aa);case"textInput":return e=n.data,e===Aa&&Va?null:e;default:return null}}function vh(e,n){if(Ur)return e==="compositionend"||!hi&&Ya(e,n)?(e=Da(),Nl=ii=or=null,Ur=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ha&&n.locale!=="ko"?null:n.data;default:return null}}var jh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function za(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!jh[e.type]:n==="textarea"}function Oa(e,n,l,s){ua(s),n=Dl(n,"onChange"),0<n.length&&(l=new oi("onChange","change",null,l,s),e.push({event:l,listeners:n}))}var Dt=null,_t=null;function Sh(e){dd(e,0)}function Rl(e){var n=qr(e);if(Zo(n))return e}function xh(e,n){if(e==="change")return n}var Ua=!1;if(y){var fi;if(y){var pi="oninput"in document;if(!pi){var Ba=document.createElement("div");Ba.setAttribute("oninput","return;"),pi=typeof Ba.oninput=="function"}fi=pi}else fi=!1;Ua=fi&&(!document.documentMode||9<document.documentMode)}function Ka(){Dt&&(Dt.detachEvent("onpropertychange",Qa),_t=Dt=null)}function Qa(e){if(e.propertyName==="value"&&Rl(_t)){var n=[];Oa(n,_t,e,Bs(e)),ma(Sh,n)}}function kh(e,n,l){e==="focusin"?(Ka(),Dt=n,_t=l,Dt.attachEvent("onpropertychange",Qa)):e==="focusout"&&Ka()}function bh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Rl(_t)}function wh(e,n){if(e==="click")return Rl(n)}function Mh(e,n){if(e==="input"||e==="change")return Rl(n)}function Nh(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var En=typeof Object.is=="function"?Object.is:Nh;function Ft(e,n){if(En(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var l=Object.keys(e),s=Object.keys(n);if(l.length!==s.length)return!1;for(s=0;s<l.length;s++){var i=l[s];if(!g.call(n,i)||!En(e[i],n[i]))return!1}return!0}function Xa(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qa(e,n){var l=Xa(e);e=0;for(var s;l;){if(l.nodeType===3){if(s=e+l.textContent.length,e<=n&&s>=n)return{node:l,offset:n-e};e=s}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Xa(l)}}function Ja(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Ja(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Za(){for(var e=window,n=fl();n instanceof e.HTMLIFrameElement;){try{var l=typeof n.contentWindow.location.href=="string"}catch{l=!1}if(l)e=n.contentWindow;else break;n=fl(e.document)}return n}function mi(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Ph(e){var n=Za(),l=e.focusedElem,s=e.selectionRange;if(n!==l&&l&&l.ownerDocument&&Ja(l.ownerDocument.documentElement,l)){if(s!==null&&mi(l)){if(n=s.start,e=s.end,e===void 0&&(e=n),"selectionStart"in l)l.selectionStart=n,l.selectionEnd=Math.min(e,l.value.length);else if(e=(n=l.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var i=l.textContent.length,a=Math.min(s.start,i);s=s.end===void 0?a:Math.min(s.end,i),!e.extend&&a>s&&(i=s,s=a,a=i),i=qa(l,a);var m=qa(l,s);i&&m&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==m.node||e.focusOffset!==m.offset)&&(n=n.createRange(),n.setStart(i.node,i.offset),e.removeAllRanges(),a>s?(e.addRange(n),e.extend(m.node,m.offset)):(n.setEnd(m.node,m.offset),e.addRange(n)))}}for(n=[],e=l;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<n.length;l++)e=n[l],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Th=y&&"documentMode"in document&&11>=document.documentMode,Br=null,gi=null,Gt=null,yi=!1;function ed(e,n,l){var s=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;yi||Br==null||Br!==fl(s)||(s=Br,"selectionStart"in s&&mi(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Gt&&Ft(Gt,s)||(Gt=s,s=Dl(gi,"onSelect"),0<s.length&&(n=new oi("onSelect","select",null,n,l),e.push({event:n,listeners:s}),n.target=Br)))}function El(e,n){var l={};return l[e.toLowerCase()]=n.toLowerCase(),l["Webkit"+e]="webkit"+n,l["Moz"+e]="moz"+n,l}var Kr={animationend:El("Animation","AnimationEnd"),animationiteration:El("Animation","AnimationIteration"),animationstart:El("Animation","AnimationStart"),transitionend:El("Transition","TransitionEnd")},vi={},nd={};y&&(nd=document.createElement("div").style,"AnimationEvent"in window||(delete Kr.animationend.animation,delete Kr.animationiteration.animation,delete Kr.animationstart.animation),"TransitionEvent"in window||delete Kr.transitionend.transition);function Cl(e){if(vi[e])return vi[e];if(!Kr[e])return e;var n=Kr[e],l;for(l in n)if(n.hasOwnProperty(l)&&l in nd)return vi[e]=n[l];return e}var rd=Cl("animationend"),td=Cl("animationiteration"),ld=Cl("animationstart"),sd=Cl("transitionend"),id=new Map,od="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ar(e,n){id.set(e,n),u(n,[e])}for(var ji=0;ji<od.length;ji++){var Si=od[ji],Wh=Si.toLowerCase(),Rh=Si[0].toUpperCase()+Si.slice(1);ar(Wh,"on"+Rh)}ar(rd,"onAnimationEnd"),ar(td,"onAnimationIteration"),ar(ld,"onAnimationStart"),ar("dblclick","onDoubleClick"),ar("focusin","onFocus"),ar("focusout","onBlur"),ar(sd,"onTransitionEnd"),f("onMouseEnter",["mouseout","mouseover"]),f("onMouseLeave",["mouseout","mouseover"]),f("onPointerEnter",["pointerout","pointerover"]),f("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Lt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Eh=new Set("cancel close invalid load scroll toggle".split(" ").concat(Lt));function ad(e,n,l){var s=e.type||"unknown-event";e.currentTarget=l,Wu(s,n,void 0,e),e.currentTarget=null}function dd(e,n){n=(n&4)!==0;for(var l=0;l<e.length;l++){var s=e[l],i=s.event;s=s.listeners;e:{var a=void 0;if(n)for(var m=s.length-1;0<=m;m--){var v=s[m],j=v.instance,T=v.currentTarget;if(v=v.listener,j!==a&&i.isPropagationStopped())break e;ad(i,v,T),a=j}else for(m=0;m<s.length;m++){if(v=s[m],j=v.instance,T=v.currentTarget,v=v.listener,j!==a&&i.isPropagationStopped())break e;ad(i,v,T),a=j}}}if(gl)throw e=qs,gl=!1,qs=null,e}function we(e,n){var l=n[Ti];l===void 0&&(l=n[Ti]=new Set);var s=e+"__bubble";l.has(s)||(cd(n,e,2,!1),l.add(s))}function xi(e,n,l){var s=0;n&&(s|=4),cd(l,e,s,n)}var Il="_reactListening"+Math.random().toString(36).slice(2);function Ht(e){if(!e[Il]){e[Il]=!0,d.forEach(function(l){l!=="selectionchange"&&(Eh.has(l)||xi(l,!1,e),xi(l,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Il]||(n[Il]=!0,xi("selectionchange",!1,n))}}function cd(e,n,l,s){switch(Ia(n)){case 1:var i=Ou;break;case 4:i=Uu;break;default:i=li}l=i.bind(null,n,l,e),i=void 0,!Xs||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),s?i!==void 0?e.addEventListener(n,l,{capture:!0,passive:i}):e.addEventListener(n,l,!0):i!==void 0?e.addEventListener(n,l,{passive:i}):e.addEventListener(n,l,!1)}function ki(e,n,l,s,i){var a=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var v=s.stateNode.containerInfo;if(v===i||v.nodeType===8&&v.parentNode===i)break;if(m===4)for(m=s.return;m!==null;){var j=m.tag;if((j===3||j===4)&&(j=m.stateNode.containerInfo,j===i||j.nodeType===8&&j.parentNode===i))return;m=m.return}for(;v!==null;){if(m=Nr(v),m===null)return;if(j=m.tag,j===5||j===6){s=a=m;continue e}v=v.parentNode}}s=s.return}ma(function(){var T=a,_=Bs(l),G=[];e:{var D=id.get(e);if(D!==void 0){var z=oi,B=e;switch(e){case"keypress":if(Pl(l)===0)break e;case"keydown":case"keyup":z=oh;break;case"focusin":B="focus",z=ci;break;case"focusout":B="blur",z=ci;break;case"beforeblur":case"afterblur":z=ci;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":z=Fa;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":z=Qu;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":z=ch;break;case rd:case td:case ld:z=Ju;break;case sd:z=hh;break;case"scroll":z=Bu;break;case"wheel":z=ph;break;case"copy":case"cut":case"paste":z=eh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":z=La}var K=(n&4)!==0,Ie=!K&&e==="scroll",w=K?D!==null?D+"Capture":null:D;K=[];for(var x=T,N;x!==null;){N=x;var H=N.stateNode;if(N.tag===5&&H!==null&&(N=H,w!==null&&(H=xt(x,w),H!=null&&K.push(At(x,H,N)))),Ie)break;x=x.return}0<K.length&&(D=new z(D,B,null,l,_),G.push({event:D,listeners:K}))}}if((n&7)===0){e:{if(D=e==="mouseover"||e==="pointerover",z=e==="mouseout"||e==="pointerout",D&&l!==Us&&(B=l.relatedTarget||l.fromElement)&&(Nr(B)||B[Kn]))break e;if((z||D)&&(D=_.window===_?_:(D=_.ownerDocument)?D.defaultView||D.parentWindow:window,z?(B=l.relatedTarget||l.toElement,z=T,B=B?Nr(B):null,B!==null&&(Ie=Mr(B),B!==Ie||B.tag!==5&&B.tag!==6)&&(B=null)):(z=null,B=T),z!==B)){if(K=Fa,H="onMouseLeave",w="onMouseEnter",x="mouse",(e==="pointerout"||e==="pointerover")&&(K=La,H="onPointerLeave",w="onPointerEnter",x="pointer"),Ie=z==null?D:qr(z),N=B==null?D:qr(B),D=new K(H,x+"leave",z,l,_),D.target=Ie,D.relatedTarget=N,H=null,Nr(_)===T&&(K=new K(w,x+"enter",B,l,_),K.target=N,K.relatedTarget=Ie,H=K),Ie=H,z&&B)n:{for(K=z,w=B,x=0,N=K;N;N=Qr(N))x++;for(N=0,H=w;H;H=Qr(H))N++;for(;0<x-N;)K=Qr(K),x--;for(;0<N-x;)w=Qr(w),N--;for(;x--;){if(K===w||w!==null&&K===w.alternate)break n;K=Qr(K),w=Qr(w)}K=null}else K=null;z!==null&&ud(G,D,z,K,!1),B!==null&&Ie!==null&&ud(G,Ie,B,K,!0)}}e:{if(D=T?qr(T):window,z=D.nodeName&&D.nodeName.toLowerCase(),z==="select"||z==="input"&&D.type==="file")var Q=xh;else if(za(D))if(Ua)Q=Mh;else{Q=bh;var q=kh}else(z=D.nodeName)&&z.toLowerCase()==="input"&&(D.type==="checkbox"||D.type==="radio")&&(Q=wh);if(Q&&(Q=Q(e,T))){Oa(G,Q,l,_);break e}q&&q(e,D,T),e==="focusout"&&(q=D._wrapperState)&&q.controlled&&D.type==="number"&&Vs(D,"number",D.value)}switch(q=T?qr(T):window,e){case"focusin":(za(q)||q.contentEditable==="true")&&(Br=q,gi=T,Gt=null);break;case"focusout":Gt=gi=Br=null;break;case"mousedown":yi=!0;break;case"contextmenu":case"mouseup":case"dragend":yi=!1,ed(G,l,_);break;case"selectionchange":if(Th)break;case"keydown":case"keyup":ed(G,l,_)}var J;if(hi)e:{switch(e){case"compositionstart":var re="onCompositionStart";break e;case"compositionend":re="onCompositionEnd";break e;case"compositionupdate":re="onCompositionUpdate";break e}re=void 0}else Ur?Ya(e,l)&&(re="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(re="onCompositionStart");re&&(Ha&&l.locale!=="ko"&&(Ur||re!=="onCompositionStart"?re==="onCompositionEnd"&&Ur&&(J=Da()):(or=_,ii="value"in or?or.value:or.textContent,Ur=!0)),q=Dl(T,re),0<q.length&&(re=new Ga(re,e,null,l,_),G.push({event:re,listeners:q}),J?re.data=J:(J=$a(l),J!==null&&(re.data=J)))),(J=gh?yh(e,l):vh(e,l))&&(T=Dl(T,"onBeforeInput"),0<T.length&&(_=new Ga("onBeforeInput","beforeinput",null,l,_),G.push({event:_,listeners:T}),_.data=J))}dd(G,n)})}function At(e,n,l){return{instance:e,listener:n,currentTarget:l}}function Dl(e,n){for(var l=n+"Capture",s=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=xt(e,l),a!=null&&s.unshift(At(e,a,i)),a=xt(e,n),a!=null&&s.push(At(e,a,i))),e=e.return}return s}function Qr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ud(e,n,l,s,i){for(var a=n._reactName,m=[];l!==null&&l!==s;){var v=l,j=v.alternate,T=v.stateNode;if(j!==null&&j===s)break;v.tag===5&&T!==null&&(v=T,i?(j=xt(l,a),j!=null&&m.unshift(At(l,j,v))):i||(j=xt(l,a),j!=null&&m.push(At(l,j,v)))),l=l.return}m.length!==0&&e.push({event:n,listeners:m})}var Ch=/\r\n?/g,Ih=/\u0000|\uFFFD/g;function hd(e){return(typeof e=="string"?e:""+e).replace(Ch,`
`).replace(Ih,"")}function _l(e,n,l){if(n=hd(n),hd(e)!==n&&l)throw Error(o(425))}function Fl(){}var bi=null,wi=null;function Mi(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Ni=typeof setTimeout=="function"?setTimeout:void 0,Dh=typeof clearTimeout=="function"?clearTimeout:void 0,fd=typeof Promise=="function"?Promise:void 0,_h=typeof queueMicrotask=="function"?queueMicrotask:typeof fd<"u"?function(e){return fd.resolve(null).then(e).catch(Fh)}:Ni;function Fh(e){setTimeout(function(){throw e})}function Pi(e,n){var l=n,s=0;do{var i=l.nextSibling;if(e.removeChild(l),i&&i.nodeType===8)if(l=i.data,l==="/$"){if(s===0){e.removeChild(i),Rt(n);return}s--}else l!=="$"&&l!=="$?"&&l!=="$!"||s++;l=i}while(l);Rt(n)}function dr(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function pd(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"){if(n===0)return e;n--}else l==="/$"&&n++}e=e.previousSibling}return null}var Xr=Math.random().toString(36).slice(2),An="__reactFiber$"+Xr,Vt="__reactProps$"+Xr,Kn="__reactContainer$"+Xr,Ti="__reactEvents$"+Xr,Gh="__reactListeners$"+Xr,Lh="__reactHandles$"+Xr;function Nr(e){var n=e[An];if(n)return n;for(var l=e.parentNode;l;){if(n=l[Kn]||l[An]){if(l=n.alternate,n.child!==null||l!==null&&l.child!==null)for(e=pd(e);e!==null;){if(l=e[An])return l;e=pd(e)}return n}e=l,l=e.parentNode}return null}function Yt(e){return e=e[An]||e[Kn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function qr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(o(33))}function Gl(e){return e[Vt]||null}var Wi=[],Jr=-1;function cr(e){return{current:e}}function Me(e){0>Jr||(e.current=Wi[Jr],Wi[Jr]=null,Jr--)}function ke(e,n){Jr++,Wi[Jr]=e.current,e.current=n}var ur={},qe=cr(ur),an=cr(!1),Pr=ur;function Zr(e,n){var l=e.type.contextTypes;if(!l)return ur;var s=e.stateNode;if(s&&s.__reactInternalMemoizedUnmaskedChildContext===n)return s.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in l)i[a]=n[a];return s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=i),i}function dn(e){return e=e.childContextTypes,e!=null}function Ll(){Me(an),Me(qe)}function md(e,n,l){if(qe.current!==ur)throw Error(o(168));ke(qe,n),ke(an,l)}function gd(e,n,l){var s=e.stateNode;if(n=n.childContextTypes,typeof s.getChildContext!="function")return l;s=s.getChildContext();for(var i in s)if(!(i in n))throw Error(o(108,xe(e)||"Unknown",i));return Y({},l,s)}function Hl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||ur,Pr=qe.current,ke(qe,e),ke(an,an.current),!0}function yd(e,n,l){var s=e.stateNode;if(!s)throw Error(o(169));l?(e=gd(e,n,Pr),s.__reactInternalMemoizedMergedChildContext=e,Me(an),Me(qe),ke(qe,e)):Me(an),ke(an,l)}var Qn=null,Al=!1,Ri=!1;function vd(e){Qn===null?Qn=[e]:Qn.push(e)}function Hh(e){Al=!0,vd(e)}function hr(){if(!Ri&&Qn!==null){Ri=!0;var e=0,n=ve;try{var l=Qn;for(ve=1;e<l.length;e++){var s=l[e];do s=s(!0);while(s!==null)}Qn=null,Al=!1}catch(i){throw Qn!==null&&(Qn=Qn.slice(e+1)),Sa(Js,hr),i}finally{ve=n,Ri=!1}}return null}var et=[],nt=0,Vl=null,Yl=0,wn=[],Mn=0,Tr=null,Xn=1,qn="";function Wr(e,n){et[nt++]=Yl,et[nt++]=Vl,Vl=e,Yl=n}function jd(e,n,l){wn[Mn++]=Xn,wn[Mn++]=qn,wn[Mn++]=Tr,Tr=e;var s=Xn;e=qn;var i=32-Rn(s)-1;s&=~(1<<i),l+=1;var a=32-Rn(n)+i;if(30<a){var m=i-i%5;a=(s&(1<<m)-1).toString(32),s>>=m,i-=m,Xn=1<<32-Rn(n)+i|l<<i|s,qn=a+e}else Xn=1<<a|l<<i|s,qn=e}function Ei(e){e.return!==null&&(Wr(e,1),jd(e,1,0))}function Ci(e){for(;e===Vl;)Vl=et[--nt],et[nt]=null,Yl=et[--nt],et[nt]=null;for(;e===Tr;)Tr=wn[--Mn],wn[Mn]=null,qn=wn[--Mn],wn[Mn]=null,Xn=wn[--Mn],wn[Mn]=null}var vn=null,jn=null,Te=!1,Cn=null;function Sd(e,n){var l=Wn(5,null,null,0);l.elementType="DELETED",l.stateNode=n,l.return=e,n=e.deletions,n===null?(e.deletions=[l],e.flags|=16):n.push(l)}function xd(e,n){switch(e.tag){case 5:var l=e.type;return n=n.nodeType!==1||l.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,vn=e,jn=dr(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,vn=e,jn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(l=Tr!==null?{id:Xn,overflow:qn}:null,e.memoizedState={dehydrated:n,treeContext:l,retryLane:1073741824},l=Wn(18,null,null,0),l.stateNode=n,l.return=e,e.child=l,vn=e,jn=null,!0):!1;default:return!1}}function Ii(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Di(e){if(Te){var n=jn;if(n){var l=n;if(!xd(e,n)){if(Ii(e))throw Error(o(418));n=dr(l.nextSibling);var s=vn;n&&xd(e,n)?Sd(s,l):(e.flags=e.flags&-4097|2,Te=!1,vn=e)}}else{if(Ii(e))throw Error(o(418));e.flags=e.flags&-4097|2,Te=!1,vn=e}}}function kd(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;vn=e}function $l(e){if(e!==vn)return!1;if(!Te)return kd(e),Te=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Mi(e.type,e.memoizedProps)),n&&(n=jn)){if(Ii(e))throw bd(),Error(o(418));for(;n;)Sd(e,n),n=dr(n.nextSibling)}if(kd(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"){if(n===0){jn=dr(e.nextSibling);break e}n--}else l!=="$"&&l!=="$!"&&l!=="$?"||n++}e=e.nextSibling}jn=null}}else jn=vn?dr(e.stateNode.nextSibling):null;return!0}function bd(){for(var e=jn;e;)e=dr(e.nextSibling)}function rt(){jn=vn=null,Te=!1}function _i(e){Cn===null?Cn=[e]:Cn.push(e)}var Ah=C.ReactCurrentBatchConfig;function $t(e,n,l){if(e=l.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(o(309));var s=l.stateNode}if(!s)throw Error(o(147,e));var i=s,a=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===a?n.ref:(n=function(m){var v=i.refs;m===null?delete v[a]:v[a]=m},n._stringRef=a,n)}if(typeof e!="string")throw Error(o(284));if(!l._owner)throw Error(o(290,e))}return e}function zl(e,n){throw e=Object.prototype.toString.call(n),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function wd(e){var n=e._init;return n(e._payload)}function Md(e){function n(w,x){if(e){var N=w.deletions;N===null?(w.deletions=[x],w.flags|=16):N.push(x)}}function l(w,x){if(!e)return null;for(;x!==null;)n(w,x),x=x.sibling;return null}function s(w,x){for(w=new Map;x!==null;)x.key!==null?w.set(x.key,x):w.set(x.index,x),x=x.sibling;return w}function i(w,x){return w=Sr(w,x),w.index=0,w.sibling=null,w}function a(w,x,N){return w.index=N,e?(N=w.alternate,N!==null?(N=N.index,N<x?(w.flags|=2,x):N):(w.flags|=2,x)):(w.flags|=1048576,x)}function m(w){return e&&w.alternate===null&&(w.flags|=2),w}function v(w,x,N,H){return x===null||x.tag!==6?(x=Po(N,w.mode,H),x.return=w,x):(x=i(x,N),x.return=w,x)}function j(w,x,N,H){var Q=N.type;return Q===ce?_(w,x,N.props.children,H,N.key):x!==null&&(x.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===Xe&&wd(Q)===x.type)?(H=i(x,N.props),H.ref=$t(w,x,N),H.return=w,H):(H=ps(N.type,N.key,N.props,null,w.mode,H),H.ref=$t(w,x,N),H.return=w,H)}function T(w,x,N,H){return x===null||x.tag!==4||x.stateNode.containerInfo!==N.containerInfo||x.stateNode.implementation!==N.implementation?(x=To(N,w.mode,H),x.return=w,x):(x=i(x,N.children||[]),x.return=w,x)}function _(w,x,N,H,Q){return x===null||x.tag!==7?(x=Gr(N,w.mode,H,Q),x.return=w,x):(x=i(x,N),x.return=w,x)}function G(w,x,N){if(typeof x=="string"&&x!==""||typeof x=="number")return x=Po(""+x,w.mode,N),x.return=w,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ne:return N=ps(x.type,x.key,x.props,null,w.mode,N),N.ref=$t(w,null,x),N.return=w,N;case A:return x=To(x,w.mode,N),x.return=w,x;case Xe:var H=x._init;return G(w,H(x._payload),N)}if(vt(x)||Z(x))return x=Gr(x,w.mode,N,null),x.return=w,x;zl(w,x)}return null}function D(w,x,N,H){var Q=x!==null?x.key:null;if(typeof N=="string"&&N!==""||typeof N=="number")return Q!==null?null:v(w,x,""+N,H);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case ne:return N.key===Q?j(w,x,N,H):null;case A:return N.key===Q?T(w,x,N,H):null;case Xe:return Q=N._init,D(w,x,Q(N._payload),H)}if(vt(N)||Z(N))return Q!==null?null:_(w,x,N,H,null);zl(w,N)}return null}function z(w,x,N,H,Q){if(typeof H=="string"&&H!==""||typeof H=="number")return w=w.get(N)||null,v(x,w,""+H,Q);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case ne:return w=w.get(H.key===null?N:H.key)||null,j(x,w,H,Q);case A:return w=w.get(H.key===null?N:H.key)||null,T(x,w,H,Q);case Xe:var q=H._init;return z(w,x,N,q(H._payload),Q)}if(vt(H)||Z(H))return w=w.get(N)||null,_(x,w,H,Q,null);zl(x,H)}return null}function B(w,x,N,H){for(var Q=null,q=null,J=x,re=x=0,Ye=null;J!==null&&re<N.length;re++){J.index>re?(Ye=J,J=null):Ye=J.sibling;var pe=D(w,J,N[re],H);if(pe===null){J===null&&(J=Ye);break}e&&J&&pe.alternate===null&&n(w,J),x=a(pe,x,re),q===null?Q=pe:q.sibling=pe,q=pe,J=Ye}if(re===N.length)return l(w,J),Te&&Wr(w,re),Q;if(J===null){for(;re<N.length;re++)J=G(w,N[re],H),J!==null&&(x=a(J,x,re),q===null?Q=J:q.sibling=J,q=J);return Te&&Wr(w,re),Q}for(J=s(w,J);re<N.length;re++)Ye=z(J,w,re,N[re],H),Ye!==null&&(e&&Ye.alternate!==null&&J.delete(Ye.key===null?re:Ye.key),x=a(Ye,x,re),q===null?Q=Ye:q.sibling=Ye,q=Ye);return e&&J.forEach(function(xr){return n(w,xr)}),Te&&Wr(w,re),Q}function K(w,x,N,H){var Q=Z(N);if(typeof Q!="function")throw Error(o(150));if(N=Q.call(N),N==null)throw Error(o(151));for(var q=Q=null,J=x,re=x=0,Ye=null,pe=N.next();J!==null&&!pe.done;re++,pe=N.next()){J.index>re?(Ye=J,J=null):Ye=J.sibling;var xr=D(w,J,pe.value,H);if(xr===null){J===null&&(J=Ye);break}e&&J&&xr.alternate===null&&n(w,J),x=a(xr,x,re),q===null?Q=xr:q.sibling=xr,q=xr,J=Ye}if(pe.done)return l(w,J),Te&&Wr(w,re),Q;if(J===null){for(;!pe.done;re++,pe=N.next())pe=G(w,pe.value,H),pe!==null&&(x=a(pe,x,re),q===null?Q=pe:q.sibling=pe,q=pe);return Te&&Wr(w,re),Q}for(J=s(w,J);!pe.done;re++,pe=N.next())pe=z(J,w,re,pe.value,H),pe!==null&&(e&&pe.alternate!==null&&J.delete(pe.key===null?re:pe.key),x=a(pe,x,re),q===null?Q=pe:q.sibling=pe,q=pe);return e&&J.forEach(function(Sf){return n(w,Sf)}),Te&&Wr(w,re),Q}function Ie(w,x,N,H){if(typeof N=="object"&&N!==null&&N.type===ce&&N.key===null&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case ne:e:{for(var Q=N.key,q=x;q!==null;){if(q.key===Q){if(Q=N.type,Q===ce){if(q.tag===7){l(w,q.sibling),x=i(q,N.props.children),x.return=w,w=x;break e}}else if(q.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===Xe&&wd(Q)===q.type){l(w,q.sibling),x=i(q,N.props),x.ref=$t(w,q,N),x.return=w,w=x;break e}l(w,q);break}else n(w,q);q=q.sibling}N.type===ce?(x=Gr(N.props.children,w.mode,H,N.key),x.return=w,w=x):(H=ps(N.type,N.key,N.props,null,w.mode,H),H.ref=$t(w,x,N),H.return=w,w=H)}return m(w);case A:e:{for(q=N.key;x!==null;){if(x.key===q)if(x.tag===4&&x.stateNode.containerInfo===N.containerInfo&&x.stateNode.implementation===N.implementation){l(w,x.sibling),x=i(x,N.children||[]),x.return=w,w=x;break e}else{l(w,x);break}else n(w,x);x=x.sibling}x=To(N,w.mode,H),x.return=w,w=x}return m(w);case Xe:return q=N._init,Ie(w,x,q(N._payload),H)}if(vt(N))return B(w,x,N,H);if(Z(N))return K(w,x,N,H);zl(w,N)}return typeof N=="string"&&N!==""||typeof N=="number"?(N=""+N,x!==null&&x.tag===6?(l(w,x.sibling),x=i(x,N),x.return=w,w=x):(l(w,x),x=Po(N,w.mode,H),x.return=w,w=x),m(w)):l(w,x)}return Ie}var tt=Md(!0),Nd=Md(!1),Ol=cr(null),Ul=null,lt=null,Fi=null;function Gi(){Fi=lt=Ul=null}function Li(e){var n=Ol.current;Me(Ol),e._currentValue=n}function Hi(e,n,l){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===l)break;e=e.return}}function st(e,n){Ul=e,Fi=lt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(cn=!0),e.firstContext=null)}function Nn(e){var n=e._currentValue;if(Fi!==e)if(e={context:e,memoizedValue:n,next:null},lt===null){if(Ul===null)throw Error(o(308));lt=e,Ul.dependencies={lanes:0,firstContext:e}}else lt=lt.next=e;return n}var Rr=null;function Ai(e){Rr===null?Rr=[e]:Rr.push(e)}function Pd(e,n,l,s){var i=n.interleaved;return i===null?(l.next=l,Ai(n)):(l.next=i.next,i.next=l),n.interleaved=l,Jn(e,s)}function Jn(e,n){e.lanes|=n;var l=e.alternate;for(l!==null&&(l.lanes|=n),l=e,e=e.return;e!==null;)e.childLanes|=n,l=e.alternate,l!==null&&(l.childLanes|=n),l=e,e=e.return;return l.tag===3?l.stateNode:null}var fr=!1;function Vi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Td(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Zn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function pr(e,n,l){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(fe&2)!==0){var i=s.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),s.pending=n,Jn(e,l)}return i=s.interleaved,i===null?(n.next=n,Ai(s)):(n.next=i.next,i.next=n),s.interleaved=n,Jn(e,l)}function Bl(e,n,l){if(n=n.updateQueue,n!==null&&(n=n.shared,(l&4194240)!==0)){var s=n.lanes;s&=e.pendingLanes,l|=s,n.lanes=l,ni(e,l)}}function Wd(e,n){var l=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,l===s)){var i=null,a=null;if(l=l.firstBaseUpdate,l!==null){do{var m={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};a===null?i=a=m:a=a.next=m,l=l.next}while(l!==null);a===null?i=a=n:a=a.next=n}else i=a=n;l={baseState:s.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:s.shared,effects:s.effects},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=n:e.next=n,l.lastBaseUpdate=n}function Kl(e,n,l,s){var i=e.updateQueue;fr=!1;var a=i.firstBaseUpdate,m=i.lastBaseUpdate,v=i.shared.pending;if(v!==null){i.shared.pending=null;var j=v,T=j.next;j.next=null,m===null?a=T:m.next=T,m=j;var _=e.alternate;_!==null&&(_=_.updateQueue,v=_.lastBaseUpdate,v!==m&&(v===null?_.firstBaseUpdate=T:v.next=T,_.lastBaseUpdate=j))}if(a!==null){var G=i.baseState;m=0,_=T=j=null,v=a;do{var D=v.lane,z=v.eventTime;if((s&D)===D){_!==null&&(_=_.next={eventTime:z,lane:0,tag:v.tag,payload:v.payload,callback:v.callback,next:null});e:{var B=e,K=v;switch(D=n,z=l,K.tag){case 1:if(B=K.payload,typeof B=="function"){G=B.call(z,G,D);break e}G=B;break e;case 3:B.flags=B.flags&-65537|128;case 0:if(B=K.payload,D=typeof B=="function"?B.call(z,G,D):B,D==null)break e;G=Y({},G,D);break e;case 2:fr=!0}}v.callback!==null&&v.lane!==0&&(e.flags|=64,D=i.effects,D===null?i.effects=[v]:D.push(v))}else z={eventTime:z,lane:D,tag:v.tag,payload:v.payload,callback:v.callback,next:null},_===null?(T=_=z,j=G):_=_.next=z,m|=D;if(v=v.next,v===null){if(v=i.shared.pending,v===null)break;D=v,v=D.next,D.next=null,i.lastBaseUpdate=D,i.shared.pending=null}}while(!0);if(_===null&&(j=G),i.baseState=j,i.firstBaseUpdate=T,i.lastBaseUpdate=_,n=i.shared.interleaved,n!==null){i=n;do m|=i.lane,i=i.next;while(i!==n)}else a===null&&(i.shared.lanes=0);Ir|=m,e.lanes=m,e.memoizedState=G}}function Rd(e,n,l){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var s=e[n],i=s.callback;if(i!==null){if(s.callback=null,s=l,typeof i!="function")throw Error(o(191,i));i.call(s)}}}var zt={},Vn=cr(zt),Ot=cr(zt),Ut=cr(zt);function Er(e){if(e===zt)throw Error(o(174));return e}function Yi(e,n){switch(ke(Ut,n),ke(Ot,e),ke(Vn,zt),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:$s(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=$s(n,e)}Me(Vn),ke(Vn,n)}function it(){Me(Vn),Me(Ot),Me(Ut)}function Ed(e){Er(Ut.current);var n=Er(Vn.current),l=$s(n,e.type);n!==l&&(ke(Ot,e),ke(Vn,l))}function $i(e){Ot.current===e&&(Me(Vn),Me(Ot))}var We=cr(0);function Ql(e){for(var n=e;n!==null;){if(n.tag===13){var l=n.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var zi=[];function Oi(){for(var e=0;e<zi.length;e++)zi[e]._workInProgressVersionPrimary=null;zi.length=0}var Xl=C.ReactCurrentDispatcher,Ui=C.ReactCurrentBatchConfig,Cr=0,Re=null,Fe=null,Ae=null,ql=!1,Bt=!1,Kt=0,Vh=0;function Je(){throw Error(o(321))}function Bi(e,n){if(n===null)return!1;for(var l=0;l<n.length&&l<e.length;l++)if(!En(e[l],n[l]))return!1;return!0}function Ki(e,n,l,s,i,a){if(Cr=a,Re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Xl.current=e===null||e.memoizedState===null?Oh:Uh,e=l(s,i),Bt){a=0;do{if(Bt=!1,Kt=0,25<=a)throw Error(o(301));a+=1,Ae=Fe=null,n.updateQueue=null,Xl.current=Bh,e=l(s,i)}while(Bt)}if(Xl.current=es,n=Fe!==null&&Fe.next!==null,Cr=0,Ae=Fe=Re=null,ql=!1,n)throw Error(o(300));return e}function Qi(){var e=Kt!==0;return Kt=0,e}function Yn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ae===null?Re.memoizedState=Ae=e:Ae=Ae.next=e,Ae}function Pn(){if(Fe===null){var e=Re.alternate;e=e!==null?e.memoizedState:null}else e=Fe.next;var n=Ae===null?Re.memoizedState:Ae.next;if(n!==null)Ae=n,Fe=e;else{if(e===null)throw Error(o(310));Fe=e,e={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},Ae===null?Re.memoizedState=Ae=e:Ae=Ae.next=e}return Ae}function Qt(e,n){return typeof n=="function"?n(e):n}function Xi(e){var n=Pn(),l=n.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=e;var s=Fe,i=s.baseQueue,a=l.pending;if(a!==null){if(i!==null){var m=i.next;i.next=a.next,a.next=m}s.baseQueue=i=a,l.pending=null}if(i!==null){a=i.next,s=s.baseState;var v=m=null,j=null,T=a;do{var _=T.lane;if((Cr&_)===_)j!==null&&(j=j.next={lane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),s=T.hasEagerState?T.eagerState:e(s,T.action);else{var G={lane:_,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null};j===null?(v=j=G,m=s):j=j.next=G,Re.lanes|=_,Ir|=_}T=T.next}while(T!==null&&T!==a);j===null?m=s:j.next=v,En(s,n.memoizedState)||(cn=!0),n.memoizedState=s,n.baseState=m,n.baseQueue=j,l.lastRenderedState=s}if(e=l.interleaved,e!==null){i=e;do a=i.lane,Re.lanes|=a,Ir|=a,i=i.next;while(i!==e)}else i===null&&(l.lanes=0);return[n.memoizedState,l.dispatch]}function qi(e){var n=Pn(),l=n.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=e;var s=l.dispatch,i=l.pending,a=n.memoizedState;if(i!==null){l.pending=null;var m=i=i.next;do a=e(a,m.action),m=m.next;while(m!==i);En(a,n.memoizedState)||(cn=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),l.lastRenderedState=a}return[a,s]}function Cd(){}function Id(e,n){var l=Re,s=Pn(),i=n(),a=!En(s.memoizedState,i);if(a&&(s.memoizedState=i,cn=!0),s=s.queue,Ji(Fd.bind(null,l,s,e),[e]),s.getSnapshot!==n||a||Ae!==null&&Ae.memoizedState.tag&1){if(l.flags|=2048,Xt(9,_d.bind(null,l,s,i,n),void 0,null),Ve===null)throw Error(o(349));(Cr&30)!==0||Dd(l,n,i)}return i}function Dd(e,n,l){e.flags|=16384,e={getSnapshot:n,value:l},n=Re.updateQueue,n===null?(n={lastEffect:null,stores:null},Re.updateQueue=n,n.stores=[e]):(l=n.stores,l===null?n.stores=[e]:l.push(e))}function _d(e,n,l,s){n.value=l,n.getSnapshot=s,Gd(n)&&Ld(e)}function Fd(e,n,l){return l(function(){Gd(n)&&Ld(e)})}function Gd(e){var n=e.getSnapshot;e=e.value;try{var l=n();return!En(e,l)}catch{return!0}}function Ld(e){var n=Jn(e,1);n!==null&&Fn(n,e,1,-1)}function Hd(e){var n=Yn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qt,lastRenderedState:e},n.queue=e,e=e.dispatch=zh.bind(null,Re,e),[n.memoizedState,e]}function Xt(e,n,l,s){return e={tag:e,create:n,destroy:l,deps:s,next:null},n=Re.updateQueue,n===null?(n={lastEffect:null,stores:null},Re.updateQueue=n,n.lastEffect=e.next=e):(l=n.lastEffect,l===null?n.lastEffect=e.next=e:(s=l.next,l.next=e,e.next=s,n.lastEffect=e)),e}function Ad(){return Pn().memoizedState}function Jl(e,n,l,s){var i=Yn();Re.flags|=e,i.memoizedState=Xt(1|n,l,void 0,s===void 0?null:s)}function Zl(e,n,l,s){var i=Pn();s=s===void 0?null:s;var a=void 0;if(Fe!==null){var m=Fe.memoizedState;if(a=m.destroy,s!==null&&Bi(s,m.deps)){i.memoizedState=Xt(n,l,a,s);return}}Re.flags|=e,i.memoizedState=Xt(1|n,l,a,s)}function Vd(e,n){return Jl(8390656,8,e,n)}function Ji(e,n){return Zl(2048,8,e,n)}function Yd(e,n){return Zl(4,2,e,n)}function $d(e,n){return Zl(4,4,e,n)}function zd(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Od(e,n,l){return l=l!=null?l.concat([e]):null,Zl(4,4,zd.bind(null,n,e),l)}function Zi(){}function Ud(e,n){var l=Pn();n=n===void 0?null:n;var s=l.memoizedState;return s!==null&&n!==null&&Bi(n,s[1])?s[0]:(l.memoizedState=[e,n],e)}function Bd(e,n){var l=Pn();n=n===void 0?null:n;var s=l.memoizedState;return s!==null&&n!==null&&Bi(n,s[1])?s[0]:(e=e(),l.memoizedState=[e,n],e)}function Kd(e,n,l){return(Cr&21)===0?(e.baseState&&(e.baseState=!1,cn=!0),e.memoizedState=l):(En(l,n)||(l=wa(),Re.lanes|=l,Ir|=l,e.baseState=!0),n)}function Yh(e,n){var l=ve;ve=l!==0&&4>l?l:4,e(!0);var s=Ui.transition;Ui.transition={};try{e(!1),n()}finally{ve=l,Ui.transition=s}}function Qd(){return Pn().memoizedState}function $h(e,n,l){var s=vr(e);if(l={lane:s,action:l,hasEagerState:!1,eagerState:null,next:null},Xd(e))qd(n,l);else if(l=Pd(e,n,l,s),l!==null){var i=ln();Fn(l,e,s,i),Jd(l,n,s)}}function zh(e,n,l){var s=vr(e),i={lane:s,action:l,hasEagerState:!1,eagerState:null,next:null};if(Xd(e))qd(n,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var m=n.lastRenderedState,v=a(m,l);if(i.hasEagerState=!0,i.eagerState=v,En(v,m)){var j=n.interleaved;j===null?(i.next=i,Ai(n)):(i.next=j.next,j.next=i),n.interleaved=i;return}}catch{}finally{}l=Pd(e,n,i,s),l!==null&&(i=ln(),Fn(l,e,s,i),Jd(l,n,s))}}function Xd(e){var n=e.alternate;return e===Re||n!==null&&n===Re}function qd(e,n){Bt=ql=!0;var l=e.pending;l===null?n.next=n:(n.next=l.next,l.next=n),e.pending=n}function Jd(e,n,l){if((l&4194240)!==0){var s=n.lanes;s&=e.pendingLanes,l|=s,n.lanes=l,ni(e,l)}}var es={readContext:Nn,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useInsertionEffect:Je,useLayoutEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useMutableSource:Je,useSyncExternalStore:Je,useId:Je,unstable_isNewReconciler:!1},Oh={readContext:Nn,useCallback:function(e,n){return Yn().memoizedState=[e,n===void 0?null:n],e},useContext:Nn,useEffect:Vd,useImperativeHandle:function(e,n,l){return l=l!=null?l.concat([e]):null,Jl(4194308,4,zd.bind(null,n,e),l)},useLayoutEffect:function(e,n){return Jl(4194308,4,e,n)},useInsertionEffect:function(e,n){return Jl(4,2,e,n)},useMemo:function(e,n){var l=Yn();return n=n===void 0?null:n,e=e(),l.memoizedState=[e,n],e},useReducer:function(e,n,l){var s=Yn();return n=l!==void 0?l(n):n,s.memoizedState=s.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},s.queue=e,e=e.dispatch=$h.bind(null,Re,e),[s.memoizedState,e]},useRef:function(e){var n=Yn();return e={current:e},n.memoizedState=e},useState:Hd,useDebugValue:Zi,useDeferredValue:function(e){return Yn().memoizedState=e},useTransition:function(){var e=Hd(!1),n=e[0];return e=Yh.bind(null,e[1]),Yn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,l){var s=Re,i=Yn();if(Te){if(l===void 0)throw Error(o(407));l=l()}else{if(l=n(),Ve===null)throw Error(o(349));(Cr&30)!==0||Dd(s,n,l)}i.memoizedState=l;var a={value:l,getSnapshot:n};return i.queue=a,Vd(Fd.bind(null,s,a,e),[e]),s.flags|=2048,Xt(9,_d.bind(null,s,a,l,n),void 0,null),l},useId:function(){var e=Yn(),n=Ve.identifierPrefix;if(Te){var l=qn,s=Xn;l=(s&~(1<<32-Rn(s)-1)).toString(32)+l,n=":"+n+"R"+l,l=Kt++,0<l&&(n+="H"+l.toString(32)),n+=":"}else l=Vh++,n=":"+n+"r"+l.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Uh={readContext:Nn,useCallback:Ud,useContext:Nn,useEffect:Ji,useImperativeHandle:Od,useInsertionEffect:Yd,useLayoutEffect:$d,useMemo:Bd,useReducer:Xi,useRef:Ad,useState:function(){return Xi(Qt)},useDebugValue:Zi,useDeferredValue:function(e){var n=Pn();return Kd(n,Fe.memoizedState,e)},useTransition:function(){var e=Xi(Qt)[0],n=Pn().memoizedState;return[e,n]},useMutableSource:Cd,useSyncExternalStore:Id,useId:Qd,unstable_isNewReconciler:!1},Bh={readContext:Nn,useCallback:Ud,useContext:Nn,useEffect:Ji,useImperativeHandle:Od,useInsertionEffect:Yd,useLayoutEffect:$d,useMemo:Bd,useReducer:qi,useRef:Ad,useState:function(){return qi(Qt)},useDebugValue:Zi,useDeferredValue:function(e){var n=Pn();return Fe===null?n.memoizedState=e:Kd(n,Fe.memoizedState,e)},useTransition:function(){var e=qi(Qt)[0],n=Pn().memoizedState;return[e,n]},useMutableSource:Cd,useSyncExternalStore:Id,useId:Qd,unstable_isNewReconciler:!1};function In(e,n){if(e&&e.defaultProps){n=Y({},n),e=e.defaultProps;for(var l in e)n[l]===void 0&&(n[l]=e[l]);return n}return n}function eo(e,n,l,s){n=e.memoizedState,l=l(s,n),l=l==null?n:Y({},n,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var ns={isMounted:function(e){return(e=e._reactInternals)?Mr(e)===e:!1},enqueueSetState:function(e,n,l){e=e._reactInternals;var s=ln(),i=vr(e),a=Zn(s,i);a.payload=n,l!=null&&(a.callback=l),n=pr(e,a,i),n!==null&&(Fn(n,e,i,s),Bl(n,e,i))},enqueueReplaceState:function(e,n,l){e=e._reactInternals;var s=ln(),i=vr(e),a=Zn(s,i);a.tag=1,a.payload=n,l!=null&&(a.callback=l),n=pr(e,a,i),n!==null&&(Fn(n,e,i,s),Bl(n,e,i))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var l=ln(),s=vr(e),i=Zn(l,s);i.tag=2,n!=null&&(i.callback=n),n=pr(e,i,s),n!==null&&(Fn(n,e,s,l),Bl(n,e,s))}};function Zd(e,n,l,s,i,a,m){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,a,m):n.prototype&&n.prototype.isPureReactComponent?!Ft(l,s)||!Ft(i,a):!0}function ec(e,n,l){var s=!1,i=ur,a=n.contextType;return typeof a=="object"&&a!==null?a=Nn(a):(i=dn(n)?Pr:qe.current,s=n.contextTypes,a=(s=s!=null)?Zr(e,i):ur),n=new n(l,a),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=ns,e.stateNode=n,n._reactInternals=e,s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),n}function nc(e,n,l,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(l,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(l,s),n.state!==e&&ns.enqueueReplaceState(n,n.state,null)}function no(e,n,l,s){var i=e.stateNode;i.props=l,i.state=e.memoizedState,i.refs={},Vi(e);var a=n.contextType;typeof a=="object"&&a!==null?i.context=Nn(a):(a=dn(n)?Pr:qe.current,i.context=Zr(e,a)),i.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(eo(e,n,a,l),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(n=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),n!==i.state&&ns.enqueueReplaceState(i,i.state,null),Kl(e,l,i,s),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function ot(e,n){try{var l="",s=n;do l+=ue(s),s=s.return;while(s);var i=l}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:n,stack:i,digest:null}}function ro(e,n,l){return{value:e,source:null,stack:l??null,digest:n??null}}function to(e,n){try{console.error(n.value)}catch(l){setTimeout(function(){throw l})}}var Kh=typeof WeakMap=="function"?WeakMap:Map;function rc(e,n,l){l=Zn(-1,l),l.tag=3,l.payload={element:null};var s=n.value;return l.callback=function(){as||(as=!0,jo=s),to(e,n)},l}function tc(e,n,l){l=Zn(-1,l),l.tag=3;var s=e.type.getDerivedStateFromError;if(typeof s=="function"){var i=n.value;l.payload=function(){return s(i)},l.callback=function(){to(e,n)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(l.callback=function(){to(e,n),typeof s!="function"&&(gr===null?gr=new Set([this]):gr.add(this));var m=n.stack;this.componentDidCatch(n.value,{componentStack:m!==null?m:""})}),l}function lc(e,n,l){var s=e.pingCache;if(s===null){s=e.pingCache=new Kh;var i=new Set;s.set(n,i)}else i=s.get(n),i===void 0&&(i=new Set,s.set(n,i));i.has(l)||(i.add(l),e=df.bind(null,e,n,l),n.then(e,e))}function sc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function ic(e,n,l,s,i){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(n=Zn(-1,1),n.tag=2,pr(l,n,1))),l.lanes|=1),e):(e.flags|=65536,e.lanes=i,e)}var Qh=C.ReactCurrentOwner,cn=!1;function tn(e,n,l,s){n.child=e===null?Nd(n,null,l,s):tt(n,e.child,l,s)}function oc(e,n,l,s,i){l=l.render;var a=n.ref;return st(n,i),s=Ki(e,n,l,s,a,i),l=Qi(),e!==null&&!cn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,er(e,n,i)):(Te&&l&&Ei(n),n.flags|=1,tn(e,n,s,i),n.child)}function ac(e,n,l,s,i){if(e===null){var a=l.type;return typeof a=="function"&&!No(a)&&a.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(n.tag=15,n.type=a,dc(e,n,a,s,i)):(e=ps(l.type,null,s,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,(e.lanes&i)===0){var m=a.memoizedProps;if(l=l.compare,l=l!==null?l:Ft,l(m,s)&&e.ref===n.ref)return er(e,n,i)}return n.flags|=1,e=Sr(a,s),e.ref=n.ref,e.return=n,n.child=e}function dc(e,n,l,s,i){if(e!==null){var a=e.memoizedProps;if(Ft(a,s)&&e.ref===n.ref)if(cn=!1,n.pendingProps=s=a,(e.lanes&i)!==0)(e.flags&131072)!==0&&(cn=!0);else return n.lanes=e.lanes,er(e,n,i)}return lo(e,n,l,s,i)}function cc(e,n,l){var s=n.pendingProps,i=s.children,a=e!==null?e.memoizedState:null;if(s.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ke(dt,Sn),Sn|=l;else{if((l&1073741824)===0)return e=a!==null?a.baseLanes|l:l,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,ke(dt,Sn),Sn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},s=a!==null?a.baseLanes:l,ke(dt,Sn),Sn|=s}else a!==null?(s=a.baseLanes|l,n.memoizedState=null):s=l,ke(dt,Sn),Sn|=s;return tn(e,n,i,l),n.child}function uc(e,n){var l=n.ref;(e===null&&l!==null||e!==null&&e.ref!==l)&&(n.flags|=512,n.flags|=2097152)}function lo(e,n,l,s,i){var a=dn(l)?Pr:qe.current;return a=Zr(n,a),st(n,i),l=Ki(e,n,l,s,a,i),s=Qi(),e!==null&&!cn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,er(e,n,i)):(Te&&s&&Ei(n),n.flags|=1,tn(e,n,l,i),n.child)}function hc(e,n,l,s,i){if(dn(l)){var a=!0;Hl(n)}else a=!1;if(st(n,i),n.stateNode===null)ts(e,n),ec(n,l,s),no(n,l,s,i),s=!0;else if(e===null){var m=n.stateNode,v=n.memoizedProps;m.props=v;var j=m.context,T=l.contextType;typeof T=="object"&&T!==null?T=Nn(T):(T=dn(l)?Pr:qe.current,T=Zr(n,T));var _=l.getDerivedStateFromProps,G=typeof _=="function"||typeof m.getSnapshotBeforeUpdate=="function";G||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(v!==s||j!==T)&&nc(n,m,s,T),fr=!1;var D=n.memoizedState;m.state=D,Kl(n,s,m,i),j=n.memoizedState,v!==s||D!==j||an.current||fr?(typeof _=="function"&&(eo(n,l,_,s),j=n.memoizedState),(v=fr||Zd(n,l,v,s,D,j,T))?(G||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(n.flags|=4194308)):(typeof m.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=j),m.props=s,m.state=j,m.context=T,s=v):(typeof m.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{m=n.stateNode,Td(e,n),v=n.memoizedProps,T=n.type===n.elementType?v:In(n.type,v),m.props=T,G=n.pendingProps,D=m.context,j=l.contextType,typeof j=="object"&&j!==null?j=Nn(j):(j=dn(l)?Pr:qe.current,j=Zr(n,j));var z=l.getDerivedStateFromProps;(_=typeof z=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(v!==G||D!==j)&&nc(n,m,s,j),fr=!1,D=n.memoizedState,m.state=D,Kl(n,s,m,i);var B=n.memoizedState;v!==G||D!==B||an.current||fr?(typeof z=="function"&&(eo(n,l,z,s),B=n.memoizedState),(T=fr||Zd(n,l,T,s,D,B,j)||!1)?(_||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(s,B,j),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(s,B,j)),typeof m.componentDidUpdate=="function"&&(n.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof m.componentDidUpdate!="function"||v===e.memoizedProps&&D===e.memoizedState||(n.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&D===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=B),m.props=s,m.state=B,m.context=j,s=T):(typeof m.componentDidUpdate!="function"||v===e.memoizedProps&&D===e.memoizedState||(n.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&D===e.memoizedState||(n.flags|=1024),s=!1)}return so(e,n,l,s,a,i)}function so(e,n,l,s,i,a){uc(e,n);var m=(n.flags&128)!==0;if(!s&&!m)return i&&yd(n,l,!1),er(e,n,a);s=n.stateNode,Qh.current=n;var v=m&&typeof l.getDerivedStateFromError!="function"?null:s.render();return n.flags|=1,e!==null&&m?(n.child=tt(n,e.child,null,a),n.child=tt(n,null,v,a)):tn(e,n,v,a),n.memoizedState=s.state,i&&yd(n,l,!0),n.child}function fc(e){var n=e.stateNode;n.pendingContext?md(e,n.pendingContext,n.pendingContext!==n.context):n.context&&md(e,n.context,!1),Yi(e,n.containerInfo)}function pc(e,n,l,s,i){return rt(),_i(i),n.flags|=256,tn(e,n,l,s),n.child}var io={dehydrated:null,treeContext:null,retryLane:0};function oo(e){return{baseLanes:e,cachePool:null,transitions:null}}function mc(e,n,l){var s=n.pendingProps,i=We.current,a=!1,m=(n.flags&128)!==0,v;if((v=m)||(v=e!==null&&e.memoizedState===null?!1:(i&2)!==0),v?(a=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),ke(We,i&1),e===null)return Di(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(m=s.children,e=s.fallback,a?(s=n.mode,a=n.child,m={mode:"hidden",children:m},(s&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=m):a=ms(m,s,0,null),e=Gr(e,s,l,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=oo(l),n.memoizedState=io,e):ao(n,m));if(i=e.memoizedState,i!==null&&(v=i.dehydrated,v!==null))return Xh(e,n,m,s,v,i,l);if(a){a=s.fallback,m=n.mode,i=e.child,v=i.sibling;var j={mode:"hidden",children:s.children};return(m&1)===0&&n.child!==i?(s=n.child,s.childLanes=0,s.pendingProps=j,n.deletions=null):(s=Sr(i,j),s.subtreeFlags=i.subtreeFlags&14680064),v!==null?a=Sr(v,a):(a=Gr(a,m,l,null),a.flags|=2),a.return=n,s.return=n,s.sibling=a,n.child=s,s=a,a=n.child,m=e.child.memoizedState,m=m===null?oo(l):{baseLanes:m.baseLanes|l,cachePool:null,transitions:m.transitions},a.memoizedState=m,a.childLanes=e.childLanes&~l,n.memoizedState=io,s}return a=e.child,e=a.sibling,s=Sr(a,{mode:"visible",children:s.children}),(n.mode&1)===0&&(s.lanes=l),s.return=n,s.sibling=null,e!==null&&(l=n.deletions,l===null?(n.deletions=[e],n.flags|=16):l.push(e)),n.child=s,n.memoizedState=null,s}function ao(e,n){return n=ms({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function rs(e,n,l,s){return s!==null&&_i(s),tt(n,e.child,null,l),e=ao(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Xh(e,n,l,s,i,a,m){if(l)return n.flags&256?(n.flags&=-257,s=ro(Error(o(422))),rs(e,n,m,s)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(a=s.fallback,i=n.mode,s=ms({mode:"visible",children:s.children},i,0,null),a=Gr(a,i,m,null),a.flags|=2,s.return=n,a.return=n,s.sibling=a,n.child=s,(n.mode&1)!==0&&tt(n,e.child,null,m),n.child.memoizedState=oo(m),n.memoizedState=io,a);if((n.mode&1)===0)return rs(e,n,m,null);if(i.data==="$!"){if(s=i.nextSibling&&i.nextSibling.dataset,s)var v=s.dgst;return s=v,a=Error(o(419)),s=ro(a,s,void 0),rs(e,n,m,s)}if(v=(m&e.childLanes)!==0,cn||v){if(s=Ve,s!==null){switch(m&-m){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=(i&(s.suspendedLanes|m))!==0?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,Jn(e,i),Fn(s,e,i,-1))}return Mo(),s=ro(Error(o(421))),rs(e,n,m,s)}return i.data==="$?"?(n.flags|=128,n.child=e.child,n=cf.bind(null,e),i._reactRetry=n,null):(e=a.treeContext,jn=dr(i.nextSibling),vn=n,Te=!0,Cn=null,e!==null&&(wn[Mn++]=Xn,wn[Mn++]=qn,wn[Mn++]=Tr,Xn=e.id,qn=e.overflow,Tr=n),n=ao(n,s.children),n.flags|=4096,n)}function gc(e,n,l){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),Hi(e.return,n,l)}function co(e,n,l,s,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:l,tailMode:i}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=s,a.tail=l,a.tailMode=i)}function yc(e,n,l){var s=n.pendingProps,i=s.revealOrder,a=s.tail;if(tn(e,n,s.children,l),s=We.current,(s&2)!==0)s=s&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&gc(e,l,n);else if(e.tag===19)gc(e,l,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}s&=1}if(ke(We,s),(n.mode&1)===0)n.memoizedState=null;else switch(i){case"forwards":for(l=n.child,i=null;l!==null;)e=l.alternate,e!==null&&Ql(e)===null&&(i=l),l=l.sibling;l=i,l===null?(i=n.child,n.child=null):(i=l.sibling,l.sibling=null),co(n,!1,i,l,a);break;case"backwards":for(l=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&Ql(e)===null){n.child=i;break}e=i.sibling,i.sibling=l,l=i,i=e}co(n,!0,l,null,a);break;case"together":co(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ts(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function er(e,n,l){if(e!==null&&(n.dependencies=e.dependencies),Ir|=n.lanes,(l&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(o(153));if(n.child!==null){for(e=n.child,l=Sr(e,e.pendingProps),n.child=l,l.return=n;e.sibling!==null;)e=e.sibling,l=l.sibling=Sr(e,e.pendingProps),l.return=n;l.sibling=null}return n.child}function qh(e,n,l){switch(n.tag){case 3:fc(n),rt();break;case 5:Ed(n);break;case 1:dn(n.type)&&Hl(n);break;case 4:Yi(n,n.stateNode.containerInfo);break;case 10:var s=n.type._context,i=n.memoizedProps.value;ke(Ol,s._currentValue),s._currentValue=i;break;case 13:if(s=n.memoizedState,s!==null)return s.dehydrated!==null?(ke(We,We.current&1),n.flags|=128,null):(l&n.child.childLanes)!==0?mc(e,n,l):(ke(We,We.current&1),e=er(e,n,l),e!==null?e.sibling:null);ke(We,We.current&1);break;case 19:if(s=(l&n.childLanes)!==0,(e.flags&128)!==0){if(s)return yc(e,n,l);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ke(We,We.current),s)break;return null;case 22:case 23:return n.lanes=0,cc(e,n,l)}return er(e,n,l)}var vc,uo,jc,Sc;vc=function(e,n){for(var l=n.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===n)break;for(;l.sibling===null;){if(l.return===null||l.return===n)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},uo=function(){},jc=function(e,n,l,s){var i=e.memoizedProps;if(i!==s){e=n.stateNode,Er(Vn.current);var a=null;switch(l){case"input":i=Hs(e,i),s=Hs(e,s),a=[];break;case"select":i=Y({},i,{value:void 0}),s=Y({},s,{value:void 0}),a=[];break;case"textarea":i=Ys(e,i),s=Ys(e,s),a=[];break;default:typeof i.onClick!="function"&&typeof s.onClick=="function"&&(e.onclick=Fl)}zs(l,s);var m;l=null;for(T in i)if(!s.hasOwnProperty(T)&&i.hasOwnProperty(T)&&i[T]!=null)if(T==="style"){var v=i[T];for(m in v)v.hasOwnProperty(m)&&(l||(l={}),l[m]="")}else T!=="dangerouslySetInnerHTML"&&T!=="children"&&T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&T!=="autoFocus"&&(p.hasOwnProperty(T)?a||(a=[]):(a=a||[]).push(T,null));for(T in s){var j=s[T];if(v=i!=null?i[T]:void 0,s.hasOwnProperty(T)&&j!==v&&(j!=null||v!=null))if(T==="style")if(v){for(m in v)!v.hasOwnProperty(m)||j&&j.hasOwnProperty(m)||(l||(l={}),l[m]="");for(m in j)j.hasOwnProperty(m)&&v[m]!==j[m]&&(l||(l={}),l[m]=j[m])}else l||(a||(a=[]),a.push(T,l)),l=j;else T==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,v=v?v.__html:void 0,j!=null&&v!==j&&(a=a||[]).push(T,j)):T==="children"?typeof j!="string"&&typeof j!="number"||(a=a||[]).push(T,""+j):T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&(p.hasOwnProperty(T)?(j!=null&&T==="onScroll"&&we("scroll",e),a||v===j||(a=[])):(a=a||[]).push(T,j))}l&&(a=a||[]).push("style",l);var T=a;(n.updateQueue=T)&&(n.flags|=4)}},Sc=function(e,n,l,s){l!==s&&(n.flags|=4)};function qt(e,n){if(!Te)switch(e.tailMode){case"hidden":n=e.tail;for(var l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?e.tail=null:l.sibling=null;break;case"collapsed":l=e.tail;for(var s=null;l!==null;)l.alternate!==null&&(s=l),l=l.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Ze(e){var n=e.alternate!==null&&e.alternate.child===e.child,l=0,s=0;if(n)for(var i=e.child;i!==null;)l|=i.lanes|i.childLanes,s|=i.subtreeFlags&14680064,s|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)l|=i.lanes|i.childLanes,s|=i.subtreeFlags,s|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=s,e.childLanes=l,n}function Jh(e,n,l){var s=n.pendingProps;switch(Ci(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(n),null;case 1:return dn(n.type)&&Ll(),Ze(n),null;case 3:return s=n.stateNode,it(),Me(an),Me(qe),Oi(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&($l(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Cn!==null&&(ko(Cn),Cn=null))),uo(e,n),Ze(n),null;case 5:$i(n);var i=Er(Ut.current);if(l=n.type,e!==null&&n.stateNode!=null)jc(e,n,l,s,i),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!s){if(n.stateNode===null)throw Error(o(166));return Ze(n),null}if(e=Er(Vn.current),$l(n)){s=n.stateNode,l=n.type;var a=n.memoizedProps;switch(s[An]=n,s[Vt]=a,e=(n.mode&1)!==0,l){case"dialog":we("cancel",s),we("close",s);break;case"iframe":case"object":case"embed":we("load",s);break;case"video":case"audio":for(i=0;i<Lt.length;i++)we(Lt[i],s);break;case"source":we("error",s);break;case"img":case"image":case"link":we("error",s),we("load",s);break;case"details":we("toggle",s);break;case"input":ea(s,a),we("invalid",s);break;case"select":s._wrapperState={wasMultiple:!!a.multiple},we("invalid",s);break;case"textarea":ta(s,a),we("invalid",s)}zs(l,a),i=null;for(var m in a)if(a.hasOwnProperty(m)){var v=a[m];m==="children"?typeof v=="string"?s.textContent!==v&&(a.suppressHydrationWarning!==!0&&_l(s.textContent,v,e),i=["children",v]):typeof v=="number"&&s.textContent!==""+v&&(a.suppressHydrationWarning!==!0&&_l(s.textContent,v,e),i=["children",""+v]):p.hasOwnProperty(m)&&v!=null&&m==="onScroll"&&we("scroll",s)}switch(l){case"input":hl(s),ra(s,a,!0);break;case"textarea":hl(s),sa(s);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(s.onclick=Fl)}s=i,n.updateQueue=s,s!==null&&(n.flags|=4)}else{m=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ia(l)),e==="http://www.w3.org/1999/xhtml"?l==="script"?(e=m.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof s.is=="string"?e=m.createElement(l,{is:s.is}):(e=m.createElement(l),l==="select"&&(m=e,s.multiple?m.multiple=!0:s.size&&(m.size=s.size))):e=m.createElementNS(e,l),e[An]=n,e[Vt]=s,vc(e,n,!1,!1),n.stateNode=e;e:{switch(m=Os(l,s),l){case"dialog":we("cancel",e),we("close",e),i=s;break;case"iframe":case"object":case"embed":we("load",e),i=s;break;case"video":case"audio":for(i=0;i<Lt.length;i++)we(Lt[i],e);i=s;break;case"source":we("error",e),i=s;break;case"img":case"image":case"link":we("error",e),we("load",e),i=s;break;case"details":we("toggle",e),i=s;break;case"input":ea(e,s),i=Hs(e,s),we("invalid",e);break;case"option":i=s;break;case"select":e._wrapperState={wasMultiple:!!s.multiple},i=Y({},s,{value:void 0}),we("invalid",e);break;case"textarea":ta(e,s),i=Ys(e,s),we("invalid",e);break;default:i=s}zs(l,i),v=i;for(a in v)if(v.hasOwnProperty(a)){var j=v[a];a==="style"?da(e,j):a==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&oa(e,j)):a==="children"?typeof j=="string"?(l!=="textarea"||j!=="")&&jt(e,j):typeof j=="number"&&jt(e,""+j):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(p.hasOwnProperty(a)?j!=null&&a==="onScroll"&&we("scroll",e):j!=null&&E(e,a,j,m))}switch(l){case"input":hl(e),ra(e,s,!1);break;case"textarea":hl(e),sa(e);break;case"option":s.value!=null&&e.setAttribute("value",""+ye(s.value));break;case"select":e.multiple=!!s.multiple,a=s.value,a!=null?Vr(e,!!s.multiple,a,!1):s.defaultValue!=null&&Vr(e,!!s.multiple,s.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Fl)}switch(l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}}s&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Ze(n),null;case 6:if(e&&n.stateNode!=null)Sc(e,n,e.memoizedProps,s);else{if(typeof s!="string"&&n.stateNode===null)throw Error(o(166));if(l=Er(Ut.current),Er(Vn.current),$l(n)){if(s=n.stateNode,l=n.memoizedProps,s[An]=n,(a=s.nodeValue!==l)&&(e=vn,e!==null))switch(e.tag){case 3:_l(s.nodeValue,l,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&_l(s.nodeValue,l,(e.mode&1)!==0)}a&&(n.flags|=4)}else s=(l.nodeType===9?l:l.ownerDocument).createTextNode(s),s[An]=n,n.stateNode=s}return Ze(n),null;case 13:if(Me(We),s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Te&&jn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)bd(),rt(),n.flags|=98560,a=!1;else if(a=$l(n),s!==null&&s.dehydrated!==null){if(e===null){if(!a)throw Error(o(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(o(317));a[An]=n}else rt(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),a=!1}else Cn!==null&&(ko(Cn),Cn=null),a=!0;if(!a)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=l,n):(s=s!==null,s!==(e!==null&&e.memoizedState!==null)&&s&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(We.current&1)!==0?Ge===0&&(Ge=3):Mo())),n.updateQueue!==null&&(n.flags|=4),Ze(n),null);case 4:return it(),uo(e,n),e===null&&Ht(n.stateNode.containerInfo),Ze(n),null;case 10:return Li(n.type._context),Ze(n),null;case 17:return dn(n.type)&&Ll(),Ze(n),null;case 19:if(Me(We),a=n.memoizedState,a===null)return Ze(n),null;if(s=(n.flags&128)!==0,m=a.rendering,m===null)if(s)qt(a,!1);else{if(Ge!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(m=Ql(e),m!==null){for(n.flags|=128,qt(a,!1),s=m.updateQueue,s!==null&&(n.updateQueue=s,n.flags|=4),n.subtreeFlags=0,s=l,l=n.child;l!==null;)a=l,e=s,a.flags&=14680066,m=a.alternate,m===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=m.childLanes,a.lanes=m.lanes,a.child=m.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=m.memoizedProps,a.memoizedState=m.memoizedState,a.updateQueue=m.updateQueue,a.type=m.type,e=m.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),l=l.sibling;return ke(We,We.current&1|2),n.child}e=e.sibling}a.tail!==null&&Ce()>ct&&(n.flags|=128,s=!0,qt(a,!1),n.lanes=4194304)}else{if(!s)if(e=Ql(m),e!==null){if(n.flags|=128,s=!0,l=e.updateQueue,l!==null&&(n.updateQueue=l,n.flags|=4),qt(a,!0),a.tail===null&&a.tailMode==="hidden"&&!m.alternate&&!Te)return Ze(n),null}else 2*Ce()-a.renderingStartTime>ct&&l!==1073741824&&(n.flags|=128,s=!0,qt(a,!1),n.lanes=4194304);a.isBackwards?(m.sibling=n.child,n.child=m):(l=a.last,l!==null?l.sibling=m:n.child=m,a.last=m)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=Ce(),n.sibling=null,l=We.current,ke(We,s?l&1|2:l&1),n):(Ze(n),null);case 22:case 23:return wo(),s=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==s&&(n.flags|=8192),s&&(n.mode&1)!==0?(Sn&1073741824)!==0&&(Ze(n),n.subtreeFlags&6&&(n.flags|=8192)):Ze(n),null;case 24:return null;case 25:return null}throw Error(o(156,n.tag))}function Zh(e,n){switch(Ci(n),n.tag){case 1:return dn(n.type)&&Ll(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return it(),Me(an),Me(qe),Oi(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return $i(n),null;case 13:if(Me(We),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(o(340));rt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Me(We),null;case 4:return it(),null;case 10:return Li(n.type._context),null;case 22:case 23:return wo(),null;case 24:return null;default:return null}}var ls=!1,en=!1,ef=typeof WeakSet=="function"?WeakSet:Set,U=null;function at(e,n){var l=e.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(s){Ee(e,n,s)}else l.current=null}function ho(e,n,l){try{l()}catch(s){Ee(e,n,s)}}var xc=!1;function nf(e,n){if(bi=wl,e=Za(),mi(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var s=l.getSelection&&l.getSelection();if(s&&s.rangeCount!==0){l=s.anchorNode;var i=s.anchorOffset,a=s.focusNode;s=s.focusOffset;try{l.nodeType,a.nodeType}catch{l=null;break e}var m=0,v=-1,j=-1,T=0,_=0,G=e,D=null;n:for(;;){for(var z;G!==l||i!==0&&G.nodeType!==3||(v=m+i),G!==a||s!==0&&G.nodeType!==3||(j=m+s),G.nodeType===3&&(m+=G.nodeValue.length),(z=G.firstChild)!==null;)D=G,G=z;for(;;){if(G===e)break n;if(D===l&&++T===i&&(v=m),D===a&&++_===s&&(j=m),(z=G.nextSibling)!==null)break;G=D,D=G.parentNode}G=z}l=v===-1||j===-1?null:{start:v,end:j}}else l=null}l=l||{start:0,end:0}}else l=null;for(wi={focusedElem:e,selectionRange:l},wl=!1,U=n;U!==null;)if(n=U,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,U=e;else for(;U!==null;){n=U;try{var B=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(B!==null){var K=B.memoizedProps,Ie=B.memoizedState,w=n.stateNode,x=w.getSnapshotBeforeUpdate(n.elementType===n.type?K:In(n.type,K),Ie);w.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var N=n.stateNode.containerInfo;N.nodeType===1?N.textContent="":N.nodeType===9&&N.documentElement&&N.removeChild(N.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(o(163))}}catch(H){Ee(n,n.return,H)}if(e=n.sibling,e!==null){e.return=n.return,U=e;break}U=n.return}return B=xc,xc=!1,B}function Jt(e,n,l){var s=n.updateQueue;if(s=s!==null?s.lastEffect:null,s!==null){var i=s=s.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&ho(n,l,a)}i=i.next}while(i!==s)}}function ss(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var l=n=n.next;do{if((l.tag&e)===e){var s=l.create;l.destroy=s()}l=l.next}while(l!==n)}}function fo(e){var n=e.ref;if(n!==null){var l=e.stateNode;switch(e.tag){case 5:e=l;break;default:e=l}typeof n=="function"?n(e):n.current=e}}function kc(e){var n=e.alternate;n!==null&&(e.alternate=null,kc(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[An],delete n[Vt],delete n[Ti],delete n[Gh],delete n[Lh])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function bc(e){return e.tag===5||e.tag===3||e.tag===4}function wc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||bc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function po(e,n,l){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?l.nodeType===8?l.parentNode.insertBefore(e,n):l.insertBefore(e,n):(l.nodeType===8?(n=l.parentNode,n.insertBefore(e,l)):(n=l,n.appendChild(e)),l=l._reactRootContainer,l!=null||n.onclick!==null||(n.onclick=Fl));else if(s!==4&&(e=e.child,e!==null))for(po(e,n,l),e=e.sibling;e!==null;)po(e,n,l),e=e.sibling}function mo(e,n,l){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?l.insertBefore(e,n):l.appendChild(e);else if(s!==4&&(e=e.child,e!==null))for(mo(e,n,l),e=e.sibling;e!==null;)mo(e,n,l),e=e.sibling}var Oe=null,Dn=!1;function mr(e,n,l){for(l=l.child;l!==null;)Mc(e,n,l),l=l.sibling}function Mc(e,n,l){if(Hn&&typeof Hn.onCommitFiberUnmount=="function")try{Hn.onCommitFiberUnmount(vl,l)}catch{}switch(l.tag){case 5:en||at(l,n);case 6:var s=Oe,i=Dn;Oe=null,mr(e,n,l),Oe=s,Dn=i,Oe!==null&&(Dn?(e=Oe,l=l.stateNode,e.nodeType===8?e.parentNode.removeChild(l):e.removeChild(l)):Oe.removeChild(l.stateNode));break;case 18:Oe!==null&&(Dn?(e=Oe,l=l.stateNode,e.nodeType===8?Pi(e.parentNode,l):e.nodeType===1&&Pi(e,l),Rt(e)):Pi(Oe,l.stateNode));break;case 4:s=Oe,i=Dn,Oe=l.stateNode.containerInfo,Dn=!0,mr(e,n,l),Oe=s,Dn=i;break;case 0:case 11:case 14:case 15:if(!en&&(s=l.updateQueue,s!==null&&(s=s.lastEffect,s!==null))){i=s=s.next;do{var a=i,m=a.destroy;a=a.tag,m!==void 0&&((a&2)!==0||(a&4)!==0)&&ho(l,n,m),i=i.next}while(i!==s)}mr(e,n,l);break;case 1:if(!en&&(at(l,n),s=l.stateNode,typeof s.componentWillUnmount=="function"))try{s.props=l.memoizedProps,s.state=l.memoizedState,s.componentWillUnmount()}catch(v){Ee(l,n,v)}mr(e,n,l);break;case 21:mr(e,n,l);break;case 22:l.mode&1?(en=(s=en)||l.memoizedState!==null,mr(e,n,l),en=s):mr(e,n,l);break;default:mr(e,n,l)}}function Nc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var l=e.stateNode;l===null&&(l=e.stateNode=new ef),n.forEach(function(s){var i=uf.bind(null,e,s);l.has(s)||(l.add(s),s.then(i,i))})}}function _n(e,n){var l=n.deletions;if(l!==null)for(var s=0;s<l.length;s++){var i=l[s];try{var a=e,m=n,v=m;e:for(;v!==null;){switch(v.tag){case 5:Oe=v.stateNode,Dn=!1;break e;case 3:Oe=v.stateNode.containerInfo,Dn=!0;break e;case 4:Oe=v.stateNode.containerInfo,Dn=!0;break e}v=v.return}if(Oe===null)throw Error(o(160));Mc(a,m,i),Oe=null,Dn=!1;var j=i.alternate;j!==null&&(j.return=null),i.return=null}catch(T){Ee(i,n,T)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Pc(n,e),n=n.sibling}function Pc(e,n){var l=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(_n(n,e),$n(e),s&4){try{Jt(3,e,e.return),ss(3,e)}catch(K){Ee(e,e.return,K)}try{Jt(5,e,e.return)}catch(K){Ee(e,e.return,K)}}break;case 1:_n(n,e),$n(e),s&512&&l!==null&&at(l,l.return);break;case 5:if(_n(n,e),$n(e),s&512&&l!==null&&at(l,l.return),e.flags&32){var i=e.stateNode;try{jt(i,"")}catch(K){Ee(e,e.return,K)}}if(s&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,m=l!==null?l.memoizedProps:a,v=e.type,j=e.updateQueue;if(e.updateQueue=null,j!==null)try{v==="input"&&a.type==="radio"&&a.name!=null&&na(i,a),Os(v,m);var T=Os(v,a);for(m=0;m<j.length;m+=2){var _=j[m],G=j[m+1];_==="style"?da(i,G):_==="dangerouslySetInnerHTML"?oa(i,G):_==="children"?jt(i,G):E(i,_,G,T)}switch(v){case"input":As(i,a);break;case"textarea":la(i,a);break;case"select":var D=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var z=a.value;z!=null?Vr(i,!!a.multiple,z,!1):D!==!!a.multiple&&(a.defaultValue!=null?Vr(i,!!a.multiple,a.defaultValue,!0):Vr(i,!!a.multiple,a.multiple?[]:"",!1))}i[Vt]=a}catch(K){Ee(e,e.return,K)}}break;case 6:if(_n(n,e),$n(e),s&4){if(e.stateNode===null)throw Error(o(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(K){Ee(e,e.return,K)}}break;case 3:if(_n(n,e),$n(e),s&4&&l!==null&&l.memoizedState.isDehydrated)try{Rt(n.containerInfo)}catch(K){Ee(e,e.return,K)}break;case 4:_n(n,e),$n(e);break;case 13:_n(n,e),$n(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(vo=Ce())),s&4&&Nc(e);break;case 22:if(_=l!==null&&l.memoizedState!==null,e.mode&1?(en=(T=en)||_,_n(n,e),en=T):_n(n,e),$n(e),s&8192){if(T=e.memoizedState!==null,(e.stateNode.isHidden=T)&&!_&&(e.mode&1)!==0)for(U=e,_=e.child;_!==null;){for(G=U=_;U!==null;){switch(D=U,z=D.child,D.tag){case 0:case 11:case 14:case 15:Jt(4,D,D.return);break;case 1:at(D,D.return);var B=D.stateNode;if(typeof B.componentWillUnmount=="function"){s=D,l=D.return;try{n=s,B.props=n.memoizedProps,B.state=n.memoizedState,B.componentWillUnmount()}catch(K){Ee(s,l,K)}}break;case 5:at(D,D.return);break;case 22:if(D.memoizedState!==null){Rc(G);continue}}z!==null?(z.return=D,U=z):Rc(G)}_=_.sibling}e:for(_=null,G=e;;){if(G.tag===5){if(_===null){_=G;try{i=G.stateNode,T?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(v=G.stateNode,j=G.memoizedProps.style,m=j!=null&&j.hasOwnProperty("display")?j.display:null,v.style.display=aa("display",m))}catch(K){Ee(e,e.return,K)}}}else if(G.tag===6){if(_===null)try{G.stateNode.nodeValue=T?"":G.memoizedProps}catch(K){Ee(e,e.return,K)}}else if((G.tag!==22&&G.tag!==23||G.memoizedState===null||G===e)&&G.child!==null){G.child.return=G,G=G.child;continue}if(G===e)break e;for(;G.sibling===null;){if(G.return===null||G.return===e)break e;_===G&&(_=null),G=G.return}_===G&&(_=null),G.sibling.return=G.return,G=G.sibling}}break;case 19:_n(n,e),$n(e),s&4&&Nc(e);break;case 21:break;default:_n(n,e),$n(e)}}function $n(e){var n=e.flags;if(n&2){try{e:{for(var l=e.return;l!==null;){if(bc(l)){var s=l;break e}l=l.return}throw Error(o(160))}switch(s.tag){case 5:var i=s.stateNode;s.flags&32&&(jt(i,""),s.flags&=-33);var a=wc(e);mo(e,a,i);break;case 3:case 4:var m=s.stateNode.containerInfo,v=wc(e);po(e,v,m);break;default:throw Error(o(161))}}catch(j){Ee(e,e.return,j)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function rf(e,n,l){U=e,Tc(e)}function Tc(e,n,l){for(var s=(e.mode&1)!==0;U!==null;){var i=U,a=i.child;if(i.tag===22&&s){var m=i.memoizedState!==null||ls;if(!m){var v=i.alternate,j=v!==null&&v.memoizedState!==null||en;v=ls;var T=en;if(ls=m,(en=j)&&!T)for(U=i;U!==null;)m=U,j=m.child,m.tag===22&&m.memoizedState!==null?Ec(i):j!==null?(j.return=m,U=j):Ec(i);for(;a!==null;)U=a,Tc(a),a=a.sibling;U=i,ls=v,en=T}Wc(e)}else(i.subtreeFlags&8772)!==0&&a!==null?(a.return=i,U=a):Wc(e)}}function Wc(e){for(;U!==null;){var n=U;if((n.flags&8772)!==0){var l=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:en||ss(5,n);break;case 1:var s=n.stateNode;if(n.flags&4&&!en)if(l===null)s.componentDidMount();else{var i=n.elementType===n.type?l.memoizedProps:In(n.type,l.memoizedProps);s.componentDidUpdate(i,l.memoizedState,s.__reactInternalSnapshotBeforeUpdate)}var a=n.updateQueue;a!==null&&Rd(n,a,s);break;case 3:var m=n.updateQueue;if(m!==null){if(l=null,n.child!==null)switch(n.child.tag){case 5:l=n.child.stateNode;break;case 1:l=n.child.stateNode}Rd(n,m,l)}break;case 5:var v=n.stateNode;if(l===null&&n.flags&4){l=v;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&l.focus();break;case"img":j.src&&(l.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var T=n.alternate;if(T!==null){var _=T.memoizedState;if(_!==null){var G=_.dehydrated;G!==null&&Rt(G)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(o(163))}en||n.flags&512&&fo(n)}catch(D){Ee(n,n.return,D)}}if(n===e){U=null;break}if(l=n.sibling,l!==null){l.return=n.return,U=l;break}U=n.return}}function Rc(e){for(;U!==null;){var n=U;if(n===e){U=null;break}var l=n.sibling;if(l!==null){l.return=n.return,U=l;break}U=n.return}}function Ec(e){for(;U!==null;){var n=U;try{switch(n.tag){case 0:case 11:case 15:var l=n.return;try{ss(4,n)}catch(j){Ee(n,l,j)}break;case 1:var s=n.stateNode;if(typeof s.componentDidMount=="function"){var i=n.return;try{s.componentDidMount()}catch(j){Ee(n,i,j)}}var a=n.return;try{fo(n)}catch(j){Ee(n,a,j)}break;case 5:var m=n.return;try{fo(n)}catch(j){Ee(n,m,j)}}}catch(j){Ee(n,n.return,j)}if(n===e){U=null;break}var v=n.sibling;if(v!==null){v.return=n.return,U=v;break}U=n.return}}var tf=Math.ceil,is=C.ReactCurrentDispatcher,go=C.ReactCurrentOwner,Tn=C.ReactCurrentBatchConfig,fe=0,Ve=null,De=null,Ue=0,Sn=0,dt=cr(0),Ge=0,Zt=null,Ir=0,os=0,yo=0,el=null,un=null,vo=0,ct=1/0,nr=null,as=!1,jo=null,gr=null,ds=!1,yr=null,cs=0,nl=0,So=null,us=-1,hs=0;function ln(){return(fe&6)!==0?Ce():us!==-1?us:us=Ce()}function vr(e){return(e.mode&1)===0?1:(fe&2)!==0&&Ue!==0?Ue&-Ue:Ah.transition!==null?(hs===0&&(hs=wa()),hs):(e=ve,e!==0||(e=window.event,e=e===void 0?16:Ia(e.type)),e)}function Fn(e,n,l,s){if(50<nl)throw nl=0,So=null,Error(o(185));Mt(e,l,s),((fe&2)===0||e!==Ve)&&(e===Ve&&((fe&2)===0&&(os|=l),Ge===4&&jr(e,Ue)),hn(e,s),l===1&&fe===0&&(n.mode&1)===0&&(ct=Ce()+500,Al&&hr()))}function hn(e,n){var l=e.callbackNode;Au(e,n);var s=xl(e,e===Ve?Ue:0);if(s===0)l!==null&&xa(l),e.callbackNode=null,e.callbackPriority=0;else if(n=s&-s,e.callbackPriority!==n){if(l!=null&&xa(l),n===1)e.tag===0?Hh(Ic.bind(null,e)):vd(Ic.bind(null,e)),_h(function(){(fe&6)===0&&hr()}),l=null;else{switch(Ma(s)){case 1:l=Js;break;case 4:l=ka;break;case 16:l=yl;break;case 536870912:l=ba;break;default:l=yl}l=Vc(l,Cc.bind(null,e))}e.callbackPriority=n,e.callbackNode=l}}function Cc(e,n){if(us=-1,hs=0,(fe&6)!==0)throw Error(o(327));var l=e.callbackNode;if(ut()&&e.callbackNode!==l)return null;var s=xl(e,e===Ve?Ue:0);if(s===0)return null;if((s&30)!==0||(s&e.expiredLanes)!==0||n)n=fs(e,s);else{n=s;var i=fe;fe|=2;var a=_c();(Ve!==e||Ue!==n)&&(nr=null,ct=Ce()+500,_r(e,n));do try{of();break}catch(v){Dc(e,v)}while(!0);Gi(),is.current=a,fe=i,De!==null?n=0:(Ve=null,Ue=0,n=Ge)}if(n!==0){if(n===2&&(i=Zs(e),i!==0&&(s=i,n=xo(e,i))),n===1)throw l=Zt,_r(e,0),jr(e,s),hn(e,Ce()),l;if(n===6)jr(e,s);else{if(i=e.current.alternate,(s&30)===0&&!lf(i)&&(n=fs(e,s),n===2&&(a=Zs(e),a!==0&&(s=a,n=xo(e,a))),n===1))throw l=Zt,_r(e,0),jr(e,s),hn(e,Ce()),l;switch(e.finishedWork=i,e.finishedLanes=s,n){case 0:case 1:throw Error(o(345));case 2:Fr(e,un,nr);break;case 3:if(jr(e,s),(s&130023424)===s&&(n=vo+500-Ce(),10<n)){if(xl(e,0)!==0)break;if(i=e.suspendedLanes,(i&s)!==s){ln(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Ni(Fr.bind(null,e,un,nr),n);break}Fr(e,un,nr);break;case 4:if(jr(e,s),(s&4194240)===s)break;for(n=e.eventTimes,i=-1;0<s;){var m=31-Rn(s);a=1<<m,m=n[m],m>i&&(i=m),s&=~a}if(s=i,s=Ce()-s,s=(120>s?120:480>s?480:1080>s?1080:1920>s?1920:3e3>s?3e3:4320>s?4320:1960*tf(s/1960))-s,10<s){e.timeoutHandle=Ni(Fr.bind(null,e,un,nr),s);break}Fr(e,un,nr);break;case 5:Fr(e,un,nr);break;default:throw Error(o(329))}}}return hn(e,Ce()),e.callbackNode===l?Cc.bind(null,e):null}function xo(e,n){var l=el;return e.current.memoizedState.isDehydrated&&(_r(e,n).flags|=256),e=fs(e,n),e!==2&&(n=un,un=l,n!==null&&ko(n)),e}function ko(e){un===null?un=e:un.push.apply(un,e)}function lf(e){for(var n=e;;){if(n.flags&16384){var l=n.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var s=0;s<l.length;s++){var i=l[s],a=i.getSnapshot;i=i.value;try{if(!En(a(),i))return!1}catch{return!1}}}if(l=n.child,n.subtreeFlags&16384&&l!==null)l.return=n,n=l;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function jr(e,n){for(n&=~yo,n&=~os,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var l=31-Rn(n),s=1<<l;e[l]=-1,n&=~s}}function Ic(e){if((fe&6)!==0)throw Error(o(327));ut();var n=xl(e,0);if((n&1)===0)return hn(e,Ce()),null;var l=fs(e,n);if(e.tag!==0&&l===2){var s=Zs(e);s!==0&&(n=s,l=xo(e,s))}if(l===1)throw l=Zt,_r(e,0),jr(e,n),hn(e,Ce()),l;if(l===6)throw Error(o(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Fr(e,un,nr),hn(e,Ce()),null}function bo(e,n){var l=fe;fe|=1;try{return e(n)}finally{fe=l,fe===0&&(ct=Ce()+500,Al&&hr())}}function Dr(e){yr!==null&&yr.tag===0&&(fe&6)===0&&ut();var n=fe;fe|=1;var l=Tn.transition,s=ve;try{if(Tn.transition=null,ve=1,e)return e()}finally{ve=s,Tn.transition=l,fe=n,(fe&6)===0&&hr()}}function wo(){Sn=dt.current,Me(dt)}function _r(e,n){e.finishedWork=null,e.finishedLanes=0;var l=e.timeoutHandle;if(l!==-1&&(e.timeoutHandle=-1,Dh(l)),De!==null)for(l=De.return;l!==null;){var s=l;switch(Ci(s),s.tag){case 1:s=s.type.childContextTypes,s!=null&&Ll();break;case 3:it(),Me(an),Me(qe),Oi();break;case 5:$i(s);break;case 4:it();break;case 13:Me(We);break;case 19:Me(We);break;case 10:Li(s.type._context);break;case 22:case 23:wo()}l=l.return}if(Ve=e,De=e=Sr(e.current,null),Ue=Sn=n,Ge=0,Zt=null,yo=os=Ir=0,un=el=null,Rr!==null){for(n=0;n<Rr.length;n++)if(l=Rr[n],s=l.interleaved,s!==null){l.interleaved=null;var i=s.next,a=l.pending;if(a!==null){var m=a.next;a.next=i,s.next=m}l.pending=s}Rr=null}return e}function Dc(e,n){do{var l=De;try{if(Gi(),Xl.current=es,ql){for(var s=Re.memoizedState;s!==null;){var i=s.queue;i!==null&&(i.pending=null),s=s.next}ql=!1}if(Cr=0,Ae=Fe=Re=null,Bt=!1,Kt=0,go.current=null,l===null||l.return===null){Ge=1,Zt=n,De=null;break}e:{var a=e,m=l.return,v=l,j=n;if(n=Ue,v.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var T=j,_=v,G=_.tag;if((_.mode&1)===0&&(G===0||G===11||G===15)){var D=_.alternate;D?(_.updateQueue=D.updateQueue,_.memoizedState=D.memoizedState,_.lanes=D.lanes):(_.updateQueue=null,_.memoizedState=null)}var z=sc(m);if(z!==null){z.flags&=-257,ic(z,m,v,a,n),z.mode&1&&lc(a,T,n),n=z,j=T;var B=n.updateQueue;if(B===null){var K=new Set;K.add(j),n.updateQueue=K}else B.add(j);break e}else{if((n&1)===0){lc(a,T,n),Mo();break e}j=Error(o(426))}}else if(Te&&v.mode&1){var Ie=sc(m);if(Ie!==null){(Ie.flags&65536)===0&&(Ie.flags|=256),ic(Ie,m,v,a,n),_i(ot(j,v));break e}}a=j=ot(j,v),Ge!==4&&(Ge=2),el===null?el=[a]:el.push(a),a=m;do{switch(a.tag){case 3:a.flags|=65536,n&=-n,a.lanes|=n;var w=rc(a,j,n);Wd(a,w);break e;case 1:v=j;var x=a.type,N=a.stateNode;if((a.flags&128)===0&&(typeof x.getDerivedStateFromError=="function"||N!==null&&typeof N.componentDidCatch=="function"&&(gr===null||!gr.has(N)))){a.flags|=65536,n&=-n,a.lanes|=n;var H=tc(a,v,n);Wd(a,H);break e}}a=a.return}while(a!==null)}Gc(l)}catch(Q){n=Q,De===l&&l!==null&&(De=l=l.return);continue}break}while(!0)}function _c(){var e=is.current;return is.current=es,e===null?es:e}function Mo(){(Ge===0||Ge===3||Ge===2)&&(Ge=4),Ve===null||(Ir&268435455)===0&&(os&268435455)===0||jr(Ve,Ue)}function fs(e,n){var l=fe;fe|=2;var s=_c();(Ve!==e||Ue!==n)&&(nr=null,_r(e,n));do try{sf();break}catch(i){Dc(e,i)}while(!0);if(Gi(),fe=l,is.current=s,De!==null)throw Error(o(261));return Ve=null,Ue=0,Ge}function sf(){for(;De!==null;)Fc(De)}function of(){for(;De!==null&&!Eu();)Fc(De)}function Fc(e){var n=Ac(e.alternate,e,Sn);e.memoizedProps=e.pendingProps,n===null?Gc(e):De=n,go.current=null}function Gc(e){var n=e;do{var l=n.alternate;if(e=n.return,(n.flags&32768)===0){if(l=Jh(l,n,Sn),l!==null){De=l;return}}else{if(l=Zh(l,n),l!==null){l.flags&=32767,De=l;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ge=6,De=null;return}}if(n=n.sibling,n!==null){De=n;return}De=n=e}while(n!==null);Ge===0&&(Ge=5)}function Fr(e,n,l){var s=ve,i=Tn.transition;try{Tn.transition=null,ve=1,af(e,n,l,s)}finally{Tn.transition=i,ve=s}return null}function af(e,n,l,s){do ut();while(yr!==null);if((fe&6)!==0)throw Error(o(327));l=e.finishedWork;var i=e.finishedLanes;if(l===null)return null;if(e.finishedWork=null,e.finishedLanes=0,l===e.current)throw Error(o(177));e.callbackNode=null,e.callbackPriority=0;var a=l.lanes|l.childLanes;if(Vu(e,a),e===Ve&&(De=Ve=null,Ue=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||ds||(ds=!0,Vc(yl,function(){return ut(),null})),a=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||a){a=Tn.transition,Tn.transition=null;var m=ve;ve=1;var v=fe;fe|=4,go.current=null,nf(e,l),Pc(l,e),Ph(wi),wl=!!bi,wi=bi=null,e.current=l,rf(l),Cu(),fe=v,ve=m,Tn.transition=a}else e.current=l;if(ds&&(ds=!1,yr=e,cs=i),a=e.pendingLanes,a===0&&(gr=null),_u(l.stateNode),hn(e,Ce()),n!==null)for(s=e.onRecoverableError,l=0;l<n.length;l++)i=n[l],s(i.value,{componentStack:i.stack,digest:i.digest});if(as)throw as=!1,e=jo,jo=null,e;return(cs&1)!==0&&e.tag!==0&&ut(),a=e.pendingLanes,(a&1)!==0?e===So?nl++:(nl=0,So=e):nl=0,hr(),null}function ut(){if(yr!==null){var e=Ma(cs),n=Tn.transition,l=ve;try{if(Tn.transition=null,ve=16>e?16:e,yr===null)var s=!1;else{if(e=yr,yr=null,cs=0,(fe&6)!==0)throw Error(o(331));var i=fe;for(fe|=4,U=e.current;U!==null;){var a=U,m=a.child;if((U.flags&16)!==0){var v=a.deletions;if(v!==null){for(var j=0;j<v.length;j++){var T=v[j];for(U=T;U!==null;){var _=U;switch(_.tag){case 0:case 11:case 15:Jt(8,_,a)}var G=_.child;if(G!==null)G.return=_,U=G;else for(;U!==null;){_=U;var D=_.sibling,z=_.return;if(kc(_),_===T){U=null;break}if(D!==null){D.return=z,U=D;break}U=z}}}var B=a.alternate;if(B!==null){var K=B.child;if(K!==null){B.child=null;do{var Ie=K.sibling;K.sibling=null,K=Ie}while(K!==null)}}U=a}}if((a.subtreeFlags&2064)!==0&&m!==null)m.return=a,U=m;else e:for(;U!==null;){if(a=U,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:Jt(9,a,a.return)}var w=a.sibling;if(w!==null){w.return=a.return,U=w;break e}U=a.return}}var x=e.current;for(U=x;U!==null;){m=U;var N=m.child;if((m.subtreeFlags&2064)!==0&&N!==null)N.return=m,U=N;else e:for(m=x;U!==null;){if(v=U,(v.flags&2048)!==0)try{switch(v.tag){case 0:case 11:case 15:ss(9,v)}}catch(Q){Ee(v,v.return,Q)}if(v===m){U=null;break e}var H=v.sibling;if(H!==null){H.return=v.return,U=H;break e}U=v.return}}if(fe=i,hr(),Hn&&typeof Hn.onPostCommitFiberRoot=="function")try{Hn.onPostCommitFiberRoot(vl,e)}catch{}s=!0}return s}finally{ve=l,Tn.transition=n}}return!1}function Lc(e,n,l){n=ot(l,n),n=rc(e,n,1),e=pr(e,n,1),n=ln(),e!==null&&(Mt(e,1,n),hn(e,n))}function Ee(e,n,l){if(e.tag===3)Lc(e,e,l);else for(;n!==null;){if(n.tag===3){Lc(n,e,l);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(gr===null||!gr.has(s))){e=ot(l,e),e=tc(n,e,1),n=pr(n,e,1),e=ln(),n!==null&&(Mt(n,1,e),hn(n,e));break}}n=n.return}}function df(e,n,l){var s=e.pingCache;s!==null&&s.delete(n),n=ln(),e.pingedLanes|=e.suspendedLanes&l,Ve===e&&(Ue&l)===l&&(Ge===4||Ge===3&&(Ue&130023424)===Ue&&500>Ce()-vo?_r(e,0):yo|=l),hn(e,n)}function Hc(e,n){n===0&&((e.mode&1)===0?n=1:(n=Sl,Sl<<=1,(Sl&130023424)===0&&(Sl=4194304)));var l=ln();e=Jn(e,n),e!==null&&(Mt(e,n,l),hn(e,l))}function cf(e){var n=e.memoizedState,l=0;n!==null&&(l=n.retryLane),Hc(e,l)}function uf(e,n){var l=0;switch(e.tag){case 13:var s=e.stateNode,i=e.memoizedState;i!==null&&(l=i.retryLane);break;case 19:s=e.stateNode;break;default:throw Error(o(314))}s!==null&&s.delete(n),Hc(e,l)}var Ac;Ac=function(e,n,l){if(e!==null)if(e.memoizedProps!==n.pendingProps||an.current)cn=!0;else{if((e.lanes&l)===0&&(n.flags&128)===0)return cn=!1,qh(e,n,l);cn=(e.flags&131072)!==0}else cn=!1,Te&&(n.flags&1048576)!==0&&jd(n,Yl,n.index);switch(n.lanes=0,n.tag){case 2:var s=n.type;ts(e,n),e=n.pendingProps;var i=Zr(n,qe.current);st(n,l),i=Ki(null,n,s,e,i,l);var a=Qi();return n.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,dn(s)?(a=!0,Hl(n)):a=!1,n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Vi(n),i.updater=ns,n.stateNode=i,i._reactInternals=n,no(n,s,e,l),n=so(null,n,s,!0,a,l)):(n.tag=0,Te&&a&&Ei(n),tn(null,n,i,l),n=n.child),n;case 16:s=n.elementType;e:{switch(ts(e,n),e=n.pendingProps,i=s._init,s=i(s._payload),n.type=s,i=n.tag=ff(s),e=In(s,e),i){case 0:n=lo(null,n,s,e,l);break e;case 1:n=hc(null,n,s,e,l);break e;case 11:n=oc(null,n,s,e,l);break e;case 14:n=ac(null,n,s,In(s.type,e),l);break e}throw Error(o(306,s,""))}return n;case 0:return s=n.type,i=n.pendingProps,i=n.elementType===s?i:In(s,i),lo(e,n,s,i,l);case 1:return s=n.type,i=n.pendingProps,i=n.elementType===s?i:In(s,i),hc(e,n,s,i,l);case 3:e:{if(fc(n),e===null)throw Error(o(387));s=n.pendingProps,a=n.memoizedState,i=a.element,Td(e,n),Kl(n,s,null,l);var m=n.memoizedState;if(s=m.element,a.isDehydrated)if(a={element:s,isDehydrated:!1,cache:m.cache,pendingSuspenseBoundaries:m.pendingSuspenseBoundaries,transitions:m.transitions},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){i=ot(Error(o(423)),n),n=pc(e,n,s,l,i);break e}else if(s!==i){i=ot(Error(o(424)),n),n=pc(e,n,s,l,i);break e}else for(jn=dr(n.stateNode.containerInfo.firstChild),vn=n,Te=!0,Cn=null,l=Nd(n,null,s,l),n.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(rt(),s===i){n=er(e,n,l);break e}tn(e,n,s,l)}n=n.child}return n;case 5:return Ed(n),e===null&&Di(n),s=n.type,i=n.pendingProps,a=e!==null?e.memoizedProps:null,m=i.children,Mi(s,i)?m=null:a!==null&&Mi(s,a)&&(n.flags|=32),uc(e,n),tn(e,n,m,l),n.child;case 6:return e===null&&Di(n),null;case 13:return mc(e,n,l);case 4:return Yi(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=tt(n,null,s,l):tn(e,n,s,l),n.child;case 11:return s=n.type,i=n.pendingProps,i=n.elementType===s?i:In(s,i),oc(e,n,s,i,l);case 7:return tn(e,n,n.pendingProps,l),n.child;case 8:return tn(e,n,n.pendingProps.children,l),n.child;case 12:return tn(e,n,n.pendingProps.children,l),n.child;case 10:e:{if(s=n.type._context,i=n.pendingProps,a=n.memoizedProps,m=i.value,ke(Ol,s._currentValue),s._currentValue=m,a!==null)if(En(a.value,m)){if(a.children===i.children&&!an.current){n=er(e,n,l);break e}}else for(a=n.child,a!==null&&(a.return=n);a!==null;){var v=a.dependencies;if(v!==null){m=a.child;for(var j=v.firstContext;j!==null;){if(j.context===s){if(a.tag===1){j=Zn(-1,l&-l),j.tag=2;var T=a.updateQueue;if(T!==null){T=T.shared;var _=T.pending;_===null?j.next=j:(j.next=_.next,_.next=j),T.pending=j}}a.lanes|=l,j=a.alternate,j!==null&&(j.lanes|=l),Hi(a.return,l,n),v.lanes|=l;break}j=j.next}}else if(a.tag===10)m=a.type===n.type?null:a.child;else if(a.tag===18){if(m=a.return,m===null)throw Error(o(341));m.lanes|=l,v=m.alternate,v!==null&&(v.lanes|=l),Hi(m,l,n),m=a.sibling}else m=a.child;if(m!==null)m.return=a;else for(m=a;m!==null;){if(m===n){m=null;break}if(a=m.sibling,a!==null){a.return=m.return,m=a;break}m=m.return}a=m}tn(e,n,i.children,l),n=n.child}return n;case 9:return i=n.type,s=n.pendingProps.children,st(n,l),i=Nn(i),s=s(i),n.flags|=1,tn(e,n,s,l),n.child;case 14:return s=n.type,i=In(s,n.pendingProps),i=In(s.type,i),ac(e,n,s,i,l);case 15:return dc(e,n,n.type,n.pendingProps,l);case 17:return s=n.type,i=n.pendingProps,i=n.elementType===s?i:In(s,i),ts(e,n),n.tag=1,dn(s)?(e=!0,Hl(n)):e=!1,st(n,l),ec(n,s,i),no(n,s,i,l),so(null,n,s,!0,e,l);case 19:return yc(e,n,l);case 22:return cc(e,n,l)}throw Error(o(156,n.tag))};function Vc(e,n){return Sa(e,n)}function hf(e,n,l,s){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(e,n,l,s){return new hf(e,n,l,s)}function No(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ff(e){if(typeof e=="function")return No(e)?1:0;if(e!=null){if(e=e.$$typeof,e===$e)return 11;if(e===mn)return 14}return 2}function Sr(e,n){var l=e.alternate;return l===null?(l=Wn(e.tag,n,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=n,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&14680064,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,n=e.dependencies,l.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l}function ps(e,n,l,s,i,a){var m=2;if(s=e,typeof e=="function")No(e)&&(m=1);else if(typeof e=="string")m=5;else e:switch(e){case ce:return Gr(l.children,i,a,n);case Ne:m=8,i|=8;break;case He:return e=Wn(12,l,n,i|2),e.elementType=He,e.lanes=a,e;case ze:return e=Wn(13,l,n,i),e.elementType=ze,e.lanes=a,e;case rn:return e=Wn(19,l,n,i),e.elementType=rn,e.lanes=a,e;case ge:return ms(l,i,a,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case nn:m=10;break e;case Bn:m=9;break e;case $e:m=11;break e;case mn:m=14;break e;case Xe:m=16,s=null;break e}throw Error(o(130,e==null?e:typeof e,""))}return n=Wn(m,l,n,i),n.elementType=e,n.type=s,n.lanes=a,n}function Gr(e,n,l,s){return e=Wn(7,e,s,n),e.lanes=l,e}function ms(e,n,l,s){return e=Wn(22,e,s,n),e.elementType=ge,e.lanes=l,e.stateNode={isHidden:!1},e}function Po(e,n,l){return e=Wn(6,e,null,n),e.lanes=l,e}function To(e,n,l){return n=Wn(4,e.children!==null?e.children:[],e.key,n),n.lanes=l,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function pf(e,n,l,s,i){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ei(0),this.expirationTimes=ei(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ei(0),this.identifierPrefix=s,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Wo(e,n,l,s,i,a,m,v,j){return e=new pf(e,n,l,v,j),n===1?(n=1,a===!0&&(n|=8)):n=0,a=Wn(3,null,null,n),e.current=a,a.stateNode=e,a.memoizedState={element:s,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Vi(a),e}function mf(e,n,l){var s=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:A,key:s==null?null:""+s,children:e,containerInfo:n,implementation:l}}function Yc(e){if(!e)return ur;e=e._reactInternals;e:{if(Mr(e)!==e||e.tag!==1)throw Error(o(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(dn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(o(171))}if(e.tag===1){var l=e.type;if(dn(l))return gd(e,l,n)}return n}function $c(e,n,l,s,i,a,m,v,j){return e=Wo(l,s,!0,e,i,a,m,v,j),e.context=Yc(null),l=e.current,s=ln(),i=vr(l),a=Zn(s,i),a.callback=n??null,pr(l,a,i),e.current.lanes=i,Mt(e,i,s),hn(e,s),e}function gs(e,n,l,s){var i=n.current,a=ln(),m=vr(i);return l=Yc(l),n.context===null?n.context=l:n.pendingContext=l,n=Zn(a,m),n.payload={element:e},s=s===void 0?null:s,s!==null&&(n.callback=s),e=pr(i,n,m),e!==null&&(Fn(e,i,m,a),Bl(e,i,m)),m}function ys(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function zc(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<n?l:n}}function Ro(e,n){zc(e,n),(e=e.alternate)&&zc(e,n)}function gf(){return null}var Oc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Eo(e){this._internalRoot=e}vs.prototype.render=Eo.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(o(409));gs(e,n,null,null)},vs.prototype.unmount=Eo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Dr(function(){gs(null,e,null,null)}),n[Kn]=null}};function vs(e){this._internalRoot=e}vs.prototype.unstable_scheduleHydration=function(e){if(e){var n=Ta();e={blockedOn:null,target:e,priority:n};for(var l=0;l<ir.length&&n!==0&&n<ir[l].priority;l++);ir.splice(l,0,e),l===0&&Ea(e)}};function Co(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function js(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Uc(){}function yf(e,n,l,s,i){if(i){if(typeof s=="function"){var a=s;s=function(){var T=ys(m);a.call(T)}}var m=$c(n,s,e,0,null,!1,!1,"",Uc);return e._reactRootContainer=m,e[Kn]=m.current,Ht(e.nodeType===8?e.parentNode:e),Dr(),m}for(;i=e.lastChild;)e.removeChild(i);if(typeof s=="function"){var v=s;s=function(){var T=ys(j);v.call(T)}}var j=Wo(e,0,!1,null,null,!1,!1,"",Uc);return e._reactRootContainer=j,e[Kn]=j.current,Ht(e.nodeType===8?e.parentNode:e),Dr(function(){gs(n,j,l,s)}),j}function Ss(e,n,l,s,i){var a=l._reactRootContainer;if(a){var m=a;if(typeof i=="function"){var v=i;i=function(){var j=ys(m);v.call(j)}}gs(n,m,e,i)}else m=yf(l,n,e,i,s);return ys(m)}Na=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var l=wt(n.pendingLanes);l!==0&&(ni(n,l|1),hn(n,Ce()),(fe&6)===0&&(ct=Ce()+500,hr()))}break;case 13:Dr(function(){var s=Jn(e,1);if(s!==null){var i=ln();Fn(s,e,1,i)}}),Ro(e,1)}},ri=function(e){if(e.tag===13){var n=Jn(e,134217728);if(n!==null){var l=ln();Fn(n,e,134217728,l)}Ro(e,134217728)}},Pa=function(e){if(e.tag===13){var n=vr(e),l=Jn(e,n);if(l!==null){var s=ln();Fn(l,e,n,s)}Ro(e,n)}},Ta=function(){return ve},Wa=function(e,n){var l=ve;try{return ve=e,n()}finally{ve=l}},Ks=function(e,n,l){switch(n){case"input":if(As(e,l),n=l.name,l.type==="radio"&&n!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<l.length;n++){var s=l[n];if(s!==e&&s.form===e.form){var i=Gl(s);if(!i)throw Error(o(90));Zo(s),As(s,i)}}}break;case"textarea":la(e,l);break;case"select":n=l.value,n!=null&&Vr(e,!!l.multiple,n,!1)}},fa=bo,pa=Dr;var vf={usingClientEntryPoint:!1,Events:[Yt,qr,Gl,ua,ha,bo]},rl={findFiberByHostInstance:Nr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},jf={bundleType:rl.bundleType,version:rl.version,rendererPackageName:rl.rendererPackageName,rendererConfig:rl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=va(e),e===null?null:e.stateNode},findFiberByHostInstance:rl.findFiberByHostInstance||gf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xs.isDisabled&&xs.supportsFiber)try{vl=xs.inject(jf),Hn=xs}catch{}}return fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vf,fn.createPortal=function(e,n){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Co(n))throw Error(o(200));return mf(e,n,null,l)},fn.createRoot=function(e,n){if(!Co(e))throw Error(o(299));var l=!1,s="",i=Oc;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),n=Wo(e,1,!1,null,null,l,!1,s,i),e[Kn]=n.current,Ht(e.nodeType===8?e.parentNode:e),new Eo(n)},fn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=va(n),e=e===null?null:e.stateNode,e},fn.flushSync=function(e){return Dr(e)},fn.hydrate=function(e,n,l){if(!js(n))throw Error(o(200));return Ss(null,e,n,!0,l)},fn.hydrateRoot=function(e,n,l){if(!Co(e))throw Error(o(405));var s=l!=null&&l.hydratedSources||null,i=!1,a="",m=Oc;if(l!=null&&(l.unstable_strictMode===!0&&(i=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onRecoverableError!==void 0&&(m=l.onRecoverableError)),n=$c(n,null,e,1,l??null,i,!1,a,m),e[Kn]=n.current,Ht(e),s)for(e=0;e<s.length;e++)l=s[e],i=l._getVersion,i=i(l._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[l,i]:n.mutableSourceEagerHydrationData.push(l,i);return new vs(n)},fn.render=function(e,n,l){if(!js(n))throw Error(o(200));return Ss(null,e,n,!1,l)},fn.unmountComponentAtNode=function(e){if(!js(e))throw Error(o(40));return e._reactRootContainer?(Dr(function(){Ss(null,null,e,!1,function(){e._reactRootContainer=null,e[Kn]=null})}),!0):!1},fn.unstable_batchedUpdates=bo,fn.unstable_renderSubtreeIntoContainer=function(e,n,l,s){if(!js(l))throw Error(o(200));if(e==null||e._reactInternals===void 0)throw Error(o(38));return Ss(e,n,l,!1,s)},fn.version="18.3.1-next-f1338f8080-20240426",fn}var eu;function Pf(){if(eu)return _o.exports;eu=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(h){console.error(h)}}return t(),_o.exports=Nf(),_o.exports}var nu;function Tf(){if(nu)return ks;nu=1;var t=Pf();return ks.createRoot=t.createRoot,ks.hydrateRoot=t.hydrateRoot,ks}var Wf=Tf();const Rf=ju(Wf),ht={meta:{titleEn:"HY-World 2.0: A Multi-Modal World Model for Reconstructing, Generating, and Simulating 3D Worlds",titleZh:"HY-World 2.0：用于重建、生成与模拟三维世界的多模态世界模型",venue:"arXiv 2604.14268v1 · 2026",authors:"Team HY-World",affiliation:"Tencent Hunyuan",domain:"三维世界模型 · 视频扩散 · 前馈三维重建 · 3D Gaussian Splatting",coreProblem:"视频生成善于补出未观测区域，却缺少显式几何；3DGS 重建能稳定保存空间，却只能恢复已经拍到的地方。",coreInsight:"HY-World 2.0 用<b>生成辅助重建</b>把两类能力串联起来：稀疏输入先扩展观察，丰富输入直接恢复几何，最终都落到可保存、可渲染、可交互的显式三维资产。",keywords:["生成辅助重建","四阶段管线","双记忆世界扩展","前馈 3DGS"]},hero:{oldMethod:{desc:"视频生成可以想象，却容易发生视角漂移；传统重建忠于观察，却不会补全未见空间。",componentId:"hy-hero"},newMethod:{desc:"先生成缺失观察，再以前馈重建和 3DGS 把多视图拉回统一几何，并保留纯重建支路。",componentId:"hy-hero"}},chapters:[{kind:"chapter",id:"chap-1",title:"为什么需要“生成辅助重建”",badge:"inf",badgeLabel:"概念与总览",bridge:"先比较视频生成、传统 3DGS 与前馈 3DGS 的能力边界，再看 HY-World 2.0 为什么不是单个大模型，而是一套按输入条件分流的世界生产系统。",analogy:{title:"缺照片时补拍，照片够时测量",text:"线索稀少时要<b>想象未见区域</b>，观察充分时要<b>忠实恢复空间</b>；两种目标不能混为同一件事。",componentId:"hy-analogy"},modules:[{kind:"module",id:"1.1",title:"世界模型概念实验室",desc:"切换像素视频、动作条件世界、显式三维资产与混合系统，用遮挡、回访和动作压力测试理解不同范式。",componentId:"hy-world-model-basics"},{kind:"module",id:"1.2",title:"四阶段造物管线",desc:"每次清空画布演示一个子系统：WorldStereo 的相机沿真实贝塞尔曲线移动并随切线转向，四个曲线取景点分别连接到对应目标关键帧。",componentId:"hy-creation-pipeline"},{kind:"module",id:"1.3",title:"生成与重建双路线总图",desc:"点击显式标注的输入任务卡，在紧凑路径图中切换文本、单图、多视图和视频；两条路线共享同一个 WorldMirror 2.0 落点。",componentId:"hy-mission-planner"}],insight:"核心不是“一个网络做完所有事”，而是让生成负责扩展观察，让重建负责恢复几何，并根据输入丰富度选择路径。",takeaways:[{icon:"🎬",title:"视频会想象",desc:"开放域生成强，但没有显式三维几何保证。"},{icon:"📐",title:"重建会测量",desc:"多视图一致且可实时渲染，但不会补未观测区域。"},{icon:"🧩",title:"系统做分工",desc:"稀疏输入先生成，丰富输入直接重建。"}]},{kind:"chapter",id:"chap-2",title:"A+B：先造世界种子，再规划观察路线",badge:"inf",badgeLabel:"生成阶段",bridge:"论文生成路线的前两段先解决“世界大致是什么样”和“还应该去哪里看”。HY-Pano 建立 360 度上下文，WorldNav 把相机预算主动投向盲区。",analogy:{title:"先转一圈看全，再绕开障碍补盲区",text:"全景负责建立地图感，路线负责决定下一张真正有价值的照片。",componentId:"hy-analogy"},modules:[{kind:"module",id:"2.1",title:"全景故障擦除实验",desc:"同一 ERP 场景只绘制一次，扫描线右侧局部叠加焦距拉伸、周期断边或颜色跳变；拖到 0% / 100% 可明确对应三种修复层级。",componentId:"hy-panorama"},{kind:"module",id:"2.2",title:"全景数据二维分布地图",desc:"在“常见现实→稀有想象”与“真实采集→可控合成”两条轴上切换四种数据配方，观察十二类场景、质量门、学到的先验与生成表现。",componentId:"hy-panorama-curation"},{kind:"module",id:"2.3",title:"WorldNav 五层规划回放",desc:"所有路线先以虚线候选出现，再由 Ray-casting 逐条淘汰；幸存路线保持虚线直到最终连接完成，只有执行回放时变成实线。",componentId:"hy-trajectory"}],insight:"全景不是最终三维世界，而是后续场景解析和路线规划的世界种子；五类轨迹用不同观察方式补足背面、远端、空洞与顶部盲区。",takeaways:[{icon:"🌐",title:"先补全上下文",desc:"隐式映射减少对精确相机内参的依赖。"},{icon:"🧭",title:"再分配视角",desc:"常规、环绕、重建感知、漫游与航拍互补。"},{icon:"🚧",title:"规划受几何约束",desc:"路线必须结合 NavMesh、障碍与可达区域。"}]},{kind:"chapter",id:"chap-3",title:"C：关键帧与双记忆扩展世界",badge:"both",badgeLabel:"训练与推理",bridge:"路线确定后，WorldStereo 2.0 沿轨迹生成关键帧。难点不只是单帧清晰，而是几十条路线再次看见同一房间时，结构和纹理仍要对应。",analogy:{title:"少拍关键照片，并随时对照地图与相册",text:"关键帧保细节，GGM 看全局骨架，SSM++ 找局部参考。",componentId:"hy-analogy"},modules:[{kind:"module",id:"3.1",title:"关键帧取景沙盘",desc:"自由选择 8 个候选视角中的 3 帧，比较重复度、视角跨度和覆盖结构，理解 Keyframe-VAE 的取舍。",componentId:"hy-keyframes"},{kind:"module",id:"3.2",title:"GGM × SSM++ 双记忆实验",desc:"分别定义 GGM 与 SSM++，并把后者拆成目标查询、3D FoV 评分、选择性检索、横向 2W 拼接和共享时间索引，再观察结构与纹理如何分工。",componentId:"hy-memory"}],insight:"GGM 管“大尺度结构不能自相矛盾”，SSM++ 管“局部纹理和对应关系能对上”；两种记忆解决的尺度不同。",formula:{lead:"全局几何记忆把参考点云和额外视角点云拼成共同骨架。",unicode:"P_glo = [P_ref, P_hat] in R^(N+N_hat)x3",symbols:[{sym:"P_glo",desc:"提供给 GGM 的扩展全局点云。"},{sym:"P_ref",desc:"参考全景或参考视角点云。"},{sym:"P_hat",desc:"从额外目标视角采样的点云。"}]},takeaways:[{icon:"📸",title:"关键帧保真",desc:"减少时间冗余压缩，保留跨视角高频细节。"},{icon:"🏗️",title:"GGM 守骨架",desc:"用粗几何锚点约束多条路线。"},{icon:"🔍",title:"SSM++ 补细节",desc:"检索最相关历史视角做局部对应。"}]},{kind:"chapter",id:"chap-4",title:"如何训练：先控制、再记忆、后蒸馏",badge:"trn",badgeLabel:"训练课程",bridge:"论文没有把相机控制、跨轨迹记忆和少步采样一次性硬塞进训练。原因是 DMD 只能压缩已经成熟的教师：教师先学会精确控制与跨轨迹一致性，四步学生才有稳定分布可继承。",analogy:{title:"先学走路线，再记住场景，最后加快步频",text:"训练顺序一旦颠倒，后面的模块就没有可靠能力可继承。",componentId:"hy-analogy"},modules:[{kind:"module",id:"4.1",title:"训练课程编排器",desc:"亲自排列领域适配、记忆中训和 DMD 后蒸馏；错误顺序直接显示教师不成熟、参考关系不稳或压缩过早的失败症状。",componentId:"hy-training-stages"},{kind:"module",id:"4.2",title:"从多步教师到四步学生",desc:"先看蒸馏动机与三步过程，再切换噪声层级并执行 DMD 教学更新，理解分数差如何校准少步学生。",componentId:"hy-dmd-lab"}],insight:"四步只描述 WorldStereo 2.0 的扩散采样；全景、规划、重建与资产合成仍属于完整离线系统生命周期。",formula:{lead:"DMD 使用教师真实分数与学生伪分数的差异更新少步生成器。",unicode:"grad L_DMD = -E_t[(s_real(x_t,t)-s_fake(x_t,t)) · J_theta]",symbols:[{sym:"s_real",desc:"冻结教师给出的真实分数函数。"},{sym:"s_fake",desc:"随训练更新的学生伪分数函数。"},{sym:"J_theta",desc:"带噪样本对学生参数的导数项。"}]},takeaways:[{icon:"🎯",title:"先控制",desc:"领域适配建立关键帧空间与相机条件。"},{icon:"🧠",title:"再记忆",desc:"中训加入 GGM 与 SSM++。"},{icon:"⚡",title:"后压缩",desc:"成熟教师才能被蒸馏为四步学生。"}]},{kind:"chapter",id:"chap-5",title:"D1：WorldMirror 把多视图拉回几何",badge:"trn",badgeLabel:"前馈重建",bridge:"生成的关键帧最终必须变成稳定的相机、点图、深度、法线和 3DGS 属性。WorldMirror 2.0 用共享骨干与多任务头一次前向完成恢复。",analogy:{title:"不同尺寸照片共用一把归一化坐标尺",text:"输入可以换分辨率、换视图数、增加几何先验，但共享骨干仍在统一坐标范围内处理 token。",componentId:"hy-analogy"},modules:[{kind:"module",id:"5.1",title:"同一物体的跨分辨率坐标实验",desc:"固定同一相对位置并切换 L/M/H，直接比较整数索引进入训练外范围与归一化坐标保持可比的因果差异。",componentId:"hy-resolution"},{kind:"module",id:"5.2",title:"一次重建，五类几何产物",desc:"在一张从左到右、再进入下一行的大结构图中，为固定三图委托接入 Pose、K、Depth，观察共享骨干如何分流五个输出头；只有带问题的教学候选会被退回，正常候选直接通过。",componentId:"hy-architecture"}],insight:"跨分辨率稳定性不是单靠位置编码：Normalized RoPE、深度-法线耦合、Depth Mask Head、token budget 和并行策略共同作用。",formula:{lead:"patch 中心被映射到固定归一化坐标范围。",unicode:"x_hat_i=(2i+1)/H_p-1,  y_hat_j=(2j+1)/W_p-1",symbols:[{sym:"x_hat_i",desc:"高度方向第 i 个 patch 的归一化中心。"},{sym:"y_hat_j",desc:"宽度方向第 j 个 patch 的归一化中心。"},{sym:"H_p, W_p",desc:"输入对应的 patch 网格尺寸。"}]},takeaways:[{icon:"📍",title:"位置变插值",desc:"归一化坐标减少训练外分辨率外推。"},{icon:"🧩",title:"多先验可选",desc:"图像必需，位姿、内参和深度按条件接入。"},{icon:"🌲",title:"共享骨干多头",desc:"一次前向联合恢复多种几何输出。"}]},{kind:"chapter",id:"chap-6",title:"D2：对齐、压缩并运行三维资产",badge:"both",badgeLabel:"资产与运行时",bridge:"WorldMirror 输出的逐帧深度仍有尺度与偏移差异。系统先把它们对齐到全景坐标，再用 3DGS 优化得到紧凑资产，最后交给 WorldLens 运行时。",analogy:{title:"先把照片标尺对齐，再删掉重复测量点",text:"几何先统一坐标，之后才有资格在画质、数量和漂浮物之间做资产压缩。",componentId:"hy-analogy"},modules:[{kind:"module",id:"6.1",title:"3DGS 配方逐步重建实验",desc:"按表 9 的五个真实配置推进配方，并同时查看主场景、墙面细节放大镜与天空区域放大镜，区分删点损失、错误增密、掩码剪枝和非天空增密各自解决的问题。",componentId:"hy-composition"},{kind:"module",id:"6.2",title:"WorldLens 运行时实验",desc:"切换 IBL 光照、碰撞代理和角色漫游，区分“资产已经生成后的实时交互”与“完整世界实时生成”。",componentId:"hy-worldlens-lab"}],insight:"MaskGaussian 以可学习存在概率抑制冗余与漂浮物；WorldLens 负责资产进入运行时后的光照、碰撞和角色，不负责重新生成世界。",formula:{lead:"高斯存在掩码参与渲染，并与颜色、几何和正则项共同优化。",unicode:"c(x)=sum_k M_k c_k sigma_k T_k;  L_GS=L_color+L_geo+L_reg+L_mask",symbols:[{sym:"M_k",desc:"第 k 个高斯的可学习存在掩码。"},{sym:"T_k",desc:"按深度顺序累积的透射率。"},{sym:"L_GS",desc:"3DGS 合成阶段的总训练目标。"}]},takeaways:[{icon:"📏",title:"先线性对齐",desc:"把逐帧深度尺度与偏移拉回共同坐标。"},{icon:"✨",title:"再压缩高斯",desc:"增密与概率稀疏化共同控制细节和冗余。"},{icon:"🎮",title:"最后进运行时",desc:"生成阶段与实时交互阶段必须分开表述。"}]},{kind:"chapter",id:"chap-7",title:"创新、代际与实验：把比较放回协议",badge:"both",badgeLabel:"贡献与结果",bridge:"方法讲完后，再把每项创新接回它解决的旧问题，并在同一任务协议内比较模型。先看能力谱系，再看可自由筛选的模型分簇图。",analogy:{title:"比较相机前，先统一拍摄条件",text:"模型、指标、数据集和硬件必须一起选择；不同任务不能揉成一个总分。",componentId:"hy-analogy"},modules:[{kind:"module",id:"7.1",title:"创新证据链工作台",desc:"选择一个旧问题并切换连接机制，观察规划、记忆、重建与运行时为何不能互相替代；匹配后展开论文证据与外推边界。",componentId:"hy-innovation-map"},{kind:"module",id:"7.2",title:"模型能力进化图鉴",desc:"先看 HY-World 2.0，再看历代模型与外部谱系；外部谱系压缩为一屏展示，不再横向滑动，只对资料已报告的能力开放详情并标注发表时间。",componentId:"hy-model-evolution"},{kind:"module",id:"7.3",title:"协议内分簇图与跨论文工程记录",desc:"在“本文 Table 14 / 其它模型公开记录”之间切换：论文内配置按同协议零基线比例绘制，跨论文显存、秒数和 FPS 分组显示并保留全部硬件与测量边界。",componentId:"hy-performance-compare"}],insight:"HY-World 2.0 的创新来自完整链路分工，而不是单项指标通吃；表 4、表 12、表 14 可以在各自协议内画比例图，跨论文资源记录只能带完整条件并列阅读。",takeaways:[{icon:"🔗",title:"问题对应机制",desc:"规划、记忆、重建和运行时各修复不同瓶颈。"},{icon:"🧬",title:"能力不等于总榜",desc:"谱系图说明覆盖范围，不产生跨任务排名。"},{icon:"🧪",title:"数据必须带协议",desc:"低优指标、OOM 和非领先结果都要保留。"}]},{kind:"chapter",id:"chap-8",title:"最终判断、观点汇总与资料星图",badge:"both",badgeLabel:"阅读收束",bridge:"贯穿全文后，用四句话收束系统价值、技术抓手、现实边界与外部看法；再按证据层级检查关键结论，最后把论文、代码、演示、权重、文章与相关工作收入可展开资料库。",analogy:{title:"交付世界时附上测量条件、来源标签与继续阅读地图",text:"数字看论文，产品能力看官方资料，体验看署名观点，未报告就保持未知。",componentId:"hy-analogy"},modules:[{kind:"module",id:"8.1",title:"结论地图与继续阅读资料库",desc:"先汇总论文、官方资料和第三方文章能共同支持的四个判断，再浏览证据边界、完成两道不计分快问，并从下拉资料库进入论文、代码、演示、权重、许可证、相关文章与相关论文。",componentId:"hy-evidence-court"},{kind:"module",id:"8.2",title:"版本星轨与完整更新日志",desc:"切换最近三个大型版本，快速展示每轮调整的重点模块与审查目标；完整 TUTORIAL_CHANGELOG.md 默认折叠，现场需要追溯时再展开。",componentId:"hy-update-log"}],insight:"最稳妥的结论是：HY-World 2.0 把稀疏输入生成、丰富输入重建、显式资产和运行时接到同一工程框架；它仍是分钟级离线世界生产系统，外部闭源模型也缺少统一定量协议。",takeaways:[{icon:"📖",title:"论文事实",desc:"核心结构、公式、数字与消融回到原文定位。"},{icon:"🌐",title:"官方状态",desc:"开放模块、演示能力和许可证看当前官方资料。"},{icon:"🌫️",title:"未知保持未知",desc:"未报告不等于不支持，也不等于已经证明。"}]}]};function Qe(t,h,o){return Math.max(h,Math.min(o,t))}function qo(t){return 1-Math.pow(1-t,3)}function yt(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}function kn(t,h,o){const d=window.devicePixelRatio||1;t.width=h*d,t.height=o*d,t.style.width=h+"px",t.style.height=o+"px";const p=t.getContext("2d");if(!p)throw new Error("2D context unavailable");return p.scale(d,d),p}function bn(t,h,o){if(typeof IntersectionObserver>"u")return h(),()=>{};const d=new IntersectionObserver(p=>{p.forEach(u=>{u.isIntersecting?h():o()})},{threshold:.05});return d.observe(t),()=>d.disconnect()}const bs=560,ll=240,Ef=({chapterId:t,moduleId:h})=>{const o=R.useRef(null),d=R.useRef({value:.5}),p=R.useRef(null),[u,f]=R.useState(0),[y,g]=R.useState({text:"拖动滑块，观察数值如何改变画面。",cls:""});R.useEffect(()=>{const S=o.current;if(!S)return;let P;try{P=kn(S,bs,ll)}catch{return}const k=X=>{P.clearRect(0,0,bs,ll);const ae=Qe(X.value,0,1)*(ll-50);P.fillStyle=X.value>.7?"#228d5c":X.value<.3?"#c43f52":"#27446e",P.fillRect(40,ll-24-ae,bs-80,ae),P.fillStyle="#21324a",P.font='16px "Segoe UI", sans-serif',P.fillText("value = "+X.value.toFixed(2),40,30)},W=()=>{k(d.current),S.classList.contains("is-ready")||S.classList.add("is-ready"),p.current=requestAnimationFrame(W)},M=()=>{p.current&&cancelAnimationFrame(p.current),p.current=null},$=bn(S,()=>{p.current||(p.current=requestAnimationFrame(W))},M);return()=>{M(),$()}},[]);const c=S=>{const P=Number(S.target.value)/100;d.current.value=P,f(P),g(P>.7?{text:"数值较高，更接近目标状态。",cls:"good"}:P<.3?{text:"数值偏低，偏离了目标。",cls:"bad"}:{text:"处于中间区间，继续探索。",cls:""})};return r.jsxs("div",{children:[r.jsx("canvas",{id:`cv-${t}-${h}`,ref:o,width:bs,height:ll}),r.jsxs("div",{className:"ctrl",children:[r.jsxs("label",{children:["参数 ",r.jsx("span",{className:"val",children:u.toFixed(2)})]}),r.jsx("input",{type:"range",min:0,max:100,value:Math.round(u*100),onChange:c})]}),r.jsx("div",{className:`feedback ${y.cls}`,children:y.text})]})},O={bg:"#f5f8f0",floor:"#dce8d2",line:"#d7deea",ink:"#21324a",muted:"#68778f",blue:"#27446e",green:"#228d5c",orange:"#d97706",purple:"#7c3aed",white:"#ffffff"};function Cf({width:t=560,height:h=240,animate:o=!1,draw:d}){const p=R.useRef(null),u=R.useRef(d);return u.current=d,R.useEffect(()=>{const f=p.current;if(!f)return;let y;try{y=kn(f,t,h)}catch{return}let g=null;const c=W=>{u.current(y,W),f.classList.add("is-ready"),o&&(g=requestAnimationFrame(c))},S=()=>{g===null&&(g=requestAnimationFrame(c))},P=()=>{g!==null&&cancelAnimationFrame(g),g=null},k=bn(f,S,P);return()=>{P(),k()}},[t,h,o,d]),r.jsx("canvas",{ref:p,width:t,height:h})}function If(t,h,o){t.clearRect(0,0,h,o),t.fillStyle=O.bg,t.fillRect(0,0,h,o),t.fillStyle=O.floor,t.fillRect(0,o*.68,h,o*.32),t.strokeStyle="#b8c9a7",t.lineWidth=1;for(let d=24;d<h;d+=48)t.beginPath(),t.moveTo(d,o*.68),t.lineTo(d-22,o),t.stroke()}function Be(t,h,o,d,p=O.ink,u=14,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function Lo(t,h,o,d=O.blue,p=1){t.save(),t.translate(h,o),t.scale(p,p),t.fillStyle=d,t.strokeStyle=O.ink,t.lineWidth=2,t.beginPath(),t.roundRect(-24,-14,48,28,6),t.fill(),t.stroke(),t.fillStyle=O.white,t.beginPath(),t.arc(3,0,9,0,Math.PI*2),t.fill(),t.strokeStyle=O.ink,t.stroke(),t.fillStyle=O.orange,t.beginPath(),t.arc(3,0,4,0,Math.PI*2),t.fill(),t.fillStyle=d,t.fillRect(-14,-20,18,7),t.restore()}function ru(t,h,o,d=O.blue,p=1){t.save(),t.globalAlpha=p,t.fillStyle=O.white,t.strokeStyle=d,t.lineWidth=2,t.fillRect(h-26,o-18,52,36),t.strokeRect(h-26,o-18,52,36),t.fillStyle=O.floor,t.fillRect(h-21,o+2,42,11),t.fillStyle=d,t.beginPath(),t.arc(h+12,o-7,5,0,Math.PI*2),t.fill(),t.restore()}function ws(t,h,o=O.blue,d=4,p=[]){t.strokeStyle=o,t.lineWidth=d,t.setLineDash(p),t.beginPath(),h.forEach(([u,f],y)=>y?t.lineTo(u,f):t.moveTo(u,f)),t.stroke(),t.setLineDash([])}function Df(t,h){if(t.length<2)return t[0]??[0,0];const o=t.slice(1).map(([u,f],y)=>Math.hypot(u-t[y][0],f-t[y][1])),d=o.reduce((u,f)=>u+f,0);let p=Qe(h,0,1)*d;for(let u=0;u<o.length;u+=1){if(p<=o[u]){const f=o[u]===0?0:p/o[u];return[t[u][0]+(t[u+1][0]-t[u][0])*f,t[u][1]+(t[u+1][1]-t[u][1])*f]}p-=o[u]}return t[t.length-1]}const _f=["分任务","补盲区","查记忆","排课程","统一尺","压资产","比协议","贴标签"],Ff=({chapterId:t})=>{const h=Qe(Number(t.split("-")[1]||1)-1,0,7);return r.jsx(Cf,{width:244,height:130,animate:!0,draw:(o,d)=>{If(o,244,130);const p=d%3200/3200,u=yt(p);if(Be(o,_f[h],12,20,O.ink,13),h===0){const f=p<.5,y=yt(p%.5*2),g=[42,82],c=f?[g,[108,82],[156,52],[207,46]]:[g,[108,82],[156,103],[207,100]];ws(o,[[108,82],[156,52],[207,46]],f?O.green:O.line,3),ws(o,[[108,82],[156,103],[207,100]],f?O.line:O.blue,3);const[S,P]=Df(c,y);Lo(o,S,P,f?O.green:O.blue,.52),Be(o,f?"稀疏线索":"丰富观察",42,112,f?O.green:O.blue,9,"center"),Be(o,"生成",207,34,O.green,9,"center"),Be(o,"重建",207,121,O.blue,9,"center")}else if(h===1){const f=u*Math.PI*2;o.strokeStyle=O.green,o.lineWidth=4,o.beginPath(),o.arc(122,73,42,0,f),o.stroke(),o.fillStyle="#cbd5c0",o.fillRect(105,57,34,32),Lo(o,122+Math.cos(f)*42,73+Math.sin(f)*22,O.blue,.55),ws(o,[[28,108],[67,89],[79,42],[166,36],[214,77]],O.orange,2),Be(o,"360° + 路线",122,121,O.green,9,"center")}else if(h===2){[[37,52],[37,82],[37,112]].forEach(([g,c],S)=>ru(o,g,c,S===1?O.purple:O.line,.88)),o.strokeStyle=O.green,o.strokeRect(171,49,54,45),Be(o,"目标帧",198,75,O.green,8,"center");const f=37+161*u,y=82+-11*u;ru(o,f,y,O.purple,1),o.strokeStyle=O.orange,o.beginPath(),o.arc(122,72,31,0,Math.PI*2*u),o.stroke(),Be(o,"骨架 + 局部参考",122,121,O.purple,9,"center")}else if(h===3){const f=[45,122,199],y=Math.min(2,Math.floor(p*3));["控制","记忆","四步"].forEach((g,c)=>{o.fillStyle=c<=y?"#dcfce7":O.white,o.strokeStyle=c<=y?O.green:O.line,o.lineWidth=2,o.fillRect(f[c]-25,51,50,39),o.strokeRect(f[c]-25,51,50,39),Be(o,g,f[c],75,c<=y?O.green:O.muted,8,"center"),c<2&&ws(o,[[f[c]+25,70],[f[c+1]-25,70]],c<y?O.green:O.line,3)}),Lo(o,f[y],35,O.blue,.43),Be(o,"能力按顺序继承",122,118,O.green,9,"center")}else if(h===4){const f=72+u*86,y=42+u*38,g=122-f/2,c=72-y/2;o.strokeStyle=O.orange,o.lineWidth=3,o.strokeRect(g,c,f,y);for(let S=1;S<4;S++)o.strokeStyle=O.line,o.beginPath(),o.moveTo(g+f*S/4,c),o.lineTo(g+f*S/4,c+y),o.stroke();o.fillStyle=O.green,o.beginPath(),o.arc(g+f*.68,c+y*.35,6,0,Math.PI*2),o.fill(),Be(o,"-1",g,119,O.muted,8,"center"),Be(o,"+1",g+f,119,O.muted,8,"center"),Be(o,"不同尺寸 · 同一坐标尺",122,28,O.green,9,"center")}else if(h===5){for(let y=0;y<18;y++){const g=y%4!==0||y<4;o.fillStyle=g?O.blue:O.line,o.globalAlpha=g?.35+y*.02:.22,o.beginPath(),o.arc(39+y%6*33,48+Math.floor(y/6)*27,5+y%3,0,Math.PI*2),o.fill()}o.globalAlpha=1;const f=42+u*155;o.strokeStyle=O.orange,o.lineWidth=3,o.beginPath(),o.moveTo(f,35),o.lineTo(f,108),o.stroke(),Be(o,"对齐后再稀疏化",122,121,O.green,9,"center")}else if(h===6){const f=[.62,.82,.74];["模型 A","模型 B","HY 2.0"].forEach((y,g)=>{const c=39+g*75,S=55*f[g]*(.65+.35*u);o.fillStyle=g===2?O.green:[O.blue,O.orange][g],o.fillRect(c,102-S,28,S),Be(o,y,c+14,119,g===2?O.green:O.muted,7,"center")}),Be(o,"同协议再比较",122,28,O.blue,9,"center")}else{["论文","官方","第三方","未知"].forEach((y,g)=>{const c=25+g*54;o.fillStyle=[O.green,O.blue,O.orange,O.line][g],o.fillRect(c,48,42,48),Be(o,y,c+21,75,g===3?O.muted:O.white,7,"center")});const f=25+Math.floor(p*4)%4*54;o.strokeStyle=O.ink,o.lineWidth=3,o.strokeRect(f-3,45,48,54),Be(o,"给结论贴来源标签",122,119,O.ink,9,"center")}}})},Gf={"table-1":{number:1,title:"WorldNav 五类轨迹细节",scope:"完整表格",headers:["条件","常规","环绕","重建感知","漫游","航拍","总计"],rows:[["最大数量","9","5","10","3","8","35"],["绑定对象","否","是","是","否","-","-"],["迭代执行","否","否","是","否","否","-"]],note:"航拍类别包含环绕与漫游轨迹。环绕、重建感知轨迹的最大数量由全景图中检测到的对象分割数量决定。",page:8,emphasisColumns:[2,3]},"table-4":{number:4,title:"图像到全景（I2P）定量比较",scope:"I2P 子表",headers:["指标（均为越高越好）","CubeDiff","GenEx","HY-World 1.0","HY-Pano 2.0"],rows:[["CLIP-I","0.828","0.831","0.831","0.844"],["Q-Align 质量（透视）","2.938","2.917","3.317","4.026"],["Q-Align 质量（等距柱状）","3.814","3.868","4.076","4.277"],["Q-Align 美学（透视）","2.319","2.445","2.638","3.208"],["Q-Align 美学（等距柱状）","3.645","3.646","3.767","4.056"]],note:"论文还报告了文本到全景（T2P）子表。这里搬入与本章 I2P 交互直接对应的全部五项指标；每张全景会投影为 12 个透视面参与 Persp 评估。",page:23,emphasisColumns:[4]},"table-8":{number:8,title:"WorldStereo 2.0 记忆与蒸馏消融",scope:"完整表格；PSNRm / SSIMm 在有效 warp mask 内计算",headers:["配置","PSNR ↑","SSIM ↑","LPIPS ↓","PSNRm ↑","SSIMm ↑","RotErr ↓","TransErr ↓","ATE ↓"],rows:[["相机控制基线","16.13","0.474","0.349","28.81","0.448","0.396","0.053","0.071"],["A · GGM + SSM++","20.94","0.640","0.170","30.27","0.623","0.407","0.047","0.046"],["B · 可训练 FFN","21.56","0.667","0.162","30.44","0.624","0.351","0.036","0.035"],["C · 点云增强","21.36","0.632","0.163","30.72","0.619","0.360","0.050","0.053"],["D · 检索帧增强","20.86","0.639","0.165","30.66","0.636","0.322","0.049","0.067"],["E · 相机嵌入","21.06","0.639","0.164","30.58","0.617","0.329","0.042","0.048"],["A* · 时间拼接 SSM","19.83","0.581","0.219","29.77","0.571","0.545","0.087","0.114"],["F · batch size 64","21.63","0.669","0.156","30.76","0.647","0.296","0.036","0.041"],["G · 后蒸馏","21.84","0.669","0.165","30.93","0.656","0.316","0.052","0.072"]],note:"A* 只把空间拼接替换为时间拼接，全部指标均退化。F 是论文最终记忆模型，G 是后蒸馏模型；增强会牺牲少量干净数据指标，但用于提高推理时面对不完美点云与检索帧的鲁棒性。",page:28,emphasisRows:[1,6,7,8]},"table-9":{number:9,title:"3DGS 组件消融",scope:"完整表格，10 个场景平均",headers:["体素降采样","自适应增密","MaskGaussian","高斯数","PSNR ↑","SSIM ↑","LPIPS ↓"],rows:[["-","-","-","6.000M","25.176","0.751","0.209"],["是","-","-","1.000M","24.504","0.720","0.276"],["是","是","-","5.254M","25.158","0.750","0.210"],["是","是","是","1.383M","25.017","0.747","0.216"],["是","是，仅非天空区域","是","1.381M","25.023","0.747","0.215"]],note:"评估使用 10 个场景、每场景 20 个验证视角。完整配置相对 6.000M 基线减少约 77% 高斯，但 PSNR 与 LPIPS 并非完全不变。",page:29,emphasisRows:[4]},"table-10":{number:10,title:"单个世界生成的分阶段耗时",scope:"完整表格，NVIDIA H20",headers:["阶段","全景生成","轨迹规划","世界扩展","重建与对齐","3DGS","总计"],rows:[["耗时（秒）","15","182","286","102","127","712"]],note:"论文将这组 NVIDIA H20 评测描述为单个世界生成的端到端运行时间。712 秒约为 11.9 分钟；它与 WorldLens 生成后资产的实时渲染、碰撞和角色交互属于不同阶段。",page:31,emphasisColumns:[6]},"table-11":{number:11,title:"7-Scenes 点图重建",scope:"7-Scenes 子表，WorldMirror 1.0/2.0 行",headers:["模型","输入设置","Acc. 均值 ↓","Acc. 中位数 ↓","Comp. 均值 ↓","Comp. 中位数 ↓"],rows:[["WorldMirror 1.0","L","0.043","0.029","0.055","0.029"],["WorldMirror 1.0","L + 全部先验","0.021","0.014","0.026","0.016"],["WorldMirror 1.0","M","0.043","0.026","0.049","0.028"],["WorldMirror 1.0","M + 全部先验","0.018","0.011","0.023","0.014"],["WorldMirror 1.0","H","0.079","0.052","0.087","0.051"],["WorldMirror 1.0","H + 全部先验","0.042","0.024","0.041","0.024"],["WorldMirror 2.0","L","0.041","0.027","0.052","0.027"],["WorldMirror 2.0","L + 全部先验","0.019","0.012","0.024","0.014"],["WorldMirror 2.0","M","0.033","0.020","0.046","0.026"],["WorldMirror 2.0","M + 全部先验","0.013","0.008","0.017","0.011"],["WorldMirror 2.0","H","0.037","0.025","0.040","0.023"],["WorldMirror 2.0","H + 全部先验","0.012","0.008","0.016","0.010"]],note:"L/M/H 分别为 182×252、378×518、756×1036。“全部先验”表示额外输入相机位姿、内参和深度。Acc. 与 Comp. 都是误差，越低越好。",page:34,emphasisRows:[4,10]},"table-12":{number:12,title:"相机姿态、深度与新视角合成",scope:"完整左右子表合并；缺少对应任务报告时记为 -",headers:["方法","AUC@30 ↑","RTA@30 ↑","AbsRel ↓","δ<1.25 ↑","NVS PSNR ↑","NVS SSIM ↑","NVS LPIPS ↓"],rows:[["Fast3R","61.68","81.86","0.353","0.666","-","-","-"],["CUT3R","81.47","95.10","0.260","0.704","-","-","-"],["FLARE","80.01","95.23","0.445","0.551","15.84","0.545","0.500"],["VGGT","77.62","93.13","0.256","0.789","-","-","-"],["π3","85.90","95.62","0.151","0.805","-","-","-"],["AnySplat","-","-","-","-","18.57","0.626","0.255"],["WorldMirror 1.0 (L)","80.55","93.68","0.225","0.751","20.38","0.658","0.163"],["WorldMirror 1.0 (M)","86.13","95.47","0.178","0.812","21.34","0.709","0.181"],["WorldMirror 1.0 (H)","66.29","89.62","0.195","0.797","17.78","0.659","0.379"],["WorldMirror 2.0 (L)","83.43","94.79","0.199","0.770","20.14","0.679","0.149"],["WorldMirror 2.0 (M)","86.48","95.55","0.167","0.806","20.07","0.680","0.186"],["WorldMirror 2.0 (H)","86.89","95.34","0.162","0.815","19.98","0.726","0.235"]],note:"相机姿态与深度在 RealEstate10K 上评估；NVS 是 RealEstate10K 与 DL3DV 的平均。基线方法按 M 分辨率评估，WorldMirror 报告 L/M/H。正文给出的姿态/深度 L=189×259、M=378×518、H=756×1036；“-”表示该方法未在对应子表报告，不代表不支持。",page:34,emphasisRows:[8,11]},"table-14":{number:14,title:"WorldMirror 2.0 推理效率",scope:"完整表格，518×378，NVIDIA H20",headers:["配置","GPU 数","32 视图显存","32 视图时间","64 视图显存","64 视图时间","128 视图显存","128 视图时间","256 视图显存","256 视图时间"],rows:[["Baseline（FP32，单卡）","1","24.95 GB","2.45 s","38.56 GB","6.27 s","59.26 GB","18.00 s","OOM","OOM"],["+ BF16","1","15.10 GB","2.11 s","25.06 GB","5.65 s","41.73 GB","16.96 s","75.05 GB","56.96 s"],["+ SP（2 卡）","2","26.32 GB","1.59 s","41.31 GB","3.73 s","64.75 GB","10.53 s","OOM","OOM"],["+ SP（4 卡）","4","25.55 GB","1.09 s","39.71 GB","2.38 s","61.53 GB","6.27 s","OOM","OOM"],["+ SP + BF16（4 卡）","4","15.81 GB","0.96 s","26.44 GB","2.21 s","44.47 GB","5.65 s","80.54 GB","17.69 s"],["+ SP + BF16 + FSDP（4 卡）","4","14.04 GB","0.93 s","24.67 GB","2.20 s","42.71 GB","5.60 s","78.78 GB","17.52 s"]],note:"显存是每张 GPU 的占用，时间是墙钟时间。5.60 秒只对应 128 视图重建步骤，不代表 712 秒的完整世界生成管线已经实时化。",page:37,emphasisRows:[5],emphasisColumns:[6,7]}},Ln=({tableId:t,defaultOpen:h=!1})=>{const o=Gf[t];return r.jsxs("details",{className:"paper-table",open:h,children:[r.jsxs("summary",{children:[r.jsxs("span",{children:["论文表 ",o.number]}),r.jsx("strong",{children:o.title}),r.jsx("small",{children:o.scope}),r.jsx("em",{className:"paper-table-hint",children:"点击此处展开/收起论文原表；表格过宽时可左右滑动查看完整数据"})]}),r.jsxs("div",{className:"paper-table-body",children:[r.jsx("div",{className:"paper-table-scroll",tabIndex:0,"aria-label":`论文表 ${o.number}：${o.title}`,children:r.jsxs("table",{children:[r.jsx("thead",{children:r.jsx("tr",{children:o.headers.map((d,p)=>{var u;return r.jsx("th",{className:(u=o.emphasisColumns)!=null&&u.includes(p)?"is-emphasis":"",children:d},d)})})}),r.jsx("tbody",{children:o.rows.map((d,p)=>{var u;return r.jsx("tr",{className:(u=o.emphasisRows)!=null&&u.includes(p)?"is-emphasis":"",children:d.map((f,y)=>{var g;return y===0?r.jsx("th",{scope:"row",children:f},y):r.jsx("td",{className:(g=o.emphasisColumns)!=null&&g.includes(y)?"is-emphasis":"",children:f},y)})},`${t}-${p}`)})})]})}),r.jsx("p",{children:o.note}),r.jsxs("a",{href:"https://arxiv.org/abs/2604.14268",target:"_blank",rel:"noreferrer",children:["原论文第 ",o.page," 页 ↗"]})]})]})},Ar=({mediaType:t,src:h,title:o,caption:d,alt:p,sourceUrl:u="https://arxiv.org/abs/2604.14268",sourceLabel:f="查看原始来源 ↗"})=>r.jsxs("details",{className:"evidence-media-drawer",children:[r.jsxs("summary",{children:[r.jsxs("div",{children:[r.jsx("span",{children:t}),r.jsx("strong",{children:o}),r.jsx("small",{children:"灰色提示：点击展开图片或 GIF；素材用于核对真实结构与效果，不替代论文定量结果。"})]}),r.jsx("b",{children:"点击展开"})]}),r.jsxs("figure",{children:[r.jsx("img",{src:h,alt:p,loading:"lazy",decoding:"async"}),r.jsxs("figcaption",{children:[r.jsx("p",{children:d}),r.jsx("a",{href:u,target:"_blank",rel:"noreferrer",children:f})]})]})]}),Ms=[{id:"pose",label:"相机位姿",short:"Pose",effect:"告诉模型每张照片从哪里拍，减少跨视图坐标歧义。"},{id:"intrinsics",label:"相机内参",short:"K",effect:"提供焦距与主点，约束像素射线如何进入三维空间。"},{id:"depth",label:"深度先验",short:"Depth",effect:"提供局部距离线索，帮助表面更快落到合理位置。"}],sl=[{id:"camera",label:"Camera",role:"恢复相机参数，把多视图放进共同坐标。",check:"检查跨视图回投影是否一致",issue:"候选位姿漂移",quality:"reject",color:"#7c3aed"},{id:"pointmap",label:"Pointmap",role:"为每个像素预测对应的三维点。",check:"检查点是否脱离连续表面",issue:"候选含离群点",quality:"reject",color:"#228d5c"},{id:"depth",label:"Depth",role:"输出相机坐标下的距离结构。",check:"检查无效深度与遮挡空洞",issue:"深度连续",quality:"pass",color:"#27446e"},{id:"normal",label:"Normal",role:"描述表面朝向，辅助几何与材质判断。",check:"检查相邻表面朝向是否突翻",issue:"候选局部翻转",quality:"reject",color:"#5b7f68"},{id:"gaussian",label:"3DGS",role:"第二阶段把共享几何变成可渲染高斯属性。",check:"检查渲染中漂浮与重复高斯",issue:"渲染结构稳定",quality:"pass",color:"#d97706"}],Lf={rgb:"先把三张 RGB 观察编码为必需 token。",pose:"Pose token 接入：为每张图补充拍摄位置与朝向。",intrinsics:"K token 接入：补充焦距、主点与像素射线约束。",depth:"Depth token 接入：补充局部距离先验。",shared:"全部可用 token 进入同一个 Global-local Transformer，共享跨视图空间理解。",heads:"共享特征同时分流到五个专用输出头；它们不是五次独立重建。",done:"五类产物验收完成。点击任一输出，可复查它的职责与常见坏候选。"},Hf=()=>{const[t,h]=R.useState([]),[o,d]=R.useState(["idle"]),[p,u]=R.useState(0),[f,y]=R.useState(!1),[g,c]=R.useState("camera"),S=o[p]??"idle",P=A=>o.indexOf(A),k=A=>P(A)>=0&&p>=P(A),W=S.startsWith("inspect-")?S.slice(8):"",M=R.useMemo(()=>sl.filter(A=>k(`inspect-${A.id}`)).map(A=>A.id),[p,o]);R.useEffect(()=>{if(!f)return;if(p>=o.length-1){y(!1);return}const A=window.setTimeout(()=>u(ce=>ce+1),S.startsWith("inspect-")?1050:850);return()=>window.clearTimeout(A)},[p,o,f,S]),R.useEffect(()=>{W&&c(W)},[W]);const F=A=>{f||(h(ce=>ce.includes(A)?ce.filter(Ne=>Ne!==A):[...ce,A]),d(["idle"]),u(0),c("camera"))},$=()=>{const A=Ms.filter(ce=>t.includes(ce.id)).map(ce=>ce.id);d(["rgb",...A,"shared","heads",...sl.map(ce=>`inspect-${ce.id}`),"done"]),u(0),c("camera"),y(!0)},X=Ms.filter(A=>t.includes(A.id)),ae=S!=="idle",E=t.length===0?"仅 RGB 也是合法输入：模型必须自己估计相机与几何。":t.length===3?"全部先验已接入，对应 Table 11 可核对的另一端点。":"部分先验会约束歧义，但论文没有在 Table 11 为这个组合报告可插值数值。",C=sl.find(A=>A.id===g)??sl[0],ne=W?C.quality==="reject"?`正在验收 ${C.label}：${C.check}；标记“${C.issue}”后退回这个教学坏候选。`:`正在验收 ${C.label}：${C.check}；当前教学候选通过，不执行丢弃。`:Lf[S]??"先选择手头已有的先验，再播放一次完整重建。";return r.jsxs("div",{className:"architecture-rebuild",children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"WorldMirror 不是为相机、深度、点图和 3DGS 各跑一套模型，而是先建立一份共享的跨视图空间理解。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"勾选现有先验并播放流程，观察证据怎样逐项接入、共享骨干怎样复用计算、五个输出怎样依次接受质量检查。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"Any-Modal 表示 Pose、K、Depth 可有可无；共享骨干复用空间理解，多输出头保留不同预测格式与训练阶段。"})]})]}),r.jsxs("section",{className:"reconstruction-brief",children:[r.jsxs("header",{children:[r.jsx("span",{children:"固定委托"}),r.jsx("strong",{children:"把三张室内照片交付为可进入 WorldLens 的几何资产"})]}),r.jsxs("div",{className:"reconstruction-brief-views",children:[r.jsx("i",{children:"V1"}),r.jsx("i",{children:"V2"}),r.jsx("i",{children:"V3"}),r.jsx("b",{children:"多视图 RGB 永远必需"})]}),r.jsxs("div",{className:"reconstruction-prior-console",children:[r.jsx("span",{children:"把手头已有的证据接入输入"}),Ms.map(A=>r.jsxs("button",{type:"button",disabled:f,className:t.includes(A.id)?"selected":"","aria-pressed":t.includes(A.id),onClick:()=>F(A.id),children:[r.jsx("b",{children:A.short}),r.jsx("small",{children:A.label})]},A.id)),r.jsxs("button",{type:"button",className:"reconstruction-run",disabled:f,onClick:$,children:[r.jsx("span",{"aria-hidden":"true",children:f?"●":"▶"}),f?"流程播放中":ae?"重新播放":"执行重建"]})]}),r.jsx("p",{children:X.length===0?"当前不提供额外先验。训练时每种先验以 0.5 概率独立丢弃，因此这不是非法输入。":X.map(A=>A.effect).join(" ")})]}),r.jsxs("section",{className:`reconstruction-flowboard ${k("heads")?"heads-ready":""}`,"aria-live":"polite",children:[r.jsxs("header",{children:[r.jsxs("div",{children:[r.jsx("span",{children:"从左到右，再进入下一行"}),r.jsx("strong",{children:"Any-Modal 共享重建与输出巡检"})]}),r.jsx("p",{children:ne})]}),r.jsxs("div",{className:"reconstruction-token-lane",children:[r.jsxs("article",{className:k("rgb")?"accepted active":"",children:[r.jsx("span",{children:"01"}),r.jsx("b",{children:"RGB"}),r.jsx("small",{children:"三张必需观察"}),r.jsx("i",{children:k("rgb")?"已编码":"等待接入"})]}),Ms.map((A,ce)=>{const Ne=t.includes(A.id);return r.jsxs("article",{className:`${Ne?"selected":"skipped"} ${k(A.id)?"accepted active":""}`,children:[r.jsxs("span",{children:["0",ce+2]}),r.jsx("b",{children:A.short}),r.jsx("small",{children:Ne?A.label:`${A.label}缺省`}),r.jsx("i",{children:Ne&&k(A.id)?"已接入":Ne?"等待":"跳过"})]},A.id)}),r.jsx("span",{className:k("shared")?"flow active":"flow",children:"→"}),r.jsxs("article",{className:`shared-token ${k("shared")?"accepted active":""}`,children:[r.jsx("span",{children:"05"}),r.jsx("b",{children:"Shared Transformer"}),r.jsx("small",{children:"Global-local 跨视图理解"}),r.jsx("i",{children:k("shared")?"共享空间特征建立":"等待 token"})]})]}),r.jsxs("div",{className:`reconstruction-row-turn ${k("heads")?"active":""}`,children:[r.jsx("span",{children:"↓"}),r.jsx("strong",{children:"共享特征进入下一行，同时分流给五个专用输出头"})]}),r.jsxs("div",{className:"reconstruction-head-row",children:[r.jsxs("div",{className:"reconstruction-shared-core",children:[r.jsx("span",{children:"06 · 一次共享前向"}),r.jsx("strong",{children:"对应关系 + 几何上下文"}),r.jsx("i",{}),r.jsx("small",{children:"复用同一份空间理解"})]}),r.jsx("span",{className:"reconstruction-fan-arrow","aria-hidden":"true",children:"→"}),r.jsx("div",{className:"reconstruction-output-grid",children:sl.map(A=>{const ce=W===A.id,Ne=M.includes(A.id)&&!ce,He=A.quality==="reject"?"reject":"pass";return r.jsxs("button",{type:"button",disabled:!k("heads"),className:`${g===A.id&&k("heads")?"selected":""} ${He} ${ce?"checking":""} ${Ne?"checked":""}`,onClick:()=>c(A.id),style:{"--output-color":A.color},children:[r.jsxs("span",{className:`output-preview ${A.id}`,"aria-hidden":"true",children:[r.jsx("i",{}),r.jsx("i",{}),r.jsx("i",{}),r.jsx("b",{})]}),r.jsxs("span",{className:"output-card-title",children:[r.jsx("strong",{children:A.label}),r.jsx("b",{children:ce?A.quality==="reject"?"标记问题":"扫描通过":Ne?A.quality==="reject"?"已退回":"可交付":"待检"})]}),r.jsx("small",{children:A.check}),r.jsx("em",{children:A.issue})]},A.id)})})]})]}),r.jsxs("div",{className:"reconstruction-inspection-note",children:[r.jsx("span",{children:"教学验收示意"}),r.jsxs("strong",{children:[C.label,"：",C.role]}),r.jsxs("p",{children:[C.quality==="reject"?`当前用“${C.issue}”演示坏候选如何被标记并退回。`:`当前用“${C.issue}”演示正常候选通过检查并保留。`," 这只是解释每类产物应检查什么，不是声称论文新增了统一自动验收网络。"]})]}),r.jsx("div",{className:`feedback ${S==="done"&&t.length===3?"good":""}`,children:ae?`${E} 先验收已有产物，再进入后续深度对齐与 3DGS 资产优化。`:"先配置现有证据并执行重建。"}),r.jsxs("section",{className:"architecture-evidence-strip",children:[r.jsxs("header",{children:[r.jsx("span",{children:"Table 11 · 7-Scenes 高分辨率端点"}),r.jsx("strong",{children:"Acc. / Comp. 越低越好"})]}),r.jsxs("div",{className:"architecture-evidence-pair",children:[r.jsxs("div",{className:ae&&t.length===0?"active":"",children:[r.jsx("span",{children:"仅图像"}),r.jsx("strong",{children:"Acc. 0.037 · Comp. 0.040"}),r.jsx("small",{children:"WorldMirror 2.0，756×1036"})]}),r.jsx("i",{children:"→"}),r.jsxs("div",{className:ae&&t.length===3?"active":"",children:[r.jsx("span",{children:"图像 + 全部先验"}),r.jsx("strong",{children:"Acc. 0.012 · Comp. 0.016"}),r.jsx("small",{children:"Pose + K + Depth"})]})]}),r.jsx("p",{children:"论文没有在 Table 11 报告所有部分先验组合，不能对中间状态插值出数字。"})]}),r.jsxs("div",{className:"architecture-glossary-grid",children:[r.jsxs("details",{children:[r.jsx("summary",{children:"为什么共享骨干？"}),r.jsx("p",{children:"相机、深度与点图都依赖同一跨视图对应关系，共享特征可避免每个任务重复学习空间匹配。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"为什么还要多个头？"}),r.jsx("p",{children:"相机是全局参数，点图、深度、法线是像素级几何，3DGS 是可渲染属性，它们需要不同解码形式和监督。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"3DGS 为何第二阶段训练？"}),r.jsx("p",{children:"论文先联合训练几何头，再冻结几何参数单独训练 3DGS 头，以解耦几何学习与外观建模。"})]})]}),r.jsxs("div",{className:"evidence-media-stack",children:[r.jsx(Ar,{mediaType:"论文原图",src:"/images/figure-12-worldmirror.png",title:"论文 Figure 12：WorldMirror 2.0 架构",caption:"用于核对 Any-Modal 输入、共享骨干和多输出头的真实连接。",alt:"WorldMirror 2.0 架构原图"}),r.jsx(Ar,{mediaType:"官方 GIF",src:"/images/official-reconstruction.gif",title:"多图与视频重建演示",caption:"官方演示帮助理解最终任务流程，不替代论文指标。",alt:"官方多视图重建演示",sourceUrl:"https://github.com/Tencent-Hunyuan/HY-World-2.0",sourceLabel:"腾讯混元官方仓库素材 ↗"})]}),r.jsx(Ln,{tableId:"table-11"})]})},le={bg:"#f5f8f0",floor:"#dce8d2",line:"#d7deea",ink:"#21324a",muted:"#68778f",blue:"#27446e",green:"#228d5c",red:"#c43f52",orange:"#d97706",white:"#ffffff"};function Af({width:t=560,height:h=240,animate:o=!1,draw:d}){const p=R.useRef(null),u=R.useRef(d);return u.current=d,R.useEffect(()=>{const f=p.current;if(!f)return;let y;try{y=kn(f,t,h)}catch{return}let g=null;const c=W=>{u.current(y,W),f.classList.add("is-ready"),o&&(g=requestAnimationFrame(c))},S=()=>{g===null&&(g=requestAnimationFrame(c))},P=()=>{g!==null&&cancelAnimationFrame(g),g=null},k=bn(f,S,P);return()=>{P(),k()}},[t,h,o,d]),r.jsx("canvas",{ref:p,width:t,height:h})}function Vf(t,h,o){t.clearRect(0,0,h,o),t.fillStyle=le.bg,t.fillRect(0,0,h,o),t.fillStyle=le.floor,t.fillRect(0,o*.68,h,o*.32),t.strokeStyle="#b8c9a7",t.lineWidth=1;for(let d=24;d<h;d+=48)t.beginPath(),t.moveTo(d,o*.68),t.lineTo(d-22,o),t.stroke()}function Gn(t,h,o,d,p=le.ink,u=14,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function tu(t,h,o,d=le.blue,p=1){t.save(),t.globalAlpha=p,t.fillStyle=le.white,t.strokeStyle=d,t.lineWidth=2,t.fillRect(h-26,o-18,52,36),t.strokeRect(h-26,o-18,52,36),t.fillStyle=le.floor,t.fillRect(h-21,o+2,42,11),t.fillStyle=d,t.beginPath(),t.arc(h+12,o-7,5,0,Math.PI*2),t.fill(),t.restore()}function il(t,h,o=le.blue,d=4,p=[]){t.strokeStyle=o,t.lineWidth=d,t.setLineDash(p),t.beginPath(),h.forEach(([u,f],y)=>y?t.lineTo(u,f):t.moveTo(u,f)),t.stroke(),t.setLineDash([])}const ft=[{id:"sparse-generation",number:"01",claim:"文本或单图输入需要生成未见区域",correct:!0,evidence:"论文把稀疏输入路由到四阶段世界生成：全景、规划、扩展、合成。",boundary:"生成区域利用数据先验，不是对真实未见空间的测量。",locator:"Abstract；Introduction；Figure 2"},{id:"rich-reconstruction",number:"02",claim:"多视图或视频输入进入世界重建",correct:!0,evidence:"较丰富的视觉观测由 WorldMirror 2.0 恢复几何一致的三维结构。",boundary:"这条路径仍受输入覆盖、先验质量和评测协议约束。",locator:"Abstract；Introduction；Section 6"},{id:"reconstruction-foundation",number:"03",claim:"重建能力也支撑生成管线的最终合成",correct:!0,evidence:"论文明确写道，重建不是孤立模块，而是世界生成的基础组件；生成视图会送入 WorldMirror 2.0。",boundary:"“支撑生成”不表示生成与重建共享所有权重或完全相同的数据流。",locator:"Introduction；Figure 2；Section 2"},{id:"monolith",number:"04",claim:"所谓统一，表示所有任务由一个单体网络完成",correct:!1,evidence:"Figure 2 展示的是 HY-Pano、WorldNav、WorldStereo、WorldMirror 与 3DGS 组成的多阶段系统。",boundary:"论文的“统一”是任务和组件被组织进同一系统，不是单模型端到端包办一切。",locator:"Figure 2；Section 2"},{id:"realtime-generation",number:"05",claim:"WorldLens 可实时漫游，所以完整世界生成也是实时的",correct:!1,evidence:"WorldLens 是生成后资产的运行时渲染与交互平台；论文完整生成管线仍是离线流程。",boundary:"运行时交互速度不能替代端到端世界生成耗时。",locator:"Abstract；Introduction；Table 10；Figure 22"}],Yf=()=>{const[t,h]=R.useState("sparse-generation"),o=ft.find(g=>g.id===t)??ft[0],d=ft.findIndex(g=>g.id===o.id),p=o.id==="sparse-generation"||o.id==="reconstruction-foundation"||o.id==="monolith",u=o.id==="rich-reconstruction"||o.id==="reconstruction-foundation"||o.id==="monolith",f=o.id==="reconstruction-foundation"||o.id==="monolith"||o.id==="realtime-generation",y=()=>h(ft[(d+1)%ft.length].id);return r.jsxs("div",{className:"contract-lab",children:[r.jsxs("div",{className:"contract-head",children:[r.jsxs("div",{children:[r.jsx("span",{children:"系统边界透视台"}),r.jsx("strong",{children:"逐条浏览“统一生成与重建”真正包含的范围"})]}),r.jsxs("div",{children:[r.jsxs("b",{children:[o.number,"/05"]}),r.jsx("small",{children:"当前切片"})]}),r.jsx("button",{type:"button",onClick:y,children:"下一条边界"})]}),r.jsxs("div",{className:"contract-workbench",children:[r.jsx(Af,{height:310,draw:g=>{Vf(g,560,310),Gn(g,"稀疏条件",36,32,le.orange,12),Gn(g,"丰富观测",36,250,le.blue,12),tu(g,75,77,p?le.orange:le.muted,p?.95:.35),tu(g,75,225,u?le.blue:le.muted,u?.95:.35),Gn(g,"文本 / 单图",75,111,p?le.orange:le.muted,11,"center"),Gn(g,"多视图 / 视频",75,261,u?le.blue:le.muted,11,"center");const c=[175,265,355],S=["全景 + 规划","世界扩展","WorldMirror"];c.forEach((P,k)=>{const W=k<2?p:f||u;g.fillStyle=le.white,g.strokeStyle=W?k===2?le.green:le.blue:le.line,g.lineWidth=W?3:1,g.beginPath(),g.roundRect(P-38,k===2?126:60,76,58,5),g.fill(),g.stroke(),Gn(g,S[k],P,k===2?157:91,W?le.ink:le.muted,11,"center")}),p&&(il(g,[[106,77],[137,77]],le.orange,4),il(g,[[213,77],[227,77]],le.blue,4),il(g,[[303,77],[355,126]],f?le.green:le.blue,4,f?[]:[6,5])),u&&il(g,[[106,225],[317,175]],f?le.green:le.blue,4),g.fillStyle=le.white,g.strokeStyle=f?le.green:le.line,g.lineWidth=f?3:1,g.beginPath(),g.roundRect(434,126,92,58,5),g.fill(),g.stroke(),Gn(g,"3DGS / 几何",480,157,f?le.green:le.muted,11,"center"),f&&il(g,[[393,155],[434,155]],le.green,4),o.id==="monolith"&&(Gn(g,"多个专用组件被组织成统一系统",280,218,le.green,12,"center"),Gn(g,"≠ 一个万能网络",280,238,le.red,11,"center")),o.id==="realtime-generation"&&(Gn(g,"712 秒离线生成",480,62,le.red,11,"center"),Gn(g,"离线生成 → 实时漫游",480,92,le.green,11,"center")),g.fillStyle=le.white,g.strokeStyle=o.correct?le.green:le.red,g.lineWidth=3,g.beginPath(),g.roundRect(136,269,290,27,4),g.fill(),g.stroke(),Gn(g,o.correct?"论文明确支持这一系统关系":"这是需要纠正的常见误读",281,287,o.correct?le.green:le.red,11,"center")}}),r.jsxs("section",{className:`contract-evidence ${o.correct?"correct":"incorrect"}`,children:[r.jsxs("span",{children:[o.correct?"论文支持":"常见误读"," · 切片 ",o.number]}),r.jsx("strong",{children:o.claim}),r.jsx("p",{children:o.evidence}),r.jsx("small",{children:o.boundary}),r.jsx("em",{children:o.locator})]})]}),r.jsx("div",{className:"contract-claims",children:ft.map(g=>r.jsxs("button",{type:"button",className:`contract-reading-card ${g.correct?"supported":"misread"} ${t===g.id?"active":""}`,"aria-pressed":t===g.id,onClick:()=>h(g.id),children:[r.jsxs("div",{className:"contract-claim-copy",children:[r.jsx("i",{children:g.number}),r.jsx("strong",{children:g.claim}),r.jsx("small",{children:g.correct?"论文明确支持":"点击查看为何需要纠正"})]}),r.jsx("span",{className:"contract-reading-action",children:"展开证据"})]},g.id))}),r.jsx("div",{className:"feedback good",children:"这不是答题环节。依次浏览五个切片，可以看到三条论文明确支持的系统关系，以及“单体万能网络”“完整生成实时化”两种常见误读。"}),o.id==="realtime-generation"?r.jsx(Ln,{tableId:"table-10"}):null,r.jsxs("div",{className:"contract-glossary-grid",children:[r.jsxs("details",{children:[r.jsx("summary",{children:"统一系统 ≠ 单一网络"}),r.jsx("p",{children:"HY-World 2.0 由 HY-Pano 2.0、WorldNav、WorldStereo 2.0、WorldMirror 2.0、3DGS 优化和 WorldLens 等组件构成。统一发生在任务分流、数据衔接和输出资产层面。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"重建为何是生成的基础组件？"}),r.jsx("p",{children:"生成管线先补出多视图观察，再由 WorldMirror 2.0 恢复三维结构，随后优化为 3DGS。没有这一步，生成结果仍只是图像序列而非持久三维资产。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"离线生成与实时漫游如何共存？"}),r.jsx("p",{children:"世界资产可以在 WorldLens 中实时渲染、碰撞和角色漫游，但资产生成本身仍是离线、多阶段过程。两者位于生命周期的不同阶段。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"“第一”结论的范围是什么？"}),r.jsx("p",{children:"论文自称首个开源、系统化统一生成与重建的多模态世界模型。教程保留“开源、系统化、离线三维范式”这些限定，不扩写成所有世界模型中的绝对首创。"})]})]})]})},Le={bg:"#f5f8f0",line:"#d7deea",ink:"#21324a",muted:"#68778f",blue:"#27446e",green:"#228d5c",red:"#c43f52",orange:"#d97706",purple:"#7c3aed"},kr={baseline:{code:"B",title:"6M 基线",count:6,psnr:25.176,ssim:.751,lpips:.209,detail:100,floaters:2,lesson:"细节完整，但每处都保留大量高斯，资产最重。",why:"先建立不压缩的画质上限。",color:Le.blue},voxel:{code:"V",title:"仅体素降采样",count:1,psnr:24.504,ssim:.72,lpips:.276,detail:48,floaters:0,lesson:"统一删点让数量骤降，但砖缝、窗框等高频细节一起消失。",why:"说明只追求少点会明显伤害画质。",color:Le.red},densify:{code:"D",title:"+ 自适应增密",count:5.254,psnr:25.158,ssim:.75,lpips:.21,detail:96,floaters:10,lesson:"高梯度区域重新增密，细节几乎恢复；天空缺少可靠深度，产生漂浮高斯。",why:"说明增密能补细节，也会把错误区域一起放大。",color:Le.orange},mask:{code:"M",title:"+ MaskGaussian",count:1.383,psnr:25.017,ssim:.747,lpips:.216,detail:91,floaters:5,lesson:"学习存在掩码并永久剪除低激活高斯，数量显著下降，但天空增密源头仍在。",why:"说明概率稀疏化负责删冗余。",color:Le.purple},final:{code:"F",title:"完整配置",count:1.381,psnr:25.023,ssim:.747,lpips:.215,detail:92,floaters:1,lesson:"只在非天空区域增密，再用 MaskGaussian 稀疏化：细节保留，天空漂浮物受控。",why:"把“在哪里补点”和“哪些点留下”同时设计。",color:Le.green}};function pt(t,h,o,d,p=Le.ink,u=12,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function lu(t,h,o,d,p,u,f,y){const g=Math.max(2,Math.round(u/13*f)),c=Math.max(2,Math.round(u/19*f));t.strokeStyle=y,t.lineWidth=1,t.globalAlpha=.25+.62*u/100;for(let S=1;S<c;S+=1){const P=o+p*S/c;t.beginPath(),t.moveTo(h,P),t.lineTo(h+d,P),t.stroke()}for(let S=1;S<g;S+=1){const P=h+d*S/g;t.beginPath(),t.moveTo(P,o),t.lineTo(P,o+p),t.stroke()}t.globalAlpha=1}function $f({step:t}){const h=R.useRef(null);return R.useEffect(()=>{const o=h.current;if(!o)return;let d;try{d=kn(o,680,390)}catch{return}const p=kr[t];let u=0;const f=performance.now(),y=(S=1)=>{d.clearRect(0,0,680,390),d.fillStyle=Le.bg,d.fillRect(0,0,680,390),d.fillStyle="#dceaf4",d.fillRect(18,42,430,160),d.fillStyle="#a9bc9d",d.beginPath(),d.moveTo(18,202),d.lineTo(448,202),d.lineTo(410,354),d.lineTo(46,354),d.closePath(),d.fill(),d.strokeStyle="#8da388",d.lineWidth=1;for(let k=0;k<6;k+=1)d.beginPath(),d.moveTo(48+k*72,354),d.lineTo(218,202),d.stroke();d.fillStyle="#cda66f",d.beginPath(),d.moveTo(126,126),d.lineTo(330,108),d.lineTo(330,326),d.lineTo(126,344),d.closePath(),d.fill(),d.fillStyle="#a78155",d.beginPath(),d.moveTo(330,108),d.lineTo(405,151),d.lineTo(405,315),d.lineTo(330,326),d.closePath(),d.fill(),d.fillStyle="#6f8fa1",d.fillRect(188,176,82,76),d.fillStyle="#94b5c5",d.fillRect(197,184,64,58),lu(d,132,132,190,202,p.detail,S,p.color);const P=Math.round(p.floaters*S);for(let k=0;k<P;k+=1){const W=54+k*67%354,M=67+k*29%108;d.fillStyle=k%2?Le.red:Le.orange,d.globalAlpha=.66,d.beginPath(),d.arc(W,M,4+k%3,0,Math.PI*2),d.fill(),d.globalAlpha=1}d.strokeStyle=p.color,d.lineWidth=2,d.setLineDash([5,4]),d.beginPath(),d.moveTo(238,235),d.lineTo(474,133),d.moveTo(340,80),d.lineTo(474,263),d.stroke(),d.setLineDash([]),d.fillStyle="#fff",d.strokeStyle=Le.line,d.lineWidth=1.5,d.fillRect(472,56,190,142),d.strokeRect(472,56,190,142),d.fillRect(472,216,190,142),d.strokeRect(472,216,190,142),pt(d,"墙面细节放大",486,78,Le.blue,11),d.fillStyle="#d7b27c",d.fillRect(486,90,160,88),lu(d,486,90,160,88,p.detail,S,p.color),pt(d,t==="voxel"?"砖缝与窗框一起变稀":p.detail>90?"高频结构基本保留":"局部纹理仍被压缩",486,190,t==="voxel"?Le.red:Le.green,9),pt(d,"天空区域放大",486,238,Le.blue,11),d.fillStyle="#dceaf4",d.fillRect(486,250,160,82);for(let k=0;k<P;k+=1){const W=496+k*31%138,M=262+k*19%56;d.fillStyle=k%2?Le.red:Le.orange,d.beginPath(),d.arc(W,M,3+k%2,0,Math.PI*2),d.fill()}pt(d,p.floaters>5?"错误增密被放大":p.floaters>2?"仍有少量漂浮候选":"天空基本干净",486,348,p.floaters>2?Le.red:Le.green,9),pt(d,t==="baseline"?"未压缩基线":t==="voxel"?"统一删点":t==="densify"?"全区域增密":t==="mask"?"学习掩码剪枝":"仅非天空增密 + 掩码剪枝",18,24,p.color,13),pt(d,"主场景",28,62,Le.muted,9),o.classList.add("is-ready")},g=S=>{const P=Math.min(1,(S-f)/620);y(1-Math.pow(1-P,3)),P<1&&(u=requestAnimationFrame(g))},c=bn(o,()=>y(1),()=>{});return u=requestAnimationFrame(g),()=>{cancelAnimationFrame(u),c()}},[t]),r.jsx("canvas",{ref:h,width:680,height:390})}const zf=()=>{const[t,h]=R.useState("baseline"),o=kr[t];return r.jsxs("div",{className:"composition-rebuild",children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"WorldMirror 输出的初始 3DGS 可达 6M，高质量但过重；直接删点又会破坏纹理，普通增密还会在天空产生漂浮物。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"按论文 Table 9 的五个配方逐步切换，观察墙面细节、天空漂浮物和高斯数量如何一起变化。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"最终方案不是单一压缩技巧，而是体素降采样、非天空增密与 MaskGaussian 的因果组合。"})]})]}),r.jsx("div",{className:"composition-step-tabs",role:"tablist","aria-label":"选择 3DGS 配方",children:Object.keys(kr).map((d,p)=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===d,className:t===d?"selected":"",onClick:()=>h(d),children:[r.jsx("b",{children:p+1}),r.jsx("span",{children:kr[d].title}),r.jsx("small",{children:kr[d].code})]},d))}),r.jsx("div",{className:"composition-process-strip","aria-label":"3DGS 五步配方因果链",children:Object.keys(kr).map((d,p)=>{const u=Object.keys(kr).indexOf(t);return r.jsxs(wr.Fragment,{children:[r.jsxs("article",{className:p===u?"active":p<u?"done":"",children:[r.jsx("span",{children:p+1}),r.jsx("strong",{children:kr[d].title}),r.jsx("small",{children:p===0?"画质上限":p===1?"先减体积":p===2?"找回细节":p===3?"删除冗余":"限制错误增密"})]}),p<4?r.jsx("i",{children:"→"}):null]},d)})}),r.jsx($f,{step:t}),r.jsxs("section",{className:"composition-causal-card",children:[r.jsxs("div",{children:[r.jsx("span",{children:"这一步为什么存在"}),r.jsx("strong",{children:o.why})]}),r.jsx("i",{children:"→"}),r.jsxs("div",{children:[r.jsx("span",{children:"画面上应该看到"}),r.jsx("strong",{children:o.lesson})]})]}),r.jsxs("div",{className:"composition-metric-ledger",children:[r.jsxs("div",{children:[r.jsx("span",{children:"高斯数量"}),r.jsxs("strong",{children:[o.count.toFixed(3),"M"]}),r.jsx("small",{children:"越低越轻"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"PSNR"}),r.jsx("strong",{children:o.psnr.toFixed(3)}),r.jsx("small",{children:"越高越好"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"SSIM"}),r.jsx("strong",{children:o.ssim.toFixed(3)}),r.jsx("small",{children:"越高越好"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"LPIPS"}),r.jsx("strong",{children:o.lpips.toFixed(3)}),r.jsx("small",{children:"越低越好"})]})]}),r.jsx("div",{className:`feedback ${t==="final"?"good":t==="voxel"?"bad":""}`,children:t==="final"?"相对 6M 基线，高斯减少约 77%，PSNR 下降 0.153 dB，LPIPS 增加 0.006；这是有代价的紧凑表示，不是无损压缩。":o.lesson}),r.jsxs("div",{className:"composition-glossary-grid",children:[r.jsxs("details",{children:[r.jsx("summary",{children:"MaskGaussian 怎么删点？"}),r.jsx("p",{children:"它用 Gumbel-Softmax 学习每个高斯的存在掩码，并以稀疏损失鼓励低激活高斯被永久剪枝。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"为什么天空不适合普通增密？"}),r.jsx("p",{children:"天空缺少可靠深度监督，位置梯度可能驱动高斯在空中克隆和分裂，形成漂浮伪影。"})]})]}),r.jsx(Ln,{tableId:"table-9"}),r.jsx(Ar,{mediaType:"官方 GIF",src:"/images/official-mesh.gif",title:"轻量 Mesh 漫游与交付效果",caption:"官方演示用于理解资产压缩最终服务于加载与漫游，不对应 Table 9 的独立指标。",alt:"官方轻量 Mesh 漫游",sourceUrl:"https://github.com/Tencent-Hunyuan/HY-World-2.0",sourceLabel:"腾讯混元官方仓库素材 ↗"})]})},L={bg:"#f5f8f0",line:"#d7deea",ink:"#21324a",muted:"#68778f",blue:"#27446e",green:"#228d5c",orange:"#d97706",purple:"#7c3aed",red:"#c43f52",white:"#ffffff",sky:"#dceaf6",dark:"#17243a"},Of="https://3d-models.hunyuan.tencent.com/world/",br=[{id:"pano",name:"HY-Pano 2.0",short:"全景初始化",title:"把透视线索展开为首尾相接的 360° 世界种子",input:"文本提示或单张参考图",action:"在统一潜空间学习透视图到 ERP 的对应，并用循环填充与像素融合处理左右边界。",result:"得到带全局上下文的连续全景，后续规划器能够从中心向四周判断盲区。",why:"普通透视图只有有限视场；全景先补齐方向上下文，才能规划环绕、远端或俯视路线。",evidence:"论文 Section 3.1-3.2、Figure 3；全景质量按表 4 的 I2P / T2P 子协议阅读。",media:{src:"/images/official-stage-pano.webp",alt:"HY-Pano 2.0 官方架构图，展示隐式映射、循环填充和像素融合",title:"官方图：全景生成与双层接缝修复",caption:"图中同时展示真实全景案例、潜空间 Circle Padding 与像素空间 Pixel Blending，对应动画里的“展开 + 闭环”两件事。"}},{id:"nav",name:"WorldNav",short:"场景感知规划",title:"在可行走空间中寻找遮挡背面与覆盖盲区",input:"全景点云、语义掩码、NavMesh 与碰撞信息",action:"根据场景结构组合常规、环绕、重建感知、漫游和航拍轨迹，把相机预算投向互补观察。",result:"相机沿可行路径依次照亮盲区，而不是重复经过已经充分观察的区域。",why:"轨迹决定扩散模型会生成哪些新视角；错误路线会造成重复观察、穿墙或遗漏远端结构。",evidence:"论文 Section 3.3、Figure 4-5 与 Table 1；五类轨迹是互补启发式，不是学习得到的全局最优解。",media:{src:"/images/official-stage-nav.webp",alt:"WorldNav 官方图，展示五类轨迹和完整轨迹在真实三维场景中的分布",title:"官方图：五类互补相机轨迹",caption:"真实三维场景上叠加了常规、环绕、重建感知、漫游和航拍轨迹；动画将它们抽象为 NavMesh、盲区和一条可观察路线。"}},{id:"stereo",name:"WorldStereo 2.0",short:"关键帧世界扩展",title:"用四步潜空间生成与跨轨迹记忆补出清晰关键帧",input:"参考视角、目标相机、全景几何与历史关键帧",action:"Keyframe-VAE 去掉时间压缩，DMD 将 DiT 蒸馏为四步；GGM 与 SSM++ 提供全局骨架和相关局部视角。",result:"噪声目标逐步变清晰，并与其它路线上的参考视角保持几何和纹理一致。",why:"连续视频帧容易重复和模糊；关键帧表示与选择性记忆更适合扩展长轨迹上的高质量观察。",evidence:"论文 Section 4、Figure 6-8；四步仅指蒸馏后的 WorldStereo 采样，不代表端到端世界生成实时。",media:{src:"/images/official-stage-stereo.webp",alt:"WorldStereo 2.0 官方架构图，展示记忆库、目标视角、全景点云和相机控制分支",title:"官方图：关键帧扩散、记忆库与相机控制",caption:"左侧是检索视角与记忆库，右侧从全景深度得到点云和轨迹，再以 Plucker Ray Embedding 控制目标相机。"}},{id:"mirror",name:"WorldMirror 2.0",short:"几何恢复与合成",title:"让多模态观察穿过共享骨干，同时预测完整几何输出",input:"生成关键帧，或真实多视图 / 视频及可选先验",action:"将图像、位姿、内参和深度编码为统一 token，经共享特征聚合后交给点图、相机、深度、法线和 3DGS 输出头。",result:"一次前馈恢复相机与几何，再形成可保存、可重渲染并交给 WorldLens 的显式三维资产。",why:"共享几何核心把生成观察和真实观察落到同一种持久世界表示，避免只得到无法编辑的像素视频。",evidence:"论文 Section 5-6、Figure 2 与 Figure 12；生成路径和重建路径共享的是该重建核心，不是前面全部组件。",media:{src:"/images/official-stage-mirror.webp",alt:"WorldMirror 2.0 官方图，展示多模态先验、共享几何预测和五类输出",title:"官方图：Any-Modal 输入与统一几何预测",caption:"图中多视图图像与可选先验合并为 token，经共享聚合器同时输出点图、相机、深度、法线、3D Gaussians 与新视角。"}}];function je(t,h,o,d,p=L.ink,u=12,f="left",y=700){t.fillStyle=p,t.font=`${y} ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function rr(t,h,o,d,p,u=10){const f=Math.max(0,d),y=Math.max(0,p),g=Math.max(0,Math.min(u,f/2,y/2));t.beginPath(),t.moveTo(h+g,o),t.arcTo(h+f,o,h+f,o+y,g),t.arcTo(h+f,o+y,h,o+y,g),t.arcTo(h,o+y,h,o,g),t.arcTo(h,o,h+f,o,g),t.closePath()}function Un(t,h,o,d,p,u=L.line,f=L.white,y=10){t.fillStyle=f,t.strokeStyle=u,t.lineWidth=2,rr(t,h,o,d,p,y),t.fill(),t.stroke()}function ul(t,h,o,d,p,u=L.orange,f=3){const y=Math.atan2(p-o,d-h);t.strokeStyle=u,t.fillStyle=u,t.lineWidth=f,t.lineCap="round",t.beginPath(),t.moveTo(h,o),t.lineTo(d,p),t.stroke(),t.beginPath(),t.moveTo(d,p),t.lineTo(d-10*Math.cos(y-.55),p-10*Math.sin(y-.55)),t.lineTo(d-10*Math.cos(y+.55),p-10*Math.sin(y+.55)),t.closePath(),t.fill()}function Jo(t,h,o,d,p,u=1){t.save(),t.translate(h,o),t.rotate(d),t.scale(u,u),t.fillStyle=p,rr(t,-13,-9,22,18,4),t.fill(),t.beginPath(),t.moveTo(8,-6),t.lineTo(18,-11),t.lineTo(18,11),t.lineTo(8,6),t.closePath(),t.fill(),t.fillStyle=L.white,t.beginPath(),t.arc(-3,0,4,0,Math.PI*2),t.fill(),t.restore()}function Qo(t,h,o,d,p,u=0,f=1){if(t.save(),rr(t,h,o,d,p,7),t.clip(),t.globalAlpha=.35+f*.65,t.fillStyle=u%2?"#d9e8ef":L.sky,t.fillRect(h,o,d,p*.52),t.fillStyle=u%3===0?"#b5c6a6":"#9eb99d",t.beginPath(),t.moveTo(h,o+p*.7),t.lineTo(h+d*.22,o+p*.42),t.lineTo(h+d*.44,o+p*.66),t.lineTo(h+d*.69,o+p*.36),t.lineTo(h+d,o+p*.62),t.lineTo(h+d,o+p),t.lineTo(h,o+p),t.closePath(),t.fill(),t.fillStyle=u%2?"#d7b583":"#e3c68f",t.fillRect(h+d*.4,o+p*.42,d*.2,p*.58),t.fillStyle="#6f8c6a",t.fillRect(h+d*.07,o+p*.62,d*.18,p*.38),t.fillRect(h+d*.75,o+p*.56,d*.17,p*.44),f<.8){t.fillStyle=`rgba(255,255,255,${(1-f)*.82})`;for(let y=0;y<5;y+=1)for(let g=0;g<8;g+=1)(y+g+u)%3===0&&t.fillRect(h+g*d/8,o+y*p/5,d/8+1,p/5+1)}t.restore()}function Uf(t,h){const o=qo(h);je(t,"透视输入",118,54,L.blue,11,"center"),Un(t,42,70,152,226,L.blue),Qo(t,54,82,128,156,0,1),t.strokeStyle=L.blue,t.lineWidth=2,t.beginPath(),t.moveTo(118,245),t.lineTo(118,276),t.stroke(),t.fillStyle=L.blue,t.beginPath(),t.arc(118,279,8,0,Math.PI*2),t.fill(),je(t,"单一视场",118,322,L.muted,10,"center");for(let g=0;g<8;g+=1){const c=g/7;t.strokeStyle=`rgba(217,119,6,${.12+o*.55})`,t.lineWidth=1.5,t.beginPath(),t.moveTo(194,112+c*126),t.bezierCurveTo(240,112+c*126,246,76+c*214,292,76+c*214),t.stroke()}ul(t,216,184,276,184,L.orange,3),je(t,"隐式映射",246,166,L.orange,10,"center");const d=292,p=70,u=420,f=226;Un(t,d,p,u,f,L.green),t.save(),rr(t,d+10,p+12,(u-20)*o,f-24,6),t.clip(),Qo(t,d+10,p+12,u-20,f-24,1,1);for(let g=1;g<8;g+=1)t.strokeStyle="rgba(39,68,110,.18)",t.lineWidth=1,t.beginPath(),t.moveTo(d+10+g*(u-20)/8,p+12),t.lineTo(d+10+g*(u-20)/8,p+f-12),t.stroke();t.restore(),je(t,"ERP 360° 全景",d+u/2,54,L.green,11,"center");const y=Qe((o-.55)/.45,0,1);t.strokeStyle=`rgba(196,63,82,${.35+(1-y)*.65})`,t.lineWidth=4,t.beginPath(),t.moveTo(d+11,p+18),t.lineTo(d+11,p+f-18),t.moveTo(d+u-11,p+18),t.lineTo(d+u-11,p+f-18),t.stroke(),t.strokeStyle=`rgba(34,141,92,${y})`,t.lineWidth=5,t.beginPath(),t.moveTo(d+11,p+18),t.lineTo(d+11,p+f-18),t.moveTo(d+u-11,p+18),t.lineTo(d+u-11,p+f-18),t.stroke(),t.strokeStyle=L.orange,t.lineWidth=3,t.beginPath(),t.arc(d+u/2,332,38,Math.PI*.1,Math.PI*1.9),t.stroke(),t.fillStyle=L.orange,t.beginPath(),t.moveTo(d+u/2-37,342),t.lineTo(d+u/2-48,334),t.lineTo(d+u/2-34,328),t.closePath(),t.fill(),je(t,o>.94?"左右边界已闭环":"循环填充 + 像素融合",d+u/2,374,o>.94?L.green:L.orange,11,"center")}function Bf(t){const h=[{x:118,y:292},{x:208,y:240},{x:316,y:294},{x:420,y:208},{x:534,y:254},{x:650,y:154}],o=Qe(t,0,.9999)*(h.length-1),d=Math.floor(o),p=o-d,u=h[d],f=h[d+1];return{x:u.x+(f.x-u.x)*p,y:u.y+(f.y-u.y)*p,angle:Math.atan2(f.y-u.y,f.x-u.x)}}function Su(t,h,o,d,p){const u=1-t;return{x:u**3*h.x+3*u**2*t*o.x+3*u*t**2*d.x+t**3*p.x,y:u**3*h.y+3*u**2*t*o.y+3*u*t**2*d.y+t**3*p.y}}function Kf(t,h,o,d,p){const u=Su(t,h,o,d,p),f=1-t,y=3*f**2*(o.x-h.x)+6*f*t*(d.x-o.x)+3*t**2*(p.x-d.x),g=3*f**2*(o.y-h.y)+6*f*t*(d.y-o.y)+3*t**2*(p.y-d.y);return{...u,angle:Math.atan2(g,y)}}function Qf(t,h){const o=yt(h);Un(t,38,42,684,306,L.line,"#eef3e8",14),je(t,"俯视场景 · NavMesh 与盲区",58,67,L.ink,12),[{x:78,y:92,w:126,h:88},{x:256,y:72,w:120,h:118},{x:470,y:86,w:110,h:90},{x:544,y:246,w:120,h:64}].forEach((f,y)=>{t.fillStyle=y%2?"#9eb48d":"#7f9a78",t.strokeStyle="#668160",t.lineWidth=2,rr(t,f.x,f.y,f.w,f.h,7),t.fill(),t.stroke()}),t.fillStyle="#d7c8a9",t.fillRect(92,111,42,32),t.fillRect(292,105,46,62),t.fillRect(504,108,38,44),t.strokeStyle="rgba(34,141,92,.28)",t.lineWidth=1,[[60,210,240,198],[60,210,118,292],[240,198,316,294],[240,198,420,208],[420,208,534,254],[420,208,650,154],[316,294,534,254],[534,254,690,330]].forEach(([f,y,g,c])=>{t.beginPath(),t.moveTo(f,y),t.lineTo(g,c),t.stroke()}),[{x:226,y:116,label:"遮挡背面"},{x:430,y:118,label:"远端"},{x:652,y:218,label:"未覆盖角落"}].forEach((f,y)=>{const g=o>(y+1)/3;t.strokeStyle=g?L.green:L.red,t.fillStyle=g?"rgba(34,141,92,.12)":"rgba(196,63,82,.1)",t.lineWidth=2,t.setLineDash([5,4]),t.beginPath(),t.arc(f.x,f.y,27,0,Math.PI*2),t.fill(),t.stroke(),t.setLineDash([]),je(t,g?"已覆盖":f.label,f.x,f.y+4,g?L.green:L.red,8,"center")}),[[{x:118,y:292},{x:260,y:170},{x:520,y:112}],[{x:118,y:292},{x:360,y:130},{x:650,y:154}]].forEach((f,y)=>{t.strokeStyle="rgba(196,63,82,"+(.18+.35*Qe(o*2-y*.45,0,1))+")",t.lineWidth=2,t.setLineDash([7,5]),t.beginPath(),f.forEach((g,c)=>c?t.lineTo(g.x,g.y):t.moveTo(g.x,g.y)),t.stroke(),t.setLineDash([])});const p=[{x:118,y:292},{x:208,y:240},{x:316,y:294},{x:420,y:208},{x:534,y:254},{x:650,y:154}];t.strokeStyle="#bdc6d2",t.lineWidth=7,t.lineCap="round",t.lineJoin="round",t.beginPath(),p.forEach((f,y)=>y?t.lineTo(f.x,f.y):t.moveTo(f.x,f.y)),t.stroke(),t.save(),t.beginPath(),p.forEach((f,y)=>y?t.lineTo(f.x,f.y):t.moveTo(f.x,f.y)),t.strokeStyle=L.orange,t.lineWidth=4,t.setLineDash([Math.max(1,760*o),760]),t.stroke(),t.restore();const u=Bf(o);t.fillStyle="rgba(39,68,110,.15)",t.beginPath(),t.moveTo(u.x,u.y),t.arc(u.x,u.y,84,u.angle-.5,u.angle+.5),t.closePath(),t.fill(),Jo(t,u.x,u.y,u.angle,L.blue,1.05),je(t,o<.38?"铺开候选":o<.68?"淘汰穿墙路线":"沿互补路线补盲区",380,369,o<.68?L.orange:L.green,10,"center"),je(t,"红虚线 = 碰撞淘汰",104,369,L.red,9),je(t,"相机预算 → 盲区",674,369,L.green,10,"right")}function Xf(t,h){const o=qo(h),d=Math.min(4,Math.max(1,Math.ceil(o*4)));je(t,"同一运动主体在四个目标视角中的位置变化",380,42,L.ink,12,"center"),Un(t,30,58,150,282,L.blue,"#eef3fb"),je(t,"双记忆条件",105,84,L.blue,11,"center"),t.strokeStyle=L.purple,t.lineWidth=3,t.beginPath(),t.moveTo(52,160),t.lineTo(105,112),t.lineTo(158,160),t.stroke(),je(t,"GGM 粗骨架",105,182,L.purple,9,"center"),Un(t,48,208,114,72,L.orange,L.white,6),t.fillStyle="#dce8d2",t.fillRect(57,218,96,52),t.fillStyle=L.orange,t.fillRect(112,235,18,26),je(t,"SSM++ 相关帧",105,300,L.orange,9,"center"),ul(t,188,196,224,196,L.blue,3),Un(t,228,58,502,282,L.purple,"#fbf8ff"),je(t,"四步去噪 + 四个目标相机",479,84,L.purple,11,"center");const p=[.18,.39,.63,.82],u=p.map((k,W)=>296+W*116);for(let k=0;k<4;k+=1){const W=246+k*116,M=Qe(o*4-k,0,1);Un(t,W,104,100,142,k<d?L.purple:L.line,L.white,7),t.fillStyle="#d9e8f2",t.fillRect(W+7,111,86,62),t.fillStyle="#9eb48d",t.fillRect(W+7,160,86,73),t.fillStyle="#d7b986",t.fillRect(W+42-k*4,139,22,94),t.fillStyle=L.orange;const F=W+12+p[k]*74;if(t.beginPath(),t.arc(F,196,8,0,Math.PI*2),t.fill(),t.fillStyle=L.white,t.fillRect(F-4,193,8,3),M<.9){t.fillStyle="rgba(255,255,255,"+.78*(1-M)+")";for(let $=0;$<5;$+=1)for(let X=0;X<4;X+=1)($+X+k)%2===0&&t.fillRect(W+7+X*22,111+$*25,23,26)}je(t,"目标帧 "+(k+1),W+50,252,k<d?L.purple:L.muted,9,"center"),je(t,"主体 x="+Math.round(p[k]*100)+"%",W+50,270,L.orange,8,"center"),k<3&&ul(t,W+102,176,W+112,176,L.orange,2)}const f={x:260,y:310},y={x:350,y:274},g={x:500,y:338},c={x:690,y:286},S=[.08,.36,.64,.91];t.strokeStyle=L.orange,t.lineWidth=3,t.beginPath(),t.moveTo(f.x,f.y),t.bezierCurveTo(y.x,y.y,g.x,g.y,c.x,c.y),t.stroke(),S.forEach((k,W)=>{const M=Su(k,f,y,g,c),F=o>=k-.035;t.strokeStyle=F?L.purple:"#aab4c3",t.lineWidth=1.5,t.setLineDash([4,4]),t.beginPath(),t.moveTo(M.x,M.y-5),t.lineTo(u[W],280),t.lineTo(u[W],276),t.stroke(),t.setLineDash([]),t.fillStyle=F?L.purple:L.white,t.strokeStyle=F?L.purple:"#8f9caf",t.lineWidth=2,t.beginPath(),t.arc(M.x,M.y,6,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle=F?L.purple:"#8f9caf",t.beginPath(),t.moveTo(u[W],274),t.lineTo(u[W]-4,281),t.lineTo(u[W]+4,281),t.closePath(),t.fill(),je(t,"K"+(W+1),M.x,M.y+18,F?L.purple:L.muted,8,"center")});const P=Kf(o,f,y,g,c);Jo(t,P.x,P.y,P.angle,L.blue,.72),je(t,o>.95?"四个曲线取景点分别生成目标关键帧":"相机位置与朝向都由曲线切线驱动",479,356,o>.95?L.green:L.orange,9,"center")}function Ns(t,h,o,d,p,u,f){const y=Math.atan2(p-o,d-h);t.save(),t.globalAlpha=f,t.fillStyle=`${u}22`,t.strokeStyle=u,t.lineWidth=1.5,t.beginPath(),t.moveTo(h,o),t.lineTo(h+Math.cos(y-.28)*74,o+Math.sin(y-.28)*74),t.lineTo(h+Math.cos(y+.28)*74,o+Math.sin(y+.28)*74),t.closePath(),t.fill(),t.stroke(),Jo(t,h,o,y,u,.7),t.restore()}function qf(t,h){const o=qo(h);Un(t,28,48,164,294,L.blue,"#eef3fb"),je(t,"多模态观察",110,73,L.blue,11,"center");for(let f=0;f<3;f+=1)Qo(t,44,88+f*75,92,58,f,1),t.fillStyle=f===0?L.purple:f===1?L.orange:L.green,rr(t,144,96+f*75,32,42,5),t.fill(),je(t,f===0?"Pose":f===1?"K":"D",160,121+f*75,L.white,8,"center");ul(t,198,196,232,196,L.blue,3),Un(t,236,48,228,294,L.purple,"#fbf8ff"),je(t,"共享特征聚合",350,74,L.purple,11,"center");for(let f=0;f<5;f+=1)for(let y=0;y<7;y+=1){const g=(f*7+y)/35,c=o>g;t.fillStyle=c?y%3===0?"#cab3f5":y%3===1?"#f2c58c":"#aad8bd":"#e9e5ef",rr(t,258+y*25,94+f*31,17,23,3),t.fill()}const d=91+o*160;t.strokeStyle=L.orange,t.lineWidth=3,t.beginPath(),t.moveTo(252,d),t.lineTo(448,d),t.stroke(),je(t,"Any-Modal tokens",350,275,L.muted,9,"center"),t.fillStyle=L.purple,rr(t,270,292,160,31,6),t.fill(),je(t,"WorldMirror 2.0 Backbone",350,312,L.white,9,"center"),ul(t,470,196,504,196,L.green,3),Un(t,508,48,224,294,L.green,"#edf8f1"),je(t,"统一几何预测",620,74,L.green,11,"center");const p=620,u=188;t.save(),t.globalAlpha=o,t.fillStyle="#d6c59f",t.strokeStyle=L.dark,t.lineWidth=2,t.beginPath(),t.moveTo(568,212),t.lineTo(620,178),t.lineTo(680,209),t.lineTo(624,242),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#b9c9ae",t.beginPath(),t.moveTo(568,212),t.lineTo(620,178),t.lineTo(620,116),t.lineTo(568,148),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#8fa88b",t.beginPath(),t.moveTo(620,178),t.lineTo(680,209),t.lineTo(680,148),t.lineTo(620,116),t.closePath(),t.fill(),t.stroke(),Ns(t,540,116,p,u,L.blue,o),Ns(t,704,118,p,u,L.orange,o),Ns(t,704,260,p,u,L.purple,o),Ns(t,540,267,p,u,L.green,o),t.restore(),["点图","相机","深度","法线","3DGS"].forEach((f,y)=>{const g=525+y*40,c=o>(y+.25)/5;t.fillStyle=c?L.green:"#dfe5dd",rr(t,g,298,35,24,4),t.fill(),je(t,f,g+17.5,314,c?L.white:L.muted,7,"center")}),je(t,o>.95?"五类输出同时在线":"输出头逐步解锁",620,367,o>.95?L.green:L.orange,10,"center")}const Jf=[Uf,Qf,Xf,qf];function Zf({stageIndex:t,animationKey:h,onAnimationChange:o}){const d=R.useRef(null),p=R.useRef(null),u=R.useRef(t),f=R.useRef(0);u.current=t;const y=g=>{const c=p.current;if(c){c.clearRect(0,0,760,390),c.fillStyle=L.bg,c.fillRect(0,0,760,390),c.strokeStyle="rgba(104,119,143,.08)",c.lineWidth=1;for(let S=20;S<760;S+=40)c.beginPath(),c.moveTo(S,0),c.lineTo(S,390),c.stroke();for(let S=20;S<390;S+=40)c.beginPath(),c.moveTo(0,S),c.lineTo(760,S),c.stroke();Jf[u.current](c,g)}};return R.useEffect(()=>{const g=d.current;if(!g)return;let c;try{c=kn(g,760,390)}catch{return}p.current=c;const S=()=>{y(f.current),g.classList.add("is-ready")},P=bn(g,S,()=>{});return S(),()=>{p.current=null,P()}},[]),R.useEffect(()=>{const g=d.current;if(!g||!p.current)return;if(f.current=0,window.matchMedia("(prefers-reduced-motion: reduce)").matches){f.current=1,y(1),o(!1);return}let c=0;const S=performance.now();o(!0);const P=k=>{const W=Qe((k-S)/1180,0,1);f.current=W,y(W),g.classList.add("is-ready"),W<1?c=requestAnimationFrame(P):o(!1)};return c=requestAnimationFrame(P),()=>cancelAnimationFrame(c)},[h,o]),r.jsx("canvas",{ref:d,width:760,height:390,"aria-label":`${br[t].name} 功能动画`})}const e0=()=>{const[t,h]=R.useState(0),[o,d]=R.useState(0),[p,u]=R.useState(!1),f=br[t],y=c=>{c===t&&p||(h(c),d(S=>S+1))},g=()=>y(t===br.length-1?0:t+1);return r.jsxs("div",{className:`creation-pipeline ${p?"is-animating":""}`,children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"四个子系统各自修复一个不同瓶颈，不能只记住系统名称。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"逐步点击四个阶段；每次清空画布，只演示该阶段新增的能力。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"生成路径先补观察，再规划、扩展关键帧，最后由共享 WorldMirror 恢复显式三维资产。"})]})]}),r.jsx("div",{className:"creation-stage-tabs",role:"tablist","aria-label":"选择四阶段造物管线步骤",children:br.map((c,S)=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===S,className:t===S?"selected":S<t?"complete":"",onClick:()=>y(S),children:[r.jsx("b",{children:S+1}),r.jsx("span",{children:c.name}),r.jsx("small",{children:c.short})]},c.id))}),r.jsxs("div",{className:"creation-stage-main",children:[r.jsxs("div",{className:"creation-canvas-shell",children:[r.jsx(Zf,{stageIndex:t,animationKey:o,onAnimationChange:u}),r.jsxs("div",{className:"creation-canvas-caption",children:[r.jsxs("span",{children:["独立场景 ",t+1," / 4"]}),r.jsx("strong",{children:f.short})]}),r.jsxs("div",{className:"creation-animation-state","aria-live":"polite",children:[r.jsx("i",{"aria-hidden":"true"}),r.jsx("span",{children:p?"功能动画演示中":"动画完成，可继续探索"})]})]}),r.jsxs("section",{className:"creation-stage-detail","aria-live":"polite",children:[r.jsxs("header",{children:[r.jsx("span",{children:f.name}),r.jsx("h5",{children:f.title})]}),r.jsxs("div",{className:"creation-stage-ledger",children:[r.jsxs("p",{children:[r.jsx("b",{children:"接收什么"}),f.input]}),r.jsxs("p",{children:[r.jsx("b",{children:"执行什么"}),f.action]}),r.jsxs("p",{children:[r.jsx("b",{children:"新增什么"}),f.result]}),r.jsxs("p",{children:[r.jsx("b",{children:"为什么需要"}),f.why]})]}),r.jsx("small",{children:f.evidence})]})]}),r.jsxs("details",{className:"creation-stage-evidence",children:[r.jsxs("summary",{children:[r.jsxs("div",{children:[r.jsx("strong",{children:f.media.title}),r.jsx("small",{children:"灰色提示：点击展开官方实景与架构讲解图；图片用于解释功能，不替代论文定量表格。"})]}),r.jsx("span",{children:"展开图片"})]}),r.jsxs("figure",{children:[r.jsx("img",{src:f.media.src,alt:f.media.alt,loading:"lazy"}),r.jsxs("figcaption",{children:[r.jsx("p",{children:f.media.caption}),r.jsx("a",{href:Of,target:"_blank",rel:"noreferrer",children:"腾讯混元 HY-World 2.0 官方项目页 ↗"})]})]})]}),r.jsx("div",{className:"creation-progress-ledger","aria-label":"四阶段浏览进度",children:br.map((c,S)=>r.jsxs("div",{className:S<t?"complete":S===t?"current":"future",children:[r.jsx("span",{children:S<t?"已浏览":S===t?"当前动画":"等待"}),r.jsx("strong",{children:c.short})]},c.id))}),r.jsxs("div",{className:"creation-controls",children:[r.jsx("button",{type:"button",className:"ghost","aria-label":"返回上一个造物阶段",title:"返回上一个造物阶段",disabled:t===0,onClick:()=>y(t-1),children:"←"}),r.jsx("p",{children:t===br.length-1?"生成路径的四项功能已经分别演示；多视图或视频重建会跳过前三项，直接使用共享的 WorldMirror 2.0。":"下一步会清空画布，换成对应子系统自己的功能场景，不再把所有机制挤进同一张图。"}),r.jsx("button",{type:"button",onClick:g,children:t===br.length-1?"从头再看 ↺":`下一步：${br[t+1].name} →`})]})]})},on={bg:"#f5f8f0",line:"#d7deea",ink:"#21324a",muted:"#68778f",blue:"#27446e",green:"#228d5c",orange:"#d97706",purple:"#7c3aed"},Ps=[{id:"low",label:"较低噪声",sigma:.18,note:"曲线较尖，局部偏移更容易被看见。"},{id:"mid",label:"中等噪声",sigma:.27,note:"同时保留结构差异与较宽的探索范围。"},{id:"high",label:"较高噪声",sigma:.38,note:"曲线更平，分数方向仍指向各自分布中心。"}];function n0({draw:t,animationKey:h,duration:o,onAnimationChange:d}){const p=R.useRef(null),u=R.useRef(null),f=R.useRef(t);return f.current=t,R.useEffect(()=>{const y=p.current;if(!y)return;let g;try{g=kn(y,620,330)}catch{return}u.current=g;const c=()=>{f.current(g,1),y.classList.add("is-ready")},S=bn(y,c,()=>{});return c(),()=>{u.current=null,S()}},[]),R.useEffect(()=>{const y=u.current,g=p.current;if(!y||!g)return;if(h===0){f.current(y,1),d(!1);return}if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){f.current(y,1),d(!1);return}let c=0;const S=performance.now();d(!0);const P=k=>{const W=Math.min(1,(k-S)/o),M=1-Math.pow(1-W,3);f.current(y,M),g.classList.add("is-ready"),W<1?c=requestAnimationFrame(P):d(!1)};return c=requestAnimationFrame(P),()=>cancelAnimationFrame(c)},[h,o,d]),r.jsx("canvas",{ref:p,width:620,height:330})}function gt(t,h,o,d,p=on.ink,u=12,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function su(t,h,o,d,p,u){const f=Math.sign(o-h)||1;t.strokeStyle=p,t.fillStyle=p,t.lineWidth=4,t.beginPath(),t.moveTo(h,d),t.lineTo(o,d),t.stroke(),t.beginPath(),t.moveTo(o,d),t.lineTo(o-f*10,d-6),t.lineTo(o-f*10,d+6),t.closePath(),t.fill(),gt(t,u,(h+o)/2,d-10,p,10,"center")}const r0=()=>{const[t,h]=R.useState(1),[o,d]=R.useState(.78),[p,u]=R.useState(0),[f,y]=R.useState(!1),g=R.useRef({sigma:Ps[1].sigma,gap:.78}),[c,S]=R.useState({id:0,from:g.current,to:g.current,kind:"noise"}),P=Ps[t],k=o<.09,W=-.34,M=o/(P.sigma*P.sigma),F=(C,ne)=>{S(A=>({id:A.id+1,from:g.current,to:C,kind:ne}))},$=C=>{const ne=Ps[C];h(C),F({sigma:ne.sigma,gap:o},"noise")},X=()=>{if(k)return;const C=Math.max(.055,o*.58);F({sigma:P.sigma,gap:C},"update"),d(C),u(ne=>ne+1)},ae=()=>{F({sigma:P.sigma,gap:.78},"reset"),d(.78),u(0)},E=c.kind==="update"?720:c.kind==="reset"?480:560;return r.jsxs("div",{className:`dmd-lab ${f?"is-transitioning":""}`,children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"成熟扩散教师需要多步去噪，沿多条轨迹生成关键帧时成本会被重复放大。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"先选噪声层级，再执行 DMD 更新，观察少步学生如何沿真实 score 与伪 score 的差靠近教师分布。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"蒸馏压缩的是 WorldStereo 关键帧生成器；四步不等于完整世界系统只需四步或实时完成。"})]})]}),r.jsxs("section",{className:"dmd-primer",children:[r.jsxs("header",{children:[r.jsx("span",{children:"先回答：为什么要蒸馏？"}),r.jsx("strong",{children:"把成熟教师的多步生成能力压缩给四步学生"})]}),r.jsxs("div",{children:[r.jsxs("article",{children:[r.jsx("b",{children:"1"}),r.jsxs("span",{children:[r.jsx("strong",{children:"教师先学会"}),r.jsx("small",{children:"领域适配和记忆中训先形成可控、跨轨迹一致的目标分布。"})]})]}),r.jsx("i",{children:"→"}),r.jsxs("article",{children:[r.jsx("b",{children:"2"}),r.jsxs("span",{children:[r.jsx("strong",{children:"学生少步采样"}),r.jsx("small",{children:"学生用更少扩散步生成带偏差的关键帧样本。"})]})]}),r.jsx("i",{children:"→"}),r.jsxs("article",{children:[r.jsx("b",{children:"3"}),r.jsxs("span",{children:[r.jsx("strong",{children:"分数差纠偏"}),r.jsx("small",{children:"s_real - s_fake 把学生分布推向教师，而不是逐像素复制某一帧。"})]})]})]}),r.jsx("p",{children:"因此 DMD 必须放在训练课程最后：教师能力尚未成熟时，学生没有稳定目标可继承。"})]}),r.jsx(n0,{animationKey:c.id,duration:E,onAnimationChange:y,draw:(C,ne)=>{C.clearRect(0,0,620,330),C.fillStyle=on.bg,C.fillRect(0,0,620,330);const A=60,ce=575,Ne=52,He=230,nn=Y=>A+(Y+1.1)/2.2*(ce-A),Bn=(Y,b,I)=>Math.exp(-Math.pow(I-Y,2)/(2*b*b)),$e=c.from.sigma+(c.to.sigma-c.from.sigma)*ne,ze=c.from.gap+(c.to.gap-c.from.gap)*ne,rn=W+ze;g.current={sigma:$e,gap:ze},C.canvas.dataset.visualSigma=$e.toFixed(4),C.canvas.dataset.visualGap=ze.toFixed(4),C.strokeStyle=on.line,C.lineWidth=1,C.beginPath(),C.moveTo(A,He),C.lineTo(ce,He),C.stroke(),[-1,-.5,0,.5,1].forEach(Y=>{const b=nn(Y);C.beginPath(),C.moveTo(b,Ne),C.lineTo(b,He),C.stroke(),gt(C,Y.toFixed(1),b,He+20,on.muted,9,"center")});const mn=(Y,b,I=!1)=>{C.strokeStyle=b,C.lineWidth=4,C.setLineDash(I?[7,6]:[]),C.beginPath();for(let te=0;te<=160;te+=1){const se=-1.1+te/160*2.2,ue=nn(se),he=He-Bn(Y,$e,se)*145;te===0?C.moveTo(ue,he):C.lineTo(ue,he)}C.stroke(),C.setLineDash([])};mn(W,on.green),mn(rn,on.purple,!0),gt(C,"教师真实分布 · 实线",A,34,on.green,11),gt(C,"学生伪分布 · 虚线",ce,34,on.purple,11,"right");const Xe=Math.min(.96,rn+$e*.65),ge=nn(Xe);C.strokeStyle=on.orange,C.lineWidth=2,C.setLineDash([4,4]),C.beginPath(),C.moveTo(ge,48),C.lineTo(ge,He),C.stroke(),C.setLineDash([]),C.fillStyle=on.orange,C.beginPath(),C.arc(ge,He,7,0,Math.PI*2),C.fill(),gt(C,"带噪样本 xₜ",ge,258,on.orange,10,"center");const V=nn(W+$e*.2),Z=nn(rn+$e*.2);su(C,ge,V,288,on.green,"s_real"),su(C,ge,Z,316,on.purple,"s_fake"),gt(C,k?"分数方向已接近":"分数差推动学生靠近教师",600,324,k?on.green:on.blue,9,"right")}}),r.jsxs("div",{className:`dmd-motion-status ${c.kind} ${f?"running":""}`,"aria-live":"polite",children:[r.jsx("span",{children:c.id===0?"等待一次可观察的状态变化":c.kind==="noise"?"噪声层级重塑":c.kind==="update"?"学生分布沿分数差靠拢":"恢复初始分布间距"}),r.jsx("i",{"aria-hidden":"true"}),r.jsx("small",{children:c.id===0?"切换噪声或执行更新后，这里显示过渡进度":f?`${E}ms 连续过渡中`:"过渡完成"})]},c.id),r.jsx("div",{className:"dmd-noise-tabs",role:"tablist","aria-label":"选择扩散噪声层级",children:Ps.map((C,ne)=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===ne,className:t===ne?"selected":"",onClick:()=>$(ne),children:[r.jsx("strong",{children:C.label}),r.jsx("small",{children:C.note})]},C.id))}),r.jsxs("div",{className:"dmd-score-ledger",children:[r.jsxs("div",{children:[r.jsx("span",{children:"教师分数"}),r.jsx("strong",{children:"s_real"}),r.jsx("small",{children:"指向论文数据分布的高密度区域"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"学生分数"}),r.jsx("strong",{children:"s_fake"}),r.jsx("small",{children:"指向当前学生分布的高密度区域"})]}),r.jsxs("div",{className:k?"ready":"",children:[r.jsx("span",{children:"当前分数差"}),r.jsx("strong",{children:k?"很小":M>10?"较大":"正在缩小"}),r.jsx("small",{children:"这里只显示定性等级，不冒充论文训练曲线"})]})]}),r.jsxs("div",{className:"dmd-update-control",children:[r.jsxs("div",{children:[r.jsx("span",{children:"DMD 教学更新"}),r.jsxs("strong",{children:[p," 次"]}),r.jsx("small",{children:"每次点击只演示“沿分数差缩小分布偏移”这一方向。"})]}),r.jsx("button",{type:"button",onClick:X,disabled:k,children:k?"分布已靠拢":"执行一次更新"}),r.jsx("button",{type:"button",className:"ghost","aria-label":"重置 DMD 教学实验",title:"重置 DMD 教学实验",onClick:ae,children:"↺"})]}),r.jsx("div",{className:`feedback ${k?"good":""}`,"aria-live":"polite",children:k?"学生分布已在示意图中靠近教师分布。真实 DMD 在高维潜空间中优化，教程不会把点击次数解释为论文训练步数。":`当前选择${P.label}。继续执行更新，观察 s_real - s_fake 如何缩小学生与教师之间的分布差距。`}),r.jsxs("section",{className:"dmd-boundary-grid",children:[r.jsxs("div",{children:[r.jsx("span",{children:"论文明确报告"}),r.jsx("strong",{children:"WorldStereo 2.0 被蒸馏为四步 DiT"}),r.jsx("p",{children:"四步描述的是关键帧生成器的扩散推理，不是 HY-Pano、轨迹规划、重建、对齐和 3DGS 的总步数。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"不能外推"}),r.jsx("strong",{children:"四步 ≠ 完整世界实时生成"}),r.jsx("p",{children:"论文 Table 10 的完整世界生成总计为 712 秒；WorldLens 的实时交互发生在资产生成之后。"})]})]}),r.jsxs("div",{className:"dmd-glossary-grid",children:[r.jsxs("details",{children:[r.jsx("summary",{children:"为什么要比较两个 score？"}),r.jsx("p",{children:"真实 score 描述教师分布在带噪样本附近的方向，伪 score 描述学生当前分布的方向。DMD 用二者差异更新学生，使少步生成结果逐渐贴近教师分布。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"J_θ 在公式里做什么？"}),r.jsx("p",{children:"J_θ 表示样本对学生参数的雅可比项。它把潜空间中的分数差传回学生参数；上方一维曲线只画方向，不尝试还原真实网络张量。"})]})]}),r.jsx(Ln,{tableId:"table-8"})]})},Ts={paper:{label:"论文报告",desc:"公式、表格、消融或正文直接支持"},official:{label:"官方展示",desc:"项目页、GitHub、产品页或官方 GIF"},thirdparty:{label:"第三方解读",desc:"帮助建立直觉，但不是论文证据"},unreported:{label:"未报告",desc:"现有资料不能支持该结论"}},ol=[{id:"metric",title:"协议内性能",level:"paper",claim:"HY-Pano 2.0 在表 4 的 I2P CLIP-I 上高于 CubeDiff 与 GenEx。",verdict:"可陈述，但只能限定在表 4 的 I2P 子协议。",source:"论文 Table 4",explanation:"0.844 高于 0.828 与 0.831；它衡量图像到全景的兼容指标，不是完整世界系统总排名。",conditions:["同一 I2P 子协议","CLIP-I 越高越好","不能外推到三维几何与运行时"],tableId:"table-4"},{id:"runtime",title:"局部效率",level:"paper",claim:"WorldMirror 2.0 在 H20 四卡、128 视图设置下报告 5.60 秒。",verdict:"可陈述，但不能改写为完整世界实时生成。",source:"论文 Table 14 与系统耗时汇总",explanation:"5.60 秒对应重建子步骤；论文完整生成链路仍约 712 秒，二者任务范围不同。",conditions:["H20 四卡","SP + BF16 + FSDP","128 视图、518×378"],tableId:"table-14"},{id:"marble",title:"Marble 比较",level:"unreported",claim:"HY-World 2.0 已在统一定量协议下超过 Marble。",verdict:"不能陈述。",source:"论文只提供定性案例比较",explanation:"可以讨论同输入案例的纹理、忠实度与几何观感，但没有可合并的统一定量表格。",conditions:["不虚构分数","不生成胜率","第三方体验只标个人判断"]},{id:"interaction",title:"运行时交互",level:"official",claim:"生成后的资产可接入 IBL、碰撞代理和角色漫游。",verdict:"官方资料支持能力存在，但没有统一帧率或物理准确率基准。",source:"官方项目页、GitHub 与演示 GIF",explanation:"WorldLens 处理生成完成后的资产运行时；这不代表世界生成本身实时，也不证明碰撞完全物理正确。",conditions:["资产已生成完成","GIF 是演示而非指标","运行时和生成阶段分开"]},{id:"zhihu",title:"工程直觉",level:"thirdparty",claim:"视频扩散负责补未观测区域，前馈 3DGS 负责把多视图拉回显式几何。",verdict:"可作为署名教学概括，关键机制仍需回到论文核对。",source:"两篇已核验知乎文章",explanation:"两篇文章都强调“先扩展观察、再恢复显式三维”的系统价值，但 Marble 观感、应用前景和工程评价不能升级为论文结论。",conditions:["术语回到论文","体验判断明确署名","数字不用第三方文章替代"]},{id:"license",title:"开源与许可",level:"official",claim:"仓库公开不等于可以按 MIT 许可证任意部署和再分发。",verdict:"应阅读 Tencent HY-WORLD 2.0 Community License。",source:"官方 GitHub 与 License.txt",explanation:"当前许可证包含地域、百万月活、分发通知与用途限制；教程只作风险提示，不构成法律意见。",conditions:["核对当前版本","部署前阅读全文","输出权利不等于模型再分发权"]}],t0=[{icon:"🧭",title:"系统价值",body:"最值得记住的不是某个孤立网络，而是稀疏输入生成、丰富输入重建、显式资产与运行时被接成一条可交付链路。"},{icon:"🧱",title:"技术抓手",body:"HY-Pano 建上下文，WorldNav 找盲区，WorldStereo 用双记忆扩展观察，WorldMirror 把结果拉回统一几何。"},{icon:"⏱️",title:"现实边界",body:"WorldMirror 子步骤可以很快，但完整世界生产仍是分钟级离线流程；生成完成后的实时漫游不能替代端到端耗时。"},{icon:"🔬",title:"审慎判断",body:"第三方文章普遍认可系统完整性与工程价值，但跨模型效果、闭源产品比较和长期稳定性仍需要兼容协议与更多实测。"}],l0=[{id:"realtime",claim:"“演示里角色能实时走动，所以 HY-World 2.0 能实时生成完整世界。”",correct:!1,answer:"不成立。角色漫游发生在资产生成后的 WorldLens 运行时；完整生成链路约 712 秒。"},{id:"hybrid",claim:"“生成负责补观察，重建负责恢复几何”可以作为理解全系统的主线。",correct:!0,answer:"可以，但要记得它是系统级教学概括，不表示所有组件共享同一网络或同一训练目标。"}],s0=[{title:"论文与官方总入口",hint:"核对方法、当前开放状态与真实演示",links:[["HY-World 2.0 论文","https://arxiv.org/abs/2604.14268","公式、架构、实验与局限的最终依据"],["腾讯混元项目主页","https://3d-models.hunyuan.tencent.com/world/","四阶段说明、案例与输出形态"],["官方 GitHub","https://github.com/Tencent-Hunyuan/HY-World-2.0","代码、模型、演示素材与开放进度"],["中文 README","https://github.com/Tencent-Hunyuan/HY-World-2.0/blob/main/README_zh.md","中文项目概览与快速入口"],["中文使用文档","https://github.com/Tencent-Hunyuan/HY-World-2.0/blob/main/DOCUMENTATION_zh.md","环境、推理、多 GPU 与 Gradio"]]},{title:"权重、体验与许可证",hint:"真正运行或部署前必须检查",links:[["Hugging Face 权重","https://huggingface.co/tencent/HY-World-2.0","官方模型卡与文件入口"],["ModelScope 权重","https://modelscope.cn/models/Tencent-Hunyuan/HY-World-2.0","国内模型镜像入口"],["腾讯在线体验","https://3d.hunyuan.tencent.com/sceneTo3D","当前需要登录，产品设置不等于论文协议"],["Community License","https://github.com/Tencent-Hunyuan/HY-World-2.0/blob/main/License.txt","地域、月活、分发与用途限制"]]},{title:"相关文章与中文讲解",hint:"建立工程直觉，不能替代论文证据",links:[["生成辅助重建的完整开源","https://zhuanlan.zhihu.com/p/2028273802144936616","四阶段管线、生成与前馈重建的互补关系"],["完整的 3D 物理世界生成与模拟系统","https://zhuanlan.zhihu.com/p/2028634721966367663","模块细节、应用方向与整体系统视角"],["HY-World 1.0 官方仓库","https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0","显式三维世界生成前代"],["HY-WorldPlay / 1.5","https://github.com/Tencent-Hunyuan/HY-WorldPlay","动作驱动在线视频世界路线"]]},{title:"相关论文与比较模型",hint:"用于理解世界模型和多视图重建谱系",links:[["World Models","https://arxiv.org/abs/1803.10122","经典潜在状态、动力学与控制器路线"],["Fast3R","https://arxiv.org/abs/2501.13928","多视图前馈三维重建"],["VGGT","https://arxiv.org/abs/2503.11651","视觉几何 Transformer"],["CUT3R","https://arxiv.org/abs/2501.12387","连续三维重建"],["π³","https://arxiv.org/abs/2507.13347","置换等变视觉几何模型"],["Genie 2","https://deepmind.google/discover/blog/genie-2-a-large-scale-foundation-world-model/","动作条件像素世界模型参照"],["Marble 体验页","https://marble.worldlabs.ai/","论文中的闭源定性参照，不能构造统一分数"]]}],i0=()=>{const[t,h]=R.useState("paper"),o=ol.filter(c=>c.level===t),[d,p]=R.useState(ol[0].id),[u,f]=R.useState({}),y=ol.find(c=>c.id===d&&c.level===t)??o[0],g=c=>{h(c);const S=ol.find(P=>P.level===c);S&&p(S.id)};return r.jsxs("div",{className:"evidence-dashboard",children:[r.jsxs("section",{className:"chapter-synthesis",children:[r.jsxs("header",{children:[r.jsx("span",{children:"贯穿全文后的最终地图"}),r.jsx("strong",{children:"四句话带走 HY-World 2.0"})]}),r.jsx("div",{children:t0.map(c=>r.jsxs("article",{children:[r.jsx("i",{children:c.icon}),r.jsx("strong",{children:c.title}),r.jsx("p",{children:c.body})]},c.title))})]}),r.jsx("div",{className:"evidence-level-tabs",role:"tablist","aria-label":"选择证据层级",children:Object.keys(Ts).map(c=>{const S=ol.filter(P=>P.level===c).length;return r.jsxs("button",{type:"button",role:"tab","aria-selected":t===c,className:t===c?"selected":"",onClick:()=>g(c),children:[r.jsx("strong",{children:Ts[c].label}),r.jsx("span",{children:Ts[c].desc}),r.jsx("b",{children:S})]},c)})}),r.jsxs("div",{className:"evidence-dashboard-body",children:[r.jsx("nav",{"aria-label":"当前证据层级的结论切片",children:o.map(c=>r.jsxs("button",{type:"button",className:y.id===c.id?"selected":"",onClick:()=>p(c.id),children:[r.jsx("span",{children:c.title}),r.jsx("strong",{children:c.claim})]},c.id))}),r.jsxs("section",{"aria-live":"polite",children:[r.jsxs("header",{children:[r.jsx("span",{children:Ts[y.level].label}),r.jsx("h5",{children:y.title}),r.jsx("b",{children:y.source})]}),r.jsx("blockquote",{children:y.claim}),r.jsxs("div",{className:"evidence-verdict",children:[r.jsx("strong",{children:"边界结论"}),r.jsx("p",{children:y.verdict})]}),r.jsx("p",{children:y.explanation}),r.jsx("div",{className:"evidence-condition-list",children:y.conditions.map(c=>r.jsx("span",{children:c},c))})]})]}),y.tableId?r.jsx(Ln,{tableId:y.tableId}):null,r.jsxs("section",{className:"boundary-quick-checks",children:[r.jsxs("header",{children:[r.jsx("span",{children:"两道边界快问 · 不计分"}),r.jsx("strong",{children:"只检查是否把不同生命周期或证据层级混在一起"})]}),r.jsx("div",{children:l0.map(c=>{const S=u[c.id];return r.jsxs("article",{children:[r.jsx("p",{children:c.claim}),r.jsxs("div",{children:[r.jsx("button",{type:"button",className:S===!0?"selected":"",onClick:()=>f(P=>({...P,[c.id]:!0})),children:"可以这样说"}),r.jsx("button",{type:"button",className:S===!1?"selected":"",onClick:()=>f(P=>({...P,[c.id]:!1})),children:"不能这样说"})]}),S!=null?r.jsxs("span",{className:S===c.correct?"good":"bad",children:[S===c.correct?"判断准确。":"还差一个限定。"," ",c.answer]}):null]},c.id)})})]}),r.jsxs("section",{className:"reference-library",children:[r.jsxs("header",{children:[r.jsx("span",{children:"继续阅读与复现"}),r.jsx("strong",{children:"所有外部资料按用途收进下拉框"}),r.jsx("small",{children:"灰色提示：点击任一栏展开链接；第三方文章用于理解，论文与官方资料用于核验。"})]}),r.jsx("div",{children:s0.map(c=>r.jsxs("details",{className:"reference-drawer",children:[r.jsxs("summary",{children:[r.jsxs("div",{children:[r.jsx("strong",{children:c.title}),r.jsx("small",{children:c.hint})]}),r.jsx("b",{children:"点击展开"})]}),r.jsx("ul",{children:c.links.map(([S,P,k])=>r.jsx("li",{children:r.jsxs("a",{href:P,target:"_blank",rel:"noreferrer",children:[r.jsx("strong",{children:S}),r.jsx("span",{children:k}),r.jsx("b",{children:"打开 ↗"})]})},P))})]},c.title))})]}),r.jsx("p",{className:"evidence-dashboard-hint",children:"灰色提示：末章不追求“答题通关”，而是让每个结论带着来源、协议、条件和仍未知的部分离开页面。"})]})},be={bg:"#f5f8f0",floor:"#dce8d2",ink:"#21324a",blue:"#27446e",green:"#228d5c",red:"#c43f52",orange:"#d97706",white:"#ffffff"};function o0({width:t=560,height:h=240,animate:o=!1,draw:d}){const p=R.useRef(null),u=R.useRef(d);return u.current=d,R.useEffect(()=>{const f=p.current;if(!f)return;let y;try{y=kn(f,t,h)}catch{return}let g=null;const c=W=>{u.current(y,W),f.classList.add("is-ready"),o&&(g=requestAnimationFrame(c))},S=()=>{g===null&&(g=requestAnimationFrame(c))},P=()=>{g!==null&&cancelAnimationFrame(g),g=null},k=bn(f,S,P);return()=>{P(),k()}},[t,h,o,d]),r.jsx("canvas",{ref:p,width:t,height:h})}function a0(t,h,o){t.clearRect(0,0,h,o),t.fillStyle=be.bg,t.fillRect(0,0,h,o),t.fillStyle=be.floor,t.fillRect(0,o*.68,h,o*.32),t.strokeStyle="#b8c9a7",t.lineWidth=1;for(let d=24;d<h;d+=48)t.beginPath(),t.moveTo(d,o*.68),t.lineTo(d-22,o),t.stroke()}function Lr(t,h,o,d,p=be.ink,u=14,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function d0(t,h,o=be.blue,d=4,p=[]){t.strokeStyle=o,t.lineWidth=d,t.setLineDash(p),t.beginPath(),h.forEach(([u,f],y)=>y?t.lineTo(u,f):t.moveTo(u,f)),t.stroke(),t.setLineDash([])}function Ho(t,h,o,d,p,u=1){t.save(),t.globalAlpha=u,t.fillStyle=be.white,t.strokeStyle=p,t.lineWidth=2,t.fillRect(h,o,62,42),t.strokeRect(h,o,62,42),t.fillStyle="#d9e8f2",t.fillRect(h+4,o+4,54,18),t.fillStyle="#a8bc9c",t.fillRect(h+4,o+22,54,16),t.fillStyle=be.orange,t.fillRect(h+25+d,o+14,13,24),t.fillStyle=be.ink,t.fillRect(h+9-d*.3,o+24,15,14),t.restore()}function iu(t,h,o,d,p=1,u=!1){const f=[[0,24,64,0],[64,0,126,25],[126,25,65,54],[65,54,0,24],[0,24,0,88],[65,54,65,116],[126,25,126,88],[0,88,65,116],[65,116,126,88],[65,54,65,116]],y=Math.ceil(f.length*Qe(p,0,1));t.save(),t.translate(h,o),t.strokeStyle=d,t.lineWidth=3,t.lineCap="round",f.forEach(([g,c,S,P],k)=>{k>=y||u&&(k===2||k===6||k===8)||(t.setLineDash(u&&k>5?[6,5]:[]),t.beginPath(),t.moveTo(g,c),t.lineTo(S,P),t.stroke())}),t.setLineDash([]),!u&&p>.75&&[[18,60],[43,72],[83,65],[104,47],[86,96],[35,94]].forEach(([g,c],S)=>{t.fillStyle=S%2?be.orange:be.green,t.globalAlpha=.55+S*.06,t.beginPath(),t.arc(g,c,4,0,Math.PI*2),t.fill()}),t.restore()}const c0=({moduleId:t})=>r.jsx(o0,{width:520,height:180,animate:!0,draw:(h,o)=>{a0(h,520,180);const d=o%4200/4200,p=yt(d<.72?d/.72:1);t==="old"?(Lr(h,"逐帧想象",34,25,be.red,13),Lr(h,"只恢复已观察区域",310,25,be.red,13),[0,1,2].forEach(u=>Ho(h,34+u*72,58+u*8,p*u*7,be.red,.95-u*.12)),h.strokeStyle=be.red,h.lineWidth=2,h.setLineDash([5,5]),h.beginPath(),h.moveTo(47,123),h.bezierCurveTo(104,145,174,105,235,137),h.stroke(),h.setLineDash([]),Lr(h,"主体与背景逐渐错位",132,158,be.red,10,"center"),iu(h,333,43,be.red,1,!0),h.fillStyle="rgba(196,63,82,.10)",h.fillRect(438,68,44,72),h.strokeStyle=be.red,h.setLineDash([6,5]),h.strokeRect(438,68,44,72),h.setLineDash([]),Lr(h,"未见区域留空",460,157,be.red,10,"center")):(Lr(h,"扩展观察",34,25,be.blue,13),Lr(h,"凝结为显式三维资产",306,25,be.green,13),Ho(h,44,69,0,be.orange,1),[[140,46],[178,78],[155,120],[91,128]].forEach(([f,y],g)=>{const c=Qe(p*5-g,0,1);Ho(h,f,y,(g-1.5)*2,be.blue,c),c>0&&(h.strokeStyle="rgba(39,68,110,.35)",h.lineWidth=1.5,h.beginPath(),h.moveTo(104,90),h.lineTo(f+31,y+21),h.stroke())}),h.fillStyle=be.green,h.beginPath(),h.arc(278,92,6+Math.sin(o/180)*2,0,Math.PI*2),h.fill(),d0(h,[[225,92],[278,92],[322,92]],be.green,4),iu(h,342,39,be.green,p,!1),Lr(h,p>.92?"可保存 · 可渲染 · 可交互":"多视图正在对齐",406,160,p>.92?be.green:be.blue,10,"center"))}}),cl=[{id:"coverage",subsystem:"HY-Pano + WorldNav",problem:"单张透视图既看不到背面，也不知道下一步应该把相机预算投向哪里。",mechanism:"先用 HY-Pano 2.0 建立 360 度世界种子，再由 WorldNav 结合点云、语义、NavMesh 与五类轨迹主动补盲区。",effect:"生成器获得全局上下文，后续关键帧不再只围绕初始视点重复采样。",evidence:"Figure 2、Section 3、Table 1；五类轨迹的数量与用途由论文报告。",boundary:"轨迹是场景感知的启发式组合，不是论文证明的全局最优规划。",locator:"Figure 2 · Table 1",media:"/images/official-stage-nav.webp"},{id:"consistency",subsystem:"WorldStereo 2.0",problem:"多条轨迹独立生成时，同一面墙可能在不同路径中改变位置、颜色或纹理。",mechanism:"Keyframe-VAE 保存跨视角细节，GGM 守住全局骨架，SSM++ 检索局部参考，再用相机条件约束目标视角。",effect:"全局结构与局部对应由两种记忆分工处理，回访同一区域时更稳定。",evidence:"记忆消融中，完整空间拼接配置达到 PSNR 21.63、SSIM 0.669、PSNRm 30.76。",boundary:"消融支持特定测试协议下的改进，不能推出任意长轨迹绝不漂移。",locator:"WorldStereo · Table 8"},{id:"scale",subsystem:"WorldMirror 2.0",problem:"整数位置编码在训练外分辨率上需要外推，大视图输入还会迅速推高显存和时间。",mechanism:"Normalized RoPE 将 patch 位置归一化到固定区间，Any-Modal 共享骨干联合多头输出，并用 SP、BF16、FSDP 扩展视图规模。",effect:"新分辨率更接近区间内插值；单次前向可同时恢复相机、点图、深度、法线与 3DGS 属性。",evidence:"Table 11 的 7-Scenes 高分辨率 Acc. 误差 0.079 -> 0.037；Table 14 报告多视图效率。",boundary:"5.60 秒只属于 H20 四卡、128 视图重建步骤，不代表 712 秒完整生成管线。",locator:"Figure 12 · Table 11/14",media:"/images/figure-12-worldmirror.png"},{id:"asset",subsystem:"3DGS + WorldLens",problem:"直接保留全部高斯会产生冗余与漂浮物；只得到静态资产也还不能支持碰撞、光照和角色漫游。",mechanism:"深度线性对齐后，以非天空增密和 MaskGaussian 做概率稀疏化；生成完成后由 WorldLens 接入 IBL、碰撞代理与角色控制。",effect:"同一世界可保存为紧凑显式资产，并在运行时被重新照明和交互探索。",evidence:"Table 9 中高斯数从 6.000M 降到 1.381M，PSNR 25.176 -> 25.023；官方仓库展示 Mesh 与角色交互。",boundary:"约 77% 的数量减少并非无损；官方 GIF 不是统一帧率或物理准确率基准。",locator:"Table 9 · WorldLens",media:"/images/official-interactive.gif"}],ou=cl.map(t=>({id:t.id,subsystem:t.subsystem,text:t.mechanism})),u0=()=>{const[t,h]=R.useState(cl[0].id),[o,d]=R.useState(cl[0].id),p=cl.find(c=>c.id===t),u=ou.find(c=>c.id===o),f=t===o,y=R.useMemo(()=>ou.filter(c=>c.id!==o),[o]),g=c=>{h(c),d(c)};return r.jsxs("div",{className:"innovation-workbench",children:[r.jsx("div",{className:"innovation-problem-switch",role:"tablist","aria-label":"选择论文要解决的旧问题",children:cl.map((c,S)=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===c.id,className:t===c.id?"selected":"",onClick:()=>g(c.id),children:[r.jsxs("span",{children:["问题 0",S+1]}),r.jsx("strong",{children:c.subsystem}),r.jsx("small",{children:c.problem})]},c.id))}),r.jsxs("section",{className:"innovation-workspace","aria-live":"polite",children:[r.jsxs("article",{className:"innovation-chain-node problem",children:[r.jsx("span",{children:"旧问题"}),r.jsx("p",{children:p.problem})]}),r.jsx("i",{"aria-hidden":"true",children:"->"}),r.jsxs("article",{className:`innovation-chain-node mechanism ${f?"matched":"mismatch"}`,children:[r.jsx("span",{children:"连接机制"}),r.jsx("strong",{children:u.subsystem}),r.jsx("p",{children:u.text}),r.jsxs("label",{children:["切换一条机制",r.jsxs("select",{value:o,onChange:c=>d(c.target.value),children:[r.jsx("option",{value:o,children:u.subsystem}),y.map(c=>r.jsx("option",{value:c.id,children:c.subsystem},c.id))]})]})]}),r.jsx("i",{"aria-hidden":"true",children:"->"}),r.jsxs("article",{className:`innovation-chain-node effect ${f?"revealed":""}`,children:[r.jsx("span",{children:"结果与证据"}),f?r.jsxs(r.Fragment,{children:[r.jsx("p",{children:p.effect}),r.jsx("b",{children:p.locator})]}):r.jsx("p",{children:"这条机制属于另一处瓶颈，不能直接支持当前问题。切换回与问题对应的子系统，证据链才会闭合。"})]})]}),r.jsxs("div",{className:`innovation-chain-status ${f?"good":"bad"}`,children:[r.jsx("strong",{children:f?"证据链已闭合":"机制与问题错位"}),r.jsx("span",{children:f?p.evidence:"论文创新不是可互换的功能清单：规划、记忆、重建与运行时分别处理不同瓶颈。"})]}),f?r.jsxs("div",{className:"innovation-proof-grid",children:[r.jsxs("article",{children:[r.jsx("span",{children:"论文支持到哪里"}),r.jsx("p",{children:p.evidence})]}),r.jsxs("article",{children:[r.jsx("span",{children:"不能外推到哪里"}),r.jsx("p",{children:p.boundary})]}),p.media?r.jsxs("figure",{children:[r.jsx("img",{src:p.media,alt:`${p.subsystem} 相关论文或官方素材`}),r.jsx("figcaption",{children:"补充视觉材料；图片或 GIF 只帮助理解对应模块，不替代论文实验。"})]}):null]}):null,r.jsx("p",{className:"innovation-hint",children:"灰色提示：先选旧问题，再尝试切换连接机制。该模块不计分，只用错位反馈说明每项创新究竟解决哪一类瓶颈。"})]})},_e={bg:"#f5f8f0",floor:"#dce8d2",line:"#d7deea",ink:"#21324a",muted:"#68778f",blue:"#27446e",green:"#228d5c",orange:"#d97706",white:"#ffffff"};function h0({width:t=560,height:h=240,animate:o=!1,draw:d}){const p=R.useRef(null),u=R.useRef(d);return u.current=d,R.useEffect(()=>{const f=p.current;if(!f)return;let y;try{y=kn(f,t,h)}catch{return}let g=null;const c=W=>{u.current(y,W),f.classList.add("is-ready"),o&&(g=requestAnimationFrame(c))},S=()=>{g===null&&(g=requestAnimationFrame(c))},P=()=>{g!==null&&cancelAnimationFrame(g),g=null},k=bn(f,S,P);return()=>{P(),k()}},[t,h,o,d]),r.jsx("canvas",{ref:p,width:t,height:h})}function f0(t,h,o){t.clearRect(0,0,h,o),t.fillStyle=_e.bg,t.fillRect(0,0,h,o),t.fillStyle=_e.floor,t.fillRect(0,o*.68,h,o*.32),t.strokeStyle="#b8c9a7",t.lineWidth=1;for(let d=24;d<h;d+=48)t.beginPath(),t.moveTo(d,o*.68),t.lineTo(d-22,o),t.stroke()}function Ao(t,h,o,d,p=_e.ink,u=14,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function p0(t,h,o,d=_e.blue,p=1){t.save(),t.translate(h,o),t.scale(p,p),t.fillStyle=d,t.strokeStyle=_e.ink,t.lineWidth=2,t.beginPath(),t.roundRect(-24,-14,48,28,6),t.fill(),t.stroke(),t.fillStyle=_e.white,t.beginPath(),t.arc(3,0,9,0,Math.PI*2),t.fill(),t.strokeStyle=_e.ink,t.stroke(),t.fillStyle=_e.orange,t.beginPath(),t.arc(3,0,4,0,Math.PI*2),t.fill(),t.fillStyle=d,t.fillRect(-14,-20,18,7),t.restore()}function au(t,h,o=_e.blue,d=4,p=[]){t.strokeStyle=o,t.lineWidth=d,t.setLineDash(p),t.beginPath(),h.forEach(([u,f],y)=>y?t.lineTo(u,f):t.moveTo(u,f)),t.stroke(),t.setLineDash([])}const Vo=[[48,210],[112,188],[175,151],[235,108],[300,78],[370,68],[444,92],[515,137]],Yo=[-34,-25,-14,-2,12,25,39,55],m0=[{id:"continuous",title:"连续三帧",frames:[0,1,2],note:"重复观察多，首尾跨度小。"},{id:"middle",title:"中段密集",frames:[2,3,4],note:"覆盖转弯中心，但忽略首尾。"},{id:"wide",title:"跨视角",frames:[0,3,7],note:"保留起点、中段与远端视角。"}],g0=()=>{const[t,h]=R.useState([0,3,7]),o=[...t].sort((W,M)=>W-M),d=o.slice(1).map((W,M)=>W-o[M]),p=d.length?Math.min(...d):0,u=o.length>1?o[o.length-1]-o[0]:0,f=o.length===3,y=f&&p>=2,g=f&&u>=6,c=y&&g,S=o.join("-"),P=W=>{h(M=>M.includes(W)?M.filter(F=>F!==W):M.length>=3?M:[...M,W])},k=f?y?g?"当前组合同时满足教学中的稀疏间隔与首尾跨度，适合观察 Keyframe-VAE 为什么强调跨视角关键帧。":"当前帧间已经分散，但首尾跨度仍集中在局部区间；转弯两端的观察可能不足。":"当前三帧彼此相邻，重复观察较多。它适合保留局部连续性，但对大视角变化的覆盖有限。":`当前保留 ${o.length} 帧，还可加入 ${3-o.length} 帧。观察指标会实时显示覆盖结构，但这里没有唯一答案。`;return r.jsxs("div",{className:"keyframe-lab",children:[r.jsxs("section",{className:"keyframe-task-brief",children:[r.jsxs("div",{children:[r.jsx("span",{children:"取景任务"}),r.jsx("strong",{children:"用固定 3 帧概括一段快速转弯"})]}),r.jsxs("p",{children:[r.jsx("b",{children:"目标："}),"减少相邻重复，同时覆盖足够大的视角变化。"]}),r.jsxs("p",{children:[r.jsx("b",{children:"观察："}),"帧数、最小间隔和首尾跨度只用于解释采样结构，不是论文训练超参数。"]})]}),r.jsx(h0,{height:280,draw:W=>{f0(W,560,280),Ao(W,"同一条快速转弯轨迹",30,32,_e.ink,14),au(W,Vo,_e.line,4),Vo.forEach(([M,F],$)=>{const X=t.includes($);if(W.fillStyle=X?_e.blue:_e.white,W.strokeStyle=X?_e.blue:"#aab4c4",W.lineWidth=X?4:2,W.beginPath(),W.arc(M,F,X?9:6,0,Math.PI*2),W.fill(),W.stroke(),Ao(W,`F${$+1}`,M,F+25,X?_e.blue:_e.muted,10,"center"),X){const ae=Yo[$]*Math.PI/180;au(W,[[M,F],[M+Math.cos(ae)*42,F-Math.sin(ae)*42]],_e.orange,3),p0(W,M,F,_e.blue,.44)}}),Ao(W,c?"稀疏且跨视角":"检查帧间重复与首尾跨度",530,32,c?_e.green:_e.orange,12,"right")}}),r.jsx("div",{className:"keyframe-picker-head",children:r.jsxs("div",{children:[r.jsx("span",{children:"从 8 个候选视角中保留 3 帧"}),r.jsxs("strong",{children:[o.length," / 3 已选"]})]})}),r.jsx("div",{className:"keyframe-presets",role:"group","aria-label":"切换关键帧取景预设",children:m0.map(W=>{const M=S===W.frames.join("-");return r.jsxs("button",{type:"button",className:M?"selected":"","aria-pressed":M,onClick:()=>h([...W.frames]),children:[r.jsx("strong",{children:W.title}),r.jsx("small",{children:W.note})]},W.id)})}),r.jsx("div",{className:"keyframe-picker",role:"group","aria-label":"选择三张关键帧",children:Vo.map((W,M)=>{const F=t.includes(M),$=!F&&t.length>=3;return r.jsxs("button",{type:"button",className:F?"selected":"","aria-pressed":F,disabled:$,onClick:()=>P(M),children:[r.jsx("span",{className:"keyframe-thumb",style:{"--object-shift":`${8+M*5}%`,"--camera-shift":`${8+M*3}%`},children:r.jsx("i",{})}),r.jsxs("strong",{children:["F",M+1]}),r.jsxs("small",{children:[Yo[M]>0?"+":"",Yo[M],"°"]})]},M)})}),r.jsxs("div",{className:"keyframe-diagnostics",children:[r.jsxs("div",{className:f?"ready":"waiting",children:[r.jsx("span",{children:"帧数约束"}),r.jsx("strong",{children:f?"3 帧已满":"尚未选满"})]}),r.jsxs("div",{className:y?"ready":"waiting",children:[r.jsx("span",{children:"最小间隔"}),r.jsx("strong",{children:f?`${p} 个候选位`:"等待选满"})]}),r.jsxs("div",{className:g?"ready":"waiting",children:[r.jsx("span",{children:"首尾跨度"}),r.jsx("strong",{children:f?`${u} 个候选位`:"等待选满"})]})]}),r.jsxs("div",{className:"keyframe-encoding-compare",children:[r.jsxs("div",{className:"video-vae",children:[r.jsx("span",{children:"Video-VAE 观察方式"}),r.jsx("strong",{children:"连续帧一起做时空压缩"}),r.jsx("p",{children:"相邻画面很多，但快速视角变化中的高频外观和几何容易在时间压缩中受损。"})]}),r.jsx("i",{"aria-hidden":"true",children:"→"}),r.jsxs("div",{className:"keyframe-vae",children:[r.jsx("span",{children:"Keyframe-VAE 观察方式"}),r.jsx("strong",{children:c?"稀疏关键帧覆盖整段转弯":"等待更分散的三帧"}),r.jsx("p",{children:"去除时间压缩，优先保留跨视角关键帧的外观与相机条件。"})]})]}),r.jsx("div",{className:`feedback ${c?"good":""}`,children:k}),r.jsxs("section",{className:"keyframe-paper-evidence",children:[r.jsxs("header",{children:[r.jsx("span",{children:"论文证据，不由上方选择器计算"}),r.jsx("strong",{children:"选择性冻结 Cross-Attn 与 FFN 后，相机误差下降"})]}),r.jsxs("div",{className:"keyframe-metric-row",children:[r.jsx("span",{children:"RotErr ↓"}),r.jsxs("div",{children:[r.jsx("i",{className:"baseline",style:{width:"95%"}}),r.jsx("i",{className:"result",style:{width:"61%"}})]}),r.jsx("strong",{children:"0.762 → 0.492"})]}),r.jsxs("div",{className:"keyframe-metric-row",children:[r.jsx("span",{children:"ATE ↓"}),r.jsxs("div",{children:[r.jsx("i",{className:"baseline",style:{width:"97%"}}),r.jsx("i",{className:"result",style:{width:"80%"}})]}),r.jsx("strong",{children:"2.141 → 1.768"})]}),r.jsx("p",{children:"两项指标均为越低越好；全量训练的部分视觉指标更高，但相机控制精度和泛化更差。"})]}),r.jsxs("div",{className:"keyframe-glossary-head",children:[r.jsx("strong",{children:"镜头术语暗格"}),r.jsx("span",{children:"灰色提示：点击术语展开；以下内容用于补充机制直觉，不改变上方论文指标。"})]}),r.jsxs("div",{className:"keyframe-glossary-grid",children:[r.jsxs("details",{children:[r.jsx("summary",{children:"Keyframe-VAE 与 Video-VAE 差在哪？"}),r.jsx("p",{children:"Video-VAE 会同时压缩时间和空间，适合连续视频；WorldStereo 2.0 面对跨视角稀疏关键帧时去掉时间压缩，优先保留单帧外观、几何和相机条件。它不是“只允许三帧”，三帧只是上方教学沙盘的固定对照条件。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"Plücker 射线在告诉模型什么？"}),r.jsx("p",{children:"它把相机中心与像素射线方向编码为逐像素几何条件，帮助模型理解“这条光线从哪里出发、朝哪里看”。它提供相机几何，不等于已经知道场景真实深度。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"点图条件为什么能补充射线？"}),r.jsx("p",{children:"点图为像素提供三维位置线索，使模型除了知道观察方向，还能获得显式空间位置参考。论文将射线与点图作为互补相机条件；教程不把二者合成一个虚构控制分数。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"为什么选择性冻结会有取舍？"}),r.jsx("p",{children:"冻结 Cross-Attn 与 FFN 的部分参数，可以保留预训练生成先验并减少相机控制训练对它们的扰动。论文消融显示相机误差与泛化更好，但部分视觉指标并非最高，因此不能简单理解为“冻结越多越好”。"})]})]})]})},ee={bg:"#f5f8f0",line:"#d7deea",ink:"#21324a",muted:"#68778f",green:"#228d5c",red:"#c43f52",orange:"#d97706",purple:"#7c3aed",white:"#fff"},Is={none:{title:"无记忆",geometry:"门框漂移、墙角错位",texture:"局部纹理随机续写",conclusion:"只看目标相机条件时，跨路线没有共享的世界锚点。"},ggm:{title:"仅 GGM",geometry:"粗结构稳定",texture:"细节偏软、材质不连续",conclusion:"GGM 能守住全局骨架，但粗点云渲染不足以恢复高频纹理。"},ssm:{title:"仅 SSM++",geometry:"细节清晰但位置可能错",texture:"门牌与砖纹被找回",conclusion:"相关历史帧能补局部细节，却不能独自保证它被放在正确世界坐标。"},both:{title:"GGM + SSM++",geometry:"结构与位置稳定",texture:"局部纹理连续",conclusion:"全局几何锚点与局部相关视角分工协作，才形成论文的双记忆。"}};function pn(t,h,o,d,p=ee.ink,u=12,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function y0(t,h,o,d){const p=d==="ggm"||d==="both",u=d==="ssm"||d==="both",f=p?0:26,y=h+88+f,g=h+236-f*.55;if(t.fillStyle="#dce8d2",t.fillRect(h,o,250,152),t.strokeStyle=p?ee.green:ee.red,t.lineWidth=4,t.beginPath(),t.moveTo(h+18,o+130),t.lineTo(g,o+92),t.lineTo(h+232,o+24),t.stroke(),t.fillStyle="#d7b986",t.fillRect(y,o+54,54,98),t.strokeStyle=p?ee.green:ee.red,t.strokeRect(y,o+54,54,98),t.fillStyle="#83a5b8",t.fillRect(h+172-f*.35,o+54,42,45),u){t.strokeStyle=ee.orange,t.lineWidth=2;for(let c=0;c<4;c+=1)for(let S=0;S<6;S+=1)t.strokeRect(h+18+S*34,o+18+c*25,29,20);t.fillStyle=ee.orange,t.fillRect(y+12,o+76,30,10),pn(t,"A-17",y+27,o+85,ee.white,8,"center")}else t.fillStyle="rgba(255,255,255,.44)",t.fillRect(h+10,o+8,230,136);p?pn(t,"GGM 锚定门框与墙角",h+125,o+174,ee.green,10,"center"):(t.strokeStyle=ee.red,t.lineWidth=2,t.setLineDash([5,4]),t.strokeRect(h+82,o+48,62,104),t.setLineDash([]),pn(t,"世界坐标漂移",h+124,o+174,ee.red,10,"center"))}function v0({mode:t}){const h=R.useRef(null);return R.useEffect(()=>{const o=h.current;if(!o)return;let d;try{d=kn(o,620,330)}catch{return}const p=()=>{d.clearRect(0,0,620,330),d.fillStyle=ee.bg,d.fillRect(0,0,620,330),pn(d,"记忆输入",24,28,ee.ink,13),pn(d,"目标视角生成结果",590,28,ee.ink,13,"right");const f=t==="ggm"||t==="both",y=t==="ssm"||t==="both";d.fillStyle=f?"#f2edff":ee.white,d.strokeStyle=f?ee.purple:ee.line,d.lineWidth=f?3:2,d.fillRect(28,55,142,92),d.strokeRect(28,55,142,92);for(let g=0;g<26;g+=1)d.fillStyle=f?ee.purple:"#cfd6df",d.globalAlpha=f?.75:.28,d.beginPath(),d.arc(48+g*37%105,72+g*29%56,2.5,0,Math.PI*2),d.fill();d.globalAlpha=1,pn(d,"GGM",99,119,f?ee.purple:ee.muted,13,"center"),pn(d,"360° 粗点云渲染",99,166,ee.muted,10,"center"),d.fillStyle=y?"#fff7e9":ee.white,d.strokeStyle=y?ee.orange:ee.line,d.lineWidth=y?3:2,d.fillRect(28,198,142,88),d.strokeRect(28,198,142,88),[.31,.82,.18].forEach((g,c)=>{const S=38+c*42;d.fillStyle=c===1&&y?"#f5c77d":"#dce8d2",d.fillRect(S,214,34,42),d.strokeStyle=c===1&&y?ee.orange:ee.line,d.strokeRect(S,214,34,42),pn(d,Math.round(g*100)+"%",S+17,273,c===1&&y?ee.orange:ee.muted,7,"center")}),pn(d,"SSM++ · 3D FoV 检索",99,303,y?ee.orange:ee.muted,10,"center"),d.strokeStyle=f?ee.purple:ee.line,d.lineWidth=3,d.beginPath(),d.moveTo(170,100),d.lineTo(270,126),d.stroke(),d.fillStyle=y?"#fff7e9":ee.white,d.strokeStyle=y?ee.orange:ee.line,d.lineWidth=2,d.fillRect(190,214,112,58),d.strokeRect(190,214,112,58),d.fillStyle="#dce8d2",d.fillRect(198,222,45,40),d.fillStyle="#d9e8f2",d.fillRect(243,222,51,40),d.strokeStyle=y?ee.orange:ee.line,d.beginPath(),d.moveTo(243,222),d.lineTo(243,262),d.stroke(),pn(d,"检索帧",220,237,ee.ink,7,"center"),pn(d,"目标帧",269,237,ee.ink,7,"center"),pn(d,"2W · 同一 t",246,285,y?ee.orange:ee.muted,8,"center"),d.strokeStyle=y?ee.orange:ee.line,d.lineWidth=3,d.beginPath(),d.moveTo(170,242),d.lineTo(190,242),d.moveTo(302,242),d.lineTo(318,196),d.stroke(),y0(d,348,70,t),d.fillStyle=t==="both"?ee.green:t==="none"?ee.red:ee.orange,d.fillRect(270,122,58,82),pn(d,"主 DiT",299,169,ee.white,11,"center"),pn(d,Is[t].title,473,292,t==="both"?ee.green:t==="none"?ee.red:ee.orange,12,"center"),o.classList.add("is-ready")},u=bn(o,p,()=>{});return p(),u},[t]),r.jsx("canvas",{ref:h,width:620,height:330})}const j0=()=>{const[t,h]=R.useState("none"),o=Is[t];return r.jsxs("div",{className:"memory-rebuild",children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"WorldStereo 会沿多条轨迹生成关键帧；如果每条路线只顾自己，同一扇门会在不同视角漂移。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"依次切换无记忆、仅 GGM、仅 SSM++ 和双记忆，观察结构位置与局部纹理分别由谁负责。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"GGM 是全局几何锚点，SSM++ 是局部相关视角检索；它们不是两个同类缓存。"})]})]}),r.jsxs("div",{className:"memory-definition-grid",children:[r.jsxs("section",{className:"ggm-definition",children:[r.jsx("span",{children:"全局几何记忆"}),r.jsx("strong",{children:"GGM = Global-Geometric Memory"}),r.jsx("p",{children:"把 360° 全景点云从目标相机渲染成粗几何条件，用来固定墙、门、转角等全局结构。它不是保存全部历史 token 的通用缓存。"})]}),r.jsxs("section",{className:"ssm-definition",children:[r.jsx("span",{children:"改进空间立体记忆"}),r.jsx("strong",{children:"SSM++ = Improved Spatial-Stereo Memory"}),r.jsx("p",{children:"按目标相机的 3D FoV 从记忆库选择最相关关键帧，直接送入主 DiT；检索帧与目标帧沿宽度横向拼接成 2W，并共享同一时间索引。"})]})]}),r.jsxs("section",{className:"ssm-process-strip",children:[r.jsxs("article",{children:[r.jsx("b",{children:"1"}),r.jsxs("span",{children:[r.jsx("strong",{children:"目标相机查询"}),r.jsx("small",{children:"当前目标视角定义需要补哪一块细节。"})]})]}),r.jsx("i",{children:"→"}),r.jsxs("article",{children:[r.jsx("b",{children:"2"}),r.jsxs("span",{children:[r.jsx("strong",{children:"3D FoV 评分"}),r.jsx("small",{children:"比较历史关键帧与目标视场的空间相关性。"})]})]}),r.jsx("i",{children:"→"}),r.jsxs("article",{children:[r.jsx("b",{children:"3"}),r.jsxs("span",{children:[r.jsx("strong",{children:"选择性检索"}),r.jsx("small",{children:"只取最相关关键帧，避免每帧都检索的冗余。"})]})]}),r.jsx("i",{children:"→"}),r.jsxs("article",{children:[r.jsx("b",{children:"4"}),r.jsxs("span",{children:[r.jsx("strong",{children:"空间配对"}),r.jsx("small",{children:"检索帧 + 目标帧 = 2W，共享时间索引 t。"})]})]})]}),r.jsx("div",{className:"memory-mode-tabs",role:"tablist","aria-label":"选择记忆组合",children:Object.keys(Is).map(d=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===d,className:t===d?"selected":"",onClick:()=>h(d),children:[r.jsx("strong",{children:Is[d].title}),r.jsx("small",{children:d==="ggm"?"只守骨架":d==="ssm"?"只补细节":d==="both"?"论文组合":"失败基线"})]},d))}),r.jsx(v0,{mode:t}),r.jsxs("div",{className:"memory-role-ledger",children:[r.jsxs("div",{children:[r.jsx("span",{children:"结构结果"}),r.jsx("strong",{children:o.geometry})]}),r.jsxs("div",{children:[r.jsx("span",{children:"纹理结果"}),r.jsx("strong",{children:o.texture})]})]}),r.jsx("div",{className:`feedback ${t==="both"?"good":t==="none"?"bad":""}`,children:o.conclusion}),r.jsxs("section",{className:"memory-paper-spotlight",children:[r.jsxs("header",{children:[r.jsx("span",{children:"论文 Table 8"}),r.jsx("strong",{children:"这些数值属于完整配置行，不由上方动画计算"})]}),r.jsxs("div",{className:"memory-evidence-cards",children:[r.jsxs("div",{children:[r.jsx("span",{children:"相机控制基线"}),r.jsx("strong",{children:"PSNR 16.13"}),r.jsx("small",{children:"SSIM 0.474 · PSNRm 28.81"})]}),r.jsxs("div",{className:t==="both"?"active":"",children:[r.jsx("span",{children:"配置 A · GGM + SSM++"}),r.jsx("strong",{children:"PSNR 20.94"}),r.jsx("small",{children:"SSIM 0.640 · PSNRm 30.27"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"A* · 时间拼接替代"}),r.jsx("strong",{children:"PSNR 19.83"}),r.jsx("small",{children:"SSIM 0.581 · PSNRm 29.77"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"配置 F · 完整中训"}),r.jsx("strong",{children:"PSNR 21.63"}),r.jsx("small",{children:"SSIM 0.669 · PSNRm 30.76"})]})]}),r.jsx("p",{children:"配置 F 还包含可训练 FFN、数据增强、相机嵌入和更大 batch，不能把全部提升只归因于双记忆。"})]}),r.jsxs("div",{className:"memory-glossary-grid",children:[r.jsxs("details",{children:[r.jsx("summary",{children:"SSM++ 如何选择参考？"}),r.jsx("p",{children:"它只检索与目标视角最相关的历史关键帧，并让检索帧直接进入主 DiT。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"为什么采用空间拼接？"}),r.jsx("p",{children:"检索帧与目标帧横向组成 2W 配对并共享时间索引，使模型把它们理解为同一时刻的两种空间观察。"})]})]}),r.jsx(Ln,{tableId:"table-8"})]})},du={文本:{lane:"世界生成",goal:"从语言条件想象未观测空间，再合成为可保存、可漫游的三维资产。",condition:"没有真实图像约束，系统需要先生成一个全景世界种子，再主动扩展视角。",inputNote:"语义最强，几何约束最少",panoDetail:"文本生成 360° 全景种子",navDetail:"在生成场景中规划互补轨迹",stereoDetail:"沿轨迹生成跨视角关键帧",mirrorDetail:"恢复几何并组合生成世界",outputs:["3DGS","Mesh","视频"],caution:"全部几何都来自生成先验，不能当作真实场景测量。"},单图:{lane:"世界生成",goal:"保留参考图的主体、风格和可见结构，同时补出图外的可探索区域。",condition:"单张图像只约束一个视角，遮挡区、背面和远处仍需要生成先验。",inputNote:"一个真实视角，未见区仍待补全",panoDetail:"把单视图扩展为 360° 全景",navDetail:"寻找背面、远端与俯视盲区",stereoDetail:"生成互相一致的关键帧",mirrorDetail:"恢复几何并输出显式资产",outputs:["3DGS","Mesh","视频"],caution:"参考图以外的结构并非唯一解，生成结果不等同于真实数字孪生。"},多视图:{lane:"世界重建",goal:"利用跨视角对应关系恢复被观测场景的相机、表面和显式三维表示。",condition:"输入已经提供多个观察方向，任务重点从想象未见空间切换为忠实恢复几何。",inputNote:"离散视角提供跨图对应",anyModalDetail:"融合图像与可选相机、深度先验",mirrorDetail:"共享骨干一次前馈联合预测",outputs:["点图","深度","法线","相机","3DGS"],caution:"重建质量仍取决于视角覆盖、遮挡、图像质量和先验可靠性。"},视频:{lane:"世界重建",goal:"从连续拍摄序列中恢复持续一致的场景几何与相机轨迹。",condition:"视频提供密集观察，但重复帧、运动模糊和覆盖盲区仍会影响重建。",inputNote:"连续观察丰富，但可能冗余或模糊",anyModalDetail:"整理帧序列与可选相机先验",mirrorDetail:"联合预测几何、相机与 3DGS",outputs:["点云","深度","法线","相机","3DGS"],caution:"拍摄不到的区域仍可能缺失，视频输入不自动保证完整覆盖。"}},S0=["文本","单图","多视图","视频"],x0={文本:"T",单图:"▣",多视图:"▦",视频:"▶"},cu=[{id:"pano",name:"HY-Pano 2.0"},{id:"nav",name:"WorldNav"},{id:"stereo",name:"WorldStereo 2.0"}],k0=()=>{const[t,h]=R.useState("单图"),o=du[t],d=o.lane==="世界生成",p={pano:o.panoDetail??"生成支路未启用",nav:o.navDetail??"生成支路未启用",stereo:o.stereoDetail??"生成支路未启用"};return r.jsxs("div",{className:"mission-planner",children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"四种输入并不走同一条前处理路线；线索多少决定系统是先生成观察，还是直接重建。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"点击任一输入任务卡，观察高亮路径如何改变，未经过的模块会同步变灰。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"文本/单图走生成主链，多视图/视频跳过前三阶段，但两条路线都在 WorldMirror 2.0 汇合。"})]})]}),r.jsxs("section",{className:`mission-atlas ${d?"generation":"reconstruction"}`,"aria-live":"polite",children:[r.jsxs("header",{className:"mission-atlas-head",children:[r.jsxs("div",{children:[r.jsx("span",{children:"四种输入，共享一张系统任务图"}),r.jsx("strong",{children:"点击输入卡切换高亮路径；未经过的模块保持灰色"})]}),r.jsx("b",{children:o.lane})]}),r.jsxs("button",{type:"button",className:"mission-click-cue",onClick:()=>h(t==="文本"?"单图":t==="单图"?"多视图":t==="多视图"?"视频":"文本"),children:[r.jsx("span",{"aria-hidden":"true",children:"↳"}),r.jsx("strong",{children:"输入任务卡可点击"}),r.jsx("small",{children:"点这里也可依次预览四条路径"})]}),r.jsx("div",{className:"mission-map-scroll",children:r.jsxs("div",{className:"mission-map",children:[r.jsxs("div",{className:"mission-input-stack",role:"group","aria-label":"选择输入形式并切换系统路径",children:[r.jsx("span",{className:"mission-column-label",children:"输入任务卡"}),S0.map(u=>{const f=du[u],y=t===u;return r.jsxs("button",{type:"button",className:`mission-map-input ${y?"selected":"muted"} ${f.lane==="世界生成"?"generation":"reconstruction"}`,onClick:()=>h(u),"aria-pressed":y,children:[r.jsxs("div",{className:"mission-input-title",children:[r.jsx("i",{"aria-hidden":"true",children:x0[u]}),r.jsx("span",{children:u})]}),r.jsx("strong",{children:f.lane}),r.jsx("small",{children:f.inputNote})]},u)})]}),r.jsxs("div",{className:"mission-split","aria-hidden":"true",children:[r.jsxs("span",{children:["按输入",r.jsx("br",{}),"丰富度分流"]}),r.jsx("i",{className:d?"active":"",children:"生成"}),r.jsx("i",{className:d?"":"active",children:"重建"})]}),r.jsxs("div",{className:"mission-lane-stack",children:[r.jsxs("section",{className:`mission-map-lane generation ${d?"active":"muted"}`,"aria-label":"世界生成共享路径",children:[r.jsxs("header",{children:[r.jsx("span",{children:"稀疏线索"}),r.jsx("strong",{children:"世界生成路径"}),r.jsx("small",{children:"文本与单图共享四阶段主链"})]}),r.jsxs("div",{className:"mission-map-stages",children:[cu.map((u,f)=>r.jsxs(wr.Fragment,{children:[r.jsxs("div",{className:`mission-map-stage ${d?"active":"muted"}`,children:[r.jsx("b",{children:f+1}),r.jsx("span",{children:u.name}),r.jsx("small",{children:p[u.id]})]}),f<cu.length-1?r.jsx("i",{className:"mission-map-arrow","aria-hidden":"true",children:"→"}):null]},u.id)),r.jsx("i",{className:"mission-map-arrow","aria-hidden":"true",children:"→"})]})]}),r.jsxs("section",{className:`mission-map-lane reconstruction ${d?"muted":"active"}`,"aria-label":"世界重建共享路径",children:[r.jsxs("header",{children:[r.jsx("span",{children:"丰富观察"}),r.jsx("strong",{children:"世界重建路径"}),r.jsx("small",{children:"多视图与视频跳过生成扩展"})]}),r.jsxs("div",{className:"mission-map-stages compact",children:[r.jsxs("div",{className:`mission-map-stage ${d?"muted":"active"}`,children:[r.jsx("b",{children:"1"}),r.jsx("span",{children:"Any-Modal 输入"}),r.jsx("small",{children:o.anyModalDetail??"重建支路未启用"})]}),r.jsx("i",{className:"mission-map-arrow","aria-hidden":"true",children:"→"})]})]})]}),r.jsxs("section",{className:"mission-shared-core","aria-label":"生成与重建共享的 WorldMirror 2.0",children:[r.jsxs("div",{className:"mission-shared-feeds","aria-hidden":"true",children:[r.jsx("span",{className:d?"active generation":"generation",children:"生成路径 ↘"}),r.jsx("span",{className:d?"reconstruction":"active reconstruction",children:"重建路径 ↗"})]}),r.jsx("b",{children:"共享重建核心"}),r.jsx("strong",{children:"WorldMirror 2.0"}),r.jsx("small",{children:o.mirrorDetail}),r.jsx("em",{children:"两条路径在这里汇合"})]}),r.jsxs("section",{className:"mission-shared-output","aria-label":"当前路径输出",children:[r.jsxs("div",{children:[r.jsx("span",{children:"共享落点"}),r.jsx("strong",{children:"显式三维资产"}),r.jsx("small",{children:"WorldMirror 2.0 把生成观察或真实观察统一落成可保存、可渲染的空间表示。"})]}),r.jsx("div",{className:"mission-output-assets",children:o.outputs.map(u=>r.jsx("b",{children:u},u))}),r.jsx("i",{"aria-hidden":"true",children:"交给 WorldLens → 实时渲染与漫游"})]})]})})]}),r.jsxs("section",{className:"mission-current-brief",children:[r.jsxs("header",{children:[r.jsxs("div",{children:[r.jsx("span",{children:"当前任务"}),r.jsxs("strong",{children:[t," → ",o.lane]})]}),r.jsx("small",{children:o.inputNote})]}),r.jsxs("div",{className:"mission-brief-grid",children:[r.jsxs("p",{children:[r.jsx("b",{children:"任务目标"}),o.goal]}),r.jsxs("p",{children:[r.jsx("b",{children:"分流原因"}),o.condition]}),r.jsxs("p",{children:[r.jsx("b",{children:"使用边界"}),o.caution]})]})]}),r.jsx(Ar,{mediaType:"论文原图",src:"/images/figure-2-architecture.png",title:"论文 Figure 2：HY-World 2.0 整体系统架构",caption:"论文原图展示世界生成与世界重建两条输入路径如何汇入共享的重建与三维资产环节。上方任务图是为四种输入重新编排的教学视图。",alt:"论文 Figure 2 HY-World 2.0 整体架构原图"}),r.jsx("div",{className:`feedback ${d?"":"good"}`,children:"四种输入不是四套彼此独立的模型：文本与单图共享生成主链，多视图与视频共享重建入口，两条路径最终都依赖 WorldMirror 2.0 形成显式三维资产。官网展示的导出格式属于产品能力说明，论文数字仍需按各自协议阅读。"})]})},Gs="https://arxiv.org/abs/2604.14268",Hr={complete:{label:"完整支持",hint:"有明确系统、论文或官方说明支撑"},partial:{label:"局部支持",hint:"覆盖部分输入、输出或采用不同范式"},qualitative:{label:"仅定性",hint:"只有案例或视觉比较，不能当作统一协议分数"},unreported:{label:"未报告",hint:"当前引用资料没有给出；该单元格不可展开，也不能写成“不支持”"},closed:{label:"闭源参照",hint:"论文将其作为闭源商业系统讨论"}},$o=[{id:"generation",name:"文本 / 单图世界生成",shortName:"稀疏输入生成",purpose:"把文本或一张参考图扩展成可探索世界，适合创作、预演与快速搭建场景原型。",hyAdvance:"HY-World 2.0 把文本与单图统一接入 HY-Pano 2.0、WorldNav、WorldStereo 2.0 和 WorldMirror 2.0，最终得到持久三维资产，而不是只生成一段观看后即结束的视频。",readerImpact:"结果不只是一段镜头运动视频，还能保存为 3DGS/Mesh 并从新视角继续浏览；代价是完整生成仍需分钟级。"},{id:"reconstruction",name:"多视图 / 视频世界重建",shortName:"密集输入重建",purpose:"把真实拍摄的多张照片或视频恢复为数字孪生，用于采集归档、仿真和内容再编辑。",hyAdvance:"HY-World 2.0 将 WorldMirror 2.0 纳入统一系统，可在一次前馈中联合预测相机、点图、深度、法线与 3DGS，并支持 50K-500K 像素的灵活分辨率。",readerImpact:"同一批真实观察可以直接得到相机、几何和可渲染资产，减少为不同三维任务分别运行模型的割裂感。"},{id:"panorama",name:"360° 全景初始化",shortName:"全景初始化",purpose:"先建立环绕视野，为后续相机规划和世界扩展提供全局上下文，并减少只看单一视角造成的盲区。",hyAdvance:"HY-Pano 2.0 用隐式映射降低对相机元数据的依赖，并针对 ERP 环形边界进行接缝修复；在论文表 4 的 I2P 协议中，CLIP-I 从 GenEx 的 0.831 提升到 0.844。",readerImpact:"初始场景不再只是一张正面图，而是一个左右边界能接上的 360° 起点，后续轨迹可以围绕它继续扩展。"},{id:"expansion",name:"场景感知规划与世界扩展",shortName:"规划与扩展",purpose:"决定相机应去哪里补看盲区，并生成跨轨迹一致的新视角，使世界不只停留在初始观察点附近。",hyAdvance:"WorldNav 使用点云、语义掩码、NavMesh 与碰撞约束规划五类互补轨迹；WorldStereo 2.0 再通过关键帧潜空间、全局几何记忆和局部选择记忆扩展世界。",readerImpact:"探索路线会主动绕到物体背面、走廊远端和俯视区域，多条路线生成的空间与纹理也更不容易互相漂移。"},{id:"assets",name:"3DGS / Mesh / 点云资产输出",shortName:"持久三维资产",purpose:"把生成结果保存为可渲染、可编辑、可导入引擎的资产，使一次生成可以被长期复用。",hyAdvance:"HY-World 2.0 同时面向 3DGS、Mesh、点云及相关几何输出，并用深度线性对齐、非天空增密和 MaskGaussian 改善完整度、漂浮物与资产规模的平衡。",readerImpact:"用户可以重新加载、编辑或导入世界，而不必每次从像素视频重新推断空间；紧凑表示仍会带来轻微画质取舍。"},{id:"interaction",name:"可漫游与角色物理交互",shortName:"漫游与物理",purpose:"让用户或智能体进入场景，进行第一/第三人称移动、碰撞与持续探索，而不只是观看离线渲染。",hyAdvance:"WorldLens 把生成阶段与运行时渲染解耦，加入引擎无关架构、IBL 光照、碰撞检测和角色支持；生成仍是分钟级，但资产渲染与交互可实时进行。",readerImpact:"等待离线构建完成后，用户可以像进入关卡一样移动与碰撞；这不代表模型本身会随动作实时重新生成整个世界。"},{id:"open",name:"代码、权重与复现入口",shortName:"开放与复现",purpose:"让研究者检查实现、下载权重、复现实验并在合法授权范围内继续开发。",hyAdvance:"HY-World 2.0 已分批开放 WorldMirror 2.0、HY-Pano 2.0、WorldStereo 2.0 与世界生成推理代码；可复现不等于低门槛，仍需检查显存、CUDA、权重体积和社区许可证。",readerImpact:"研究者能从论文结论进入真实代码、权重与运行入口，但是否能本地跑通取决于硬件、版本和许可证条件。"}],Ds=[{id:"hy1",name:"HY-World 1.0",shortName:"HY 1.0",kind:"系统级前代",published:"发表 2025-07-29",publishedIso:"2025-07-29",relation:"离线显式 3D 世界生成路线，是 2.0 最直接的系统前代。",comparison:"2.0 保留“生成可探索三维世界”的目标，同时加入视频扩散先验扩大探索空间、提高视觉质量，并把多视图/视频重建纳入同一框架。",boundary:"论文把 1.0 作为前代与 I2P 基线；不同子系统的改进不能被压缩成一个总分。",source:{label:"HY-World 1.0 官方仓库",url:"https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0"},capabilities:{generation:{status:"complete",note:"官方定位是从文字或图像生成沉浸式、可探索的 3D 世界。"},reconstruction:{status:"unreported",note:"HY-World 2.0 论文没有把 1.0 定义为多视图/视频统一重建系统。"},panorama:{status:"complete",note:"论文表 4 将 HY-World 1.0 纳入图像到全景 I2P 比较，说明其生成链路包含该能力。"},expansion:{status:"partial",note:"具备离线 3D 世界生成，但 2.0 才明确引入场景感知 WorldNav 和视频扩散驱动的世界扩展升级。"},assets:{status:"complete",note:"目标就是生成可探索、具有 3D 一致性的显式世界，而非仅输出像素视频。"},interaction:{status:"complete",note:"1.0 的公开标题与项目定位包含 explorable 和 interactive 3D worlds。"},open:{status:"complete",note:"存在官方代码仓库与公开项目入口；复现要求应以该仓库当前说明为准。"}}},{id:"hy15",name:"HY-World 1.5",shortName:"HY 1.5",kind:"在线视频前代",published:"发表 2025-12-16",publishedIso:"2025-12-16",relation:"以 WorldPlay + WorldCompass 为代表的在线、动作驱动视频世界路线。",comparison:"2.0 不是简单替代 1.5：1.5 强调动作驱动的在线视频生成，2.0 强调一次构建后可持久保存、编辑和实时渲染的显式三维资产。",boundary:"两代系统的输出范式和时延目标不同，不能用“离线生成更慢”或“在线视频更快”直接判定整体优劣。",source:{label:"HY-WorldPlay 官方仓库",url:"https://github.com/Tencent-Hunyuan/HY-WorldPlay"},capabilities:{generation:{status:"partial",note:"可以根据用户动作持续生成像素级世界视频，但结果不是持久三维资产。"},reconstruction:{status:"unreported",note:"当前比较材料未将其描述为多视图或视频到显式 3D 的重建器。"},panorama:{status:"unreported",note:"论文代际概述没有报告独立的 360° 全景初始化模块。"},expansion:{status:"partial",note:"世界随用户动作在线展开，重点是交互式视频 rollout，而非离线场景感知相机轨迹与 3D 组合。"},assets:{status:"partial",note:"输出以像素视频为主，能呈现世界变化，但不能等同于可编辑、永久保存的 3DGS 或 Mesh。"},interaction:{status:"complete",note:"核心优势正是用户动作驱动的实时交互式世界建模。"},open:{status:"partial",note:"WorldPlay 有官方仓库，但 1.5 由多个组件共同构成，开放范围需分别核对。"}}},{id:"wm1",name:"WorldMirror 1.0",shortName:"WM 1.0",kind:"重建分支前代",published:"发表 2025-10-12",publishedIso:"2025-10-12",relation:"统一前馈三维重建器，是 2.0 重建分支的直接前代，而不是完整世界生成系统。",comparison:"2.0 用归一化 RoPE、深度-法线耦合、深度掩码头、token-budget 动态采样与并行策略，重点修复训练外分辨率和大视图数问题。",boundary:"7-Scenes 高分辨率 Acc. 0.079→0.037 是越低越好的点图误差；H20 四卡 5.60 秒仅是 128 视图重建步骤。",source:{label:"WorldMirror 论文",url:"https://arxiv.org/abs/2510.10726"},capabilities:{generation:{status:"unreported",note:"WorldMirror 1.0 是重建子系统，不负责从文本或单图完成整套世界生成。"},reconstruction:{status:"complete",note:"支持多图输入和任意先验提示的统一前馈三维重建。"},panorama:{status:"unreported",note:"其职责是重建，不承担 HY-Pano 的全景生成与接缝修复。"},expansion:{status:"unreported",note:"不负责 WorldNav 轨迹规划或 WorldStereo 世界扩展。"},assets:{status:"complete",note:"可预测点云/点图、深度、法线、相机参数和 3D Gaussians。"},interaction:{status:"unreported",note:"重建论文没有把运行时角色漫游和碰撞作为模型能力。"},open:{status:"complete",note:"官方仓库和模型入口已公开，可作为 2.0 重建分支的背景实现。"}}},{id:"genex",name:"GenEx",shortName:"GenEx",kind:"全景探索参照",published:"发表 2024-12-12",publishedIso:"2024-12-12",relation:"从单张 RGB 图像生成可探索想象世界，并用全景视频支持智能体探索。",comparison:"HY-Pano 2.0 在论文表 4 的 I2P 协议中改善全景相似度与感知质量；HY-World 2.0 还进一步输出持久三维资产，但这部分没有与 GenEx 做统一端到端评测。",boundary:"可直接比较的数字只属于 I2P 子任务：CLIP-I 0.831→0.844，Q-Align Quality Persp 2.917→4.026；不能外推成全系统胜负。",source:{label:"GenEx 论文",url:"https://arxiv.org/abs/2412.09624"},capabilities:{generation:{status:"partial",note:"支持从单张 RGB 图像生成可探索世界；当前引用没有证明其支持 HY-World 2.0 同等范围的文本输入。"},reconstruction:{status:"unreported",note:"GenEx 的目标是生成式想象与探索，不是通用多视图/视频三维重建。"},panorama:{status:"complete",note:"通过连续 360° 全景视频流形成可探索环境，也是论文表 4 的直接比较对象。"},expansion:{status:"complete",note:"利用生成式想象支持目标无关探索和目标驱动导航，强调长轨迹循环一致性。"},assets:{status:"partial",note:"论文展示主动 3D mapping 能力，但不能直接等同于可导入引擎的持久 3DGS/Mesh 资产。"},interaction:{status:"partial",note:"智能体可在想象世界中探索与规划；物理碰撞和显式三维资产交互不是同一能力。"},open:{status:"unreported",note:"HY-World 2.0 的比较表不负责报告 GenEx 的当前代码与权重开放状态。"}}},{id:"video2world",name:"video2world",shortName:"video2world",kind:"视频转三维参照",published:"论文未单列日期",relation:"把生成视频经特征匹配 ICP 对齐为点云，再构建三维表示。",comparison:"在论文报告的生成场景对齐流程中，HY-World 2.0 用相机姿态先验的轻量线性对齐把约 5 小时缩短到 2 分钟以内，并得到更好的最终 3DGS 几何与纹理。",boundary:"这是特定生成场景管线的比较，不代表所有真实视频、硬件与输入规模都能获得同样加速比。",source:{label:"HY-World 2.0 对比章节",url:Gs},capabilities:{generation:{status:"unreported",note:"当前论文比较聚焦“视频如何转成三维”，没有报告其直接从文本或单图生成世界的能力。"},reconstruction:{status:"partial",note:"可把视频帧通过特征匹配和 ICP 对齐为点云，但论文讨论的是生成场景流程，不是通用前馈重建基准。"},panorama:{status:"unreported",note:"当前比较没有报告独立的图像到 360° 全景初始化。"},expansion:{status:"unreported",note:"论文没有把它描述为带场景理解、碰撞约束和多类轨迹的规划器。"},assets:{status:"complete",note:"流程目标包含点云与 3DGS，但需要复杂的特征匹配 ICP 与后续优化。"},interaction:{status:"unreported",note:"论文效率比较没有覆盖角色漫游、碰撞或运行时渲染能力。"},open:{status:"unreported",note:"HY-World 2.0 的比较文字没有给出其代码与权重开放结论。"}}},{id:"marble",name:"Marble 1.0",shortName:"Marble 1.0",kind:"闭源商业参照",published:"比较版本 2026-03-30",publishedIso:"2026-03-30",relation:"World Labs 的闭源世界生成产品，论文用相同全景或单图输入做视觉案例比较。",comparison:"论文声称 HY-World 2.0 更忠于输入、纹理更清晰、跨视角几何一致性与 3DGS 完整性更好，但没有统一协议下的定量表格。",boundary:"所有能力判断只按论文展示的 Marble 1.0 案例和版本日期陈述，不生成分数、不画红叉、不推广到后续产品版本。",source:{label:"Marble 官方入口",url:"https://marble.worldlabs.ai/"},capabilities:{generation:{status:"qualitative",note:"论文展示相同单图输入下的生成结果，但只提供视觉案例。"},reconstruction:{status:"qualitative",note:"论文讨论输入忠实度与三维完整性，未提供兼容的重建数据集和指标表。"},panorama:{status:"qualitative",note:"论文使用相同全景输入进行案例比较，无法据此判断完整的全景生成能力边界。"},expansion:{status:"unreported",note:"论文没有公开其轨迹规划、记忆或世界扩展内部机制。"},assets:{status:"qualitative",note:"可以生成可探索三维世界，但本教程只引用论文中的视觉比较，不构造资产质量分数。"},interaction:{status:"qualitative",note:"产品定位包含可探索世界；论文对角色物理和碰撞没有统一实验。"},open:{status:"closed",note:"论文把 Marble 1.0 作为闭源模型参照，内部实现和权重不可按开源基线复现。"}}},{id:"hy2",name:"HY-World 2.0",shortName:"HY 2.0",kind:"目标模型",published:"发表 2026-04-15",publishedIso:"2026-04-15",relation:"统一世界生成、世界重建与运行时模拟的离线显式 3D 世界模型。",comparison:"2.0 的核心不是在每条轴上都宣称绝对领先，而是把稀疏输入生成、密集输入重建、持久三维资产和运行时交互接入同一系统。",boundary:"完整世界生成仍约 712 秒；5.60 秒只对应 H20 四卡、128 视图的 WorldMirror 2.0 重建步骤。",source:{label:"HY-World 2.0 论文",url:Gs},capabilities:{generation:{status:"complete",note:"文本或单图进入四阶段生成链，输出高保真、可漫游的 3DGS 世界。"},reconstruction:{status:"complete",note:"多视图或视频直接进入 WorldMirror 2.0，联合预测多种几何与 3DGS 表示。"},panorama:{status:"complete",note:"HY-Pano 2.0 支持文本/图像到 360° ERP 全景，并处理环形接缝。"},expansion:{status:"complete",note:"WorldNav 负责场景感知轨迹，WorldStereo 2.0 负责带跨轨迹记忆的关键帧扩展。"},assets:{status:"complete",note:"官方系统与仓库展示 3DGS、Mesh、点云、深度、法线和相机等输出。"},interaction:{status:"complete",note:"WorldLens 支持实时渲染、第一/第三人称探索、角色和碰撞检测。"},open:{status:"complete",note:"主要模型权重与推理代码已分批公开，但使用仍受硬件与社区许可证约束。"}}}],b0=["hy2","hy15","hy1","wm1","genex","video2world","marble"],uu=b0.map(t=>Ds.find(h=>h.id===t)),hu=new Set(["hy2","hy15","hy1","wm1"]),fu=new Set(["hy2","genex","video2world","marble"]),w0=()=>{const[t,h]=R.useState("hy2"),[o,d]=R.useState("generation"),[p,u]=R.useState("lineage"),f=R.useMemo(()=>Ds.find(M=>M.id===t)??Ds[Ds.length-1],[t]),y=R.useMemo(()=>$o.find(M=>M.id===o)??$o[0],[o]),g=f.capabilities[y.id],c=Hr[g.status],S=p==="lineage"?uu.filter(M=>hu.has(M.id)):uu.filter(M=>fu.has(M.id)),P=S.map(M=>({model:M,state:M.capabilities[y.id]})),k=P.reduce((M,F)=>({...M,[F.state.status]:M[F.state.status]+1}),{complete:0,partial:0,qualitative:0,unreported:0,closed:0}),W=M=>{u(M),M==="lineage"&&!hu.has(t)&&h("hy2"),M==="external"&&!fu.has(t)&&h("hy2")};return r.jsxs("div",{className:"model-evolution",children:[r.jsxs("div",{className:"evolution-toolbar",children:[r.jsxs("div",{children:[r.jsx("strong",{children:"模型 × 功能能力矩阵"}),r.jsx("span",{children:"点击有证据的单元格展开说明；灰色“未报告”保持不可点击。"})]}),r.jsx("div",{className:"evolution-legend","aria-label":"能力状态图例",children:Object.keys(Hr).map(M=>r.jsxs("span",{className:`evolution-status ${M}`,children:[Hr[M].label,M==="unreported"?"（不可展开）":""]},M))})]}),r.jsxs("div",{className:"evolution-scope-switch",role:"group","aria-label":"选择模型比较范围",children:[r.jsxs("button",{type:"button",className:p==="lineage"?"selected":"","aria-pressed":p==="lineage",onClick:()=>W("lineage"),children:[r.jsx("strong",{children:"只看 HY 谱系"}),r.jsx("small",{children:"2.0 → 1.5 → 1.0 → WorldMirror 1.0"})]}),r.jsxs("button",{type:"button",className:p==="external"?"selected":"","aria-pressed":p==="external",onClick:()=>W("external"),children:[r.jsx("strong",{children:"对比其它谱系"}),r.jsx("small",{children:"HY 2.0 + GenEx + video2world + Marble 1.0"})]})]}),r.jsx("div",{className:`evolution-matrix-scroll ${p}`,tabIndex:p==="lineage"?0:-1,"aria-label":p==="lineage"?"HY 谱系能力矩阵，窄屏可横向滚动":"其它谱系能力矩阵，一屏完整显示",children:r.jsxs("div",{className:`evolution-matrix ${p}`,role:"grid","aria-label":p==="lineage"?"HY-World 2.0 与历代模型能力比较":"HY-World 2.0 与外部模型能力比较",children:[r.jsx("div",{className:"evolution-corner",role:"columnheader",children:"功能 \\ 模型"}),S.map(M=>r.jsxs("div",{className:`evolution-model-head ${M.id==="hy2"?"target":""} ${M.id===f.id?"selected-column":""}`,role:"columnheader",children:[r.jsx("strong",{children:M.shortName}),r.jsx("span",{children:M.kind}),r.jsx("time",{dateTime:M.publishedIso,children:M.published})]},M.id)),$o.map(M=>r.jsxs(wr.Fragment,{children:[r.jsxs("div",{className:`evolution-capability-head ${M.id===y.id?"selected-row":""}`,role:"rowheader",children:[r.jsx("strong",{children:M.shortName}),r.jsx("span",{children:M.name})]}),S.map(F=>{const $=F.capabilities[M.id],X=F.id===f.id&&M.id===y.id,ae=$.status==="unreported";return r.jsxs("button",{type:"button",className:`evolution-cell ${$.status} ${M.id===y.id?"same-axis":""} ${F.id===f.id?"same-model":""} ${X?"selected":""}`,disabled:ae,onClick:()=>{h(F.id),d(M.id)},"aria-pressed":X,"aria-label":`${F.name}，${M.name}：${Hr[$.status].label}${ae?"，不可展开":""}`,title:ae?"论文未报告该能力，本单元格不可展开":`展开 ${F.name} 的${M.name}说明`,role:"gridcell",children:[r.jsx("span",{"aria-hidden":"true"}),Hr[$.status].label]},`${F.id}-${M.id}`)})]},M.id))]})}),r.jsxs("p",{className:"evolution-scroll-hint",children:["灰色提示：",p==="lineage"?"HY 谱系在窄屏时可于矩阵内部左右滑动；":"其它谱系已压缩为一屏，无需横向滑动；","范围切换只改变可见列，不改变能力判断。“未报告”不等于“不支持”，因此保持灰色且不可点击。"]}),r.jsxs("section",{className:"evolution-axis-focus","aria-live":"polite","aria-label":`${y.name}同轴对照`,children:[r.jsxs("header",{children:[r.jsxs("div",{children:[r.jsx("span",{children:"当前比较轴"}),r.jsx("strong",{children:y.name})]}),r.jsxs("small",{children:["完整 ",k.complete," · 局部 ",k.partial," · 定性 ",k.qualitative," · 未报告 ",k.unreported," · 闭源 ",k.closed]})]}),r.jsx("p",{children:y.purpose}),r.jsx("div",{className:"evolution-axis-models",role:"group","aria-label":`切换${y.name}的比较模型`,children:P.map(({model:M,state:F})=>{const $=M.id===f.id,X=F.status==="unreported";return r.jsxs("button",{type:"button",className:`${F.status} ${$?"selected":""}`,disabled:X,"aria-pressed":$,"aria-label":`${M.name}，${y.name}：${Hr[F.status].label}${X?"，不可展开":""}`,onClick:()=>h(M.id),children:[r.jsx("strong",{children:M.shortName}),r.jsx("span",{children:Hr[F.status].label})]},M.id)})}),r.jsx("small",{children:"同轴对照带只复述当前引用范围内的证据状态，不把不同模型目标压成统一排名。"})]}),r.jsxs("section",{className:`evolution-detail ${g.status}`,"aria-live":"polite",children:[r.jsxs("header",{className:"evolution-detail-head",children:[r.jsxs("div",{children:[r.jsxs("span",{children:[f.kind," · ",f.published]}),r.jsxs("h5",{children:[f.name," × ",y.name]})]}),r.jsx("span",{className:`evolution-status ${g.status}`,children:c.label})]}),r.jsxs("div",{className:"evolution-summary",children:[r.jsx("strong",{children:f.relation}),r.jsx("span",{children:c.hint})]}),r.jsxs("div",{className:"evolution-effect-compare",children:[r.jsxs("div",{className:"current",children:[r.jsx("span",{children:"当前模型在该能力"}),r.jsx("strong",{children:f.name}),r.jsx("p",{children:g.note})]}),r.jsx("i",{"aria-hidden":"true",children:"→"}),r.jsxs("div",{className:"target",children:[r.jsx("span",{children:"HY-World 2.0 对应效果"}),r.jsx("strong",{children:f.id==="hy2"?"本代完整形态":"从参照走向 2.0"}),r.jsx("p",{children:y.hyAdvance})]})]}),r.jsxs("div",{className:"evolution-user-impact",children:[r.jsx("span",{children:"读者真正能感知的变化"}),r.jsx("p",{children:y.readerImpact})]}),r.jsxs("div",{className:"evolution-detail-grid",children:[r.jsxs("div",{children:[r.jsx("span",{children:"这个功能有什么用"}),r.jsx("p",{children:y.purpose})]}),r.jsxs("div",{children:[r.jsx("span",{children:"代际 / 外部比较"}),r.jsx("p",{children:f.comparison})]}),r.jsxs("div",{children:[r.jsx("span",{children:"当前证据强度"}),r.jsxs("p",{children:[c.label,"：",c.hint]})]}),r.jsxs("div",{children:[r.jsx("span",{children:"证据与适用边界"}),r.jsx("p",{children:g.boundary??f.boundary})]})]}),r.jsxs("div",{className:"evolution-sources",children:[r.jsxs("a",{href:f.source.url,target:"_blank",rel:"noreferrer",children:[f.source.label," ↗"]}),f.source.url!==Gs&&r.jsx("a",{href:Gs,target:"_blank",rel:"noreferrer",children:"HY-World 2.0 论文比较依据 ↗"})]})]})]})},me={bg:"#f5f8f0",line:"#d7deea",ink:"#21324a",muted:"#68778f",blue:"#27446e",green:"#228d5c",red:"#c43f52",orange:"#d97706",white:"#ffffff"},Ws={projection:{title:"相机参数不可靠",problem:"显式投影把错误焦距直接放大成弯曲与拉伸。",fix:"隐式映射让 MMDiT 在统一潜空间学习透视条件与 ERP token 的对应。",layer:"输入到潜空间",conclusion:"HY-Pano 2.0 不是先猜一组精确内参再投影，而是学习条件图像与全景噪声之间的对应。"},latent:{title:"潜空间左右断开",problem:"普通卷积把 ERP 左右边缘当成互不相关的两端。",fix:"Circle Padding 在每个去噪阶段把左右特征互相补到对侧，使它们成为周期邻居。",layer:"扩散去噪潜空间",conclusion:"循环填充解决的是特征层的周期边界，不等同于最后在像素上抹平一条线。"},pixel:{title:"解码后仍有亮度跳变",problem:"即使潜空间连续，VAE 解码后的颜色与纹理仍可能在边界处轻微突变。",fix:"Pixel Blending 在线性重叠带内混合左右像素，消除最终可见接缝。",layer:"解码后的像素空间",conclusion:"像素融合是最后一道可见修复；它与潜空间循环填充处于不同层级，二者不能互相替代。"}};function xn(t,h,o,d,p=me.ink,u=12,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function M0(t){t.fillStyle="#d9e8f2",t.fillRect(30,48,560,216*.52),t.fillStyle="#9eb48d",t.beginPath(),t.moveTo(30,198),t.lineTo(112,140),t.lineTo(200,193),t.lineTo(300,124),t.lineTo(390,194),t.lineTo(500,142),t.lineTo(590,190),t.lineTo(590,264),t.lineTo(30,264),t.closePath(),t.fill(),t.fillStyle="#d9bd8a",t.fillRect(272,130,76,134),t.fillStyle="#6f8c6a",t.fillRect(88,190,68,74),t.fillRect(478,180,72,84),t.fillStyle=me.orange,t.beginPath(),t.arc(444,160,14,0,Math.PI*2),t.fill(),t.fillStyle=me.white,t.fillRect(435,155,18,4),t.strokeStyle=me.line,t.lineWidth=2,t.strokeRect(30,48,560,216)}function N0(t,h){if(h==="projection"&&(t.fillStyle="rgba(255,245,246,.72)",t.fillRect(30,48,560,216),t.strokeStyle=me.muted,t.lineWidth=2,t.setLineDash([7,5]),t.strokeRect(272,130,76,134),t.setLineDash([]),xn(t,"正确落点",310,124,me.muted,9,"center"),t.fillStyle="rgba(196,63,82,.18)",t.beginPath(),t.moveTo(218,118),t.lineTo(380,136),t.lineTo(400,264),t.lineTo(198,264),t.closePath(),t.fill(),t.strokeStyle=me.red,t.lineWidth=4,t.beginPath(),t.moveTo(218,118),t.lineTo(380,136),t.lineTo(400,264),t.lineTo(198,264),t.closePath(),t.stroke(),t.fillStyle="#d9bd8a",t.beginPath(),t.moveTo(244,141),t.lineTo(364,152),t.lineTo(378,264),t.lineTo(228,264),t.closePath(),t.fill(),t.strokeStyle=me.red,t.lineWidth=2,[[272,144,235,137],[348,144,380,147],[272,226,220,230],[348,226,388,231]].forEach(([f,y,g,c])=>{t.beginPath(),t.moveTo(f,y),t.lineTo(g,c),t.stroke()}),xn(t,"错误 FoV 把同一建筑投得过宽",30+560/2,77,me.red,10,"center"),xn(t,"轮廓与 ERP 地标错位",30+560/2,250,me.red,10,"center")),h==="latent"&&(t.fillStyle="rgba(41,85,143,.42)",t.fillRect(30,48,46,216),t.fillStyle="rgba(217,119,6,.46)",t.fillRect(544,48,46,216),t.fillStyle="#567360",t.fillRect(30,170,46,94),t.fillStyle="#c49c68",t.fillRect(544,118,46,146),t.strokeStyle=me.red,t.lineWidth=7,t.setLineDash([10,7]),t.beginPath(),t.moveTo(53,48),t.lineTo(53,264),t.moveTo(567,48),t.lineTo(567,264),t.stroke(),t.setLineDash([]),xn(t,"左边界特征",88,76,me.blue,9,"center"),xn(t,"右边界特征",530,76,me.orange,9,"center"),xn(t,"本应相邻，却各自去噪",30+560/2,250,me.red,10,"center"),t.strokeStyle=me.red,t.lineWidth=2,t.beginPath(),t.moveTo(72,232),t.quadraticCurveTo(30+560/2,280,548,232),t.stroke()),h==="pixel"){const f=t.createLinearGradient(30,0,134,0);f.addColorStop(0,"rgba(39,68,110,.72)"),f.addColorStop(1,"rgba(39,68,110,0)"),t.fillStyle=f,t.fillRect(30,48,110,216);const y=t.createLinearGradient(480,0,590,0);y.addColorStop(0,"rgba(217,119,6,0)"),y.addColorStop(1,"rgba(217,119,6,.78)"),t.fillStyle=y,t.fillRect(480,48,110,216),t.strokeStyle=me.red,t.lineWidth=6,t.beginPath(),t.moveTo(34,48),t.lineTo(34,264),t.moveTo(586,48),t.lineTo(586,264),t.stroke(),t.fillStyle=me.blue,t.fillRect(46,66,34,18),t.fillStyle=me.orange,t.fillRect(540,66,34,18),xn(t,"冷暗",63,80,me.white,8,"center"),xn(t,"暖亮",557,80,me.white,8,"center"),xn(t,"同一球面方向出现颜色跳变",30+560/2,250,me.red,10,"center")}}function P0(t,h){if(t.strokeStyle=me.green,t.lineWidth=4,t.beginPath(),t.moveTo(33,52),t.lineTo(33,260),t.moveTo(587,52),t.lineTo(587,260),t.stroke(),h==="projection"){t.strokeStyle="rgba(34,141,92,.42)",t.lineWidth=1.5;for(let f=1;f<7;f+=1)t.beginPath(),t.moveTo(30+f*560/7,48),t.lineTo(30+f*560/7,264),t.stroke();xn(t,"隐式映射保持 ERP 结构",30+560/2,250,me.green,10,"center")}if(h==="latent"&&(t.strokeStyle=me.green,t.lineWidth=2,t.beginPath(),t.arc(30+560/2,238,52,.08,Math.PI*1.92),t.stroke(),xn(t,"Circle Padding：左右互为邻居",30+560/2,250,me.green,10,"center")),h==="pixel"){const f=t.createLinearGradient(30,0,110,0);f.addColorStop(0,"rgba(34,141,92,.18)"),f.addColorStop(1,"rgba(34,141,92,0)"),t.fillStyle=f,t.fillRect(30,48,80,216);const y=t.createLinearGradient(510,0,590,0);y.addColorStop(0,"rgba(34,141,92,0)"),y.addColorStop(1,"rgba(34,141,92,.18)"),t.fillStyle=y,t.fillRect(510,48,80,216),xn(t,"Pixel Blending 平滑重叠带",30+560/2,250,me.green,10,"center")}}function pu(t,h,o){const d=t.getContext("2d");if(!d)return;d.clearRect(0,0,620,320),d.fillStyle=me.bg,d.fillRect(0,0,620,320),M0(d);const p=30+o/100*560;d.save(),d.beginPath(),d.rect(p,48,Math.max(0,590-p),216),d.clip(),N0(d,h),d.restore(),d.save(),d.beginPath(),d.rect(30,48,Math.max(0,p-30),216),d.clip(),P0(d,h),d.restore(),d.strokeStyle=me.orange,d.lineWidth=4,d.beginPath(),d.moveTo(p,36),d.lineTo(p,278),d.stroke(),d.fillStyle=me.orange,d.beginPath(),d.arc(p,36,8,0,Math.PI*2),d.fill(),xn(d,o===0?"全部为修复前":o===100?"全部为修复后":"左：修复后｜右：修复前",310,304,o===100?me.green:o===0?me.red:me.orange,12,"center"),t.classList.add("is-ready")}function T0({mode:t,reveal:h}){const o=R.useRef(null),d=R.useRef({mode:t,reveal:h});return d.current={mode:t,reveal:h},R.useEffect(()=>{const p=o.current;if(!p)return;try{kn(p,620,320)}catch{return}const u=()=>pu(p,d.current.mode,d.current.reveal),f=bn(p,u,()=>{});return u(),f},[]),R.useEffect(()=>{o.current&&pu(o.current,t,h)},[t,h]),r.jsx("canvas",{ref:o,width:620,height:320})}const W0=()=>{const[t,h]=R.useState("projection"),[o,d]=R.useState(0),p=Ws[t];return r.jsxs("div",{className:"panorama-rebuild",children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"HY-Pano 必须把有限视场变成首尾相接的 360° 世界种子，错误会传给后续规划与生成。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"选择一种故障，再把扫描线从 0% 拖到 100%，直接比较同一场景修复前后。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"隐式映射、Circle Padding、Pixel Blending 分别解决不同层级的问题，不能只留其中一个。"})]})]}),r.jsx("div",{className:"panorama-rebuild-tabs",role:"tablist","aria-label":"选择 HY-Pano 故障层级",children:Object.keys(Ws).map(u=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===u,className:t===u?"selected":"",onClick:()=>h(u),children:[r.jsx("strong",{children:Ws[u].title}),r.jsx("small",{children:Ws[u].layer})]},u))}),r.jsx(T0,{mode:t,reveal:o}),r.jsxs("label",{className:"panorama-full-range",children:[r.jsx("span",{children:"修复后覆盖范围"}),r.jsxs("strong",{children:[o,"%"]}),r.jsx("input",{type:"range",min:0,max:100,value:o,onChange:u=>d(Number(u.target.value))})]}),r.jsxs("section",{className:"panorama-cause-effect",children:[r.jsxs("div",{children:[r.jsx("span",{children:"修复前为什么错"}),r.jsx("strong",{children:p.problem})]}),r.jsx("i",{"aria-hidden":"true",children:"→"}),r.jsxs("div",{children:[r.jsx("span",{children:"论文怎么修"}),r.jsx("strong",{children:p.fix})]})]}),r.jsxs("div",{className:`feedback ${o===100?"good":o===0?"bad":""}`,children:[p.conclusion," ",o===100?"当前已完整显示修复后状态。":o===0?"当前完整保留故障状态。":"继续拖动可检查边界与主体是否同时恢复。"]}),r.jsxs("section",{className:"panorama-evidence-boundary",children:[r.jsxs("header",{children:[r.jsx("span",{children:"论文证据"}),r.jsx("strong",{children:"Table 4 报告完整系统，不是三个开关的独立消融"})]}),r.jsxs("div",{children:[r.jsx("p",{children:"Section 3.2 明确描述三层机制；I2P 中 CLIP-I 从 HY-World 1.0 的 0.831 提升到 HY-Pano 2.0 的 0.844。"}),r.jsx("strong",{children:"0.831 → 0.844"}),r.jsx("small",{children:"CLIP-I，越高越好"})]})]}),r.jsxs("div",{className:"panorama-glossary-grid",children:[r.jsxs("details",{children:[r.jsx("summary",{children:"ERP 为什么首尾相接？"}),r.jsx("p",{children:"ERP 将球面展开为矩形，因此最左列与最右列在球面上是相邻方向。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"补全是否等于测量？"}),r.jsx("p",{children:"不是。输入视角外的区域来自生成先验，不能当成真实观测或确定几何。"})]})]}),r.jsx(Ar,{mediaType:"官方架构图",src:"/images/official-stage-pano.webp",title:"HY-Pano 2.0：隐式映射与双层接缝修复",caption:"官方图用于核对透视条件、ERP 输出、Circle Padding 与 Pixel Blending 的真实位置。",alt:"HY-Pano 2.0 官方架构图",sourceUrl:"https://github.com/Tencent-Hunyuan/HY-World-2.0",sourceLabel:"腾讯混元官方仓库素材 ↗"}),r.jsx(Ln,{tableId:"table-4"})]})},_s={real:{title:"只用真实全景",source:"自然光照与真实纹理",coverage:52,realism:94,labels:38,contamination:14,lesson:"真实数据贴近现实分布，但难以覆盖浮空遗迹、极端视角等想象场景，几何标签也不总是完整。",conclusion:"真实数据负责“像现实”，却不能独自解决语义覆盖与精确标签。",sourceGate:"保留真实 360° 拍摄，缺少 UE 可控资产。",qualityGate:"仍需剔除明显接缝与拍摄设备。",learnedPrior:"材质、光照和自然噪声更接近真实相机。",generationEffect:"常见场景更自然，稀有语义与极端视角容易缺席。"},synthetic:{title:"只用 UE 合成",source:"可控场景与精确几何",coverage:82,realism:58,labels:96,contamination:4,lesson:"合成数据可自由设计场景并输出精确标签，但渲染规律与真实拍摄之间存在 domain gap。",conclusion:"合成数据负责“可控与可标注”，却不能独自替代真实世界外观。",sourceGate:"只接收 UE 资产与渲染轨迹，语义可主动扩展。",qualityGate:"几何标签干净，但仍需检查渲染异常。",learnedPrior:"覆盖范围和相机标签强，真实成像统计偏弱。",generationEffect:"构图与结构丰富，但材质、光照可能呈现引擎感。"},"mixed-clean":{title:"双源混合 + 质量过滤",source:"真实质感 + 合成多样性",coverage:91,realism:88,labels:84,contamination:5,lesson:"混合两类来源扩展分布，再过滤明显接缝和拍摄设备入镜，避免模型学习错误视觉模式。",conclusion:"论文的关键不是简单拼接两堆数据，而是让双源互补并对污染做质量门控。",sourceGate:"真实拍摄与 UE 资产同时进入候选池。",qualityGate:"显式拒绝 stitching artifacts 与相机设备入镜。",learnedPrior:"真实外观、稀有语义和几何标签形成互补。",generationEffect:"既覆盖多样世界，又降低接缝与设备反复出现的概率。"},"mixed-dirty":{title:"双源混合但不过滤",source:"覆盖广，但错误模式也被保留",coverage:94,realism:76,labels:83,contamination:62,lesson:"接缝、支架和拍摄设备会成为高频捷径；模型可能把它们当成全景世界应有的结构。",conclusion:"数据越多不等于训练信号越好，污染会把“全景边界”和“相机设备”写进生成先验。",sourceGate:"双源样本全部进入，表面覆盖率最高。",qualityGate:"接缝、支架和设备轮廓没有被拦截。",learnedPrior:"模型同时学习场景规律和采集流程的错误捷径。",generationEffect:"边界竖线、底部设备或固定支架可能被重复生成。"}};function R0({recipe:t}){const h=_s[t],o=[{x:12,y:16,k:"客厅",source:"real"},{x:22,y:28,k:"街景",source:"real"},{x:34,y:18,k:"自然地貌",source:"real"},{x:43,y:35,k:"夜景人群",source:"real"},{x:51,y:69,k:"工业空间",source:"synthetic"},{x:59,y:54,k:"古城遗迹",source:"synthetic"},{x:66,y:79,k:"水下世界",source:"synthetic"},{x:72,y:42,k:"航拍峡谷",source:"synthetic"},{x:79,y:66,k:"科幻舱",source:"synthetic"},{x:86,y:84,k:"浮空遗迹",source:"synthetic"},{x:91,y:52,k:"巨构室内",source:"synthetic"},{x:95,y:24,k:"极端视点",source:"synthetic"}],d=p=>t==="mixed-clean"||t==="mixed-dirty"||t===p;return r.jsxs("div",{className:`curation-distribution ${t}`,children:[r.jsxs("header",{children:[r.jsx("span",{children:"二维训练分布地图"}),r.jsx("strong",{children:h.title})]}),r.jsxs("div",{className:"curation-plane",children:[r.jsx("span",{className:"curation-y-label top",children:"真实采集主导"}),r.jsx("span",{className:"curation-y-label bottom",children:"可控合成主导"}),r.jsx("span",{className:"curation-x-label left",children:"常见现实"}),r.jsx("span",{className:"curation-x-label right",children:"稀有 / 想象"}),r.jsx("div",{className:"curation-grid-lines","aria-hidden":"true"}),o.map(p=>r.jsx("i",{className:`${d(p.source)?"covered":"missing"} ${p.source}`,style:{left:`${p.x}%`,top:`${p.y}%`},children:r.jsx("b",{children:p.k})},p.k)),t==="mixed-dirty"?r.jsxs(r.Fragment,{children:[r.jsx("em",{className:"seam-pollution",children:"接缝被学成场景边界"}),r.jsx("em",{className:"rig-pollution",children:"支架被学成固定物体"})]}):null]}),r.jsxs("div",{className:"curation-plane-legend",children:[r.jsxs("span",{children:[r.jsx("i",{className:"real"}),"真实来源类别"]}),r.jsxs("span",{children:[r.jsx("i",{className:"synthetic"}),"合成来源类别"]}),r.jsxs("span",{children:[r.jsx("i",{className:"missing"}),"当前配方缺口"]})]}),r.jsxs("p",{children:[h.source,"。点位只说明两类来源在“语义稀有度 × 数据生成方式”上的互补关系。"]})]})}function Rs({label:t,value:h,bad:o=!1}){return r.jsxs("div",{className:"curation-meter",children:[r.jsx("span",{children:t}),r.jsx("i",{children:r.jsx("b",{style:{width:`${h}%`},className:o?"bad":""})}),r.jsx("strong",{children:h})]})}const E0=()=>{const[t,h]=R.useState("mixed-clean"),o=_s[t];return r.jsxs("div",{className:"curation-microscope",children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"HY-Pano 的世界先验来自训练分布；缺少某类场景或保留污染，都会在生成结果中反复出现。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"切换四种数据配方，观察语义覆盖、真实感、标签能力与污染风险如何共同变化。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"真实与合成不是二选一；论文采用双源互补，并明确过滤接缝与拍摄设备污染。"})]})]}),r.jsx("div",{className:"curation-recipe-tabs",role:"tablist","aria-label":"选择全景数据配方",children:Object.keys(_s).map(d=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===d,className:t===d?"selected":"",onClick:()=>h(d),children:[r.jsx("strong",{children:_s[d].title}),r.jsx("small",{children:d==="mixed-clean"?"论文思路":d==="mixed-dirty"?"失败对照":"单源对照"})]},d))}),r.jsxs("div",{className:"curation-microscope-body",children:[r.jsx(R0,{recipe:t}),r.jsxs("section",{className:"curation-meter-panel",children:[r.jsxs("header",{children:[r.jsx("span",{children:"同一训练目标下的教学对照"}),r.jsx("strong",{children:o.title})]}),r.jsx(Rs,{label:"语义覆盖",value:o.coverage}),r.jsx(Rs,{label:"现实外观",value:o.realism}),r.jsx(Rs,{label:"几何标签",value:o.labels}),r.jsx(Rs,{label:"污染风险",value:o.contamination,bad:!0}),r.jsx("small",{children:"这些百分比只用于表达相对关系，不是论文公开的数据配比或测量结果。"})]})]}),r.jsxs("section",{className:"curation-cause-effect",children:[r.jsx("span",{children:"当前会发生什么"}),r.jsx("strong",{children:o.lesson}),r.jsx("p",{children:o.conclusion})]}),r.jsxs("section",{className:"curation-causal-pipeline","aria-live":"polite",children:[r.jsxs("header",{children:[r.jsx("span",{children:"从样本到生成结果"}),r.jsx("strong",{children:"把“数据配方”拆成四个可追踪因果环节"})]}),r.jsxs("div",{children:[r.jsxs("article",{children:[r.jsx("b",{children:"1"}),r.jsxs("span",{children:[r.jsx("strong",{children:"来源门"}),r.jsx("small",{children:o.sourceGate})]})]}),r.jsx("i",{children:"→"}),r.jsxs("article",{className:t==="mixed-dirty"?"danger":"",children:[r.jsx("b",{children:"2"}),r.jsxs("span",{children:[r.jsx("strong",{children:"质量门"}),r.jsx("small",{children:o.qualityGate})]})]}),r.jsx("i",{children:"→"}),r.jsxs("article",{children:[r.jsx("b",{children:"3"}),r.jsxs("span",{children:[r.jsx("strong",{children:"学到的先验"}),r.jsx("small",{children:o.learnedPrior})]})]}),r.jsx("i",{children:"→"}),r.jsxs("article",{className:t==="mixed-clean"?"success":t==="mixed-dirty"?"danger":"",children:[r.jsx("b",{children:"4"}),r.jsxs("span",{children:[r.jsx("strong",{children:"生成时表现"}),r.jsx("small",{children:o.generationEffect})]})]})]}),r.jsx("p",{children:"这里解释的是因果方向，不是论文公开的数据配比。论文明确报告双源策展和质量过滤，但没有给出四项教学百分比的测量值。"})]}),r.jsx("div",{className:`feedback ${t==="mixed-clean"?"good":t==="mixed-dirty"?"bad":""}`,children:t==="mixed-clean"?"双源互补与质量过滤同时成立：分布更广，污染捷径没有被一起收入。":t==="mixed-dirty"?"覆盖率看似最高，但错误模式也最强；这正说明“更多样本”不能代替清洗。":"单源能贡献一部分能力，但会留下另一侧缺口。"}),r.jsxs("section",{className:"curation-paper-boundary",children:[r.jsx("span",{children:"论文事实与教学抽象"}),r.jsx("p",{children:"Section 3.1 明确描述高分辨率真实全景、UE 合成资产，以及对明显 stitching artifacts 和相机设备入镜样本的过滤。上方分布点和百分比是教学抽象，不是论文样本截图或固定配比。"})]}),r.jsxs("div",{className:"curation-glossary-grid",children:[r.jsxs("details",{children:[r.jsx("summary",{children:"什么是 domain gap？"}),r.jsx("p",{children:"真实拍摄与引擎渲染在材质、光照、噪声和纹理统计上存在分布差异。"})]}),r.jsxs("details",{children:[r.jsx("summary",{children:"为什么设备入镜危险？"}),r.jsx("p",{children:"若支架或相机反复出现，模型可能把它学成全景场景的一部分，而不是采集过程的偶然污染。"})]})]})]})},On=["#27446e","#228d5c","#d97706"],Es={panorama:{id:"panorama",label:"全景生成",source:"Table 4 · I2P",protocol:"图像到全景（I2P）兼容子协议；CLIP-I、Q-Align 质量与美学均为越高越好。",metrics:[{id:"clip",label:"CLIP-I",direction:"higher",color:On[0]},{id:"quality",label:"Q-Align 质量（透视）",direction:"higher",color:On[1]},{id:"aesthetic",label:"Q-Align 美学（ERP）",direction:"higher",color:On[2]}],models:[{id:"cubediff",label:"CubeDiff",values:{clip:.828,quality:2.938,aesthetic:3.645}},{id:"genex",label:"GenEx",values:{clip:.831,quality:2.917,aesthetic:3.646}},{id:"hypano",label:"HY-Pano 2.0",target:!0,values:{clip:.844,quality:4.026,aesthetic:4.056}}]},geometry:{id:"geometry",label:"相机与深度",source:"Table 12 · RE10K",protocol:"RealEstate10K；AUC@30 越高越好，AbsRel 越低越好。WorldMirror 2.0 取 M 分辨率。",metrics:[{id:"auc",label:"AUC@30",direction:"higher",color:On[0]},{id:"absrel",label:"AbsRel",direction:"lower",color:On[1]}],models:[{id:"fast3r",label:"Fast3R",values:{auc:61.68,absrel:.353}},{id:"cut3r",label:"CUT3R",values:{auc:81.47,absrel:.26}},{id:"flare",label:"FLARE",values:{auc:80.01,absrel:.445}},{id:"vggt",label:"VGGT",values:{auc:77.62,absrel:.256}},{id:"pi3",label:"pi3",values:{auc:85.9,absrel:.151}},{id:"mirror",label:"WorldMirror 2.0 (M)",target:!0,values:{auc:86.48,absrel:.167}}]},nvs:{id:"nvs",label:"新视角合成",source:"Table 12 · NVS",protocol:"RealEstate10K 与 DL3DV 平均；PSNR、SSIM 越高越好，LPIPS 越低越好。",metrics:[{id:"psnr",label:"PSNR",direction:"higher",color:On[0],unit:" dB"},{id:"ssim",label:"SSIM",direction:"higher",color:On[1]},{id:"lpips",label:"LPIPS",direction:"lower",color:On[2]}],models:[{id:"flare",label:"FLARE",values:{psnr:15.84,ssim:.545,lpips:.5}},{id:"anysplat",label:"AnySplat",values:{psnr:18.57,ssim:.626,lpips:.255}},{id:"mirror",label:"WorldMirror 2.0 (M)",target:!0,values:{psnr:20.07,ssim:.68,lpips:.186}}]}},C0=[{id:"fp32",label:"FP32 单卡",values:{memory:[24.95,38.56,59.26,null],time:[2.45,6.27,18,null]}},{id:"bf16",label:"BF16 单卡",values:{memory:[15.1,25.06,41.73,75.05],time:[2.11,5.65,16.96,56.96]}},{id:"sp",label:"SP + BF16 四卡",values:{memory:[15.81,26.44,44.47,80.54],time:[.96,2.21,5.65,17.69]}},{id:"fsdp",label:"SP + BF16 + FSDP 四卡",target:!0,values:{memory:[14.04,24.67,42.71,78.78],time:[.93,2.2,5.6,17.52]}}],xu=[32,64,128,256],zo=[{model:"WorldMirror 2.0",paper:"HY-World 2.0 · Table 14",hardware:"1× NVIDIA H20",input:"32 视图 · 518×378 · BF16",memory:"15.10 GB/卡",time:"2.11 s",memoryValue:15.1,seconds:2.11,fps:null,scope:"WorldMirror 2.0 单卡 BF16 推理；与本模块同论文，可继续在上方切换视图数。",source:"https://arxiv.org/abs/2604.14268"},{model:"Fast3R",paper:"Fast3R · Table 2",hardware:"1× NVIDIA A100",input:"32 视图 · 512×384",memory:"13.25 GiB",time:"0.509 s",memoryValue:13.25,seconds:.509,fps:null,scope:"单次多视图前向；论文另报 DUSt3R 在 48 视图全局对齐阶段 OOM。",source:"https://arxiv.org/abs/2501.13928"},{model:"VGGT",paper:"VGGT · Table 9",hardware:"1× NVIDIA H100 · FlashAttention v3",input:"20 帧 · 336×518",memory:"5.58 GB",time:"0.31 s",memoryValue:5.58,seconds:.31,fps:null,scope:"只测特征骨干；每个 DPT 头平均另需 0.03 s 与 0.2 GB/帧，不能当成完整多头重建总成本。",source:"https://arxiv.org/abs/2503.11651"},{model:"CUT3R",paper:"CUT3R · Table 2",hardware:"1× NVIDIA A100",input:"KITTI 视频深度 · 512×144",memory:"未报告",time:"16.58 FPS",memoryValue:null,seconds:null,fps:16.58,scope:"在线逐帧视频深度吞吐，不是固定视图批量重建墙钟时间。",source:"https://arxiv.org/abs/2501.12387"},{model:"π³",paper:"π³ · Table 4",hardware:"1× NVIDIA A800",input:"KITTI 视频深度 · 表中未单列分辨率",memory:"未报告",time:"57.4 FPS",memoryValue:null,seconds:null,fps:57.4,scope:"视频深度 FPS；论文表格未提供同协议峰值显存，不能补写或换算为批量耗时。",source:"https://arxiv.org/abs/2507.13347"}];function mu(t){return{id:"efficiency",label:"显存与时间",source:"Table 14 · H20",protocol:`NVIDIA H20，${xu[t]} 视图、518x378；显存按每张 GPU 记录，时间为墙钟时间，均越低越好。`,metrics:[{id:"memory",label:"显存/卡",direction:"lower",color:On[0],unit:" GB"},{id:"time",label:"墙钟时间",direction:"lower",color:On[1],unit:" s"}],models:C0.map(h=>({id:h.id,label:h.label,target:h.target,values:{memory:h.values.memory[t],time:h.values.time[t]}}))}}function I0(t,h){const o=t<1?3:2;return`${t.toFixed(o)}${h.unit??""}`}const D0=()=>{const[t,h]=R.useState("panorama"),[o,d]=R.useState(2),[p,u]=R.useState("paper"),f=t==="efficiency"?mu(o):Es[t],[y,g]=R.useState(Es.panorama.models.map(E=>E.id)),[c,S]=R.useState(Es.panorama.metrics.map(E=>E.id)),P=E=>{const C=E==="efficiency"?0:o,ne=E==="efficiency"?mu(C):Es[E];E==="efficiency"&&d(C),E==="efficiency"&&u("paper"),h(E),g(ne.models.map(A=>A.id)),S(ne.metrics.map(A=>A.id))},k=(E,C,ne)=>{C.includes(E)?C.length>1&&ne(C.filter(A=>A!==E)):ne([...C,E])},W=f.models.filter(E=>y.includes(E.id)),M=f.metrics.filter(E=>c.includes(E.id)),F=R.useMemo(()=>Object.fromEntries(f.metrics.map(E=>{const C=f.models.flatMap(ne=>{const A=ne.values[E.id];return A===null?[]:[A]});return[E.id,Math.max(...C)]})),[f]),$=(E,C)=>{const ne=F[C.id];return ne?E/ne*100:0},X=t==="panorama"?"table-4":t==="efficiency"?"table-14":"table-12",ae=t==="efficiency"&&p==="cross";return r.jsxs("div",{className:"cluster-compare",children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"论文跨全景、几何、NVS 与效率报告多种指标；不同协议和方向不能揉成一个总分。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"选择协议、模型与指标；每个指标都从零基线按原始数值比例绘制。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"柱子只表达数值大小。低优指标更短才更好，OOM 保持未知，不能反向或补齐成“更高更优”。"})]})]}),r.jsx("div",{className:"performance-groups",role:"tablist","aria-label":"选择性能比较协议",children:[["panorama","全景生成","Table 4 · I2P"],["geometry","相机与深度","Table 12 · RE10K"],["nvs","新视角合成","Table 12 · NVS"],["efficiency","显存与时间","Table 14 · H20"]].map(([E,C,ne])=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===E,className:t===E?"selected":"",onClick:()=>P(E),children:[r.jsx("strong",{children:C}),r.jsx("span",{children:ne})]},E))}),t==="efficiency"?r.jsxs("div",{className:"efficiency-view-switch",role:"group","aria-label":"选择效率证据范围",children:[r.jsxs("button",{type:"button",className:p==="paper"?"selected":"","aria-pressed":p==="paper",onClick:()=>u("paper"),children:[r.jsx("strong",{children:"本文 Table 14"}),r.jsx("small",{children:"同硬件、同输入协议内比较配置"})]}),r.jsxs("button",{type:"button",className:p==="cross"?"selected":"","aria-pressed":p==="cross",onClick:()=>u("cross"),children:[r.jsx("strong",{children:"其它模型公开记录"}),r.jsx("small",{children:"显存、秒数与 FPS 分组阅读"})]})]}):null,ae?r.jsxs("section",{className:"cross-paper-efficiency",children:[r.jsxs("header",{children:[r.jsxs("div",{children:[r.jsx("span",{children:"跨论文调研"}),r.jsx("strong",{children:"三组工程记录条形图"})]}),r.jsx("p",{children:"每组柱长严格与该组公开数值成比例，但硬件、输入和测量范围不同；它们回答“各论文报告了什么”，不构成无条件资源排行榜。"})]}),r.jsxs("div",{className:"cross-paper-bar-groups",children:[r.jsxs("section",{children:[r.jsxs("header",{children:[r.jsx("span",{children:"峰值显存"}),r.jsx("strong",{children:"GB / GiB 保留原单位"}),r.jsx("small",{children:"柱长按原文打印数值 ÷ 15.10；单位与协议差异见每条说明。"})]}),zo.map(E=>r.jsxs("article",{className:E.memoryValue===null?"missing":"",children:[r.jsxs("div",{children:[r.jsx("strong",{children:E.model}),r.jsxs("a",{href:E.source,target:"_blank",rel:"noreferrer",children:[E.paper," ↗"]}),r.jsxs("small",{children:[E.hardware," · ",E.input]})]}),r.jsxs("div",{className:"reported-bar",children:[r.jsx("i",{style:{width:E.memoryValue===null?"0%":`${E.memoryValue/15.1*100}%`}}),r.jsx("b",{children:E.memory})]}),r.jsx("p",{children:E.scope})]},`memory-${E.model}`))]}),r.jsxs("section",{children:[r.jsxs("header",{children:[r.jsx("span",{children:"秒级墙钟记录"}),r.jsx("strong",{children:"仅绘制原论文直接报告的秒数"}),r.jsx("small",{children:"柱长按秒数 ÷ 2.11；VGGT 条目只覆盖骨干。"})]}),zo.filter(E=>E.seconds!==null).map(E=>r.jsxs("article",{children:[r.jsxs("div",{children:[r.jsx("strong",{children:E.model}),r.jsxs("a",{href:E.source,target:"_blank",rel:"noreferrer",children:[E.paper," ↗"]}),r.jsxs("small",{children:[E.hardware," · ",E.input]})]}),r.jsxs("div",{className:"reported-bar seconds",children:[r.jsx("i",{style:{width:`${(E.seconds??0)/2.11*100}%`}}),r.jsx("b",{children:E.time})]}),r.jsx("p",{children:E.scope})]},`seconds-${E.model}`))]}),r.jsxs("section",{children:[r.jsxs("header",{children:[r.jsx("span",{children:"视频吞吐记录"}),r.jsx("strong",{children:"FPS 单独成组，不倒数换算"}),r.jsx("small",{children:"柱长按 FPS ÷ 57.4；只比较原文报告数值的视觉比例。"})]}),zo.filter(E=>E.fps!==null).map(E=>r.jsxs("article",{children:[r.jsxs("div",{children:[r.jsx("strong",{children:E.model}),r.jsxs("a",{href:E.source,target:"_blank",rel:"noreferrer",children:[E.paper," ↗"]}),r.jsxs("small",{children:[E.hardware," · ",E.input]})]}),r.jsxs("div",{className:"reported-bar fps",children:[r.jsx("i",{style:{width:`${(E.fps??0)/57.4*100}%`}}),r.jsx("b",{children:E.time})]}),r.jsx("p",{children:E.scope})]},`fps-${E.model}`))]})]}),r.jsxs("footer",{children:[r.jsx("strong",{children:"阅读规则"}),r.jsx("span",{children:"GB 与 GiB 保留原论文单位；FPS 不倒数成“单场景秒数”；骨干成本不冒充完整多头模型；未报告显存保持未报告。"})]})]}):r.jsxs(r.Fragment,{children:[t==="efficiency"?r.jsxs("label",{className:"cluster-view-count",children:[r.jsx("span",{children:"输入视图数"}),r.jsx("select",{value:o,onChange:E=>d(Number(E.target.value)),children:xu.map((E,C)=>r.jsxs("option",{value:C,children:[E," 视图"]},E))})]}):null,r.jsxs("div",{className:"cluster-picker",children:[r.jsxs("fieldset",{children:[r.jsx("legend",{children:"选择模型"}),r.jsx("div",{children:f.models.map(E=>r.jsx("button",{type:"button","aria-pressed":y.includes(E.id),className:y.includes(E.id)?"selected":"",onClick:()=>k(E.id,y,g),children:E.label},E.id))})]}),r.jsxs("fieldset",{children:[r.jsx("legend",{children:"选择指标"}),r.jsx("div",{children:f.metrics.map(E=>r.jsxs("button",{type:"button","aria-pressed":c.includes(E.id),className:c.includes(E.id)?"selected":"",onClick:()=>k(E.id,c,S),children:[r.jsx("i",{style:{background:E.color}}),E.label,r.jsx("small",{children:E.direction==="higher"?"↑":"↓"})]},E.id))})]})]}),r.jsxs("section",{className:"cluster-chart","aria-live":"polite",children:[r.jsxs("header",{children:[r.jsxs("div",{children:[r.jsx("span",{children:f.source}),r.jsx("h5",{children:"模型分簇对比"})]}),r.jsx("p",{children:f.protocol})]}),r.jsx("div",{className:"cluster-plot",children:W.map(E=>r.jsxs("article",{className:E.target?"target":"",children:[r.jsx("div",{className:"cluster-bars",children:M.map(C=>{const ne=E.values[C.id];return r.jsxs("div",{className:ne===null?"missing":"",children:[r.jsx("b",{children:ne===null?"OOM":I0(ne,C)}),r.jsx("i",{style:{height:ne===null?"100%":`${$(ne,C)}%`,background:ne===null?void 0:C.color}}),r.jsx("small",{children:C.label})]},C.id)})}),r.jsxs("footer",{children:[r.jsx("strong",{children:E.label}),E.target?r.jsx("span",{children:"本文模型/配置"}):null]})]},E.id))}),r.jsx("div",{className:"cluster-legend",children:M.map(E=>r.jsxs("span",{children:[r.jsx("i",{style:{background:E.color}}),E.label,"（",E.direction==="higher"?"越高越好":"越低越好","）"]},E.id))})]}),r.jsxs("div",{className:"performance-boundary",children:[r.jsx("strong",{children:"严格零基线比例"}),r.jsx("span",{children:"柱高 = 原始数值 / 当前指标最大已报告值。AUC、PSNR、SSIM 等越高越好；AbsRel、LPIPS、显存、时间越低越好，因此后者的短柱才更优。不同指标不能相加、平均或构造综合分数。"})]}),r.jsx(Ln,{tableId:X})]})]})},de={bg:"#f5f8f0",line:"#d7deea",ink:"#21324a",blue:"#27446e",green:"#228d5c",red:"#c43f52",orange:"#d97706",white:"#fff"},Ls=[{name:"低 L",px:"189×259",width:6,old:80.55,now:83.43},{name:"中 M",px:"378×518",width:10,old:86.13,now:86.48},{name:"高 H",px:"756×1036",width:18,old:66.29,now:86.89}];function zn(t,h,o,d,p=de.ink,u=12,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function _0({level:t,ratio:h}){const o=R.useRef(null),d=R.useRef({level:t,ratio:h});return d.current={level:t,ratio:h},R.useEffect(()=>{const p=o.current;if(!p)return;let u;try{u=kn(p,620,330)}catch{return}const f=()=>{const g=Ls[d.current.level],c=d.current.ratio;u.clearRect(0,0,620,330),u.fillStyle=de.bg,u.fillRect(0,0,620,330),zn(u,"同一个物体始终位于画面宽度的 "+Math.round(c*100)+"%",310,28,de.ink,14,"center"),[{x:28,title:"标准 RoPE：整数位置继续变大",color:de.red},{x:322,title:"Normalized RoPE：相对位置固定",color:de.green}].forEach((P,k)=>{u.fillStyle=de.white,u.strokeStyle=P.color,u.lineWidth=2,u.fillRect(P.x,54,270,182),u.strokeRect(P.x,54,270,182),zn(u,P.title,P.x+135,46,P.color,11,"center");const W=P.x+18,M=76,F=234,$=128;u.fillStyle="#d9e8f2",u.fillRect(W,M,F,$*.52),u.fillStyle="#9eb48d",u.fillRect(W,M+$*.52,F,$*.48);for(let C=0;C<g.width;C+=1){const ne=W+C*F/(g.width-1);u.strokeStyle=k===0&&d.current.level===2&&C>=10?"rgba(196,63,82,.5)":de.line,u.lineWidth=1,u.beginPath(),u.moveTo(ne,M),u.lineTo(ne,M+$),u.stroke()}const X=W+c*F;u.fillStyle=de.orange,u.fillRect(X-10,M+70,20,48),u.fillStyle=de.white,u.fillRect(X-6,M+82,12,5);const ae=Math.round(c*(g.width-1)),E=2*c-1;zn(u,k===0?"i = "+ae+(d.current.level===2?"（训练外风险）":""):"x̂ = "+E.toFixed(2),P.x+135,226,k===0?d.current.level===2?de.red:de.blue:de.green,11,"center")}),u.fillStyle=de.line,u.fillRect(58,270,210,13),u.fillRect(352,270,210,13),u.fillStyle=d.current.level===2?de.red:de.blue,u.fillRect(58,270,210*g.old/90,13),u.fillStyle=de.green,u.fillRect(352,270,210*g.now/90,13),zn(u,"WM 1.0 AUC@30 "+g.old.toFixed(2),58,306,d.current.level===2?de.red:de.blue,11),zn(u,"WM 2.0 AUC@30 "+g.now.toFixed(2),352,306,de.green,11),p.classList.add("is-ready")},y=bn(p,f,()=>{});return f(),y},[]),R.useEffect(()=>{const p=o.current;if(!p)return;let u=p.getContext("2d");if(!u)return;const f=Ls[t];u.clearRect(0,0,620,330),u.fillStyle=de.bg,u.fillRect(0,0,620,330),zn(u,"同一个物体始终位于画面宽度的 "+Math.round(h*100)+"%",310,28,de.ink,14,"center"),[{x:28,title:"标准 RoPE：整数位置继续变大",color:de.red},{x:322,title:"Normalized RoPE：相对位置固定",color:de.green}].forEach((y,g)=>{u.fillStyle=de.white,u.strokeStyle=y.color,u.lineWidth=2,u.fillRect(y.x,54,270,182),u.strokeRect(y.x,54,270,182),zn(u,y.title,y.x+135,46,y.color,11,"center");const c=y.x+18,S=76,P=234,k=128;u.fillStyle="#d9e8f2",u.fillRect(c,S,P,k*.52),u.fillStyle="#9eb48d",u.fillRect(c,S+k*.52,P,k*.48);for(let M=0;M<f.width;M+=1){const F=c+M*P/(f.width-1);u.strokeStyle=g===0&&t===2&&M>=10?"rgba(196,63,82,.5)":de.line,u.beginPath(),u.moveTo(F,S),u.lineTo(F,S+k),u.stroke()}const W=c+h*P;u.fillStyle=de.orange,u.fillRect(W-10,S+70,20,48),u.fillStyle=de.white,u.fillRect(W-6,S+82,12,5),zn(u,g===0?"i = "+Math.round(h*(f.width-1))+(t===2?"（训练外风险）":""):"x̂ = "+(2*h-1).toFixed(2),y.x+135,226,g===0?t===2?de.red:de.blue:de.green,11,"center")}),u.fillStyle=de.line,u.fillRect(58,270,210,13),u.fillRect(352,270,210,13),u.fillStyle=t===2?de.red:de.blue,u.fillRect(58,270,210*f.old/90,13),u.fillStyle=de.green,u.fillRect(352,270,210*f.now/90,13),zn(u,"WM 1.0 AUC@30 "+f.old.toFixed(2),58,306,t===2?de.red:de.blue,11),zn(u,"WM 2.0 AUC@30 "+f.now.toFixed(2),352,306,de.green,11)},[t,h]),r.jsx("canvas",{ref:o,width:620,height:330})}const F0=()=>{const[t,h]=R.useState(0),[o,d]=R.useState(.05),p=Ls[t];return r.jsxs("div",{className:"resolution-rebuild",children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"WorldMirror 要接受不同分辨率和视图数；整数位置会让高分辨率推理进入训练外坐标。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"固定同一物体的相对位置，切换 L/M/H 或移动物体，比较整数索引与归一化坐标。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"Normalized RoPE 把“位置外推”改成固定区间内的重新采样，因此跨分辨率更稳定。"})]})]}),r.jsx("div",{className:"resolution-levels",role:"tablist","aria-label":"选择论文分辨率",children:Ls.map((u,f)=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===f,className:t===f?"selected":"",onClick:()=>h(f),children:[r.jsx("strong",{children:u.name}),r.jsx("span",{children:u.px})]},u.name))}),r.jsx(_0,{level:t,ratio:o}),r.jsxs("label",{className:"resolution-position-control",children:[r.jsx("span",{children:"物体相对横向位置"}),r.jsxs("strong",{children:[Math.round(o*100),"%"]}),r.jsx("input",{type:"range",min:5,max:95,value:Math.round(o*100),onChange:u=>d(Number(u.target.value)/100)})]}),r.jsxs("section",{className:"resolution-causal-chain",children:[r.jsxs("div",{children:[r.jsx("span",{children:"标准坐标"}),r.jsxs("strong",{children:["索引随网格扩大：i=",Math.round(o*(p.width-1))]}),r.jsx("small",{children:t===2?"进入训练外位置，旧模型高分辨率退化明显":"当前档位仍接近训练范围"})]}),r.jsx("i",{children:"→"}),r.jsxs("div",{children:[r.jsx("span",{children:"归一化坐标"}),r.jsxs("strong",{children:["x̂=",(2*o-1).toFixed(2)]}),r.jsx("small",{children:"分辨率变化时，同一相对位置保持可比"})]})]}),r.jsxs("div",{className:`feedback ${t===2?"good":""}`,children:[t===2?"高分辨率是最能看出因果的状态：WorldMirror 1.0 AUC@30 为 66.29，2.0 为 86.89。":"在 L/M 档两代差距较小；切到 H 才能看到位置外推问题被放大。"," 数字来自 Table 12，不由滑杆计算。"]}),r.jsxs("div",{className:"resolution-protocol-note",children:[r.jsx("strong",{children:"协议边界："}),r.jsx("span",{children:"相机姿态 AUC 使用 Table 12 的 L=189×259；Table 11 点图低档另为 182×252，不能混写。"})]}),r.jsx(Ln,{tableId:"table-12"}),r.jsx(Ln,{tableId:"table-11"})]})},al=[{id:"adapt",order:"A",title:"领域适配",short:"先建立关键帧潜空间与相机控制",introduced:"Keyframe-VAE、Plucker rays 与相机条件适配器",inherited:"预训练视频扩散骨干的开放域生成先验",ability:"相机能够沿指定轨迹生成清晰关键帧"},{id:"memory",order:"B",title:"记忆中训",short:"再让多条轨迹共享同一个世界",introduced:"GGM 全局几何记忆与 SSM++ 局部检索记忆",inherited:"关键帧生成与相机控制",ability:"回访同一区域时，结构与纹理不再各自漂移"},{id:"distill",order:"C",title:"DMD 后蒸馏",short:"最后把成熟教师压缩成四步学生",introduced:"冻结教师、少步学生与分布匹配目标",inherited:"相机控制、GGM 与 SSM++ 的完整能力",ability:"WorldStereo 2.0 的扩散采样被压缩为四步"}],ku=["adapt","memory","distill"];function G0(t){if(t.length===0)return{kind:"idle",title:"等待编排",text:"依次点击三张阶段卡，构造一条训练课程。每个选择都会立即改变能力继承图。"};if(t[0]==="distill")return{kind:"bad",title:"教师尚未成熟",text:"先蒸馏只会压缩一个还不会稳定控制相机、也没有跨轨迹记忆的教师，缺陷会一起被压进四步学生。"};if(t[0]==="memory")return{kind:"bad",title:"参考关系不稳定",text:"记忆模块需要稳定的目标视角与关键帧表示。相机控制尚未建立时，检索帧和目标帧难以形成可靠对应。"};if(t.length>=2&&t[0]==="adapt"&&t[1]==="distill")return{kind:"warn",title:"压缩得太早",text:"学生可以继承相机控制，但尚未学到 GGM 与 SSM++，四步生成仍会在多轨迹回访时漂移。"};const h=t.every((o,d)=>o===ku[d]);return h&&t.length<3?{kind:"good",title:"前置关系正确",text:t.length===1?"相机控制已经就位。下一段应加入跨轨迹记忆。":"控制与记忆已经就位。现在可以压缩成熟教师的采样步数。"}:h?{kind:"success",title:"课程闭环完成",text:"控制 -> 记忆 -> 蒸馏：每一段都继承前一段能力，最终得到带完整记忆分支的四步 WorldStereo 2.0。"}:{kind:"bad",title:"能力继承断裂",text:"当前顺序破坏了论文的前置关系。撤回最后一步，先建立控制，再引入记忆，最后做蒸馏。"}}const L0=()=>{const[t,h]=R.useState([]),o=R.useMemo(()=>G0(t),[t]),d=al.filter(g=>!t.includes(g.id)),p=g=>h(c=>c.includes(g)?c:[...c,g]),u=()=>h(g=>g.slice(0,-1)),f=t.length===al.length,y={control:t[0]==="adapt",memory:t[0]==="adapt"&&t[1]==="memory",speed:t.join(",")===ku.join(",")};return r.jsxs("div",{className:"training-builder",children:[r.jsxs("div",{className:"training-builder-head",children:[r.jsxs("div",{children:[r.jsx("span",{children:"训练课程编排器"}),r.jsx("strong",{children:"让能力按前置关系逐段继承"})]}),r.jsxs("div",{children:[r.jsxs("b",{children:[t.length,"/3"]}),r.jsx("small",{children:"已放入阶段"})]})]}),r.jsx("div",{className:"training-stage-pool","aria-label":"可选训练阶段",children:al.map(g=>{const c=t.includes(g.id);return r.jsxs("button",{type:"button",disabled:c,className:c?"used":"",onClick:()=>p(g.id),children:[r.jsx("i",{children:g.order}),r.jsxs("span",{children:[r.jsx("strong",{children:g.title}),r.jsx("small",{children:g.short})]}),r.jsx("b",{children:c?"已编排":"加入课程"})]},g.id)})}),r.jsxs("section",{className:"training-sequence","aria-live":"polite",children:[r.jsxs("header",{children:[r.jsx("span",{children:"当前课程"}),r.jsxs("div",{children:[r.jsx("button",{type:"button",onClick:u,disabled:t.length===0,children:"撤回一步"}),r.jsx("button",{type:"button",onClick:()=>h([]),disabled:t.length===0,children:"重新编排"})]})]}),r.jsx("div",{className:"training-sequence-track",children:[0,1,2].map(g=>{const c=al.find(S=>S.id===t[g]);return r.jsxs(wr.Fragment,{children:[r.jsxs("article",{className:c?"filled":"",children:[r.jsxs("span",{children:["阶段 ",g+1]}),r.jsx("strong",{children:(c==null?void 0:c.title)??"等待选择"}),r.jsx("small",{children:(c==null?void 0:c.ability)??"从上方加入一个尚未使用的阶段"})]}),g<2?r.jsx("i",{"aria-hidden":"true",children:"->"}):null]},g)})})]}),r.jsxs("div",{className:"training-ability-rail",children:[r.jsxs("div",{className:y.control?"on":"",children:[r.jsx("i",{}),r.jsx("span",{children:"相机控制"}),r.jsx("small",{children:y.control?"可继承":"未建立"})]}),r.jsxs("div",{className:y.memory?"on":"",children:[r.jsx("i",{}),r.jsx("span",{children:"跨轨迹记忆"}),r.jsx("small",{children:y.memory?"可继承":"等待控制"})]}),r.jsxs("div",{className:y.speed?"on":"",children:[r.jsx("i",{}),r.jsx("span",{children:"四步采样"}),r.jsx("small",{children:y.speed?"完整学生":"等待成熟教师"})]})]}),r.jsxs("div",{className:`training-diagnosis ${o.kind}`,children:[r.jsx("strong",{children:o.title}),r.jsx("p",{children:o.text})]}),f?r.jsx("div",{className:"training-stage-inspector",children:t.map((g,c)=>{const S=al.find(P=>P.id===g);return r.jsxs("article",{children:[r.jsxs("span",{children:["0",c+1," · ",S.title]}),r.jsxs("p",{children:[r.jsx("b",{children:"本段引入："}),S.introduced]}),r.jsxs("p",{children:[r.jsx("b",{children:"继承："}),S.inherited]})]},g)})}):r.jsxs("p",{className:"training-builder-hint",children:["剩余可选：",d.map(g=>g.title).join("、")||"无","。这里没有分数，错误顺序用于暴露能力依赖。"]})]})},oe={ink:"#21324a",blue:"#27446e",green:"#228d5c",red:"#c43f52",orange:"#d97706",purple:"#7c3aed",brown:"#92400e",white:"#ffffff"};function H0({width:t=560,height:h=240,animate:o=!1,draw:d}){const p=R.useRef(null),u=R.useRef(d);return u.current=d,R.useEffect(()=>{const f=p.current;if(!f)return;let y;try{y=kn(f,t,h)}catch{return}let g=null;const c=W=>{u.current(y,W),f.classList.add("is-ready"),o&&(g=requestAnimationFrame(c))},S=()=>{g===null&&(g=requestAnimationFrame(c))},P=()=>{g!==null&&cancelAnimationFrame(g),g=null},k=bn(f,S,P);return()=>{P(),k()}},[t,h,o,d]),r.jsx("canvas",{ref:p,width:t,height:h})}function sn(t,h,o,d,p=oe.ink,u=14,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function A0(t,h,o,d=!0){t.strokeStyle=d?oe.green:oe.red,t.lineWidth=4,t.strokeRect(h-30,o-24,60,48),t.fillStyle=d?"#dcfce7":"#fee2e2",t.fillRect(h-26,o-20,52,40)}function dl(t,h,o=oe.blue,d=4,p=[]){t.strokeStyle=o,t.lineWidth=d,t.setLineDash(p),t.beginPath(),h.forEach(([u,f],y)=>y?t.lineTo(u,f):t.moveTo(u,f)),t.stroke(),t.setLineDash([])}const Oo={常规:{n:9,note:"从中心视点向外补充普通新视角。",condition:"不绑定对象，覆盖通用盲区。",color:oe.blue,path:[[62,226],[142,196],[205,151],[310,177],[390,122],[506,88]]},环绕:{n:5,note:"围绕显著物体补足侧面与背面。",condition:"先检测可绑定对象，再生成环绕候选。",color:oe.green,path:[[62,226],[140,194],[185,126],[205,68],[305,54],[365,91],[414,122]]},重建感知:{n:10,note:"由欠观察区域反向提出下一批相机。",condition:"依赖重建反馈，可能迭代多轮。",color:oe.purple,path:[[62,226],[142,201],[230,218],[315,191],[370,136],[430,77],[505,68]]},漫游:{n:3,note:"沿可导航区域走向街道或走廊远端。",condition:"依赖 NavMesh，不绑定单个物体。",color:oe.orange,path:[[62,226],[112,139],[170,85],[260,84],[336,114],[414,84],[506,88]]},航拍:{n:8,note:"抬高相机补充平台、屋顶与俯视观察。",condition:"碰撞风险升高时动态减小俯仰。",color:oe.brown,path:[[62,226],[142,184],[224,142],[302,106],[392,75],[486,50]]}},gu=[{title:"场景语义与 NavMesh",short:"把可走区域从画面里分离出来",body:"VLM/场景解析提供对象和任务语义，点云与 NavMesh 把墙体、障碍和可导航区域变成规划约束。",evidence:"论文描述场景感知轨迹系统；具体工程步骤参考知乎文章的模块解读。"},{title:"均匀采样候选",short:"先铺开多种可能路线",body:"在可导航区域上均匀取候选点，形成多个方向与长度不同的折线路径，避免一开始就押注单一路线。",evidence:"均匀采样属于第三方文章对 WorldNav 工程流程的解释。"},{title:"Ray-casting 筛碰撞",short:"让穿墙路线立即出局",body:"从候选相机向下一节点发射检测线，与障碍相交的候选标红并淘汰，只保留可通行路线。",evidence:"这是工程讲解，不代表论文报告了碰撞召回率或全局最优保证。"},{title:"双向贪心连接",short:"起点和目标同时向中间靠拢",body:"从起点与目标两端选择当前可连接节点，逐步拼出一条连续路线；它是启发式连接，不是端到端学习规划器。",evidence:"双向贪心来自知乎文章的模块细节说明。"},{title:"尾部修剪与相机回放",short:"删除多余折返，再按折线逐段运行",body:"删去目标附近的冗余尾段，得到最终折线。相机按每段真实长度推进，并在拐点切换朝向。",evidence:"五类路线与最大数量来自论文表 1；修剪流程来自第三方工程解读。"}];function V0(t,h){const o=t.slice(1).map((u,f)=>Math.hypot(u[0]-t[f][0],u[1]-t[f][1])),d=o.reduce((u,f)=>u+f,0);let p=Qe(h,0,1)*d;for(let u=0;u<o.length;u+=1){if(p<=o[u]||u===o.length-1){const f=o[u]===0?0:p/o[u],y=t[u],g=t[u+1];return{x:y[0]+(g[0]-y[0])*f,y:y[1]+(g[1]-y[1])*f,angle:Math.atan2(g[1]-y[1],g[0]-y[0])}}p-=o[u]}return{x:t[0][0],y:t[0][1],angle:0}}function yu(t,h,o,d,p){t.save(),t.translate(h,o),t.rotate(d),t.fillStyle="rgba(39,68,110,.12)",t.beginPath(),t.moveTo(12,0),t.lineTo(62,-24),t.lineTo(62,24),t.closePath(),t.fill(),t.fillStyle=p,t.strokeStyle=oe.ink,t.lineWidth=1.5,t.beginPath(),t.roundRect(-14,-9,28,18,4),t.fill(),t.stroke(),t.fillStyle=oe.white,t.beginPath(),t.arc(4,0,5,0,Math.PI*2),t.fill(),t.restore()}function vu(t,h,o,d,p,u){t.fillStyle="#7f8f7a",t.beginPath(),t.moveTo(h,o),t.lineTo(h+d,o-16),t.lineTo(h+d,o+p-u),t.lineTo(h,o+p),t.closePath(),t.fill(),t.fillStyle="#aab7a3",t.beginPath(),t.moveTo(h,o),t.lineTo(h+22,o-u),t.lineTo(h+d+22,o-u-16),t.lineTo(h+d,o-16),t.closePath(),t.fill(),t.fillStyle="#93a18d",t.beginPath(),t.moveTo(h+d,o-16),t.lineTo(h+d+22,o-u-16),t.lineTo(h+d+22,o+p-u-16),t.lineTo(h+d,o+p-u),t.closePath(),t.fill(),t.strokeStyle="#56645a",t.lineWidth=1.5,t.strokeRect(h,o,d,p)}function Y0(t){t.clearRect(0,0,560,300),t.fillStyle="#eef3f7",t.fillRect(0,0,560,300),t.fillStyle="#dce8d2",t.beginPath(),t.moveTo(28,258),t.lineTo(198,52),t.lineTo(532,91),t.lineTo(488,268),t.closePath(),t.fill(),t.strokeStyle="#afc0aa",t.lineWidth=1;for(let h=0;h<7;h+=1){const o=h/6;t.beginPath(),t.moveTo(28+460*o,258+10*o),t.lineTo(198+334*o,52+39*o),t.stroke()}for(let h=1;h<6;h+=1){const o=h/6;t.beginPath(),t.moveTo(28+170*o,258+-206*o),t.lineTo(488+44*o,268+-177*o),t.stroke()}t.fillStyle="rgba(34,141,92,.12)",t.beginPath(),t.moveTo(52,236),t.lineTo(211,73),t.lineTo(506,105),t.lineTo(458,248),t.closePath(),t.fill(),vu(t,214,118,72,56,27),vu(t,356,163,78,48,22)}const $0=()=>{const[t,h]=R.useState("漫游"),[o,d]=R.useState(0),p=R.useRef(performance.now()),u=Oo[t],f=gu[o],y=c=>{p.current=performance.now(),d(c)},g=c=>{p.current=performance.now(),h(c),d(0)};return r.jsxs("div",{className:"trajectory-lab trajectory-planner",children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么学"}),r.jsx("p",{children:"相机轨迹决定 WorldStereo 会生成哪些新观察；五类轨迹分别处理通用覆盖、物体背面、重建盲区、远端和俯视结构。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"先切换任务，再逐层查看候选、碰撞淘汰、连接和最终回放。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"五类任务不是同一折线换颜色，而是目标对象、覆盖形态和执行条件都不同。"})]})]}),r.jsx("div",{className:"trajectory-task-switch",role:"tablist","aria-label":"选择 WorldNav 轨迹任务",children:Object.keys(Oo).map(c=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===c,className:t===c?"selected":"",onClick:()=>g(c),children:[r.jsx("strong",{children:c}),r.jsxs("span",{children:["最多 ",Oo[c].n," 条"]})]},c))}),r.jsx("div",{className:"trajectory-stage-tabs",role:"group","aria-label":"逐步查看 WorldNav 规划过程",children:gu.map((c,S)=>r.jsxs("button",{type:"button",className:`${o===S?"selected":""} ${o>S?"complete":""}`,onClick:()=>y(S),children:[r.jsx("i",{children:S+1}),r.jsxs("span",{children:[r.jsx("strong",{children:c.title}),r.jsx("small",{children:c.short})]})]},c.title))}),r.jsxs("div",{className:"trajectory-planner-stage",children:[r.jsx(H0,{height:300,animate:!0,draw:(c,S)=>{const P=yt(Qe((S-p.current)/(o===4?2600:950),0,1));if(Y0(c),c.strokeStyle="#97aa92",c.lineWidth=1.2,[[50,226],[126,184],[182,110],[300,74],[340,126],[470,68],[505,88]].forEach(([k,W],M,F)=>{M<F.length-1&&(c.beginPath(),c.moveTo(k,W),c.lineTo(F[M+1][0],F[M+1][1]),c.stroke()),c.fillStyle=M===0?oe.blue:"#8fa58b",c.beginPath(),c.ellipse(k,W,5,3,0,0,Math.PI*2),c.fill()}),sn(c,"斜俯三维 NavMesh",34,30,oe.green,12),sn(c,"立体障碍",250,118,oe.white,10,"center"),sn(c,"立体障碍",394,161,oe.white,10,"center"),c.strokeStyle="rgba(39,68,110,.28)",c.setLineDash([4,4]),c.beginPath(),c.moveTo(505,88),c.lineTo(505,43),c.stroke(),c.setLineDash([]),sn(c,"远端目标高度",516,47,oe.blue,9,"right"),A0(c,u.path[u.path.length-1][0],u.path[u.path.length-1][1],o===4&&P>.9),t==="常规")[[118,184],[170,224],[280,62],[470,205]].forEach(([k,W])=>{c.strokeStyle=oe.blue,c.lineWidth=2,c.beginPath(),c.moveTo(62,226),c.lineTo(k,W),c.stroke(),c.fillStyle=oe.blue,c.beginPath(),c.arc(k,W,5,0,Math.PI*2),c.fill()}),sn(c,"从中心向多个方向铺开",286,48,oe.blue,11,"center");else if(t==="环绕")c.strokeStyle=oe.green,c.lineWidth=3,c.beginPath(),c.ellipse(252,125,94,66,0,0,Math.PI*2),c.stroke(),c.fillStyle=oe.orange,c.fillRect(230,103,44,44),sn(c,"绑定对象",252,129,oe.white,9,"center");else if(t==="重建感知"){c.strokeStyle=oe.purple,c.lineWidth=3,c.setLineDash([5,4]),c.beginPath(),c.arc(470,78,42,0,Math.PI*2),c.stroke(),c.setLineDash([]),sn(c,"覆盖空洞",470,82,oe.purple,10,"center");for(let k=0;k<4;k+=1)c.strokeStyle="rgba(124,58,237,"+(.22+k*.12)+")",c.beginPath(),c.moveTo(350+k*18,150-k*15),c.lineTo(470,78),c.stroke()}else if(t==="漫游"){const k=[506,88];c.save(),c.strokeStyle="rgba(217,119,6,.46)",c.lineWidth=1.5,c.setLineDash([5,5]),[[84,244],[162,244],[286,244]].forEach(([W,M])=>{c.beginPath(),c.moveTo(W,M),c.lineTo(k[0],k[1]),c.stroke()}),c.setLineDash([]),[[342,106,34,48],[406,96,25,34],[454,91,17,24]].forEach(([W,M,F,$])=>{c.strokeStyle="rgba(217,119,6,.62)",c.strokeRect(W,M,F,$)}),c.fillStyle=oe.orange,c.beginPath(),c.arc(k[0],k[1],5,0,Math.PI*2),c.fill(),c.restore(),sn(c,"沿可走区域望向远端",520,38,oe.orange,11,"right")}else{c.strokeStyle=oe.brown,c.lineWidth=2;for(let k=0;k<4;k+=1)c.strokeRect(94+k*96,78+k*18,68,48);sn(c,"抬高视点，补屋顶与平台",310,42,oe.brown,11,"center"),c.fillStyle="rgba(146,64,14,.12)",c.beginPath(),c.moveTo(488,50),c.lineTo(430,168),c.lineTo(540,168),c.closePath(),c.fill()}if(o>=1&&([u.path,[[62,226],[178,190],[252,126],[382,80],[506,88]],[[62,226],[118,112],[248,116],[372,174],[506,88]]].forEach((W,M)=>{const F=o===2&&M>0?Qe(P*1.4-(M-1)*.38,0,1):o>2&&M>0?1:0;c.save(),c.globalAlpha=M===0?1:1-F*.58,dl(c,W,M===0?o>=3?u.color:"#6f86a3":F>0?oe.red:"#91a4bd",M===0?3.5:2.5,[8,6]),c.restore()}),o===1&&sn(c,"所有候选先保持虚线，不提前宣布赢家",310,280,oe.blue,12,"center")),o>=2&&([{point:[252,126],threshold:.2,label:"穿过障碍"},{point:[372,174],threshold:.58,label:"碰撞边界"}].forEach(({point:W,threshold:M,label:F})=>{const $=o>2?1:Qe((P-M)/.22,0,1);if($<=0)return;const[X,ae]=W;c.save(),c.globalAlpha=$,c.strokeStyle=oe.red,c.lineWidth=3,c.beginPath(),c.moveTo(X-8,ae-8),c.lineTo(X+8,ae+8),c.moveTo(X+8,ae-8),c.lineTo(X-8,ae+8),c.stroke(),sn(c,F,X,ae+22,oe.red,8,"center"),c.restore()}),sn(c,o===2?P<.5?"Ray-casting：先淘汰候选 B":"继续淘汰候选 C":"两条碰撞路线已移除",348,218,oe.red,11)),o>=3){const k=Math.max(2,Math.floor(u.path.length/2));o===3&&(dl(c,u.path.slice(0,k+1),oe.blue,4,[8,6]),dl(c,u.path.slice(k),oe.green,4,[8,6])),sn(c,"起点 →",74,251,oe.blue,11),sn(c,"← 目标",488,34,oe.green,11,"right")}if(o===4){dl(c,u.path,"#d7deea",8),dl(c,u.path,u.color,4);const k=V0(u.path,P);yu(c,k.x,k.y,k.angle,u.color),sn(c,P>.96?"抵达目标，折线朝向已完整回放":"按分段长度移动，拐点同步转向",280,282,P>.96?oe.green:u.color,12,"center")}else yu(c,u.path[0][0],u.path[0][1],Math.atan2(u.path[1][1]-u.path[0][1],u.path[1][0]-u.path[0][0]),u.color)}}),r.jsxs("section",{className:"trajectory-stage-detail","aria-live":"polite",children:[r.jsxs("span",{children:["第 ",o+1," 层 · ",t,"任务"]}),r.jsx("h5",{children:f.title}),r.jsx("p",{children:f.body}),r.jsxs("dl",{children:[r.jsxs("div",{children:[r.jsx("dt",{children:"任务用途"}),r.jsx("dd",{children:u.note})]}),r.jsxs("div",{children:[r.jsx("dt",{children:"执行条件"}),r.jsx("dd",{children:u.condition})]}),r.jsxs("div",{children:[r.jsx("dt",{children:"证据边界"}),r.jsx("dd",{children:f.evidence})]})]}),r.jsxs("div",{className:"trajectory-stage-actions",children:[r.jsx("button",{type:"button",onClick:()=>y(Math.max(0,o-1)),disabled:o===0,children:"上一步"}),r.jsx("button",{type:"button",className:"primary",onClick:()=>y(o===4?4:o+1),children:o===4?"重播最终路线":"下一层"})]})]})]}),r.jsx("div",{className:"feedback good",children:"五类路线及“最大数量”来自论文表 1；均匀采样、Ray-casting、双向贪心与尾部修剪采用知乎文章的工程讲解视角，不被表述为论文证明的全局最优算法。"}),r.jsx(Ar,{mediaType:"官方架构图",src:"/images/official-stage-nav.webp",title:"WorldNav 五类轨迹在真实三维场景中的分布",caption:"官方图把常规、环绕、重建感知、漫游与航拍轨迹叠加在真实场景上。可用它核对上方 NavMesh 教学动画与实际三维轨迹之间的对应关系。",alt:"WorldNav 五类相机轨迹官方示意图",sourceUrl:"https://github.com/Tencent-Hunyuan/HY-World-2.0",sourceLabel:"腾讯混元官方仓库素材 ↗"}),r.jsx(Ln,{tableId:"table-1"})]})},z0=`# HY-World 2.0 教程修改记录\r
\r
本文档统一记录教程的人工优化版本。后续每次产生实质修改时，都应在顶部追加一个新版本，说明修改范围、依据、验证结果和待审查事项。\r
\r
每个版本必须包含“模块变更明细”：逐项写出模块编号、模块名称、组件文件、新增或调整的具体内容，以及需要审查的状态变化。若没有修改运行模块，也必须明确写“无模块变更”，不能只写笼统的功能概述。\r
\r
## V0.49「镜界巡检·星图映写姬」\r
\r
日期：2026-08-16\r
\r
### 修改目标\r
\r
- 调整首章动画标签与任务卡，避免标签遮挡主体，并让四种输入卡具有更明确的可点击感和选中状态。\r
- 修正 2.1 的焦距错误表达、放大 2.2 的坐标与场景标签，并把 2.3 的平面路线底图升级为具有地面透视、立体障碍和远端高度的三维 NavMesh 场景。\r
- 把 5.2 重做为一张从左到右、再进入下一行的大结构图；输出头使用各自的小型视觉预览，只有问题候选被退回，正常候选通过检查。\r
- 把 6.1 重做为“主场景 + 墙面放大镜 + 天空放大镜”，让体素降采样、普通增密、掩码剪枝与非天空增密的职责可以直接从画面读出。\r
- 让 7.2 的外部谱系矩阵在一屏内完成比较，把 7.3 的 Table 14 与跨论文记录合并为同一位置的双视图，并在第 8 章新增可演示的完整更新日志模块。\r
\r
### 模块变更明细\r
\r
- 调整模块 1.2“四阶段造物管线”的动画标签，样式文件为 \`src/styles/paper.css\`。\r
- 将“独立场景”标签从画布左上角移动到右下角，将动画状态提示移到左下角，避免标签覆盖阶段标题、路径说明或关键帧连线；移动端同步使用相同角落分工。\r
- 美化模块 1.3“生成与重建双路线总图”，组件为 \`src/modules/hy-mission-planner.tsx\`，样式为 \`src/styles/paper.css\`。\r
- 为文本、单图、多视图和视频加入 \`T / ▣ / ▦ / ▶\` 识别符号；输入任务卡增加稳定高度、悬停抬升、选中描边与生成/重建颜色区分，卡片文字不再只靠普通标题表达可点击性。\r
- 调整模块 2.1“全景故障擦除实验”，组件为 \`src/modules/hy-panorama.tsx\`。\r
- “相机参数不可靠”不再用类似鱼眼镜头的红色弧线泛化表达，而是在同一 ERP 地标上叠加正确建筑落点与错误 FoV 梯形投影；宽化轮廓、四个局部位移箭头和“轮廓与 ERP 地标错位”共同说明错误焦距如何放大投影宽度。\r
- 调整模块 2.2“全景数据二维分布地图”，样式为 \`src/styles/paper.css\`。\r
- 纵轴文字取消反向旋转；地图高度由 330px 增至 370px，标题、轴标签、十二类场景标签、污染提示、图例和说明文字均增大，避免坐标含义只能靠近距离辨认。\r
- 调整模块 2.3“WorldNav 五层规划回放”，组件为 \`src/modules/hy-trajectory.tsx\`。\r
- 规划画布新增斜俯地面、透视网格、半透明 NavMesh 区域、两个有顶面和侧面的立体障碍、椭圆深度节点与远端目标高度辅助线；候选路线和相机仍使用原规划状态，不以新的三维装饰替代路径证据。\r
- 重做模块 5.2“一次重建，五类几何产物”，组件为 \`src/modules/hy-architecture.tsx\`。\r
- 输入行固定按 \`RGB -> Pose -> K -> Depth -> Shared Transformer\` 从左到右播放，随后用向下转折进入下一行；共享骨干再横向连接 Camera、Pointmap、Depth、Normal 与 3DGS 五个输出头，形成一张连续结构图。\r
- 五个输出头新增小型视觉预览：Camera 显示回投影框与漂移轮廓，Pointmap 显示连续点面与离群点，Depth 显示连续深度层，Normal 显示朝向块与局部翻转，3DGS 显示房间轮廓和高斯点。\r
- Camera、Pointmap、Normal 使用教学坏候选，检查时标记问题并退回；Depth 与 3DGS 使用正常候选，绿色扫描后显示“可交付”，不再让所有输出都暗示需要丢弃。\r
- 保留醒目边界：巡检是解释各输出应检查什么的教学动画，不是论文新增的自动质量检查网络，也不代表论文报告了上述坏候选比例。\r
- 重做模块 6.1“3DGS 配方逐步重建实验”，组件为 \`src/modules/hy-composition.tsx\`。\r
- 新增五步因果进度条：画质上限、先减体积、找回细节、删除冗余、限制错误增密；点击 Table 9 配方时，已完成、当前和未到达步骤使用不同状态。\r
- Canvas 改为斜俯三维建筑主场景，右侧同时提供墙面细节和天空区域两个放大镜；体素降采样减少墙面网格，普通增密恢复网格并增加天空漂浮点，MaskGaussian 减少冗余，完整配置在保留细节的同时把天空漂浮点压到最低教学状态。\r
- 五次切换加入 620ms 渐入动画；Table 9 的高斯数量、PSNR、SSIM 与 LPIPS 数值保持不变，画面中的纹理密度和漂浮点数量继续只承担机制解释。\r
- 调整模块 7.2“模型能力进化图鉴”，组件为 \`src/modules/hy-model-evolution.tsx\`。\r
- “对比其它谱系”固定为 HY-World 2.0、GenEx、video2world、Marble 1.0 四列，外部视图取消横向滚动并压缩表头、日期和状态字体；HY 谱系在窄屏仍允许必要的内部滑动。\r
- 调整模块 7.3“协议内分簇图与跨论文工程记录”，组件为 \`src/modules/hy-performance-compare.tsx\`。\r
- 在“显存与时间”协议顶部新增“本文 Table 14 / 其它模型公开记录”分段控件；本文视图保留视图数选择、配置分簇柱状图和原表，外部视图在相同位置显示显存、秒级墙钟与 FPS 三组横条，不再在 Table 14 下方重复追加整块内容。\r
- 两个视图继续严格隔离协议：跨论文 GB/GiB 不换算，FPS 不倒数，VGGT 仍注明只覆盖骨干，未报告显存保持未报告。\r
- 新增模块 8.2“版本星轨与完整更新日志”，组件为 \`src/modules/hy-update-log.tsx\`，并注册到 \`src/modules/registry.tsx\`、写入 \`src/data/tutorial.ts\`。\r
- 最近三个大型版本以 V0.49、V0.48、V0.47 卡片展示，点击后切换别名、修改焦点、具体模块列表和演示说明；完整 \`TUTORIAL_CHANGELOG.md\` 通过 Vite raw import 直接读取，默认折叠，需要追溯时展开，不再维护一份容易过期的复制文本。\r
\r
### 事实与教学边界\r
\r
- 2.1 的正确落点、错误 FoV 梯形和位移箭头是投影错误的教学示意，不是论文报告的相机标定误差样本或角度数值。\r
- 2.2 的类别位置仍是教学分布地图；字体放大不改变其“不是论文样本统计”的边界。\r
- 2.3 的透视地面与立体障碍用于说明 NavMesh、障碍和远端目标存在高度关系，不声称论文输出了本教程绘制的网格或具体三维坐标。\r
- 5.2 的通过/退回状态只用于区分质量检查结果；论文 Figure 12 证明共享骨干与多输出头，不证明教程中的统一巡检流程或坏候选类型频率。\r
- 6.1 的放大镜严格复述 Table 9 配方因果，纹理格数和漂浮点个数不是论文测量值；真实定量结果仍以可展开 Table 9 为准。\r
- 7.2 的一屏矩阵描述能力覆盖与证据状态，不产生跨任务排名；7.3 的双视图只合并界面位置，不混合不兼容协议。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，69 个模块完成转换。\r
- 浏览器逐项检查 5.2、6.1、7.2、7.3 与 8.2：桌面端结构、动画状态和文字均可辨认，外部谱系矩阵无需横向滑动，效率双视图正常切换。\r
- 390px 移动端检查中，文档、5.2 结构图、7.2 外部矩阵与 8.2 更新日志的 \`scrollWidth\` 均未超过容器宽度；浏览器控制台无警告或错误。\r
- paper-skill 输出结构校验通过：8 个章节、19 个主动模块、8 个双模块章节、21 个组件 ID 全部注册。\r
- 仓库 \`npm run validate\`、\`npm run catalog\`、\`npm run validate:pr -- main\` 与 \`npm run build:paper -- hy_world_2_0\` 全部通过；单篇教程已重新构建到 \`site/papers\`。\r
- 单篇构建前精确停止了占用 \`esbuild.exe\` 的 4174 Vite 预览进程；构建完成后已在 \`http://127.0.0.1:4174/\` 恢复预览并再次确认页面标题与访问状态。\r
\r
### 审查重点\r
\r
- 1.2/1.3：确认“独立场景”位于右下角且不遮挡说明，四种输入卡的可点击性和当前选择足够明确。\r
- 2.1：选择“相机参数不可靠”并从 0% 拖到 100%，确认错误区域表达的是 FoV 宽化与 ERP 地标错位，而不是无关的鱼眼变形。\r
- 2.2/2.3：确认坐标轴方向、标签字号与透视 NavMesh 可直接读懂，路线和障碍不会被三维底图遮挡。\r
- 5.2：播放完整流程，确认 RGB/先验按行接入，Depth 和 3DGS 通过，Camera/Pointmap/Normal 才退回，并且边界提示始终可见。\r
- 6.1：依次切换五个配方，确认墙面和天空放大镜分别回应细节与漂浮物问题，指标值没有被动画视觉量替换。\r
- 7.2/7.3：确认外部谱系一屏完成，Table 14 与其它模型记录通过分段按钮互斥显示。\r
- 8.2：确认三个版本卡可以切换，完整 Markdown 日志默认折叠且展开后可滚动审查。\r
\r
## V0.48「万象归航·星图验收姬」\r
\r
日期：2026-08-16\r
\r
### 修改目标\r
\r
- 统一整篇教程的初始状态、章节总结图标、下拉框边框、展开提示、焦点状态与移动端排布。\r
- 把 2.2 从单维度散点示意改成真正的二维数据分布地图，并减少 2.3 漫游场景中大色块对路线的遮挡。\r
- 把 5.2 从一次点击后静态解锁输出，重做为“输入证据逐项接入 -> 共享空间理解 -> 五头分流 -> 逐项验收”的连续动画。\r
- 把 7.3 的跨论文工程记录改成显存、秒级墙钟时间与 FPS 三组严格比例条形图，同时保留不可直接排名的协议警告。\r
- 扩充第 8 章的最终总结、外部观点、轻量边界快问与隐藏式资料库；重做首屏动画，让核心矛盾在进入正文前即可读懂。\r
\r
### 模块变更明细\r
\r
- 调整全局滑动条初始状态，涉及 \`src/modules/hy-panorama.tsx\`、\`src/modules/hy-resolution.tsx\` 与 \`src/modules/exampleSlider.tsx\`。\r
- 模块 2.1 的扫描线由 50% 改为 0%；模块 5.1 的相对位置由 70% 改为控件最小值 5%；示例滑动条由 50% 改为 0%。“最左边”按每个控件允许的最小值解释，不把 5.1 强行改成其定义域之外的 0%。\r
- 调整全部章节结尾总结，数据文件为 \`src/data/tutorial.ts\`：24 个字母或数字图标全部替换为与内容对应的 emoji，例如视频、测量、路线、记忆、显式资产、证据与未知边界；总结标题与正文不变。\r
- 重做首屏新旧方法动画，组件为 \`src/modules/hy-hero.tsx\`。\r
- 传统方法侧改为三帧主体/背景逐渐错位，并在右侧绘制带缺口的红色线框房间，分别表达“视频想象会漂移”与“重建未见区域会留白”。\r
- 本文方法侧从一张稀疏观察逐步展开四张补充视图，再通过绿色共享节点凝结为带高斯点的完整线框房间；动画不再复用正文中常见的相机沿路线移动逻辑。\r
- 重做模块 2.2“全景数据二维分布地图”，组件为 \`src/modules/hy-panorama-curation.tsx\`。\r
- 横轴明确为“常见现实 -> 稀有/想象”，纵轴明确为“真实采集主导 -> 可控合成主导”；不再使用一条意义不清的分隔线表示上下区域。\r
- 场景类别由 6 类扩展为 12 类：客厅、街景、自然地貌、夜景人群、工业空间、古城遗迹、水下世界、航拍峡谷、科幻舱、浮空遗迹、巨构室内与极端视点。\r
- 切换真实、合成、清洗双源与未清洗双源时，点位按来源显示、灰化或恢复；未清洗状态额外标出“接缝被学成场景边界”和“支架被学成固定物体”。所有坐标与百分比继续标为教学映射，不是论文数据统计。\r
- 调整模块 2.3“WorldNav 五层规划回放”，组件为 \`src/modules/hy-trajectory.tsx\`。\r
- 删除漫游状态覆盖画面的黄色走廊矩形，改用三条低透明度透视引导线、递减门框和远端消失点表达“沿可走区域望向远端”；路线、障碍和候选淘汰过程保持可见。\r
- 重做模块 5.2“一次重建，五类几何产物”，组件为 \`src/modules/hy-architecture.tsx\`。\r
- 点击执行后，三张 RGB 先接入；用户勾选的 Pose、K、Depth 再按顺序接入，未选择先验始终显示为灰色“本次缺省”，随后全部已知 token 汇入共享 Global-local Transformer。\r
- 共享特征建立后，同时激活 Camera、Pointmap、Depth、Normal、3DGS 五个输出头；系统自动逐项移动检查焦点，并以小动画展示漂移位姿、离群点、无效像素、翻转法线与漂浮点被移出交付结果。\r
- 新增醒目边界说明：输出验收动画用于解释每类产物应该检查什么，不声称论文在共享骨干后新增了统一自动验收网络；Table 11 仍只展示“仅图像”和“全部先验”两个真实端点。\r
- 调整模块 7.3“协议内分簇图与跨论文工程记录”，组件为 \`src/modules/hy-performance-compare.tsx\`。\r
- 论文内 Table 14 的配置分簇柱状图保持不变；跨论文区域新增三组横向条形图：WorldMirror/Fast3R/VGGT 的峰值显存、三者的秒级墙钟记录，以及 CUT3R/π³ 的 FPS 吞吐记录。\r
- 每根条严格使用当前组原始报告值与组内最大打印数值的比例；GB 与 GiB 不互相换算，FPS 不倒数成秒，VGGT 明确标为骨干成本，CUT3R 与 π³ 的未报告显存继续显示为虚线空槽。\r
- 重做模块 8.1“结论地图与继续阅读资料库”，组件为 \`src/modules/hy-evidence-court.tsx\`。\r
- 新增四张全文总结：系统价值、技术抓手、现实边界和审慎判断；汇总论文、官方资料与两篇知乎文章中可共同支持的观点，同时把体验评价和应用判断保留为第三方意见。\r
- 保留论文报告、官方展示、第三方解读、未报告四层证据仪表盘；新增两道不计分边界快问，只检查“运行时实时不等于完整生成实时”和“生成补观察、重建拉回几何”的限定条件。\r
- 新增四组隐藏资料栏：论文与官方入口，权重/体验/许可证，相关文章与中文讲解，相关论文与比较模型。每组都带灰色点击提示、用途说明与外部链接。\r
- 调整 \`src/styles/paper.css\`：新增二维坐标轴、token 接入、输出验收、工程条形图、全文总结、边界快问和参考资料库样式；统一模块内所有 \`details\` 的 4px 圆角、边框、打开状态、悬停和键盘焦点，并补充 900/620/420px 三档响应式布局。\r
\r
### 事实与教学边界\r
\r
- 2.2 的十二类场景、二维坐标和四项百分比均是教学抽象；论文 Section 3.1 只明确真实/UE 双源数据、domain gap，以及过滤明显接缝和拍摄设备入镜。\r
- 5.2 的先验接入顺序用于播放可选条件如何进入共享骨干；五项验收动画不是论文训练或推理模块，也不产生新的质量分数。\r
- 7.3 的条形长度只对应各论文直接打印的数值，不能消除硬件、分辨率、输入规模、任务范围和 GB/GiB 单位差异。\r
- 第 8 章链接继续遵守“数字看论文、开放状态看官方仓库、产品能力看官方页面、体验判断看署名文章、许可证看全文”的证据分工。\r
\r
### 验证结果\r
\r
- 项目 TypeScript 检查与 Vite 生产构建通过，67 个模块完成转换。\r
- paper-skill 输出结构校验通过：8 个章节、18 个主动模块、7 个双模块章节、20 个组件 ID 全部注册。\r
- 仓库 \`npm run validate\`、\`npm run catalog\`、\`npm run validate:pr -- main\` 与 \`npm run build:paper -- hy_world_2_0\` 全部通过；单篇教程已重新构建到 \`site/papers\`。\r
- 浏览器完成新版首屏实际截图检查，确认传统侧的漂移/留白与本文侧的扩展观察/显式资产能够直接区分，文字未遮挡画面。\r
- 后续全页浏览器自动检查因浏览器控制环境重置而中断，重复初始化仍返回本地运行时路径错误；因此本版本不把桌面全页、移动端宽度与新控制台结果记为已通过。4174 预览服务已在仓库构建后恢复。\r
\r
### 审查重点\r
\r
- 模块 2.2：依次切换四种配方，确认纵横轴含义清楚、十二类标签没有把真实与合成误写成论文固定分布。\r
- 模块 2.3：切到“漫游”，确认透视引导线不会覆盖候选路线、障碍、远端目标和相机回放。\r
- 模块 5.2：分别以无先验、部分先验和全部先验播放；确认缺省 token 不会被错误接入，五个输出依次验收，动画结束后仍可手动点击复查。\r
- 模块 7.3：确认显存、秒数和 FPS 从不进入同一坐标组；短柱只表示原始数值更小，不自动解释为总体更优。\r
- 模块 8.1：检查两道快问不计分，四组资料默认折叠，展开后所有链接用途和证据层级均清楚。\r
\r
## V0.47「星轨校准·镜界巡游使」\r
\r
日期：2026-08-16\r
\r
### 修改目标\r
\r
- 修复 1.2 WorldStereo 相机没有沿曲线运行的问题，并把四个曲线取景点与四张目标关键帧建立可见映射。\r
- 让 2.1 的三种全景故障在同一场景中具有明确、局部、可追踪的视觉症状，消除重复绘制场景造成的背景素材泄漏。\r
- 深化 2.2 数据策展因果链，规范 2.3 候选路线从全虚线到逐条淘汰再到最终实线的状态顺序。\r
- 正式定义 SSM++，重做 5.2 的主操作，并调研其它前馈三维重建论文的显存与时间记录。\r
- 跨论文效率数据只作为带完整条件的工程记录；不同硬件、分辨率、视图数、测量范围和单位不进入同一比例图。\r
\r
### 模块变更明细\r
\r
- 修复模块 1.2“四阶段造物管线”，组件 \`src/modules/hy-creation-pipeline.tsx\`。\r
- 新增三次贝塞尔曲线位置与切线计算；WorldStereo 相机的位置使用曲线点，朝向使用曲线导数，不再以起点到终点的直线插值代替曲线运动。\r
- 在曲线上设置 K1-K4 四个关键帧取景点；每个点使用虚线与箭头连接到对应目标帧，动画推进时依次变为紫色，明确“路径上的相机位姿 -> 目标关键帧”的对应关系。\r
- 四张目标帧继续使用同一运动主体的横向位移表达视差；曲线、相机、取景点与帧卡使用同一动画进度。\r
- 重做模块 2.1“全景故障擦除实验”，组件 \`src/modules/hy-panorama.tsx\`。\r
- 场景底图现在只绘制一次；扫描线左侧叠加修复机制提示，右侧只叠加故障层，不再分别绘制两套完整素材，因此不会在背景露出第二套山体、建筑或主体。\r
- “相机参数不可靠”增加两侧几何拉伸、弯曲边缘、焦距误差文字和局部位移箭头；症状集中在输入映射层。\r
- “潜空间左右断开”增加左右边缘不同颜色/地形、红色周期断边和跨边界关系线；明确 ERP 两端本应相邻。\r
- “解码后亮度跳变”增加冷暗/暖亮色块、双侧亮度带与边界竖线；明确 Pixel Blending 只处理像素空间可见接缝。\r
- 扫描线继续完整支持 0%-100%；0% 完整显示故障，100% 完整显示修复，中间状态在同一场景中局部比较。\r
- 丰富模块 2.2“全景数据配方显微镜”，组件 \`src/modules/hy-panorama-curation.tsx\`。\r
- 在四项相对指标之外新增“来源门 -> 质量门 -> 学到的先验 -> 生成时表现”四段因果链。\r
- 每种数据配方现在都具体说明哪些来源进入、污染是否拦截、模型会学到什么，以及推理时可能出现什么结果。\r
- 清洗双源状态突出真实外观、稀有语义和几何标签的互补；未清洗双源状态突出接缝、支架和设备轮廓会成为错误捷径。\r
- 所有百分比继续明确为教学抽象；论文只报告双源策展、domain gap 与过滤明显 stitching artifacts / 相机设备入镜，没有公开固定配比。\r
- 修正模块 2.3“WorldNav 五层规划回放”，组件 \`src/modules/hy-trajectory.tsx\`。\r
- 均匀采样阶段三条候选路线统一使用虚线，主候选不再提前变成实线或宣布胜出。\r
- Ray-casting 阶段按动画进度先后标红候选 B 与 C，增加“穿过障碍”“碰撞边界”原因和红色 X；被淘汰路线逐渐降低透明度。\r
- 双向连接阶段幸存路线仍为双色虚线；只有最终尾部修剪与相机回放阶段才绘制灰色底线和任务色实线。\r
- 补全模块 3.2“GGM × SSM++ 双记忆实验”，组件 \`src/modules/hy-memory.tsx\`。\r
- 新增 \`SSM++ = Improved Spatial-Stereo Memory\` 正式定义，与 GGM 并列解释，不再只在下拉词条中一笔带过。\r
- 新增“目标相机查询 -> 3D FoV 评分 -> 选择性检索 -> 空间配对”四步说明。\r
- Canvas 中增加三张历史视角候选与 \`31% / 82% / 18%\` 教学相关性排序，选中的中间帧进入检索-目标横向配对，形成 \`2W\` 并共享时间索引 \`t\` 后送入主 DiT。\r
- 上述百分比只表达“选择最相关关键帧”，不是论文阈值或模型输出；论文事实锚定 Section 5.2.2、Figure 10-11 与 Table 8。\r
- 完全重做模块 5.2“一次重建，五类几何产物”，组件 \`src/modules/hy-architecture.tsx\`。\r
- 删除“相机估计 / 表面恢复 / 资产交付”三个抽象任务页签，改为一个固定、可理解的真实委托：把三张室内照片交付为可进入 WorldLens 的几何资产。\r
- 多视图 RGB 始终必需；用户勾选当前已有的 Pose、K、Depth 后点击“执行重建”，主路径依次显示统一编码、共享 Global-local Transformer 和专用解码。\r
- 一次执行会同时解锁 Camera、Pointmap、Depth、Normal、3DGS 五类产物；用户点击产物卡查看每个输出头为何需要独立格式、监督或训练阶段。\r
- 无先验与全部先验状态分别高亮 Table 11 的两个真实端点；部分先验只说明约束作用，不插值虚构 Acc. / Comp. 数字。\r
- 扩展模块 7.3“协议内分簇图与跨论文工程记录”，组件 \`src/modules/hy-performance-compare.tsx\`。\r
- 论文内 Table 4、Table 12、Table 14 继续按原始数值和零基线绘制；进入效率页时默认切换到 32 视图，便于与 Fast3R 的 32 视图记录并列阅读。\r
- 新增 HY-World 2.0：H20、32 视图、518×378、BF16 单卡，15.10 GB/卡、2.11 s。\r
- 新增 Fast3R：A100、32 视图、512×384，13.25 GiB、0.509 s；单位保留 GiB。\r
- 新增 VGGT：H100 + FlashAttention v3、20 帧、336×518，特征骨干 5.58 GB、0.31 s；明确 DPT 头平均另需 0.03 s 与 0.2 GB/帧。\r
- 新增 CUT3R：A100、KITTI 视频深度、512×144，16.58 FPS，峰值显存未报告。\r
- 新增 π³：A800、KITTI 视频深度，57.4 FPS；表中未单列分辨率和峰值显存，保持未报告。\r
- 跨论文记录不绘制共同柱高，不把 FPS 倒数为单场景秒数，不把骨干成本冒充完整多头重建成本。\r
- 更新 \`src/data/tutorial.ts\`：重写 1.2、2.1、2.2、2.3、3.2、5.2、7.3 的标题或描述，以及第 7 章协议边界结论。\r
- 更新 \`src/styles/paper.css\`：新增数据因果链、双记忆定义与流程、固定重建委托、执行路径、五输出产物、跨论文工程表及 900/620/420px 响应式样式。\r
- 更新 \`REFERENCES.md\`：新增四篇外部论文链接、表号、原始效率记录和不可比协议说明。\r
\r
### 验证结果\r
\r
- 项目 TypeScript 与 Vite 生产构建通过，67 个模块完成转换。\r
- 桌面端 1.2 截图确认：K1-K4 位于橙色贝塞尔曲线上，分别连接四张目标帧；相机位于曲线末端并按曲线切线转向。\r
- 2.1 的 range 仍为 \`min=0\`、\`max=100\`；50% 潜空间断边状态中左侧只显示修复提示，右侧只显示断边故障，没有第二套背景素材泄漏。\r
- 2.3 候选阶段截图确认三条路线全部为虚线；Ray-casting 中两条失败路线按顺序标红并显示碰撞原因。\r
- 3.2 切换到 GGM + SSM++ 后，界面同时显示 GGM 粗点云、三候选相关性、检索/目标 \`2W\` 配对、主 DiT 和稳定门框/砖纹结果。\r
- 5.2 接入 Pose + Depth 并执行后，五个输出头全部解锁；反馈明确部分先验没有 Table 11 插值数值。\r
- 7.3 效率页显示五条跨论文记录；页面外层无横向溢出，工程表在自身区域内提供横向滚动。\r
- \`390×844\` 视口下文档 clientWidth / scrollWidth 均为 \`375 / 375\`，所有已展开模块均无模块级横向溢出；5.2 与 3.2 的流程自动改为单列。\r
- 全新浏览器标签页重新加载后控制台无 error、warning 或 warn；编辑过程中删除再重建 5.2 文件产生的旧 Vite HMR 记录不在新页面复现。\r
\r
### 审查重点\r
\r
- 审查 1.2：相机必须始终贴合曲线，朝向在弯曲处发生变化；K1-K4 与目标帧的连接不能错位。\r
- 审查 2.1：三种故障必须能直接对应输入映射、潜空间周期边界、解码像素空间，不得重新出现全背景叠画。\r
- 审查 2.3：阶段 2 与阶段 4 的幸存路线仍应为虚线，只有阶段 5 可以显示实线执行路线。\r
- 审查 3.2：SSM++ 的选择性检索、直接进入主 DiT、横向 2W 拼接和共享时间索引必须与论文原文一致。\r
- 审查 5.2：用户应能回答“为什么一次前向需要共享骨干，又为什么仍保留五个输出头”。\r
- 审查 7.3：任何外部显存/时间数字都必须同时显示硬件、输入、分辨率或未报告状态和测量范围，不得产生跨论文总排名。\r
\r
---\r
\r
## V0.46「万象重铸·真意显形领域」\r
\r
日期：2026-08-16\r
\r
### 修改目标\r
\r
- 对用户点名的 1.2、1.3、2.1、2.2、2.3、3.2、4.2、5.1、5.2、6.1、7.3 做教学目的重构，不再以“有动画或有按钮”作为完成标准。\r
- 为 11 个核心模块加入统一学习契约：明确“为什么学”“本次操作”“应得判断”，让交互前就能知道它要证明什么。\r
- 所有模块继续遵守论文证据边界：教程视觉用于解释因果，论文原值、协议、指标方向和未报告状态不由动画计算或补写。\r
\r
### 模块变更明细\r
\r
- 重做模块 1.2“四阶段造物管线”，组件 \`src/modules/hy-creation-pipeline.tsx\`。\r
- WorldNav 场景新增多条候选路线、红色穿墙淘汰线、逐段移动相机和动态视锥，动画过程从“沿一条线移动”改为“铺开候选 -> 淘汰碰撞 -> 沿互补路线补盲区”。\r
- WorldStereo 场景删除四张近似静态缩略图；改为同一橙色运动主体在四个目标视角中的横向位置从 18% 变化到 82%，同时保留固定地标产生视差，四帧区别无需阅读文字即可辨认。\r
- 保留每阶段官方图片抽屉与论文边界；四步仍只指 WorldStereo 关键帧生成器。\r
- 调整模块 1.3“生成与重建双路线总图”，组件 \`src/modules/hy-mission-planner.tsx\`。\r
- 新增高对比度“输入任务卡可点击”入口，可依次预览四条输入路径；输入卡改为紧凑 2×2 布局，减少空白。\r
- 收窄路径图最小宽度、阶段卡和共享核心尺寸；桌面与手机端均取消外层横向溢出。\r
- WorldMirror 2.0 继续作为两条路线共同汇合核心，共享落点独立放在下方，不再遮挡路径画面。\r
- 完全重做模块 2.1“全景故障擦除实验”，组件 \`src/modules/hy-panorama.tsx\`。\r
- 删除抽象三节点方框图；在同一 ERP 场景中构造“错误相机投影、潜空间左右断开、解码后像素亮度跳变”三种可见故障。\r
- 扫描线范围由 8%-92% 改为完整 0%-100%；0% 显示完整故障，100% 显示完整修复，中间状态同步比较主体和左右边界。\r
- 明确隐式映射、Circle Padding、Pixel Blending 分别位于输入映射、扩散潜空间和解码像素空间，不能互相替代。\r
- 完全重做模块 2.2“全景数据配方显微镜”，组件 \`src/modules/hy-panorama-curation.tsx\`。\r
- 删除由通用方框拼出的伪照片和六个样本判断卡；改为真实单源、合成单源、清洗双源、未清洗双源四种训练分布配方。\r
- 同一操作联动语义覆盖、现实外观、几何标签和污染风险，并显式显示接缝捷径与设备入镜污染。\r
- 教学百分比明确标为相对关系示意；论文事实只保留双源数据、domain gap 与质量过滤，不冒充公开配比。\r
- 强化模块 2.3“WorldNav 五层规划回放”，组件 \`src/modules/hy-trajectory.tsx\`。\r
- 常规轨迹增加中心放射覆盖；环绕轨迹突出绑定对象和闭环；重建感知轨迹突出覆盖空洞与多次回访；漫游突出长走廊远端；航拍突出高度与俯视覆盖。\r
- 五种模式不再只是折线形状和颜色略有不同；最终相机仍按每段真实长度移动并在拐点转向。\r
- 完全重做模块 3.2“GGM × SSM++ 双记忆实验”，组件 \`src/modules/hy-memory.tsx\`。\r
- 新增术语定义：GGM = Global-Geometric Memory，是从目标相机渲染的 360° 粗点云几何锚点，不是通用 token 缓存。\r
- 交互改为无记忆、仅 GGM、仅 SSM++、GGM + SSM++ 四态消融；同一房间中的门框漂移、墙角位置、砖纹和门牌细节随状态改变。\r
- 动画结论直接对应两种记忆分工：GGM 守全局坐标与粗结构，SSM++ 检索相关历史帧补局部纹理。\r
- Table 8 的 16.13、20.94、19.83、21.63 等数值继续作为论文配置证据，不由四态动画计算。\r
- 调整模块 4.2“从多步教师到四步学生”，组件 \`src/modules/hy-dmd-lab.tsx\`。\r
- 在分布曲线实验前新增蒸馏动机和过程：成熟教师定义目标分布、少步学生产生偏差样本、\`s_real - s_fake\` 校准学生。\r
- 明确为什么 DMD 必须在控制与记忆训练之后，以及“WorldStereo 四步”与“完整系统 712 秒”之间的边界。\r
- 完全重做模块 5.1“同一物体的跨分辨率坐标实验”，组件 \`src/modules/hy-resolution.tsx\`。\r
- 让同一橙色物体始终处于画面相对横向位置，用户可切换 L/M/H 并移动物体；左右同步显示标准整数索引与 \`[-1,1]\` 归一化位置。\r
- 高分辨率状态明确标出标准索引的训练外风险，并联动 Table 12 的 AUC@30：WorldMirror 1.0 为 66.29，2.0 为 86.89。\r
- 保留 Table 11 与 Table 12 的低分辨率尺寸差异提示，避免跨表混写。\r
- 完全重做模块 5.2“任务驱动的 Any-Modal 重建台”，组件 \`src/modules/hy-architecture.tsx\`。\r
- 删除从左到右点击抽象架构节点的操作；改为相机估计、表面恢复、3DGS 资产交付三个具体问题。\r
- 用户按当前可用条件接入 Pose、K、Depth；多视图 RGB 始终必需，统一 token、共享 Transformer 和对应任务头形成一条可解释路径。\r
- 解释共享骨干为何复用跨视图空间特征、多个头为何保留不同输出格式与监督，以及 3DGS 头为何在第二阶段单独训练。\r
- Table 11 只展示“仅图像”和“全部先验”两个真实端点，部分先验组合不插值虚构结果。\r
- 完全重做模块 6.1“3DGS 配方逐步重建实验”，组件 \`src/modules/hy-composition.tsx\`。\r
- 删除最大高斯预算和最低 PSNR 的抽象阈值寻优；改为按 Table 9 五个真实配置逐步查看 6M 基线、体素降采样、自适应增密、MaskGaussian 和完整配置。\r
- 主画面同时表现墙面高频细节与天空漂浮物：降采样导致砖缝消失，普通增密恢复细节但产生天空漂浮物，最终非天空增密与 MaskGaussian 同时控制两类问题。\r
- 每一步固定显示高斯数、PSNR、SSIM、LPIPS 原值；完整配置明确为减少约 77% 高斯、PSNR 下降 0.153 dB、LPIPS 增加 0.006 的有损取舍。\r
- 修正模块 7.3“严格零基线模型分簇图”，组件 \`src/modules/hy-performance-compare.tsx\`。\r
- 删除最低 18% 视觉保底和低优指标反向映射；所有柱高严格等于“原始数值 / 当前指标最大已报告值”。\r
- AUC、PSNR、SSIM 等高优指标仍是长柱更好；AbsRel、LPIPS、显存、时间保持原始方向，短柱更好。\r
- OOM 继续使用灰色纹理，不映射为任何数值；柱顶保留论文原值，协议间不构造总分。\r
- 调整 \`src/data/tutorial.ts\`：重写上述模块标题、描述、第 4 章蒸馏桥接和第 7.3 图表口径。\r
- 调整 \`src/styles/paper.css\`：新增统一学习契约、故障擦除、数据配方、双记忆、DMD 动机、坐标实验、任务架构、3DGS 配方及严格比例图样式；补充 900/620/420px 响应式规则。\r
\r
### 验证结果\r
\r
- TypeScript 与 Vite 生产构建通过，67 个模块完成转换。\r
- 浏览器桌面端页面宽度为 1265px，页面 scrollWidth 同为 1265px；模块 1.3 外框宽 949px，scrollWidth 同为 949px。\r
- 390×844 手机视口下页面 clientWidth / scrollWidth 均为 375px；1.3 外框为 279/279px，2.1、2.2、3.2、5.2、6.1、7.3 均无模块级横向溢出。\r
- 2.1 的 range 元素明确为 min=0、max=100；手机截图确认三层故障按钮、同场景擦除线和百分比控件均可读。\r
- 1.3 切到视频后正确显示“视频 -> 世界重建”，并保持多视图/视频跳过前三阶段的分流解释。\r
- 3.2 切到 GGM + SSM++ 后反馈为“全局几何锚点与局部相关视角分工协作”。\r
- 5.2 切到资产交付后激活 3DGS head，并说明先冻结几何参数再训练该头。\r
- 6.1 切到完整配置后显示 1.381M、25.023、0.747、0.215 及有损取舍说明。\r
- 7.3 相机与深度页签实测：AUC@30 61.68 / 86.48 对应 71.3228% / 100%；AbsRel 0.151 / 0.167 / 0.445 对应 33.9326% / 37.5281% / 100%，严格与原值成比例且未反向。\r
- 新建浏览器标签页重新加载后控制台无 error 或 warning；编辑过程中产生的 Vite 热更新历史报错不在新页面复现。\r
\r
### 审查重点\r
\r
- 重点审查 1.2 WorldStereo：四帧中的橙色运动主体必须有明显横向位移，固定建筑地标不能同步平移。\r
- 重点审查 2.1：扫描线应能到达 0% 和 100%，三种故障的修复层级必须彼此不同。\r
- 重点审查 3.2：仅 GGM 应结构稳定但细节偏软，仅 SSM++ 应细节清晰但位置可能漂移，双记忆才同时稳定。\r
- 重点审查 5.1：同一相对位置在高分辨率时标准整数索引增大，归一化坐标保持不变。\r
- 重点审查 6.1：体素降采样、普通增密、MaskGaussian 与完整配置的视觉症状和 Table 9 原值必须逐项一致。\r
- 重点审查 7.3：低优指标不得反向，任何柱都不得存在非数值保底高度。\r
\r
---\r
\r
## V0.45「星海折叠·八章秘典再编」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 全文阅读知乎文章《HY-World 2.0：生成辅助重建的完整开源》，采用其“背景技术缺陷 -> 生成辅助重建 -> A/B/C/D 模块 -> 实验边界”的讲解顺序重新组织教程。\r
- 将原 10 章压缩为 8 章，减少章节切换，同时保持论文从系统动机、生成路线、WorldStereo、训练、WorldMirror、3DGS、实验到边界的顺序。\r
- 重做三个交互价值最低的模块：原 6.1 的阶段点选、原 8.2 的创新筛选卡、原 10.1 的八题判题。\r
- 重做原 10.3 性能图：每个模型现在是一簇，同一簇内显示多个已选指标；用户可分别多选模型与指标。\r
- 未增加第三方动画包。继续遵守 paper-skill 仅允许 React 与 ReactDOM 运行时依赖的限制。\r
\r
### 八章重排明细\r
\r
| 新章节 | 合并的旧内容 | 调整后的教学作用 |\r
| --- | --- | --- |\r
| 第 1 章“为什么需要生成辅助重建” | 原第 1 章 | 先比较视频生成、3DGS、Forward 3DGS 的能力边界，再看双路线系统总图 |\r
| 第 2 章“A+B：世界种子与观察路线” | 原第 2、3 章 | 把 HY-Pano 与 WorldNav 连成“先看全、再补盲区”的连续任务 |\r
| 第 3 章“关键帧与双记忆” | 原第 4、5 章 | 把 Keyframe-VAE、GGM 与 SSM++ 放在同一世界扩展阶段 |\r
| 第 4 章“训练课程” | 原第 6 章 | 保留三阶段训练与 DMD，但把静态点选改成顺序编排 |\r
| 第 5 章“WorldMirror 前馈重建” | 原第 7、8 章的架构部分 | 合并 Normalized RoPE、Any-Modal、共享骨干与多输出头 |\r
| 第 6 章“资产与运行时” | 原第 9 章 | 连续讲深度对齐、3DGS 压缩和 WorldLens 运行时 |\r
| 第 7 章“创新、代际与实验” | 原第 8 章创新模块、原第 10 章模型/性能模块 | 先连接问题与机制，再看谱系和兼容协议数据 |\r
| 第 8 章“证据边界与使用” | 原第 10 章结论模块 | 用非答题式仪表盘收束论文、官方、第三方与未报告边界 |\r
\r
### 模块变更明细\r
\r
- 调整模块 1.1“世界模型概念实验室”，组件 src/modules/hy-world-model-basics.tsx：位置保留，但新桥接文案先引入视频生成、传统 3DGS 与 Forward 3DGS 的互补缺陷。\r
- 调整模块 1.2“四阶段造物管线”，组件 src/modules/hy-creation-pipeline.tsx：由旧 1.1 顺延，作为“生成辅助重建”总览后的第一条生成路线。\r
- 调整模块 1.3“生成与重建双路线总图”，组件 src/modules/hy-mission-planner.tsx：由旧 1.2 顺延，继续保证 WorldMirror 2.0 是两条路线共享落点。\r
- 合并原第 2、3 章为新第 2 章：2.1 hy-panorama.tsx、2.2 hy-panorama-curation.tsx、2.3 hy-trajectory.tsx 依次呈现全景映射、数据策展和五类轨迹。\r
- 合并原第 4、5 章为新第 3 章：3.1 hy-keyframes.tsx 与 3.2 hy-memory.tsx 连续解释关键帧表示、GGM 全局骨架与 SSM++ 局部检索。\r
- 完全重做模块 4.1“训练课程编排器”，组件 src/modules/hy-training-stages.tsx：用户从领域适配、记忆中训、DMD 后蒸馏三张卡中构造顺序；先蒸馏、先记忆、控制后立即蒸馏等错误顺序分别显示教师不成熟、参考关系不稳和压缩过早的症状；正确顺序逐项点亮相机控制、跨轨迹记忆与四步采样能力。\r
- 调整模块 4.2“DMD 分布校准仪”，组件 src/modules/hy-dmd-lab.tsx：由旧 6.2 迁入新训练章，继续保留噪声与更新渐变动画。\r
- 合并原第 7、8 章的重建部分为新第 5 章：5.1 hy-resolution.tsx 先讲跨分辨率坐标，5.2 hy-architecture.tsx 再讲 Any-Modal 与多输出头。\r
- 合并资产处理为新第 6 章：6.1 hy-composition.tsx 讲 3DGS 数量/画质取舍，6.2 hy-worldlens-lab.tsx 讲生成后运行时。\r
- 完全重做模块 7.1“创新证据链工作台”，组件 src/modules/hy-innovation-map.tsx：从“分类筛选贡献卡”改为“选择旧问题 -> 切换连接机制 -> 闭合结果与证据”；错误连接不会计分，只解释为什么规划、记忆、重建与运行时不能互相替代；匹配后显示论文定位、证据、边界和相关图片/GIF。\r
- 调整模块 7.2“模型能力进化图鉴”，组件 src/modules/hy-model-evolution.tsx：由旧 10.2 迁入实验章，继续保持 HY-World 2.0 在首列、历代在右、外部谱系单独切换、未报告项不可点击。\r
- 完全重做模块 7.3“可筛选模型分簇性能图”，组件 src/modules/hy-performance-compare.tsx：模型是横轴簇，指标是簇内竖柱；模型和指标均支持多选且至少保留一项；全景、几何、NVS、效率四组协议分别呈现；低优指标在归一化时反向处理，使更高柱统一表示协议内相对更优；柱顶保留原始论文数值；FP32 256 视图 OOM 使用灰色纹理。\r
- 完全重做模块 8.1“证据边界仪表盘”，组件 src/modules/hy-evidence-court.tsx：删除八案得分、逐题判决和称号；改为论文报告、官方展示、第三方解读、未报告四层页签，再选择协议性能、局部效率、Marble、运行时、知乎直觉或许可证切片，直接查看结论能说到哪里。\r
- 调整公共类比组件 src/modules/hy-analogy.tsx：由 10 个章节动作改为 8 个，分别对应任务分流、全景与路线、双记忆、训练顺序、归一化坐标、资产压缩、协议比较和证据标签。\r
- 调整 src/data/tutorial.ts：重写章节 ID、模块编号、桥接文字、洞察、公式与 takeaway，使页面顺序与论文管线和从浅入深学习顺序一致。\r
- 调整 src/styles/paper.css：新增训练编排器、证据链、边界仪表盘、模型分簇图及 760/520px 响应式布局；新增元素圆角不超过 6px，窄屏改为单列。\r
- 调整 REFERENCES.md：记录知乎文章本轮采用的讲解顺序，并把模块映射更新为 8 章编号。\r
\r
### 参考资料采用与降级\r
\r
- 采用第三方文章对三类背景技术的输入、输出、优势和局限的讲解方式，以及“视频生成补观察、Forward 3DGS 拉回显式几何”的系统直觉。\r
- 采用文章对 A/B/C/D 数据流的分段顺序，用于教程章节重排。\r
- HY-Pano、WorldNav、WorldStereo、WorldMirror、3DGS 的结构和训练陈述继续回到论文与官方资料核验。\r
- 文章作者对 Marble 的观感、对工程完整度的评价、对累计误差的担忧均保留为署名第三方观点，不升级为论文结论。\r
\r
### 验证结果\r
\r
- paper-skill 结构校验通过：8 章、18 个主动模块、7 个双模块章节、20 个组件全部注册。\r
- TypeScript 与 Vite 生产构建通过，67 个模块完成转换。\r
- 浏览器完成全部 8 章渐进展开，章节标题顺序与新教程数据一致。\r
- 模块 4.1 实测“先蒸馏”会显示“教师尚未成熟”；重新编排为领域适配 -> 记忆中训 -> DMD 后蒸馏后显示“课程闭环完成”，三段能力与详细继承说明全部出现。\r
- 模块 7.1 将 HY-Pano + WorldNav 问题错误连接到 WorldStereo 时显示“机制与问题错位”；切回正确机制后显示“证据链已闭合”并展开论文支持与不能外推。\r
- 模块 7.3 初始全景图显示 3 个模型簇、每簇 3 个指标共 9 根柱；取消 CubeDiff 与 Q-Align 美学后变为 2 个模型簇、每簇 2 个指标共 4 根柱。\r
- 模块 7.3 的低优指标方向核对通过：AbsRel 0.151 的 pi3 柱高为 100%，0.167 的 WorldMirror 2.0 柱高约 95.54%；论文原值同时显示。\r
- 模块 7.3 至少保留一个指标；效率页切到 256 视图时，FP32 的显存和时间两项均显示 OOM 灰色纹理，完整 FSDP 配置显示 78.78 GB 与 17.52 s。\r
- 模块 8.1 不再包含得分、下一案、称号或连续判题；第三方页签显示知乎来源与降级说明，未报告页签显示 Marble 无统一定量协议。\r
- 浏览器控制台无 error 或 warning。\r
- 390x844 手机视口下，页面 clientWidth=375px、scrollWidth=375px；训练编排器、创新证据链、模型分簇图、证据仪表盘内部均为 clientWidth=284px、scrollWidth=284px，无横向溢出。\r
- 仓库 validate、catalog、validate:pr -- main 全部通过；单篇 build:paper -- hy_world_2_0 在停止占用 esbuild 的预览进程后通过，67 个模块完成转换。\r
- 构建完成后已恢复 http://127.0.0.1:4174/，HTTP 状态为 200，浏览器重新加载后标题与首章入口正常。\r
\r
### 审查重点\r
\r
- 重点审查 4.1：任意错误顺序都应有明确失败症状，正确顺序必须点亮三段能力。\r
- 重点审查 7.1：错配机制时结果与证据不得被错误显示为成立。\r
- 重点审查 7.3：切换模型和指标时簇数量与柱数量同步变化，至少保留一个模型和一个指标；AbsRel、LPIPS、显存和时间的柱高方向必须正确。\r
- 重点审查 8.1：页面不再出现连续答题、得分或称号。\r
\r
---\r
\r
## V0.44「镜湖止闪·秘卷显影结界」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 修复模块 2.1、7.1、9.1 等滑动或连续调节 Canvas 时的闪烁：状态变化不再重新初始化画布尺寸和观察器，而是在同一个 Canvas 上更新绘图函数并重绘当前帧。\r
- 新增统一“证据媒体抽屉”，以明显的灰色小字提示用户点击展开；论文原图、官方架构图与官方 GIF 默认收起，避免长图打断主交互。\r
- 把论文 Figure 2、Figure 12，以及全景、WorldNav、重建、Mesh、角色交互素材分配到最相关模块，不再只在页面中直接显示或放在不显眼的末尾。\r
\r
### 模块变更明细\r
\r
- 调整模块 2.1“全景三层修复扫描仪”，组件文件为 \`src/modules/hy-panorama.tsx\`：扫描线拖动只触发当前 Canvas 重绘，不再销毁和重新建立绘图上下文；新增 HY-Pano 2.0 官方架构图抽屉。\r
- 调整模块 7.1“跨分辨率位置探针”，组件文件为 \`src/modules/hy-resolution.tsx\`：分辨率与探针状态切换复用既有 Canvas，避免连续调整时出现白闪。\r
- 调整模块 9.1“高斯预算帕累托实验”，组件文件为 \`src/modules/hy-composition.tsx\`：最大高斯预算、最低 PSNR 两个滑动条改为持久 Canvas 重绘；官方轻量 Mesh GIF 改为明显的可展开抽屉。\r
- 调整模块 1.2“四任务共享路径总图”，组件文件为 \`src/modules/hy-mission-planner.tsx\`：新增论文 Figure 2 整体架构原图抽屉，用于核对生成与重建两条路径的真实连接。\r
- 调整模块 3.1“WorldNav 五层规划回放”，组件文件为 \`src/modules/hy-trajectory.tsx\`：新增官方五类轨迹三维场景图抽屉。\r
- 调整模块 8.1“Any-Modal 架构配线盘”，组件文件为 \`src/modules/hy-architecture.tsx\`：将原本直接显示的 Figure 12 改为论文原图抽屉，并新增官方多图/视频重建 GIF 抽屉。\r
- 调整模块 9.2“WorldLens 运行时实验”，组件文件为 \`src/modules/hy-worldlens-lab.tsx\`：官方角色漫游与碰撞 GIF 改为可展开抽屉。\r
- 调整公共论文证据组件 \`src/modules/hy-paper-evidence.tsx\`：新增 \`EvidenceMediaDrawer\`，统一媒体类型、标题、灰色提示、来源链接、图片说明和展开状态。\r
- 调整 \`src/styles/paper.css\`：新增证据媒体抽屉的桌面与移动端布局，抽屉圆角为 7px，展开后保留来源和证据边界说明。\r
- 调整 \`src/data/tutorial.ts\`：更新 1.2、2.1、3.1、8.1、9.1、9.2 的模块描述，明确原图/GIF 的展开位置；移除 1.3 直接渲染 Figure 2 与 8.1 直接渲染 Figure 12 的旧配置，避免同图重复出现。\r
\r
### 验证结果\r
\r
- TypeScript 与 Vite 生产构建通过，67 个模块完成转换。\r
- 浏览器对 9.1 最大高斯预算执行 20 次连续状态更新，数值从 1.5M 更新到 3.5M，Canvas 全程保持 \`is-ready\`，控制台无错误。\r
- 浏览器确认页面共有 7 个统一媒体抽屉：论文 Figure 2、论文 Figure 12、HY-Pano 官方图、WorldNav 官方图、重建 GIF、Mesh GIF、角色交互 GIF。\r
- 7 个抽屉收起时均显示“灰色提示：点击展开图片或 GIF”；逐一点击后全部进入打开状态，7 个媒体元素均可见。\r
- 桌面页面 \`clientWidth=1265px\`、\`scrollWidth=1265px\`；手机页面 \`clientWidth=375px\`、\`scrollWidth=375px\`，媒体抽屉内部 \`clientWidth=283px\`、\`scrollWidth=283px\`，无横向溢出。\r
- \`paper-skill\` 输出校验通过：10 章、19 个主动模块、6 个双模块章节、21 个组件全部注册。\r
- 仓库结构验证、目录索引生成、PR 范围检查和单篇生产构建全部通过；单篇构建转换 67 个模块。\r
- 单篇构建完成后已恢复 \`http://127.0.0.1:4174/\`，HTTP 状态为 200。\r
\r
### 审查重点\r
\r
- 连续拖动 2.1 和 9.1 的滑动条时，Canvas 应保持同一 DOM 与绘图上下文，画面连续更新且不出现白色清空帧。\r
- 每个媒体抽屉都应在收起状态显示“灰色提示：点击展开图片或 GIF”，点击后才加载可见媒体区域。\r
- 论文原图、官方架构图和官方 GIF 必须标明素材类型与来源；GIF 只展示官方案例，不替代论文指标。\r
- 8.1 的 Figure 12 只能在抽屉中出现一次，不能同时在模块顶部和底部重复渲染。\r
\r
---\r
\r
## V0.43「星轨勘界·万象量衡觉醒」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 依据知乎文章对 WorldNav 工程流程的拆解，完全重做模块 3.1：把原来的“选择盲区并组合两条路线”改为五层规划回放，降低答题感，增加机制解释与连续动画。\r
- 新增模块 9.2“WorldLens 运行时实验”，把 IBL 环境光照、碰撞代理和角色漫游拆成三种不同运动逻辑，并把官方角色交互 GIF 从 9.1 移到该模块。\r
- 新增模块 10.3“协议安全性能条形图”，覆盖全景生成、相机与深度、新视角合成、每卡显存和墙钟时间；所有数字来自论文表 4、表 12、表 14。\r
- 收窄模块 10.2 的外部比较范围：“对比其它谱系”只显示 HY-World 2.0、GenEx、video2world、Marble 1.0，不再混入 HY-World 1.5、HY-World 1.0 或 WorldMirror 1.0。\r
- 在 \`REFERENCES.md\` 新增“知乎文章模块细节采用方式”表，明确文章解释、论文证据、官方展示和教程动画之间的边界。\r
\r
### 模块变更明细\r
\r
- 调整模块 3.1“WorldNav 五层规划回放”，组件文件为 \`src/modules/hy-trajectory.tsx\`。\r
- 第 1 层显示场景语义、障碍和 NavMesh；第 2 层铺开均匀采样候选；第 3 层用 Ray-casting 命中标记淘汰穿墙路径；第 4 层用蓝/绿两端显示双向贪心连接；第 5 层执行尾部修剪后的最终折线回放。\r
- 五类任务仍保留论文表 1 的常规 9、环绕 5、重建感知 10、漫游 3、航拍 8 条最大数量，并为每类任务补充用途和执行条件。\r
- 最终相机不再从起点直线插值到终点：使用每段欧氏长度计算全路径累计距离，在拐点切换当前线段角度，视锥随朝向同步旋转。\r
- 新增模块 9.2“WorldLens 运行时实验”，组件文件为 \`src/modules/hy-worldlens-lab.tsx\`。\r
- IBL 页签让太阳、建筑明暗覆盖和地面阴影同步变化；碰撞页签同时显示被边界截停的角色与穿模红色虚影；角色页签让角色沿折线与台阶移动，并由第三人称相机持续跟随。\r
- 将 \`/images/official-interactive.gif\` 从模块 9.1 移到 9.2，避免同一素材重复出现；保留 9.1 的轻量 Mesh 官方 GIF。\r
- 调整模块 10.2“模型能力进化图鉴”，组件文件为 \`src/modules/hy-model-evolution.tsx\`。\r
- 新增严格的 \`external\` 范围集合；切换外部比较时若当前选中 HY 1.5、HY 1.0 或 WorldMirror 1.0，会自动回到 HY-World 2.0，外部矩阵固定为四个模型列。\r
- 新增模块 10.3“协议安全性能条形图”，组件文件为 \`src/modules/hy-performance-compare.tsx\`。\r
- 全景页签提供 CLIP-I、Q-Align 透视质量、Q-Align ERP 美学；相机/深度页签提供 AUC@30 与 AbsRel，并保留 π3 的 AbsRel 优于 WorldMirror 2.0 的非领先结果。\r
- NVS 页签提供 PSNR、SSIM、LPIPS；效率页签可切换 32/64/128/256 视图、每卡显存与墙钟时间，FP32 256 视图 OOM 使用灰色纹理而非虚构数值。\r
- 调整 \`src/modules/registry.tsx\`：注册 WorldLens 与性能条形图；调整 \`src/data/tutorial.ts\`：更新 3.1 描述，并新增 9.2、10.3 章节映射与桥接文字。\r
- 调整 \`src/styles/paper.css\`：新增五层规划、WorldLens、性能图、外部四列矩阵及 900/760/560px 响应式规则；所有工具卡圆角不超过 8px。\r
\r
### 参考资料采用与降级\r
\r
- 采用知乎文章中的 WorldNav 工程路径、WorldLens IBL/碰撞/角色模式，以及对 HY-Pano、WorldStereo、WorldMirror 模块关系的讲解视角。\r
- HY-Pano 的 Circle Padding / Pixel Blending、WorldStereo 的三阶段训练/GGM/SSM++/DMD、WorldMirror 的 Any-Modal/共享骨干/多输出头已由现有 1.1、2.1、4.1、5.1、6.1、6.2、8.1、8.2 覆盖，本版本不重复创建同逻辑组件。\r
- “完美重建”“物理正确”“彻底解决结构崩塌”“24GB 必然可跑完整管线”“瞬间生成”等说法均未升级为论文事实。\r
- 所有性能数字回到论文表 4、表 12、表 14；知乎文章只帮助解释模块用途，不替代实验协议。\r
\r
### 验证结果\r
\r
- TypeScript 与 Vite 生产构建通过，67 个模块完成转换。\r
- \`git diff --check\` 通过。\r
- 浏览器确认模块 3.1 的五个规划阶段均可直接切换；最终画面显示按折线分段长度移动、在拐点同步转向的相机与视锥。\r
- 浏览器确认 WorldLens 的 IBL、碰撞代理、角色漫游三个页签均能切换并完成 Canvas 动画，画布进入 \`is-ready\` 状态。\r
- 浏览器确认性能图四个协议入口依次显示 CLIP-I、AUC@30、NVS PSNR、每张 GPU 显存；256 视图 FP32 正确显示 OOM。\r
- 浏览器确认外部谱系只显示 HY 2.0、GenEx、video2world、Marble 1.0；切回历代谱系显示 HY 2.0、HY 1.5、HY 1.0、WM 1.0。\r
- 桌面端页面 \`clientWidth=1265px\`、\`scrollWidth=1265px\`；手机视口页面 \`clientWidth=375px\`、\`scrollWidth=375px\`，3.1、9.2、10.2、10.3 模块内部均无横向溢出。\r
- 浏览器控制台未记录错误。\r
- \`paper-skill\` 输出校验通过：10 章、19 个主动模块、6 个双模块章节、21 个组件全部注册。\r
- 仓库结构验证、目录索引生成、PR 范围检查和单篇构建全部通过；单篇生产构建转换 67 个模块。\r
- 单篇构建前关闭了占用 \`esbuild.exe\` 的本地预览服务，构建完成后已恢复 \`http://127.0.0.1:4174/\`，HTTP 状态为 200。\r
\r
### 审查重点\r
\r
- 模块 3.1 的最终相机必须逐段沿折线移动，并在每个拐点改变朝向；不应再出现起终点直线插值。\r
- WorldNav 的均匀采样、Ray-casting、双向贪心、尾部修剪必须继续标记为第三方工程解读，不能写成论文证明的全局最优规划算法。\r
- 模块 9.2 的“实时”只指已生成资产的运行时渲染与交互，不代表论文表 10 的 712 秒完整世界生成已实时化。\r
- 模块 10.2 的外部视图只能出现 HY-World 2.0 与三个外部参照；HY 1.5、HY 1.0、WorldMirror 1.0 仅保留在历代谱系视图。\r
- 模块 10.3 的条形图不得跨页签求和或平均；AbsRel、LPIPS、显存和时间均为越低越好，OOM 不是“模型不支持”。\r
\r
---\r
\r
## V0.42「四幕重铸·独景幻演觉醒」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完全重做模块 1.1 的视觉叙事：不再让四阶段在同一张画布上机械叠加，而是将 HY-Pano 2.0、WorldNav、WorldStereo 2.0、WorldMirror 2.0 设计成四幕独立功能动画；切换阶段时先清空 Canvas，再从零绘制当前阶段。\r
- 为四幕动画分别补入与功能对应的对象、状态变化和即时结论，避免四阶段只替换少量文字或复用同一种运动逻辑。\r
- 从腾讯混元官方项目主页新增四张阶段说明图，在对应阶段下方提供明显的可展开入口，让读者先操作动画，再按需查看真实案例和官方架构映射。\r
- 重排模块 1.2 的窄屏布局，取消依赖固定宽度内部画布的做法；在平板和手机上将输入、分流、两条路径、共享核心和输出栏逐层堆叠，处理组件越界问题。\r
- 复核动画依赖方案：\`paper-skill\` 规定运行时依赖只能是 React 与 ReactDOM，因此本版本没有增加 GSAP、Framer Motion、Three.js 或其它动画包，使用原生 Canvas、requestAnimationFrame 与 CSS 完成效果。\r
\r
### 模块变更明细\r
\r
- 调整模块 1.1“四阶段造物管线：从世界种子到三维资产”，组件文件为 \`src/modules/hy-creation-pipeline.tsx\`。\r
- HY-Pano 2.0 幕：从窄视场透视输入出发，以隐式映射曲线逐步展开 ERP 全景；左右边界用红色接缝提示，动画完成后显示循环填充与像素融合完成闭环。\r
- WorldNav 幕：绘制俯视障碍物、NavMesh 连接、三个覆盖盲区与碰撞约束；相机严格沿折线路线逐段移动，视锥随当前线段转向，盲区按抵达进度依次从红色变为绿色。\r
- WorldStereo 2.0 幕：左侧展示全景骨架与相关视角记忆，中部用四个独立去噪步显示图像由噪声变清晰，下方同步更新目标相机轨迹，右侧输出跨视角关键帧并明确“四步仅属于生成器”。\r
- WorldMirror 2.0 幕：多视图图像、位姿、内参和深度先验进入 Any-Modal token 网格；扫描线依次激活共享特征，经 WorldMirror 2.0 Backbone 后同时解锁点图、相机、深度、法线和 3DGS 输出。\r
- 四幕均使用独立绘制函数；每次阶段切换重置进度并调用 \`clearRect\` 清空 760×390 Canvas，动画时长统一为 1180ms；系统开启“减少动态效果”时直接显示最终状态。\r
- 修复 Canvas 首帧时间戳可能早于 \`performance.now()\`、进而产生负展开宽度并中断动画的问题：动画进度统一钳制在 \`0–1\`，圆角绘制工具也会拒绝负宽高与负半径。\r
- HY-Pano 2.0 的接缝状态由“红色缺陷始终保留”改为“红色接缝逐渐消退、绿色闭环边界接管”，使完成帧与“左右边界已闭环”的结论一致。\r
- 新增四个阶段证据下拉框：默认收起，摘要处用灰色小字提示“点击展开”，展开后显示对应官方说明图、中文图注和腾讯项目主页来源链接。\r
- 新增本地素材 \`public/images/official-stage-pano.webp\`、\`official-stage-nav.webp\`、\`official-stage-stereo.webp\`、\`official-stage-mirror.webp\`；README 与 \`REFERENCES.md\` 分别登记来源、用途和证据边界。\r
- 调整模块 1.2“四任务共享路径总图”的响应式样式，组件文件仍为 \`src/modules/hy-mission-planner.tsx\`：小于 760px 时改为单列流程，四输入先变两列、两条支路纵向排列、共享输出改为单列；小于 520px 时输入与每条阶段链均改为单列，箭头旋转为纵向。\r
- 调整 \`src/data/tutorial.ts\`：模块 1.1 描述改为“四个独立功能场景、切换即清空、可展开官方图”，不再使用“同一世界累积四层能力”的旧表述。\r
- 调整 \`src/styles/paper.css\`：新增动画运行指示、证据下拉框、官方图与图注样式，并重写模块 1.2 的平板/手机响应式规则。\r
\r
### 证据边界\r
\r
- 四幕 Canvas 是对论文机制的教学抽象：几何形状、场景纹理、盲区位置、token 网格和输出建筑体都不是论文真实中间特征或实验样本。\r
- 四张阶段图来自腾讯混元官方项目主页，承担“系统如何解释和展示这些阶段”的辅助说明；方法、四步采样条件、实验数字和速度仍以论文为准。\r
- WorldNav 五类轨迹是论文报告的互补启发式组合，动画中的单条路线只演示覆盖逻辑，不能解读为论文给出的唯一轨迹或全局最优规划。\r
- 统一 1180ms 动画时长是教程交互节奏，不代表任一模型的真实运行耗时；WorldStereo 的四步去噪也不代表端到端世界生成只需四步或实时完成。\r
- 模块 1.2 的窄屏堆叠只改变教程布局，不改变文本/单图走生成支路、多视图/视频直接进入共享 WorldMirror 2.0 的系统关系。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，65 个模块完成转换。\r
- 四张官方说明图均以本地 WebP 文件落库，避免运行时依赖远端图片；文件扩展名与服务器实际返回格式一致。\r
- 浏览器逐幕检查 HY-Pano 2.0、WorldNav、WorldStereo 2.0 和 WorldMirror 2.0：四个完成帧的场景对象、颜色语义和结论均不同，页签切换后旧幕内容不会残留。\r
- WorldNav 中间帧确认相机位于当前折线段上，朝向随线段斜率改变；不再从总起点直线插值到总终点。\r
- 四个证据槽均能切换到正确本地图片：Pano \`2400×889\`、Nav \`1200×556\`、Stereo \`3200×962\`、Mirror \`2400×716\`；展开状态下图片宽度受模块容器约束。\r
- 干净重载后 HY-Pano 动画正常结束为“动画完成，可继续探索”，控制台无警告或错误；红色接缝已转为绿色闭环边界。\r
- 桌面视口 \`clientWidth=1265px\`、\`scrollWidth=1265px\`，模块 1.2 任务图内部 \`scrollWidth=clientWidth\`；手机视口 \`clientWidth=360px\`、\`scrollWidth=360px\`，共享核心与输出栏均位于容器边界内。\r
- \`paper-skill\` 结构校验通过：10 章、17 个主动模块、5 个双模块章节、19 个组件全部注册。\r
- 仓库结构验证、目录生成、PR 范围检查和单篇构建全部通过；单篇构建转换 65 个模块。\r
- \`git diff --check\` 通过。\r
\r
### 审查重点\r
\r
- 点击四个页签或上一步/下一步时，旧阶段图形必须立即消失；当前画布只能包含当前阶段的对象和状态。\r
- WorldNav 相机必须沿每一段折线移动并随线段转向，不能从整条路线起点直线插值到终点。\r
- 四幕动画的主要动作必须分别是全景展开闭环、折线覆盖盲区、四步去噪与记忆合成、多模态 token 聚合与几何输出，不能退化为同一种动画模板。\r
- 四个证据下拉框应一一对应当前阶段，默认收起、提示清楚，展开后图片不应超出模块宽度。\r
- 模块 1.2 在 760px 与 520px 以下不应依赖横向滚动，也不能出现输入卡、路径节点、共享核心或输出栏越界。\r
\r
---\r
\r
## V0.41「四阶造物·双流归镜之门」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 在第一章前部新增统一的“四阶段造物管线”，通过同一世界画面的连续完善，依次解释 HY-Pano 2.0、WorldNav、WorldStereo 2.0 与 WorldMirror 2.0 分别接收什么、执行什么、增加什么能力。\r
- 重构原四任务共享路径图：删除生成支路与重建支路中重复出现的 WorldMirror 2.0，改成两条支路共同汇入唯一的共享重建核心。\r
- 将“共享落点”从右侧独立大卡改为主路径下方的横向资产输出栏，避免遮挡或挤压支路图形，并让“共享核心 → 显式资产 → WorldLens”关系更清楚。\r
- 将模块 10.2 的“查看全部参照”改为“对比其它谱系”，明确外部模型是不同技术谱系的参照，而不是同一代际序列中的更多成员。\r
\r
### 模块变更明细\r
\r
- 新增模块 1.1“四阶段造物管线：从世界种子到三维资产”，组件文件为 \`src/modules/hy-creation-pipeline.tsx\`，组件 ID 为 \`hy-creation-pipeline\`。\r
- 模块 1.1 提供四个可直接点击的阶段页签，以及“上一步 / 下一步 / 从头再看”控制；默认从 HY-Pano 2.0 开始，点击下一步依次进入 WorldNav、WorldStereo 2.0 和 WorldMirror 2.0。\r
- Canvas 使用同一场景累积四层变化：第一步展开 360° 全景，第二步绘制互补折线路径并让相机沿路径移动，第三步加入跨视角关键帧与记忆连线，第四步叠加几何轮廓、共享重建核心与可漫游资产输出。\r
- 每次阶段切换使用 820ms 缓动动画；系统减少动态效果时直接显示完成状态。阶段状态栏同步显示“已接入、正在形成、等待”。\r
- 每个阶段详情新增“接收什么、执行什么、新增什么、为什么需要”四栏说明，并附论文章节、图表或协议边界；明确四步蒸馏不等于整套系统实时生成。\r
- 未使用额外生成图片：四阶段视觉完全由 Canvas 绘制，可随步骤和状态实时变化，也避免引入新的外部素材授权问题。\r
- 原模块 1.1“四任务共享路径总图”顺延为模块 1.2，组件文件仍为 \`src/modules/hy-mission-planner.tsx\`。\r
- 模块 1.2 的生成支路现在只显示 HY-Pano 2.0、WorldNav、WorldStereo 2.0；重建支路只显示 Any-Modal 输入；两条支路右侧共同连接单一 \`WorldMirror 2.0\` 节点。\r
- 共享节点增加“生成路径 ↘ / 重建路径 ↗”双入口状态，当前任务对应入口高亮，另一入口弱化；切换文本、单图、多视图或视频时，共享节点始终保留，不再随未选支路灰显。\r
- 显式三维资产输出改为路径下方横向栏，按当前输入显示 3DGS、Mesh、视频、点图、深度、法线或相机等输出，并连接 WorldLens 实时渲染与漫游。\r
- 原模块 1.2“统一系统边界透视台”顺延为模块 1.3，组件与交互内容不变，仅调整编号以保持阅读顺序。\r
- 调整模块 10.2“模型能力进化图鉴”，组件文件为 \`src/modules/hy-model-evolution.tsx\`：范围按钮改为“对比其它谱系”，副标题改为“加入 GenEx、video2world 与 Marble 1.0”。\r
- 调整 \`src/modules/registry.tsx\`：注册新的四阶段组件；调整 \`src/data/tutorial.ts\`：新增 1.1 并更新 1.2、1.3 的标题、描述与组件映射。\r
- 调整 \`src/styles/paper.css\`：新增四阶段页签、Canvas、详情表、完成度栏、控制区及移动端响应式样式；重排共享任务图的四列两行布局、共享核心和下方输出栏。\r
\r
### 证据边界\r
\r
- 四阶段顺序对应论文世界生成路径：全景初始化、场景感知规划、关键帧世界扩展、前馈重建与三维合成。\r
- 多视图或视频世界重建不会执行前三个生成步骤，而是从 Any-Modal 输入直接进入同一个 WorldMirror 2.0；教程在动画末尾和共享路径图中均明确标注该条件。\r
- Canvas 中的房间、相机、折线路径、关键帧位置和几何轮廓是教学示意，不是论文真实中间输出或定量结果。\r
- 外部模型范围改名只改变比较语义，不修改任何模型能力状态、发表日期、来源链接或论文结论。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，65 个模块完成转换。\r
- 浏览器确认四个阶段可以按顺序前进，也可以直接点击页签；每步均同步更新 Canvas、阶段标题、四栏说明、完成度状态和下一步按钮。\r
- 浏览器确认第三步显示关键帧与跨轨迹连线，第四步显示 WorldMirror 2.0、几何轮廓和可漫游资产；“从头再看”能恢复第一步且清空已完成状态。\r
- 共享路径图中只有 1 个 \`.mission-shared-core\`，生成与重建支路内部不再包含重复的 WorldMirror 节点。\r
- 桌面端共享图 \`scrollWidth=clientWidth=949px\`，无需横向滚动；输出栏位于路径和共享核心下方，边界间距为 12px，无覆盖。\r
- 桌面页面 \`clientWidth=1265px\`、\`scrollWidth=1265px\`，无整页横向溢出。\r
- 模块 10.2 范围按钮已显示“只看 HY 谱系 / 对比其它谱系”。\r
- \`paper-skill\` 结构校验通过：10 章、17 个主动模块、5 个双模块章节、19 个组件全部注册。\r
- 仓库结构验证、目录生成、PR 范围检查和单篇构建全部通过；单篇构建转换 65 个模块。\r
- 响应式规则复核：小于 760px 时四阶段主画面切为单列，阶段页签与完成度栏切为两列；小于 520px 时四栏详情切为单列，下一步按钮独占整行，共享任务图仅在内部保留横向滚动。\r
- \`git diff --check\` 通过。\r
\r
### 审查重点\r
\r
- 模块 1.1 每次点击下一步都应在同一世界画面上增加一层能力，而不是把四步做成四张互不相关的静态图。\r
- 模块 1.2 的 WorldMirror 2.0 必须只出现一次；切换生成 / 重建任务时，双入口高亮应变化，但共享核心本身不能消失或重复。\r
- 共享资产输出栏应始终位于路径下方，不得遮挡任务卡、分流器、生成支路、重建支路或共享核心。\r
- “对比其它谱系”只用于打开外部参照列，不能暗示 GenEx、video2world 与 Marble 属于 HY-World 的历史版本。\r
\r
---\r
\r
## V0.40「同轴星环·代际共鸣启封」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 强化模块 10.2 的横向比较能力：选中任意模型能力单元格后，同时标出当前能力行与当前模型列，减少在宽矩阵中丢失比较坐标的问题。\r
- 新增“同轴对照带”，把当前能力在可见模型中的证据状态压缩为一排可切换模型卡；移动端不必反复横向滑回表头，也能连续比较同一功能。\r
- 保持证据边界不变：“未报告”仍为灰色且不可点击，状态计数只复述当前资料范围，不把不同模型目标压成统一排行榜。\r
\r
### 模块变更明细\r
\r
- 调整模块 10.2“模型能力进化图鉴”，组件文件为 \`src/modules/hy-model-evolution.tsx\`。\r
- 为当前模型表头新增列选中态，为当前能力行标题新增行选中态；同一能力行使用轻微底色，同一模型列使用细边框，交叉单元格继续使用原有蓝色强选中态。\r
- 新增动态状态汇总：随能力切换统计当前可见范围内“完整支持、局部支持、仅定性、未报告、闭源参照”的数量。\r
- 新增同轴模型按钮组：点击任一有证据模型，只切换模型、不改变当前能力；按钮立即更新详情面板、证据强度、用途、2.0 对应改进与来源链接。\r
- 同轴按钮继承矩阵证据语义：完整、局部、定性和闭源分别保留原颜色；未报告按钮禁用，并提供包含模型名、功能名和状态的读屏标签。\r
- 调整 \`src/styles/paper.css\`：新增行列聚焦、同轴对照带、七列 / 四列 / 两列响应式布局，以及长模型名自动换行规则。\r
- 调整 \`src/data/tutorial.ts\`：模块描述补充“沿同一能力轴切换历代与外部参照”的操作目标。\r
\r
### 证据边界\r
\r
- 本版本不修改任何模型能力判断、发表日期、论文指标或来源链接，只改变比较路径与视觉聚焦。\r
- 状态数量按当前“HY 谱系 / 全部参照”范围实时统计；数量不是模型排名，也不代表未报告能力不受支持。\r
- 同轴对照带与原矩阵读取相同数据，不新增教程推断或外部结论。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换。\r
- \`paper-skill\` 结构校验通过：10 章、16 个主动模块、5 个双模块章节、18 个组件全部注册。\r
- 仓库结构验证、目录生成、PR 范围检查和单篇构建全部通过；目录命令未产生新的跟踪差异。\r
- 浏览器确认从“WorldMirror 1.0 × 多视图 / 视频重建”矩阵单元格进入后，选中能力行、模型列、同轴按钮和详情标题同步更新。\r
- 浏览器确认在同轴对照带点击 HY-World 2.0 时，只切换模型，能力仍保持“多视图 / 视频世界重建”，详情面板同步切换到 2.0。\r
- 浏览器确认切换“全部参照”并选择 Marble 1.0 后，对照带显示 7 个模型，状态计数为完整 2、局部 2、定性 1、未报告 2、闭源 0；两个未报告模型保持禁用。\r
- 手机视口下，同轴对照带切为两列，长模型名正常换行；页面 \`clientWidth=375px\`、\`scrollWidth=375px\`，无整页横向溢出。\r
- \`git diff --check\` 通过。\r
\r
### 审查重点\r
\r
- 点击任意矩阵单元格后，能力行、模型列、交叉单元格和同轴对照带必须指向同一状态。\r
- 点击同轴对照带中的模型只能切换模型，不应改变当前能力；详情面板和来源链接应同步更新。\r
- “未报告”在矩阵与同轴对照带中都必须保持灰色不可点击；范围切换不得改变底层能力判断。\r
\r
---\r
\r
## V0.39「三镜择星·无题沙盘开演」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 将模块 4.1 从“关键帧取景谜题”改造成“关键帧取景沙盘”，避免读者进入章节时先看到一个失败状态并继续寻找唯一正确答案。\r
- 默认展示一个稀疏跨视角组合，再提供连续三帧、中段密集、跨视角三个预设，方便直接比较不同采样结构的取舍。\r
- 新增任务说明栏，明确固定三帧只是教学对照条件，帧数、最小间隔和首尾跨度不是论文训练超参数。\r
- 保留自由选帧能力与论文相机误差证据，使预设只是探索入口，不会替代读者对 8 个候选视角的直接操作。\r
\r
### 模块变更明细\r
\r
- 调整模块 4.1“关键帧取景沙盘”，组件文件为 \`src/modules/hy-keyframes.tsx\`。\r
- 初始选帧由连续的 \`F1 / F2 / F3\` 改为跨视角的 \`F1 / F4 / F8\`，让首次进入时直接看到稀疏关键帧覆盖整段转弯的结构。\r
- 新增三个预设按钮：“连续三帧”选择 \`F1 / F2 / F3\`，“中段密集”选择 \`F3 / F4 / F5\`，“跨视角”选择 \`F1 / F4 / F8\`。\r
- 预设与自由选帧共享同一状态：点击任一帧后，如果不再匹配预设，三个预设都会取消选中；再次点击预设可恢复对应组合。\r
- 新增取景任务栏，分成任务、目标、观察三部分：固定 3 帧概括快速转弯，减少相邻重复并覆盖较大视角变化，同时注明诊断指标仅用于教学。\r
- 删除原来的“重置为连续三帧”按钮，避免把连续帧误写成默认或标准答案。\r
- 把“组合成立 / 失败”式反馈改为覆盖结构分析：相邻组合强调局部连续性和重复观察，局部稀疏组合提示首尾不足，跨视角组合说明其教学优势。\r
- 完整选满但覆盖不足时不再使用红色错误反馈；只有满足教学稀疏与跨度条件的状态用绿色突出，其余状态保持中性说明。\r
- 将术语抽屉中的“上方谜题规则”改为“教学沙盘的固定对照条件”，继续强调论文并未规定只允许三帧。\r
- 调整 \`src/styles/paper.css\`：新增三栏任务说明、三预设分段控制和移动端单列样式；移除不再使用的重置图标按钮样式。\r
- 调整 \`src/data/tutorial.ts\`：模块标题改为“关键帧取景沙盘”，描述改为预设切换、自由改选、覆盖结构与论文证据四层任务。\r
\r
### 证据边界\r
\r
- Keyframe-VAE 去除时间压缩、选择性冻结 Cross-Attn 与 FFN、相机误差变化来自论文 WorldStereo 2.0 章节及相关消融。\r
- \`RotErr 0.762 → 0.492\`、\`ATE 2.141 → 1.768\` 是论文配置比较，越低越好；不由上方三帧教学组合计算。\r
- 8 个候选视角、角度、固定三帧、最小间隔阈值、首尾跨度阈值和三个预设均为教程设计，不是论文规定的关键帧选择算法或训练参数。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换。\r
- 浏览器确认默认“跨视角”预设选中 \`F1 / F4 / F8\`，诊断显示 3 帧已满、最小间隔 3 个候选位、首尾跨度 7 个候选位。\r
- 浏览器确认切换“连续三帧”后选中 \`F1 / F2 / F3\`，诊断同步更新为最小间隔 1、首尾跨度 2，并显示局部连续性与覆盖不足的中性说明。\r
- Canvas 初次进入时会在进入视口后完成绘制，桌面截图确认路线、相机朝向、三预设、8 个候选帧和诊断条均可见。\r
- 手机视口下，任务说明和三个预设切为单列，8 个候选帧切为两列；页面 \`clientWidth=375px\`、\`scrollWidth=375px\`，无横向溢出。\r
- 浏览器控制台无运行错误，\`git diff --check\` 通过。\r
\r
### 审查重点\r
\r
- 默认状态应为 \`F1 / F4 / F8\`，而不是连续三帧；首次进入不应出现红色失败反馈。\r
- 三个预设必须同步更新 Canvas、帧卡选中态、三项诊断、Keyframe-VAE 比较文案和反馈。\r
- 自由选帧仍应可用，且不能把预设或三帧限制表述为论文原始算法。\r
- 论文 RotErr / ATE 指标必须继续标记为独立证据，不可随教学选帧组合变化。\r
\r
---\r
\r
## V0.38「环幕炼金·双源暗房点灯」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 继续清理正文答题负担，将第 2 章两个连续判题模块分别改造成“修复前后扫描线”和“数据策展观察镜头”。\r
- 模块 2.1 不再要求读者猜测三种故障对应的修复机制，而是直接选层、拖动扫描线，在同一张图中比较修复前后。\r
- 模块 2.2 不再要求逐张作出收入 / 剔除裁决，而是按“全部、建议保留、建议过滤”三个镜头浏览样本、来源价值和污染规则。\r
- 两个模块仍保留论文证据边界：交互只解释机制和策展原则，不把教学样本数量、扫描比例或示意画面写成论文统计。\r
\r
### 模块变更明细\r
\r
- 调整模块 2.1“全景三层修复扫描仪”，组件文件为 \`src/modules/hy-panorama.tsx\`。\r
- 删除三道故障题的候选修复按钮、答对 / 答错状态、已归档计数、错误反馈与必须重新选择的流程。\r
- 保留三个故障层级页签：相机档案缺页、潜空间两端失联、解码边缘仍跳色；点击页签直接更新故障症状、观察提示和对应修复机制。\r
- 新增 \`8%–92%\` 修复前后扫描线：左侧显示修复后状态，右侧显示修复前状态，扫描线位置同步控制 Canvas 的裁切范围。\r
- 相机元数据切片对比“显式投影错位”与“条件图像 / 全景噪声在统一潜空间中学习对应”；潜空间切片对比“左右特征断开”与“周期邻接”；像素切片对比“解码后跳变”与“线性融合”。\r
- 新增三机制地图，始终同时展示隐式自适应映射、循环填充、线性像素融合所在层级；当前切片对应机制用绿色突出，其余机制保持可读但弱化。\r
- 第一次视觉复检发现扫描线会把修复前后中央文字拼接成一句，随后把状态标签分置到左右观察区，确保只混合图形，不混合说明文字。\r
- 保留论文表 4 的可展开原表与 \`CLIP-I 0.831 → 0.844\` 协议说明，强调该数字属于完整 HY-Pano 2.0，不由扫描线计算。\r
- 调整模块 2.2“全景数据双源策展镜头”，组件文件为 \`src/modules/hy-panorama-curation.tsx\`。\r
- 删除六张教学样本的裁决状态、正确计数、清空按钮、收入 / 剔除双按钮和答错提示。\r
- 新增“全部样本、建议保留、建议过滤”三个页签；切换后样本网格从 6 张筛选为对应的 3 张，并自动选择当前镜头中的第一张可见样本。\r
- 每张样本直接显示“保留”或“过滤”标签；详情面板同步解释其来源价值、污染线索、策展结论和不可外推边界。\r
- 保留双源样本架，继续说明真实拍摄提供自然光照与复杂纹理，UE 合成提供精确标签、想象场景和可控构型；来源不是保留 / 过滤的唯一标准。\r
- 调整 \`src/styles/paper.css\`：新增扫描线控制器、三机制地图、策展镜头页签、保留 / 过滤卡片状态和策展结论面板；删除旧修复答案架与裁决按钮样式。\r
- 调整 \`src/data/tutorial.ts\`：更新模块 2.1 与 2.2 的标题和描述，使操作说明从“匹配 / 裁决”转为“切换 / 扫描 / 浏览 / 比较”。\r
\r
### 证据边界\r
\r
- 隐式自适应映射、潜空间循环填充和解码后线性融合来自论文 Section 3.2。\r
- 真实高分辨率全景、UE 合成数据、接缝污染过滤与相机设备入镜过滤来自论文 Section 3.1。\r
- \`CLIP-I 0.831 → 0.844\` 来自论文 Table 4 的 I2P 定量比较，越高越好；不能归因给扫描线中的单一机制。\r
- 扫描线比例、R1-S3 样本、场景名称、缩略图和每类 3 张的数量均为教程构造；论文没有公开固定的真实 / 合成配比或这六张样本。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换。\r
- paper-skill 结构校验通过：10 个章节、16 个主动模块、5 个双模块章节、18 个已注册组件。\r
- 浏览器确认模块 2.1 三个故障层可以切换，当前层会同步更新卷宗、机制地图和 Canvas；范围控件可见、启用，初始扫描位置为 \`52%\`。\r
- 浏览器确认模块 2.2 的“建议过滤”镜头将网格从 6 张缩为 3 张：夜间商业街、室内会客厅、峡谷训练场；三张均显示过滤原因。\r
- 手机视口下，三个故障卡、三个策展镜头和样本卡均切为单列；页面 \`clientWidth=375px\`、\`scrollWidth=375px\`，无横向溢出。\r
- 桌面 \`1280×900\` 视口下，页面 \`clientWidth=1265px\`、\`scrollWidth=1265px\`；浏览器控制台无运行错误。\r
- 正文关键词复查后，集中式判决 / 答题交互只剩第 10 章证据法庭；第 1、2、6 章均已改为探索式交互。\r
- \`git diff --check\` 通过。\r
\r
### 审查重点\r
\r
- 模块 2.1 的扫描线左侧必须始终表示修复后、右侧表示修复前；拖动时不应出现文字互相拼接或 Canvas 空白。\r
- 三个故障层必须各自绑定不同层级：输入到潜空间、潜空间周期边界、解码后像素边缘，不能把三种修复写成同一作用点。\r
- 模块 2.2 的“建议保留”应同时包含真实与合成样本；“建议过滤”也应跨来源过滤污染，不能把来源直接等同于质量。\r
- 六张样本和筛选数量必须继续明确标记为教学示意，不得写成论文数据集配比。\r
\r
---\r
\r
## V0.37「无问试炼·三阶星轨展开」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 继续减少正文中的问答负担：模块 1.2 不再要求连续完成五道成立 / 不成立判断，模块 6.1 不再要求为三个故障匹配训练处方。\r
- 将模块 1.2 改造成五切片系统边界阅读器，读者点击声明即可查看论文证据、适用边界和出处，同时让 Canvas 只高亮当前关系。\r
- 将模块 6.1 改造成三阶段训练能力时间轴，读者沿训练顺序观察前置条件、引入组件、能力增量、继承能力与顺序依赖。\r
- 保留第 10 章末尾的证据问答模块；本版本只移除正文中会打断连续阅读的密集判断题。\r
\r
### 模块变更明细\r
\r
- 调整模块 1.2“统一系统边界透视台”，组件文件为 \`src/modules/hy-boundary-compare.tsx\`。\r
- 删除五条声明各自的“成立 / 不成立”双按钮、作答状态、正确计数、完成条件和重置按钮。\r
- 新增五张阅读切片卡：前三张直接标记为“论文明确支持”，后两张标记为需要纠正的常见误读；点击卡片会同步更新证据面板、论文定位和 Canvas 高亮路径。\r
- 新增“下一条边界”按钮和 \`01/05\` 当前切片计数，支持按顺序浏览，也可直接跳到任意切片。\r
- Canvas 根据当前切片分别突出稀疏输入生成、丰富观测重建、重建回流、多个专用组件和离线生成 / 实时漫游边界；未涉及的路径使用灰色弱化。\r
- 修复实时切片中“712 秒离线生成”与“离线生成 → 实时漫游”两个标签的纵向重叠，分别移到画布 \`y=62\` 与 \`y=92\`。\r
- 当切换到第五条边界时继续显示论文 Table 10 的可展开证据，不把运行时实时漫游误写成完整生成实时化。\r
- 调整模块 6.1“三阶段训练能力时间轴”，组件文件为 \`src/modules/hy-training-stages.tsx\`。\r
- 删除三个故障案例、处方选择、答对 / 答错反馈、已诊断计数与“重新诊断”按钮。\r
- 新增三个阶段页签：领域适配、中段记忆训练、后蒸馏；初始状态为领域适配，点击页签或“下一阶段”更新全部联动内容。\r
- Canvas 从左到右累积显示“相机控制 → 跨轨迹一致性 → 四步生成器”，当前阶段用阶段色突出，已经获得的能力用绿色保留，尚未到达的阶段灰显。\r
- 每个阶段新增五类信息：前置能力、本段引入、能力增量、继承能力、为什么必须按此顺序训练；另增加对应故障症状说明，帮助读者把机制与实际问题对应起来。\r
- 明确“后蒸馏”只压缩已经成熟的 WorldStereo 2.0 生成器，不负责重新学习相机控制或跨轨迹记忆，也不能外推为完整世界生成只需四步。\r
- 调整 \`src/styles/paper.css\`：为边界阅读卡、支持 / 误读状态、展开证据提示、训练时间轴头部、阶段页签、能力详情网格和症状条增加桌面与移动端样式；彻底移除旧答题样式选择器。\r
- 调整 \`src/data/tutorial.ts\`：模块 1.2 与 6.1 的标题和描述改为阅读、浏览与能力累积导向，删除“判断”“诊断”“匹配处方”等答题式要求。\r
\r
### 证据边界\r
\r
- 生成 / 重建分流、WorldMirror 作为生成基础组件、多组件系统结构来自论文 Abstract、Introduction、Figure 2 与相关章节。\r
- 712 秒来自论文 Table 10 的完整生成管线；WorldLens 的实时性只对应生成后资产的运行时渲染和交互。\r
- 三阶段训练顺序、GGM、SSM++ 与 DMD 来自论文 WorldStereo 2.0 训练描述；时间轴、能力条和症状措辞属于教程信息设计。\r
- “能力累积”表示后续阶段依赖并保留前序训练目标的教学关系，不代表论文报告了每段独立冻结后所有能力的统一量化曲线。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换。\r
- paper-skill 结构校验通过：10 个章节、16 个主动模块、5 个双模块章节、18 个已注册组件。\r
- 浏览器确认模块 1.2 第五张切片可切换为“常见误读”状态，证据内容更新为 WorldLens 与 712 秒边界，\`aria-pressed\` 同步为 \`true\`。\r
- 浏览器确认模块 6.1 可从领域适配切换到中段记忆训练和后蒸馏；每次切换均更新前置条件、引入组件、能力增量、继承能力和顺序原因。\r
- 手机视口下，训练页签与详情网格切为单列；页面 \`clientWidth=375px\`、\`scrollWidth=375px\`，无横向溢出。\r
- 桌面视口下，页面 \`clientWidth\` 与 \`scrollWidth\` 均为 \`1265px\`；浏览器控制台无运行错误。\r
- \`git diff --check\` 通过，旧的答题样式选择器已全部移除。\r
\r
### 审查重点\r
\r
- 模块 1.2 应表现为证据浏览器，不应再出现正确率、完成题数或必须回答后才能继续的状态。\r
- 点击五张边界卡时，Canvas、高亮状态、证据、边界和论文定位必须同步切换。\r
- 模块 6.1 的绿色能力条必须随阶段向右累积；后蒸馏阶段应同时显示控制、记忆与四步采样，不得把前三段画成互相替代。\r
- 正文阅读应比原版连续，只有第 10 章仍保留集中式问答与证据校验。\r
\r
---\r
\r
## V0.36「紫峰迁跃·七百二十毫秒炼成」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 为模块 6.2 增加真正连续的 Canvas 形变，噪声切换与 DMD 更新不再瞬间跳到新状态。\r
- 切换较低 / 中等 / 较高噪声时，教师与学生曲线宽度、探针位置和两条 score 箭头在 560ms 内同步渐变。\r
- 点击“执行一次更新”时，学生分布峰值在 720ms 内从当前视觉位置移动到新位置；连续点击会从尚未结束的中间状态继续，而不是先跳回旧终点。\r
- 新增过渡状态条，区分“噪声层级重塑”“学生分布沿分数差靠拢”和“恢复初始分布间距”。\r
\r
### 模块变更明细\r
\r
- 调整模块 6.2“DMD 分布校准仪”，组件文件为 \`src/modules/hy-dmd-lab.tsx\`。\r
- 重构局部 Canvas 包装器：由状态改变后单次重绘，改为按 \`requestAnimationFrame\` 驱动的三次缓出插值。\r
- 新增视觉状态 \`sigma / gap\`、过渡起点、目标、类型与序号；Canvas 每帧同步更新分布曲线、带噪样本、真实 / 伪 score 箭头和状态文字。\r
- DMD 更新时长为 720ms，噪声切换为 560ms，重置为 480ms；这些时长只用于教程动画，不是论文运行时间。\r
- 遵循系统 \`prefers-reduced-motion\` 设置：读者选择减少动态效果时直接绘制终态。\r
- 调整 \`src/styles/paper.css\`：增加 Canvas 过渡边框、三类进度条、移动端单列状态和减少动态效果规则。\r
- 调整 \`src/data/tutorial.ts\`：模块描述新增“连续形变”和“学生峰值平滑靠近”的操作说明。\r
\r
### 证据边界\r
\r
- DMD 的真实 / 伪 score、分数差和学生分布靠近教师的方向来自论文 Section 5.3。\r
- 560ms、720ms、480ms、三次缓出曲线和一维峰值移动均是教程视觉设计，不是 DMD 训练步数、采样耗时或论文优化轨迹。\r
- 噪声切换只改变教学曲线宽度与 score 示意，仍不展示论文未报告的具体扩散时间步。\r
- 四步 DiT 仍只属于 WorldStereo 2.0 生成器，完整世界生成边界保持 712 秒。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换。\r
- 浏览器逐帧采样较高噪声切换：教学 \`sigma\` 从中等噪声连续逼近 \`0.38\`，中途保持 \`running=true\`，约 640ms 后到达终态并自动关闭运行状态。\r
- 浏览器逐帧采样第一次 DMD 更新：学生间距从 \`0.7800 → 0.5363 → 0.4604 → 0.4524\` 单调缩小，约 840ms 后显示 \`1 次\`并结束动画。\r
- 连续更新测试中，第二次点击前视觉间距为 \`0.4954\`，点击后继续经过 \`0.3204 → 0.2729 → 0.2624\`，没有回跳到旧终点；计数正确增加到 \`2 次\`。\r
- 初次进入模块时不再自动播放无意义动画，状态条显示“等待一次可观察的状态变化”，\`running=false\`。\r
- 手机 \`390×844\` 视口下，Canvas 为约 \`284×151\`、宽高比 \`1.879\`；状态条切为单列，页面 \`clientWidth\` 与 \`scrollWidth\` 均为 \`375px\`。\r
- \`git diff --check\` 通过，无空白错误。\r
\r
### 审查重点\r
\r
- 噪声切换时曲线宽度必须连续变化，不能闪现终态。\r
- 执行更新时紫色学生峰值必须沿横轴平滑靠近绿色教师峰值。\r
- 连续点击时新动画应从当前中间位置继续，不得回跳。\r
- 开启减少动态效果时应直接显示终态，并保持交互可用。\r
\r
---\r
\r
## V0.35「四门汇流·双径星图展开」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 将模块 1.1 原来一次只展示一张任务卡的布局，重做为四种输入与两条系统路径同时可见的共享大图。\r
- 文本、单图、多视图和视频四张输入卡固定排列在同一张图中；点击任一输入只切换阅读焦点，不再替换整张流程图。\r
- 生成支路、重建支路、共享 WorldMirror 2.0 与显式三维输出同时保留，未经过的输入和模块统一灰显。\r
- 在大图下方增加任务目标、分流原因和使用边界三栏说明，补充每种输入真正解决的问题。\r
\r
### 模块变更明细\r
\r
- 调整模块 1.1“四任务共享路径总图”，组件文件为 \`src/modules/hy-mission-planner.tsx\`。\r
- 四张输入卡分别显示输入丰富度、任务类型和主要风险；初始状态仍为“单图”。\r
- 文本与单图高亮 \`HY-Pano 2.0 → WorldNav → WorldStereo 2.0 → WorldMirror 2.0\` 生成主链。\r
- 多视图与视频高亮 \`Any-Modal 输入 → WorldMirror 2.0\` 重建路径，并灰显生成阶段。\r
- 两条路径共同连接“显式三维资产”与 WorldLens，强调它们不是四套彼此独立的模型。\r
- 调整 \`src/styles/paper.css\`：新增横向共享图、路径灰显、输入卡状态、任务说明三栏和移动端内部横向滚动提示。\r
- 调整 \`src/data/tutorial.ts\`：更新模块标题和描述，使章节入口直接说明“大图 + 路径切换 + 灰显”交互。\r
\r
### 证据边界\r
\r
- 四种输入到生成 / 重建路径的分流来自论文 Figure 2 与系统描述。\r
- 共享大图、输入卡位置、灰显规则和列布局属于教程信息设计，不是论文原始网络图。\r
- 文本与单图共享四阶段生成主链，多视图与视频直接进入 WorldMirror 2.0；灰显只表示当前路径不经过该模块，不表示模块被删除或模型不支持其它任务。\r
- 显式资产输出名称同时参考论文与官方项目页；实验数字仍需按各子任务协议核对。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换。\r
- 浏览器确认初始“单图”状态下，四张输入卡同时存在，生成支路四个模块为高亮，重建支路两个模块为灰显。\r
- 点击“多视图”后，输入卡 \`aria-pressed\` 正确切换；生成支路整体灰显，Any-Modal 与 WorldMirror 2.0 重建支路转为高亮。\r
- 桌面 \`1280×900\` 视口下，大图容器 \`clientWidth\` 与 \`scrollWidth\` 均为 \`949px\`，完整系统图无需横向滚动。\r
- 手机 \`390×844\` 视口下，页面 \`clientWidth\` 与 \`scrollWidth\` 均为 \`375px\`；大图在 \`279px\` 内部容器中以 \`985px\` 内容宽度独立滚动，页面本身没有横向溢出。\r
- \`git diff --check\` 通过，无空白错误。\r
\r
### 审查重点\r
\r
- 四张输入任务卡必须同时可见，不能再一次只展示一张任务流程。\r
- 点击文本 / 单图时应高亮完整生成主链；点击多视图 / 视频时应高亮重建支路。\r
- 未选输入与未经过模块必须明显灰显，但文字仍应可辨认。\r
- WorldMirror 2.0 与显式三维资产必须保持为两条路径的共同落点。\r
\r
## V0.34「双铭归位·无重叠结界」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 修复模块 6.2 在学生分布收敛后，两条分布标题随峰值靠近而可能互相覆盖的问题。\r
- 修复 Canvas 底部带噪样本 \`x_t\`、\`s_real\` 与 \`s_fake\` 标签在窄间距状态下的垂直重叠风险。\r
- 缩短右下角状态提示，使桌面和手机端都能在固定画布内完整显示。\r
\r
### 模块变更明细\r
\r
- 调整模块 6.2“DMD 分布校准仪”，组件文件为 \`src/modules/hy-dmd-lab.tsx\`。\r
- 教师铭牌固定到画布左上角并增加“实线”提示；学生铭牌固定到右上角并增加“虚线”提示，不再绑定动态峰值横坐标。\r
- 带噪样本标签移动到独立的 258px 高度层，\`s_real\` / \`s_fake\` 箭头分别下移到 288px / 316px。\r
- 右下角状态由长句缩短为“分数差推动学生靠近教师 / 分数方向已接近”，字号降为 9px，避免与第二条 score 箭头冲突。\r
- 调整 \`src/styles/paper.css\`：DMD Canvas 使用 \`min(100%, 620px)\` 与 \`620 / 330\` 固定宽高比，手机端不再保留 330px 固定高度而横向压扁。\r
\r
### 证据边界\r
\r
- 本版本只调整教学图形排版，不改变 DMD 公式、交互状态、收敛规则或论文结论。\r
- “实线 / 虚线”是教程视觉编码，不是论文对真实分布与伪分布的绘图规范。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换；paper-skill 结构校验继续保持 10 章、16 个主动模块、5 个双模块章节与 18 个注册组件。\r
- 桌面端初始态截图确认教师 / 学生铭牌分别固定在左上与右上；4 次更新收敛后曲线靠近，但铭牌位置不变。\r
- 收敛态截图确认 \`带噪样本 x_t\`、\`s_real\`、\`s_fake\` 与右下状态提示分处不同垂直层，没有文字互相覆盖。\r
- 首次手机复测发现公共画布工具的内联 \`height: 330px\` 覆盖普通响应式高度；增加局部 \`height: auto !important\` 后，Canvas 从错误的 \`283×329\` 修正为约 \`283×150\`。\r
- 修正后手机端 Canvas 宽高比为 \`1.887\`，接近原始 \`620 / 330\`；浏览器内容区 \`clientWidth\` 与 \`scrollWidth\` 均为 \`375px\`，页面无横向溢出。\r
- 浏览器教程控制台无 warning 或 error。\r
- 仓库结构校验、PR 范围检查、总目录重新生成与 \`build:paper\` 单篇正式构建全部通过。\r
\r
### 审查重点\r
\r
- 收敛后左右铭牌必须保持分离，不能随曲线峰值靠近而重叠。\r
- \`x_t\`、\`s_real\`、\`s_fake\` 三层文字必须上下分开，且都在 330px 画布内。\r
- 手机端 Canvas 缩放后文字不得被边界裁切。\r
\r
## V0.33「谱系折镜·七曜参照切换器」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 为模块 10.2 新增“只看 HY 谱系 / 查看全部参照”分段切换，先聚焦代际变化，再按需加入外部模型。\r
- 修正入口文案“点击任意单元格”与未报告灰格不可点击之间的矛盾，明确只有有证据状态才能展开。\r
- 范围切换只改变可见模型列，不改变能力状态、证据强度、发表时间和原有顺序。\r
\r
### 模块变更明细\r
\r
- 调整模块 10.2“模型能力进化图鉴”，组件文件为 \`src/modules/hy-model-evolution.tsx\`。\r
- 新增谱系视图：固定显示 HY-World 2.0、HY-World 1.5、HY-World 1.0、WorldMirror 1.0，目标模型仍处于第一列。\r
- 新增全部视图：在谱系四列之后追加 GenEx、video2world 与 Marble 1.0，保持原有外部参照顺序。\r
- 当读者在全部视图选中外部模型后切回谱系视图，详情自动回到 \`HY-World 2.0 × 当前功能\`，避免详情指向已经隐藏的模型。\r
- 矩阵 ARIA 标签随范围变化，分段按钮提供 \`aria-pressed\` 状态；灰色未报告按钮继续保持原生 \`disabled\`。\r
- 调整 \`src/styles/paper.css\`：新增两段范围控件、谱系四列矩阵宽度，以及手机端单列控件和 644px 内部滚动宽度。\r
- 调整 \`REFERENCES.md\`：说明范围控件仅改变可见列，不改变比较结论。\r
\r
### 证据边界\r
\r
- 谱系与全部范围属于教程阅读工具，不是论文定义的模型分类或排名。\r
- WorldMirror 1.0 是重建分支前代，不是 HY-World 完整系统的线性代际版本；界面仍保留“重建分支前代”标签。\r
- 外部模型被隐藏时，其数据与状态没有删除或重新计算；重新切回全部视图后保持原值。\r
- “未报告”仍不等于“不支持”，无论在哪个范围都不可点击。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换。\r
- paper-skill 结构校验通过：保持 10 个章节、16 个主动模块、5 个双模块章节与 18 个已注册组件。\r
- 浏览器确认初始谱系表头依次为 \`HY 2.0 / HY 1.5 / HY 1.0 / WM 1.0\`，谱系范围有 7 个禁用“未报告”灰格。\r
- 切换全部参照后，右侧只追加 \`GenEx / video2world / Marble 1.0\`，共 7 列、15 个禁用灰格，前四列顺序不变。\r
- 选中 \`Marble 1.0 × 文本 / 单图世界生成\` 后切回谱系，详情自动回到 \`HY-World 2.0 × 文本 / 单图世界生成\`，当前功能轴保持不变。\r
- \`390×844\` 移动视口下，范围控件为单列；谱系矩阵宽 644px、全部矩阵宽 1016px，均在 283px 内部容器中独立滚动。\r
- 两种范围下浏览器内容区 \`clientWidth\` 与 \`scrollWidth\` 均为 \`375px\`，页面无横向溢出，教程控制台无 warning 或 error。\r
- 仓库结构校验、PR 范围检查、总目录重新生成与 \`build:paper\` 单篇正式构建全部通过。\r
\r
### 审查重点\r
\r
- 初始谱系视图表头必须依次为 HY 2.0、HY 1.5、HY 1.0、WM 1.0。\r
- 全部视图必须只在右侧追加 GenEx、video2world、Marble 1.0，不能改变前四列。\r
- 选中 Marble 后切回谱系，详情必须回到 HY-World 2.0 且保留当前功能轴。\r
- 两种视图中的未报告灰格都必须保持禁用；范围切换不能把灰格变成可点击。\r
- 手机端分段控件应单列，矩阵只能在自身内部横向滚动，页面不得溢出。\r
\r
## V0.32「镜语秘匣·四枚术式解封」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 为模块 4.1 新增四个默认收起的专业术语暗格，补充 Keyframe-VAE、Plücker 射线、点图条件和选择性冻结的机制直觉。\r
- 增加灰色操作提示，让读者明确知道术语可以点击展开，同时保持主谜题与论文指标区紧凑。\r
- 所有解释均标注不可外推边界，不把三帧选择规则、几何条件或冻结策略改写成虚构的论文参数。\r
\r
### 模块变更明细\r
\r
- 调整模块 4.1“关键帧取景谜题”，组件文件为 \`src/modules/hy-keyframes.tsx\`。\r
- 新增“Keyframe-VAE 与 Video-VAE 差在哪？”暗格：解释时间压缩与关键帧保真的差别，并明确论文没有三帧限制。\r
- 新增“Plücker 射线在告诉模型什么？”暗格：解释相机中心、像素射线方向与真实深度之间的区别。\r
- 新增“点图条件为什么能补充射线？”暗格：解释逐像素三维位置与射线方向的互补性，不生成虚构综合分数。\r
- 新增“为什么选择性冻结会有取舍？”暗格：解释保留预训练先验、相机控制误差与视觉指标之间的消融权衡。\r
- 调整 \`src/styles/paper.css\`：新增术语标题、灰色提示、四列展开槽，以及平板两列、手机单列布局。\r
- 调整 \`REFERENCES.md\`：记录四个暗格与模块 4.1 原有证据链的关系和不可外推范围。\r
\r
### 证据边界\r
\r
- 术语内容基于论文关键帧潜空间、双重相机条件和选择性冻结消融；不新增实验数字。\r
- Plücker 射线提供观察几何，不等于真实深度；点图提供空间位置线索，也不保证所有输入几何无误差。\r
- 选择性冻结是论文报告的训练取舍，不能概括成“冻结越多越好”的通用规律。\r
- 上方谜题的 8 个候选、选择 3 帧、最小间隔 2 与首尾跨度 6 仍是教程规则，不是论文超参数。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换。\r
- paper-skill 结构校验通过：保持 10 个章节、16 个主动模块、5 个双模块章节与 18 个已注册组件。\r
- 浏览器确认四个术语暗格初始 \`open=0\`；点击第一项后只有该项展开，正文完整显示且灰色操作提示在未展开时可见。\r
- \`390×844\` 移动视口下，术语区为单列，每个暗格 \`clientWidth\` 与 \`scrollWidth\` 均为 \`283px\`，浏览器内容区 \`clientWidth\` 与 \`scrollWidth\` 均为 \`375px\`。\r
- 手机截图确认最长标题自然换行，展开正文不遮挡后续条目；页面按钮无文字溢出，教程控制台无 warning 或 error。\r
- 仓库结构校验、PR 范围检查、总目录重新生成与 \`build:paper\` 单篇正式构建全部通过。\r
\r
### 审查重点\r
\r
- 四个术语默认必须收起，点击任一标题后只展开对应解释。\r
- 灰色提示必须在未展开时直接可见，不能让读者猜测交互方式。\r
- 手机端四个暗格必须单列，最长标题和正文不得撑宽页面。\r
- 术语解释不能改变 RotErr / ATE 数值，也不能把三帧谜题规则写成论文设置。\r
\r
## V0.31「十景轮舞·类比幻灯万花筒」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完全重做 10 个章节顶部的小型类比动画，删除 9 章重复使用“相机沿同一折线走向同一目标框”的换皮逻辑。\r
- 为每章分配不同的主动作：任务分流、环拍、避障、关键帧取景、记忆检索、四拍跳步、尺度伸缩、旋钮选输出、双片对齐、角色回访。\r
- 保留统一的空间摄影视觉语言、色彩语义和单主体动作约束，同时让读者在滚动章节时能立即感知机制差异。\r
\r
### 模块变更明细\r
\r
- 调整公共类比组件 \`src/modules/hy-analogy.tsx\`；不修改章节正文、论文数字或主动模块注册。\r
- 第 1 章“定任务”：相机在“稀疏线索 → 生成”和“丰富观察 → 重建”两条分支之间交替，目标与颜色同步变化。\r
- 第 2 章“转全景”：保留环绕主体的 360° 动作，增加中心物体与角度标签，使环拍目标更明确。\r
- 第 3 章“选路线”：相机沿上绕路径避开墙体并到达观察目标，突出规划不是直线穿墙。\r
- 第 4 章“拍关键帧”：相机在 K1 / K2 / K3 三个离散视角间跳转并触发快门光圈，强调少量跨视角观察。\r
- 第 5 章“查记忆”：一张紫色历史照片从三格照片架移动到目标槽，替代继续移动相机的旧动画。\r
- 第 6 章“压步数”：相机标记在四个学生推理拍点间跳步，背景八点只表示“多步教师”的教学对照。\r
- 第 7 章“换尺度”：画框从小分辨率伸展到大分辨率，绿色相对位置点保持同一归一化比例。\r
- 第 8 章“拨输出”：橙色旋钮在点图、深度、法线和 3DGS 四个输出方向间转动，表达共享骨干后的多头输出。\r
- 第 9 章“对齐”：第二张橙色深度图从旋转偏移状态滑入绿色参考图位置，直观呈现尺度与偏移校准。\r
- 第 10 章“交付”：橙色角色绕已经保存的世界资产回访，强调 WorldLens 交互发生在生成完成之后。\r
\r
### 证据边界\r
\r
- 本版本只改变教学类比动画，不新增论文事实、实验数值或能力结论。\r
- 第 1 章两条分支对应论文的稀疏输入生成与丰富观察重建；交替节奏不是实际路由时延。\r
- 第 6 章八点与四拍仅表达“教师多步 / 学生四步”的概念差异，不表示教师的真实采样步数。\r
- 第 8 章旋钮只切换阅读焦点，WorldMirror 2.0 的多类输出头在一次前馈中同时在线。\r
- 第 10 章角色回访表示生成后资产运行时，不表示生成模型会随角色动作实时重算完整世界。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换。\r
- paper-skill 结构校验通过：保持 10 个章节、16 个主动模块、5 个双模块章节与 18 个已注册组件。\r
- 浏览器展开全部 10 章，确认 10 张类比 Canvas 均进入 \`is-ready\` 绘制状态。\r
- 桌面端截图抽查第 3 / 5 / 8 / 9 / 10 章：分别显示绕墙避障、照片入槽、旋钮选输出、双片对齐和角色绕资产回访，主要动作不再重复。\r
- 第 3 章路径绕过墙体后到达绿色观察框；第 9 章橙色深度图从旋转偏移状态向绿色参考图滑动；第 10 章角色在已保存世界外侧运动。\r
- \`390×844\` 移动视口下，10 张 Canvas 均保持 \`244×130\` 与 \`1.877\` 宽高比，浏览器内容区 \`clientWidth\` 与 \`scrollWidth\` 均为 \`375px\`。\r
- 页面按钮无文字溢出，浏览器控制台无 warning 或 error。\r
- 仓库结构校验、PR 范围检查、总目录重新生成与 \`build:paper\` 单篇正式构建全部通过。\r
\r
### 审查重点\r
\r
- 10 张动画的主要动作必须明显不同，不能只看标题才能分辨章节。\r
- 第 3 章相机不得穿过墙体；第 9 章橙色照片必须逐渐与绿色照片对齐。\r
- 第 6 章只能显示四个学生拍点，不能让八个背景点被误读为论文教师步数。\r
- 第 10 章角色必须绕已保存世界移动，不能表现成世界在角色动作后实时重新生成。\r
- 手机端 244×130 Canvas 应保持完整比例，无文字遮挡或裁切。\r
\r
## V0.30「幻步炼金·四拍分布校准仪」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 在第 6 章新增 DMD 分布校准交互，把公式中的 \`s_real\`、\`s_fake\` 与 \`J_θ\` 从符号说明升级为可操作的分布匹配过程。\r
- 读者可切换三个教学噪声层级，并反复执行 DMD 更新，观察学生伪分布沿分数差方向靠近教师真实分布。\r
- 新增明确的生命周期边界：四步 DiT 只属于 WorldStereo 2.0 生成器，完整世界生成仍由 Table 10 的 712 秒约束。\r
- 在模块底部接入完整论文表 8，方便核查相机控制、记忆配置和后蒸馏行，而不把教学点击次数伪装成实验数据。\r
\r
### 模块变更明细\r
\r
- 新增模块 6.2“DMD 分布校准仪”，组件文件为 \`src/modules/hy-dmd-lab.tsx\`，并在 \`src/modules/registry.tsx\` 注册 \`hy-dmd-lab\`。\r
- 调整 \`src/data/tutorial.ts\`：第 6 章由单模块扩展为 6.1 训练故障诊断 + 6.2 DMD 分布匹配两个互补模块。\r
- Canvas 新增绿色教师分布、紫色学生分布、同一带噪样本 \`x_t\`、\`s_real\` / \`s_fake\` 双箭头与分数差反馈；每次更新后学生曲线位置和定性差距同步变化。\r
- 新增较低 / 中等 / 较高噪声三个标签页；切换时曲线宽度、箭头与解释同步更新，但不展示虚构的论文时间步数。\r
- 新增 DMD 更新控制：显示教学更新次数、收敛状态、禁用状态与一键重置；达到示意收敛后按钮改为“分布已靠拢”。\r
- 新增三格 score 账本、四步推理边界双栏、\`J_θ\` 与 score 解释扩展槽，以及可展开 Table 8。\r
- 调整 \`src/styles/paper.css\`：增加噪声标签、score 账本、更新控制、边界区、术语槽和移动端单列布局。\r
- 调整 \`REFERENCES.md\`：逐项记录一维曲线、噪声档位、点击次数与论文 DMD 目标之间的映射和不可外推边界。\r
\r
### 证据边界\r
\r
- DMD 公式、真实 / 伪 score、带噪样本 \`x_t\`、学生雅可比 \`J_θ\` 与四步 DiT 来自论文第 5.3 节。\r
- 一维钟形曲线、三档噪声、曲线初始偏移、每次缩小比例和收敛阈值均为教程设计，不是论文参数或训练曲线。\r
- Table 8 的配置 G 是后蒸馏结果；上方交互不会计算或改变表格指标，也不能从教学收敛推导 PSNR、SSIM 或相机误差。\r
- 四步只描述 WorldStereo 2.0 生成器推理，不能替代 Table 10 的端到端 712 秒。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，64 个模块完成转换。\r
- paper-skill 结构校验通过：10 个章节、16 个主动模块、5 个双模块章节、18 个已注册组件。\r
- 仓库结构校验与 PR 范围检查通过，敏感信息和本地绝对路径扫描无命中。\r
- 浏览器在默认中等噪声状态确认分数差初始为“较大”，执行一次更新后变为“正在缩小”；连续 4 次更新后变为“很小”，按钮改为“分布已靠拢”并禁用。\r
- 修复 Canvas 只在首次挂载时绘制的问题；前后截图确认紫色学生分布峰值会随 4 次更新从右侧实际移动到绿色教师分布附近，而不是只更新文字状态。\r
- 三档噪声标签可切换；较高噪声标签的 \`aria-selected\` 正确更新，教师 / 学生曲线宽度与 score 示意同步变化。\r
- 重置按钮恢复 0 次更新与初始分布间距；Table 8 可展开并显示 9 行完整消融，灰色展开与横向滑动提示可见。\r
- \`390×844\` 移动视口下，浏览器内容区 \`clientWidth\` 与 \`scrollWidth\` 均为 \`375px\`；噪声标签、score 账本、更新控制、边界区和术语槽均为单列。\r
- 页面按钮无文字溢出，DMD Canvas 已正确绘制，浏览器控制台无 warning 或 error。\r
- 总目录重新生成通过，仓库 \`build:paper\` 单篇正式构建通过，产物已更新到本地 \`site/papers\` 预览目录。\r
\r
### 审查重点\r
\r
- 连续执行更新时，紫色学生分布应向绿色教师分布靠近，分数差从“较大”变为“正在缩小”再变为“很小”。\r
- 三档噪声只应改变教学曲线宽度与 score 示意，不能出现论文未报告的数值时间步。\r
- 收敛后更新按钮必须禁用，重置按钮应恢复 0 次更新与初始分布间距。\r
- 模块必须始终同时显示“四步 WorldStereo”与“712 秒完整生成”的边界，避免再次制造实时生成误读。\r
- 手机端标签、账本、更新按钮、双栏边界和扩展槽应全部单列，不得撑宽页面。\r
\r
## V0.29「时环纠偏·七百十二秒真名录」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 修复模块 1.2 条款 05 把完整生成耗时误定位到 Table 2 的证据错误；真正来源是论文 Table 10。\r
- 新增完整论文表 10，列出单个世界生成的五个阶段耗时与 \`712s\` 总计。\r
- 当读者查看“WorldLens 实时漫游不等于完整生成实时”条款时，自动显示可展开 Table 10，让局部运行时交互与端到端离线生成的区别可直接核查。\r
- 记录论文正文“10 minutes”与表格精确 \`712s ≈ 11.9min\` 的近似差异，教程统一使用表格精确值。\r
\r
### 模块变更明细\r
\r
- 调整模块 1.2“统一框架契约校验台”，组件文件为 \`src/modules/hy-boundary-compare.tsx\`。\r
- 条款 05 的证据定位由 \`Abstract；Introduction；Table 2\` 修正为 \`Abstract；Introduction；Table 10；Figure 22\`。\r
- 当当前条款为 05 时，在总反馈与术语槽之间渲染 \`PaperTable tableId="table-10"\`；切换其它条款时表 10 隐藏，避免无关证据占用空间。\r
- 调整 \`src/modules/hy-paper-evidence.tsx\`：扩展 \`PaperTableId\` 并新增完整 Table 10。\r
- Table 10 列出全景生成 \`15s\`、轨迹规划 \`182s\`、世界扩展 \`286s\`、重建与对齐 \`102s\`、3DGS \`127s\`、总计 \`712s\`，重点高亮总计列。\r
- 表格说明明确硬件为 NVIDIA H20，并区分端到端生成与 WorldLens 生成后资产实时运行时。\r
- 调整 \`REFERENCES.md\`：写明 Table 2 是三类视频生成范式比较，不能支持 712 秒结论；补充 Table 10 与 Figure 22 的正确证据链。\r
\r
### 证据边界\r
\r
- Table 10 的分项和总计均来自论文单个世界生成效率表，硬件条件为 NVIDIA H20。\r
- \`712s\` 是端到端世界生成，不是 WorldMirror 单步重建、WorldStereo 四步采样或 WorldLens 渲染帧率。\r
- Figure 22 只展示生成后世界中的实时碰撞和角色探索，不能替代生成耗时。\r
- 论文正文的 “10 minutes” 是近似概括；表格精确总计为 712 秒，教程不将二者伪装成完全相等。\r
- Table 2 比较 Native VDM、AR、WorldStereo 2.0 的感受野、轨迹、潜空间与质量属性，不用于运行时间结论。\r
\r
### 验证结果\r
\r
- TypeScript 检查与 Vite 生产构建通过，63 个模块完成转换。\r
- paper-skill 结构校验通过：10 个章节、15 个主动模块、4 个双模块章节、17 个已注册组件。\r
- 仓库结构校验与 PR 范围检查通过，敏感信息和本地绝对路径扫描无命中。\r
- 浏览器实测条款 05：证据定位显示 \`Abstract；Introduction；Table 10；Figure 22\`，Table 10 可展开，唯一数据行依次为 \`15 / 182 / 286 / 102 / 127 / 712\`。\r
- 浏览器切换到条款 01 后，Table 10 隐藏且定位恢复为 \`Abstract；Introduction；Figure 2\`。\r
- \`390×844\` 移动视口下，浏览器内容区 \`clientWidth\` 与 \`scrollWidth\` 均为 \`375px\`；表格在 \`250px\` 容器内以 \`696px\` 内容宽度独立横向滚动，页面无横向溢出。\r
- 页面按钮无文字溢出，浏览器控制台无 warning 或 error；灰色“点击展开/左右滑动”提示在折叠与展开状态均可见。\r
- 总目录重新生成通过，仓库 \`build:paper\` 单篇正式构建通过，产物已更新到本地 \`site/papers\` 预览目录。\r
\r
### 审查重点\r
\r
- 条款 05 必须显示 \`Table 10\` 定位，不能再出现 \`Table 2\`。\r
- 只有查看条款 05 时才显示论文表 10；切换条款 01-04 后表格应隐藏。\r
- 表 10 五个分项之和必须为 \`712\`，不得误写成 600 秒或把 5.60 秒混入总计。\r
- 手机端表 10 应在内部横向滚动，不得撑宽页面。\r
\r
## V0.28「双表星门·尺度证据补全仪」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 修复模块 7.1 引用论文表 12、但只能展开表 11 的证据缺口。\r
- 新增完整论文表 12，将相机姿态 / 深度左子表与新视角合成右子表合并为一张可展开、可横向滑动的表。\r
- 在表 12 与表 11 前分别增加灰色提示与阅读顺序，明确两表任务、指标方向和低分辨率尺寸不同。\r
- 保留“未报告不等于不支持”：合并表中的 \`-\` 只表示原论文对应子表没有数值。\r
\r
### 模块变更明细\r
\r
- 调整模块 7.1“分辨率外推变插值”，组件文件为 \`src/modules/hy-resolution.tsx\`。\r
- 在交互反馈后新增“先看表 12”提示，说明它核查位置编码相关的相机姿态、深度与 NVS 跨分辨率结果。\r
- 新增 \`PaperTable tableId="table-12"\`，包含 Fast3R、CUT3R、FLARE、VGGT、π3、AnySplat、WorldMirror 1.0 L/M/H、WorldMirror 2.0 L/M/H 共 12 个合并行。\r
- 表 12 列包含 AUC@30、RTA@30、AbsRel、δ<1.25、NVS PSNR、NVS SSIM、NVS LPIPS，并保留各指标方向。\r
- 对只出现在左子表或右子表的方法使用 \`-\`，表格说明明确“未报告不等于不支持”。\r
- 高亮 WorldMirror 1.0 H 与 WorldMirror 2.0 H 两行，便于核对 AUC \`66.29 → 86.89\` 的高分辨率差异，同时保留其它指标的非单调变化。\r
- 在表 11 前新增“再看表 11”提示，说明它负责 7-Scenes 点图重建与全部先验端点。\r
- 协议提示继续区分 Table 12 的 L=\`189×259\` 与 Table 11 的 L=\`182×252\`；M/H 两处一致。\r
- 调整 \`src/data/tutorial.ts\`：模块描述新增展开表 12 / 表 11 核对不同协议。\r
- 调整 \`src/styles/paper.css\`：新增双表阅读提示样式，使用灰底、小字与蓝色左边界。\r
- 调整 \`src/modules/hy-paper-evidence.tsx\`：扩展 \`PaperTableId\` 并注册完整 Table 12 数据。\r
- 调整 \`REFERENCES.md\`：新增 Table 12 数据集、指标方向、跨分辨率证据与两表尺寸差异说明。\r
\r
### 证据边界\r
\r
- 相机姿态与深度在 RealEstate10K 上评估；NVS 是 RealEstate10K 与 DL3DV 平均，两侧不是同一个任务。\r
- 基线方法按 M 分辨率评估，教程不为它们补造 L/H 数值。\r
- WorldMirror 2.0 H 的 AUC 明显高于 1.0 H，但 NVS PSNR、LPIPS 等指标并非全部随分辨率单调改善。\r
- \`-\` 只表示原论文对应子表未报告，不可改写为“不支持”或“失败”。\r
- 表 12 与表 11 的低分辨率尺寸不同，教程不能把两表数字混成一个统一协议。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，63 个模块完成转换。\r
- paper-skill 结构校验通过，保持 10 个章节、15 个主动模块、4 个双模块章节与 17 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，教程成功重新构建到 \`site/papers\`。\r
- 浏览器确认模块 7.1 内论文表格数量由 1 增加为 2，DOM 顺序为表 12 在前、表 11 在后，两段阅读提示顺序正确。\r
- 展开表 12 后包含 12 个方法行、8 个表头单元（方法 + 7 个指标）；\`-\`、AUC \`66.29 / 86.89\`、NVS PSNR \`17.78 / 19.98\` 均准确存在。\r
- 表 12 灰色提示明确显示“点击展开 / 收起、过宽时左右滑动”，右侧范围说明显示“完整左右子表合并；缺少对应任务报告时记为 -”。\r
- 桌面截图确认 12 行数据、两条高分辨率高亮行、来源说明和原论文页码链接清晰，无列标题或数字重叠。\r
- 390×844 手机端页面内容宽度与滚动宽度均为 375px；表 12 / 表 11 的内部容器均为 250px，表格内容宽度分别为 788px / 626px，可独立横向滑动。\r
- 手机截图确认表 12 首列与 AUC 列可读、底部横向滚动条可见，“再看表 11”提示紧随其后；页面日志无错误或警告。\r
\r
### 审查重点\r
\r
- 模块 7.1 应按“交互 → 表 12 → 表 11”顺序出现，两张表都带明显灰色展开提示。\r
- 表 12 应包含 12 个合并方法行与 7 个指标列；FLARE 同时有左右两侧数字，AnySplat 只有 NVS 数字。\r
- WorldMirror 1.0 H / 2.0 H 的 AUC 应为 \`66.29 / 86.89\`，NVS PSNR 应为 \`17.78 / 19.98\`。\r
- 手机端两张表必须使用各自内部横向滚动，不得撑宽页面。\r
\r
## V0.27「双源铭文·全景创新补完章」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完成新增 2.2 后的跨章节一致性修正：第 2 章洞见、章节总结和 8.2 创新证据星图都纳入 HY-Pano 2.0 的数据策展贡献。\r
- 将 HY-Pano 创新从单纯“隐式映射 + 接缝修复”扩展为“数据策展 + 隐式映射 + 双层边界修复”三部分。\r
- 明确表 4 是完整 HY-Pano 2.0 结果，论文没有公开真实 / 合成固定配比或数据策展独立消融，避免新增模块后出现过度归因。\r
\r
### 模块变更明细\r
\r
- 调整模块 8.2“创新证据星图”，组件文件为 \`src/modules/hy-innovation-map.tsx\`。\r
- HY-Pano 节点标题改为“双源数据策展、隐式映射与环形修复”，贡献类型改为“数据与生成方法改进”。\r
- HY-Pano 节点新增 \`training\` 标签，因此它会同时出现在“核心方法”和“训练与效率”筛选中；训练筛选计数随之增加。\r
- 旧问题新增“高质量全景数据稀缺”；机制新增高分辨率真实全景、UE 合成资产与明显污染过滤。\r
- 效果说明拆分为数据侧与模型侧：数据侧拓宽真实质感、精确标签和想象场景分布，模型侧降低相机元数据依赖并改善环形连续性。\r
- 证据定位从“HY-Pano 2.0、表 4”细化为 \`Section 3.1-3.2、Figure 3、Table 4\`。\r
- 边界新增“无固定双源配比、无数据独立消融、表 4 不能归因给单一机制”。\r
- 关键词新增“双源数据”，保留隐式映射、ERP 接缝和循环填充。\r
- 调整第 2 章 \`insight\`：从只讲模型机制改为同时概括双源数据、质量过滤、隐式映射和双层接缝修复。\r
- 调整第 2 章第一条 takeaway：由泛化的“全局初始化”改为“双源策展”，明确真实 / 合成互补与污染过滤。\r
- 调整 \`REFERENCES.md\` 创新证据索引中的 HY-Pano 行，补充 Section 3.1-3.2 及不可外推边界。\r
\r
### 证据边界\r
\r
- 双源数据与过滤策略来自论文 Section 3.1；隐式映射、循环填充和像素融合来自 Section 3.2 与 Figure 3。\r
- Table 4 数字来自完整 HY-Pano 2.0 的 T2P / I2P 评测，论文没有给出数据策展、隐式映射或两类接缝机制的独立贡献数字。\r
- 将数据贡献加入 \`training\` 筛选是教程的信息组织方式，不表示论文把它命名为训练算法。\r
- 章节 takeaway 只总结论文已说明的双源价值与重点污染，不增加数据规模、比例或过滤阈值。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，63 个模块完成转换。\r
- paper-skill 结构校验通过，保持 10 个章节、15 个主动模块、4 个双模块章节与 17 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，教程成功重新构建到 \`site/papers\`。\r
- 浏览器逐章打开到第 8 章，确认第 2 章 takeaway 已显示“双源策展”，创新星图显示新标题“双源数据策展、隐式映射与环形修复”。\r
- “训练与效率”筛选计数由 3 项增加为 4 项；HY-Pano、WorldStereo、WorldMirror、3DGS + WorldLens 四个节点均正常显示。\r
- 在“训练与效率”筛选中点击 HY-Pano 节点，详情区正确显示高分辨率真实全景、UE 合成资产、质量过滤、隐式映射和双层接缝修复。\r
- 详情区明确显示“没有公开真实 / 合成固定配比或数据策展独立消融”，证据定位为 \`Section 3.1-3.2、Figure 3、Table 4\`。\r
- 桌面截图确认四个筛选、四个训练节点、三段创新解释、证据 / 边界双栏和关键词均无重叠；页面日志无错误或警告。\r
\r
### 审查重点\r
\r
- HY-Pano 节点应同时出现在“核心方法”和“训练与效率”筛选中，且两处内容一致。\r
- 节点必须显示双源数据、隐式映射和环形修复三类贡献，不能把表 4 数字归因给其中一项。\r
- 第 2 章第一条 takeaway 应显示“双源策展”，原“全局初始化”不再重复占用总结位。\r
\r
## V0.26「双源炼景·星砂样本裁决场」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 新增模块 2.2，补上原教程只讲 HY-Pano 2.0 模型、不讲第 3.1 节数据策展的问题。\r
- 新增六张全景教学样本裁决：真实拍摄与 UE 合成各三张，读者需要保留高质量双源数据并剔除明显接缝或拍摄设备污染。\r
- 新增双源样本架、逐样本理由、错误反馈、清空操作和四个术语扩展槽，使数据质量与域差距成为可操作的学习内容。\r
- 明确六张画面、场景名与数量均为教程构造，不伪装成论文原图、真实数据配比或自动过滤器输出。\r
\r
### 模块变更明细\r
\r
- 新增模块 2.2“全景数据策展暗房”，组件文件为 \`src/modules/hy-panorama-curation.tsx\`，并在 \`src/modules/registry.tsx\` 注册 \`hy-panorama-curation\`。\r
- 新增 R1“玻璃庭院酒店”：真实高分辨率样本，无明显污染，正确裁决为收入训练集。\r
- 新增 S1“浮空遗迹”：UE 合成样本，提供精确标签与想象场景，正确裁决为收入训练集。\r
- 新增 R2“夜间商业街”：明显左右接缝，正确裁决为剔除。\r
- 新增 R3“室内会客厅”：全景相机设备入镜，正确裁决为剔除。\r
- 新增 S2“星港控制舱”：高质量 UE 合成样本，扩展语义分布，正确裁决为收入训练集。\r
- 新增 S3“峡谷训练场”：边界拼接破损，正确裁决为剔除；强调质量过滤不因数据来源而豁免。\r
- 六张样本卡显示来源、污染线索和当前裁决；选择样本后，检查器同步更新大图、论文理由、收入 / 剔除控制和即时反馈。\r
- 新增“已收入样本架”，分别统计当前教学状态中收入的真实与合成样本，并明确计数不代表论文配比。\r
- 六张全部正确时进入绿色完成状态；全部作答但存在错误时，反馈提示“来源不是唯一标准”。\r
- 新增清空裁决按钮，一次恢复六张待检状态与 R1 焦点。\r
- 新增四个扩展槽：真实数据价值、合成数据价值、domain gap、设备入镜污染。\r
- 调整 \`src/data/tutorial.ts\`：第 2 章由单模块升级为双模块，新增 2.2 的标题、描述与组件映射。\r
- 调整 \`src/styles/paper.css\`：新增六卡样本网格、纯 CSS 全景示意、污染标记、检查器、双源样本架、证据边界和响应式布局。\r
- 调整 \`REFERENCES.md\`：新增 Section 3.1 的双源数据、接缝过滤、设备过滤与域差距证据映射。\r
\r
### 证据边界\r
\r
- 论文明确使用高分辨率真实全景与高质量引擎合成资产两类来源，并说明它们分别提供真实外观先验与精确标签 / 多样场景。\r
- 论文明确过滤低质量样本，特别是明显拼接痕迹和暴露拍摄设备的样本。\r
- R1-S3 的画面、场景、污染位置、六题数量和正确计数均为教程构造，不是论文公开数据样例或比例。\r
- 教程只判断论文明确描述的两类重点污染，没有虚构清晰度分数、过滤阈值、数据规模或真实 / 合成固定比例。\r
- “domain gap 减轻”来自论文对混合数据策略的定性说明，教程不生成未报告的数值。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，63 个模块完成转换。\r
- paper-skill 结构校验通过，教程升级为 10 个章节、15 个主动模块、4 个双模块章节与 17 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，教程成功重新构建到 \`site/papers\`。\r
- 浏览器初始状态显示六张待检样本、\`0/6\` 和真实 / 合成样本架 \`0 / 0\`。\r
- 将六张全部裁决为“收入训练集”后，R1、S1、S2 正确，R2、R3、S3 冲突，总反馈准确报告 3 张错误。\r
- 将 R2、R3、S3 改为“从暗房剔除”后进入 \`6/6\` 完成状态，样本架显示真实拍摄 1、UE 合成 2。\r
- 当前 S3 检查器显示 UE 合成来源、边界拼接破损、红色接缝示意和“无论来源为何都需过滤”的正确理由。\r
- 点击清空裁决后，六张全部恢复待检，计数回到 \`0/6\`，双源样本架归零，焦点回到 R1。\r
- 桌面截图确认六卡网格、纯 CSS 样本画面、检查器、双源样本架和完成反馈没有重叠。\r
- 390×844 手机端页面内容宽度与滚动宽度均为 375px；模块宽度 284px，样本卡 \`scrollWidth=clientWidth=283px\`，动作按钮组为 257px，无页面级横向溢出。\r
- 手机端六张样本、检查器、样本架和扩展槽按单列排列；页面日志无错误或警告。\r
\r
### 审查重点\r
\r
- 六张正确裁决必须依次为“收入 / 收入 / 剔除 / 剔除 / 收入 / 剔除”。\r
- S1、S2 不得因为“合成”来源被默认判为低质量；S3 必须因明显接缝被剔除。\r
- R2、R3 的污染示意和理由应分别对应 stitching artifacts 与 capturing equipment。\r
- 六张全部正确后应显示 \`6/6\`；清空后全部恢复待检，双源样本架计数归零。\r
- 手机端六张样本、检查器、双源样本架和扩展槽不得撑宽页面。\r
\r
## V0.25「双界誓约·万象系统合议庭」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完全重做模块 1.2，删除点击一次后自动播放“传统割裂 / 条件化统一”双相机折线路径的被动动画。\r
- 新增五条系统契约判断题，让读者主动辨认稀疏输入生成、丰富观测重建、重建回流、系统级统一和运行时交互之间的关系。\r
- 新增实时技术管线拼图、逐条论文证据卡、错误状态与重置操作，专门纠正“统一就是一个万能网络”和“可实时漫游就是可实时生成”两类误读。\r
- 新增四个概念扩展槽，补充系统级统一、重建支撑生成、离线生成与实时漫游、论文首创范围。\r
\r
### 模块变更明细\r
\r
- 调整模块 1.2，标题由“传统割裂与统一框架”改为“统一框架契约校验台”，真实注册组件文件为 \`src/modules/hy-boundary-compare.tsx\`。\r
- 新增条款 01：文本 / 单图输入需要生成未见区域，正确答案为“成立”。\r
- 新增条款 02：多视图 / 视频输入进入世界重建，正确答案为“成立”。\r
- 新增条款 03：WorldMirror 2.0 重建能力也支撑生成管线的最终三维合成，正确答案为“成立”。\r
- 新增条款 04：统一表示所有任务由一个单体网络完成，正确答案为“不成立”。\r
- 新增条款 05：WorldLens 可实时漫游，所以完整世界生成也是实时的，正确答案为“不成立”。\r
- 每条条款提供“成立 / 不成立”二元控制，选择后同步更新条款颜色、正确状态、当前证据、不可外推边界和技术管线 Canvas。\r
- Canvas 显示稀疏条件经全景 / 规划、世界扩展和 WorldMirror 形成 3DGS；丰富观测直接进入 WorldMirror；条款 03 正确时两条路径在重建节点汇合。\r
- 条款 04 错选“成立”时，Canvas 显示红色“一个万能网络”误读框；条款 05 错选“成立”时显示红色“实时生成？”警告。\r
- 五条全部正确后进入绿色“条件分流 + 重建回流 + 显式资产”状态；全部作答但仍有错误时，反馈给出剩余冲突数量。\r
- 新增重置按钮，一次恢复五条未判断状态与首条证据焦点。\r
- 新增四个扩展槽：“统一系统 ≠ 单一网络”“重建为何是生成的基础组件”“离线生成与实时漫游如何共存”“第一结论的范围是什么”。\r
- 调整 \`src/data/tutorial.ts\`：更新模块标题与描述，明确系统声明判断和两类误读纠正。\r
- 调整 \`src/styles/paper.css\`：新增契约头部、双栏工作台、五条判断卡、二元控制、证据状态、术语槽和手机端布局。\r
- 调整 \`REFERENCES.md\`：新增 Abstract、Introduction、Figure 2、Section 2 的五条契约证据矩阵与首创范围说明。\r
\r
### 证据边界\r
\r
- 五条正确答案依据论文 Abstract、Introduction、Figure 2 与 Section 2；它们是论文结构与定位判断，不是定量指标。\r
- “统一”指生成与重建被组织进同一个多阶段系统，论文并未声称由单一端到端网络完成全部任务。\r
- WorldMirror 2.0 既可独立执行多视图 / 视频重建，也在生成管线中承担世界合成前的三维重建；这不表示两条路径完全相同。\r
- WorldLens 的实时渲染和角色交互发生在资产生成之后，不能据此把完整世界生成称为实时闭环。\r
- 论文的首创表述带有“开源、系统化、多模态、离线三维范式”限定，教程不删除这些限定。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，62 个模块完成转换。\r
- paper-skill 结构校验通过，保持 10 个章节、14 个主动模块、3 个双模块章节与 16 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，教程成功重新构建到 \`site/papers\`。\r
- 浏览器初始状态包含 5 条“尚未判断”，反馈显示已完成 \`0/5\`，技术管线使用灰色未决状态。\r
- 将五条全部选择“成立”后，前三条判断正确，第 4、5 条显示“与论文边界冲突”，总反馈准确报告 2 条冲突。\r
- 将第 4、5 条改为“不成立”后，五条全部变绿，计数更新为 \`5/5\`，Canvas 显示两类输入在 WorldMirror 汇合并输出 3DGS / 几何。\r
- 点击重置后，五条全部恢复“尚未判断”，完成反馈消失，首条证据重新成为当前焦点。\r
- 桌面截图确认 Canvas、当前条款证据和五条判断卡没有重叠；成立 / 不成立按钮颜色与正确状态一致。\r
- 390×844 手机端页面内容宽度与滚动宽度均为 375px；模块宽度 284px，判断卡 \`scrollWidth=clientWidth=279px\`，二元按钮组为 256px，无页面级横向溢出。\r
- 手机端标题、计数与重置按钮按两行排列，Canvas、证据卡、判断卡和术语槽依次单列；页面日志无错误或警告。\r
\r
### 审查重点\r
\r
- 五条正确答案必须依次为“成立 / 成立 / 成立 / 不成立 / 不成立”。\r
- 条款 04 与 05 错选“成立”时必须产生明确红色误读状态，不能把错误答案当成替代路线。\r
- 条款 03 成立时，Canvas 应显示稀疏生成路径与丰富观测路径都进入 WorldMirror，但不画成单体网络。\r
- 五条全部正确后应显示 \`5/5\` 和绿色总结合约；重置后全部恢复“尚未判断”。\r
- 手机端五条判断卡、二元按钮、Canvas 与术语槽不得撑宽页面。\r
\r
## V0.24「环界侦探·全景裂缝取证所」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完全重做模块 2.1，删除“显式投影 / 隐式映射 / 接缝修复”三个按钮只切换图示和指标条的被动观察交互。\r
- 新增三案式全景故障取证：读者需要根据相机元数据、潜空间周期边界和解码后像素边缘的症状，选择作用层级正确的修复机制。\r
- 新增错误机制反馈、逐案归档进度、技术管线 Canvas 和四个术语扩展槽，让每次选择同时更新图形、层级、判断和解释。\r
- 将表 4 从交互状态中彻底分离，明确它是完整 HY-Pano 2.0 的系统结果，不由上方选择器计算，也不能归因给单个机制。\r
\r
### 模块变更明细\r
\r
- 调整模块 2.1，标题由“全景初始化三步观察”改为“全景故障取证台”，真实注册组件文件为 \`src/modules/hy-panorama.tsx\`。\r
- 新增案件 A“相机档案缺页”：显式投影因焦距 / FoV 缺失或不准而错位，正确机制为 MMDiT 隐式自适应映射。\r
- 新增案件 B“潜空间两端失联”：ERP 左右特征在去噪阶段无法周期通信，正确机制为潜空间循环填充。\r
- 新增案件 C“解码边缘仍跳色”：最终像素边缘出现亮度或纹理突变，正确机制为解码后的线性像素融合。\r
- 新增三种修复卡。读者把任一修复应用到当前案件后，Canvas 会同步显示故障层、连线状态、左右边缘状态和“匹配 / 不匹配”判定；错误选择明确指出机制所在层级。\r
- 新增逐案归档状态：每个案件首次正确匹配后显示“已解”，完成全部三案后反馈总结“映射、潜空间边界、像素边缘缺一不可”。\r
- 新增“当前卷宗”信息区，逐案显示症状、诊断问题和提示，避免交互退化为按顺序点亮步骤。\r
- 新增论文证据区，固定显示 Section 3.2 与 Table 4 边界，并用 \`CLIP-I 0.831 → 0.844\` 作为完整系统锚点；该数字不随案件或按钮变化。\r
- 新增 ERP、MMDiT、循环填充与像素融合、生成补全四个扩展槽。\r
- 保留论文表 4 的完整 I2P 子表和灰色展开提示，继续支持表格内部横向滚动。\r
- 调整 \`src/data/tutorial.ts\`：更新模块标题与描述，明确“检查故障 → 匹配机制 → 原表核查”的学习顺序。\r
- 调整 \`src/styles/paper.css\`：新增案件网格、取证工作台、修复卡、论文边界区、术语扩展槽及手机端单列布局。\r
- 调整 \`REFERENCES.md\`：新增 Section 3.2、Figure 3 与 Table 4 的逐案证据映射和不可外推边界。\r
\r
### 证据边界\r
\r
- 论文明确说明隐式自适应映射通过 MMDiT 在统一潜空间学习透视图到 ERP 的对应，以减少对精确相机内参的依赖。\r
- 论文把循环填充和线性像素融合作为组合式接缝修复策略：前者位于潜空间去噪阶段，后者位于解码后的像素空间。\r
- 三个案件、逐案归档和错误选项均为教程设计，不是论文真实推理接口、训练超参数或消融配置。\r
- 表 4 没有报告三个机制的独立消融；\`0.831 → 0.844\` 只表示 HY-World 1.0 与完整 HY-Pano 2.0 在 I2P CLIP-I 上的比较。\r
- 隐式映射会根据生成先验补全未见区域，教程不把这些内容描述为真实测量或确定几何。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，62 个模块完成转换。\r
- paper-skill 结构校验通过，保持 10 个章节、14 个主动模块、3 个双模块章节与 16 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，教程成功重新构建到 \`site/papers\`。\r
- 浏览器初始案件 A 选择“循环填充”时保持 \`0/3\`，反馈明确说明机制位于潜空间，不能直接处理相机内参依赖。\r
- 依次完成 A=隐式自适应映射、B=循环填充、C=线性像素融合后，三个案件均保留“已解”标记，进度更新为 \`3/3\`，总反馈显示三类层级缺一不可。\r
- 桌面截图确认案件网格、Canvas、当前卷宗、修复卡与论文证据区没有重叠；完成态 Canvas 正确高亮 ERP 输出边缘与像素融合。\r
- 论文表 4 展开后包含 5 行 I2P 指标，浏览器确认最后一项 Q-Align 美学（等距柱状）与 \`4.056\` 数值完整存在。\r
- 390×844 手机端页面内容宽度与滚动宽度均为 375px；模块宽度 284px，案件按钮 \`scrollWidth=clientWidth=283px\`，修复按钮 \`279px\`，无文字或控件撑宽页面。\r
- 手机端表 4 使用 250px 内部容器承载 543px 表格内容，可左右滑动且不造成页面级横向溢出。\r
- Canvas 已进入可见绘制状态；本地页面日志只有 Vite 连接与 React 开发提示，没有教程错误或警告。\r
\r
### 审查重点\r
\r
- 三个案件的正确机制应依次为“隐式自适应映射 / 循环填充 / 线性像素融合”，错误选择必须保持红色层级不匹配反馈。\r
- 解开一个案件后切换到其它案件，已解标记应保留；三案完成后应显示 3/3 和总结合格反馈。\r
- Canvas 的故障高亮应分别落在透视输入到潜空间、潜空间 ERP 边界、最终 ERP 像素边缘三个位置。\r
- 表 4 数字不得随上方选择变化，也不得出现单机制贡献归因。\r
- 手机端案件、修复卡、证据区和扩展槽不得撑宽页面。\r
\r
## V0.23「星屑裁决·高斯预算炼金阵」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完全重做模块 9.1，删除点击五个配置后仅替换点云密度和三条指标条的单选交互。\r
- 新增二维高斯预算实验：读者调节最大高斯数量与最低 PSNR，Canvas 即时生成可行域并筛选论文表 9 的五个真实配置。\r
- 新增帕累托前沿、最低数量推荐、无可行解反馈和配置点检查器，使数量与画质取舍从被动读数变成主动资源决策。\r
- 新增“完整配置不是无损压缩”的论文结论锚点，同时展示数量、PSNR 和 LPIPS 的真实变化。\r
- 新增体素降采样、自适应增密、MaskGaussian 三个机制扩展槽。\r
\r
### 模块变更明细\r
\r
- 调整模块 9.1，标题由“高斯数量与画质取舍”改为“高斯预算帕累托实验”，真实注册组件文件为 \`src/modules/hy-composition.tsx\`。\r
- Canvas 改为散点决策图：横轴为高斯数量 M、越低越轻；纵轴为 PSNR、越高越好；B/V/D/M/F 五个点严格使用表 9 数值。\r
- 新增绿色可行域，范围由橙色“最大高斯预算”竖线和“最低 PSNR”横线共同决定；不满足约束的点降低透明度。\r
- 新增教学帕累托前沿，连接 V、F、D、B 四个二目标非支配点；M 点标记为被 F 轻微支配，因为 F 的数量更少且 PSNR 更高。\r
- 新增“轻量交付”“画质审查”“极限压缩”三个教学情境预设，并明确阈值不是论文部署标准。\r
- 新增两个范围滑块：最大高斯预算 \`1.0M-6.0M\`，最低 PSNR \`24.50-25.18\`；每个滑块同时提供减号 / 加号步进按钮，避免触屏或浏览器拖动不稳定时失去操作入口。\r
- 新增三项诊断：“可行配置数量”“最低数量推荐”“当前检查点是否满足约束”。\r
- 推荐规则固定为“在可行点中优先选择高斯数量最少者，数量相同时 PSNR 更高者优先”，并明确不是论文自动部署策略。\r
- 新增五个论文配置坐标按钮；每个按钮显示配置代号、数量、PSNR、可行状态和是否被支配，点击后展开组件组合、SSIM、LPIPS 与机制解释。\r
- 新增论文结论锚点：\`6.000M → 1.381M\`、\`25.176 → 25.023\`、\`0.209 → 0.215\`，避免把约 77% 数量下降写成无损压缩。\r
- 保留论文表 9 可展开原表，以及轻量 Mesh / 角色交互两个官方 GIF；GIF 继续只说明官方演示能力。\r
- 调整 \`src/data/tutorial.ts\`：更新模块标题与描述，写明阈值、可行点、推荐点和原表核查顺序。\r
- 调整 \`src/styles/paper.css\`：新增情境按钮、双滑块、散点诊断、配置检查器、结论锚点、术语扩展和手机端单列布局。\r
- 调整 \`REFERENCES.md\`：新增 Section 7.2、Table 9 与帕累托教学分析的证据映射和边界。\r
\r
### 证据边界\r
\r
- 五个配置的高斯数量、PSNR、SSIM、LPIPS 均来自 Table 9；评估为 10 个场景平均、每场景 20 个验证视角。\r
- 三个情境预设、两个滑块范围、当前可行域和推荐规则是教程设计，不是论文训练参数、产品档位或硬件标准。\r
- 帕累托前沿只使用“高斯数量越低越好、PSNR 越高越好”两个目标；不包含 LPIPS、SSIM、渲染帧率、显存和场景难度。\r
- M 被 F 轻微支配是对表 9 数字的教学分析，不是论文作者给出的统计显著性结论。\r
- 完整配置的 PSNR 与 LPIPS 相对基线仍有小幅变化，教程不使用“零损失”或“无损”表述。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，62 个模块完成转换。\r
- paper-skill 结构校验通过，保持 10 个章节、14 个主动模块、3 个双模块章节与 16 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过；为避免 Windows 锁住 \`esbuild.exe\`，单篇构建前停止预览，构建后恢复 \`4174\`。\r
- 浏览器确认初始轻量交付状态为预算 1.5M、PSNR 25.00；可行配置恰为 M 与 F，最低数量推荐为 F=1.381M。\r
- “画质审查”状态为预算 6.0M、PSNR 25.15，可行配置恰为 B 与 D，推荐 D=5.254M。\r
- “极限压缩”状态为预算 1.1M、PSNR 24.50，可行配置仅 V=1.000M。\r
- 原生 range 在浏览器控制层中不能稳定响应拖动后，新增的减号 / 加号步进按钮实测可用；从极限压缩连续提高 PSNR 10 次后到达 25.00，正确进入 0/5 无可行配置状态。\r
- 点击 M 配置后，检查器显示 1.383M、PSNR 25.017、SSIM 0.747、LPIPS 0.216，并明确提示它在数量与 PSNR 两目标上被 F 轻微支配。\r
- 桌面截图发现预算标签、前沿说明与 M/F 标签初版有轻微拥挤；调整文字位置后复核，数据点坐标未改变且标签不再重叠。\r
- 390×844 手机端页面内容宽度与滚动宽度均为 375px，无页面级横向溢出；情境按钮、双滑块、诊断、五个配置点和论文结论锚点均切换为单列。\r
- 手机端两个步进器 \`scrollWidth=clientWidth=259px\`；五个配置按钮 \`scrollWidth=clientWidth=283px\` 且 \`scrollHeight=clientHeight=73px\`，未发现文字裁切。\r
- 论文表 9 展开后包含 5 行，250px 容器内横向滚动内容宽度 733px；Mesh GIF 为 520×293，交互 GIF 为 640×360，均完整加载。\r
- Canvas 进入 \`is-ready\` 状态，桌面与手机截图无控件重叠；本地页面日志无错误或警告。\r
\r
### 审查重点\r
\r
- 初始“轻量交付”状态应为预算 1.5M、PSNR 25.00，可行点为 M 与 F，最低数量推荐为 F=1.381M。\r
- “画质审查”应筛出 B 与 D；“极限压缩”应只筛出 V。\r
- 将预算压到 1.0M 且最低 PSNR 提高到 25.00 时应显示无可行配置，不能自动修改阈值或伪造新点。\r
- 点击 M 时应显示 1.383M / 25.017 / 0.747 / 0.216，并提示它在数量与 PSNR 上被 F 轻微支配。\r
- 手机端滑块、五个配置按钮、论文结论锚点和表 9 内部滚动不得撑宽页面。\r
\r
## V0.22「万象插槽·五首镜像机关城」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完全重做模块 8.1，删除从“图像”到“输出”依次点亮节点的线性路径浏览器。\r
- 新增 Any-Modal 架构配线盘：多视图图像固定为必需输入，位姿、内参和深度作为三个可独立接入的先验。\r
- 新增五个输出头检查器，分别解释点图、相机、深度与有效掩码、法线、3DGS 的职责与 2.0 相关改进。\r
- 新增表 11 高分辨率端点证据：仅图像与全部先验两种真实配置会随配线状态高亮，部分先验不生成虚构指标。\r
- 新增 Any-Modal、DPT 输出头、两阶段 3DGS 课程三个术语扩展槽。\r
\r
### 模块变更明细\r
\r
- 调整模块 8.1，标题由“WorldMirror 2.0 路径地图”改为“Any-Modal 架构配线盘”，真实注册组件文件为 \`src/modules/hy-architecture.tsx\`。\r
- Canvas 重构为技术配线图：左侧三张多视图图像始终接入；位姿、内参、深度 token 随复选框状态改变颜色和连线；统一 token 序列进入共享 Transformer 后同时连接五个输出头。\r
- 新增三个原生复选框，允许 0-3 类先验的全部合法组合；状态文字同步显示“仅图像”“图像 + 部分先验”或“图像 + 全部先验”。\r
- 新增五个输出头标签页；所有端口始终显示在线，当前标签只用橙色标记阅读焦点，避免误导成一次只预测一个任务。\r
- 点图焦点解释归一化位置编码；相机焦点解释可选位姿条件不等于相机头开关；深度焦点解释 depth-to-normal 与有效掩码；法线焦点解释 normal-only 伪标签；3DGS 焦点解释两阶段课程。\r
- 新增三项诊断：“多视图图像已接入”“先验状态”“5 个 DPT 头在线”。\r
- 新增论文证据端点：无先验时高亮 H 分辨率 Acc. 均值 0.037 / Comp. 均值 0.040；全部先验时高亮 0.012 / 0.016。\r
- 部分先验状态显示“表 11 没有单独一行”，并提示 Figure 27 另行比较单类先验，不能用端点插值。\r
- 保留官方重建 GIF，但将它放在架构配线、输出头和证据解释之后，继续只承担流程展示职责。\r
- 调整 \`src/data/tutorial.ts\`：更新模块标题与描述，明确必需输入、可选先验、同时输出和真实端点。\r
- 调整 \`src/styles/paper.css\`：新增先验复选器、输出头标签、职责详情、诊断、端点证据、术语扩展与手机端两列 / 单列布局。\r
- 调整 \`REFERENCES.md\`：新增 Figure 12、Section 6.1-6.2、Section 8.2.2 与 Table 11 的机制映射和边界。\r
\r
### 证据边界\r
\r
- Any-Modal 只覆盖论文定义的图像、相机位姿、相机内参和深度四类输入；教程不把它解释为任意传感器或任意格式。\r
- 多视图图像是必需输入，三个几何先验可选；训练时每种先验独立以 0.5 概率丢弃。\r
- 五个任务头在一次前馈中同时预测；标签页只切换讲解焦点，不表示模型执行单头推理。\r
- 表 11 端点限定于 7-Scenes、WorldMirror 2.0、H=\`756×1036\`；Acc. 与 Comp. 均为误差均值、越低越好。\r
- 部分先验组合不显示插值指标；Figure 27 与 Table 11 的聚合方式不同，教程不混算。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，62 个模块完成转换。\r
- paper-skill 结构校验通过，保持 10 个章节、14 个主动模块、3 个双模块章节与 16 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过；单篇构建首次因运行中的 Vite 预览锁住 Windows \`esbuild.exe\` 而失败，停止预览后重跑成功，并恢复 \`4174\` 预览。\r
- 浏览器确认初始状态为 0/3 先验、仅图像，诊断显示多视图图像已接入和 5 个 DPT 头在线；证据区高亮 0.037 / 0.040 端点。\r
- 仅接入相机位姿时，状态显示“图像 + 相机位姿”，保持合法输入；两个表 11 端点均不高亮，并显示不能插值部分先验指标。\r
- 三类先验全部接入后，状态显示“图像 + 全部先验”，绿色反馈成立，证据区高亮 0.012 / 0.016 端点。\r
- 浏览器逐一切换 Pts3D、Camera、Depth、Normal、3DGS 五个输出头；每次均只有一个 \`aria-selected\` 阅读焦点，同时保留 5 个绿色在线端口，并更新对应职责和 2.0 改进说明。\r
- Any-Modal 术语扩展槽可正常展开；官方重建 GIF 加载完成，原始显示尺寸为 640×360；Canvas 进入 \`is-ready\` 状态。\r
- 桌面截图确认三类先验连线、共享 Transformer、五头分支、复选器和输出详情没有重叠。\r
- 390×844 手机端页面内容宽度与滚动宽度均为 375px，无页面级横向溢出；输出头标签切换为两列，先验控件和证据端点切换为单列。\r
- 手机端五个输出按钮的 \`scrollWidth\` 等于 \`clientWidth\`，三条先验控件的 \`scrollHeight\` 等于 \`clientHeight\`，未发现文字裁切；本地页面日志无错误或警告。\r
\r
### 审查重点\r
\r
- 初始状态必须是仅图像、0/3 先验，并高亮表 11 的 0.037 / 0.040 端点。\r
- 任意单类或双类先验组合都应保持合法，但证据区不能出现推算数字。\r
- 三类先验全部接入时应显示绿色反馈，并高亮 0.012 / 0.016 端点。\r
- 点击五个输出头时，其余四个端口仍应显示在线；Canvas、职责说明和 2.0 改进必须同步切换。\r
- 手机端不应出现输出标签文字挤压、先验说明溢出或页面级横向滚动。\r
\r
## V0.21「星忆司书·双层回声调度局」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完全重做模块 5.1，删除只切换四个预设配置并替换 Canvas 指标条的单选交互。\r
- 新增记忆调度实验：读者需要分别处理 GGM 全局点云、SSM++ 关键帧检索和空间 / 时间拼接三类决策。\r
- 新增论文表 8 完整可展开表格，覆盖相机控制基线、A-G、A* 共 9 行以及 8 个定量指标。\r
- 新增 GGM、SSM++、空间拼接三个术语扩展槽，让读者自行展开论文机制细节。\r
- 将教程状态与论文数据分离：自定义组合不再冒充消融配置，只有与 A 或 A* 接近的状态才显示对应证据行。\r
\r
### 模块变更明细\r
\r
- 调整模块 5.1，标题由“组合记忆消融”改为“记忆调度局：为目标视角配对”，真实注册组件文件为 \`src/modules/hy-memory.tsx\`。\r
- 新增 GGM 二元开关；关闭时 Canvas 中全景点云退为灰色并明确提示缺少跨轨迹粗结构约束，开启后显示 \`Ppan 已加载\`。\r
- 新增三个历史视角候选 R1-R3，每张候选卡展示相机朝向、视野重合教学线索和局部对应说明；R2 是与目标转角最相关的候选。\r
- 新增空间拼接 / 时间拼接分段控件：空间拼接显示宽度 \`2W\` 与共享时间索引 \`tk\`，时间拼接显示 \`R·tk / T·tk+1\` 的身份错位。\r
- 新增三项同步诊断：“全局骨架”“局部对应”“时间身份”；只有 GGM 开启、R2 命中、空间拼接三项同时成立时进入绿色成功状态。\r
- 新增论文证据聚光区，固定展示基线、配置 A、配置 A* 和配置 F；选择空间或时间拼接时只高亮最接近的已报告消融行。\r
- 新增边界提示：配置 F 还包含可训练 FFN、两类增强、相机嵌入和 batch size 64，不能把最终数字归因于选对检索帧。\r
- 调整 \`src/modules/hy-paper-evidence.tsx\`：新增 \`table-8\`，完整搬入论文 Table 8，并保留指标方向、warp mask 条件和最终记忆 / 蒸馏模型区别。\r
- 调整 \`src/data/tutorial.ts\`：更新模块标题和描述，明确三类操作与展开论文表 8 的阅读顺序。\r
- 调整 \`src/styles/paper.css\`：新增开关、分段控件、候选视图、诊断条、证据卡、术语扩展槽和手机端单列布局。\r
- 调整 \`REFERENCES.md\`：新增模块与 Figure 7 / 10 / 11、Section 5.2、Table 8 的证据映射和教程阈值边界。\r
\r
### 证据边界\r
\r
- 三个候选视角、相机角度和 \`43% / 78% / 12%\` 重合率是教学谜题线索，不是论文模型输出、检索阈值或数据统计。\r
- 论文只说明推理时按 3D FoV 相关性检索，并将最大检索数量限制为 \`Tr < Tkf\`；教程不虚构具体 \`Tr\`。\r
- 三项诊断用于解释互补机制，不计算 PSNR、SSIM、PSNRm 或相机误差。\r
- 配置 A、A*、F 的指标直接来自论文表 8；自定义组合显示“论文表 8 没有对应行”。\r
- A* 的退化只支持“在该消融协议中空间拼接优于时间拼接”，不能外推为所有视频模型都禁止时间拼接。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，62 个模块完成转换。\r
- paper-skill 结构校验通过，保持 10 个章节、14 个主动模块、3 个双模块章节与 16 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，教程成功重新构建到 \`site/papers\`。\r
- 浏览器确认初始状态为 GGM 关闭、R1、时间拼接；三项诊断依次为“缺失 / 继续检索 / 被错开”，证据区明确显示论文表 8 没有对应行。\r
- 开启 GGM 并选择 R2 后，时间拼接状态正确高亮配置 A*，显示 PSNR 19.83、SSIM 0.581、PSNRm 29.77 和红色退化反馈。\r
- 切换为空间拼接后，Canvas 显示宽度 2W 与共享时间索引 \`tk\`，三项诊断全部通过，证据区高亮配置 A 的 PSNR 20.94、SSIM 0.640、PSNRm 30.27。\r
- 论文表 8 可展开，浏览器确认包含 9 行配置；SSM++ 术语扩展槽可独立展开。\r
- 390×844 手机端页面内容宽度与滚动宽度均为 375px，无页面级横向溢出；候选视角、诊断、证据卡与术语槽均切换为单列。\r
- 手机端论文表格容器宽度 250px、内容宽度 880px，并启用内部横向滚动，不会撑宽页面。\r
- Canvas 已进入 \`is-ready\` 状态，桌面与手机截图确认控件、候选卡、反馈和表格没有重叠；本地页面日志无错误或警告。\r
\r
### 审查重点\r
\r
- 初始状态应为 GGM 关闭、R1、时间拼接，三项诊断均未通过。\r
- 只开启 GGM 不应出现论文配置 A；切换 R2 后若仍为时间拼接，应高亮 A* 并显示红色退化反馈。\r
- 选择 GGM + R2 + 空间拼接后，Canvas 应显示 2W 与共享 \`tk\`，三项诊断全部变绿，并高亮配置 A。\r
- R1/R3 的重合率必须继续标记为教程线索，不能被解释为论文检索器输出。\r
- 展开论文表 8 后应看到 9 行完整配置；A*、F、G 的含义和指标方向必须准确。\r
\r
## V0.20「稀帧魔眼·转角定格试炼」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完全重做模块 4.1，删除“点击开始后两台相机同时沿直线播放”的被动对比动画。\r
- 新增关键帧取景谜题：读者需要从快速转弯轨迹的 8 个候选视角中亲手选择 3 帧。\r
- 将“帧数是否选满”“是否存在相邻重复”“首尾视角是否覆盖整段转弯”拆成三个即时诊断状态。\r
- 将教学选择器与论文指标分离：RotErr、ATE 和选择性冻结配置独立放入论文证据区，避免让读者误以为谜题会计算论文指标。\r
\r
### 模块变更明细\r
\r
- 调整模块 4.1，标题由“Video-VAE 与 Keyframe-VAE 同轨比较”改为“关键帧取景谜题”，真实注册组件文件为 \`src/modules/hy-keyframes.tsx\`。\r
- 新增 8 个候选视角按钮 F1-F8，每个按钮显示视角编号、示意画面和相机角度；最多同时选择 3 帧。\r
- 初始状态选择连续三帧 F1-F3，用红色反馈说明相邻帧重复过多；选满 3 帧后其它候选会暂时禁用，必须先撤下一帧。\r
- 新增 Canvas 转弯轨迹：所有候选点固定显示，选中帧出现相机和朝向射线，反馈文案随帧间隔与首尾跨度同步变化。\r
- 新增三项诊断：“帧数约束”“最小间隔”“首尾跨度”；三项均满足时才进入绿色“关键帧组合成立”状态。\r
- 新增 Video-VAE 与 Keyframe-VAE 的文字化编码对照，解释连续时空压缩与稀疏关键帧保真的差别，不再依赖两台相机自动移动。\r
- 新增重置按钮，可一键恢复连续三帧的失败起点，方便重复审查不同组合。\r
- 新增论文证据区，明确展示 RotErr \`0.762 → 0.492\`、ATE \`2.141 → 1.768\` 且两项均为越低越好。\r
- 调整 \`src/data/tutorial.ts\`：更新模块标题与描述，写明 8 选 3、重复诊断、跨度诊断和论文证据阅读顺序。\r
- 调整 \`src/styles/paper.css\`：新增候选帧网格、缩略视图、诊断条、编码方式对照、指标条和手机端两列/单列布局。\r
- 调整 \`REFERENCES.md\`：新增关键帧谜题的论文映射与阈值边界。\r
\r
### 证据边界\r
\r
- 8 个候选视角、最多选择 3 帧、最小间隔 2 个候选位和首尾跨度 6 个候选位均为教程设计的谜题规则，不是论文训练参数或采样算法。\r
- 谜题用于解释“减少相邻重复、保留更大视角变化”的直觉，不声称手动选择 F1/F4/F8 就能复现论文模型。\r
- RotErr 与 ATE 数字来自论文的选择性冻结配置比较，不由上方选择器计算，也不能归因于某一组手动关键帧。\r
- 全量训练的部分视觉指标更高，但相机控制与泛化存在取舍；教程不把单一相机指标解释为模型总质量。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，62 个模块完成转换。\r
- 浏览器确认模块使用真实注册组件 \`hy-keyframes.tsx\`；页面生成 8 个候选帧按钮、3 个诊断状态和 1 个独立论文证据区。\r
- 初始 F1/F2/F3 状态选中 3 帧并禁用其余 5 帧，反馈为“相邻候选重复过多”。\r
- F1/F3/F5 状态满足最小间隔但首尾跨度不足，界面只点亮前两项诊断并提示快速转弯覆盖不足。\r
- F1/F4/F8 状态选中 3 帧、最小间隔 3、首尾跨度 7，进入绿色成功状态，Keyframe-VAE 对照同步显示“稀疏关键帧覆盖整段转弯”。\r
- 桌面端截图确认轨迹、候选帧、诊断条、编码对照和反馈没有重叠；390×844 手机端候选帧切换为两列，诊断与编码对照切换为单列。\r
- 390×844 手机端页面内容宽度与滚动宽度均为 375px，无页面级横向溢出；本地教程页面日志无错误或警告。\r
- paper-skill 结构校验通过，保持 10 个章节、14 个主动模块、3 个双模块章节与 16 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，教程成功重新构建到 \`site/papers\`。\r
\r
### 审查重点\r
\r
- 初始连续三帧必须是失败状态；撤下一帧后其它候选应重新启用。\r
- F1/F3/F5 只能通过间隔诊断，不能错误进入最终成功状态；F1/F4/F8 应同时通过三项诊断。\r
- 候选帧选择必须同步更新 Canvas 相机位置、诊断数字、编码对照和反馈颜色。\r
- RotErr 与 ATE 必须继续放在“论文证据，不由上方选择器计算”区域，不能随谜题选择变化。\r
\r
## V0.19「盲区猎场·双轨勘景契约」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完全重做模块 3.1，删除“点击五类路线，只看一条固定路径与一句说明”的单选交互。\r
- 新增盲区勘景任务：读者先选择物体背面、走廊远端或俯视盲区，再从五类 WorldNav 路线中组合最多两类策略。\r
- 将路线是否触达目标、是否形成互补观察、执行条件与论文表 1 数量上限放入同一操作闭环。\r
- 新增错误组合和预算上限状态：路线未覆盖目标时明确指出缺口，两类策略选满后禁用其它路线并要求先撤下一条。\r
\r
### 模块变更明细\r
\r
- 调整模块 3.1，标题由“五类轨迹覆盖实验”改为“盲区勘景任务台”，组件文件为 \`src/modules/hy-trajectory.tsx\`。\r
- 新增三个盲区标签页：“物体背面”“走廊远端”“俯视盲区”；切换目标时自动装入一条能触达目标的起始策略。\r
- 为常规、环绕、重建感知、漫游和航拍路线补充覆盖对象、执行条件、论文表 1 最大数量与独立 Canvas 路径。\r
- 新增最多两类策略的组合选择；选满两类后，其余未选路线进入禁用状态，避免无上限堆叠所有路线。\r
- Canvas 同时绘制五类路线的灰色候选路径，只把当前选中路线着色，并在路线终点显示相机；目标框会随是否覆盖切换红/绿状态。\r
- 新增任务判定区，区分“未覆盖”“单一路线已触达”“推荐互补组合完成”三种状态，不使用虚构覆盖率或路线总分。\r
- 为三个盲区分别设置教学推荐组合：物体背面使用环绕 + 重建感知，走廊远端使用漫游 + 常规，俯视盲区使用航拍 + 重建感知。\r
- 调整 \`src/data/tutorial.ts\`：更新模块标题与描述，明确先选盲区、再组合路线的操作方式。\r
- 调整 \`src/styles/paper.css\`：新增目标标签、任务工作台、路线策略按钮、三态反馈、禁用状态与手机端单列布局。\r
- 调整 \`REFERENCES.md\`：新增路线组合教学映射，说明推荐组合来自路线用途的教学转译，不是论文报告的全局最优策略。\r
\r
### 证据边界\r
\r
- 五类路线的最大数量、对象绑定与迭代执行条件来自论文表 1；教程中的“两类策略上限”只是为了形成可审查的组合操作，不是论文预算参数。\r
- 三组推荐组合依据路线用途进行教学映射，不代表论文报告了这三组组合的统一覆盖率、胜率或全局最优性。\r
- WorldNav 仍是场景解析、NavMesh、对象检测、碰撞约束与启发式路线的系统组合，不能写成端到端学习的最优相机规划器。\r
- “单一路线已触达”不等于路线无效；界面只提示观察类型仍然单一，需要另一类策略补充证据。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，62 个模块完成转换。\r
- 浏览器实测三个盲区：起始单路线均进入“已触达”状态，加入对应第二条路线后均进入“互补完成”状态。\r
- 每个推荐组合选满两类策略后，剩余三条路线均正确禁用；撤下一条后可以重新选择。\r
- 物体背面目标下选择“常规 + 漫游”时，任务保持红色“未覆盖”状态，并提示撤下一条路线再选择能覆盖目标的策略。\r
- 桌面端截图确认多条候选路线、已选路线、相机终点、目标框、任务判定与五张路线条件卡没有重叠。\r
- 390×844 手机端页面内容宽度与滚动宽度均为 375px，无页面级横向溢出；目标、工作台与路线卡均计算为单列布局。\r
- paper-skill 结构校验通过，保持 10 个章节、14 个主动模块、3 个双模块章节与 16 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，教程成功重新构建到 \`site/papers\`。\r
- 浏览器桌面端与手机端日志均无错误或警告。\r
\r
### 审查重点\r
\r
- 三个盲区的目标标题、推荐组合、Canvas 目标框与任务反馈必须同步切换。\r
- 任意时刻最多只能选两类路线；选满后其它路线应禁用，不能无条件把五类路线全部叠加。\r
- 错误组合必须保持“未覆盖”状态；单路线触达与双路线互补完成必须使用不同反馈。\r
- 路线卡中的“最大数量”必须继续标为表 1 启发式上限，不能被误读为本任务的预算成本或质量分数。\r
\r
## V0.18「记忆回廊·世界状态压力试炼」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 将模块 1.0 从“四个标签切换四组说明”升级为可交叉操作的世界状态实验，新增遮挡、回访与动作三项压力测试。\r
- 为视频生成、动作条件视频世界、显式三维重建和 HY-World 2.0 编写 12 组独立反馈，不再用同一套动画只替换少量文案。\r
- 新增房间状态示意：相机位置、遮挡区表达与椅子位置会随测试和模型范式变化，帮助读者区分“生成新画面”“恢复观测几何”“保存显式资产”和“运行时动作响应”。\r
- 新增三栏状态账本，同步展示每个范式对未见区域、离开后回访和动作反馈的处理方式。\r
\r
### 模块变更明细\r
\r
- 调整模块 1.0“世界模型概念实验室”，组件文件为 \`src/modules/hy-world-model-basics.tsx\`。\r
- 新增三项压力测试按钮：“绕到遮挡背面”“离开后再回访”“推动场景物体”；按钮与四个范式标签形成 4×3 状态矩阵。\r
- 每个组合都定义独立的结论强度、结论句、解释、未见区域策略、回访方式和动作响应，共 12 条不同判断。\r
- 新增房间示意区：遮挡测试改变相机朝向，动作测试在动作视频世界与 HY-World 2.0 下移动椅子，四种范式使用不同的遮挡区状态色。\r
- 新增结论反馈区，使用绿色、橙色和红色分别表示“该范式的主要优势”“能力有条件”“不是该范式主要目标”，不使用虚构分数。\r
- 新增状态账本，三列分别显示“未见区域”“离开再回访”“动作响应”，并在手机端转为单列。\r
- 调整 \`src/data/tutorial.ts\`：模块描述改为明确说明三项压力测试与四类比较维度。\r
- 调整 \`src/styles/paper.css\`：新增测试按钮、房间示意、状态反馈、状态账本与响应式布局。\r
- 调整 \`REFERENCES.md\`：新增状态持久性实验的资料映射与教学边界，说明该实验不是统一数据集排行榜。\r
\r
### 证据边界\r
\r
- 三项压力测试是基于世界模型范式与 HY-World 2.0 官方“Why 3D”说明设计的教学实验，不是论文报告的 12 组消融或用户实验。\r
- “动作视频世界”用于解释动作条件像素 rollout 的范式特征，不代表所有在线视频世界模型都具有相同长期记忆能力。\r
- HY-World 2.0 的“推动物体”判断只覆盖 WorldLens 运行时、角色、碰撞与资产交互的系统能力；完整世界生成仍然在运行前离线完成。\r
- 稀疏输入生成得到的遮挡背面来自生成先验，不能升级为对真实场景的测量或数字孪生证据。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，62 个模块完成转换。\r
- 浏览器遍历 4 个范式与 3 项测试共 12 种组合，12 组均有非空状态、结论与三项账本输出，且 12 条结论互不重复。\r
- 桌面端截图确认测试按钮、房间示意、结论反馈和账本在同一视口内形成清晰的操作—反馈关系。\r
- 390×844 手机端页面内容宽度与滚动宽度均为 375px，无页面级横向溢出；测试按钮、场景/结论和状态账本均切换为单列。\r
- paper-skill 结构校验通过，保持 10 个章节、14 个主动模块、3 个双模块章节与 16 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，教程成功重新构建到 \`site/papers\`。\r
- 浏览器桌面端与手机端日志均无错误或警告。\r
\r
### 审查重点\r
\r
- 依次切换四个范式和三项测试，确认结论、状态强度和三项账本同步变化，而不是只改变标题。\r
- 在“推动场景物体”中，动作视频世界与 HY-World 2.0 的椅子应产生位移；普通视频生成和纯重建不应伪装成在线动作模型。\r
- HY-World 2.0 的遮挡测试必须保留“生成先验，不是真实测量”的边界，动作测试必须保留“运行时交互，不是在线再生成”的边界。\r
- 手机端三项测试按钮、房间示意和长结论文字不得重叠或产生页面级横向滚动。\r
\r
## V0.17「终焉校准仪·效果对照解放」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 对论文第 32-34 页进行文本与页面渲染双重核对，确认 WorldMirror 的低分辨率在不同协议中确实存在 \`189×259\` 与 \`182×252\` 两种写法。\r
- 在模块 7.1 新增协议差异提示：相机姿态 AUC 使用正文/表 12 的 L=189×259，点图重建表 11 单独使用 L=182×252；中、高档一致。\r
- 强化模块 10.2 的效果比较：新增“当前模型 → HY-World 2.0”左右对照和“读者真正能感知的变化”，不再只堆叠两段抽象说明。\r
- 对第 4、5、6、7、9 章全部公式符号进行可点击性审查，并修复第 6 章第三个 \`x_t\` 显示为可点击却不产生解释的问题。\r
- 汇总全站交互形式，确认新增版本已经覆盖范式切换、任务分流、动画对照、路线选择、消融切换、诊断匹配、分辨率探针、架构路径、创新筛选、证据判决和能力矩阵等不同操作。\r
\r
### 模块变更明细\r
\r
- 调整模块 7.1“分辨率外推变插值”，组件文件为 \`src/modules/hy-resolution.tsx\`。\r
- 在三项读数与反馈之间新增灰色协议提示，不改变 L/M/H 按钮、位置探针或 AUC 数值。\r
- 提示明确区分表 12 相机姿态/深度/NVS 使用的 L=189×259 与表 11 点图重建脚注的 L=182×252，避免把论文内部的任务协议差异误判为教程录入错误。\r
- 调整模块 10.2“模型能力进化图鉴”，组件文件为 \`src/modules/hy-model-evolution.tsx\`。\r
- 为 7 条功能轴新增 \`readerImpact\` 字段，分别解释生成、重建、全景、扩展、资产、交互和开放复现对用户实际工作流的影响与代价。\r
- 详情区新增左右效果对照：左侧显示当前选中模型在该功能上的证据状态与实现形态，右侧显示 HY-World 2.0 的对应升级；中间箭头只表示阅读对照，不表示所有模型都是线性前代。\r
- 新增绿色“读者真正能感知的变化”区，强调持久资产、跨轨迹稳定、运行时漫游、复现门槛等实际结果。\r
- 原四字段详情改为“功能用途、代际/外部比较、当前证据强度、证据与适用边界”，删除与左右对照重复的说明。\r
- 调整 \`src/styles/paper.css\`：新增协议提示、左右效果对照、用户影响区及手机端单列布局。\r
- 调整第 6 章 DMD 公式数据，文件为 \`src/data/tutorial.ts\`：将重复三次的 \`x_t\` 导数项等价缩写为 \`J_θ\`，并在符号解释中保留 \`J_θ = dx_t/dθ\` 的含义，避免框架对第三个同名节点产生空反馈。\r
\r
### 证据边界\r
\r
- PDF 第 32 页正文将三档推理分辨率写为 189×259、378×518、756×1036；第 34 页表 11 脚注将点图任务低档写为 182×252。教程保留两者并标注任务来源。\r
- 左右效果对照不是统一实验排行榜；对于 HY-World 1.5、GenEx、Marble 等不同范式模型，只比较当前资料明确覆盖的功能和输出形态。\r
- “读者感知变化”是对论文与官方系统能力的教学转译，不增加新的性能数字，也不替代证据边界。\r
- \`J_θ\` 是教程为了交互稳定性引入的导数项缩写，不是新增训练机制；它仍表示原式中的 \`dx_t/dθ\`。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，62 个模块完成转换；paper-skill 结构校验保持 10 个章节、14 个主动模块、3 个双模块章节与 16 个注册组件。\r
- 仓库 \`catalog\`、\`validate\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，教程成功重新构建到 \`site/papers\`。\r
- 浏览器逐项点击第 4、5、6、7、9 章共 22 个公式高亮节点，所有节点均显示非空解释；第 6 章两个 \`x_t\` 与 \`J_θ\` 均能正确反馈。\r
- 在 10.2 分别选择 HY-World 1.5、WorldMirror 1.0、GenEx 与 Marble 1.0 的可用单元格，模型标题、左右效果对照和读者影响区均同步更新。\r
- 10.2 共 15 个“未报告”单元格，浏览器确认 15 个全部处于禁用状态，不会展开伪造详情。\r
- 390×844 手机端视口下，页面内容宽度与滚动宽度均为 375px，无页面级横向溢出；协议提示、效果对照与读者影响区均计算为单列布局。\r
- 手机端截图复核 7.1 的 L/M/H 按钮、Canvas 与说明文字没有重叠；浏览器日志无错误或警告。\r
\r
### 审查重点\r
\r
- 模块 7.1 必须同时显示两个低档尺寸及各自来源，不能把它们合并为一个数字。\r
- 在 10.2 依次点击 HY-World 1.5、WorldMirror 1.0、GenEx 和 Marble 的可用状态，确认左右对照与用户影响同步变化。\r
- “未报告”15 个单元格继续保持禁用，左右对照不能为它们生成伪造详情。\r
- 第 4、5、6、7、9 章公式中的所有高亮符号都应可点击并出现解释；第 6 章的 \`J_θ\` 应解释为 \`dx_t/dθ\`。\r
\r
## V0.16「六芒创新阵·证据星核点火」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 新增模块 8.2“创新证据星图”，把论文亮点从章节叙述中抽出，形成可主动筛选和逐项审查的创新地图。\r
- 将贡献拆为“核心方法、训练与效率、系统集成、运行时能力”四类，避免把模型机制、训练工程、完整管线和官方演示统一包装成算法创新。\r
- 收录 6 个创新节点：任务分流统一框架、HY-Pano 2.0、WorldNav、WorldStereo 2.0、WorldMirror 2.0、3DGS + WorldLens。\r
- 每个节点均固定呈现“旧问题 → 新机制 → 带来什么”的因果链，并附论文证据、证据定位、关键词和不能外推的边界。\r
- 在 \`REFERENCES.md\` 增加创新证据索引，集中记录各子系统的问题、机制、证据与限制。\r
\r
### 模块变更明细\r
\r
- 新增模块 8.2，组件文件为 \`src/modules/hy-innovation-map.tsx\`，组件 ID 为 \`hy-innovation-map\`。\r
- 主操作一是切换四类贡献筛选器；每次切换会改变当前审查问题、可选创新节点和默认详情。\r
- 主操作二是点击当前分类下的节点；详情区同步更新贡献类型、子系统、问题、机制、效果、论文数字、协议限制与关键词。\r
- “核心方法”覆盖 HY-Pano、WorldNav、WorldStereo、WorldMirror；“训练与效率”覆盖 WorldStereo、WorldMirror、3DGS；“系统集成”覆盖任务分流、WorldNav 与资产运行时；“运行时能力”只保留 3DGS + WorldLens。\r
- HY-Pano 节点使用表 4 I2P；WorldNav 使用表 1；WorldMirror 使用表 11 与表 14；3DGS 使用表 9；WorldStereo 使用教程已核对的关键帧和记忆消融数字。\r
- WorldNav 详情明确标注“启发式组合，不是端到端全局最优规划”；WorldLens 详情明确标注“官方 GIF 不是物理真实性或统一帧率基准”。\r
- 修改 \`src/modules/registry.tsx\` 注册新组件；修改 \`src/data/tutorial.ts\` 将模块 8.2 加入第 8 章，并更新章标题、桥接、洞察和 takeaway。\r
- 调整 \`src/styles/paper.css\`：新增贡献筛选、创新节点、三段因果链、证据/边界双栏、关键词和三档响应式布局。\r
\r
### 证据边界\r
\r
- 模块不计算“创新分数”，也不根据节点数量判断哪个子系统更重要。\r
- 同一节点可以同时属于多个贡献类型；分类用于说明证据性质，不代表论文官方章节划分。\r
- 系统集成和运行时能力是论文整体贡献的一部分，但不能自动等同于新的网络结构或统一实验领先。\r
- 所有定量数字继续附带数据集、指标方向、分辨率、硬件或子协议边界。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，62 个模块完成转换；paper-skill 结构校验升级为 10 个章节、14 个主动模块、3 个双模块章节与 16 个已注册组件。\r
- 仓库 \`validate\`、\`catalog\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，单篇教程成功重新构建到发布目录。\r
- 浏览器逐一切换四类筛选器，节点数分别为核心方法 4、训练与效率 3、系统集成 3、运行时能力 1；每次切换都自动选择该分类中的有效节点和审查问题。\r
- WorldNav 详情明确显示五类轨迹的点云/语义/NavMesh/碰撞机制，并保留“启发式组合、不是端到端全局最优”的限制。\r
- WorldMirror 详情正确显示表 11 的 \`0.079 → 0.037\` 为越低越好的 Acc. 误差，并将表 14 的 \`5.60 秒\` 限制在 H20 四卡、128 视图重建步骤。\r
- 3DGS + WorldLens 详情同时显示 \`6.000M → 1.381M\` 与 \`PSNR 25.176 → 25.023\`，并说明高斯减少不是无损、官方 GIF 不是物理真实性或统一帧率基准。\r
- 390×844 手机端页面宽度为 375px，无页面级横向溢出；筛选器、节点、三段因果链和证据/边界区全部变为单列，训练类筛选仍正确显示 3 个节点。\r
- 浏览器桌面端与手机端日志均无错误或警告。\r
\r
### 审查重点\r
\r
- 切换四类筛选器时，节点数量应分别为 4、3、3、1，且当前详情必须自动落到该分类中的有效节点。\r
- 点击 WorldNav，确认界面没有把五类路线说成学习得到的最优策略。\r
- 点击 WorldMirror，确认 0.079→0.037 标为越低越好的误差，5.60 秒保留 H20 四卡与 128 视图条件。\r
- 点击 3DGS + WorldLens，确认 6.000M→1.381M 同时显示 PSNR 变化，且官方演示没有升级为定量物理结论。\r
\r
## V0.15「世界观测镜·概念星图展开」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 将第 1 章升级为“先理解世界模型：一套系统，两种任务”，在进入 HY-World 管线前先回答“世界模型到底是什么”。\r
- 新增模块 1.0“世界模型概念实验室”，对比普通视频生成、动作条件视频世界、显式三维重建与 HY-World 2.0 四种范式。\r
- 新增可切换的系统剖面，逐项展示输入线索、内部世界状态、输出形式、动作反馈闭环、擅长能力和不可混写的边界。\r
- 新增六个术语抽屉：世界模型、生成/重建/模拟、显式三维表示、3DGS、数字孪生和持久世界。\r
- 新增四阶段发展史暗格，从 2018 年环境动力学世界模型、2024 年生成式交互环境、2025 年在线像素与显式三维路线分流，讲到 2026 年 HY-World 2.0 的系统连接方式。\r
- 补充 \`REFERENCES.md\` 的世界模型概念资料，加入《World Models》、Genie 2 官方介绍与 HY-World 2.0 官方“Why 3D World Models?”说明。\r
\r
### 模块变更明细\r
\r
- 新增模块 1.0，组件文件为 \`src/modules/hy-world-model-basics.tsx\`，组件 ID 为 \`hy-world-model-basics\`。\r
- 主操作是切换四个观察镜头；每次切换会同步改变系统问题、输入、内部状态、输出、反馈闭环、四项能力判定、优势和边界。\r
- 四项能力轴固定为“补出未见内容、忠实恢复真实几何、持久三维资产、动作反馈闭环”，状态使用“明确具备 / 部分覆盖 / 不是主要目标”，避免用红叉制造单一排行榜。\r
- HY-World 2.0 初始状态明确显示文本/单图生成、多视图/视频重建、显式三维资产和 WorldLens 交互，同时保留“完整生成分钟级、生成区域不是测量”的限制。\r
- 术语与发展史使用原生可展开区域，摘要下方均显示灰色点击提示；展开内容不会改变主交互状态。\r
- 新增三条一手延伸链接，并在 \`REFERENCES.md\` 记录资料用途和不能外推的结论。\r
- 修改 \`src/modules/registry.tsx\` 注册新组件；修改 \`src/data/tutorial.ts\` 把模块 1.0 放在任务调度台之前，并更新第 1 章标题、桥接、洞察和 takeaway。\r
- 调整 \`src/styles/paper.css\`：新增四镜头导航、系统剖面、能力轴、术语抽屉、发展史暗格和桌面/平板/手机三档响应式布局。\r
\r
### 证据边界\r
\r
- “世界模型”在不同文献中的定义并不完全相同；模块使用的是帮助阅读的广义教学定义，不宣称存在唯一标准。\r
- 2018-2026 时间线只选择与本教程最相关的代表性路线，不是完整领域综述，也不按年份断言路线彼此替代。\r
- 普通视频生成、动作条件世界、三维重建和 HY-World 2.0 的四项能力状态是范式解释，不是统一数据集上的实验评分。\r
- HY-World 2.0 的具体方法、数字与限制仍以论文为准；官方 README 和产业博客只负责补充概念背景。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，61 个模块完成转换；paper-skill 结构校验升级为 10 个章节、13 个主动模块、2 个双模块章节与 15 个已注册组件。\r
- 仓库 \`validate\`、\`catalog\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，单篇教程成功重新构建到发布目录。\r
- 浏览器逐一切换四个观察镜头，内部状态分别更新为视频潜变量、动作条件视频状态、显式几何，以及 HY-World 2.0 的全景/轨迹/记忆/显式几何组合；四项能力判定和边界同步变化。\r
- 10 个扩展槽均可展开：6 个术语抽屉和 4 个发展史暗格；“数字孪生”展开后明确显示文本生成世界不能自动称为真实场景数字孪生，“2018”暗格正确说明经典环境动力学路线。\r
- 两组扩展槽在收起状态即可看到灰色点击提示；三条延伸来源链接分别指向 World Models、Genie 2 官方介绍和 HY-World 2.0 官方 Why 3D 章节。\r
- 联网核验 World Models arXiv、Genie 2 官方页面和 HY-World 2.0 官方 README 均返回成功状态。\r
- 390×844 手机端页面内容宽度为 375px，无页面级横向溢出；四镜头、系统剖面、四能力轴、判断区和扩展槽全部变为单列，手机端切换状态正常。\r
- 浏览器桌面端与手机端日志均无错误或警告。\r
\r
### 审查重点\r
\r
- 四个观察镜头切换时，内部世界状态和四项能力必须真正变化，不能只改标题。\r
- “动作条件视频世界”不得被描述为天然拥有显式三维资产；“三维重建”不得被描述为可以任意想象未见空间。\r
- 打开术语“数字孪生”，确认文本明确限制在真实多视图/视频重建语境。\r
- 手机端四镜头、四能力轴、系统剖面、术语和发展史均应变为单列，页面本身不得横向溢出。\r
\r
## V0.14「三相炼成阵·训练处方觉醒」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 完全重做模块 6.1，删除只会依次高亮三个阶段的“上一步 / 下一步”交互。\r
- 新增训练故障诊断玩法：学习者需要把“相机不听指令”“跨轨迹空间漂移”“质量足够但推理过慢”分别匹配到领域适配、中段记忆训练和后蒸馏。\r
- 错误处方不再只是显示错误颜色，而会说明被选阶段真正解决的能力，以及为什么正确阶段必须先于或后于其它阶段。\r
- 新增三项课程进度：相机控制、跨轨迹一致性和四步生成器；只有三个故障均诊断正确，才显示完整训练顺序及“四步并不等于整套系统实时”的边界。\r
- 修复第 6 章公式中的不可点击符号：原清单包含正文未出现的 \`G_θ\`，现改为正文实际出现的 \`L_DMD\`、\`x_t\` 与 \`θ\`。\r
\r
### 模块变更明细\r
\r
- 调整模块 6.1，组件文件为 \`src/modules/hy-training-stages.tsx\`，标题改为“训练诊断台：给故障开对处方”。\r
- 新增三个案例标签页，每个标签显示案号、故障名和“待诊断 / 已诊断”状态；已解决案例使用绿色顶边，当前案例使用蓝色顶边。\r
- 新增三张训练处方按钮：领域适配、记忆训练、后蒸馏。选择后 Canvas 中对应阶段即时变色，并显示“处方命中”或“顺序不匹配”。\r
- 相机控制案例强调关键帧潜空间与相机适配器；跨轨迹案例强调 GGM 与 SSM++；速度案例强调 DMD 只在生成器能力已经学好后进行四步蒸馏。\r
- Canvas 底部新增三条定性能力条，不使用虚构分数；能力条只在对应案例诊断成功后点亮。\r
- 新增课程依赖区，固定解释“领域适配 → 记忆训练 → 后蒸馏”，并提供“重新诊断”按钮恢复初始状态。\r
- 调整 \`src/data/tutorial.ts\` 的模块标题、描述和第 6 章公式符号表；没有修改论文公式正文。\r
- 调整 \`src/styles/paper.css\`：新增案例标签、处方状态、正确/错误反馈、课程依赖和移动端单列布局。\r
\r
### 证据边界\r
\r
- 三个案例是对论文训练流程的教学化故障映射，不是论文报告的独立消融实验或故障率统计。\r
- 能力条只表示课程依赖是否被学习者正确识别，不表示性能百分比或训练完成度。\r
- 四步推理只对应 WorldStereo 2.0 的 DMD 蒸馏生成器；完整世界生成仍是包含全景、规划、扩展、重建和资产处理的多阶段管线。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，60 个模块完成转换；paper-skill 结构校验保持 10 个章节、12 个主动模块、2 个双模块章节与 14 个注册组件。\r
- 仓库 \`validate\`、\`catalog\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过，单篇教程成功重新构建到发布目录。\r
- 浏览器故意为案 1 选择“中段记忆训练”时，界面显示错误状态，并解释该阶段解决跨轨迹一致性、案 1 应先建立关键帧潜空间与相机控制。\r
- 三案依次选择领域适配、记忆训练、后蒸馏后，三个标签均变为“已诊断”，课程依赖区显示完整顺序和“四步只属于 WorldStereo 2.0 生成器”的边界；切换案例不会丢失状态。\r
- 点击“重新诊断”后，三案全部恢复为“待诊断”；Canvas、处方按钮和反馈同步回到初始状态。\r
- 第 6 章公式生成 7 个点击节点，对应 5 类独立符号 \`L_DMD\`、\`s_real\`、\`s_fake\`、\`x_t\`、\`θ\`；逐类点击均显示正确解释。\r
- 390×844 手机端页面宽度为 375px，无页面级横向溢出；案例、处方和课程依赖均切换为单列，手机端正确处方可正常提交。\r
- 浏览器桌面端和手机端日志均无错误或警告。\r
\r
### 审查重点\r
\r
- 对任一案例先故意选择错误处方，确认反馈能说清该阶段真正解决什么，以及正确阶段为何不同。\r
- 三案全部选对后，确认三个能力条均点亮，课程依赖区显示完整顺序和四步生成器边界。\r
- 切换已诊断案例时不得丢失完成状态；点击“重新诊断”应清空三案状态。\r
- 第 6 章公式中的 \`L_DMD\`、\`s_real\`、\`s_fake\`、\`x_t\` 与 \`θ\` 应可以分别点击。\r
\r
## V0.13「归一星尺·像素探针复苏」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 重做模块 7.1 的分辨率交互，删除在部分设备上难以准确切档的连续滑杆，改为可直接点击的 L/M/H 三档按钮。\r
- 新增“靠近起点 / 网格中心 / 靠近终点”位置探针，让学习者观察同一相对位置在原始整数索引与归一化坐标中的差异。\r
- 修复第 7 章公式无法点击的问题：原符号清单使用 \`i, j\`、\`H_p, W_p\` 等组合字符串，公式正文中没有对应的连续文本，因此框架无法生成点击节点；现已拆为六个实际出现的独立符号。\r
- 调整模块 10.2 的模型顺序为 HY-World 2.0、HY-World 1.5、HY-World 1.0、WorldMirror 1.0、GenEx、video2world、Marble 1.0。\r
- 删除模块 10.2 详情区中的 GIF 与相关数据字段；官方 GIF 仍保留在第 8、9 章的机制与资产模块中，不再重复占用模型比较区域。\r
\r
### 模块变更明细\r
\r
- 调整模块 7.1“分辨率外推变插值”，组件文件为 \`src/modules/hy-resolution.tsx\`。\r
- 分辨率控制从一个 \`range\` 滑杆改为三个显式按钮；按钮同时显示档位和像素尺寸，选中状态使用蓝色边框、背景和 \`aria-pressed\`。\r
- 新增第二组位置探针按钮。切换探针后，Canvas 中两侧橙色标记同步移动，读数区同时更新标准索引范围、归一化坐标和 WorldMirror 2.0 相对 1.0 的 AUC@30 差值。\r
- Canvas 左侧展示“标准 RoPE 的索引范围随网格扩张”，右侧展示“归一化 RoPE 始终落在 [-1,1]”；示意线明确注明不代表真实 patch 数，避免把教学采样密度误当论文结构参数。\r
- L/M/H 三个反馈状态分别解释训练附近、中档对照和训练外高分辨率；高分辨率状态保留论文表 11 的 66.29 与 86.89，并明确结论只覆盖对应协议与先验条件。\r
- 调整第 7 章公式数据 \`src/data/tutorial.ts\`：\`x̂_i\`、\`ŷ_j\`、\`H_p\`、\`W_p\`、\`i\`、\`j\` 均可直接点击并显示各自含义。\r
- 调整模块 10.2“模型能力进化图鉴”，组件文件为 \`src/modules/hy-model-evolution.tsx\`。\r
- 模型矩阵顺序改为“目标模型 → 在线视频前代 1.5 → 系统级前代 1.0 → 重建分支前代 → 外部参照”；所有 15 个“未报告”状态继续保持禁用。\r
- 删除 10.2 的 \`OfficialGif\` 引用、功能 GIF 字段与详情区媒体渲染，比较模块现在只保留功能用途、当前实现、2.0 改进点、证据边界和来源链接。\r
- 调整 \`src/styles/paper.css\`：新增三档按钮、探针按钮、三项读数与移动端单列布局；没有修改框架样式文件。\r
\r
### 证据边界\r
\r
- 7.1 的 AUC@30 数字来自论文表 12，档位尺寸按论文第 32 页正文的 189×259、378×518、756×1036；下方表 11 点图任务的低档另为 182×252。Canvas 中 6/9/13 条示意线只表达“分辨率越高，采样越密”，不是论文报告的真实 patch 网格数量。本行由 V0.17 完成证据更正。\r
- 归一化读数由章节公式 \`(2i+1)/H_p-1\` 的一维示意计算得到，用于解释固定区间映射，不新增论文结论。\r
- 10.2 的排序只改变阅读优先级，不改变各模型能力状态、发表时间、比较结论或“未报告不等于不支持”的规则。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，60 个模块完成转换；paper-skill 结构校验保持 10 个章节、12 个主动模块、2 个双模块章节与 14 个已注册组件。\r
- 仓库 \`validate\`、\`catalog\`、\`validate:pr -- main\` 和 \`build:paper -- hy_world_2_0\` 全部通过，单篇教程成功重新构建到发布目录。\r
- 桌面端实测 L/M/H 三档和三个位置探针均可点击；高分辨率状态显示 WorldMirror 2.0 相对 1.0 的 AUC@30 差值 \`+20.60\`，探针从起点移动到终点时归一化读数由 \`-0.77\` 变为 \`0.77\`。\r
- 第 7 章公式生成 6 个可点击节点：\`x̂_i\`、\`i\`、\`H_p\`、\`ŷ_j\`、\`j\`、\`W_p\`；点击后显示对应解释，再次点击同一符号可正常收起。\r
- 模块 10.2 的表头顺序实测为 HY 2.0、HY 1.5、HY 1.0、WM 1.0、GenEx、video2world、Marble 1.0；49 个能力状态中仍有 15 个“未报告”禁用项，详情区 GIF 数量为 0。\r
- 390×844 手机端页面内容宽度为 375px，无页面级横向溢出；7.1 的档位与读数自动变为单列，模型矩阵继续只在自身 283px 容器内横向滚动。\r
- 浏览器桌面端与手机端日志均无错误或警告。\r
\r
### 审查重点\r
\r
- 依次点击 L、M、H，确认档位无需拖动即可切换，Canvas 标题、两条 AUC 和反馈文字同步更新。\r
- 在任意分辨率下切换三个位置探针，确认橙色标记和归一化坐标同步变化。\r
- 点击第 7 章公式中的六类符号，确认解释框出现；再次点击同一符号应收起。\r
- 模块 10.2 的前三列必须为 HY-World 2.0、HY-World 1.5、HY-World 1.0，详情区不再出现 GIF。\r
\r
## V0.12「时序领航灯·灰格静默结界」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 调整模块 10.2 的模型顺序：HY-World 2.0 移到第一列，其后依次为系统前代 HY-World 1.0、在线视频前代 HY-World 1.5、重建分支前代 WorldMirror 1.0，最后排列 GenEx、video2world 与 Marble 1.0 三个外部参照。\r
- 在每个模型表头新增时间标记。论文模型优先显示 arXiv 首次公开日期；Marble 显示论文比较版本日期；video2world 因 HY-World 2.0 论文没有单列版本日期，明确显示“论文未单列日期”。\r
- 将 15 个“未报告”状态改为不可点击，保留灰色中性显示；其余 34 个有证据内容的状态继续支持点击展开。\r
- 图例中的“未报告”增加“不可展开”提示，矩阵下方灰色说明同步解释“未报告不等于不支持”。\r
\r
### 模块变更明细\r
\r
- 调整模块 10.2“模型能力进化图鉴”，组件文件为 \`src/modules/hy-model-evolution.tsx\`。\r
- 新增固定模型顺序数组 \`modelOrder\`，保证所有功能行都按“目标模型 → 历代模型 → 外部模型”排列，初始可见区域直接展示 HY-World 2.0。\r
- 模型表头从两行扩展为三行：模型简称、模型类型、发表/比较时间。HY-World 2.0 标记 2026-04-15，HY-World 1.0 标记 2025-07-29，HY-World 1.5 标记 2025-12-16，WorldMirror 1.0 标记 2025-10-12，GenEx 标记 2024-12-12。\r
- “未报告”按钮增加原生 \`disabled\` 状态、不可展开的 ARIA 标签和悬停提示；点击、键盘激活和自动详情切换均被阻止。\r
- 调整 \`src/styles/paper.css\`：新增时间行样式、禁用光标与灰色背景，并让 hover 选中效果只作用于可点击单元格。\r
\r
### 修改依据\r
\r
- HY-World 2.0：arXiv 2604.14268，首次公开于 2026-04-15。\r
- HY-World 1.0：arXiv 2507.21809，首次公开于 2025-07-29。\r
- HY-World 1.5 / WorldPlay：arXiv 2512.14614，首次公开于 2025-12-16；官方仓库新闻于 2025-12-17 发布技术报告与开源模型。\r
- WorldMirror 1.0：arXiv 2510.10726，首次公开于 2025-10-12。\r
- GenEx：arXiv 2412.09624，首次公开于 2024-12-12。\r
- Marble 1.0：沿用论文注明的比较版本截止日期 2026-03-30。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，60 个模块完成转换；paper-skill 结构校验继续保持 10 个章节、12 个主动模块、2 个双模块章节与 14 个已注册组件。\r
- 仓库 \`validate\`、\`catalog\`、\`validate:pr -- main\` 和 \`build:paper -- hy_world_2_0\` 全部通过。\r
- 浏览器确认七列顺序为 HY-World 2.0、HY-World 1.0、HY-World 1.5、WorldMirror 1.0、GenEx、video2world、Marble 1.0；七个表头均显示对应时间或明确的日期边界提示。\r
- 49 个状态中，15 个“未报告”按钮均为禁用状态，34 个有证据状态保持可点击；对禁用按钮执行强制点击测试后，详情仍停留在原模型与功能，没有触发状态切换。\r
- 390×844 手机端页面内容宽度为 375px，无页面级横向溢出；矩阵仍在 283px 容器内独立滚动，HY-World 2.0 的 124px 表头能完整容纳模型名、类型和时间三行信息。\r
- 浏览器页面日志无错误或警告。\r
\r
### 审查重点\r
\r
- 首个模型列必须是 HY-World 2.0，之后依次为 HY-World 1.0、HY-World 1.5、WorldMirror 1.0、GenEx、video2world、Marble 1.0。\r
- 检查七个表头均显示时间信息，且 video2world 不出现伪造日期。\r
- 点击灰色“未报告”单元格时详情区必须保持不变；键盘也不能激活该状态。\r
- 点击“完整支持”“局部支持”“仅定性”和“闭源参照”单元格时，详情区仍应正常同步。\r
\r
## V0.11「七曜世界谱·进化星阵全开」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 在第 10 章新增大型交互模块“模型能力进化图鉴”，将 HY-World 历代、关键重建前代与外部模型放入同一能力坐标系。\r
- 比较对象扩展为 7 个：HY-World 1.0、HY-World 1.5、WorldMirror 1.0、GenEx、video2world、Marble 1.0、HY-World 2.0。\r
- 设计 7 条功能轴：文本/单图世界生成、多视图/视频重建、360° 全景初始化、场景感知规划与世界扩展、3DGS/Mesh/点云资产、可漫游与角色物理交互、代码权重与复现入口。\r
- 新增 7×7 共 49 个可点击能力单元格。每次点击会同步更新当前模型、当前功能、证据状态、功能用途、模型实现、2.0 改进点、证据边界、来源链接和可用的官方 GIF。\r
- 建立“完整支持 / 局部支持 / 仅定性 / 论文未报告 / 闭源参照”五类状态；未报告和闭源使用中性灰色，不再用红叉暗示能力失败。\r
- 将 HY-World 1.5 明确标记为在线视频前代：它强调动作驱动的实时像素视频，2.0 强调离线构建后可持久保存、编辑和实时渲染的显式三维资产，二者不是简单线性替代。\r
- 将 Marble 1.0 的全部结论限制在论文截至 2026-03-30 的定性案例，不生成虚构分数；将 GenEx 的定量比较限制在表 4 的 I2P 子协议；将 video2world 的加速限制在论文报告的生成场景对齐流程。\r
- 扩充 \`REFERENCES.md\` 的比较资料部分，逐项记录 7 个模型的来源、可支持结论和不可外推内容。\r
\r
### 模块变更明细\r
\r
- 新增模块 10.2“模型能力进化图鉴”，组件文件为 \`src/modules/hy-model-evolution.tsx\`，组件 ID 为 \`hy-model-evolution\`。\r
- 模块 10.2 的唯一主操作是点击矩阵单元格；初始状态选择“HY-World 2.0 × 文本/单图世界生成”，让用户先看到目标模型的完整链路。\r
- 矩阵顶部固定显示 7 个模型和类型标签，左侧固定显示 7 条功能轴；目标模型 HY-World 2.0 使用绿色顶边提示，但没有把其它模型渲染成失败项。\r
- 点击任一单元格后，详情标题即时切换为“当前模型 × 当前功能”，右上角状态标签同步改变颜色与文字。\r
- 详情区新增“这个功能有什么用”“当前模型如何实现”“HY-World 2.0 的改进点”“证据与适用边界”四个固定审查字段，保证 49 个状态都能按同一结构检查。\r
- 模型来源链接随选择切换；外部模型同时显示 HY-World 2.0 论文比较依据，避免只给二手结论而没有一手入口。\r
- 稀疏输入生成和持久三维资产状态复用 \`official-mesh.gif\`；多视图/视频重建复用 \`official-reconstruction.gif\`；可漫游与角色物理交互复用 \`official-interactive.gif\`。\r
- GIF 图注明确写出“只展示 HY-World 2.0 对应能力，不代表与当前选择模型完成同协议动态对照”，防止把演示素材误读成比较实验。\r
- 修改 \`src/modules/registry.tsx\`，注册 \`hy-model-evolution\`；修改 \`src/data/tutorial.ts\`，把 10.2 挂载到第 10 章，并更新本章 insight 与第三条 takeaway。\r
- 修改 \`src/styles/paper.css\`，新增矩阵内部横向滚动、首列固定、五类状态配色、键盘焦点、点击选中边框、自动定位滚动余量、四字段详情和移动端单列布局；390px 下将功能列收窄为 148px、模型列固定为 124px，确保至少一列模型标题完整可见。\r
\r
### 使用素材与内容边界\r
\r
- HY-World 1.0、1.5 与 2.0 的范式描述以 HY-World 2.0 论文代际概述和腾讯官方仓库为准。\r
- WorldMirror 1.0→2.0 的改进依据包括 Normalized RoPE、深度-法线耦合、Depth mask head、token-budget dynamic sampling、SP/BF16/FSDP 与三阶段课程；高分辨率和效率数字沿用教程已核对的表 11、表 14。\r
- GenEx 只在 I2P 全景协议中显示 0.831→0.844 与 2.917→4.026 等论文数字，不据此判断其全部世界探索任务。\r
- video2world 只陈述论文给出的约 5 小时/场景与少于 2 分钟线性对齐，不把它写成通用视频重建速度结论。\r
- Marble 1.0 只显示“仅定性”或“闭源参照”，不出现伪造定量分数。\r
- 三个 GIF 均复用 V0.9 已落库的腾讯官方素材，本版本没有新增外部媒体文件。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，60 个模块完成转换；paper-skill 结构校验通过：10 个章节、12 个主动模块、2 个双模块章节、14 个已注册组件。\r
- 仓库 \`validate\`、\`catalog\`、\`validate:pr -- main\` 与 \`build:paper -- hy_world_2_0\` 全部通过；总目录生成后没有出现非预期作品变更。\r
- 浏览器在桌面端和 390×844 手机端遍历 49 个能力单元格，选中状态、详情标题、功能用途、模型实现、2.0 改进和证据边界均正确同步。\r
- Marble 1.0 的单图生成详情显示“仅定性”，没有虚构定量分数；GenEx 全景详情保留 I2P 与 0.831→0.844 边界；video2world 详情同时显示约 5 小时、少于 2 分钟和生成场景流程限制。\r
- 三个官方 GIF 均完整加载：重建与交互素材为 640×360，Mesh 素材为 520×293；切换全景或开放复现功能时不会误配 GIF。\r
- 390×844 下页面内容宽度为 375px，无页面级横向溢出；矩阵在 283px 容器内独立滚动，内部宽度 1016px，详情区自动变为单列，Marble 1.0 标题与状态完整可见。\r
- 浏览器页面日志无错误或警告。\r
\r
### 审查重点\r
\r
- 依次点击 HY-World 1.5 的“可漫游与角色物理交互”和“持久三维资产”，确认界面能说明在线视频交互与显式三维资产是不同范式。\r
- 点击 GenEx 的“全景初始化”，确认只引用 I2P 子任务数字；点击其它功能时不得把表 4 外推成全系统领先。\r
- 点击 video2world 的“密集输入重建”和“持久三维资产”，确认约 5 小时与少于 2 分钟的比较始终带有生成场景流程边界。\r
- 点击 Marble 1.0 任意橙色单元格，确认详情显示“仅定性”，且不存在虚构分数或红叉。\r
- 点击任意灰色“未报告”单元格，确认提示明确说明“未报告不等于不支持”。\r
- 在 390×844 移动端确认只在矩阵内部横向滚动，页面本身不得溢出；点击后四个详情字段与 GIF 不得遮挡或改变页面宽度。\r
\r
## V0.10「灰羽引导灵·折叠咒文显现」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 为 V0.9 新增的所有可折叠论文表格补充统一操作提示，解决用户不容易发现表格可以点击展开的问题。\r
- 提示文案为“点击此处展开/收起论文原表；表格过宽时可左右滑动查看完整数据”。\r
- 提示采用灰色 11px 小字，位于表格标题、表格范围说明下方；桌面端保持单行，移动端允许自然换行。\r
\r
### 模块变更明细\r
\r
- 调整共享组件 \`src/modules/hy-paper-evidence.tsx\` 的 \`PaperTable\` 摘要区域，新增 \`paper-table-hint\` 提示文本；所有表格通过同一组件自动获得提示，无需在各章节重复维护。\r
- 模块 2.1“全景初始化三步观察”的论文表 4 新增展开/收起与横向滑动提示。\r
- 模块 3.1“五类轨迹覆盖实验”的论文表 1 新增展开/收起与横向滑动提示。\r
- 模块 7.1“分辨率外推变插值”的论文表 11 新增展开/收起与横向滑动提示。\r
- 模块 9.1“高斯数量与画质取舍”的论文表 9 新增展开/收起与横向滑动提示。\r
- 模块 10.1“结论审判庭：八案证据挑战”中答题后解锁的表 4、表 11、表 9、表 14 同步新增提示。\r
- 调整 \`src/styles/paper.css\`：提示横跨摘要全部列，使用 \`#8792a5\`、11px、500 字重与正常字形，不改变原有表格标题、范围说明、折叠状态和数据布局。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，59 个模块完成转换。\r
- 桌面端检查确认提示为灰色 11px 单行文本，位于折叠表标题下方且可直接看见。\r
- 390×844 移动端检查确认提示自然折为两行，表格摘要没有文字遮挡，页面宽度保持 375 px，无横向溢出。\r
- 浏览器控制台无错误或警告。\r
\r
### 审查重点\r
\r
- 在表格未展开时即可看到操作提示，不需要先点击才能发现说明。\r
- 点击摘要任意位置仍能正常展开和收起，新增提示不能拦截点击。\r
- 移动端提示应说明表格内部可以左右滑动，但页面本身不得产生横向滚动。\r
\r
## V0.9「幻彩证据馆·原表召唤术」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 从论文 PDF 逐页核对表 1、表 4、表 9、表 11 和表 14，将教程中原本只有“见论文表 X”的数字说明升级为可直接展开审查的原表证据层。\r
- 新增统一组件 \`src/modules/hy-paper-evidence.tsx\`，集中管理表格数据、指标方向、实验条件、论文页码、重点行列和官方动态素材说明。\r
- 从腾讯混元官方 GitHub 采集 \`recon_en.gif\`、\`mesh_en.gif\`、\`interactive.gif\`，压缩为本地素材后接入教程，避免运行时依赖外部图片地址。\r
- 在 README 与 \`REFERENCES.md\` 中逐项补充 GIF 原始链接、教程用途、压缩处理、许可证入口和“官方演示不等于论文定量证据”的边界。\r
- 新增响应式证据样式：论文表默认收起，展开后桌面端完整显示，移动端只在表格内部横向滚动；GIF 在桌面端双列、移动端单列排列。\r
\r
### 模块变更明细\r
\r
- 调整模块 2.1“全景初始化三步观察”，组件文件为 \`src/modules/hy-panorama.tsx\`。\r
- 模块 2.1 在交互反馈下新增论文表 4 的 I2P 子表，包含 CubeDiff、GenEx、HY-World 1.0、HY-Pano 2.0 在 CLIP-I 与四项 Q-Align 指标上的完整 I2P 数值；HY-Pano 2.0 列使用重点色标记。\r
- 调整模块 3.1“五类轨迹覆盖实验”，组件文件为 \`src/modules/hy-trajectory.tsx\`。\r
- 模块 3.1 新增论文表 1 完整表格，展示五类轨迹的最大数量、是否绑定对象、是否迭代执行，并保留“环绕/重建感知数量取决于检测对象数”的条件说明。\r
- 调整模块 7.1“分辨率外推变插值”，组件文件为 \`src/modules/hy-resolution.tsx\`。\r
- 模块 7.1 新增论文表 11 的 7-Scenes 子表，搬入 WorldMirror 1.0/2.0 在 L/M/H、是否提供全部先验共 12 行结果；重点标出无额外先验的高分辨率 0.079 与 0.037 行，避免把 Acc. 误读成准确率。\r
- 调整模块 8.1“WorldMirror 2.0 路径地图”，组件文件为 \`src/modules/hy-architecture.tsx\`。\r
- 模块 8.1 在点击式网络路径之后新增“多图与视频重建演示”GIF，显示官方仓库中的重建流程，并在图注中明确它是流程演示而非统一实验协议。\r
- 调整模块 9.1“高斯数量与画质取舍”，组件文件为 \`src/modules/hy-composition.tsx\`。\r
- 模块 9.1 新增论文表 9 完整五组消融，重点标出非天空增密 + MaskGaussian 完整配置；同时新增“轻量 Mesh 漫游”和“角色交互与物理反馈”两个官方 GIF，让高斯压缩、碰撞代理和可交互世界之间形成直观联系。\r
- 调整模块 10.1“结论审判庭：八案证据挑战”，组件文件为 \`src/modules/hy-evidence-court.tsx\`。\r
- 模块 10.1 的前四个定量案卷新增 \`tableId\` 关联：答题后除解释、指标卡和来源链接外，还会解锁表 4、表 11、表 9 或表 14；效率案搬入表 14 的 6 种配置、32/64/128/256 视图显存与时间，共 10 列完整数据。\r
- 新增共享证据组件 \`src/modules/hy-paper-evidence.tsx\`：\`PaperTable\` 统一负责折叠、横向滚动、重点标注、页码与协议注释；\`OfficialGif\` 统一负责本地图片、中文说明和官方来源链接。\r
- 调整 \`src/styles/paper.css\`：新增折叠摘要、表格固定首列、重点行列、键盘焦点、GIF 图注、双列媒体和两档移动端布局。\r
\r
### 使用素材与内容边界\r
\r
- 表 1 和表 9 为完整表；表 4 只搬入与第 2 章直接对应的 I2P 子表；表 11 只搬入与第 7 章直接对应的 7-Scenes、WorldMirror 1.0/2.0 子表；表 14 为完整表。\r
- 表格数据以 \`2604.14268v1.pdf\` 第 8、23、29、34、37 页为准，并通过文本提取与页面渲染进行双重核对。\r
- 三个 GIF 均来自腾讯混元官方仓库，压缩后总大小约 8.2 MB；未增加、裁改或重排演示内容。\r
- GIF 只说明官方仓库当前展示的重建、Mesh 漫游和角色交互能力，不用于证明论文指标、泛化性或所有输入的稳定效果。\r
\r
### 验证结果\r
\r
- 项目 Vite 生产构建通过，59 个模块完成转换，三个 GIF 均进入构建产物。\r
- paper-skill 结构校验通过：10 个章节、11 个主动模块、1 个双模块章节、13 个已注册组件。\r
- 仓库 \`validate\`、\`catalog\`、\`validate:pr -- main\` 和 \`build:paper -- hy_world_2_0\` 全部通过；目录索引重新生成后无额外变更。\r
- 浏览器确认三个 GIF 均完整加载：重建与交互素材为 640×360，Mesh 素材为 520×293，控制台无错误或警告。\r
- 桌面端展开表 9 后，五行消融、重点配置、指标方向和页码均可直接阅读。\r
- 390×844 移动端检查确认页面宽度无溢出；表 9 在 250 px 容器内横向滚动，表 14 在 209 px 容器内横向滚动，页面本身保持 375 px 宽。\r
- 第 10 章实测前四案正确判决，累计分数为 4/4；第四案解锁的表 14 包含 6 行、10 列，并正确显示 128 视图 18.00 s 与 5.60 s 的硬件条件。\r
\r
### 审查重点\r
\r
- 模块 2.1：展开表 4，确认教程只标注 I2P 子表，没有把 T2P 数值混入图像条件结论。\r
- 模块 3.1：展开表 1，确认航拍类别说明、对象绑定与迭代条件和论文一致。\r
- 模块 7.1：重点核对高分辨率 H 行的 Acc. 0.079 → 0.037，确认界面始终解释为越低越好的误差。\r
- 模块 9.1：切换五种配置后展开表 9，确认交互数值与原表对应；检查两个 GIF 图注没有把官方演示升级为定量结论。\r
- 模块 10.1：依次完成前四案，确认每案只解锁自己的对应表；表 14 的 5.60 秒必须同时显示 H20、4 卡、SP + BF16 + FSDP 和 128 视图条件。\r
\r
## V0.8「终末审判庭·证据之眼觉醒」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 利用论文结果、腾讯项目主页、官方 GitHub、模型平台、登录页和社区许可证资料，重新设计第 1 章与第 10 章交互。\r
- 将单纯的输入分支图升级为可联动输入、执行路径和输出类型的任务调度组件。\r
- 将“指标赛跑”和“资料链接导航”合并为需要主动判断的八案证据挑战，减少重复说明并提高参与感。\r
- 删除三个被替代的旧组件文件，统一组件注册和章节数据。\r
\r
### 模块变更明细\r
\r
- 调整模块 1.1：由“输入决定任务”升级为“世界任务调度台”，新组件为 \`src/modules/hy-mission-planner.tsx\`，旧组件 \`src/modules/hy-input-mode.tsx\` 删除。\r
- 模块 1.1 保留“选择输入”这一主操作，但状态从简单的生成/重建二分扩展为 4 张任务卡：文本、单图、多视图、视频。\r
- 文本与单图状态展示 HY-Pano 2.0、WorldNav、WorldStereo、WorldMirror 2.0 四阶段生成路径，并同步显示 3DGS、Mesh、视频输出及“生成补全不等于真实测量”的警告。\r
- 多视图与视频状态展示 Any-Modal 输入到 WorldMirror 2.0 的重建路径，并同步显示点图/点云、深度、法线、相机和 3DGS 输出及覆盖条件。\r
- 合并原模块 10.1“兼容协议结果赛”和模块 10.2“资料可信度与使用前检查”，新模块仍使用编号 10.1，名称为“结论审判庭：八案证据挑战”，组件为 \`src/modules/hy-evidence-court.tsx\`。\r
- 删除旧组件 \`src/modules/hy-results.tsx\` 和 \`src/modules/hy-resources.tsx\`，并从 \`src/modules/registry.tsx\` 移除旧注册项。\r
- 新模块 10.1 包含 8 个案卷：I2P CLIP-I、7-Scenes 高分辨率误差、3DGS 数量与画质取舍、5.60 秒与 712 秒效率边界、Marble 定性比较、GitHub 当前开放内容、在线体验登录要求、社区许可证性质。\r
- 每案提供“成立 / 有条件 / 不成立”三个判决；选择后锁定答案、标出正确判决，并解锁解释、指标对照、三条检查条件和一手资料链接。\r
- 增加累计得分、下一案、重新审理、八案结算和四档称号；满分状态显示“首席证据审判官”，并提供论文、GitHub 和许可证复盘入口。\r
- 调整 \`src/data/tutorial.ts\`：替换模块 1.1 的标题与组件 ID，将第 10 章两个模块合并为一个，并更新第三条 takeaway。\r
- 重写 \`src/styles/paper.css\` 中本轮交互样式，增加任务路径、输出标签、判决按钮、证据解锁、指标对照、结算页和移动端布局。\r
\r
### 使用素材与内容边界\r
\r
- 论文表 4、表 9、表 11、表 14 和效率汇总用于四个定量案卷。\r
- 官方 GitHub 与中文文档用于 Pipeline、单卡/多卡、Gradio、权重下载和输入数量约束。\r
- 腾讯项目主页用于输入形式、四阶段生成路径与输出格式，但这些产品表述不替代论文实验。\r
- 腾讯登录页用于“需要登录”判断；社区许可证全文用于地域、百万月活和分发限制判断。\r
- Marble 仍只按论文中的定性比较处理，知乎文章不作为任何案卷的最终证据源。\r
\r
### 验证结果\r
\r
- Vite 生产构建通过，58 个模块完成转换。\r
- paper-skill 结构校验通过：10 个章节、11 个主动模块、1 个双模块章节、13 个已注册组件。\r
- 浏览器实测文本与视频任务卡，路径、输出和警告均随输入正确更新。\r
- 浏览器完成八案全流程测试：错误判决会显示纠正提示，正确判决累计得分，最终 8/8 进入“首席证据审判官”结算页。\r
- 桌面截图确认两个新模块无文字重叠，浏览器控制台无错误或警告。\r
\r
### 审查重点\r
\r
- 模块 1.1：依次切换文本、单图、多视图和视频，确认生成路径与重建路径没有混写。\r
- 模块 10.1：第三案必须判为“有条件”；第四、第五、第七、第八案必须判为“不成立”。\r
- 完成第八案后应进入结算页，得分不得循环累加超过 8 分。\r
- 外部链接只在证据解锁或结算复盘时出现，不应代替模块内部解释。\r
\r
## V0.7「审查显微镜·模块真名解放」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 建立强制性的模块级修改记录规范。\r
- 回填 V0.1 至 V0.6 的模块编号、组件文件和具体调整内容。\r
- 将“新增了什么功能”细化为“哪个模块、哪种状态、哪段反馈发生了变化”，方便逐项审查。\r
\r
### 模块变更明细\r
\r
- 无运行模块变更。\r
- 本版本只调整 \`TUTORIAL_CHANGELOG.md\` 的审查结构，不修改 React 组件、教程数据或样式。\r
- 今后的版本若涉及模块修改，必须同时记录新增入口、控制状态、画面变化、反馈文案和证据边界。\r
\r
### 验证结果\r
\r
- V0.1 至 V0.7 均已包含模块变更说明。\r
- 模块编号与当前 \`src/data/tutorial.ts\`、\`src/modules/registry.tsx\` 的注册关系完成核对。\r
\r
## V0.6「别名进化论·萌力全开」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 为 V0.1 至 V0.5 统一设计更萌、更中二的版本别名。\r
- 保持“空间勘景冒险团”的连续世界观，同时让名称能够提示每个版本的核心改动。\r
- 仅调整修改记录中的版本标题，不改变教程内容、交互行为或历史描述。\r
\r
### 新版别名\r
\r
- V0.1「星野勘景团·初次觉醒」\r
- V0.2「折线追光术·相机禁止瞬移」\r
- V0.3「秘典归档阵·入库封印完成」\r
- V0.4「全知资料喵·罗盘启动」\r
- V0.5「七曜开源舰·情报全装填」\r
\r
### 模块变更明细\r
\r
- 无运行模块变更。\r
- 仅修改 \`TUTORIAL_CHANGELOG.md\` 中 V0.1 至 V0.5 的版本标题；所有 React 模块、控制状态和反馈文案保持不变。\r
\r
### 验证结果\r
\r
- 本次仅修改 Markdown 文档，不影响 React 项目构建与运行结果。\r
- 所有已记录版本均保留唯一编号、日期和完整修改内容。\r
\r
## V0.5「七曜开源舰·情报全装填」\r
\r
日期：2026-08-16\r
\r
### 修改内容\r
\r
- 联网核验腾讯官方项目主页、GitHub、中文 README、中文使用文档、在线体验页和社区许可证。\r
- 在 \`REFERENCES.md\` 中加入官方开放时间线、Hugging Face 与 ModelScope 权重入口、复现前硬件检查和许可证重点条款。\r
- 核实在线体验页当前需要登录，避免把它描述为可匿名直接使用的服务。\r
- 核验两篇知乎专栏的真实链接、标题、作者和编辑日期，并逐篇标注适用范围与事实核验风险。\r
- 将第 10 章资料模块升级为七类可切换来源，增加证据层级、官方开放进度、使用约束与下载前检查。\r
- 统一教程中的判断口径：数字看论文，开放状态看 GitHub，产品能力看官网，使用边界看许可证，第三方文章只补充理解。\r
\r
### 模块变更明细\r
\r
- 调整模块 10.2“资料可信度与使用前检查”，组件文件为 \`src/modules/hy-resources.tsx\`。\r
- 入口从 V0.4 的 4 类扩展为 7 类：论文证据、项目主页、代码文档、模型权重、在线体验、许可证、中文解读。\r
- 新增 \`evidence\`、\`official\`、\`warning\`、\`thirdparty\` 四种证据层级；切换入口时同步改变层级标签、说明背景、三条核验事实和外部链接。\r
- 新增官方开放时间线，显示 2026-04-16、05-11、05-18 三次主要开放节点。\r
- 在线体验状态改为“需要登录”，许可证状态增加地域、百万月活和分发约束，知乎状态增加作者与第三方证据边界。\r
- 调整 \`src/data/tutorial.ts\` 中模块 10.2 的标题、描述、第 10 章洞察和第三条 takeaway，使模块反馈与联网核验结果一致。\r
- 调整 \`src/styles/paper.css\`：增加七入口横向导航、四类证据配色、多链接区、开放时间线和移动端单列布局。\r
- 审查时重点点击“许可证”和“中文解读”，确认警示信息不会被误读为论文结论。\r
\r
### 修改依据\r
\r
- 官方 GitHub README 的 News、模型表、WorldMirrorPipeline、多 GPU 与 Gradio 说明。\r
- 腾讯混元项目主页对输入形式、四阶段管线、输出格式和引擎兼容性的当前描述。\r
- \`License.txt\` 中的适用地域、百万月活额外许可、分发通知、输出权利和模型用途条款。\r
- Hugging Face、ModelScope 官方模型入口和腾讯混元 3D 登录页的当前状态。\r
- 知乎专栏《HY-World 2.0：生成辅助重建的完整开源》和《HY-World 2.0：完整的 3D 物理世界生成与模拟系统》。\r
\r
### 验证结果\r
\r
- 项目 \`npm install\` 与 Vite 生产构建通过，59 个模块完成转换。\r
- paper-skill 结构校验通过：10 个章节、12 个主动模块、14 个已注册组件。\r
- 仓库结构校验、目录重新生成、PR 范围检查和单篇教程构建全部通过。\r
- 在本地浏览器展开全部章节并实测资料切换；许可证与知乎内容可正确更新，页面无运行错误。\r
- 本版本计划以 \`Expand HY-World 2.0 reference guide\` 作为独立提交，便于逐版本审查。\r
\r
### 审查重点\r
\r
- 许可证摘要仅用于提示，不构成法律意见；实际部署和分发必须阅读协议全文。\r
- 2026 年 7 月的 HY World 2.1 是后续产品更新，教程没有将其混写为 2.0 论文贡献。\r
- 知乎文章中的体验判断和宣传性措辞未被用作论文事实依据。\r
\r
## V0.4「全知资料喵·罗盘启动」\r
\r
日期：2026-08-15\r
\r
### 修改内容\r
\r
- 新建 \`REFERENCES.md\`，按一手资料、论文相关比较和中文讨论入口整理外部资料。\r
- 从论文 PDF 首页链接中核验腾讯官方体验页、官方 GitHub、项目主页和 arXiv 地址。\r
- 在第 10 章新增“从论文结论走向官方入口”交互模块，学习者可在论文、项目页、GitHub 和在线体验之间切换。\r
- 明确不同资料的用途：论文用于事实核对，项目页用于案例浏览，GitHub 用于复现准备，体验页用于观察产品流程。\r
- 补全 \`paper.json\` 的作者团队、年份、发表平台和主题元数据。\r
- 在 README 中增加参考资料和修改记录入口。\r
\r
### 模块变更明细\r
\r
- 新增模块 10.2“从论文结论走向官方入口”，组件文件为 \`src/modules/hy-resources.tsx\`。\r
- 初版提供 4 个切换入口：arXiv 论文、腾讯项目主页、官方 GitHub、腾讯在线体验。\r
- 每次切换会更新资料来源、用途说明、使用边界和打开链接；初始状态为“论文”。\r
- 在 \`src/modules/registry.tsx\` 注册 \`hy-resources\`，并在 \`src/data/tutorial.ts\` 将其挂载到第 10 章。\r
- 在 \`src/styles/paper.css\` 新增入口按钮、选中状态、详情面板和移动端横向滚动样式。\r
- 该版本尚未联网核验当前网页状态，因此模块只提供一手入口，知乎仅保留站内搜索，不展示具体文章。\r
\r
### 修改依据\r
\r
- \`2604.14268v1.pdf\` 首页的可点击链接和 PDF 元数据。\r
- 论文关于开放模型权重、代码和技术细节的声明。\r
- 论文对 Marble 仅进行定性比较，因此教程继续保留协议边界提示。\r
\r
### 验证限制\r
\r
- 当前执行环境拒绝访问公共互联网，无法核验 GitHub README、腾讯网页当前状态和具体知乎文章正文。\r
- 为避免捏造，知乎部分只记录站内检索入口，具体文章需在可联网环境中二次审核后加入。\r
\r
### 审查重点\r
\r
- 检查四个官方入口是否仍可访问，以及 GitHub 当前实际开放的模型和权重范围。\r
- 检查在线体验页的账号权限与产品流程是否发生变化。\r
\r
## V0.3「秘典归档阵·入库封印完成」\r
\r
日期：2026-08-15\r
\r
### 修改内容\r
\r
- 将最终教程导入 \`html_output/hy_world_2_0/\`，补充仓库要求的 \`paper.json\` 和 \`package-lock.json\`。\r
- 在项目 README 中补充论文链接，以及 Figure 2、Figure 12 的素材来源与用途说明。\r
- 生成并更新仓库总目录 \`catalog/papers.json\`。\r
- 新建本修改记录，作为后续所有人工优化的统一审查入口。\r
\r
### 模块变更明细\r
\r
- 无运行模块变更。\r
- 本版本只将已有教程完整导入 \`html_output/hy_world_2_0/\`，补充 \`paper.json\`、依赖锁文件、README 素材说明和总目录记录。\r
- 导入前后的模块编号、组件注册和交互行为保持一致。\r
\r
### 验证结果\r
\r
- 仓库结构验证通过。\r
- 总目录生成通过。\r
- Pull Request 范围检查通过。\r
- 导入前相同教程源码已通过 TypeScript 检查和 Vite 生产构建。\r
- 仓库单篇构建脚本受本机 npm 沙箱权限限制，失败点不在教程源码。\r
\r
### 审查重点\r
\r
- \`paper.json\` 当前状态为 \`review\`，正式发布前仍需内容审核。\r
- 最终提交范围应只包含本作品目录和 \`catalog/papers.json\`。\r
\r
## V0.2「折线追光术·相机禁止瞬移」\r
\r
日期：2026-08-15\r
\r
### 修改内容\r
\r
- 修复首屏新旧方法对比中的相机运动：相机按照折线各段的实际长度移动，并经过全部拐点。\r
- 修复章节“空间摄影勘景”类比动画中的相机路径。\r
- 修复“传统割裂 / 条件化统一”对比动画中的双相机路径。\r
- 新增折线路径采样函数，按累计路程确定当前线段，再在线段内部插值。\r
\r
### 模块变更明细\r
\r
- 调整首屏对比组件 \`src/modules/hy-hero.tsx\`：相机从起终点直线插值改为按折线累计长度采样，移动时经过每个拐点。\r
- 调整公共类比组件 \`src/modules/hy-analogy.tsx\`：章节中的勘景相机复用折线路径采样，动画主体与画出的路线保持一致。\r
- 调整模块 1.2“传统割裂与统一框架”，组件文件为 \`src/modules/hy-boundary-compare.tsx\`：左右两侧相机分别沿各自折线移动，不再穿越路径内部。\r
- 三个组件共享同一类路径计算逻辑：先计算各段长度和总长度，再根据动画进度定位当前线段并做段内插值。\r
- 未修改模块 3.1“场景感知轨迹”的路线选择规则；本次只修复相机如何沿已画出的路线运动。\r
- 审查时重点观察折线拐角：相机应到达拐点后再转向，不能从起点直接滑向终点。\r
\r
### 修改原因\r
\r
原动画只对起点和终点坐标做线性插值，导致相机穿过折线内部，与画出的路径不一致，削弱了轨迹规划类比的可信度。\r
\r
### 验证结果\r
\r
- TypeScript 检查通过。\r
- Vite 生产构建通过。\r
- 教程结构校验通过。\r
\r
## V0.1「星野勘景团·初次觉醒」\r
\r
日期：2026-08-15\r
\r
### 修改内容\r
\r
- 根据 HY-World 2.0 论文生成完整中文交互式教程。\r
- 设计 10 个渐进章节和 11 个主动交互模块。\r
- 采用“空间摄影勘景”作为统一教学类比。\r
- 引入输入模式、全景初始化、场景感知轨迹、关键帧扩展、跨轨迹记忆、四步蒸馏、多尺度重建、Any-Modal 架构、3DGS 合成和实验结果等交互。\r
- 加入论文 Figure 2 和 Figure 12，辅助讲解系统架构与 WorldMirror 2.0。\r
- 修正全景、关键帧、记忆和 3DGS 指标条靠近 Canvas 底部时被裁切的问题。\r
\r
### 模块变更明细\r
\r
| 模块 | 组件文件 | 初版交互内容 |\r
| --- | --- | --- |\r
| 1.1“输入决定任务” | \`src/modules/hy-input-mode.tsx\` | 切换文本、单图、多视图和视频，显示生成或重建分支及原因 |\r
| 1.2“传统割裂与统一框架” | \`src/modules/hy-boundary-compare.tsx\` | 启动双侧对比动画，比较传统割裂方案与条件化统一框架 |\r
| 2.1“全景初始化三步观察” | \`src/modules/hy-panorama.tsx\` | 逐步查看显式投影、隐式映射和 ERP 接缝修复 |\r
| 3.1“五类轨迹覆盖实验” | \`src/modules/hy-trajectory.tsx\` | 选择常规、环绕、重建感知、漫游和航拍路线，比较覆盖条件 |\r
| 4.1“Video-VAE 与 Keyframe-VAE 同轨比较” | \`src/modules/hy-keyframes.tsx\` | 同轨播放两种编码方式，比较重复模糊帧与稀疏关键帧 |\r
| 5.1“组合记忆消融” | \`src/modules/hy-memory.tsx\` | 切换无记忆、组合记忆及替代拼接方案，观察一致性指标 |\r
| 6.1“三阶段能力阶梯” | \`src/modules/hy-training-stages.tsx\` | 逐段启用领域适配、记忆训练和后蒸馏，展示新增能力 |\r
| 7.1“分辨率外推变插值” | \`src/modules/hy-resolution.tsx\` | 拖动分辨率档位，对比标准 RoPE 与归一化 RoPE |\r
| 8.1“WorldMirror 2.0 路径地图” | \`src/modules/hy-architecture.tsx\` | 点击输入、先验、Token、骨干、任务头和输出，追踪激活路径 |\r
| 9.1“高斯数量与画质取舍” | \`src/modules/hy-composition.tsx\` | 切换五种 3DGS 配置，比较数量、PSNR、LPIPS 和漂浮物风险 |\r
| 10.1“兼容协议结果赛” | \`src/modules/hy-results.tsx\` | 选择兼容指标后启动比较，按高优或低优方向统一反馈 |\r
\r
- 新增首屏组件 \`src/modules/hy-hero.tsx\`，展示传统方法与本文方法的动态对比。\r
- 新增公共类比组件 \`src/modules/hy-analogy.tsx\`，为 10 章提供统一的“空间摄影勘景”生活化动画。\r
- 调整模块 2.1、4.1、5.1、9.1 的 Canvas 底部留白和指标位置，避免状态条被边界裁切。\r
- 模块 1.2 引用论文 Figure 2，模块 8.1 引用论文 Figure 12；图像只作为模块内的论文证据补充，不替代主动交互。\r
\r
### 验证结果\r
\r
- 10 个章节、11 个主动模块和 13 个注册组件通过结构校验。\r
- TypeScript 检查和 Vite 生产构建通过。\r
- 两张论文图片的本地资源响应正常。\r
`,Cs=[{id:"v049",version:"V0.49",alias:"镜界巡检·星图映写姬",focus:"结构图、资产放大镜与演示收束",modules:["1.2/1.3 标签与任务卡","2.1/2.2/2.3 空间表达","5.2 多头巡检结构图","6.1 3DGS 双放大镜","7.2/7.3 比较视图","8.2 更新日志"],note:"把难以读懂的交互改成能沿着一条视觉路径讲完的演示版本。"},{id:"v048",version:"V0.48",alias:"万象归航·星图验收姬",focus:"统一初始状态、二维数据地图与证据资料库",modules:["2.2 数据分布地图","2.3 WorldNav 规划","5.2 分阶段重建","7.3 工程记录","8.1 结论资料库"],note:"建立统一的审查边界，并把全文从十章收束为八章。"},{id:"v047",version:"V0.47",alias:"星轨校准·镜界巡游使",focus:"曲线相机、全景故障与跨论文效率调研",modules:["1.2 曲线关键帧","2.1 全景故障擦除","2.3 候选淘汰","3.2 SSM++","7.3 效率资料"],note:"把轨迹、故障症状和工程记录重新绑定到可核查的视觉证据。"}],O0=()=>{const[t,h]=R.useState("v049"),o=Cs.find(d=>d.id===t)??Cs[0];return r.jsxs("div",{className:"update-log-lab",children:[r.jsxs("div",{className:"learning-contract",children:[r.jsxs("div",{children:[r.jsx("span",{children:"为什么展示"}),r.jsx("p",{children:"现场演示不只需要最终页面，也需要说明每轮修改具体解决了什么问题。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"本次操作"}),r.jsx("p",{children:"切换最近三个版本，查看别名、重点模块和审查目标；需要追溯时再展开完整日志。"})]}),r.jsxs("div",{children:[r.jsx("span",{children:"应得判断"}),r.jsx("p",{children:"版本号对应可复查的模块变化，萌系别名只帮助记忆，不替代事实、验证结果和边界记录。"})]})]}),r.jsxs("section",{className:"update-log-stage",children:[r.jsxs("header",{children:[r.jsxs("div",{children:[r.jsx("span",{children:"版本星轨"}),r.jsx("strong",{children:"最近三次大型更新"})]}),r.jsx("small",{children:"点击版本卡切换演示重点"})]}),r.jsx("div",{className:"update-log-track",role:"tablist","aria-label":"选择教程版本",children:Cs.map((d,p)=>r.jsxs(wr.Fragment,{children:[r.jsxs("button",{type:"button",role:"tab","aria-selected":o.id===d.id,className:o.id===d.id?"selected":"",onClick:()=>h(d.id),children:[r.jsx("span",{children:d.version}),r.jsx("strong",{children:d.alias}),r.jsx("small",{children:d.focus})]}),p<Cs.length-1?r.jsx("i",{"aria-hidden":"true",children:"←"}):null]},d.id))}),r.jsxs("article",{className:"update-log-focus","aria-live":"polite",children:[r.jsxs("header",{children:[r.jsxs("div",{children:[r.jsx("span",{children:o.version}),r.jsx("h5",{children:o.alias})]}),r.jsx("strong",{children:o.focus})]}),r.jsx("p",{children:o.note}),r.jsx("div",{children:o.modules.map(d=>r.jsx("span",{children:d},d))})]})]}),r.jsxs("details",{className:"update-log-full",children:[r.jsxs("summary",{children:[r.jsxs("div",{children:[r.jsx("strong",{children:"展开完整 TUTORIAL_CHANGELOG.md"}),r.jsx("small",{children:"灰色提示：点击后可查看从 V0.1 至今的逐模块修改、验证结果与审查重点"})]}),r.jsx("b",{children:"完整记录"})]}),r.jsx("pre",{children:z0})]})]})},Uo=[{id:"video",short:"视频生成",title:"普通视频生成器",question:"接下来画面可能长什么样？",inputs:["文本","参考图"],state:"像素或视频潜变量中的时空模式",outputs:["一段视频"],feedback:"通常没有供用户持续操控的动作闭环。",strength:"擅长合成视觉上连贯的动态内容。",boundary:"画面连贯不自动等于拥有可测量、可编辑、可长期保存的三维空间。",traits:[{label:"补出未见内容",value:"yes",note:"能生成输入没有直接观察到的画面。"},{label:"忠实恢复真实几何",value:"no",note:"目标通常不是测量真实场景。"},{label:"持久三维资产",value:"no",note:"输出主要是像素序列。"},{label:"动作反馈闭环",value:"no",note:"普通离线视频不接收连续动作。"}]},{id:"action-video",short:"动作视频世界",title:"动作条件视频世界模型",question:"如果智能体执行这个动作，下一段观察会怎样？",inputs:["初始观察","用户或智能体动作"],state:"随动作更新的生成式视频状态",outputs:["下一段观察","可继续 rollout 的像素世界"],feedback:"动作会改变后续生成画面，形成在线交互循环。",strength:"适合快速生成智能体可操作的视觉环境。",boundary:"在线像素响应与显式可编辑三维资产是不同范式，不能只按速度判断谁更完整。",traits:[{label:"补出未见内容",value:"yes",note:"持续生成动作后的新观察。"},{label:"忠实恢复真实几何",value:"partial",note:"可学习空间规律，但未必输出可测量几何。"},{label:"持久三维资产",value:"no",note:"主要状态仍在像素生成过程中。"},{label:"动作反馈闭环",value:"yes",note:"动作是下一步预测的重要条件。"}]},{id:"reconstruction",short:"三维重建",title:"显式三维重建模型",question:"这些观察对应的真实空间结构是什么？",inputs:["多视图照片","视频","可选相机/深度先验"],state:"相机、深度、点图、法线等显式几何",outputs:["点云/点图","3DGS","相机与几何属性"],feedback:"新输入用于约束同一被观测场景，而不是任意想象遮挡区。",strength:"擅长利用多视角对应关系恢复被观察世界。",boundary:"没有看到的区域缺少证据，重建器本身不一定负责生成完整世界。",traits:[{label:"补出未见内容",value:"partial",note:"可做有限补全，但重点是观测一致性。"},{label:"忠实恢复真实几何",value:"yes",note:"多视角约束用于恢复相机与空间关系。"},{label:"持久三维资产",value:"yes",note:"可输出点云、3DGS 等显式表示。"},{label:"动作反馈闭环",value:"no",note:"重建本身不等于运行时模拟。"}]},{id:"hy-world",short:"HY-World 2.0",title:"生成、重建与模拟相连的三维世界系统",question:"线索不足时如何生成，观察充分时如何重建，并怎样留下可运行的世界？",inputs:["文本/单图","多视图/视频"],state:"全景、相机轨迹、跨轨迹记忆与显式三维几何",outputs:["3DGS","Mesh","点云/几何","可漫游世界"],feedback:"生成和重建按输入条件分流，WorldLens 再负责运行时渲染与交互。",strength:"把想象未见空间、恢复几何、保存资产和运行时探索接入同一系统。",boundary:"这是离线显式三维路线；完整世界生成仍是分钟级，且生成区域不是对真实空间的测量。",traits:[{label:"补出未见内容",value:"yes",note:"文本或单图路径使用生成先验扩展世界。"},{label:"忠实恢复真实几何",value:"yes",note:"多视图或视频路径进入 WorldMirror 2.0。"},{label:"持久三维资产",value:"yes",note:"输出 3DGS、Mesh、点云等资产。"},{label:"动作反馈闭环",value:"partial",note:"资产可实时漫游交互，但生成阶段不是实时闭环。"}]}],U0=[{title:"世界模型",body:"广义上，世界模型学习环境状态及其变化，使系统能够预测、想象或模拟“如果发生某个条件或动作，世界会怎样”。不同论文对状态形式和任务范围的定义并不完全相同。"},{title:"生成、重建、模拟",body:"生成负责补出输入未观察到的内容；重建利用观察恢复真实空间关系；模拟强调状态会随动作或规则继续变化。HY-World 2.0 将三者接入一个系统，但不是用同一子模型完成全部任务。"},{title:"显式三维表示",body:"点云、Mesh、3D Gaussian Splatting 等表示直接保存空间位置或几何属性，便于渲染、编辑、碰撞和导入引擎。它们与只存在于逐帧像素中的隐式视频状态不同。"},{title:"3DGS",body:"3D Gaussian Splatting 用带位置、尺度、旋转、颜色和透明度的三维高斯表示场景，可进行高效可微渲染。HY-World 2.0 还会控制高斯数量与漂浮物。"},{title:"数字孪生",body:"数字孪生强调对真实对象或空间的对应恢复与持续使用。教程只在多视图/视频重建语境下使用这一说法；文本生成的世界不能自动称为真实场景数字孪生。"},{title:"持久世界",body:"持久世界指生成结束后仍能被保存、重新加载、编辑和从新视角渲染的空间资产。它与“播放完即结束的一段视频”形成输出范式差别。"}],B0=[{era:"2018",title:"学习环境动力学",body:"《World Models》展示了用压缩视觉表征、记忆模型和控制器学习环境内部模型的经典路线。重点是让智能体在学到的动力学中预测和行动。"},{era:"2024",title:"生成式交互环境",body:"Genie 等工作把大规模视频生成与动作条件结合，世界模型开始直接生成可操作的视觉环境；内部状态不一定是显式三维资产。"},{era:"2025",title:"在线像素世界与显式 3D 分流",body:"HY-World 1.5 / WorldPlay 代表动作驱动在线视频路线，HY-World 1.0 与 WorldMirror 则推进可探索三维世界和统一前馈重建。"},{era:"2026",title:"HY-World 2.0 连接生成、重建与运行时",body:"论文把稀疏输入生成、密集输入重建、显式三维资产和 WorldLens 运行时接在一条系统链中，但各子任务仍有独立条件与评测协议。"}],K0={yes:"明确具备",partial:"部分覆盖",no:"不是主要目标"},Bo=[{id:"occlusion",title:"绕到遮挡背面",question:"相机看到输入里没有出现过的柜子背面，会发生什么？"},{id:"revisit",title:"离开后再回访",question:"走出房间再回来，桌椅位置是否还能保持？"},{id:"action",title:"推动场景物体",question:"用户推动椅子后，世界状态能否继续响应？"}],Q0={video:{occlusion:{status:"conditional",label:"能补画，不能当测量",verdict:"背面可以被生成，但不是被相机恢复出来的真实几何。",explanation:"视频生成器擅长合成视觉上合理的新画面；它没有义务输出可测量、可编辑的柜子三维结构。",hidden:"生成先验补画",revisit:"没有显式资产保证",action:"通常不接动作"},revisit:{status:"weak",label:"画面连续不等于持久",verdict:"回到原处可能看起来相似，但缺少可重新加载的空间状态。",explanation:"像素序列可以保持短时连贯，却不能因此推断桌椅已经作为三维对象被保存。",hidden:"可生成",revisit:"依赖视频时序",action:"通常不接动作"},action:{status:"weak",label:"没有动作闭环",verdict:"普通离线视频不会因为用户推椅子而持续更新世界。",explanation:"动作不是普通视频生成器的持续输入条件；一次生成完成后，用户通常只能播放结果。",hidden:"可生成",revisit:"无显式持久状态",action:"不是主要目标"}},"action-video":{occlusion:{status:"conditional",label:"随动作继续生成",verdict:"相机转向背面时会生成下一段观察，但状态仍主要存在于像素 rollout 中。",explanation:"动作条件视频世界能响应镜头运动；是否长期守住几何，要看模型的时空一致性，而不是只看单帧质量。",hidden:"在线生成新观察",revisit:"短时状态延续",action:"直接条件输入"},revisit:{status:"conditional",label:"可回访，长期一致性有条件",verdict:"连续 rollout 可以带回旧区域，但不等于拥有可编辑三维资产。",explanation:"在线像素世界强调低延迟动作反馈；长时间离开后能否完全复原旧场景仍是独立难题。",hidden:"在线生成",revisit:"依赖长时记忆",action:"实时响应"},action:{status:"strong",label:"动作直接驱动观察",verdict:"推动椅子的动作会成为下一段画面的条件。",explanation:"这是动作视频世界最核心的优势：环境观察会随用户或智能体动作继续 rollout。",hidden:"随轨迹生成",revisit:"像素状态延续",action:"明确具备"}},reconstruction:{occlusion:{status:"weak",label:"没有观察就缺少证据",verdict:"柜子背面若从未被拍到，重建器不能把想象当作测量。",explanation:"显式重建优先忠实利用多视角对应；有限补全可以存在，但不是任意生成完整世界。",hidden:"保持未知或有限补全",revisit:"已观测几何稳定",action:"不负责运行时动作"},revisit:{status:"strong",label:"已观察区域被几何锚定",verdict:"相机与显式几何会把回访视角重新定位到同一空间。",explanation:"多视图或视频提供对应关系，已观察的桌椅可以进入点云、3DGS 等持久表示。",hidden:"证据优先",revisit:"显式几何锚定",action:"不负责运行时动作"},action:{status:"weak",label:"重建不是物理模拟",verdict:"得到三维资产后，是否能推椅子取决于后续引擎与物理设置。",explanation:"恢复相机、深度和 3DGS 不会自动赋予物体可交互语义、刚体属性或控制逻辑。",hidden:"证据优先",revisit:"显式资产可重载",action:"需要外部运行时"}},"hy-world":{occlusion:{status:"conditional",label:"生成背面，再落成资产",verdict:"稀疏输入路径会补出背面，并由重建阶段合成为显式三维世界。",explanation:"这是 HY-World 2.0 连接生成与重建的关键；补出的背面来自生成先验，不能称为真实场景测量。",hidden:"生成先验补全",revisit:"写入 3DGS / Mesh",action:"生成后进入运行时"},revisit:{status:"strong",label:"世界生成后可以回访",verdict:"生成或重建结束后，资产可以保存、重新加载并从新视角渲染。",explanation:"持久显式三维状态是 2.0 相对逐帧视频路线最重要的输出范式差别之一。",hidden:"生成或观测恢复",revisit:"显式资产保持",action:"WorldLens 漫游"},action:{status:"conditional",label:"可漫游交互，不是在线再生成",verdict:"WorldLens 可处理角色、碰撞与实时渲染，但完整世界生成仍在运行前完成。",explanation:"推动椅子一类行为需要资产、碰撞代理和运行时规则；这不代表生成模型会随每个动作实时重建世界。",hidden:"离线生成/重建",revisit:"资产可重载",action:"运行时部分覆盖"}}},X0=()=>{const[t,h]=R.useState("hy-world"),[o,d]=R.useState("revisit"),p=Uo.find(y=>y.id===t)??Uo[3],u=Bo.find(y=>y.id===o)??Bo[1],f=Q0[p.id][u.id];return r.jsxs("div",{className:"world-model-lab",children:[r.jsx("div",{className:"world-model-lenses",role:"tablist","aria-label":"切换世界模型观察镜头",children:Uo.map(y=>r.jsxs("button",{type:"button",role:"tab","aria-selected":t===y.id,className:t===y.id?"selected":"",onClick:()=>h(y.id),children:[r.jsx("span",{children:y.short}),r.jsx("small",{children:y.question})]},y.id))}),r.jsxs("section",{className:"world-model-stress","aria-live":"polite",children:[r.jsxs("header",{children:[r.jsxs("div",{children:[r.jsx("span",{children:"状态持久性压力测试"}),r.jsx("strong",{children:u.question})]}),r.jsx("small",{children:"这是范式教学实验，不是统一数据集上的模型排行榜。"})]}),r.jsx("div",{className:"world-model-stress-tests",role:"group","aria-label":"选择世界状态压力测试",children:Bo.map(y=>r.jsx("button",{type:"button",className:o===y.id?"selected":"","aria-pressed":o===y.id,onClick:()=>d(y.id),children:y.title},y.id))}),r.jsxs("div",{className:"world-model-stress-body",children:[r.jsxs("div",{className:`world-model-stress-scene ${u.id} ${p.id}`,"aria-label":`${p.short} 的${u.title}示意`,children:[r.jsx("div",{className:"stress-room-label",children:"观察房间"}),r.jsx("div",{className:"stress-wall"}),r.jsx("div",{className:"stress-cabinet",children:r.jsx("span",{children:"柜"})}),r.jsx("div",{className:"stress-chair",children:r.jsx("span",{children:"椅"})}),r.jsx("div",{className:"stress-camera",children:r.jsx("span",{children:"CAM"})}),r.jsx("div",{className:"stress-trace"}),r.jsx("div",{className:"stress-zone",children:"遮挡区"})]}),r.jsxs("div",{className:`world-model-stress-readout ${f.status}`,children:[r.jsx("span",{children:f.label}),r.jsx("strong",{children:f.verdict}),r.jsx("p",{children:f.explanation})]})]}),r.jsxs("div",{className:"world-model-state-ledger",children:[r.jsxs("div",{children:[r.jsx("span",{children:"未见区域"}),r.jsx("strong",{children:f.hidden})]}),r.jsxs("div",{children:[r.jsx("span",{children:"离开再回访"}),r.jsx("strong",{children:f.revisit})]}),r.jsxs("div",{children:[r.jsx("span",{children:"动作响应"}),r.jsx("strong",{children:f.action})]})]})]}),r.jsxs("section",{className:`world-model-cutaway ${p.id}`,"aria-live":"polite",children:[r.jsxs("header",{children:[r.jsx("span",{children:"当前观察镜头"}),r.jsx("h5",{children:p.title}),r.jsx("p",{children:p.question})]}),r.jsxs("div",{className:"world-model-flow",children:[r.jsxs("div",{children:[r.jsx("span",{children:"输入线索"}),p.inputs.map(y=>r.jsx("b",{children:y},y))]}),r.jsx("i",{"aria-hidden":"true",children:"→"}),r.jsxs("div",{className:"world-model-state",children:[r.jsx("span",{children:"内部“世界状态”"}),r.jsx("strong",{children:p.state})]}),r.jsx("i",{"aria-hidden":"true",children:"→"}),r.jsxs("div",{children:[r.jsx("span",{children:"可观察输出"}),p.outputs.map(y=>r.jsx("b",{children:y},y))]})]}),r.jsxs("div",{className:"world-model-feedback-loop",children:[r.jsx("span",{children:"动作 / 反馈闭环"}),r.jsx("p",{children:p.feedback})]}),r.jsx("div",{className:"world-model-traits",children:p.traits.map(y=>r.jsxs("div",{className:y.value,children:[r.jsx("span",{children:y.label}),r.jsx("strong",{children:K0[y.value]}),r.jsx("small",{children:y.note})]},y.label))}),r.jsxs("div",{className:"world-model-judgment",children:[r.jsxs("p",{children:[r.jsx("strong",{children:"它擅长："}),p.strength]}),r.jsxs("p",{children:[r.jsx("strong",{children:"不能混写："}),p.boundary]})]})]}),r.jsxs("div",{className:"concept-drawers",children:[r.jsxs("section",{children:[r.jsxs("header",{children:[r.jsx("strong",{children:"术语抽屉"}),r.jsx("span",{children:"灰色提示：点击词条展开；这些解释用于建立阅读基础。"})]}),U0.map(y=>r.jsxs("details",{children:[r.jsx("summary",{children:y.title}),r.jsx("p",{children:y.body})]},y.title))]}),r.jsxs("section",{children:[r.jsxs("header",{children:[r.jsx("strong",{children:"发展史暗格"}),r.jsx("span",{children:"灰色提示：点击年代展开；时间线是教学概览，不是穷尽式综述。"})]}),B0.map(y=>r.jsxs("details",{children:[r.jsxs("summary",{children:[r.jsx("time",{children:y.era}),y.title]}),r.jsx("p",{children:y.body})]},y.era))]})]}),r.jsxs("div",{className:"world-model-sources",children:[r.jsx("span",{children:"概念延伸："}),r.jsx("a",{href:"https://arxiv.org/abs/1803.10122",target:"_blank",rel:"noreferrer",children:"World Models (2018) ↗"}),r.jsx("a",{href:"https://deepmind.google/discover/blog/genie-2-a-large-scale-foundation-world-model/",target:"_blank",rel:"noreferrer",children:"Genie 2 官方介绍 ↗"}),r.jsx("a",{href:"https://github.com/Tencent-Hunyuan/HY-World-2.0#why-3d-world-models",target:"_blank",rel:"noreferrer",children:"HY-World 2.0：Why 3D ↗"})]})]})},Ke={bg:"#f5f8f0",ink:"#21324a",blue:"#27446e",green:"#228d5c",red:"#c43f52",orange:"#d97706",purple:"#7c3aed"},Fs=[{id:"lighting",name:"IBL 环境光照",short:"让资产接入环境光",action:"从场景环境提取光照方向与色调，在运行时重新照亮 3DGS / Mesh 与角色。",effect:"太阳移动时，建筑明暗面和地面投影同步变化，表达资产进入引擎后的光照适配。",boundary:"文章与官方页面用于解释 IBL 能力；教程动画不是物理正确性或材质精度测试。"},{id:"collision",name:"碰撞代理",short:"把可见表面变成可阻挡空间",action:"从显式几何或代理结构建立可碰撞边界，让角色移动不再只穿过一团可渲染高斯。",effect:"角色沿路径接近墙体后被边界截停，红色虚影显示“只渲染、不建碰撞”时会发生的穿模。",boundary:"碰撞效果来自官方运行时展示；论文没有给出统一碰撞准确率或所有场景稳定性指标。"},{id:"character",name:"角色漫游",short:"让相机与角色进入世界",action:"运行时接入第一/第三人称控制、可导航区域和碰撞反馈，在生成完成后持续探索资产。",effect:"角色沿折线路径上台阶，相机保持第三人称跟随；离线模型不在每一步重新生成整座世界。",boundary:"实时指的是生成后资产的渲染与交互，不代表完整 712 秒世界生成管线已经实时化。"}];function mt(t,h,o,d,p=Ke.ink,u=12,f="left"){t.fillStyle=p,t.font=`700 ${u}px Segoe UI, sans-serif`,t.textAlign=f,t.fillText(h,o,d),t.textAlign="left"}function q0(t,h){const o=t.slice(1).map((u,f)=>Math.hypot(u[0]-t[f][0],u[1]-t[f][1])),d=o.reduce((u,f)=>u+f,0);let p=Qe(h,0,1)*d;for(let u=0;u<o.length;u+=1){if(p<=o[u]||u===o.length-1){const f=o[u]?p/o[u]:0,y=t[u],g=t[u+1];return{x:y[0]+(g[0]-y[0])*f,y:y[1]+(g[1]-y[1])*f,angle:Math.atan2(g[1]-y[1],g[0]-y[0])}}p-=o[u]}return{x:t[0][0],y:t[0][1],angle:0}}function Ko(t,h,o,d,p=1){t.save(),t.translate(h,o),t.scale(p,p),t.fillStyle=d,t.beginPath(),t.arc(0,-14,7,0,Math.PI*2),t.fill(),t.lineWidth=5,t.strokeStyle=d,t.lineCap="round",t.beginPath(),t.moveTo(0,-5),t.lineTo(0,18),t.moveTo(0,3),t.lineTo(-10,11),t.moveTo(0,3),t.lineTo(10,11),t.moveTo(0,18),t.lineTo(-8,31),t.moveTo(0,18),t.lineTo(9,31),t.stroke(),t.restore()}function J0({mode:t,replayKey:h,onRunning:o}){var y;const d=R.useRef(null),p=R.useRef(null),u=R.useRef(0),f=g=>{const c=p.current;if(!c)return;const S=yt(Qe(g,0,1));c.clearRect(0,0,680,360),c.fillStyle=Ke.bg,c.fillRect(0,0,680,360),c.fillStyle="#dceaf6",c.fillRect(0,0,680,210),c.fillStyle="#dce8d2",c.fillRect(0,210,680,150),c.strokeStyle="rgba(104,119,143,.12)";for(let k=20;k<680;k+=44)c.beginPath(),c.moveTo(k,210),c.lineTo(k-32,360),c.stroke();const P=352;if(c.fillStyle="#91a987",c.fillRect(P,106,174,146),c.fillStyle="#6f8d68",c.fillRect(P+26,152,54,100),c.fillStyle="#d4b986",c.fillRect(P+104,136,42,116),c.fillStyle="#c9d5be",c.fillRect(248,248,238,18),c.fillRect(286,230,200,18),c.fillRect(324,212,162,18),t==="lighting"){const k=90+S*470,W=84-Math.sin(S*Math.PI)*38;c.fillStyle="#f4b942",c.beginPath(),c.arc(k,W,18,0,Math.PI*2),c.fill(),c.strokeStyle="rgba(217,119,6,.35)",c.lineWidth=2;for(let $=0;$<8;$+=1){const X=$*Math.PI/4;c.beginPath(),c.moveTo(k+Math.cos(X)*25,W+Math.sin(X)*25),c.lineTo(k+Math.cos(X)*34,W+Math.sin(X)*34),c.stroke()}const M=(k-340)*.35;c.fillStyle="rgba(23,36,58,.18)",c.beginPath(),c.moveTo(P+20,252),c.lineTo(P+170,252),c.lineTo(P+170-M,318),c.lineTo(P+20-M,318),c.closePath(),c.fill();const F=Math.round(65+S*80);c.fillStyle=`rgba(255,${200+Math.round(S*35)},${F},.12)`,c.fillRect(P,106,174,146),mt(c,"环境光方向",k,W+43,Ke.orange,10,"center"),mt(c,"同一资产 · 光照与阴影同步变化",340,334,Ke.green,12,"center")}if(t==="collision"){c.strokeStyle=Ke.red,c.lineWidth=4,c.setLineDash([7,5]),c.beginPath(),c.moveTo(92,288),c.lineTo(532,288),c.stroke(),c.setLineDash([]);const W=92+S*440,M=Math.min(W,388);c.globalAlpha=S>.72?.34:0,Ko(c,W,272,Ke.red,.82),c.globalAlpha=1,Ko(c,M,272,Ke.blue,.9),c.strokeStyle=Ke.green,c.lineWidth=5,c.beginPath(),c.moveTo(408,214),c.lineTo(408,318),c.stroke(),mt(c,"碰撞边界",418,228,Ke.green,10),mt(c,S>.72?"角色被代理边界截停":"沿可行路径接近墙体",340,334,S>.72?Ke.green:Ke.blue,12,"center")}if(t==="character"){const k=[[86,302],[210,302],[258,260],[324,242],[390,224],[492,224]];c.strokeStyle=Ke.orange,c.lineWidth=4,c.lineJoin="round",c.beginPath(),k.forEach(($,X)=>X?c.lineTo($[0],$[1]):c.moveTo($[0],$[1])),c.stroke();const W=q0(k,S);Ko(c,W.x,W.y-20,Ke.purple,.82);const M=W.x-72,F=W.y-82;c.fillStyle=Ke.blue,c.fillRect(M-12,F-8,25,16),c.beginPath(),c.moveTo(M+12,F-5),c.lineTo(M+24,F-11),c.lineTo(M+24,F+11),c.lineTo(M+12,F+5),c.closePath(),c.fill(),c.strokeStyle="rgba(39,68,110,.35)",c.lineWidth=2,c.beginPath(),c.moveTo(M+24,F),c.lineTo(W.x,W.y-14),c.stroke(),mt(c,"第三人称相机跟随",M,F-18,Ke.blue,10,"center"),mt(c,S>.95?"资产已生成，运行时继续漫游":"角色沿折线与台阶移动",340,334,S>.95?Ke.green:Ke.orange,12,"center")}};return R.useEffect(()=>{const g=d.current;if(!g)return;let c;try{c=kn(g,680,360)}catch{return}p.current=c;const S=()=>{f(u.current),g.classList.add("is-ready")},P=bn(g,S,()=>{});return S(),()=>{p.current=null,P()}},[]),R.useEffect(()=>{if(!p.current)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){u.current=1,f(1),o(!1);return}let g=0;const c=performance.now();o(!0);const S=P=>{const k=Qe((P-c)/1800,0,1);u.current=k,f(k),k<1?g=requestAnimationFrame(S):o(!1)};return g=requestAnimationFrame(S),()=>cancelAnimationFrame(g)},[t,h,o]),r.jsx("canvas",{ref:d,width:680,height:360,"aria-label":`${(y=Fs.find(g=>g.id===t))==null?void 0:y.name}运行时动画`})}const Z0=()=>{const[t,h]=R.useState("lighting"),[o,d]=R.useState(0),[p,u]=R.useState(!1),f=Fs.find(g=>g.id===t)??Fs[0],y=g=>{h(g),d(c=>c+1)};return r.jsxs("div",{className:`worldlens-lab ${p?"is-running":""}`,children:[r.jsx("div",{className:"worldlens-modes",role:"tablist","aria-label":"选择 WorldLens 运行时能力",children:Fs.map(g=>r.jsxs("button",{type:"button",role:"tab","aria-selected":g.id===t,className:g.id===t?"selected":"",onClick:()=>y(g.id),children:[r.jsx("strong",{children:g.name}),r.jsx("span",{children:g.short})]},g.id))}),r.jsxs("div",{className:"worldlens-stage",children:[r.jsx(J0,{mode:t,replayKey:o,onRunning:u}),r.jsxs("div",{className:"worldlens-status",children:[r.jsx("i",{"aria-hidden":"true"}),r.jsx("span",{children:p?"运行时动画演示中":"动画完成，可切换能力"})]})]}),r.jsxs("section",{className:"worldlens-detail","aria-live":"polite",children:[r.jsxs("header",{children:[r.jsx("span",{children:"当前运行时层"}),r.jsx("h5",{children:f.name}),r.jsx("button",{type:"button",onClick:()=>d(g=>g+1),"aria-label":`重播${f.name}动画`,title:`重播${f.name}动画`,children:"↺"})]}),r.jsxs("div",{children:[r.jsxs("p",{children:[r.jsx("b",{children:"运行时做什么"}),f.action]}),r.jsxs("p",{children:[r.jsx("b",{children:"画面如何读"}),f.effect]}),r.jsxs("p",{children:[r.jsx("b",{children:"证据边界"}),f.boundary]})]})]}),r.jsx("div",{className:"feedback good",children:"WorldLens 位于生成或重建完成之后：它让已有资产可实时渲染、打光和碰撞，不负责把 712 秒的完整世界生成过程变成实时。"}),r.jsx(Ar,{mediaType:"官方 GIF",src:"/images/official-interactive.gif",title:"角色漫游与碰撞演示",caption:"腾讯混元官方演示用于说明生成后资产能够支持角色移动与空间交互；它不是碰撞准确率、帧率或物理真实性的统一基准。",alt:"HY-World 2.0 官方角色漫游与碰撞演示",sourceUrl:"https://github.com/Tencent-Hunyuan/HY-World-2.0",sourceLabel:"腾讯混元官方仓库素材 ↗"})]})},Se={};Se["example-slider"]=Ef;Se["hy-analogy"]=Ff;Se["hy-architecture"]=Hf;Se["hy-boundary-compare"]=Yf;Se["hy-composition"]=zf;Se["hy-creation-pipeline"]=e0;Se["hy-dmd-lab"]=r0;Se["hy-evidence-court"]=i0;Se["hy-hero"]=c0;Se["hy-innovation-map"]=u0;Se["hy-keyframes"]=g0;Se["hy-memory"]=j0;Se["hy-mission-planner"]=k0;Se["hy-model-evolution"]=w0;Se["hy-panorama"]=W0;Se["hy-panorama-curation"]=E0;Se["hy-performance-compare"]=D0;Se["hy-resolution"]=F0;Se["hy-training-stages"]=L0;Se["hy-trajectory"]=$0;Se["hy-update-log"]=O0;Se["hy-world-model-basics"]=X0;Se["hy-worldlens-lab"]=Z0;function ep({meta:t,hero:h,onStart:o,started:d}){const p=h.oldMethod.componentId?Se[h.oldMethod.componentId]:void 0,u=h.newMethod.componentId?Se[h.newMethod.componentId]:void 0;return r.jsx("section",{className:"hero",children:r.jsxs("div",{className:"hero-inner",children:[r.jsx("div",{className:"hero-venue",children:"Interactive Tutorial"}),r.jsx("h1",{children:t.titleEn}),r.jsxs("div",{className:"hero-sub",children:[t.titleZh," · ",t.venue]}),r.jsx("p",{className:"hero-abs",dangerouslySetInnerHTML:{__html:t.coreInsight}}),r.jsx("div",{className:"hero-meta",children:(t.keywords||[]).map((f,y)=>r.jsx("span",{className:"tag",children:f},y))}),r.jsxs("div",{className:"hero-compare",children:[r.jsxs("div",{className:"bg-side old",children:[r.jsx("div",{className:"bg-side-head",children:"传统方法"}),r.jsxs("div",{className:"bg-side-canvas",children:[p?r.jsx(p,{chapterId:"hero",moduleId:"old"}):null,h.oldMethod.figure?r.jsx("img",{src:h.oldMethod.figure,alt:"传统方法",style:{width:"100%"}}):null]}),r.jsx("div",{className:"bg-side-tag",dangerouslySetInnerHTML:{__html:h.oldMethod.desc}})]}),r.jsxs("div",{className:"bg-side new",children:[r.jsx("div",{className:"bg-side-head",children:"本文方法"}),r.jsxs("div",{className:"bg-side-canvas",children:[u?r.jsx(u,{chapterId:"hero",moduleId:"new"}):null,h.newMethod.figure?r.jsx("img",{src:h.newMethod.figure,alt:"本文方法",style:{width:"100%"}}):null]}),r.jsx("div",{className:"bg-side-tag",dangerouslySetInnerHTML:{__html:h.newMethod.desc}})]})]}),d?null:r.jsxs("div",{className:"chap-loader",children:[r.jsx("div",{className:"chap-loader-hint",children:"准备好了吗？"}),r.jsxs("button",{className:"chap-loader-btn",onClick:o,children:["开始学习 §1 ",r.jsx("span",{className:"chap-loader-arrow",children:"→"})]})]})]})})}function np({total:t,revealed:h}){return r.jsx("div",{className:"flow-mini",children:Array.from({length:t}).map((o,d)=>{const p=d+1,u=p<h?"flow-step done":p===h?"flow-step active":"flow-step";return r.jsxs(wr.Fragment,{children:[d>0?r.jsx("span",{className:"flow-arrow",children:"→"}):null,r.jsxs("div",{className:u,"data-step":p,children:["§",p]})]},p)})})}function rp({text:t}){return r.jsxs("div",{className:"chap-bridge",children:[r.jsx("div",{className:"cb-icon",children:"🔗"}),r.jsxs("div",{className:"cb-body",children:[r.jsx("div",{className:"cb-title",children:"本节作用"}),r.jsx("div",{className:"cb-text",dangerouslySetInnerHTML:{__html:t}})]})]})}function bu({src:t,alt:h,caption:o}){return t?r.jsxs("figure",{className:"paper-figure",children:[r.jsx("img",{src:t,alt:h||"",loading:"lazy"}),o?r.jsx("figcaption",{children:o}):null]}):null}function tp({analogy:t,chapterId:h}){const o=t.componentId?Se[t.componentId]:void 0;return r.jsxs("div",{className:"analogy-card",children:[r.jsx("div",{className:"analogy-visual",children:o?r.jsx(o,{chapterId:h,moduleId:"ana"}):t.figure?r.jsx(bu,{src:t.figure,alt:t.title}):r.jsx("canvas",{width:244,height:130})}),r.jsxs("div",{className:"analogy-body",children:[r.jsx("div",{className:"analogy-title",children:t.title}),r.jsx("div",{className:"analogy-text",dangerouslySetInnerHTML:{__html:t.text}})]})]})}function lp({module:t,chapterId:h}){const o=Se[t.componentId];return r.jsxs("div",{className:"module",children:[r.jsxs("div",{className:"module-head",children:[r.jsx("span",{className:"num",children:t.id}),r.jsx("h4",{children:t.title})]}),r.jsxs("div",{className:"module-body",children:[r.jsx("p",{className:"module-desc",dangerouslySetInnerHTML:{__html:t.desc}}),r.jsx(bu,{src:t.figure,alt:t.title}),o?r.jsx(o,{chapterId:h,moduleId:t.id}):r.jsxs("div",{className:"feedback bad",children:["组件未实现：",t.componentId,"（请在 src/modules/registry.tsx 注册）"]})]})]})}const sp=t=>t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),ip=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function op(t,h){if(!h.length)return t;const o=t.split(/(<[^>]+>)/g),p=[...h].sort((f,y)=>y.sym.length-f.sym.length).map(f=>ip(f.sym)).join("|");if(!p)return t;const u=new RegExp(`(${p})`,"g");return o.map(f=>f.startsWith("<")?f:f.replace(u,y=>`<span class="sym fe-formula-sym" data-sym="${sp(y)}">${y}</span>`)).join("")}function ap({formula:t}){const[h,o]=R.useState(null),d=R.useMemo(()=>op(t.unicode,t.symbols),[t.unicode,t.symbols]),p=y=>o(g=>g===y?null:y),u=y=>{const g=y.target.closest("[data-sym]");if(!g)return;const c=g.getAttribute("data-sym");c&&p(c)},f=t.symbols.find(y=>y.sym===h)??null;return r.jsxs("div",{className:"formula-explain",onClick:u,children:[r.jsx("p",{className:"fe-hint",children:"点击公式中的符号查看含义"}),r.jsx("div",{className:"fe-lead",dangerouslySetInnerHTML:{__html:t.lead}}),r.jsx("div",{className:"fe-formula",dangerouslySetInnerHTML:{__html:d}}),f?r.jsxs("div",{className:"fe-explain",children:[r.jsx("span",{className:"fe-explain-sym",children:f.sym}),r.jsx("span",{className:"fe-explain-desc",dangerouslySetInnerHTML:{__html:f.desc}})]},f.sym):null]})}function dp({text:t}){return r.jsx("div",{className:"insight-bar show",dangerouslySetInnerHTML:{__html:t}})}function cp({items:t}){return r.jsx("div",{className:"embed-takeaway",children:t.map((h,o)=>r.jsxs(wr.Fragment,{children:[o>0?r.jsx("div",{className:"et-arrow",children:"→"}):null,r.jsxs("div",{className:"et-item",children:[r.jsx("div",{className:"et-icon",children:h.icon}),r.jsx("div",{className:"et-title",children:h.title}),r.jsx("div",{className:"et-desc",children:h.desc})]})]},o))})}function up(t){return t>=1e8?(t/1e8).toFixed(1)+"亿播放":t>=1e4?(t/1e4).toFixed(1)+"万播放":t+"播放"}function hp(t){const h=Math.floor(t/60),o=t%60;return h+":"+(o<10?"0":"")+o}let fp=0;function pp(t,h){const o=Array.from(new Set(t.filter(d=>d&&d.startsWith("BV")))).join("|");R.useEffect(()=>{let d=!1;const p=o?o.split("|"):[];if(p.length===0)return;const u=window,f=[];return p.forEach(y=>{const g=`__paper_skill_bili_${Date.now()}_${++fp}`,c=document.createElement("script"),S=()=>{delete u[g],c.remove()};u[g]=P=>{if(d)return;if(S(),!P||P.code!==0||!P.data){h(y,null);return}const k=P.data;h(y,{bvid:y,title:k.title,cover:k.pic?k.pic.replace(/^http:/,"https:"):void 0,duration:k.duration?hp(k.duration):void 0,views:k.stat?up(k.stat.view):void 0})},c.src="https://api.bilibili.com/x/web-interface/view?bvid="+y+"&jsonp=jsonp&callback="+g,c.onerror=()=>{d||(S(),h(y,null))},f.push({callbackName:g,script:c}),document.body.appendChild(c)}),()=>{d=!0,f.forEach(({callbackName:y,script:g})=>{u[y]=()=>{},g.remove(),window.setTimeout(()=>{delete u[y]},6e4)})}},[o,h])}function mp({items:t}){const h=t.map(g=>g.bvid),[o,d]=R.useState({}),[p,u]=R.useState({}),f=R.useCallback((g,c)=>{d(S=>({...S,[g]:c}))},[]);pp(h,f);const y=t.filter(g=>g.bvid&&g.bvid.startsWith("BV"));return r.jsxs("section",{className:"dl-related-section",children:[r.jsx("h3",{children:"延伸学习 · B 站讲解视频"}),r.jsx("p",{children:"推荐几个相关的视频讲解，帮助加深理解。"}),r.jsx("div",{className:"dl-video-strip",children:y.map(g=>{const c=o[g.bvid],S=g.cover||(c==null?void 0:c.cover),P=!!S&&!p[g.bvid];return r.jsxs("a",{className:"dl-video-card",href:`https://www.bilibili.com/video/${g.bvid}`,target:"_blank",rel:"noopener","data-bvid":g.bvid,children:[r.jsxs("div",{className:`dl-video-link-cover ${S?"is-loaded":"is-loading"}`,children:[P?r.jsx("img",{className:"dl-video-cover-img",src:S,alt:g.title,referrerPolicy:"no-referrer",loading:"lazy",onError:()=>u(k=>({...k,[g.bvid]:!0}))}):null,r.jsx("div",{className:"dl-video-play",children:"▶"}),r.jsx("span",{className:"dl-video-link-tag",children:"B 站"}),c!=null&&c.duration?r.jsx("span",{className:"dl-video-duration",children:c.duration}):null]}),r.jsx("strong",{children:g.title}),g.views||c!=null&&c.views?r.jsx("div",{className:"dl-video-meta",children:r.jsx("span",{className:"views",children:g.views||(c==null?void 0:c.views)})}):null]},g.bvid)})})]})}function gp(t){const[h,o]=R.useState(0),d=R.useCallback(()=>o(1),[]),p=R.useCallback(()=>o(u=>Math.min(u+1,t)),[t]);return{revealed:h,begin:d,revealNext:p}}function yp(){const t=ht.chapters.length,{revealed:h,begin:o,revealNext:d}=gp(t),p=ht.bilibili||[];return R.useEffect(()=>{if(h<1)return;const u=ht.chapters[h-1];if(!u)return;const f=document.getElementById(u.id);if(!f)return;const y=requestAnimationFrame(()=>{f.scrollIntoView({behavior:"smooth",block:"start"})});return()=>cancelAnimationFrame(y)},[h]),r.jsxs(r.Fragment,{children:[r.jsx(ep,{meta:ht.meta,hero:ht.hero,onStart:o,started:h>0}),r.jsx("main",{children:ht.chapters.map((u,f)=>{if(!(h>=f+1))return null;const g=f+2,c=f===t-1;return r.jsxs("section",{className:"chap",id:u.id,children:[r.jsxs("h2",{className:"chap-title",children:[r.jsxs("span",{className:"num",children:["§",f+1,"."]}),u.title,r.jsx("span",{className:`badge-tag ${u.badge}`,children:u.badgeLabel})]}),r.jsx(np,{total:t,revealed:h}),r.jsx(rp,{text:u.bridge}),r.jsx(tp,{analogy:u.analogy,chapterId:u.id}),u.modules.map(S=>r.jsx(lp,{module:S,chapterId:u.id},S.id)),u.insight?r.jsx(dp,{text:u.insight}):null,u.formula?r.jsx(ap,{formula:u.formula}):null,r.jsx(cp,{items:u.takeaways}),f===h-1&&!c?r.jsxs("div",{className:"chap-loader",children:[r.jsx("div",{className:"chap-loader-hint"}),r.jsxs("button",{className:"chap-loader-btn",onClick:d,children:["继续学习 §",g," ",r.jsx("span",{className:"chap-loader-arrow",children:"→"})]})]}):c&&p.length>0?r.jsx(mp,{items:p}):null]},u.id)})})]})}Rf.createRoot(document.getElementById("root")).render(r.jsx(wr.StrictMode,{children:r.jsx(yp,{})}));
