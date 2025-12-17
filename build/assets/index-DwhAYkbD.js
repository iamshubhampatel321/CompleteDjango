(function(){const T=document.createElement("link").relList;if(T&&T.supports&&T.supports("modulepreload"))return;for(const M of document.querySelectorAll('link[rel="modulepreload"]'))V(M);new MutationObserver(M=>{for(const I of M)if(I.type==="childList")for(const ue of I.addedNodes)ue.tagName==="LINK"&&ue.rel==="modulepreload"&&V(ue)}).observe(document,{childList:!0,subtree:!0});function m(M){const I={};return M.integrity&&(I.integrity=M.integrity),M.referrerPolicy&&(I.referrerPolicy=M.referrerPolicy),M.crossOrigin==="use-credentials"?I.credentials="include":M.crossOrigin==="anonymous"?I.credentials="omit":I.credentials="same-origin",I}function V(M){if(M.ep)return;M.ep=!0;const I=m(M);fetch(M.href,I)}})();var xi={exports:{}},_r={},Pi={exports:{}},z={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xu;function Md(){if(xu)return z;xu=1;var w=Symbol.for("react.element"),T=Symbol.for("react.portal"),m=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),I=Symbol.for("react.provider"),ue=Symbol.for("react.context"),ce=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),ve=Symbol.for("react.memo"),me=Symbol.for("react.lazy"),ne=Symbol.iterator;function J(c){return c===null||typeof c!="object"?null:(c=ne&&c[ne]||c["@@iterator"],typeof c=="function"?c:null)}var He={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},We=Object.assign,Z={};function $(c,h,O){this.props=c,this.context=h,this.refs=Z,this.updater=O||He}$.prototype.isReactComponent={},$.prototype.setState=function(c,h){if(typeof c!="object"&&typeof c!="function"&&c!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,c,h,"setState")},$.prototype.forceUpdate=function(c){this.updater.enqueueForceUpdate(this,c,"forceUpdate")};function yt(){}yt.prototype=$.prototype;function ut(c,h,O){this.props=c,this.context=h,this.refs=Z,this.updater=O||He}var Ze=ut.prototype=new yt;Ze.constructor=ut,We(Ze,$.prototype),Ze.isPureReactComponent=!0;var Se=Array.isArray,et=Object.prototype.hasOwnProperty,Pe={current:null},Re={key:!0,ref:!0,__self:!0,__source:!0};function Qe(c,h,O){var A,q={},B=null,K=null;if(h!=null)for(A in h.ref!==void 0&&(K=h.ref),h.key!==void 0&&(B=""+h.key),h)et.call(h,A)&&!Re.hasOwnProperty(A)&&(q[A]=h[A]);var Q=arguments.length-2;if(Q===1)q.children=O;else if(1<Q){for(var ee=Array(Q),Ie=0;Ie<Q;Ie++)ee[Ie]=arguments[Ie+2];q.children=ee}if(c&&c.defaultProps)for(A in Q=c.defaultProps,Q)q[A]===void 0&&(q[A]=Q[A]);return{$$typeof:w,type:c,key:B,ref:K,props:q,_owner:Pe.current}}function Tt(c,h){return{$$typeof:w,type:c.type,key:h,ref:c.ref,props:c.props,_owner:c._owner}}function vt(c){return typeof c=="object"&&c!==null&&c.$$typeof===w}function Kt(c){var h={"=":"=0",":":"=2"};return"$"+c.replace(/[=:]/g,function(O){return h[O]})}var ct=/\/+/g;function Ae(c,h){return typeof c=="object"&&c!==null&&c.key!=null?Kt(""+c.key):h.toString(36)}function tt(c,h,O,A,q){var B=typeof c;(B==="undefined"||B==="boolean")&&(c=null);var K=!1;if(c===null)K=!0;else switch(B){case"string":case"number":K=!0;break;case"object":switch(c.$$typeof){case w:case T:K=!0}}if(K)return K=c,q=q(K),c=A===""?"."+Ae(K,0):A,Se(q)?(O="",c!=null&&(O=c.replace(ct,"$&/")+"/"),tt(q,h,O,"",function(Ie){return Ie})):q!=null&&(vt(q)&&(q=Tt(q,O+(!q.key||K&&K.key===q.key?"":(""+q.key).replace(ct,"$&/")+"/")+c)),h.push(q)),1;if(K=0,A=A===""?".":A+":",Se(c))for(var Q=0;Q<c.length;Q++){B=c[Q];var ee=A+Ae(B,Q);K+=tt(B,h,O,ee,q)}else if(ee=J(c),typeof ee=="function")for(c=ee.call(c),Q=0;!(B=c.next()).done;)B=B.value,ee=A+Ae(B,Q++),K+=tt(B,h,O,ee,q);else if(B==="object")throw h=String(c),Error("Objects are not valid as a React child (found: "+(h==="[object Object]"?"object with keys {"+Object.keys(c).join(", ")+"}":h)+"). If you meant to render a collection of children, use an array instead.");return K}function dt(c,h,O){if(c==null)return c;var A=[],q=0;return tt(c,A,"","",function(B){return h.call(O,B,q++)}),A}function Ne(c){if(c._status===-1){var h=c._result;h=h(),h.then(function(O){(c._status===0||c._status===-1)&&(c._status=1,c._result=O)},function(O){(c._status===0||c._status===-1)&&(c._status=2,c._result=O)}),c._status===-1&&(c._status=0,c._result=h)}if(c._status===1)return c._result.default;throw c._result}var le={current:null},S={transition:null},L={ReactCurrentDispatcher:le,ReactCurrentBatchConfig:S,ReactCurrentOwner:Pe};function C(){throw Error("act(...) is not supported in production builds of React.")}return z.Children={map:dt,forEach:function(c,h,O){dt(c,function(){h.apply(this,arguments)},O)},count:function(c){var h=0;return dt(c,function(){h++}),h},toArray:function(c){return dt(c,function(h){return h})||[]},only:function(c){if(!vt(c))throw Error("React.Children.only expected to receive a single React element child.");return c}},z.Component=$,z.Fragment=m,z.Profiler=M,z.PureComponent=ut,z.StrictMode=V,z.Suspense=W,z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=L,z.act=C,z.cloneElement=function(c,h,O){if(c==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+c+".");var A=We({},c.props),q=c.key,B=c.ref,K=c._owner;if(h!=null){if(h.ref!==void 0&&(B=h.ref,K=Pe.current),h.key!==void 0&&(q=""+h.key),c.type&&c.type.defaultProps)var Q=c.type.defaultProps;for(ee in h)et.call(h,ee)&&!Re.hasOwnProperty(ee)&&(A[ee]=h[ee]===void 0&&Q!==void 0?Q[ee]:h[ee])}var ee=arguments.length-2;if(ee===1)A.children=O;else if(1<ee){Q=Array(ee);for(var Ie=0;Ie<ee;Ie++)Q[Ie]=arguments[Ie+2];A.children=Q}return{$$typeof:w,type:c.type,key:q,ref:B,props:A,_owner:K}},z.createContext=function(c){return c={$$typeof:ue,_currentValue:c,_currentValue2:c,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},c.Provider={$$typeof:I,_context:c},c.Consumer=c},z.createElement=Qe,z.createFactory=function(c){var h=Qe.bind(null,c);return h.type=c,h},z.createRef=function(){return{current:null}},z.forwardRef=function(c){return{$$typeof:ce,render:c}},z.isValidElement=vt,z.lazy=function(c){return{$$typeof:me,_payload:{_status:-1,_result:c},_init:Ne}},z.memo=function(c,h){return{$$typeof:ve,type:c,compare:h===void 0?null:h}},z.startTransition=function(c){var h=S.transition;S.transition={};try{c()}finally{S.transition=h}},z.unstable_act=C,z.useCallback=function(c,h){return le.current.useCallback(c,h)},z.useContext=function(c){return le.current.useContext(c)},z.useDebugValue=function(){},z.useDeferredValue=function(c){return le.current.useDeferredValue(c)},z.useEffect=function(c,h){return le.current.useEffect(c,h)},z.useId=function(){return le.current.useId()},z.useImperativeHandle=function(c,h,O){return le.current.useImperativeHandle(c,h,O)},z.useInsertionEffect=function(c,h){return le.current.useInsertionEffect(c,h)},z.useLayoutEffect=function(c,h){return le.current.useLayoutEffect(c,h)},z.useMemo=function(c,h){return le.current.useMemo(c,h)},z.useReducer=function(c,h,O){return le.current.useReducer(c,h,O)},z.useRef=function(c){return le.current.useRef(c)},z.useState=function(c){return le.current.useState(c)},z.useSyncExternalStore=function(c,h,O){return le.current.useSyncExternalStore(c,h,O)},z.useTransition=function(){return le.current.useTransition()},z.version="18.3.1",z}var Pu;function Ni(){return Pu||(Pu=1,Pi.exports=Md()),Pi.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ju;function Od(){if(ju)return _r;ju=1;var w=Ni(),T=Symbol.for("react.element"),m=Symbol.for("react.fragment"),V=Object.prototype.hasOwnProperty,M=w.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,I={key:!0,ref:!0,__self:!0,__source:!0};function ue(ce,W,ve){var me,ne={},J=null,He=null;ve!==void 0&&(J=""+ve),W.key!==void 0&&(J=""+W.key),W.ref!==void 0&&(He=W.ref);for(me in W)V.call(W,me)&&!I.hasOwnProperty(me)&&(ne[me]=W[me]);if(ce&&ce.defaultProps)for(me in W=ce.defaultProps,W)ne[me]===void 0&&(ne[me]=W[me]);return{$$typeof:T,type:ce,key:J,ref:He,props:ne,_owner:M.current}}return _r.Fragment=m,_r.jsx=ue,_r.jsxs=ue,_r}var Tu;function zd(){return Tu||(Tu=1,xi.exports=Od()),xi.exports}var R=zd(),Do={},ji={exports:{}},ze={},Ti={exports:{}},Ri={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ru;function Ad(){return Ru||(Ru=1,(function(w){function T(S,L){var C=S.length;S.push(L);e:for(;0<C;){var c=C-1>>>1,h=S[c];if(0<M(h,L))S[c]=L,S[C]=h,C=c;else break e}}function m(S){return S.length===0?null:S[0]}function V(S){if(S.length===0)return null;var L=S[0],C=S.pop();if(C!==L){S[0]=C;e:for(var c=0,h=S.length,O=h>>>1;c<O;){var A=2*(c+1)-1,q=S[A],B=A+1,K=S[B];if(0>M(q,C))B<h&&0>M(K,q)?(S[c]=K,S[B]=C,c=B):(S[c]=q,S[A]=C,c=A);else if(B<h&&0>M(K,C))S[c]=K,S[B]=C,c=B;else break e}}return L}function M(S,L){var C=S.sortIndex-L.sortIndex;return C!==0?C:S.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var I=performance;w.unstable_now=function(){return I.now()}}else{var ue=Date,ce=ue.now();w.unstable_now=function(){return ue.now()-ce}}var W=[],ve=[],me=1,ne=null,J=3,He=!1,We=!1,Z=!1,$=typeof setTimeout=="function"?setTimeout:null,yt=typeof clearTimeout=="function"?clearTimeout:null,ut=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ze(S){for(var L=m(ve);L!==null;){if(L.callback===null)V(ve);else if(L.startTime<=S)V(ve),L.sortIndex=L.expirationTime,T(W,L);else break;L=m(ve)}}function Se(S){if(Z=!1,Ze(S),!We)if(m(W)!==null)We=!0,Ne(et);else{var L=m(ve);L!==null&&le(Se,L.startTime-S)}}function et(S,L){We=!1,Z&&(Z=!1,yt(Qe),Qe=-1),He=!0;var C=J;try{for(Ze(L),ne=m(W);ne!==null&&(!(ne.expirationTime>L)||S&&!Kt());){var c=ne.callback;if(typeof c=="function"){ne.callback=null,J=ne.priorityLevel;var h=c(ne.expirationTime<=L);L=w.unstable_now(),typeof h=="function"?ne.callback=h:ne===m(W)&&V(W),Ze(L)}else V(W);ne=m(W)}if(ne!==null)var O=!0;else{var A=m(ve);A!==null&&le(Se,A.startTime-L),O=!1}return O}finally{ne=null,J=C,He=!1}}var Pe=!1,Re=null,Qe=-1,Tt=5,vt=-1;function Kt(){return!(w.unstable_now()-vt<Tt)}function ct(){if(Re!==null){var S=w.unstable_now();vt=S;var L=!0;try{L=Re(!0,S)}finally{L?Ae():(Pe=!1,Re=null)}}else Pe=!1}var Ae;if(typeof ut=="function")Ae=function(){ut(ct)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,dt=tt.port2;tt.port1.onmessage=ct,Ae=function(){dt.postMessage(null)}}else Ae=function(){$(ct,0)};function Ne(S){Re=S,Pe||(Pe=!0,Ae())}function le(S,L){Qe=$(function(){S(w.unstable_now())},L)}w.unstable_IdlePriority=5,w.unstable_ImmediatePriority=1,w.unstable_LowPriority=4,w.unstable_NormalPriority=3,w.unstable_Profiling=null,w.unstable_UserBlockingPriority=2,w.unstable_cancelCallback=function(S){S.callback=null},w.unstable_continueExecution=function(){We||He||(We=!0,Ne(et))},w.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Tt=0<S?Math.floor(1e3/S):5},w.unstable_getCurrentPriorityLevel=function(){return J},w.unstable_getFirstCallbackNode=function(){return m(W)},w.unstable_next=function(S){switch(J){case 1:case 2:case 3:var L=3;break;default:L=J}var C=J;J=L;try{return S()}finally{J=C}},w.unstable_pauseExecution=function(){},w.unstable_requestPaint=function(){},w.unstable_runWithPriority=function(S,L){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var C=J;J=S;try{return L()}finally{J=C}},w.unstable_scheduleCallback=function(S,L,C){var c=w.unstable_now();switch(typeof C=="object"&&C!==null?(C=C.delay,C=typeof C=="number"&&0<C?c+C:c):C=c,S){case 1:var h=-1;break;case 2:h=250;break;case 5:h=1073741823;break;case 4:h=1e4;break;default:h=5e3}return h=C+h,S={id:me++,callback:L,priorityLevel:S,startTime:C,expirationTime:h,sortIndex:-1},C>c?(S.sortIndex=C,T(ve,S),m(W)===null&&S===m(ve)&&(Z?(yt(Qe),Qe=-1):Z=!0,le(Se,C-c))):(S.sortIndex=h,T(W,S),We||He||(We=!0,Ne(et))),S},w.unstable_shouldYield=Kt,w.unstable_wrapCallback=function(S){var L=J;return function(){var C=J;J=L;try{return S.apply(this,arguments)}finally{J=C}}}})(Ri)),Ri}var Nu;function Id(){return Nu||(Nu=1,Ti.exports=Ad()),Ti.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Du;function Ud(){if(Du)return ze;Du=1;var w=Ni(),T=Id();function m(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var V=new Set,M={};function I(e,t){ue(e,t),ue(e+"Capture",t)}function ue(e,t){for(M[e]=t,e=0;e<t.length;e++)V.add(t[e])}var ce=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),W=Object.prototype.hasOwnProperty,ve=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,me={},ne={};function J(e){return W.call(ne,e)?!0:W.call(me,e)?!1:ve.test(e)?ne[e]=!0:(me[e]=!0,!1)}function He(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function We(e,t,n,r){if(t===null||typeof t>"u"||He(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Z(e,t,n,r,o,l,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=i}var $={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){$[e]=new Z(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];$[t]=new Z(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){$[e]=new Z(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){$[e]=new Z(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){$[e]=new Z(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){$[e]=new Z(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){$[e]=new Z(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){$[e]=new Z(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){$[e]=new Z(e,5,!1,e.toLowerCase(),null,!1,!1)});var yt=/[\-:]([a-z])/g;function ut(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(yt,ut);$[t]=new Z(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(yt,ut);$[t]=new Z(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(yt,ut);$[t]=new Z(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){$[e]=new Z(e,1,!1,e.toLowerCase(),null,!1,!1)}),$.xlinkHref=new Z("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){$[e]=new Z(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ze(e,t,n,r){var o=$.hasOwnProperty(t)?$[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(We(t,n,o,r)&&(n=null),r||o===null?J(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Se=w.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,et=Symbol.for("react.element"),Pe=Symbol.for("react.portal"),Re=Symbol.for("react.fragment"),Qe=Symbol.for("react.strict_mode"),Tt=Symbol.for("react.profiler"),vt=Symbol.for("react.provider"),Kt=Symbol.for("react.context"),ct=Symbol.for("react.forward_ref"),Ae=Symbol.for("react.suspense"),tt=Symbol.for("react.suspense_list"),dt=Symbol.for("react.memo"),Ne=Symbol.for("react.lazy"),le=Symbol.for("react.offscreen"),S=Symbol.iterator;function L(e){return e===null||typeof e!="object"?null:(e=S&&e[S]||e["@@iterator"],typeof e=="function"?e:null)}var C=Object.assign,c;function h(e){if(c===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);c=t&&t[1]||""}return`
`+c+e}var O=!1;function A(e,t){if(!e||O)return"";O=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(p){var r=p}Reflect.construct(e,[],t)}else{try{t.call()}catch(p){r=p}e.call(t.prototype)}else{try{throw Error()}catch(p){r=p}e()}}catch(p){if(p&&r&&typeof p.stack=="string"){for(var o=p.stack.split(`
`),l=r.stack.split(`
`),i=o.length-1,s=l.length-1;1<=i&&0<=s&&o[i]!==l[s];)s--;for(;1<=i&&0<=s;i--,s--)if(o[i]!==l[s]){if(i!==1||s!==1)do if(i--,s--,0>s||o[i]!==l[s]){var a=`
`+o[i].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=i&&0<=s);break}}}finally{O=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?h(e):""}function q(e){switch(e.tag){case 5:return h(e.type);case 16:return h("Lazy");case 13:return h("Suspense");case 19:return h("SuspenseList");case 0:case 2:case 15:return e=A(e.type,!1),e;case 11:return e=A(e.type.render,!1),e;case 1:return e=A(e.type,!0),e;default:return""}}function B(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Re:return"Fragment";case Pe:return"Portal";case Tt:return"Profiler";case Qe:return"StrictMode";case Ae:return"Suspense";case tt:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Kt:return(e.displayName||"Context")+".Consumer";case vt:return(e._context.displayName||"Context")+".Provider";case ct:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case dt:return t=e.displayName||null,t!==null?t:B(e.type)||"Memo";case Ne:t=e._payload,e=e._init;try{return B(e(t))}catch{}}return null}function K(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return B(t);case 8:return t===Qe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Q(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ee(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ie(e){var t=ee(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,l.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function wr(e){e._valueTracker||(e._valueTracker=Ie(e))}function Di(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ee(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Sr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Lo(e,t){var n=t.checked;return C({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Li(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Q(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Fi(e,t){t=t.checked,t!=null&&Ze(e,"checked",t,!1)}function Fo(e,t){Fi(e,t);var n=Q(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Mo(e,t.type,n):t.hasOwnProperty("defaultValue")&&Mo(e,t.type,Q(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Mi(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Mo(e,t,n){(t!=="number"||Sr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Mn=Array.isArray;function un(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Q(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Oo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(m(91));return C({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Oi(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(m(92));if(Mn(n)){if(1<n.length)throw Error(m(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Q(n)}}function zi(e,t){var n=Q(t.value),r=Q(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ai(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ii(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function zo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ii(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var kr,Ui=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(kr=kr||document.createElement("div"),kr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=kr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function On(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var zn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Iu=["Webkit","ms","Moz","O"];Object.keys(zn).forEach(function(e){Iu.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),zn[t]=zn[e]})});function Vi(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||zn.hasOwnProperty(e)&&zn[e]?(""+t).trim():t+"px"}function qi(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Vi(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Uu=C({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ao(e,t){if(t){if(Uu[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(m(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(m(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(m(61))}if(t.style!=null&&typeof t.style!="object")throw Error(m(62))}}function Io(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Uo=null;function Vo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var qo=null,cn=null,dn=null;function Bi(e){if(e=or(e)){if(typeof qo!="function")throw Error(m(280));var t=e.stateNode;t&&(t=Qr(t),qo(e.stateNode,e.type,t))}}function Hi(e){cn?dn?dn.push(e):dn=[e]:cn=e}function Wi(){if(cn){var e=cn,t=dn;if(dn=cn=null,Bi(e),t)for(e=0;e<t.length;e++)Bi(t[e])}}function Qi(e,t){return e(t)}function Gi(){}var Bo=!1;function $i(e,t,n){if(Bo)return e(t,n);Bo=!0;try{return Qi(e,t,n)}finally{Bo=!1,(cn!==null||dn!==null)&&(Gi(),Wi())}}function An(e,t){var n=e.stateNode;if(n===null)return null;var r=Qr(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(m(231,t,typeof n));return n}var Ho=!1;if(ce)try{var In={};Object.defineProperty(In,"passive",{get:function(){Ho=!0}}),window.addEventListener("test",In,In),window.removeEventListener("test",In,In)}catch{Ho=!1}function Vu(e,t,n,r,o,l,i,s,a){var p=Array.prototype.slice.call(arguments,3);try{t.apply(n,p)}catch(y){this.onError(y)}}var Un=!1,Er=null,Cr=!1,Wo=null,qu={onError:function(e){Un=!0,Er=e}};function Bu(e,t,n,r,o,l,i,s,a){Un=!1,Er=null,Vu.apply(qu,arguments)}function Hu(e,t,n,r,o,l,i,s,a){if(Bu.apply(this,arguments),Un){if(Un){var p=Er;Un=!1,Er=null}else throw Error(m(198));Cr||(Cr=!0,Wo=p)}}function Yt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ki(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Yi(e){if(Yt(e)!==e)throw Error(m(188))}function Wu(e){var t=e.alternate;if(!t){if(t=Yt(e),t===null)throw Error(m(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===n)return Yi(o),e;if(l===r)return Yi(o),t;l=l.sibling}throw Error(m(188))}if(n.return!==r.return)n=o,r=l;else{for(var i=!1,s=o.child;s;){if(s===n){i=!0,n=o,r=l;break}if(s===r){i=!0,r=o,n=l;break}s=s.sibling}if(!i){for(s=l.child;s;){if(s===n){i=!0,n=l,r=o;break}if(s===r){i=!0,r=l,n=o;break}s=s.sibling}if(!i)throw Error(m(189))}}if(n.alternate!==r)throw Error(m(190))}if(n.tag!==3)throw Error(m(188));return n.stateNode.current===n?e:t}function Xi(e){return e=Wu(e),e!==null?bi(e):null}function bi(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=bi(e);if(t!==null)return t;e=e.sibling}return null}var Ji=T.unstable_scheduleCallback,Zi=T.unstable_cancelCallback,Qu=T.unstable_shouldYield,Gu=T.unstable_requestPaint,se=T.unstable_now,$u=T.unstable_getCurrentPriorityLevel,Qo=T.unstable_ImmediatePriority,es=T.unstable_UserBlockingPriority,xr=T.unstable_NormalPriority,Ku=T.unstable_LowPriority,ts=T.unstable_IdlePriority,Pr=null,ft=null;function Yu(e){if(ft&&typeof ft.onCommitFiberRoot=="function")try{ft.onCommitFiberRoot(Pr,e,void 0,(e.current.flags&128)===128)}catch{}}var nt=Math.clz32?Math.clz32:Ju,Xu=Math.log,bu=Math.LN2;function Ju(e){return e>>>=0,e===0?32:31-(Xu(e)/bu|0)|0}var jr=64,Tr=4194304;function Vn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Rr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,i=n&268435455;if(i!==0){var s=i&~o;s!==0?r=Vn(s):(l&=i,l!==0&&(r=Vn(l)))}else i=n&~o,i!==0?r=Vn(i):l!==0&&(r=Vn(l));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,l=t&-t,o>=l||o===16&&(l&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-nt(t),o=1<<n,r|=e[n],t&=~o;return r}function Zu(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ec(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var i=31-nt(l),s=1<<i,a=o[i];a===-1?((s&n)===0||(s&r)!==0)&&(o[i]=Zu(s,t)):a<=t&&(e.expiredLanes|=s),l&=~s}}function Go(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ns(){var e=jr;return jr<<=1,(jr&4194240)===0&&(jr=64),e}function $o(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function qn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-nt(t),e[t]=n}function tc(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-nt(n),l=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~l}}function Ko(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-nt(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var G=0;function rs(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var os,Yo,ls,is,ss,Xo=!1,Nr=[],Rt=null,Nt=null,Dt=null,Bn=new Map,Hn=new Map,Lt=[],nc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function as(e,t){switch(e){case"focusin":case"focusout":Rt=null;break;case"dragenter":case"dragleave":Nt=null;break;case"mouseover":case"mouseout":Dt=null;break;case"pointerover":case"pointerout":Bn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hn.delete(t.pointerId)}}function Wn(e,t,n,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},t!==null&&(t=or(t),t!==null&&Yo(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function rc(e,t,n,r,o){switch(t){case"focusin":return Rt=Wn(Rt,e,t,n,r,o),!0;case"dragenter":return Nt=Wn(Nt,e,t,n,r,o),!0;case"mouseover":return Dt=Wn(Dt,e,t,n,r,o),!0;case"pointerover":var l=o.pointerId;return Bn.set(l,Wn(Bn.get(l)||null,e,t,n,r,o)),!0;case"gotpointercapture":return l=o.pointerId,Hn.set(l,Wn(Hn.get(l)||null,e,t,n,r,o)),!0}return!1}function us(e){var t=Xt(e.target);if(t!==null){var n=Yt(t);if(n!==null){if(t=n.tag,t===13){if(t=Ki(n),t!==null){e.blockedOn=t,ss(e.priority,function(){ls(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Jo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Uo=r,n.target.dispatchEvent(r),Uo=null}else return t=or(n),t!==null&&Yo(t),e.blockedOn=n,!1;t.shift()}return!0}function cs(e,t,n){Dr(e)&&n.delete(t)}function oc(){Xo=!1,Rt!==null&&Dr(Rt)&&(Rt=null),Nt!==null&&Dr(Nt)&&(Nt=null),Dt!==null&&Dr(Dt)&&(Dt=null),Bn.forEach(cs),Hn.forEach(cs)}function Qn(e,t){e.blockedOn===t&&(e.blockedOn=null,Xo||(Xo=!0,T.unstable_scheduleCallback(T.unstable_NormalPriority,oc)))}function Gn(e){function t(o){return Qn(o,e)}if(0<Nr.length){Qn(Nr[0],e);for(var n=1;n<Nr.length;n++){var r=Nr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Rt!==null&&Qn(Rt,e),Nt!==null&&Qn(Nt,e),Dt!==null&&Qn(Dt,e),Bn.forEach(t),Hn.forEach(t),n=0;n<Lt.length;n++)r=Lt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Lt.length&&(n=Lt[0],n.blockedOn===null);)us(n),n.blockedOn===null&&Lt.shift()}var fn=Se.ReactCurrentBatchConfig,Lr=!0;function lc(e,t,n,r){var o=G,l=fn.transition;fn.transition=null;try{G=1,bo(e,t,n,r)}finally{G=o,fn.transition=l}}function ic(e,t,n,r){var o=G,l=fn.transition;fn.transition=null;try{G=4,bo(e,t,n,r)}finally{G=o,fn.transition=l}}function bo(e,t,n,r){if(Lr){var o=Jo(e,t,n,r);if(o===null)gl(e,t,r,Fr,n),as(e,r);else if(rc(o,e,t,n,r))r.stopPropagation();else if(as(e,r),t&4&&-1<nc.indexOf(e)){for(;o!==null;){var l=or(o);if(l!==null&&os(l),l=Jo(e,t,n,r),l===null&&gl(e,t,r,Fr,n),l===o)break;o=l}o!==null&&r.stopPropagation()}else gl(e,t,r,null,n)}}var Fr=null;function Jo(e,t,n,r){if(Fr=null,e=Vo(r),e=Xt(e),e!==null)if(t=Yt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ki(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Fr=e,null}function ds(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($u()){case Qo:return 1;case es:return 4;case xr:case Ku:return 16;case ts:return 536870912;default:return 16}default:return 16}}var Ft=null,Zo=null,Mr=null;function fs(){if(Mr)return Mr;var e,t=Zo,n=t.length,r,o="value"in Ft?Ft.value:Ft.textContent,l=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[l-r];r++);return Mr=o.slice(e,1<r?1-r:void 0)}function Or(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function zr(){return!0}function ps(){return!1}function Ue(e){function t(n,r,o,l,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=i,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(l):l[s]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?zr:ps,this.isPropagationStopped=ps,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=zr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=zr)},persist:function(){},isPersistent:zr}),t}var pn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},el=Ue(pn),$n=C({},pn,{view:0,detail:0}),sc=Ue($n),tl,nl,Kn,Ar=C({},$n,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ol,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Kn&&(Kn&&e.type==="mousemove"?(tl=e.screenX-Kn.screenX,nl=e.screenY-Kn.screenY):nl=tl=0,Kn=e),tl)},movementY:function(e){return"movementY"in e?e.movementY:nl}}),ms=Ue(Ar),ac=C({},Ar,{dataTransfer:0}),uc=Ue(ac),cc=C({},$n,{relatedTarget:0}),rl=Ue(cc),dc=C({},pn,{animationName:0,elapsedTime:0,pseudoElement:0}),fc=Ue(dc),pc=C({},pn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),mc=Ue(pc),gc=C({},pn,{data:0}),gs=Ue(gc),hc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _c(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=vc[e])?!!t[e]:!1}function ol(){return _c}var wc=C({},$n,{key:function(e){if(e.key){var t=hc[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Or(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?yc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ol,charCode:function(e){return e.type==="keypress"?Or(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Or(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Sc=Ue(wc),kc=C({},Ar,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hs=Ue(kc),Ec=C({},$n,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ol}),Cc=Ue(Ec),xc=C({},pn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Pc=Ue(xc),jc=C({},Ar,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Tc=Ue(jc),Rc=[9,13,27,32],ll=ce&&"CompositionEvent"in window,Yn=null;ce&&"documentMode"in document&&(Yn=document.documentMode);var Nc=ce&&"TextEvent"in window&&!Yn,ys=ce&&(!ll||Yn&&8<Yn&&11>=Yn),vs=" ",_s=!1;function ws(e,t){switch(e){case"keyup":return Rc.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ss(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var mn=!1;function Dc(e,t){switch(e){case"compositionend":return Ss(t);case"keypress":return t.which!==32?null:(_s=!0,vs);case"textInput":return e=t.data,e===vs&&_s?null:e;default:return null}}function Lc(e,t){if(mn)return e==="compositionend"||!ll&&ws(e,t)?(e=fs(),Mr=Zo=Ft=null,mn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ys&&t.locale!=="ko"?null:t.data;default:return null}}var Fc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ks(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Fc[e.type]:t==="textarea"}function Es(e,t,n,r){Hi(r),t=Br(t,"onChange"),0<t.length&&(n=new el("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Xn=null,bn=null;function Mc(e){qs(e,0)}function Ir(e){var t=_n(e);if(Di(t))return e}function Oc(e,t){if(e==="change")return t}var Cs=!1;if(ce){var il;if(ce){var sl="oninput"in document;if(!sl){var xs=document.createElement("div");xs.setAttribute("oninput","return;"),sl=typeof xs.oninput=="function"}il=sl}else il=!1;Cs=il&&(!document.documentMode||9<document.documentMode)}function Ps(){Xn&&(Xn.detachEvent("onpropertychange",js),bn=Xn=null)}function js(e){if(e.propertyName==="value"&&Ir(bn)){var t=[];Es(t,bn,e,Vo(e)),$i(Mc,t)}}function zc(e,t,n){e==="focusin"?(Ps(),Xn=t,bn=n,Xn.attachEvent("onpropertychange",js)):e==="focusout"&&Ps()}function Ac(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ir(bn)}function Ic(e,t){if(e==="click")return Ir(t)}function Uc(e,t){if(e==="input"||e==="change")return Ir(t)}function Vc(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var rt=typeof Object.is=="function"?Object.is:Vc;function Jn(e,t){if(rt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!W.call(t,o)||!rt(e[o],t[o]))return!1}return!0}function Ts(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Rs(e,t){var n=Ts(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ts(n)}}function Ns(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ns(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ds(){for(var e=window,t=Sr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Sr(e.document)}return t}function al(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function qc(e){var t=Ds(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ns(n.ownerDocument.documentElement,n)){if(r!==null&&al(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=Rs(n,l);var i=Rs(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Bc=ce&&"documentMode"in document&&11>=document.documentMode,gn=null,ul=null,Zn=null,cl=!1;function Ls(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;cl||gn==null||gn!==Sr(r)||(r=gn,"selectionStart"in r&&al(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Zn&&Jn(Zn,r)||(Zn=r,r=Br(ul,"onSelect"),0<r.length&&(t=new el("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=gn)))}function Ur(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var hn={animationend:Ur("Animation","AnimationEnd"),animationiteration:Ur("Animation","AnimationIteration"),animationstart:Ur("Animation","AnimationStart"),transitionend:Ur("Transition","TransitionEnd")},dl={},Fs={};ce&&(Fs=document.createElement("div").style,"AnimationEvent"in window||(delete hn.animationend.animation,delete hn.animationiteration.animation,delete hn.animationstart.animation),"TransitionEvent"in window||delete hn.transitionend.transition);function Vr(e){if(dl[e])return dl[e];if(!hn[e])return e;var t=hn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Fs)return dl[e]=t[n];return e}var Ms=Vr("animationend"),Os=Vr("animationiteration"),zs=Vr("animationstart"),As=Vr("transitionend"),Is=new Map,Us="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Mt(e,t){Is.set(e,t),I(t,[e])}for(var fl=0;fl<Us.length;fl++){var pl=Us[fl],Hc=pl.toLowerCase(),Wc=pl[0].toUpperCase()+pl.slice(1);Mt(Hc,"on"+Wc)}Mt(Ms,"onAnimationEnd"),Mt(Os,"onAnimationIteration"),Mt(zs,"onAnimationStart"),Mt("dblclick","onDoubleClick"),Mt("focusin","onFocus"),Mt("focusout","onBlur"),Mt(As,"onTransitionEnd"),ue("onMouseEnter",["mouseout","mouseover"]),ue("onMouseLeave",["mouseout","mouseover"]),ue("onPointerEnter",["pointerout","pointerover"]),ue("onPointerLeave",["pointerout","pointerover"]),I("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),I("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),I("onBeforeInput",["compositionend","keypress","textInput","paste"]),I("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),I("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),I("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var er="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qc=new Set("cancel close invalid load scroll toggle".split(" ").concat(er));function Vs(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Hu(r,t,void 0,e),e.currentTarget=null}function qs(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var i=r.length-1;0<=i;i--){var s=r[i],a=s.instance,p=s.currentTarget;if(s=s.listener,a!==l&&o.isPropagationStopped())break e;Vs(o,s,p),l=a}else for(i=0;i<r.length;i++){if(s=r[i],a=s.instance,p=s.currentTarget,s=s.listener,a!==l&&o.isPropagationStopped())break e;Vs(o,s,p),l=a}}}if(Cr)throw e=Wo,Cr=!1,Wo=null,e}function X(e,t){var n=t[Sl];n===void 0&&(n=t[Sl]=new Set);var r=e+"__bubble";n.has(r)||(Bs(t,e,2,!1),n.add(r))}function ml(e,t,n){var r=0;t&&(r|=4),Bs(n,e,r,t)}var qr="_reactListening"+Math.random().toString(36).slice(2);function tr(e){if(!e[qr]){e[qr]=!0,V.forEach(function(n){n!=="selectionchange"&&(Qc.has(n)||ml(n,!1,e),ml(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[qr]||(t[qr]=!0,ml("selectionchange",!1,t))}}function Bs(e,t,n,r){switch(ds(t)){case 1:var o=lc;break;case 4:o=ic;break;default:o=bo}n=o.bind(null,t,n,e),o=void 0,!Ho||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function gl(e,t,n,r,o){var l=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var s=r.stateNode.containerInfo;if(s===o||s.nodeType===8&&s.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var a=i.tag;if((a===3||a===4)&&(a=i.stateNode.containerInfo,a===o||a.nodeType===8&&a.parentNode===o))return;i=i.return}for(;s!==null;){if(i=Xt(s),i===null)return;if(a=i.tag,a===5||a===6){r=l=i;continue e}s=s.parentNode}}r=r.return}$i(function(){var p=l,y=Vo(n),v=[];e:{var g=Is.get(e);if(g!==void 0){var k=el,x=e;switch(e){case"keypress":if(Or(n)===0)break e;case"keydown":case"keyup":k=Sc;break;case"focusin":x="focus",k=rl;break;case"focusout":x="blur",k=rl;break;case"beforeblur":case"afterblur":k=rl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=ms;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=uc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=Cc;break;case Ms:case Os:case zs:k=fc;break;case As:k=Pc;break;case"scroll":k=sc;break;case"wheel":k=Tc;break;case"copy":case"cut":case"paste":k=mc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=hs}var P=(t&4)!==0,ae=!P&&e==="scroll",d=P?g!==null?g+"Capture":null:g;P=[];for(var u=p,f;u!==null;){f=u;var _=f.stateNode;if(f.tag===5&&_!==null&&(f=_,d!==null&&(_=An(u,d),_!=null&&P.push(nr(u,_,f)))),ae)break;u=u.return}0<P.length&&(g=new k(g,x,null,n,y),v.push({event:g,listeners:P}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",g&&n!==Uo&&(x=n.relatedTarget||n.fromElement)&&(Xt(x)||x[_t]))break e;if((k||g)&&(g=y.window===y?y:(g=y.ownerDocument)?g.defaultView||g.parentWindow:window,k?(x=n.relatedTarget||n.toElement,k=p,x=x?Xt(x):null,x!==null&&(ae=Yt(x),x!==ae||x.tag!==5&&x.tag!==6)&&(x=null)):(k=null,x=p),k!==x)){if(P=ms,_="onMouseLeave",d="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(P=hs,_="onPointerLeave",d="onPointerEnter",u="pointer"),ae=k==null?g:_n(k),f=x==null?g:_n(x),g=new P(_,u+"leave",k,n,y),g.target=ae,g.relatedTarget=f,_=null,Xt(y)===p&&(P=new P(d,u+"enter",x,n,y),P.target=f,P.relatedTarget=ae,_=P),ae=_,k&&x)t:{for(P=k,d=x,u=0,f=P;f;f=yn(f))u++;for(f=0,_=d;_;_=yn(_))f++;for(;0<u-f;)P=yn(P),u--;for(;0<f-u;)d=yn(d),f--;for(;u--;){if(P===d||d!==null&&P===d.alternate)break t;P=yn(P),d=yn(d)}P=null}else P=null;k!==null&&Hs(v,g,k,P,!1),x!==null&&ae!==null&&Hs(v,ae,x,P,!0)}}e:{if(g=p?_n(p):window,k=g.nodeName&&g.nodeName.toLowerCase(),k==="select"||k==="input"&&g.type==="file")var j=Oc;else if(ks(g))if(Cs)j=Uc;else{j=Ac;var N=zc}else(k=g.nodeName)&&k.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(j=Ic);if(j&&(j=j(e,p))){Es(v,j,n,y);break e}N&&N(e,g,p),e==="focusout"&&(N=g._wrapperState)&&N.controlled&&g.type==="number"&&Mo(g,"number",g.value)}switch(N=p?_n(p):window,e){case"focusin":(ks(N)||N.contentEditable==="true")&&(gn=N,ul=p,Zn=null);break;case"focusout":Zn=ul=gn=null;break;case"mousedown":cl=!0;break;case"contextmenu":case"mouseup":case"dragend":cl=!1,Ls(v,n,y);break;case"selectionchange":if(Bc)break;case"keydown":case"keyup":Ls(v,n,y)}var D;if(ll)e:{switch(e){case"compositionstart":var F="onCompositionStart";break e;case"compositionend":F="onCompositionEnd";break e;case"compositionupdate":F="onCompositionUpdate";break e}F=void 0}else mn?ws(e,n)&&(F="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(F="onCompositionStart");F&&(ys&&n.locale!=="ko"&&(mn||F!=="onCompositionStart"?F==="onCompositionEnd"&&mn&&(D=fs()):(Ft=y,Zo="value"in Ft?Ft.value:Ft.textContent,mn=!0)),N=Br(p,F),0<N.length&&(F=new gs(F,e,null,n,y),v.push({event:F,listeners:N}),D?F.data=D:(D=Ss(n),D!==null&&(F.data=D)))),(D=Nc?Dc(e,n):Lc(e,n))&&(p=Br(p,"onBeforeInput"),0<p.length&&(y=new gs("onBeforeInput","beforeinput",null,n,y),v.push({event:y,listeners:p}),y.data=D))}qs(v,t)})}function nr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Br(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=An(e,n),l!=null&&r.unshift(nr(e,l,o)),l=An(e,t),l!=null&&r.push(nr(e,l,o))),e=e.return}return r}function yn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Hs(e,t,n,r,o){for(var l=t._reactName,i=[];n!==null&&n!==r;){var s=n,a=s.alternate,p=s.stateNode;if(a!==null&&a===r)break;s.tag===5&&p!==null&&(s=p,o?(a=An(n,l),a!=null&&i.unshift(nr(n,a,s))):o||(a=An(n,l),a!=null&&i.push(nr(n,a,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Gc=/\r\n?/g,$c=/\u0000|\uFFFD/g;function Ws(e){return(typeof e=="string"?e:""+e).replace(Gc,`
`).replace($c,"")}function Hr(e,t,n){if(t=Ws(t),Ws(e)!==t&&n)throw Error(m(425))}function Wr(){}var hl=null,yl=null;function vl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var _l=typeof setTimeout=="function"?setTimeout:void 0,Kc=typeof clearTimeout=="function"?clearTimeout:void 0,Qs=typeof Promise=="function"?Promise:void 0,Yc=typeof queueMicrotask=="function"?queueMicrotask:typeof Qs<"u"?function(e){return Qs.resolve(null).then(e).catch(Xc)}:_l;function Xc(e){setTimeout(function(){throw e})}function wl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),Gn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);Gn(t)}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Gs(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var vn=Math.random().toString(36).slice(2),pt="__reactFiber$"+vn,rr="__reactProps$"+vn,_t="__reactContainer$"+vn,Sl="__reactEvents$"+vn,bc="__reactListeners$"+vn,Jc="__reactHandles$"+vn;function Xt(e){var t=e[pt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[_t]||n[pt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Gs(e);e!==null;){if(n=e[pt])return n;e=Gs(e)}return t}e=n,n=e.parentNode}return null}function or(e){return e=e[pt]||e[_t],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function _n(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(m(33))}function Qr(e){return e[rr]||null}var kl=[],wn=-1;function zt(e){return{current:e}}function b(e){0>wn||(e.current=kl[wn],kl[wn]=null,wn--)}function Y(e,t){wn++,kl[wn]=e.current,e.current=t}var At={},ke=zt(At),De=zt(!1),bt=At;function Sn(e,t){var n=e.type.contextTypes;if(!n)return At;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in n)o[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Le(e){return e=e.childContextTypes,e!=null}function Gr(){b(De),b(ke)}function $s(e,t,n){if(ke.current!==At)throw Error(m(168));Y(ke,t),Y(De,n)}function Ks(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(m(108,K(e)||"Unknown",o));return C({},n,r)}function $r(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||At,bt=ke.current,Y(ke,e),Y(De,De.current),!0}function Ys(e,t,n){var r=e.stateNode;if(!r)throw Error(m(169));n?(e=Ks(e,t,bt),r.__reactInternalMemoizedMergedChildContext=e,b(De),b(ke),Y(ke,e)):b(De),Y(De,n)}var wt=null,Kr=!1,El=!1;function Xs(e){wt===null?wt=[e]:wt.push(e)}function Zc(e){Kr=!0,Xs(e)}function It(){if(!El&&wt!==null){El=!0;var e=0,t=G;try{var n=wt;for(G=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}wt=null,Kr=!1}catch(o){throw wt!==null&&(wt=wt.slice(e+1)),Ji(Qo,It),o}finally{G=t,El=!1}}return null}var kn=[],En=0,Yr=null,Xr=0,Ge=[],$e=0,Jt=null,St=1,kt="";function Zt(e,t){kn[En++]=Xr,kn[En++]=Yr,Yr=e,Xr=t}function bs(e,t,n){Ge[$e++]=St,Ge[$e++]=kt,Ge[$e++]=Jt,Jt=e;var r=St;e=kt;var o=32-nt(r)-1;r&=~(1<<o),n+=1;var l=32-nt(t)+o;if(30<l){var i=o-o%5;l=(r&(1<<i)-1).toString(32),r>>=i,o-=i,St=1<<32-nt(t)+o|n<<o|r,kt=l+e}else St=1<<l|n<<o|r,kt=e}function Cl(e){e.return!==null&&(Zt(e,1),bs(e,1,0))}function xl(e){for(;e===Yr;)Yr=kn[--En],kn[En]=null,Xr=kn[--En],kn[En]=null;for(;e===Jt;)Jt=Ge[--$e],Ge[$e]=null,kt=Ge[--$e],Ge[$e]=null,St=Ge[--$e],Ge[$e]=null}var Ve=null,qe=null,te=!1,ot=null;function Js(e,t){var n=be(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Zs(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ve=e,qe=Ot(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ve=e,qe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Jt!==null?{id:St,overflow:kt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=be(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ve=e,qe=null,!0):!1;default:return!1}}function Pl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function jl(e){if(te){var t=qe;if(t){var n=t;if(!Zs(e,t)){if(Pl(e))throw Error(m(418));t=Ot(n.nextSibling);var r=Ve;t&&Zs(e,t)?Js(r,n):(e.flags=e.flags&-4097|2,te=!1,Ve=e)}}else{if(Pl(e))throw Error(m(418));e.flags=e.flags&-4097|2,te=!1,Ve=e}}}function ea(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ve=e}function br(e){if(e!==Ve)return!1;if(!te)return ea(e),te=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!vl(e.type,e.memoizedProps)),t&&(t=qe)){if(Pl(e))throw ta(),Error(m(418));for(;t;)Js(e,t),t=Ot(t.nextSibling)}if(ea(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(m(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){qe=Ot(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}qe=null}}else qe=Ve?Ot(e.stateNode.nextSibling):null;return!0}function ta(){for(var e=qe;e;)e=Ot(e.nextSibling)}function Cn(){qe=Ve=null,te=!1}function Tl(e){ot===null?ot=[e]:ot.push(e)}var ed=Se.ReactCurrentBatchConfig;function lr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(m(309));var r=n.stateNode}if(!r)throw Error(m(147,e));var o=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(i){var s=o.refs;i===null?delete s[l]:s[l]=i},t._stringRef=l,t)}if(typeof e!="string")throw Error(m(284));if(!n._owner)throw Error(m(290,e))}return e}function Jr(e,t){throw e=Object.prototype.toString.call(t),Error(m(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function na(e){var t=e._init;return t(e._payload)}function ra(e){function t(d,u){if(e){var f=d.deletions;f===null?(d.deletions=[u],d.flags|=16):f.push(u)}}function n(d,u){if(!e)return null;for(;u!==null;)t(d,u),u=u.sibling;return null}function r(d,u){for(d=new Map;u!==null;)u.key!==null?d.set(u.key,u):d.set(u.index,u),u=u.sibling;return d}function o(d,u){return d=Gt(d,u),d.index=0,d.sibling=null,d}function l(d,u,f){return d.index=f,e?(f=d.alternate,f!==null?(f=f.index,f<u?(d.flags|=2,u):f):(d.flags|=2,u)):(d.flags|=1048576,u)}function i(d){return e&&d.alternate===null&&(d.flags|=2),d}function s(d,u,f,_){return u===null||u.tag!==6?(u=_i(f,d.mode,_),u.return=d,u):(u=o(u,f),u.return=d,u)}function a(d,u,f,_){var j=f.type;return j===Re?y(d,u,f.props.children,_,f.key):u!==null&&(u.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Ne&&na(j)===u.type)?(_=o(u,f.props),_.ref=lr(d,u,f),_.return=d,_):(_=Eo(f.type,f.key,f.props,null,d.mode,_),_.ref=lr(d,u,f),_.return=d,_)}function p(d,u,f,_){return u===null||u.tag!==4||u.stateNode.containerInfo!==f.containerInfo||u.stateNode.implementation!==f.implementation?(u=wi(f,d.mode,_),u.return=d,u):(u=o(u,f.children||[]),u.return=d,u)}function y(d,u,f,_,j){return u===null||u.tag!==7?(u=an(f,d.mode,_,j),u.return=d,u):(u=o(u,f),u.return=d,u)}function v(d,u,f){if(typeof u=="string"&&u!==""||typeof u=="number")return u=_i(""+u,d.mode,f),u.return=d,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case et:return f=Eo(u.type,u.key,u.props,null,d.mode,f),f.ref=lr(d,null,u),f.return=d,f;case Pe:return u=wi(u,d.mode,f),u.return=d,u;case Ne:var _=u._init;return v(d,_(u._payload),f)}if(Mn(u)||L(u))return u=an(u,d.mode,f,null),u.return=d,u;Jr(d,u)}return null}function g(d,u,f,_){var j=u!==null?u.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return j!==null?null:s(d,u,""+f,_);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case et:return f.key===j?a(d,u,f,_):null;case Pe:return f.key===j?p(d,u,f,_):null;case Ne:return j=f._init,g(d,u,j(f._payload),_)}if(Mn(f)||L(f))return j!==null?null:y(d,u,f,_,null);Jr(d,f)}return null}function k(d,u,f,_,j){if(typeof _=="string"&&_!==""||typeof _=="number")return d=d.get(f)||null,s(u,d,""+_,j);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case et:return d=d.get(_.key===null?f:_.key)||null,a(u,d,_,j);case Pe:return d=d.get(_.key===null?f:_.key)||null,p(u,d,_,j);case Ne:var N=_._init;return k(d,u,f,N(_._payload),j)}if(Mn(_)||L(_))return d=d.get(f)||null,y(u,d,_,j,null);Jr(u,_)}return null}function x(d,u,f,_){for(var j=null,N=null,D=u,F=u=0,ye=null;D!==null&&F<f.length;F++){D.index>F?(ye=D,D=null):ye=D.sibling;var H=g(d,D,f[F],_);if(H===null){D===null&&(D=ye);break}e&&D&&H.alternate===null&&t(d,D),u=l(H,u,F),N===null?j=H:N.sibling=H,N=H,D=ye}if(F===f.length)return n(d,D),te&&Zt(d,F),j;if(D===null){for(;F<f.length;F++)D=v(d,f[F],_),D!==null&&(u=l(D,u,F),N===null?j=D:N.sibling=D,N=D);return te&&Zt(d,F),j}for(D=r(d,D);F<f.length;F++)ye=k(D,d,F,f[F],_),ye!==null&&(e&&ye.alternate!==null&&D.delete(ye.key===null?F:ye.key),u=l(ye,u,F),N===null?j=ye:N.sibling=ye,N=ye);return e&&D.forEach(function($t){return t(d,$t)}),te&&Zt(d,F),j}function P(d,u,f,_){var j=L(f);if(typeof j!="function")throw Error(m(150));if(f=j.call(f),f==null)throw Error(m(151));for(var N=j=null,D=u,F=u=0,ye=null,H=f.next();D!==null&&!H.done;F++,H=f.next()){D.index>F?(ye=D,D=null):ye=D.sibling;var $t=g(d,D,H.value,_);if($t===null){D===null&&(D=ye);break}e&&D&&$t.alternate===null&&t(d,D),u=l($t,u,F),N===null?j=$t:N.sibling=$t,N=$t,D=ye}if(H.done)return n(d,D),te&&Zt(d,F),j;if(D===null){for(;!H.done;F++,H=f.next())H=v(d,H.value,_),H!==null&&(u=l(H,u,F),N===null?j=H:N.sibling=H,N=H);return te&&Zt(d,F),j}for(D=r(d,D);!H.done;F++,H=f.next())H=k(D,d,F,H.value,_),H!==null&&(e&&H.alternate!==null&&D.delete(H.key===null?F:H.key),u=l(H,u,F),N===null?j=H:N.sibling=H,N=H);return e&&D.forEach(function(Fd){return t(d,Fd)}),te&&Zt(d,F),j}function ae(d,u,f,_){if(typeof f=="object"&&f!==null&&f.type===Re&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case et:e:{for(var j=f.key,N=u;N!==null;){if(N.key===j){if(j=f.type,j===Re){if(N.tag===7){n(d,N.sibling),u=o(N,f.props.children),u.return=d,d=u;break e}}else if(N.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Ne&&na(j)===N.type){n(d,N.sibling),u=o(N,f.props),u.ref=lr(d,N,f),u.return=d,d=u;break e}n(d,N);break}else t(d,N);N=N.sibling}f.type===Re?(u=an(f.props.children,d.mode,_,f.key),u.return=d,d=u):(_=Eo(f.type,f.key,f.props,null,d.mode,_),_.ref=lr(d,u,f),_.return=d,d=_)}return i(d);case Pe:e:{for(N=f.key;u!==null;){if(u.key===N)if(u.tag===4&&u.stateNode.containerInfo===f.containerInfo&&u.stateNode.implementation===f.implementation){n(d,u.sibling),u=o(u,f.children||[]),u.return=d,d=u;break e}else{n(d,u);break}else t(d,u);u=u.sibling}u=wi(f,d.mode,_),u.return=d,d=u}return i(d);case Ne:return N=f._init,ae(d,u,N(f._payload),_)}if(Mn(f))return x(d,u,f,_);if(L(f))return P(d,u,f,_);Jr(d,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,u!==null&&u.tag===6?(n(d,u.sibling),u=o(u,f),u.return=d,d=u):(n(d,u),u=_i(f,d.mode,_),u.return=d,d=u),i(d)):n(d,u)}return ae}var xn=ra(!0),oa=ra(!1),Zr=zt(null),eo=null,Pn=null,Rl=null;function Nl(){Rl=Pn=eo=null}function Dl(e){var t=Zr.current;b(Zr),e._currentValue=t}function Ll(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function jn(e,t){eo=e,Rl=Pn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Fe=!0),e.firstContext=null)}function Ke(e){var t=e._currentValue;if(Rl!==e)if(e={context:e,memoizedValue:t,next:null},Pn===null){if(eo===null)throw Error(m(308));Pn=e,eo.dependencies={lanes:0,firstContext:e}}else Pn=Pn.next=e;return t}var en=null;function Fl(e){en===null?en=[e]:en.push(e)}function la(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Fl(t)):(n.next=o.next,o.next=n),t.interleaved=n,Et(e,r)}function Et(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Ut=!1;function Ml(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ia(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ct(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Vt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(U&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Et(e,n)}return o=r.interleaved,o===null?(t.next=t,Fl(r)):(t.next=o.next,o.next=t),r.interleaved=t,Et(e,n)}function to(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ko(e,n)}}function sa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?o=l=i:l=l.next=i,n=n.next}while(n!==null);l===null?o=l=t:l=l.next=t}else o=l=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function no(e,t,n,r){var o=e.updateQueue;Ut=!1;var l=o.firstBaseUpdate,i=o.lastBaseUpdate,s=o.shared.pending;if(s!==null){o.shared.pending=null;var a=s,p=a.next;a.next=null,i===null?l=p:i.next=p,i=a;var y=e.alternate;y!==null&&(y=y.updateQueue,s=y.lastBaseUpdate,s!==i&&(s===null?y.firstBaseUpdate=p:s.next=p,y.lastBaseUpdate=a))}if(l!==null){var v=o.baseState;i=0,y=p=a=null,s=l;do{var g=s.lane,k=s.eventTime;if((r&g)===g){y!==null&&(y=y.next={eventTime:k,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var x=e,P=s;switch(g=t,k=n,P.tag){case 1:if(x=P.payload,typeof x=="function"){v=x.call(k,v,g);break e}v=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=P.payload,g=typeof x=="function"?x.call(k,v,g):x,g==null)break e;v=C({},v,g);break e;case 2:Ut=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,g=o.effects,g===null?o.effects=[s]:g.push(s))}else k={eventTime:k,lane:g,tag:s.tag,payload:s.payload,callback:s.callback,next:null},y===null?(p=y=k,a=v):y=y.next=k,i|=g;if(s=s.next,s===null){if(s=o.shared.pending,s===null)break;g=s,s=g.next,g.next=null,o.lastBaseUpdate=g,o.shared.pending=null}}while(!0);if(y===null&&(a=v),o.baseState=a,o.firstBaseUpdate=p,o.lastBaseUpdate=y,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else l===null&&(o.shared.lanes=0);rn|=i,e.lanes=i,e.memoizedState=v}}function aa(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(m(191,o));o.call(r)}}}var ir={},mt=zt(ir),sr=zt(ir),ar=zt(ir);function tn(e){if(e===ir)throw Error(m(174));return e}function Ol(e,t){switch(Y(ar,t),Y(sr,e),Y(mt,ir),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:zo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=zo(t,e)}b(mt),Y(mt,t)}function Tn(){b(mt),b(sr),b(ar)}function ua(e){tn(ar.current);var t=tn(mt.current),n=zo(t,e.type);t!==n&&(Y(sr,e),Y(mt,n))}function zl(e){sr.current===e&&(b(mt),b(sr))}var re=zt(0);function ro(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Al=[];function Il(){for(var e=0;e<Al.length;e++)Al[e]._workInProgressVersionPrimary=null;Al.length=0}var oo=Se.ReactCurrentDispatcher,Ul=Se.ReactCurrentBatchConfig,nn=0,oe=null,fe=null,ge=null,lo=!1,ur=!1,cr=0,td=0;function Ee(){throw Error(m(321))}function Vl(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!rt(e[n],t[n]))return!1;return!0}function ql(e,t,n,r,o,l){if(nn=l,oe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,oo.current=e===null||e.memoizedState===null?ld:id,e=n(r,o),ur){l=0;do{if(ur=!1,cr=0,25<=l)throw Error(m(301));l+=1,ge=fe=null,t.updateQueue=null,oo.current=sd,e=n(r,o)}while(ur)}if(oo.current=ao,t=fe!==null&&fe.next!==null,nn=0,ge=fe=oe=null,lo=!1,t)throw Error(m(300));return e}function Bl(){var e=cr!==0;return cr=0,e}function gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ge===null?oe.memoizedState=ge=e:ge=ge.next=e,ge}function Ye(){if(fe===null){var e=oe.alternate;e=e!==null?e.memoizedState:null}else e=fe.next;var t=ge===null?oe.memoizedState:ge.next;if(t!==null)ge=t,fe=e;else{if(e===null)throw Error(m(310));fe=e,e={memoizedState:fe.memoizedState,baseState:fe.baseState,baseQueue:fe.baseQueue,queue:fe.queue,next:null},ge===null?oe.memoizedState=ge=e:ge=ge.next=e}return ge}function dr(e,t){return typeof t=="function"?t(e):t}function Hl(e){var t=Ye(),n=t.queue;if(n===null)throw Error(m(311));n.lastRenderedReducer=e;var r=fe,o=r.baseQueue,l=n.pending;if(l!==null){if(o!==null){var i=o.next;o.next=l.next,l.next=i}r.baseQueue=o=l,n.pending=null}if(o!==null){l=o.next,r=r.baseState;var s=i=null,a=null,p=l;do{var y=p.lane;if((nn&y)===y)a!==null&&(a=a.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),r=p.hasEagerState?p.eagerState:e(r,p.action);else{var v={lane:y,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};a===null?(s=a=v,i=r):a=a.next=v,oe.lanes|=y,rn|=y}p=p.next}while(p!==null&&p!==l);a===null?i=r:a.next=s,rt(r,t.memoizedState)||(Fe=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do l=o.lane,oe.lanes|=l,rn|=l,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Wl(e){var t=Ye(),n=t.queue;if(n===null)throw Error(m(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,l=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do l=e(l,i.action),i=i.next;while(i!==o);rt(l,t.memoizedState)||(Fe=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function ca(){}function da(e,t){var n=oe,r=Ye(),o=t(),l=!rt(r.memoizedState,o);if(l&&(r.memoizedState=o,Fe=!0),r=r.queue,Ql(ma.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||ge!==null&&ge.memoizedState.tag&1){if(n.flags|=2048,fr(9,pa.bind(null,n,r,o,t),void 0,null),he===null)throw Error(m(349));(nn&30)!==0||fa(n,t,o)}return o}function fa(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=oe.updateQueue,t===null?(t={lastEffect:null,stores:null},oe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function pa(e,t,n,r){t.value=n,t.getSnapshot=r,ga(t)&&ha(e)}function ma(e,t,n){return n(function(){ga(t)&&ha(e)})}function ga(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!rt(e,n)}catch{return!0}}function ha(e){var t=Et(e,1);t!==null&&at(t,e,1,-1)}function ya(e){var t=gt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:e},t.queue=e,e=e.dispatch=od.bind(null,oe,e),[t.memoizedState,e]}function fr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=oe.updateQueue,t===null?(t={lastEffect:null,stores:null},oe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function va(){return Ye().memoizedState}function io(e,t,n,r){var o=gt();oe.flags|=e,o.memoizedState=fr(1|t,n,void 0,r===void 0?null:r)}function so(e,t,n,r){var o=Ye();r=r===void 0?null:r;var l=void 0;if(fe!==null){var i=fe.memoizedState;if(l=i.destroy,r!==null&&Vl(r,i.deps)){o.memoizedState=fr(t,n,l,r);return}}oe.flags|=e,o.memoizedState=fr(1|t,n,l,r)}function _a(e,t){return io(8390656,8,e,t)}function Ql(e,t){return so(2048,8,e,t)}function wa(e,t){return so(4,2,e,t)}function Sa(e,t){return so(4,4,e,t)}function ka(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ea(e,t,n){return n=n!=null?n.concat([e]):null,so(4,4,ka.bind(null,t,e),n)}function Gl(){}function Ca(e,t){var n=Ye();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Vl(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function xa(e,t){var n=Ye();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Vl(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Pa(e,t,n){return(nn&21)===0?(e.baseState&&(e.baseState=!1,Fe=!0),e.memoizedState=n):(rt(n,t)||(n=ns(),oe.lanes|=n,rn|=n,e.baseState=!0),t)}function nd(e,t){var n=G;G=n!==0&&4>n?n:4,e(!0);var r=Ul.transition;Ul.transition={};try{e(!1),t()}finally{G=n,Ul.transition=r}}function ja(){return Ye().memoizedState}function rd(e,t,n){var r=Wt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ta(e))Ra(t,n);else if(n=la(e,t,n,r),n!==null){var o=Te();at(n,e,r,o),Na(n,t,r)}}function od(e,t,n){var r=Wt(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ta(e))Ra(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var i=t.lastRenderedState,s=l(i,n);if(o.hasEagerState=!0,o.eagerState=s,rt(s,i)){var a=t.interleaved;a===null?(o.next=o,Fl(t)):(o.next=a.next,a.next=o),t.interleaved=o;return}}catch{}finally{}n=la(e,t,o,r),n!==null&&(o=Te(),at(n,e,r,o),Na(n,t,r))}}function Ta(e){var t=e.alternate;return e===oe||t!==null&&t===oe}function Ra(e,t){ur=lo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Na(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ko(e,n)}}var ao={readContext:Ke,useCallback:Ee,useContext:Ee,useEffect:Ee,useImperativeHandle:Ee,useInsertionEffect:Ee,useLayoutEffect:Ee,useMemo:Ee,useReducer:Ee,useRef:Ee,useState:Ee,useDebugValue:Ee,useDeferredValue:Ee,useTransition:Ee,useMutableSource:Ee,useSyncExternalStore:Ee,useId:Ee,unstable_isNewReconciler:!1},ld={readContext:Ke,useCallback:function(e,t){return gt().memoizedState=[e,t===void 0?null:t],e},useContext:Ke,useEffect:_a,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,io(4194308,4,ka.bind(null,t,e),n)},useLayoutEffect:function(e,t){return io(4194308,4,e,t)},useInsertionEffect:function(e,t){return io(4,2,e,t)},useMemo:function(e,t){var n=gt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=gt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=rd.bind(null,oe,e),[r.memoizedState,e]},useRef:function(e){var t=gt();return e={current:e},t.memoizedState=e},useState:ya,useDebugValue:Gl,useDeferredValue:function(e){return gt().memoizedState=e},useTransition:function(){var e=ya(!1),t=e[0];return e=nd.bind(null,e[1]),gt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=oe,o=gt();if(te){if(n===void 0)throw Error(m(407));n=n()}else{if(n=t(),he===null)throw Error(m(349));(nn&30)!==0||fa(r,t,n)}o.memoizedState=n;var l={value:n,getSnapshot:t};return o.queue=l,_a(ma.bind(null,r,l,e),[e]),r.flags|=2048,fr(9,pa.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=gt(),t=he.identifierPrefix;if(te){var n=kt,r=St;n=(r&~(1<<32-nt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=cr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=td++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},id={readContext:Ke,useCallback:Ca,useContext:Ke,useEffect:Ql,useImperativeHandle:Ea,useInsertionEffect:wa,useLayoutEffect:Sa,useMemo:xa,useReducer:Hl,useRef:va,useState:function(){return Hl(dr)},useDebugValue:Gl,useDeferredValue:function(e){var t=Ye();return Pa(t,fe.memoizedState,e)},useTransition:function(){var e=Hl(dr)[0],t=Ye().memoizedState;return[e,t]},useMutableSource:ca,useSyncExternalStore:da,useId:ja,unstable_isNewReconciler:!1},sd={readContext:Ke,useCallback:Ca,useContext:Ke,useEffect:Ql,useImperativeHandle:Ea,useInsertionEffect:wa,useLayoutEffect:Sa,useMemo:xa,useReducer:Wl,useRef:va,useState:function(){return Wl(dr)},useDebugValue:Gl,useDeferredValue:function(e){var t=Ye();return fe===null?t.memoizedState=e:Pa(t,fe.memoizedState,e)},useTransition:function(){var e=Wl(dr)[0],t=Ye().memoizedState;return[e,t]},useMutableSource:ca,useSyncExternalStore:da,useId:ja,unstable_isNewReconciler:!1};function lt(e,t){if(e&&e.defaultProps){t=C({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function $l(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var uo={isMounted:function(e){return(e=e._reactInternals)?Yt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Te(),o=Wt(e),l=Ct(r,o);l.payload=t,n!=null&&(l.callback=n),t=Vt(e,l,o),t!==null&&(at(t,e,o,r),to(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Te(),o=Wt(e),l=Ct(r,o);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Vt(e,l,o),t!==null&&(at(t,e,o,r),to(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Te(),r=Wt(e),o=Ct(n,r);o.tag=2,t!=null&&(o.callback=t),t=Vt(e,o,r),t!==null&&(at(t,e,r,n),to(t,e,r))}};function Da(e,t,n,r,o,l,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,i):t.prototype&&t.prototype.isPureReactComponent?!Jn(n,r)||!Jn(o,l):!0}function La(e,t,n){var r=!1,o=At,l=t.contextType;return typeof l=="object"&&l!==null?l=Ke(l):(o=Le(t)?bt:ke.current,r=t.contextTypes,l=(r=r!=null)?Sn(e,o):At),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=uo,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),t}function Fa(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&uo.enqueueReplaceState(t,t.state,null)}function Kl(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Ml(e);var l=t.contextType;typeof l=="object"&&l!==null?o.context=Ke(l):(l=Le(t)?bt:ke.current,o.context=Sn(e,l)),o.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&($l(e,t,l,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&uo.enqueueReplaceState(o,o.state,null),no(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Rn(e,t){try{var n="",r=t;do n+=q(r),r=r.return;while(r);var o=n}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:o,digest:null}}function Yl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Xl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var ad=typeof WeakMap=="function"?WeakMap:Map;function Ma(e,t,n){n=Ct(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){yo||(yo=!0,di=r),Xl(e,t)},n}function Oa(e,t,n){n=Ct(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Xl(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){Xl(e,t),typeof r!="function"&&(Bt===null?Bt=new Set([this]):Bt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function za(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ad;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=kd.bind(null,e,t,n),t.then(e,e))}function Aa(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ia(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ct(-1,1),t.tag=2,Vt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var ud=Se.ReactCurrentOwner,Fe=!1;function je(e,t,n,r){t.child=e===null?oa(t,null,n,r):xn(t,e.child,n,r)}function Ua(e,t,n,r,o){n=n.render;var l=t.ref;return jn(t,o),r=ql(e,t,n,r,l,o),n=Bl(),e!==null&&!Fe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,xt(e,t,o)):(te&&n&&Cl(t),t.flags|=1,je(e,t,r,o),t.child)}function Va(e,t,n,r,o){if(e===null){var l=n.type;return typeof l=="function"&&!vi(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,qa(e,t,l,r,o)):(e=Eo(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&o)===0){var i=l.memoizedProps;if(n=n.compare,n=n!==null?n:Jn,n(i,r)&&e.ref===t.ref)return xt(e,t,o)}return t.flags|=1,e=Gt(l,r),e.ref=t.ref,e.return=t,t.child=e}function qa(e,t,n,r,o){if(e!==null){var l=e.memoizedProps;if(Jn(l,r)&&e.ref===t.ref)if(Fe=!1,t.pendingProps=r=l,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Fe=!0);else return t.lanes=e.lanes,xt(e,t,o)}return bl(e,t,n,r,o)}function Ba(e,t,n){var r=t.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Y(Dn,Be),Be|=n;else{if((n&1073741824)===0)return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Y(Dn,Be),Be|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,Y(Dn,Be),Be|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,Y(Dn,Be),Be|=r;return je(e,t,o,n),t.child}function Ha(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function bl(e,t,n,r,o){var l=Le(n)?bt:ke.current;return l=Sn(t,l),jn(t,o),n=ql(e,t,n,r,l,o),r=Bl(),e!==null&&!Fe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,xt(e,t,o)):(te&&r&&Cl(t),t.flags|=1,je(e,t,n,o),t.child)}function Wa(e,t,n,r,o){if(Le(n)){var l=!0;$r(t)}else l=!1;if(jn(t,o),t.stateNode===null)fo(e,t),La(t,n,r),Kl(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,s=t.memoizedProps;i.props=s;var a=i.context,p=n.contextType;typeof p=="object"&&p!==null?p=Ke(p):(p=Le(n)?bt:ke.current,p=Sn(t,p));var y=n.getDerivedStateFromProps,v=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function";v||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==r||a!==p)&&Fa(t,i,r,p),Ut=!1;var g=t.memoizedState;i.state=g,no(t,r,i,o),a=t.memoizedState,s!==r||g!==a||De.current||Ut?(typeof y=="function"&&($l(t,n,y,r),a=t.memoizedState),(s=Ut||Da(t,n,s,r,g,a,p))?(v||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),i.props=r,i.state=a,i.context=p,r=s):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,ia(e,t),s=t.memoizedProps,p=t.type===t.elementType?s:lt(t.type,s),i.props=p,v=t.pendingProps,g=i.context,a=n.contextType,typeof a=="object"&&a!==null?a=Ke(a):(a=Le(n)?bt:ke.current,a=Sn(t,a));var k=n.getDerivedStateFromProps;(y=typeof k=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==v||g!==a)&&Fa(t,i,r,a),Ut=!1,g=t.memoizedState,i.state=g,no(t,r,i,o);var x=t.memoizedState;s!==v||g!==x||De.current||Ut?(typeof k=="function"&&($l(t,n,k,r),x=t.memoizedState),(p=Ut||Da(t,n,p,r,g,x,a)||!1)?(y||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,x,a),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,x,a)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),i.props=r,i.state=x,i.context=a,r=p):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return Jl(e,t,n,r,l,o)}function Jl(e,t,n,r,o,l){Ha(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&Ys(t,n,!1),xt(e,t,l);r=t.stateNode,ud.current=t;var s=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=xn(t,e.child,null,l),t.child=xn(t,null,s,l)):je(e,t,s,l),t.memoizedState=r.state,o&&Ys(t,n,!0),t.child}function Qa(e){var t=e.stateNode;t.pendingContext?$s(e,t.pendingContext,t.pendingContext!==t.context):t.context&&$s(e,t.context,!1),Ol(e,t.containerInfo)}function Ga(e,t,n,r,o){return Cn(),Tl(o),t.flags|=256,je(e,t,n,r),t.child}var Zl={dehydrated:null,treeContext:null,retryLane:0};function ei(e){return{baseLanes:e,cachePool:null,transitions:null}}function $a(e,t,n){var r=t.pendingProps,o=re.current,l=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(o&2)!==0),s?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Y(re,o&1),e===null)return jl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,l?(r=t.mode,l=t.child,i={mode:"hidden",children:i},(r&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=i):l=Co(i,r,0,null),e=an(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=ei(n),t.memoizedState=Zl,e):ti(t,i));if(o=e.memoizedState,o!==null&&(s=o.dehydrated,s!==null))return cd(e,t,i,r,s,o,n);if(l){l=r.fallback,i=t.mode,o=e.child,s=o.sibling;var a={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=Gt(o,a),r.subtreeFlags=o.subtreeFlags&14680064),s!==null?l=Gt(s,l):(l=an(l,i,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,i=e.child.memoizedState,i=i===null?ei(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},l.memoizedState=i,l.childLanes=e.childLanes&~n,t.memoizedState=Zl,r}return l=e.child,e=l.sibling,r=Gt(l,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ti(e,t){return t=Co({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function co(e,t,n,r){return r!==null&&Tl(r),xn(t,e.child,null,n),e=ti(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function cd(e,t,n,r,o,l,i){if(n)return t.flags&256?(t.flags&=-257,r=Yl(Error(m(422))),co(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,o=t.mode,r=Co({mode:"visible",children:r.children},o,0,null),l=an(l,o,i,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,(t.mode&1)!==0&&xn(t,e.child,null,i),t.child.memoizedState=ei(i),t.memoizedState=Zl,l);if((t.mode&1)===0)return co(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var s=r.dgst;return r=s,l=Error(m(419)),r=Yl(l,r,void 0),co(e,t,i,r)}if(s=(i&e.childLanes)!==0,Fe||s){if(r=he,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|i))!==0?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,Et(e,o),at(r,e,o,-1))}return yi(),r=Yl(Error(m(421))),co(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Ed.bind(null,e),o._reactRetry=t,null):(e=l.treeContext,qe=Ot(o.nextSibling),Ve=t,te=!0,ot=null,e!==null&&(Ge[$e++]=St,Ge[$e++]=kt,Ge[$e++]=Jt,St=e.id,kt=e.overflow,Jt=t),t=ti(t,r.children),t.flags|=4096,t)}function Ka(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ll(e.return,t,n)}function ni(e,t,n,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=o)}function Ya(e,t,n){var r=t.pendingProps,o=r.revealOrder,l=r.tail;if(je(e,t,r.children,n),r=re.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ka(e,n,t);else if(e.tag===19)Ka(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Y(re,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&ro(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),ni(t,!1,o,n,l);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&ro(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}ni(t,!0,n,null,l);break;case"together":ni(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function fo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function xt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),rn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(m(153));if(t.child!==null){for(e=t.child,n=Gt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Gt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function dd(e,t,n){switch(t.tag){case 3:Qa(t),Cn();break;case 5:ua(t);break;case 1:Le(t.type)&&$r(t);break;case 4:Ol(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;Y(Zr,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Y(re,re.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?$a(e,t,n):(Y(re,re.current&1),e=xt(e,t,n),e!==null?e.sibling:null);Y(re,re.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Ya(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Y(re,re.current),r)break;return null;case 22:case 23:return t.lanes=0,Ba(e,t,n)}return xt(e,t,n)}var Xa,ri,ba,Ja;Xa=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},ri=function(){},ba=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,tn(mt.current);var l=null;switch(n){case"input":o=Lo(e,o),r=Lo(e,r),l=[];break;case"select":o=C({},o,{value:void 0}),r=C({},r,{value:void 0}),l=[];break;case"textarea":o=Oo(e,o),r=Oo(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Wr)}Ao(n,r);var i;n=null;for(p in o)if(!r.hasOwnProperty(p)&&o.hasOwnProperty(p)&&o[p]!=null)if(p==="style"){var s=o[p];for(i in s)s.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(M.hasOwnProperty(p)?l||(l=[]):(l=l||[]).push(p,null));for(p in r){var a=r[p];if(s=o?.[p],r.hasOwnProperty(p)&&a!==s&&(a!=null||s!=null))if(p==="style")if(s){for(i in s)!s.hasOwnProperty(i)||a&&a.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in a)a.hasOwnProperty(i)&&s[i]!==a[i]&&(n||(n={}),n[i]=a[i])}else n||(l||(l=[]),l.push(p,n)),n=a;else p==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,s=s?s.__html:void 0,a!=null&&s!==a&&(l=l||[]).push(p,a)):p==="children"?typeof a!="string"&&typeof a!="number"||(l=l||[]).push(p,""+a):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(M.hasOwnProperty(p)?(a!=null&&p==="onScroll"&&X("scroll",e),l||s===a||(l=[])):(l=l||[]).push(p,a))}n&&(l=l||[]).push("style",n);var p=l;(t.updateQueue=p)&&(t.flags|=4)}},Ja=function(e,t,n,r){n!==r&&(t.flags|=4)};function pr(e,t){if(!te)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ce(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function fd(e,t,n){var r=t.pendingProps;switch(xl(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ce(t),null;case 1:return Le(t.type)&&Gr(),Ce(t),null;case 3:return r=t.stateNode,Tn(),b(De),b(ke),Il(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(br(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ot!==null&&(mi(ot),ot=null))),ri(e,t),Ce(t),null;case 5:zl(t);var o=tn(ar.current);if(n=t.type,e!==null&&t.stateNode!=null)ba(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(m(166));return Ce(t),null}if(e=tn(mt.current),br(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[pt]=t,r[rr]=l,e=(t.mode&1)!==0,n){case"dialog":X("cancel",r),X("close",r);break;case"iframe":case"object":case"embed":X("load",r);break;case"video":case"audio":for(o=0;o<er.length;o++)X(er[o],r);break;case"source":X("error",r);break;case"img":case"image":case"link":X("error",r),X("load",r);break;case"details":X("toggle",r);break;case"input":Li(r,l),X("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},X("invalid",r);break;case"textarea":Oi(r,l),X("invalid",r)}Ao(n,l),o=null;for(var i in l)if(l.hasOwnProperty(i)){var s=l[i];i==="children"?typeof s=="string"?r.textContent!==s&&(l.suppressHydrationWarning!==!0&&Hr(r.textContent,s,e),o=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(l.suppressHydrationWarning!==!0&&Hr(r.textContent,s,e),o=["children",""+s]):M.hasOwnProperty(i)&&s!=null&&i==="onScroll"&&X("scroll",r)}switch(n){case"input":wr(r),Mi(r,l,!0);break;case"textarea":wr(r),Ai(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Wr)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ii(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[pt]=t,e[rr]=r,Xa(e,t,!1,!1),t.stateNode=e;e:{switch(i=Io(n,r),n){case"dialog":X("cancel",e),X("close",e),o=r;break;case"iframe":case"object":case"embed":X("load",e),o=r;break;case"video":case"audio":for(o=0;o<er.length;o++)X(er[o],e);o=r;break;case"source":X("error",e),o=r;break;case"img":case"image":case"link":X("error",e),X("load",e),o=r;break;case"details":X("toggle",e),o=r;break;case"input":Li(e,r),o=Lo(e,r),X("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=C({},r,{value:void 0}),X("invalid",e);break;case"textarea":Oi(e,r),o=Oo(e,r),X("invalid",e);break;default:o=r}Ao(n,o),s=o;for(l in s)if(s.hasOwnProperty(l)){var a=s[l];l==="style"?qi(e,a):l==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&Ui(e,a)):l==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&On(e,a):typeof a=="number"&&On(e,""+a):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(M.hasOwnProperty(l)?a!=null&&l==="onScroll"&&X("scroll",e):a!=null&&Ze(e,l,a,i))}switch(n){case"input":wr(e),Mi(e,r,!1);break;case"textarea":wr(e),Ai(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Q(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?un(e,!!r.multiple,l,!1):r.defaultValue!=null&&un(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Wr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ce(t),null;case 6:if(e&&t.stateNode!=null)Ja(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(m(166));if(n=tn(ar.current),tn(mt.current),br(t)){if(r=t.stateNode,n=t.memoizedProps,r[pt]=t,(l=r.nodeValue!==n)&&(e=Ve,e!==null))switch(e.tag){case 3:Hr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Hr(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[pt]=t,t.stateNode=r}return Ce(t),null;case 13:if(b(re),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(te&&qe!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ta(),Cn(),t.flags|=98560,l=!1;else if(l=br(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(m(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(m(317));l[pt]=t}else Cn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ce(t),l=!1}else ot!==null&&(mi(ot),ot=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(re.current&1)!==0?pe===0&&(pe=3):yi())),t.updateQueue!==null&&(t.flags|=4),Ce(t),null);case 4:return Tn(),ri(e,t),e===null&&tr(t.stateNode.containerInfo),Ce(t),null;case 10:return Dl(t.type._context),Ce(t),null;case 17:return Le(t.type)&&Gr(),Ce(t),null;case 19:if(b(re),l=t.memoizedState,l===null)return Ce(t),null;if(r=(t.flags&128)!==0,i=l.rendering,i===null)if(r)pr(l,!1);else{if(pe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=ro(e),i!==null){for(t.flags|=128,pr(l,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,i=l.alternate,i===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,l.type=i.type,e=i.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Y(re,re.current&1|2),t.child}e=e.sibling}l.tail!==null&&se()>Ln&&(t.flags|=128,r=!0,pr(l,!1),t.lanes=4194304)}else{if(!r)if(e=ro(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),pr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!te)return Ce(t),null}else 2*se()-l.renderingStartTime>Ln&&n!==1073741824&&(t.flags|=128,r=!0,pr(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(n=l.last,n!==null?n.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=se(),t.sibling=null,n=re.current,Y(re,r?n&1|2:n&1),t):(Ce(t),null);case 22:case 23:return hi(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Be&1073741824)!==0&&(Ce(t),t.subtreeFlags&6&&(t.flags|=8192)):Ce(t),null;case 24:return null;case 25:return null}throw Error(m(156,t.tag))}function pd(e,t){switch(xl(t),t.tag){case 1:return Le(t.type)&&Gr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Tn(),b(De),b(ke),Il(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return zl(t),null;case 13:if(b(re),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(m(340));Cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return b(re),null;case 4:return Tn(),null;case 10:return Dl(t.type._context),null;case 22:case 23:return hi(),null;case 24:return null;default:return null}}var po=!1,xe=!1,md=typeof WeakSet=="function"?WeakSet:Set,E=null;function Nn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ie(e,t,r)}else n.current=null}function oi(e,t,n){try{n()}catch(r){ie(e,t,r)}}var Za=!1;function gd(e,t){if(hl=Lr,e=Ds(),al(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var i=0,s=-1,a=-1,p=0,y=0,v=e,g=null;t:for(;;){for(var k;v!==n||o!==0&&v.nodeType!==3||(s=i+o),v!==l||r!==0&&v.nodeType!==3||(a=i+r),v.nodeType===3&&(i+=v.nodeValue.length),(k=v.firstChild)!==null;)g=v,v=k;for(;;){if(v===e)break t;if(g===n&&++p===o&&(s=i),g===l&&++y===r&&(a=i),(k=v.nextSibling)!==null)break;v=g,g=v.parentNode}v=k}n=s===-1||a===-1?null:{start:s,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(yl={focusedElem:e,selectionRange:n},Lr=!1,E=t;E!==null;)if(t=E,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,E=e;else for(;E!==null;){t=E;try{var x=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var P=x.memoizedProps,ae=x.memoizedState,d=t.stateNode,u=d.getSnapshotBeforeUpdate(t.elementType===t.type?P:lt(t.type,P),ae);d.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(m(163))}}catch(_){ie(t,t.return,_)}if(e=t.sibling,e!==null){e.return=t.return,E=e;break}E=t.return}return x=Za,Za=!1,x}function mr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&oi(t,n,l)}o=o.next}while(o!==r)}}function mo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function li(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function eu(e){var t=e.alternate;t!==null&&(e.alternate=null,eu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[pt],delete t[rr],delete t[Sl],delete t[bc],delete t[Jc])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function tu(e){return e.tag===5||e.tag===3||e.tag===4}function nu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||tu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ii(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Wr));else if(r!==4&&(e=e.child,e!==null))for(ii(e,t,n),e=e.sibling;e!==null;)ii(e,t,n),e=e.sibling}function si(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(si(e,t,n),e=e.sibling;e!==null;)si(e,t,n),e=e.sibling}var _e=null,it=!1;function qt(e,t,n){for(n=n.child;n!==null;)ru(e,t,n),n=n.sibling}function ru(e,t,n){if(ft&&typeof ft.onCommitFiberUnmount=="function")try{ft.onCommitFiberUnmount(Pr,n)}catch{}switch(n.tag){case 5:xe||Nn(n,t);case 6:var r=_e,o=it;_e=null,qt(e,t,n),_e=r,it=o,_e!==null&&(it?(e=_e,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):_e.removeChild(n.stateNode));break;case 18:_e!==null&&(it?(e=_e,n=n.stateNode,e.nodeType===8?wl(e.parentNode,n):e.nodeType===1&&wl(e,n),Gn(e)):wl(_e,n.stateNode));break;case 4:r=_e,o=it,_e=n.stateNode.containerInfo,it=!0,qt(e,t,n),_e=r,it=o;break;case 0:case 11:case 14:case 15:if(!xe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,i=l.destroy;l=l.tag,i!==void 0&&((l&2)!==0||(l&4)!==0)&&oi(n,t,i),o=o.next}while(o!==r)}qt(e,t,n);break;case 1:if(!xe&&(Nn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){ie(n,t,s)}qt(e,t,n);break;case 21:qt(e,t,n);break;case 22:n.mode&1?(xe=(r=xe)||n.memoizedState!==null,qt(e,t,n),xe=r):qt(e,t,n);break;default:qt(e,t,n)}}function ou(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new md),t.forEach(function(r){var o=Cd.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function st(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var l=e,i=t,s=i;e:for(;s!==null;){switch(s.tag){case 5:_e=s.stateNode,it=!1;break e;case 3:_e=s.stateNode.containerInfo,it=!0;break e;case 4:_e=s.stateNode.containerInfo,it=!0;break e}s=s.return}if(_e===null)throw Error(m(160));ru(l,i,o),_e=null,it=!1;var a=o.alternate;a!==null&&(a.return=null),o.return=null}catch(p){ie(o,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)lu(t,e),t=t.sibling}function lu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(st(t,e),ht(e),r&4){try{mr(3,e,e.return),mo(3,e)}catch(P){ie(e,e.return,P)}try{mr(5,e,e.return)}catch(P){ie(e,e.return,P)}}break;case 1:st(t,e),ht(e),r&512&&n!==null&&Nn(n,n.return);break;case 5:if(st(t,e),ht(e),r&512&&n!==null&&Nn(n,n.return),e.flags&32){var o=e.stateNode;try{On(o,"")}catch(P){ie(e,e.return,P)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,i=n!==null?n.memoizedProps:l,s=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{s==="input"&&l.type==="radio"&&l.name!=null&&Fi(o,l),Io(s,i);var p=Io(s,l);for(i=0;i<a.length;i+=2){var y=a[i],v=a[i+1];y==="style"?qi(o,v):y==="dangerouslySetInnerHTML"?Ui(o,v):y==="children"?On(o,v):Ze(o,y,v,p)}switch(s){case"input":Fo(o,l);break;case"textarea":zi(o,l);break;case"select":var g=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var k=l.value;k!=null?un(o,!!l.multiple,k,!1):g!==!!l.multiple&&(l.defaultValue!=null?un(o,!!l.multiple,l.defaultValue,!0):un(o,!!l.multiple,l.multiple?[]:"",!1))}o[rr]=l}catch(P){ie(e,e.return,P)}}break;case 6:if(st(t,e),ht(e),r&4){if(e.stateNode===null)throw Error(m(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(P){ie(e,e.return,P)}}break;case 3:if(st(t,e),ht(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Gn(t.containerInfo)}catch(P){ie(e,e.return,P)}break;case 4:st(t,e),ht(e);break;case 13:st(t,e),ht(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(ci=se())),r&4&&ou(e);break;case 22:if(y=n!==null&&n.memoizedState!==null,e.mode&1?(xe=(p=xe)||y,st(t,e),xe=p):st(t,e),ht(e),r&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!y&&(e.mode&1)!==0)for(E=e,y=e.child;y!==null;){for(v=E=y;E!==null;){switch(g=E,k=g.child,g.tag){case 0:case 11:case 14:case 15:mr(4,g,g.return);break;case 1:Nn(g,g.return);var x=g.stateNode;if(typeof x.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(P){ie(r,n,P)}}break;case 5:Nn(g,g.return);break;case 22:if(g.memoizedState!==null){au(v);continue}}k!==null?(k.return=g,E=k):au(v)}y=y.sibling}e:for(y=null,v=e;;){if(v.tag===5){if(y===null){y=v;try{o=v.stateNode,p?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(s=v.stateNode,a=v.memoizedProps.style,i=a!=null&&a.hasOwnProperty("display")?a.display:null,s.style.display=Vi("display",i))}catch(P){ie(e,e.return,P)}}}else if(v.tag===6){if(y===null)try{v.stateNode.nodeValue=p?"":v.memoizedProps}catch(P){ie(e,e.return,P)}}else if((v.tag!==22&&v.tag!==23||v.memoizedState===null||v===e)&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===e)break e;for(;v.sibling===null;){if(v.return===null||v.return===e)break e;y===v&&(y=null),v=v.return}y===v&&(y=null),v.sibling.return=v.return,v=v.sibling}}break;case 19:st(t,e),ht(e),r&4&&ou(e);break;case 21:break;default:st(t,e),ht(e)}}function ht(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(tu(n)){var r=n;break e}n=n.return}throw Error(m(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(On(o,""),r.flags&=-33);var l=nu(e);si(e,l,o);break;case 3:case 4:var i=r.stateNode.containerInfo,s=nu(e);ii(e,s,i);break;default:throw Error(m(161))}}catch(a){ie(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function hd(e,t,n){E=e,iu(e)}function iu(e,t,n){for(var r=(e.mode&1)!==0;E!==null;){var o=E,l=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||po;if(!i){var s=o.alternate,a=s!==null&&s.memoizedState!==null||xe;s=po;var p=xe;if(po=i,(xe=a)&&!p)for(E=o;E!==null;)i=E,a=i.child,i.tag===22&&i.memoizedState!==null?uu(o):a!==null?(a.return=i,E=a):uu(o);for(;l!==null;)E=l,iu(l),l=l.sibling;E=o,po=s,xe=p}su(e)}else(o.subtreeFlags&8772)!==0&&l!==null?(l.return=o,E=l):su(e)}}function su(e){for(;E!==null;){var t=E;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:xe||mo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!xe)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:lt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&aa(t,l,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}aa(t,i,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var p=t.alternate;if(p!==null){var y=p.memoizedState;if(y!==null){var v=y.dehydrated;v!==null&&Gn(v)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(m(163))}xe||t.flags&512&&li(t)}catch(g){ie(t,t.return,g)}}if(t===e){E=null;break}if(n=t.sibling,n!==null){n.return=t.return,E=n;break}E=t.return}}function au(e){for(;E!==null;){var t=E;if(t===e){E=null;break}var n=t.sibling;if(n!==null){n.return=t.return,E=n;break}E=t.return}}function uu(e){for(;E!==null;){var t=E;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{mo(4,t)}catch(a){ie(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(a){ie(t,o,a)}}var l=t.return;try{li(t)}catch(a){ie(t,l,a)}break;case 5:var i=t.return;try{li(t)}catch(a){ie(t,i,a)}}}catch(a){ie(t,t.return,a)}if(t===e){E=null;break}var s=t.sibling;if(s!==null){s.return=t.return,E=s;break}E=t.return}}var yd=Math.ceil,go=Se.ReactCurrentDispatcher,ai=Se.ReactCurrentOwner,Xe=Se.ReactCurrentBatchConfig,U=0,he=null,de=null,we=0,Be=0,Dn=zt(0),pe=0,gr=null,rn=0,ho=0,ui=0,hr=null,Me=null,ci=0,Ln=1/0,Pt=null,yo=!1,di=null,Bt=null,vo=!1,Ht=null,_o=0,yr=0,fi=null,wo=-1,So=0;function Te(){return(U&6)!==0?se():wo!==-1?wo:wo=se()}function Wt(e){return(e.mode&1)===0?1:(U&2)!==0&&we!==0?we&-we:ed.transition!==null?(So===0&&(So=ns()),So):(e=G,e!==0||(e=window.event,e=e===void 0?16:ds(e.type)),e)}function at(e,t,n,r){if(50<yr)throw yr=0,fi=null,Error(m(185));qn(e,n,r),((U&2)===0||e!==he)&&(e===he&&((U&2)===0&&(ho|=n),pe===4&&Qt(e,we)),Oe(e,r),n===1&&U===0&&(t.mode&1)===0&&(Ln=se()+500,Kr&&It()))}function Oe(e,t){var n=e.callbackNode;ec(e,t);var r=Rr(e,e===he?we:0);if(r===0)n!==null&&Zi(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Zi(n),t===1)e.tag===0?Zc(du.bind(null,e)):Xs(du.bind(null,e)),Yc(function(){(U&6)===0&&It()}),n=null;else{switch(rs(r)){case 1:n=Qo;break;case 4:n=es;break;case 16:n=xr;break;case 536870912:n=ts;break;default:n=xr}n=_u(n,cu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function cu(e,t){if(wo=-1,So=0,(U&6)!==0)throw Error(m(327));var n=e.callbackNode;if(Fn()&&e.callbackNode!==n)return null;var r=Rr(e,e===he?we:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=ko(e,r);else{t=r;var o=U;U|=2;var l=pu();(he!==e||we!==t)&&(Pt=null,Ln=se()+500,ln(e,t));do try{wd();break}catch(s){fu(e,s)}while(!0);Nl(),go.current=l,U=o,de!==null?t=0:(he=null,we=0,t=pe)}if(t!==0){if(t===2&&(o=Go(e),o!==0&&(r=o,t=pi(e,o))),t===1)throw n=gr,ln(e,0),Qt(e,r),Oe(e,se()),n;if(t===6)Qt(e,r);else{if(o=e.current.alternate,(r&30)===0&&!vd(o)&&(t=ko(e,r),t===2&&(l=Go(e),l!==0&&(r=l,t=pi(e,l))),t===1))throw n=gr,ln(e,0),Qt(e,r),Oe(e,se()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(m(345));case 2:sn(e,Me,Pt);break;case 3:if(Qt(e,r),(r&130023424)===r&&(t=ci+500-se(),10<t)){if(Rr(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Te(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=_l(sn.bind(null,e,Me,Pt),t);break}sn(e,Me,Pt);break;case 4:if(Qt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-nt(r);l=1<<i,i=t[i],i>o&&(o=i),r&=~l}if(r=o,r=se()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*yd(r/1960))-r,10<r){e.timeoutHandle=_l(sn.bind(null,e,Me,Pt),r);break}sn(e,Me,Pt);break;case 5:sn(e,Me,Pt);break;default:throw Error(m(329))}}}return Oe(e,se()),e.callbackNode===n?cu.bind(null,e):null}function pi(e,t){var n=hr;return e.current.memoizedState.isDehydrated&&(ln(e,t).flags|=256),e=ko(e,t),e!==2&&(t=Me,Me=n,t!==null&&mi(t)),e}function mi(e){Me===null?Me=e:Me.push.apply(Me,e)}function vd(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],l=o.getSnapshot;o=o.value;try{if(!rt(l(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Qt(e,t){for(t&=~ui,t&=~ho,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-nt(t),r=1<<n;e[n]=-1,t&=~r}}function du(e){if((U&6)!==0)throw Error(m(327));Fn();var t=Rr(e,0);if((t&1)===0)return Oe(e,se()),null;var n=ko(e,t);if(e.tag!==0&&n===2){var r=Go(e);r!==0&&(t=r,n=pi(e,r))}if(n===1)throw n=gr,ln(e,0),Qt(e,t),Oe(e,se()),n;if(n===6)throw Error(m(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,sn(e,Me,Pt),Oe(e,se()),null}function gi(e,t){var n=U;U|=1;try{return e(t)}finally{U=n,U===0&&(Ln=se()+500,Kr&&It())}}function on(e){Ht!==null&&Ht.tag===0&&(U&6)===0&&Fn();var t=U;U|=1;var n=Xe.transition,r=G;try{if(Xe.transition=null,G=1,e)return e()}finally{G=r,Xe.transition=n,U=t,(U&6)===0&&It()}}function hi(){Be=Dn.current,b(Dn)}function ln(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Kc(n)),de!==null)for(n=de.return;n!==null;){var r=n;switch(xl(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Gr();break;case 3:Tn(),b(De),b(ke),Il();break;case 5:zl(r);break;case 4:Tn();break;case 13:b(re);break;case 19:b(re);break;case 10:Dl(r.type._context);break;case 22:case 23:hi()}n=n.return}if(he=e,de=e=Gt(e.current,null),we=Be=t,pe=0,gr=null,ui=ho=rn=0,Me=hr=null,en!==null){for(t=0;t<en.length;t++)if(n=en[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,l=n.pending;if(l!==null){var i=l.next;l.next=o,r.next=i}n.pending=r}en=null}return e}function fu(e,t){do{var n=de;try{if(Nl(),oo.current=ao,lo){for(var r=oe.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}lo=!1}if(nn=0,ge=fe=oe=null,ur=!1,cr=0,ai.current=null,n===null||n.return===null){pe=1,gr=t,de=null;break}e:{var l=e,i=n.return,s=n,a=t;if(t=we,s.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var p=a,y=s,v=y.tag;if((y.mode&1)===0&&(v===0||v===11||v===15)){var g=y.alternate;g?(y.updateQueue=g.updateQueue,y.memoizedState=g.memoizedState,y.lanes=g.lanes):(y.updateQueue=null,y.memoizedState=null)}var k=Aa(i);if(k!==null){k.flags&=-257,Ia(k,i,s,l,t),k.mode&1&&za(l,p,t),t=k,a=p;var x=t.updateQueue;if(x===null){var P=new Set;P.add(a),t.updateQueue=P}else x.add(a);break e}else{if((t&1)===0){za(l,p,t),yi();break e}a=Error(m(426))}}else if(te&&s.mode&1){var ae=Aa(i);if(ae!==null){(ae.flags&65536)===0&&(ae.flags|=256),Ia(ae,i,s,l,t),Tl(Rn(a,s));break e}}l=a=Rn(a,s),pe!==4&&(pe=2),hr===null?hr=[l]:hr.push(l),l=i;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var d=Ma(l,a,t);sa(l,d);break e;case 1:s=a;var u=l.type,f=l.stateNode;if((l.flags&128)===0&&(typeof u.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Bt===null||!Bt.has(f)))){l.flags|=65536,t&=-t,l.lanes|=t;var _=Oa(l,s,t);sa(l,_);break e}}l=l.return}while(l!==null)}gu(n)}catch(j){t=j,de===n&&n!==null&&(de=n=n.return);continue}break}while(!0)}function pu(){var e=go.current;return go.current=ao,e===null?ao:e}function yi(){(pe===0||pe===3||pe===2)&&(pe=4),he===null||(rn&268435455)===0&&(ho&268435455)===0||Qt(he,we)}function ko(e,t){var n=U;U|=2;var r=pu();(he!==e||we!==t)&&(Pt=null,ln(e,t));do try{_d();break}catch(o){fu(e,o)}while(!0);if(Nl(),U=n,go.current=r,de!==null)throw Error(m(261));return he=null,we=0,pe}function _d(){for(;de!==null;)mu(de)}function wd(){for(;de!==null&&!Qu();)mu(de)}function mu(e){var t=vu(e.alternate,e,Be);e.memoizedProps=e.pendingProps,t===null?gu(e):de=t,ai.current=null}function gu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=fd(n,t,Be),n!==null){de=n;return}}else{if(n=pd(n,t),n!==null){n.flags&=32767,de=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{pe=6,de=null;return}}if(t=t.sibling,t!==null){de=t;return}de=t=e}while(t!==null);pe===0&&(pe=5)}function sn(e,t,n){var r=G,o=Xe.transition;try{Xe.transition=null,G=1,Sd(e,t,n,r)}finally{Xe.transition=o,G=r}return null}function Sd(e,t,n,r){do Fn();while(Ht!==null);if((U&6)!==0)throw Error(m(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(m(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(tc(e,l),e===he&&(de=he=null,we=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||vo||(vo=!0,_u(xr,function(){return Fn(),null})),l=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||l){l=Xe.transition,Xe.transition=null;var i=G;G=1;var s=U;U|=4,ai.current=null,gd(e,n),lu(n,e),qc(yl),Lr=!!hl,yl=hl=null,e.current=n,hd(n),Gu(),U=s,G=i,Xe.transition=l}else e.current=n;if(vo&&(vo=!1,Ht=e,_o=o),l=e.pendingLanes,l===0&&(Bt=null),Yu(n.stateNode),Oe(e,se()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(yo)throw yo=!1,e=di,di=null,e;return(_o&1)!==0&&e.tag!==0&&Fn(),l=e.pendingLanes,(l&1)!==0?e===fi?yr++:(yr=0,fi=e):yr=0,It(),null}function Fn(){if(Ht!==null){var e=rs(_o),t=Xe.transition,n=G;try{if(Xe.transition=null,G=16>e?16:e,Ht===null)var r=!1;else{if(e=Ht,Ht=null,_o=0,(U&6)!==0)throw Error(m(331));var o=U;for(U|=4,E=e.current;E!==null;){var l=E,i=l.child;if((E.flags&16)!==0){var s=l.deletions;if(s!==null){for(var a=0;a<s.length;a++){var p=s[a];for(E=p;E!==null;){var y=E;switch(y.tag){case 0:case 11:case 15:mr(8,y,l)}var v=y.child;if(v!==null)v.return=y,E=v;else for(;E!==null;){y=E;var g=y.sibling,k=y.return;if(eu(y),y===p){E=null;break}if(g!==null){g.return=k,E=g;break}E=k}}}var x=l.alternate;if(x!==null){var P=x.child;if(P!==null){x.child=null;do{var ae=P.sibling;P.sibling=null,P=ae}while(P!==null)}}E=l}}if((l.subtreeFlags&2064)!==0&&i!==null)i.return=l,E=i;else e:for(;E!==null;){if(l=E,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:mr(9,l,l.return)}var d=l.sibling;if(d!==null){d.return=l.return,E=d;break e}E=l.return}}var u=e.current;for(E=u;E!==null;){i=E;var f=i.child;if((i.subtreeFlags&2064)!==0&&f!==null)f.return=i,E=f;else e:for(i=u;E!==null;){if(s=E,(s.flags&2048)!==0)try{switch(s.tag){case 0:case 11:case 15:mo(9,s)}}catch(j){ie(s,s.return,j)}if(s===i){E=null;break e}var _=s.sibling;if(_!==null){_.return=s.return,E=_;break e}E=s.return}}if(U=o,It(),ft&&typeof ft.onPostCommitFiberRoot=="function")try{ft.onPostCommitFiberRoot(Pr,e)}catch{}r=!0}return r}finally{G=n,Xe.transition=t}}return!1}function hu(e,t,n){t=Rn(n,t),t=Ma(e,t,1),e=Vt(e,t,1),t=Te(),e!==null&&(qn(e,1,t),Oe(e,t))}function ie(e,t,n){if(e.tag===3)hu(e,e,n);else for(;t!==null;){if(t.tag===3){hu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Bt===null||!Bt.has(r))){e=Rn(n,e),e=Oa(t,e,1),t=Vt(t,e,1),e=Te(),t!==null&&(qn(t,1,e),Oe(t,e));break}}t=t.return}}function kd(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Te(),e.pingedLanes|=e.suspendedLanes&n,he===e&&(we&n)===n&&(pe===4||pe===3&&(we&130023424)===we&&500>se()-ci?ln(e,0):ui|=n),Oe(e,t)}function yu(e,t){t===0&&((e.mode&1)===0?t=1:(t=Tr,Tr<<=1,(Tr&130023424)===0&&(Tr=4194304)));var n=Te();e=Et(e,t),e!==null&&(qn(e,t,n),Oe(e,n))}function Ed(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),yu(e,n)}function Cd(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(m(314))}r!==null&&r.delete(t),yu(e,n)}var vu;vu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||De.current)Fe=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Fe=!1,dd(e,t,n);Fe=(e.flags&131072)!==0}else Fe=!1,te&&(t.flags&1048576)!==0&&bs(t,Xr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;fo(e,t),e=t.pendingProps;var o=Sn(t,ke.current);jn(t,n),o=ql(null,t,r,e,o,n);var l=Bl();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Le(r)?(l=!0,$r(t)):l=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Ml(t),o.updater=uo,t.stateNode=o,o._reactInternals=t,Kl(t,r,e,n),t=Jl(null,t,r,!0,l,n)):(t.tag=0,te&&l&&Cl(t),je(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(fo(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Pd(r),e=lt(r,e),o){case 0:t=bl(null,t,r,e,n);break e;case 1:t=Wa(null,t,r,e,n);break e;case 11:t=Ua(null,t,r,e,n);break e;case 14:t=Va(null,t,r,lt(r.type,e),n);break e}throw Error(m(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:lt(r,o),bl(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:lt(r,o),Wa(e,t,r,o,n);case 3:e:{if(Qa(t),e===null)throw Error(m(387));r=t.pendingProps,l=t.memoizedState,o=l.element,ia(e,t),no(t,r,null,n);var i=t.memoizedState;if(r=i.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){o=Rn(Error(m(423)),t),t=Ga(e,t,r,n,o);break e}else if(r!==o){o=Rn(Error(m(424)),t),t=Ga(e,t,r,n,o);break e}else for(qe=Ot(t.stateNode.containerInfo.firstChild),Ve=t,te=!0,ot=null,n=oa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Cn(),r===o){t=xt(e,t,n);break e}je(e,t,r,n)}t=t.child}return t;case 5:return ua(t),e===null&&jl(t),r=t.type,o=t.pendingProps,l=e!==null?e.memoizedProps:null,i=o.children,vl(r,o)?i=null:l!==null&&vl(r,l)&&(t.flags|=32),Ha(e,t),je(e,t,i,n),t.child;case 6:return e===null&&jl(t),null;case 13:return $a(e,t,n);case 4:return Ol(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=xn(t,null,r,n):je(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:lt(r,o),Ua(e,t,r,o,n);case 7:return je(e,t,t.pendingProps,n),t.child;case 8:return je(e,t,t.pendingProps.children,n),t.child;case 12:return je(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,l=t.memoizedProps,i=o.value,Y(Zr,r._currentValue),r._currentValue=i,l!==null)if(rt(l.value,i)){if(l.children===o.children&&!De.current){t=xt(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var s=l.dependencies;if(s!==null){i=l.child;for(var a=s.firstContext;a!==null;){if(a.context===r){if(l.tag===1){a=Ct(-1,n&-n),a.tag=2;var p=l.updateQueue;if(p!==null){p=p.shared;var y=p.pending;y===null?a.next=a:(a.next=y.next,y.next=a),p.pending=a}}l.lanes|=n,a=l.alternate,a!==null&&(a.lanes|=n),Ll(l.return,n,t),s.lanes|=n;break}a=a.next}}else if(l.tag===10)i=l.type===t.type?null:l.child;else if(l.tag===18){if(i=l.return,i===null)throw Error(m(341));i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Ll(i,n,t),i=l.sibling}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===t){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}je(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,jn(t,n),o=Ke(o),r=r(o),t.flags|=1,je(e,t,r,n),t.child;case 14:return r=t.type,o=lt(r,t.pendingProps),o=lt(r.type,o),Va(e,t,r,o,n);case 15:return qa(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:lt(r,o),fo(e,t),t.tag=1,Le(r)?(e=!0,$r(t)):e=!1,jn(t,n),La(t,r,o),Kl(t,r,o,n),Jl(null,t,r,!0,e,n);case 19:return Ya(e,t,n);case 22:return Ba(e,t,n)}throw Error(m(156,t.tag))};function _u(e,t){return Ji(e,t)}function xd(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function be(e,t,n,r){return new xd(e,t,n,r)}function vi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pd(e){if(typeof e=="function")return vi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ct)return 11;if(e===dt)return 14}return 2}function Gt(e,t){var n=e.alternate;return n===null?(n=be(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Eo(e,t,n,r,o,l){var i=2;if(r=e,typeof e=="function")vi(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Re:return an(n.children,o,l,t);case Qe:i=8,o|=8;break;case Tt:return e=be(12,n,t,o|2),e.elementType=Tt,e.lanes=l,e;case Ae:return e=be(13,n,t,o),e.elementType=Ae,e.lanes=l,e;case tt:return e=be(19,n,t,o),e.elementType=tt,e.lanes=l,e;case le:return Co(n,o,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case vt:i=10;break e;case Kt:i=9;break e;case ct:i=11;break e;case dt:i=14;break e;case Ne:i=16,r=null;break e}throw Error(m(130,e==null?e:typeof e,""))}return t=be(i,n,t,o),t.elementType=e,t.type=r,t.lanes=l,t}function an(e,t,n,r){return e=be(7,e,r,t),e.lanes=n,e}function Co(e,t,n,r){return e=be(22,e,r,t),e.elementType=le,e.lanes=n,e.stateNode={isHidden:!1},e}function _i(e,t,n){return e=be(6,e,null,t),e.lanes=n,e}function wi(e,t,n){return t=be(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function jd(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$o(0),this.expirationTimes=$o(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$o(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Si(e,t,n,r,o,l,i,s,a){return e=new jd(e,t,n,s,a),t===1?(t=1,l===!0&&(t|=8)):t=0,l=be(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ml(l),e}function Td(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Pe,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function wu(e){if(!e)return At;e=e._reactInternals;e:{if(Yt(e)!==e||e.tag!==1)throw Error(m(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Le(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(m(171))}if(e.tag===1){var n=e.type;if(Le(n))return Ks(e,n,t)}return t}function Su(e,t,n,r,o,l,i,s,a){return e=Si(n,r,!0,e,o,l,i,s,a),e.context=wu(null),n=e.current,r=Te(),o=Wt(n),l=Ct(r,o),l.callback=t??null,Vt(n,l,o),e.current.lanes=o,qn(e,o,r),Oe(e,r),e}function xo(e,t,n,r){var o=t.current,l=Te(),i=Wt(o);return n=wu(n),t.context===null?t.context=n:t.pendingContext=n,t=Ct(l,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Vt(o,t,i),e!==null&&(at(e,o,i,l),to(e,o,i)),i}function Po(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ku(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ki(e,t){ku(e,t),(e=e.alternate)&&ku(e,t)}function Rd(){return null}var Eu=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ei(e){this._internalRoot=e}jo.prototype.render=Ei.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(m(409));xo(e,t,null,null)},jo.prototype.unmount=Ei.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;on(function(){xo(null,e,null,null)}),t[_t]=null}};function jo(e){this._internalRoot=e}jo.prototype.unstable_scheduleHydration=function(e){if(e){var t=is();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Lt.length&&t!==0&&t<Lt[n].priority;n++);Lt.splice(n,0,e),n===0&&us(e)}};function Ci(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function To(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Cu(){}function Nd(e,t,n,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var p=Po(i);l.call(p)}}var i=Su(t,r,e,0,null,!1,!1,"",Cu);return e._reactRootContainer=i,e[_t]=i.current,tr(e.nodeType===8?e.parentNode:e),on(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var s=r;r=function(){var p=Po(a);s.call(p)}}var a=Si(e,0,!1,null,null,!1,!1,"",Cu);return e._reactRootContainer=a,e[_t]=a.current,tr(e.nodeType===8?e.parentNode:e),on(function(){xo(t,a,n,r)}),a}function Ro(e,t,n,r,o){var l=n._reactRootContainer;if(l){var i=l;if(typeof o=="function"){var s=o;o=function(){var a=Po(i);s.call(a)}}xo(t,i,e,o)}else i=Nd(n,t,e,o,r);return Po(i)}os=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Vn(t.pendingLanes);n!==0&&(Ko(t,n|1),Oe(t,se()),(U&6)===0&&(Ln=se()+500,It()))}break;case 13:on(function(){var r=Et(e,1);if(r!==null){var o=Te();at(r,e,1,o)}}),ki(e,1)}},Yo=function(e){if(e.tag===13){var t=Et(e,134217728);if(t!==null){var n=Te();at(t,e,134217728,n)}ki(e,134217728)}},ls=function(e){if(e.tag===13){var t=Wt(e),n=Et(e,t);if(n!==null){var r=Te();at(n,e,t,r)}ki(e,t)}},is=function(){return G},ss=function(e,t){var n=G;try{return G=e,t()}finally{G=n}},qo=function(e,t,n){switch(t){case"input":if(Fo(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Qr(r);if(!o)throw Error(m(90));Di(r),Fo(r,o)}}}break;case"textarea":zi(e,n);break;case"select":t=n.value,t!=null&&un(e,!!n.multiple,t,!1)}},Qi=gi,Gi=on;var Dd={usingClientEntryPoint:!1,Events:[or,_n,Qr,Hi,Wi,gi]},vr={findFiberByHostInstance:Xt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ld={bundleType:vr.bundleType,version:vr.version,rendererPackageName:vr.rendererPackageName,rendererConfig:vr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Se.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Xi(e),e===null?null:e.stateNode},findFiberByHostInstance:vr.findFiberByHostInstance||Rd,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var No=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!No.isDisabled&&No.supportsFiber)try{Pr=No.inject(Ld),ft=No}catch{}}return ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dd,ze.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ci(t))throw Error(m(200));return Td(e,t,null,n)},ze.createRoot=function(e,t){if(!Ci(e))throw Error(m(299));var n=!1,r="",o=Eu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Si(e,1,!1,null,null,n,!1,r,o),e[_t]=t.current,tr(e.nodeType===8?e.parentNode:e),new Ei(t)},ze.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(m(188)):(e=Object.keys(e).join(","),Error(m(268,e)));return e=Xi(t),e=e===null?null:e.stateNode,e},ze.flushSync=function(e){return on(e)},ze.hydrate=function(e,t,n){if(!To(t))throw Error(m(200));return Ro(null,e,t,!0,n)},ze.hydrateRoot=function(e,t,n){if(!Ci(e))throw Error(m(405));var r=n!=null&&n.hydratedSources||null,o=!1,l="",i=Eu;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Su(t,null,e,1,n??null,o,!1,l,i),e[_t]=t.current,tr(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new jo(t)},ze.render=function(e,t,n){if(!To(t))throw Error(m(200));return Ro(null,e,t,!1,n)},ze.unmountComponentAtNode=function(e){if(!To(e))throw Error(m(40));return e._reactRootContainer?(on(function(){Ro(null,null,e,!1,function(){e._reactRootContainer=null,e[_t]=null})}),!0):!1},ze.unstable_batchedUpdates=gi,ze.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!To(n))throw Error(m(200));if(e==null||e._reactInternals===void 0)throw Error(m(38));return Ro(e,t,n,!1,r)},ze.version="18.3.1-next-f1338f8080-20240426",ze}var Lu;function Vd(){if(Lu)return ji.exports;Lu=1;function w(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(w)}catch(T){console.error(T)}}return w(),ji.exports=Ud(),ji.exports}var Fu;function qd(){if(Fu)return Do;Fu=1;var w=Vd();return Do.createRoot=w.createRoot,Do.hydrateRoot=w.hydrateRoot,Do}var Bd=qd(),Je=Ni();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hd=w=>w.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Wd=w=>w.replace(/^([A-Z])|[\s-_]+(\w)/g,(T,m,V)=>V?V.toUpperCase():m.toLowerCase()),Mu=w=>{const T=Wd(w);return T.charAt(0).toUpperCase()+T.slice(1)},Ou=(...w)=>w.filter((T,m,V)=>!!T&&T.trim()!==""&&V.indexOf(T)===m).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qd={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gd=Je.forwardRef(({color:w="currentColor",size:T=24,strokeWidth:m=2,absoluteStrokeWidth:V,className:M="",children:I,iconNode:ue,...ce},W)=>Je.createElement("svg",{ref:W,...Qd,width:T,height:T,stroke:w,strokeWidth:V?Number(m)*24/Number(T):m,className:Ou("lucide",M),...ce},[...ue.map(([ve,me])=>Je.createElement(ve,me)),...Array.isArray(I)?I:[I]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jt=(w,T)=>{const m=Je.forwardRef(({className:V,...M},I)=>Je.createElement(Gd,{ref:I,iconNode:T,className:Ou(`lucide-${Hd(Mu(w))}`,`lucide-${w}`,V),...M}));return m.displayName=Mu(w),m};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $d=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Kd=jt("book-open",$d);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yd=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Xd=jt("check",Yd);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bd=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],zu=jt("chevron-down",bd);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Zd=jt("chevron-right",Jd);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ef=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],tf=jt("chevron-up",ef);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],rf=jt("code-xml",nf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const of=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],lf=jt("copy",of);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],af=jt("moon",sf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uf=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],cf=jt("sun",uf);function df({code:w,language:T="python"}){const[m,V]=Je.useState(!1),M=async()=>{await navigator.clipboard.writeText(w),V(!0),setTimeout(()=>V(!1),2e3)};return R.jsxs("div",{className:"relative group",children:[R.jsx("div",{className:"absolute top-2 right-2 z-10",children:R.jsx("button",{onClick:M,className:"p-2 bg-slate-700 hover:bg-slate-600 dark:bg-slate-600 dark:hover:bg-slate-500 text-white rounded transition-colors opacity-0 group-hover:opacity-100",title:"Copy to clipboard",children:m?R.jsx(Xd,{className:"w-4 h-4"}):R.jsx(lf,{className:"w-4 h-4"})})}),R.jsxs("div",{className:"bg-slate-900 dark:bg-slate-950 rounded-lg overflow-hidden transition-colors duration-300",children:[R.jsx("div",{className:"px-4 py-2 bg-slate-800 dark:bg-slate-900 border-b border-slate-700 dark:border-slate-800 text-slate-400 dark:text-slate-500 text-xs",children:T}),R.jsx("pre",{className:"p-4 overflow-x-auto",children:R.jsx("code",{className:"text-sm text-slate-100 dark:text-slate-200 font-mono",children:w})})]})]})}function ff({subtopic:w}){return R.jsxs("div",{className:"space-y-3",children:[R.jsxs("div",{className:"flex items-start gap-2",children:[R.jsx(Kd,{className:"w-4 h-4 mt-1 text-emerald-600 dark:text-emerald-400 flex-shrink-0"}),R.jsxs("div",{className:"flex-1",children:[R.jsx("h4",{className:"text-emerald-700 dark:text-emerald-400",children:w.name}),R.jsx("p",{className:"text-slate-700 dark:text-slate-300 mt-1 leading-relaxed",children:w.definition})]})]}),w.code&&R.jsx(df,{code:w.code,language:w.language||"python"})]})}function pf({topic:w,levelColor:T}){const[m,V]=Je.useState(!1);return R.jsxs("div",{className:"bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors duration-300",children:[R.jsxs("button",{onClick:()=>V(!m),className:"w-full px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors",children:[R.jsxs("h3",{className:"flex items-center gap-2 dark:text-white",children:[R.jsx("span",{className:"w-1 h-6 rounded",style:{backgroundColor:T}}),w.title]}),m?R.jsx(zu,{className:"w-5 h-5 dark:text-slate-300"}):R.jsx(Zd,{className:"w-5 h-5 dark:text-slate-300"})]}),m&&R.jsx("div",{className:"px-5 py-4 border-t border-slate-200 dark:border-slate-700 space-y-4 transition-colors duration-300",children:w.subtopics.map((M,I)=>R.jsx(ff,{subtopic:M},I))})]})}function mf({level:w,isExpanded:T,onToggle:m}){return R.jsxs("div",{className:"bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden border-l-4 transition-colors duration-300",style:{borderLeftColor:w.color},children:[R.jsxs("button",{onClick:m,className:"w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors",children:[R.jsxs("div",{className:"flex items-center gap-3",children:[R.jsx("span",{className:"text-2xl",children:w.emoji}),R.jsxs("div",{className:"text-left",children:[R.jsx("h2",{className:"text-xl dark:text-white",children:w.title}),R.jsx("p",{className:"text-slate-600 dark:text-slate-300 text-sm mt-1",children:w.description})]})]}),T?R.jsx(tf,{className:"w-5 h-5 dark:text-slate-300"}):R.jsx(zu,{className:"w-5 h-5 dark:text-slate-300"})]}),T&&R.jsx("div",{className:"px-6 py-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 transition-colors duration-300",children:R.jsx("div",{className:"space-y-6",children:w.topics.map((V,M)=>R.jsx(pf,{topic:V,levelColor:w.color},M))})})]})}const gf=[{id:"level1",emoji:"🟢",title:"LEVEL 1: Django Basics (Foundation)",description:"Essential fundamentals to get started with Django",color:"#22c55e",topics:[{title:"1. Introduction to Django",subtopics:[{name:"What Django is and why it exists",definition:"Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design. Built by experienced developers, it takes care of much of the hassle of web development, so you can focus on writing your app without needing to reinvent the wheel."},{name:"Django MVT architecture",definition:"Django follows the Model-View-Template (MVT) pattern: Model (data layer), View (business logic), and Template (presentation layer). This separates concerns and makes code more maintainable."},{name:"Installing Django",definition:"Django can be installed using pip, Python's package manager. It's recommended to use a virtual environment to isolate project dependencies.",code:`# Create virtual environment
python -m venv myenv

# Activate virtual environment (Windows)
myenv\\Scripts\\activate

# Activate virtual environment (Mac/Linux)
source myenv/bin/activate

# Install Django
pip install django`,language:"bash"},{name:"Creating a project",definition:"A Django project is a collection of settings and configurations. Use django-admin to create a new project.",code:`# Create a new Django project
django-admin startproject myproject

# Project structure:
# myproject/
#     manage.py
#     myproject/
#         __init__.py
#         settings.py
#         urls.py
#         asgi.py
#         wsgi.py`,language:"bash"},{name:"Running development server",definition:"Django comes with a lightweight development server for testing your application locally.",code:`# Navigate to project directory
cd myproject

# Run development server
python manage.py runserver

# Run on custom port
python manage.py runserver 8080

# Run on all interfaces
python manage.py runserver 0.0.0.0:8000`,language:"bash"}]},{title:"2. Django Apps",subtopics:[{name:"Creating apps",definition:"A Django app is a web application that does something. A project can contain multiple apps, and an app can be in multiple projects.",code:`# Create a new app
python manage.py startapp blog

# App structure:
# blog/
#     __init__.py
#     admin.py
#     apps.py
#     models.py
#     tests.py
#     views.py
#     migrations/
#         __init__.py`,language:"bash"},{name:"Registering apps",definition:"After creating an app, you must register it in the INSTALLED_APPS list in settings.py to make Django aware of it.",code:`# myproject/settings.py

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'blog',  # Register your app here
]`}]},{title:"3. URL Routing",subtopics:[{name:"URL dispatcher & path()",definition:"Django uses a URL dispatcher to map URL patterns to views. The path() function is used to define URL patterns.",code:`# myproject/urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('blog/', include('blog.urls')),
]

# blog/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('post/<int:id>/', views.post_detail, name='post_detail'),
]`},{name:"URL parameters",definition:"URL patterns can capture values from the URL and pass them to views as arguments. Use angle brackets to define path converters.",code:`from django.urls import path
from . import views

urlpatterns = [
    # Captures integer parameter
    path('post/<int:pk>/', views.post_detail),
    
    # Captures string parameter (slug)
    path('category/<slug:slug>/', views.category),
    
    # Captures UUID
    path('user/<uuid:user_id>/', views.user_profile),
    
    # Multiple parameters
    path('archive/<int:year>/<int:month>/', views.archive),
]`},{name:"Named URLs",definition:"Named URLs allow you to refer to URL patterns by name instead of hardcoding URLs, making your code more maintainable.",code:`# urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('posts/', views.post_list, name='post_list'),
    path('posts/<int:pk>/', views.post_detail, name='post_detail'),
]

# In views.py
from django.shortcuts import redirect

def some_view(request):
    return redirect('post_list')

# In templates
# <a href="{% url 'post_detail' pk=post.id %}">View Post</a>`}]},{title:"4. Views",subtopics:[{name:"Function-Based Views (FBV)",definition:"Function-based views are Python functions that receive a web request and return a web response. They are simple and straightforward.",code:`# blog/views.py
from django.http import HttpResponse
from django.shortcuts import render

def index(request):
    return HttpResponse("Hello, Django!")

def post_list(request):
    context = {
        'posts': ['Post 1', 'Post 2', 'Post 3']
    }
    return render(request, 'blog/post_list.html', context)`},{name:"HttpRequest and HttpResponse",definition:"HttpRequest objects contain metadata about the request. HttpResponse objects are responsible for returning content to the browser.",code:`from django.http import HttpResponse, JsonResponse

def example_view(request):
    # Access request method
    if request.method == 'POST':
        # Access POST data
        username = request.POST.get('username')
        
    # Access GET parameters
    page = request.GET.get('page', 1)
    
    # Access headers
    user_agent = request.META.get('HTTP_USER_AGENT')
    
    # Return response
    return HttpResponse('Content', status=200)`},{name:"JSON responses",definition:"Django provides JsonResponse for returning JSON-encoded responses, commonly used for APIs.",code:`from django.http import JsonResponse

def api_posts(request):
    data = {
        'posts': [
            {'id': 1, 'title': 'First Post'},
            {'id': 2, 'title': 'Second Post'},
        ],
        'count': 2
    }
    return JsonResponse(data)

# For lists, set safe=False
def api_list(request):
    posts = ['Post 1', 'Post 2']
    return JsonResponse(posts, safe=False)`}]}]},{id:"level2",emoji:"🟡",title:"LEVEL 2: Templates & Static Files",description:"Working with templates and serving static content",color:"#eab308",topics:[{title:"5. Django Templates",subtopics:[{name:"Django Template Language (DTL)",definition:"DTL is Django's built-in template system that allows you to generate dynamic HTML. It uses variables, tags, and filters to process data.",code:`<!-- templates/blog/post_detail.html -->
<!DOCTYPE html>
<html>
<head>
    <title>{{ post.title }}</title>
</head>
<body>
    <h1>{{ post.title }}</h1>
    <p>By {{ post.author|upper }}</p>
    <p>Published: {{ post.created_at|date:"F d, Y" }}</p>
    <div>{{ post.content|safe }}</div>
</body>
</html>`,language:"django"},{name:"Template variables & filters",definition:"Variables are accessed using {{ variable }}. Filters modify variables for display using the pipe character |.",code:`<!-- Variable usage -->
<h1>{{ title }}</h1>
<p>{{ user.username }}</p>

<!-- Common filters -->
{{ name|lower }}
{{ text|truncatewords:30 }}
{{ value|default:"N/A" }}
{{ list|length }}
{{ price|floatformat:2 }}
{{ date|date:"Y-m-d" }}

<!-- Chain filters -->
{{ text|lower|truncatewords:50 }}`,language:"django"},{name:"Control structures (if, for)",definition:"Template tags control the logic and flow of template rendering using {% tag %} syntax.",code:`<!-- If statement -->
{% if user.is_authenticated %}
    <p>Welcome, {{ user.username }}!</p>
{% else %}
    <p>Please log in.</p>
{% endif %}

<!-- For loop -->
<ul>
{% for post in posts %}
    <li>{{ post.title }}</li>
{% empty %}
    <li>No posts available.</li>
{% endfor %}
</ul>

<!-- For loop with counter -->
{% for item in items %}
    <p>{{ forloop.counter }}. {{ item }}</p>
{% endfor %}`,language:"django"},{name:"Template inheritance",definition:"Template inheritance allows you to build a base template with common elements and extend it in child templates, promoting code reuse.",code:`<!-- templates/base.html -->
<!DOCTYPE html>
<html>
<head>
    <title>{% block title %}My Site{% endblock %}</title>
</head>
<body>
    <nav>{% block nav %}Default nav{% endblock %}</nav>
    
    <main>
        {% block content %}{% endblock %}
    </main>
    
    <footer>{% block footer %}© 2025{% endblock %}</footer>
</body>
</html>

<!-- templates/blog/post_list.html -->
{% extends "base.html" %}

{% block title %}Blog Posts{% endblock %}

{% block content %}
    <h1>All Posts</h1>
    {% for post in posts %}
        <article>{{ post.title }}</article>
    {% endfor %}
{% endblock %}`,language:"django"}]},{title:"6. Static Files",subtopics:[{name:"Static file configuration",definition:"Static files (CSS, JavaScript, images) need to be properly configured in settings.py for Django to serve them correctly.",code:`# settings.py

# URL to use when referring to static files
STATIC_URL = '/static/'

# Directories where Django will look for static files
STATICFILES_DIRS = [
    BASE_DIR / 'static',
]

# Directory where collectstatic will collect files
STATIC_ROOT = BASE_DIR / 'staticfiles'`},{name:"Using CSS, JS, images",definition:"Use the {% static %} template tag to reference static files in templates. This ensures correct URLs in both development and production.",code:`<!-- Load static tag at top of template -->
{% load static %}

<!DOCTYPE html>
<html>
<head>
    <!-- CSS -->
    <link rel="stylesheet" href="{% static 'css/style.css' %}">
    
    <!-- JavaScript -->
    <script src="{% static 'js/script.js' %}"><\/script>
</head>
<body>
    <!-- Images -->
    <img src="{% static 'images/logo.png' %}" alt="Logo">
    
    <!-- Fonts -->
    <link rel="preload" href="{% static 'fonts/custom.woff2' %}" as="font">
</body>
</html>`,language:"django"},{name:"collectstatic command",definition:"The collectstatic command gathers all static files from all apps into a single location (STATIC_ROOT) for production deployment.",code:`# Collect all static files for production
python manage.py collectstatic

# Collect without prompting for confirmation
python manage.py collectstatic --noinput

# Clear existing files before collecting
python manage.py collectstatic --clear`,language:"bash"}]}]},{id:"level3",emoji:"🟠",title:"LEVEL 3: Models & Database",description:"Database interactions with Django ORM",color:"#f97316",topics:[{title:"7. Django Models",subtopics:[{name:"Creating models & Field types",definition:"Models define the structure of your database. Each model is a Python class that subclasses django.db.models.Model. Each attribute represents a database field.",code:`# blog/models.py
from django.db import models
from django.contrib.auth.models import User

class Post(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    content = models.TextField()
    excerpt = models.CharField(max_length=300, blank=True)
    
    # Numeric fields
    view_count = models.IntegerField(default=0)
    rating = models.DecimalField(max_digits=3, decimal_places=2)
    
    # Boolean
    published = models.BooleanField(default=False)
    
    # Date/Time
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # Email and URL
    author_email = models.EmailField()
    website = models.URLField(blank=True)
    
    def __str__(self):
        return self.title`},{name:"Model relationships - ForeignKey (One-to-Many)",definition:"ForeignKey creates a one-to-many relationship. Each post has one author, but an author can have many posts.",code:`from django.db import models
from django.contrib.auth.models import User

class Category(models.Model):
    name = models.CharField(max_length=100)
    
    def __str__(self):
        return self.name

class Post(models.Model):
    title = models.CharField(max_length=200)
    # One-to-Many: Many posts can belong to one category
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,  # Delete posts when category is deleted
        related_name='posts'  # Access via category.posts.all()
    )
    
    # One-to-Many: Many posts can belong to one author
    author = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name='posts'
    )
    
# Usage:
# post.category  -> Get the category
# category.posts.all()  -> Get all posts in category
# user.posts.all()  -> Get all posts by user`},{name:"Model relationships - ManyToMany",definition:"ManyToManyField creates a many-to-many relationship. A post can have multiple tags, and a tag can belong to multiple posts.",code:`from django.db import models

class Tag(models.Model):
    name = models.CharField(max_length=50)
    
    def __str__(self):
        return self.name

class Post(models.Model):
    title = models.CharField(max_length=200)
    # Many-to-Many: Posts can have multiple tags
    tags = models.ManyToManyField(
        Tag,
        related_name='posts',
        blank=True
    )

# Usage:
# post.tags.add(tag1, tag2)  # Add tags
# post.tags.all()  # Get all tags
# post.tags.remove(tag1)  # Remove tag
# tag.posts.all()  # Get all posts with this tag`},{name:"Model relationships - OneToOne",definition:"OneToOneField creates a one-to-one relationship. Useful for extending existing models or creating profile models.",code:`from django.db import models
from django.contrib.auth.models import User

class UserProfile(models.Model):
    # One-to-One: Each user has exactly one profile
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )
    bio = models.TextField(blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True)
    birth_date = models.DateField(null=True, blank=True)
    website = models.URLField(blank=True)
    
    def __str__(self):
        return f"{self.user.username}'s profile"

# Usage:
# user.profile.bio  # Access profile from user
# profile.user  # Access user from profile`},{name:"Meta options & Model methods",definition:"The Meta class defines metadata for the model. Model methods add custom functionality to your models.",code:`from django.db import models
from django.urls import reverse

class Post(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']  # Default ordering
        verbose_name = 'Blog Post'
        verbose_name_plural = 'Blog Posts'
        db_table = 'blog_posts'  # Custom table name
        indexes = [
            models.Index(fields=['slug']),
        ]
    
    def __str__(self):
        return self.title
    
    def get_absolute_url(self):
        return reverse('post_detail', args=[self.slug])
    
    def is_recent(self):
        from django.utils import timezone
        from datetime import timedelta
        return self.created_at >= timezone.now() - timedelta(days=7)`}]},{title:"8. Migrations",subtopics:[{name:"makemigrations & migrate",definition:"Migrations are Django's way of propagating changes you make to your models into your database schema.",code:`# Create migration files from model changes
python manage.py makemigrations

# Create migrations for specific app
python manage.py makemigrations blog

# Apply migrations to database
python manage.py migrate

# Apply migrations for specific app
python manage.py migrate blog

# Show migration status
python manage.py showmigrations`,language:"bash"},{name:"Migration operations",definition:"Migration files contain operations that describe what changes to make to the database. You can customize migrations or create empty ones for data migrations.",code:`# Generate empty migration for data migration
python manage.py makemigrations --empty blog --name populate_slugs

# Example migration file
# blog/migrations/0002_populate_slugs.py
from django.db import migrations

def populate_slugs(apps, schema_editor):
    Post = apps.get_model('blog', 'Post')
    for post in Post.objects.all():
        post.slug = post.title.lower().replace(' ', '-')
        post.save()

class Migration(migrations.Migration):
    dependencies = [
        ('blog', '0001_initial'),
    ]
    
    operations = [
        migrations.RunPython(populate_slugs),
    ]`,language:"bash"},{name:"Rollback migrations",definition:"You can rollback migrations to a previous state by specifying the migration name or number.",code:`# Rollback to specific migration
python manage.py migrate blog 0003

# Rollback all migrations for an app
python manage.py migrate blog zero

# Show SQL for a migration without applying it
python manage.py sqlmigrate blog 0001`,language:"bash"}]},{title:"9. Django Admin",subtopics:[{name:"Registering models & Customizing admin",definition:"Django provides a powerful admin interface. Register models to manage them through the admin site.",code:`# blog/admin.py
from django.contrib import admin
from .models import Post, Category, Tag

# Simple registration
admin.site.register(Tag)

# Customized registration
@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'author', 'published', 'created_at']
    list_filter = ['published', 'created_at', 'category']
    search_fields = ['title', 'content']
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'created_at'
    ordering = ['-created_at']
    
    # Customize form layout
    fieldsets = (
        ('Content', {
            'fields': ('title', 'slug', 'content', 'excerpt')
        }),
        ('Meta', {
            'fields': ('category', 'tags', 'author', 'published')
        }),
    )

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'post_count']
    
    def post_count(self, obj):
        return obj.posts.count()
    post_count.short_description = 'Number of Posts'`},{name:"Inline models",definition:"Inline models allow you to edit related objects on the same page as the parent object.",code:`from django.contrib import admin
from .models import Post, Comment

class CommentInline(admin.TabularInline):
    model = Comment
    extra = 1  # Number of empty forms
    fields = ['author', 'content', 'approved']

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    inlines = [CommentInline]
    list_display = ['title', 'author', 'created_at']

# StackedInline for more detailed forms
class CommentStackedInline(admin.StackedInline):
    model = Comment
    extra = 0
    readonly_fields = ['created_at']`}]},{title:"10. Django ORM (QuerySets)",subtopics:[{name:"CRUD operations",definition:"Django ORM provides an intuitive API for creating, retrieving, updating, and deleting database records.",code:`from blog.models import Post, Category

# CREATE
post = Post.objects.create(
    title='My Post',
    content='Content here',
    published=True
)

# Or using save()
post = Post(title='Another Post')
post.content = 'More content'
post.save()

# RETRIEVE
all_posts = Post.objects.all()
post = Post.objects.get(id=1)
post = Post.objects.get(slug='my-post')

# UPDATE
post.title = 'Updated Title'
post.save()

# Bulk update
Post.objects.filter(published=False).update(published=True)

# DELETE
post.delete()

# Bulk delete
Post.objects.filter(created_at__year=2020).delete()`},{name:"filter(), get(), exclude()",definition:"QuerySet methods allow you to filter, retrieve, and exclude records based on specific criteria.",code:`from blog.models import Post

# filter() - returns QuerySet with multiple objects
published_posts = Post.objects.filter(published=True)
recent_posts = Post.objects.filter(created_at__gte='2025-01-01')

# get() - returns single object (raises error if not found)
post = Post.objects.get(id=1)
post = Post.objects.get(slug='my-slug')

# exclude() - opposite of filter
unpublished = Post.objects.exclude(published=True)

# Chain filters
posts = Post.objects.filter(
    published=True
).exclude(
    category__name='Draft'
).filter(
    created_at__year=2025
)

# Field lookups
Post.objects.filter(title__icontains='django')  # Case-insensitive
Post.objects.filter(id__in=[1, 2, 3])  # IN query
Post.objects.filter(created_at__lt='2025-01-01')  # Less than`},{name:"Ordering, slicing & aggregation",definition:"Order query results, slice QuerySets like lists, and perform aggregations like COUNT, SUM, AVG.",code:`from django.db.models import Count, Avg, Sum, Max
from blog.models import Post

# ORDERING
Post.objects.order_by('-created_at')  # Descending
Post.objects.order_by('title', '-created_at')  # Multiple fields

# SLICING
first_5 = Post.objects.all()[:5]
posts_6_to_10 = Post.objects.all()[5:10]
latest = Post.objects.order_by('-created_at')[0]

# AGGREGATION
from django.db.models import Count, Avg

# Count all posts
total = Post.objects.count()

# Aggregate functions
stats = Post.objects.aggregate(
    total=Count('id'),
    avg_views=Avg('view_count'),
    total_views=Sum('view_count'),
    max_views=Max('view_count')
)

# Annotation (add calculated fields to each object)
categories = Category.objects.annotate(
    post_count=Count('posts')
).filter(post_count__gt=5)`},{name:"Q objects & F expressions",definition:"Q objects allow complex queries with OR conditions. F expressions reference model field values in queries.",code:`from django.db.models import Q, F
from blog.models import Post

# Q OBJECTS - Complex queries with OR/AND
# Posts that are published OR have high views
posts = Post.objects.filter(
    Q(published=True) | Q(view_count__gt=1000)
)

# Posts that are published AND (in category 1 OR 2)
posts = Post.objects.filter(
    Q(published=True) &
    (Q(category_id=1) | Q(category_id=2))
)

# NOT queries
posts = Post.objects.filter(~Q(published=True))

# F EXPRESSIONS - Reference field values
# Find posts where views > likes
posts = Post.objects.filter(view_count__gt=F('like_count'))

# Update using field values
# Increment view count
Post.objects.all().update(view_count=F('view_count') + 1)

# Compare two fields
# Posts updated after creation (edited)
edited_posts = Post.objects.filter(updated_at__gt=F('created_at'))`},{name:"Query optimization - select_related & prefetch_related",definition:"Optimize database queries by reducing the number of database hits using select_related (ForeignKey) and prefetch_related (ManyToMany).",code:`from blog.models import Post

# BAD: N+1 query problem
posts = Post.objects.all()
for post in posts:
    print(post.author.username)  # Each iteration hits DB!

# GOOD: select_related for ForeignKey/OneToOne
# Single query with JOIN
posts = Post.objects.select_related('author', 'category')
for post in posts:
    print(post.author.username)  # No extra queries!

# prefetch_related for ManyToMany/Reverse ForeignKey
posts = Post.objects.prefetch_related('tags')
for post in posts:
    for tag in post.tags.all():  # No extra queries!
        print(tag.name)

# Combine both
posts = Post.objects.select_related(
    'author', 'category'
).prefetch_related(
    'tags', 'comments'
)

# Prefetch with filtering
from django.db.models import Prefetch
posts = Post.objects.prefetch_related(
    Prefetch('comments',
             queryset=Comment.objects.filter(approved=True))
)`}]}]},{id:"level4",emoji:"🔵",title:"LEVEL 4: Forms & Authentication",description:"User input handling and authentication system",color:"#3b82f6",topics:[{title:"11. Django Forms",subtopics:[{name:"Form classes & Built-in fields",definition:"Django forms handle user input validation and rendering. Forms can be defined as Python classes with field types.",code:`# blog/forms.py
from django import forms

class ContactForm(forms.Form):
    name = forms.CharField(
        max_length=100,
        widget=forms.TextInput(attrs={'placeholder': 'Your name'})
    )
    email = forms.EmailField()
    subject = forms.CharField(max_length=200)
    message = forms.CharField(
        widget=forms.Textarea(attrs={'rows': 5})
    )
    subscribe = forms.BooleanField(required=False)
    
    # Choice field
    PRIORITY_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    ]
    priority = forms.ChoiceField(choices=PRIORITY_CHOICES)
    
    # Multiple choice
    interests = forms.MultipleChoiceField(
        choices=[('tech', 'Technology'), ('sports', 'Sports')],
        widget=forms.CheckboxSelectMultiple
    )`},{name:"Form validation",definition:"Django provides built-in validation and allows custom validation methods. Validation happens when you call is_valid().",code:`from django import forms
from django.core.exceptions import ValidationError

class ContactForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()
    age = forms.IntegerField()
    
    # Clean individual field
    def clean_name(self):
        name = self.cleaned_data['name']
        if len(name) < 3:
            raise ValidationError('Name must be at least 3 characters')
        return name.title()  # Return cleaned value
    
    def clean_age(self):
        age = self.cleaned_data['age']
        if age < 18:
            raise ValidationError('Must be 18 or older')
        return age
    
    # Clean entire form (validate multiple fields together)
    def clean(self):
        cleaned_data = super().clean()
        name = cleaned_data.get('name')
        email = cleaned_data.get('email')
        
        if name and email and name.lower() in email.lower():
            raise ValidationError('Name cannot be in email')
        
        return cleaned_data`},{name:"Handling form submissions",definition:"Forms are processed in views. Check if the form is valid, then access cleaned data and perform actions.",code:`# views.py
from django.shortcuts import render, redirect
from .forms import ContactForm

def contact_view(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            # Access cleaned data
            name = form.cleaned_data['name']
            email = form.cleaned_data['email']
            message = form.cleaned_data['message']
            
            # Process the data (send email, save to DB, etc.)
            # send_email(email, message)
            
            # Add success message
            from django.contrib import messages
            messages.success(request, 'Form submitted successfully!')
            
            return redirect('success_page')
    else:
        form = ContactForm()
    
    return render(request, 'contact.html', {'form': form})`},{name:"Rendering forms in templates",definition:"Django provides multiple ways to render forms in templates, from automatic rendering to manual control.",code:`<!-- Automatic rendering -->
<form method="post">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Submit</button>
</form>

<!-- As table -->
<form method="post">
    {% csrf_token %}
    <table>
        {{ form.as_table }}
    </table>
    <button type="submit">Submit</button>
</form>

<!-- Manual rendering with full control -->
<form method="post">
    {% csrf_token %}
    
    {% if form.errors %}
        <div class="errors">Please correct the errors below.</div>
    {% endif %}
    
    <div>
        {{ form.name.label_tag }}
        {{ form.name }}
        {% if form.name.errors %}
            <span class="error">{{ form.name.errors }}</span>
        {% endif %}
    </div>
    
    <div>
        {{ form.email.label_tag }}
        {{ form.email }}
        {{ form.email.errors }}
    </div>
    
    <button type="submit">Submit</button>
</form>`,language:"django"}]},{title:"12. ModelForms",subtopics:[{name:"Creating ModelForms",definition:"ModelForm automatically generates a form from a Django model, handling validation and saving to the database.",code:`# forms.py
from django import forms
from .models import Post

class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ['title', 'content', 'category', 'tags', 'published']
        # Or exclude specific fields
        # exclude = ['author', 'created_at']
        
        # Custom widgets
        widgets = {
            'content': forms.Textarea(attrs={'rows': 10}),
            'title': forms.TextInput(attrs={
                'class': 'form-control',
                'placeholder': 'Enter title'
            }),
        }
        
        # Custom labels
        labels = {
            'published': 'Publish immediately?',
        }
        
        # Help text
        help_texts = {
            'tags': 'Separate tags with commas',
        }`},{name:"ModelForm in views & Overriding save()",definition:"ModelForms can be used in views to create and update model instances. Override save() for custom logic.",code:`# views.py
from django.shortcuts import render, redirect, get_object_or_404
from .models import Post
from .forms import PostForm

def create_post(request):
    if request.method == 'POST':
        form = PostForm(request.POST, request.FILES)
        if form.is_valid():
            post = form.save(commit=False)  # Don't save yet
            post.author = request.user  # Add author
            post.save()  # Now save
            form.save_m2m()  # Save many-to-many relationships
            return redirect('post_detail', pk=post.pk)
    else:
        form = PostForm()
    return render(request, 'post_form.html', {'form': form})

def update_post(request, pk):
    post = get_object_or_404(Post, pk=pk)
    if request.method == 'POST':
        form = PostForm(request.POST, instance=post)
        if form.is_valid():
            form.save()
            return redirect('post_detail', pk=post.pk)
    else:
        form = PostForm(instance=post)
    return render(request, 'post_form.html', {'form': form})`}]},{title:"13. Authentication System",subtopics:[{name:"Login & Logout",definition:"Django provides built-in views and functions for user authentication. Use authenticate() and login() to log users in.",code:`# views.py
from django.contrib.auth import authenticate, login, logout
from django.shortcuts import render, redirect

def login_view(request):
    if request.method == 'POST':
        username = request.POST['username']
        password = request.POST['password']
        user = authenticate(request, username=username, password=password)
        
        if user is not None:
            login(request, user)
            return redirect('home')
        else:
            return render(request, 'login.html', {
                'error': 'Invalid credentials'
            })
    return render(request, 'login.html')

def logout_view(request):
    logout(request)
    return redirect('home')

# Using built-in views in urls.py
from django.contrib.auth import views as auth_views

urlpatterns = [
    path('login/', auth_views.LoginView.as_view(
        template_name='login.html'
    ), name='login'),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
]`},{name:"User registration",definition:"Create new users with Django's User model. Use UserCreationForm or create custom registration forms.",code:`# views.py
from django.contrib.auth import login
from django.contrib.auth.forms import UserCreationForm
from django.shortcuts import render, redirect

def register(request):
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)  # Auto-login after registration
            return redirect('home')
    else:
        form = UserCreationForm()
    return render(request, 'register.html', {'form': form})

# Custom registration form
from django import forms
from django.contrib.auth.models import User

class CustomUserCreationForm(UserCreationForm):
    email = forms.EmailField(required=True)
    first_name = forms.CharField(max_length=30)
    
    class Meta:
        model = User
        fields = ['username', 'email', 'first_name', 'password1', 'password2']`},{name:"Permissions & Login required",definition:"Protect views with login_required decorator. Check permissions and restrict access to authorized users.",code:`# views.py
from django.contrib.auth.decorators import login_required, permission_required
from django.shortcuts import render

@login_required
def profile_view(request):
    return render(request, 'profile.html')

@login_required(login_url='/accounts/login/')
def dashboard_view(request):
    return render(request, 'dashboard.html')

# Permission required
@permission_required('blog.add_post', raise_exception=True)
def create_post(request):
    # Only users with 'add_post' permission can access
    return render(request, 'create_post.html')

# Check permissions in views
def some_view(request):
    if request.user.has_perm('blog.delete_post'):
        # User can delete posts
        pass
    
    if request.user.is_staff:
        # User is staff member
        pass

# In templates
{% if user.is_authenticated %}
    <p>Welcome, {{ user.username }}!</p>
{% else %}
    <a href="{% url 'login' %}">Login</a>
{% endif %}`,language:"django"},{name:"Custom User model",definition:"Extend Django's User model by creating a custom user model. Must be done at the start of a project.",code:`# accounts/models.py
from django.contrib.auth.models import AbstractUser
from django.db import models

class CustomUser(AbstractUser):
    email = models.EmailField(unique=True)
    bio = models.TextField(blank=True)
    birth_date = models.DateField(null=True, blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True)
    
    def __str__(self):
        return self.username

# settings.py
AUTH_USER_MODEL = 'accounts.CustomUser'

# Now use CustomUser in your app
from django.conf import settings

class Post(models.Model):
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )`}]}]},{id:"level5",emoji:"🟣",title:"LEVEL 5: Advanced Django",description:"Class-based views, middleware, signals, and file handling",color:"#a855f7",topics:[{title:"14. Class-Based Views (CBV)",subtopics:[{name:"Generic views - ListView & DetailView",definition:"Class-based views provide reusable patterns. ListView displays a list of objects, DetailView shows a single object.",code:`# views.py
from django.views.generic import ListView, DetailView
from .models import Post

class PostListView(ListView):
    model = Post
    template_name = 'blog/post_list.html'
    context_object_name = 'posts'  # Default is 'object_list'
    paginate_by = 10
    
    def get_queryset(self):
        # Custom filtering
        return Post.objects.filter(published=True).order_by('-created_at')
    
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['categories'] = Category.objects.all()
        return context

class PostDetailView(DetailView):
    model = Post
    template_name = 'blog/post_detail.html'
    context_object_name = 'post'
    
    # By default uses 'pk' or 'slug' from URL
    slug_field = 'slug'
    slug_url_kwarg = 'slug'

# urls.py
urlpatterns = [
    path('posts/', PostListView.as_view(), name='post_list'),
    path('post/<slug:slug>/', PostDetailView.as_view(), name='post_detail'),
]`},{name:"CreateView, UpdateView, DeleteView",definition:"Generic editing views handle creating, updating, and deleting objects with minimal code.",code:`# views.py
from django.views.generic import CreateView, UpdateView, DeleteView
from django.urls import reverse_lazy
from .models import Post
from .forms import PostForm

class PostCreateView(CreateView):
    model = Post
    form_class = PostForm
    template_name = 'blog/post_form.html'
    success_url = reverse_lazy('post_list')
    
    def form_valid(self, form):
        form.instance.author = self.request.user
        return super().form_valid(form)

class PostUpdateView(UpdateView):
    model = Post
    form_class = PostForm
    template_name = 'blog/post_form.html'
    
    def get_success_url(self):
        return reverse_lazy('post_detail', kwargs={'pk': self.object.pk})

class PostDeleteView(DeleteView):
    model = Post
    template_name = 'blog/post_confirm_delete.html'
    success_url = reverse_lazy('post_list')

# urls.py
urlpatterns = [
    path('post/create/', PostCreateView.as_view(), name='post_create'),
    path('post/<int:pk>/edit/', PostUpdateView.as_view(), name='post_update'),
    path('post/<int:pk>/delete/', PostDeleteView.as_view(), name='post_delete'),
]`},{name:"Mixins & Custom CBVs",definition:"Mixins add reusable functionality to class-based views. Create custom mixins for common patterns.",code:`# views.py
from django.contrib.auth.mixins import LoginRequiredMixin, UserPassesTestMixin
from django.views.generic import CreateView, UpdateView

class PostCreateView(LoginRequiredMixin, CreateView):
    model = Post
    fields = ['title', 'content']
    login_url = '/login/'
    
    def form_valid(self, form):
        form.instance.author = self.request.user
        return super().form_valid(form)

# Custom mixin
class AuthorRequiredMixin(UserPassesTestMixin):
    def test_func(self):
        obj = self.get_object()
        return obj.author == self.request.user

class PostUpdateView(LoginRequiredMixin, AuthorRequiredMixin, UpdateView):
    model = Post
    fields = ['title', 'content']
    
    def handle_no_permission(self):
        messages.error(self.request, 'You can only edit your own posts')
        return redirect('post_list')

# Multiple mixins
from django.contrib.messages.views import SuccessMessageMixin

class PostCreateView(LoginRequiredMixin, SuccessMessageMixin, CreateView):
    model = Post
    fields = ['title', 'content']
    success_message = 'Post created successfully!'`}]},{title:"15. Middleware",subtopics:[{name:"Middleware basics & Custom middleware",definition:"Middleware is a framework of hooks into Django's request/response processing. It's a way to process requests globally.",code:`# middleware.py
class SimpleMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        # Code executed before the view
        print(f'Before view: {request.path}')
        
        response = self.get_response(request)
        
        # Code executed after the view
        print(f'After view: {response.status_code}')
        
        return response

# Custom middleware example
class TimingMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        import time
        start_time = time.time()
        
        response = self.get_response(request)
        
        duration = time.time() - start_time
        response['X-Page-Generation-Duration-ms'] = int(duration * 1000)
        
        return response

# settings.py
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'myapp.middleware.TimingMiddleware',  # Add custom middleware
    'django.middleware.common.CommonMiddleware',
    # ... other middleware
]`},{name:"Process view & exception middleware",definition:"Middleware can hook into different stages: process_view runs before the view, process_exception handles exceptions.",code:`# middleware.py
class CustomMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        return self.get_response(request)
    
    def process_view(self, request, view_func, view_args, view_kwargs):
        # Called before Django calls the view
        print(f'Calling view: {view_func.__name__}')
        return None  # Return None to continue processing
    
    def process_exception(self, request, exception):
        # Called when a view raises an exception
        if isinstance(exception, ValueError):
            return HttpResponse('Custom error page', status=400)
        return None  # Let Django handle other exceptions
    
    def process_template_response(self, request, response):
        # Called after view returns TemplateResponse
        response.context_data['extra_data'] = 'Added by middleware'
        return response`}]},{title:"16. Signals",subtopics:[{name:"Built-in signals",definition:"Signals allow decoupled applications to get notified when actions occur. Django provides built-in signals for common events.",code:`# signals.py
from django.db.models.signals import post_save, pre_save, post_delete
from django.contrib.auth.signals import user_logged_in
from django.dispatch import receiver
from django.contrib.auth.models import User
from .models import Post, UserProfile

# Receiver decorator
@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        UserProfile.objects.create(user=instance)

@receiver(post_save, sender=Post)
def notify_on_post_save(sender, instance, created, **kwargs):
    if created:
        # Send notification email
        print(f'New post created: {instance.title}')
    else:
        print(f'Post updated: {instance.title}')

@receiver(post_delete, sender=Post)
def cleanup_on_delete(sender, instance, **kwargs):
    # Clean up related files, cache, etc.
    print(f'Post deleted: {instance.title}')

@receiver(user_logged_in)
def log_user_login(sender, request, user, **kwargs):
    print(f'User {user.username} logged in')

# Register signals in apps.py
# apps.py
from django.apps import AppConfig

class BlogConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'blog'
    
    def ready(self):
        import blog.signals  # Import signals`},{name:"Custom signals",definition:"Create custom signals for application-specific events. Use Signal() to define and send() to trigger.",code:`# signals.py
from django.dispatch import Signal, receiver

# Define custom signal
post_viewed = Signal()

# views.py
from .signals import post_viewed

def post_detail(request, pk):
    post = get_object_or_404(Post, pk=pk)
    
    # Send signal
    post_viewed.send(
        sender=post.__class__,
        instance=post,
        request=request
    )
    
    return render(request, 'post_detail.html', {'post': post})

# receivers.py
from django.dispatch import receiver
from .signals import post_viewed

@receiver(post_viewed)
def increment_view_count(sender, instance, request, **kwargs):
    instance.view_count += 1
    instance.save(update_fields=['view_count'])

@receiver(post_viewed)
def log_view(sender, instance, request, **kwargs):
    print(f'Post {instance.id} viewed by {request.user}')`}]},{title:"17. File & Image Handling",subtopics:[{name:"File and Image uploads",definition:"Django handles file uploads through FileField and ImageField. Configure MEDIA_ROOT and MEDIA_URL in settings.",code:`# settings.py
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# models.py
from django.db import models

class Document(models.Model):
    title = models.CharField(max_length=200)
    file = models.FileField(upload_to='documents/')
    uploaded_at = models.DateTimeField(auto_now_add=True)

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    avatar = models.ImageField(
        upload_to='avatars/%Y/%m/',  # Organized by date
        blank=True,
        null=True
    )
    
    def delete(self, *args, **kwargs):
        # Delete file when model is deleted
        if self.avatar:
            self.avatar.delete()
        super().delete(*args, **kwargs)

# urls.py (development only)
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    # ... your patterns
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)`},{name:"File upload forms & validation",definition:"Handle file uploads in forms and views. Add validation for file size, type, and dimensions.",code:`# forms.py
from django import forms
from .models import Document

class DocumentForm(forms.ModelForm):
    class Meta:
        model = Document
        fields = ['title', 'file']
    
    def clean_file(self):
        file = self.cleaned_data.get('file')
        
        # Validate file size (5MB max)
        if file.size > 5 * 1024 * 1024:
            raise forms.ValidationError('File too large. Max 5MB.')
        
        # Validate file extension
        allowed_extensions = ['.pdf', '.doc', '.docx']
        ext = file.name.split('.')[-1].lower()
        if f'.{ext}' not in allowed_extensions:
            raise forms.ValidationError('Invalid file type.')
        
        return file

# views.py
from django.shortcuts import render, redirect
from .forms import DocumentForm

def upload_file(request):
    if request.method == 'POST':
        form = DocumentForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            return redirect('success')
    else:
        form = DocumentForm()
    return render(request, 'upload.html', {'form': form})

# Template
<!-- upload.html -->
<form method="post" enctype="multipart/form-data">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Upload</button>
</form>`,language:"django"}]}]},{id:"level6",emoji:"🔴",title:"LEVEL 6: Django REST Framework",description:"Building RESTful APIs with Django",color:"#ef4444",topics:[{title:"18. Django REST Framework Basics",subtopics:[{name:"DRF setup & Serializers",definition:"Django REST Framework (DRF) is a powerful toolkit for building Web APIs. Serializers convert complex data types to Python datatypes.",code:`# Install DRF
pip install djangorestframework

# settings.py
INSTALLED_APPS = [
    # ...
    'rest_framework',
]

REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 10
}

# serializers.py
from rest_framework import serializers
from .models import Post

class PostSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.username', read_only=True)
    
    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'author', 'author_name', 'created_at']
        read_only_fields = ['author', 'created_at']
    
    def validate_title(self, value):
        if len(value) < 5:
            raise serializers.ValidationError('Title too short')
        return value`,language:"bash"},{name:"API Views & ViewSets",definition:"DRF provides APIView for basic views and ViewSets for CRUD operations with minimal code.",code:`# views.py
from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Post
from .serializers import PostSerializer

# Function-based API view
@api_view(['GET', 'POST'])
def post_list(request):
    if request.method == 'GET':
        posts = Post.objects.all()
        serializer = PostSerializer(posts, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = PostSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(author=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# ViewSet (recommended)
class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

# urls.py
from rest_framework.routers import DefaultRouter
from .views import PostViewSet

router = DefaultRouter()
router.register(r'posts', PostViewSet)

urlpatterns = router.urls`}]},{title:"19. DRF Authentication & Permissions",subtopics:[{name:"Token & JWT Authentication",definition:"DRF supports multiple authentication methods. Token authentication uses a token-based scheme, JWT is stateless.",code:`# settings.py
INSTALLED_APPS = [
    # ...
    'rest_framework.authtoken',
]

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.TokenAuthentication',
        'rest_framework.authentication.SessionAuthentication',
    ],
}

# Run migration for tokens
python manage.py migrate

# Generate tokens for users
from rest_framework.authtoken.models import Token
from django.contrib.auth.models import User

user = User.objects.get(username='john')
token = Token.objects.create(user=user)
print(token.key)

# views.py - Login to get token
from rest_framework.authtoken.views import obtain_auth_token

urlpatterns = [
    path('api-token-auth/', obtain_auth_token),
]

# Client usage:
# Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b`,language:"bash"},{name:"Permissions & Custom permissions",definition:"Control access to API endpoints with permission classes. Create custom permissions for complex requirements.",code:`# views.py
from rest_framework import viewsets, permissions

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

# Custom permission
from rest_framework import permissions

class IsAuthorOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        # Read permissions for any request
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Write permissions only for author
        return obj.author == request.user

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticated, IsAuthorOrReadOnly]

# Built-in permissions:
# - AllowAny
# - IsAuthenticated
# - IsAdminUser
# - IsAuthenticatedOrReadOnly`}]},{title:"20. Advanced DRF",subtopics:[{name:"Pagination, Filtering & Searching",definition:"DRF provides built-in pagination, filtering, and search capabilities for querysets.",code:`# settings.py
REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
    'DEFAULT_FILTER_BACKENDS': [
        'rest_framework.filters.SearchFilter',
        'rest_framework.filters.OrderingFilter',
    ],
}

# Install django-filter
pip install django-filter

# Add to INSTALLED_APPS
INSTALLED_APPS = [
    # ...
    'django_filters',
]

# views.py
from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    
    filterset_fields = ['category', 'published', 'author']
    search_fields = ['title', 'content']
    ordering_fields = ['created_at', 'title']

# API usage:
# /api/posts/?category=1&published=true
# /api/posts/?search=django
# /api/posts/?ordering=-created_at`,language:"bash"},{name:"Nested serializers",definition:"Serializers can be nested to represent relationships. Control depth and customize nested representations.",code:`# serializers.py
from rest_framework import serializers
from .models import Post, Comment, Category

class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ['id', 'author', 'content', 'created_at']

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']

class PostSerializer(serializers.ModelSerializer):
    # Nested serializers
    comments = CommentSerializer(many=True, read_only=True)
    category = CategorySerializer(read_only=True)
    
    # Or use depth for automatic nesting
    # class Meta:
    #     model = Post
    #     fields = '__all__'
    #     depth = 1
    
    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'category', 'comments', 'created_at']

# Writable nested serializers
class PostCreateSerializer(serializers.ModelSerializer):
    category_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = Post
        fields = ['title', 'content', 'category_id']
    
    def create(self, validated_data):
        category_id = validated_data.pop('category_id')
        post = Post.objects.create(
            category_id=category_id,
            **validated_data
        )
        return post`}]}]},{id:"level7",emoji:"🟤",title:"LEVEL 7: Security, Testing & Optimization",description:"Security best practices, testing, and performance",color:"#92400e",topics:[{title:"21. Django Security",subtopics:[{name:"CSRF & XSS protection",definition:"Django provides built-in protection against Cross-Site Request Forgery (CSRF) and Cross-Site Scripting (XSS) attacks.",code:`# CSRF Protection
# Django automatically adds CSRF middleware

# In forms, always include csrf_token
<form method="post">
    {% csrf_token %}
    <!-- form fields -->
</form>

# For AJAX requests
# Get CSRF token from cookie
function getCookie(name) {
    let value = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
    return value ? value.pop() : '';
}

fetch('/api/endpoint/', {
    method: 'POST',
    headers: {
        'X-CSRFToken': getCookie('csrftoken'),
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(data)
});

# XSS Protection
# Django templates auto-escape by default
{{ user_input }}  <!-- Automatically escaped -->

# To render HTML (use with caution!)
{{ trusted_html|safe }}

# In views, escape user input
from django.utils.html import escape
safe_text = escape(user_input)`,language:"django"},{name:"SQL injection prevention & Secure settings",definition:"Django ORM prevents SQL injection. Always use parameterized queries. Configure security settings for production.",code:`# SAFE - Django ORM prevents SQL injection
Post.objects.filter(title=user_input)

# UNSAFE - Never do this!
# Post.objects.raw(f"SELECT * FROM posts WHERE title = '{user_input}'")

# If you must use raw SQL, use parameters
Post.objects.raw('SELECT * FROM posts WHERE title = %s', [user_input])

# settings.py - Production security settings
DEBUG = False  # Never True in production!

ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com']

# Security middleware
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    # ...
]

# Security settings
SECURE_SSL_REDIRECT = True  # Redirect HTTP to HTTPS
SESSION_COOKIE_SECURE = True  # HTTPS only cookies
CSRF_COOKIE_SECURE = True
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = 'DENY'  # Prevent clickjacking

# HSTS (HTTP Strict Transport Security)
SECURE_HSTS_SECONDS = 31536000  # 1 year
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True

# Use environment variables for secrets
import os
SECRET_KEY = os.environ.get('SECRET_KEY')
DATABASE_PASSWORD = os.environ.get('DB_PASSWORD')`}]},{title:"22. Testing in Django",subtopics:[{name:"Unit tests & TestCase",definition:"Django provides a testing framework based on Python's unittest. Use TestCase for database-backed tests.",code:`# blog/tests.py
from django.test import TestCase
from django.contrib.auth.models import User
from .models import Post, Category

class PostModelTest(TestCase):
    @classmethod
    def setUpTestData(cls):
        # Set up non-modified objects used by all test methods
        user = User.objects.create_user(username='testuser', password='12345')
        category = Category.objects.create(name='Test Category')
        Post.objects.create(
            title='Test Post',
            content='Test content',
            author=user,
            category=category
        )
    
    def test_post_creation(self):
        post = Post.objects.get(id=1)
        self.assertEqual(post.title, 'Test Post')
    
    def test_str_method(self):
        post = Post.objects.get(id=1)
        self.assertEqual(str(post), 'Test Post')
    
    def test_get_absolute_url(self):
        post = Post.objects.get(id=1)
        self.assertEqual(post.get_absolute_url(), '/post/1/')

# Run tests
python manage.py test

# Run specific test
python manage.py test blog.tests.PostModelTest.test_post_creation

# Run with verbosity
python manage.py test --verbosity=2`,language:"bash"},{name:"View tests & API testing",definition:"Test views and API endpoints using Django's test client. Verify status codes, redirects, and response content.",code:`# tests.py
from django.test import TestCase, Client
from django.urls import reverse
from django.contrib.auth.models import User
from .models import Post

class PostViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='test', password='test123')
        self.post = Post.objects.create(
            title='Test Post',
            content='Content',
            author=self.user
        )
    
    def test_post_list_view(self):
        response = self.client.get(reverse('post_list'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Test Post')
        self.assertTemplateUsed(response, 'blog/post_list.html')
    
    def test_post_detail_view(self):
        response = self.client.get(reverse('post_detail', args=[self.post.pk]))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.context['post'], self.post)
    
    def test_login_required(self):
        response = self.client.get(reverse('post_create'))
        self.assertEqual(response.status_code, 302)  # Redirect to login
    
    def test_create_post_authenticated(self):
        self.client.login(username='test', password='test123')
        response = self.client.post(reverse('post_create'), {
            'title': 'New Post',
            'content': 'New content',
        })
        self.assertEqual(response.status_code, 302)  # Redirect after create
        self.assertTrue(Post.objects.filter(title='New Post').exists())

# API Testing
from rest_framework.test import APITestCase
from rest_framework import status

class PostAPITest(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='test', password='test123')
    
    def test_get_posts(self):
        response = self.client.get('/api/posts/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
    
    def test_create_post_authenticated(self):
        self.client.force_authenticate(user=self.user)
        data = {'title': 'API Post', 'content': 'Content'}
        response = self.client.post('/api/posts/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)`}]},{title:"23. Performance Optimization",subtopics:[{name:"Query optimization",definition:"Optimize database queries using select_related, prefetch_related, and analyzing query performance.",code:`# Bad: N+1 queries
posts = Post.objects.all()
for post in posts:
    print(post.author.username)  # Extra query for each post!

# Good: Use select_related for ForeignKey
posts = Post.objects.select_related('author', 'category')
for post in posts:
    print(post.author.username)  # No extra queries!

# Good: Use prefetch_related for ManyToMany
posts = Post.objects.prefetch_related('tags')
for post in posts:
    print([tag.name for tag in post.tags.all()])  # No extra queries!

# Analyze queries
from django.db import connection
from django.db import reset_queries

reset_queries()
# ... your code ...
print(len(connection.queries))  # Number of queries
print(connection.queries)  # Actual SQL queries

# Use only() and defer() to limit fields
posts = Post.objects.only('title', 'created_at')  # Only fetch these fields
posts = Post.objects.defer('content')  # Fetch all except content

# Use values() for dictionaries instead of model instances
posts = Post.objects.values('id', 'title')  # Returns dicts
# [{'id': 1, 'title': 'Post 1'}, ...]

# Bulk operations
Post.objects.bulk_create([
    Post(title=f'Post {i}', content='...')
    for i in range(100)
])

# Update without fetching
Post.objects.filter(category=old_cat).update(category=new_cat)`},{name:"Caching strategies",definition:"Django provides multiple caching mechanisms to improve performance by storing expensive operations.",code:`# settings.py - Cache configuration
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.redis.RedisCache',
        'LOCATION': 'redis://127.0.0.1:6379/1',
    }
}

# Or memcached
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.memcached.PyMemcacheCache',
        'LOCATION': '127.0.0.1:11211',
    }
}

# Low-level cache API
from django.core.cache import cache

# Set cache
cache.set('my_key', 'my_value', timeout=300)  # 5 minutes

# Get cache
value = cache.get('my_key', default='default_value')

# Delete cache
cache.delete('my_key')

# View-level caching
from django.views.decorators.cache import cache_page

@cache_page(60 * 15)  # Cache for 15 minutes
def my_view(request):
    return render(request, 'template.html')

# Template fragment caching
{% load cache %}
{% cache 500 sidebar %}
    <!-- Expensive sidebar computation -->
{% endcache %}

# Per-site caching in middleware
MIDDLEWARE = [
    'django.middleware.cache.UpdateCacheMiddleware',
    # ... other middleware ...
    'django.middleware.cache.FetchFromCacheMiddleware',
]`,language:"django"},{name:"Django Debug Toolbar",definition:"Django Debug Toolbar is a configurable set of panels that display debug information about the current request/response.",code:`# Install
pip install django-debug-toolbar

# settings.py
INSTALLED_APPS = [
    # ...
    'debug_toolbar',
]

MIDDLEWARE = [
    # ...
    'debug_toolbar.middleware.DebugToolbarMiddleware',
]

INTERNAL_IPS = [
    '127.0.0.1',
]

# urls.py
from django.urls import include

urlpatterns = [
    # ...
    path('__debug__/', include('debug_toolbar.urls')),
]

# The toolbar shows:
# - SQL queries and their execution time
# - Template rendering time
# - Cache hits/misses
# - HTTP headers
# - Request/response data
# - Signals
# - Logging messages`,language:"bash"}]}]},{id:"level8",emoji:"⚫",title:"LEVEL 8: Deployment & Production",description:"Deploying Django applications to production",color:"#1f2937",topics:[{title:"24. Production Settings",subtopics:[{name:"Environment variables & Settings separation",definition:"Separate development and production settings. Use environment variables for sensitive data.",code:`# Install python-decouple
pip install python-decouple

# Create .env file (add to .gitignore!)
DEBUG=False
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql://user:password@localhost/dbname
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com

# settings.py
from decouple import config, Csv

SECRET_KEY = config('SECRET_KEY')
DEBUG = config('DEBUG', default=False, cast=bool)
ALLOWED_HOSTS = config('ALLOWED_HOSTS', cast=Csv())

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': config('DB_NAME'),
        'USER': config('DB_USER'),
        'PASSWORD': config('DB_PASSWORD'),
        'HOST': config('DB_HOST', default='localhost'),
        'PORT': config('DB_PORT', default='5432'),
    }
}

# Or split settings into multiple files
# settings/
#     __init__.py
#     base.py
#     development.py
#     production.py

# settings/production.py
from .base import *

DEBUG = False
ALLOWED_HOSTS = ['yourdomain.com']
# ... production-specific settings`,language:"bash"}]},{title:"25. Deployment",subtopics:[{name:"WSGI & Gunicorn",definition:"Deploy Django with a WSGI server like Gunicorn behind a reverse proxy like Nginx.",code:`# Install Gunicorn
pip install gunicorn

# Run Gunicorn
gunicorn myproject.wsgi:application --bind 0.0.0.0:8000

# Gunicorn with workers
gunicorn myproject.wsgi:application \\
    --bind 0.0.0.0:8000 \\
    --workers 3 \\
    --timeout 120 \\
    --access-logfile - \\
    --error-logfile -

# Create systemd service file
# /etc/systemd/system/gunicorn.service
[Unit]
Description=gunicorn daemon
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/path/to/project
ExecStart=/path/to/venv/bin/gunicorn \\
    --workers 3 \\
    --bind unix:/path/to/project/gunicorn.sock \\
    myproject.wsgi:application

[Install]
WantedBy=multi-user.target

# Start service
sudo systemctl start gunicorn
sudo systemctl enable gunicorn`,language:"bash"},{name:"Nginx configuration",definition:"Use Nginx as a reverse proxy to serve Django and static files efficiently.",code:`# /etc/nginx/sites-available/myproject
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location = /favicon.ico { access_log off; log_not_found off; }
    
    location /static/ {
        alias /path/to/project/staticfiles/;
    }
    
    location /media/ {
        alias /path/to/project/media/;
    }

    location / {
        proxy_pass http://unix:/path/to/project/gunicorn.sock;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/myproject /etc/nginx/sites-enabled

# Test nginx config
sudo nginx -t

# Restart nginx
sudo systemctl restart nginx

# SSL with Let's Encrypt
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com`,language:"nginx"},{name:"Static files & Database in production",definition:"Collect static files and configure production database with proper settings.",code:`# settings.py - Production static files
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Collect static files
python manage.py collectstatic --noinput

# Use WhiteNoise for serving static files (alternative)
pip install whitenoise

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',  # Add this
    # ...
]

STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

# Production database - PostgreSQL
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'mydatabase',
        'USER': 'myuser',
        'PASSWORD': 'mypassword',
        'HOST': 'localhost',
        'PORT': '5432',
        'CONN_MAX_AGE': 600,  # Connection pooling
    }
}

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser`,language:"bash"}]},{title:"26. Scaling Django",subtopics:[{name:"Caching & Background tasks with Celery",definition:"Scale Django with caching layers and offload heavy tasks to background workers using Celery.",code:`# Install Celery and Redis
pip install celery redis

# myproject/celery.py
from celery import Celery
import os

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'myproject.settings')

app = Celery('myproject')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()

# settings.py
CELERY_BROKER_URL = 'redis://localhost:6379/0'
CELERY_RESULT_BACKEND = 'redis://localhost:6379/0'
CELERY_ACCEPT_CONTENT = ['json']
CELERY_TASK_SERIALIZER = 'json'

# myproject/__init__.py
from .celery import app as celery_app
__all__ = ('celery_app',)

# tasks.py
from celery import shared_task
from django.core.mail import send_mail

@shared_task
def send_email_task(subject, message, recipient):
    send_mail(
        subject,
        message,
        'from@example.com',
        [recipient],
        fail_silently=False,
    )
    return f'Email sent to {recipient}'

# Usage in views
from .tasks import send_email_task

def some_view(request):
    # Run asynchronously
    send_email_task.delay(
        'Hello',
        'This is a test',
        'user@example.com'
    )
    return HttpResponse('Email queued')

# Start Celery worker
celery -A myproject worker -l info

# Start Celery beat (for scheduled tasks)
celery -A myproject beat -l info`,language:"bash"},{name:"Logging & Monitoring",definition:"Set up comprehensive logging and monitoring for production Django applications.",code:`# settings.py - Logging configuration
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'formatters': {
        'verbose': {
            'format': '{levelname} {asctime} {module} {message}',
            'style': '{',
        },
    },
    'handlers': {
        'file': {
            'level': 'ERROR',
            'class': 'logging.handlers.RotatingFileHandler',
            'filename': '/path/to/logs/django.log',
            'maxBytes': 1024*1024*15,  # 15MB
            'backupCount': 10,
            'formatter': 'verbose',
        },
        'console': {
            'level': 'INFO',
            'class': 'logging.StreamHandler',
            'formatter': 'verbose',
        },
    },
    'loggers': {
        'django': {
            'handlers': ['file', 'console'],
            'level': 'INFO',
            'propagate': True,
        },
        'myapp': {
            'handlers': ['file', 'console'],
            'level': 'DEBUG',
            'propagate': False,
        },
    },
}

# Using logging in code
import logging

logger = logging.getLogger(__name__)

def my_view(request):
    logger.info('User accessed my_view')
    try:
        # some code
        pass
    except Exception as e:
        logger.error(f'Error in my_view: {str(e)}', exc_info=True)

# Install Sentry for error tracking
pip install sentry-sdk

import sentry_sdk
from sentry_sdk.integrations.django import DjangoIntegration

sentry_sdk.init(
    dsn="your-sentry-dsn",
    integrations=[DjangoIntegration()],
    traces_sample_rate=1.0,
)`}]}]}];function hf(){const[w,T]=Je.useState("level1");return R.jsx("div",{className:"space-y-4",children:gf.map(m=>R.jsx(mf,{level:m,isExpanded:w===m.id,onToggle:()=>T(w===m.id?null:m.id)},m.id))})}const Au=Je.createContext(void 0);function yf({children:w}){const[T,m]=Je.useState(()=>{const M=localStorage.getItem("theme");return M||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")});Je.useEffect(()=>{T==="dark"?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark"),localStorage.setItem("theme",T)},[T]);const V=()=>{m(M=>M==="light"?"dark":"light")};return R.jsx(Au.Provider,{value:{theme:T,toggleTheme:V},children:w})}function vf(){const w=Je.useContext(Au);if(w===void 0)throw new Error("useTheme must be used within a ThemeProvider");return w}function _f(){const{theme:w,toggleTheme:T}=vf();return R.jsx("header",{className:"bg-gradient-to-r from-green-600 to-emerald-700 dark:from-green-800 dark:to-emerald-900 text-white shadow-lg transition-colors duration-300",children:R.jsx("div",{className:"container mx-auto px-4 py-6 max-w-7xl",children:R.jsxs("div",{className:"flex items-center justify-between",children:[R.jsxs("div",{className:"flex items-center gap-3",children:[R.jsx(rf,{className:"w-10 h-10"}),R.jsxs("div",{children:[R.jsx("h1",{className:"text-3xl",children:"Django Complete Reference"}),R.jsx("p",{className:"text-green-100 dark:text-green-200 mt-1",children:"From Basics to Production - Interactive Learning Guide"})]})]}),R.jsx("button",{onClick:T,className:"p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-200 backdrop-blur-sm","aria-label":"Toggle theme",children:w==="light"?R.jsx(af,{className:"w-6 h-6"}):R.jsx(cf,{className:"w-6 h-6"})})]})})})}function wf(){return R.jsx(yf,{children:R.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 transition-colors duration-300",children:[R.jsx(_f,{}),R.jsx("main",{className:"container mx-auto px-4 py-8 max-w-7xl",children:R.jsx(hf,{})})]})})}Bd.createRoot(document.getElementById("root")).render(R.jsx(wf,{}));
