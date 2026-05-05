(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const u of a.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();var Af={exports:{}},El={},bf={exports:{}},Re={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p0;function jx(){if(p0)return Re;p0=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),S=Symbol.iterator;function T(B){return B===null||typeof B!="object"?null:(B=S&&B[S]||B["@@iterator"],typeof B=="function"?B:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},V=Object.assign,F={};function j(B,X,Ae){this.props=B,this.context=X,this.refs=F,this.updater=Ae||D}j.prototype.isReactComponent={},j.prototype.setState=function(B,X){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,X,"setState")},j.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function U(){}U.prototype=j.prototype;function $(B,X,Ae){this.props=B,this.context=X,this.refs=F,this.updater=Ae||D}var q=$.prototype=new U;q.constructor=$,V(q,j.prototype),q.isPureReactComponent=!0;var Y=Array.isArray,oe=Object.prototype.hasOwnProperty,re={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function k(B,X,Ae){var be,Pe={},De=null,$e=null;if(X!=null)for(be in X.ref!==void 0&&($e=X.ref),X.key!==void 0&&(De=""+X.key),X)oe.call(X,be)&&!I.hasOwnProperty(be)&&(Pe[be]=X[be]);var Be=arguments.length-2;if(Be===1)Pe.children=Ae;else if(1<Be){for(var Ke=Array(Be),Gt=0;Gt<Be;Gt++)Ke[Gt]=arguments[Gt+2];Pe.children=Ke}if(B&&B.defaultProps)for(be in Be=B.defaultProps,Be)Pe[be]===void 0&&(Pe[be]=Be[be]);return{$$typeof:n,type:B,key:De,ref:$e,props:Pe,_owner:re.current}}function R(B,X){return{$$typeof:n,type:B.type,key:X,ref:B.ref,props:B.props,_owner:B._owner}}function M(B){return typeof B=="object"&&B!==null&&B.$$typeof===n}function b(B){var X={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(Ae){return X[Ae]})}var L=/\/+/g;function A(B,X){return typeof B=="object"&&B!==null&&B.key!=null?b(""+B.key):X.toString(36)}function we(B,X,Ae,be,Pe){var De=typeof B;(De==="undefined"||De==="boolean")&&(B=null);var $e=!1;if(B===null)$e=!0;else switch(De){case"string":case"number":$e=!0;break;case"object":switch(B.$$typeof){case n:case e:$e=!0}}if($e)return $e=B,Pe=Pe($e),B=be===""?"."+A($e,0):be,Y(Pe)?(Ae="",B!=null&&(Ae=B.replace(L,"$&/")+"/"),we(Pe,X,Ae,"",function(Gt){return Gt})):Pe!=null&&(M(Pe)&&(Pe=R(Pe,Ae+(!Pe.key||$e&&$e.key===Pe.key?"":(""+Pe.key).replace(L,"$&/")+"/")+B)),X.push(Pe)),1;if($e=0,be=be===""?".":be+":",Y(B))for(var Be=0;Be<B.length;Be++){De=B[Be];var Ke=be+A(De,Be);$e+=we(De,X,Ae,Ke,Pe)}else if(Ke=T(B),typeof Ke=="function")for(B=Ke.call(B),Be=0;!(De=B.next()).done;)De=De.value,Ke=be+A(De,Be++),$e+=we(De,X,Ae,Ke,Pe);else if(De==="object")throw X=String(B),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.");return $e}function de(B,X,Ae){if(B==null)return B;var be=[],Pe=0;return we(B,be,"","",function(De){return X.call(Ae,De,Pe++)}),be}function Le(B){if(B._status===-1){var X=B._result;X=X(),X.then(function(Ae){(B._status===0||B._status===-1)&&(B._status=1,B._result=Ae)},function(Ae){(B._status===0||B._status===-1)&&(B._status=2,B._result=Ae)}),B._status===-1&&(B._status=0,B._result=X)}if(B._status===1)return B._result.default;throw B._result}var Ve={current:null},se={transition:null},ge={ReactCurrentDispatcher:Ve,ReactCurrentBatchConfig:se,ReactCurrentOwner:re};function ue(){throw Error("act(...) is not supported in production builds of React.")}return Re.Children={map:de,forEach:function(B,X,Ae){de(B,function(){X.apply(this,arguments)},Ae)},count:function(B){var X=0;return de(B,function(){X++}),X},toArray:function(B){return de(B,function(X){return X})||[]},only:function(B){if(!M(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},Re.Component=j,Re.Fragment=t,Re.Profiler=o,Re.PureComponent=$,Re.StrictMode=i,Re.Suspense=m,Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ge,Re.act=ue,Re.cloneElement=function(B,X,Ae){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var be=V({},B.props),Pe=B.key,De=B.ref,$e=B._owner;if(X!=null){if(X.ref!==void 0&&(De=X.ref,$e=re.current),X.key!==void 0&&(Pe=""+X.key),B.type&&B.type.defaultProps)var Be=B.type.defaultProps;for(Ke in X)oe.call(X,Ke)&&!I.hasOwnProperty(Ke)&&(be[Ke]=X[Ke]===void 0&&Be!==void 0?Be[Ke]:X[Ke])}var Ke=arguments.length-2;if(Ke===1)be.children=Ae;else if(1<Ke){Be=Array(Ke);for(var Gt=0;Gt<Ke;Gt++)Be[Gt]=arguments[Gt+2];be.children=Be}return{$$typeof:n,type:B.type,key:Pe,ref:De,props:be,_owner:$e}},Re.createContext=function(B){return B={$$typeof:u,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:a,_context:B},B.Consumer=B},Re.createElement=k,Re.createFactory=function(B){var X=k.bind(null,B);return X.type=B,X},Re.createRef=function(){return{current:null}},Re.forwardRef=function(B){return{$$typeof:h,render:B}},Re.isValidElement=M,Re.lazy=function(B){return{$$typeof:_,_payload:{_status:-1,_result:B},_init:Le}},Re.memo=function(B,X){return{$$typeof:g,type:B,compare:X===void 0?null:X}},Re.startTransition=function(B){var X=se.transition;se.transition={};try{B()}finally{se.transition=X}},Re.unstable_act=ue,Re.useCallback=function(B,X){return Ve.current.useCallback(B,X)},Re.useContext=function(B){return Ve.current.useContext(B)},Re.useDebugValue=function(){},Re.useDeferredValue=function(B){return Ve.current.useDeferredValue(B)},Re.useEffect=function(B,X){return Ve.current.useEffect(B,X)},Re.useId=function(){return Ve.current.useId()},Re.useImperativeHandle=function(B,X,Ae){return Ve.current.useImperativeHandle(B,X,Ae)},Re.useInsertionEffect=function(B,X){return Ve.current.useInsertionEffect(B,X)},Re.useLayoutEffect=function(B,X){return Ve.current.useLayoutEffect(B,X)},Re.useMemo=function(B,X){return Ve.current.useMemo(B,X)},Re.useReducer=function(B,X,Ae){return Ve.current.useReducer(B,X,Ae)},Re.useRef=function(B){return Ve.current.useRef(B)},Re.useState=function(B){return Ve.current.useState(B)},Re.useSyncExternalStore=function(B,X,Ae){return Ve.current.useSyncExternalStore(B,X,Ae)},Re.useTransition=function(){return Ve.current.useTransition()},Re.version="18.3.1",Re}var m0;function zp(){return m0||(m0=1,bf.exports=jx()),bf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g0;function Ox(){if(g0)return El;g0=1;var n=zp(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function u(h,m,g){var _,S={},T=null,D=null;g!==void 0&&(T=""+g),m.key!==void 0&&(T=""+m.key),m.ref!==void 0&&(D=m.ref);for(_ in m)i.call(m,_)&&!a.hasOwnProperty(_)&&(S[_]=m[_]);if(h&&h.defaultProps)for(_ in m=h.defaultProps,m)S[_]===void 0&&(S[_]=m[_]);return{$$typeof:e,type:h,key:T,ref:D,props:S,_owner:o.current}}return El.Fragment=t,El.jsx=u,El.jsxs=u,El}var y0;function Lx(){return y0||(y0=1,Af.exports=Ox()),Af.exports}var f=Lx(),P=zp(),bc={},Rf={exports:{}},rn={},Cf={exports:{}},Pf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function Vx(){return v0||(v0=1,(function(n){function e(se,ge){var ue=se.length;se.push(ge);e:for(;0<ue;){var B=ue-1>>>1,X=se[B];if(0<o(X,ge))se[B]=ge,se[ue]=X,ue=B;else break e}}function t(se){return se.length===0?null:se[0]}function i(se){if(se.length===0)return null;var ge=se[0],ue=se.pop();if(ue!==ge){se[0]=ue;e:for(var B=0,X=se.length,Ae=X>>>1;B<Ae;){var be=2*(B+1)-1,Pe=se[be],De=be+1,$e=se[De];if(0>o(Pe,ue))De<X&&0>o($e,Pe)?(se[B]=$e,se[De]=ue,B=De):(se[B]=Pe,se[be]=ue,B=be);else if(De<X&&0>o($e,ue))se[B]=$e,se[De]=ue,B=De;else break e}}return ge}function o(se,ge){var ue=se.sortIndex-ge.sortIndex;return ue!==0?ue:se.id-ge.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;n.unstable_now=function(){return a.now()}}else{var u=Date,h=u.now();n.unstable_now=function(){return u.now()-h}}var m=[],g=[],_=1,S=null,T=3,D=!1,V=!1,F=!1,j=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,$=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function q(se){for(var ge=t(g);ge!==null;){if(ge.callback===null)i(g);else if(ge.startTime<=se)i(g),ge.sortIndex=ge.expirationTime,e(m,ge);else break;ge=t(g)}}function Y(se){if(F=!1,q(se),!V)if(t(m)!==null)V=!0,Le(oe);else{var ge=t(g);ge!==null&&Ve(Y,ge.startTime-se)}}function oe(se,ge){V=!1,F&&(F=!1,U(k),k=-1),D=!0;var ue=T;try{for(q(ge),S=t(m);S!==null&&(!(S.expirationTime>ge)||se&&!b());){var B=S.callback;if(typeof B=="function"){S.callback=null,T=S.priorityLevel;var X=B(S.expirationTime<=ge);ge=n.unstable_now(),typeof X=="function"?S.callback=X:S===t(m)&&i(m),q(ge)}else i(m);S=t(m)}if(S!==null)var Ae=!0;else{var be=t(g);be!==null&&Ve(Y,be.startTime-ge),Ae=!1}return Ae}finally{S=null,T=ue,D=!1}}var re=!1,I=null,k=-1,R=5,M=-1;function b(){return!(n.unstable_now()-M<R)}function L(){if(I!==null){var se=n.unstable_now();M=se;var ge=!0;try{ge=I(!0,se)}finally{ge?A():(re=!1,I=null)}}else re=!1}var A;if(typeof $=="function")A=function(){$(L)};else if(typeof MessageChannel<"u"){var we=new MessageChannel,de=we.port2;we.port1.onmessage=L,A=function(){de.postMessage(null)}}else A=function(){j(L,0)};function Le(se){I=se,re||(re=!0,A())}function Ve(se,ge){k=j(function(){se(n.unstable_now())},ge)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(se){se.callback=null},n.unstable_continueExecution=function(){V||D||(V=!0,Le(oe))},n.unstable_forceFrameRate=function(se){0>se||125<se?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<se?Math.floor(1e3/se):5},n.unstable_getCurrentPriorityLevel=function(){return T},n.unstable_getFirstCallbackNode=function(){return t(m)},n.unstable_next=function(se){switch(T){case 1:case 2:case 3:var ge=3;break;default:ge=T}var ue=T;T=ge;try{return se()}finally{T=ue}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(se,ge){switch(se){case 1:case 2:case 3:case 4:case 5:break;default:se=3}var ue=T;T=se;try{return ge()}finally{T=ue}},n.unstable_scheduleCallback=function(se,ge,ue){var B=n.unstable_now();switch(typeof ue=="object"&&ue!==null?(ue=ue.delay,ue=typeof ue=="number"&&0<ue?B+ue:B):ue=B,se){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=ue+X,se={id:_++,callback:ge,priorityLevel:se,startTime:ue,expirationTime:X,sortIndex:-1},ue>B?(se.sortIndex=ue,e(g,se),t(m)===null&&se===t(g)&&(F?(U(k),k=-1):F=!0,Ve(Y,ue-B))):(se.sortIndex=X,e(m,se),V||D||(V=!0,Le(oe))),se},n.unstable_shouldYield=b,n.unstable_wrapCallback=function(se){var ge=T;return function(){var ue=T;T=ge;try{return se.apply(this,arguments)}finally{T=ue}}}})(Pf)),Pf}var _0;function Bx(){return _0||(_0=1,Cf.exports=Vx()),Cf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w0;function Ux(){if(w0)return rn;w0=1;var n=zp(),e=Bx();function t(r){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+r,l=1;l<arguments.length;l++)s+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+r+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function a(r,s){u(r,s),u(r+"Capture",s)}function u(r,s){for(o[r]=s,r=0;r<s.length;r++)i.add(s[r])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},S={};function T(r){return m.call(S,r)?!0:m.call(_,r)?!1:g.test(r)?S[r]=!0:(_[r]=!0,!1)}function D(r,s,l,d){if(l!==null&&l.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return d?!1:l!==null?!l.acceptsBooleans:(r=r.toLowerCase().slice(0,5),r!=="data-"&&r!=="aria-");default:return!1}}function V(r,s,l,d){if(s===null||typeof s>"u"||D(r,s,l,d))return!0;if(d)return!1;if(l!==null)switch(l.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function F(r,s,l,d,p,y,E){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=d,this.attributeNamespace=p,this.mustUseProperty=l,this.propertyName=r,this.type=s,this.sanitizeURL=y,this.removeEmptyString=E}var j={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(r){j[r]=new F(r,0,!1,r,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(r){var s=r[0];j[s]=new F(s,1,!1,r[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(r){j[r]=new F(r,2,!1,r.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(r){j[r]=new F(r,2,!1,r,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(r){j[r]=new F(r,3,!1,r.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(r){j[r]=new F(r,3,!0,r,null,!1,!1)}),["capture","download"].forEach(function(r){j[r]=new F(r,4,!1,r,null,!1,!1)}),["cols","rows","size","span"].forEach(function(r){j[r]=new F(r,6,!1,r,null,!1,!1)}),["rowSpan","start"].forEach(function(r){j[r]=new F(r,5,!1,r.toLowerCase(),null,!1,!1)});var U=/[\-:]([a-z])/g;function $(r){return r[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(r){var s=r.replace(U,$);j[s]=new F(s,1,!1,r,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(r){var s=r.replace(U,$);j[s]=new F(s,1,!1,r,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(r){var s=r.replace(U,$);j[s]=new F(s,1,!1,r,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(r){j[r]=new F(r,1,!1,r.toLowerCase(),null,!1,!1)}),j.xlinkHref=new F("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(r){j[r]=new F(r,1,!1,r.toLowerCase(),null,!0,!0)});function q(r,s,l,d){var p=j.hasOwnProperty(s)?j[s]:null;(p!==null?p.type!==0:d||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(V(s,l,p,d)&&(l=null),d||p===null?T(s)&&(l===null?r.removeAttribute(s):r.setAttribute(s,""+l)):p.mustUseProperty?r[p.propertyName]=l===null?p.type===3?!1:"":l:(s=p.attributeName,d=p.attributeNamespace,l===null?r.removeAttribute(s):(p=p.type,l=p===3||p===4&&l===!0?"":""+l,d?r.setAttributeNS(d,s,l):r.setAttribute(s,l))))}var Y=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,oe=Symbol.for("react.element"),re=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),M=Symbol.for("react.provider"),b=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),A=Symbol.for("react.suspense"),we=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),Le=Symbol.for("react.lazy"),Ve=Symbol.for("react.offscreen"),se=Symbol.iterator;function ge(r){return r===null||typeof r!="object"?null:(r=se&&r[se]||r["@@iterator"],typeof r=="function"?r:null)}var ue=Object.assign,B;function X(r){if(B===void 0)try{throw Error()}catch(l){var s=l.stack.trim().match(/\n( *(at )?)/);B=s&&s[1]||""}return`
`+B+r}var Ae=!1;function be(r,s){if(!r||Ae)return"";Ae=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(K){var d=K}Reflect.construct(r,[],s)}else{try{s.call()}catch(K){d=K}r.call(s.prototype)}else{try{throw Error()}catch(K){d=K}r()}}catch(K){if(K&&d&&typeof K.stack=="string"){for(var p=K.stack.split(`
`),y=d.stack.split(`
`),E=p.length-1,C=y.length-1;1<=E&&0<=C&&p[E]!==y[C];)C--;for(;1<=E&&0<=C;E--,C--)if(p[E]!==y[C]){if(E!==1||C!==1)do if(E--,C--,0>C||p[E]!==y[C]){var N=`
`+p[E].replace(" at new "," at ");return r.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",r.displayName)),N}while(1<=E&&0<=C);break}}}finally{Ae=!1,Error.prepareStackTrace=l}return(r=r?r.displayName||r.name:"")?X(r):""}function Pe(r){switch(r.tag){case 5:return X(r.type);case 16:return X("Lazy");case 13:return X("Suspense");case 19:return X("SuspenseList");case 0:case 2:case 15:return r=be(r.type,!1),r;case 11:return r=be(r.type.render,!1),r;case 1:return r=be(r.type,!0),r;default:return""}}function De(r){if(r==null)return null;if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case I:return"Fragment";case re:return"Portal";case R:return"Profiler";case k:return"StrictMode";case A:return"Suspense";case we:return"SuspenseList"}if(typeof r=="object")switch(r.$$typeof){case b:return(r.displayName||"Context")+".Consumer";case M:return(r._context.displayName||"Context")+".Provider";case L:var s=r.render;return r=r.displayName,r||(r=s.displayName||s.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case de:return s=r.displayName||null,s!==null?s:De(r.type)||"Memo";case Le:s=r._payload,r=r._init;try{return De(r(s))}catch{}}return null}function $e(r){var s=r.type;switch(r.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return r=s.render,r=r.displayName||r.name||"",s.displayName||(r!==""?"ForwardRef("+r+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return De(s);case 8:return s===k?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Be(r){switch(typeof r){case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function Ke(r){var s=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Gt(r){var s=Ke(r)?"checked":"value",l=Object.getOwnPropertyDescriptor(r.constructor.prototype,s),d=""+r[s];if(!r.hasOwnProperty(s)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,y=l.set;return Object.defineProperty(r,s,{configurable:!0,get:function(){return p.call(this)},set:function(E){d=""+E,y.call(this,E)}}),Object.defineProperty(r,s,{enumerable:l.enumerable}),{getValue:function(){return d},setValue:function(E){d=""+E},stopTracking:function(){r._valueTracker=null,delete r[s]}}}}function lo(r){r._valueTracker||(r._valueTracker=Gt(r))}function Aa(r){if(!r)return!1;var s=r._valueTracker;if(!s)return!0;var l=s.getValue(),d="";return r&&(d=Ke(r)?r.checked?"true":"false":r.value),r=d,r!==l?(s.setValue(r),!0):!1}function hi(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}function uo(r,s){var l=s.checked;return ue({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??r._wrapperState.initialChecked})}function fu(r,s){var l=s.defaultValue==null?"":s.defaultValue,d=s.checked!=null?s.checked:s.defaultChecked;l=Be(s.value!=null?s.value:l),r._wrapperState={initialChecked:d,initialValue:l,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function co(r,s){s=s.checked,s!=null&&q(r,"checked",s,!1)}function us(r,s){co(r,s);var l=Be(s.value),d=s.type;if(l!=null)d==="number"?(l===0&&r.value===""||r.value!=l)&&(r.value=""+l):r.value!==""+l&&(r.value=""+l);else if(d==="submit"||d==="reset"){r.removeAttribute("value");return}s.hasOwnProperty("value")?yt(r,s.type,l):s.hasOwnProperty("defaultValue")&&yt(r,s.type,Be(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(r.defaultChecked=!!s.defaultChecked)}function ba(r,s,l){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var d=s.type;if(!(d!=="submit"&&d!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+r._wrapperState.initialValue,l||s===r.value||(r.value=s),r.defaultValue=s}l=r.name,l!==""&&(r.name=""),r.defaultChecked=!!r._wrapperState.initialChecked,l!==""&&(r.name=l)}function yt(r,s,l){(s!=="number"||hi(r.ownerDocument)!==r)&&(l==null?r.defaultValue=""+r._wrapperState.initialValue:r.defaultValue!==""+l&&(r.defaultValue=""+l))}var ft=Array.isArray;function Mn(r,s,l,d){if(r=r.options,s){s={};for(var p=0;p<l.length;p++)s["$"+l[p]]=!0;for(l=0;l<r.length;l++)p=s.hasOwnProperty("$"+r[l].value),r[l].selected!==p&&(r[l].selected=p),p&&d&&(r[l].defaultSelected=!0)}else{for(l=""+Be(l),s=null,p=0;p<r.length;p++){if(r[p].value===l){r[p].selected=!0,d&&(r[p].defaultSelected=!0);return}s!==null||r[p].disabled||(s=r[p])}s!==null&&(s.selected=!0)}}function Ra(r,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return ue({},s,{value:void 0,defaultValue:void 0,children:""+r._wrapperState.initialValue})}function Ca(r,s){var l=s.value;if(l==null){if(l=s.children,s=s.defaultValue,l!=null){if(s!=null)throw Error(t(92));if(ft(l)){if(1<l.length)throw Error(t(93));l=l[0]}s=l}s==null&&(s=""),l=s}r._wrapperState={initialValue:Be(l)}}function pu(r,s){var l=Be(s.value),d=Be(s.defaultValue);l!=null&&(l=""+l,l!==r.value&&(r.value=l),s.defaultValue==null&&r.defaultValue!==l&&(r.defaultValue=l)),d!=null&&(r.defaultValue=""+d)}function fi(r){var s=r.textContent;s===r._wrapperState.initialValue&&s!==""&&s!==null&&(r.value=s)}function Pa(r){switch(r){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ho(r,s){return r==null||r==="http://www.w3.org/1999/xhtml"?Pa(s):r==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":r}var pi,mu=(function(r){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,l,d,p){MSApp.execUnsafeLocalFunction(function(){return r(s,l,d,p)})}:r})(function(r,s){if(r.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in r)r.innerHTML=s;else{for(pi=pi||document.createElement("div"),pi.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=pi.firstChild;r.firstChild;)r.removeChild(r.firstChild);for(;s.firstChild;)r.appendChild(s.firstChild)}});function cs(r,s){if(s){var l=r.firstChild;if(l&&l===r.lastChild&&l.nodeType===3){l.nodeValue=s;return}}r.textContent=s}var mi={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},gu=["Webkit","ms","Moz","O"];Object.keys(mi).forEach(function(r){gu.forEach(function(s){s=s+r.charAt(0).toUpperCase()+r.substring(1),mi[s]=mi[r]})});function gi(r,s,l){return s==null||typeof s=="boolean"||s===""?"":l||typeof s!="number"||s===0||mi.hasOwnProperty(r)&&mi[r]?(""+s).trim():s+"px"}function fo(r,s){r=r.style;for(var l in s)if(s.hasOwnProperty(l)){var d=l.indexOf("--")===0,p=gi(l,s[l],d);l==="float"&&(l="cssFloat"),d?r.setProperty(l,p):r[l]=p}}var Da=ue({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function jn(r,s){if(s){if(Da[r]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,r));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function po(r,s){if(r.indexOf("-")===-1)return typeof s.is=="string";switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yi=null;function mo(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var Fr=null,Nr=null,at=null;function Fa(r){if(r=ol(r)){if(typeof Fr!="function")throw Error(t(280));var s=r.stateNode;s&&(s=Wu(s),Fr(r.stateNode,r.type,s))}}function vi(r){Nr?at?at.push(r):at=[r]:Nr=r}function _i(){if(Nr){var r=Nr,s=at;if(at=Nr=null,Fa(r),s)for(r=0;r<s.length;r++)Fa(s[r])}}function yu(r,s){return r(s)}function vu(){}var rr=!1;function _u(r,s,l){if(rr)return r(s,l);rr=!0;try{return yu(r,s,l)}finally{rr=!1,(Nr!==null||at!==null)&&(vu(),_i())}}function ds(r,s){var l=r.stateNode;if(l===null)return null;var d=Wu(l);if(d===null)return null;l=d[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(r=r.type,d=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!d;break e;default:r=!1}if(r)return null;if(l&&typeof l!="function")throw Error(t(231,s,typeof l));return l}var wi=!1;if(h)try{var Ei={};Object.defineProperty(Ei,"passive",{get:function(){wi=!0}}),window.addEventListener("test",Ei,Ei),window.removeEventListener("test",Ei,Ei)}catch{wi=!1}function wu(r,s,l,d,p,y,E,C,N){var K=Array.prototype.slice.call(arguments,3);try{s.apply(l,K)}catch(ee){this.onError(ee)}}var Mr=!1,ir=null,go=!1,Tn=null,Eu={onError:function(r){Mr=!0,ir=r}};function Su(r,s,l,d,p,y,E,C,N){Mr=!1,ir=null,wu.apply(Eu,arguments)}function Na(r,s,l,d,p,y,E,C,N){if(Su.apply(this,arguments),Mr){if(Mr){var K=ir;Mr=!1,ir=null}else throw Error(t(198));go||(go=!0,Tn=K)}}function On(r){var s=r,l=r;if(r.alternate)for(;s.return;)s=s.return;else{r=s;do s=r,(s.flags&4098)!==0&&(l=s.return),r=s.return;while(r)}return s.tag===3?l:null}function Ma(r){if(r.tag===13){var s=r.memoizedState;if(s===null&&(r=r.alternate,r!==null&&(s=r.memoizedState)),s!==null)return s.dehydrated}return null}function xu(r){if(On(r)!==r)throw Error(t(188))}function Tu(r){var s=r.alternate;if(!s){if(s=On(r),s===null)throw Error(t(188));return s!==r?null:r}for(var l=r,d=s;;){var p=l.return;if(p===null)break;var y=p.alternate;if(y===null){if(d=p.return,d!==null){l=d;continue}break}if(p.child===y.child){for(y=p.child;y;){if(y===l)return xu(p),r;if(y===d)return xu(p),s;y=y.sibling}throw Error(t(188))}if(l.return!==d.return)l=p,d=y;else{for(var E=!1,C=p.child;C;){if(C===l){E=!0,l=p,d=y;break}if(C===d){E=!0,d=p,l=y;break}C=C.sibling}if(!E){for(C=y.child;C;){if(C===l){E=!0,l=y,d=p;break}if(C===d){E=!0,d=y,l=p;break}C=C.sibling}if(!E)throw Error(t(189))}}if(l.alternate!==d)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?r:s}function Iu(r){return r=Tu(r),r!==null?hs(r):null}function hs(r){if(r.tag===5||r.tag===6)return r;for(r=r.child;r!==null;){var s=hs(r);if(s!==null)return s;r=r.sibling}return null}var ja=e.unstable_scheduleCallback,yo=e.unstable_cancelCallback,fs=e.unstable_shouldYield,jr=e.unstable_requestPaint,Xe=e.unstable_now,rh=e.unstable_getCurrentPriorityLevel,vo=e.unstable_ImmediatePriority,Oa=e.unstable_UserBlockingPriority,ps=e.unstable_NormalPriority,La=e.unstable_LowPriority,_o=e.unstable_IdlePriority,ms=null,un=null;function ku(r){if(un&&typeof un.onCommitFiberRoot=="function")try{un.onCommitFiberRoot(ms,r,void 0,(r.current.flags&128)===128)}catch{}}var cn=Math.clz32?Math.clz32:gs,sr=Math.log,In=Math.LN2;function gs(r){return r>>>=0,r===0?32:31-(sr(r)/In|0)|0}var or=64,Si=4194304;function We(r){switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return r&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return r}}function Or(r,s){var l=r.pendingLanes;if(l===0)return 0;var d=0,p=r.suspendedLanes,y=r.pingedLanes,E=l&268435455;if(E!==0){var C=E&~p;C!==0?d=We(C):(y&=E,y!==0&&(d=We(y)))}else E=l&~p,E!==0?d=We(E):y!==0&&(d=We(y));if(d===0)return 0;if(s!==0&&s!==d&&(s&p)===0&&(p=d&-d,y=s&-s,p>=y||p===16&&(y&4194240)!==0))return s;if((d&4)!==0&&(d|=l&16),s=r.entangledLanes,s!==0)for(r=r.entanglements,s&=d;0<s;)l=31-cn(s),p=1<<l,d|=r[l],s&=~p;return d}function ys(r,s){switch(r){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vs(r,s){for(var l=r.suspendedLanes,d=r.pingedLanes,p=r.expirationTimes,y=r.pendingLanes;0<y;){var E=31-cn(y),C=1<<E,N=p[E];N===-1?((C&l)===0||(C&d)!==0)&&(p[E]=ys(C,s)):N<=s&&(r.expiredLanes|=C),y&=~C}}function Va(r){return r=r.pendingLanes&-1073741825,r!==0?r:r&1073741824?1073741824:0}function Ba(){var r=or;return or<<=1,(or&4194240)===0&&(or=64),r}function Ua(r){for(var s=[],l=0;31>l;l++)s.push(r);return s}function _s(r,s,l){r.pendingLanes|=s,s!==536870912&&(r.suspendedLanes=0,r.pingedLanes=0),r=r.eventTimes,s=31-cn(s),r[s]=l}function ih(r,s){var l=r.pendingLanes&~s;r.pendingLanes=s,r.suspendedLanes=0,r.pingedLanes=0,r.expiredLanes&=s,r.mutableReadLanes&=s,r.entangledLanes&=s,s=r.entanglements;var d=r.eventTimes;for(r=r.expirationTimes;0<l;){var p=31-cn(l),y=1<<p;s[p]=0,d[p]=-1,r[p]=-1,l&=~y}}function za(r,s){var l=r.entangledLanes|=s;for(r=r.entanglements;l;){var d=31-cn(l),p=1<<d;p&s|r[d]&s&&(r[d]|=s),l&=~p}}var je=0;function ar(r){return r&=-r,1<r?4<r?(r&268435455)!==0?16:536870912:4:1}var Wa,wo,$a,Ha,qa,lr=!1,Eo=[],ur=null,cr=null,Ct=null,ws=new Map,Lr=new Map,dn=[],Au="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xi(r,s){switch(r){case"focusin":case"focusout":ur=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":Ct=null;break;case"pointerover":case"pointerout":ws.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Lr.delete(s.pointerId)}}function Ln(r,s,l,d,p,y){return r===null||r.nativeEvent!==y?(r={blockedOn:s,domEventName:l,eventSystemFlags:d,nativeEvent:y,targetContainers:[p]},s!==null&&(s=ol(s),s!==null&&wo(s)),r):(r.eventSystemFlags|=d,s=r.targetContainers,p!==null&&s.indexOf(p)===-1&&s.push(p),r)}function bu(r,s,l,d,p){switch(s){case"focusin":return ur=Ln(ur,r,s,l,d,p),!0;case"dragenter":return cr=Ln(cr,r,s,l,d,p),!0;case"mouseover":return Ct=Ln(Ct,r,s,l,d,p),!0;case"pointerover":var y=p.pointerId;return ws.set(y,Ln(ws.get(y)||null,r,s,l,d,p)),!0;case"gotpointercapture":return y=p.pointerId,Lr.set(y,Ln(Lr.get(y)||null,r,s,l,d,p)),!0}return!1}function So(r){var s=Ts(r.target);if(s!==null){var l=On(s);if(l!==null){if(s=l.tag,s===13){if(s=Ma(l),s!==null){r.blockedOn=s,qa(r.priority,function(){$a(l)});return}}else if(s===3&&l.stateNode.current.memoizedState.isDehydrated){r.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}r.blockedOn=null}function Ge(r){if(r.blockedOn!==null)return!1;for(var s=r.targetContainers;0<s.length;){var l=xo(r.domEventName,r.eventSystemFlags,s[0],r.nativeEvent);if(l===null){l=r.nativeEvent;var d=new l.constructor(l.type,l);yi=d,l.target.dispatchEvent(d),yi=null}else return s=ol(l),s!==null&&wo(s),r.blockedOn=l,!1;s.shift()}return!0}function Ru(r,s,l){Ge(r)&&l.delete(s)}function sh(){lr=!1,ur!==null&&Ge(ur)&&(ur=null),cr!==null&&Ge(cr)&&(cr=null),Ct!==null&&Ge(Ct)&&(Ct=null),ws.forEach(Ru),Lr.forEach(Ru)}function Ti(r,s){r.blockedOn===s&&(r.blockedOn=null,lr||(lr=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,sh)))}function Ii(r){function s(p){return Ti(p,r)}if(0<Eo.length){Ti(Eo[0],r);for(var l=1;l<Eo.length;l++){var d=Eo[l];d.blockedOn===r&&(d.blockedOn=null)}}for(ur!==null&&Ti(ur,r),cr!==null&&Ti(cr,r),Ct!==null&&Ti(Ct,r),ws.forEach(s),Lr.forEach(s),l=0;l<dn.length;l++)d=dn[l],d.blockedOn===r&&(d.blockedOn=null);for(;0<dn.length&&(l=dn[0],l.blockedOn===null);)So(l),l.blockedOn===null&&dn.shift()}var Vr=Y.ReactCurrentBatchConfig,Br=!0;function dr(r,s,l,d){var p=je,y=Vr.transition;Vr.transition=null;try{je=1,Ka(r,s,l,d)}finally{je=p,Vr.transition=y}}function Cu(r,s,l,d){var p=je,y=Vr.transition;Vr.transition=null;try{je=4,Ka(r,s,l,d)}finally{je=p,Vr.transition=y}}function Ka(r,s,l,d){if(Br){var p=xo(r,s,l,d);if(p===null)gh(r,s,d,hr,l),xi(r,d);else if(bu(p,r,s,l,d))d.stopPropagation();else if(xi(r,d),s&4&&-1<Au.indexOf(r)){for(;p!==null;){var y=ol(p);if(y!==null&&Wa(y),y=xo(r,s,l,d),y===null&&gh(r,s,d,hr,l),y===p)break;p=y}p!==null&&d.stopPropagation()}else gh(r,s,d,null,l)}}var hr=null;function xo(r,s,l,d){if(hr=null,r=mo(d),r=Ts(r),r!==null)if(s=On(r),s===null)r=null;else if(l=s.tag,l===13){if(r=Ma(s),r!==null)return r;r=null}else if(l===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;r=null}else s!==r&&(r=null);return hr=r,null}function To(r){switch(r){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(rh()){case vo:return 1;case Oa:return 4;case ps:case La:return 16;case _o:return 536870912;default:return 16}default:return 16}}var hn=null,Io=null,Ur=null;function Pu(){if(Ur)return Ur;var r,s=Io,l=s.length,d,p="value"in hn?hn.value:hn.textContent,y=p.length;for(r=0;r<l&&s[r]===p[r];r++);var E=l-r;for(d=1;d<=E&&s[l-d]===p[y-d];d++);return Ur=p.slice(r,1<d?1-d:void 0)}function Es(r){var s=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&s===13&&(r=13)):r=s,r===10&&(r=13),32<=r||r===13?r:0}function fr(){return!0}function Ga(){return!1}function Ot(r){function s(l,d,p,y,E){this._reactName=l,this._targetInst=p,this.type=d,this.nativeEvent=y,this.target=E,this.currentTarget=null;for(var C in r)r.hasOwnProperty(C)&&(l=r[C],this[C]=l?l(y):y[C]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?fr:Ga,this.isPropagationStopped=Ga,this}return ue(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=fr)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=fr)},persist:function(){},isPersistent:fr}),s}var pr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ss=Ot(pr),ki=ue({},pr,{view:0,detail:0}),ko=Ot(ki),Ao,bo,fn,xs=ue({},ki,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ie,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==fn&&(fn&&r.type==="mousemove"?(Ao=r.screenX-fn.screenX,bo=r.screenY-fn.screenY):bo=Ao=0,fn=r),Ao)},movementY:function(r){return"movementY"in r?r.movementY:bo}}),Qa=Ot(xs),Du=ue({},xs,{dataTransfer:0}),Fu=Ot(Du),Ro=ue({},ki,{relatedTarget:0}),Pt=Ot(Ro),Nu=ue({},pr,{animationName:0,elapsedTime:0,pseudoElement:0}),Mu=Ot(Nu),Ai=ue({},pr,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),c=Ot(Ai),v=ue({},pr,{data:0}),w=Ot(v),x={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},W={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},G={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ie(r){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(r):(r=G[r])?!!s[r]:!1}function Ie(){return ie}var pt=ue({},ki,{key:function(r){if(r.key){var s=x[r.key]||r.key;if(s!=="Unidentified")return s}return r.type==="keypress"?(r=Es(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?W[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ie,charCode:function(r){return r.type==="keypress"?Es(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?Es(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),qe=Ot(pt),vt=ue({},xs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pn=Ot(vt),zr=ue({},ki,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ie}),mr=Ot(zr),gr=ue({},pr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Co=Ot(gr),Ja=ue({},xs,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),CS=Ot(Ja),PS=[9,13,27,32],oh=h&&"CompositionEvent"in window,Ya=null;h&&"documentMode"in document&&(Ya=document.documentMode);var DS=h&&"TextEvent"in window&&!Ya,og=h&&(!oh||Ya&&8<Ya&&11>=Ya),ag=" ",lg=!1;function ug(r,s){switch(r){case"keyup":return PS.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cg(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var Po=!1;function FS(r,s){switch(r){case"compositionend":return cg(s);case"keypress":return s.which!==32?null:(lg=!0,ag);case"textInput":return r=s.data,r===ag&&lg?null:r;default:return null}}function NS(r,s){if(Po)return r==="compositionend"||!oh&&ug(r,s)?(r=Pu(),Ur=Io=hn=null,Po=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return og&&s.locale!=="ko"?null:s.data;default:return null}}var MS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dg(r){var s=r&&r.nodeName&&r.nodeName.toLowerCase();return s==="input"?!!MS[r.type]:s==="textarea"}function hg(r,s,l,d){vi(d),s=Bu(s,"onChange"),0<s.length&&(l=new Ss("onChange","change",null,l,d),r.push({event:l,listeners:s}))}var Xa=null,Za=null;function jS(r){Cg(r,0)}function ju(r){var s=jo(r);if(Aa(s))return r}function OS(r,s){if(r==="change")return s}var fg=!1;if(h){var ah;if(h){var lh="oninput"in document;if(!lh){var pg=document.createElement("div");pg.setAttribute("oninput","return;"),lh=typeof pg.oninput=="function"}ah=lh}else ah=!1;fg=ah&&(!document.documentMode||9<document.documentMode)}function mg(){Xa&&(Xa.detachEvent("onpropertychange",gg),Za=Xa=null)}function gg(r){if(r.propertyName==="value"&&ju(Za)){var s=[];hg(s,Za,r,mo(r)),_u(jS,s)}}function LS(r,s,l){r==="focusin"?(mg(),Xa=s,Za=l,Xa.attachEvent("onpropertychange",gg)):r==="focusout"&&mg()}function VS(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return ju(Za)}function BS(r,s){if(r==="click")return ju(s)}function US(r,s){if(r==="input"||r==="change")return ju(s)}function zS(r,s){return r===s&&(r!==0||1/r===1/s)||r!==r&&s!==s}var Vn=typeof Object.is=="function"?Object.is:zS;function el(r,s){if(Vn(r,s))return!0;if(typeof r!="object"||r===null||typeof s!="object"||s===null)return!1;var l=Object.keys(r),d=Object.keys(s);if(l.length!==d.length)return!1;for(d=0;d<l.length;d++){var p=l[d];if(!m.call(s,p)||!Vn(r[p],s[p]))return!1}return!0}function yg(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function vg(r,s){var l=yg(r);r=0;for(var d;l;){if(l.nodeType===3){if(d=r+l.textContent.length,r<=s&&d>=s)return{node:l,offset:s-r};r=d}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=yg(l)}}function _g(r,s){return r&&s?r===s?!0:r&&r.nodeType===3?!1:s&&s.nodeType===3?_g(r,s.parentNode):"contains"in r?r.contains(s):r.compareDocumentPosition?!!(r.compareDocumentPosition(s)&16):!1:!1}function wg(){for(var r=window,s=hi();s instanceof r.HTMLIFrameElement;){try{var l=typeof s.contentWindow.location.href=="string"}catch{l=!1}if(l)r=s.contentWindow;else break;s=hi(r.document)}return s}function uh(r){var s=r&&r.nodeName&&r.nodeName.toLowerCase();return s&&(s==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||s==="textarea"||r.contentEditable==="true")}function WS(r){var s=wg(),l=r.focusedElem,d=r.selectionRange;if(s!==l&&l&&l.ownerDocument&&_g(l.ownerDocument.documentElement,l)){if(d!==null&&uh(l)){if(s=d.start,r=d.end,r===void 0&&(r=s),"selectionStart"in l)l.selectionStart=s,l.selectionEnd=Math.min(r,l.value.length);else if(r=(s=l.ownerDocument||document)&&s.defaultView||window,r.getSelection){r=r.getSelection();var p=l.textContent.length,y=Math.min(d.start,p);d=d.end===void 0?y:Math.min(d.end,p),!r.extend&&y>d&&(p=d,d=y,y=p),p=vg(l,y);var E=vg(l,d);p&&E&&(r.rangeCount!==1||r.anchorNode!==p.node||r.anchorOffset!==p.offset||r.focusNode!==E.node||r.focusOffset!==E.offset)&&(s=s.createRange(),s.setStart(p.node,p.offset),r.removeAllRanges(),y>d?(r.addRange(s),r.extend(E.node,E.offset)):(s.setEnd(E.node,E.offset),r.addRange(s)))}}for(s=[],r=l;r=r.parentNode;)r.nodeType===1&&s.push({element:r,left:r.scrollLeft,top:r.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<s.length;l++)r=s[l],r.element.scrollLeft=r.left,r.element.scrollTop=r.top}}var $S=h&&"documentMode"in document&&11>=document.documentMode,Do=null,ch=null,tl=null,dh=!1;function Eg(r,s,l){var d=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;dh||Do==null||Do!==hi(d)||(d=Do,"selectionStart"in d&&uh(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),tl&&el(tl,d)||(tl=d,d=Bu(ch,"onSelect"),0<d.length&&(s=new Ss("onSelect","select",null,s,l),r.push({event:s,listeners:d}),s.target=Do)))}function Ou(r,s){var l={};return l[r.toLowerCase()]=s.toLowerCase(),l["Webkit"+r]="webkit"+s,l["Moz"+r]="moz"+s,l}var Fo={animationend:Ou("Animation","AnimationEnd"),animationiteration:Ou("Animation","AnimationIteration"),animationstart:Ou("Animation","AnimationStart"),transitionend:Ou("Transition","TransitionEnd")},hh={},Sg={};h&&(Sg=document.createElement("div").style,"AnimationEvent"in window||(delete Fo.animationend.animation,delete Fo.animationiteration.animation,delete Fo.animationstart.animation),"TransitionEvent"in window||delete Fo.transitionend.transition);function Lu(r){if(hh[r])return hh[r];if(!Fo[r])return r;var s=Fo[r],l;for(l in s)if(s.hasOwnProperty(l)&&l in Sg)return hh[r]=s[l];return r}var xg=Lu("animationend"),Tg=Lu("animationiteration"),Ig=Lu("animationstart"),kg=Lu("transitionend"),Ag=new Map,bg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function bi(r,s){Ag.set(r,s),a(s,[r])}for(var fh=0;fh<bg.length;fh++){var ph=bg[fh],HS=ph.toLowerCase(),qS=ph[0].toUpperCase()+ph.slice(1);bi(HS,"on"+qS)}bi(xg,"onAnimationEnd"),bi(Tg,"onAnimationIteration"),bi(Ig,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(kg,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),KS=new Set("cancel close invalid load scroll toggle".split(" ").concat(nl));function Rg(r,s,l){var d=r.type||"unknown-event";r.currentTarget=l,Na(d,s,void 0,r),r.currentTarget=null}function Cg(r,s){s=(s&4)!==0;for(var l=0;l<r.length;l++){var d=r[l],p=d.event;d=d.listeners;e:{var y=void 0;if(s)for(var E=d.length-1;0<=E;E--){var C=d[E],N=C.instance,K=C.currentTarget;if(C=C.listener,N!==y&&p.isPropagationStopped())break e;Rg(p,C,K),y=N}else for(E=0;E<d.length;E++){if(C=d[E],N=C.instance,K=C.currentTarget,C=C.listener,N!==y&&p.isPropagationStopped())break e;Rg(p,C,K),y=N}}}if(go)throw r=Tn,go=!1,Tn=null,r}function Ze(r,s){var l=s[Sh];l===void 0&&(l=s[Sh]=new Set);var d=r+"__bubble";l.has(d)||(Pg(s,r,2,!1),l.add(d))}function mh(r,s,l){var d=0;s&&(d|=4),Pg(l,r,d,s)}var Vu="_reactListening"+Math.random().toString(36).slice(2);function rl(r){if(!r[Vu]){r[Vu]=!0,i.forEach(function(l){l!=="selectionchange"&&(KS.has(l)||mh(l,!1,r),mh(l,!0,r))});var s=r.nodeType===9?r:r.ownerDocument;s===null||s[Vu]||(s[Vu]=!0,mh("selectionchange",!1,s))}}function Pg(r,s,l,d){switch(To(s)){case 1:var p=dr;break;case 4:p=Cu;break;default:p=Ka}l=p.bind(null,s,l,r),p=void 0,!wi||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(p=!0),d?p!==void 0?r.addEventListener(s,l,{capture:!0,passive:p}):r.addEventListener(s,l,!0):p!==void 0?r.addEventListener(s,l,{passive:p}):r.addEventListener(s,l,!1)}function gh(r,s,l,d,p){var y=d;if((s&1)===0&&(s&2)===0&&d!==null)e:for(;;){if(d===null)return;var E=d.tag;if(E===3||E===4){var C=d.stateNode.containerInfo;if(C===p||C.nodeType===8&&C.parentNode===p)break;if(E===4)for(E=d.return;E!==null;){var N=E.tag;if((N===3||N===4)&&(N=E.stateNode.containerInfo,N===p||N.nodeType===8&&N.parentNode===p))return;E=E.return}for(;C!==null;){if(E=Ts(C),E===null)return;if(N=E.tag,N===5||N===6){d=y=E;continue e}C=C.parentNode}}d=d.return}_u(function(){var K=y,ee=mo(l),te=[];e:{var Z=Ag.get(r);if(Z!==void 0){var le=Ss,fe=r;switch(r){case"keypress":if(Es(l)===0)break e;case"keydown":case"keyup":le=qe;break;case"focusin":fe="focus",le=Pt;break;case"focusout":fe="blur",le=Pt;break;case"beforeblur":case"afterblur":le=Pt;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=Qa;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=Fu;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=mr;break;case xg:case Tg:case Ig:le=Mu;break;case kg:le=Co;break;case"scroll":le=ko;break;case"wheel":le=CS;break;case"copy":case"cut":case"paste":le=c;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=pn}var pe=(s&4)!==0,mt=!pe&&r==="scroll",z=pe?Z!==null?Z+"Capture":null:Z;pe=[];for(var O=K,H;O!==null;){H=O;var ne=H.stateNode;if(H.tag===5&&ne!==null&&(H=ne,z!==null&&(ne=ds(O,z),ne!=null&&pe.push(il(O,ne,H)))),mt)break;O=O.return}0<pe.length&&(Z=new le(Z,fe,null,l,ee),te.push({event:Z,listeners:pe}))}}if((s&7)===0){e:{if(Z=r==="mouseover"||r==="pointerover",le=r==="mouseout"||r==="pointerout",Z&&l!==yi&&(fe=l.relatedTarget||l.fromElement)&&(Ts(fe)||fe[Wr]))break e;if((le||Z)&&(Z=ee.window===ee?ee:(Z=ee.ownerDocument)?Z.defaultView||Z.parentWindow:window,le?(fe=l.relatedTarget||l.toElement,le=K,fe=fe?Ts(fe):null,fe!==null&&(mt=On(fe),fe!==mt||fe.tag!==5&&fe.tag!==6)&&(fe=null)):(le=null,fe=K),le!==fe)){if(pe=Qa,ne="onMouseLeave",z="onMouseEnter",O="mouse",(r==="pointerout"||r==="pointerover")&&(pe=pn,ne="onPointerLeave",z="onPointerEnter",O="pointer"),mt=le==null?Z:jo(le),H=fe==null?Z:jo(fe),Z=new pe(ne,O+"leave",le,l,ee),Z.target=mt,Z.relatedTarget=H,ne=null,Ts(ee)===K&&(pe=new pe(z,O+"enter",fe,l,ee),pe.target=H,pe.relatedTarget=mt,ne=pe),mt=ne,le&&fe)t:{for(pe=le,z=fe,O=0,H=pe;H;H=No(H))O++;for(H=0,ne=z;ne;ne=No(ne))H++;for(;0<O-H;)pe=No(pe),O--;for(;0<H-O;)z=No(z),H--;for(;O--;){if(pe===z||z!==null&&pe===z.alternate)break t;pe=No(pe),z=No(z)}pe=null}else pe=null;le!==null&&Dg(te,Z,le,pe,!1),fe!==null&&mt!==null&&Dg(te,mt,fe,pe,!0)}}e:{if(Z=K?jo(K):window,le=Z.nodeName&&Z.nodeName.toLowerCase(),le==="select"||le==="input"&&Z.type==="file")var me=OS;else if(dg(Z))if(fg)me=US;else{me=VS;var ve=LS}else(le=Z.nodeName)&&le.toLowerCase()==="input"&&(Z.type==="checkbox"||Z.type==="radio")&&(me=BS);if(me&&(me=me(r,K))){hg(te,me,l,ee);break e}ve&&ve(r,Z,K),r==="focusout"&&(ve=Z._wrapperState)&&ve.controlled&&Z.type==="number"&&yt(Z,"number",Z.value)}switch(ve=K?jo(K):window,r){case"focusin":(dg(ve)||ve.contentEditable==="true")&&(Do=ve,ch=K,tl=null);break;case"focusout":tl=ch=Do=null;break;case"mousedown":dh=!0;break;case"contextmenu":case"mouseup":case"dragend":dh=!1,Eg(te,l,ee);break;case"selectionchange":if($S)break;case"keydown":case"keyup":Eg(te,l,ee)}var _e;if(oh)e:{switch(r){case"compositionstart":var xe="onCompositionStart";break e;case"compositionend":xe="onCompositionEnd";break e;case"compositionupdate":xe="onCompositionUpdate";break e}xe=void 0}else Po?ug(r,l)&&(xe="onCompositionEnd"):r==="keydown"&&l.keyCode===229&&(xe="onCompositionStart");xe&&(og&&l.locale!=="ko"&&(Po||xe!=="onCompositionStart"?xe==="onCompositionEnd"&&Po&&(_e=Pu()):(hn=ee,Io="value"in hn?hn.value:hn.textContent,Po=!0)),ve=Bu(K,xe),0<ve.length&&(xe=new w(xe,r,null,l,ee),te.push({event:xe,listeners:ve}),_e?xe.data=_e:(_e=cg(l),_e!==null&&(xe.data=_e)))),(_e=DS?FS(r,l):NS(r,l))&&(K=Bu(K,"onBeforeInput"),0<K.length&&(ee=new w("onBeforeInput","beforeinput",null,l,ee),te.push({event:ee,listeners:K}),ee.data=_e))}Cg(te,s)})}function il(r,s,l){return{instance:r,listener:s,currentTarget:l}}function Bu(r,s){for(var l=s+"Capture",d=[];r!==null;){var p=r,y=p.stateNode;p.tag===5&&y!==null&&(p=y,y=ds(r,l),y!=null&&d.unshift(il(r,y,p)),y=ds(r,s),y!=null&&d.push(il(r,y,p))),r=r.return}return d}function No(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5);return r||null}function Dg(r,s,l,d,p){for(var y=s._reactName,E=[];l!==null&&l!==d;){var C=l,N=C.alternate,K=C.stateNode;if(N!==null&&N===d)break;C.tag===5&&K!==null&&(C=K,p?(N=ds(l,y),N!=null&&E.unshift(il(l,N,C))):p||(N=ds(l,y),N!=null&&E.push(il(l,N,C)))),l=l.return}E.length!==0&&r.push({event:s,listeners:E})}var GS=/\r\n?/g,QS=/\u0000|\uFFFD/g;function Fg(r){return(typeof r=="string"?r:""+r).replace(GS,`
`).replace(QS,"")}function Uu(r,s,l){if(s=Fg(s),Fg(r)!==s&&l)throw Error(t(425))}function zu(){}var yh=null,vh=null;function _h(r,s){return r==="textarea"||r==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var wh=typeof setTimeout=="function"?setTimeout:void 0,JS=typeof clearTimeout=="function"?clearTimeout:void 0,Ng=typeof Promise=="function"?Promise:void 0,YS=typeof queueMicrotask=="function"?queueMicrotask:typeof Ng<"u"?function(r){return Ng.resolve(null).then(r).catch(XS)}:wh;function XS(r){setTimeout(function(){throw r})}function Eh(r,s){var l=s,d=0;do{var p=l.nextSibling;if(r.removeChild(l),p&&p.nodeType===8)if(l=p.data,l==="/$"){if(d===0){r.removeChild(p),Ii(s);return}d--}else l!=="$"&&l!=="$?"&&l!=="$!"||d++;l=p}while(l);Ii(s)}function Ri(r){for(;r!=null;r=r.nextSibling){var s=r.nodeType;if(s===1||s===3)break;if(s===8){if(s=r.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return r}function Mg(r){r=r.previousSibling;for(var s=0;r;){if(r.nodeType===8){var l=r.data;if(l==="$"||l==="$!"||l==="$?"){if(s===0)return r;s--}else l==="/$"&&s++}r=r.previousSibling}return null}var Mo=Math.random().toString(36).slice(2),yr="__reactFiber$"+Mo,sl="__reactProps$"+Mo,Wr="__reactContainer$"+Mo,Sh="__reactEvents$"+Mo,ZS="__reactListeners$"+Mo,ex="__reactHandles$"+Mo;function Ts(r){var s=r[yr];if(s)return s;for(var l=r.parentNode;l;){if(s=l[Wr]||l[yr]){if(l=s.alternate,s.child!==null||l!==null&&l.child!==null)for(r=Mg(r);r!==null;){if(l=r[yr])return l;r=Mg(r)}return s}r=l,l=r.parentNode}return null}function ol(r){return r=r[yr]||r[Wr],!r||r.tag!==5&&r.tag!==6&&r.tag!==13&&r.tag!==3?null:r}function jo(r){if(r.tag===5||r.tag===6)return r.stateNode;throw Error(t(33))}function Wu(r){return r[sl]||null}var xh=[],Oo=-1;function Ci(r){return{current:r}}function et(r){0>Oo||(r.current=xh[Oo],xh[Oo]=null,Oo--)}function Qe(r,s){Oo++,xh[Oo]=r.current,r.current=s}var Pi={},Lt=Ci(Pi),Xt=Ci(!1),Is=Pi;function Lo(r,s){var l=r.type.contextTypes;if(!l)return Pi;var d=r.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===s)return d.__reactInternalMemoizedMaskedChildContext;var p={},y;for(y in l)p[y]=s[y];return d&&(r=r.stateNode,r.__reactInternalMemoizedUnmaskedChildContext=s,r.__reactInternalMemoizedMaskedChildContext=p),p}function Zt(r){return r=r.childContextTypes,r!=null}function $u(){et(Xt),et(Lt)}function jg(r,s,l){if(Lt.current!==Pi)throw Error(t(168));Qe(Lt,s),Qe(Xt,l)}function Og(r,s,l){var d=r.stateNode;if(s=s.childContextTypes,typeof d.getChildContext!="function")return l;d=d.getChildContext();for(var p in d)if(!(p in s))throw Error(t(108,$e(r)||"Unknown",p));return ue({},l,d)}function Hu(r){return r=(r=r.stateNode)&&r.__reactInternalMemoizedMergedChildContext||Pi,Is=Lt.current,Qe(Lt,r),Qe(Xt,Xt.current),!0}function Lg(r,s,l){var d=r.stateNode;if(!d)throw Error(t(169));l?(r=Og(r,s,Is),d.__reactInternalMemoizedMergedChildContext=r,et(Xt),et(Lt),Qe(Lt,r)):et(Xt),Qe(Xt,l)}var $r=null,qu=!1,Th=!1;function Vg(r){$r===null?$r=[r]:$r.push(r)}function tx(r){qu=!0,Vg(r)}function Di(){if(!Th&&$r!==null){Th=!0;var r=0,s=je;try{var l=$r;for(je=1;r<l.length;r++){var d=l[r];do d=d(!0);while(d!==null)}$r=null,qu=!1}catch(p){throw $r!==null&&($r=$r.slice(r+1)),ja(vo,Di),p}finally{je=s,Th=!1}}return null}var Vo=[],Bo=0,Ku=null,Gu=0,kn=[],An=0,ks=null,Hr=1,qr="";function As(r,s){Vo[Bo++]=Gu,Vo[Bo++]=Ku,Ku=r,Gu=s}function Bg(r,s,l){kn[An++]=Hr,kn[An++]=qr,kn[An++]=ks,ks=r;var d=Hr;r=qr;var p=32-cn(d)-1;d&=~(1<<p),l+=1;var y=32-cn(s)+p;if(30<y){var E=p-p%5;y=(d&(1<<E)-1).toString(32),d>>=E,p-=E,Hr=1<<32-cn(s)+p|l<<p|d,qr=y+r}else Hr=1<<y|l<<p|d,qr=r}function Ih(r){r.return!==null&&(As(r,1),Bg(r,1,0))}function kh(r){for(;r===Ku;)Ku=Vo[--Bo],Vo[Bo]=null,Gu=Vo[--Bo],Vo[Bo]=null;for(;r===ks;)ks=kn[--An],kn[An]=null,qr=kn[--An],kn[An]=null,Hr=kn[--An],kn[An]=null}var mn=null,gn=null,nt=!1,Bn=null;function Ug(r,s){var l=Pn(5,null,null,0);l.elementType="DELETED",l.stateNode=s,l.return=r,s=r.deletions,s===null?(r.deletions=[l],r.flags|=16):s.push(l)}function zg(r,s){switch(r.tag){case 5:var l=r.type;return s=s.nodeType!==1||l.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(r.stateNode=s,mn=r,gn=Ri(s.firstChild),!0):!1;case 6:return s=r.pendingProps===""||s.nodeType!==3?null:s,s!==null?(r.stateNode=s,mn=r,gn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(l=ks!==null?{id:Hr,overflow:qr}:null,r.memoizedState={dehydrated:s,treeContext:l,retryLane:1073741824},l=Pn(18,null,null,0),l.stateNode=s,l.return=r,r.child=l,mn=r,gn=null,!0):!1;default:return!1}}function Ah(r){return(r.mode&1)!==0&&(r.flags&128)===0}function bh(r){if(nt){var s=gn;if(s){var l=s;if(!zg(r,s)){if(Ah(r))throw Error(t(418));s=Ri(l.nextSibling);var d=mn;s&&zg(r,s)?Ug(d,l):(r.flags=r.flags&-4097|2,nt=!1,mn=r)}}else{if(Ah(r))throw Error(t(418));r.flags=r.flags&-4097|2,nt=!1,mn=r}}}function Wg(r){for(r=r.return;r!==null&&r.tag!==5&&r.tag!==3&&r.tag!==13;)r=r.return;mn=r}function Qu(r){if(r!==mn)return!1;if(!nt)return Wg(r),nt=!0,!1;var s;if((s=r.tag!==3)&&!(s=r.tag!==5)&&(s=r.type,s=s!=="head"&&s!=="body"&&!_h(r.type,r.memoizedProps)),s&&(s=gn)){if(Ah(r))throw $g(),Error(t(418));for(;s;)Ug(r,s),s=Ri(s.nextSibling)}if(Wg(r),r.tag===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(t(317));e:{for(r=r.nextSibling,s=0;r;){if(r.nodeType===8){var l=r.data;if(l==="/$"){if(s===0){gn=Ri(r.nextSibling);break e}s--}else l!=="$"&&l!=="$!"&&l!=="$?"||s++}r=r.nextSibling}gn=null}}else gn=mn?Ri(r.stateNode.nextSibling):null;return!0}function $g(){for(var r=gn;r;)r=Ri(r.nextSibling)}function Uo(){gn=mn=null,nt=!1}function Rh(r){Bn===null?Bn=[r]:Bn.push(r)}var nx=Y.ReactCurrentBatchConfig;function al(r,s,l){if(r=l.ref,r!==null&&typeof r!="function"&&typeof r!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var d=l.stateNode}if(!d)throw Error(t(147,r));var p=d,y=""+r;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===y?s.ref:(s=function(E){var C=p.refs;E===null?delete C[y]:C[y]=E},s._stringRef=y,s)}if(typeof r!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,r))}return r}function Ju(r,s){throw r=Object.prototype.toString.call(s),Error(t(31,r==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":r))}function Hg(r){var s=r._init;return s(r._payload)}function qg(r){function s(z,O){if(r){var H=z.deletions;H===null?(z.deletions=[O],z.flags|=16):H.push(O)}}function l(z,O){if(!r)return null;for(;O!==null;)s(z,O),O=O.sibling;return null}function d(z,O){for(z=new Map;O!==null;)O.key!==null?z.set(O.key,O):z.set(O.index,O),O=O.sibling;return z}function p(z,O){return z=Bi(z,O),z.index=0,z.sibling=null,z}function y(z,O,H){return z.index=H,r?(H=z.alternate,H!==null?(H=H.index,H<O?(z.flags|=2,O):H):(z.flags|=2,O)):(z.flags|=1048576,O)}function E(z){return r&&z.alternate===null&&(z.flags|=2),z}function C(z,O,H,ne){return O===null||O.tag!==6?(O=Ef(H,z.mode,ne),O.return=z,O):(O=p(O,H),O.return=z,O)}function N(z,O,H,ne){var me=H.type;return me===I?ee(z,O,H.props.children,ne,H.key):O!==null&&(O.elementType===me||typeof me=="object"&&me!==null&&me.$$typeof===Le&&Hg(me)===O.type)?(ne=p(O,H.props),ne.ref=al(z,O,H),ne.return=z,ne):(ne=wc(H.type,H.key,H.props,null,z.mode,ne),ne.ref=al(z,O,H),ne.return=z,ne)}function K(z,O,H,ne){return O===null||O.tag!==4||O.stateNode.containerInfo!==H.containerInfo||O.stateNode.implementation!==H.implementation?(O=Sf(H,z.mode,ne),O.return=z,O):(O=p(O,H.children||[]),O.return=z,O)}function ee(z,O,H,ne,me){return O===null||O.tag!==7?(O=Ms(H,z.mode,ne,me),O.return=z,O):(O=p(O,H),O.return=z,O)}function te(z,O,H){if(typeof O=="string"&&O!==""||typeof O=="number")return O=Ef(""+O,z.mode,H),O.return=z,O;if(typeof O=="object"&&O!==null){switch(O.$$typeof){case oe:return H=wc(O.type,O.key,O.props,null,z.mode,H),H.ref=al(z,null,O),H.return=z,H;case re:return O=Sf(O,z.mode,H),O.return=z,O;case Le:var ne=O._init;return te(z,ne(O._payload),H)}if(ft(O)||ge(O))return O=Ms(O,z.mode,H,null),O.return=z,O;Ju(z,O)}return null}function Z(z,O,H,ne){var me=O!==null?O.key:null;if(typeof H=="string"&&H!==""||typeof H=="number")return me!==null?null:C(z,O,""+H,ne);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case oe:return H.key===me?N(z,O,H,ne):null;case re:return H.key===me?K(z,O,H,ne):null;case Le:return me=H._init,Z(z,O,me(H._payload),ne)}if(ft(H)||ge(H))return me!==null?null:ee(z,O,H,ne,null);Ju(z,H)}return null}function le(z,O,H,ne,me){if(typeof ne=="string"&&ne!==""||typeof ne=="number")return z=z.get(H)||null,C(O,z,""+ne,me);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case oe:return z=z.get(ne.key===null?H:ne.key)||null,N(O,z,ne,me);case re:return z=z.get(ne.key===null?H:ne.key)||null,K(O,z,ne,me);case Le:var ve=ne._init;return le(z,O,H,ve(ne._payload),me)}if(ft(ne)||ge(ne))return z=z.get(H)||null,ee(O,z,ne,me,null);Ju(O,ne)}return null}function fe(z,O,H,ne){for(var me=null,ve=null,_e=O,xe=O=0,bt=null;_e!==null&&xe<H.length;xe++){_e.index>xe?(bt=_e,_e=null):bt=_e.sibling;var ze=Z(z,_e,H[xe],ne);if(ze===null){_e===null&&(_e=bt);break}r&&_e&&ze.alternate===null&&s(z,_e),O=y(ze,O,xe),ve===null?me=ze:ve.sibling=ze,ve=ze,_e=bt}if(xe===H.length)return l(z,_e),nt&&As(z,xe),me;if(_e===null){for(;xe<H.length;xe++)_e=te(z,H[xe],ne),_e!==null&&(O=y(_e,O,xe),ve===null?me=_e:ve.sibling=_e,ve=_e);return nt&&As(z,xe),me}for(_e=d(z,_e);xe<H.length;xe++)bt=le(_e,z,xe,H[xe],ne),bt!==null&&(r&&bt.alternate!==null&&_e.delete(bt.key===null?xe:bt.key),O=y(bt,O,xe),ve===null?me=bt:ve.sibling=bt,ve=bt);return r&&_e.forEach(function(Ui){return s(z,Ui)}),nt&&As(z,xe),me}function pe(z,O,H,ne){var me=ge(H);if(typeof me!="function")throw Error(t(150));if(H=me.call(H),H==null)throw Error(t(151));for(var ve=me=null,_e=O,xe=O=0,bt=null,ze=H.next();_e!==null&&!ze.done;xe++,ze=H.next()){_e.index>xe?(bt=_e,_e=null):bt=_e.sibling;var Ui=Z(z,_e,ze.value,ne);if(Ui===null){_e===null&&(_e=bt);break}r&&_e&&Ui.alternate===null&&s(z,_e),O=y(Ui,O,xe),ve===null?me=Ui:ve.sibling=Ui,ve=Ui,_e=bt}if(ze.done)return l(z,_e),nt&&As(z,xe),me;if(_e===null){for(;!ze.done;xe++,ze=H.next())ze=te(z,ze.value,ne),ze!==null&&(O=y(ze,O,xe),ve===null?me=ze:ve.sibling=ze,ve=ze);return nt&&As(z,xe),me}for(_e=d(z,_e);!ze.done;xe++,ze=H.next())ze=le(_e,z,xe,ze.value,ne),ze!==null&&(r&&ze.alternate!==null&&_e.delete(ze.key===null?xe:ze.key),O=y(ze,O,xe),ve===null?me=ze:ve.sibling=ze,ve=ze);return r&&_e.forEach(function(Mx){return s(z,Mx)}),nt&&As(z,xe),me}function mt(z,O,H,ne){if(typeof H=="object"&&H!==null&&H.type===I&&H.key===null&&(H=H.props.children),typeof H=="object"&&H!==null){switch(H.$$typeof){case oe:e:{for(var me=H.key,ve=O;ve!==null;){if(ve.key===me){if(me=H.type,me===I){if(ve.tag===7){l(z,ve.sibling),O=p(ve,H.props.children),O.return=z,z=O;break e}}else if(ve.elementType===me||typeof me=="object"&&me!==null&&me.$$typeof===Le&&Hg(me)===ve.type){l(z,ve.sibling),O=p(ve,H.props),O.ref=al(z,ve,H),O.return=z,z=O;break e}l(z,ve);break}else s(z,ve);ve=ve.sibling}H.type===I?(O=Ms(H.props.children,z.mode,ne,H.key),O.return=z,z=O):(ne=wc(H.type,H.key,H.props,null,z.mode,ne),ne.ref=al(z,O,H),ne.return=z,z=ne)}return E(z);case re:e:{for(ve=H.key;O!==null;){if(O.key===ve)if(O.tag===4&&O.stateNode.containerInfo===H.containerInfo&&O.stateNode.implementation===H.implementation){l(z,O.sibling),O=p(O,H.children||[]),O.return=z,z=O;break e}else{l(z,O);break}else s(z,O);O=O.sibling}O=Sf(H,z.mode,ne),O.return=z,z=O}return E(z);case Le:return ve=H._init,mt(z,O,ve(H._payload),ne)}if(ft(H))return fe(z,O,H,ne);if(ge(H))return pe(z,O,H,ne);Ju(z,H)}return typeof H=="string"&&H!==""||typeof H=="number"?(H=""+H,O!==null&&O.tag===6?(l(z,O.sibling),O=p(O,H),O.return=z,z=O):(l(z,O),O=Ef(H,z.mode,ne),O.return=z,z=O),E(z)):l(z,O)}return mt}var zo=qg(!0),Kg=qg(!1),Yu=Ci(null),Xu=null,Wo=null,Ch=null;function Ph(){Ch=Wo=Xu=null}function Dh(r){var s=Yu.current;et(Yu),r._currentValue=s}function Fh(r,s,l){for(;r!==null;){var d=r.alternate;if((r.childLanes&s)!==s?(r.childLanes|=s,d!==null&&(d.childLanes|=s)):d!==null&&(d.childLanes&s)!==s&&(d.childLanes|=s),r===l)break;r=r.return}}function $o(r,s){Xu=r,Ch=Wo=null,r=r.dependencies,r!==null&&r.firstContext!==null&&((r.lanes&s)!==0&&(en=!0),r.firstContext=null)}function bn(r){var s=r._currentValue;if(Ch!==r)if(r={context:r,memoizedValue:s,next:null},Wo===null){if(Xu===null)throw Error(t(308));Wo=r,Xu.dependencies={lanes:0,firstContext:r}}else Wo=Wo.next=r;return s}var bs=null;function Nh(r){bs===null?bs=[r]:bs.push(r)}function Gg(r,s,l,d){var p=s.interleaved;return p===null?(l.next=l,Nh(s)):(l.next=p.next,p.next=l),s.interleaved=l,Kr(r,d)}function Kr(r,s){r.lanes|=s;var l=r.alternate;for(l!==null&&(l.lanes|=s),l=r,r=r.return;r!==null;)r.childLanes|=s,l=r.alternate,l!==null&&(l.childLanes|=s),l=r,r=r.return;return l.tag===3?l.stateNode:null}var Fi=!1;function Mh(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Qg(r,s){r=r.updateQueue,s.updateQueue===r&&(s.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,effects:r.effects})}function Gr(r,s){return{eventTime:r,lane:s,tag:0,payload:null,callback:null,next:null}}function Ni(r,s,l){var d=r.updateQueue;if(d===null)return null;if(d=d.shared,(Ue&2)!==0){var p=d.pending;return p===null?s.next=s:(s.next=p.next,p.next=s),d.pending=s,Kr(r,l)}return p=d.interleaved,p===null?(s.next=s,Nh(d)):(s.next=p.next,p.next=s),d.interleaved=s,Kr(r,l)}function Zu(r,s,l){if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194240)!==0)){var d=s.lanes;d&=r.pendingLanes,l|=d,s.lanes=l,za(r,l)}}function Jg(r,s){var l=r.updateQueue,d=r.alternate;if(d!==null&&(d=d.updateQueue,l===d)){var p=null,y=null;if(l=l.firstBaseUpdate,l!==null){do{var E={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};y===null?p=y=E:y=y.next=E,l=l.next}while(l!==null);y===null?p=y=s:y=y.next=s}else p=y=s;l={baseState:d.baseState,firstBaseUpdate:p,lastBaseUpdate:y,shared:d.shared,effects:d.effects},r.updateQueue=l;return}r=l.lastBaseUpdate,r===null?l.firstBaseUpdate=s:r.next=s,l.lastBaseUpdate=s}function ec(r,s,l,d){var p=r.updateQueue;Fi=!1;var y=p.firstBaseUpdate,E=p.lastBaseUpdate,C=p.shared.pending;if(C!==null){p.shared.pending=null;var N=C,K=N.next;N.next=null,E===null?y=K:E.next=K,E=N;var ee=r.alternate;ee!==null&&(ee=ee.updateQueue,C=ee.lastBaseUpdate,C!==E&&(C===null?ee.firstBaseUpdate=K:C.next=K,ee.lastBaseUpdate=N))}if(y!==null){var te=p.baseState;E=0,ee=K=N=null,C=y;do{var Z=C.lane,le=C.eventTime;if((d&Z)===Z){ee!==null&&(ee=ee.next={eventTime:le,lane:0,tag:C.tag,payload:C.payload,callback:C.callback,next:null});e:{var fe=r,pe=C;switch(Z=s,le=l,pe.tag){case 1:if(fe=pe.payload,typeof fe=="function"){te=fe.call(le,te,Z);break e}te=fe;break e;case 3:fe.flags=fe.flags&-65537|128;case 0:if(fe=pe.payload,Z=typeof fe=="function"?fe.call(le,te,Z):fe,Z==null)break e;te=ue({},te,Z);break e;case 2:Fi=!0}}C.callback!==null&&C.lane!==0&&(r.flags|=64,Z=p.effects,Z===null?p.effects=[C]:Z.push(C))}else le={eventTime:le,lane:Z,tag:C.tag,payload:C.payload,callback:C.callback,next:null},ee===null?(K=ee=le,N=te):ee=ee.next=le,E|=Z;if(C=C.next,C===null){if(C=p.shared.pending,C===null)break;Z=C,C=Z.next,Z.next=null,p.lastBaseUpdate=Z,p.shared.pending=null}}while(!0);if(ee===null&&(N=te),p.baseState=N,p.firstBaseUpdate=K,p.lastBaseUpdate=ee,s=p.shared.interleaved,s!==null){p=s;do E|=p.lane,p=p.next;while(p!==s)}else y===null&&(p.shared.lanes=0);Ps|=E,r.lanes=E,r.memoizedState=te}}function Yg(r,s,l){if(r=s.effects,s.effects=null,r!==null)for(s=0;s<r.length;s++){var d=r[s],p=d.callback;if(p!==null){if(d.callback=null,d=l,typeof p!="function")throw Error(t(191,p));p.call(d)}}}var ll={},vr=Ci(ll),ul=Ci(ll),cl=Ci(ll);function Rs(r){if(r===ll)throw Error(t(174));return r}function jh(r,s){switch(Qe(cl,s),Qe(ul,r),Qe(vr,ll),r=s.nodeType,r){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:ho(null,"");break;default:r=r===8?s.parentNode:s,s=r.namespaceURI||null,r=r.tagName,s=ho(s,r)}et(vr),Qe(vr,s)}function Ho(){et(vr),et(ul),et(cl)}function Xg(r){Rs(cl.current);var s=Rs(vr.current),l=ho(s,r.type);s!==l&&(Qe(ul,r),Qe(vr,l))}function Oh(r){ul.current===r&&(et(vr),et(ul))}var it=Ci(0);function tc(r){for(var s=r;s!==null;){if(s.tag===13){var l=s.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===r)break;for(;s.sibling===null;){if(s.return===null||s.return===r)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var Lh=[];function Vh(){for(var r=0;r<Lh.length;r++)Lh[r]._workInProgressVersionPrimary=null;Lh.length=0}var nc=Y.ReactCurrentDispatcher,Bh=Y.ReactCurrentBatchConfig,Cs=0,st=null,xt=null,kt=null,rc=!1,dl=!1,hl=0,rx=0;function Vt(){throw Error(t(321))}function Uh(r,s){if(s===null)return!1;for(var l=0;l<s.length&&l<r.length;l++)if(!Vn(r[l],s[l]))return!1;return!0}function zh(r,s,l,d,p,y){if(Cs=y,st=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,nc.current=r===null||r.memoizedState===null?ax:lx,r=l(d,p),dl){y=0;do{if(dl=!1,hl=0,25<=y)throw Error(t(301));y+=1,kt=xt=null,s.updateQueue=null,nc.current=ux,r=l(d,p)}while(dl)}if(nc.current=oc,s=xt!==null&&xt.next!==null,Cs=0,kt=xt=st=null,rc=!1,s)throw Error(t(300));return r}function Wh(){var r=hl!==0;return hl=0,r}function _r(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return kt===null?st.memoizedState=kt=r:kt=kt.next=r,kt}function Rn(){if(xt===null){var r=st.alternate;r=r!==null?r.memoizedState:null}else r=xt.next;var s=kt===null?st.memoizedState:kt.next;if(s!==null)kt=s,xt=r;else{if(r===null)throw Error(t(310));xt=r,r={memoizedState:xt.memoizedState,baseState:xt.baseState,baseQueue:xt.baseQueue,queue:xt.queue,next:null},kt===null?st.memoizedState=kt=r:kt=kt.next=r}return kt}function fl(r,s){return typeof s=="function"?s(r):s}function $h(r){var s=Rn(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=r;var d=xt,p=d.baseQueue,y=l.pending;if(y!==null){if(p!==null){var E=p.next;p.next=y.next,y.next=E}d.baseQueue=p=y,l.pending=null}if(p!==null){y=p.next,d=d.baseState;var C=E=null,N=null,K=y;do{var ee=K.lane;if((Cs&ee)===ee)N!==null&&(N=N.next={lane:0,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),d=K.hasEagerState?K.eagerState:r(d,K.action);else{var te={lane:ee,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null};N===null?(C=N=te,E=d):N=N.next=te,st.lanes|=ee,Ps|=ee}K=K.next}while(K!==null&&K!==y);N===null?E=d:N.next=C,Vn(d,s.memoizedState)||(en=!0),s.memoizedState=d,s.baseState=E,s.baseQueue=N,l.lastRenderedState=d}if(r=l.interleaved,r!==null){p=r;do y=p.lane,st.lanes|=y,Ps|=y,p=p.next;while(p!==r)}else p===null&&(l.lanes=0);return[s.memoizedState,l.dispatch]}function Hh(r){var s=Rn(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=r;var d=l.dispatch,p=l.pending,y=s.memoizedState;if(p!==null){l.pending=null;var E=p=p.next;do y=r(y,E.action),E=E.next;while(E!==p);Vn(y,s.memoizedState)||(en=!0),s.memoizedState=y,s.baseQueue===null&&(s.baseState=y),l.lastRenderedState=y}return[y,d]}function Zg(){}function ey(r,s){var l=st,d=Rn(),p=s(),y=!Vn(d.memoizedState,p);if(y&&(d.memoizedState=p,en=!0),d=d.queue,qh(ry.bind(null,l,d,r),[r]),d.getSnapshot!==s||y||kt!==null&&kt.memoizedState.tag&1){if(l.flags|=2048,pl(9,ny.bind(null,l,d,p,s),void 0,null),At===null)throw Error(t(349));(Cs&30)!==0||ty(l,s,p)}return p}function ty(r,s,l){r.flags|=16384,r={getSnapshot:s,value:l},s=st.updateQueue,s===null?(s={lastEffect:null,stores:null},st.updateQueue=s,s.stores=[r]):(l=s.stores,l===null?s.stores=[r]:l.push(r))}function ny(r,s,l,d){s.value=l,s.getSnapshot=d,iy(s)&&sy(r)}function ry(r,s,l){return l(function(){iy(s)&&sy(r)})}function iy(r){var s=r.getSnapshot;r=r.value;try{var l=s();return!Vn(r,l)}catch{return!0}}function sy(r){var s=Kr(r,1);s!==null&&$n(s,r,1,-1)}function oy(r){var s=_r();return typeof r=="function"&&(r=r()),s.memoizedState=s.baseState=r,r={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:fl,lastRenderedState:r},s.queue=r,r=r.dispatch=ox.bind(null,st,r),[s.memoizedState,r]}function pl(r,s,l,d){return r={tag:r,create:s,destroy:l,deps:d,next:null},s=st.updateQueue,s===null?(s={lastEffect:null,stores:null},st.updateQueue=s,s.lastEffect=r.next=r):(l=s.lastEffect,l===null?s.lastEffect=r.next=r:(d=l.next,l.next=r,r.next=d,s.lastEffect=r)),r}function ay(){return Rn().memoizedState}function ic(r,s,l,d){var p=_r();st.flags|=r,p.memoizedState=pl(1|s,l,void 0,d===void 0?null:d)}function sc(r,s,l,d){var p=Rn();d=d===void 0?null:d;var y=void 0;if(xt!==null){var E=xt.memoizedState;if(y=E.destroy,d!==null&&Uh(d,E.deps)){p.memoizedState=pl(s,l,y,d);return}}st.flags|=r,p.memoizedState=pl(1|s,l,y,d)}function ly(r,s){return ic(8390656,8,r,s)}function qh(r,s){return sc(2048,8,r,s)}function uy(r,s){return sc(4,2,r,s)}function cy(r,s){return sc(4,4,r,s)}function dy(r,s){if(typeof s=="function")return r=r(),s(r),function(){s(null)};if(s!=null)return r=r(),s.current=r,function(){s.current=null}}function hy(r,s,l){return l=l!=null?l.concat([r]):null,sc(4,4,dy.bind(null,s,r),l)}function Kh(){}function fy(r,s){var l=Rn();s=s===void 0?null:s;var d=l.memoizedState;return d!==null&&s!==null&&Uh(s,d[1])?d[0]:(l.memoizedState=[r,s],r)}function py(r,s){var l=Rn();s=s===void 0?null:s;var d=l.memoizedState;return d!==null&&s!==null&&Uh(s,d[1])?d[0]:(r=r(),l.memoizedState=[r,s],r)}function my(r,s,l){return(Cs&21)===0?(r.baseState&&(r.baseState=!1,en=!0),r.memoizedState=l):(Vn(l,s)||(l=Ba(),st.lanes|=l,Ps|=l,r.baseState=!0),s)}function ix(r,s){var l=je;je=l!==0&&4>l?l:4,r(!0);var d=Bh.transition;Bh.transition={};try{r(!1),s()}finally{je=l,Bh.transition=d}}function gy(){return Rn().memoizedState}function sx(r,s,l){var d=Li(r);if(l={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null},yy(r))vy(s,l);else if(l=Gg(r,s,l,d),l!==null){var p=Jt();$n(l,r,d,p),_y(l,s,d)}}function ox(r,s,l){var d=Li(r),p={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null};if(yy(r))vy(s,p);else{var y=r.alternate;if(r.lanes===0&&(y===null||y.lanes===0)&&(y=s.lastRenderedReducer,y!==null))try{var E=s.lastRenderedState,C=y(E,l);if(p.hasEagerState=!0,p.eagerState=C,Vn(C,E)){var N=s.interleaved;N===null?(p.next=p,Nh(s)):(p.next=N.next,N.next=p),s.interleaved=p;return}}catch{}finally{}l=Gg(r,s,p,d),l!==null&&(p=Jt(),$n(l,r,d,p),_y(l,s,d))}}function yy(r){var s=r.alternate;return r===st||s!==null&&s===st}function vy(r,s){dl=rc=!0;var l=r.pending;l===null?s.next=s:(s.next=l.next,l.next=s),r.pending=s}function _y(r,s,l){if((l&4194240)!==0){var d=s.lanes;d&=r.pendingLanes,l|=d,s.lanes=l,za(r,l)}}var oc={readContext:bn,useCallback:Vt,useContext:Vt,useEffect:Vt,useImperativeHandle:Vt,useInsertionEffect:Vt,useLayoutEffect:Vt,useMemo:Vt,useReducer:Vt,useRef:Vt,useState:Vt,useDebugValue:Vt,useDeferredValue:Vt,useTransition:Vt,useMutableSource:Vt,useSyncExternalStore:Vt,useId:Vt,unstable_isNewReconciler:!1},ax={readContext:bn,useCallback:function(r,s){return _r().memoizedState=[r,s===void 0?null:s],r},useContext:bn,useEffect:ly,useImperativeHandle:function(r,s,l){return l=l!=null?l.concat([r]):null,ic(4194308,4,dy.bind(null,s,r),l)},useLayoutEffect:function(r,s){return ic(4194308,4,r,s)},useInsertionEffect:function(r,s){return ic(4,2,r,s)},useMemo:function(r,s){var l=_r();return s=s===void 0?null:s,r=r(),l.memoizedState=[r,s],r},useReducer:function(r,s,l){var d=_r();return s=l!==void 0?l(s):s,d.memoizedState=d.baseState=s,r={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:s},d.queue=r,r=r.dispatch=sx.bind(null,st,r),[d.memoizedState,r]},useRef:function(r){var s=_r();return r={current:r},s.memoizedState=r},useState:oy,useDebugValue:Kh,useDeferredValue:function(r){return _r().memoizedState=r},useTransition:function(){var r=oy(!1),s=r[0];return r=ix.bind(null,r[1]),_r().memoizedState=r,[s,r]},useMutableSource:function(){},useSyncExternalStore:function(r,s,l){var d=st,p=_r();if(nt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=s(),At===null)throw Error(t(349));(Cs&30)!==0||ty(d,s,l)}p.memoizedState=l;var y={value:l,getSnapshot:s};return p.queue=y,ly(ry.bind(null,d,y,r),[r]),d.flags|=2048,pl(9,ny.bind(null,d,y,l,s),void 0,null),l},useId:function(){var r=_r(),s=At.identifierPrefix;if(nt){var l=qr,d=Hr;l=(d&~(1<<32-cn(d)-1)).toString(32)+l,s=":"+s+"R"+l,l=hl++,0<l&&(s+="H"+l.toString(32)),s+=":"}else l=rx++,s=":"+s+"r"+l.toString(32)+":";return r.memoizedState=s},unstable_isNewReconciler:!1},lx={readContext:bn,useCallback:fy,useContext:bn,useEffect:qh,useImperativeHandle:hy,useInsertionEffect:uy,useLayoutEffect:cy,useMemo:py,useReducer:$h,useRef:ay,useState:function(){return $h(fl)},useDebugValue:Kh,useDeferredValue:function(r){var s=Rn();return my(s,xt.memoizedState,r)},useTransition:function(){var r=$h(fl)[0],s=Rn().memoizedState;return[r,s]},useMutableSource:Zg,useSyncExternalStore:ey,useId:gy,unstable_isNewReconciler:!1},ux={readContext:bn,useCallback:fy,useContext:bn,useEffect:qh,useImperativeHandle:hy,useInsertionEffect:uy,useLayoutEffect:cy,useMemo:py,useReducer:Hh,useRef:ay,useState:function(){return Hh(fl)},useDebugValue:Kh,useDeferredValue:function(r){var s=Rn();return xt===null?s.memoizedState=r:my(s,xt.memoizedState,r)},useTransition:function(){var r=Hh(fl)[0],s=Rn().memoizedState;return[r,s]},useMutableSource:Zg,useSyncExternalStore:ey,useId:gy,unstable_isNewReconciler:!1};function Un(r,s){if(r&&r.defaultProps){s=ue({},s),r=r.defaultProps;for(var l in r)s[l]===void 0&&(s[l]=r[l]);return s}return s}function Gh(r,s,l,d){s=r.memoizedState,l=l(d,s),l=l==null?s:ue({},s,l),r.memoizedState=l,r.lanes===0&&(r.updateQueue.baseState=l)}var ac={isMounted:function(r){return(r=r._reactInternals)?On(r)===r:!1},enqueueSetState:function(r,s,l){r=r._reactInternals;var d=Jt(),p=Li(r),y=Gr(d,p);y.payload=s,l!=null&&(y.callback=l),s=Ni(r,y,p),s!==null&&($n(s,r,p,d),Zu(s,r,p))},enqueueReplaceState:function(r,s,l){r=r._reactInternals;var d=Jt(),p=Li(r),y=Gr(d,p);y.tag=1,y.payload=s,l!=null&&(y.callback=l),s=Ni(r,y,p),s!==null&&($n(s,r,p,d),Zu(s,r,p))},enqueueForceUpdate:function(r,s){r=r._reactInternals;var l=Jt(),d=Li(r),p=Gr(l,d);p.tag=2,s!=null&&(p.callback=s),s=Ni(r,p,d),s!==null&&($n(s,r,d,l),Zu(s,r,d))}};function wy(r,s,l,d,p,y,E){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(d,y,E):s.prototype&&s.prototype.isPureReactComponent?!el(l,d)||!el(p,y):!0}function Ey(r,s,l){var d=!1,p=Pi,y=s.contextType;return typeof y=="object"&&y!==null?y=bn(y):(p=Zt(s)?Is:Lt.current,d=s.contextTypes,y=(d=d!=null)?Lo(r,p):Pi),s=new s(l,y),r.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=ac,r.stateNode=s,s._reactInternals=r,d&&(r=r.stateNode,r.__reactInternalMemoizedUnmaskedChildContext=p,r.__reactInternalMemoizedMaskedChildContext=y),s}function Sy(r,s,l,d){r=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,d),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,d),s.state!==r&&ac.enqueueReplaceState(s,s.state,null)}function Qh(r,s,l,d){var p=r.stateNode;p.props=l,p.state=r.memoizedState,p.refs={},Mh(r);var y=s.contextType;typeof y=="object"&&y!==null?p.context=bn(y):(y=Zt(s)?Is:Lt.current,p.context=Lo(r,y)),p.state=r.memoizedState,y=s.getDerivedStateFromProps,typeof y=="function"&&(Gh(r,s,y,l),p.state=r.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(s=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),s!==p.state&&ac.enqueueReplaceState(p,p.state,null),ec(r,l,p,d),p.state=r.memoizedState),typeof p.componentDidMount=="function"&&(r.flags|=4194308)}function qo(r,s){try{var l="",d=s;do l+=Pe(d),d=d.return;while(d);var p=l}catch(y){p=`
Error generating stack: `+y.message+`
`+y.stack}return{value:r,source:s,stack:p,digest:null}}function Jh(r,s,l){return{value:r,source:null,stack:l??null,digest:s??null}}function Yh(r,s){try{console.error(s.value)}catch(l){setTimeout(function(){throw l})}}var cx=typeof WeakMap=="function"?WeakMap:Map;function xy(r,s,l){l=Gr(-1,l),l.tag=3,l.payload={element:null};var d=s.value;return l.callback=function(){pc||(pc=!0,ff=d),Yh(r,s)},l}function Ty(r,s,l){l=Gr(-1,l),l.tag=3;var d=r.type.getDerivedStateFromError;if(typeof d=="function"){var p=s.value;l.payload=function(){return d(p)},l.callback=function(){Yh(r,s)}}var y=r.stateNode;return y!==null&&typeof y.componentDidCatch=="function"&&(l.callback=function(){Yh(r,s),typeof d!="function"&&(ji===null?ji=new Set([this]):ji.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})}),l}function Iy(r,s,l){var d=r.pingCache;if(d===null){d=r.pingCache=new cx;var p=new Set;d.set(s,p)}else p=d.get(s),p===void 0&&(p=new Set,d.set(s,p));p.has(l)||(p.add(l),r=Tx.bind(null,r,s,l),s.then(r,r))}function ky(r){do{var s;if((s=r.tag===13)&&(s=r.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return r;r=r.return}while(r!==null);return null}function Ay(r,s,l,d,p){return(r.mode&1)===0?(r===s?r.flags|=65536:(r.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(s=Gr(-1,1),s.tag=2,Ni(l,s,1))),l.lanes|=1),r):(r.flags|=65536,r.lanes=p,r)}var dx=Y.ReactCurrentOwner,en=!1;function Qt(r,s,l,d){s.child=r===null?Kg(s,null,l,d):zo(s,r.child,l,d)}function by(r,s,l,d,p){l=l.render;var y=s.ref;return $o(s,p),d=zh(r,s,l,d,y,p),l=Wh(),r!==null&&!en?(s.updateQueue=r.updateQueue,s.flags&=-2053,r.lanes&=~p,Qr(r,s,p)):(nt&&l&&Ih(s),s.flags|=1,Qt(r,s,d,p),s.child)}function Ry(r,s,l,d,p){if(r===null){var y=l.type;return typeof y=="function"&&!wf(y)&&y.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(s.tag=15,s.type=y,Cy(r,s,y,d,p)):(r=wc(l.type,null,d,s,s.mode,p),r.ref=s.ref,r.return=s,s.child=r)}if(y=r.child,(r.lanes&p)===0){var E=y.memoizedProps;if(l=l.compare,l=l!==null?l:el,l(E,d)&&r.ref===s.ref)return Qr(r,s,p)}return s.flags|=1,r=Bi(y,d),r.ref=s.ref,r.return=s,s.child=r}function Cy(r,s,l,d,p){if(r!==null){var y=r.memoizedProps;if(el(y,d)&&r.ref===s.ref)if(en=!1,s.pendingProps=d=y,(r.lanes&p)!==0)(r.flags&131072)!==0&&(en=!0);else return s.lanes=r.lanes,Qr(r,s,p)}return Xh(r,s,l,d,p)}function Py(r,s,l){var d=s.pendingProps,p=d.children,y=r!==null?r.memoizedState:null;if(d.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Qe(Go,yn),yn|=l;else{if((l&1073741824)===0)return r=y!==null?y.baseLanes|l:l,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:r,cachePool:null,transitions:null},s.updateQueue=null,Qe(Go,yn),yn|=r,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=y!==null?y.baseLanes:l,Qe(Go,yn),yn|=d}else y!==null?(d=y.baseLanes|l,s.memoizedState=null):d=l,Qe(Go,yn),yn|=d;return Qt(r,s,p,l),s.child}function Dy(r,s){var l=s.ref;(r===null&&l!==null||r!==null&&r.ref!==l)&&(s.flags|=512,s.flags|=2097152)}function Xh(r,s,l,d,p){var y=Zt(l)?Is:Lt.current;return y=Lo(s,y),$o(s,p),l=zh(r,s,l,d,y,p),d=Wh(),r!==null&&!en?(s.updateQueue=r.updateQueue,s.flags&=-2053,r.lanes&=~p,Qr(r,s,p)):(nt&&d&&Ih(s),s.flags|=1,Qt(r,s,l,p),s.child)}function Fy(r,s,l,d,p){if(Zt(l)){var y=!0;Hu(s)}else y=!1;if($o(s,p),s.stateNode===null)uc(r,s),Ey(s,l,d),Qh(s,l,d,p),d=!0;else if(r===null){var E=s.stateNode,C=s.memoizedProps;E.props=C;var N=E.context,K=l.contextType;typeof K=="object"&&K!==null?K=bn(K):(K=Zt(l)?Is:Lt.current,K=Lo(s,K));var ee=l.getDerivedStateFromProps,te=typeof ee=="function"||typeof E.getSnapshotBeforeUpdate=="function";te||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(C!==d||N!==K)&&Sy(s,E,d,K),Fi=!1;var Z=s.memoizedState;E.state=Z,ec(s,d,E,p),N=s.memoizedState,C!==d||Z!==N||Xt.current||Fi?(typeof ee=="function"&&(Gh(s,l,ee,d),N=s.memoizedState),(C=Fi||wy(s,l,C,d,Z,N,K))?(te||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(s.flags|=4194308)):(typeof E.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=d,s.memoizedState=N),E.props=d,E.state=N,E.context=K,d=C):(typeof E.componentDidMount=="function"&&(s.flags|=4194308),d=!1)}else{E=s.stateNode,Qg(r,s),C=s.memoizedProps,K=s.type===s.elementType?C:Un(s.type,C),E.props=K,te=s.pendingProps,Z=E.context,N=l.contextType,typeof N=="object"&&N!==null?N=bn(N):(N=Zt(l)?Is:Lt.current,N=Lo(s,N));var le=l.getDerivedStateFromProps;(ee=typeof le=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(C!==te||Z!==N)&&Sy(s,E,d,N),Fi=!1,Z=s.memoizedState,E.state=Z,ec(s,d,E,p);var fe=s.memoizedState;C!==te||Z!==fe||Xt.current||Fi?(typeof le=="function"&&(Gh(s,l,le,d),fe=s.memoizedState),(K=Fi||wy(s,l,K,d,Z,fe,N)||!1)?(ee||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(d,fe,N),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(d,fe,N)),typeof E.componentDidUpdate=="function"&&(s.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof E.componentDidUpdate!="function"||C===r.memoizedProps&&Z===r.memoizedState||(s.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||C===r.memoizedProps&&Z===r.memoizedState||(s.flags|=1024),s.memoizedProps=d,s.memoizedState=fe),E.props=d,E.state=fe,E.context=N,d=K):(typeof E.componentDidUpdate!="function"||C===r.memoizedProps&&Z===r.memoizedState||(s.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||C===r.memoizedProps&&Z===r.memoizedState||(s.flags|=1024),d=!1)}return Zh(r,s,l,d,y,p)}function Zh(r,s,l,d,p,y){Dy(r,s);var E=(s.flags&128)!==0;if(!d&&!E)return p&&Lg(s,l,!1),Qr(r,s,y);d=s.stateNode,dx.current=s;var C=E&&typeof l.getDerivedStateFromError!="function"?null:d.render();return s.flags|=1,r!==null&&E?(s.child=zo(s,r.child,null,y),s.child=zo(s,null,C,y)):Qt(r,s,C,y),s.memoizedState=d.state,p&&Lg(s,l,!0),s.child}function Ny(r){var s=r.stateNode;s.pendingContext?jg(r,s.pendingContext,s.pendingContext!==s.context):s.context&&jg(r,s.context,!1),jh(r,s.containerInfo)}function My(r,s,l,d,p){return Uo(),Rh(p),s.flags|=256,Qt(r,s,l,d),s.child}var ef={dehydrated:null,treeContext:null,retryLane:0};function tf(r){return{baseLanes:r,cachePool:null,transitions:null}}function jy(r,s,l){var d=s.pendingProps,p=it.current,y=!1,E=(s.flags&128)!==0,C;if((C=E)||(C=r!==null&&r.memoizedState===null?!1:(p&2)!==0),C?(y=!0,s.flags&=-129):(r===null||r.memoizedState!==null)&&(p|=1),Qe(it,p&1),r===null)return bh(s),r=s.memoizedState,r!==null&&(r=r.dehydrated,r!==null)?((s.mode&1)===0?s.lanes=1:r.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(E=d.children,r=d.fallback,y?(d=s.mode,y=s.child,E={mode:"hidden",children:E},(d&1)===0&&y!==null?(y.childLanes=0,y.pendingProps=E):y=Ec(E,d,0,null),r=Ms(r,d,l,null),y.return=s,r.return=s,y.sibling=r,s.child=y,s.child.memoizedState=tf(l),s.memoizedState=ef,r):nf(s,E));if(p=r.memoizedState,p!==null&&(C=p.dehydrated,C!==null))return hx(r,s,E,d,C,p,l);if(y){y=d.fallback,E=s.mode,p=r.child,C=p.sibling;var N={mode:"hidden",children:d.children};return(E&1)===0&&s.child!==p?(d=s.child,d.childLanes=0,d.pendingProps=N,s.deletions=null):(d=Bi(p,N),d.subtreeFlags=p.subtreeFlags&14680064),C!==null?y=Bi(C,y):(y=Ms(y,E,l,null),y.flags|=2),y.return=s,d.return=s,d.sibling=y,s.child=d,d=y,y=s.child,E=r.child.memoizedState,E=E===null?tf(l):{baseLanes:E.baseLanes|l,cachePool:null,transitions:E.transitions},y.memoizedState=E,y.childLanes=r.childLanes&~l,s.memoizedState=ef,d}return y=r.child,r=y.sibling,d=Bi(y,{mode:"visible",children:d.children}),(s.mode&1)===0&&(d.lanes=l),d.return=s,d.sibling=null,r!==null&&(l=s.deletions,l===null?(s.deletions=[r],s.flags|=16):l.push(r)),s.child=d,s.memoizedState=null,d}function nf(r,s){return s=Ec({mode:"visible",children:s},r.mode,0,null),s.return=r,r.child=s}function lc(r,s,l,d){return d!==null&&Rh(d),zo(s,r.child,null,l),r=nf(s,s.pendingProps.children),r.flags|=2,s.memoizedState=null,r}function hx(r,s,l,d,p,y,E){if(l)return s.flags&256?(s.flags&=-257,d=Jh(Error(t(422))),lc(r,s,E,d)):s.memoizedState!==null?(s.child=r.child,s.flags|=128,null):(y=d.fallback,p=s.mode,d=Ec({mode:"visible",children:d.children},p,0,null),y=Ms(y,p,E,null),y.flags|=2,d.return=s,y.return=s,d.sibling=y,s.child=d,(s.mode&1)!==0&&zo(s,r.child,null,E),s.child.memoizedState=tf(E),s.memoizedState=ef,y);if((s.mode&1)===0)return lc(r,s,E,null);if(p.data==="$!"){if(d=p.nextSibling&&p.nextSibling.dataset,d)var C=d.dgst;return d=C,y=Error(t(419)),d=Jh(y,d,void 0),lc(r,s,E,d)}if(C=(E&r.childLanes)!==0,en||C){if(d=At,d!==null){switch(E&-E){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(d.suspendedLanes|E))!==0?0:p,p!==0&&p!==y.retryLane&&(y.retryLane=p,Kr(r,p),$n(d,r,p,-1))}return _f(),d=Jh(Error(t(421))),lc(r,s,E,d)}return p.data==="$?"?(s.flags|=128,s.child=r.child,s=Ix.bind(null,r),p._reactRetry=s,null):(r=y.treeContext,gn=Ri(p.nextSibling),mn=s,nt=!0,Bn=null,r!==null&&(kn[An++]=Hr,kn[An++]=qr,kn[An++]=ks,Hr=r.id,qr=r.overflow,ks=s),s=nf(s,d.children),s.flags|=4096,s)}function Oy(r,s,l){r.lanes|=s;var d=r.alternate;d!==null&&(d.lanes|=s),Fh(r.return,s,l)}function rf(r,s,l,d,p){var y=r.memoizedState;y===null?r.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:d,tail:l,tailMode:p}:(y.isBackwards=s,y.rendering=null,y.renderingStartTime=0,y.last=d,y.tail=l,y.tailMode=p)}function Ly(r,s,l){var d=s.pendingProps,p=d.revealOrder,y=d.tail;if(Qt(r,s,d.children,l),d=it.current,(d&2)!==0)d=d&1|2,s.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=s.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&Oy(r,l,s);else if(r.tag===19)Oy(r,l,s);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===s)break e;for(;r.sibling===null;){if(r.return===null||r.return===s)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}d&=1}if(Qe(it,d),(s.mode&1)===0)s.memoizedState=null;else switch(p){case"forwards":for(l=s.child,p=null;l!==null;)r=l.alternate,r!==null&&tc(r)===null&&(p=l),l=l.sibling;l=p,l===null?(p=s.child,s.child=null):(p=l.sibling,l.sibling=null),rf(s,!1,p,l,y);break;case"backwards":for(l=null,p=s.child,s.child=null;p!==null;){if(r=p.alternate,r!==null&&tc(r)===null){s.child=p;break}r=p.sibling,p.sibling=l,l=p,p=r}rf(s,!0,l,null,y);break;case"together":rf(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function uc(r,s){(s.mode&1)===0&&r!==null&&(r.alternate=null,s.alternate=null,s.flags|=2)}function Qr(r,s,l){if(r!==null&&(s.dependencies=r.dependencies),Ps|=s.lanes,(l&s.childLanes)===0)return null;if(r!==null&&s.child!==r.child)throw Error(t(153));if(s.child!==null){for(r=s.child,l=Bi(r,r.pendingProps),s.child=l,l.return=s;r.sibling!==null;)r=r.sibling,l=l.sibling=Bi(r,r.pendingProps),l.return=s;l.sibling=null}return s.child}function fx(r,s,l){switch(s.tag){case 3:Ny(s),Uo();break;case 5:Xg(s);break;case 1:Zt(s.type)&&Hu(s);break;case 4:jh(s,s.stateNode.containerInfo);break;case 10:var d=s.type._context,p=s.memoizedProps.value;Qe(Yu,d._currentValue),d._currentValue=p;break;case 13:if(d=s.memoizedState,d!==null)return d.dehydrated!==null?(Qe(it,it.current&1),s.flags|=128,null):(l&s.child.childLanes)!==0?jy(r,s,l):(Qe(it,it.current&1),r=Qr(r,s,l),r!==null?r.sibling:null);Qe(it,it.current&1);break;case 19:if(d=(l&s.childLanes)!==0,(r.flags&128)!==0){if(d)return Ly(r,s,l);s.flags|=128}if(p=s.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Qe(it,it.current),d)break;return null;case 22:case 23:return s.lanes=0,Py(r,s,l)}return Qr(r,s,l)}var Vy,sf,By,Uy;Vy=function(r,s){for(var l=s.child;l!==null;){if(l.tag===5||l.tag===6)r.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break;for(;l.sibling===null;){if(l.return===null||l.return===s)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},sf=function(){},By=function(r,s,l,d){var p=r.memoizedProps;if(p!==d){r=s.stateNode,Rs(vr.current);var y=null;switch(l){case"input":p=uo(r,p),d=uo(r,d),y=[];break;case"select":p=ue({},p,{value:void 0}),d=ue({},d,{value:void 0}),y=[];break;case"textarea":p=Ra(r,p),d=Ra(r,d),y=[];break;default:typeof p.onClick!="function"&&typeof d.onClick=="function"&&(r.onclick=zu)}jn(l,d);var E;l=null;for(K in p)if(!d.hasOwnProperty(K)&&p.hasOwnProperty(K)&&p[K]!=null)if(K==="style"){var C=p[K];for(E in C)C.hasOwnProperty(E)&&(l||(l={}),l[E]="")}else K!=="dangerouslySetInnerHTML"&&K!=="children"&&K!=="suppressContentEditableWarning"&&K!=="suppressHydrationWarning"&&K!=="autoFocus"&&(o.hasOwnProperty(K)?y||(y=[]):(y=y||[]).push(K,null));for(K in d){var N=d[K];if(C=p!=null?p[K]:void 0,d.hasOwnProperty(K)&&N!==C&&(N!=null||C!=null))if(K==="style")if(C){for(E in C)!C.hasOwnProperty(E)||N&&N.hasOwnProperty(E)||(l||(l={}),l[E]="");for(E in N)N.hasOwnProperty(E)&&C[E]!==N[E]&&(l||(l={}),l[E]=N[E])}else l||(y||(y=[]),y.push(K,l)),l=N;else K==="dangerouslySetInnerHTML"?(N=N?N.__html:void 0,C=C?C.__html:void 0,N!=null&&C!==N&&(y=y||[]).push(K,N)):K==="children"?typeof N!="string"&&typeof N!="number"||(y=y||[]).push(K,""+N):K!=="suppressContentEditableWarning"&&K!=="suppressHydrationWarning"&&(o.hasOwnProperty(K)?(N!=null&&K==="onScroll"&&Ze("scroll",r),y||C===N||(y=[])):(y=y||[]).push(K,N))}l&&(y=y||[]).push("style",l);var K=y;(s.updateQueue=K)&&(s.flags|=4)}},Uy=function(r,s,l,d){l!==d&&(s.flags|=4)};function ml(r,s){if(!nt)switch(r.tailMode){case"hidden":s=r.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?r.tail=null:l.sibling=null;break;case"collapsed":l=r.tail;for(var d=null;l!==null;)l.alternate!==null&&(d=l),l=l.sibling;d===null?s||r.tail===null?r.tail=null:r.tail.sibling=null:d.sibling=null}}function Bt(r){var s=r.alternate!==null&&r.alternate.child===r.child,l=0,d=0;if(s)for(var p=r.child;p!==null;)l|=p.lanes|p.childLanes,d|=p.subtreeFlags&14680064,d|=p.flags&14680064,p.return=r,p=p.sibling;else for(p=r.child;p!==null;)l|=p.lanes|p.childLanes,d|=p.subtreeFlags,d|=p.flags,p.return=r,p=p.sibling;return r.subtreeFlags|=d,r.childLanes=l,s}function px(r,s,l){var d=s.pendingProps;switch(kh(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bt(s),null;case 1:return Zt(s.type)&&$u(),Bt(s),null;case 3:return d=s.stateNode,Ho(),et(Xt),et(Lt),Vh(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(r===null||r.child===null)&&(Qu(s)?s.flags|=4:r===null||r.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Bn!==null&&(gf(Bn),Bn=null))),sf(r,s),Bt(s),null;case 5:Oh(s);var p=Rs(cl.current);if(l=s.type,r!==null&&s.stateNode!=null)By(r,s,l,d,p),r.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!d){if(s.stateNode===null)throw Error(t(166));return Bt(s),null}if(r=Rs(vr.current),Qu(s)){d=s.stateNode,l=s.type;var y=s.memoizedProps;switch(d[yr]=s,d[sl]=y,r=(s.mode&1)!==0,l){case"dialog":Ze("cancel",d),Ze("close",d);break;case"iframe":case"object":case"embed":Ze("load",d);break;case"video":case"audio":for(p=0;p<nl.length;p++)Ze(nl[p],d);break;case"source":Ze("error",d);break;case"img":case"image":case"link":Ze("error",d),Ze("load",d);break;case"details":Ze("toggle",d);break;case"input":fu(d,y),Ze("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!y.multiple},Ze("invalid",d);break;case"textarea":Ca(d,y),Ze("invalid",d)}jn(l,y),p=null;for(var E in y)if(y.hasOwnProperty(E)){var C=y[E];E==="children"?typeof C=="string"?d.textContent!==C&&(y.suppressHydrationWarning!==!0&&Uu(d.textContent,C,r),p=["children",C]):typeof C=="number"&&d.textContent!==""+C&&(y.suppressHydrationWarning!==!0&&Uu(d.textContent,C,r),p=["children",""+C]):o.hasOwnProperty(E)&&C!=null&&E==="onScroll"&&Ze("scroll",d)}switch(l){case"input":lo(d),ba(d,y,!0);break;case"textarea":lo(d),fi(d);break;case"select":case"option":break;default:typeof y.onClick=="function"&&(d.onclick=zu)}d=p,s.updateQueue=d,d!==null&&(s.flags|=4)}else{E=p.nodeType===9?p:p.ownerDocument,r==="http://www.w3.org/1999/xhtml"&&(r=Pa(l)),r==="http://www.w3.org/1999/xhtml"?l==="script"?(r=E.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild)):typeof d.is=="string"?r=E.createElement(l,{is:d.is}):(r=E.createElement(l),l==="select"&&(E=r,d.multiple?E.multiple=!0:d.size&&(E.size=d.size))):r=E.createElementNS(r,l),r[yr]=s,r[sl]=d,Vy(r,s,!1,!1),s.stateNode=r;e:{switch(E=po(l,d),l){case"dialog":Ze("cancel",r),Ze("close",r),p=d;break;case"iframe":case"object":case"embed":Ze("load",r),p=d;break;case"video":case"audio":for(p=0;p<nl.length;p++)Ze(nl[p],r);p=d;break;case"source":Ze("error",r),p=d;break;case"img":case"image":case"link":Ze("error",r),Ze("load",r),p=d;break;case"details":Ze("toggle",r),p=d;break;case"input":fu(r,d),p=uo(r,d),Ze("invalid",r);break;case"option":p=d;break;case"select":r._wrapperState={wasMultiple:!!d.multiple},p=ue({},d,{value:void 0}),Ze("invalid",r);break;case"textarea":Ca(r,d),p=Ra(r,d),Ze("invalid",r);break;default:p=d}jn(l,p),C=p;for(y in C)if(C.hasOwnProperty(y)){var N=C[y];y==="style"?fo(r,N):y==="dangerouslySetInnerHTML"?(N=N?N.__html:void 0,N!=null&&mu(r,N)):y==="children"?typeof N=="string"?(l!=="textarea"||N!=="")&&cs(r,N):typeof N=="number"&&cs(r,""+N):y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&y!=="autoFocus"&&(o.hasOwnProperty(y)?N!=null&&y==="onScroll"&&Ze("scroll",r):N!=null&&q(r,y,N,E))}switch(l){case"input":lo(r),ba(r,d,!1);break;case"textarea":lo(r),fi(r);break;case"option":d.value!=null&&r.setAttribute("value",""+Be(d.value));break;case"select":r.multiple=!!d.multiple,y=d.value,y!=null?Mn(r,!!d.multiple,y,!1):d.defaultValue!=null&&Mn(r,!!d.multiple,d.defaultValue,!0);break;default:typeof p.onClick=="function"&&(r.onclick=zu)}switch(l){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return Bt(s),null;case 6:if(r&&s.stateNode!=null)Uy(r,s,r.memoizedProps,d);else{if(typeof d!="string"&&s.stateNode===null)throw Error(t(166));if(l=Rs(cl.current),Rs(vr.current),Qu(s)){if(d=s.stateNode,l=s.memoizedProps,d[yr]=s,(y=d.nodeValue!==l)&&(r=mn,r!==null))switch(r.tag){case 3:Uu(d.nodeValue,l,(r.mode&1)!==0);break;case 5:r.memoizedProps.suppressHydrationWarning!==!0&&Uu(d.nodeValue,l,(r.mode&1)!==0)}y&&(s.flags|=4)}else d=(l.nodeType===9?l:l.ownerDocument).createTextNode(d),d[yr]=s,s.stateNode=d}return Bt(s),null;case 13:if(et(it),d=s.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(nt&&gn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)$g(),Uo(),s.flags|=98560,y=!1;else if(y=Qu(s),d!==null&&d.dehydrated!==null){if(r===null){if(!y)throw Error(t(318));if(y=s.memoizedState,y=y!==null?y.dehydrated:null,!y)throw Error(t(317));y[yr]=s}else Uo(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;Bt(s),y=!1}else Bn!==null&&(gf(Bn),Bn=null),y=!0;if(!y)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=l,s):(d=d!==null,d!==(r!==null&&r.memoizedState!==null)&&d&&(s.child.flags|=8192,(s.mode&1)!==0&&(r===null||(it.current&1)!==0?Tt===0&&(Tt=3):_f())),s.updateQueue!==null&&(s.flags|=4),Bt(s),null);case 4:return Ho(),sf(r,s),r===null&&rl(s.stateNode.containerInfo),Bt(s),null;case 10:return Dh(s.type._context),Bt(s),null;case 17:return Zt(s.type)&&$u(),Bt(s),null;case 19:if(et(it),y=s.memoizedState,y===null)return Bt(s),null;if(d=(s.flags&128)!==0,E=y.rendering,E===null)if(d)ml(y,!1);else{if(Tt!==0||r!==null&&(r.flags&128)!==0)for(r=s.child;r!==null;){if(E=tc(r),E!==null){for(s.flags|=128,ml(y,!1),d=E.updateQueue,d!==null&&(s.updateQueue=d,s.flags|=4),s.subtreeFlags=0,d=l,l=s.child;l!==null;)y=l,r=d,y.flags&=14680066,E=y.alternate,E===null?(y.childLanes=0,y.lanes=r,y.child=null,y.subtreeFlags=0,y.memoizedProps=null,y.memoizedState=null,y.updateQueue=null,y.dependencies=null,y.stateNode=null):(y.childLanes=E.childLanes,y.lanes=E.lanes,y.child=E.child,y.subtreeFlags=0,y.deletions=null,y.memoizedProps=E.memoizedProps,y.memoizedState=E.memoizedState,y.updateQueue=E.updateQueue,y.type=E.type,r=E.dependencies,y.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext}),l=l.sibling;return Qe(it,it.current&1|2),s.child}r=r.sibling}y.tail!==null&&Xe()>Qo&&(s.flags|=128,d=!0,ml(y,!1),s.lanes=4194304)}else{if(!d)if(r=tc(E),r!==null){if(s.flags|=128,d=!0,l=r.updateQueue,l!==null&&(s.updateQueue=l,s.flags|=4),ml(y,!0),y.tail===null&&y.tailMode==="hidden"&&!E.alternate&&!nt)return Bt(s),null}else 2*Xe()-y.renderingStartTime>Qo&&l!==1073741824&&(s.flags|=128,d=!0,ml(y,!1),s.lanes=4194304);y.isBackwards?(E.sibling=s.child,s.child=E):(l=y.last,l!==null?l.sibling=E:s.child=E,y.last=E)}return y.tail!==null?(s=y.tail,y.rendering=s,y.tail=s.sibling,y.renderingStartTime=Xe(),s.sibling=null,l=it.current,Qe(it,d?l&1|2:l&1),s):(Bt(s),null);case 22:case 23:return vf(),d=s.memoizedState!==null,r!==null&&r.memoizedState!==null!==d&&(s.flags|=8192),d&&(s.mode&1)!==0?(yn&1073741824)!==0&&(Bt(s),s.subtreeFlags&6&&(s.flags|=8192)):Bt(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function mx(r,s){switch(kh(s),s.tag){case 1:return Zt(s.type)&&$u(),r=s.flags,r&65536?(s.flags=r&-65537|128,s):null;case 3:return Ho(),et(Xt),et(Lt),Vh(),r=s.flags,(r&65536)!==0&&(r&128)===0?(s.flags=r&-65537|128,s):null;case 5:return Oh(s),null;case 13:if(et(it),r=s.memoizedState,r!==null&&r.dehydrated!==null){if(s.alternate===null)throw Error(t(340));Uo()}return r=s.flags,r&65536?(s.flags=r&-65537|128,s):null;case 19:return et(it),null;case 4:return Ho(),null;case 10:return Dh(s.type._context),null;case 22:case 23:return vf(),null;case 24:return null;default:return null}}var cc=!1,Ut=!1,gx=typeof WeakSet=="function"?WeakSet:Set,he=null;function Ko(r,s){var l=r.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(d){lt(r,s,d)}else l.current=null}function of(r,s,l){try{l()}catch(d){lt(r,s,d)}}var zy=!1;function yx(r,s){if(yh=Br,r=wg(),uh(r)){if("selectionStart"in r)var l={start:r.selectionStart,end:r.selectionEnd};else e:{l=(l=r.ownerDocument)&&l.defaultView||window;var d=l.getSelection&&l.getSelection();if(d&&d.rangeCount!==0){l=d.anchorNode;var p=d.anchorOffset,y=d.focusNode;d=d.focusOffset;try{l.nodeType,y.nodeType}catch{l=null;break e}var E=0,C=-1,N=-1,K=0,ee=0,te=r,Z=null;t:for(;;){for(var le;te!==l||p!==0&&te.nodeType!==3||(C=E+p),te!==y||d!==0&&te.nodeType!==3||(N=E+d),te.nodeType===3&&(E+=te.nodeValue.length),(le=te.firstChild)!==null;)Z=te,te=le;for(;;){if(te===r)break t;if(Z===l&&++K===p&&(C=E),Z===y&&++ee===d&&(N=E),(le=te.nextSibling)!==null)break;te=Z,Z=te.parentNode}te=le}l=C===-1||N===-1?null:{start:C,end:N}}else l=null}l=l||{start:0,end:0}}else l=null;for(vh={focusedElem:r,selectionRange:l},Br=!1,he=s;he!==null;)if(s=he,r=s.child,(s.subtreeFlags&1028)!==0&&r!==null)r.return=s,he=r;else for(;he!==null;){s=he;try{var fe=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(fe!==null){var pe=fe.memoizedProps,mt=fe.memoizedState,z=s.stateNode,O=z.getSnapshotBeforeUpdate(s.elementType===s.type?pe:Un(s.type,pe),mt);z.__reactInternalSnapshotBeforeUpdate=O}break;case 3:var H=s.stateNode.containerInfo;H.nodeType===1?H.textContent="":H.nodeType===9&&H.documentElement&&H.removeChild(H.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(ne){lt(s,s.return,ne)}if(r=s.sibling,r!==null){r.return=s.return,he=r;break}he=s.return}return fe=zy,zy=!1,fe}function gl(r,s,l){var d=s.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var p=d=d.next;do{if((p.tag&r)===r){var y=p.destroy;p.destroy=void 0,y!==void 0&&of(s,l,y)}p=p.next}while(p!==d)}}function dc(r,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var l=s=s.next;do{if((l.tag&r)===r){var d=l.create;l.destroy=d()}l=l.next}while(l!==s)}}function af(r){var s=r.ref;if(s!==null){var l=r.stateNode;switch(r.tag){case 5:r=l;break;default:r=l}typeof s=="function"?s(r):s.current=r}}function Wy(r){var s=r.alternate;s!==null&&(r.alternate=null,Wy(s)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(s=r.stateNode,s!==null&&(delete s[yr],delete s[sl],delete s[Sh],delete s[ZS],delete s[ex])),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}function $y(r){return r.tag===5||r.tag===3||r.tag===4}function Hy(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||$y(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function lf(r,s,l){var d=r.tag;if(d===5||d===6)r=r.stateNode,s?l.nodeType===8?l.parentNode.insertBefore(r,s):l.insertBefore(r,s):(l.nodeType===8?(s=l.parentNode,s.insertBefore(r,l)):(s=l,s.appendChild(r)),l=l._reactRootContainer,l!=null||s.onclick!==null||(s.onclick=zu));else if(d!==4&&(r=r.child,r!==null))for(lf(r,s,l),r=r.sibling;r!==null;)lf(r,s,l),r=r.sibling}function uf(r,s,l){var d=r.tag;if(d===5||d===6)r=r.stateNode,s?l.insertBefore(r,s):l.appendChild(r);else if(d!==4&&(r=r.child,r!==null))for(uf(r,s,l),r=r.sibling;r!==null;)uf(r,s,l),r=r.sibling}var Dt=null,zn=!1;function Mi(r,s,l){for(l=l.child;l!==null;)qy(r,s,l),l=l.sibling}function qy(r,s,l){if(un&&typeof un.onCommitFiberUnmount=="function")try{un.onCommitFiberUnmount(ms,l)}catch{}switch(l.tag){case 5:Ut||Ko(l,s);case 6:var d=Dt,p=zn;Dt=null,Mi(r,s,l),Dt=d,zn=p,Dt!==null&&(zn?(r=Dt,l=l.stateNode,r.nodeType===8?r.parentNode.removeChild(l):r.removeChild(l)):Dt.removeChild(l.stateNode));break;case 18:Dt!==null&&(zn?(r=Dt,l=l.stateNode,r.nodeType===8?Eh(r.parentNode,l):r.nodeType===1&&Eh(r,l),Ii(r)):Eh(Dt,l.stateNode));break;case 4:d=Dt,p=zn,Dt=l.stateNode.containerInfo,zn=!0,Mi(r,s,l),Dt=d,zn=p;break;case 0:case 11:case 14:case 15:if(!Ut&&(d=l.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){p=d=d.next;do{var y=p,E=y.destroy;y=y.tag,E!==void 0&&((y&2)!==0||(y&4)!==0)&&of(l,s,E),p=p.next}while(p!==d)}Mi(r,s,l);break;case 1:if(!Ut&&(Ko(l,s),d=l.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=l.memoizedProps,d.state=l.memoizedState,d.componentWillUnmount()}catch(C){lt(l,s,C)}Mi(r,s,l);break;case 21:Mi(r,s,l);break;case 22:l.mode&1?(Ut=(d=Ut)||l.memoizedState!==null,Mi(r,s,l),Ut=d):Mi(r,s,l);break;default:Mi(r,s,l)}}function Ky(r){var s=r.updateQueue;if(s!==null){r.updateQueue=null;var l=r.stateNode;l===null&&(l=r.stateNode=new gx),s.forEach(function(d){var p=kx.bind(null,r,d);l.has(d)||(l.add(d),d.then(p,p))})}}function Wn(r,s){var l=s.deletions;if(l!==null)for(var d=0;d<l.length;d++){var p=l[d];try{var y=r,E=s,C=E;e:for(;C!==null;){switch(C.tag){case 5:Dt=C.stateNode,zn=!1;break e;case 3:Dt=C.stateNode.containerInfo,zn=!0;break e;case 4:Dt=C.stateNode.containerInfo,zn=!0;break e}C=C.return}if(Dt===null)throw Error(t(160));qy(y,E,p),Dt=null,zn=!1;var N=p.alternate;N!==null&&(N.return=null),p.return=null}catch(K){lt(p,s,K)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)Gy(s,r),s=s.sibling}function Gy(r,s){var l=r.alternate,d=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:if(Wn(s,r),wr(r),d&4){try{gl(3,r,r.return),dc(3,r)}catch(pe){lt(r,r.return,pe)}try{gl(5,r,r.return)}catch(pe){lt(r,r.return,pe)}}break;case 1:Wn(s,r),wr(r),d&512&&l!==null&&Ko(l,l.return);break;case 5:if(Wn(s,r),wr(r),d&512&&l!==null&&Ko(l,l.return),r.flags&32){var p=r.stateNode;try{cs(p,"")}catch(pe){lt(r,r.return,pe)}}if(d&4&&(p=r.stateNode,p!=null)){var y=r.memoizedProps,E=l!==null?l.memoizedProps:y,C=r.type,N=r.updateQueue;if(r.updateQueue=null,N!==null)try{C==="input"&&y.type==="radio"&&y.name!=null&&co(p,y),po(C,E);var K=po(C,y);for(E=0;E<N.length;E+=2){var ee=N[E],te=N[E+1];ee==="style"?fo(p,te):ee==="dangerouslySetInnerHTML"?mu(p,te):ee==="children"?cs(p,te):q(p,ee,te,K)}switch(C){case"input":us(p,y);break;case"textarea":pu(p,y);break;case"select":var Z=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!y.multiple;var le=y.value;le!=null?Mn(p,!!y.multiple,le,!1):Z!==!!y.multiple&&(y.defaultValue!=null?Mn(p,!!y.multiple,y.defaultValue,!0):Mn(p,!!y.multiple,y.multiple?[]:"",!1))}p[sl]=y}catch(pe){lt(r,r.return,pe)}}break;case 6:if(Wn(s,r),wr(r),d&4){if(r.stateNode===null)throw Error(t(162));p=r.stateNode,y=r.memoizedProps;try{p.nodeValue=y}catch(pe){lt(r,r.return,pe)}}break;case 3:if(Wn(s,r),wr(r),d&4&&l!==null&&l.memoizedState.isDehydrated)try{Ii(s.containerInfo)}catch(pe){lt(r,r.return,pe)}break;case 4:Wn(s,r),wr(r);break;case 13:Wn(s,r),wr(r),p=r.child,p.flags&8192&&(y=p.memoizedState!==null,p.stateNode.isHidden=y,!y||p.alternate!==null&&p.alternate.memoizedState!==null||(hf=Xe())),d&4&&Ky(r);break;case 22:if(ee=l!==null&&l.memoizedState!==null,r.mode&1?(Ut=(K=Ut)||ee,Wn(s,r),Ut=K):Wn(s,r),wr(r),d&8192){if(K=r.memoizedState!==null,(r.stateNode.isHidden=K)&&!ee&&(r.mode&1)!==0)for(he=r,ee=r.child;ee!==null;){for(te=he=ee;he!==null;){switch(Z=he,le=Z.child,Z.tag){case 0:case 11:case 14:case 15:gl(4,Z,Z.return);break;case 1:Ko(Z,Z.return);var fe=Z.stateNode;if(typeof fe.componentWillUnmount=="function"){d=Z,l=Z.return;try{s=d,fe.props=s.memoizedProps,fe.state=s.memoizedState,fe.componentWillUnmount()}catch(pe){lt(d,l,pe)}}break;case 5:Ko(Z,Z.return);break;case 22:if(Z.memoizedState!==null){Yy(te);continue}}le!==null?(le.return=Z,he=le):Yy(te)}ee=ee.sibling}e:for(ee=null,te=r;;){if(te.tag===5){if(ee===null){ee=te;try{p=te.stateNode,K?(y=p.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none"):(C=te.stateNode,N=te.memoizedProps.style,E=N!=null&&N.hasOwnProperty("display")?N.display:null,C.style.display=gi("display",E))}catch(pe){lt(r,r.return,pe)}}}else if(te.tag===6){if(ee===null)try{te.stateNode.nodeValue=K?"":te.memoizedProps}catch(pe){lt(r,r.return,pe)}}else if((te.tag!==22&&te.tag!==23||te.memoizedState===null||te===r)&&te.child!==null){te.child.return=te,te=te.child;continue}if(te===r)break e;for(;te.sibling===null;){if(te.return===null||te.return===r)break e;ee===te&&(ee=null),te=te.return}ee===te&&(ee=null),te.sibling.return=te.return,te=te.sibling}}break;case 19:Wn(s,r),wr(r),d&4&&Ky(r);break;case 21:break;default:Wn(s,r),wr(r)}}function wr(r){var s=r.flags;if(s&2){try{e:{for(var l=r.return;l!==null;){if($y(l)){var d=l;break e}l=l.return}throw Error(t(160))}switch(d.tag){case 5:var p=d.stateNode;d.flags&32&&(cs(p,""),d.flags&=-33);var y=Hy(r);uf(r,y,p);break;case 3:case 4:var E=d.stateNode.containerInfo,C=Hy(r);lf(r,C,E);break;default:throw Error(t(161))}}catch(N){lt(r,r.return,N)}r.flags&=-3}s&4096&&(r.flags&=-4097)}function vx(r,s,l){he=r,Qy(r)}function Qy(r,s,l){for(var d=(r.mode&1)!==0;he!==null;){var p=he,y=p.child;if(p.tag===22&&d){var E=p.memoizedState!==null||cc;if(!E){var C=p.alternate,N=C!==null&&C.memoizedState!==null||Ut;C=cc;var K=Ut;if(cc=E,(Ut=N)&&!K)for(he=p;he!==null;)E=he,N=E.child,E.tag===22&&E.memoizedState!==null?Xy(p):N!==null?(N.return=E,he=N):Xy(p);for(;y!==null;)he=y,Qy(y),y=y.sibling;he=p,cc=C,Ut=K}Jy(r)}else(p.subtreeFlags&8772)!==0&&y!==null?(y.return=p,he=y):Jy(r)}}function Jy(r){for(;he!==null;){var s=he;if((s.flags&8772)!==0){var l=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:Ut||dc(5,s);break;case 1:var d=s.stateNode;if(s.flags&4&&!Ut)if(l===null)d.componentDidMount();else{var p=s.elementType===s.type?l.memoizedProps:Un(s.type,l.memoizedProps);d.componentDidUpdate(p,l.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var y=s.updateQueue;y!==null&&Yg(s,y,d);break;case 3:var E=s.updateQueue;if(E!==null){if(l=null,s.child!==null)switch(s.child.tag){case 5:l=s.child.stateNode;break;case 1:l=s.child.stateNode}Yg(s,E,l)}break;case 5:var C=s.stateNode;if(l===null&&s.flags&4){l=C;var N=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":N.autoFocus&&l.focus();break;case"img":N.src&&(l.src=N.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var K=s.alternate;if(K!==null){var ee=K.memoizedState;if(ee!==null){var te=ee.dehydrated;te!==null&&Ii(te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Ut||s.flags&512&&af(s)}catch(Z){lt(s,s.return,Z)}}if(s===r){he=null;break}if(l=s.sibling,l!==null){l.return=s.return,he=l;break}he=s.return}}function Yy(r){for(;he!==null;){var s=he;if(s===r){he=null;break}var l=s.sibling;if(l!==null){l.return=s.return,he=l;break}he=s.return}}function Xy(r){for(;he!==null;){var s=he;try{switch(s.tag){case 0:case 11:case 15:var l=s.return;try{dc(4,s)}catch(N){lt(s,l,N)}break;case 1:var d=s.stateNode;if(typeof d.componentDidMount=="function"){var p=s.return;try{d.componentDidMount()}catch(N){lt(s,p,N)}}var y=s.return;try{af(s)}catch(N){lt(s,y,N)}break;case 5:var E=s.return;try{af(s)}catch(N){lt(s,E,N)}}}catch(N){lt(s,s.return,N)}if(s===r){he=null;break}var C=s.sibling;if(C!==null){C.return=s.return,he=C;break}he=s.return}}var _x=Math.ceil,hc=Y.ReactCurrentDispatcher,cf=Y.ReactCurrentOwner,Cn=Y.ReactCurrentBatchConfig,Ue=0,At=null,_t=null,Ft=0,yn=0,Go=Ci(0),Tt=0,yl=null,Ps=0,fc=0,df=0,vl=null,tn=null,hf=0,Qo=1/0,Jr=null,pc=!1,ff=null,ji=null,mc=!1,Oi=null,gc=0,_l=0,pf=null,yc=-1,vc=0;function Jt(){return(Ue&6)!==0?Xe():yc!==-1?yc:yc=Xe()}function Li(r){return(r.mode&1)===0?1:(Ue&2)!==0&&Ft!==0?Ft&-Ft:nx.transition!==null?(vc===0&&(vc=Ba()),vc):(r=je,r!==0||(r=window.event,r=r===void 0?16:To(r.type)),r)}function $n(r,s,l,d){if(50<_l)throw _l=0,pf=null,Error(t(185));_s(r,l,d),((Ue&2)===0||r!==At)&&(r===At&&((Ue&2)===0&&(fc|=l),Tt===4&&Vi(r,Ft)),nn(r,d),l===1&&Ue===0&&(s.mode&1)===0&&(Qo=Xe()+500,qu&&Di()))}function nn(r,s){var l=r.callbackNode;vs(r,s);var d=Or(r,r===At?Ft:0);if(d===0)l!==null&&yo(l),r.callbackNode=null,r.callbackPriority=0;else if(s=d&-d,r.callbackPriority!==s){if(l!=null&&yo(l),s===1)r.tag===0?tx(e0.bind(null,r)):Vg(e0.bind(null,r)),YS(function(){(Ue&6)===0&&Di()}),l=null;else{switch(ar(d)){case 1:l=vo;break;case 4:l=Oa;break;case 16:l=ps;break;case 536870912:l=_o;break;default:l=ps}l=l0(l,Zy.bind(null,r))}r.callbackPriority=s,r.callbackNode=l}}function Zy(r,s){if(yc=-1,vc=0,(Ue&6)!==0)throw Error(t(327));var l=r.callbackNode;if(Jo()&&r.callbackNode!==l)return null;var d=Or(r,r===At?Ft:0);if(d===0)return null;if((d&30)!==0||(d&r.expiredLanes)!==0||s)s=_c(r,d);else{s=d;var p=Ue;Ue|=2;var y=n0();(At!==r||Ft!==s)&&(Jr=null,Qo=Xe()+500,Fs(r,s));do try{Sx();break}catch(C){t0(r,C)}while(!0);Ph(),hc.current=y,Ue=p,_t!==null?s=0:(At=null,Ft=0,s=Tt)}if(s!==0){if(s===2&&(p=Va(r),p!==0&&(d=p,s=mf(r,p))),s===1)throw l=yl,Fs(r,0),Vi(r,d),nn(r,Xe()),l;if(s===6)Vi(r,d);else{if(p=r.current.alternate,(d&30)===0&&!wx(p)&&(s=_c(r,d),s===2&&(y=Va(r),y!==0&&(d=y,s=mf(r,y))),s===1))throw l=yl,Fs(r,0),Vi(r,d),nn(r,Xe()),l;switch(r.finishedWork=p,r.finishedLanes=d,s){case 0:case 1:throw Error(t(345));case 2:Ns(r,tn,Jr);break;case 3:if(Vi(r,d),(d&130023424)===d&&(s=hf+500-Xe(),10<s)){if(Or(r,0)!==0)break;if(p=r.suspendedLanes,(p&d)!==d){Jt(),r.pingedLanes|=r.suspendedLanes&p;break}r.timeoutHandle=wh(Ns.bind(null,r,tn,Jr),s);break}Ns(r,tn,Jr);break;case 4:if(Vi(r,d),(d&4194240)===d)break;for(s=r.eventTimes,p=-1;0<d;){var E=31-cn(d);y=1<<E,E=s[E],E>p&&(p=E),d&=~y}if(d=p,d=Xe()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*_x(d/1960))-d,10<d){r.timeoutHandle=wh(Ns.bind(null,r,tn,Jr),d);break}Ns(r,tn,Jr);break;case 5:Ns(r,tn,Jr);break;default:throw Error(t(329))}}}return nn(r,Xe()),r.callbackNode===l?Zy.bind(null,r):null}function mf(r,s){var l=vl;return r.current.memoizedState.isDehydrated&&(Fs(r,s).flags|=256),r=_c(r,s),r!==2&&(s=tn,tn=l,s!==null&&gf(s)),r}function gf(r){tn===null?tn=r:tn.push.apply(tn,r)}function wx(r){for(var s=r;;){if(s.flags&16384){var l=s.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var d=0;d<l.length;d++){var p=l[d],y=p.getSnapshot;p=p.value;try{if(!Vn(y(),p))return!1}catch{return!1}}}if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;else{if(s===r)break;for(;s.sibling===null;){if(s.return===null||s.return===r)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Vi(r,s){for(s&=~df,s&=~fc,r.suspendedLanes|=s,r.pingedLanes&=~s,r=r.expirationTimes;0<s;){var l=31-cn(s),d=1<<l;r[l]=-1,s&=~d}}function e0(r){if((Ue&6)!==0)throw Error(t(327));Jo();var s=Or(r,0);if((s&1)===0)return nn(r,Xe()),null;var l=_c(r,s);if(r.tag!==0&&l===2){var d=Va(r);d!==0&&(s=d,l=mf(r,d))}if(l===1)throw l=yl,Fs(r,0),Vi(r,s),nn(r,Xe()),l;if(l===6)throw Error(t(345));return r.finishedWork=r.current.alternate,r.finishedLanes=s,Ns(r,tn,Jr),nn(r,Xe()),null}function yf(r,s){var l=Ue;Ue|=1;try{return r(s)}finally{Ue=l,Ue===0&&(Qo=Xe()+500,qu&&Di())}}function Ds(r){Oi!==null&&Oi.tag===0&&(Ue&6)===0&&Jo();var s=Ue;Ue|=1;var l=Cn.transition,d=je;try{if(Cn.transition=null,je=1,r)return r()}finally{je=d,Cn.transition=l,Ue=s,(Ue&6)===0&&Di()}}function vf(){yn=Go.current,et(Go)}function Fs(r,s){r.finishedWork=null,r.finishedLanes=0;var l=r.timeoutHandle;if(l!==-1&&(r.timeoutHandle=-1,JS(l)),_t!==null)for(l=_t.return;l!==null;){var d=l;switch(kh(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&$u();break;case 3:Ho(),et(Xt),et(Lt),Vh();break;case 5:Oh(d);break;case 4:Ho();break;case 13:et(it);break;case 19:et(it);break;case 10:Dh(d.type._context);break;case 22:case 23:vf()}l=l.return}if(At=r,_t=r=Bi(r.current,null),Ft=yn=s,Tt=0,yl=null,df=fc=Ps=0,tn=vl=null,bs!==null){for(s=0;s<bs.length;s++)if(l=bs[s],d=l.interleaved,d!==null){l.interleaved=null;var p=d.next,y=l.pending;if(y!==null){var E=y.next;y.next=p,d.next=E}l.pending=d}bs=null}return r}function t0(r,s){do{var l=_t;try{if(Ph(),nc.current=oc,rc){for(var d=st.memoizedState;d!==null;){var p=d.queue;p!==null&&(p.pending=null),d=d.next}rc=!1}if(Cs=0,kt=xt=st=null,dl=!1,hl=0,cf.current=null,l===null||l.return===null){Tt=1,yl=s,_t=null;break}e:{var y=r,E=l.return,C=l,N=s;if(s=Ft,C.flags|=32768,N!==null&&typeof N=="object"&&typeof N.then=="function"){var K=N,ee=C,te=ee.tag;if((ee.mode&1)===0&&(te===0||te===11||te===15)){var Z=ee.alternate;Z?(ee.updateQueue=Z.updateQueue,ee.memoizedState=Z.memoizedState,ee.lanes=Z.lanes):(ee.updateQueue=null,ee.memoizedState=null)}var le=ky(E);if(le!==null){le.flags&=-257,Ay(le,E,C,y,s),le.mode&1&&Iy(y,K,s),s=le,N=K;var fe=s.updateQueue;if(fe===null){var pe=new Set;pe.add(N),s.updateQueue=pe}else fe.add(N);break e}else{if((s&1)===0){Iy(y,K,s),_f();break e}N=Error(t(426))}}else if(nt&&C.mode&1){var mt=ky(E);if(mt!==null){(mt.flags&65536)===0&&(mt.flags|=256),Ay(mt,E,C,y,s),Rh(qo(N,C));break e}}y=N=qo(N,C),Tt!==4&&(Tt=2),vl===null?vl=[y]:vl.push(y),y=E;do{switch(y.tag){case 3:y.flags|=65536,s&=-s,y.lanes|=s;var z=xy(y,N,s);Jg(y,z);break e;case 1:C=N;var O=y.type,H=y.stateNode;if((y.flags&128)===0&&(typeof O.getDerivedStateFromError=="function"||H!==null&&typeof H.componentDidCatch=="function"&&(ji===null||!ji.has(H)))){y.flags|=65536,s&=-s,y.lanes|=s;var ne=Ty(y,C,s);Jg(y,ne);break e}}y=y.return}while(y!==null)}i0(l)}catch(me){s=me,_t===l&&l!==null&&(_t=l=l.return);continue}break}while(!0)}function n0(){var r=hc.current;return hc.current=oc,r===null?oc:r}function _f(){(Tt===0||Tt===3||Tt===2)&&(Tt=4),At===null||(Ps&268435455)===0&&(fc&268435455)===0||Vi(At,Ft)}function _c(r,s){var l=Ue;Ue|=2;var d=n0();(At!==r||Ft!==s)&&(Jr=null,Fs(r,s));do try{Ex();break}catch(p){t0(r,p)}while(!0);if(Ph(),Ue=l,hc.current=d,_t!==null)throw Error(t(261));return At=null,Ft=0,Tt}function Ex(){for(;_t!==null;)r0(_t)}function Sx(){for(;_t!==null&&!fs();)r0(_t)}function r0(r){var s=a0(r.alternate,r,yn);r.memoizedProps=r.pendingProps,s===null?i0(r):_t=s,cf.current=null}function i0(r){var s=r;do{var l=s.alternate;if(r=s.return,(s.flags&32768)===0){if(l=px(l,s,yn),l!==null){_t=l;return}}else{if(l=mx(l,s),l!==null){l.flags&=32767,_t=l;return}if(r!==null)r.flags|=32768,r.subtreeFlags=0,r.deletions=null;else{Tt=6,_t=null;return}}if(s=s.sibling,s!==null){_t=s;return}_t=s=r}while(s!==null);Tt===0&&(Tt=5)}function Ns(r,s,l){var d=je,p=Cn.transition;try{Cn.transition=null,je=1,xx(r,s,l,d)}finally{Cn.transition=p,je=d}return null}function xx(r,s,l,d){do Jo();while(Oi!==null);if((Ue&6)!==0)throw Error(t(327));l=r.finishedWork;var p=r.finishedLanes;if(l===null)return null;if(r.finishedWork=null,r.finishedLanes=0,l===r.current)throw Error(t(177));r.callbackNode=null,r.callbackPriority=0;var y=l.lanes|l.childLanes;if(ih(r,y),r===At&&(_t=At=null,Ft=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||mc||(mc=!0,l0(ps,function(){return Jo(),null})),y=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||y){y=Cn.transition,Cn.transition=null;var E=je;je=1;var C=Ue;Ue|=4,cf.current=null,yx(r,l),Gy(l,r),WS(vh),Br=!!yh,vh=yh=null,r.current=l,vx(l),jr(),Ue=C,je=E,Cn.transition=y}else r.current=l;if(mc&&(mc=!1,Oi=r,gc=p),y=r.pendingLanes,y===0&&(ji=null),ku(l.stateNode),nn(r,Xe()),s!==null)for(d=r.onRecoverableError,l=0;l<s.length;l++)p=s[l],d(p.value,{componentStack:p.stack,digest:p.digest});if(pc)throw pc=!1,r=ff,ff=null,r;return(gc&1)!==0&&r.tag!==0&&Jo(),y=r.pendingLanes,(y&1)!==0?r===pf?_l++:(_l=0,pf=r):_l=0,Di(),null}function Jo(){if(Oi!==null){var r=ar(gc),s=Cn.transition,l=je;try{if(Cn.transition=null,je=16>r?16:r,Oi===null)var d=!1;else{if(r=Oi,Oi=null,gc=0,(Ue&6)!==0)throw Error(t(331));var p=Ue;for(Ue|=4,he=r.current;he!==null;){var y=he,E=y.child;if((he.flags&16)!==0){var C=y.deletions;if(C!==null){for(var N=0;N<C.length;N++){var K=C[N];for(he=K;he!==null;){var ee=he;switch(ee.tag){case 0:case 11:case 15:gl(8,ee,y)}var te=ee.child;if(te!==null)te.return=ee,he=te;else for(;he!==null;){ee=he;var Z=ee.sibling,le=ee.return;if(Wy(ee),ee===K){he=null;break}if(Z!==null){Z.return=le,he=Z;break}he=le}}}var fe=y.alternate;if(fe!==null){var pe=fe.child;if(pe!==null){fe.child=null;do{var mt=pe.sibling;pe.sibling=null,pe=mt}while(pe!==null)}}he=y}}if((y.subtreeFlags&2064)!==0&&E!==null)E.return=y,he=E;else e:for(;he!==null;){if(y=he,(y.flags&2048)!==0)switch(y.tag){case 0:case 11:case 15:gl(9,y,y.return)}var z=y.sibling;if(z!==null){z.return=y.return,he=z;break e}he=y.return}}var O=r.current;for(he=O;he!==null;){E=he;var H=E.child;if((E.subtreeFlags&2064)!==0&&H!==null)H.return=E,he=H;else e:for(E=O;he!==null;){if(C=he,(C.flags&2048)!==0)try{switch(C.tag){case 0:case 11:case 15:dc(9,C)}}catch(me){lt(C,C.return,me)}if(C===E){he=null;break e}var ne=C.sibling;if(ne!==null){ne.return=C.return,he=ne;break e}he=C.return}}if(Ue=p,Di(),un&&typeof un.onPostCommitFiberRoot=="function")try{un.onPostCommitFiberRoot(ms,r)}catch{}d=!0}return d}finally{je=l,Cn.transition=s}}return!1}function s0(r,s,l){s=qo(l,s),s=xy(r,s,1),r=Ni(r,s,1),s=Jt(),r!==null&&(_s(r,1,s),nn(r,s))}function lt(r,s,l){if(r.tag===3)s0(r,r,l);else for(;s!==null;){if(s.tag===3){s0(s,r,l);break}else if(s.tag===1){var d=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(ji===null||!ji.has(d))){r=qo(l,r),r=Ty(s,r,1),s=Ni(s,r,1),r=Jt(),s!==null&&(_s(s,1,r),nn(s,r));break}}s=s.return}}function Tx(r,s,l){var d=r.pingCache;d!==null&&d.delete(s),s=Jt(),r.pingedLanes|=r.suspendedLanes&l,At===r&&(Ft&l)===l&&(Tt===4||Tt===3&&(Ft&130023424)===Ft&&500>Xe()-hf?Fs(r,0):df|=l),nn(r,s)}function o0(r,s){s===0&&((r.mode&1)===0?s=1:(s=Si,Si<<=1,(Si&130023424)===0&&(Si=4194304)));var l=Jt();r=Kr(r,s),r!==null&&(_s(r,s,l),nn(r,l))}function Ix(r){var s=r.memoizedState,l=0;s!==null&&(l=s.retryLane),o0(r,l)}function kx(r,s){var l=0;switch(r.tag){case 13:var d=r.stateNode,p=r.memoizedState;p!==null&&(l=p.retryLane);break;case 19:d=r.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(s),o0(r,l)}var a0;a0=function(r,s,l){if(r!==null)if(r.memoizedProps!==s.pendingProps||Xt.current)en=!0;else{if((r.lanes&l)===0&&(s.flags&128)===0)return en=!1,fx(r,s,l);en=(r.flags&131072)!==0}else en=!1,nt&&(s.flags&1048576)!==0&&Bg(s,Gu,s.index);switch(s.lanes=0,s.tag){case 2:var d=s.type;uc(r,s),r=s.pendingProps;var p=Lo(s,Lt.current);$o(s,l),p=zh(null,s,d,r,p,l);var y=Wh();return s.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Zt(d)?(y=!0,Hu(s)):y=!1,s.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Mh(s),p.updater=ac,s.stateNode=p,p._reactInternals=s,Qh(s,d,r,l),s=Zh(null,s,d,!0,y,l)):(s.tag=0,nt&&y&&Ih(s),Qt(null,s,p,l),s=s.child),s;case 16:d=s.elementType;e:{switch(uc(r,s),r=s.pendingProps,p=d._init,d=p(d._payload),s.type=d,p=s.tag=bx(d),r=Un(d,r),p){case 0:s=Xh(null,s,d,r,l);break e;case 1:s=Fy(null,s,d,r,l);break e;case 11:s=by(null,s,d,r,l);break e;case 14:s=Ry(null,s,d,Un(d.type,r),l);break e}throw Error(t(306,d,""))}return s;case 0:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:Un(d,p),Xh(r,s,d,p,l);case 1:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:Un(d,p),Fy(r,s,d,p,l);case 3:e:{if(Ny(s),r===null)throw Error(t(387));d=s.pendingProps,y=s.memoizedState,p=y.element,Qg(r,s),ec(s,d,null,l);var E=s.memoizedState;if(d=E.element,y.isDehydrated)if(y={element:d,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},s.updateQueue.baseState=y,s.memoizedState=y,s.flags&256){p=qo(Error(t(423)),s),s=My(r,s,d,l,p);break e}else if(d!==p){p=qo(Error(t(424)),s),s=My(r,s,d,l,p);break e}else for(gn=Ri(s.stateNode.containerInfo.firstChild),mn=s,nt=!0,Bn=null,l=Kg(s,null,d,l),s.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Uo(),d===p){s=Qr(r,s,l);break e}Qt(r,s,d,l)}s=s.child}return s;case 5:return Xg(s),r===null&&bh(s),d=s.type,p=s.pendingProps,y=r!==null?r.memoizedProps:null,E=p.children,_h(d,p)?E=null:y!==null&&_h(d,y)&&(s.flags|=32),Dy(r,s),Qt(r,s,E,l),s.child;case 6:return r===null&&bh(s),null;case 13:return jy(r,s,l);case 4:return jh(s,s.stateNode.containerInfo),d=s.pendingProps,r===null?s.child=zo(s,null,d,l):Qt(r,s,d,l),s.child;case 11:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:Un(d,p),by(r,s,d,p,l);case 7:return Qt(r,s,s.pendingProps,l),s.child;case 8:return Qt(r,s,s.pendingProps.children,l),s.child;case 12:return Qt(r,s,s.pendingProps.children,l),s.child;case 10:e:{if(d=s.type._context,p=s.pendingProps,y=s.memoizedProps,E=p.value,Qe(Yu,d._currentValue),d._currentValue=E,y!==null)if(Vn(y.value,E)){if(y.children===p.children&&!Xt.current){s=Qr(r,s,l);break e}}else for(y=s.child,y!==null&&(y.return=s);y!==null;){var C=y.dependencies;if(C!==null){E=y.child;for(var N=C.firstContext;N!==null;){if(N.context===d){if(y.tag===1){N=Gr(-1,l&-l),N.tag=2;var K=y.updateQueue;if(K!==null){K=K.shared;var ee=K.pending;ee===null?N.next=N:(N.next=ee.next,ee.next=N),K.pending=N}}y.lanes|=l,N=y.alternate,N!==null&&(N.lanes|=l),Fh(y.return,l,s),C.lanes|=l;break}N=N.next}}else if(y.tag===10)E=y.type===s.type?null:y.child;else if(y.tag===18){if(E=y.return,E===null)throw Error(t(341));E.lanes|=l,C=E.alternate,C!==null&&(C.lanes|=l),Fh(E,l,s),E=y.sibling}else E=y.child;if(E!==null)E.return=y;else for(E=y;E!==null;){if(E===s){E=null;break}if(y=E.sibling,y!==null){y.return=E.return,E=y;break}E=E.return}y=E}Qt(r,s,p.children,l),s=s.child}return s;case 9:return p=s.type,d=s.pendingProps.children,$o(s,l),p=bn(p),d=d(p),s.flags|=1,Qt(r,s,d,l),s.child;case 14:return d=s.type,p=Un(d,s.pendingProps),p=Un(d.type,p),Ry(r,s,d,p,l);case 15:return Cy(r,s,s.type,s.pendingProps,l);case 17:return d=s.type,p=s.pendingProps,p=s.elementType===d?p:Un(d,p),uc(r,s),s.tag=1,Zt(d)?(r=!0,Hu(s)):r=!1,$o(s,l),Ey(s,d,p),Qh(s,d,p,l),Zh(null,s,d,!0,r,l);case 19:return Ly(r,s,l);case 22:return Py(r,s,l)}throw Error(t(156,s.tag))};function l0(r,s){return ja(r,s)}function Ax(r,s,l,d){this.tag=r,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pn(r,s,l,d){return new Ax(r,s,l,d)}function wf(r){return r=r.prototype,!(!r||!r.isReactComponent)}function bx(r){if(typeof r=="function")return wf(r)?1:0;if(r!=null){if(r=r.$$typeof,r===L)return 11;if(r===de)return 14}return 2}function Bi(r,s){var l=r.alternate;return l===null?(l=Pn(r.tag,s,r.key,r.mode),l.elementType=r.elementType,l.type=r.type,l.stateNode=r.stateNode,l.alternate=r,r.alternate=l):(l.pendingProps=s,l.type=r.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=r.flags&14680064,l.childLanes=r.childLanes,l.lanes=r.lanes,l.child=r.child,l.memoizedProps=r.memoizedProps,l.memoizedState=r.memoizedState,l.updateQueue=r.updateQueue,s=r.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},l.sibling=r.sibling,l.index=r.index,l.ref=r.ref,l}function wc(r,s,l,d,p,y){var E=2;if(d=r,typeof r=="function")wf(r)&&(E=1);else if(typeof r=="string")E=5;else e:switch(r){case I:return Ms(l.children,p,y,s);case k:E=8,p|=8;break;case R:return r=Pn(12,l,s,p|2),r.elementType=R,r.lanes=y,r;case A:return r=Pn(13,l,s,p),r.elementType=A,r.lanes=y,r;case we:return r=Pn(19,l,s,p),r.elementType=we,r.lanes=y,r;case Ve:return Ec(l,p,y,s);default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case M:E=10;break e;case b:E=9;break e;case L:E=11;break e;case de:E=14;break e;case Le:E=16,d=null;break e}throw Error(t(130,r==null?r:typeof r,""))}return s=Pn(E,l,s,p),s.elementType=r,s.type=d,s.lanes=y,s}function Ms(r,s,l,d){return r=Pn(7,r,d,s),r.lanes=l,r}function Ec(r,s,l,d){return r=Pn(22,r,d,s),r.elementType=Ve,r.lanes=l,r.stateNode={isHidden:!1},r}function Ef(r,s,l){return r=Pn(6,r,null,s),r.lanes=l,r}function Sf(r,s,l){return s=Pn(4,r.children!==null?r.children:[],r.key,s),s.lanes=l,s.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},s}function Rx(r,s,l,d,p){this.tag=s,this.containerInfo=r,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ua(0),this.expirationTimes=Ua(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ua(0),this.identifierPrefix=d,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function xf(r,s,l,d,p,y,E,C,N){return r=new Rx(r,s,l,C,N),s===1?(s=1,y===!0&&(s|=8)):s=0,y=Pn(3,null,null,s),r.current=y,y.stateNode=r,y.memoizedState={element:d,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Mh(y),r}function Cx(r,s,l){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:re,key:d==null?null:""+d,children:r,containerInfo:s,implementation:l}}function u0(r){if(!r)return Pi;r=r._reactInternals;e:{if(On(r)!==r||r.tag!==1)throw Error(t(170));var s=r;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Zt(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(r.tag===1){var l=r.type;if(Zt(l))return Og(r,l,s)}return s}function c0(r,s,l,d,p,y,E,C,N){return r=xf(l,d,!0,r,p,y,E,C,N),r.context=u0(null),l=r.current,d=Jt(),p=Li(l),y=Gr(d,p),y.callback=s??null,Ni(l,y,p),r.current.lanes=p,_s(r,p,d),nn(r,d),r}function Sc(r,s,l,d){var p=s.current,y=Jt(),E=Li(p);return l=u0(l),s.context===null?s.context=l:s.pendingContext=l,s=Gr(y,E),s.payload={element:r},d=d===void 0?null:d,d!==null&&(s.callback=d),r=Ni(p,s,E),r!==null&&($n(r,p,E,y),Zu(r,p,E)),E}function xc(r){if(r=r.current,!r.child)return null;switch(r.child.tag){case 5:return r.child.stateNode;default:return r.child.stateNode}}function d0(r,s){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var l=r.retryLane;r.retryLane=l!==0&&l<s?l:s}}function Tf(r,s){d0(r,s),(r=r.alternate)&&d0(r,s)}function Px(){return null}var h0=typeof reportError=="function"?reportError:function(r){console.error(r)};function If(r){this._internalRoot=r}Tc.prototype.render=If.prototype.render=function(r){var s=this._internalRoot;if(s===null)throw Error(t(409));Sc(r,s,null,null)},Tc.prototype.unmount=If.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var s=r.containerInfo;Ds(function(){Sc(null,r,null,null)}),s[Wr]=null}};function Tc(r){this._internalRoot=r}Tc.prototype.unstable_scheduleHydration=function(r){if(r){var s=Ha();r={blockedOn:null,target:r,priority:s};for(var l=0;l<dn.length&&s!==0&&s<dn[l].priority;l++);dn.splice(l,0,r),l===0&&So(r)}};function kf(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function Ic(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11&&(r.nodeType!==8||r.nodeValue!==" react-mount-point-unstable "))}function f0(){}function Dx(r,s,l,d,p){if(p){if(typeof d=="function"){var y=d;d=function(){var K=xc(E);y.call(K)}}var E=c0(s,d,r,0,null,!1,!1,"",f0);return r._reactRootContainer=E,r[Wr]=E.current,rl(r.nodeType===8?r.parentNode:r),Ds(),E}for(;p=r.lastChild;)r.removeChild(p);if(typeof d=="function"){var C=d;d=function(){var K=xc(N);C.call(K)}}var N=xf(r,0,!1,null,null,!1,!1,"",f0);return r._reactRootContainer=N,r[Wr]=N.current,rl(r.nodeType===8?r.parentNode:r),Ds(function(){Sc(s,N,l,d)}),N}function kc(r,s,l,d,p){var y=l._reactRootContainer;if(y){var E=y;if(typeof p=="function"){var C=p;p=function(){var N=xc(E);C.call(N)}}Sc(s,E,r,p)}else E=Dx(l,s,r,p,d);return xc(E)}Wa=function(r){switch(r.tag){case 3:var s=r.stateNode;if(s.current.memoizedState.isDehydrated){var l=We(s.pendingLanes);l!==0&&(za(s,l|1),nn(s,Xe()),(Ue&6)===0&&(Qo=Xe()+500,Di()))}break;case 13:Ds(function(){var d=Kr(r,1);if(d!==null){var p=Jt();$n(d,r,1,p)}}),Tf(r,1)}},wo=function(r){if(r.tag===13){var s=Kr(r,134217728);if(s!==null){var l=Jt();$n(s,r,134217728,l)}Tf(r,134217728)}},$a=function(r){if(r.tag===13){var s=Li(r),l=Kr(r,s);if(l!==null){var d=Jt();$n(l,r,s,d)}Tf(r,s)}},Ha=function(){return je},qa=function(r,s){var l=je;try{return je=r,s()}finally{je=l}},Fr=function(r,s,l){switch(s){case"input":if(us(r,l),s=l.name,l.type==="radio"&&s!=null){for(l=r;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<l.length;s++){var d=l[s];if(d!==r&&d.form===r.form){var p=Wu(d);if(!p)throw Error(t(90));Aa(d),us(d,p)}}}break;case"textarea":pu(r,l);break;case"select":s=l.value,s!=null&&Mn(r,!!l.multiple,s,!1)}},yu=yf,vu=Ds;var Fx={usingClientEntryPoint:!1,Events:[ol,jo,Wu,vi,_i,yf]},wl={findFiberByHostInstance:Ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Nx={bundleType:wl.bundleType,version:wl.version,rendererPackageName:wl.rendererPackageName,rendererConfig:wl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Y.ReactCurrentDispatcher,findHostInstanceByFiber:function(r){return r=Iu(r),r===null?null:r.stateNode},findFiberByHostInstance:wl.findFiberByHostInstance||Px,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ac=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ac.isDisabled&&Ac.supportsFiber)try{ms=Ac.inject(Nx),un=Ac}catch{}}return rn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fx,rn.createPortal=function(r,s){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!kf(s))throw Error(t(200));return Cx(r,s,null,l)},rn.createRoot=function(r,s){if(!kf(r))throw Error(t(299));var l=!1,d="",p=h0;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(p=s.onRecoverableError)),s=xf(r,1,!1,null,null,l,!1,d,p),r[Wr]=s.current,rl(r.nodeType===8?r.parentNode:r),new If(s)},rn.findDOMNode=function(r){if(r==null)return null;if(r.nodeType===1)return r;var s=r._reactInternals;if(s===void 0)throw typeof r.render=="function"?Error(t(188)):(r=Object.keys(r).join(","),Error(t(268,r)));return r=Iu(s),r=r===null?null:r.stateNode,r},rn.flushSync=function(r){return Ds(r)},rn.hydrate=function(r,s,l){if(!Ic(s))throw Error(t(200));return kc(null,r,s,!0,l)},rn.hydrateRoot=function(r,s,l){if(!kf(r))throw Error(t(405));var d=l!=null&&l.hydratedSources||null,p=!1,y="",E=h0;if(l!=null&&(l.unstable_strictMode===!0&&(p=!0),l.identifierPrefix!==void 0&&(y=l.identifierPrefix),l.onRecoverableError!==void 0&&(E=l.onRecoverableError)),s=c0(s,null,r,1,l??null,p,!1,y,E),r[Wr]=s.current,rl(r),d)for(r=0;r<d.length;r++)l=d[r],p=l._getVersion,p=p(l._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[l,p]:s.mutableSourceEagerHydrationData.push(l,p);return new Tc(s)},rn.render=function(r,s,l){if(!Ic(s))throw Error(t(200));return kc(null,r,s,!1,l)},rn.unmountComponentAtNode=function(r){if(!Ic(r))throw Error(t(40));return r._reactRootContainer?(Ds(function(){kc(null,null,r,!1,function(){r._reactRootContainer=null,r[Wr]=null})}),!0):!1},rn.unstable_batchedUpdates=yf,rn.unstable_renderSubtreeIntoContainer=function(r,s,l,d){if(!Ic(l))throw Error(t(200));if(r==null||r._reactInternals===void 0)throw Error(t(38));return kc(r,s,l,!1,d)},rn.version="18.3.1-next-f1338f8080-20240426",rn}var E0;function zx(){if(E0)return Rf.exports;E0=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),Rf.exports=Ux(),Rf.exports}var S0;function Wx(){if(S0)return bc;S0=1;var n=zx();return bc.createRoot=n.createRoot,bc.hydrateRoot=n.hydrateRoot,bc}var $x=Wx();/**
 * react-router v7.14.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var x0="popstate";function T0(n){return typeof n=="object"&&n!=null&&"pathname"in n&&"search"in n&&"hash"in n&&"state"in n&&"key"in n}function Hx(n={}){function e(i,o){var g;let a=(g=o.state)==null?void 0:g.masked,{pathname:u,search:h,hash:m}=a||i.location;return op("",{pathname:u,search:h,hash:m},o.state&&o.state.usr||null,o.state&&o.state.key||"default",a?{pathname:i.location.pathname,search:i.location.search,hash:i.location.hash}:void 0)}function t(i,o){return typeof o=="string"?o:Ol(o)}return Kx(e,t,null,n)}function rt(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}function Jn(n,e){if(!n){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function qx(){return Math.random().toString(36).substring(2,10)}function I0(n,e){return{usr:n.state,key:n.key,idx:e,masked:n.unstable_mask?{pathname:n.pathname,search:n.search,hash:n.hash}:void 0}}function op(n,e,t=null,i,o){return{pathname:typeof n=="string"?n:n.pathname,search:"",hash:"",...typeof e=="string"?ya(e):e,state:t,key:e&&e.key||i||qx(),unstable_mask:o}}function Ol({pathname:n="/",search:e="",hash:t=""}){return e&&e!=="?"&&(n+=e.charAt(0)==="?"?e:"?"+e),t&&t!=="#"&&(n+=t.charAt(0)==="#"?t:"#"+t),n}function ya(n){let e={};if(n){let t=n.indexOf("#");t>=0&&(e.hash=n.substring(t),n=n.substring(0,t));let i=n.indexOf("?");i>=0&&(e.search=n.substring(i),n=n.substring(0,i)),n&&(e.pathname=n)}return e}function Kx(n,e,t,i={}){let{window:o=document.defaultView,v5Compat:a=!1}=i,u=o.history,h="POP",m=null,g=_();g==null&&(g=0,u.replaceState({...u.state,idx:g},""));function _(){return(u.state||{idx:null}).idx}function S(){h="POP";let j=_(),U=j==null?null:j-g;g=j,m&&m({action:h,location:F.location,delta:U})}function T(j,U){h="PUSH";let $=T0(j)?j:op(F.location,j,U);g=_()+1;let q=I0($,g),Y=F.createHref($.unstable_mask||$);try{u.pushState(q,"",Y)}catch(oe){if(oe instanceof DOMException&&oe.name==="DataCloneError")throw oe;o.location.assign(Y)}a&&m&&m({action:h,location:F.location,delta:1})}function D(j,U){h="REPLACE";let $=T0(j)?j:op(F.location,j,U);g=_();let q=I0($,g),Y=F.createHref($.unstable_mask||$);u.replaceState(q,"",Y),a&&m&&m({action:h,location:F.location,delta:0})}function V(j){return Gx(j)}let F={get action(){return h},get location(){return n(o,u)},listen(j){if(m)throw new Error("A history only accepts one active listener");return o.addEventListener(x0,S),m=j,()=>{o.removeEventListener(x0,S),m=null}},createHref(j){return e(o,j)},createURL:V,encodeLocation(j){let U=V(j);return{pathname:U.pathname,search:U.search,hash:U.hash}},push:T,replace:D,go(j){return u.go(j)}};return F}function Gx(n,e=!1){let t="http://localhost";typeof window<"u"&&(t=window.location.origin!=="null"?window.location.origin:window.location.href),rt(t,"No window.location.(origin|href) available to create URL");let i=typeof n=="string"?n:Ol(n);return i=i.replace(/ $/,"%20"),!e&&i.startsWith("//")&&(i=t+i),new URL(i,t)}function R_(n,e,t="/"){return Qx(n,e,t,!1)}function Qx(n,e,t,i){let o=typeof e=="string"?ya(e):e,a=ri(o.pathname||"/",t);if(a==null)return null;let u=C_(n);Jx(u);let h=null;for(let m=0;h==null&&m<u.length;++m){let g=aT(a);h=sT(u[m],g,i)}return h}function C_(n,e=[],t=[],i="",o=!1){let a=(u,h,m=o,g)=>{let _={relativePath:g===void 0?u.path||"":g,caseSensitive:u.caseSensitive===!0,childrenIndex:h,route:u};if(_.relativePath.startsWith("/")){if(!_.relativePath.startsWith(i)&&m)return;rt(_.relativePath.startsWith(i),`Absolute route path "${_.relativePath}" nested under path "${i}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),_.relativePath=_.relativePath.slice(i.length)}let S=qn([i,_.relativePath]),T=t.concat(_);u.children&&u.children.length>0&&(rt(u.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${S}".`),C_(u.children,e,T,S,m)),!(u.path==null&&!u.index)&&e.push({path:S,score:rT(S,u.index),routesMeta:T})};return n.forEach((u,h)=>{var m;if(u.path===""||!((m=u.path)!=null&&m.includes("?")))a(u,h);else for(let g of P_(u.path))a(u,h,!0,g)}),e}function P_(n){let e=n.split("/");if(e.length===0)return[];let[t,...i]=e,o=t.endsWith("?"),a=t.replace(/\?$/,"");if(i.length===0)return o?[a,""]:[a];let u=P_(i.join("/")),h=[];return h.push(...u.map(m=>m===""?a:[a,m].join("/"))),o&&h.push(...u),h.map(m=>n.startsWith("/")&&m===""?"/":m)}function Jx(n){n.sort((e,t)=>e.score!==t.score?t.score-e.score:iT(e.routesMeta.map(i=>i.childrenIndex),t.routesMeta.map(i=>i.childrenIndex)))}var Yx=/^:[\w-]+$/,Xx=3,Zx=2,eT=1,tT=10,nT=-2,k0=n=>n==="*";function rT(n,e){let t=n.split("/"),i=t.length;return t.some(k0)&&(i+=nT),e&&(i+=Zx),t.filter(o=>!k0(o)).reduce((o,a)=>o+(Yx.test(a)?Xx:a===""?eT:tT),i)}function iT(n,e){return n.length===e.length&&n.slice(0,-1).every((i,o)=>i===e[o])?n[n.length-1]-e[e.length-1]:0}function sT(n,e,t=!1){let{routesMeta:i}=n,o={},a="/",u=[];for(let h=0;h<i.length;++h){let m=i[h],g=h===i.length-1,_=a==="/"?e:e.slice(a.length)||"/",S=Zc({path:m.relativePath,caseSensitive:m.caseSensitive,end:g},_),T=m.route;if(!S&&g&&t&&!i[i.length-1].route.index&&(S=Zc({path:m.relativePath,caseSensitive:m.caseSensitive,end:!1},_)),!S)return null;Object.assign(o,S.params),u.push({params:o,pathname:qn([a,S.pathname]),pathnameBase:dT(qn([a,S.pathnameBase])),route:T}),S.pathnameBase!=="/"&&(a=qn([a,S.pathnameBase]))}return u}function Zc(n,e){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[t,i]=oT(n.path,n.caseSensitive,n.end),o=e.match(t);if(!o)return null;let a=o[0],u=a.replace(/(.)\/+$/,"$1"),h=o.slice(1);return{params:i.reduce((g,{paramName:_,isOptional:S},T)=>{if(_==="*"){let V=h[T]||"";u=a.slice(0,a.length-V.length).replace(/(.)\/+$/,"$1")}const D=h[T];return S&&!D?g[_]=void 0:g[_]=(D||"").replace(/%2F/g,"/"),g},{}),pathname:a,pathnameBase:u,pattern:n}}function oT(n,e=!1,t=!0){Jn(n==="*"||!n.endsWith("*")||n.endsWith("/*"),`Route path "${n}" will be treated as if it were "${n.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(/\*$/,"/*")}".`);let i=[],o="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,h,m,g,_)=>{if(i.push({paramName:h,isOptional:m!=null}),m){let S=_.charAt(g+u.length);return S&&S!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return n.endsWith("*")?(i.push({paramName:"*"}),o+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?o+="\\/*$":n!==""&&n!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,e?void 0:"i"),i]}function aT(n){try{return n.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Jn(!1,`The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${e}).`),n}}function ri(n,e){if(e==="/")return n;if(!n.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,i=n.charAt(t);return i&&i!=="/"?null:n.slice(t)||"/"}var lT=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function uT(n,e="/"){let{pathname:t,search:i="",hash:o=""}=typeof n=="string"?ya(n):n,a;return t?(t=D_(t),t.startsWith("/")?a=A0(t.substring(1),"/"):a=A0(t,e)):a=e,{pathname:a,search:hT(i),hash:fT(o)}}function A0(n,e){let t=ed(e).split("/");return n.split("/").forEach(o=>{o===".."?t.length>1&&t.pop():o!=="."&&t.push(o)}),t.length>1?t.join("/"):"/"}function Df(n,e,t,i){return`Cannot include a '${n}' character in a manually specified \`to.${e}\` field [${JSON.stringify(i)}].  Please separate it out to the \`to.${t}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function cT(n){return n.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Wp(n){let e=cT(n);return e.map((t,i)=>i===e.length-1?t.pathname:t.pathnameBase)}function Id(n,e,t,i=!1){let o;typeof n=="string"?o=ya(n):(o={...n},rt(!o.pathname||!o.pathname.includes("?"),Df("?","pathname","search",o)),rt(!o.pathname||!o.pathname.includes("#"),Df("#","pathname","hash",o)),rt(!o.search||!o.search.includes("#"),Df("#","search","hash",o)));let a=n===""||o.pathname==="",u=a?"/":o.pathname,h;if(u==null)h=t;else{let S=e.length-1;if(!i&&u.startsWith("..")){let T=u.split("/");for(;T[0]==="..";)T.shift(),S-=1;o.pathname=T.join("/")}h=S>=0?e[S]:"/"}let m=uT(o,h),g=u&&u!=="/"&&u.endsWith("/"),_=(a||u===".")&&t.endsWith("/");return!m.pathname.endsWith("/")&&(g||_)&&(m.pathname+="/"),m}var D_=n=>n.replace(/\/\/+/g,"/"),qn=n=>D_(n.join("/")),ed=n=>n.replace(/\/+$/,""),dT=n=>ed(n).replace(/^\/*/,"/"),hT=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,fT=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n,pT=class{constructor(n,e,t,i=!1){this.status=n,this.statusText=e||"",this.internal=i,t instanceof Error?(this.data=t.toString(),this.error=t):this.data=t}};function mT(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}function gT(n){let e=n.map(t=>t.route.path).filter(Boolean);return qn(e)||"/"}var F_=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function N_(n,e){let t=n;if(typeof t!="string"||!lT.test(t))return{absoluteURL:void 0,isExternal:!1,to:t};let i=t,o=!1;if(F_)try{let a=new URL(window.location.href),u=t.startsWith("//")?new URL(a.protocol+t):new URL(t),h=ri(u.pathname,e);u.origin===a.origin&&h!=null?t=h+u.search+u.hash:o=!0}catch{Jn(!1,`<Link to="${t}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:i,isExternal:o,to:t}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var M_=["POST","PUT","PATCH","DELETE"];new Set(M_);var yT=["GET",...M_];new Set(yT);var va=P.createContext(null);va.displayName="DataRouter";var kd=P.createContext(null);kd.displayName="DataRouterState";var j_=P.createContext(!1);function vT(){return P.useContext(j_)}var O_=P.createContext({isTransitioning:!1});O_.displayName="ViewTransition";var _T=P.createContext(new Map);_T.displayName="Fetchers";var wT=P.createContext(null);wT.displayName="Await";var xn=P.createContext(null);xn.displayName="Navigation";var Yl=P.createContext(null);Yl.displayName="Location";var tr=P.createContext({outlet:null,matches:[],isDataRoute:!1});tr.displayName="Route";var $p=P.createContext(null);$p.displayName="RouteError";var L_="REACT_ROUTER_ERROR",ET="REDIRECT",ST="ROUTE_ERROR_RESPONSE";function xT(n){if(n.startsWith(`${L_}:${ET}:{`))try{let e=JSON.parse(n.slice(28));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.location=="string"&&typeof e.reloadDocument=="boolean"&&typeof e.replace=="boolean")return e}catch{}}function TT(n){if(n.startsWith(`${L_}:${ST}:{`))try{let e=JSON.parse(n.slice(40));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string")return new pT(e.status,e.statusText,e.data)}catch{}}function IT(n,{relative:e}={}){rt(_a(),"useHref() may be used only in the context of a <Router> component.");let{basename:t,navigator:i}=P.useContext(xn),{hash:o,pathname:a,search:u}=Xl(n,{relative:e}),h=a;return t!=="/"&&(h=a==="/"?t:qn([t,a])),i.createHref({pathname:h,search:u,hash:o})}function _a(){return P.useContext(Yl)!=null}function Cr(){return rt(_a(),"useLocation() may be used only in the context of a <Router> component."),P.useContext(Yl).location}var V_="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function B_(n){P.useContext(xn).static||P.useLayoutEffect(n)}function Pr(){let{isDataRoute:n}=P.useContext(tr);return n?LT():kT()}function kT(){rt(_a(),"useNavigate() may be used only in the context of a <Router> component.");let n=P.useContext(va),{basename:e,navigator:t}=P.useContext(xn),{matches:i}=P.useContext(tr),{pathname:o}=Cr(),a=JSON.stringify(Wp(i)),u=P.useRef(!1);return B_(()=>{u.current=!0}),P.useCallback((m,g={})=>{if(Jn(u.current,V_),!u.current)return;if(typeof m=="number"){t.go(m);return}let _=Id(m,JSON.parse(a),o,g.relative==="path");n==null&&e!=="/"&&(_.pathname=_.pathname==="/"?e:qn([e,_.pathname])),(g.replace?t.replace:t.push)(_,g.state,g)},[e,t,a,o,n])}P.createContext(null);function U_(){let{matches:n}=P.useContext(tr),e=n[n.length-1];return e?e.params:{}}function Xl(n,{relative:e}={}){let{matches:t}=P.useContext(tr),{pathname:i}=Cr(),o=JSON.stringify(Wp(t));return P.useMemo(()=>Id(n,JSON.parse(o),i,e==="path"),[n,o,i,e])}function AT(n,e){return z_(n,e)}function z_(n,e,t){var j;rt(_a(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:i}=P.useContext(xn),{matches:o}=P.useContext(tr),a=o[o.length-1],u=a?a.params:{},h=a?a.pathname:"/",m=a?a.pathnameBase:"/",g=a&&a.route;{let U=g&&g.path||"";$_(h,!g||U.endsWith("*")||U.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${U}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${U}"> to <Route path="${U==="/"?"*":`${U}/*`}">.`)}let _=Cr(),S;if(e){let U=typeof e=="string"?ya(e):e;rt(m==="/"||((j=U.pathname)==null?void 0:j.startsWith(m)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${U.pathname}" was given in the \`location\` prop.`),S=U}else S=_;let T=S.pathname||"/",D=T;if(m!=="/"){let U=m.replace(/^\//,"").split("/");D="/"+T.replace(/^\//,"").split("/").slice(U.length).join("/")}let V=R_(n,{pathname:D});Jn(g||V!=null,`No routes matched location "${S.pathname}${S.search}${S.hash}" `),Jn(V==null||V[V.length-1].route.element!==void 0||V[V.length-1].route.Component!==void 0||V[V.length-1].route.lazy!==void 0,`Matched leaf route at location "${S.pathname}${S.search}${S.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let F=DT(V&&V.map(U=>Object.assign({},U,{params:Object.assign({},u,U.params),pathname:qn([m,i.encodeLocation?i.encodeLocation(U.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:U.pathname]),pathnameBase:U.pathnameBase==="/"?m:qn([m,i.encodeLocation?i.encodeLocation(U.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:U.pathnameBase])})),o,t);return e&&F?P.createElement(Yl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",unstable_mask:void 0,...S},navigationType:"POP"}},F):F}function bT(){let n=OT(),e=mT(n)?`${n.status} ${n.statusText}`:n instanceof Error?n.message:JSON.stringify(n),t=n instanceof Error?n.stack:null,i="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:i},a={padding:"2px 4px",backgroundColor:i},u=null;return console.error("Error handled by React Router default ErrorBoundary:",n),u=P.createElement(P.Fragment,null,P.createElement("p",null,"💿 Hey developer 👋"),P.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",P.createElement("code",{style:a},"ErrorBoundary")," or"," ",P.createElement("code",{style:a},"errorElement")," prop on your route.")),P.createElement(P.Fragment,null,P.createElement("h2",null,"Unexpected Application Error!"),P.createElement("h3",{style:{fontStyle:"italic"}},e),t?P.createElement("pre",{style:o},t):null,u)}var RT=P.createElement(bT,null),W_=class extends P.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,e){return e.location!==n.location||e.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:e.error,location:e.location,revalidation:n.revalidation||e.revalidation}}componentDidCatch(n,e){this.props.onError?this.props.onError(n,e):console.error("React Router caught the following error during render",n)}render(){let n=this.state.error;if(this.context&&typeof n=="object"&&n&&"digest"in n&&typeof n.digest=="string"){const t=TT(n.digest);t&&(n=t)}let e=n!==void 0?P.createElement(tr.Provider,{value:this.props.routeContext},P.createElement($p.Provider,{value:n,children:this.props.component})):this.props.children;return this.context?P.createElement(CT,{error:n},e):e}};W_.contextType=j_;var Ff=new WeakMap;function CT({children:n,error:e}){let{basename:t}=P.useContext(xn);if(typeof e=="object"&&e&&"digest"in e&&typeof e.digest=="string"){let i=xT(e.digest);if(i){let o=Ff.get(e);if(o)throw o;let a=N_(i.location,t);if(F_&&!Ff.get(e))if(a.isExternal||i.reloadDocument)window.location.href=a.absoluteURL||a.to;else{const u=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:i.replace}));throw Ff.set(e,u),u}return P.createElement("meta",{httpEquiv:"refresh",content:`0;url=${a.absoluteURL||a.to}`})}}return n}function PT({routeContext:n,match:e,children:t}){let i=P.useContext(va);return i&&i.static&&i.staticContext&&(e.route.errorElement||e.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=e.route.id),P.createElement(tr.Provider,{value:n},t)}function DT(n,e=[],t){let i=t==null?void 0:t.state;if(n==null){if(!i)return null;if(i.errors)n=i.matches;else if(e.length===0&&!i.initialized&&i.matches.length>0)n=i.matches;else return null}let o=n,a=i==null?void 0:i.errors;if(a!=null){let _=o.findIndex(S=>S.route.id&&(a==null?void 0:a[S.route.id])!==void 0);rt(_>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(",")}`),o=o.slice(0,Math.min(o.length,_+1))}let u=!1,h=-1;if(t&&i){u=i.renderFallback;for(let _=0;_<o.length;_++){let S=o[_];if((S.route.HydrateFallback||S.route.hydrateFallbackElement)&&(h=_),S.route.id){let{loaderData:T,errors:D}=i,V=S.route.loader&&!T.hasOwnProperty(S.route.id)&&(!D||D[S.route.id]===void 0);if(S.route.lazy||V){t.isStatic&&(u=!0),h>=0?o=o.slice(0,h+1):o=[o[0]];break}}}}let m=t==null?void 0:t.onError,g=i&&m?(_,S)=>{var T,D;m(_,{location:i.location,params:((D=(T=i.matches)==null?void 0:T[0])==null?void 0:D.params)??{},unstable_pattern:gT(i.matches),errorInfo:S})}:void 0;return o.reduceRight((_,S,T)=>{let D,V=!1,F=null,j=null;i&&(D=a&&S.route.id?a[S.route.id]:void 0,F=S.route.errorElement||RT,u&&(h<0&&T===0?($_("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),V=!0,j=null):h===T&&(V=!0,j=S.route.hydrateFallbackElement||null)));let U=e.concat(o.slice(0,T+1)),$=()=>{let q;return D?q=F:V?q=j:S.route.Component?q=P.createElement(S.route.Component,null):S.route.element?q=S.route.element:q=_,P.createElement(PT,{match:S,routeContext:{outlet:_,matches:U,isDataRoute:i!=null},children:q})};return i&&(S.route.ErrorBoundary||S.route.errorElement||T===0)?P.createElement(W_,{location:i.location,revalidation:i.revalidation,component:F,error:D,children:$(),routeContext:{outlet:null,matches:U,isDataRoute:!0},onError:g}):$()},null)}function Hp(n){return`${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function FT(n){let e=P.useContext(va);return rt(e,Hp(n)),e}function NT(n){let e=P.useContext(kd);return rt(e,Hp(n)),e}function MT(n){let e=P.useContext(tr);return rt(e,Hp(n)),e}function qp(n){let e=MT(n),t=e.matches[e.matches.length-1];return rt(t.route.id,`${n} can only be used on routes that contain a unique "id"`),t.route.id}function jT(){return qp("useRouteId")}function OT(){var i;let n=P.useContext($p),e=NT("useRouteError"),t=qp("useRouteError");return n!==void 0?n:(i=e.errors)==null?void 0:i[t]}function LT(){let{router:n}=FT("useNavigate"),e=qp("useNavigate"),t=P.useRef(!1);return B_(()=>{t.current=!0}),P.useCallback(async(o,a={})=>{Jn(t.current,V_),t.current&&(typeof o=="number"?await n.navigate(o):await n.navigate(o,{fromRouteId:e,...a}))},[n,e])}var b0={};function $_(n,e,t){!e&&!b0[n]&&(b0[n]=!0,Jn(!1,t))}P.memo(VT);function VT({routes:n,future:e,state:t,isStatic:i,onError:o}){return z_(n,void 0,{state:t,isStatic:i,onError:o})}function Nf({to:n,replace:e,state:t,relative:i}){rt(_a(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=P.useContext(xn);Jn(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:a}=P.useContext(tr),{pathname:u}=Cr(),h=Pr(),m=Id(n,Wp(a),u,i==="path"),g=JSON.stringify(m);return P.useEffect(()=>{h(JSON.parse(g),{replace:e,state:t,relative:i})},[h,g,i,e,t]),null}function vn(n){rt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function BT({basename:n="/",children:e=null,location:t,navigationType:i="POP",navigator:o,static:a=!1,unstable_useTransitions:u}){rt(!_a(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let h=n.replace(/^\/*/,"/"),m=P.useMemo(()=>({basename:h,navigator:o,static:a,unstable_useTransitions:u,future:{}}),[h,o,a,u]);typeof t=="string"&&(t=ya(t));let{pathname:g="/",search:_="",hash:S="",state:T=null,key:D="default",unstable_mask:V}=t,F=P.useMemo(()=>{let j=ri(g,h);return j==null?null:{location:{pathname:j,search:_,hash:S,state:T,key:D,unstable_mask:V},navigationType:i}},[h,g,_,S,T,D,i,V]);return Jn(F!=null,`<Router basename="${h}"> is not able to match the URL "${g}${_}${S}" because it does not start with the basename, so the <Router> won't render anything.`),F==null?null:P.createElement(xn.Provider,{value:m},P.createElement(Yl.Provider,{children:e,value:F}))}function UT({children:n,location:e}){return AT(ap(n),e)}function ap(n,e=[]){let t=[];return P.Children.forEach(n,(i,o)=>{if(!P.isValidElement(i))return;let a=[...e,o];if(i.type===P.Fragment){t.push.apply(t,ap(i.props.children,a));return}rt(i.type===vn,`[${typeof i.type=="string"?i.type:i.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),rt(!i.props.index||!i.props.children,"An index route cannot have child routes.");let u={id:i.props.id||a.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,middleware:i.props.middleware,loader:i.props.loader,action:i.props.action,hydrateFallbackElement:i.props.hydrateFallbackElement,HydrateFallback:i.props.HydrateFallback,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.hasErrorBoundary===!0||i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(u.children=ap(i.props.children,a)),t.push(u)}),t}var Bc="get",Uc="application/x-www-form-urlencoded";function Ad(n){return typeof HTMLElement<"u"&&n instanceof HTMLElement}function zT(n){return Ad(n)&&n.tagName.toLowerCase()==="button"}function WT(n){return Ad(n)&&n.tagName.toLowerCase()==="form"}function $T(n){return Ad(n)&&n.tagName.toLowerCase()==="input"}function HT(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function qT(n,e){return n.button===0&&(!e||e==="_self")&&!HT(n)}var Rc=null;function KT(){if(Rc===null)try{new FormData(document.createElement("form"),0),Rc=!1}catch{Rc=!0}return Rc}var GT=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Mf(n){return n!=null&&!GT.has(n)?(Jn(!1,`"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Uc}"`),null):n}function QT(n,e){let t,i,o,a,u;if(WT(n)){let h=n.getAttribute("action");i=h?ri(h,e):null,t=n.getAttribute("method")||Bc,o=Mf(n.getAttribute("enctype"))||Uc,a=new FormData(n)}else if(zT(n)||$T(n)&&(n.type==="submit"||n.type==="image")){let h=n.form;if(h==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let m=n.getAttribute("formaction")||h.getAttribute("action");if(i=m?ri(m,e):null,t=n.getAttribute("formmethod")||h.getAttribute("method")||Bc,o=Mf(n.getAttribute("formenctype"))||Mf(h.getAttribute("enctype"))||Uc,a=new FormData(h,n),!KT()){let{name:g,type:_,value:S}=n;if(_==="image"){let T=g?`${g}.`:"";a.append(`${T}x`,"0"),a.append(`${T}y`,"0")}else g&&a.append(g,S)}}else{if(Ad(n))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');t=Bc,i=null,o=Uc,u=n}return a&&o==="text/plain"&&(u=a,a=void 0),{action:i,method:t.toLowerCase(),encType:o,formData:a,body:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Kp(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}function H_(n,e,t,i){let o=typeof n=="string"?new URL(n,typeof window>"u"?"server://singlefetch/":window.location.origin):n;return t?o.pathname.endsWith("/")?o.pathname=`${o.pathname}_.${i}`:o.pathname=`${o.pathname}.${i}`:o.pathname==="/"?o.pathname=`_root.${i}`:e&&ri(o.pathname,e)==="/"?o.pathname=`${ed(e)}/_root.${i}`:o.pathname=`${ed(o.pathname)}.${i}`,o}async function JT(n,e){if(n.id in e)return e[n.id];try{let t=await import(n.module);return e[n.id]=t,t}catch(t){return console.error(`Error loading route module \`${n.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function YT(n){return n==null?!1:n.href==null?n.rel==="preload"&&typeof n.imageSrcSet=="string"&&typeof n.imageSizes=="string":typeof n.rel=="string"&&typeof n.href=="string"}async function XT(n,e,t){let i=await Promise.all(n.map(async o=>{let a=e.routes[o.route.id];if(a){let u=await JT(a,t);return u.links?u.links():[]}return[]}));return nI(i.flat(1).filter(YT).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function R0(n,e,t,i,o,a){let u=(m,g)=>t[g]?m.route.id!==t[g].route.id:!0,h=(m,g)=>{var _;return t[g].pathname!==m.pathname||((_=t[g].route.path)==null?void 0:_.endsWith("*"))&&t[g].params["*"]!==m.params["*"]};return a==="assets"?e.filter((m,g)=>u(m,g)||h(m,g)):a==="data"?e.filter((m,g)=>{var S;let _=i.routes[m.route.id];if(!_||!_.hasLoader)return!1;if(u(m,g)||h(m,g))return!0;if(m.route.shouldRevalidate){let T=m.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:((S=t[0])==null?void 0:S.params)||{},nextUrl:new URL(n,window.origin),nextParams:m.params,defaultShouldRevalidate:!0});if(typeof T=="boolean")return T}return!0}):[]}function ZT(n,e,{includeHydrateFallback:t}={}){return eI(n.map(i=>{let o=e.routes[i.route.id];if(!o)return[];let a=[o.module];return o.clientActionModule&&(a=a.concat(o.clientActionModule)),o.clientLoaderModule&&(a=a.concat(o.clientLoaderModule)),t&&o.hydrateFallbackModule&&(a=a.concat(o.hydrateFallbackModule)),o.imports&&(a=a.concat(o.imports)),a}).flat(1))}function eI(n){return[...new Set(n)]}function tI(n){let e={},t=Object.keys(n).sort();for(let i of t)e[i]=n[i];return e}function nI(n,e){let t=new Set;return new Set(e),n.reduce((i,o)=>{let a=JSON.stringify(tI(o));return t.has(a)||(t.add(a),i.push({key:a,link:o})),i},[])}function Gp(){let n=P.useContext(va);return Kp(n,"You must render this element inside a <DataRouterContext.Provider> element"),n}function rI(){let n=P.useContext(kd);return Kp(n,"You must render this element inside a <DataRouterStateContext.Provider> element"),n}var Qp=P.createContext(void 0);Qp.displayName="FrameworkContext";function Jp(){let n=P.useContext(Qp);return Kp(n,"You must render this element inside a <HydratedRouter> element"),n}function iI(n,e){let t=P.useContext(Qp),[i,o]=P.useState(!1),[a,u]=P.useState(!1),{onFocus:h,onBlur:m,onMouseEnter:g,onMouseLeave:_,onTouchStart:S}=e,T=P.useRef(null);P.useEffect(()=>{if(n==="render"&&u(!0),n==="viewport"){let F=U=>{U.forEach($=>{u($.isIntersecting)})},j=new IntersectionObserver(F,{threshold:.5});return T.current&&j.observe(T.current),()=>{j.disconnect()}}},[n]),P.useEffect(()=>{if(i){let F=setTimeout(()=>{u(!0)},100);return()=>{clearTimeout(F)}}},[i]);let D=()=>{o(!0)},V=()=>{o(!1),u(!1)};return t?n!=="intent"?[a,T,{}]:[a,T,{onFocus:Sl(h,D),onBlur:Sl(m,V),onMouseEnter:Sl(g,D),onMouseLeave:Sl(_,V),onTouchStart:Sl(S,D)}]:[!1,T,{}]}function Sl(n,e){return t=>{n&&n(t),t.defaultPrevented||e(t)}}function sI({page:n,...e}){let t=vT(),{router:i}=Gp(),o=P.useMemo(()=>R_(i.routes,n,i.basename),[i.routes,n,i.basename]);return o?t?P.createElement(aI,{page:n,matches:o,...e}):P.createElement(lI,{page:n,matches:o,...e}):null}function oI(n){let{manifest:e,routeModules:t}=Jp(),[i,o]=P.useState([]);return P.useEffect(()=>{let a=!1;return XT(n,e,t).then(u=>{a||o(u)}),()=>{a=!0}},[n,e,t]),i}function aI({page:n,matches:e,...t}){let i=Cr(),{future:o}=Jp(),{basename:a}=Gp(),u=P.useMemo(()=>{if(n===i.pathname+i.search+i.hash)return[];let h=H_(n,a,o.unstable_trailingSlashAwareDataRequests,"rsc"),m=!1,g=[];for(let _ of e)typeof _.route.shouldRevalidate=="function"?m=!0:g.push(_.route.id);return m&&g.length>0&&h.searchParams.set("_routes",g.join(",")),[h.pathname+h.search]},[a,o.unstable_trailingSlashAwareDataRequests,n,i,e]);return P.createElement(P.Fragment,null,u.map(h=>P.createElement("link",{key:h,rel:"prefetch",as:"fetch",href:h,...t})))}function lI({page:n,matches:e,...t}){let i=Cr(),{future:o,manifest:a,routeModules:u}=Jp(),{basename:h}=Gp(),{loaderData:m,matches:g}=rI(),_=P.useMemo(()=>R0(n,e,g,a,i,"data"),[n,e,g,a,i]),S=P.useMemo(()=>R0(n,e,g,a,i,"assets"),[n,e,g,a,i]),T=P.useMemo(()=>{if(n===i.pathname+i.search+i.hash)return[];let F=new Set,j=!1;if(e.forEach($=>{var Y;let q=a.routes[$.route.id];!q||!q.hasLoader||(!_.some(oe=>oe.route.id===$.route.id)&&$.route.id in m&&((Y=u[$.route.id])!=null&&Y.shouldRevalidate)||q.hasClientLoader?j=!0:F.add($.route.id))}),F.size===0)return[];let U=H_(n,h,o.unstable_trailingSlashAwareDataRequests,"data");return j&&F.size>0&&U.searchParams.set("_routes",e.filter($=>F.has($.route.id)).map($=>$.route.id).join(",")),[U.pathname+U.search]},[h,o.unstable_trailingSlashAwareDataRequests,m,i,a,_,e,n,u]),D=P.useMemo(()=>ZT(S,a),[S,a]),V=oI(S);return P.createElement(P.Fragment,null,T.map(F=>P.createElement("link",{key:F,rel:"prefetch",as:"fetch",href:F,...t})),D.map(F=>P.createElement("link",{key:F,rel:"modulepreload",href:F,...t})),V.map(({key:F,link:j})=>P.createElement("link",{key:F,nonce:t.nonce,...j,crossOrigin:j.crossOrigin??t.crossOrigin})))}function uI(...n){return e=>{n.forEach(t=>{typeof t=="function"?t(e):t!=null&&(t.current=e)})}}var cI=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{cI&&(window.__reactRouterVersion="7.14.1")}catch{}function dI({basename:n,children:e,unstable_useTransitions:t,window:i}){let o=P.useRef();o.current==null&&(o.current=Hx({window:i,v5Compat:!0}));let a=o.current,[u,h]=P.useState({action:a.action,location:a.location}),m=P.useCallback(g=>{t===!1?h(g):P.startTransition(()=>h(g))},[t]);return P.useLayoutEffect(()=>a.listen(m),[a,m]),P.createElement(BT,{basename:n,children:e,location:u.location,navigationType:u.action,navigator:a,unstable_useTransitions:t})}var q_=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,xr=P.forwardRef(function({onClick:e,discover:t="render",prefetch:i="none",relative:o,reloadDocument:a,replace:u,unstable_mask:h,state:m,target:g,to:_,preventScrollReset:S,viewTransition:T,unstable_defaultShouldRevalidate:D,...V},F){let{basename:j,navigator:U,unstable_useTransitions:$}=P.useContext(xn),q=typeof _=="string"&&q_.test(_),Y=N_(_,j);_=Y.to;let oe=IT(_,{relative:o}),re=Cr(),I=null;if(h){let de=Id(h,[],re.unstable_mask?re.unstable_mask.pathname:"/",!0);j!=="/"&&(de.pathname=de.pathname==="/"?j:qn([j,de.pathname])),I=U.createHref(de)}let[k,R,M]=iI(i,V),b=mI(_,{replace:u,unstable_mask:h,state:m,target:g,preventScrollReset:S,relative:o,viewTransition:T,unstable_defaultShouldRevalidate:D,unstable_useTransitions:$});function L(de){e&&e(de),de.defaultPrevented||b(de)}let A=!(Y.isExternal||a),we=P.createElement("a",{...V,...M,href:(A?I:void 0)||Y.absoluteURL||oe,onClick:A?L:e,ref:uI(F,R),target:g,"data-discover":!q&&t==="render"?"true":void 0});return k&&!q?P.createElement(P.Fragment,null,we,P.createElement(sI,{page:oe})):we});xr.displayName="Link";var hI=P.forwardRef(function({"aria-current":e="page",caseSensitive:t=!1,className:i="",end:o=!1,style:a,to:u,viewTransition:h,children:m,...g},_){let S=Xl(u,{relative:g.relative}),T=Cr(),D=P.useContext(kd),{navigator:V,basename:F}=P.useContext(xn),j=D!=null&&wI(S)&&h===!0,U=V.encodeLocation?V.encodeLocation(S).pathname:S.pathname,$=T.pathname,q=D&&D.navigation&&D.navigation.location?D.navigation.location.pathname:null;t||($=$.toLowerCase(),q=q?q.toLowerCase():null,U=U.toLowerCase()),q&&F&&(q=ri(q,F)||q);const Y=U!=="/"&&U.endsWith("/")?U.length-1:U.length;let oe=$===U||!o&&$.startsWith(U)&&$.charAt(Y)==="/",re=q!=null&&(q===U||!o&&q.startsWith(U)&&q.charAt(U.length)==="/"),I={isActive:oe,isPending:re,isTransitioning:j},k=oe?e:void 0,R;typeof i=="function"?R=i(I):R=[i,oe?"active":null,re?"pending":null,j?"transitioning":null].filter(Boolean).join(" ");let M=typeof a=="function"?a(I):a;return P.createElement(xr,{...g,"aria-current":k,className:R,ref:_,style:M,to:u,viewTransition:h},typeof m=="function"?m(I):m)});hI.displayName="NavLink";var fI=P.forwardRef(({discover:n="render",fetcherKey:e,navigate:t,reloadDocument:i,replace:o,state:a,method:u=Bc,action:h,onSubmit:m,relative:g,preventScrollReset:_,viewTransition:S,unstable_defaultShouldRevalidate:T,...D},V)=>{let{unstable_useTransitions:F}=P.useContext(xn),j=vI(),U=_I(h,{relative:g}),$=u.toLowerCase()==="get"?"get":"post",q=typeof h=="string"&&q_.test(h),Y=oe=>{if(m&&m(oe),oe.defaultPrevented)return;oe.preventDefault();let re=oe.nativeEvent.submitter,I=(re==null?void 0:re.getAttribute("formmethod"))||u,k=()=>j(re||oe.currentTarget,{fetcherKey:e,method:I,navigate:t,replace:o,state:a,relative:g,preventScrollReset:_,viewTransition:S,unstable_defaultShouldRevalidate:T});F&&t!==!1?P.startTransition(()=>k()):k()};return P.createElement("form",{ref:V,method:$,action:U,onSubmit:i?m:Y,...D,"data-discover":!q&&n==="render"?"true":void 0})});fI.displayName="Form";function pI(n){return`${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function K_(n){let e=P.useContext(va);return rt(e,pI(n)),e}function mI(n,{target:e,replace:t,unstable_mask:i,state:o,preventScrollReset:a,relative:u,viewTransition:h,unstable_defaultShouldRevalidate:m,unstable_useTransitions:g}={}){let _=Pr(),S=Cr(),T=Xl(n,{relative:u});return P.useCallback(D=>{if(qT(D,e)){D.preventDefault();let V=t!==void 0?t:Ol(S)===Ol(T),F=()=>_(n,{replace:V,unstable_mask:i,state:o,preventScrollReset:a,relative:u,viewTransition:h,unstable_defaultShouldRevalidate:m});g?P.startTransition(()=>F()):F()}},[S,_,T,t,i,o,e,n,a,u,h,m,g])}var gI=0,yI=()=>`__${String(++gI)}__`;function vI(){let{router:n}=K_("useSubmit"),{basename:e}=P.useContext(xn),t=jT(),i=n.fetch,o=n.navigate;return P.useCallback(async(a,u={})=>{let{action:h,method:m,encType:g,formData:_,body:S}=QT(a,e);if(u.navigate===!1){let T=u.fetcherKey||yI();await i(T,t,u.action||h,{unstable_defaultShouldRevalidate:u.unstable_defaultShouldRevalidate,preventScrollReset:u.preventScrollReset,formData:_,body:S,formMethod:u.method||m,formEncType:u.encType||g,flushSync:u.flushSync})}else await o(u.action||h,{unstable_defaultShouldRevalidate:u.unstable_defaultShouldRevalidate,preventScrollReset:u.preventScrollReset,formData:_,body:S,formMethod:u.method||m,formEncType:u.encType||g,replace:u.replace,state:u.state,fromRouteId:t,flushSync:u.flushSync,viewTransition:u.viewTransition})},[i,o,e,t])}function _I(n,{relative:e}={}){let{basename:t}=P.useContext(xn),i=P.useContext(tr);rt(i,"useFormAction must be used inside a RouteContext");let[o]=i.matches.slice(-1),a={...Xl(n||".",{relative:e})},u=Cr();if(n==null){a.search=u.search;let h=new URLSearchParams(a.search),m=h.getAll("index");if(m.some(_=>_==="")){h.delete("index"),m.filter(S=>S).forEach(S=>h.append("index",S));let _=h.toString();a.search=_?`?${_}`:""}}return(!n||n===".")&&o.route.index&&(a.search=a.search?a.search.replace(/^\?/,"?index&"):"?index"),t!=="/"&&(a.pathname=a.pathname==="/"?t:qn([t,a.pathname])),Ol(a)}function wI(n,{relative:e}={}){let t=P.useContext(O_);rt(t!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:i}=K_("useViewTransitionState"),o=Xl(n,{relative:e});if(!t.isTransitioning)return!1;let a=ri(t.currentLocation.pathname,i)||t.currentLocation.pathname,u=ri(t.nextLocation.pathname,i)||t.nextLocation.pathname;return Zc(o.pathname,u)!=null||Zc(o.pathname,a)!=null}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EI=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),G_=(...n)=>n.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var SI={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xI=P.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:o="",children:a,iconNode:u,...h},m)=>P.createElement("svg",{ref:m,...SI,width:e,height:e,stroke:n,strokeWidth:i?Number(t)*24/Number(e):t,className:G_("lucide",o),...h},[...u.map(([g,_])=>P.createElement(g,_)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ce=(n,e)=>{const t=P.forwardRef(({className:i,...o},a)=>P.createElement(xI,{ref:a,iconNode:e,className:G_(`lucide-${EI(n)}`,i),...o}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TI=Ce("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bd=Ce("Bell",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0=Ce("Briefcase",[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const II=Ce("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=Ce("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kI=Ce("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=Ce("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jf=Ce("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AI=Ce("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sn=Ce("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ht=Ce("CircleCheckBig",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=Ce("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bI=Ce("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RI=Ce("ClipboardPlus",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M9 14h6",key:"159ibu"}],["path",{d:"M12 17v-6",key:"1y8rbf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=Ce("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=Ce("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const up=Ce("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const td=Ce("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CI=Ce("Headset",[["path",{d:"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z",key:"12oyoe"}],["path",{d:"M21 16v2a4 4 0 0 1-4 4h-5",key:"1x7m43"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=Ce("ImageOff",[["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}],["path",{d:"M10.41 10.41a2 2 0 1 1-2.83-2.83",key:"1bzlo9"}],["line",{x1:"13.5",x2:"6",y1:"13.5",y2:"21",key:"1q0aeu"}],["line",{x1:"18",x2:"21",y1:"12",y2:"15",key:"5mozeu"}],["path",{d:"M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59",key:"mmje98"}],["path",{d:"M21 15V5a2 2 0 0 0-2-2H9",key:"43el77"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PI=Ce("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=Ce("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DI=Ce("LogIn",[["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}],["polyline",{points:"10 17 15 12 10 7",key:"1ail0h"}],["line",{x1:"15",x2:"3",y1:"12",y2:"12",key:"v6grx8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rd=Ce("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zl=Ce("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=Ce("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FI=Ce("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=Ce("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NI=Ce("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MI=Ce("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jI=Ce("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OI=Ce("Stethoscope",[["path",{d:"M11 2v2",key:"1539x4"}],["path",{d:"M5 2v2",key:"1yf1q8"}],["path",{d:"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1",key:"rb5t3r"}],["path",{d:"M8 15a6 6 0 0 0 12 0v-3",key:"x18d4x"}],["circle",{cx:"20",cy:"10",r:"2",key:"ts1r5v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eu=Ce("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zs=Ce("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LI=Ce("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tm=Ce("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ii=Ce("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),VI=()=>{};var P0={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Y_=function(n){const e=[];let t=0;for(let i=0;i<n.length;i++){let o=n.charCodeAt(i);o<128?e[t++]=o:o<2048?(e[t++]=o>>6|192,e[t++]=o&63|128):(o&64512)===55296&&i+1<n.length&&(n.charCodeAt(i+1)&64512)===56320?(o=65536+((o&1023)<<10)+(n.charCodeAt(++i)&1023),e[t++]=o>>18|240,e[t++]=o>>12&63|128,e[t++]=o>>6&63|128,e[t++]=o&63|128):(e[t++]=o>>12|224,e[t++]=o>>6&63|128,e[t++]=o&63|128)}return e},BI=function(n){const e=[];let t=0,i=0;for(;t<n.length;){const o=n[t++];if(o<128)e[i++]=String.fromCharCode(o);else if(o>191&&o<224){const a=n[t++];e[i++]=String.fromCharCode((o&31)<<6|a&63)}else if(o>239&&o<365){const a=n[t++],u=n[t++],h=n[t++],m=((o&7)<<18|(a&63)<<12|(u&63)<<6|h&63)-65536;e[i++]=String.fromCharCode(55296+(m>>10)),e[i++]=String.fromCharCode(56320+(m&1023))}else{const a=n[t++],u=n[t++];e[i++]=String.fromCharCode((o&15)<<12|(a&63)<<6|u&63)}}return e.join("")},X_={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let o=0;o<n.length;o+=3){const a=n[o],u=o+1<n.length,h=u?n[o+1]:0,m=o+2<n.length,g=m?n[o+2]:0,_=a>>2,S=(a&3)<<4|h>>4;let T=(h&15)<<2|g>>6,D=g&63;m||(D=64,u||(T=64)),i.push(t[_],t[S],t[T],t[D])}return i.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Y_(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):BI(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let o=0;o<n.length;){const a=t[n.charAt(o++)],h=o<n.length?t[n.charAt(o)]:0;++o;const g=o<n.length?t[n.charAt(o)]:64;++o;const S=o<n.length?t[n.charAt(o)]:64;if(++o,a==null||h==null||g==null||S==null)throw new UI;const T=a<<2|h>>4;if(i.push(T),g!==64){const D=h<<4&240|g>>2;if(i.push(D),S!==64){const V=g<<6&192|S;i.push(V)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class UI extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const zI=function(n){const e=Y_(n);return X_.encodeByteArray(e,!0)},nd=function(n){return zI(n).replace(/\./g,"")},Z_=function(n){try{return X_.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function WI(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $I=()=>WI().__FIREBASE_DEFAULTS__,HI=()=>{if(typeof process>"u"||typeof P0>"u")return;const n=P0.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},qI=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Z_(n[1]);return e&&JSON.parse(e)},Cd=()=>{try{return VI()||$I()||HI()||qI()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},e1=n=>{var e,t;return(t=(e=Cd())==null?void 0:e.emulatorHosts)==null?void 0:t[n]},t1=n=>{const e=e1(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const i=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),i]:[e.substring(0,t),i]},n1=()=>{var n;return(n=Cd())==null?void 0:n.config},r1=n=>{var e;return(e=Cd())==null?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KI{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function i1(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},i=e||"demo-project",o=n.iat||0,a=n.sub||n.user_id;if(!a)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const u={iss:`https://securetoken.google.com/${i}`,aud:i,iat:o,exp:o+3600,auth_time:o,sub:a,user_id:a,firebase:{sign_in_provider:"custom",identities:{}},...n};return[nd(JSON.stringify(t)),nd(JSON.stringify(u)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function GI(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Kt())}function QI(){var e;const n=(e=Cd())==null?void 0:e.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function JI(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function YI(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function XI(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function ZI(){const n=Kt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function ek(){return!QI()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function s1(){try{return typeof indexedDB=="object"}catch{return!1}}function o1(){return new Promise((n,e)=>{try{let t=!0;const i="validate-browser-context-for-indexeddb-analytics-module",o=self.indexedDB.open(i);o.onsuccess=()=>{o.result.close(),t||self.indexedDB.deleteDatabase(i),n(!0)},o.onupgradeneeded=()=>{t=!1},o.onerror=()=>{var a;e(((a=o.error)==null?void 0:a.message)||"")}}catch(t){e(t)}})}function tk(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nk="FirebaseError";class nr extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=nk,Object.setPrototypeOf(this,nr.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,eo.prototype.create)}}class eo{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){const i=t[0]||{},o=`${this.service}/${e}`,a=this.errors[e],u=a?rk(a,i):"Error",h=`${this.serviceName}: ${u} (${o}).`;return new nr(o,h,i)}}function rk(n,e){return n.replace(ik,(t,i)=>{const o=e[i];return o!=null?String(o):`<${i}?>`})}const ik=/\{\$([^}]+)}/g;function sk(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Us(n,e){if(n===e)return!0;const t=Object.keys(n),i=Object.keys(e);for(const o of t){if(!i.includes(o))return!1;const a=n[o],u=e[o];if(D0(a)&&D0(u)){if(!Us(a,u))return!1}else if(a!==u)return!1}for(const o of i)if(!t.includes(o))return!1;return!0}function D0(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tu(n){const e=[];for(const[t,i]of Object.entries(n))Array.isArray(i)?i.forEach(o=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(o))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}function Il(n){const e={};return n.replace(/^\?/,"").split("&").forEach(i=>{if(i){const[o,a]=i.split("=");e[decodeURIComponent(o)]=decodeURIComponent(a)}}),e}function kl(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function ok(n,e){const t=new ak(n,e);return t.subscribe.bind(t)}class ak{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(i=>{this.error(i)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,i){let o;if(e===void 0&&t===void 0&&i===void 0)throw new Error("Missing Observer.");lk(e,["next","error","complete"])?o=e:o={next:e,error:t,complete:i},o.next===void 0&&(o.next=Of),o.error===void 0&&(o.error=Of),o.complete===void 0&&(o.complete=Of);const a=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?o.error(this.finalError):o.complete()}catch{}}),this.observers.push(o),a}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function lk(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Of(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ye(n){return n&&n._delegate?n._delegate:n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function to(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function nm(n){return(await fetch(n,{credentials:"include"})).ok}class Nn{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const js="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uk{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const i=new KI;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{const o=this.getOrInitializeService({instanceIdentifier:t});o&&i.resolve(o)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(e==null?void 0:e.optional)??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(o){if(i)return null;throw o}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(dk(e))try{this.getOrInitializeService({instanceIdentifier:js})}catch{}for(const[t,i]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(t);try{const a=this.getOrInitializeService({instanceIdentifier:o});i.resolve(a)}catch{}}}}clearInstance(e=js){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=js){return this.instances.has(e)}getOptions(e=js){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const o=this.getOrInitializeService({instanceIdentifier:i,options:t});for(const[a,u]of this.instancesDeferred.entries()){const h=this.normalizeInstanceIdentifier(a);i===h&&u.resolve(o)}return o}onInit(e,t){const i=this.normalizeInstanceIdentifier(t),o=this.onInitCallbacks.get(i)??new Set;o.add(e),this.onInitCallbacks.set(i,o);const a=this.instances.get(i);return a&&e(a,i),()=>{o.delete(e)}}invokeOnInitCallbacks(e,t){const i=this.onInitCallbacks.get(t);if(i)for(const o of i)try{o(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:ck(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=js){return this.component?this.component.multipleInstances?e:js:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function ck(n){return n===js?void 0:n}function dk(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hk{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new uk(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fe;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Fe||(Fe={}));const fk={debug:Fe.DEBUG,verbose:Fe.VERBOSE,info:Fe.INFO,warn:Fe.WARN,error:Fe.ERROR,silent:Fe.SILENT},pk=Fe.INFO,mk={[Fe.DEBUG]:"log",[Fe.VERBOSE]:"log",[Fe.INFO]:"info",[Fe.WARN]:"warn",[Fe.ERROR]:"error"},gk=(n,e,...t)=>{if(e<n.logLevel)return;const i=new Date().toISOString(),o=mk[e];if(o)console[o](`[${i}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class rm{constructor(e){this.name=e,this._logLevel=pk,this._logHandler=gk,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Fe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?fk[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Fe.DEBUG,...e),this._logHandler(this,Fe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Fe.VERBOSE,...e),this._logHandler(this,Fe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Fe.INFO,...e),this._logHandler(this,Fe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Fe.WARN,...e),this._logHandler(this,Fe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Fe.ERROR,...e),this._logHandler(this,Fe.ERROR,...e)}}const yk=(n,e)=>e.some(t=>n instanceof t);let F0,N0;function vk(){return F0||(F0=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function _k(){return N0||(N0=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const a1=new WeakMap,dp=new WeakMap,l1=new WeakMap,Lf=new WeakMap,im=new WeakMap;function wk(n){const e=new Promise((t,i)=>{const o=()=>{n.removeEventListener("success",a),n.removeEventListener("error",u)},a=()=>{t(ti(n.result)),o()},u=()=>{i(n.error),o()};n.addEventListener("success",a),n.addEventListener("error",u)});return e.then(t=>{t instanceof IDBCursor&&a1.set(t,n)}).catch(()=>{}),im.set(e,n),e}function Ek(n){if(dp.has(n))return;const e=new Promise((t,i)=>{const o=()=>{n.removeEventListener("complete",a),n.removeEventListener("error",u),n.removeEventListener("abort",u)},a=()=>{t(),o()},u=()=>{i(n.error||new DOMException("AbortError","AbortError")),o()};n.addEventListener("complete",a),n.addEventListener("error",u),n.addEventListener("abort",u)});dp.set(n,e)}let hp={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return dp.get(n);if(e==="objectStoreNames")return n.objectStoreNames||l1.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ti(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Sk(n){hp=n(hp)}function xk(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const i=n.call(Vf(this),e,...t);return l1.set(i,e.sort?e.sort():[e]),ti(i)}:_k().includes(n)?function(...e){return n.apply(Vf(this),e),ti(a1.get(this))}:function(...e){return ti(n.apply(Vf(this),e))}}function Tk(n){return typeof n=="function"?xk(n):(n instanceof IDBTransaction&&Ek(n),yk(n,vk())?new Proxy(n,hp):n)}function ti(n){if(n instanceof IDBRequest)return wk(n);if(Lf.has(n))return Lf.get(n);const e=Tk(n);return e!==n&&(Lf.set(n,e),im.set(e,n)),e}const Vf=n=>im.get(n);function Pd(n,e,{blocked:t,upgrade:i,blocking:o,terminated:a}={}){const u=indexedDB.open(n,e),h=ti(u);return i&&u.addEventListener("upgradeneeded",m=>{i(ti(u.result),m.oldVersion,m.newVersion,ti(u.transaction),m)}),t&&u.addEventListener("blocked",m=>t(m.oldVersion,m.newVersion,m)),h.then(m=>{a&&m.addEventListener("close",()=>a()),o&&m.addEventListener("versionchange",g=>o(g.oldVersion,g.newVersion,g))}).catch(()=>{}),h}function Bf(n,{blocked:e}={}){const t=indexedDB.deleteDatabase(n);return e&&t.addEventListener("blocked",i=>e(i.oldVersion,i)),ti(t).then(()=>{})}const Ik=["get","getKey","getAll","getAllKeys","count"],kk=["put","add","delete","clear"],Uf=new Map;function M0(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Uf.get(e))return Uf.get(e);const t=e.replace(/FromIndex$/,""),i=e!==t,o=kk.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(o||Ik.includes(t)))return;const a=async function(u,...h){const m=this.transaction(u,o?"readwrite":"readonly");let g=m.store;return i&&(g=g.index(h.shift())),(await Promise.all([g[t](...h),o&&m.done]))[0]};return Uf.set(e,a),a}Sk(n=>({...n,get:(e,t,i)=>M0(e,t)||n.get(e,t,i),has:(e,t)=>!!M0(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ak{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(bk(t)){const i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}}function bk(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const fp="@firebase/app",j0="0.14.11";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const si=new rm("@firebase/app"),Rk="@firebase/app-compat",Ck="@firebase/analytics-compat",Pk="@firebase/analytics",Dk="@firebase/app-check-compat",Fk="@firebase/app-check",Nk="@firebase/auth",Mk="@firebase/auth-compat",jk="@firebase/database",Ok="@firebase/data-connect",Lk="@firebase/database-compat",Vk="@firebase/functions",Bk="@firebase/functions-compat",Uk="@firebase/installations",zk="@firebase/installations-compat",Wk="@firebase/messaging",$k="@firebase/messaging-compat",Hk="@firebase/performance",qk="@firebase/performance-compat",Kk="@firebase/remote-config",Gk="@firebase/remote-config-compat",Qk="@firebase/storage",Jk="@firebase/storage-compat",Yk="@firebase/firestore",Xk="@firebase/ai",Zk="@firebase/firestore-compat",eA="firebase",tA="12.12.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pp="[DEFAULT]",nA={[fp]:"fire-core",[Rk]:"fire-core-compat",[Pk]:"fire-analytics",[Ck]:"fire-analytics-compat",[Fk]:"fire-app-check",[Dk]:"fire-app-check-compat",[Nk]:"fire-auth",[Mk]:"fire-auth-compat",[jk]:"fire-rtdb",[Ok]:"fire-data-connect",[Lk]:"fire-rtdb-compat",[Vk]:"fire-fn",[Bk]:"fire-fn-compat",[Uk]:"fire-iid",[zk]:"fire-iid-compat",[Wk]:"fire-fcm",[$k]:"fire-fcm-compat",[Hk]:"fire-perf",[qk]:"fire-perf-compat",[Kk]:"fire-rc",[Gk]:"fire-rc-compat",[Qk]:"fire-gcs",[Jk]:"fire-gcs-compat",[Yk]:"fire-fst",[Zk]:"fire-fst-compat",[Xk]:"fire-vertex","fire-js":"fire-js",[eA]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rd=new Map,rA=new Map,mp=new Map;function O0(n,e){try{n.container.addComponent(e)}catch(t){si.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Yn(n){const e=n.name;if(mp.has(e))return si.debug(`There were multiple attempts to register component ${e}.`),!1;mp.set(e,n);for(const t of rd.values())O0(t,n);for(const t of rA.values())O0(t,n);return!0}function no(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function _n(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iA={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Qi=new eo("app","Firebase",iA);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sA{constructor(e,t,i){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new Nn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Qi.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ro=tA;function u1(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const i={name:pp,automaticDataCollectionEnabled:!0,...e},o=i.name;if(typeof o!="string"||!o)throw Qi.create("bad-app-name",{appName:String(o)});if(t||(t=n1()),!t)throw Qi.create("no-options");const a=rd.get(o);if(a){if(Us(t,a.options)&&Us(i,a.config))return a;throw Qi.create("duplicate-app",{appName:o})}const u=new hk(o);for(const m of mp.values())u.addComponent(m);const h=new sA(t,i,u);return rd.set(o,h),h}function Dd(n=pp){const e=rd.get(n);if(!e&&n===pp&&n1())return u1();if(!e)throw Qi.create("no-app",{appName:n});return e}function an(n,e,t){let i=nA[n]??n;t&&(i+=`-${t}`);const o=i.match(/\s|\//),a=e.match(/\s|\//);if(o||a){const u=[`Unable to register library "${i}" with version "${e}":`];o&&u.push(`library name "${i}" contains illegal characters (whitespace or "/")`),o&&a&&u.push("and"),a&&u.push(`version name "${e}" contains illegal characters (whitespace or "/")`),si.warn(u.join(" "));return}Yn(new Nn(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oA="firebase-heartbeat-database",aA=1,Ll="firebase-heartbeat-store";let zf=null;function c1(){return zf||(zf=Pd(oA,aA,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ll)}catch(t){console.warn(t)}}}}).catch(n=>{throw Qi.create("idb-open",{originalErrorMessage:n.message})})),zf}async function lA(n){try{const t=(await c1()).transaction(Ll),i=await t.objectStore(Ll).get(d1(n));return await t.done,i}catch(e){if(e instanceof nr)si.warn(e.message);else{const t=Qi.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});si.warn(t.message)}}}async function L0(n,e){try{const i=(await c1()).transaction(Ll,"readwrite");await i.objectStore(Ll).put(e,d1(n)),await i.done}catch(t){if(t instanceof nr)si.warn(t.message);else{const i=Qi.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});si.warn(i.message)}}}function d1(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uA=1024,cA=30;class dA{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new fA(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){var e,t;try{const o=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),a=V0();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===a||this._heartbeatsCache.heartbeats.some(u=>u.date===a))return;if(this._heartbeatsCache.heartbeats.push({date:a,agent:o}),this._heartbeatsCache.heartbeats.length>cA){const u=pA(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(u,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(i){si.warn(i)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=V0(),{heartbeatsToSend:i,unsentEntries:o}=hA(this._heartbeatsCache.heartbeats),a=nd(JSON.stringify({version:2,heartbeats:i}));return this._heartbeatsCache.lastSentHeartbeatDate=t,o.length>0?(this._heartbeatsCache.heartbeats=o,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),a}catch(t){return si.warn(t),""}}}function V0(){return new Date().toISOString().substring(0,10)}function hA(n,e=uA){const t=[];let i=n.slice();for(const o of n){const a=t.find(u=>u.agent===o.agent);if(a){if(a.dates.push(o.date),B0(t)>e){a.dates.pop();break}}else if(t.push({agent:o.agent,dates:[o.date]}),B0(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}class fA{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return s1()?o1().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await lA(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const i=await this.read();return L0(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const i=await this.read();return L0(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function B0(n){return nd(JSON.stringify({version:2,heartbeats:n})).length}function pA(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let i=1;i<n.length;i++)n[i].date<t&&(t=n[i].date,e=i);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mA(n){Yn(new Nn("platform-logger",e=>new Ak(e),"PRIVATE")),Yn(new Nn("heartbeat",e=>new dA(e),"PRIVATE")),an(fp,j0,n),an(fp,j0,"esm2020"),an("fire-js","")}mA("");var gA="firebase",yA="12.12.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */an(gA,yA,"app");var U0=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Ji,h1;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(I,k){function R(){}R.prototype=k.prototype,I.F=k.prototype,I.prototype=new R,I.prototype.constructor=I,I.D=function(M,b,L){for(var A=Array(arguments.length-2),we=2;we<arguments.length;we++)A[we-2]=arguments[we];return k.prototype[b].apply(M,A)}}function t(){this.blockSize=-1}function i(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(i,t),i.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function o(I,k,R){R||(R=0);const M=Array(16);if(typeof k=="string")for(var b=0;b<16;++b)M[b]=k.charCodeAt(R++)|k.charCodeAt(R++)<<8|k.charCodeAt(R++)<<16|k.charCodeAt(R++)<<24;else for(b=0;b<16;++b)M[b]=k[R++]|k[R++]<<8|k[R++]<<16|k[R++]<<24;k=I.g[0],R=I.g[1],b=I.g[2];let L=I.g[3],A;A=k+(L^R&(b^L))+M[0]+3614090360&4294967295,k=R+(A<<7&4294967295|A>>>25),A=L+(b^k&(R^b))+M[1]+3905402710&4294967295,L=k+(A<<12&4294967295|A>>>20),A=b+(R^L&(k^R))+M[2]+606105819&4294967295,b=L+(A<<17&4294967295|A>>>15),A=R+(k^b&(L^k))+M[3]+3250441966&4294967295,R=b+(A<<22&4294967295|A>>>10),A=k+(L^R&(b^L))+M[4]+4118548399&4294967295,k=R+(A<<7&4294967295|A>>>25),A=L+(b^k&(R^b))+M[5]+1200080426&4294967295,L=k+(A<<12&4294967295|A>>>20),A=b+(R^L&(k^R))+M[6]+2821735955&4294967295,b=L+(A<<17&4294967295|A>>>15),A=R+(k^b&(L^k))+M[7]+4249261313&4294967295,R=b+(A<<22&4294967295|A>>>10),A=k+(L^R&(b^L))+M[8]+1770035416&4294967295,k=R+(A<<7&4294967295|A>>>25),A=L+(b^k&(R^b))+M[9]+2336552879&4294967295,L=k+(A<<12&4294967295|A>>>20),A=b+(R^L&(k^R))+M[10]+4294925233&4294967295,b=L+(A<<17&4294967295|A>>>15),A=R+(k^b&(L^k))+M[11]+2304563134&4294967295,R=b+(A<<22&4294967295|A>>>10),A=k+(L^R&(b^L))+M[12]+1804603682&4294967295,k=R+(A<<7&4294967295|A>>>25),A=L+(b^k&(R^b))+M[13]+4254626195&4294967295,L=k+(A<<12&4294967295|A>>>20),A=b+(R^L&(k^R))+M[14]+2792965006&4294967295,b=L+(A<<17&4294967295|A>>>15),A=R+(k^b&(L^k))+M[15]+1236535329&4294967295,R=b+(A<<22&4294967295|A>>>10),A=k+(b^L&(R^b))+M[1]+4129170786&4294967295,k=R+(A<<5&4294967295|A>>>27),A=L+(R^b&(k^R))+M[6]+3225465664&4294967295,L=k+(A<<9&4294967295|A>>>23),A=b+(k^R&(L^k))+M[11]+643717713&4294967295,b=L+(A<<14&4294967295|A>>>18),A=R+(L^k&(b^L))+M[0]+3921069994&4294967295,R=b+(A<<20&4294967295|A>>>12),A=k+(b^L&(R^b))+M[5]+3593408605&4294967295,k=R+(A<<5&4294967295|A>>>27),A=L+(R^b&(k^R))+M[10]+38016083&4294967295,L=k+(A<<9&4294967295|A>>>23),A=b+(k^R&(L^k))+M[15]+3634488961&4294967295,b=L+(A<<14&4294967295|A>>>18),A=R+(L^k&(b^L))+M[4]+3889429448&4294967295,R=b+(A<<20&4294967295|A>>>12),A=k+(b^L&(R^b))+M[9]+568446438&4294967295,k=R+(A<<5&4294967295|A>>>27),A=L+(R^b&(k^R))+M[14]+3275163606&4294967295,L=k+(A<<9&4294967295|A>>>23),A=b+(k^R&(L^k))+M[3]+4107603335&4294967295,b=L+(A<<14&4294967295|A>>>18),A=R+(L^k&(b^L))+M[8]+1163531501&4294967295,R=b+(A<<20&4294967295|A>>>12),A=k+(b^L&(R^b))+M[13]+2850285829&4294967295,k=R+(A<<5&4294967295|A>>>27),A=L+(R^b&(k^R))+M[2]+4243563512&4294967295,L=k+(A<<9&4294967295|A>>>23),A=b+(k^R&(L^k))+M[7]+1735328473&4294967295,b=L+(A<<14&4294967295|A>>>18),A=R+(L^k&(b^L))+M[12]+2368359562&4294967295,R=b+(A<<20&4294967295|A>>>12),A=k+(R^b^L)+M[5]+4294588738&4294967295,k=R+(A<<4&4294967295|A>>>28),A=L+(k^R^b)+M[8]+2272392833&4294967295,L=k+(A<<11&4294967295|A>>>21),A=b+(L^k^R)+M[11]+1839030562&4294967295,b=L+(A<<16&4294967295|A>>>16),A=R+(b^L^k)+M[14]+4259657740&4294967295,R=b+(A<<23&4294967295|A>>>9),A=k+(R^b^L)+M[1]+2763975236&4294967295,k=R+(A<<4&4294967295|A>>>28),A=L+(k^R^b)+M[4]+1272893353&4294967295,L=k+(A<<11&4294967295|A>>>21),A=b+(L^k^R)+M[7]+4139469664&4294967295,b=L+(A<<16&4294967295|A>>>16),A=R+(b^L^k)+M[10]+3200236656&4294967295,R=b+(A<<23&4294967295|A>>>9),A=k+(R^b^L)+M[13]+681279174&4294967295,k=R+(A<<4&4294967295|A>>>28),A=L+(k^R^b)+M[0]+3936430074&4294967295,L=k+(A<<11&4294967295|A>>>21),A=b+(L^k^R)+M[3]+3572445317&4294967295,b=L+(A<<16&4294967295|A>>>16),A=R+(b^L^k)+M[6]+76029189&4294967295,R=b+(A<<23&4294967295|A>>>9),A=k+(R^b^L)+M[9]+3654602809&4294967295,k=R+(A<<4&4294967295|A>>>28),A=L+(k^R^b)+M[12]+3873151461&4294967295,L=k+(A<<11&4294967295|A>>>21),A=b+(L^k^R)+M[15]+530742520&4294967295,b=L+(A<<16&4294967295|A>>>16),A=R+(b^L^k)+M[2]+3299628645&4294967295,R=b+(A<<23&4294967295|A>>>9),A=k+(b^(R|~L))+M[0]+4096336452&4294967295,k=R+(A<<6&4294967295|A>>>26),A=L+(R^(k|~b))+M[7]+1126891415&4294967295,L=k+(A<<10&4294967295|A>>>22),A=b+(k^(L|~R))+M[14]+2878612391&4294967295,b=L+(A<<15&4294967295|A>>>17),A=R+(L^(b|~k))+M[5]+4237533241&4294967295,R=b+(A<<21&4294967295|A>>>11),A=k+(b^(R|~L))+M[12]+1700485571&4294967295,k=R+(A<<6&4294967295|A>>>26),A=L+(R^(k|~b))+M[3]+2399980690&4294967295,L=k+(A<<10&4294967295|A>>>22),A=b+(k^(L|~R))+M[10]+4293915773&4294967295,b=L+(A<<15&4294967295|A>>>17),A=R+(L^(b|~k))+M[1]+2240044497&4294967295,R=b+(A<<21&4294967295|A>>>11),A=k+(b^(R|~L))+M[8]+1873313359&4294967295,k=R+(A<<6&4294967295|A>>>26),A=L+(R^(k|~b))+M[15]+4264355552&4294967295,L=k+(A<<10&4294967295|A>>>22),A=b+(k^(L|~R))+M[6]+2734768916&4294967295,b=L+(A<<15&4294967295|A>>>17),A=R+(L^(b|~k))+M[13]+1309151649&4294967295,R=b+(A<<21&4294967295|A>>>11),A=k+(b^(R|~L))+M[4]+4149444226&4294967295,k=R+(A<<6&4294967295|A>>>26),A=L+(R^(k|~b))+M[11]+3174756917&4294967295,L=k+(A<<10&4294967295|A>>>22),A=b+(k^(L|~R))+M[2]+718787259&4294967295,b=L+(A<<15&4294967295|A>>>17),A=R+(L^(b|~k))+M[9]+3951481745&4294967295,I.g[0]=I.g[0]+k&4294967295,I.g[1]=I.g[1]+(b+(A<<21&4294967295|A>>>11))&4294967295,I.g[2]=I.g[2]+b&4294967295,I.g[3]=I.g[3]+L&4294967295}i.prototype.v=function(I,k){k===void 0&&(k=I.length);const R=k-this.blockSize,M=this.C;let b=this.h,L=0;for(;L<k;){if(b==0)for(;L<=R;)o(this,I,L),L+=this.blockSize;if(typeof I=="string"){for(;L<k;)if(M[b++]=I.charCodeAt(L++),b==this.blockSize){o(this,M),b=0;break}}else for(;L<k;)if(M[b++]=I[L++],b==this.blockSize){o(this,M),b=0;break}}this.h=b,this.o+=k},i.prototype.A=function(){var I=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);I[0]=128;for(var k=1;k<I.length-8;++k)I[k]=0;k=this.o*8;for(var R=I.length-8;R<I.length;++R)I[R]=k&255,k/=256;for(this.v(I),I=Array(16),k=0,R=0;R<4;++R)for(let M=0;M<32;M+=8)I[k++]=this.g[R]>>>M&255;return I};function a(I,k){var R=h;return Object.prototype.hasOwnProperty.call(R,I)?R[I]:R[I]=k(I)}function u(I,k){this.h=k;const R=[];let M=!0;for(let b=I.length-1;b>=0;b--){const L=I[b]|0;M&&L==k||(R[b]=L,M=!1)}this.g=R}var h={};function m(I){return-128<=I&&I<128?a(I,function(k){return new u([k|0],k<0?-1:0)}):new u([I|0],I<0?-1:0)}function g(I){if(isNaN(I)||!isFinite(I))return S;if(I<0)return j(g(-I));const k=[];let R=1;for(let M=0;I>=R;M++)k[M]=I/R|0,R*=4294967296;return new u(k,0)}function _(I,k){if(I.length==0)throw Error("number format error: empty string");if(k=k||10,k<2||36<k)throw Error("radix out of range: "+k);if(I.charAt(0)=="-")return j(_(I.substring(1),k));if(I.indexOf("-")>=0)throw Error('number format error: interior "-" character');const R=g(Math.pow(k,8));let M=S;for(let L=0;L<I.length;L+=8){var b=Math.min(8,I.length-L);const A=parseInt(I.substring(L,L+b),k);b<8?(b=g(Math.pow(k,b)),M=M.j(b).add(g(A))):(M=M.j(R),M=M.add(g(A)))}return M}var S=m(0),T=m(1),D=m(16777216);n=u.prototype,n.m=function(){if(F(this))return-j(this).m();let I=0,k=1;for(let R=0;R<this.g.length;R++){const M=this.i(R);I+=(M>=0?M:4294967296+M)*k,k*=4294967296}return I},n.toString=function(I){if(I=I||10,I<2||36<I)throw Error("radix out of range: "+I);if(V(this))return"0";if(F(this))return"-"+j(this).toString(I);const k=g(Math.pow(I,6));var R=this;let M="";for(;;){const b=Y(R,k).g;R=U(R,b.j(k));let L=((R.g.length>0?R.g[0]:R.h)>>>0).toString(I);if(R=b,V(R))return L+M;for(;L.length<6;)L="0"+L;M=L+M}},n.i=function(I){return I<0?0:I<this.g.length?this.g[I]:this.h};function V(I){if(I.h!=0)return!1;for(let k=0;k<I.g.length;k++)if(I.g[k]!=0)return!1;return!0}function F(I){return I.h==-1}n.l=function(I){return I=U(this,I),F(I)?-1:V(I)?0:1};function j(I){const k=I.g.length,R=[];for(let M=0;M<k;M++)R[M]=~I.g[M];return new u(R,~I.h).add(T)}n.abs=function(){return F(this)?j(this):this},n.add=function(I){const k=Math.max(this.g.length,I.g.length),R=[];let M=0;for(let b=0;b<=k;b++){let L=M+(this.i(b)&65535)+(I.i(b)&65535),A=(L>>>16)+(this.i(b)>>>16)+(I.i(b)>>>16);M=A>>>16,L&=65535,A&=65535,R[b]=A<<16|L}return new u(R,R[R.length-1]&-2147483648?-1:0)};function U(I,k){return I.add(j(k))}n.j=function(I){if(V(this)||V(I))return S;if(F(this))return F(I)?j(this).j(j(I)):j(j(this).j(I));if(F(I))return j(this.j(j(I)));if(this.l(D)<0&&I.l(D)<0)return g(this.m()*I.m());const k=this.g.length+I.g.length,R=[];for(var M=0;M<2*k;M++)R[M]=0;for(M=0;M<this.g.length;M++)for(let b=0;b<I.g.length;b++){const L=this.i(M)>>>16,A=this.i(M)&65535,we=I.i(b)>>>16,de=I.i(b)&65535;R[2*M+2*b]+=A*de,$(R,2*M+2*b),R[2*M+2*b+1]+=L*de,$(R,2*M+2*b+1),R[2*M+2*b+1]+=A*we,$(R,2*M+2*b+1),R[2*M+2*b+2]+=L*we,$(R,2*M+2*b+2)}for(I=0;I<k;I++)R[I]=R[2*I+1]<<16|R[2*I];for(I=k;I<2*k;I++)R[I]=0;return new u(R,0)};function $(I,k){for(;(I[k]&65535)!=I[k];)I[k+1]+=I[k]>>>16,I[k]&=65535,k++}function q(I,k){this.g=I,this.h=k}function Y(I,k){if(V(k))throw Error("division by zero");if(V(I))return new q(S,S);if(F(I))return k=Y(j(I),k),new q(j(k.g),j(k.h));if(F(k))return k=Y(I,j(k)),new q(j(k.g),k.h);if(I.g.length>30){if(F(I)||F(k))throw Error("slowDivide_ only works with positive integers.");for(var R=T,M=k;M.l(I)<=0;)R=oe(R),M=oe(M);var b=re(R,1),L=re(M,1);for(M=re(M,2),R=re(R,2);!V(M);){var A=L.add(M);A.l(I)<=0&&(b=b.add(R),L=A),M=re(M,1),R=re(R,1)}return k=U(I,b.j(k)),new q(b,k)}for(b=S;I.l(k)>=0;){for(R=Math.max(1,Math.floor(I.m()/k.m())),M=Math.ceil(Math.log(R)/Math.LN2),M=M<=48?1:Math.pow(2,M-48),L=g(R),A=L.j(k);F(A)||A.l(I)>0;)R-=M,L=g(R),A=L.j(k);V(L)&&(L=T),b=b.add(L),I=U(I,A)}return new q(b,I)}n.B=function(I){return Y(this,I).h},n.and=function(I){const k=Math.max(this.g.length,I.g.length),R=[];for(let M=0;M<k;M++)R[M]=this.i(M)&I.i(M);return new u(R,this.h&I.h)},n.or=function(I){const k=Math.max(this.g.length,I.g.length),R=[];for(let M=0;M<k;M++)R[M]=this.i(M)|I.i(M);return new u(R,this.h|I.h)},n.xor=function(I){const k=Math.max(this.g.length,I.g.length),R=[];for(let M=0;M<k;M++)R[M]=this.i(M)^I.i(M);return new u(R,this.h^I.h)};function oe(I){const k=I.g.length+1,R=[];for(let M=0;M<k;M++)R[M]=I.i(M)<<1|I.i(M-1)>>>31;return new u(R,I.h)}function re(I,k){const R=k>>5;k%=32;const M=I.g.length-R,b=[];for(let L=0;L<M;L++)b[L]=k>0?I.i(L+R)>>>k|I.i(L+R+1)<<32-k:I.i(L+R);return new u(b,I.h)}i.prototype.digest=i.prototype.A,i.prototype.reset=i.prototype.u,i.prototype.update=i.prototype.v,h1=i,u.prototype.add=u.prototype.add,u.prototype.multiply=u.prototype.j,u.prototype.modulo=u.prototype.B,u.prototype.compare=u.prototype.l,u.prototype.toNumber=u.prototype.m,u.prototype.toString=u.prototype.toString,u.prototype.getBits=u.prototype.i,u.fromNumber=g,u.fromString=_,Ji=u}).apply(typeof U0<"u"?U0:typeof self<"u"?self:typeof window<"u"?window:{});var Cc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var f1,Al,p1,zc,gp,m1,g1,y1;(function(){var n,e=Object.defineProperty;function t(c){c=[typeof globalThis=="object"&&globalThis,c,typeof window=="object"&&window,typeof self=="object"&&self,typeof Cc=="object"&&Cc];for(var v=0;v<c.length;++v){var w=c[v];if(w&&w.Math==Math)return w}throw Error("Cannot find global object")}var i=t(this);function o(c,v){if(v)e:{var w=i;c=c.split(".");for(var x=0;x<c.length-1;x++){var W=c[x];if(!(W in w))break e;w=w[W]}c=c[c.length-1],x=w[c],v=v(x),v!=x&&v!=null&&e(w,c,{configurable:!0,writable:!0,value:v})}}o("Symbol.dispose",function(c){return c||Symbol("Symbol.dispose")}),o("Array.prototype.values",function(c){return c||function(){return this[Symbol.iterator]()}}),o("Object.entries",function(c){return c||function(v){var w=[],x;for(x in v)Object.prototype.hasOwnProperty.call(v,x)&&w.push([x,v[x]]);return w}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},u=this||self;function h(c){var v=typeof c;return v=="object"&&c!=null||v=="function"}function m(c,v,w){return c.call.apply(c.bind,arguments)}function g(c,v,w){return g=m,g.apply(null,arguments)}function _(c,v){var w=Array.prototype.slice.call(arguments,1);return function(){var x=w.slice();return x.push.apply(x,arguments),c.apply(this,x)}}function S(c,v){function w(){}w.prototype=v.prototype,c.Z=v.prototype,c.prototype=new w,c.prototype.constructor=c,c.Ob=function(x,W,G){for(var ie=Array(arguments.length-2),Ie=2;Ie<arguments.length;Ie++)ie[Ie-2]=arguments[Ie];return v.prototype[W].apply(x,ie)}}var T=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?c=>c&&AsyncContext.Snapshot.wrap(c):c=>c;function D(c){const v=c.length;if(v>0){const w=Array(v);for(let x=0;x<v;x++)w[x]=c[x];return w}return[]}function V(c,v){for(let x=1;x<arguments.length;x++){const W=arguments[x];var w=typeof W;if(w=w!="object"?w:W?Array.isArray(W)?"array":w:"null",w=="array"||w=="object"&&typeof W.length=="number"){w=c.length||0;const G=W.length||0;c.length=w+G;for(let ie=0;ie<G;ie++)c[w+ie]=W[ie]}else c.push(W)}}class F{constructor(v,w){this.i=v,this.j=w,this.h=0,this.g=null}get(){let v;return this.h>0?(this.h--,v=this.g,this.g=v.next,v.next=null):v=this.i(),v}}function j(c){u.setTimeout(()=>{throw c},0)}function U(){var c=I;let v=null;return c.g&&(v=c.g,c.g=c.g.next,c.g||(c.h=null),v.next=null),v}class ${constructor(){this.h=this.g=null}add(v,w){const x=q.get();x.set(v,w),this.h?this.h.next=x:this.g=x,this.h=x}}var q=new F(()=>new Y,c=>c.reset());class Y{constructor(){this.next=this.g=this.h=null}set(v,w){this.h=v,this.g=w,this.next=null}reset(){this.next=this.g=this.h=null}}let oe,re=!1,I=new $,k=()=>{const c=Promise.resolve(void 0);oe=()=>{c.then(R)}};function R(){for(var c;c=U();){try{c.h.call(c.g)}catch(w){j(w)}var v=q;v.j(c),v.h<100&&(v.h++,c.next=v.g,v.g=c)}re=!1}function M(){this.u=this.u,this.C=this.C}M.prototype.u=!1,M.prototype.dispose=function(){this.u||(this.u=!0,this.N())},M.prototype[Symbol.dispose]=function(){this.dispose()},M.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function b(c,v){this.type=c,this.g=this.target=v,this.defaultPrevented=!1}b.prototype.h=function(){this.defaultPrevented=!0};var L=(function(){if(!u.addEventListener||!Object.defineProperty)return!1;var c=!1,v=Object.defineProperty({},"passive",{get:function(){c=!0}});try{const w=()=>{};u.addEventListener("test",w,v),u.removeEventListener("test",w,v)}catch{}return c})();function A(c){return/^[\s\xa0]*$/.test(c)}function we(c,v){b.call(this,c?c.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,c&&this.init(c,v)}S(we,b),we.prototype.init=function(c,v){const w=this.type=c.type,x=c.changedTouches&&c.changedTouches.length?c.changedTouches[0]:null;this.target=c.target||c.srcElement,this.g=v,v=c.relatedTarget,v||(w=="mouseover"?v=c.fromElement:w=="mouseout"&&(v=c.toElement)),this.relatedTarget=v,x?(this.clientX=x.clientX!==void 0?x.clientX:x.pageX,this.clientY=x.clientY!==void 0?x.clientY:x.pageY,this.screenX=x.screenX||0,this.screenY=x.screenY||0):(this.clientX=c.clientX!==void 0?c.clientX:c.pageX,this.clientY=c.clientY!==void 0?c.clientY:c.pageY,this.screenX=c.screenX||0,this.screenY=c.screenY||0),this.button=c.button,this.key=c.key||"",this.ctrlKey=c.ctrlKey,this.altKey=c.altKey,this.shiftKey=c.shiftKey,this.metaKey=c.metaKey,this.pointerId=c.pointerId||0,this.pointerType=c.pointerType,this.state=c.state,this.i=c,c.defaultPrevented&&we.Z.h.call(this)},we.prototype.h=function(){we.Z.h.call(this);const c=this.i;c.preventDefault?c.preventDefault():c.returnValue=!1};var de="closure_listenable_"+(Math.random()*1e6|0),Le=0;function Ve(c,v,w,x,W){this.listener=c,this.proxy=null,this.src=v,this.type=w,this.capture=!!x,this.ha=W,this.key=++Le,this.da=this.fa=!1}function se(c){c.da=!0,c.listener=null,c.proxy=null,c.src=null,c.ha=null}function ge(c,v,w){for(const x in c)v.call(w,c[x],x,c)}function ue(c,v){for(const w in c)v.call(void 0,c[w],w,c)}function B(c){const v={};for(const w in c)v[w]=c[w];return v}const X="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Ae(c,v){let w,x;for(let W=1;W<arguments.length;W++){x=arguments[W];for(w in x)c[w]=x[w];for(let G=0;G<X.length;G++)w=X[G],Object.prototype.hasOwnProperty.call(x,w)&&(c[w]=x[w])}}function be(c){this.src=c,this.g={},this.h=0}be.prototype.add=function(c,v,w,x,W){const G=c.toString();c=this.g[G],c||(c=this.g[G]=[],this.h++);const ie=De(c,v,x,W);return ie>-1?(v=c[ie],w||(v.fa=!1)):(v=new Ve(v,this.src,G,!!x,W),v.fa=w,c.push(v)),v};function Pe(c,v){const w=v.type;if(w in c.g){var x=c.g[w],W=Array.prototype.indexOf.call(x,v,void 0),G;(G=W>=0)&&Array.prototype.splice.call(x,W,1),G&&(se(v),c.g[w].length==0&&(delete c.g[w],c.h--))}}function De(c,v,w,x){for(let W=0;W<c.length;++W){const G=c[W];if(!G.da&&G.listener==v&&G.capture==!!w&&G.ha==x)return W}return-1}var $e="closure_lm_"+(Math.random()*1e6|0),Be={};function Ke(c,v,w,x,W){if(Array.isArray(v)){for(let G=0;G<v.length;G++)Ke(c,v[G],w,x,W);return null}return w=ba(w),c&&c[de]?c.J(v,w,h(x)?!!x.capture:!1,W):Gt(c,v,w,!1,x,W)}function Gt(c,v,w,x,W,G){if(!v)throw Error("Invalid event type");const ie=h(W)?!!W.capture:!!W;let Ie=co(c);if(Ie||(c[$e]=Ie=new be(c)),w=Ie.add(v,w,x,ie,G),w.proxy)return w;if(x=lo(),w.proxy=x,x.src=c,x.listener=w,c.addEventListener)L||(W=ie),W===void 0&&(W=!1),c.addEventListener(v.toString(),x,W);else if(c.attachEvent)c.attachEvent(uo(v.toString()),x);else if(c.addListener&&c.removeListener)c.addListener(x);else throw Error("addEventListener and attachEvent are unavailable.");return w}function lo(){function c(w){return v.call(c.src,c.listener,w)}const v=fu;return c}function Aa(c,v,w,x,W){if(Array.isArray(v))for(var G=0;G<v.length;G++)Aa(c,v[G],w,x,W);else x=h(x)?!!x.capture:!!x,w=ba(w),c&&c[de]?(c=c.i,G=String(v).toString(),G in c.g&&(v=c.g[G],w=De(v,w,x,W),w>-1&&(se(v[w]),Array.prototype.splice.call(v,w,1),v.length==0&&(delete c.g[G],c.h--)))):c&&(c=co(c))&&(v=c.g[v.toString()],c=-1,v&&(c=De(v,w,x,W)),(w=c>-1?v[c]:null)&&hi(w))}function hi(c){if(typeof c!="number"&&c&&!c.da){var v=c.src;if(v&&v[de])Pe(v.i,c);else{var w=c.type,x=c.proxy;v.removeEventListener?v.removeEventListener(w,x,c.capture):v.detachEvent?v.detachEvent(uo(w),x):v.addListener&&v.removeListener&&v.removeListener(x),(w=co(v))?(Pe(w,c),w.h==0&&(w.src=null,v[$e]=null)):se(c)}}}function uo(c){return c in Be?Be[c]:Be[c]="on"+c}function fu(c,v){if(c.da)c=!0;else{v=new we(v,this);const w=c.listener,x=c.ha||c.src;c.fa&&hi(c),c=w.call(x,v)}return c}function co(c){return c=c[$e],c instanceof be?c:null}var us="__closure_events_fn_"+(Math.random()*1e9>>>0);function ba(c){return typeof c=="function"?c:(c[us]||(c[us]=function(v){return c.handleEvent(v)}),c[us])}function yt(){M.call(this),this.i=new be(this),this.M=this,this.G=null}S(yt,M),yt.prototype[de]=!0,yt.prototype.removeEventListener=function(c,v,w,x){Aa(this,c,v,w,x)};function ft(c,v){var w,x=c.G;if(x)for(w=[];x;x=x.G)w.push(x);if(c=c.M,x=v.type||v,typeof v=="string")v=new b(v,c);else if(v instanceof b)v.target=v.target||c;else{var W=v;v=new b(x,c),Ae(v,W)}W=!0;let G,ie;if(w)for(ie=w.length-1;ie>=0;ie--)G=v.g=w[ie],W=Mn(G,x,!0,v)&&W;if(G=v.g=c,W=Mn(G,x,!0,v)&&W,W=Mn(G,x,!1,v)&&W,w)for(ie=0;ie<w.length;ie++)G=v.g=w[ie],W=Mn(G,x,!1,v)&&W}yt.prototype.N=function(){if(yt.Z.N.call(this),this.i){var c=this.i;for(const v in c.g){const w=c.g[v];for(let x=0;x<w.length;x++)se(w[x]);delete c.g[v],c.h--}}this.G=null},yt.prototype.J=function(c,v,w,x){return this.i.add(String(c),v,!1,w,x)},yt.prototype.K=function(c,v,w,x){return this.i.add(String(c),v,!0,w,x)};function Mn(c,v,w,x){if(v=c.i.g[String(v)],!v)return!0;v=v.concat();let W=!0;for(let G=0;G<v.length;++G){const ie=v[G];if(ie&&!ie.da&&ie.capture==w){const Ie=ie.listener,pt=ie.ha||ie.src;ie.fa&&Pe(c.i,ie),W=Ie.call(pt,x)!==!1&&W}}return W&&!x.defaultPrevented}function Ra(c,v){if(typeof c!="function")if(c&&typeof c.handleEvent=="function")c=g(c.handleEvent,c);else throw Error("Invalid listener argument");return Number(v)>2147483647?-1:u.setTimeout(c,v||0)}function Ca(c){c.g=Ra(()=>{c.g=null,c.i&&(c.i=!1,Ca(c))},c.l);const v=c.h;c.h=null,c.m.apply(null,v)}class pu extends M{constructor(v,w){super(),this.m=v,this.l=w,this.h=null,this.i=!1,this.g=null}j(v){this.h=arguments,this.g?this.i=!0:Ca(this)}N(){super.N(),this.g&&(u.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function fi(c){M.call(this),this.h=c,this.g={}}S(fi,M);var Pa=[];function ho(c){ge(c.g,function(v,w){this.g.hasOwnProperty(w)&&hi(v)},c),c.g={}}fi.prototype.N=function(){fi.Z.N.call(this),ho(this)},fi.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var pi=u.JSON.stringify,mu=u.JSON.parse,cs=class{stringify(c){return u.JSON.stringify(c,void 0)}parse(c){return u.JSON.parse(c,void 0)}};function mi(){}function gu(){}var gi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function fo(){b.call(this,"d")}S(fo,b);function Da(){b.call(this,"c")}S(Da,b);var jn={},po=null;function yi(){return po=po||new yt}jn.Ia="serverreachability";function mo(c){b.call(this,jn.Ia,c)}S(mo,b);function Fr(c){const v=yi();ft(v,new mo(v))}jn.STAT_EVENT="statevent";function Nr(c,v){b.call(this,jn.STAT_EVENT,c),this.stat=v}S(Nr,b);function at(c){const v=yi();ft(v,new Nr(v,c))}jn.Ja="timingevent";function Fa(c,v){b.call(this,jn.Ja,c),this.size=v}S(Fa,b);function vi(c,v){if(typeof c!="function")throw Error("Fn must not be null and must be a function");return u.setTimeout(function(){c()},v)}function _i(){this.g=!0}_i.prototype.ua=function(){this.g=!1};function yu(c,v,w,x,W,G){c.info(function(){if(c.g)if(G){var ie="",Ie=G.split("&");for(let qe=0;qe<Ie.length;qe++){var pt=Ie[qe].split("=");if(pt.length>1){const vt=pt[0];pt=pt[1];const pn=vt.split("_");ie=pn.length>=2&&pn[1]=="type"?ie+(vt+"="+pt+"&"):ie+(vt+"=redacted&")}}}else ie=null;else ie=G;return"XMLHTTP REQ ("+x+") [attempt "+W+"]: "+v+`
`+w+`
`+ie})}function vu(c,v,w,x,W,G,ie){c.info(function(){return"XMLHTTP RESP ("+x+") [ attempt "+W+"]: "+v+`
`+w+`
`+G+" "+ie})}function rr(c,v,w,x){c.info(function(){return"XMLHTTP TEXT ("+v+"): "+ds(c,w)+(x?" "+x:"")})}function _u(c,v){c.info(function(){return"TIMEOUT: "+v})}_i.prototype.info=function(){};function ds(c,v){if(!c.g)return v;if(!v)return null;try{const G=JSON.parse(v);if(G){for(c=0;c<G.length;c++)if(Array.isArray(G[c])){var w=G[c];if(!(w.length<2)){var x=w[1];if(Array.isArray(x)&&!(x.length<1)){var W=x[0];if(W!="noop"&&W!="stop"&&W!="close")for(let ie=1;ie<x.length;ie++)x[ie]=""}}}}return pi(G)}catch{return v}}var wi={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Ei={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},wu;function Mr(){}S(Mr,mi),Mr.prototype.g=function(){return new XMLHttpRequest},wu=new Mr;function ir(c){return encodeURIComponent(String(c))}function go(c){var v=1;c=c.split(":");const w=[];for(;v>0&&c.length;)w.push(c.shift()),v--;return c.length&&w.push(c.join(":")),w}function Tn(c,v,w,x){this.j=c,this.i=v,this.l=w,this.S=x||1,this.V=new fi(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Eu}function Eu(){this.i=null,this.g="",this.h=!1}var Su={},Na={};function On(c,v,w){c.M=1,c.A=Or(In(v)),c.u=w,c.R=!0,Ma(c,null)}function Ma(c,v){c.F=Date.now(),hs(c),c.B=In(c.A);var w=c.B,x=c.S;Array.isArray(x)||(x=[String(x)]),Ha(w.i,"t",x),c.C=0,w=c.j.L,c.h=new Eu,c.g=Du(c.j,w?v:null,!c.u),c.P>0&&(c.O=new pu(g(c.Y,c,c.g),c.P)),v=c.V,w=c.g,x=c.ba;var W="readystatechange";Array.isArray(W)||(W&&(Pa[0]=W.toString()),W=Pa);for(let G=0;G<W.length;G++){const ie=Ke(w,W[G],x||v.handleEvent,!1,v.h||v);if(!ie)break;v.g[ie.key]=ie}v=c.J?B(c.J):{},c.u?(c.v||(c.v="POST"),v["Content-Type"]="application/x-www-form-urlencoded",c.g.ea(c.B,c.v,c.u,v)):(c.v="GET",c.g.ea(c.B,c.v,null,v)),Fr(),yu(c.i,c.v,c.B,c.l,c.S,c.u)}Tn.prototype.ba=function(c){c=c.target;const v=this.O;v&&dr(c)==3?v.j():this.Y(c)},Tn.prototype.Y=function(c){try{if(c==this.g)e:{const Ie=dr(this.g),pt=this.g.ya(),qe=this.g.ca();if(!(Ie<3)&&(Ie!=3||this.g&&(this.h.h||this.g.la()||Cu(this.g)))){this.K||Ie!=4||pt==7||(pt==8||qe<=0?Fr(3):Fr(2)),yo(this);var v=this.g.ca();this.X=v;var w=xu(this);if(this.o=v==200,vu(this.i,this.v,this.B,this.l,this.S,Ie,v),this.o){if(this.U&&!this.L){t:{if(this.g){var x,W=this.g;if((x=W.g?W.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!A(x)){var G=x;break t}}G=null}if(c=G)rr(this.i,this.l,c,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Xe(this,c);else{this.o=!1,this.m=3,at(12),jr(this),fs(this);break e}}if(this.R){c=!0;let vt;for(;!this.K&&this.C<w.length;)if(vt=Iu(this,w),vt==Na){Ie==4&&(this.m=4,at(14),c=!1),rr(this.i,this.l,null,"[Incomplete Response]");break}else if(vt==Su){this.m=4,at(15),rr(this.i,this.l,w,"[Invalid Chunk]"),c=!1;break}else rr(this.i,this.l,vt,null),Xe(this,vt);if(Tu(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Ie!=4||w.length!=0||this.h.h||(this.m=1,at(16),c=!1),this.o=this.o&&c,!c)rr(this.i,this.l,w,"[Invalid Chunked Response]"),jr(this),fs(this);else if(w.length>0&&!this.W){this.W=!0;var ie=this.j;ie.g==this&&ie.aa&&!ie.P&&(ie.j.info("Great, no buffering proxy detected. Bytes received: "+w.length),Ss(ie),ie.P=!0,at(11))}}else rr(this.i,this.l,w,null),Xe(this,w);Ie==4&&jr(this),this.o&&!this.K&&(Ie==4?Ao(this.j,this):(this.o=!1,hs(this)))}else Ka(this.g),v==400&&w.indexOf("Unknown SID")>0?(this.m=3,at(12)):(this.m=0,at(13)),jr(this),fs(this)}}}catch{}finally{}};function xu(c){if(!Tu(c))return c.g.la();const v=Cu(c.g);if(v==="")return"";let w="";const x=v.length,W=dr(c.g)==4;if(!c.h.i){if(typeof TextDecoder>"u")return jr(c),fs(c),"";c.h.i=new u.TextDecoder}for(let G=0;G<x;G++)c.h.h=!0,w+=c.h.i.decode(v[G],{stream:!(W&&G==x-1)});return v.length=0,c.h.g+=w,c.C=0,c.h.g}function Tu(c){return c.g?c.v=="GET"&&c.M!=2&&c.j.Aa:!1}function Iu(c,v){var w=c.C,x=v.indexOf(`
`,w);return x==-1?Na:(w=Number(v.substring(w,x)),isNaN(w)?Su:(x+=1,x+w>v.length?Na:(v=v.slice(x,x+w),c.C=x+w,v)))}Tn.prototype.cancel=function(){this.K=!0,jr(this)};function hs(c){c.T=Date.now()+c.H,ja(c,c.H)}function ja(c,v){if(c.D!=null)throw Error("WatchDog timer not null");c.D=vi(g(c.aa,c),v)}function yo(c){c.D&&(u.clearTimeout(c.D),c.D=null)}Tn.prototype.aa=function(){this.D=null;const c=Date.now();c-this.T>=0?(_u(this.i,this.B),this.M!=2&&(Fr(),at(17)),jr(this),this.m=2,fs(this)):ja(this,this.T-c)};function fs(c){c.j.I==0||c.K||Ao(c.j,c)}function jr(c){yo(c);var v=c.O;v&&typeof v.dispose=="function"&&v.dispose(),c.O=null,ho(c.V),c.g&&(v=c.g,c.g=null,v.abort(),v.dispose())}function Xe(c,v){try{var w=c.j;if(w.I!=0&&(w.g==c||La(w.h,c))){if(!c.L&&La(w.h,c)&&w.I==3){try{var x=w.Ba.g.parse(v)}catch{x=null}if(Array.isArray(x)&&x.length==3){var W=x;if(W[0]==0){e:if(!w.v){if(w.g)if(w.g.F+3e3<c.F)ko(w),hn(w);else break e;pr(w),at(18)}}else w.xa=W[1],0<w.xa-w.K&&W[2]<37500&&w.F&&w.A==0&&!w.C&&(w.C=vi(g(w.Va,w),6e3));ps(w.h)<=1&&w.ta&&(w.ta=void 0)}else fn(w,11)}else if((c.L||w.g==c)&&ko(w),!A(v))for(W=w.Ba.g.parse(v),v=0;v<W.length;v++){let qe=W[v];const vt=qe[0];if(!(vt<=w.K))if(w.K=vt,qe=qe[1],w.I==2)if(qe[0]=="c"){w.M=qe[1],w.ba=qe[2];const pn=qe[3];pn!=null&&(w.ka=pn,w.j.info("VER="+w.ka));const zr=qe[4];zr!=null&&(w.za=zr,w.j.info("SVER="+w.za));const mr=qe[5];mr!=null&&typeof mr=="number"&&mr>0&&(x=1.5*mr,w.O=x,w.j.info("backChannelRequestTimeoutMs_="+x)),x=w;const gr=c.g;if(gr){const Co=gr.g?gr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Co){var G=x.h;G.g||Co.indexOf("spdy")==-1&&Co.indexOf("quic")==-1&&Co.indexOf("h2")==-1||(G.j=G.l,G.g=new Set,G.h&&(_o(G,G.h),G.h=null))}if(x.G){const Ja=gr.g?gr.g.getResponseHeader("X-HTTP-Session-Id"):null;Ja&&(x.wa=Ja,We(x.J,x.G,Ja))}}w.I=3,w.l&&w.l.ra(),w.aa&&(w.T=Date.now()-c.F,w.j.info("Handshake RTT: "+w.T+"ms")),x=w;var ie=c;if(x.na=Qa(x,x.L?x.ba:null,x.W),ie.L){ms(x.h,ie);var Ie=ie,pt=x.O;pt&&(Ie.H=pt),Ie.D&&(yo(Ie),hs(Ie)),x.g=ie}else Ot(x);w.i.length>0&&Ur(w)}else qe[0]!="stop"&&qe[0]!="close"||fn(w,7);else w.I==3&&(qe[0]=="stop"||qe[0]=="close"?qe[0]=="stop"?fn(w,7):To(w):qe[0]!="noop"&&w.l&&w.l.qa(qe),w.A=0)}}Fr(4)}catch{}}var rh=class{constructor(c,v){this.g=c,this.map=v}};function vo(c){this.l=c||10,u.PerformanceNavigationTiming?(c=u.performance.getEntriesByType("navigation"),c=c.length>0&&(c[0].nextHopProtocol=="hq"||c[0].nextHopProtocol=="h2")):c=!!(u.chrome&&u.chrome.loadTimes&&u.chrome.loadTimes()&&u.chrome.loadTimes().wasFetchedViaSpdy),this.j=c?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Oa(c){return c.h?!0:c.g?c.g.size>=c.j:!1}function ps(c){return c.h?1:c.g?c.g.size:0}function La(c,v){return c.h?c.h==v:c.g?c.g.has(v):!1}function _o(c,v){c.g?c.g.add(v):c.h=v}function ms(c,v){c.h&&c.h==v?c.h=null:c.g&&c.g.has(v)&&c.g.delete(v)}vo.prototype.cancel=function(){if(this.i=un(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const c of this.g.values())c.cancel();this.g.clear()}};function un(c){if(c.h!=null)return c.i.concat(c.h.G);if(c.g!=null&&c.g.size!==0){let v=c.i;for(const w of c.g.values())v=v.concat(w.G);return v}return D(c.i)}var ku=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function cn(c,v){if(c){c=c.split("&");for(let w=0;w<c.length;w++){const x=c[w].indexOf("=");let W,G=null;x>=0?(W=c[w].substring(0,x),G=c[w].substring(x+1)):W=c[w],v(W,G?decodeURIComponent(G.replace(/\+/g," ")):"")}}}function sr(c){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let v;c instanceof sr?(this.l=c.l,gs(this,c.j),this.o=c.o,this.g=c.g,or(this,c.u),this.h=c.h,Si(this,qa(c.i)),this.m=c.m):c&&(v=String(c).match(ku))?(this.l=!1,gs(this,v[1]||"",!0),this.o=ys(v[2]||""),this.g=ys(v[3]||"",!0),or(this,v[4]),this.h=ys(v[5]||"",!0),Si(this,v[6]||"",!0),this.m=ys(v[7]||"")):(this.l=!1,this.i=new je(null,this.l))}sr.prototype.toString=function(){const c=[];var v=this.j;v&&c.push(vs(v,Ba,!0),":");var w=this.g;return(w||v=="file")&&(c.push("//"),(v=this.o)&&c.push(vs(v,Ba,!0),"@"),c.push(ir(w).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),w=this.u,w!=null&&c.push(":",String(w))),(w=this.h)&&(this.g&&w.charAt(0)!="/"&&c.push("/"),c.push(vs(w,w.charAt(0)=="/"?_s:Ua,!0))),(w=this.i.toString())&&c.push("?",w),(w=this.m)&&c.push("#",vs(w,za)),c.join("")},sr.prototype.resolve=function(c){const v=In(this);let w=!!c.j;w?gs(v,c.j):w=!!c.o,w?v.o=c.o:w=!!c.g,w?v.g=c.g:w=c.u!=null;var x=c.h;if(w)or(v,c.u);else if(w=!!c.h){if(x.charAt(0)!="/")if(this.g&&!this.h)x="/"+x;else{var W=v.h.lastIndexOf("/");W!=-1&&(x=v.h.slice(0,W+1)+x)}if(W=x,W==".."||W==".")x="";else if(W.indexOf("./")!=-1||W.indexOf("/.")!=-1){x=W.lastIndexOf("/",0)==0,W=W.split("/");const G=[];for(let ie=0;ie<W.length;){const Ie=W[ie++];Ie=="."?x&&ie==W.length&&G.push(""):Ie==".."?((G.length>1||G.length==1&&G[0]!="")&&G.pop(),x&&ie==W.length&&G.push("")):(G.push(Ie),x=!0)}x=G.join("/")}else x=W}return w?v.h=x:w=c.i.toString()!=="",w?Si(v,qa(c.i)):w=!!c.m,w&&(v.m=c.m),v};function In(c){return new sr(c)}function gs(c,v,w){c.j=w?ys(v,!0):v,c.j&&(c.j=c.j.replace(/:$/,""))}function or(c,v){if(v){if(v=Number(v),isNaN(v)||v<0)throw Error("Bad port number "+v);c.u=v}else c.u=null}function Si(c,v,w){v instanceof je?(c.i=v,Eo(c.i,c.l)):(w||(v=vs(v,ih)),c.i=new je(v,c.l))}function We(c,v,w){c.i.set(v,w)}function Or(c){return We(c,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),c}function ys(c,v){return c?v?decodeURI(c.replace(/%25/g,"%2525")):decodeURIComponent(c):""}function vs(c,v,w){return typeof c=="string"?(c=encodeURI(c).replace(v,Va),w&&(c=c.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),c):null}function Va(c){return c=c.charCodeAt(0),"%"+(c>>4&15).toString(16)+(c&15).toString(16)}var Ba=/[#\/\?@]/g,Ua=/[#\?:]/g,_s=/[#\?]/g,ih=/[#\?@]/g,za=/#/g;function je(c,v){this.h=this.g=null,this.i=c||null,this.j=!!v}function ar(c){c.g||(c.g=new Map,c.h=0,c.i&&cn(c.i,function(v,w){c.add(decodeURIComponent(v.replace(/\+/g," ")),w)}))}n=je.prototype,n.add=function(c,v){ar(this),this.i=null,c=lr(this,c);let w=this.g.get(c);return w||this.g.set(c,w=[]),w.push(v),this.h+=1,this};function Wa(c,v){ar(c),v=lr(c,v),c.g.has(v)&&(c.i=null,c.h-=c.g.get(v).length,c.g.delete(v))}function wo(c,v){return ar(c),v=lr(c,v),c.g.has(v)}n.forEach=function(c,v){ar(this),this.g.forEach(function(w,x){w.forEach(function(W){c.call(v,W,x,this)},this)},this)};function $a(c,v){ar(c);let w=[];if(typeof v=="string")wo(c,v)&&(w=w.concat(c.g.get(lr(c,v))));else for(c=Array.from(c.g.values()),v=0;v<c.length;v++)w=w.concat(c[v]);return w}n.set=function(c,v){return ar(this),this.i=null,c=lr(this,c),wo(this,c)&&(this.h-=this.g.get(c).length),this.g.set(c,[v]),this.h+=1,this},n.get=function(c,v){return c?(c=$a(this,c),c.length>0?String(c[0]):v):v};function Ha(c,v,w){Wa(c,v),w.length>0&&(c.i=null,c.g.set(lr(c,v),D(w)),c.h+=w.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const c=[],v=Array.from(this.g.keys());for(let x=0;x<v.length;x++){var w=v[x];const W=ir(w);w=$a(this,w);for(let G=0;G<w.length;G++){let ie=W;w[G]!==""&&(ie+="="+ir(w[G])),c.push(ie)}}return this.i=c.join("&")};function qa(c){const v=new je;return v.i=c.i,c.g&&(v.g=new Map(c.g),v.h=c.h),v}function lr(c,v){return v=String(v),c.j&&(v=v.toLowerCase()),v}function Eo(c,v){v&&!c.j&&(ar(c),c.i=null,c.g.forEach(function(w,x){const W=x.toLowerCase();x!=W&&(Wa(this,x),Ha(this,W,w))},c)),c.j=v}function ur(c,v){const w=new _i;if(u.Image){const x=new Image;x.onload=_(Ct,w,"TestLoadImage: loaded",!0,v,x),x.onerror=_(Ct,w,"TestLoadImage: error",!1,v,x),x.onabort=_(Ct,w,"TestLoadImage: abort",!1,v,x),x.ontimeout=_(Ct,w,"TestLoadImage: timeout",!1,v,x),u.setTimeout(function(){x.ontimeout&&x.ontimeout()},1e4),x.src=c}else v(!1)}function cr(c,v){const w=new _i,x=new AbortController,W=setTimeout(()=>{x.abort(),Ct(w,"TestPingServer: timeout",!1,v)},1e4);fetch(c,{signal:x.signal}).then(G=>{clearTimeout(W),G.ok?Ct(w,"TestPingServer: ok",!0,v):Ct(w,"TestPingServer: server error",!1,v)}).catch(()=>{clearTimeout(W),Ct(w,"TestPingServer: error",!1,v)})}function Ct(c,v,w,x,W){try{W&&(W.onload=null,W.onerror=null,W.onabort=null,W.ontimeout=null),x(w)}catch{}}function ws(){this.g=new cs}function Lr(c){this.i=c.Sb||null,this.h=c.ab||!1}S(Lr,mi),Lr.prototype.g=function(){return new dn(this.i,this.h)};function dn(c,v){yt.call(this),this.H=c,this.o=v,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}S(dn,yt),n=dn.prototype,n.open=function(c,v){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=c,this.D=v,this.readyState=1,Ln(this)},n.send=function(c){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const v={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};c&&(v.body=c),(this.H||u).fetch(new Request(this.D,v)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,xi(this)),this.readyState=0},n.Pa=function(c){if(this.g&&(this.l=c,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=c.headers,this.readyState=2,Ln(this)),this.g&&(this.readyState=3,Ln(this),this.g)))if(this.responseType==="arraybuffer")c.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof u.ReadableStream<"u"&&"body"in c){if(this.j=c.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Au(this)}else c.text().then(this.Oa.bind(this),this.ga.bind(this))};function Au(c){c.j.read().then(c.Ma.bind(c)).catch(c.ga.bind(c))}n.Ma=function(c){if(this.g){if(this.o&&c.value)this.response.push(c.value);else if(!this.o){var v=c.value?c.value:new Uint8Array(0);(v=this.B.decode(v,{stream:!c.done}))&&(this.response=this.responseText+=v)}c.done?xi(this):Ln(this),this.readyState==3&&Au(this)}},n.Oa=function(c){this.g&&(this.response=this.responseText=c,xi(this))},n.Na=function(c){this.g&&(this.response=c,xi(this))},n.ga=function(){this.g&&xi(this)};function xi(c){c.readyState=4,c.l=null,c.j=null,c.B=null,Ln(c)}n.setRequestHeader=function(c,v){this.A.append(c,v)},n.getResponseHeader=function(c){return this.h&&this.h.get(c.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const c=[],v=this.h.entries();for(var w=v.next();!w.done;)w=w.value,c.push(w[0]+": "+w[1]),w=v.next();return c.join(`\r
`)};function Ln(c){c.onreadystatechange&&c.onreadystatechange.call(c)}Object.defineProperty(dn.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(c){this.m=c?"include":"same-origin"}});function bu(c){let v="";return ge(c,function(w,x){v+=x,v+=":",v+=w,v+=`\r
`}),v}function So(c,v,w){e:{for(x in w){var x=!1;break e}x=!0}x||(w=bu(w),typeof c=="string"?w!=null&&ir(w):We(c,v,w))}function Ge(c){yt.call(this),this.headers=new Map,this.L=c||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}S(Ge,yt);var Ru=/^https?$/i,sh=["POST","PUT"];n=Ge.prototype,n.Fa=function(c){this.H=c},n.ea=function(c,v,w,x){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+c);v=v?v.toUpperCase():"GET",this.D=c,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():wu.g(),this.g.onreadystatechange=T(g(this.Ca,this));try{this.B=!0,this.g.open(v,String(c),!0),this.B=!1}catch(G){Ti(this,G);return}if(c=w||"",w=new Map(this.headers),x)if(Object.getPrototypeOf(x)===Object.prototype)for(var W in x)w.set(W,x[W]);else if(typeof x.keys=="function"&&typeof x.get=="function")for(const G of x.keys())w.set(G,x.get(G));else throw Error("Unknown input type for opt_headers: "+String(x));x=Array.from(w.keys()).find(G=>G.toLowerCase()=="content-type"),W=u.FormData&&c instanceof u.FormData,!(Array.prototype.indexOf.call(sh,v,void 0)>=0)||x||W||w.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[G,ie]of w)this.g.setRequestHeader(G,ie);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(c),this.v=!1}catch(G){Ti(this,G)}};function Ti(c,v){c.h=!1,c.g&&(c.j=!0,c.g.abort(),c.j=!1),c.l=v,c.o=5,Ii(c),Br(c)}function Ii(c){c.A||(c.A=!0,ft(c,"complete"),ft(c,"error"))}n.abort=function(c){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=c||7,ft(this,"complete"),ft(this,"abort"),Br(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Br(this,!0)),Ge.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?Vr(this):this.Xa())},n.Xa=function(){Vr(this)};function Vr(c){if(c.h&&typeof a<"u"){if(c.v&&dr(c)==4)setTimeout(c.Ca.bind(c),0);else if(ft(c,"readystatechange"),dr(c)==4){c.h=!1;try{const G=c.ca();e:switch(G){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var v=!0;break e;default:v=!1}var w;if(!(w=v)){var x;if(x=G===0){let ie=String(c.D).match(ku)[1]||null;!ie&&u.self&&u.self.location&&(ie=u.self.location.protocol.slice(0,-1)),x=!Ru.test(ie?ie.toLowerCase():"")}w=x}if(w)ft(c,"complete"),ft(c,"success");else{c.o=6;try{var W=dr(c)>2?c.g.statusText:""}catch{W=""}c.l=W+" ["+c.ca()+"]",Ii(c)}}finally{Br(c)}}}}function Br(c,v){if(c.g){c.m&&(clearTimeout(c.m),c.m=null);const w=c.g;c.g=null,v||ft(c,"ready");try{w.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function dr(c){return c.g?c.g.readyState:0}n.ca=function(){try{return dr(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(c){if(this.g){var v=this.g.responseText;return c&&v.indexOf(c)==0&&(v=v.substring(c.length)),mu(v)}};function Cu(c){try{if(!c.g)return null;if("response"in c.g)return c.g.response;switch(c.F){case"":case"text":return c.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in c.g)return c.g.mozResponseArrayBuffer}return null}catch{return null}}function Ka(c){const v={};c=(c.g&&dr(c)>=2&&c.g.getAllResponseHeaders()||"").split(`\r
`);for(let x=0;x<c.length;x++){if(A(c[x]))continue;var w=go(c[x]);const W=w[0];if(w=w[1],typeof w!="string")continue;w=w.trim();const G=v[W]||[];v[W]=G,G.push(w)}ue(v,function(x){return x.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function hr(c,v,w){return w&&w.internalChannelParams&&w.internalChannelParams[c]||v}function xo(c){this.za=0,this.i=[],this.j=new _i,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=hr("failFast",!1,c),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=hr("baseRetryDelayMs",5e3,c),this.Za=hr("retryDelaySeedMs",1e4,c),this.Ta=hr("forwardChannelMaxRetries",2,c),this.va=hr("forwardChannelRequestTimeoutMs",2e4,c),this.ma=c&&c.xmlHttpFactory||void 0,this.Ua=c&&c.Rb||void 0,this.Aa=c&&c.useFetchStreams||!1,this.O=void 0,this.L=c&&c.supportsCrossDomainXhr||!1,this.M="",this.h=new vo(c&&c.concurrentRequestLimit),this.Ba=new ws,this.S=c&&c.fastHandshake||!1,this.R=c&&c.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=c&&c.Pb||!1,c&&c.ua&&this.j.ua(),c&&c.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&c&&c.detectBufferingProxy||!1,this.ia=void 0,c&&c.longPollingTimeout&&c.longPollingTimeout>0&&(this.ia=c.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=xo.prototype,n.ka=8,n.I=1,n.connect=function(c,v,w,x){at(0),this.W=c,this.H=v||{},w&&x!==void 0&&(this.H.OSID=w,this.H.OAID=x),this.F=this.X,this.J=Qa(this,null,this.W),Ur(this)};function To(c){if(Io(c),c.I==3){var v=c.V++,w=In(c.J);if(We(w,"SID",c.M),We(w,"RID",v),We(w,"TYPE","terminate"),fr(c,w),v=new Tn(c,c.j,v),v.M=2,v.A=Or(In(w)),w=!1,u.navigator&&u.navigator.sendBeacon)try{w=u.navigator.sendBeacon(v.A.toString(),"")}catch{}!w&&u.Image&&(new Image().src=v.A,w=!0),w||(v.g=Du(v.j,null),v.g.ea(v.A)),v.F=Date.now(),hs(v)}xs(c)}function hn(c){c.g&&(Ss(c),c.g.cancel(),c.g=null)}function Io(c){hn(c),c.v&&(u.clearTimeout(c.v),c.v=null),ko(c),c.h.cancel(),c.m&&(typeof c.m=="number"&&u.clearTimeout(c.m),c.m=null)}function Ur(c){if(!Oa(c.h)&&!c.m){c.m=!0;var v=c.Ea;oe||k(),re||(oe(),re=!0),I.add(v,c),c.D=0}}function Pu(c,v){return ps(c.h)>=c.h.j-(c.m?1:0)?!1:c.m?(c.i=v.G.concat(c.i),!0):c.I==1||c.I==2||c.D>=(c.Sa?0:c.Ta)?!1:(c.m=vi(g(c.Ea,c,v),bo(c,c.D)),c.D++,!0)}n.Ea=function(c){if(this.m)if(this.m=null,this.I==1){if(!c){this.V=Math.floor(Math.random()*1e5),c=this.V++;const W=new Tn(this,this.j,c);let G=this.o;if(this.U&&(G?(G=B(G),Ae(G,this.U)):G=this.U),this.u!==null||this.R||(W.J=G,G=null),this.S)e:{for(var v=0,w=0;w<this.i.length;w++){t:{var x=this.i[w];if("__data__"in x.map&&(x=x.map.__data__,typeof x=="string")){x=x.length;break t}x=void 0}if(x===void 0)break;if(v+=x,v>4096){v=w;break e}if(v===4096||w===this.i.length-1){v=w+1;break e}}v=1e3}else v=1e3;v=Ga(this,W,v),w=In(this.J),We(w,"RID",c),We(w,"CVER",22),this.G&&We(w,"X-HTTP-Session-Id",this.G),fr(this,w),G&&(this.R?v="headers="+ir(bu(G))+"&"+v:this.u&&So(w,this.u,G)),_o(this.h,W),this.Ra&&We(w,"TYPE","init"),this.S?(We(w,"$req",v),We(w,"SID","null"),W.U=!0,On(W,w,null)):On(W,w,v),this.I=2}}else this.I==3&&(c?Es(this,c):this.i.length==0||Oa(this.h)||Es(this))};function Es(c,v){var w;v?w=v.l:w=c.V++;const x=In(c.J);We(x,"SID",c.M),We(x,"RID",w),We(x,"AID",c.K),fr(c,x),c.u&&c.o&&So(x,c.u,c.o),w=new Tn(c,c.j,w,c.D+1),c.u===null&&(w.J=c.o),v&&(c.i=v.G.concat(c.i)),v=Ga(c,w,1e3),w.H=Math.round(c.va*.5)+Math.round(c.va*.5*Math.random()),_o(c.h,w),On(w,x,v)}function fr(c,v){c.H&&ge(c.H,function(w,x){We(v,x,w)}),c.l&&ge({},function(w,x){We(v,x,w)})}function Ga(c,v,w){w=Math.min(c.i.length,w);const x=c.l?g(c.l.Ka,c.l,c):null;e:{var W=c.i;let Ie=-1;for(;;){const pt=["count="+w];Ie==-1?w>0?(Ie=W[0].g,pt.push("ofs="+Ie)):Ie=0:pt.push("ofs="+Ie);let qe=!0;for(let vt=0;vt<w;vt++){var G=W[vt].g;const pn=W[vt].map;if(G-=Ie,G<0)Ie=Math.max(0,W[vt].g-100),qe=!1;else try{G="req"+G+"_"||"";try{var ie=pn instanceof Map?pn:Object.entries(pn);for(const[zr,mr]of ie){let gr=mr;h(mr)&&(gr=pi(mr)),pt.push(G+zr+"="+encodeURIComponent(gr))}}catch(zr){throw pt.push(G+"type="+encodeURIComponent("_badmap")),zr}}catch{x&&x(pn)}}if(qe){ie=pt.join("&");break e}}ie=void 0}return c=c.i.splice(0,w),v.G=c,ie}function Ot(c){if(!c.g&&!c.v){c.Y=1;var v=c.Da;oe||k(),re||(oe(),re=!0),I.add(v,c),c.A=0}}function pr(c){return c.g||c.v||c.A>=3?!1:(c.Y++,c.v=vi(g(c.Da,c),bo(c,c.A)),c.A++,!0)}n.Da=function(){if(this.v=null,ki(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var c=4*this.T;this.j.info("BP detection timer enabled: "+c),this.B=vi(g(this.Wa,this),c)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,at(10),hn(this),ki(this))};function Ss(c){c.B!=null&&(u.clearTimeout(c.B),c.B=null)}function ki(c){c.g=new Tn(c,c.j,"rpc",c.Y),c.u===null&&(c.g.J=c.o),c.g.P=0;var v=In(c.na);We(v,"RID","rpc"),We(v,"SID",c.M),We(v,"AID",c.K),We(v,"CI",c.F?"0":"1"),!c.F&&c.ia&&We(v,"TO",c.ia),We(v,"TYPE","xmlhttp"),fr(c,v),c.u&&c.o&&So(v,c.u,c.o),c.O&&(c.g.H=c.O);var w=c.g;c=c.ba,w.M=1,w.A=Or(In(v)),w.u=null,w.R=!0,Ma(w,c)}n.Va=function(){this.C!=null&&(this.C=null,hn(this),pr(this),at(19))};function ko(c){c.C!=null&&(u.clearTimeout(c.C),c.C=null)}function Ao(c,v){var w=null;if(c.g==v){ko(c),Ss(c),c.g=null;var x=2}else if(La(c.h,v))w=v.G,ms(c.h,v),x=1;else return;if(c.I!=0){if(v.o)if(x==1){w=v.u?v.u.length:0,v=Date.now()-v.F;var W=c.D;x=yi(),ft(x,new Fa(x,w)),Ur(c)}else Ot(c);else if(W=v.m,W==3||W==0&&v.X>0||!(x==1&&Pu(c,v)||x==2&&pr(c)))switch(w&&w.length>0&&(v=c.h,v.i=v.i.concat(w)),W){case 1:fn(c,5);break;case 4:fn(c,10);break;case 3:fn(c,6);break;default:fn(c,2)}}}function bo(c,v){let w=c.Qa+Math.floor(Math.random()*c.Za);return c.isActive()||(w*=2),w*v}function fn(c,v){if(c.j.info("Error code "+v),v==2){var w=g(c.bb,c),x=c.Ua;const W=!x;x=new sr(x||"//www.google.com/images/cleardot.gif"),u.location&&u.location.protocol=="http"||gs(x,"https"),Or(x),W?ur(x.toString(),w):cr(x.toString(),w)}else at(2);c.I=0,c.l&&c.l.pa(v),xs(c),Io(c)}n.bb=function(c){c?(this.j.info("Successfully pinged google.com"),at(2)):(this.j.info("Failed to ping google.com"),at(1))};function xs(c){if(c.I=0,c.ja=[],c.l){const v=un(c.h);(v.length!=0||c.i.length!=0)&&(V(c.ja,v),V(c.ja,c.i),c.h.i.length=0,D(c.i),c.i.length=0),c.l.oa()}}function Qa(c,v,w){var x=w instanceof sr?In(w):new sr(w);if(x.g!="")v&&(x.g=v+"."+x.g),or(x,x.u);else{var W=u.location;x=W.protocol,v=v?v+"."+W.hostname:W.hostname,W=+W.port;const G=new sr(null);x&&gs(G,x),v&&(G.g=v),W&&or(G,W),w&&(G.h=w),x=G}return w=c.G,v=c.wa,w&&v&&We(x,w,v),We(x,"VER",c.ka),fr(c,x),x}function Du(c,v,w){if(v&&!c.L)throw Error("Can't create secondary domain capable XhrIo object.");return v=c.Aa&&!c.ma?new Ge(new Lr({ab:w})):new Ge(c.ma),v.Fa(c.L),v}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Fu(){}n=Fu.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Ro(){}Ro.prototype.g=function(c,v){return new Pt(c,v)};function Pt(c,v){yt.call(this),this.g=new xo(v),this.l=c,this.h=v&&v.messageUrlParams||null,c=v&&v.messageHeaders||null,v&&v.clientProtocolHeaderRequired&&(c?c["X-Client-Protocol"]="webchannel":c={"X-Client-Protocol":"webchannel"}),this.g.o=c,c=v&&v.initMessageHeaders||null,v&&v.messageContentType&&(c?c["X-WebChannel-Content-Type"]=v.messageContentType:c={"X-WebChannel-Content-Type":v.messageContentType}),v&&v.sa&&(c?c["X-WebChannel-Client-Profile"]=v.sa:c={"X-WebChannel-Client-Profile":v.sa}),this.g.U=c,(c=v&&v.Qb)&&!A(c)&&(this.g.u=c),this.A=v&&v.supportsCrossDomainXhr||!1,this.v=v&&v.sendRawJson||!1,(v=v&&v.httpSessionIdParam)&&!A(v)&&(this.g.G=v,c=this.h,c!==null&&v in c&&(c=this.h,v in c&&delete c[v])),this.j=new Ai(this)}S(Pt,yt),Pt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Pt.prototype.close=function(){To(this.g)},Pt.prototype.o=function(c){var v=this.g;if(typeof c=="string"){var w={};w.__data__=c,c=w}else this.v&&(w={},w.__data__=pi(c),c=w);v.i.push(new rh(v.Ya++,c)),v.I==3&&Ur(v)},Pt.prototype.N=function(){this.g.l=null,delete this.j,To(this.g),delete this.g,Pt.Z.N.call(this)};function Nu(c){fo.call(this),c.__headers__&&(this.headers=c.__headers__,this.statusCode=c.__status__,delete c.__headers__,delete c.__status__);var v=c.__sm__;if(v){e:{for(const w in v){c=w;break e}c=void 0}(this.i=c)&&(c=this.i,v=v!==null&&c in v?v[c]:void 0),this.data=v}else this.data=c}S(Nu,fo);function Mu(){Da.call(this),this.status=1}S(Mu,Da);function Ai(c){this.g=c}S(Ai,Fu),Ai.prototype.ra=function(){ft(this.g,"a")},Ai.prototype.qa=function(c){ft(this.g,new Nu(c))},Ai.prototype.pa=function(c){ft(this.g,new Mu)},Ai.prototype.oa=function(){ft(this.g,"b")},Ro.prototype.createWebChannel=Ro.prototype.g,Pt.prototype.send=Pt.prototype.o,Pt.prototype.open=Pt.prototype.m,Pt.prototype.close=Pt.prototype.close,y1=function(){return new Ro},g1=function(){return yi()},m1=jn,gp={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},wi.NO_ERROR=0,wi.TIMEOUT=8,wi.HTTP_ERROR=6,zc=wi,Ei.COMPLETE="complete",p1=Ei,gu.EventType=gi,gi.OPEN="a",gi.CLOSE="b",gi.ERROR="c",gi.MESSAGE="d",yt.prototype.listen=yt.prototype.J,Al=gu,Ge.prototype.listenOnce=Ge.prototype.K,Ge.prototype.getLastError=Ge.prototype.Ha,Ge.prototype.getLastErrorCode=Ge.prototype.ya,Ge.prototype.getStatus=Ge.prototype.ca,Ge.prototype.getResponseJson=Ge.prototype.La,Ge.prototype.getResponseText=Ge.prototype.la,Ge.prototype.send=Ge.prototype.ea,Ge.prototype.setWithCredentials=Ge.prototype.Fa,f1=Ge}).apply(typeof Cc<"u"?Cc:typeof self<"u"?self:typeof window<"u"?window:{});/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Wt.UNAUTHENTICATED=new Wt(null),Wt.GOOGLE_CREDENTIALS=new Wt("google-credentials-uid"),Wt.FIRST_PARTY=new Wt("first-party-uid"),Wt.MOCK_USER=new Wt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let wa="12.12.0";function vA(n){wa=n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zs=new rm("@firebase/firestore");function ta(){return zs.logLevel}function ce(n,...e){if(zs.logLevel<=Fe.DEBUG){const t=e.map(sm);zs.debug(`Firestore (${wa}): ${n}`,...t)}}function oi(n,...e){if(zs.logLevel<=Fe.ERROR){const t=e.map(sm);zs.error(`Firestore (${wa}): ${n}`,...t)}}function Ws(n,...e){if(zs.logLevel<=Fe.WARN){const t=e.map(sm);zs.warn(`Firestore (${wa}): ${n}`,...t)}}function sm(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Se(n,e,t){let i="Unexpected state";typeof e=="string"?i=e:t=e,v1(n,i,t)}function v1(n,e,t){let i=`FIRESTORE (${wa}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{i+=" CONTEXT: "+JSON.stringify(t)}catch{i+=" CONTEXT: "+t}throw oi(i),new Error(i)}function He(n,e,t,i){let o="Unexpected state";typeof t=="string"?o=t:i=t,n||v1(e,o,i)}function ke(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Q={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class ae extends nr{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yi{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _1{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class _A{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Wt.UNAUTHENTICATED)))}shutdown(){}}class wA{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class EA{constructor(e){this.t=e,this.currentUser=Wt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){He(this.o===void 0,42304);let i=this.i;const o=m=>this.i!==i?(i=this.i,t(m)):Promise.resolve();let a=new Yi;this.o=()=>{this.i++,this.currentUser=this.u(),a.resolve(),a=new Yi,e.enqueueRetryable((()=>o(this.currentUser)))};const u=()=>{const m=a;e.enqueueRetryable((async()=>{await m.promise,await o(this.currentUser)}))},h=m=>{ce("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=m,this.o&&(this.auth.addAuthTokenListener(this.o),u())};this.t.onInit((m=>h(m))),setTimeout((()=>{if(!this.auth){const m=this.t.getImmediate({optional:!0});m?h(m):(ce("FirebaseAuthCredentialsProvider","Auth not yet detected"),a.resolve(),a=new Yi)}}),0),u()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((i=>this.i!==e?(ce("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):i?(He(typeof i.accessToken=="string",31837,{l:i}),new _1(i.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return He(e===null||typeof e=="string",2055,{h:e}),new Wt(e)}}class SA{constructor(e,t,i){this.P=e,this.T=t,this.I=i,this.type="FirstParty",this.user=Wt.FIRST_PARTY,this.R=new Map}A(){return this.I?this.I():null}get headers(){this.R.set("X-Goog-AuthUser",this.P);const e=this.A();return e&&this.R.set("Authorization",e),this.T&&this.R.set("X-Goog-Iam-Authorization-Token",this.T),this.R}}class xA{constructor(e,t,i){this.P=e,this.T=t,this.I=i}getToken(){return Promise.resolve(new SA(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Wt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class z0{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class TA{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,_n(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){He(this.o===void 0,3512);const i=a=>{a.error!=null&&ce("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${a.error.message}`);const u=a.token!==this.m;return this.m=a.token,ce("FirebaseAppCheckTokenProvider",`Received ${u?"new":"existing"} token.`),u?t(a.token):Promise.resolve()};this.o=a=>{e.enqueueRetryable((()=>i(a)))};const o=a=>{ce("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=a,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((a=>o(a))),setTimeout((()=>{if(!this.appCheck){const a=this.V.getImmediate({optional:!0});a?o(a):ce("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new z0(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(He(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new z0(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function IA(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let i=0;i<n;i++)t[i]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class om{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let i="";for(;i.length<20;){const o=IA(40);for(let a=0;a<o.length;++a)i.length<20&&o[a]<t&&(i+=e.charAt(o[a]%62))}return i}}function Ne(n,e){return n<e?-1:n>e?1:0}function yp(n,e){const t=Math.min(n.length,e.length);for(let i=0;i<t;i++){const o=n.charAt(i),a=e.charAt(i);if(o!==a)return Wf(o)===Wf(a)?Ne(o,a):Wf(o)?1:-1}return Ne(n.length,e.length)}const kA=55296,AA=57343;function Wf(n){const e=n.charCodeAt(0);return e>=kA&&e<=AA}function ha(n,e,t){return n.length===e.length&&n.every(((i,o)=>t(i,e[o])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const W0="__name__";class Er{constructor(e,t,i){t===void 0?t=0:t>e.length&&Se(637,{offset:t,range:e.length}),i===void 0?i=e.length-t:i>e.length-t&&Se(1746,{length:i,range:e.length-t}),this.segments=e,this.offset=t,this.len=i}get length(){return this.len}isEqual(e){return Er.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Er?e.forEach((i=>{t.push(i)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,i=this.limit();t<i;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const i=Math.min(e.length,t.length);for(let o=0;o<i;o++){const a=Er.compareSegments(e.get(o),t.get(o));if(a!==0)return a}return Ne(e.length,t.length)}static compareSegments(e,t){const i=Er.isNumericId(e),o=Er.isNumericId(t);return i&&!o?-1:!i&&o?1:i&&o?Er.extractNumericId(e).compare(Er.extractNumericId(t)):yp(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Ji.fromString(e.substring(4,e.length-2))}}class Je extends Er{construct(e,t,i){return new Je(e,t,i)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const i of e){if(i.indexOf("//")>=0)throw new ae(Q.INVALID_ARGUMENT,`Invalid segment (${i}). Paths must not contain // in them.`);t.push(...i.split("/").filter((o=>o.length>0)))}return new Je(t)}static emptyPath(){return new Je([])}}const bA=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Mt extends Er{construct(e,t,i){return new Mt(e,t,i)}static isValidIdentifier(e){return bA.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Mt.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===W0}static keyField(){return new Mt([W0])}static fromServerFormat(e){const t=[];let i="",o=0;const a=()=>{if(i.length===0)throw new ae(Q.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(i),i=""};let u=!1;for(;o<e.length;){const h=e[o];if(h==="\\"){if(o+1===e.length)throw new ae(Q.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const m=e[o+1];if(m!=="\\"&&m!=="."&&m!=="`")throw new ae(Q.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);i+=m,o+=2}else h==="`"?(u=!u,o++):h!=="."||u?(i+=h,o++):(a(),o++)}if(a(),u)throw new ae(Q.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Mt(t)}static emptyPath(){return new Mt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ye{constructor(e){this.path=e}static fromPath(e){return new ye(Je.fromString(e))}static fromName(e){return new ye(Je.fromString(e).popFirst(5))}static empty(){return new ye(Je.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Je.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Je.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ye(new Je(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function w1(n,e,t){if(!t)throw new ae(Q.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function RA(n,e,t,i){if(e===!0&&i===!0)throw new ae(Q.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function $0(n){if(!ye.isDocumentKey(n))throw new ae(Q.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function H0(n){if(ye.isDocumentKey(n))throw new ae(Q.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function E1(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Fd(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(i){return i.constructor?i.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Se(12329,{type:typeof n})}function Kn(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new ae(Q.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Fd(n);throw new ae(Q.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function St(n,e){const t={typeString:n};return e&&(t.value=e),t}function nu(n,e){if(!E1(n))throw new ae(Q.INVALID_ARGUMENT,"JSON must be an object");let t;for(const i in e)if(e[i]){const o=e[i].typeString,a="value"in e[i]?{value:e[i].value}:void 0;if(!(i in n)){t=`JSON missing required field: '${i}'`;break}const u=n[i];if(o&&typeof u!==o){t=`JSON field '${i}' must be a ${o}.`;break}if(a!==void 0&&u!==a.value){t=`Expected '${i}' field to equal '${a.value}'`;break}}if(t)throw new ae(Q.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const q0=-62135596800,K0=1e6;class tt{static now(){return tt.fromMillis(Date.now())}static fromDate(e){return tt.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),i=Math.floor((e-1e3*t)*K0);return new tt(t,i)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new ae(Q.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new ae(Q.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<q0)throw new ae(Q.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new ae(Q.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/K0}_compareTo(e){return this.seconds===e.seconds?Ne(this.nanoseconds,e.nanoseconds):Ne(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:tt._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(nu(e,tt._jsonSchema))return new tt(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-q0;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}tt._jsonSchemaVersion="firestore/timestamp/1.0",tt._jsonSchema={type:St("string",tt._jsonSchemaVersion),seconds:St("number"),nanoseconds:St("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Te{static fromTimestamp(e){return new Te(e)}static min(){return new Te(new tt(0,0))}static max(){return new Te(new tt(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vl=-1;function CA(n,e){const t=n.toTimestamp().seconds,i=n.toTimestamp().nanoseconds+1,o=Te.fromTimestamp(i===1e9?new tt(t+1,0):new tt(t,i));return new Zi(o,ye.empty(),e)}function PA(n){return new Zi(n.readTime,n.key,Vl)}class Zi{constructor(e,t,i){this.readTime=e,this.documentKey=t,this.largestBatchId=i}static min(){return new Zi(Te.min(),ye.empty(),Vl)}static max(){return new Zi(Te.max(),ye.empty(),Vl)}}function DA(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ye.comparator(n.documentKey,e.documentKey),t!==0?t:Ne(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const FA="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class NA{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ea(n){if(n.code!==Q.FAILED_PRECONDITION||n.message!==FA)throw n;ce("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class J{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Se(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new J(((i,o)=>{this.nextCallback=a=>{this.wrapSuccess(e,a).next(i,o)},this.catchCallback=a=>{this.wrapFailure(t,a).next(i,o)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof J?t:J.resolve(t)}catch(t){return J.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):J.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):J.reject(t)}static resolve(e){return new J(((t,i)=>{t(e)}))}static reject(e){return new J(((t,i)=>{i(e)}))}static waitFor(e){return new J(((t,i)=>{let o=0,a=0,u=!1;e.forEach((h=>{++o,h.next((()=>{++a,u&&a===o&&t()}),(m=>i(m)))})),u=!0,a===o&&t()}))}static or(e){let t=J.resolve(!1);for(const i of e)t=t.next((o=>o?J.resolve(o):i()));return t}static forEach(e,t){const i=[];return e.forEach(((o,a)=>{i.push(t.call(this,o,a))})),this.waitFor(i)}static mapArray(e,t){return new J(((i,o)=>{const a=e.length,u=new Array(a);let h=0;for(let m=0;m<a;m++){const g=m;t(e[g]).next((_=>{u[g]=_,++h,h===a&&i(u)}),(_=>o(_)))}}))}static doWhile(e,t){return new J(((i,o)=>{const a=()=>{e()===!0?t().next((()=>{a()}),o):i()};a()}))}}function MA(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Sa(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nd{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=i=>this.ae(i),this.ue=i=>t.writeSequenceNumber(i))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}Nd.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const am=-1;function Md(n){return n==null}function id(n){return n===0&&1/n==-1/0}function jA(n){return typeof n=="number"&&Number.isInteger(n)&&!id(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const S1="";function OA(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=G0(e)),e=LA(n.get(t),e);return G0(e)}function LA(n,e){let t=e;const i=n.length;for(let o=0;o<i;o++){const a=n.charAt(o);switch(a){case"\0":t+="";break;case S1:t+="";break;default:t+=a}}return t}function G0(n){return n+S1+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Q0(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function ss(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function x1(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ot{constructor(e,t){this.comparator=e,this.root=t||Nt.EMPTY}insert(e,t){return new ot(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Nt.BLACK,null,null))}remove(e){return new ot(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Nt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const i=this.comparator(e,t.key);if(i===0)return t.value;i<0?t=t.left:i>0&&(t=t.right)}return null}indexOf(e){let t=0,i=this.root;for(;!i.isEmpty();){const o=this.comparator(e,i.key);if(o===0)return t+i.left.size;o<0?i=i.left:(t+=i.left.size+1,i=i.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,i)=>(e(t,i),!1)))}toString(){const e=[];return this.inorderTraversal(((t,i)=>(e.push(`${t}:${i}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Pc(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Pc(this.root,e,this.comparator,!1)}getReverseIterator(){return new Pc(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Pc(this.root,e,this.comparator,!0)}}class Pc{constructor(e,t,i,o){this.isReverse=o,this.nodeStack=[];let a=1;for(;!e.isEmpty();)if(a=t?i(e.key,t):1,t&&o&&(a*=-1),a<0)e=this.isReverse?e.left:e.right;else{if(a===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Nt{constructor(e,t,i,o,a){this.key=e,this.value=t,this.color=i??Nt.RED,this.left=o??Nt.EMPTY,this.right=a??Nt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,i,o,a){return new Nt(e??this.key,t??this.value,i??this.color,o??this.left,a??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let o=this;const a=i(e,o.key);return o=a<0?o.copy(null,null,null,o.left.insert(e,t,i),null):a===0?o.copy(null,t,null,null,null):o.copy(null,null,null,null,o.right.insert(e,t,i)),o.fixUp()}removeMin(){if(this.left.isEmpty())return Nt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let i,o=this;if(t(e,o.key)<0)o.left.isEmpty()||o.left.isRed()||o.left.left.isRed()||(o=o.moveRedLeft()),o=o.copy(null,null,null,o.left.remove(e,t),null);else{if(o.left.isRed()&&(o=o.rotateRight()),o.right.isEmpty()||o.right.isRed()||o.right.left.isRed()||(o=o.moveRedRight()),t(e,o.key)===0){if(o.right.isEmpty())return Nt.EMPTY;i=o.right.min(),o=o.copy(i.key,i.value,null,null,o.right.removeMin())}o=o.copy(null,null,null,null,o.right.remove(e,t))}return o.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Nt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Nt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Se(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Se(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw Se(27949);return e+(this.isRed()?0:1)}}Nt.EMPTY=null,Nt.RED=!0,Nt.BLACK=!1;Nt.EMPTY=new class{constructor(){this.size=0}get key(){throw Se(57766)}get value(){throw Se(16141)}get color(){throw Se(16727)}get left(){throw Se(29726)}get right(){throw Se(36894)}copy(e,t,i,o,a){return this}insert(e,t,i){return new Nt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class It{constructor(e){this.comparator=e,this.data=new ot(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,i)=>(e(t),!1)))}forEachInRange(e,t){const i=this.data.getIteratorFrom(e[0]);for(;i.hasNext();){const o=i.getNext();if(this.comparator(o.key,e[1])>=0)return;t(o.key)}}forEachWhile(e,t){let i;for(i=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();i.hasNext();)if(!e(i.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new J0(this.data.getIterator())}getIteratorFrom(e){return new J0(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((i=>{t=t.add(i)})),t}isEqual(e){if(!(e instanceof It)||this.size!==e.size)return!1;const t=this.data.getIterator(),i=e.data.getIterator();for(;t.hasNext();){const o=t.getNext().key,a=i.getNext().key;if(this.comparator(o,a)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new It(this.comparator);return t.data=e,t}}class J0{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wn{constructor(e){this.fields=e,e.sort(Mt.comparator)}static empty(){return new wn([])}unionWith(e){let t=new It(Mt.comparator);for(const i of this.fields)t=t.add(i);for(const i of e)t=t.add(i);return new wn(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ha(this.fields,e.fields,((t,i)=>t.isEqual(i)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T1 extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jt{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(o){try{return atob(o)}catch(a){throw typeof DOMException<"u"&&a instanceof DOMException?new T1("Invalid base64 string: "+a):a}})(e);return new jt(t)}static fromUint8Array(e){const t=(function(o){let a="";for(let u=0;u<o.length;++u)a+=String.fromCharCode(o[u]);return a})(e);return new jt(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const i=new Uint8Array(t.length);for(let o=0;o<t.length;o++)i[o]=t.charCodeAt(o);return i})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ne(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}jt.EMPTY_BYTE_STRING=new jt("");const VA=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function es(n){if(He(!!n,39018),typeof n=="string"){let e=0;const t=VA.exec(n);if(He(!!t,46558,{timestamp:n}),t[1]){let o=t[1];o=(o+"000000000").substr(0,9),e=Number(o)}const i=new Date(n);return{seconds:Math.floor(i.getTime()/1e3),nanos:e}}return{seconds:gt(n.seconds),nanos:gt(n.nanos)}}function gt(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function ts(n){return typeof n=="string"?jt.fromBase64String(n):jt.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const I1="server_timestamp",k1="__type__",A1="__previous_value__",b1="__local_write_time__";function lm(n){var t,i;return((i=(((t=n==null?void 0:n.mapValue)==null?void 0:t.fields)||{})[k1])==null?void 0:i.stringValue)===I1}function jd(n){const e=n.mapValue.fields[A1];return lm(e)?jd(e):e}function Bl(n){const e=es(n.mapValue.fields[b1].timestampValue);return new tt(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BA{constructor(e,t,i,o,a,u,h,m,g,_,S){this.databaseId=e,this.appId=t,this.persistenceKey=i,this.host=o,this.ssl=a,this.forceLongPolling=u,this.autoDetectLongPolling=h,this.longPollingOptions=m,this.useFetchStreams=g,this.isUsingEmulator=_,this.apiKey=S}}const sd="(default)";class Ul{constructor(e,t){this.projectId=e,this.database=t||sd}static empty(){return new Ul("","")}get isDefaultDatabase(){return this.database===sd}isEqual(e){return e instanceof Ul&&e.projectId===this.projectId&&e.database===this.database}}function UA(n,e){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new ae(Q.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ul(n.options.projectId,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const R1="__type__",zA="__max__",Dc={mapValue:{}},C1="__vector__",od="value";function ns(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?lm(n)?4:$A(n)?9007199254740991:WA(n)?10:11:Se(28295,{value:n})}function Rr(n,e){if(n===e)return!0;const t=ns(n);if(t!==ns(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Bl(n).isEqual(Bl(e));case 3:return(function(o,a){if(typeof o.timestampValue=="string"&&typeof a.timestampValue=="string"&&o.timestampValue.length===a.timestampValue.length)return o.timestampValue===a.timestampValue;const u=es(o.timestampValue),h=es(a.timestampValue);return u.seconds===h.seconds&&u.nanos===h.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(o,a){return ts(o.bytesValue).isEqual(ts(a.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(o,a){return gt(o.geoPointValue.latitude)===gt(a.geoPointValue.latitude)&&gt(o.geoPointValue.longitude)===gt(a.geoPointValue.longitude)})(n,e);case 2:return(function(o,a){if("integerValue"in o&&"integerValue"in a)return gt(o.integerValue)===gt(a.integerValue);if("doubleValue"in o&&"doubleValue"in a){const u=gt(o.doubleValue),h=gt(a.doubleValue);return u===h?id(u)===id(h):isNaN(u)&&isNaN(h)}return!1})(n,e);case 9:return ha(n.arrayValue.values||[],e.arrayValue.values||[],Rr);case 10:case 11:return(function(o,a){const u=o.mapValue.fields||{},h=a.mapValue.fields||{};if(Q0(u)!==Q0(h))return!1;for(const m in u)if(u.hasOwnProperty(m)&&(h[m]===void 0||!Rr(u[m],h[m])))return!1;return!0})(n,e);default:return Se(52216,{left:n})}}function zl(n,e){return(n.values||[]).find((t=>Rr(t,e)))!==void 0}function fa(n,e){if(n===e)return 0;const t=ns(n),i=ns(e);if(t!==i)return Ne(t,i);switch(t){case 0:case 9007199254740991:return 0;case 1:return Ne(n.booleanValue,e.booleanValue);case 2:return(function(a,u){const h=gt(a.integerValue||a.doubleValue),m=gt(u.integerValue||u.doubleValue);return h<m?-1:h>m?1:h===m?0:isNaN(h)?isNaN(m)?0:-1:1})(n,e);case 3:return Y0(n.timestampValue,e.timestampValue);case 4:return Y0(Bl(n),Bl(e));case 5:return yp(n.stringValue,e.stringValue);case 6:return(function(a,u){const h=ts(a),m=ts(u);return h.compareTo(m)})(n.bytesValue,e.bytesValue);case 7:return(function(a,u){const h=a.split("/"),m=u.split("/");for(let g=0;g<h.length&&g<m.length;g++){const _=Ne(h[g],m[g]);if(_!==0)return _}return Ne(h.length,m.length)})(n.referenceValue,e.referenceValue);case 8:return(function(a,u){const h=Ne(gt(a.latitude),gt(u.latitude));return h!==0?h:Ne(gt(a.longitude),gt(u.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return X0(n.arrayValue,e.arrayValue);case 10:return(function(a,u){var T,D,V,F;const h=a.fields||{},m=u.fields||{},g=(T=h[od])==null?void 0:T.arrayValue,_=(D=m[od])==null?void 0:D.arrayValue,S=Ne(((V=g==null?void 0:g.values)==null?void 0:V.length)||0,((F=_==null?void 0:_.values)==null?void 0:F.length)||0);return S!==0?S:X0(g,_)})(n.mapValue,e.mapValue);case 11:return(function(a,u){if(a===Dc.mapValue&&u===Dc.mapValue)return 0;if(a===Dc.mapValue)return 1;if(u===Dc.mapValue)return-1;const h=a.fields||{},m=Object.keys(h),g=u.fields||{},_=Object.keys(g);m.sort(),_.sort();for(let S=0;S<m.length&&S<_.length;++S){const T=yp(m[S],_[S]);if(T!==0)return T;const D=fa(h[m[S]],g[_[S]]);if(D!==0)return D}return Ne(m.length,_.length)})(n.mapValue,e.mapValue);default:throw Se(23264,{he:t})}}function Y0(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Ne(n,e);const t=es(n),i=es(e),o=Ne(t.seconds,i.seconds);return o!==0?o:Ne(t.nanos,i.nanos)}function X0(n,e){const t=n.values||[],i=e.values||[];for(let o=0;o<t.length&&o<i.length;++o){const a=fa(t[o],i[o]);if(a)return a}return Ne(t.length,i.length)}function pa(n){return vp(n)}function vp(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const i=es(t);return`time(${i.seconds},${i.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return ts(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ye.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let i="[",o=!0;for(const a of t.values||[])o?o=!1:i+=",",i+=vp(a);return i+"]"})(n.arrayValue):"mapValue"in n?(function(t){const i=Object.keys(t.fields||{}).sort();let o="{",a=!0;for(const u of i)a?a=!1:o+=",",o+=`${u}:${vp(t.fields[u])}`;return o+"}"})(n.mapValue):Se(61005,{value:n})}function Wc(n){switch(ns(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=jd(n);return e?16+Wc(e):16;case 5:return 2*n.stringValue.length;case 6:return ts(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(i){return(i.values||[]).reduce(((o,a)=>o+Wc(a)),0)})(n.arrayValue);case 10:case 11:return(function(i){let o=0;return ss(i.fields,((a,u)=>{o+=a.length+Wc(u)})),o})(n.mapValue);default:throw Se(13486,{value:n})}}function Z0(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function _p(n){return!!n&&"integerValue"in n}function um(n){return!!n&&"arrayValue"in n}function ev(n){return!!n&&"nullValue"in n}function tv(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function $c(n){return!!n&&"mapValue"in n}function WA(n){var t,i;return((i=(((t=n==null?void 0:n.mapValue)==null?void 0:t.fields)||{})[R1])==null?void 0:i.stringValue)===C1}function Pl(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){const e={mapValue:{fields:{}}};return ss(n.mapValue.fields,((t,i)=>e.mapValue.fields[t]=Pl(i))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Pl(n.arrayValue.values[t]);return e}return{...n}}function $A(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===zA}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class on{constructor(e){this.value=e}static empty(){return new on({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let i=0;i<e.length-1;++i)if(t=(t.mapValue.fields||{})[e.get(i)],!$c(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Pl(t)}setAll(e){let t=Mt.emptyPath(),i={},o=[];e.forEach(((u,h)=>{if(!t.isImmediateParentOf(h)){const m=this.getFieldsMap(t);this.applyChanges(m,i,o),i={},o=[],t=h.popLast()}u?i[h.lastSegment()]=Pl(u):o.push(h.lastSegment())}));const a=this.getFieldsMap(t);this.applyChanges(a,i,o)}delete(e){const t=this.field(e.popLast());$c(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Rr(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let i=0;i<e.length;++i){let o=t.mapValue.fields[e.get(i)];$c(o)&&o.mapValue.fields||(o={mapValue:{fields:{}}},t.mapValue.fields[e.get(i)]=o),t=o}return t.mapValue.fields}applyChanges(e,t,i){ss(t,((o,a)=>e[o]=a));for(const o of i)delete e[o]}clone(){return new on(Pl(this.value))}}function P1(n){const e=[];return ss(n.fields,((t,i)=>{const o=new Mt([t]);if($c(i)){const a=P1(i.mapValue).fields;if(a.length===0)e.push(o);else for(const u of a)e.push(o.child(u))}else e.push(o)})),new wn(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $t{constructor(e,t,i,o,a,u,h){this.key=e,this.documentType=t,this.version=i,this.readTime=o,this.createTime=a,this.data=u,this.documentState=h}static newInvalidDocument(e){return new $t(e,0,Te.min(),Te.min(),Te.min(),on.empty(),0)}static newFoundDocument(e,t,i,o){return new $t(e,1,t,Te.min(),i,o,0)}static newNoDocument(e,t){return new $t(e,2,t,Te.min(),Te.min(),on.empty(),0)}static newUnknownDocument(e,t){return new $t(e,3,t,Te.min(),Te.min(),on.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Te.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=on.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=on.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Te.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof $t&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new $t(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ad{constructor(e,t){this.position=e,this.inclusive=t}}function nv(n,e,t){let i=0;for(let o=0;o<n.position.length;o++){const a=e[o],u=n.position[o];if(a.field.isKeyField()?i=ye.comparator(ye.fromName(u.referenceValue),t.key):i=fa(u,t.data.field(a.field)),a.dir==="desc"&&(i*=-1),i!==0)break}return i}function rv(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Rr(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wl{constructor(e,t="asc"){this.field=e,this.dir=t}}function HA(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class D1{}class Et extends D1{constructor(e,t,i){super(),this.field=e,this.op=t,this.value=i}static create(e,t,i){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,i):new KA(e,t,i):t==="array-contains"?new JA(e,i):t==="in"?new YA(e,i):t==="not-in"?new XA(e,i):t==="array-contains-any"?new ZA(e,i):new Et(e,t,i)}static createKeyFieldInFilter(e,t,i){return t==="in"?new GA(e,i):new QA(e,i)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(fa(t,this.value)):t!==null&&ns(this.value)===ns(t)&&this.matchesComparison(fa(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Se(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Xn extends D1{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new Xn(e,t)}matches(e){return F1(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function F1(n){return n.op==="and"}function N1(n){return qA(n)&&F1(n)}function qA(n){for(const e of n.filters)if(e instanceof Xn)return!1;return!0}function wp(n){if(n instanceof Et)return n.field.canonicalString()+n.op.toString()+pa(n.value);if(N1(n))return n.filters.map((e=>wp(e))).join(",");{const e=n.filters.map((t=>wp(t))).join(",");return`${n.op}(${e})`}}function M1(n,e){return n instanceof Et?(function(i,o){return o instanceof Et&&i.op===o.op&&i.field.isEqual(o.field)&&Rr(i.value,o.value)})(n,e):n instanceof Xn?(function(i,o){return o instanceof Xn&&i.op===o.op&&i.filters.length===o.filters.length?i.filters.reduce(((a,u,h)=>a&&M1(u,o.filters[h])),!0):!1})(n,e):void Se(19439)}function j1(n){return n instanceof Et?(function(t){return`${t.field.canonicalString()} ${t.op} ${pa(t.value)}`})(n):n instanceof Xn?(function(t){return t.op.toString()+" {"+t.getFilters().map(j1).join(" ,")+"}"})(n):"Filter"}class KA extends Et{constructor(e,t,i){super(e,t,i),this.key=ye.fromName(i.referenceValue)}matches(e){const t=ye.comparator(e.key,this.key);return this.matchesComparison(t)}}class GA extends Et{constructor(e,t){super(e,"in",t),this.keys=O1("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class QA extends Et{constructor(e,t){super(e,"not-in",t),this.keys=O1("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function O1(n,e){var t;return(((t=e.arrayValue)==null?void 0:t.values)||[]).map((i=>ye.fromName(i.referenceValue)))}class JA extends Et{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return um(t)&&zl(t.arrayValue,this.value)}}class YA extends Et{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&zl(this.value.arrayValue,t)}}class XA extends Et{constructor(e,t){super(e,"not-in",t)}matches(e){if(zl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!zl(this.value.arrayValue,t)}}class ZA extends Et{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!um(t)||!t.arrayValue.values)&&t.arrayValue.values.some((i=>zl(this.value.arrayValue,i)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eb{constructor(e,t=null,i=[],o=[],a=null,u=null,h=null){this.path=e,this.collectionGroup=t,this.orderBy=i,this.filters=o,this.limit=a,this.startAt=u,this.endAt=h,this.Te=null}}function iv(n,e=null,t=[],i=[],o=null,a=null,u=null){return new eb(n,e,t,i,o,a,u)}function cm(n){const e=ke(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((i=>wp(i))).join(","),t+="|ob:",t+=e.orderBy.map((i=>(function(a){return a.field.canonicalString()+a.dir})(i))).join(","),Md(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((i=>pa(i))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((i=>pa(i))).join(",")),e.Te=t}return e.Te}function dm(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!HA(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!M1(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!rv(n.startAt,e.startAt)&&rv(n.endAt,e.endAt)}function Ep(n){return ye.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xa{constructor(e,t=null,i=[],o=[],a=null,u="F",h=null,m=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=i,this.filters=o,this.limit=a,this.limitType=u,this.startAt=h,this.endAt=m,this.Ee=null,this.Ie=null,this.Re=null,this.startAt,this.endAt}}function tb(n,e,t,i,o,a,u,h){return new xa(n,e,t,i,o,a,u,h)}function Od(n){return new xa(n)}function sv(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function nb(n){return ye.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function L1(n){return n.collectionGroup!==null}function Dl(n){const e=ke(n);if(e.Ee===null){e.Ee=[];const t=new Set;for(const a of e.explicitOrderBy)e.Ee.push(a),t.add(a.field.canonicalString());const i=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(u){let h=new It(Mt.comparator);return u.filters.forEach((m=>{m.getFlattenedFilters().forEach((g=>{g.isInequality()&&(h=h.add(g.field))}))})),h})(e).forEach((a=>{t.has(a.canonicalString())||a.isKeyField()||e.Ee.push(new Wl(a,i))})),t.has(Mt.keyField().canonicalString())||e.Ee.push(new Wl(Mt.keyField(),i))}return e.Ee}function Tr(n){const e=ke(n);return e.Ie||(e.Ie=rb(e,Dl(n))),e.Ie}function rb(n,e){if(n.limitType==="F")return iv(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((o=>{const a=o.dir==="desc"?"asc":"desc";return new Wl(o.field,a)}));const t=n.endAt?new ad(n.endAt.position,n.endAt.inclusive):null,i=n.startAt?new ad(n.startAt.position,n.startAt.inclusive):null;return iv(n.path,n.collectionGroup,e,n.filters,n.limit,t,i)}}function Sp(n,e){const t=n.filters.concat([e]);return new xa(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function ib(n,e){const t=n.explicitOrderBy.concat([e]);return new xa(n.path,n.collectionGroup,t,n.filters.slice(),n.limit,n.limitType,n.startAt,n.endAt)}function xp(n,e,t){return new xa(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ld(n,e){return dm(Tr(n),Tr(e))&&n.limitType===e.limitType}function V1(n){return`${cm(Tr(n))}|lt:${n.limitType}`}function na(n){return`Query(target=${(function(t){let i=t.path.canonicalString();return t.collectionGroup!==null&&(i+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(i+=`, filters: [${t.filters.map((o=>j1(o))).join(", ")}]`),Md(t.limit)||(i+=", limit: "+t.limit),t.orderBy.length>0&&(i+=`, orderBy: [${t.orderBy.map((o=>(function(u){return`${u.field.canonicalString()} (${u.dir})`})(o))).join(", ")}]`),t.startAt&&(i+=", startAt: ",i+=t.startAt.inclusive?"b:":"a:",i+=t.startAt.position.map((o=>pa(o))).join(",")),t.endAt&&(i+=", endAt: ",i+=t.endAt.inclusive?"a:":"b:",i+=t.endAt.position.map((o=>pa(o))).join(",")),`Target(${i})`})(Tr(n))}; limitType=${n.limitType})`}function Vd(n,e){return e.isFoundDocument()&&(function(i,o){const a=o.key.path;return i.collectionGroup!==null?o.key.hasCollectionId(i.collectionGroup)&&i.path.isPrefixOf(a):ye.isDocumentKey(i.path)?i.path.isEqual(a):i.path.isImmediateParentOf(a)})(n,e)&&(function(i,o){for(const a of Dl(i))if(!a.field.isKeyField()&&o.data.field(a.field)===null)return!1;return!0})(n,e)&&(function(i,o){for(const a of i.filters)if(!a.matches(o))return!1;return!0})(n,e)&&(function(i,o){return!(i.startAt&&!(function(u,h,m){const g=nv(u,h,m);return u.inclusive?g<=0:g<0})(i.startAt,Dl(i),o)||i.endAt&&!(function(u,h,m){const g=nv(u,h,m);return u.inclusive?g>=0:g>0})(i.endAt,Dl(i),o))})(n,e)}function sb(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function B1(n){return(e,t)=>{let i=!1;for(const o of Dl(n)){const a=ob(o,e,t);if(a!==0)return a;i=i||o.field.isKeyField()}return 0}}function ob(n,e,t){const i=n.field.isKeyField()?ye.comparator(e.key,t.key):(function(a,u,h){const m=u.data.field(a),g=h.data.field(a);return m!==null&&g!==null?fa(m,g):Se(42886)})(n.field,e,t);switch(n.dir){case"asc":return i;case"desc":return-1*i;default:return Se(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class io{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),i=this.inner[t];if(i!==void 0){for(const[o,a]of i)if(this.equalsFn(o,e))return a}}has(e){return this.get(e)!==void 0}set(e,t){const i=this.mapKeyFn(e),o=this.inner[i];if(o===void 0)return this.inner[i]=[[e,t]],void this.innerSize++;for(let a=0;a<o.length;a++)if(this.equalsFn(o[a][0],e))return void(o[a]=[e,t]);o.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),i=this.inner[t];if(i===void 0)return!1;for(let o=0;o<i.length;o++)if(this.equalsFn(i[o][0],e))return i.length===1?delete this.inner[t]:i.splice(o,1),this.innerSize--,!0;return!1}forEach(e){ss(this.inner,((t,i)=>{for(const[o,a]of i)e(o,a)}))}isEmpty(){return x1(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ab=new ot(ye.comparator);function ai(){return ab}const U1=new ot(ye.comparator);function bl(...n){let e=U1;for(const t of n)e=e.insert(t.key,t);return e}function z1(n){let e=U1;return n.forEach(((t,i)=>e=e.insert(t,i.overlayedDocument))),e}function Os(){return Fl()}function W1(){return Fl()}function Fl(){return new io((n=>n.toString()),((n,e)=>n.isEqual(e)))}const lb=new ot(ye.comparator),ub=new It(ye.comparator);function Me(...n){let e=ub;for(const t of n)e=e.add(t);return e}const cb=new It(Ne);function db(){return cb}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hm(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:id(e)?"-0":e}}function $1(n){return{integerValue:""+n}}function hb(n,e){return jA(e)?$1(e):hm(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bd{constructor(){this._=void 0}}function fb(n,e,t){return n instanceof $l?(function(o,a){const u={fields:{[k1]:{stringValue:I1},[b1]:{timestampValue:{seconds:o.seconds,nanos:o.nanoseconds}}}};return a&&lm(a)&&(a=jd(a)),a&&(u.fields[A1]=a),{mapValue:u}})(t,e):n instanceof Hl?q1(n,e):n instanceof ql?K1(n,e):(function(o,a){const u=H1(o,a),h=ov(u)+ov(o.Ae);return _p(u)&&_p(o.Ae)?$1(h):hm(o.serializer,h)})(n,e)}function pb(n,e,t){return n instanceof Hl?q1(n,e):n instanceof ql?K1(n,e):t}function H1(n,e){return n instanceof ld?(function(i){return _p(i)||(function(a){return!!a&&"doubleValue"in a})(i)})(e)?e:{integerValue:0}:null}class $l extends Bd{}class Hl extends Bd{constructor(e){super(),this.elements=e}}function q1(n,e){const t=G1(e);for(const i of n.elements)t.some((o=>Rr(o,i)))||t.push(i);return{arrayValue:{values:t}}}class ql extends Bd{constructor(e){super(),this.elements=e}}function K1(n,e){let t=G1(e);for(const i of n.elements)t=t.filter((o=>!Rr(o,i)));return{arrayValue:{values:t}}}class ld extends Bd{constructor(e,t){super(),this.serializer=e,this.Ae=t}}function ov(n){return gt(n.integerValue||n.doubleValue)}function G1(n){return um(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mb{constructor(e,t){this.field=e,this.transform=t}}function gb(n,e){return n.field.isEqual(e.field)&&(function(i,o){return i instanceof Hl&&o instanceof Hl||i instanceof ql&&o instanceof ql?ha(i.elements,o.elements,Rr):i instanceof ld&&o instanceof ld?Rr(i.Ae,o.Ae):i instanceof $l&&o instanceof $l})(n.transform,e.transform)}class yb{constructor(e,t){this.version=e,this.transformResults=t}}class Gn{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Gn}static exists(e){return new Gn(void 0,e)}static updateTime(e){return new Gn(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Hc(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Ud{}function Q1(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Y1(n.key,Gn.none()):new ru(n.key,n.data,Gn.none());{const t=n.data,i=on.empty();let o=new It(Mt.comparator);for(let a of e.fields)if(!o.has(a)){let u=t.field(a);u===null&&a.length>1&&(a=a.popLast(),u=t.field(a)),u===null?i.delete(a):i.set(a,u),o=o.add(a)}return new os(n.key,i,new wn(o.toArray()),Gn.none())}}function vb(n,e,t){n instanceof ru?(function(o,a,u){const h=o.value.clone(),m=lv(o.fieldTransforms,a,u.transformResults);h.setAll(m),a.convertToFoundDocument(u.version,h).setHasCommittedMutations()})(n,e,t):n instanceof os?(function(o,a,u){if(!Hc(o.precondition,a))return void a.convertToUnknownDocument(u.version);const h=lv(o.fieldTransforms,a,u.transformResults),m=a.data;m.setAll(J1(o)),m.setAll(h),a.convertToFoundDocument(u.version,m).setHasCommittedMutations()})(n,e,t):(function(o,a,u){a.convertToNoDocument(u.version).setHasCommittedMutations()})(0,e,t)}function Nl(n,e,t,i){return n instanceof ru?(function(a,u,h,m){if(!Hc(a.precondition,u))return h;const g=a.value.clone(),_=uv(a.fieldTransforms,m,u);return g.setAll(_),u.convertToFoundDocument(u.version,g).setHasLocalMutations(),null})(n,e,t,i):n instanceof os?(function(a,u,h,m){if(!Hc(a.precondition,u))return h;const g=uv(a.fieldTransforms,m,u),_=u.data;return _.setAll(J1(a)),_.setAll(g),u.convertToFoundDocument(u.version,_).setHasLocalMutations(),h===null?null:h.unionWith(a.fieldMask.fields).unionWith(a.fieldTransforms.map((S=>S.field)))})(n,e,t,i):(function(a,u,h){return Hc(a.precondition,u)?(u.convertToNoDocument(u.version).setHasLocalMutations(),null):h})(n,e,t)}function _b(n,e){let t=null;for(const i of n.fieldTransforms){const o=e.data.field(i.field),a=H1(i.transform,o||null);a!=null&&(t===null&&(t=on.empty()),t.set(i.field,a))}return t||null}function av(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(i,o){return i===void 0&&o===void 0||!(!i||!o)&&ha(i,o,((a,u)=>gb(a,u)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class ru extends Ud{constructor(e,t,i,o=[]){super(),this.key=e,this.value=t,this.precondition=i,this.fieldTransforms=o,this.type=0}getFieldMask(){return null}}class os extends Ud{constructor(e,t,i,o,a=[]){super(),this.key=e,this.data=t,this.fieldMask=i,this.precondition=o,this.fieldTransforms=a,this.type=1}getFieldMask(){return this.fieldMask}}function J1(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const i=n.data.field(t);e.set(t,i)}})),e}function lv(n,e,t){const i=new Map;He(n.length===t.length,32656,{Ve:t.length,de:n.length});for(let o=0;o<t.length;o++){const a=n[o],u=a.transform,h=e.data.field(a.field);i.set(a.field,pb(u,h,t[o]))}return i}function uv(n,e,t){const i=new Map;for(const o of n){const a=o.transform,u=t.data.field(o.field);i.set(o.field,fb(a,u,e))}return i}class Y1 extends Ud{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class wb extends Ud{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eb{constructor(e,t,i,o){this.batchId=e,this.localWriteTime=t,this.baseMutations=i,this.mutations=o}applyToRemoteDocument(e,t){const i=t.mutationResults;for(let o=0;o<this.mutations.length;o++){const a=this.mutations[o];a.key.isEqual(e.key)&&vb(a,e,i[o])}}applyToLocalView(e,t){for(const i of this.baseMutations)i.key.isEqual(e.key)&&(t=Nl(i,e,t,this.localWriteTime));for(const i of this.mutations)i.key.isEqual(e.key)&&(t=Nl(i,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const i=W1();return this.mutations.forEach((o=>{const a=e.get(o.key),u=a.overlayedDocument;let h=this.applyToLocalView(u,a.mutatedFields);h=t.has(o.key)?null:h;const m=Q1(u,h);m!==null&&i.set(o.key,m),u.isValidDocument()||u.convertToNoDocument(Te.min())})),i}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),Me())}isEqual(e){return this.batchId===e.batchId&&ha(this.mutations,e.mutations,((t,i)=>av(t,i)))&&ha(this.baseMutations,e.baseMutations,((t,i)=>av(t,i)))}}class fm{constructor(e,t,i,o){this.batch=e,this.commitVersion=t,this.mutationResults=i,this.docVersions=o}static from(e,t,i){He(e.mutations.length===i.length,58842,{me:e.mutations.length,fe:i.length});let o=(function(){return lb})();const a=e.mutations;for(let u=0;u<a.length;u++)o=o.insert(a[u].key,i[u].version);return new fm(e,t,i,o)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sb{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xb{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wt,Oe;function Tb(n){switch(n){case Q.OK:return Se(64938);case Q.CANCELLED:case Q.UNKNOWN:case Q.DEADLINE_EXCEEDED:case Q.RESOURCE_EXHAUSTED:case Q.INTERNAL:case Q.UNAVAILABLE:case Q.UNAUTHENTICATED:return!1;case Q.INVALID_ARGUMENT:case Q.NOT_FOUND:case Q.ALREADY_EXISTS:case Q.PERMISSION_DENIED:case Q.FAILED_PRECONDITION:case Q.ABORTED:case Q.OUT_OF_RANGE:case Q.UNIMPLEMENTED:case Q.DATA_LOSS:return!0;default:return Se(15467,{code:n})}}function X1(n){if(n===void 0)return oi("GRPC error has no .code"),Q.UNKNOWN;switch(n){case wt.OK:return Q.OK;case wt.CANCELLED:return Q.CANCELLED;case wt.UNKNOWN:return Q.UNKNOWN;case wt.DEADLINE_EXCEEDED:return Q.DEADLINE_EXCEEDED;case wt.RESOURCE_EXHAUSTED:return Q.RESOURCE_EXHAUSTED;case wt.INTERNAL:return Q.INTERNAL;case wt.UNAVAILABLE:return Q.UNAVAILABLE;case wt.UNAUTHENTICATED:return Q.UNAUTHENTICATED;case wt.INVALID_ARGUMENT:return Q.INVALID_ARGUMENT;case wt.NOT_FOUND:return Q.NOT_FOUND;case wt.ALREADY_EXISTS:return Q.ALREADY_EXISTS;case wt.PERMISSION_DENIED:return Q.PERMISSION_DENIED;case wt.FAILED_PRECONDITION:return Q.FAILED_PRECONDITION;case wt.ABORTED:return Q.ABORTED;case wt.OUT_OF_RANGE:return Q.OUT_OF_RANGE;case wt.UNIMPLEMENTED:return Q.UNIMPLEMENTED;case wt.DATA_LOSS:return Q.DATA_LOSS;default:return Se(39323,{code:n})}}(Oe=wt||(wt={}))[Oe.OK=0]="OK",Oe[Oe.CANCELLED=1]="CANCELLED",Oe[Oe.UNKNOWN=2]="UNKNOWN",Oe[Oe.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Oe[Oe.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Oe[Oe.NOT_FOUND=5]="NOT_FOUND",Oe[Oe.ALREADY_EXISTS=6]="ALREADY_EXISTS",Oe[Oe.PERMISSION_DENIED=7]="PERMISSION_DENIED",Oe[Oe.UNAUTHENTICATED=16]="UNAUTHENTICATED",Oe[Oe.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Oe[Oe.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Oe[Oe.ABORTED=10]="ABORTED",Oe[Oe.OUT_OF_RANGE=11]="OUT_OF_RANGE",Oe[Oe.UNIMPLEMENTED=12]="UNIMPLEMENTED",Oe[Oe.INTERNAL=13]="INTERNAL",Oe[Oe.UNAVAILABLE=14]="UNAVAILABLE",Oe[Oe.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ib(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kb=new Ji([4294967295,4294967295],0);function cv(n){const e=Ib().encode(n),t=new h1;return t.update(e),new Uint8Array(t.digest())}function dv(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),i=e.getUint32(4,!0),o=e.getUint32(8,!0),a=e.getUint32(12,!0);return[new Ji([t,i],0),new Ji([o,a],0)]}class pm{constructor(e,t,i){if(this.bitmap=e,this.padding=t,this.hashCount=i,t<0||t>=8)throw new Rl(`Invalid padding: ${t}`);if(i<0)throw new Rl(`Invalid hash count: ${i}`);if(e.length>0&&this.hashCount===0)throw new Rl(`Invalid hash count: ${i}`);if(e.length===0&&t!==0)throw new Rl(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=Ji.fromNumber(this.ge)}ye(e,t,i){let o=e.add(t.multiply(Ji.fromNumber(i)));return o.compare(kb)===1&&(o=new Ji([o.getBits(0),o.getBits(1)],0)),o.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const t=cv(e),[i,o]=dv(t);for(let a=0;a<this.hashCount;a++){const u=this.ye(i,o,a);if(!this.we(u))return!1}return!0}static create(e,t,i){const o=e%8==0?0:8-e%8,a=new Uint8Array(Math.ceil(e/8)),u=new pm(a,o,t);return i.forEach((h=>u.insert(h))),u}insert(e){if(this.ge===0)return;const t=cv(e),[i,o]=dv(t);for(let a=0;a<this.hashCount;a++){const u=this.ye(i,o,a);this.Se(u)}}Se(e){const t=Math.floor(e/8),i=e%8;this.bitmap[t]|=1<<i}}class Rl extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zd{constructor(e,t,i,o,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=i,this.documentUpdates=o,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,i){const o=new Map;return o.set(e,iu.createSynthesizedTargetChangeForCurrentChange(e,t,i)),new zd(Te.min(),o,new ot(Ne),ai(),Me())}}class iu{constructor(e,t,i,o,a){this.resumeToken=e,this.current=t,this.addedDocuments=i,this.modifiedDocuments=o,this.removedDocuments=a}static createSynthesizedTargetChangeForCurrentChange(e,t,i){return new iu(i,t,Me(),Me(),Me())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qc{constructor(e,t,i,o){this.be=e,this.removedTargetIds=t,this.key=i,this.De=o}}class Z1{constructor(e,t){this.targetId=e,this.Ce=t}}class ew{constructor(e,t,i=jt.EMPTY_BYTE_STRING,o=null){this.state=e,this.targetIds=t,this.resumeToken=i,this.cause=o}}class hv{constructor(){this.ve=0,this.Fe=fv(),this.Me=jt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Me(),t=Me(),i=Me();return this.Fe.forEach(((o,a)=>{switch(a){case 0:e=e.add(o);break;case 2:t=t.add(o);break;case 1:i=i.add(o);break;default:Se(38017,{changeType:a})}})),new iu(this.Me,this.xe,e,t,i)}qe(){this.Oe=!1,this.Fe=fv()}Ke(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}Ue(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}$e(){this.ve+=1}We(){this.ve-=1,He(this.ve>=0,3241,{ve:this.ve})}Qe(){this.Oe=!0,this.xe=!0}}class Ab{constructor(e){this.Ge=e,this.ze=new Map,this.je=ai(),this.Je=Fc(),this.He=Fc(),this.Ze=new ot(Ne)}Xe(e){for(const t of e.be)e.De&&e.De.isFoundDocument()?this.Ye(t,e.De):this.et(t,e.key,e.De);for(const t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{const i=this.nt(t);switch(e.state){case 0:this.rt(t)&&i.Le(e.resumeToken);break;case 1:i.We(),i.Ne||i.qe(),i.Le(e.resumeToken);break;case 2:i.We(),i.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(i.Qe(),i.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),i.Le(e.resumeToken));break;default:Se(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((i,o)=>{this.rt(o)&&t(o)}))}st(e){const t=e.targetId,i=e.Ce.count,o=this.ot(t);if(o){const a=o.target;if(Ep(a))if(i===0){const u=new ye(a.path);this.et(t,u,$t.newNoDocument(u,Te.min()))}else He(i===1,20013,{expectedCount:i});else{const u=this._t(t);if(u!==i){const h=this.ut(e),m=h?this.ct(h,e,u):1;if(m!==0){this.it(t);const g=m===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ze=this.Ze.insert(t,g)}}}}}ut(e){const t=e.Ce.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:i="",padding:o=0},hashCount:a=0}=t;let u,h;try{u=ts(i).toUint8Array()}catch(m){if(m instanceof T1)return Ws("Decoding the base64 bloom filter in existence filter failed ("+m.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw m}try{h=new pm(u,o,a)}catch(m){return Ws(m instanceof Rl?"BloomFilter error: ":"Applying bloom filter failed: ",m),null}return h.ge===0?null:h}ct(e,t,i){return t.Ce.count===i-this.Pt(e,t.targetId)?0:2}Pt(e,t){const i=this.Ge.getRemoteKeysForTarget(t);let o=0;return i.forEach((a=>{const u=this.Ge.ht(),h=`projects/${u.projectId}/databases/${u.database}/documents/${a.path.canonicalString()}`;e.mightContain(h)||(this.et(t,a,null),o++)})),o}Tt(e){const t=new Map;this.ze.forEach(((a,u)=>{const h=this.ot(u);if(h){if(a.current&&Ep(h.target)){const m=new ye(h.target.path);this.Et(m).has(u)||this.It(u,m)||this.et(u,m,$t.newNoDocument(m,e))}a.Be&&(t.set(u,a.ke()),a.qe())}}));let i=Me();this.He.forEach(((a,u)=>{let h=!0;u.forEachWhile((m=>{const g=this.ot(m);return!g||g.purpose==="TargetPurposeLimboResolution"||(h=!1,!1)})),h&&(i=i.add(a))})),this.je.forEach(((a,u)=>u.setReadTime(e)));const o=new zd(e,t,this.Ze,this.je,i);return this.je=ai(),this.Je=Fc(),this.He=Fc(),this.Ze=new ot(Ne),o}Ye(e,t){if(!this.rt(e))return;const i=this.It(e,t.key)?2:0;this.nt(e).Ke(t.key,i),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.Et(t.key).add(e)),this.He=this.He.insert(t.key,this.Rt(t.key).add(e))}et(e,t,i){if(!this.rt(e))return;const o=this.nt(e);this.It(e,t)?o.Ke(t,1):o.Ue(t),this.He=this.He.insert(t,this.Rt(t).delete(e)),this.He=this.He.insert(t,this.Rt(t).add(e)),i&&(this.je=this.je.insert(t,i))}removeTarget(e){this.ze.delete(e)}_t(e){const t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.nt(e).$e()}nt(e){let t=this.ze.get(e);return t||(t=new hv,this.ze.set(e,t)),t}Rt(e){let t=this.He.get(e);return t||(t=new It(Ne),this.He=this.He.insert(e,t)),t}Et(e){let t=this.Je.get(e);return t||(t=new It(Ne),this.Je=this.Je.insert(e,t)),t}rt(e){const t=this.ot(e)!==null;return t||ce("WatchChangeAggregator","Detected inactive target",e),t}ot(e){const t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new hv),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}It(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}}function Fc(){return new ot(ye.comparator)}function fv(){return new ot(ye.comparator)}const bb={asc:"ASCENDING",desc:"DESCENDING"},Rb={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Cb={and:"AND",or:"OR"};class Pb{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Tp(n,e){return n.useProto3Json||Md(e)?e:{value:e}}function ud(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function tw(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Db(n,e){return ud(n,e.toTimestamp())}function Ir(n){return He(!!n,49232),Te.fromTimestamp((function(t){const i=es(t);return new tt(i.seconds,i.nanos)})(n))}function mm(n,e){return Ip(n,e).canonicalString()}function Ip(n,e){const t=(function(o){return new Je(["projects",o.projectId,"databases",o.database])})(n).child("documents");return e===void 0?t:t.child(e)}function nw(n){const e=Je.fromString(n);return He(aw(e),10190,{key:e.toString()}),e}function kp(n,e){return mm(n.databaseId,e.path)}function $f(n,e){const t=nw(e);if(t.get(1)!==n.databaseId.projectId)throw new ae(Q.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new ae(Q.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ye(iw(t))}function rw(n,e){return mm(n.databaseId,e)}function Fb(n){const e=nw(n);return e.length===4?Je.emptyPath():iw(e)}function Ap(n){return new Je(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function iw(n){return He(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function pv(n,e,t){return{name:kp(n,e),fields:t.value.mapValue.fields}}function Nb(n,e){let t;if("targetChange"in e){e.targetChange;const i=(function(g){return g==="NO_CHANGE"?0:g==="ADD"?1:g==="REMOVE"?2:g==="CURRENT"?3:g==="RESET"?4:Se(39313,{state:g})})(e.targetChange.targetChangeType||"NO_CHANGE"),o=e.targetChange.targetIds||[],a=(function(g,_){return g.useProto3Json?(He(_===void 0||typeof _=="string",58123),jt.fromBase64String(_||"")):(He(_===void 0||_ instanceof Buffer||_ instanceof Uint8Array,16193),jt.fromUint8Array(_||new Uint8Array))})(n,e.targetChange.resumeToken),u=e.targetChange.cause,h=u&&(function(g){const _=g.code===void 0?Q.UNKNOWN:X1(g.code);return new ae(_,g.message||"")})(u);t=new ew(i,o,a,h||null)}else if("documentChange"in e){e.documentChange;const i=e.documentChange;i.document,i.document.name,i.document.updateTime;const o=$f(n,i.document.name),a=Ir(i.document.updateTime),u=i.document.createTime?Ir(i.document.createTime):Te.min(),h=new on({mapValue:{fields:i.document.fields}}),m=$t.newFoundDocument(o,a,u,h),g=i.targetIds||[],_=i.removedTargetIds||[];t=new qc(g,_,m.key,m)}else if("documentDelete"in e){e.documentDelete;const i=e.documentDelete;i.document;const o=$f(n,i.document),a=i.readTime?Ir(i.readTime):Te.min(),u=$t.newNoDocument(o,a),h=i.removedTargetIds||[];t=new qc([],h,u.key,u)}else if("documentRemove"in e){e.documentRemove;const i=e.documentRemove;i.document;const o=$f(n,i.document),a=i.removedTargetIds||[];t=new qc([],a,o,null)}else{if(!("filter"in e))return Se(11601,{Vt:e});{e.filter;const i=e.filter;i.targetId;const{count:o=0,unchangedNames:a}=i,u=new xb(o,a),h=i.targetId;t=new Z1(h,u)}}return t}function Mb(n,e){let t;if(e instanceof ru)t={update:pv(n,e.key,e.value)};else if(e instanceof Y1)t={delete:kp(n,e.key)};else if(e instanceof os)t={update:pv(n,e.key,e.data),updateMask:$b(e.fieldMask)};else{if(!(e instanceof wb))return Se(16599,{dt:e.type});t={verify:kp(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((i=>(function(a,u){const h=u.transform;if(h instanceof $l)return{fieldPath:u.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(h instanceof Hl)return{fieldPath:u.field.canonicalString(),appendMissingElements:{values:h.elements}};if(h instanceof ql)return{fieldPath:u.field.canonicalString(),removeAllFromArray:{values:h.elements}};if(h instanceof ld)return{fieldPath:u.field.canonicalString(),increment:h.Ae};throw Se(20930,{transform:u.transform})})(0,i)))),e.precondition.isNone||(t.currentDocument=(function(o,a){return a.updateTime!==void 0?{updateTime:Db(o,a.updateTime)}:a.exists!==void 0?{exists:a.exists}:Se(27497)})(n,e.precondition)),t}function jb(n,e){return n&&n.length>0?(He(e!==void 0,14353),n.map((t=>(function(o,a){let u=o.updateTime?Ir(o.updateTime):Ir(a);return u.isEqual(Te.min())&&(u=Ir(a)),new yb(u,o.transformResults||[])})(t,e)))):[]}function Ob(n,e){return{documents:[rw(n,e.path)]}}function Lb(n,e){const t={structuredQuery:{}},i=e.path;let o;e.collectionGroup!==null?(o=i,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(o=i.popLast(),t.structuredQuery.from=[{collectionId:i.lastSegment()}]),t.parent=rw(n,o);const a=(function(g){if(g.length!==0)return ow(Xn.create(g,"and"))})(e.filters);a&&(t.structuredQuery.where=a);const u=(function(g){if(g.length!==0)return g.map((_=>(function(T){return{field:ra(T.field),direction:Ub(T.dir)}})(_)))})(e.orderBy);u&&(t.structuredQuery.orderBy=u);const h=Tp(n,e.limit);return h!==null&&(t.structuredQuery.limit=h),e.startAt&&(t.structuredQuery.startAt=(function(g){return{before:g.inclusive,values:g.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(g){return{before:!g.inclusive,values:g.position}})(e.endAt)),{ft:t,parent:o}}function Vb(n){let e=Fb(n.parent);const t=n.structuredQuery,i=t.from?t.from.length:0;let o=null;if(i>0){He(i===1,65062);const _=t.from[0];_.allDescendants?o=_.collectionId:e=e.child(_.collectionId)}let a=[];t.where&&(a=(function(S){const T=sw(S);return T instanceof Xn&&N1(T)?T.getFilters():[T]})(t.where));let u=[];t.orderBy&&(u=(function(S){return S.map((T=>(function(V){return new Wl(ia(V.field),(function(j){switch(j){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(V.direction))})(T)))})(t.orderBy));let h=null;t.limit&&(h=(function(S){let T;return T=typeof S=="object"?S.value:S,Md(T)?null:T})(t.limit));let m=null;t.startAt&&(m=(function(S){const T=!!S.before,D=S.values||[];return new ad(D,T)})(t.startAt));let g=null;return t.endAt&&(g=(function(S){const T=!S.before,D=S.values||[];return new ad(D,T)})(t.endAt)),tb(e,o,u,a,h,"F",m,g)}function Bb(n,e){const t=(function(o){switch(o){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Se(28987,{purpose:o})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function sw(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const i=ia(t.unaryFilter.field);return Et.create(i,"==",{doubleValue:NaN});case"IS_NULL":const o=ia(t.unaryFilter.field);return Et.create(o,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const a=ia(t.unaryFilter.field);return Et.create(a,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const u=ia(t.unaryFilter.field);return Et.create(u,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Se(61313);default:return Se(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Et.create(ia(t.fieldFilter.field),(function(o){switch(o){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Se(58110);default:return Se(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Xn.create(t.compositeFilter.filters.map((i=>sw(i))),(function(o){switch(o){case"AND":return"and";case"OR":return"or";default:return Se(1026)}})(t.compositeFilter.op))})(n):Se(30097,{filter:n})}function Ub(n){return bb[n]}function zb(n){return Rb[n]}function Wb(n){return Cb[n]}function ra(n){return{fieldPath:n.canonicalString()}}function ia(n){return Mt.fromServerFormat(n.fieldPath)}function ow(n){return n instanceof Et?(function(t){if(t.op==="=="){if(tv(t.value))return{unaryFilter:{field:ra(t.field),op:"IS_NAN"}};if(ev(t.value))return{unaryFilter:{field:ra(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(tv(t.value))return{unaryFilter:{field:ra(t.field),op:"IS_NOT_NAN"}};if(ev(t.value))return{unaryFilter:{field:ra(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ra(t.field),op:zb(t.op),value:t.value}}})(n):n instanceof Xn?(function(t){const i=t.getFilters().map((o=>ow(o)));return i.length===1?i[0]:{compositeFilter:{op:Wb(t.op),filters:i}}})(n):Se(54877,{filter:n})}function $b(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function aw(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function lw(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gi{constructor(e,t,i,o,a=Te.min(),u=Te.min(),h=jt.EMPTY_BYTE_STRING,m=null){this.target=e,this.targetId=t,this.purpose=i,this.sequenceNumber=o,this.snapshotVersion=a,this.lastLimboFreeSnapshotVersion=u,this.resumeToken=h,this.expectedCount=m}withSequenceNumber(e){return new Gi(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Gi(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Gi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Gi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hb{constructor(e){this.yt=e}}function qb(n){const e=Vb({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?xp(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kb{constructor(){this.bn=new Gb}addToCollectionParentIndex(e,t){return this.bn.add(t),J.resolve()}getCollectionParents(e,t){return J.resolve(this.bn.getEntries(t))}addFieldIndex(e,t){return J.resolve()}deleteFieldIndex(e,t){return J.resolve()}deleteAllFieldIndexes(e){return J.resolve()}createTargetIndexes(e,t){return J.resolve()}getDocumentsMatchingTarget(e,t){return J.resolve(null)}getIndexType(e,t){return J.resolve(0)}getFieldIndexes(e,t){return J.resolve([])}getNextCollectionGroupToUpdate(e){return J.resolve(null)}getMinOffset(e,t){return J.resolve(Zi.min())}getMinOffsetFromCollectionGroup(e,t){return J.resolve(Zi.min())}updateCollectionGroup(e,t,i){return J.resolve()}updateIndexEntries(e,t){return J.resolve()}}class Gb{constructor(){this.index={}}add(e){const t=e.lastSegment(),i=e.popLast(),o=this.index[t]||new It(Je.comparator),a=!o.has(i);return this.index[t]=o.add(i),a}has(e){const t=e.lastSegment(),i=e.popLast(),o=this.index[t];return o&&o.has(i)}getEntries(e){return(this.index[e]||new It(Je.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mv={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},uw=41943040;class sn{static withCacheSize(e){return new sn(e,sn.DEFAULT_COLLECTION_PERCENTILE,sn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,i){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */sn.DEFAULT_COLLECTION_PERCENTILE=10,sn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,sn.DEFAULT=new sn(uw,sn.DEFAULT_COLLECTION_PERCENTILE,sn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),sn.DISABLED=new sn(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ma{constructor(e){this.sr=e}next(){return this.sr+=2,this.sr}static _r(){return new ma(0)}static ar(){return new ma(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gv="LruGarbageCollector",Qb=1048576;function yv([n,e],[t,i]){const o=Ne(n,t);return o===0?Ne(e,i):o}class Jb{constructor(e){this.Pr=e,this.buffer=new It(yv),this.Tr=0}Er(){return++this.Tr}Ir(e){const t=[e,this.Er()];if(this.buffer.size<this.Pr)this.buffer=this.buffer.add(t);else{const i=this.buffer.last();yv(t,i)<0&&(this.buffer=this.buffer.delete(i).add(t))}}get maxValue(){return this.buffer.last()[0]}}class Yb{constructor(e,t,i){this.garbageCollector=e,this.asyncQueue=t,this.localStore=i,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ar(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Ar(e){ce(gv,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Sa(t)?ce(gv,"Ignoring IndexedDB error during garbage collection: ",t):await Ea(t)}await this.Ar(3e5)}))}}class Xb{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.dr(e).next((i=>Math.floor(t/100*i)))}nthSequenceNumber(e,t){if(t===0)return J.resolve(Nd.ce);const i=new Jb(t);return this.Vr.forEachTarget(e,(o=>i.Ir(o.sequenceNumber))).next((()=>this.Vr.mr(e,(o=>i.Ir(o))))).next((()=>i.maxValue))}removeTargets(e,t,i){return this.Vr.removeTargets(e,t,i)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(ce("LruGarbageCollector","Garbage collection skipped; disabled"),J.resolve(mv)):this.getCacheSize(e).next((i=>i<this.params.cacheSizeCollectionThreshold?(ce("LruGarbageCollector",`Garbage collection skipped; Cache size ${i} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),mv):this.gr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}gr(e,t){let i,o,a,u,h,m,g;const _=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((S=>(S>this.params.maximumSequenceNumbersToCollect?(ce("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${S}`),o=this.params.maximumSequenceNumbersToCollect):o=S,u=Date.now(),this.nthSequenceNumber(e,o)))).next((S=>(i=S,h=Date.now(),this.removeTargets(e,i,t)))).next((S=>(a=S,m=Date.now(),this.removeOrphanedDocuments(e,i)))).next((S=>(g=Date.now(),ta()<=Fe.DEBUG&&ce("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${u-_}ms
	Determined least recently used ${o} in `+(h-u)+`ms
	Removed ${a} targets in `+(m-h)+`ms
	Removed ${S} documents in `+(g-m)+`ms
Total Duration: ${g-_}ms`),J.resolve({didRun:!0,sequenceNumbersCollected:o,targetsRemoved:a,documentsRemoved:S}))))}}function Zb(n,e){return new Xb(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class e2{constructor(){this.changes=new io((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,$t.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const i=this.changes.get(t);return i!==void 0?J.resolve(i):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t2{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n2{constructor(e,t,i,o){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=i,this.indexManager=o}getDocument(e,t){let i=null;return this.documentOverlayCache.getOverlay(e,t).next((o=>(i=o,this.remoteDocumentCache.getEntry(e,t)))).next((o=>(i!==null&&Nl(i.mutation,o,wn.empty(),tt.now()),o)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((i=>this.getLocalViewOfDocuments(e,i,Me()).next((()=>i))))}getLocalViewOfDocuments(e,t,i=Me()){const o=Os();return this.populateOverlays(e,o,t).next((()=>this.computeViews(e,t,o,i).next((a=>{let u=bl();return a.forEach(((h,m)=>{u=u.insert(h,m.overlayedDocument)})),u}))))}getOverlayedDocuments(e,t){const i=Os();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,Me())))}populateOverlays(e,t,i){const o=[];return i.forEach((a=>{t.has(a)||o.push(a)})),this.documentOverlayCache.getOverlays(e,o).next((a=>{a.forEach(((u,h)=>{t.set(u,h)}))}))}computeViews(e,t,i,o){let a=ai();const u=Fl(),h=(function(){return Fl()})();return t.forEach(((m,g)=>{const _=i.get(g.key);o.has(g.key)&&(_===void 0||_.mutation instanceof os)?a=a.insert(g.key,g):_!==void 0?(u.set(g.key,_.mutation.getFieldMask()),Nl(_.mutation,g,_.mutation.getFieldMask(),tt.now())):u.set(g.key,wn.empty())})),this.recalculateAndSaveOverlays(e,a).next((m=>(m.forEach(((g,_)=>u.set(g,_))),t.forEach(((g,_)=>h.set(g,new t2(_,u.get(g)??null)))),h)))}recalculateAndSaveOverlays(e,t){const i=Fl();let o=new ot(((u,h)=>u-h)),a=Me();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((u=>{for(const h of u)h.keys().forEach((m=>{const g=t.get(m);if(g===null)return;let _=i.get(m)||wn.empty();_=h.applyToLocalView(g,_),i.set(m,_);const S=(o.get(h.batchId)||Me()).add(m);o=o.insert(h.batchId,S)}))})).next((()=>{const u=[],h=o.getReverseIterator();for(;h.hasNext();){const m=h.getNext(),g=m.key,_=m.value,S=W1();_.forEach((T=>{if(!a.has(T)){const D=Q1(t.get(T),i.get(T));D!==null&&S.set(T,D),a=a.add(T)}})),u.push(this.documentOverlayCache.saveOverlays(e,g,S))}return J.waitFor(u)})).next((()=>i))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((i=>this.recalculateAndSaveOverlays(e,i)))}getDocumentsMatchingQuery(e,t,i,o){return nb(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):L1(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,i,o):this.getDocumentsMatchingCollectionQuery(e,t,i,o)}getNextDocuments(e,t,i,o){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,i,o).next((a=>{const u=o-a.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,i.largestBatchId,o-a.size):J.resolve(Os());let h=Vl,m=a;return u.next((g=>J.forEach(g,((_,S)=>(h<S.largestBatchId&&(h=S.largestBatchId),a.get(_)?J.resolve():this.remoteDocumentCache.getEntry(e,_).next((T=>{m=m.insert(_,T)}))))).next((()=>this.populateOverlays(e,g,a))).next((()=>this.computeViews(e,m,g,Me()))).next((_=>({batchId:h,changes:z1(_)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ye(t)).next((i=>{let o=bl();return i.isFoundDocument()&&(o=o.insert(i.key,i)),o}))}getDocumentsMatchingCollectionGroupQuery(e,t,i,o){const a=t.collectionGroup;let u=bl();return this.indexManager.getCollectionParents(e,a).next((h=>J.forEach(h,(m=>{const g=(function(S,T){return new xa(T,null,S.explicitOrderBy.slice(),S.filters.slice(),S.limit,S.limitType,S.startAt,S.endAt)})(t,m.child(a));return this.getDocumentsMatchingCollectionQuery(e,g,i,o).next((_=>{_.forEach(((S,T)=>{u=u.insert(S,T)}))}))})).next((()=>u))))}getDocumentsMatchingCollectionQuery(e,t,i,o){let a;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,i.largestBatchId).next((u=>(a=u,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,i,a,o)))).next((u=>{a.forEach(((m,g)=>{const _=g.getKey();u.get(_)===null&&(u=u.insert(_,$t.newInvalidDocument(_)))}));let h=bl();return u.forEach(((m,g)=>{const _=a.get(m);_!==void 0&&Nl(_.mutation,g,wn.empty(),tt.now()),Vd(t,g)&&(h=h.insert(m,g))})),h}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r2{constructor(e){this.serializer=e,this.Nr=new Map,this.Br=new Map}getBundleMetadata(e,t){return J.resolve(this.Nr.get(t))}saveBundleMetadata(e,t){return this.Nr.set(t.id,(function(o){return{id:o.id,version:o.version,createTime:Ir(o.createTime)}})(t)),J.resolve()}getNamedQuery(e,t){return J.resolve(this.Br.get(t))}saveNamedQuery(e,t){return this.Br.set(t.name,(function(o){return{name:o.name,query:qb(o.bundledQuery),readTime:Ir(o.readTime)}})(t)),J.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i2{constructor(){this.overlays=new ot(ye.comparator),this.Lr=new Map}getOverlay(e,t){return J.resolve(this.overlays.get(t))}getOverlays(e,t){const i=Os();return J.forEach(t,(o=>this.getOverlay(e,o).next((a=>{a!==null&&i.set(o,a)})))).next((()=>i))}saveOverlays(e,t,i){return i.forEach(((o,a)=>{this.St(e,t,a)})),J.resolve()}removeOverlaysForBatchId(e,t,i){const o=this.Lr.get(i);return o!==void 0&&(o.forEach((a=>this.overlays=this.overlays.remove(a))),this.Lr.delete(i)),J.resolve()}getOverlaysForCollection(e,t,i){const o=Os(),a=t.length+1,u=new ye(t.child("")),h=this.overlays.getIteratorFrom(u);for(;h.hasNext();){const m=h.getNext().value,g=m.getKey();if(!t.isPrefixOf(g.path))break;g.path.length===a&&m.largestBatchId>i&&o.set(m.getKey(),m)}return J.resolve(o)}getOverlaysForCollectionGroup(e,t,i,o){let a=new ot(((g,_)=>g-_));const u=this.overlays.getIterator();for(;u.hasNext();){const g=u.getNext().value;if(g.getKey().getCollectionGroup()===t&&g.largestBatchId>i){let _=a.get(g.largestBatchId);_===null&&(_=Os(),a=a.insert(g.largestBatchId,_)),_.set(g.getKey(),g)}}const h=Os(),m=a.getIterator();for(;m.hasNext()&&(m.getNext().value.forEach(((g,_)=>h.set(g,_))),!(h.size()>=o)););return J.resolve(h)}St(e,t,i){const o=this.overlays.get(i.key);if(o!==null){const u=this.Lr.get(o.largestBatchId).delete(i.key);this.Lr.set(o.largestBatchId,u)}this.overlays=this.overlays.insert(i.key,new Sb(t,i));let a=this.Lr.get(t);a===void 0&&(a=Me(),this.Lr.set(t,a)),this.Lr.set(t,a.add(i.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s2{constructor(){this.sessionToken=jt.EMPTY_BYTE_STRING}getSessionToken(e){return J.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,J.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gm{constructor(){this.kr=new It(Rt.qr),this.Kr=new It(Rt.Ur)}isEmpty(){return this.kr.isEmpty()}addReference(e,t){const i=new Rt(e,t);this.kr=this.kr.add(i),this.Kr=this.Kr.add(i)}$r(e,t){e.forEach((i=>this.addReference(i,t)))}removeReference(e,t){this.Wr(new Rt(e,t))}Qr(e,t){e.forEach((i=>this.removeReference(i,t)))}Gr(e){const t=new ye(new Je([])),i=new Rt(t,e),o=new Rt(t,e+1),a=[];return this.Kr.forEachInRange([i,o],(u=>{this.Wr(u),a.push(u.key)})),a}zr(){this.kr.forEach((e=>this.Wr(e)))}Wr(e){this.kr=this.kr.delete(e),this.Kr=this.Kr.delete(e)}jr(e){const t=new ye(new Je([])),i=new Rt(t,e),o=new Rt(t,e+1);let a=Me();return this.Kr.forEachInRange([i,o],(u=>{a=a.add(u.key)})),a}containsKey(e){const t=new Rt(e,0),i=this.kr.firstAfterOrEqual(t);return i!==null&&e.isEqual(i.key)}}class Rt{constructor(e,t){this.key=e,this.Jr=t}static qr(e,t){return ye.comparator(e.key,t.key)||Ne(e.Jr,t.Jr)}static Ur(e,t){return Ne(e.Jr,t.Jr)||ye.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class o2{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Yn=1,this.Hr=new It(Rt.qr)}checkEmpty(e){return J.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,i,o){const a=this.Yn;this.Yn++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const u=new Eb(a,t,i,o);this.mutationQueue.push(u);for(const h of o)this.Hr=this.Hr.add(new Rt(h.key,a)),this.indexManager.addToCollectionParentIndex(e,h.key.path.popLast());return J.resolve(u)}lookupMutationBatch(e,t){return J.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const i=t+1,o=this.Xr(i),a=o<0?0:o;return J.resolve(this.mutationQueue.length>a?this.mutationQueue[a]:null)}getHighestUnacknowledgedBatchId(){return J.resolve(this.mutationQueue.length===0?am:this.Yn-1)}getAllMutationBatches(e){return J.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const i=new Rt(t,0),o=new Rt(t,Number.POSITIVE_INFINITY),a=[];return this.Hr.forEachInRange([i,o],(u=>{const h=this.Zr(u.Jr);a.push(h)})),J.resolve(a)}getAllMutationBatchesAffectingDocumentKeys(e,t){let i=new It(Ne);return t.forEach((o=>{const a=new Rt(o,0),u=new Rt(o,Number.POSITIVE_INFINITY);this.Hr.forEachInRange([a,u],(h=>{i=i.add(h.Jr)}))})),J.resolve(this.Yr(i))}getAllMutationBatchesAffectingQuery(e,t){const i=t.path,o=i.length+1;let a=i;ye.isDocumentKey(a)||(a=a.child(""));const u=new Rt(new ye(a),0);let h=new It(Ne);return this.Hr.forEachWhile((m=>{const g=m.key.path;return!!i.isPrefixOf(g)&&(g.length===o&&(h=h.add(m.Jr)),!0)}),u),J.resolve(this.Yr(h))}Yr(e){const t=[];return e.forEach((i=>{const o=this.Zr(i);o!==null&&t.push(o)})),t}removeMutationBatch(e,t){He(this.ei(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let i=this.Hr;return J.forEach(t.mutations,(o=>{const a=new Rt(o.key,t.batchId);return i=i.delete(a),this.referenceDelegate.markPotentiallyOrphaned(e,o.key)})).next((()=>{this.Hr=i}))}nr(e){}containsKey(e,t){const i=new Rt(t,0),o=this.Hr.firstAfterOrEqual(i);return J.resolve(t.isEqual(o&&o.key))}performConsistencyCheck(e){return this.mutationQueue.length,J.resolve()}ei(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a2{constructor(e){this.ti=e,this.docs=(function(){return new ot(ye.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const i=t.key,o=this.docs.get(i),a=o?o.size:0,u=this.ti(t);return this.docs=this.docs.insert(i,{document:t.mutableCopy(),size:u}),this.size+=u-a,this.indexManager.addToCollectionParentIndex(e,i.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const i=this.docs.get(t);return J.resolve(i?i.document.mutableCopy():$t.newInvalidDocument(t))}getEntries(e,t){let i=ai();return t.forEach((o=>{const a=this.docs.get(o);i=i.insert(o,a?a.document.mutableCopy():$t.newInvalidDocument(o))})),J.resolve(i)}getDocumentsMatchingQuery(e,t,i,o){let a=ai();const u=t.path,h=new ye(u.child("__id-9223372036854775808__")),m=this.docs.getIteratorFrom(h);for(;m.hasNext();){const{key:g,value:{document:_}}=m.getNext();if(!u.isPrefixOf(g.path))break;g.path.length>u.length+1||DA(PA(_),i)<=0||(o.has(_.key)||Vd(t,_))&&(a=a.insert(_.key,_.mutableCopy()))}return J.resolve(a)}getAllFromCollectionGroup(e,t,i,o){Se(9500)}ni(e,t){return J.forEach(this.docs,(i=>t(i)))}newChangeBuffer(e){return new l2(this)}getSize(e){return J.resolve(this.size)}}class l2 extends e2{constructor(e){super(),this.Mr=e}applyChanges(e){const t=[];return this.changes.forEach(((i,o)=>{o.isValidDocument()?t.push(this.Mr.addEntry(e,o)):this.Mr.removeEntry(i)})),J.waitFor(t)}getFromCache(e,t){return this.Mr.getEntry(e,t)}getAllFromCache(e,t){return this.Mr.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u2{constructor(e){this.persistence=e,this.ri=new io((t=>cm(t)),dm),this.lastRemoteSnapshotVersion=Te.min(),this.highestTargetId=0,this.ii=0,this.si=new gm,this.targetCount=0,this.oi=ma._r()}forEachTarget(e,t){return this.ri.forEach(((i,o)=>t(o))),J.resolve()}getLastRemoteSnapshotVersion(e){return J.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return J.resolve(this.ii)}allocateTargetId(e){return this.highestTargetId=this.oi.next(),J.resolve(this.highestTargetId)}setTargetsMetadata(e,t,i){return i&&(this.lastRemoteSnapshotVersion=i),t>this.ii&&(this.ii=t),J.resolve()}lr(e){this.ri.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.oi=new ma(t),this.highestTargetId=t),e.sequenceNumber>this.ii&&(this.ii=e.sequenceNumber)}addTargetData(e,t){return this.lr(t),this.targetCount+=1,J.resolve()}updateTargetData(e,t){return this.lr(t),J.resolve()}removeTargetData(e,t){return this.ri.delete(t.target),this.si.Gr(t.targetId),this.targetCount-=1,J.resolve()}removeTargets(e,t,i){let o=0;const a=[];return this.ri.forEach(((u,h)=>{h.sequenceNumber<=t&&i.get(h.targetId)===null&&(this.ri.delete(u),a.push(this.removeMatchingKeysForTargetId(e,h.targetId)),o++)})),J.waitFor(a).next((()=>o))}getTargetCount(e){return J.resolve(this.targetCount)}getTargetData(e,t){const i=this.ri.get(t)||null;return J.resolve(i)}addMatchingKeys(e,t,i){return this.si.$r(t,i),J.resolve()}removeMatchingKeys(e,t,i){this.si.Qr(t,i);const o=this.persistence.referenceDelegate,a=[];return o&&t.forEach((u=>{a.push(o.markPotentiallyOrphaned(e,u))})),J.waitFor(a)}removeMatchingKeysForTargetId(e,t){return this.si.Gr(t),J.resolve()}getMatchingKeysForTargetId(e,t){const i=this.si.jr(t);return J.resolve(i)}containsKey(e,t){return J.resolve(this.si.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cw{constructor(e,t){this._i={},this.overlays={},this.ai=new Nd(0),this.ui=!1,this.ui=!0,this.ci=new s2,this.referenceDelegate=e(this),this.li=new u2(this),this.indexManager=new Kb,this.remoteDocumentCache=(function(o){return new a2(o)})((i=>this.referenceDelegate.hi(i))),this.serializer=new Hb(t),this.Pi=new r2(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ui=!1,Promise.resolve()}get started(){return this.ui}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new i2,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let i=this._i[e.toKey()];return i||(i=new o2(t,this.referenceDelegate),this._i[e.toKey()]=i),i}getGlobalsCache(){return this.ci}getTargetCache(){return this.li}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Pi}runTransaction(e,t,i){ce("MemoryPersistence","Starting transaction:",e);const o=new c2(this.ai.next());return this.referenceDelegate.Ti(),i(o).next((a=>this.referenceDelegate.Ei(o).next((()=>a)))).toPromise().then((a=>(o.raiseOnCommittedEvent(),a)))}Ii(e,t){return J.or(Object.values(this._i).map((i=>()=>i.containsKey(e,t))))}}class c2 extends NA{constructor(e){super(),this.currentSequenceNumber=e}}class ym{constructor(e){this.persistence=e,this.Ri=new gm,this.Ai=null}static Vi(e){return new ym(e)}get di(){if(this.Ai)return this.Ai;throw Se(60996)}addReference(e,t,i){return this.Ri.addReference(i,t),this.di.delete(i.toString()),J.resolve()}removeReference(e,t,i){return this.Ri.removeReference(i,t),this.di.add(i.toString()),J.resolve()}markPotentiallyOrphaned(e,t){return this.di.add(t.toString()),J.resolve()}removeTarget(e,t){this.Ri.Gr(t.targetId).forEach((o=>this.di.add(o.toString())));const i=this.persistence.getTargetCache();return i.getMatchingKeysForTargetId(e,t.targetId).next((o=>{o.forEach((a=>this.di.add(a.toString())))})).next((()=>i.removeTargetData(e,t)))}Ti(){this.Ai=new Set}Ei(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return J.forEach(this.di,(i=>{const o=ye.fromPath(i);return this.mi(e,o).next((a=>{a||t.removeEntry(o,Te.min())}))})).next((()=>(this.Ai=null,t.apply(e))))}updateLimboDocument(e,t){return this.mi(e,t).next((i=>{i?this.di.delete(t.toString()):this.di.add(t.toString())}))}hi(e){return 0}mi(e,t){return J.or([()=>J.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ii(e,t)])}}class cd{constructor(e,t){this.persistence=e,this.fi=new io((i=>OA(i.path)),((i,o)=>i.isEqual(o))),this.garbageCollector=Zb(this,t)}static Vi(e,t){return new cd(e,t)}Ti(){}Ei(e){return J.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}dr(e){const t=this.pr(e);return this.persistence.getTargetCache().getTargetCount(e).next((i=>t.next((o=>i+o))))}pr(e){let t=0;return this.mr(e,(i=>{t++})).next((()=>t))}mr(e,t){return J.forEach(this.fi,((i,o)=>this.wr(e,i,o).next((a=>a?J.resolve():t(o)))))}removeTargets(e,t,i){return this.persistence.getTargetCache().removeTargets(e,t,i)}removeOrphanedDocuments(e,t){let i=0;const o=this.persistence.getRemoteDocumentCache(),a=o.newChangeBuffer();return o.ni(e,(u=>this.wr(e,u,t).next((h=>{h||(i++,a.removeEntry(u,Te.min()))})))).next((()=>a.apply(e))).next((()=>i))}markPotentiallyOrphaned(e,t){return this.fi.set(t,e.currentSequenceNumber),J.resolve()}removeTarget(e,t){const i=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,i)}addReference(e,t,i){return this.fi.set(i,e.currentSequenceNumber),J.resolve()}removeReference(e,t,i){return this.fi.set(i,e.currentSequenceNumber),J.resolve()}updateLimboDocument(e,t){return this.fi.set(t,e.currentSequenceNumber),J.resolve()}hi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Wc(e.data.value)),t}wr(e,t,i){return J.or([()=>this.persistence.Ii(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const o=this.fi.get(t);return J.resolve(o!==void 0&&o>i)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vm{constructor(e,t,i,o){this.targetId=e,this.fromCache=t,this.Ts=i,this.Es=o}static Is(e,t){let i=Me(),o=Me();for(const a of t.docChanges)switch(a.type){case 0:i=i.add(a.doc.key);break;case 1:o=o.add(a.doc.key)}return new vm(e,t.fromCache,i,o)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class d2{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h2{constructor(){this.Rs=!1,this.As=!1,this.Vs=100,this.ds=(function(){return ek()?8:MA(Kt())>0?6:4})()}initialize(e,t){this.fs=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,i,o){const a={result:null};return this.gs(e,t).next((u=>{a.result=u})).next((()=>{if(!a.result)return this.ps(e,t,o,i).next((u=>{a.result=u}))})).next((()=>{if(a.result)return;const u=new d2;return this.ys(e,t,u).next((h=>{if(a.result=h,this.As)return this.ws(e,t,u,h.size)}))})).next((()=>a.result))}ws(e,t,i,o){return i.documentReadCount<this.Vs?(ta()<=Fe.DEBUG&&ce("QueryEngine","SDK will not create cache indexes for query:",na(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),J.resolve()):(ta()<=Fe.DEBUG&&ce("QueryEngine","Query:",na(t),"scans",i.documentReadCount,"local documents and returns",o,"documents as results."),i.documentReadCount>this.ds*o?(ta()<=Fe.DEBUG&&ce("QueryEngine","The SDK decides to create cache indexes for query:",na(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Tr(t))):J.resolve())}gs(e,t){if(sv(t))return J.resolve(null);let i=Tr(t);return this.indexManager.getIndexType(e,i).next((o=>o===0?null:(t.limit!==null&&o===1&&(t=xp(t,null,"F"),i=Tr(t)),this.indexManager.getDocumentsMatchingTarget(e,i).next((a=>{const u=Me(...a);return this.fs.getDocuments(e,u).next((h=>this.indexManager.getMinOffset(e,i).next((m=>{const g=this.Ss(t,h);return this.bs(t,g,u,m.readTime)?this.gs(e,xp(t,null,"F")):this.Ds(e,g,t,m)}))))})))))}ps(e,t,i,o){return sv(t)||o.isEqual(Te.min())?J.resolve(null):this.fs.getDocuments(e,i).next((a=>{const u=this.Ss(t,a);return this.bs(t,u,i,o)?J.resolve(null):(ta()<=Fe.DEBUG&&ce("QueryEngine","Re-using previous result from %s to execute query: %s",o.toString(),na(t)),this.Ds(e,u,t,CA(o,Vl)).next((h=>h)))}))}Ss(e,t){let i=new It(B1(e));return t.forEach(((o,a)=>{Vd(e,a)&&(i=i.add(a))})),i}bs(e,t,i,o){if(e.limit===null)return!1;if(i.size!==t.size)return!0;const a=e.limitType==="F"?t.last():t.first();return!!a&&(a.hasPendingWrites||a.version.compareTo(o)>0)}ys(e,t,i){return ta()<=Fe.DEBUG&&ce("QueryEngine","Using full collection scan to execute query:",na(t)),this.fs.getDocumentsMatchingQuery(e,t,Zi.min(),i)}Ds(e,t,i,o){return this.fs.getDocumentsMatchingQuery(e,i,o).next((a=>(t.forEach((u=>{a=a.insert(u.key,u)})),a)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _m="LocalStore",f2=3e8;class p2{constructor(e,t,i,o){this.persistence=e,this.Cs=t,this.serializer=o,this.vs=new ot(Ne),this.Fs=new io((a=>cm(a)),dm),this.Ms=new Map,this.xs=e.getRemoteDocumentCache(),this.li=e.getTargetCache(),this.Pi=e.getBundleCache(),this.Os(i)}Os(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new n2(this.xs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.xs.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.vs)))}}function m2(n,e,t,i){return new p2(n,e,t,i)}async function dw(n,e){const t=ke(n);return await t.persistence.runTransaction("Handle user change","readonly",(i=>{let o;return t.mutationQueue.getAllMutationBatches(i).next((a=>(o=a,t.Os(e),t.mutationQueue.getAllMutationBatches(i)))).next((a=>{const u=[],h=[];let m=Me();for(const g of o){u.push(g.batchId);for(const _ of g.mutations)m=m.add(_.key)}for(const g of a){h.push(g.batchId);for(const _ of g.mutations)m=m.add(_.key)}return t.localDocuments.getDocuments(i,m).next((g=>({Ns:g,removedBatchIds:u,addedBatchIds:h})))}))}))}function g2(n,e){const t=ke(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(i=>{const o=e.batch.keys(),a=t.xs.newChangeBuffer({trackRemovals:!0});return(function(h,m,g,_){const S=g.batch,T=S.keys();let D=J.resolve();return T.forEach((V=>{D=D.next((()=>_.getEntry(m,V))).next((F=>{const j=g.docVersions.get(V);He(j!==null,48541),F.version.compareTo(j)<0&&(S.applyToRemoteDocument(F,g),F.isValidDocument()&&(F.setReadTime(g.commitVersion),_.addEntry(F)))}))})),D.next((()=>h.mutationQueue.removeMutationBatch(m,S)))})(t,i,e,a).next((()=>a.apply(i))).next((()=>t.mutationQueue.performConsistencyCheck(i))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(i,o,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(i,(function(h){let m=Me();for(let g=0;g<h.mutationResults.length;++g)h.mutationResults[g].transformResults.length>0&&(m=m.add(h.batch.mutations[g].key));return m})(e)))).next((()=>t.localDocuments.getDocuments(i,o)))}))}function hw(n){const e=ke(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.li.getLastRemoteSnapshotVersion(t)))}function y2(n,e){const t=ke(n),i=e.snapshotVersion;let o=t.vs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(a=>{const u=t.xs.newChangeBuffer({trackRemovals:!0});o=t.vs;const h=[];e.targetChanges.forEach(((_,S)=>{const T=o.get(S);if(!T)return;h.push(t.li.removeMatchingKeys(a,_.removedDocuments,S).next((()=>t.li.addMatchingKeys(a,_.addedDocuments,S))));let D=T.withSequenceNumber(a.currentSequenceNumber);e.targetMismatches.get(S)!==null?D=D.withResumeToken(jt.EMPTY_BYTE_STRING,Te.min()).withLastLimboFreeSnapshotVersion(Te.min()):_.resumeToken.approximateByteSize()>0&&(D=D.withResumeToken(_.resumeToken,i)),o=o.insert(S,D),(function(F,j,U){return F.resumeToken.approximateByteSize()===0||j.snapshotVersion.toMicroseconds()-F.snapshotVersion.toMicroseconds()>=f2?!0:U.addedDocuments.size+U.modifiedDocuments.size+U.removedDocuments.size>0})(T,D,_)&&h.push(t.li.updateTargetData(a,D))}));let m=ai(),g=Me();if(e.documentUpdates.forEach((_=>{e.resolvedLimboDocuments.has(_)&&h.push(t.persistence.referenceDelegate.updateLimboDocument(a,_))})),h.push(v2(a,u,e.documentUpdates).next((_=>{m=_.Bs,g=_.Ls}))),!i.isEqual(Te.min())){const _=t.li.getLastRemoteSnapshotVersion(a).next((S=>t.li.setTargetsMetadata(a,a.currentSequenceNumber,i)));h.push(_)}return J.waitFor(h).next((()=>u.apply(a))).next((()=>t.localDocuments.getLocalViewOfDocuments(a,m,g))).next((()=>m))})).then((a=>(t.vs=o,a)))}function v2(n,e,t){let i=Me(),o=Me();return t.forEach((a=>i=i.add(a))),e.getEntries(n,i).next((a=>{let u=ai();return t.forEach(((h,m)=>{const g=a.get(h);m.isFoundDocument()!==g.isFoundDocument()&&(o=o.add(h)),m.isNoDocument()&&m.version.isEqual(Te.min())?(e.removeEntry(h,m.readTime),u=u.insert(h,m)):!g.isValidDocument()||m.version.compareTo(g.version)>0||m.version.compareTo(g.version)===0&&g.hasPendingWrites?(e.addEntry(m),u=u.insert(h,m)):ce(_m,"Ignoring outdated watch update for ",h,". Current version:",g.version," Watch version:",m.version)})),{Bs:u,Ls:o}}))}function _2(n,e){const t=ke(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(i=>(e===void 0&&(e=am),t.mutationQueue.getNextMutationBatchAfterBatchId(i,e))))}function w2(n,e){const t=ke(n);return t.persistence.runTransaction("Allocate target","readwrite",(i=>{let o;return t.li.getTargetData(i,e).next((a=>a?(o=a,J.resolve(o)):t.li.allocateTargetId(i).next((u=>(o=new Gi(e,u,"TargetPurposeListen",i.currentSequenceNumber),t.li.addTargetData(i,o).next((()=>o)))))))})).then((i=>{const o=t.vs.get(i.targetId);return(o===null||i.snapshotVersion.compareTo(o.snapshotVersion)>0)&&(t.vs=t.vs.insert(i.targetId,i),t.Fs.set(e,i.targetId)),i}))}async function bp(n,e,t){const i=ke(n),o=i.vs.get(e),a=t?"readwrite":"readwrite-primary";try{t||await i.persistence.runTransaction("Release target",a,(u=>i.persistence.referenceDelegate.removeTarget(u,o)))}catch(u){if(!Sa(u))throw u;ce(_m,`Failed to update sequence numbers for target ${e}: ${u}`)}i.vs=i.vs.remove(e),i.Fs.delete(o.target)}function vv(n,e,t){const i=ke(n);let o=Te.min(),a=Me();return i.persistence.runTransaction("Execute query","readwrite",(u=>(function(m,g,_){const S=ke(m),T=S.Fs.get(_);return T!==void 0?J.resolve(S.vs.get(T)):S.li.getTargetData(g,_)})(i,u,Tr(e)).next((h=>{if(h)return o=h.lastLimboFreeSnapshotVersion,i.li.getMatchingKeysForTargetId(u,h.targetId).next((m=>{a=m}))})).next((()=>i.Cs.getDocumentsMatchingQuery(u,e,t?o:Te.min(),t?a:Me()))).next((h=>(E2(i,sb(e),h),{documents:h,ks:a})))))}function E2(n,e,t){let i=n.Ms.get(e)||Te.min();t.forEach(((o,a)=>{a.readTime.compareTo(i)>0&&(i=a.readTime)})),n.Ms.set(e,i)}class _v{constructor(){this.activeTargetIds=db()}Qs(e){this.activeTargetIds=this.activeTargetIds.add(e)}Gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class S2{constructor(){this.vo=new _v,this.Fo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,i){}addLocalQueryTarget(e,t=!0){return t&&this.vo.Qs(e),this.Fo[e]||"not-current"}updateQueryState(e,t,i){this.Fo[e]=t}removeLocalQueryTarget(e){this.vo.Gs(e)}isLocalQueryTarget(e){return this.vo.activeTargetIds.has(e)}clearQueryState(e){delete this.Fo[e]}getAllActiveQueryTargets(){return this.vo.activeTargetIds}isActiveQueryTarget(e){return this.vo.activeTargetIds.has(e)}start(){return this.vo=new _v,Promise.resolve()}handleUserChange(e,t,i){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x2{Mo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wv="ConnectivityMonitor";class Ev{constructor(){this.xo=()=>this.Oo(),this.No=()=>this.Bo(),this.Lo=[],this.ko()}Mo(e){this.Lo.push(e)}shutdown(){window.removeEventListener("online",this.xo),window.removeEventListener("offline",this.No)}ko(){window.addEventListener("online",this.xo),window.addEventListener("offline",this.No)}Oo(){ce(wv,"Network connectivity changed: AVAILABLE");for(const e of this.Lo)e(0)}Bo(){ce(wv,"Network connectivity changed: UNAVAILABLE");for(const e of this.Lo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Nc=null;function Rp(){return Nc===null?Nc=(function(){return 268435456+Math.round(2147483648*Math.random())})():Nc++,"0x"+Nc.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hf="RestConnection",T2={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class I2{get qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),o=encodeURIComponent(this.databaseId.database);this.Ko=t+"://"+e.host,this.Uo=`projects/${i}/databases/${o}`,this.$o=this.databaseId.database===sd?`project_id=${i}`:`project_id=${i}&database_id=${o}`}Wo(e,t,i,o,a){const u=Rp(),h=this.Qo(e,t.toUriEncodedString());ce(Hf,`Sending RPC '${e}' ${u}:`,h,i);const m={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.$o};this.Go(m,o,a);const{host:g}=new URL(h),_=to(g);return this.zo(e,h,m,i,_).then((S=>(ce(Hf,`Received RPC '${e}' ${u}: `,S),S)),(S=>{throw Ws(Hf,`RPC '${e}' ${u} failed with error: `,S,"url: ",h,"request:",i),S}))}jo(e,t,i,o,a,u){return this.Wo(e,t,i,o,a)}Go(e,t,i){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+wa})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((o,a)=>e[a]=o)),i&&i.headers.forEach(((o,a)=>e[a]=o))}Qo(e,t){const i=T2[e];let o=`${this.Ko}/v1/${t}:${i}`;return this.databaseInfo.apiKey&&(o=`${o}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),o}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class k2{constructor(e){this.Jo=e.Jo,this.Ho=e.Ho}Zo(e){this.Xo=e}Yo(e){this.e_=e}t_(e){this.n_=e}onMessage(e){this.r_=e}close(){this.Ho()}send(e){this.Jo(e)}i_(){this.Xo()}s_(){this.e_()}o_(e){this.n_(e)}__(e){this.r_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zt="WebChannelConnection",xl=(n,e,t)=>{n.listen(e,(i=>{try{t(i)}catch(o){setTimeout((()=>{throw o}),0)}}))};class oa extends I2{constructor(e){super(e),this.a_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static u_(){if(!oa.c_){const e=g1();xl(e,m1.STAT_EVENT,(t=>{t.stat===gp.PROXY?ce(zt,"STAT_EVENT: detected buffering proxy"):t.stat===gp.NOPROXY&&ce(zt,"STAT_EVENT: detected no buffering proxy")})),oa.c_=!0}}zo(e,t,i,o,a){const u=Rp();return new Promise(((h,m)=>{const g=new f1;g.setWithCredentials(!0),g.listenOnce(p1.COMPLETE,(()=>{try{switch(g.getLastErrorCode()){case zc.NO_ERROR:const S=g.getResponseJson();ce(zt,`XHR for RPC '${e}' ${u} received:`,JSON.stringify(S)),h(S);break;case zc.TIMEOUT:ce(zt,`RPC '${e}' ${u} timed out`),m(new ae(Q.DEADLINE_EXCEEDED,"Request time out"));break;case zc.HTTP_ERROR:const T=g.getStatus();if(ce(zt,`RPC '${e}' ${u} failed with status:`,T,"response text:",g.getResponseText()),T>0){let D=g.getResponseJson();Array.isArray(D)&&(D=D[0]);const V=D==null?void 0:D.error;if(V&&V.status&&V.message){const F=(function(U){const $=U.toLowerCase().replace(/_/g,"-");return Object.values(Q).indexOf($)>=0?$:Q.UNKNOWN})(V.status);m(new ae(F,V.message))}else m(new ae(Q.UNKNOWN,"Server responded with status "+g.getStatus()))}else m(new ae(Q.UNAVAILABLE,"Connection failed."));break;default:Se(9055,{l_:e,streamId:u,h_:g.getLastErrorCode(),P_:g.getLastError()})}}finally{ce(zt,`RPC '${e}' ${u} completed.`)}}));const _=JSON.stringify(o);ce(zt,`RPC '${e}' ${u} sending request:`,o),g.send(t,"POST",_,i,15)}))}T_(e,t,i){const o=Rp(),a=[this.Ko,"/","google.firestore.v1.Firestore","/",e,"/channel"],u=this.createWebChannelTransport(),h={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},m=this.longPollingOptions.timeoutSeconds;m!==void 0&&(h.longPollingTimeout=Math.round(1e3*m)),this.useFetchStreams&&(h.useFetchStreams=!0),this.Go(h.initMessageHeaders,t,i),h.encodeInitMessageHeaders=!0;const g=a.join("");ce(zt,`Creating RPC '${e}' stream ${o}: ${g}`,h);const _=u.createWebChannel(g,h);this.E_(_);let S=!1,T=!1;const D=new k2({Jo:V=>{T?ce(zt,`Not sending because RPC '${e}' stream ${o} is closed:`,V):(S||(ce(zt,`Opening RPC '${e}' stream ${o} transport.`),_.open(),S=!0),ce(zt,`RPC '${e}' stream ${o} sending:`,V),_.send(V))},Ho:()=>_.close()});return xl(_,Al.EventType.OPEN,(()=>{T||(ce(zt,`RPC '${e}' stream ${o} transport opened.`),D.i_())})),xl(_,Al.EventType.CLOSE,(()=>{T||(T=!0,ce(zt,`RPC '${e}' stream ${o} transport closed`),D.o_(),this.I_(_))})),xl(_,Al.EventType.ERROR,(V=>{T||(T=!0,Ws(zt,`RPC '${e}' stream ${o} transport errored. Name:`,V.name,"Message:",V.message),D.o_(new ae(Q.UNAVAILABLE,"The operation could not be completed")))})),xl(_,Al.EventType.MESSAGE,(V=>{var F;if(!T){const j=V.data[0];He(!!j,16349);const U=j,$=(U==null?void 0:U.error)||((F=U[0])==null?void 0:F.error);if($){ce(zt,`RPC '${e}' stream ${o} received error:`,$);const q=$.status;let Y=(function(I){const k=wt[I];if(k!==void 0)return X1(k)})(q),oe=$.message;q==="NOT_FOUND"&&oe.includes("database")&&oe.includes("does not exist")&&oe.includes(this.databaseId.database)&&Ws(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),Y===void 0&&(Y=Q.INTERNAL,oe="Unknown error status: "+q+" with message "+$.message),T=!0,D.o_(new ae(Y,oe)),_.close()}else ce(zt,`RPC '${e}' stream ${o} received:`,j),D.__(j)}})),oa.u_(),setTimeout((()=>{D.s_()}),0),D}terminate(){this.a_.forEach((e=>e.close())),this.a_=[]}E_(e){this.a_.push(e)}I_(e){this.a_=this.a_.filter((t=>t===e))}Go(e,t,i){super.Go(e,t,i),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return y1()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function A2(n){return new oa(n)}function qf(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wd(n){return new Pb(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */oa.c_=!1;class fw{constructor(e,t,i=1e3,o=1.5,a=6e4){this.Ci=e,this.timerId=t,this.R_=i,this.A_=o,this.V_=a,this.d_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.d_=0}g_(){this.d_=this.V_}p_(e){this.cancel();const t=Math.floor(this.d_+this.y_()),i=Math.max(0,Date.now()-this.f_),o=Math.max(0,t-i);o>0&&ce("ExponentialBackoff",`Backing off for ${o} ms (base delay: ${this.d_} ms, delay with jitter: ${t} ms, last attempt: ${i} ms ago)`),this.m_=this.Ci.enqueueAfterDelay(this.timerId,o,(()=>(this.f_=Date.now(),e()))),this.d_*=this.A_,this.d_<this.R_&&(this.d_=this.R_),this.d_>this.V_&&(this.d_=this.V_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.d_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sv="PersistentStream";class pw{constructor(e,t,i,o,a,u,h,m){this.Ci=e,this.S_=i,this.b_=o,this.connection=a,this.authCredentialsProvider=u,this.appCheckCredentialsProvider=h,this.listener=m,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new fw(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Ci.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.K_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}K_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.K_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===Q.RESOURCE_EXHAUSTED?(oi(t.toString()),oi("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===Q.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.W_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.t_(t)}W_(){}auth(){this.state=1;const e=this.Q_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([i,o])=>{this.D_===t&&this.G_(i,o)}),(i=>{e((()=>{const o=new ae(Q.UNKNOWN,"Fetching auth token failed: "+i.message);return this.z_(o)}))}))}G_(e,t){const i=this.Q_(this.D_);this.stream=this.j_(e,t),this.stream.Zo((()=>{i((()=>this.listener.Zo()))})),this.stream.Yo((()=>{i((()=>(this.state=2,this.v_=this.Ci.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.Yo())))})),this.stream.t_((o=>{i((()=>this.z_(o)))})),this.stream.onMessage((o=>{i((()=>++this.F_==1?this.J_(o):this.onNext(o)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return ce(Sv,`close with error: ${e}`),this.stream=null,this.close(4,e)}Q_(e){return t=>{this.Ci.enqueueAndForget((()=>this.D_===e?t():(ce(Sv,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class b2 extends pw{constructor(e,t,i,o,a,u){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,i,o,u),this.serializer=a}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const t=Nb(this.serializer,e),i=(function(a){if(!("targetChange"in a))return Te.min();const u=a.targetChange;return u.targetIds&&u.targetIds.length?Te.min():u.readTime?Ir(u.readTime):Te.min()})(e);return this.listener.H_(t,i)}Z_(e){const t={};t.database=Ap(this.serializer),t.addTarget=(function(a,u){let h;const m=u.target;if(h=Ep(m)?{documents:Ob(a,m)}:{query:Lb(a,m).ft},h.targetId=u.targetId,u.resumeToken.approximateByteSize()>0){h.resumeToken=tw(a,u.resumeToken);const g=Tp(a,u.expectedCount);g!==null&&(h.expectedCount=g)}else if(u.snapshotVersion.compareTo(Te.min())>0){h.readTime=ud(a,u.snapshotVersion.toTimestamp());const g=Tp(a,u.expectedCount);g!==null&&(h.expectedCount=g)}return h})(this.serializer,e);const i=Bb(this.serializer,e);i&&(t.labels=i),this.q_(t)}X_(e){const t={};t.database=Ap(this.serializer),t.removeTarget=e,this.q_(t)}}class R2 extends pw{constructor(e,t,i,o,a,u){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,i,o,u),this.serializer=a}get Y_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}W_(){this.Y_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return He(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,He(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){He(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const t=jb(e.writeResults,e.commitTime),i=Ir(e.commitTime);return this.listener.na(i,t)}ra(){const e={};e.database=Ap(this.serializer),this.q_(e)}ea(e){const t={streamToken:this.lastStreamToken,writes:e.map((i=>Mb(this.serializer,i)))};this.q_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class C2{}class P2 extends C2{constructor(e,t,i,o){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=i,this.serializer=o,this.ia=!1}sa(){if(this.ia)throw new ae(Q.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,i,o){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,u])=>this.connection.Wo(e,Ip(t,i),o,a,u))).catch((a=>{throw a.name==="FirebaseError"?(a.code===Q.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new ae(Q.UNKNOWN,a.toString())}))}jo(e,t,i,o,a){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([u,h])=>this.connection.jo(e,Ip(t,i),o,u,h,a))).catch((u=>{throw u.name==="FirebaseError"?(u.code===Q.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),u):new ae(Q.UNKNOWN,u.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}}function D2(n,e,t,i){return new P2(n,e,t,i)}class F2{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(oi(t),this.aa=!1):ce("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $s="RemoteStore";class N2{constructor(e,t,i,o,a){this.localStore=e,this.datastore=t,this.asyncQueue=i,this.remoteSyncer={},this.Ta=[],this.Ea=new Map,this.Ia=new Set,this.Ra=[],this.Aa=a,this.Aa.Mo((u=>{i.enqueueAndForget((async()=>{so(this)&&(ce($s,"Restarting streams for network reachability change."),await(async function(m){const g=ke(m);g.Ia.add(4),await su(g),g.Va.set("Unknown"),g.Ia.delete(4),await $d(g)})(this))}))})),this.Va=new F2(i,o)}}async function $d(n){if(so(n))for(const e of n.Ra)await e(!0)}async function su(n){for(const e of n.Ra)await e(!1)}function mw(n,e){const t=ke(n);t.Ea.has(e.targetId)||(t.Ea.set(e.targetId,e),xm(t)?Sm(t):Ta(t).O_()&&Em(t,e))}function wm(n,e){const t=ke(n),i=Ta(t);t.Ea.delete(e),i.O_()&&gw(t,e),t.Ea.size===0&&(i.O_()?i.L_():so(t)&&t.Va.set("Unknown"))}function Em(n,e){if(n.da.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Te.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Ta(n).Z_(e)}function gw(n,e){n.da.$e(e),Ta(n).X_(e)}function Sm(n){n.da=new Ab({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ea.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),Ta(n).start(),n.Va.ua()}function xm(n){return so(n)&&!Ta(n).x_()&&n.Ea.size>0}function so(n){return ke(n).Ia.size===0}function yw(n){n.da=void 0}async function M2(n){n.Va.set("Online")}async function j2(n){n.Ea.forEach(((e,t)=>{Em(n,e)}))}async function O2(n,e){yw(n),xm(n)?(n.Va.ha(e),Sm(n)):n.Va.set("Unknown")}async function L2(n,e,t){if(n.Va.set("Online"),e instanceof ew&&e.state===2&&e.cause)try{await(async function(o,a){const u=a.cause;for(const h of a.targetIds)o.Ea.has(h)&&(await o.remoteSyncer.rejectListen(h,u),o.Ea.delete(h),o.da.removeTarget(h))})(n,e)}catch(i){ce($s,"Failed to remove targets %s: %s ",e.targetIds.join(","),i),await dd(n,i)}else if(e instanceof qc?n.da.Xe(e):e instanceof Z1?n.da.st(e):n.da.tt(e),!t.isEqual(Te.min()))try{const i=await hw(n.localStore);t.compareTo(i)>=0&&await(function(a,u){const h=a.da.Tt(u);return h.targetChanges.forEach(((m,g)=>{if(m.resumeToken.approximateByteSize()>0){const _=a.Ea.get(g);_&&a.Ea.set(g,_.withResumeToken(m.resumeToken,u))}})),h.targetMismatches.forEach(((m,g)=>{const _=a.Ea.get(m);if(!_)return;a.Ea.set(m,_.withResumeToken(jt.EMPTY_BYTE_STRING,_.snapshotVersion)),gw(a,m);const S=new Gi(_.target,m,g,_.sequenceNumber);Em(a,S)})),a.remoteSyncer.applyRemoteEvent(h)})(n,t)}catch(i){ce($s,"Failed to raise snapshot:",i),await dd(n,i)}}async function dd(n,e,t){if(!Sa(e))throw e;n.Ia.add(1),await su(n),n.Va.set("Offline"),t||(t=()=>hw(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{ce($s,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await $d(n)}))}function vw(n,e){return e().catch((t=>dd(n,t,e)))}async function Hd(n){const e=ke(n),t=rs(e);let i=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:am;for(;V2(e);)try{const o=await _2(e.localStore,i);if(o===null){e.Ta.length===0&&t.L_();break}i=o.batchId,B2(e,o)}catch(o){await dd(e,o)}_w(e)&&ww(e)}function V2(n){return so(n)&&n.Ta.length<10}function B2(n,e){n.Ta.push(e);const t=rs(n);t.O_()&&t.Y_&&t.ea(e.mutations)}function _w(n){return so(n)&&!rs(n).x_()&&n.Ta.length>0}function ww(n){rs(n).start()}async function U2(n){rs(n).ra()}async function z2(n){const e=rs(n);for(const t of n.Ta)e.ea(t.mutations)}async function W2(n,e,t){const i=n.Ta.shift(),o=fm.from(i,e,t);await vw(n,(()=>n.remoteSyncer.applySuccessfulWrite(o))),await Hd(n)}async function $2(n,e){e&&rs(n).Y_&&await(async function(i,o){if((function(u){return Tb(u)&&u!==Q.ABORTED})(o.code)){const a=i.Ta.shift();rs(i).B_(),await vw(i,(()=>i.remoteSyncer.rejectFailedWrite(a.batchId,o))),await Hd(i)}})(n,e),_w(n)&&ww(n)}async function xv(n,e){const t=ke(n);t.asyncQueue.verifyOperationInProgress(),ce($s,"RemoteStore received new credentials");const i=so(t);t.Ia.add(3),await su(t),i&&t.Va.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await $d(t)}async function H2(n,e){const t=ke(n);e?(t.Ia.delete(2),await $d(t)):e||(t.Ia.add(2),await su(t),t.Va.set("Unknown"))}function Ta(n){return n.ma||(n.ma=(function(t,i,o){const a=ke(t);return a.sa(),new b2(i,a.connection,a.authCredentials,a.appCheckCredentials,a.serializer,o)})(n.datastore,n.asyncQueue,{Zo:M2.bind(null,n),Yo:j2.bind(null,n),t_:O2.bind(null,n),H_:L2.bind(null,n)}),n.Ra.push((async e=>{e?(n.ma.B_(),xm(n)?Sm(n):n.Va.set("Unknown")):(await n.ma.stop(),yw(n))}))),n.ma}function rs(n){return n.fa||(n.fa=(function(t,i,o){const a=ke(t);return a.sa(),new R2(i,a.connection,a.authCredentials,a.appCheckCredentials,a.serializer,o)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),Yo:U2.bind(null,n),t_:$2.bind(null,n),ta:z2.bind(null,n),na:W2.bind(null,n)}),n.Ra.push((async e=>{e?(n.fa.B_(),await Hd(n)):(await n.fa.stop(),n.Ta.length>0&&(ce($s,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tm{constructor(e,t,i,o,a){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=i,this.op=o,this.removalCallback=a,this.deferred=new Yi,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((u=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,i,o,a){const u=Date.now()+i,h=new Tm(e,t,u,o,a);return h.start(i),h}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new ae(Q.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Im(n,e){if(oi("AsyncQueue",`${e}: ${n}`),Sa(n))return new ae(Q.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aa{static emptySet(e){return new aa(e.comparator)}constructor(e){this.comparator=e?(t,i)=>e(t,i)||ye.comparator(t.key,i.key):(t,i)=>ye.comparator(t.key,i.key),this.keyedMap=bl(),this.sortedSet=new ot(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,i)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof aa)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),i=e.sortedSet.getIterator();for(;t.hasNext();){const o=t.getNext().key,a=i.getNext().key;if(!o.isEqual(a))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const i=new aa;return i.comparator=this.comparator,i.keyedMap=e,i.sortedSet=t,i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tv{constructor(){this.ga=new ot(ye.comparator)}track(e){const t=e.doc.key,i=this.ga.get(t);i?e.type!==0&&i.type===3?this.ga=this.ga.insert(t,e):e.type===3&&i.type!==1?this.ga=this.ga.insert(t,{type:i.type,doc:e.doc}):e.type===2&&i.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&i.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&i.type===0?this.ga=this.ga.remove(t):e.type===1&&i.type===2?this.ga=this.ga.insert(t,{type:1,doc:i.doc}):e.type===0&&i.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):Se(63341,{Vt:e,pa:i}):this.ga=this.ga.insert(t,e)}ya(){const e=[];return this.ga.inorderTraversal(((t,i)=>{e.push(i)})),e}}class ga{constructor(e,t,i,o,a,u,h,m,g){this.query=e,this.docs=t,this.oldDocs=i,this.docChanges=o,this.mutatedKeys=a,this.fromCache=u,this.syncStateChanged=h,this.excludesMetadataChanges=m,this.hasCachedResults=g}static fromInitialDocuments(e,t,i,o,a){const u=[];return t.forEach((h=>{u.push({type:0,doc:h})})),new ga(e,t,aa.emptySet(t),u,i,o,!0,!1,a)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ld(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,i=e.docChanges;if(t.length!==i.length)return!1;for(let o=0;o<t.length;o++)if(t[o].type!==i[o].type||!t[o].doc.isEqual(i[o].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q2{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}}class K2{constructor(){this.queries=Iv(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,i){const o=ke(t),a=o.queries;o.queries=Iv(),a.forEach(((u,h)=>{for(const m of h.Sa)m.onError(i)}))})(this,new ae(Q.ABORTED,"Firestore shutting down"))}}function Iv(){return new io((n=>V1(n)),Ld)}async function Ew(n,e){const t=ke(n);let i=3;const o=e.query;let a=t.queries.get(o);a?!a.ba()&&e.Da()&&(i=2):(a=new q2,i=e.Da()?0:1);try{switch(i){case 0:a.wa=await t.onListen(o,!0);break;case 1:a.wa=await t.onListen(o,!1);break;case 2:await t.onFirstRemoteStoreListen(o)}}catch(u){const h=Im(u,`Initialization of query '${na(e.query)}' failed`);return void e.onError(h)}t.queries.set(o,a),a.Sa.push(e),e.va(t.onlineState),a.wa&&e.Fa(a.wa)&&km(t)}async function Sw(n,e){const t=ke(n),i=e.query;let o=3;const a=t.queries.get(i);if(a){const u=a.Sa.indexOf(e);u>=0&&(a.Sa.splice(u,1),a.Sa.length===0?o=e.Da()?0:1:!a.ba()&&e.Da()&&(o=2))}switch(o){case 0:return t.queries.delete(i),t.onUnlisten(i,!0);case 1:return t.queries.delete(i),t.onUnlisten(i,!1);case 2:return t.onLastRemoteStoreUnlisten(i);default:return}}function G2(n,e){const t=ke(n);let i=!1;for(const o of e){const a=o.query,u=t.queries.get(a);if(u){for(const h of u.Sa)h.Fa(o)&&(i=!0);u.wa=o}}i&&km(t)}function Q2(n,e,t){const i=ke(n),o=i.queries.get(e);if(o)for(const a of o.Sa)a.onError(t);i.queries.delete(e)}function km(n){n.Ca.forEach((e=>{e.next()}))}var Cp,kv;(kv=Cp||(Cp={})).Ma="default",kv.Cache="cache";class xw{constructor(e,t,i){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=i||{}}Fa(e){if(!this.options.includeMetadataChanges){const i=[];for(const o of e.docChanges)o.type!==3&&i.push(o);e=new ga(e.query,e.docs,e.oldDocs,i,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;const i=t!=="Offline";return(!this.options.qa||!i)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=ga.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Cp.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tw{constructor(e){this.key=e}}class Iw{constructor(e){this.key=e}}class J2{constructor(e,t){this.query=e,this.Za=t,this.Xa=null,this.hasCachedResults=!1,this.current=!1,this.Ya=Me(),this.mutatedKeys=Me(),this.eu=B1(e),this.tu=new aa(this.eu)}get nu(){return this.Za}ru(e,t){const i=t?t.iu:new Tv,o=t?t.tu:this.tu;let a=t?t.mutatedKeys:this.mutatedKeys,u=o,h=!1;const m=this.query.limitType==="F"&&o.size===this.query.limit?o.last():null,g=this.query.limitType==="L"&&o.size===this.query.limit?o.first():null;if(e.inorderTraversal(((_,S)=>{const T=o.get(_),D=Vd(this.query,S)?S:null,V=!!T&&this.mutatedKeys.has(T.key),F=!!D&&(D.hasLocalMutations||this.mutatedKeys.has(D.key)&&D.hasCommittedMutations);let j=!1;T&&D?T.data.isEqual(D.data)?V!==F&&(i.track({type:3,doc:D}),j=!0):this.su(T,D)||(i.track({type:2,doc:D}),j=!0,(m&&this.eu(D,m)>0||g&&this.eu(D,g)<0)&&(h=!0)):!T&&D?(i.track({type:0,doc:D}),j=!0):T&&!D&&(i.track({type:1,doc:T}),j=!0,(m||g)&&(h=!0)),j&&(D?(u=u.add(D),a=F?a.add(_):a.delete(_)):(u=u.delete(_),a=a.delete(_)))})),this.query.limit!==null)for(;u.size>this.query.limit;){const _=this.query.limitType==="F"?u.last():u.first();u=u.delete(_.key),a=a.delete(_.key),i.track({type:1,doc:_})}return{tu:u,iu:i,bs:h,mutatedKeys:a}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,i,o){const a=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const u=e.iu.ya();u.sort(((_,S)=>(function(D,V){const F=j=>{switch(j){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Se(20277,{Vt:j})}};return F(D)-F(V)})(_.type,S.type)||this.eu(_.doc,S.doc))),this.ou(i),o=o??!1;const h=t&&!o?this._u():[],m=this.Ya.size===0&&this.current&&!o?1:0,g=m!==this.Xa;return this.Xa=m,u.length!==0||g?{snapshot:new ga(this.query,e.tu,a,u,e.mutatedKeys,m===0,g,!1,!!i&&i.resumeToken.approximateByteSize()>0),au:h}:{au:h}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Tv,mutatedKeys:this.mutatedKeys,bs:!1},!1)):{au:[]}}uu(e){return!this.Za.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Za=this.Za.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Za=this.Za.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Ya;this.Ya=Me(),this.tu.forEach((i=>{this.uu(i.key)&&(this.Ya=this.Ya.add(i.key))}));const t=[];return e.forEach((i=>{this.Ya.has(i)||t.push(new Iw(i))})),this.Ya.forEach((i=>{e.has(i)||t.push(new Tw(i))})),t}cu(e){this.Za=e.ks,this.Ya=Me();const t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return ga.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Xa===0,this.hasCachedResults)}}const Am="SyncEngine";class Y2{constructor(e,t,i){this.query=e,this.targetId=t,this.view=i}}class X2{constructor(e){this.key=e,this.hu=!1}}class Z2{constructor(e,t,i,o,a,u){this.localStore=e,this.remoteStore=t,this.eventManager=i,this.sharedClientState=o,this.currentUser=a,this.maxConcurrentLimboResolutions=u,this.Pu={},this.Tu=new io((h=>V1(h)),Ld),this.Eu=new Map,this.Iu=new Set,this.Ru=new ot(ye.comparator),this.Au=new Map,this.Vu=new gm,this.du={},this.mu=new Map,this.fu=ma.ar(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function eR(n,e,t=!0){const i=Pw(n);let o;const a=i.Tu.get(e);return a?(i.sharedClientState.addLocalQueryTarget(a.targetId),o=a.view.lu()):o=await kw(i,e,t,!0),o}async function tR(n,e){const t=Pw(n);await kw(t,e,!0,!1)}async function kw(n,e,t,i){const o=await w2(n.localStore,Tr(e)),a=o.targetId,u=n.sharedClientState.addLocalQueryTarget(a,t);let h;return i&&(h=await nR(n,e,a,u==="current",o.resumeToken)),n.isPrimaryClient&&t&&mw(n.remoteStore,o),h}async function nR(n,e,t,i,o){n.pu=(S,T,D)=>(async function(F,j,U,$){let q=j.view.ru(U);q.bs&&(q=await vv(F.localStore,j.query,!1).then((({documents:I})=>j.view.ru(I,q))));const Y=$&&$.targetChanges.get(j.targetId),oe=$&&$.targetMismatches.get(j.targetId)!=null,re=j.view.applyChanges(q,F.isPrimaryClient,Y,oe);return bv(F,j.targetId,re.au),re.snapshot})(n,S,T,D);const a=await vv(n.localStore,e,!0),u=new J2(e,a.ks),h=u.ru(a.documents),m=iu.createSynthesizedTargetChangeForCurrentChange(t,i&&n.onlineState!=="Offline",o),g=u.applyChanges(h,n.isPrimaryClient,m);bv(n,t,g.au);const _=new Y2(e,t,u);return n.Tu.set(e,_),n.Eu.has(t)?n.Eu.get(t).push(e):n.Eu.set(t,[e]),g.snapshot}async function rR(n,e,t){const i=ke(n),o=i.Tu.get(e),a=i.Eu.get(o.targetId);if(a.length>1)return i.Eu.set(o.targetId,a.filter((u=>!Ld(u,e)))),void i.Tu.delete(e);i.isPrimaryClient?(i.sharedClientState.removeLocalQueryTarget(o.targetId),i.sharedClientState.isActiveQueryTarget(o.targetId)||await bp(i.localStore,o.targetId,!1).then((()=>{i.sharedClientState.clearQueryState(o.targetId),t&&wm(i.remoteStore,o.targetId),Pp(i,o.targetId)})).catch(Ea)):(Pp(i,o.targetId),await bp(i.localStore,o.targetId,!0))}async function iR(n,e){const t=ke(n),i=t.Tu.get(e),o=t.Eu.get(i.targetId);t.isPrimaryClient&&o.length===1&&(t.sharedClientState.removeLocalQueryTarget(i.targetId),wm(t.remoteStore,i.targetId))}async function sR(n,e,t){const i=hR(n);try{const o=await(function(u,h){const m=ke(u),g=tt.now(),_=h.reduce(((D,V)=>D.add(V.key)),Me());let S,T;return m.persistence.runTransaction("Locally write mutations","readwrite",(D=>{let V=ai(),F=Me();return m.xs.getEntries(D,_).next((j=>{V=j,V.forEach(((U,$)=>{$.isValidDocument()||(F=F.add(U))}))})).next((()=>m.localDocuments.getOverlayedDocuments(D,V))).next((j=>{S=j;const U=[];for(const $ of h){const q=_b($,S.get($.key).overlayedDocument);q!=null&&U.push(new os($.key,q,P1(q.value.mapValue),Gn.exists(!0)))}return m.mutationQueue.addMutationBatch(D,g,U,h)})).next((j=>{T=j;const U=j.applyToLocalDocumentSet(S,F);return m.documentOverlayCache.saveOverlays(D,j.batchId,U)}))})).then((()=>({batchId:T.batchId,changes:z1(S)})))})(i.localStore,e);i.sharedClientState.addPendingMutation(o.batchId),(function(u,h,m){let g=u.du[u.currentUser.toKey()];g||(g=new ot(Ne)),g=g.insert(h,m),u.du[u.currentUser.toKey()]=g})(i,o.batchId,t),await ou(i,o.changes),await Hd(i.remoteStore)}catch(o){const a=Im(o,"Failed to persist write");t.reject(a)}}async function Aw(n,e){const t=ke(n);try{const i=await y2(t.localStore,e);e.targetChanges.forEach(((o,a)=>{const u=t.Au.get(a);u&&(He(o.addedDocuments.size+o.modifiedDocuments.size+o.removedDocuments.size<=1,22616),o.addedDocuments.size>0?u.hu=!0:o.modifiedDocuments.size>0?He(u.hu,14607):o.removedDocuments.size>0&&(He(u.hu,42227),u.hu=!1))})),await ou(t,i,e)}catch(i){await Ea(i)}}function Av(n,e,t){const i=ke(n);if(i.isPrimaryClient&&t===0||!i.isPrimaryClient&&t===1){const o=[];i.Tu.forEach(((a,u)=>{const h=u.view.va(e);h.snapshot&&o.push(h.snapshot)})),(function(u,h){const m=ke(u);m.onlineState=h;let g=!1;m.queries.forEach(((_,S)=>{for(const T of S.Sa)T.va(h)&&(g=!0)})),g&&km(m)})(i.eventManager,e),o.length&&i.Pu.H_(o),i.onlineState=e,i.isPrimaryClient&&i.sharedClientState.setOnlineState(e)}}async function oR(n,e,t){const i=ke(n);i.sharedClientState.updateQueryState(e,"rejected",t);const o=i.Au.get(e),a=o&&o.key;if(a){let u=new ot(ye.comparator);u=u.insert(a,$t.newNoDocument(a,Te.min()));const h=Me().add(a),m=new zd(Te.min(),new Map,new ot(Ne),u,h);await Aw(i,m),i.Ru=i.Ru.remove(a),i.Au.delete(e),bm(i)}else await bp(i.localStore,e,!1).then((()=>Pp(i,e,t))).catch(Ea)}async function aR(n,e){const t=ke(n),i=e.batch.batchId;try{const o=await g2(t.localStore,e);Rw(t,i,null),bw(t,i),t.sharedClientState.updateMutationState(i,"acknowledged"),await ou(t,o)}catch(o){await Ea(o)}}async function lR(n,e,t){const i=ke(n);try{const o=await(function(u,h){const m=ke(u);return m.persistence.runTransaction("Reject batch","readwrite-primary",(g=>{let _;return m.mutationQueue.lookupMutationBatch(g,h).next((S=>(He(S!==null,37113),_=S.keys(),m.mutationQueue.removeMutationBatch(g,S)))).next((()=>m.mutationQueue.performConsistencyCheck(g))).next((()=>m.documentOverlayCache.removeOverlaysForBatchId(g,_,h))).next((()=>m.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(g,_))).next((()=>m.localDocuments.getDocuments(g,_)))}))})(i.localStore,e);Rw(i,e,t),bw(i,e),i.sharedClientState.updateMutationState(e,"rejected",t),await ou(i,o)}catch(o){await Ea(o)}}function bw(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function Rw(n,e,t){const i=ke(n);let o=i.du[i.currentUser.toKey()];if(o){const a=o.get(e);a&&(t?a.reject(t):a.resolve(),o=o.remove(e)),i.du[i.currentUser.toKey()]=o}}function Pp(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const i of n.Eu.get(e))n.Tu.delete(i),t&&n.Pu.yu(i,t);n.Eu.delete(e),n.isPrimaryClient&&n.Vu.Gr(e).forEach((i=>{n.Vu.containsKey(i)||Cw(n,i)}))}function Cw(n,e){n.Iu.delete(e.path.canonicalString());const t=n.Ru.get(e);t!==null&&(wm(n.remoteStore,t),n.Ru=n.Ru.remove(e),n.Au.delete(t),bm(n))}function bv(n,e,t){for(const i of t)i instanceof Tw?(n.Vu.addReference(i.key,e),uR(n,i)):i instanceof Iw?(ce(Am,"Document no longer in limbo: "+i.key),n.Vu.removeReference(i.key,e),n.Vu.containsKey(i.key)||Cw(n,i.key)):Se(19791,{wu:i})}function uR(n,e){const t=e.key,i=t.path.canonicalString();n.Ru.get(t)||n.Iu.has(i)||(ce(Am,"New document in limbo: "+t),n.Iu.add(i),bm(n))}function bm(n){for(;n.Iu.size>0&&n.Ru.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new ye(Je.fromString(e)),i=n.fu.next();n.Au.set(i,new X2(t)),n.Ru=n.Ru.insert(t,i),mw(n.remoteStore,new Gi(Tr(Od(t.path)),i,"TargetPurposeLimboResolution",Nd.ce))}}async function ou(n,e,t){const i=ke(n),o=[],a=[],u=[];i.Tu.isEmpty()||(i.Tu.forEach(((h,m)=>{u.push(i.pu(m,e,t).then((g=>{var _;if((g||t)&&i.isPrimaryClient){const S=g?!g.fromCache:(_=t==null?void 0:t.targetChanges.get(m.targetId))==null?void 0:_.current;i.sharedClientState.updateQueryState(m.targetId,S?"current":"not-current")}if(g){o.push(g);const S=vm.Is(m.targetId,g);a.push(S)}})))})),await Promise.all(u),i.Pu.H_(o),await(async function(m,g){const _=ke(m);try{await _.persistence.runTransaction("notifyLocalViewChanges","readwrite",(S=>J.forEach(g,(T=>J.forEach(T.Ts,(D=>_.persistence.referenceDelegate.addReference(S,T.targetId,D))).next((()=>J.forEach(T.Es,(D=>_.persistence.referenceDelegate.removeReference(S,T.targetId,D)))))))))}catch(S){if(!Sa(S))throw S;ce(_m,"Failed to update sequence numbers: "+S)}for(const S of g){const T=S.targetId;if(!S.fromCache){const D=_.vs.get(T),V=D.snapshotVersion,F=D.withLastLimboFreeSnapshotVersion(V);_.vs=_.vs.insert(T,F)}}})(i.localStore,a))}async function cR(n,e){const t=ke(n);if(!t.currentUser.isEqual(e)){ce(Am,"User change. New user:",e.toKey());const i=await dw(t.localStore,e);t.currentUser=e,(function(a,u){a.mu.forEach((h=>{h.forEach((m=>{m.reject(new ae(Q.CANCELLED,u))}))})),a.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,i.removedBatchIds,i.addedBatchIds),await ou(t,i.Ns)}}function dR(n,e){const t=ke(n),i=t.Au.get(e);if(i&&i.hu)return Me().add(i.key);{let o=Me();const a=t.Eu.get(e);if(!a)return o;for(const u of a){const h=t.Tu.get(u);o=o.unionWith(h.view.nu)}return o}}function Pw(n){const e=ke(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Aw.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=dR.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=oR.bind(null,e),e.Pu.H_=G2.bind(null,e.eventManager),e.Pu.yu=Q2.bind(null,e.eventManager),e}function hR(n){const e=ke(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=aR.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=lR.bind(null,e),e}class hd{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Wd(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return m2(this.persistence,new h2,e.initialUser,this.serializer)}Cu(e){return new cw(ym.Vi,this.serializer)}Du(e){return new S2}async terminate(){var e,t;(e=this.gcScheduler)==null||e.stop(),(t=this.indexBackfillerScheduler)==null||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}hd.provider={build:()=>new hd};class fR extends hd{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){He(this.persistence.referenceDelegate instanceof cd,46915);const i=this.persistence.referenceDelegate.garbageCollector;return new Yb(i,e.asyncQueue,t)}Cu(e){const t=this.cacheSizeBytes!==void 0?sn.withCacheSize(this.cacheSizeBytes):sn.DEFAULT;return new cw((i=>cd.Vi(i,t)),this.serializer)}}class Dp{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=i=>Av(this.syncEngine,i,1),this.remoteStore.remoteSyncer.handleCredentialChange=cR.bind(null,this.syncEngine),await H2(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new K2})()}createDatastore(e){const t=Wd(e.databaseInfo.databaseId),i=A2(e.databaseInfo);return D2(e.authCredentials,e.appCheckCredentials,i,t)}createRemoteStore(e){return(function(i,o,a,u,h){return new N2(i,o,a,u,h)})(this.localStore,this.datastore,e.asyncQueue,(t=>Av(this.syncEngine,t,0)),(function(){return Ev.v()?new Ev:new x2})())}createSyncEngine(e,t){return(function(o,a,u,h,m,g,_){const S=new Z2(o,a,u,h,m,g);return _&&(S.gu=!0),S})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(o){const a=ke(o);ce($s,"RemoteStore shutting down."),a.Ia.add(5),await su(a),a.Aa.shutdown(),a.Va.set("Unknown")})(this.remoteStore),(e=this.datastore)==null||e.terminate(),(t=this.eventManager)==null||t.terminate()}}Dp.provider={build:()=>new Dp};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dw{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):oi("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const is="FirestoreClient";class pR{constructor(e,t,i,o,a){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=i,this._databaseInfo=o,this.user=Wt.UNAUTHENTICATED,this.clientId=om.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=a,this.authCredentials.start(i,(async u=>{ce(is,"Received user=",u.uid),await this.authCredentialListener(u),this.user=u})),this.appCheckCredentials.start(i,(u=>(ce(is,"Received new app check token=",u),this.appCheckCredentialListener(u,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Yi;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const i=Im(t,"Failed to shutdown persistence");e.reject(i)}})),e.promise}}async function Kf(n,e){n.asyncQueue.verifyOperationInProgress(),ce(is,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let i=t.initialUser;n.setCredentialChangeListener((async o=>{i.isEqual(o)||(await dw(e.localStore,o),i=o)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function Rv(n,e){n.asyncQueue.verifyOperationInProgress();const t=await mR(n);ce(is,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((i=>xv(e.remoteStore,i))),n.setAppCheckTokenChangeListener(((i,o)=>xv(e.remoteStore,o))),n._onlineComponents=e}async function mR(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){ce(is,"Using user provided OfflineComponentProvider");try{await Kf(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(o){return o.name==="FirebaseError"?o.code===Q.FAILED_PRECONDITION||o.code===Q.UNIMPLEMENTED:!(typeof DOMException<"u"&&o instanceof DOMException)||o.code===22||o.code===20||o.code===11})(t))throw t;Ws("Error using user provided cache. Falling back to memory cache: "+t),await Kf(n,new hd)}}else ce(is,"Using default OfflineComponentProvider"),await Kf(n,new fR(void 0));return n._offlineComponents}async function Fw(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(ce(is,"Using user provided OnlineComponentProvider"),await Rv(n,n._uninitializedComponentsProvider._online)):(ce(is,"Using default OnlineComponentProvider"),await Rv(n,new Dp))),n._onlineComponents}function gR(n){return Fw(n).then((e=>e.syncEngine))}async function Fp(n){const e=await Fw(n),t=e.eventManager;return t.onListen=eR.bind(null,e.syncEngine),t.onUnlisten=rR.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=tR.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=iR.bind(null,e.syncEngine),t}function yR(n,e,t,i){const o=new Dw(i),a=new xw(e,o,t);return n.asyncQueue.enqueueAndForget((async()=>Ew(await Fp(n),a))),()=>{o.Nu(),n.asyncQueue.enqueueAndForget((async()=>Sw(await Fp(n),a)))}}function vR(n,e,t={}){const i=new Yi;return n.asyncQueue.enqueueAndForget((async()=>(function(a,u,h,m,g){const _=new Dw({next:T=>{_.Nu(),u.enqueueAndForget((()=>Sw(a,S)));const D=T.docs.has(h);!D&&T.fromCache?g.reject(new ae(Q.UNAVAILABLE,"Failed to get document because the client is offline.")):D&&T.fromCache&&m&&m.source==="server"?g.reject(new ae(Q.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):g.resolve(T)},error:T=>g.reject(T)}),S=new xw(Od(h.path),_,{includeMetadataChanges:!0,qa:!0});return Ew(a,S)})(await Fp(n),n.asyncQueue,e,t,i))),i.promise}function _R(n,e){const t=new Yi;return n.asyncQueue.enqueueAndForget((async()=>sR(await gR(n),e,t))),t.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nw(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wR="ComponentProvider",Cv=new Map;function ER(n,e,t,i,o){return new BA(n,e,t,o.host,o.ssl,o.experimentalForceLongPolling,o.experimentalAutoDetectLongPolling,Nw(o.experimentalLongPollingOptions),o.useFetchStreams,o.isUsingEmulator,i)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mw="firestore.googleapis.com",Pv=!0;class Dv{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new ae(Q.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Mw,this.ssl=Pv}else this.host=e.host,this.ssl=e.ssl??Pv;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=uw;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Qb)throw new ae(Q.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}RA("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Nw(e.experimentalLongPollingOptions??{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new ae(Q.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new ae(Q.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new ae(Q.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(i,o){return i.timeoutSeconds===o.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class qd{constructor(e,t,i,o){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=i,this._app=o,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Dv({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new ae(Q.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new ae(Q.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Dv(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(i){if(!i)return new _A;switch(i.type){case"firstParty":return new xA(i.sessionIndex||"0",i.iamToken||null,i.authTokenFactory||null);case"provider":return i.client;default:throw new ae(Q.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const i=Cv.get(t);i&&(ce(wR,"Removing Datastore"),Cv.delete(t),i.terminate())})(this),Promise.resolve()}}function SR(n,e,t,i={}){var g;n=Kn(n,qd);const o=to(e),a=n._getSettings(),u={...a,emulatorOptions:n._getEmulatorOptions()},h=`${e}:${t}`;o&&nm(`https://${h}`),a.host!==Mw&&a.host!==h&&Ws("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const m={...a,host:h,ssl:o,emulatorOptions:i};if(!Us(m,u)&&(n._setSettings(m),i.mockUserToken)){let _,S;if(typeof i.mockUserToken=="string")_=i.mockUserToken,S=Wt.MOCK_USER;else{_=i1(i.mockUserToken,(g=n._app)==null?void 0:g.options.projectId);const T=i.mockUserToken.sub||i.mockUserToken.user_id;if(!T)throw new ae(Q.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");S=new Wt(T)}n._authCredentials=new wA(new _1(_,S))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oo{constructor(e,t,i){this.converter=t,this._query=i,this.type="query",this.firestore=e}withConverter(e){return new oo(this.firestore,e,this._query)}}class ut{constructor(e,t,i){this.converter=t,this._key=i,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Xi(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ut(this.firestore,e,this._key)}toJSON(){return{type:ut._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,i){if(nu(t,ut._jsonSchema))return new ut(e,i||null,new ye(Je.fromString(t.referencePath)))}}ut._jsonSchemaVersion="firestore/documentReference/1.0",ut._jsonSchema={type:St("string",ut._jsonSchemaVersion),referencePath:St("string")};class Xi extends oo{constructor(e,t,i){super(e,t,Od(i)),this._path=i,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ut(this.firestore,null,new ye(e))}withConverter(e){return new Xi(this.firestore,e,this._path)}}function li(n,e,...t){if(n=Ye(n),w1("collection","path",e),n instanceof qd){const i=Je.fromString(e,...t);return H0(i),new Xi(n,null,i)}{if(!(n instanceof ut||n instanceof Xi))throw new ae(Q.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const i=n._path.child(Je.fromString(e,...t));return H0(i),new Xi(n.firestore,null,i)}}function ln(n,e,...t){if(n=Ye(n),arguments.length===1&&(e=om.newId()),w1("doc","path",e),n instanceof qd){const i=Je.fromString(e,...t);return $0(i),new ut(n,null,new ye(i))}{if(!(n instanceof ut||n instanceof Xi))throw new ae(Q.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const i=n._path.child(Je.fromString(e,...t));return $0(i),new ut(n.firestore,n instanceof Xi?n.converter:null,new ye(i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fv="AsyncQueue";class Nv{constructor(e=Promise.resolve()){this.Yu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new fw(this,"async_queue_retry"),this._c=()=>{const i=qf();i&&ce(Fv,"Visibility state changed to "+i.visibilityState),this.M_.w_()},this.ac=e;const t=qf();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const t=qf();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));const t=new Yi;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Yu.push(e),this.lc())))}async lc(){if(this.Yu.length!==0){try{await this.Yu[0](),this.Yu.shift(),this.M_.reset()}catch(e){if(!Sa(e))throw e;ce(Fv,"Operation failed with retryable error: "+e)}this.Yu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){const t=this.ac.then((()=>(this.rc=!0,e().catch((i=>{throw this.nc=i,this.rc=!1,oi("INTERNAL UNHANDLED ERROR: ",Mv(i)),i})).then((i=>(this.rc=!1,i))))));return this.ac=t,t}enqueueAfterDelay(e,t,i){this.uc(),this.oc.indexOf(e)>-1&&(t=0);const o=Tm.createAndSchedule(this,e,t,i,(a=>this.hc(a)));return this.tc.push(o),o}uc(){this.nc&&Se(47125,{Pc:Mv(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ec(e){for(const t of this.tc)if(t.timerId===e)return!0;return!1}Ic(e){return this.Tc().then((()=>{this.tc.sort(((t,i)=>t.targetTimeMs-i.targetTimeMs));for(const t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}Rc(e){this.oc.push(e)}hc(e){const t=this.tc.indexOf(e);this.tc.splice(t,1)}}function Mv(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class Hs extends qd{constructor(e,t,i,o){super(e,t,i,o),this.type="firestore",this._queue=new Nv,this._persistenceKey=(o==null?void 0:o.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Nv(e),this._firestoreClient=void 0,await e}}}function xR(n,e){const t=typeof n=="object"?n:Dd(),i=typeof n=="string"?n:sd,o=no(t,"firestore").getImmediate({identifier:i});if(!o._initialized){const a=t1("firestore");a&&SR(o,...a)}return o}function Rm(n){if(n._terminated)throw new ae(Q.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||TR(n),n._firestoreClient}function TR(n){var i,o,a,u;const e=n._freezeSettings(),t=ER(n._databaseId,((i=n._app)==null?void 0:i.options.appId)||"",n._persistenceKey,(o=n._app)==null?void 0:o.options.apiKey,e);n._componentsProvider||(a=e.localCache)!=null&&a._offlineComponentProvider&&((u=e.localCache)!=null&&u._onlineComponentProvider)&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new pR(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(m){const g=m==null?void 0:m._online.build();return{_offline:m==null?void 0:m._offline.build(g),_online:g}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Dn(jt.fromBase64String(e))}catch(t){throw new ae(Q.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Dn(jt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Dn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(nu(e,Dn._jsonSchema))return Dn.fromBase64String(e.bytes)}}Dn._jsonSchemaVersion="firestore/bytes/1.0",Dn._jsonSchema={type:St("string",Dn._jsonSchemaVersion),bytes:St("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cm{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new ae(Q.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Mt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kd{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kr{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new ae(Q.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new ae(Q.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ne(this._lat,e._lat)||Ne(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:kr._jsonSchemaVersion}}static fromJSON(e){if(nu(e,kr._jsonSchema))return new kr(e.latitude,e.longitude)}}kr._jsonSchemaVersion="firestore/geoPoint/1.0",kr._jsonSchema={type:St("string",kr._jsonSchemaVersion),latitude:St("number"),longitude:St("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qn{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(i,o){if(i.length!==o.length)return!1;for(let a=0;a<i.length;++a)if(i[a]!==o[a])return!1;return!0})(this._values,e._values)}toJSON(){return{type:Qn._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(nu(e,Qn._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new Qn(e.vectorValues);throw new ae(Q.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Qn._jsonSchemaVersion="firestore/vectorValue/1.0",Qn._jsonSchema={type:St("string",Qn._jsonSchemaVersion),vectorValues:St("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IR=/^__.*__$/;class kR{constructor(e,t,i){this.data=e,this.fieldMask=t,this.fieldTransforms=i}toMutation(e,t){return this.fieldMask!==null?new os(e,this.data,this.fieldMask,t,this.fieldTransforms):new ru(e,this.data,t,this.fieldTransforms)}}class jw{constructor(e,t,i){this.data=e,this.fieldMask=t,this.fieldTransforms=i}toMutation(e,t){return new os(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Ow(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Se(40011,{dataSource:n})}}class Pm{constructor(e,t,i,o,a,u){this.settings=e,this.databaseId=t,this.serializer=i,this.ignoreUndefinedProperties=o,a===void 0&&this.Ac(),this.fieldTransforms=a||[],this.fieldMask=u||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}i(e){return new Pm({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}dc(e){var o;const t=(o=this.path)==null?void 0:o.child(e),i=this.i({path:t,arrayElement:!1});return i.mc(e),i}fc(e){var o;const t=(o=this.path)==null?void 0:o.child(e),i=this.i({path:t,arrayElement:!1});return i.Ac(),i}gc(e){return this.i({path:void 0,arrayElement:!0})}yc(e){return fd(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.mc(this.path.get(e))}mc(e){if(e.length===0)throw this.yc("Document fields must not be empty");if(Ow(this.dataSource)&&IR.test(e))throw this.yc('Document fields cannot begin and end with "__"')}}class AR{constructor(e,t,i){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=i||Wd(e)}I(e,t,i,o=!1){return new Pm({dataSource:e,methodName:t,targetDoc:i,path:Mt.emptyPath(),arrayElement:!1,hasConverter:o},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Gd(n){const e=n._freezeSettings(),t=Wd(n._databaseId);return new AR(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Lw(n,e,t,i,o,a={}){const u=n.I(a.merge||a.mergeFields?2:0,e,t,o);Fm("Data must be an object, but it was:",u,i);const h=Vw(i,u);let m,g;if(a.merge)m=new wn(u.fieldMask),g=u.fieldTransforms;else if(a.mergeFields){const _=[];for(const S of a.mergeFields){const T=qs(e,S,t);if(!u.contains(T))throw new ae(Q.INVALID_ARGUMENT,`Field '${T}' is specified in your field mask but missing from your input data.`);zw(_,T)||_.push(T)}m=new wn(_),g=u.fieldTransforms.filter((S=>m.covers(S.field)))}else m=null,g=u.fieldTransforms;return new kR(new on(h),m,g)}class Qd extends Kd{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.yc(`${this._methodName}() can only appear at the top level of your update data`):e.yc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Qd}}class Dm extends Kd{_toFieldTransform(e){return new mb(e.path,new $l)}isEqual(e){return e instanceof Dm}}function bR(n,e,t,i){const o=n.I(1,e,t);Fm("Data must be an object, but it was:",o,i);const a=[],u=on.empty();ss(i,((m,g)=>{const _=Uw(e,m,t);g=Ye(g);const S=o.fc(_);if(g instanceof Qd)a.push(_);else{const T=au(g,S);T!=null&&(a.push(_),u.set(_,T))}}));const h=new wn(a);return new jw(u,h,o.fieldTransforms)}function RR(n,e,t,i,o,a){const u=n.I(1,e,t),h=[qs(e,i,t)],m=[o];if(a.length%2!=0)throw new ae(Q.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let T=0;T<a.length;T+=2)h.push(qs(e,a[T])),m.push(a[T+1]);const g=[],_=on.empty();for(let T=h.length-1;T>=0;--T)if(!zw(g,h[T])){const D=h[T];let V=m[T];V=Ye(V);const F=u.fc(D);if(V instanceof Qd)g.push(D);else{const j=au(V,F);j!=null&&(g.push(D),_.set(D,j))}}const S=new wn(g);return new jw(_,S,u.fieldTransforms)}function CR(n,e,t,i=!1){return au(t,n.I(i?4:3,e))}function au(n,e){if(Bw(n=Ye(n)))return Fm("Unsupported field value:",e,n),Vw(n,e);if(n instanceof Kd)return(function(i,o){if(!Ow(o.dataSource))throw o.yc(`${i._methodName}() can only be used with update() and set()`);if(!o.path)throw o.yc(`${i._methodName}() is not currently supported inside arrays`);const a=i._toFieldTransform(o);a&&o.fieldTransforms.push(a)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.yc("Nested arrays are not supported");return(function(i,o){const a=[];let u=0;for(const h of i){let m=au(h,o.gc(u));m==null&&(m={nullValue:"NULL_VALUE"}),a.push(m),u++}return{arrayValue:{values:a}}})(n,e)}return(function(i,o){if((i=Ye(i))===null)return{nullValue:"NULL_VALUE"};if(typeof i=="number")return hb(o.serializer,i);if(typeof i=="boolean")return{booleanValue:i};if(typeof i=="string")return{stringValue:i};if(i instanceof Date){const a=tt.fromDate(i);return{timestampValue:ud(o.serializer,a)}}if(i instanceof tt){const a=new tt(i.seconds,1e3*Math.floor(i.nanoseconds/1e3));return{timestampValue:ud(o.serializer,a)}}if(i instanceof kr)return{geoPointValue:{latitude:i.latitude,longitude:i.longitude}};if(i instanceof Dn)return{bytesValue:tw(o.serializer,i._byteString)};if(i instanceof ut){const a=o.databaseId,u=i.firestore._databaseId;if(!u.isEqual(a))throw o.yc(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${a.projectId}/${a.database}`);return{referenceValue:mm(i.firestore._databaseId||o.databaseId,i._key.path)}}if(i instanceof Qn)return(function(u,h){const m=u instanceof Qn?u.toArray():u;return{mapValue:{fields:{[R1]:{stringValue:C1},[od]:{arrayValue:{values:m.map((_=>{if(typeof _!="number")throw h.yc("VectorValues must only contain numeric values.");return hm(h.serializer,_)}))}}}}}})(i,o);if(lw(i))return i._toProto(o.serializer);throw o.yc(`Unsupported field value: ${Fd(i)}`)})(n,e)}function Vw(n,e){const t={};return x1(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ss(n,((i,o)=>{const a=au(o,e.dc(i));a!=null&&(t[i]=a)})),{mapValue:{fields:t}}}function Bw(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof tt||n instanceof kr||n instanceof Dn||n instanceof ut||n instanceof Kd||n instanceof Qn||lw(n))}function Fm(n,e,t){if(!Bw(t)||!E1(t)){const i=Fd(t);throw i==="an object"?e.yc(n+" a custom object"):e.yc(n+" "+i)}}function qs(n,e,t){if((e=Ye(e))instanceof Cm)return e._internalPath;if(typeof e=="string")return Uw(n,e);throw fd("Field path arguments must be of type string or ",n,!1,void 0,t)}const PR=new RegExp("[~\\*/\\[\\]]");function Uw(n,e,t){if(e.search(PR)>=0)throw fd(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Cm(...e.split("."))._internalPath}catch{throw fd(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function fd(n,e,t,i,o){const a=i&&!i.isEmpty(),u=o!==void 0;let h=`Function ${e}() called with invalid data`;t&&(h+=" (via `toFirestore()`)"),h+=". ";let m="";return(a||u)&&(m+=" (found",a&&(m+=` in field ${i}`),u&&(m+=` in document ${o}`),m+=")"),new ae(Q.INVALID_ARGUMENT,h+n+m)}function zw(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DR{convertValue(e,t="none"){switch(ns(e)){case 0:return null;case 1:return e.booleanValue;case 2:return gt(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(ts(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Se(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const i={};return ss(e,((o,a)=>{i[o]=this.convertValue(a,t)})),i}convertVectorValue(e){var i,o,a;const t=(a=(o=(i=e.fields)==null?void 0:i[od].arrayValue)==null?void 0:o.values)==null?void 0:a.map((u=>gt(u.doubleValue)));return new Qn(t)}convertGeoPoint(e){return new kr(gt(e.latitude),gt(e.longitude))}convertArray(e,t){return(e.values||[]).map((i=>this.convertValue(i,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const i=jd(e);return i==null?null:this.convertValue(i,t);case"estimate":return this.convertTimestamp(Bl(e));default:return null}}convertTimestamp(e){const t=es(e);return new tt(t.seconds,t.nanos)}convertDocumentKey(e,t){const i=Je.fromString(e);He(aw(i),9688,{name:e});const o=new Ul(i.get(1),i.get(3)),a=new ye(i.popFirst(5));return o.isEqual(t)||oi(`Document ${a} contains a document reference within a different database (${o.projectId}/${o.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),a}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ww extends DR{constructor(e){super(),this.firestore=e}convertBytes(e){return new Dn(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new ut(this.firestore,null,t)}}function Zn(){return new Dm("serverTimestamp")}const jv="@firebase/firestore",Ov="4.14.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lv(n){return(function(t,i){if(typeof t!="object"||t===null)return!1;const o=t;for(const a of i)if(a in o&&typeof o[a]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $w{constructor(e,t,i,o,a){this._firestore=e,this._userDataWriter=t,this._key=i,this._document=o,this._converter=a}get id(){return this._key.path.lastSegment()}get ref(){return new ut(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new FR(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){var e;return((e=this._document)==null?void 0:e.data.clone().value.mapValue.fields)??void 0}get(e){if(this._document){const t=this._document.data.field(qs("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class FR extends $w{data(){return super.data()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function NR(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new ae(Q.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Nm{}class Hw extends Nm{}function Ks(n,e,...t){let i=[];e instanceof Nm&&i.push(e),i=i.concat(t),(function(a){const u=a.filter((m=>m instanceof Mm)).length,h=a.filter((m=>m instanceof Jd)).length;if(u>1||u>0&&h>0)throw new ae(Q.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(i);for(const o of i)n=o._apply(n);return n}class Jd extends Hw{constructor(e,t,i){super(),this._field=e,this._op=t,this._value=i,this.type="where"}static _create(e,t,i){return new Jd(e,t,i)}_apply(e){const t=this._parse(e);return qw(e._query,t),new oo(e.firestore,e.converter,Sp(e._query,t))}_parse(e){const t=Gd(e.firestore);return(function(a,u,h,m,g,_,S){let T;if(g.isKeyField()){if(_==="array-contains"||_==="array-contains-any")throw new ae(Q.INVALID_ARGUMENT,`Invalid Query. You can't perform '${_}' queries on documentId().`);if(_==="in"||_==="not-in"){Bv(S,_);const V=[];for(const F of S)V.push(Vv(m,a,F));T={arrayValue:{values:V}}}else T=Vv(m,a,S)}else _!=="in"&&_!=="not-in"&&_!=="array-contains-any"||Bv(S,_),T=CR(h,u,S,_==="in"||_==="not-in");return Et.create(g,_,T)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Np(n,e,t){const i=e,o=qs("where",n);return Jd._create(o,i,t)}class Mm extends Nm{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Mm(e,t)}_parse(e){const t=this._queryConstraints.map((i=>i._parse(e))).filter((i=>i.getFilters().length>0));return t.length===1?t[0]:Xn.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(o,a){let u=o;const h=a.getFlattenedFilters();for(const m of h)qw(u,m),u=Sp(u,m)})(e._query,t),new oo(e.firestore,e.converter,Sp(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class jm extends Hw{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new jm(e,t)}_apply(e){const t=(function(o,a,u){if(o.startAt!==null)throw new ae(Q.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(o.endAt!==null)throw new ae(Q.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Wl(a,u)})(e._query,this._field,this._direction);return new oo(e.firestore,e.converter,ib(e._query,t))}}function Om(n,e="asc"){const t=e,i=qs("orderBy",n);return jm._create(i,t)}function Vv(n,e,t){if(typeof(t=Ye(t))=="string"){if(t==="")throw new ae(Q.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!L1(e)&&t.indexOf("/")!==-1)throw new ae(Q.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const i=e.path.child(Je.fromString(t));if(!ye.isDocumentKey(i))throw new ae(Q.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${i}' is not because it has an odd number of segments (${i.length}).`);return Z0(n,new ye(i))}if(t instanceof ut)return Z0(n,t._key);throw new ae(Q.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Fd(t)}.`)}function Bv(n,e){if(!Array.isArray(n)||n.length===0)throw new ae(Q.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function qw(n,e){const t=(function(o,a){for(const u of o)for(const h of u.getFlattenedFilters())if(a.indexOf(h.op)>=0)return h.op;return null})(n.filters,(function(o){switch(o){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new ae(Q.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new ae(Q.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}function Kw(n,e,t){let i;return i=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,i}class Cl{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Vs extends $w{constructor(e,t,i,o,a,u){super(e,t,i,o,u),this._firestore=e,this._firestoreImpl=e,this.metadata=a}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Kc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const i=this._document.data.field(qs("DocumentSnapshot.get",e));if(i!==null)return this._userDataWriter.convertValue(i,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new ae(Q.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=Vs._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}Vs._jsonSchemaVersion="firestore/documentSnapshot/1.0",Vs._jsonSchema={type:St("string",Vs._jsonSchemaVersion),bundleSource:St("string","DocumentSnapshot"),bundleName:St("string"),bundle:St("string")};class Kc extends Vs{data(e={}){return super.data(e)}}class la{constructor(e,t,i,o){this._firestore=e,this._userDataWriter=t,this._snapshot=o,this.metadata=new Cl(o.hasPendingWrites,o.fromCache),this.query=i}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((i=>{e.call(t,new Kc(this._firestore,this._userDataWriter,i.key,i,new Cl(this._snapshot.mutatedKeys.has(i.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new ae(Q.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(o,a){if(o._snapshot.oldDocs.isEmpty()){let u=0;return o._snapshot.docChanges.map((h=>{const m=new Kc(o._firestore,o._userDataWriter,h.doc.key,h.doc,new Cl(o._snapshot.mutatedKeys.has(h.doc.key),o._snapshot.fromCache),o.query.converter);return h.doc,{type:"added",doc:m,oldIndex:-1,newIndex:u++}}))}{let u=o._snapshot.oldDocs;return o._snapshot.docChanges.filter((h=>a||h.type!==3)).map((h=>{const m=new Kc(o._firestore,o._userDataWriter,h.doc.key,h.doc,new Cl(o._snapshot.mutatedKeys.has(h.doc.key),o._snapshot.fromCache),o.query.converter);let g=-1,_=-1;return h.type!==0&&(g=u.indexOf(h.doc.key),u=u.delete(h.doc.key)),h.type!==1&&(u=u.add(h.doc),_=u.indexOf(h.doc.key)),{type:MR(h.type),doc:m,oldIndex:g,newIndex:_}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new ae(Q.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=la._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=om.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],i=[],o=[];return this.docs.forEach((a=>{a._document!==null&&(t.push(a._document),i.push(this._userDataWriter.convertObjectMap(a._document.data.value.mapValue.fields,"previous")),o.push(a.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function MR(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Se(61501,{type:n})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */la._jsonSchemaVersion="firestore/querySnapshot/1.0",la._jsonSchema={type:St("string",la._jsonSchemaVersion),bundleSource:St("string","QuerySnapshot"),bundleName:St("string"),bundle:St("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ia(n){n=Kn(n,ut);const e=Kn(n.firestore,Hs),t=Rm(e);return vR(t,n._key).then((i=>Gw(e,n,i)))}function pd(n,e,t){n=Kn(n,ut);const i=Kn(n.firestore,Hs),o=Kw(n.converter,e,t),a=Gd(i);return Lm(i,[Lw(a,"setDoc",n._key,o,n.converter!==null,t).toMutation(n._key,Gn.none())])}function lu(n,e,t,...i){n=Kn(n,ut);const o=Kn(n.firestore,Hs),a=Gd(o);let u;return u=typeof(e=Ye(e))=="string"||e instanceof Cm?RR(a,"updateDoc",n._key,e,t,i):bR(a,"updateDoc",n._key,e),Lm(o,[u.toMutation(n._key,Gn.exists(!0))])}function jR(n,e){const t=Kn(n.firestore,Hs),i=ln(n),o=Kw(n.converter,e),a=Gd(n.firestore);return Lm(t,[Lw(a,"addDoc",i._key,o,n.converter!==null,{}).toMutation(i._key,Gn.exists(!1))]).then((()=>i))}function ui(n,...e){var g,_,S;n=Ye(n);let t={includeMetadataChanges:!1,source:"default"},i=0;typeof e[i]!="object"||Lv(e[i])||(t=e[i++]);const o={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(Lv(e[i])){const T=e[i];e[i]=(g=T.next)==null?void 0:g.bind(T),e[i+1]=(_=T.error)==null?void 0:_.bind(T),e[i+2]=(S=T.complete)==null?void 0:S.bind(T)}let a,u,h;if(n instanceof ut)u=Kn(n.firestore,Hs),h=Od(n._key.path),a={next:T=>{e[i]&&e[i](Gw(u,n,T))},error:e[i+1],complete:e[i+2]};else{const T=Kn(n,oo);u=Kn(T.firestore,Hs),h=T._query;const D=new Ww(u);a={next:V=>{e[i]&&e[i](new la(u,D,T,V))},error:e[i+1],complete:e[i+2]},NR(n._query)}const m=Rm(u);return yR(m,h,o,a)}function Lm(n,e){const t=Rm(n);return _R(t,e)}function Gw(n,e,t){const i=t.docs.get(e._key),o=new Ww(n);return new Vs(n,o,e._key,i,new Cl(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){vA(ro),Yn(new Nn("firestore",((i,{instanceIdentifier:o,options:a})=>{const u=i.getProvider("app").getImmediate(),h=new Hs(new EA(i.getProvider("auth-internal")),new TA(u,i.getProvider("app-check-internal")),UA(u,o),u);return a={useFetchStreams:t,...a},h._setSettings(a),h}),"PUBLIC").setMultipleInstances(!0)),an(jv,Ov,e),an(jv,Ov,"esm2020")})();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qw="firebasestorage.googleapis.com",Jw="storageBucket",OR=120*1e3,LR=600*1e3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ht extends nr{constructor(e,t,i=0){super(Gf(e),`Firebase Storage: ${t} (${Gf(e)})`),this.status_=i,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,ht.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return Gf(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var ct;(function(n){n.UNKNOWN="unknown",n.OBJECT_NOT_FOUND="object-not-found",n.BUCKET_NOT_FOUND="bucket-not-found",n.PROJECT_NOT_FOUND="project-not-found",n.QUOTA_EXCEEDED="quota-exceeded",n.UNAUTHENTICATED="unauthenticated",n.UNAUTHORIZED="unauthorized",n.UNAUTHORIZED_APP="unauthorized-app",n.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",n.INVALID_CHECKSUM="invalid-checksum",n.CANCELED="canceled",n.INVALID_EVENT_NAME="invalid-event-name",n.INVALID_URL="invalid-url",n.INVALID_DEFAULT_BUCKET="invalid-default-bucket",n.NO_DEFAULT_BUCKET="no-default-bucket",n.CANNOT_SLICE_BLOB="cannot-slice-blob",n.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",n.NO_DOWNLOAD_URL="no-download-url",n.INVALID_ARGUMENT="invalid-argument",n.INVALID_ARGUMENT_COUNT="invalid-argument-count",n.APP_DELETED="app-deleted",n.INVALID_ROOT_OPERATION="invalid-root-operation",n.INVALID_FORMAT="invalid-format",n.INTERNAL_ERROR="internal-error",n.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(ct||(ct={}));function Gf(n){return"storage/"+n}function Vm(){const n="An unknown error occurred, please check the error payload for server response.";return new ht(ct.UNKNOWN,n)}function VR(n){return new ht(ct.OBJECT_NOT_FOUND,"Object '"+n+"' does not exist.")}function BR(n){return new ht(ct.QUOTA_EXCEEDED,"Quota for bucket '"+n+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function UR(){const n="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new ht(ct.UNAUTHENTICATED,n)}function zR(){return new ht(ct.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function WR(n){return new ht(ct.UNAUTHORIZED,"User does not have permission to access '"+n+"'.")}function $R(){return new ht(ct.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function HR(){return new ht(ct.CANCELED,"User canceled the upload/download.")}function qR(n){return new ht(ct.INVALID_URL,"Invalid URL '"+n+"'.")}function KR(n){return new ht(ct.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+n+"'.")}function GR(){return new ht(ct.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+Jw+"' property when initializing the app?")}function QR(){return new ht(ct.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function JR(){return new ht(ct.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function YR(n){return new ht(ct.UNSUPPORTED_ENVIRONMENT,`${n} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function Mp(n){return new ht(ct.INVALID_ARGUMENT,n)}function Yw(){return new ht(ct.APP_DELETED,"The Firebase app was deleted.")}function XR(n){return new ht(ct.INVALID_ROOT_OPERATION,"The operation '"+n+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function Ml(n,e){return new ht(ct.INVALID_FORMAT,"String does not match format '"+n+"': "+e)}function Tl(n){throw new ht(ct.INTERNAL_ERROR,"Internal error: "+n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class En{constructor(e,t){this.bucket=e,this.path_=t}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,t){let i;try{i=En.makeFromUrl(e,t)}catch{return new En(e,"")}if(i.path==="")return i;throw KR(e)}static makeFromUrl(e,t){let i=null;const o="([A-Za-z0-9.\\-_]+)";function a(Y){Y.path.charAt(Y.path.length-1)==="/"&&(Y.path_=Y.path_.slice(0,-1))}const u="(/(.*))?$",h=new RegExp("^gs://"+o+u,"i"),m={bucket:1,path:3};function g(Y){Y.path_=decodeURIComponent(Y.path)}const _="v[A-Za-z0-9_]+",S=t.replace(/[.]/g,"\\."),T="(/([^?#]*).*)?$",D=new RegExp(`^https?://${S}/${_}/b/${o}/o${T}`,"i"),V={bucket:1,path:3},F=t===Qw?"(?:storage.googleapis.com|storage.cloud.google.com)":t,j="([^?#]*)",U=new RegExp(`^https?://${F}/${o}/${j}`,"i"),q=[{regex:h,indices:m,postModify:a},{regex:D,indices:V,postModify:g},{regex:U,indices:{bucket:1,path:2},postModify:g}];for(let Y=0;Y<q.length;Y++){const oe=q[Y],re=oe.regex.exec(e);if(re){const I=re[oe.indices.bucket];let k=re[oe.indices.path];k||(k=""),i=new En(I,k),oe.postModify(i);break}}if(i==null)throw qR(e);return i}}class ZR{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eC(n,e,t){let i=1,o=null,a=null,u=!1,h=0;function m(){return h===2}let g=!1;function _(...j){g||(g=!0,e.apply(null,j))}function S(j){o=setTimeout(()=>{o=null,n(D,m())},j)}function T(){a&&clearTimeout(a)}function D(j,...U){if(g){T();return}if(j){T(),_.call(null,j,...U);return}if(m()||u){T(),_.call(null,j,...U);return}i<64&&(i*=2);let q;h===1?(h=2,q=0):q=(i+Math.random())*1e3,S(q)}let V=!1;function F(j){V||(V=!0,T(),!g&&(o!==null?(j||(h=2),clearTimeout(o),S(0)):j||(h=1)))}return S(0),a=setTimeout(()=>{u=!0,F(!0)},t),F}function tC(n){n(!1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nC(n){return n!==void 0}function rC(n){return typeof n=="object"&&!Array.isArray(n)}function Bm(n){return typeof n=="string"||n instanceof String}function Uv(n){return Um()&&n instanceof Blob}function Um(){return typeof Blob<"u"}function zv(n,e,t,i){if(i<e)throw Mp(`Invalid value for '${n}'. Expected ${e} or greater.`);if(i>t)throw Mp(`Invalid value for '${n}'. Expected ${t} or less.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zm(n,e,t){let i=e;return t==null&&(i=`https://${e}`),`${t}://${i}/v0${n}`}function Xw(n){const e=encodeURIComponent;let t="?";for(const i in n)if(n.hasOwnProperty(i)){const o=e(i)+"="+e(n[i]);t=t+o+"&"}return t=t.slice(0,-1),t}var Bs;(function(n){n[n.NO_ERROR=0]="NO_ERROR",n[n.NETWORK_ERROR=1]="NETWORK_ERROR",n[n.ABORT=2]="ABORT"})(Bs||(Bs={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iC(n,e){const t=n>=500&&n<600,o=[408,429].indexOf(n)!==-1,a=e.indexOf(n)!==-1;return t||o||a}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sC{constructor(e,t,i,o,a,u,h,m,g,_,S,T=!0,D=!1){this.url_=e,this.method_=t,this.headers_=i,this.body_=o,this.successCodes_=a,this.additionalRetryCodes_=u,this.callback_=h,this.errorCallback_=m,this.timeout_=g,this.progressCallback_=_,this.connectionFactory_=S,this.retry=T,this.isUsingEmulator=D,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((V,F)=>{this.resolve_=V,this.reject_=F,this.start_()})}start_(){const e=(i,o)=>{if(o){i(!1,new Mc(!1,null,!0));return}const a=this.connectionFactory_();this.pendingConnection_=a;const u=h=>{const m=h.loaded,g=h.lengthComputable?h.total:-1;this.progressCallback_!==null&&this.progressCallback_(m,g)};this.progressCallback_!==null&&a.addUploadProgressListener(u),a.send(this.url_,this.method_,this.isUsingEmulator,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&a.removeUploadProgressListener(u),this.pendingConnection_=null;const h=a.getErrorCode()===Bs.NO_ERROR,m=a.getStatus();if(!h||iC(m,this.additionalRetryCodes_)&&this.retry){const _=a.getErrorCode()===Bs.ABORT;i(!1,new Mc(!1,null,_));return}const g=this.successCodes_.indexOf(m)!==-1;i(!0,new Mc(g,a))})},t=(i,o)=>{const a=this.resolve_,u=this.reject_,h=o.connection;if(o.wasSuccessCode)try{const m=this.callback_(h,h.getResponse());nC(m)?a(m):a()}catch(m){u(m)}else if(h!==null){const m=Vm();m.serverResponse=h.getErrorText(),this.errorCallback_?u(this.errorCallback_(h,m)):u(m)}else if(o.canceled){const m=this.appDelete_?Yw():HR();u(m)}else{const m=$R();u(m)}};this.canceled_?t(!1,new Mc(!1,null,!0)):this.backoffId_=eC(e,t,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&tC(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class Mc{constructor(e,t,i){this.wasSuccessCode=e,this.connection=t,this.canceled=!!i}}function oC(n,e){e!==null&&e.length>0&&(n.Authorization="Firebase "+e)}function aC(n,e){n["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function lC(n,e){e&&(n["X-Firebase-GMPID"]=e)}function uC(n,e){e!==null&&(n["X-Firebase-AppCheck"]=e)}function cC(n,e,t,i,o,a,u=!0,h=!1){const m=Xw(n.urlParams),g=n.url+m,_=Object.assign({},n.headers);return lC(_,e),oC(_,t),aC(_,a),uC(_,i),new sC(g,n.method,_,n.body,n.successCodes,n.additionalRetryCodes,n.handler,n.errorHandler,n.timeout,n.progressCallback,o,u,h)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dC(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function hC(...n){const e=dC();if(e!==void 0){const t=new e;for(let i=0;i<n.length;i++)t.append(n[i]);return t.getBlob()}else{if(Um())return new Blob(n);throw new ht(ct.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function fC(n,e,t){return n.webkitSlice?n.webkitSlice(e,t):n.mozSlice?n.mozSlice(e,t):n.slice?n.slice(e,t):null}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pC(n){if(typeof atob>"u")throw YR("base-64");return atob(n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sr={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"};class Qf{constructor(e,t){this.data=e,this.contentType=t||null}}function mC(n,e){switch(n){case Sr.RAW:return new Qf(Zw(e));case Sr.BASE64:case Sr.BASE64URL:return new Qf(eE(n,e));case Sr.DATA_URL:return new Qf(yC(e),vC(e))}throw Vm()}function Zw(n){const e=[];for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);if(i<=127)e.push(i);else if(i<=2047)e.push(192|i>>6,128|i&63);else if((i&64512)===55296)if(!(t<n.length-1&&(n.charCodeAt(t+1)&64512)===56320))e.push(239,191,189);else{const a=i,u=n.charCodeAt(++t);i=65536|(a&1023)<<10|u&1023,e.push(240|i>>18,128|i>>12&63,128|i>>6&63,128|i&63)}else(i&64512)===56320?e.push(239,191,189):e.push(224|i>>12,128|i>>6&63,128|i&63)}return new Uint8Array(e)}function gC(n){let e;try{e=decodeURIComponent(n)}catch{throw Ml(Sr.DATA_URL,"Malformed data URL.")}return Zw(e)}function eE(n,e){switch(n){case Sr.BASE64:{const o=e.indexOf("-")!==-1,a=e.indexOf("_")!==-1;if(o||a)throw Ml(n,"Invalid character '"+(o?"-":"_")+"' found: is it base64url encoded?");break}case Sr.BASE64URL:{const o=e.indexOf("+")!==-1,a=e.indexOf("/")!==-1;if(o||a)throw Ml(n,"Invalid character '"+(o?"+":"/")+"' found: is it base64 encoded?");e=e.replace(/-/g,"+").replace(/_/g,"/");break}}let t;try{t=pC(e)}catch(o){throw o.message.includes("polyfill")?o:Ml(n,"Invalid character found")}const i=new Uint8Array(t.length);for(let o=0;o<t.length;o++)i[o]=t.charCodeAt(o);return i}class tE{constructor(e){this.base64=!1,this.contentType=null;const t=e.match(/^data:([^,]+)?,/);if(t===null)throw Ml(Sr.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");const i=t[1]||null;i!=null&&(this.base64=_C(i,";base64"),this.contentType=this.base64?i.substring(0,i.length-7):i),this.rest=e.substring(e.indexOf(",")+1)}}function yC(n){const e=new tE(n);return e.base64?eE(Sr.BASE64,e.rest):gC(e.rest)}function vC(n){return new tE(n).contentType}function _C(n,e){return n.length>=e.length?n.substring(n.length-e.length)===e:!1}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wi{constructor(e,t){let i=0,o="";Uv(e)?(this.data_=e,i=e.size,o=e.type):e instanceof ArrayBuffer?(t?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),i=this.data_.length):e instanceof Uint8Array&&(t?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),i=e.length),this.size_=i,this.type_=o}size(){return this.size_}type(){return this.type_}slice(e,t){if(Uv(this.data_)){const i=this.data_,o=fC(i,e,t);return o===null?null:new Wi(o)}else{const i=new Uint8Array(this.data_.buffer,e,t-e);return new Wi(i,!0)}}static getBlob(...e){if(Um()){const t=e.map(i=>i instanceof Wi?i.data_:i);return new Wi(hC.apply(null,t))}else{const t=e.map(u=>Bm(u)?mC(Sr.RAW,u).data:u.data_);let i=0;t.forEach(u=>{i+=u.byteLength});const o=new Uint8Array(i);let a=0;return t.forEach(u=>{for(let h=0;h<u.length;h++)o[a++]=u[h]}),new Wi(o,!0)}}uploadData(){return this.data_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nE(n){let e;try{e=JSON.parse(n)}catch{return null}return rC(e)?e:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wC(n){if(n.length===0)return null;const e=n.lastIndexOf("/");return e===-1?"":n.slice(0,e)}function EC(n,e){const t=e.split("/").filter(i=>i.length>0).join("/");return n.length===0?t:n+"/"+t}function rE(n){const e=n.lastIndexOf("/",n.length-2);return e===-1?n:n.slice(e+1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SC(n,e){return e}class Yt{constructor(e,t,i,o){this.server=e,this.local=t||e,this.writable=!!i,this.xform=o||SC}}let jc=null;function xC(n){return!Bm(n)||n.length<2?n:rE(n)}function iE(){if(jc)return jc;const n=[];n.push(new Yt("bucket")),n.push(new Yt("generation")),n.push(new Yt("metageneration")),n.push(new Yt("name","fullPath",!0));function e(a,u){return xC(u)}const t=new Yt("name");t.xform=e,n.push(t);function i(a,u){return u!==void 0?Number(u):u}const o=new Yt("size");return o.xform=i,n.push(o),n.push(new Yt("timeCreated")),n.push(new Yt("updated")),n.push(new Yt("md5Hash",null,!0)),n.push(new Yt("cacheControl",null,!0)),n.push(new Yt("contentDisposition",null,!0)),n.push(new Yt("contentEncoding",null,!0)),n.push(new Yt("contentLanguage",null,!0)),n.push(new Yt("contentType",null,!0)),n.push(new Yt("metadata","customMetadata",!0)),jc=n,jc}function TC(n,e){function t(){const i=n.bucket,o=n.fullPath,a=new En(i,o);return e._makeStorageReference(a)}Object.defineProperty(n,"ref",{get:t})}function IC(n,e,t){const i={};i.type="file";const o=t.length;for(let a=0;a<o;a++){const u=t[a];i[u.local]=u.xform(i,e[u.server])}return TC(i,n),i}function sE(n,e,t){const i=nE(e);return i===null?null:IC(n,i,t)}function kC(n,e,t,i){const o=nE(e);if(o===null||!Bm(o.downloadTokens))return null;const a=o.downloadTokens;if(a.length===0)return null;const u=encodeURIComponent;return a.split(",").map(g=>{const _=n.bucket,S=n.fullPath,T="/b/"+u(_)+"/o/"+u(S),D=zm(T,t,i),V=Xw({alt:"media",token:g});return D+V})[0]}function AC(n,e){const t={},i=e.length;for(let o=0;o<i;o++){const a=e[o];a.writable&&(t[a.server]=n[a.local])}return JSON.stringify(t)}class oE{constructor(e,t,i,o){this.url=e,this.method=t,this.handler=i,this.timeout=o,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aE(n){if(!n)throw Vm()}function bC(n,e){function t(i,o){const a=sE(n,o,e);return aE(a!==null),a}return t}function RC(n,e){function t(i,o){const a=sE(n,o,e);return aE(a!==null),kC(a,o,n.host,n._protocol)}return t}function lE(n){function e(t,i){let o;return t.getStatus()===401?t.getErrorText().includes("Firebase App Check token is invalid")?o=zR():o=UR():t.getStatus()===402?o=BR(n.bucket):t.getStatus()===403?o=WR(n.path):o=i,o.status=t.getStatus(),o.serverResponse=i.serverResponse,o}return e}function CC(n){const e=lE(n);function t(i,o){let a=e(i,o);return i.getStatus()===404&&(a=VR(n.path)),a.serverResponse=o.serverResponse,a}return t}function PC(n,e,t){const i=e.fullServerUrl(),o=zm(i,n.host,n._protocol),a="GET",u=n.maxOperationRetryTime,h=new oE(o,a,RC(n,t),u);return h.errorHandler=CC(e),h}function DC(n,e){return n&&n.contentType||e&&e.type()||"application/octet-stream"}function FC(n,e,t){const i=Object.assign({},t);return i.fullPath=n.path,i.size=e.size(),i.contentType||(i.contentType=DC(null,e)),i}function NC(n,e,t,i,o){const a=e.bucketOnlyServerUrl(),u={"X-Goog-Upload-Protocol":"multipart"};function h(){let q="";for(let Y=0;Y<2;Y++)q=q+Math.random().toString().slice(2);return q}const m=h();u["Content-Type"]="multipart/related; boundary="+m;const g=FC(e,i,o),_=AC(g,t),S="--"+m+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+_+`\r
--`+m+`\r
Content-Type: `+g.contentType+`\r
\r
`,T=`\r
--`+m+"--",D=Wi.getBlob(S,i,T);if(D===null)throw QR();const V={name:g.fullPath},F=zm(a,n.host,n._protocol),j="POST",U=n.maxUploadRetryTime,$=new oE(F,j,bC(n,t),U);return $.urlParams=V,$.headers=u,$.body=D.uploadData(),$.errorHandler=lE(e),$}class MC{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=Bs.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=Bs.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=Bs.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,t,i,o,a){if(this.sent_)throw Tl("cannot .send() more than once");if(to(e)&&i&&(this.xhr_.withCredentials=!0),this.sent_=!0,this.xhr_.open(t,e,!0),a!==void 0)for(const u in a)a.hasOwnProperty(u)&&this.xhr_.setRequestHeader(u,a[u].toString());return o!==void 0?this.xhr_.send(o):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw Tl("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw Tl("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw Tl("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw Tl("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}}class jC extends MC{initXhr(){this.xhr_.responseType="text"}}function uE(){return new jC}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gs{constructor(e,t){this._service=e,t instanceof En?this._location=t:this._location=En.makeFromUrl(t,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,t){return new Gs(e,t)}get root(){const e=new En(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return rE(this._location.path)}get storage(){return this._service}get parent(){const e=wC(this._location.path);if(e===null)return null;const t=new En(this._location.bucket,e);return new Gs(this._service,t)}_throwIfRoot(e){if(this._location.path==="")throw XR(e)}}function OC(n,e,t){n._throwIfRoot("uploadBytes");const i=NC(n.storage,n._location,iE(),new Wi(e,!0),t);return n.storage.makeRequestWithTokens(i,uE).then(o=>({metadata:o,ref:n}))}function LC(n){n._throwIfRoot("getDownloadURL");const e=PC(n.storage,n._location,iE());return n.storage.makeRequestWithTokens(e,uE).then(t=>{if(t===null)throw JR();return t})}function VC(n,e){const t=EC(n._location.path,e),i=new En(n._location.bucket,t);return new Gs(n.storage,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BC(n){return/^[A-Za-z]+:\/\//.test(n)}function UC(n,e){return new Gs(n,e)}function cE(n,e){if(n instanceof Wm){const t=n;if(t._bucket==null)throw GR();const i=new Gs(t,t._bucket);return e!=null?cE(i,e):i}else return e!==void 0?VC(n,e):n}function zC(n,e){if(e&&BC(e)){if(n instanceof Wm)return UC(n,e);throw Mp("To use ref(service, url), the first argument must be a Storage instance.")}else return cE(n,e)}function Wv(n,e){const t=e==null?void 0:e[Jw];return t==null?null:En.makeFromBucketSpec(t,n)}function WC(n,e,t,i={}){n.host=`${e}:${t}`;const o=to(e);o&&nm(`https://${n.host}/b`),n._isUsingEmulator=!0,n._protocol=o?"https":"http";const{mockUserToken:a}=i;a&&(n._overrideAuthToken=typeof a=="string"?a:i1(a,n.app.options.projectId))}class Wm{constructor(e,t,i,o,a,u=!1){this.app=e,this._authProvider=t,this._appCheckProvider=i,this._url=o,this._firebaseVersion=a,this._isUsingEmulator=u,this._bucket=null,this._host=Qw,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=OR,this._maxUploadRetryTime=LR,this._requests=new Set,o!=null?this._bucket=En.makeFromBucketSpec(o,this._host):this._bucket=Wv(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=En.makeFromBucketSpec(this._url,e):this._bucket=Wv(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){zv("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){zv("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const t=await e.getToken();if(t!==null)return t.accessToken}return null}async _getAppCheckToken(){if(_n(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new Gs(this,e)}_makeRequest(e,t,i,o,a=!0){if(this._deleted)return new ZR(Yw());{const u=cC(e,this._appId,i,o,t,this._firebaseVersion,a,this._isUsingEmulator);return this._requests.add(u),u.getPromise().then(()=>this._requests.delete(u),()=>this._requests.delete(u)),u}}async makeRequestWithTokens(e,t){const[i,o]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,t,i,o).getPromise()}}const $v="@firebase/storage",Hv="0.14.2";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dE="storage";function hE(n,e,t){return n=Ye(n),OC(n,e,t)}function fE(n){return n=Ye(n),LC(n)}function pE(n,e){return n=Ye(n),zC(n,e)}function $C(n=Dd(),e){n=Ye(n);const i=no(n,dE).getImmediate({identifier:e}),o=t1("storage");return o&&HC(i,...o),i}function HC(n,e,t,i={}){WC(n,e,t,i)}function qC(n,{instanceIdentifier:e}){const t=n.getProvider("app").getImmediate(),i=n.getProvider("auth-internal"),o=n.getProvider("app-check-internal");return new Wm(t,i,o,e,ro)}function KC(){Yn(new Nn(dE,qC,"PUBLIC").setMultipleInstances(!0)),an($v,Hv,""),an($v,Hv,"esm2020")}KC();function mE(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const GC=mE,gE=new eo("auth","Firebase",mE());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const md=new rm("@firebase/auth");function QC(n,...e){md.logLevel<=Fe.WARN&&md.warn(`Auth (${ro}): ${n}`,...e)}function Gc(n,...e){md.logLevel<=Fe.ERROR&&md.error(`Auth (${ro}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function er(n,...e){throw $m(n,...e)}function Ar(n,...e){return $m(n,...e)}function yE(n,e,t){const i={...GC(),[e]:t};return new eo("auth","Firebase",i).create(e,{appName:n.name})}function ni(n){return yE(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function $m(n,...e){if(typeof n!="string"){const t=e[0],i=[...e.slice(1)];return i[0]&&(i[0].appName=n.name),n._errorFactory.create(t,...i)}return gE.create(n,...e)}function Ee(n,e,...t){if(!n)throw $m(e,...t)}function Zr(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Gc(e),new Error(e)}function ci(n,e){n||Zr(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jp(){var n;return typeof self<"u"&&((n=self.location)==null?void 0:n.href)||""}function JC(){return qv()==="http:"||qv()==="https:"}function qv(){var n;return typeof self<"u"&&((n=self.location)==null?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function YC(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(JC()||YI()||"connection"in navigator)?navigator.onLine:!0}function XC(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uu{constructor(e,t){this.shortDelay=e,this.longDelay=t,ci(t>e,"Short delay should be less than long delay!"),this.isMobile=GI()||XI()}get(){return YC()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hm(n,e){ci(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vE{static initialize(e,t,i){this.fetchImpl=e,t&&(this.headersImpl=t),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Zr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Zr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Zr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZC={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eP=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],tP=new uu(3e4,6e4);function as(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function ls(n,e,t,i,o={}){return _E(n,o,async()=>{let a={},u={};i&&(e==="GET"?u=i:a={body:JSON.stringify(i)});const h=tu({key:n.config.apiKey,...u}).slice(1),m=await n._getAdditionalHeaders();m["Content-Type"]="application/json",n.languageCode&&(m["X-Firebase-Locale"]=n.languageCode);const g={method:e,headers:m,...a};return JI()||(g.referrerPolicy="no-referrer"),n.emulatorConfig&&to(n.emulatorConfig.host)&&(g.credentials="include"),vE.fetch()(await wE(n,n.config.apiHost,t,h),g)})}async function _E(n,e,t){n._canInitEmulator=!1;const i={...ZC,...e};try{const o=new rP(n),a=await Promise.race([t(),o.promise]);o.clearNetworkTimeout();const u=await a.json();if("needConfirmation"in u)throw Oc(n,"account-exists-with-different-credential",u);if(a.ok&&!("errorMessage"in u))return u;{const h=a.ok?u.errorMessage:u.error.message,[m,g]=h.split(" : ");if(m==="FEDERATED_USER_ID_ALREADY_LINKED")throw Oc(n,"credential-already-in-use",u);if(m==="EMAIL_EXISTS")throw Oc(n,"email-already-in-use",u);if(m==="USER_DISABLED")throw Oc(n,"user-disabled",u);const _=i[m]||m.toLowerCase().replace(/[_\s]+/g,"-");if(g)throw yE(n,_,g);er(n,_)}}catch(o){if(o instanceof nr)throw o;er(n,"network-request-failed",{message:String(o)})}}async function cu(n,e,t,i,o={}){const a=await ls(n,e,t,i,o);return"mfaPendingCredential"in a&&er(n,"multi-factor-auth-required",{_serverResponse:a}),a}async function wE(n,e,t,i){const o=`${e}${t}?${i}`,a=n,u=a.config.emulator?Hm(n.config,o):`${n.config.apiScheme}://${o}`;return eP.includes(t)&&(await a._persistenceManagerAvailable,a._getPersistenceType()==="COOKIE")?a._getPersistence()._getFinalTarget(u).toString():u}function nP(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class rP{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,i)=>{this.timer=setTimeout(()=>i(Ar(this.auth,"network-request-failed")),tP.get())})}}function Oc(n,e,t){const i={appName:n.name};t.email&&(i.email=t.email),t.phoneNumber&&(i.phoneNumber=t.phoneNumber);const o=Ar(n,e,i);return o.customData._tokenResponse=t,o}function Kv(n){return n!==void 0&&n.enterprise!==void 0}class iP{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return nP(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function sP(n,e){return ls(n,"GET","/v2/recaptchaConfig",as(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oP(n,e){return ls(n,"POST","/v1/accounts:delete",e)}async function gd(n,e){return ls(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jl(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function aP(n,e=!1){const t=Ye(n),i=await t.getIdToken(e),o=qm(i);Ee(o&&o.exp&&o.auth_time&&o.iat,t.auth,"internal-error");const a=typeof o.firebase=="object"?o.firebase:void 0,u=a==null?void 0:a.sign_in_provider;return{claims:o,token:i,authTime:jl(Jf(o.auth_time)),issuedAtTime:jl(Jf(o.iat)),expirationTime:jl(Jf(o.exp)),signInProvider:u||null,signInSecondFactor:(a==null?void 0:a.sign_in_second_factor)||null}}function Jf(n){return Number(n)*1e3}function qm(n){const[e,t,i]=n.split(".");if(e===void 0||t===void 0||i===void 0)return Gc("JWT malformed, contained fewer than 3 sections"),null;try{const o=Z_(t);return o?JSON.parse(o):(Gc("Failed to decode base64 JWT payload"),null)}catch(o){return Gc("Caught error parsing JWT payload as JSON",o==null?void 0:o.toString()),null}}function Gv(n){const e=qm(n);return Ee(e,"internal-error"),Ee(typeof e.exp<"u","internal-error"),Ee(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Kl(n,e,t=!1){if(t)return e;try{return await e}catch(i){throw i instanceof nr&&lP(i)&&n.auth.currentUser===n&&await n.auth.signOut(),i}}function lP({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uP{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const i=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Op{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=jl(this.lastLoginAt),this.creationTime=jl(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yd(n){var S;const e=n.auth,t=await n.getIdToken(),i=await Kl(n,gd(e,{idToken:t}));Ee(i==null?void 0:i.users.length,e,"internal-error");const o=i.users[0];n._notifyReloadListener(o);const a=(S=o.providerUserInfo)!=null&&S.length?EE(o.providerUserInfo):[],u=dP(n.providerData,a),h=n.isAnonymous,m=!(n.email&&o.passwordHash)&&!(u!=null&&u.length),g=h?m:!1,_={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:u,metadata:new Op(o.createdAt,o.lastLoginAt),isAnonymous:g};Object.assign(n,_)}async function cP(n){const e=Ye(n);await yd(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function dP(n,e){return[...n.filter(i=>!e.some(o=>o.providerId===i.providerId)),...e]}function EE(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hP(n,e){const t=await _E(n,{},async()=>{const i=tu({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:o,apiKey:a}=n.config,u=await wE(n,o,"/v1/token",`key=${a}`),h=await n._getAdditionalHeaders();h["Content-Type"]="application/x-www-form-urlencoded";const m={method:"POST",headers:h,body:i};return n.emulatorConfig&&to(n.emulatorConfig.host)&&(m.credentials="include"),vE.fetch()(u,m)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function fP(n,e){return ls(n,"POST","/v2/accounts:revokeToken",as(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ua{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){Ee(e.idToken,"internal-error"),Ee(typeof e.idToken<"u","internal-error"),Ee(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Gv(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){Ee(e.length!==0,"internal-error");const t=Gv(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(Ee(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:i,refreshToken:o,expiresIn:a}=await hP(e,t);this.updateTokensAndExpiration(i,o,Number(a))}updateTokensAndExpiration(e,t,i){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(e,t){const{refreshToken:i,accessToken:o,expirationTime:a}=t,u=new ua;return i&&(Ee(typeof i=="string","internal-error",{appName:e}),u.refreshToken=i),o&&(Ee(typeof o=="string","internal-error",{appName:e}),u.accessToken=o),a&&(Ee(typeof a=="number","internal-error",{appName:e}),u.expirationTime=a),u}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ua,this.toJSON())}_performRefresh(){return Zr("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zi(n,e){Ee(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Hn{constructor({uid:e,auth:t,stsTokenManager:i,...o}){this.providerId="firebase",this.proactiveRefresh=new uP(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=o.displayName||null,this.email=o.email||null,this.emailVerified=o.emailVerified||!1,this.phoneNumber=o.phoneNumber||null,this.photoURL=o.photoURL||null,this.isAnonymous=o.isAnonymous||!1,this.tenantId=o.tenantId||null,this.providerData=o.providerData?[...o.providerData]:[],this.metadata=new Op(o.createdAt||void 0,o.lastLoginAt||void 0)}async getIdToken(e){const t=await Kl(this,this.stsTokenManager.getToken(this.auth,e));return Ee(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return aP(this,e)}reload(){return cP(this)}_assign(e){this!==e&&(Ee(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Hn({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){Ee(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let i=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),i=!0),t&&await yd(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(_n(this.auth.app))return Promise.reject(ni(this.auth));const e=await this.getIdToken();return await Kl(this,oP(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const i=t.displayName??void 0,o=t.email??void 0,a=t.phoneNumber??void 0,u=t.photoURL??void 0,h=t.tenantId??void 0,m=t._redirectEventId??void 0,g=t.createdAt??void 0,_=t.lastLoginAt??void 0,{uid:S,emailVerified:T,isAnonymous:D,providerData:V,stsTokenManager:F}=t;Ee(S&&F,e,"internal-error");const j=ua.fromJSON(this.name,F);Ee(typeof S=="string",e,"internal-error"),zi(i,e.name),zi(o,e.name),Ee(typeof T=="boolean",e,"internal-error"),Ee(typeof D=="boolean",e,"internal-error"),zi(a,e.name),zi(u,e.name),zi(h,e.name),zi(m,e.name),zi(g,e.name),zi(_,e.name);const U=new Hn({uid:S,auth:e,email:o,emailVerified:T,displayName:i,isAnonymous:D,photoURL:u,phoneNumber:a,tenantId:h,stsTokenManager:j,createdAt:g,lastLoginAt:_});return V&&Array.isArray(V)&&(U.providerData=V.map($=>({...$}))),m&&(U._redirectEventId=m),U}static async _fromIdTokenResponse(e,t,i=!1){const o=new ua;o.updateFromServerResponse(t);const a=new Hn({uid:t.localId,auth:e,stsTokenManager:o,isAnonymous:i});return await yd(a),a}static async _fromGetAccountInfoResponse(e,t,i){const o=t.users[0];Ee(o.localId!==void 0,"internal-error");const a=o.providerUserInfo!==void 0?EE(o.providerUserInfo):[],u=!(o.email&&o.passwordHash)&&!(a!=null&&a.length),h=new ua;h.updateFromIdToken(i);const m=new Hn({uid:o.localId,auth:e,stsTokenManager:h,isAnonymous:u}),g={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:a,metadata:new Op(o.createdAt,o.lastLoginAt),isAnonymous:!(o.email&&o.passwordHash)&&!(a!=null&&a.length)};return Object.assign(m,g),m}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qv=new Map;function ei(n){ci(n instanceof Function,"Expected a class definition");let e=Qv.get(n);return e?(ci(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Qv.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SE{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}SE.type="NONE";const Jv=SE;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qc(n,e,t){return`firebase:${n}:${e}:${t}`}class ca{constructor(e,t,i){this.persistence=e,this.auth=t,this.userKey=i;const{config:o,name:a}=this.auth;this.fullUserKey=Qc(this.userKey,o.apiKey,a),this.fullPersistenceKey=Qc("persistence",o.apiKey,a),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await gd(this.auth,{idToken:e}).catch(()=>{});return t?Hn._fromGetAccountInfoResponse(this.auth,t,e):null}return Hn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,i="authUser"){if(!t.length)return new ca(ei(Jv),e,i);const o=(await Promise.all(t.map(async g=>{if(await g._isAvailable())return g}))).filter(g=>g);let a=o[0]||ei(Jv);const u=Qc(i,e.config.apiKey,e.name);let h=null;for(const g of t)try{const _=await g._get(u);if(_){let S;if(typeof _=="string"){const T=await gd(e,{idToken:_}).catch(()=>{});if(!T)break;S=await Hn._fromGetAccountInfoResponse(e,T,_)}else S=Hn._fromJSON(e,_);g!==a&&(h=S),a=g;break}}catch{}const m=o.filter(g=>g._shouldAllowMigration);return!a._shouldAllowMigration||!m.length?new ca(a,e,i):(a=m[0],h&&await a._set(u,h.toJSON()),await Promise.all(t.map(async g=>{if(g!==a)try{await g._remove(u)}catch{}})),new ca(a,e,i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yv(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(kE(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(xE(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(bE(e))return"Blackberry";if(RE(e))return"Webos";if(TE(e))return"Safari";if((e.includes("chrome/")||IE(e))&&!e.includes("edge/"))return"Chrome";if(AE(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=n.match(t);if((i==null?void 0:i.length)===2)return i[1]}return"Other"}function xE(n=Kt()){return/firefox\//i.test(n)}function TE(n=Kt()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function IE(n=Kt()){return/crios\//i.test(n)}function kE(n=Kt()){return/iemobile/i.test(n)}function AE(n=Kt()){return/android/i.test(n)}function bE(n=Kt()){return/blackberry/i.test(n)}function RE(n=Kt()){return/webos/i.test(n)}function Km(n=Kt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function pP(n=Kt()){var e;return Km(n)&&!!((e=window.navigator)!=null&&e.standalone)}function mP(){return ZI()&&document.documentMode===10}function CE(n=Kt()){return Km(n)||AE(n)||RE(n)||bE(n)||/windows phone/i.test(n)||kE(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PE(n,e=[]){let t;switch(n){case"Browser":t=Yv(Kt());break;case"Worker":t=`${Yv(Kt())}-${n}`;break;default:t=n}const i=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${ro}/${i}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gP{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const i=a=>new Promise((u,h)=>{try{const m=e(a);u(m)}catch(m){h(m)}});i.onAbort=t,this.queue.push(i);const o=this.queue.length-1;return()=>{this.queue[o]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const i of this.queue)await i(e),i.onAbort&&t.push(i.onAbort)}catch(i){t.reverse();for(const o of t)try{o()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i==null?void 0:i.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yP(n,e={}){return ls(n,"GET","/v2/passwordPolicy",as(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vP=6;class _P{constructor(e){var i;const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??vP,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((i=e.allowedNonAlphanumericCharacters)==null?void 0:i.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const i=this.customStrengthOptions.minPasswordLength,o=this.customStrengthOptions.maxPasswordLength;i&&(t.meetsMinPasswordLength=e.length>=i),o&&(t.meetsMaxPasswordLength=e.length<=o)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let i;for(let o=0;o<e.length;o++)i=e.charAt(o),this.updatePasswordCharacterOptionsStatuses(t,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(e,t,i,o,a){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=o)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=a))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wP{constructor(e,t,i,o){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=i,this.config=o,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Xv(this),this.idTokenSubscription=new Xv(this),this.beforeStateQueue=new gP(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=gE,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=o.sdkClientVersion,this._persistenceManagerAvailable=new Promise(a=>this._resolvePersistenceManagerAvailable=a)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ei(t)),this._initializationPromise=this.queue(async()=>{var i,o,a;if(!this._deleted&&(this.persistenceManager=await ca.create(this,e),(i=this._resolvePersistenceManagerAvailable)==null||i.call(this),!this._deleted)){if((o=this._popupRedirectResolver)!=null&&o._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((a=this.currentUser)==null?void 0:a.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await gd(this,{idToken:e}),i=await Hn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(i)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var a;if(_n(this.app)){const u=this.app.settings.authIdToken;return u?new Promise(h=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(u).then(h,h))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let i=t,o=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const u=(a=this.redirectUser)==null?void 0:a._redirectEventId,h=i==null?void 0:i._redirectEventId,m=await this.tryRedirectSignIn(e);(!u||u===h)&&(m!=null&&m.user)&&(i=m.user,o=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(o)try{await this.beforeStateQueue.runMiddleware(i)}catch(u){i=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(u))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return Ee(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await yd(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=XC()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(_n(this.app))return Promise.reject(ni(this));const t=e?Ye(e):null;return t&&Ee(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&Ee(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return _n(this.app)?Promise.reject(ni(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return _n(this.app)?Promise.reject(ni(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ei(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await yP(this),t=new _P(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new eo("auth","Firebase",e())}onAuthStateChanged(e,t,i){return this.registerStateListener(this.authStateSubscription,e,t,i)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,i){return this.registerStateListener(this.idTokenSubscription,e,t,i)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const i=this.onAuthStateChanged(()=>{i(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(i.tenantId=this.tenantId),await fP(this,i)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,t){const i=await this.getOrInitRedirectPersistenceManager(t);return e===null?i.removeCurrentUser():i.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&ei(e)||this._popupRedirectResolver;Ee(t,this,"argument-error"),this.redirectPersistenceManager=await ca.create(this,[ei(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,i;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)==null?void 0:t._redirectEventId)===e?this._currentUser:((i=this.redirectUser)==null?void 0:i._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((t=this.currentUser)==null?void 0:t.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,i,o){if(this._deleted)return()=>{};const a=typeof t=="function"?t:t.next.bind(t);let u=!1;const h=this._isInitialized?Promise.resolve():this._initializationPromise;if(Ee(h,this,"internal-error"),h.then(()=>{u||a(this.currentUser)}),typeof t=="function"){const m=e.addObserver(t,i,o);return()=>{u=!0,m()}}else{const m=e.addObserver(t);return()=>{u=!0,m()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Ee(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=PE(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var o;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await((o=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:o.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const i=await this._getAppCheckToken();return i&&(e["X-Firebase-AppCheck"]=i),e}async _getAppCheckToken(){var t;if(_n(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:t.getToken());return e!=null&&e.error&&QC(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function ao(n){return Ye(n)}class Xv{constructor(e){this.auth=e,this.observer=null,this.addObserver=ok(t=>this.observer=t)}get next(){return Ee(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Yd={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function EP(n){Yd=n}function DE(n){return Yd.loadJS(n)}function SP(){return Yd.recaptchaEnterpriseScript}function xP(){return Yd.gapiScript}function TP(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class IP{constructor(){this.enterprise=new kP}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class kP{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const AP="recaptcha-enterprise",FE="NO_RECAPTCHA";class bP{constructor(e){this.type=AP,this.auth=ao(e)}async verify(e="verify",t=!1){async function i(a){if(!t){if(a.tenantId==null&&a._agentRecaptchaConfig!=null)return a._agentRecaptchaConfig.siteKey;if(a.tenantId!=null&&a._tenantRecaptchaConfigs[a.tenantId]!==void 0)return a._tenantRecaptchaConfigs[a.tenantId].siteKey}return new Promise(async(u,h)=>{sP(a,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(m=>{if(m.recaptchaKey===void 0)h(new Error("recaptcha Enterprise site key undefined"));else{const g=new iP(m);return a.tenantId==null?a._agentRecaptchaConfig=g:a._tenantRecaptchaConfigs[a.tenantId]=g,u(g.siteKey)}}).catch(m=>{h(m)})})}function o(a,u,h){const m=window.grecaptcha;Kv(m)?m.enterprise.ready(()=>{m.enterprise.execute(a,{action:e}).then(g=>{u(g)}).catch(()=>{u(FE)})}):h(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new IP().execute("siteKey",{action:"verify"}):new Promise((a,u)=>{i(this.auth).then(h=>{if(!t&&Kv(window.grecaptcha))o(h,a,u);else{if(typeof window>"u"){u(new Error("RecaptchaVerifier is only supported in browser"));return}let m=SP();m.length!==0&&(m+=h),DE(m).then(()=>{o(h,a,u)}).catch(g=>{u(g)})}}).catch(h=>{u(h)})})}}async function Zv(n,e,t,i=!1,o=!1){const a=new bP(n);let u;if(o)u=FE;else try{u=await a.verify(t)}catch{u=await a.verify(t,!0)}const h={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in h){const m=h.phoneEnrollmentInfo.phoneNumber,g=h.phoneEnrollmentInfo.recaptchaToken;Object.assign(h,{phoneEnrollmentInfo:{phoneNumber:m,recaptchaToken:g,captchaResponse:u,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in h){const m=h.phoneSignInInfo.recaptchaToken;Object.assign(h,{phoneSignInInfo:{recaptchaToken:m,captchaResponse:u,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return h}return i?Object.assign(h,{captchaResp:u}):Object.assign(h,{captchaResponse:u}),Object.assign(h,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(h,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),h}async function Lp(n,e,t,i,o){var a;if((a=n._getRecaptchaConfig())!=null&&a.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const u=await Zv(n,e,t,t==="getOobCode");return i(n,u)}else return i(n,e).catch(async u=>{if(u.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const h=await Zv(n,e,t,t==="getOobCode");return i(n,h)}else return Promise.reject(u)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function RP(n,e){const t=no(n,"auth");if(t.isInitialized()){const o=t.getImmediate(),a=t.getOptions();if(Us(a,e??{}))return o;er(o,"already-initialized")}return t.initialize({options:e})}function CP(n,e){const t=(e==null?void 0:e.persistence)||[],i=(Array.isArray(t)?t:[t]).map(ei);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(i,e==null?void 0:e.popupRedirectResolver)}function PP(n,e,t){const i=ao(n);Ee(/^https?:\/\//.test(e),i,"invalid-emulator-scheme");const o=!1,a=NE(e),{host:u,port:h}=DP(e),m=h===null?"":`:${h}`,g={url:`${a}//${u}${m}/`},_=Object.freeze({host:u,port:h,protocol:a.replace(":",""),options:Object.freeze({disableWarnings:o})});if(!i._canInitEmulator){Ee(i.config.emulator&&i.emulatorConfig,i,"emulator-config-failed"),Ee(Us(g,i.config.emulator)&&Us(_,i.emulatorConfig),i,"emulator-config-failed");return}i.config.emulator=g,i.emulatorConfig=_,i.settings.appVerificationDisabledForTesting=!0,to(u)?nm(`${a}//${u}${m}`):FP()}function NE(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function DP(n){const e=NE(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const i=t[2].split("@").pop()||"",o=/^(\[[^\]]+\])(:|$)/.exec(i);if(o){const a=o[1];return{host:a,port:e_(i.substr(a.length+1))}}else{const[a,u]=i.split(":");return{host:a,port:e_(u)}}}function e_(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function FP(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gm{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Zr("not implemented")}_getIdTokenResponse(e){return Zr("not implemented")}_linkToIdToken(e,t){return Zr("not implemented")}_getReauthenticationResolver(e){return Zr("not implemented")}}async function NP(n,e){return ls(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function MP(n,e){return cu(n,"POST","/v1/accounts:signInWithPassword",as(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jP(n,e){return cu(n,"POST","/v1/accounts:signInWithEmailLink",as(n,e))}async function OP(n,e){return cu(n,"POST","/v1/accounts:signInWithEmailLink",as(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gl extends Gm{constructor(e,t,i,o=null){super("password",i),this._email=e,this._password=t,this._tenantId=o}static _fromEmailAndPassword(e,t){return new Gl(e,t,"password")}static _fromEmailAndCode(e,t,i=null){return new Gl(e,t,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Lp(e,t,"signInWithPassword",MP);case"emailLink":return jP(e,{email:this._email,oobCode:this._password});default:er(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const i={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Lp(e,i,"signUpPassword",NP);case"emailLink":return OP(e,{idToken:t,email:this._email,oobCode:this._password});default:er(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function da(n,e){return cu(n,"POST","/v1/accounts:signInWithIdp",as(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const LP="http://localhost";class Qs extends Gm{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Qs(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):er("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:o,...a}=t;if(!i||!o)return null;const u=new Qs(i,o);return u.idToken=a.idToken||void 0,u.accessToken=a.accessToken||void 0,u.secret=a.secret,u.nonce=a.nonce,u.pendingToken=a.pendingToken||null,u}_getIdTokenResponse(e){const t=this.buildRequest();return da(e,t)}_linkToIdToken(e,t){const i=this.buildRequest();return i.idToken=t,da(e,i)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,da(e,t)}buildRequest(){const e={requestUri:LP,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=tu(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function VP(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function BP(n){const e=Il(kl(n)).link,t=e?Il(kl(e)).deep_link_id:null,i=Il(kl(n)).deep_link_id;return(i?Il(kl(i)).link:null)||i||t||e||n}class Qm{constructor(e){const t=Il(kl(e)),i=t.apiKey??null,o=t.oobCode??null,a=VP(t.mode??null);Ee(i&&o&&a,"argument-error"),this.apiKey=i,this.operation=a,this.code=o,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){const t=BP(e);try{return new Qm(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ka{constructor(){this.providerId=ka.PROVIDER_ID}static credential(e,t){return Gl._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const i=Qm.parseLink(t);return Ee(i,"argument-error"),Gl._fromEmailAndCode(e,i.code,i.tenantId)}}ka.PROVIDER_ID="password";ka.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ka.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ME{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class du extends ME{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $i extends du{constructor(){super("facebook.com")}static credential(e){return Qs._fromParams({providerId:$i.PROVIDER_ID,signInMethod:$i.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return $i.credentialFromTaggedObject(e)}static credentialFromError(e){return $i.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return $i.credential(e.oauthAccessToken)}catch{return null}}}$i.FACEBOOK_SIGN_IN_METHOD="facebook.com";$i.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hi extends du{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Qs._fromParams({providerId:Hi.PROVIDER_ID,signInMethod:Hi.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Hi.credentialFromTaggedObject(e)}static credentialFromError(e){return Hi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:i}=e;if(!t&&!i)return null;try{return Hi.credential(t,i)}catch{return null}}}Hi.GOOGLE_SIGN_IN_METHOD="google.com";Hi.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qi extends du{constructor(){super("github.com")}static credential(e){return Qs._fromParams({providerId:qi.PROVIDER_ID,signInMethod:qi.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return qi.credentialFromTaggedObject(e)}static credentialFromError(e){return qi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return qi.credential(e.oauthAccessToken)}catch{return null}}}qi.GITHUB_SIGN_IN_METHOD="github.com";qi.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ki extends du{constructor(){super("twitter.com")}static credential(e,t){return Qs._fromParams({providerId:Ki.PROVIDER_ID,signInMethod:Ki.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Ki.credentialFromTaggedObject(e)}static credentialFromError(e){return Ki.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:i}=e;if(!t||!i)return null;try{return Ki.credential(t,i)}catch{return null}}}Ki.TWITTER_SIGN_IN_METHOD="twitter.com";Ki.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UP(n,e){return cu(n,"POST","/v1/accounts:signUp",as(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Js{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,i,o=!1){const a=await Hn._fromIdTokenResponse(e,i,o),u=t_(i);return new Js({user:a,providerId:u,_tokenResponse:i,operationType:t})}static async _forOperation(e,t,i){await e._updateTokensIfNecessary(i,!0);const o=t_(i);return new Js({user:e,providerId:o,_tokenResponse:i,operationType:t})}}function t_(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vd extends nr{constructor(e,t,i,o){super(t.code,t.message),this.operationType=i,this.user=o,Object.setPrototypeOf(this,vd.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(e,t,i,o){return new vd(e,t,i,o)}}function jE(n,e,t,i){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(a=>{throw a.code==="auth/multi-factor-auth-required"?vd._fromErrorAndOperation(n,a,e,i):a})}async function zP(n,e,t=!1){const i=await Kl(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Js._forOperation(n,"link",i)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function WP(n,e,t=!1){const{auth:i}=n;if(_n(i.app))return Promise.reject(ni(i));const o="reauthenticate";try{const a=await Kl(n,jE(i,o,e,n),t);Ee(a.idToken,i,"internal-error");const u=qm(a.idToken);Ee(u,i,"internal-error");const{sub:h}=u;return Ee(n.uid===h,i,"user-mismatch"),Js._forOperation(n,o,a)}catch(a){throw(a==null?void 0:a.code)==="auth/user-not-found"&&er(i,"user-mismatch"),a}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function OE(n,e,t=!1){if(_n(n.app))return Promise.reject(ni(n));const i="signIn",o=await jE(n,i,e),a=await Js._fromIdTokenResponse(n,i,o);return t||await n._updateCurrentUser(a.user),a}async function $P(n,e){return OE(ao(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function LE(n){const e=ao(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function VE(n,e,t){if(_n(n.app))return Promise.reject(ni(n));const i=ao(n),u=await Lp(i,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",UP).catch(m=>{throw m.code==="auth/password-does-not-meet-requirements"&&LE(n),m}),h=await Js._fromIdTokenResponse(i,"signIn",u);return await i._updateCurrentUser(h.user),h}function BE(n,e,t){return _n(n.app)?Promise.reject(ni(n)):$P(Ye(n),ka.credential(e,t)).catch(async i=>{throw i.code==="auth/password-does-not-meet-requirements"&&LE(n),i})}function HP(n,e,t,i){return Ye(n).onIdTokenChanged(e,t,i)}function qP(n,e,t){return Ye(n).beforeAuthStateChanged(e,t)}function KP(n,e,t,i){return Ye(n).onAuthStateChanged(e,t,i)}function _d(n){return Ye(n).signOut()}const wd="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UE{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(wd,"1"),this.storage.removeItem(wd),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const GP=1e3,QP=10;class zE extends UE{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=CE(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const i=this.storage.getItem(t),o=this.localCache[t];i!==o&&e(t,o,i)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((u,h,m)=>{this.notifyListeners(u,m)});return}const i=e.key;t?this.detachListener():this.stopPolling();const o=()=>{const u=this.storage.getItem(i);!t&&this.localCache[i]===u||this.notifyListeners(i,u)},a=this.storage.getItem(i);mP()&&a!==e.newValue&&e.newValue!==e.oldValue?setTimeout(o,QP):o()}notifyListeners(e,t){this.localCache[e]=t;const i=this.listeners[e];if(i)for(const o of Array.from(i))o(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:i}),!0)})},GP)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}zE.type="LOCAL";const JP=zE;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WE extends UE{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}WE.type="SESSION";const $E=WE;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function YP(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xd{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(o=>o.isListeningto(e));if(t)return t;const i=new Xd(e);return this.receivers.push(i),i}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:i,eventType:o,data:a}=t.data,u=this.handlersMap[o];if(!(u!=null&&u.size))return;t.ports[0].postMessage({status:"ack",eventId:i,eventType:o});const h=Array.from(u).map(async g=>g(t.origin,a)),m=await YP(h);t.ports[0].postMessage({status:"done",eventId:i,eventType:o,response:m})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Xd.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jm(n="",e=10){let t="";for(let i=0;i<e;i++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XP{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,i=50){const o=typeof MessageChannel<"u"?new MessageChannel:null;if(!o)throw new Error("connection_unavailable");let a,u;return new Promise((h,m)=>{const g=Jm("",20);o.port1.start();const _=setTimeout(()=>{m(new Error("unsupported_event"))},i);u={messageChannel:o,onMessage(S){const T=S;if(T.data.eventId===g)switch(T.data.status){case"ack":clearTimeout(_),a=setTimeout(()=>{m(new Error("timeout"))},3e3);break;case"done":clearTimeout(a),h(T.data.response);break;default:clearTimeout(_),clearTimeout(a),m(new Error("invalid_response"));break}}},this.handlers.add(u),o.port1.addEventListener("message",u.onMessage),this.target.postMessage({eventType:e,eventId:g,data:t},[o.port2])}).finally(()=>{u&&this.removeMessageHandler(u)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function br(){return window}function ZP(n){br().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HE(){return typeof br().WorkerGlobalScope<"u"&&typeof br().importScripts=="function"}async function eD(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function tD(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)==null?void 0:n.controller)||null}function nD(){return HE()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qE="firebaseLocalStorageDb",rD=1,Ed="firebaseLocalStorage",KE="fbase_key";class hu{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Zd(n,e){return n.transaction([Ed],e?"readwrite":"readonly").objectStore(Ed)}function iD(){const n=indexedDB.deleteDatabase(qE);return new hu(n).toPromise()}function Vp(){const n=indexedDB.open(qE,rD);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const i=n.result;try{i.createObjectStore(Ed,{keyPath:KE})}catch(o){t(o)}}),n.addEventListener("success",async()=>{const i=n.result;i.objectStoreNames.contains(Ed)?e(i):(i.close(),await iD(),e(await Vp()))})})}async function n_(n,e,t){const i=Zd(n,!0).put({[KE]:e,value:t});return new hu(i).toPromise()}async function sD(n,e){const t=Zd(n,!1).get(e),i=await new hu(t).toPromise();return i===void 0?null:i.value}function r_(n,e){const t=Zd(n,!0).delete(e);return new hu(t).toPromise()}const oD=800,aD=3;class GE{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Vp(),this.db)}async _withRetries(e){let t=0;for(;;)try{const i=await this._openDb();return await e(i)}catch(i){if(t++>aD)throw i;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return HE()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Xd._getInstance(nD()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var t,i;if(this.activeServiceWorker=await eD(),!this.activeServiceWorker)return;this.sender=new XP(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(t=e[0])!=null&&t.fulfilled&&(i=e[0])!=null&&i.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||tD()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Vp();return await n_(e,wd,"1"),await r_(e,wd),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(i=>n_(i,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(i=>sD(i,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>r_(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(o=>{const a=Zd(o,!1).getAll();return new hu(a).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],i=new Set;if(e.length!==0)for(const{fbase_key:o,value:a}of e)i.add(o),JSON.stringify(this.localCache[o])!==JSON.stringify(a)&&(this.notifyListeners(o,a),t.push(o));for(const o of Object.keys(this.localCache))this.localCache[o]&&!i.has(o)&&(this.notifyListeners(o,null),t.push(o));return t}notifyListeners(e,t){this.localCache[e]=t;const i=this.listeners[e];if(i)for(const o of Array.from(i))o(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),oD)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}GE.type="LOCAL";const lD=GE;new uu(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uD(n,e){return e?ei(e):(Ee(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ym extends Gm{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return da(e,this._buildIdpRequest())}_linkToIdToken(e,t){return da(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return da(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function cD(n){return OE(n.auth,new Ym(n),n.bypassAuthState)}function dD(n){const{auth:e,user:t}=n;return Ee(t,e,"internal-error"),WP(t,new Ym(n),n.bypassAuthState)}async function hD(n){const{auth:e,user:t}=n;return Ee(t,e,"internal-error"),zP(t,new Ym(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QE{constructor(e,t,i,o,a=!1){this.auth=e,this.resolver=i,this.user=o,this.bypassAuthState=a,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:i,postBody:o,tenantId:a,error:u,type:h}=e;if(u){this.reject(u);return}const m={auth:this.auth,requestUri:t,sessionId:i,tenantId:a||void 0,postBody:o||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(h)(m))}catch(g){this.reject(g)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return cD;case"linkViaPopup":case"linkViaRedirect":return hD;case"reauthViaPopup":case"reauthViaRedirect":return dD;default:er(this.auth,"internal-error")}}resolve(e){ci(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){ci(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fD=new uu(2e3,1e4);class sa extends QE{constructor(e,t,i,o,a){super(e,t,o,a),this.provider=i,this.authWindow=null,this.pollId=null,sa.currentPopupAction&&sa.currentPopupAction.cancel(),sa.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return Ee(e,this.auth,"internal-error"),e}async onExecution(){ci(this.filter.length===1,"Popup operations only handle one event");const e=Jm();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ar(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Ar(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,sa.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,i;if((i=(t=this.authWindow)==null?void 0:t.window)!=null&&i.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ar(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,fD.get())};e()}}sa.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pD="pendingRedirect",Jc=new Map;class mD extends QE{constructor(e,t,i=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,i),this.eventId=null}async execute(){let e=Jc.get(this.auth._key());if(!e){try{const i=await gD(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(i)}catch(t){e=()=>Promise.reject(t)}Jc.set(this.auth._key(),e)}return this.bypassAuthState||Jc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function gD(n,e){const t=_D(e),i=vD(n);if(!await i._isAvailable())return!1;const o=await i._get(t)==="true";return await i._remove(t),o}function yD(n,e){Jc.set(n._key(),e)}function vD(n){return ei(n._redirectPersistence)}function _D(n){return Qc(pD,n.config.apiKey,n.name)}async function wD(n,e,t=!1){if(_n(n.app))return Promise.reject(ni(n));const i=ao(n),o=uD(i,e),u=await new mD(i,o,t).execute();return u&&!t&&(delete u.user._redirectEventId,await i._persistUserIfCurrent(u.user),await i._setRedirectUser(null,e)),u}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ED=600*1e3;class SD{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(i=>{this.isEventForConsumer(e,i)&&(t=!0,this.sendToConsumer(e,i),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!xD(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var i;if(e.error&&!JE(e)){const o=((i=e.error.code)==null?void 0:i.split("auth/")[1])||"internal-error";t.onError(Ar(this.auth,o))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const i=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&i}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=ED&&this.cachedEventUids.clear(),this.cachedEventUids.has(i_(e))}saveEventToCache(e){this.cachedEventUids.add(i_(e)),this.lastProcessedEventTime=Date.now()}}function i_(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function JE({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function xD(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return JE(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function TD(n,e={}){return ls(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ID=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,kD=/^https?/;async function AD(n){if(n.config.emulator)return;const{authorizedDomains:e}=await TD(n);for(const t of e)try{if(bD(t))return}catch{}er(n,"unauthorized-domain")}function bD(n){const e=jp(),{protocol:t,hostname:i}=new URL(e);if(n.startsWith("chrome-extension://")){const u=new URL(n);return u.hostname===""&&i===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&u.hostname===i}if(!kD.test(t))return!1;if(ID.test(n))return i===n;const o=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+o+"|"+o+")$","i").test(i)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RD=new uu(3e4,6e4);function s_(){const n=br().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function CD(n){return new Promise((e,t)=>{var o,a,u;function i(){s_(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{s_(),t(Ar(n,"network-request-failed"))},timeout:RD.get()})}if((a=(o=br().gapi)==null?void 0:o.iframes)!=null&&a.Iframe)e(gapi.iframes.getContext());else if((u=br().gapi)!=null&&u.load)i();else{const h=TP("iframefcb");return br()[h]=()=>{gapi.load?i():t(Ar(n,"network-request-failed"))},DE(`${xP()}?onload=${h}`).catch(m=>t(m))}}).catch(e=>{throw Yc=null,e})}let Yc=null;function PD(n){return Yc=Yc||CD(n),Yc}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DD=new uu(5e3,15e3),FD="__/auth/iframe",ND="emulator/auth/iframe",MD={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},jD=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function OD(n){const e=n.config;Ee(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Hm(e,ND):`https://${n.config.authDomain}/${FD}`,i={apiKey:e.apiKey,appName:n.name,v:ro},o=jD.get(n.config.apiHost);o&&(i.eid=o);const a=n._getFrameworks();return a.length&&(i.fw=a.join(",")),`${t}?${tu(i).slice(1)}`}async function LD(n){const e=await PD(n),t=br().gapi;return Ee(t,n,"internal-error"),e.open({where:document.body,url:OD(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:MD,dontclear:!0},i=>new Promise(async(o,a)=>{await i.restyle({setHideOnLeave:!1});const u=Ar(n,"network-request-failed"),h=br().setTimeout(()=>{a(u)},DD.get());function m(){br().clearTimeout(h),o(i)}i.ping(m).then(m,()=>{a(u)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VD={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},BD=500,UD=600,zD="_blank",WD="http://localhost";class o_{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function $D(n,e,t,i=BD,o=UD){const a=Math.max((window.screen.availHeight-o)/2,0).toString(),u=Math.max((window.screen.availWidth-i)/2,0).toString();let h="";const m={...VD,width:i.toString(),height:o.toString(),top:a,left:u},g=Kt().toLowerCase();t&&(h=IE(g)?zD:t),xE(g)&&(e=e||WD,m.scrollbars="yes");const _=Object.entries(m).reduce((T,[D,V])=>`${T}${D}=${V},`,"");if(pP(g)&&h!=="_self")return HD(e||"",h),new o_(null);const S=window.open(e||"",h,_);Ee(S,n,"popup-blocked");try{S.focus()}catch{}return new o_(S)}function HD(n,e){const t=document.createElement("a");t.href=n,t.target=e;const i=document.createEvent("MouseEvent");i.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qD="__/auth/handler",KD="emulator/auth/handler",GD=encodeURIComponent("fac");async function a_(n,e,t,i,o,a){Ee(n.config.authDomain,n,"auth-domain-config-required"),Ee(n.config.apiKey,n,"invalid-api-key");const u={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:i,v:ro,eventId:o};if(e instanceof ME){e.setDefaultLanguage(n.languageCode),u.providerId=e.providerId||"",sk(e.getCustomParameters())||(u.customParameters=JSON.stringify(e.getCustomParameters()));for(const[_,S]of Object.entries({}))u[_]=S}if(e instanceof du){const _=e.getScopes().filter(S=>S!=="");_.length>0&&(u.scopes=_.join(","))}n.tenantId&&(u.tid=n.tenantId);const h=u;for(const _ of Object.keys(h))h[_]===void 0&&delete h[_];const m=await n._getAppCheckToken(),g=m?`#${GD}=${encodeURIComponent(m)}`:"";return`${QD(n)}?${tu(h).slice(1)}${g}`}function QD({config:n}){return n.emulator?Hm(n,KD):`https://${n.authDomain}/${qD}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yf="webStorageSupport";class JD{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=$E,this._completeRedirectFn=wD,this._overrideRedirectResult=yD}async _openPopup(e,t,i,o){var u;ci((u=this.eventManagers[e._key()])==null?void 0:u.manager,"_initialize() not called before _openPopup()");const a=await a_(e,t,i,jp(),o);return $D(e,a,Jm())}async _openRedirect(e,t,i,o){await this._originValidation(e);const a=await a_(e,t,i,jp(),o);return ZP(a),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:o,promise:a}=this.eventManagers[t];return o?Promise.resolve(o):(ci(a,"If manager is not set, promise should be"),a)}const i=this.initAndGetManager(e);return this.eventManagers[t]={promise:i},i.catch(()=>{delete this.eventManagers[t]}),i}async initAndGetManager(e){const t=await LD(e),i=new SD(e);return t.register("authEvent",o=>(Ee(o==null?void 0:o.authEvent,e,"invalid-auth-event"),{status:i.onEvent(o.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:i},this.iframes[e._key()]=t,i}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Yf,{type:Yf},o=>{var u;const a=(u=o==null?void 0:o[0])==null?void 0:u[Yf];a!==void 0&&t(!!a),er(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=AD(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return CE()||TE()||Km()}}const YD=JD;var l_="@firebase/auth",u_="1.13.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XD{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(i=>{e((i==null?void 0:i.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){Ee(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZD(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function eF(n){Yn(new Nn("auth",(e,{options:t})=>{const i=e.getProvider("app").getImmediate(),o=e.getProvider("heartbeat"),a=e.getProvider("app-check-internal"),{apiKey:u,authDomain:h}=i.options;Ee(u&&!u.includes(":"),"invalid-api-key",{appName:i.name});const m={apiKey:u,authDomain:h,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:PE(n)},g=new wP(i,o,a,m);return CP(g,t),g},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,i)=>{e.getProvider("auth-internal").initialize()})),Yn(new Nn("auth-internal",e=>{const t=ao(e.getProvider("auth").getImmediate());return(i=>new XD(i))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),an(l_,u_,ZD(n)),an(l_,u_,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tF=300,nF=r1("authIdTokenMaxAge")||tF;let c_=null;const rF=n=>async e=>{const t=e&&await e.getIdTokenResult(),i=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(i&&i>nF)return;const o=t==null?void 0:t.token;c_!==o&&(c_=o,await fetch(n,{method:o?"POST":"DELETE",headers:o?{Authorization:`Bearer ${o}`}:{}}))};function iF(n=Dd()){const e=no(n,"auth");if(e.isInitialized())return e.getImmediate();const t=RP(n,{popupRedirectResolver:YD,persistence:[lD,JP,$E]}),i=r1("authTokenSyncURL");if(i&&typeof isSecureContext=="boolean"&&isSecureContext){const a=new URL(i,location.origin);if(location.origin===a.origin){const u=rF(a.toString());qP(t,u,()=>u(t.currentUser)),HP(t,h=>u(h))}}const o=e1("auth");return o&&PP(t,`http://${o}`),t}function sF(){var n;return((n=document.getElementsByTagName("head"))==null?void 0:n[0])??document}EP({loadJS(n){return new Promise((e,t)=>{const i=document.createElement("script");i.setAttribute("src",n),i.onload=e,i.onerror=o=>{const a=Ar("internal-error");a.customData=o,t(a)},i.type="text/javascript",i.charset="UTF-8",sF().appendChild(i)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});eF("Browser");const YE="@firebase/installations",Xm="0.6.21";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XE=1e4,ZE=`w:${Xm}`,eS="FIS_v2",oF="https://firebaseinstallations.googleapis.com/v1",aF=3600*1e3,lF="installations",uF="Installations";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cF={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},Ys=new eo(lF,uF,cF);function tS(n){return n instanceof nr&&n.code.includes("request-failed")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nS({projectId:n}){return`${oF}/projects/${n}/installations`}function rS(n){return{token:n.token,requestStatus:2,expiresIn:hF(n.expiresIn),creationTime:Date.now()}}async function iS(n,e){const i=(await e.json()).error;return Ys.create("request-failed",{requestName:n,serverCode:i.code,serverMessage:i.message,serverStatus:i.status})}function sS({apiKey:n}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":n})}function dF(n,{refreshToken:e}){const t=sS(n);return t.append("Authorization",fF(e)),t}async function oS(n){const e=await n();return e.status>=500&&e.status<600?n():e}function hF(n){return Number(n.replace("s","000"))}function fF(n){return`${eS} ${n}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pF({appConfig:n,heartbeatServiceProvider:e},{fid:t}){const i=nS(n),o=sS(n),a=e.getImmediate({optional:!0});if(a){const g=await a.getHeartbeatsHeader();g&&o.append("x-firebase-client",g)}const u={fid:t,authVersion:eS,appId:n.appId,sdkVersion:ZE},h={method:"POST",headers:o,body:JSON.stringify(u)},m=await oS(()=>fetch(i,h));if(m.ok){const g=await m.json();return{fid:g.fid||t,registrationStatus:2,refreshToken:g.refreshToken,authToken:rS(g.authToken)}}else throw await iS("Create Installation",m)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aS(n){return new Promise(e=>{setTimeout(e,n)})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mF(n){return btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gF=/^[cdef][\w-]{21}$/,Bp="";function yF(){try{const n=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(n),n[0]=112+n[0]%16;const t=vF(n);return gF.test(t)?t:Bp}catch{return Bp}}function vF(n){return mF(n).substr(0,22)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eh(n){return`${n.appName}!${n.appId}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lS=new Map;function uS(n,e){const t=eh(n);cS(t,e),_F(t,e)}function cS(n,e){const t=lS.get(n);if(t)for(const i of t)i(e)}function _F(n,e){const t=wF();t&&t.postMessage({key:n,fid:e}),EF()}let Ls=null;function wF(){return!Ls&&"BroadcastChannel"in self&&(Ls=new BroadcastChannel("[Firebase] FID Change"),Ls.onmessage=n=>{cS(n.data.key,n.data.fid)}),Ls}function EF(){lS.size===0&&Ls&&(Ls.close(),Ls=null)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const SF="firebase-installations-database",xF=1,Xs="firebase-installations-store";let Xf=null;function Zm(){return Xf||(Xf=Pd(SF,xF,{upgrade:(n,e)=>{switch(e){case 0:n.createObjectStore(Xs)}}})),Xf}async function Sd(n,e){const t=eh(n),o=(await Zm()).transaction(Xs,"readwrite"),a=o.objectStore(Xs),u=await a.get(t);return await a.put(e,t),await o.done,(!u||u.fid!==e.fid)&&uS(n,e.fid),e}async function dS(n){const e=eh(n),i=(await Zm()).transaction(Xs,"readwrite");await i.objectStore(Xs).delete(e),await i.done}async function th(n,e){const t=eh(n),o=(await Zm()).transaction(Xs,"readwrite"),a=o.objectStore(Xs),u=await a.get(t),h=e(u);return h===void 0?await a.delete(t):await a.put(h,t),await o.done,h&&(!u||u.fid!==h.fid)&&uS(n,h.fid),h}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function eg(n){let e;const t=await th(n.appConfig,i=>{const o=TF(i),a=IF(n,o);return e=a.registrationPromise,a.installationEntry});return t.fid===Bp?{installationEntry:await e}:{installationEntry:t,registrationPromise:e}}function TF(n){const e=n||{fid:yF(),registrationStatus:0};return hS(e)}function IF(n,e){if(e.registrationStatus===0){if(!navigator.onLine){const o=Promise.reject(Ys.create("app-offline"));return{installationEntry:e,registrationPromise:o}}const t={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},i=kF(n,t);return{installationEntry:t,registrationPromise:i}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:AF(n)}:{installationEntry:e}}async function kF(n,e){try{const t=await pF(n,e);return Sd(n.appConfig,t)}catch(t){throw tS(t)&&t.customData.serverCode===409?await dS(n.appConfig):await Sd(n.appConfig,{fid:e.fid,registrationStatus:0}),t}}async function AF(n){let e=await d_(n.appConfig);for(;e.registrationStatus===1;)await aS(100),e=await d_(n.appConfig);if(e.registrationStatus===0){const{installationEntry:t,registrationPromise:i}=await eg(n);return i||t}return e}function d_(n){return th(n,e=>{if(!e)throw Ys.create("installation-not-found");return hS(e)})}function hS(n){return bF(n)?{fid:n.fid,registrationStatus:0}:n}function bF(n){return n.registrationStatus===1&&n.registrationTime+XE<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function RF({appConfig:n,heartbeatServiceProvider:e},t){const i=CF(n,t),o=dF(n,t),a=e.getImmediate({optional:!0});if(a){const g=await a.getHeartbeatsHeader();g&&o.append("x-firebase-client",g)}const u={installation:{sdkVersion:ZE,appId:n.appId}},h={method:"POST",headers:o,body:JSON.stringify(u)},m=await oS(()=>fetch(i,h));if(m.ok){const g=await m.json();return rS(g)}else throw await iS("Generate Auth Token",m)}function CF(n,{fid:e}){return`${nS(n)}/${e}/authTokens:generate`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tg(n,e=!1){let t;const i=await th(n.appConfig,a=>{if(!fS(a))throw Ys.create("not-registered");const u=a.authToken;if(!e&&FF(u))return a;if(u.requestStatus===1)return t=PF(n,e),a;{if(!navigator.onLine)throw Ys.create("app-offline");const h=MF(a);return t=DF(n,h),h}});return t?await t:i.authToken}async function PF(n,e){let t=await h_(n.appConfig);for(;t.authToken.requestStatus===1;)await aS(100),t=await h_(n.appConfig);const i=t.authToken;return i.requestStatus===0?tg(n,e):i}function h_(n){return th(n,e=>{if(!fS(e))throw Ys.create("not-registered");const t=e.authToken;return jF(t)?{...e,authToken:{requestStatus:0}}:e})}async function DF(n,e){try{const t=await RF(n,e),i={...e,authToken:t};return await Sd(n.appConfig,i),t}catch(t){if(tS(t)&&(t.customData.serverCode===401||t.customData.serverCode===404))await dS(n.appConfig);else{const i={...e,authToken:{requestStatus:0}};await Sd(n.appConfig,i)}throw t}}function fS(n){return n!==void 0&&n.registrationStatus===2}function FF(n){return n.requestStatus===2&&!NF(n)}function NF(n){const e=Date.now();return e<n.creationTime||n.creationTime+n.expiresIn<e+aF}function MF(n){const e={requestStatus:1,requestTime:Date.now()};return{...n,authToken:e}}function jF(n){return n.requestStatus===1&&n.requestTime+XE<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function OF(n){const e=n,{installationEntry:t,registrationPromise:i}=await eg(e);return i?i.catch(console.error):tg(e).catch(console.error),t.fid}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function LF(n,e=!1){const t=n;return await VF(t),(await tg(t,e)).token}async function VF(n){const{registrationPromise:e}=await eg(n);e&&await e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BF(n){if(!n||!n.options)throw Zf("App Configuration");if(!n.name)throw Zf("App Name");const e=["projectId","apiKey","appId"];for(const t of e)if(!n.options[t])throw Zf(t);return{appName:n.name,projectId:n.options.projectId,apiKey:n.options.apiKey,appId:n.options.appId}}function Zf(n){return Ys.create("missing-app-config-values",{valueName:n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pS="installations",UF="installations-internal",zF=n=>{const e=n.getProvider("app").getImmediate(),t=BF(e),i=no(e,"heartbeat");return{app:e,appConfig:t,heartbeatServiceProvider:i,_delete:()=>Promise.resolve()}},WF=n=>{const e=n.getProvider("app").getImmediate(),t=no(e,pS).getImmediate();return{getId:()=>OF(t),getToken:o=>LF(t,o)}};function $F(){Yn(new Nn(pS,zF,"PUBLIC")),Yn(new Nn(UF,WF,"PRIVATE"))}$F();an(YE,Xm);an(YE,Xm,"esm2020");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HF="/firebase-messaging-sw.js",qF="/firebase-cloud-messaging-push-scope",mS="BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",KF="https://fcmregistrations.googleapis.com/v1",gS="google.c.a.c_id",GF="google.c.a.c_l",QF="google.c.a.ts",JF="google.c.a.e",f_=1e4;var p_;(function(n){n[n.DATA_MESSAGE=1]="DATA_MESSAGE",n[n.DISPLAY_NOTIFICATION=3]="DISPLAY_NOTIFICATION"})(p_||(p_={}));/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License. You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under the License
 * is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express
 * or implied. See the License for the specific language governing permissions and limitations under
 * the License.
 */var Ql;(function(n){n.PUSH_RECEIVED="push-received",n.NOTIFICATION_CLICKED="notification-clicked"})(Ql||(Ql={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yr(n){const e=new Uint8Array(n);return btoa(String.fromCharCode(...e)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}function YF(n){const e="=".repeat((4-n.length%4)%4),t=(n+e).replace(/\-/g,"+").replace(/_/g,"/"),i=atob(t),o=new Uint8Array(i.length);for(let a=0;a<i.length;++a)o[a]=i.charCodeAt(a);return o}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ep="fcm_token_details_db",XF=5,m_="fcm_token_object_Store";async function ZF(n){if("databases"in indexedDB&&!(await indexedDB.databases()).map(a=>a.name).includes(ep))return null;let e=null;return(await Pd(ep,XF,{upgrade:async(i,o,a,u)=>{if(o<2||!i.objectStoreNames.contains(m_))return;const h=u.objectStore(m_),m=await h.index("fcmSenderId").get(n);if(await h.clear(),!!m){if(o===2){const g=m;if(!g.auth||!g.p256dh||!g.endpoint)return;e={token:g.fcmToken,createTime:g.createTime??Date.now(),subscriptionOptions:{auth:g.auth,p256dh:g.p256dh,endpoint:g.endpoint,swScope:g.swScope,vapidKey:typeof g.vapidKey=="string"?g.vapidKey:Yr(g.vapidKey)}}}else if(o===3){const g=m;e={token:g.fcmToken,createTime:g.createTime,subscriptionOptions:{auth:Yr(g.auth),p256dh:Yr(g.p256dh),endpoint:g.endpoint,swScope:g.swScope,vapidKey:Yr(g.vapidKey)}}}else if(o===4){const g=m;e={token:g.fcmToken,createTime:g.createTime,subscriptionOptions:{auth:Yr(g.auth),p256dh:Yr(g.p256dh),endpoint:g.endpoint,swScope:g.swScope,vapidKey:Yr(g.vapidKey)}}}}}})).close(),await Bf(ep),await Bf("fcm_vapid_details_db"),await Bf("undefined"),eN(e)?e:null}function eN(n){if(!n||!n.subscriptionOptions)return!1;const{subscriptionOptions:e}=n;return typeof n.createTime=="number"&&n.createTime>0&&typeof n.token=="string"&&n.token.length>0&&typeof e.auth=="string"&&e.auth.length>0&&typeof e.p256dh=="string"&&e.p256dh.length>0&&typeof e.endpoint=="string"&&e.endpoint.length>0&&typeof e.swScope=="string"&&e.swScope.length>0&&typeof e.vapidKey=="string"&&e.vapidKey.length>0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tN="firebase-messaging-database",nN=1,Jl="firebase-messaging-store";let tp=null;function yS(){return tp||(tp=Pd(tN,nN,{upgrade:(n,e)=>{switch(e){case 0:n.createObjectStore(Jl)}}})),tp}async function rN(n){const e=vS(n),i=await(await yS()).transaction(Jl).objectStore(Jl).get(e);if(i)return i;{const o=await ZF(n.appConfig.senderId);if(o)return await ng(n,o),o}}async function ng(n,e){const t=vS(n),o=(await yS()).transaction(Jl,"readwrite");return await o.objectStore(Jl).put(e,t),await o.done,e}function vS({appConfig:n}){return n.appId}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iN={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"only-available-in-window":"This method is available in a Window context.","only-available-in-sw":"This method is available in a service worker context.","permission-default":"The notification permission was not granted and dismissed instead.","permission-blocked":"The notification permission was not granted and blocked instead.","unsupported-browser":"This browser doesn't support the API's required to use the Firebase SDK.","indexed-db-unsupported":"This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)","failed-service-worker-registration":"We are unable to register the default service worker. {$browserErrorMessage}","token-subscribe-failed":"A problem occurred while subscribing the user to FCM: {$errorInfo}","token-subscribe-no-token":"FCM returned no token when subscribing the user to push.","token-unsubscribe-failed":"A problem occurred while unsubscribing the user from FCM: {$errorInfo}","token-update-failed":"A problem occurred while updating the user from FCM: {$errorInfo}","token-update-no-token":"FCM returned no token when updating the user to push.","use-sw-after-get-token":"The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.","invalid-sw-registration":"The input to useServiceWorker() must be a ServiceWorkerRegistration.","invalid-bg-handler":"The input to setBackgroundMessageHandler() must be a function.","invalid-vapid-key":"The public VAPID key must be a string.","use-vapid-key-after-get-token":"The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used."},qt=new eo("messaging","Messaging",iN);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sN(n,e){const t=await ig(n),i=_S(e),o={method:"POST",headers:t,body:JSON.stringify(i)};let a;try{a=await(await fetch(rg(n.appConfig),o)).json()}catch(u){throw qt.create("token-subscribe-failed",{errorInfo:u==null?void 0:u.toString()})}if(a.error){const u=a.error.message;throw qt.create("token-subscribe-failed",{errorInfo:u})}if(!a.token)throw qt.create("token-subscribe-no-token");return a.token}async function oN(n,e){const t=await ig(n),i=_S(e.subscriptionOptions),o={method:"PATCH",headers:t,body:JSON.stringify(i)};let a;try{a=await(await fetch(`${rg(n.appConfig)}/${e.token}`,o)).json()}catch(u){throw qt.create("token-update-failed",{errorInfo:u==null?void 0:u.toString()})}if(a.error){const u=a.error.message;throw qt.create("token-update-failed",{errorInfo:u})}if(!a.token)throw qt.create("token-update-no-token");return a.token}async function aN(n,e){const i={method:"DELETE",headers:await ig(n)};try{const a=await(await fetch(`${rg(n.appConfig)}/${e}`,i)).json();if(a.error){const u=a.error.message;throw qt.create("token-unsubscribe-failed",{errorInfo:u})}}catch(o){throw qt.create("token-unsubscribe-failed",{errorInfo:o==null?void 0:o.toString()})}}function rg({projectId:n}){return`${KF}/projects/${n}/registrations`}async function ig({appConfig:n,installations:e}){const t=await e.getToken();return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":n.apiKey,"x-goog-firebase-installations-auth":`FIS ${t}`})}function _S({p256dh:n,auth:e,endpoint:t,vapidKey:i}){const o={web:{endpoint:t,auth:e,p256dh:n}};return i!==mS&&(o.web.applicationPubKey=i),o}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lN=10080*60*1e3;async function uN(n){const e=await dN(n.swRegistration,n.vapidKey),t={vapidKey:n.vapidKey,swScope:n.swRegistration.scope,endpoint:e.endpoint,auth:Yr(e.getKey("auth")),p256dh:Yr(e.getKey("p256dh"))},i=await rN(n.firebaseDependencies);if(i){if(hN(i.subscriptionOptions,t))return Date.now()>=i.createTime+lN?cN(n,{token:i.token,createTime:Date.now(),subscriptionOptions:t}):i.token;try{await aN(n.firebaseDependencies,i.token)}catch(o){console.warn(o)}return g_(n.firebaseDependencies,t)}else return g_(n.firebaseDependencies,t)}async function cN(n,e){try{const t=await oN(n.firebaseDependencies,e),i={...e,token:t,createTime:Date.now()};return await ng(n.firebaseDependencies,i),t}catch(t){throw t}}async function g_(n,e){const i={token:await sN(n,e),createTime:Date.now(),subscriptionOptions:e};return await ng(n,i),i.token}async function dN(n,e){const t=await n.pushManager.getSubscription();return t||n.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:YF(e)})}function hN(n,e){const t=e.vapidKey===n.vapidKey,i=e.endpoint===n.endpoint,o=e.auth===n.auth,a=e.p256dh===n.p256dh;return t&&i&&o&&a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function y_(n){const e={from:n.from,collapseKey:n.collapse_key,messageId:n.fcmMessageId};return fN(e,n),pN(e,n),mN(e,n),e}function fN(n,e){if(!e.notification)return;n.notification={};const t=e.notification.title;t&&(n.notification.title=t);const i=e.notification.body;i&&(n.notification.body=i);const o=e.notification.image;o&&(n.notification.image=o);const a=e.notification.icon;a&&(n.notification.icon=a)}function pN(n,e){e.data&&(n.data=e.data)}function mN(n,e){var o,a,u,h;if(!e.fcmOptions&&!((o=e.notification)!=null&&o.click_action))return;n.fcmOptions={};const t=((a=e.fcmOptions)==null?void 0:a.link)??((u=e.notification)==null?void 0:u.click_action);t&&(n.fcmOptions.link=t);const i=(h=e.fcmOptions)==null?void 0:h.analytics_label;i&&(n.fcmOptions.analyticsLabel=i)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gN(n){return typeof n=="object"&&!!n&&gS in n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yN(n){if(!n||!n.options)throw np("App Configuration Object");if(!n.name)throw np("App Name");const e=["projectId","apiKey","appId","messagingSenderId"],{options:t}=n;for(const i of e)if(!t[i])throw np(i);return{appName:n.name,projectId:t.projectId,apiKey:t.apiKey,appId:t.appId,senderId:t.messagingSenderId}}function np(n){return qt.create("missing-app-config-values",{valueName:n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vN{constructor(e,t,i){this.deliveryMetricsExportedToBigQueryEnabled=!1,this.onBackgroundMessageHandler=null,this.onMessageHandler=null,this.logEvents=[],this.isLogServiceStarted=!1;const o=yN(e);this.firebaseDependencies={app:e,appConfig:o,installations:t,analyticsProvider:i}}_delete(){return Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _N(n){try{n.swRegistration=await navigator.serviceWorker.register(HF,{scope:qF}),n.swRegistration.update().catch(()=>{}),await wN(n.swRegistration)}catch(e){throw qt.create("failed-service-worker-registration",{browserErrorMessage:e==null?void 0:e.message})}}async function wN(n){return new Promise((e,t)=>{const i=setTimeout(()=>t(new Error(`Service worker not registered after ${f_} ms`)),f_),o=n.installing||n.waiting;n.active?(clearTimeout(i),e()):o?o.onstatechange=a=>{var u;((u=a.target)==null?void 0:u.state)==="activated"&&(o.onstatechange=null,clearTimeout(i),e())}:(clearTimeout(i),t(new Error("No incoming service worker found.")))})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function EN(n,e){if(!e&&!n.swRegistration&&await _N(n),!(!e&&n.swRegistration)){if(!(e instanceof ServiceWorkerRegistration))throw qt.create("invalid-sw-registration");n.swRegistration=e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function SN(n,e){e?n.vapidKey=e:n.vapidKey||(n.vapidKey=mS)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wS(n,e){if(!navigator)throw qt.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw qt.create("permission-blocked");return await SN(n,e==null?void 0:e.vapidKey),await EN(n,e==null?void 0:e.serviceWorkerRegistration),uN(n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xN(n,e,t){const i=TN(e);(await n.firebaseDependencies.analyticsProvider.get()).logEvent(i,{message_id:t[gS],message_name:t[GF],message_time:t[QF],message_device_time:Math.floor(Date.now()/1e3)})}function TN(n){switch(n){case Ql.NOTIFICATION_CLICKED:return"notification_open";case Ql.PUSH_RECEIVED:return"notification_foreground";default:throw new Error}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function IN(n,e){const t=e.data;if(!t.isFirebaseMessaging)return;n.onMessageHandler&&t.messageType===Ql.PUSH_RECEIVED&&(typeof n.onMessageHandler=="function"?n.onMessageHandler(y_(t)):n.onMessageHandler.next(y_(t)));const i=t.data;gN(i)&&i[JF]==="1"&&await xN(n,t.messageType,i)}const v_="@firebase/messaging",__="0.12.25";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kN=n=>{const e=new vN(n.getProvider("app").getImmediate(),n.getProvider("installations-internal").getImmediate(),n.getProvider("analytics-internal"));return navigator.serviceWorker.addEventListener("message",t=>IN(e,t)),e},AN=n=>{const e=n.getProvider("messaging").getImmediate();return{getToken:i=>wS(e,i)}};function bN(){Yn(new Nn("messaging",kN,"PUBLIC")),Yn(new Nn("messaging-internal",AN,"PRIVATE")),an(v_,__),an(v_,__,"esm2020")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ES(){try{await o1()}catch{return!1}return typeof window<"u"&&s1()&&tk()&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&"fetch"in window&&ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification")&&PushSubscription.prototype.hasOwnProperty("getKey")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function RN(n,e){if(!navigator)throw qt.create("only-available-in-window");return n.onMessageHandler=e,()=>{n.onMessageHandler=null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CN(n=Dd()){return ES().then(e=>{if(!e)throw qt.create("unsupported-browser")},e=>{throw qt.create("indexed-db-unsupported")}),no(Ye(n),"messaging").getImmediate()}async function PN(n,e){return n=Ye(n),wS(n,e)}function DN(n,e){return n=Ye(n),RN(n,e)}bN();const FN={apiKey:"AIzaSyChl8d8E0BgiqcQ3hQZeXPxe-FtGK2baEo",authDomain:"hospital-complaint-management.firebaseapp.com",projectId:"hospital-complaint-management",storageBucket:"hospital-complaint-management.firebasestorage.app",messagingSenderId:"478596493708",appId:"1:478596493708:web:fa28613c5850042d8526a9",measurementId:"G-523Q06XLLT"},nh=u1(FN),dt=xR(nh),SS=$C(nh),Xr=iF(nh),w_=async()=>await ES()?CN(nh):null,xS=P.createContext(null);function NN({children:n}){const[e,t]=P.useState(null),[i,o]=P.useState(null),[a,u]=P.useState(!0);P.useEffect(()=>{let _=!1;return KP(Xr,async T=>{if(t(T),T)try{const D=await Ia(ln(dt,"users",T.uid));o(D.exists()?D.data():null)}catch{o(null)}else o(null);_||(_=!0,u(!1))})},[]);async function h(_,S){return BE(Xr,_,S)}async function m(){await _d(Xr)}async function g(_,S,T){const D=await VE(Xr,_,S);return await pd(ln(dt,"users",D.user.uid),{uid:D.user.uid,email:_,displayName:T,role:"",status:"pending",createdAt:Zn(),updatedAt:Zn()}),await _d(Xr),D}return f.jsx(xS.Provider,{value:{user:e,userData:i,loading:a,login:h,logout:m,register:g},children:n})}function di(){const n=P.useContext(xS);if(!n)throw new Error("useAuth must be used within <AuthProvider>");return n}const E_="M 0,22 L 15,22 C 18,22 20,14 25,14 C 30,14 32,22 40,22 L 47,22 L 51,27 L 58,3 L 63,33 L 67,22 C 74,22 80,10 88,10 C 96,10 102,22 108,22 L 200,22";function sg(){return f.jsx("div",{style:{position:"relative",width:200,height:44,overflow:"hidden",margin:"0 auto"},"aria-hidden":"true",children:f.jsxs("svg",{style:{position:"absolute",top:0,left:0,width:400,height:44,animation:"ecgScroll 2s linear infinite"},viewBox:"0 0 400 44",fill:"none",children:[f.jsx("path",{d:E_,stroke:"#0D7377",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"}),f.jsx("path",{d:E_,stroke:"#0D7377",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",transform:"translate(200,0)"})]})})}const MN=[{name:"Hospital Kuala Lumpur",abbr:"HKL"},{name:"Hospital Pulau Pinang",abbr:"HPP"},{name:"Hospital Sultanah Aminah",abbr:"HSA"},{name:"Hospital Raja Perempuan Zainab II",abbr:"HRPZ II"},{name:"Hospital Umum Sarawak",abbr:"HUS"},{name:"Hospital Queen Elizabeth",abbr:"HQE"},{name:"Hospital Tengku Ampuan Rahimah",abbr:"HTAR"},{name:"Hospital Sultanah Nur Zahirah",abbr:"HSNZ"},{name:"Hospital Raja Permaisuri Bainun",abbr:"HRPB"},{name:"Hospital Tengku Ampuan Afzan",abbr:"HTAA"},{name:"Hospital Seri Manjung",abbr:"HSM"},{name:"Hospital Tuanku Ja'afar",abbr:"HTJ"},{name:"Hospital Melaka",abbr:"HM"},{name:"Hospital Sultan Haji Ahmad Shah",abbr:"HSHAS"},{name:"Hospital Duchess of Kent",abbr:"HDOK"},{name:"Hospital Sultanah Fatimah",abbr:"HSF"},{name:"Hospital Sultan Abdul Halim",abbr:"HSAH"},{name:"Hospital Taiping",abbr:"HTP"},{name:"Hospital Sungai Buloh",abbr:"HSGB"},{name:"Hospital Selayang",abbr:"HS"},{name:"Hospital Putrajaya",abbr:"HPJ"},{name:"Hospital Canselor Tuanku Muhriz",abbr:"HCTM"}];function jN({count:n}){return n?f.jsx("div",{style:{position:"absolute",top:-8,right:-8,minWidth:22,height:22,borderRadius:11,background:"#EF4444",color:"#fff",fontSize:11,fontWeight:700,fontFamily:"'Plus Jakarta Sans', sans-serif",display:"flex",alignItems:"center",justifyContent:"center",paddingInline:5,boxShadow:"0 1px 4px rgba(239,68,68,0.45)",zIndex:10,animation:"pulseDot 2.4s ease-in-out infinite"},children:n>99?"99+":n}):null}function rp({to:n,icon:e,title:t,subtitle:i,badge:o,statusDot:a,statusText:u}){return f.jsx(xr,{to:n,style:{display:"block"},children:f.jsxs("div",{style:{position:"relative",padding:"20px",borderRadius:16,background:"#fff",border:"1px solid #E5E7EB",boxShadow:"0 1px 4px rgba(0,0,0,0.06)",transition:"transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease",cursor:"pointer",height:"100%"},onMouseEnter:h=>{h.currentTarget.style.transform="translateY(-2px) scale(1.02)",h.currentTarget.style.boxShadow="0 8px 24px rgba(13,115,119,0.12)",h.currentTarget.style.borderColor="rgba(13,115,119,0.3)"},onMouseLeave:h=>{h.currentTarget.style.transform="",h.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,0.06)",h.currentTarget.style.borderColor="#E5E7EB"},children:[f.jsx(jN,{count:o}),f.jsx("div",{style:{width:48,height:48,borderRadius:12,background:"rgba(13,115,119,0.08)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:12},children:f.jsx(e,{size:22,color:"#0D7377",strokeWidth:1.75})}),f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:14,color:"#111827",lineHeight:1.3},children:t}),f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#6B7280",marginTop:3},children:i}),o>0&&f.jsxs("div",{style:{marginTop:12,display:"inline-flex",alignItems:"center",gap:5,background:`${a}18`,borderRadius:99,paddingInline:8,paddingBlock:3},children:[f.jsx("div",{style:{width:6,height:6,borderRadius:3,background:a}}),f.jsxs("span",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:600,color:a},children:[o," ",u]})]})]})})}function ON(){const{user:n,userData:e,logout:t}=di(),[i,o]=P.useState(0),[a,u]=P.useState(0),[h,m]=P.useState(!1);P.useEffect(()=>{const F=Ks(li(dt,"complaints"),Np("status","==","Pending")),j=ui(F,q=>o(q.size)),U=Ks(li(dt,"complaints"),Np("status","==","In Progress")),$=ui(U,q=>u(q.size));return()=>{j(),$()}},[]);const g=!!n&&(e==null?void 0:e.status)==="approved",_=e==null?void 0:e.role,S=g&&(_==="helpdesk"||_==="admin"),T=g&&(_==="biomed"||_==="admin"),D=g&&_==="admin",V=S||T||D;return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"48px 16px",position:"relative",overflow:"hidden"},children:[f.jsx("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,pointerEvents:"none",backgroundImage:"radial-gradient(circle, #0D7377 1px, transparent 1px)",backgroundSize:"28px 28px",opacity:.035}}),g?f.jsxs("div",{style:{position:"fixed",top:12,right:12,display:"flex",alignItems:"center",gap:8,zIndex:50},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,padding:"6px 12px",borderRadius:10,background:"#fff",border:"1px solid #E5E7EB",boxShadow:"0 1px 4px rgba(0,0,0,0.06)",fontFamily:"'DM Sans', sans-serif",fontSize:12,fontWeight:600,color:"#374151",maxWidth:140,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[f.jsx(Zs,{size:12,color:"#0D7377"}),(e==null?void 0:e.displayName)||(e==null?void 0:e.email)]}),f.jsxs("button",{onClick:t,style:{display:"flex",alignItems:"center",gap:5,padding:"6px 12px",borderRadius:10,background:"#FEF2F2",border:"1px solid #FECACA",cursor:"pointer",fontFamily:"'DM Sans', sans-serif",fontSize:12,fontWeight:600,color:"#DC2626",transition:"background 0.15s"},onMouseEnter:F=>{F.currentTarget.style.background="#FEE2E2"},onMouseLeave:F=>{F.currentTarget.style.background="#FEF2F2"},children:[f.jsx(Rd,{size:12}),"Logout"]})]}):f.jsxs("button",{onClick:()=>m(!0),style:{position:"fixed",top:16,right:16,display:"flex",alignItems:"center",gap:6,padding:"8px 14px",borderRadius:10,background:"#fff",border:"1px solid #E5E7EB",boxShadow:"0 1px 4px rgba(0,0,0,0.08)",cursor:"pointer",fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:13,color:"#0D7377",transition:"box-shadow 0.15s ease, border-color 0.15s ease",zIndex:50},onMouseEnter:F=>{F.currentTarget.style.boxShadow="0 4px 12px rgba(13,115,119,0.15)",F.currentTarget.style.borderColor="rgba(13,115,119,0.35)"},onMouseLeave:F=>{F.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,0.08)",F.currentTarget.style.borderColor="#E5E7EB"},children:[f.jsx(II,{size:15,strokeWidth:2}),"HSB"]}),f.jsxs("div",{style:{width:"100%",maxWidth:440,animation:"fadeSlideUp 0.4s ease-out both"},children:[f.jsxs("div",{style:{textAlign:"center",marginBottom:36},children:[f.jsx(sg,{}),f.jsx("h1",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:800,fontSize:"2.5rem",color:"#0D7377",lineHeight:1.1,marginTop:12,letterSpacing:"-0.02em"},children:"Hospital"}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:"1.05rem",color:"#6B7280",letterSpacing:"0.12em",marginTop:4,textTransform:"uppercase"},children:"Complaint Management"})]}),f.jsx(xr,{to:"/nurse",style:{display:"block",marginBottom:20},children:f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,padding:"20px 22px",borderRadius:18,background:"linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)",boxShadow:"0 8px 32px rgba(13,115,119,0.30), 0 2px 8px rgba(13,115,119,0.18)",color:"#fff",cursor:"pointer",transition:"transform 0.15s ease, box-shadow 0.15s ease"},onMouseEnter:F=>{F.currentTarget.style.transform="translateY(-2px) scale(1.015)",F.currentTarget.style.boxShadow="0 12px 40px rgba(13,115,119,0.40)"},onMouseLeave:F=>{F.currentTarget.style.transform="",F.currentTarget.style.boxShadow="0 8px 32px rgba(13,115,119,0.30), 0 2px 8px rgba(13,115,119,0.18)"},children:[f.jsx("div",{style:{flexShrink:0,width:56,height:56,borderRadius:14,background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center"},children:f.jsx(RI,{size:28,strokeWidth:1.75})}),f.jsxs("div",{style:{flex:1},children:[f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:18,lineHeight:1.2},children:"Nurse / Ward Staff"}),f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"rgba(255,255,255,0.78)",marginTop:2},children:"Submit Equipment Complaint"})]}),f.jsx(jf,{size:20,color:"rgba(255,255,255,0.65)"})]})}),V&&f.jsxs(f.Fragment,{children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:16},children:[f.jsx("div",{style:{flex:1,height:1,background:"#D1D5DB"}}),f.jsx("span",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:600,color:"#9CA3AF",letterSpacing:"0.12em",textTransform:"uppercase"},children:"Management"}),f.jsx("div",{style:{flex:1,height:1,background:"#D1D5DB"}})]}),f.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3.5",children:[S&&f.jsx(rp,{to:"/helpdesk",icon:CI,title:"Helpdesk Staff",subtitle:"Review & assign complaints",badge:i,statusDot:"#F59E0B",statusText:"pending"}),T&&f.jsx(rp,{to:"/biomed",icon:tm,title:"Biomedical Engineer",subtitle:"Fix & close complaints",badge:a,statusDot:"#3B82F6",statusText:"in progress"}),D&&f.jsx(rp,{to:"/admin",icon:jI,title:"Admin Dashboard",subtitle:"Manage users & settings"})]})]}),f.jsxs("div",{style:{marginTop:20},children:[f.jsx("div",{style:{height:1,background:"#E5E7EB",marginBottom:16}}),f.jsx(xr,{to:"/feedback",style:{display:"block"},children:f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,padding:"18px 20px",borderRadius:16,background:"#fff",border:"1px solid #E5E7EB",boxShadow:"0 1px 4px rgba(0,0,0,0.06)",cursor:"pointer",transition:"transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease"},onMouseEnter:F=>{F.currentTarget.style.transform="translateY(-2px)",F.currentTarget.style.boxShadow="0 8px 24px rgba(13,115,119,0.10)",F.currentTarget.style.borderColor="rgba(13,115,119,0.25)"},onMouseLeave:F=>{F.currentTarget.style.transform="",F.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,0.06)",F.currentTarget.style.borderColor="#E5E7EB"},children:[f.jsx("div",{style:{flexShrink:0,width:44,height:44,borderRadius:12,background:"rgba(13,115,119,0.07)",display:"flex",alignItems:"center",justifyContent:"center"},children:f.jsx(J_,{size:20,color:"#0D7377",strokeWidth:1.75})}),f.jsxs("div",{style:{flex:1},children:[f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:14,color:"#111827",lineHeight:1.3},children:"Check Complaint Status"}),f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#6B7280",marginTop:2},children:"Search by asset number or ward"})]}),f.jsx(jf,{size:16,color:"#9CA3AF"})]})})]}),!g&&f.jsx("div",{style:{marginTop:12},children:f.jsx(xr,{to:"/login",style:{display:"block"},children:f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,padding:"18px 20px",borderRadius:16,background:"transparent",border:"1.5px dashed #D1D5DB",cursor:"pointer",transition:"border-color 0.15s ease, background 0.15s ease"},onMouseEnter:F=>{F.currentTarget.style.borderColor="#0D7377",F.currentTarget.style.background="rgba(13,115,119,0.03)"},onMouseLeave:F=>{F.currentTarget.style.borderColor="#D1D5DB",F.currentTarget.style.background="transparent"},children:[f.jsx("div",{style:{flexShrink:0,width:44,height:44,borderRadius:12,background:"rgba(13,115,119,0.06)",display:"flex",alignItems:"center",justifyContent:"center"},children:f.jsx(DI,{size:20,color:"#0D7377",strokeWidth:1.75})}),f.jsxs("div",{style:{flex:1},children:[f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:14,color:"#111827",lineHeight:1.3},children:"Staff Login"}),f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#6B7280",marginTop:2},children:"Helpdesk, Engineer & Admin access"})]}),f.jsx(jf,{size:16,color:"#9CA3AF"})]})})})]}),f.jsx("footer",{style:{marginTop:40,fontFamily:"'DM Sans', sans-serif",fontSize:11,color:"#9CA3AF",letterSpacing:"0.03em",animation:"fadeSlideUp 0.4s 0.2s ease-out both"},children:"© 2026 Hospital Complaint Management"}),h&&f.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"16px",zIndex:100},onClick:()=>m(!1),children:f.jsxs("div",{style:{width:"100%",maxWidth:420,maxHeight:"80dvh",borderRadius:20,background:"#fff",boxShadow:"0 24px 80px rgba(0,0,0,0.20)",overflow:"hidden",display:"flex",flexDirection:"column"},onClick:F=>F.stopPropagation(),children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"20px 20px 16px",borderBottom:"1px solid #F3F4F6"},children:[f.jsx("span",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:16,color:"#111827"},children:"Select Hospital"}),f.jsx("button",{onClick:()=>m(!1),style:{width:30,height:30,borderRadius:8,border:"1px solid #E5E7EB",background:"#F9FAFB",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:f.jsx(ii,{size:14,color:"#6B7280"})})]}),f.jsxs("div",{style:{overflowY:"auto",padding:"12px 16px 16px"},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 14px",borderRadius:12,background:"rgba(13,115,119,0.06)",border:"1px solid rgba(13,115,119,0.18)",cursor:"pointer",marginBottom:10},children:[f.jsxs("div",{children:[f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:13,color:"#0D7377"},children:"Hospital Sultanah Bahiyah II"}),f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:11,color:"#0D7377",opacity:.75,marginTop:1},children:"HSB"})]}),f.jsx("div",{style:{width:22,height:22,borderRadius:11,background:"#0D7377",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:f.jsx(kI,{size:13,color:"#fff",strokeWidth:2.5})})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:10},children:[f.jsx("div",{style:{flex:1,height:1,background:"#E5E7EB"}}),f.jsx("span",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:10,color:"#9CA3AF",letterSpacing:"0.1em",textTransform:"uppercase"},children:"Other hospitals"}),f.jsx("div",{style:{flex:1,height:1,background:"#E5E7EB"}})]}),MN.map(F=>f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 14px",borderRadius:10,opacity:.4,cursor:"not-allowed",marginBottom:2},children:[f.jsxs("div",{children:[f.jsx("span",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:600,fontSize:13,color:"#374151"},children:F.name}),f.jsxs("span",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:11,color:"#9CA3AF",marginLeft:6},children:["(",F.abbr,")"]})]}),f.jsx("span",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:11,color:"#9CA3AF",fontStyle:"italic"},children:"Not available"})]},F.abbr))]})]})})]})}function Dr({to:n,label:e="Back"}){const t=Pr(),i=()=>{t(n||-1)};return f.jsxs("button",{onClick:i,className:"flex items-center gap-2 text-[#0D7377] font-['DM_Sans'] font-medium hover:opacity-75 transition-opacity",children:[f.jsx(TI,{size:18}),e]})}function LN(){return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",display:"flex",flexDirection:"column",padding:"20px 16px",position:"relative",overflow:"hidden"},children:[f.jsx("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,pointerEvents:"none",backgroundImage:"radial-gradient(circle, #0D7377 1px, transparent 1px)",backgroundSize:"28px 28px",opacity:.035}}),f.jsx("div",{style:{position:"relative",zIndex:1},children:f.jsx(Dr,{to:"/"})}),f.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:20,position:"relative",zIndex:1,animation:"fadeSlideUp 0.35s ease-out both"},children:[f.jsxs("div",{style:{textAlign:"center"},children:[f.jsx("h1",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:800,fontSize:"1.75rem",color:"#0D7377",letterSpacing:"-0.025em",lineHeight:1.2},children:"Nurse / Ward Staff"}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#9CA3AF",marginTop:6,letterSpacing:"0.04em"},children:"Equipment Complaint Portal"})]}),f.jsx(xr,{to:"/nurse/new-complaint",style:{width:"100%",maxWidth:448,display:"block",textDecoration:"none"},children:f.jsxs("button",{style:{width:"100%",padding:"22px 28px",borderRadius:20,background:"linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)",color:"#fff",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:14,boxShadow:"0 12px 40px rgba(13,115,119,0.32), 0 4px 12px rgba(13,115,119,0.18)",transition:"transform 0.15s ease, box-shadow 0.15s ease"},onMouseEnter:n=>{n.currentTarget.style.transform="translateY(-2px) scale(1.01)",n.currentTarget.style.boxShadow="0 18px 52px rgba(13,115,119,0.42)"},onMouseLeave:n=>{n.currentTarget.style.transform="",n.currentTarget.style.boxShadow="0 12px 40px rgba(13,115,119,0.32), 0 4px 12px rgba(13,115,119,0.18)"},children:[f.jsx("div",{style:{width:44,height:44,borderRadius:12,background:"rgba(255,255,255,0.18)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:f.jsx(FI,{size:24,strokeWidth:2.5})}),f.jsx("span",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:"1.1rem",letterSpacing:"-0.01em"},children:"Submit Equipment Complaint"})]})})]})]})}const VN=[{label:"Wards",items:["Ward 1A","Ward 1B","Ward 1C","Ward 1D","Ward 2A","Ward 2B","Ward 2C","Ward 2D","Ward 3A","Ward 3B","Ward 3C","Ward 3D","Ward 4A","Ward 4B","Ward 4C","Ward 4D","Ward 5A","Ward 5B","Ward 5C","Ward 5D","Ward 6A","Ward 6B","Ward 6C","Ward 6D","Ward 7A","Ward 7B","Ward 7C","Ward 7D"]},{label:"Departments & Units",items:["Klinik Pakar","Emergency","Radiology","Forensik","Blood Bank","Rehabilitation","NICU","Labour Room","MOT","Laboratory","ICU","PICU","PHDW","OT","ICL","CCU","CRW","Burn Unit","Hemodinamik"]}];function TS(){const[n,e]=P.useState(VN),[t,i]=P.useState(!0);return P.useEffect(()=>ui(ln(dt,"wards","config"),a=>{const u=a.exists()?a.data().groups:null;u&&u.length>0&&e(u),i(!1)},()=>{i(!1)}),[]),{wardGroups:n,loading:t}}function BN({value:n,onChange:e,error:t,disabled:i,wardGroups:o=[]}){const[a,u]=P.useState(!1),[h,m]=P.useState(""),g=P.useRef(null),_=P.useRef(null);P.useEffect(()=>{if(!a)return;function U($){g.current&&!g.current.contains($.target)&&(u(!1),m(""))}return document.addEventListener("mousedown",U),()=>document.removeEventListener("mousedown",U)},[a]);const S=h.toLowerCase(),T=o.map(U=>({...U,items:U.items.filter($=>$.toLowerCase().includes(S))})).filter(U=>U.items.length>0);function D(U){e(U),u(!1),m("")}function V(U){U.stopPropagation(),e(""),m("")}function F(){if(i)return;const U=!a;u(U),U&&setTimeout(()=>{var $;return($=_.current)==null?void 0:$.focus()},30)}const j=t?"#EF4444":a?"#0D7377":"#D1D5DB";return f.jsxs("div",{ref:g,style:{position:"relative"},children:[f.jsxs("div",{role:"combobox","aria-expanded":a,onClick:F,style:{display:"flex",alignItems:"center",gap:8,padding:"0 12px",height:44,borderRadius:10,border:`1.5px solid ${j}`,background:i?"#F9FAFB":"#fff",cursor:i?"not-allowed":"pointer",transition:"border-color 0.15s",fontFamily:"'DM Sans', sans-serif",fontSize:14,userSelect:"none"},children:[f.jsx("span",{style:{flex:1,color:n?"#111827":"#9CA3AF",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:n||"Search or select ward..."}),n?f.jsx("button",{type:"button",onClick:V,style:{flexShrink:0,width:20,height:20,borderRadius:99,border:"none",background:"#F3F4F6",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:0},"aria-label":"Clear selection",children:f.jsx(ii,{size:11,color:"#6B7280"})}):f.jsx(Yp,{size:16,color:"#9CA3AF",style:{flexShrink:0,transform:a?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.2s"}})]}),a&&f.jsxs("div",{style:{position:"absolute",top:"calc(100% + 6px)",left:0,right:0,zIndex:200,borderRadius:12,background:"#fff",border:"1.5px solid #E5E7EB",boxShadow:"0 8px 32px rgba(0,0,0,0.13)",overflow:"hidden"},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 12px",borderBottom:"1px solid #F0F2F5"},children:[f.jsx("input",{ref:_,type:"text",value:h,onChange:U=>m(U.target.value),onKeyDown:U=>{U.key==="Escape"&&(u(!1),m(""))},placeholder:"Search or select ward...",style:{flex:1,border:"none",outline:"none",fontFamily:"'DM Sans', sans-serif",fontSize:16,color:"#111827",background:"transparent"}}),h&&f.jsx("button",{type:"button",onClick:()=>m(""),style:{border:"none",background:"none",cursor:"pointer",padding:0,display:"flex"},children:f.jsx(ii,{size:13,color:"#9CA3AF"})})]}),f.jsx("div",{style:{maxHeight:200,overflowY:"auto",WebkitOverflowScrolling:"touch"},children:T.length===0?f.jsx("div",{style:{padding:"20px 12px",textAlign:"center",fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#9CA3AF"},children:"No wards found"}):T.map(U=>f.jsxs("div",{children:[f.jsx("div",{style:{padding:"8px 12px 4px",fontFamily:"'DM Sans', sans-serif",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.12em",color:"#9CA3AF",background:"#FAFAFA",borderBottom:"1px solid #F3F4F6"},children:U.label}),U.items.map($=>f.jsx("div",{onMouseDown:q=>{q.preventDefault(),D($)},style:{padding:"10px 14px",fontFamily:"'DM Sans', sans-serif",fontSize:13,color:$===n?"#0D7377":"#111827",fontWeight:$===n?600:400,background:$===n?"rgba(13,115,119,0.06)":"transparent",cursor:"pointer",borderBottom:"1px solid #F9FAFB",transition:"background 0.1s"},onMouseEnter:q=>{$!==n&&(q.currentTarget.style.background="#F9FAFB")},onMouseLeave:q=>{q.currentTarget.style.background=$===n?"rgba(13,115,119,0.06)":"transparent"},children:$},$))]},U.label))})]})]})}function Yo({label:n,error:e,children:t}){return f.jsxs("div",{style:{marginBottom:20},children:[f.jsxs("label",{style:{display:"block",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#6B7280",marginBottom:6,fontFamily:"'DM Sans', sans-serif"},children:[n," ",f.jsx("span",{style:{color:"#EF4444",fontWeight:900},children:"*"})]}),t,e&&f.jsxs("p",{style:{fontSize:12,color:"#EF4444",marginTop:5,fontFamily:"'DM Sans', sans-serif",display:"flex",alignItems:"center",gap:4},children:[f.jsx(Sn,{size:12}),e]})]})}function ip({children:n}){return f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,margin:"8px 0 20px"},children:[f.jsx("div",{style:{flex:1,height:1,background:"#F0F2F5"}}),f.jsx("span",{style:{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.18em",color:"#BABFC7",fontFamily:"'DM Sans', sans-serif",whiteSpace:"nowrap"},children:n}),f.jsx("div",{style:{flex:1,height:1,background:"#F0F2F5"}})]})}function UN({toast:n}){if(!n)return null;const e=n.type==="success";return f.jsx("div",{style:{position:"fixed",bottom:32,left:0,right:0,display:"flex",justifyContent:"center",padding:"0 16px",zIndex:1e3,pointerEvents:"none"},children:f.jsxs("div",{style:{pointerEvents:"auto",animation:"toastSlideUp 0.35s cubic-bezier(0.34,1.56,0.64,1) both",display:"flex",alignItems:"center",gap:10,padding:"14px 20px",borderRadius:14,background:e?"#10B981":"#EF4444",color:"#fff",boxShadow:e?"0 8px 32px rgba(16,185,129,0.40)":"0 8px 32px rgba(239,68,68,0.40)",maxWidth:420,width:"100%"},children:[e?f.jsx(Ht,{size:18,strokeWidth:2}):f.jsx(Sn,{size:18,strokeWidth:2}),f.jsx("span",{style:{fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:14,lineHeight:1.4},children:n.message})]})})}function zN(){const n=Pr(),e=P.useRef(null),{wardGroups:t}=TS(),[i,o]=P.useState(null),[a,u]=P.useState(null),[h,m]=P.useState(""),[g,_]=P.useState(""),[S,T]=P.useState(""),[D,V]=P.useState(""),[F,j]=P.useState(""),[U,$]=P.useState({}),[q,Y]=P.useState(!1),[oe,re]=P.useState(null),I=b=>{var we;const L=(we=b.target.files)==null?void 0:we[0];if(!L)return;if(L.size>10*1024*1024){$(de=>({...de,image:"Image must be under 10 MB"}));return}o(L),$(de=>({...de,image:void 0}));const A=new FileReader;A.onload=de=>u(de.target.result),A.readAsDataURL(L),b.target.value=""},k=()=>{const b={};return i||(b.image="Photo of the problem is required"),h.trim()||(b.assetNumber="Asset number is required"),g.trim()||(b.ward="Ward / Location is required"),S.trim()||(b.description="Problem description is required"),D.trim()||(b.reporterName="Your name is required"),F.trim()||(b.phone="Phone number is required"),b},R=async b=>{b.preventDefault();const L=k();if(Object.keys(L).length>0){$(L),window.scrollTo({top:0,behavior:"smooth"});return}Y(!0),$({});try{const A=Date.now(),we=pE(SS,`complaints/${A}_${i.name}`);await hE(we,i);const de=await fE(we),Le=new Date,Ve=Le.getFullYear(),se=String(Le.getMonth()+1).padStart(2,"0"),ge=String(Le.getDate()).padStart(2,"0"),ue=String(Math.floor(Math.random()*900)+100),B=`CMP-${Ve}${se}${ge}-${ue}`;await jR(li(dt,"complaints"),{complaintId:B,assetNumber:h.trim(),ward:g.trim(),description:S.trim(),reporterName:D.trim(),phone:F.trim(),imageUrl:de,status:"Pending",workOrderNumber:"",createdAt:Zn(),updatedAt:Zn()}),re({type:"success",message:`${B} submitted successfully`}),setTimeout(()=>n("/"),2500)}catch(A){console.error("Submit error:",A),re({type:"error",message:"Submission failed. Please try again."}),setTimeout(()=>re(null),4e3),Y(!1)}},M={minHeight:188,borderRadius:14,border:`2px dashed ${U.image?"#EF4444":"#D1D5DB"}`,background:U.image?"rgba(239,68,68,0.03)":"rgba(13,115,119,0.025)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:10,cursor:"pointer",transition:"border-color 0.15s, background 0.15s",padding:"24px 16px"};return f.jsxs(f.Fragment,{children:[f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",paddingBottom:48},children:[f.jsx("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,pointerEvents:"none",backgroundImage:"radial-gradient(circle, #0D7377 1px, transparent 1px)",backgroundSize:"28px 28px",opacity:.035}}),f.jsxs("div",{style:{maxWidth:540,margin:"0 auto",padding:"20px 16px",position:"relative",zIndex:1,animation:"fadeSlideUp 0.35s ease-out both"},children:[f.jsx("div",{style:{marginBottom:20},children:f.jsx(Dr,{to:"/nurse"})}),f.jsxs("div",{style:{marginBottom:24},children:[f.jsx("h1",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:800,fontSize:"1.65rem",color:"#111827",letterSpacing:"-0.025em",lineHeight:1.2},children:"New Complaint"}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#6B7280",marginTop:4},children:"Document the equipment issue clearly"})]}),f.jsxs("form",{onSubmit:R,noValidate:!0,children:[f.jsxs("div",{style:{background:"#fff",borderRadius:20,border:"1px solid #F0F2F5",boxShadow:"0 2px 16px rgba(0,0,0,0.06)",padding:"24px 20px",marginBottom:16},children:[f.jsx("input",{type:"file",accept:"image/*",capture:"environment",ref:e,onChange:I,style:{display:"none"}}),f.jsx(Yo,{label:"Picture of Problem",error:U.image,children:a?f.jsxs("div",{style:{position:"relative",borderRadius:14,overflow:"hidden",cursor:"pointer",border:"1.5px solid #E5E7EB"},onClick:()=>{var b;return(b=e.current)==null?void 0:b.click()},children:[f.jsx("img",{src:a,alt:"Equipment problem preview",style:{width:"100%",height:220,objectFit:"cover",display:"block"}}),f.jsx("div",{style:{position:"absolute",bottom:0,left:0,right:0,padding:"40px 14px 12px",background:"linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)",display:"flex",justifyContent:"flex-end"},children:f.jsx("span",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:12,fontWeight:600,color:"#fff",background:"rgba(0,0,0,0.32)",padding:"4px 12px",borderRadius:20,backdropFilter:"blur(6px)"},children:"Tap to change"})})]}):f.jsxs("div",{style:M,onClick:()=>{var b;return(b=e.current)==null?void 0:b.click()},onMouseEnter:b=>{U.image||(b.currentTarget.style.borderColor="#0D7377",b.currentTarget.style.background="rgba(13,115,119,0.04)")},onMouseLeave:b=>{U.image||(b.currentTarget.style.borderColor="#D1D5DB",b.currentTarget.style.background="rgba(13,115,119,0.025)")},children:[f.jsx("div",{style:{width:56,height:56,borderRadius:14,background:"rgba(13,115,119,0.08)",display:"flex",alignItems:"center",justifyContent:"center"},children:f.jsx(Q_,{size:26,color:"#0D7377",strokeWidth:1.75})}),f.jsxs("div",{style:{textAlign:"center"},children:[f.jsx("p",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:600,fontSize:14,color:"#374151",marginBottom:3},children:"Tap to photograph equipment"}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#9CA3AF"},children:"or choose from gallery · JPG, PNG · Max 10 MB"})]})]})}),f.jsx(ip,{children:"Equipment Details"}),f.jsx(Yo,{label:"Asset Number",error:U.assetNumber,children:f.jsx("input",{type:"text",className:`form-input${U.assetNumber?" error":""}`,placeholder:"Enter asset number",value:h,onChange:b=>m(b.target.value),disabled:q})}),f.jsx(Yo,{label:"Ward / Location",error:U.ward,children:f.jsx(BN,{value:g,onChange:_,error:U.ward,disabled:q,wardGroups:t})}),f.jsx(ip,{children:"Problem Details"}),f.jsx(Yo,{label:"Problem Description",error:U.description,children:f.jsx("textarea",{className:`form-input${U.description?" error":""}`,style:{resize:"none",lineHeight:1.65},rows:4,placeholder:"Describe the equipment problem...",value:S,onChange:b=>T(b.target.value),disabled:q})}),f.jsx(ip,{children:"Contact Information"}),f.jsx(Yo,{label:"Reporter Name",error:U.reporterName,children:f.jsx("input",{type:"text",className:`form-input${U.reporterName?" error":""}`,placeholder:"Your full name",value:D,onChange:b=>V(b.target.value),disabled:q})}),f.jsx(Yo,{label:"Phone Number",error:U.phone,children:f.jsx("input",{type:"tel",className:`form-input${U.phone?" error":""}`,placeholder:"e.g. 012-3456789",value:F,onChange:b=>j(b.target.value),disabled:q})})]}),f.jsx("button",{type:"submit",disabled:q,style:{width:"100%",padding:"18px 24px",borderRadius:16,border:"none",cursor:q?"not-allowed":"pointer",background:q?"linear-gradient(135deg, #9CA3AF 0%, #6B7280 100%)":"linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",gap:10,boxShadow:q?"none":"0 8px 32px rgba(13,115,119,0.28)",transition:"background 0.2s, box-shadow 0.2s, transform 0.15s"},onMouseEnter:b=>{q||(b.currentTarget.style.transform="translateY(-1px)")},onMouseLeave:b=>{b.currentTarget.style.transform=""},children:q?f.jsxs(f.Fragment,{children:[f.jsx(cp,{size:18,className:"animate-spin"}),f.jsx("span",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:15},children:"Uploading & Submitting…"})]}):f.jsxs(f.Fragment,{children:[f.jsx(NI,{size:18,strokeWidth:2}),f.jsx("span",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:15},children:"Submit Complaint"})]})})]})]})]}),f.jsx(UN,{toast:oe})]})}const WN="BGCcXXzIYBXQd7xSnSHBiCuynhwavTVqy-l2uhHlE5y_LzRz517qwf24rPh_s6J-TtkQtc9OYeW4PMw7bIU1SfY";function IS({onForegroundMessage:n}={}){const{user:e}=di(),[t,i]=P.useState(!1),[o,a]=P.useState(!1),[u,h]=P.useState(!1),[m,g]=P.useState(null),_=P.useRef(n);_.current=n,P.useEffect(()=>{w_().then(T=>{T?g(T):console.warn("[FCM] Messaging not supported in this browser/environment")})},[]),P.useEffect(()=>{"Notification"in window&&(Notification.permission==="granted"&&i(!0),Notification.permission==="denied"&&a(!0))},[]),P.useEffect(()=>!t||!m?void 0:DN(m,D=>{var V,F;console.log("[FCM] Foreground message:",D),_.current&&_.current(D),Notification.permission==="granted"&&new Notification(((V=D.notification)==null?void 0:V.title)||"Notification",{body:((F=D.notification)==null?void 0:F.body)||"",icon:"/pwa-192x192.png"})}),[t,m]);async function S(){if(e){if(!("Notification"in window)){console.warn("[FCM] Browser does not support notifications");return}h(!0);try{const T=await w_();if(!T){console.warn("[FCM] Messaging not supported in this environment");return}const D=await Notification.requestPermission();if(console.log("[FCM] Permission result:",D),D!=="granted"){a(D==="denied");return}const V=await navigator.serviceWorker.ready;console.log("[FCM] Service worker ready:",V.scope);const F=await PN(T,{vapidKey:WN,serviceWorkerRegistration:V});if(console.log("[FCM] Token:",F),!F){console.warn("[FCM] No token received — check VAPID key and service worker");return}await lu(ln(dt,"users",e.uid),{fcmToken:F}),console.log("[FCM] Token saved to Firestore"),g(T),i(!0)}catch(T){console.error("[FCM] requestPermission failed:",T)}finally{h(!1)}}}return{requestPermission:S,isEnabled:t,isDenied:o,isLoading:u}}const kS={Pending:{color:"#F59E0B",bg:"#FEF3C7",accent:"#F59E0B"},"In Progress":{color:"#3B82F6",bg:"#DBEAFE",accent:"#3B82F6"},Completed:{color:"#10B981",bg:"#D1FAE5",accent:"#10B981"}},$N=["Total","Pending","In Progress","Completed"],HN={Total:"#0D7377",Pending:"#F59E0B","In Progress":"#3B82F6",Completed:"#10B981"};function qN(n){if(!n)return"—";const e=n.toDate?n.toDate():new Date(n),t=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],i=String(e.getDate()).padStart(2,"0"),o=t[e.getMonth()],a=e.getFullYear();let u=e.getHours();const h=String(e.getMinutes()).padStart(2,"0"),m=u>=12?"PM":"AM";return u=u%12||12,`${i} ${o} ${a}, ${u}:${h} ${m}`}function KN({status:n}){const e=kS[n]||{color:"#6B7280",bg:"#F3F4F6"};return f.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4,paddingInline:8,paddingBlock:3,borderRadius:99,background:e.bg,color:e.color,fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:11,whiteSpace:"nowrap",flexShrink:0},children:[f.jsx("span",{style:{width:5,height:5,borderRadius:"50%",background:e.color,flexShrink:0}}),n]})}function GN({complaint:n,onClick:e}){const t=(kS[n.status]||{}).accent||"#9CA3AF";return f.jsxs("div",{onClick:e,style:{display:"flex",borderRadius:16,background:"#fff",border:"1px solid #F0F2F5",boxShadow:"0 1px 6px rgba(0,0,0,0.06)",overflow:"hidden",cursor:"pointer",transition:"transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease",marginBottom:12},onMouseEnter:i=>{i.currentTarget.style.transform="translateY(-2px)",i.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,0.10)",i.currentTarget.style.borderColor="rgba(13,115,119,0.20)"},onMouseLeave:i=>{i.currentTarget.style.transform="",i.currentTarget.style.boxShadow="0 1px 6px rgba(0,0,0,0.06)",i.currentTarget.style.borderColor="#F0F2F5"},children:[f.jsx("div",{style:{width:4,background:t,flexShrink:0}}),f.jsxs("div",{style:{flex:1,padding:"14px 16px",minWidth:0},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:9},children:[f.jsx("span",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:13,color:"#111827",letterSpacing:"0.01em",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:n.complaintId}),f.jsx(KN,{status:n.status})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginBottom:9,flexWrap:"wrap"},children:[f.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#374151"},children:[f.jsx(Zl,{size:12,color:"#6B7280",strokeWidth:2}),n.ward]}),f.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#374151"},children:[f.jsx(eu,{size:12,color:"#6B7280",strokeWidth:2}),n.assetNumber]})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,fontFamily:"'DM Sans', sans-serif",fontSize:11,color:"#9CA3AF"},children:[f.jsx(Fn,{size:11,color:"#9CA3AF",strokeWidth:2}),qN(n.createdAt)]})]})]})}function QN({onEnable:n,isDenied:e,isLoading:t}){const[i,o]=P.useState(!1);return i?null:f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,background:"#EFF6FF",border:"1px solid #BFDBFE",borderRadius:12,padding:"10px 14px",marginBottom:16},children:[f.jsx(bd,{size:16,color:"#3B82F6",style:{flexShrink:0}}),f.jsx("span",{style:{flex:1,fontSize:13,color:"#1D4ED8",fontFamily:"'DM Sans', sans-serif"},children:e?"Notifications blocked — enable in browser settings.":"Enable notifications to get alerts for new complaints."}),!e&&f.jsx("button",{onClick:n,disabled:t,style:{background:"#3B82F6",color:"#fff",border:"none",borderRadius:8,padding:"5px 12px",fontSize:12,fontWeight:600,cursor:t?"wait":"pointer",fontFamily:"inherit",flexShrink:0},children:t?"Enabling…":"Enable"}),f.jsx("button",{onClick:()=>o(!0),style:{background:"none",border:"none",cursor:"pointer",padding:2,color:"#93C5FD",flexShrink:0},children:f.jsx(ii,{size:14})})]})}function JN({toast:n,onDismiss:e}){return P.useEffect(()=>{if(!n)return;const t=setTimeout(e,5e3);return()=>clearTimeout(t)},[n,e]),n?f.jsxs("div",{style:{position:"fixed",top:16,left:"50%",transform:"translateX(-50%)",zIndex:9999,maxWidth:360,width:"calc(100% - 32px)",background:"#111827",color:"#fff",borderRadius:12,padding:"12px 16px",boxShadow:"0 8px 24px rgba(0,0,0,0.25)",display:"flex",alignItems:"flex-start",gap:10},children:[f.jsx(bd,{size:16,style:{flexShrink:0,marginTop:2},color:"#60A5FA"}),f.jsxs("div",{style:{flex:1,minWidth:0},children:[f.jsx("div",{style:{fontSize:13,fontWeight:700,marginBottom:2,fontFamily:"'DM Sans', sans-serif"},children:n.title}),f.jsx("div",{style:{fontSize:12,color:"#D1D5DB",fontFamily:"'DM Sans', sans-serif"},children:n.body})]}),f.jsx("button",{onClick:e,style:{background:"none",border:"none",cursor:"pointer",color:"#6B7280",padding:0,flexShrink:0},children:f.jsx(ii,{size:14})})]}):null}function YN(){const n=Pr(),{userData:e,logout:t}=di(),[i,o]=P.useState([]),[a,u]=P.useState("Total"),[h,m]=P.useState(!1),[g,_]=P.useState(null);function S(){n("/"),t()}const T=P.useCallback(q=>{var Y,oe;_({title:((Y=q.notification)==null?void 0:Y.title)||"New Complaint",body:((oe=q.notification)==null?void 0:oe.body)||""})},[]),{requestPermission:D,isEnabled:V,isDenied:F,isLoading:j}=IS({onForegroundMessage:T});P.useEffect(()=>{const q=Ks(li(dt,"complaints"),Om("createdAt","desc"));return ui(q,oe=>{o(oe.docs.map(re=>({_id:re.id,...re.data()}))),m(!0)})},[]);const U={Total:i.length,Pending:i.filter(q=>q.status==="Pending").length,"In Progress":i.filter(q=>q.status==="In Progress").length,Completed:i.filter(q=>q.status==="Completed").length},$=a==="Total"?i:i.filter(q=>q.status===a);return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",paddingBottom:48},children:[f.jsx("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,pointerEvents:"none",backgroundImage:"radial-gradient(circle, #0D7377 1px, transparent 1px)",backgroundSize:"28px 28px",opacity:.035}}),f.jsxs("div",{style:{maxWidth:640,margin:"0 auto",padding:"20px 16px",position:"relative",zIndex:1,animation:"fadeSlideUp 0.35s ease-out both"},children:[f.jsx(JN,{toast:g,onDismiss:()=>_(null)}),f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20},children:[f.jsx(Dr,{to:"/"}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,padding:"6px 10px",borderRadius:10,background:"#fff",border:"1px solid #E5E7EB",fontFamily:"'DM Sans', sans-serif",fontSize:12,fontWeight:600,color:"#374151",maxWidth:130,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[f.jsx(Zs,{size:12,color:"#0D7377"}),(e==null?void 0:e.displayName)||(e==null?void 0:e.email)]}),f.jsxs("button",{onClick:S,style:{display:"flex",alignItems:"center",gap:5,padding:"6px 10px",borderRadius:10,background:"#FEF2F2",border:"1px solid #FECACA",cursor:"pointer",fontFamily:"'DM Sans', sans-serif",fontSize:12,fontWeight:600,color:"#DC2626"},children:[f.jsx(Rd,{size:12}),"Logout"]})]})]}),f.jsxs("div",{style:{marginBottom:24},children:[f.jsx("h1",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:800,fontSize:"1.65rem",color:"#111827",letterSpacing:"-0.025em",lineHeight:1.2},children:"Helpdesk Staff"}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#6B7280",marginTop:4},children:"Review and assign equipment complaints"})]}),!V&&f.jsx(QN,{onEnable:D,isDenied:F,isLoading:j}),f.jsx("div",{style:{overflowX:"auto",WebkitOverflowScrolling:"touch",marginBottom:20,paddingBottom:4},children:f.jsx("div",{style:{display:"flex",gap:8,minWidth:"max-content"},children:$N.map(q=>{const Y=a===q,oe=HN[q];return f.jsxs("button",{onClick:()=>u(q),style:{display:"flex",alignItems:"center",gap:6,padding:"7px 14px",borderRadius:99,border:"none",cursor:"pointer",background:Y?oe:"#F3F4F6",color:Y?"#fff":"#6B7280",fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:13,transition:"background 0.15s, color 0.15s",whiteSpace:"nowrap"},children:[q,f.jsx("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:"center",minWidth:20,height:18,paddingInline:5,borderRadius:99,fontSize:11,fontWeight:700,background:Y?"rgba(255,255,255,0.25)":"#E5E7EB",color:Y?"#fff":"#374151"},children:U[q]})]},q)})})}),h?$.length===0?f.jsxs("div",{style:{textAlign:"center",padding:"60px 16px",fontFamily:"'DM Sans', sans-serif",fontSize:14,color:"#9CA3AF"},children:["No ",a==="Total"?"":a.toLowerCase()+" ","complaints"]}):$.map(q=>f.jsx(GN,{complaint:q,onClick:()=>n(`/helpdesk/${q._id}`)},q._id)):[1,2,3].map(q=>f.jsx("div",{style:{height:94,borderRadius:16,background:"#fff",border:"1px solid #F0F2F5",marginBottom:12,opacity:.55}},q))]})]})}const XN={Pending:{color:"#F59E0B",bg:"#FEF3C7"},"In Progress":{color:"#3B82F6",bg:"#DBEAFE"},Completed:{color:"#10B981",bg:"#D1FAE5"}};function S_(n){if(!n)return"—";const e=n.toDate?n.toDate():new Date(n),t=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],i=String(e.getDate()).padStart(2,"0"),o=t[e.getMonth()],a=e.getFullYear();let u=e.getHours();const h=String(e.getMinutes()).padStart(2,"0"),m=u>=12?"PM":"AM";return u=u%12||12,`${i} ${o} ${a}, ${u}:${h} ${m}`}function ZN({status:n}){const e=XN[n]||{color:"#6B7280",bg:"#F3F4F6"};return f.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4,paddingInline:10,paddingBlock:4,borderRadius:99,background:e.bg,color:e.color,fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:12,flexShrink:0},children:[f.jsx("span",{style:{width:6,height:6,borderRadius:"50%",background:e.color}}),n]})}function Xo({icon:n,label:e,children:t}){return f.jsxs("div",{style:{marginBottom:18},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:5,fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#9CA3AF"},children:[n&&f.jsx(n,{size:11,color:"#9CA3AF",strokeWidth:2.5}),e]}),f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:14,color:"#111827",lineHeight:1.5},children:t})]})}function e4(){const{id:n}=U_(),e=Pr(),[t,i]=P.useState(null),[o,a]=P.useState(!0),[u,h]=P.useState(!1),[m,g]=P.useState(""),[_,S]=P.useState(""),[T,D]=P.useState(!1),[V,F]=P.useState(!1),[j,U]=P.useState(null);function $(I,k,R=4e3){U({type:I,message:k}),setTimeout(()=>U(null),R)}P.useEffect(()=>{async function I(){try{const k=await Ia(ln(dt,"complaints",n));if(!k.exists()){h(!0);return}i({_id:k.id,...k.data()})}catch{h(!0)}finally{a(!1)}}I()},[n]);async function q(){if(!m.trim()){S("Work order number is required");return}D(!0),S("");try{await lu(ln(dt,"complaints",n),{workOrderNumber:m.trim(),status:"In Progress",updatedAt:Zn(),helpdeskUpdatedAt:Zn()}),$("success",`Work order ${m.trim()} assigned.`,2e3),setTimeout(()=>e("/helpdesk"),1800)}catch{$("error","Failed to assign work order. Please try again."),D(!1)}}if(o)return f.jsx("div",{style:{minHeight:"100dvh",background:"#F8FAFB",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans', sans-serif",color:"#9CA3AF",fontSize:14},children:"Loading…"});if(u||!t)return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,fontFamily:"'DM Sans', sans-serif",color:"#6B7280",fontSize:14},children:[f.jsx(Sn,{size:32,color:"#D1D5DB"}),"Complaint not found.",f.jsx("button",{onClick:()=>e("/helpdesk"),style:{marginTop:8,padding:"8px 20px",borderRadius:10,border:"none",background:"#0D7377",color:"#fff",fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:13,cursor:"pointer"},children:"Back to Dashboard"})]});const Y=t.status==="Pending",oe=t.status==="Completed",re=t.workOrderNumber&&t.workOrderNumber.trim()!=="";return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",paddingBottom:48},children:[j&&f.jsx("div",{style:{position:"fixed",bottom:32,left:0,right:0,display:"flex",justifyContent:"center",padding:"0 16px",zIndex:1e3,pointerEvents:"none"},children:f.jsxs("div",{style:{pointerEvents:"auto",display:"flex",alignItems:"center",gap:10,padding:"14px 20px",borderRadius:14,background:j.type==="success"?"#10B981":"#EF4444",color:"#fff",boxShadow:j.type==="success"?"0 8px 32px rgba(16,185,129,0.40)":"0 8px 32px rgba(239,68,68,0.40)",maxWidth:420,fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:14,animation:"toastSlideUp 0.35s cubic-bezier(0.34,1.56,0.64,1) both"},children:[j.type==="success"?f.jsx(Ht,{size:18,strokeWidth:2}):f.jsx(Sn,{size:18,strokeWidth:2}),j.message]})}),f.jsx("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,pointerEvents:"none",backgroundImage:"radial-gradient(circle, #0D7377 1px, transparent 1px)",backgroundSize:"28px 28px",opacity:.035}}),f.jsxs("div",{style:{maxWidth:600,margin:"0 auto",padding:"20px 16px",position:"relative",zIndex:1,animation:"fadeSlideUp 0.35s ease-out both"},children:[f.jsx("div",{style:{marginBottom:20},children:f.jsx(Dr,{to:"/helpdesk"})}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",marginBottom:24},children:[f.jsx("h1",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:800,fontSize:"1.4rem",color:"#111827",letterSpacing:"-0.02em",lineHeight:1.2},children:t.complaintId}),f.jsx(ZN,{status:t.status})]}),f.jsxs("div",{style:{background:"#fff",borderRadius:20,border:"1px solid #F0F2F5",boxShadow:"0 2px 16px rgba(0,0,0,0.06)",padding:"24px 20px",marginBottom:16},children:[f.jsxs("div",{style:{marginBottom:22},children:[f.jsx("div",{style:{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#9CA3AF",fontFamily:"'DM Sans', sans-serif",marginBottom:10},children:"Problem Image"}),!t.imageUrl||V?f.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,height:160,borderRadius:12,background:"#F9FAFB",border:"1.5px dashed #D1D5DB",color:"#9CA3AF",fontFamily:"'DM Sans', sans-serif",fontSize:13},children:[f.jsx(Zp,{size:28,color:"#D1D5DB"}),"Image not available"]}):f.jsx("img",{src:t.imageUrl,alt:`Equipment problem — ${t.complaintId}`,onError:()=>F(!0),style:{width:"100%",maxHeight:300,objectFit:"cover",borderRadius:12,border:"1.5px solid #F0F2F5",display:"block"}})]}),f.jsx("div",{style:{height:1,background:"#F0F2F5",marginBottom:20}}),f.jsx(Xo,{icon:eu,label:"Asset Number",children:f.jsx("span",{style:{fontWeight:600},children:t.assetNumber})}),f.jsx(Xo,{icon:Zl,label:"Ward / Location",children:t.ward}),f.jsx(Xo,{icon:td,label:"Problem Description",children:f.jsx("div",{style:{padding:"12px 14px",borderRadius:10,background:"#F8FAFB",border:"1px solid #F0F2F5",lineHeight:1.65,color:"#374151",fontSize:14,fontFamily:"'DM Sans', sans-serif"},children:t.description})}),f.jsx("div",{style:{height:1,background:"#F0F2F5",marginBottom:18}}),f.jsx(Xo,{icon:Zs,label:"Reporter Name",children:t.reporterName}),f.jsx(Xo,{icon:em,label:"Phone Number",children:f.jsx("a",{href:`tel:${t.phone}`,style:{color:"#0D7377",fontWeight:600,textDecoration:"none"},children:t.phone})}),f.jsx(Xo,{icon:Fn,label:"Submitted",children:S_(t.createdAt)})]}),Y&&f.jsxs("div",{style:{background:"linear-gradient(135deg, rgba(13,115,119,0.06) 0%, rgba(13,115,119,0.03) 100%)",border:"1.5px solid rgba(13,115,119,0.18)",borderRadius:20,padding:"22px 20px",marginBottom:16},children:[f.jsxs("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:15,color:"#0D7377",marginBottom:4,display:"flex",alignItems:"center",gap:7},children:[f.jsx(C0,{size:16,color:"#0D7377",strokeWidth:2}),"Assign Work Order"]}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#6B7280",marginBottom:16},children:"Enter a work order number to assign this complaint to Biomedical Engineering."}),f.jsxs("div",{style:{marginBottom:10},children:[f.jsx("input",{type:"text",value:m,onChange:I=>{g(I.target.value),S("")},onKeyDown:I=>{I.key==="Enter"&&q()},placeholder:"e.g. WO-2026-0001",disabled:T,style:{width:"100%",boxSizing:"border-box",padding:"11px 14px",borderRadius:10,border:`1.5px solid ${_?"#EF4444":"rgba(13,115,119,0.25)"}`,background:"#fff",fontFamily:"'DM Sans', sans-serif",fontSize:16,color:"#111827",outline:"none",transition:"border-color 0.15s"},onFocus:I=>{_||(I.target.style.borderColor="#0D7377")},onBlur:I=>{_||(I.target.style.borderColor="rgba(13,115,119,0.25)")}}),_&&f.jsxs("p",{style:{display:"flex",alignItems:"center",gap:4,marginTop:6,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#EF4444"},children:[f.jsx(Sn,{size:12}),_]})]}),f.jsx("button",{onClick:q,disabled:T,style:{width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:T?"not-allowed":"pointer",background:T?"linear-gradient(135deg, #9CA3AF, #6B7280)":"linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)",color:"#fff",fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:14,boxShadow:T?"none":"0 4px 16px rgba(13,115,119,0.28)",transition:"background 0.2s, box-shadow 0.2s, transform 0.15s"},onMouseEnter:I=>{T||(I.currentTarget.style.transform="translateY(-1px)")},onMouseLeave:I=>{I.currentTarget.style.transform=""},children:T?"Assigning…":"Assign Work Order"})]}),!Y&&re&&f.jsxs("div",{style:{background:"#EFF6FF",border:"1.5px solid #BFDBFE",borderRadius:16,padding:"18px 20px",marginBottom:16},children:[f.jsxs("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#3B82F6",marginBottom:6,display:"flex",alignItems:"center",gap:5},children:[f.jsx(C0,{size:11,color:"#3B82F6",strokeWidth:2.5}),"Work Order Number"]}),f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:16,color:"#1D4ED8",letterSpacing:"0.01em"},children:t.workOrderNumber})]}),oe&&(t.feedbackNote||t.feedbackImageUrl||t.completedBy)&&f.jsxs("div",{style:{background:"#F0FDF4",border:"1.5px solid #BBF7D0",borderRadius:16,padding:"18px 20px",marginBottom:16},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:16,fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:14,color:"#059669"},children:[f.jsx(Ht,{size:15,color:"#059669",strokeWidth:2}),"Engineer Feedback"]}),t.feedbackImageUrl&&f.jsxs("div",{style:{marginBottom:14},children:[f.jsx("div",{style:{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#9CA3AF",fontFamily:"'DM Sans', sans-serif",marginBottom:8},children:"Repair Evidence"}),f.jsx("img",{src:t.feedbackImageUrl,alt:"Repair evidence",style:{width:"100%",maxHeight:240,objectFit:"cover",borderRadius:10,border:"1px solid #D1FAE5",display:"block"}})]}),t.feedbackNote&&f.jsxs("div",{style:{marginBottom:12},children:[f.jsx("div",{style:{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#9CA3AF",fontFamily:"'DM Sans', sans-serif",marginBottom:6},children:"Resolution Notes"}),f.jsx("div",{style:{padding:"10px 12px",borderRadius:8,background:"#fff",border:"1px solid #D1FAE5",fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#374151",lineHeight:1.65},children:t.feedbackNote})]}),t.completedBy&&f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#059669",fontWeight:600,marginBottom:6},children:[f.jsx(Ht,{size:13,color:"#059669",strokeWidth:2.5}),"Completed by: ",t.completedBy]}),t.completedAt&&f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#6B7280"},children:[f.jsx(Fn,{size:12,color:"#10B981",strokeWidth:2}),"Completed: ",S_(t.completedAt)]})]})]})]})}const AS={Pending:{color:"#F59E0B",bg:"#FEF3C7",accent:"#F59E0B"},"In Progress":{color:"#3B82F6",bg:"#DBEAFE",accent:"#3B82F6"},Completed:{color:"#10B981",bg:"#D1FAE5",accent:"#10B981"}},t4=["Pending","In Progress","Completed"],n4={Pending:"#F59E0B","In Progress":"#3B82F6",Completed:"#10B981"};function r4(n){if(!n)return"—";const e=n.toDate?n.toDate():new Date(n),t=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],i=String(e.getDate()).padStart(2,"0"),o=t[e.getMonth()],a=e.getFullYear();let u=e.getHours();const h=String(e.getMinutes()).padStart(2,"0"),m=u>=12?"PM":"AM";return u=u%12||12,`${i} ${o} ${a}, ${u}:${h} ${m}`}function i4({status:n}){const e=AS[n]||{color:"#6B7280",bg:"#F3F4F6"};return f.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4,paddingInline:8,paddingBlock:3,borderRadius:99,background:e.bg,color:e.color,fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:11,whiteSpace:"nowrap",flexShrink:0},children:[f.jsx("span",{style:{width:5,height:5,borderRadius:"50%",background:e.color,flexShrink:0}}),n]})}function s4({complaint:n,onClick:e}){const t=(AS[n.status]||{}).accent||"#9CA3AF";return f.jsxs("div",{onClick:e,style:{display:"flex",borderRadius:16,background:"#fff",border:"1px solid #F0F2F5",boxShadow:"0 1px 6px rgba(0,0,0,0.06)",overflow:"hidden",cursor:"pointer",transition:"transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease",marginBottom:12},onMouseEnter:i=>{i.currentTarget.style.transform="translateY(-2px)",i.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,0.10)",i.currentTarget.style.borderColor="rgba(59,130,246,0.20)"},onMouseLeave:i=>{i.currentTarget.style.transform="",i.currentTarget.style.boxShadow="0 1px 6px rgba(0,0,0,0.06)",i.currentTarget.style.borderColor="#F0F2F5"},children:[f.jsx("div",{style:{width:4,background:t,flexShrink:0}}),f.jsxs("div",{style:{flex:1,padding:"14px 16px",minWidth:0},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:9},children:[f.jsx("span",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:13,color:"#111827",letterSpacing:"0.01em",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:n.complaintId}),f.jsx(i4,{status:n.status})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginBottom:9,flexWrap:"wrap"},children:[f.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#374151"},children:[f.jsx(Zl,{size:12,color:"#6B7280",strokeWidth:2}),n.ward]}),f.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#374151"},children:[f.jsx(eu,{size:12,color:"#6B7280",strokeWidth:2}),n.assetNumber]})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,fontFamily:"'DM Sans', sans-serif",fontSize:11,color:"#9CA3AF"},children:[f.jsx(Fn,{size:11,color:"#9CA3AF",strokeWidth:2}),r4(n.updatedAt)]}),n.status==="Pending"&&f.jsx("div",{style:{marginTop:8,display:"inline-flex",alignItems:"center",gap:4,paddingInline:8,paddingBlock:3,borderRadius:99,background:"#FFFBEB",border:"1px solid #FDE68A",fontFamily:"'DM Sans', sans-serif",fontSize:11,color:"#92400E",fontWeight:500},children:"Awaiting Work Order"})]})]})}function o4({onEnable:n,isDenied:e,isLoading:t}){const[i,o]=P.useState(!1);return i?null:f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,background:"#EFF6FF",border:"1px solid #BFDBFE",borderRadius:12,padding:"10px 14px",marginBottom:16},children:[f.jsx(bd,{size:16,color:"#3B82F6",style:{flexShrink:0}}),f.jsx("span",{style:{flex:1,fontSize:13,color:"#1D4ED8",fontFamily:"'DM Sans', sans-serif"},children:e?"Notifications blocked — enable in browser settings.":"Enable notifications to get alerts for new work orders."}),!e&&f.jsx("button",{onClick:n,disabled:t,style:{background:"#3B82F6",color:"#fff",border:"none",borderRadius:8,padding:"5px 12px",fontSize:12,fontWeight:600,cursor:t?"wait":"pointer",fontFamily:"inherit",flexShrink:0},children:t?"Enabling…":"Enable"}),f.jsx("button",{onClick:()=>o(!0),style:{background:"none",border:"none",cursor:"pointer",padding:2,color:"#93C5FD",flexShrink:0},children:f.jsx(ii,{size:14})})]})}function a4({toast:n,onDismiss:e}){return P.useEffect(()=>{if(!n)return;const t=setTimeout(e,5e3);return()=>clearTimeout(t)},[n,e]),n?f.jsxs("div",{style:{position:"fixed",top:16,left:"50%",transform:"translateX(-50%)",zIndex:9999,maxWidth:360,width:"calc(100% - 32px)",background:"#111827",color:"#fff",borderRadius:12,padding:"12px 16px",boxShadow:"0 8px 24px rgba(0,0,0,0.25)",display:"flex",alignItems:"flex-start",gap:10},children:[f.jsx(bd,{size:16,style:{flexShrink:0,marginTop:2},color:"#60A5FA"}),f.jsxs("div",{style:{flex:1,minWidth:0},children:[f.jsx("div",{style:{fontSize:13,fontWeight:700,marginBottom:2,fontFamily:"'DM Sans', sans-serif"},children:n.title}),f.jsx("div",{style:{fontSize:12,color:"#D1D5DB",fontFamily:"'DM Sans', sans-serif"},children:n.body})]}),f.jsx("button",{onClick:e,style:{background:"none",border:"none",cursor:"pointer",color:"#6B7280",padding:0,flexShrink:0},children:f.jsx(ii,{size:14})})]}):null}function l4(){const n=Pr(),{userData:e,logout:t}=di(),[i,o]=P.useState([]),[a,u]=P.useState("In Progress"),[h,m]=P.useState(!1),[g,_]=P.useState(null);function S(){n("/"),t()}const T=P.useCallback($=>{var q,Y;_({title:((q=$.notification)==null?void 0:q.title)||"Work Order",body:((Y=$.notification)==null?void 0:Y.body)||""})},[]),{requestPermission:D,isEnabled:V,isDenied:F,isLoading:j}=IS({onForegroundMessage:T});P.useEffect(()=>{const $=Ks(li(dt,"complaints"),Np("status","in",["Pending","In Progress","Completed"]),Om("updatedAt","desc"));return ui($,Y=>{o(Y.docs.map(oe=>({_id:oe.id,...oe.data()}))),m(!0)})},[]);const U=i.filter($=>$.status===a);return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",paddingBottom:48},children:[f.jsx("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,pointerEvents:"none",backgroundImage:"radial-gradient(circle, #0D7377 1px, transparent 1px)",backgroundSize:"28px 28px",opacity:.035}}),f.jsxs("div",{style:{maxWidth:640,margin:"0 auto",padding:"20px 16px",position:"relative",zIndex:1,animation:"fadeSlideUp 0.35s ease-out both"},children:[f.jsx(a4,{toast:g,onDismiss:()=>_(null)}),f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20},children:[f.jsx(Dr,{to:"/"}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,padding:"6px 10px",borderRadius:10,background:"#fff",border:"1px solid #E5E7EB",fontFamily:"'DM Sans', sans-serif",fontSize:12,fontWeight:600,color:"#374151",maxWidth:130,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[f.jsx(Zs,{size:12,color:"#0D7377"}),(e==null?void 0:e.displayName)||(e==null?void 0:e.email)]}),f.jsxs("button",{onClick:S,style:{display:"flex",alignItems:"center",gap:5,padding:"6px 10px",borderRadius:10,background:"#FEF2F2",border:"1px solid #FECACA",cursor:"pointer",fontFamily:"'DM Sans', sans-serif",fontSize:12,fontWeight:600,color:"#DC2626"},children:[f.jsx(Rd,{size:12}),"Logout"]})]})]}),f.jsxs("div",{style:{marginBottom:24},children:[f.jsx("h1",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:800,fontSize:"1.65rem",color:"#111827",letterSpacing:"-0.025em",lineHeight:1.2},children:"Biomedical Engineer"}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#6B7280",marginTop:4},children:"Fix and close assigned work orders"})]}),!V&&f.jsx(o4,{onEnable:D,isDenied:F,isLoading:j}),f.jsx("div",{style:{display:"flex",gap:8,marginBottom:20},children:t4.map($=>{const q=a===$,Y=n4[$],oe=i.filter(re=>re.status===$).length;return f.jsxs("button",{onClick:()=>u($),style:{display:"flex",alignItems:"center",gap:6,padding:"7px 16px",borderRadius:99,border:"none",cursor:"pointer",background:q?Y:"#F3F4F6",color:q?"#fff":"#6B7280",fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:13,transition:"background 0.15s, color 0.15s",whiteSpace:"nowrap"},children:[$,f.jsx("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:"center",minWidth:20,height:18,paddingInline:5,borderRadius:99,fontSize:11,fontWeight:700,background:q?"rgba(255,255,255,0.25)":"#E5E7EB",color:q?"#fff":"#374151"},children:oe})]},$)})}),h?U.length===0?f.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,padding:"64px 16px",fontFamily:"'DM Sans', sans-serif",fontSize:14,color:"#9CA3AF"},children:[f.jsx(tm,{size:32,color:"#D1D5DB",strokeWidth:1.5}),"No work orders"]}):U.map($=>f.jsx(s4,{complaint:$,onClick:()=>n(`/biomed/${$._id}`)},$._id)):[1,2,3].map($=>f.jsx("div",{style:{height:94,borderRadius:16,background:"#fff",border:"1px solid #F0F2F5",marginBottom:12,opacity:.55}},$))]})]})}const u4={Pending:{color:"#F59E0B",bg:"#FEF3C7"},"In Progress":{color:"#3B82F6",bg:"#DBEAFE"},Completed:{color:"#10B981",bg:"#D1FAE5"}};function x_(n){if(!n)return"—";const e=n.toDate?n.toDate():new Date(n),t=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],i=String(e.getDate()).padStart(2,"0"),o=t[e.getMonth()],a=e.getFullYear();let u=e.getHours();const h=String(e.getMinutes()).padStart(2,"0"),m=u>=12?"PM":"AM";return u=u%12||12,`${i} ${o} ${a}, ${u}:${h} ${m}`}function c4({status:n}){const e=u4[n]||{color:"#6B7280",bg:"#F3F4F6"};return f.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4,paddingInline:10,paddingBlock:4,borderRadius:99,background:e.bg,color:e.color,fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:12,flexShrink:0},children:[f.jsx("span",{style:{width:6,height:6,borderRadius:"50%",background:e.color}}),n]})}function Zo({icon:n,label:e,children:t}){return f.jsxs("div",{style:{marginBottom:18},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:5,fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#9CA3AF"},children:[n&&f.jsx(n,{size:11,color:"#9CA3AF",strokeWidth:2.5}),e]}),f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:14,color:"#111827",lineHeight:1.5},children:t})]})}function T_({src:n,alt:e}){const[t,i]=P.useState(!1);return!n||t?f.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,height:160,borderRadius:12,background:"#F9FAFB",border:"1.5px dashed #D1D5DB",color:"#9CA3AF",fontFamily:"'DM Sans', sans-serif",fontSize:13},children:[f.jsx(Zp,{size:28,color:"#D1D5DB"}),"Image not available"]}):f.jsx("img",{src:n,alt:e,onError:()=>i(!0),style:{width:"100%",maxHeight:300,objectFit:"cover",borderRadius:12,border:"1.5px solid #F0F2F5",display:"block"}})}function d4(){const{id:n}=U_(),e=Pr(),{userData:t}=di(),[i,o]=P.useState(null),[a,u]=P.useState(!0),[h,m]=P.useState(!1),g=P.useRef(null),[_,S]=P.useState(null),[T,D]=P.useState(null),[V,F]=P.useState(""),[j,U]=P.useState(!1),[$,q]=P.useState(!1),[Y,oe]=P.useState(null);function re(de,Le,Ve=4e3){oe({type:de,message:Le}),setTimeout(()=>oe(null),Ve)}P.useEffect(()=>{async function de(){try{const Le=await Ia(ln(dt,"complaints",n));if(!Le.exists()){m(!0);return}o({_id:Le.id,...Le.data()})}catch{m(!0)}finally{u(!1)}}de()},[n]);function I(de){var se;const Le=(se=de.target.files)==null?void 0:se[0];if(!Le)return;S(Le);const Ve=new FileReader;Ve.onload=ge=>D(ge.target.result),Ve.readAsDataURL(Le),de.target.value=""}function k(){!_||!V.trim()||q(!0)}async function R(){q(!1),U(!0);try{const de=Date.now(),Le=pE(SS,`feedback/${de}_${_.name}`);await hE(Le,_);const Ve=await fE(Le);await lu(ln(dt,"complaints",n),{status:"Completed",feedbackNote:V.trim(),feedbackImageUrl:Ve,completedAt:Zn(),updatedAt:Zn(),completedBy:(t==null?void 0:t.displayName)||(t==null?void 0:t.email)||"Unknown"}),re("success","Complaint marked as completed.",2e3),setTimeout(()=>e("/biomed"),1800)}catch{re("error","Failed to complete. Please try again."),U(!1)}}if(a)return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans', sans-serif",color:"#9CA3AF",fontSize:14,gap:8},children:[f.jsx(cp,{size:18,className:"animate-spin"}),"Loading…"]});if(h||!i)return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,fontFamily:"'DM Sans', sans-serif",color:"#6B7280",fontSize:14},children:[f.jsx(Sn,{size:32,color:"#D1D5DB"}),"Complaint not found.",f.jsx("button",{onClick:()=>e("/biomed"),style:{marginTop:8,padding:"8px 20px",borderRadius:10,border:"none",background:"#3B82F6",color:"#fff",fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:13,cursor:"pointer"},children:"Back to Dashboard"})]});const M=i.status==="Pending",b=i.status==="In Progress",L=i.status==="Completed",A=i.workOrderNumber&&i.workOrderNumber.trim()!=="",we=!!_&&V.trim().length>0;return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",paddingBottom:48},children:[Y&&f.jsx("div",{style:{position:"fixed",bottom:32,left:0,right:0,display:"flex",justifyContent:"center",padding:"0 16px",zIndex:1e3,pointerEvents:"none"},children:f.jsxs("div",{style:{pointerEvents:"auto",display:"flex",alignItems:"center",gap:10,padding:"14px 20px",borderRadius:14,background:Y.type==="success"?"#10B981":"#EF4444",color:"#fff",boxShadow:Y.type==="success"?"0 8px 32px rgba(16,185,129,0.40)":"0 8px 32px rgba(239,68,68,0.40)",maxWidth:420,fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:14,animation:"toastSlideUp 0.35s cubic-bezier(0.34,1.56,0.64,1) both"},children:[Y.type==="success"?f.jsx(Ht,{size:18,strokeWidth:2}):f.jsx(Sn,{size:18,strokeWidth:2}),Y.message]})}),$&&f.jsx("div",{style:{position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,0.45)",backdropFilter:"blur(3px)",display:"flex",alignItems:"flex-end",justifyContent:"center"},children:f.jsxs("div",{style:{background:"#fff",borderRadius:"20px 20px 0 0",padding:"28px 20px 40px",width:"100%",maxWidth:500},children:[f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:16,color:"#111827",marginBottom:8},children:"Confirm Completion"}),f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#6B7280",marginBottom:24},children:"This will mark the complaint as Completed and cannot be undone."}),f.jsxs("div",{style:{display:"flex",gap:12},children:[f.jsx("button",{onClick:()=>q(!1),style:{flex:1,padding:"13px",borderRadius:12,border:"1px solid #E5E7EB",background:"#F9FAFB",fontSize:14,fontWeight:600,cursor:"pointer",color:"#374151",fontFamily:"'DM Sans', sans-serif"},children:"Cancel"}),f.jsx("button",{onClick:R,style:{flex:1,padding:"13px",borderRadius:12,border:"none",background:"linear-gradient(135deg, #10B981, #059669)",fontSize:14,fontWeight:700,cursor:"pointer",color:"#fff",fontFamily:"'DM Sans', sans-serif",boxShadow:"0 4px 16px rgba(16,185,129,0.30)"},children:"Yes, Mark Complete"})]})]})}),f.jsx("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,pointerEvents:"none",backgroundImage:"radial-gradient(circle, #0D7377 1px, transparent 1px)",backgroundSize:"28px 28px",opacity:.035}}),f.jsxs("div",{style:{maxWidth:600,margin:"0 auto",padding:"20px 16px",position:"relative",zIndex:1,animation:"fadeSlideUp 0.35s ease-out both"},children:[f.jsx("div",{style:{marginBottom:20},children:f.jsx(Dr,{to:"/biomed"})}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",marginBottom:24},children:[f.jsx("h1",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:800,fontSize:"1.4rem",color:"#111827",letterSpacing:"-0.02em",lineHeight:1.2},children:i.complaintId}),f.jsx(c4,{status:i.status})]}),f.jsxs("div",{style:{background:"#fff",borderRadius:20,border:"1px solid #F0F2F5",boxShadow:"0 2px 16px rgba(0,0,0,0.06)",padding:"24px 20px",marginBottom:16},children:[f.jsxs("div",{style:{marginBottom:22},children:[f.jsx("div",{style:{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#9CA3AF",fontFamily:"'DM Sans', sans-serif",marginBottom:10},children:"Problem Image"}),f.jsx(T_,{src:i.imageUrl,alt:`Equipment problem — ${i.complaintId}`})]}),f.jsx("div",{style:{height:1,background:"#F0F2F5",marginBottom:20}}),f.jsx(Zo,{icon:eu,label:"Asset Number",children:f.jsx("span",{style:{fontWeight:600},children:i.assetNumber})}),f.jsx(Zo,{icon:Zl,label:"Ward / Location",children:i.ward}),f.jsx(Zo,{icon:td,label:"Problem Description",children:f.jsx("div",{style:{padding:"12px 14px",borderRadius:10,background:"#F8FAFB",border:"1px solid #F0F2F5",lineHeight:1.65,color:"#374151",fontSize:14,fontFamily:"'DM Sans', sans-serif"},children:i.description})}),f.jsx("div",{style:{height:1,background:"#F0F2F5",marginBottom:18}}),f.jsx(Zo,{icon:Zs,label:"Reporter Name",children:i.reporterName}),f.jsx(Zo,{icon:em,label:"Phone Number",children:f.jsx("a",{href:`tel:${i.phone}`,style:{color:"#0D7377",fontWeight:600,textDecoration:"none"},children:i.phone})}),f.jsx(Zo,{icon:Fn,label:"Submitted",children:x_(i.createdAt)})]}),A&&f.jsxs("div",{style:{background:"#EFF6FF",border:"1.5px solid #BFDBFE",borderRadius:16,padding:"16px 20px",marginBottom:16,display:"flex",alignItems:"center",gap:10},children:[f.jsx(td,{size:16,color:"#3B82F6",strokeWidth:2,style:{flexShrink:0}}),f.jsxs("div",{children:[f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#3B82F6",marginBottom:2},children:"Work Order"}),f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:15,color:"#1D4ED8"},children:i.workOrderNumber})]})]}),M&&f.jsxs("div",{style:{background:"#FFFBEB",border:"1.5px solid #FDE68A",borderRadius:16,padding:"18px 20px",marginBottom:16,display:"flex",alignItems:"flex-start",gap:12},children:[f.jsx(PI,{size:18,color:"#D97706",strokeWidth:2,style:{flexShrink:0,marginTop:1}}),f.jsxs("div",{children:[f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:14,color:"#92400E",marginBottom:6},children:"Awaiting Work Order"}),f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#78350F",lineHeight:1.6},children:"This complaint is pending work order assignment by Helpdesk. You can review the details but cannot take action until a work order is assigned."})]})]}),b&&f.jsxs("div",{style:{background:"linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(16,185,129,0.03) 100%)",border:"1.5px solid rgba(16,185,129,0.22)",borderRadius:20,padding:"22px 20px",marginBottom:16},children:[f.jsxs("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:15,color:"#059669",marginBottom:4,display:"flex",alignItems:"center",gap:7},children:[f.jsx(Ht,{size:16,color:"#059669",strokeWidth:2}),"Mark as Completed"]}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#6B7280",marginBottom:20},children:"Upload repair evidence and describe the resolution before closing."}),f.jsx("input",{type:"file",accept:"image/*",capture:"environment",ref:g,onChange:I,style:{display:"none"}}),f.jsxs("div",{style:{marginBottom:18},children:[f.jsxs("div",{style:{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#6B7280",fontFamily:"'DM Sans', sans-serif",marginBottom:8},children:["Upload Photo of Completed Repair"," ",f.jsx("span",{style:{color:"#EF4444"},children:"*"})]}),T?f.jsxs("div",{style:{position:"relative",borderRadius:12,overflow:"hidden",cursor:"pointer",border:"1.5px solid #E5E7EB"},onClick:()=>{var de;return(de=g.current)==null?void 0:de.click()},children:[f.jsx("img",{src:T,alt:"Repair evidence preview",style:{width:"100%",height:200,objectFit:"cover",display:"block"}}),f.jsx("div",{style:{position:"absolute",bottom:0,left:0,right:0,padding:"32px 14px 10px",background:"linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)",display:"flex",justifyContent:"flex-end"},children:f.jsx("span",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:12,fontWeight:600,color:"#fff",background:"rgba(0,0,0,0.32)",padding:"4px 12px",borderRadius:20,backdropFilter:"blur(6px)"},children:"Tap to change"})})]}):f.jsxs("div",{onClick:()=>{var de;return(de=g.current)==null?void 0:de.click()},style:{minHeight:160,borderRadius:12,border:"2px dashed #D1FAE5",background:"rgba(16,185,129,0.03)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:10,cursor:"pointer",padding:"24px 16px",transition:"border-color 0.15s, background 0.15s"},onMouseEnter:de=>{de.currentTarget.style.borderColor="#10B981",de.currentTarget.style.background="rgba(16,185,129,0.06)"},onMouseLeave:de=>{de.currentTarget.style.borderColor="#D1FAE5",de.currentTarget.style.background="rgba(16,185,129,0.03)"},children:[f.jsx("div",{style:{width:52,height:52,borderRadius:14,background:"rgba(16,185,129,0.10)",display:"flex",alignItems:"center",justifyContent:"center"},children:f.jsx(Q_,{size:24,color:"#10B981",strokeWidth:1.75})}),f.jsxs("div",{style:{textAlign:"center"},children:[f.jsx("p",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:600,fontSize:13,color:"#374151",marginBottom:3},children:"Tap to photograph completed repair"}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#9CA3AF"},children:"or choose from gallery"})]})]})]}),f.jsxs("div",{style:{marginBottom:20},children:[f.jsxs("div",{style:{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#6B7280",fontFamily:"'DM Sans', sans-serif",marginBottom:8},children:["Engineer Feedback"," ",f.jsx("span",{style:{color:"#EF4444"},children:"*"})]}),f.jsx("textarea",{rows:3,value:V,onChange:de=>F(de.target.value),placeholder:"Describe what was done to resolve the issue...",disabled:j,style:{width:"100%",boxSizing:"border-box",padding:"11px 14px",borderRadius:10,border:"1.5px solid rgba(16,185,129,0.25)",background:"#fff",fontFamily:"'DM Sans', sans-serif",fontSize:16,color:"#111827",outline:"none",resize:"none",lineHeight:1.65,transition:"border-color 0.15s"},onFocus:de=>{de.target.style.borderColor="#10B981"},onBlur:de=>{de.target.style.borderColor="rgba(16,185,129,0.25)"}})]}),f.jsx("button",{onClick:k,disabled:!we||j,style:{width:"100%",padding:"14px",borderRadius:12,border:"none",cursor:!we||j?"not-allowed":"pointer",background:!we||j?"linear-gradient(135deg, #D1D5DB, #9CA3AF)":"linear-gradient(135deg, #10B981 0%, #059669 100%)",color:"#fff",fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:!we||j?"none":"0 4px 16px rgba(16,185,129,0.30)",transition:"background 0.2s, box-shadow 0.2s, transform 0.15s",opacity:!we&&!j?.7:1},onMouseEnter:de=>{we&&!j&&(de.currentTarget.style.transform="translateY(-1px)")},onMouseLeave:de=>{de.currentTarget.style.transform=""},children:j?f.jsxs(f.Fragment,{children:[f.jsx(cp,{size:16,className:"animate-spin"}),"Uploading & Completing…"]}):f.jsxs(f.Fragment,{children:[f.jsx(Ht,{size:16,strokeWidth:2.5}),"Mark as Completed"]})}),!we&&!j&&f.jsx("p",{style:{marginTop:10,textAlign:"center",fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#9CA3AF"},children:"Both photo and feedback note are required"})]}),L&&f.jsxs("div",{style:{background:"#F0FDF4",border:"1.5px solid #BBF7D0",borderRadius:20,padding:"22px 20px",marginBottom:16},children:[f.jsxs("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:15,color:"#059669",marginBottom:16,display:"flex",alignItems:"center",gap:7},children:[f.jsx(Ht,{size:16,color:"#059669",strokeWidth:2}),"Engineer Feedback"]}),i.feedbackImageUrl&&f.jsxs("div",{style:{marginBottom:16},children:[f.jsx("div",{style:{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#6B7280",fontFamily:"'DM Sans', sans-serif",marginBottom:8},children:"Repair Evidence"}),f.jsx(T_,{src:i.feedbackImageUrl,alt:"Repair evidence"})]}),i.feedbackNote&&f.jsxs("div",{style:{marginBottom:16},children:[f.jsx("div",{style:{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#6B7280",fontFamily:"'DM Sans', sans-serif",marginBottom:8},children:"Resolution Notes"}),f.jsx("div",{style:{padding:"12px 14px",borderRadius:10,background:"#fff",border:"1px solid #D1FAE5",lineHeight:1.65,color:"#374151",fontSize:14,fontFamily:"'DM Sans', sans-serif"},children:i.feedbackNote})]}),i.completedBy&&f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#059669",fontWeight:600,marginBottom:8},children:[f.jsx(Ht,{size:13,color:"#059669",strokeWidth:2.5}),"Completed by: ",i.completedBy]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#6B7280"},children:[f.jsx(Fn,{size:12,color:"#10B981",strokeWidth:2}),f.jsxs("span",{children:["Completed: ",x_(i.completedAt)]})]})]})]})]})}const bS={Pending:{color:"#F59E0B",bg:"#FEF3C7",accent:"#F59E0B"},"In Progress":{color:"#3B82F6",bg:"#DBEAFE",accent:"#3B82F6"},Completed:{color:"#10B981",bg:"#D1FAE5",accent:"#10B981"}};function RS(n){if(!n)return"—";const e=n.toDate?n.toDate():new Date(n),t=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],i=String(e.getDate()).padStart(2,"0"),o=t[e.getMonth()],a=e.getFullYear();let u=e.getHours();const h=String(e.getMinutes()).padStart(2,"0"),m=u>=12?"PM":"AM";return u=u%12||12,`${i} ${o} ${a}, ${u}:${h} ${m}`}function h4({status:n}){const e=bS[n]||{color:"#6B7280",bg:"#F3F4F6"};return f.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4,paddingInline:8,paddingBlock:3,borderRadius:99,background:e.bg,color:e.color,fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:11,whiteSpace:"nowrap",flexShrink:0},children:[f.jsx("span",{style:{width:5,height:5,borderRadius:"50%",background:e.color}}),n]})}function I_({src:n,alt:e,maxHeight:t=260}){const[i,o]=P.useState(!1);return!n||i?f.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,height:120,borderRadius:10,background:"#F9FAFB",border:"1.5px dashed #D1D5DB",color:"#9CA3AF",fontFamily:"'DM Sans', sans-serif",fontSize:12},children:[f.jsx(Zp,{size:22,color:"#D1D5DB"}),"Image not available"]}):f.jsx("img",{src:n,alt:e,onError:()=>o(!0),style:{width:"100%",maxHeight:t,objectFit:"cover",borderRadius:10,border:"1px solid #F0F2F5",display:"block"}})}function f4({complaint:n}){const e=n.status==="Completed",t=n.workOrderNumber&&n.workOrderNumber.trim()!=="";return f.jsxs("div",{style:{borderTop:"1px solid #F0F2F5",padding:"16px 16px 20px",background:"#FAFBFC",borderBottomLeftRadius:14,borderBottomRightRadius:14},children:[f.jsxs("div",{style:{marginBottom:16},children:[f.jsx(Lc,{label:"Problem Image"}),f.jsx(I_,{src:n.imageUrl,alt:`Problem — ${n.complaintId}`,maxHeight:220})]}),n.description&&f.jsxs("div",{style:{marginBottom:14},children:[f.jsx(Lc,{label:"Problem Description"}),f.jsx("div",{style:{padding:"10px 12px",borderRadius:8,background:"#F3F4F6",fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#374151",lineHeight:1.65},children:n.description})]}),f.jsxs("div",{style:{display:"flex",gap:16,marginBottom:14,flexWrap:"wrap"},children:[n.reporterName&&f.jsxs("div",{style:{flex:1,minWidth:120},children:[f.jsx(Lc,{label:"Reporter"}),f.jsxs("span",{style:{display:"flex",alignItems:"center",gap:5,fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#374151"},children:[f.jsx(Zs,{size:13,color:"#9CA3AF",strokeWidth:2}),n.reporterName]})]}),n.phone&&f.jsxs("div",{style:{flex:1,minWidth:120},children:[f.jsx(Lc,{label:"Phone"}),f.jsxs("a",{href:`tel:${n.phone}`,style:{display:"flex",alignItems:"center",gap:5,fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#0D7377",fontWeight:600,textDecoration:"none"},children:[f.jsx(em,{size:13,color:"#0D7377",strokeWidth:2}),n.phone]})]})]}),t&&f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 12px",borderRadius:8,background:"#EFF6FF",border:"1px solid #BFDBFE",marginBottom:14},children:[f.jsx(td,{size:13,color:"#3B82F6",strokeWidth:2,style:{flexShrink:0}}),f.jsxs("div",{children:[f.jsx("span",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#3B82F6",display:"block",marginBottom:1},children:"Work Order"}),f.jsx("span",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:13,color:"#1D4ED8"},children:n.workOrderNumber})]})]}),e&&(n.feedbackNote||n.feedbackImageUrl)?f.jsxs("div",{style:{padding:"14px 14px",borderRadius:10,background:"#F0FDF4",border:"1px solid #BBF7D0"},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:12,fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:13,color:"#059669"},children:[f.jsx(Ht,{size:14,color:"#059669",strokeWidth:2.5}),"Repair Feedback"]}),n.feedbackImageUrl&&f.jsx("div",{style:{marginBottom:10},children:f.jsx(I_,{src:n.feedbackImageUrl,alt:"Repair evidence",maxHeight:180})}),n.feedbackNote&&f.jsx("div",{style:{padding:"10px 12px",borderRadius:8,background:"#fff",border:"1px solid #D1FAE5",fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#374151",lineHeight:1.65,marginBottom:8},children:n.feedbackNote}),n.completedBy&&f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#059669",fontWeight:600,marginBottom:6},children:[f.jsx(Ht,{size:12,color:"#059669",strokeWidth:2.5}),"Completed by: ",n.completedBy]}),n.completedAt&&f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontFamily:"'DM Sans', sans-serif",fontSize:11,color:"#6B7280"},children:[f.jsx(Fn,{size:11,color:"#10B981",strokeWidth:2}),"Completed: ",RS(n.completedAt)]})]}):e?null:f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#9CA3AF",fontStyle:"italic",textAlign:"center",padding:"8px 0 4px"},children:"Awaiting resolution…"})]})}function Lc({label:n}){return f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#9CA3AF",marginBottom:6},children:n})}function k_({complaint:n,expanded:e,onToggle:t}){const i=(bS[n.status]||{}).accent||"#9CA3AF";return f.jsxs("div",{style:{borderRadius:14,background:"#fff",border:`1px solid ${e?"rgba(13,115,119,0.18)":"#F0F2F5"}`,boxShadow:e?"0 4px 20px rgba(13,115,119,0.10)":"0 1px 6px rgba(0,0,0,0.06)",overflow:"hidden",marginBottom:10,transition:"box-shadow 0.2s, border-color 0.2s"},children:[f.jsxs("div",{onClick:t,style:{display:"flex",cursor:"pointer"},children:[f.jsx("div",{style:{width:4,background:i,flexShrink:0}}),f.jsxs("div",{style:{flex:1,padding:"12px 14px",minWidth:0},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:7},children:[f.jsx("span",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:12,color:"#111827",letterSpacing:"0.01em",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:n.complaintId}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexShrink:0},children:[f.jsx(h4,{status:n.status}),e?f.jsx(AI,{size:14,color:"#9CA3AF"}):f.jsx(Yp,{size:14,color:"#9CA3AF"})]})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:7,flexWrap:"wrap"},children:[f.jsxs("span",{style:{display:"flex",alignItems:"center",gap:3,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#374151"},children:[f.jsx(Zl,{size:11,color:"#9CA3AF",strokeWidth:2}),n.ward]}),f.jsxs("span",{style:{display:"flex",alignItems:"center",gap:3,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#374151"},children:[f.jsx(eu,{size:11,color:"#9CA3AF",strokeWidth:2}),n.assetNumber]})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,fontFamily:"'DM Sans', sans-serif",fontSize:11,color:"#9CA3AF"},children:[f.jsx(Fn,{size:10,color:"#9CA3AF",strokeWidth:2}),RS(n.createdAt)]})]})]}),e&&f.jsx(f4,{complaint:n})]})}function p4(){const{wardGroups:n}=TS(),[e,t]=P.useState([]),[i,o]=P.useState(""),[a,u]=P.useState(null),[h,m]=P.useState(null),[g,_]=P.useState(()=>{try{return new Set(JSON.parse(localStorage.getItem("viewedFeedback")||"[]"))}catch{return new Set}}),S=P.useRef(null);P.useEffect(()=>ui(li(dt,"complaints"),k=>{const R=k.docs.map(M=>({_id:M.id,...M.data()}));t(R)}),[]);function T(I){_(k=>{if(k.has(I))return k;const R=new Set(k);return R.add(I),localStorage.setItem("viewedFeedback",JSON.stringify([...R])),R})}const D={};e.forEach(I=>{I.status==="Completed"&&!g.has(I._id)&&(D[I.ward]=(D[I.ward]||0)+1)});const V=i.trim(),F=V.length>=1,j=!!a,U=F?e.filter(I=>I.assetNumber&&I.assetNumber.toLowerCase().includes(V.toLowerCase())).sort((I,k)=>{var b,L,A,we;const R=((L=(b=I.createdAt)==null?void 0:b.toDate)==null?void 0:L.call(b))??new Date(0);return(((we=(A=k.createdAt)==null?void 0:A.toDate)==null?void 0:we.call(A))??new Date(0))-R}):[],$=j?e.filter(I=>I.ward===a).sort((I,k)=>{var b,L,A,we;const R=((L=(b=I.createdAt)==null?void 0:b.toDate)==null?void 0:L.call(b))??new Date(0);return(((we=(A=k.createdAt)==null?void 0:A.toDate)==null?void 0:we.call(A))??new Date(0))-R}):[];function q(I){o(I),u(null),m(null)}function Y(I){var k;u(R=>R===I?null:I),o(""),m(null),(k=S.current)==null||k.blur()}function oe(){u(null),o(""),m(null)}function re(I,k){m(R=>R===I?null:I),k==="Completed"&&T(I)}return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",paddingBottom:56},children:[f.jsx("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,pointerEvents:"none",backgroundImage:"radial-gradient(circle, #0D7377 1px, transparent 1px)",backgroundSize:"28px 28px",opacity:.035}}),f.jsxs("div",{style:{maxWidth:640,margin:"0 auto",padding:"20px 16px",position:"relative",zIndex:1,animation:"fadeSlideUp 0.35s ease-out both"},children:[f.jsx("div",{style:{marginBottom:20},children:f.jsx(Dr,{to:"/"})}),f.jsxs("div",{style:{marginBottom:24},children:[f.jsx("h1",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:800,fontSize:"1.65rem",color:"#111827",letterSpacing:"-0.025em",lineHeight:1.2},children:"Check Complaint Status"}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#6B7280",marginTop:4},children:"Search by asset number or browse by ward"})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"0 14px",height:50,borderRadius:14,background:"#fff",border:"1.5px solid #E5E7EB",boxShadow:"0 1px 6px rgba(0,0,0,0.06)",marginBottom:24,transition:"border-color 0.15s, box-shadow 0.15s"},onFocusCapture:I=>{I.currentTarget.style.borderColor="#0D7377",I.currentTarget.style.boxShadow="0 0 0 3px rgba(13,115,119,0.10)"},onBlurCapture:I=>{I.currentTarget.style.borderColor="#E5E7EB",I.currentTarget.style.boxShadow="0 1px 6px rgba(0,0,0,0.06)"},children:[f.jsx(J_,{size:18,color:"#9CA3AF",strokeWidth:2,style:{flexShrink:0}}),f.jsx("input",{ref:S,type:"text",value:i,onChange:I=>q(I.target.value),placeholder:"Enter asset number...",style:{flex:1,border:"none",outline:"none",background:"transparent",fontFamily:"'DM Sans', sans-serif",fontSize:16,color:"#111827"}}),i&&f.jsx("button",{type:"button",onClick:()=>q(""),style:{width:22,height:22,borderRadius:99,border:"none",background:"#F3F4F6",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0,padding:0},children:f.jsx(ii,{size:12,color:"#6B7280"})})]}),F&&f.jsxs("div",{style:{marginBottom:28},children:[f.jsxs("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.12em",color:"#9CA3AF",marginBottom:12},children:['Results for "',V,'"']}),U.length===0?f.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:10,padding:"40px 16px",fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#9CA3AF"},children:[f.jsx(Sn,{size:28,color:"#E5E7EB"}),"No complaints found for this asset number"]}):U.map(I=>f.jsx(k_,{complaint:I,expanded:h===I._id,onToggle:()=>re(I._id,I.status)},I._id))]}),!F&&f.jsxs("div",{children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16},children:[f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:14,color:"#111827"},children:"Browse by Ward / Location"}),j&&f.jsxs("button",{type:"button",onClick:oe,style:{display:"flex",alignItems:"center",gap:4,padding:"4px 10px",borderRadius:99,border:"none",background:"#F3F4F6",cursor:"pointer",fontFamily:"'DM Sans', sans-serif",fontWeight:600,fontSize:12,color:"#6B7280"},children:[f.jsx(ii,{size:11}),"Clear"]})]}),n.map(I=>f.jsxs("div",{style:{marginBottom:20},children:[f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.12em",color:"#9CA3AF",marginBottom:8},children:I.label}),f.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:7},children:I.items.map(k=>{const R=a===k,M=D[k]||0;return f.jsxs("button",{type:"button",onClick:()=>Y(k),style:{position:"relative",padding:"5px 12px",borderRadius:99,border:R?"none":M>0?"1px solid #6EE7B7":"1px solid #E5E7EB",background:R?"#0D7377":"#F9FAFB",color:R?"#fff":"#374151",fontFamily:"'DM Sans', sans-serif",fontWeight:R?600:400,fontSize:12,cursor:"pointer",transition:"background 0.15s, color 0.15s, border-color 0.15s",whiteSpace:"nowrap"},onMouseEnter:b=>{R||(b.currentTarget.style.background="#F0F2F5",b.currentTarget.style.borderColor="#D1D5DB")},onMouseLeave:b=>{R||(b.currentTarget.style.background="#F9FAFB",b.currentTarget.style.borderColor=M>0?"#6EE7B7":"#E5E7EB")},children:[k,M>0&&!R&&f.jsx("span",{style:{position:"absolute",top:-6,right:-6,minWidth:16,height:16,paddingInline:4,borderRadius:99,background:"#10B981",color:"#fff",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1,animation:"pulseDot 2s ease-in-out infinite",border:"2px solid #F8FAFB"},children:M})]},k)})})]},I.label)),j&&f.jsxs("div",{style:{marginTop:4},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:14},children:[f.jsx("div",{style:{flex:1,height:1,background:"#E5E7EB"}}),f.jsxs("span",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.12em",color:"#9CA3AF",whiteSpace:"nowrap"},children:[a," · ",$.length," complaint",$.length!==1?"s":""]}),f.jsx("div",{style:{flex:1,height:1,background:"#E5E7EB"}})]}),$.length===0?f.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:10,padding:"40px 16px",fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#9CA3AF"},children:[f.jsx(Sn,{size:28,color:"#E5E7EB"}),"No complaints found for ",a]}):$.map(I=>f.jsx(k_,{complaint:I,expanded:h===I._id,onToggle:()=>re(I._id,I.status)},I._id))]})]})]})]})}function m4(n){switch(n){case"auth/user-not-found":case"auth/wrong-password":case"auth/invalid-credential":return"Invalid email or password.";case"auth/too-many-requests":return"Too many login attempts. Please try again later.";case"auth/user-disabled":return"This account has been disabled.";default:return"Login failed. Please try again."}}function g4(){const n=Pr(),{user:e,userData:t,login:i}=di(),[o,a]=P.useState(""),[u,h]=P.useState(""),[m,g]=P.useState(!1),[_,S]=P.useState(""),[T,D]=P.useState(""),[V,F]=P.useState(!1);P.useEffect(()=>{e&&t&&(t.status==="approved"?n("/",{replace:!0}):t.status==="pending"?D("pending"):t.status==="rejected"&&D(`rejected:${t.rejectionReason||""}`))},[e,t,n]);async function j(Y){if(Y.preventDefault(),!(!o.trim()||!u)){S(""),D(""),F(!0);try{const oe=await i(o.trim(),u),re=await Ia(ln(dt,"users",oe.user.uid)),I=re.exists()?re.data():null;!I||I.status==="pending"?D("pending"):I.status==="rejected"?D(`rejected:${I.rejectionReason||""}`):I.status==="approved"?n("/",{replace:!0}):D("pending")}catch(oe){S(m4(oe.code))}finally{F(!1)}}}const U=T==="pending",$=T.startsWith("rejected:"),q=$?T.slice(9):"";return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"32px 16px",position:"relative",overflow:"hidden"},children:[f.jsx("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,pointerEvents:"none",backgroundImage:"radial-gradient(circle, #0D7377 1px, transparent 1px)",backgroundSize:"28px 28px",opacity:.035}}),f.jsx("div",{style:{position:"fixed",top:16,left:16,zIndex:50},children:f.jsx(Dr,{to:"/"})}),f.jsxs("div",{style:{width:"100%",maxWidth:400,background:"#fff",borderRadius:24,border:"1px solid #F0F2F5",boxShadow:"0 4px 32px rgba(0,0,0,0.08)",padding:"36px 28px 32px",animation:"fadeSlideUp 0.35s ease-out both",position:"relative",zIndex:1},children:[f.jsxs("div",{style:{textAlign:"center",marginBottom:24},children:[f.jsx(sg,{}),f.jsx("h1",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:800,fontSize:"1.6rem",color:"#0D7377",letterSpacing:"-0.02em",marginTop:12,lineHeight:1.1},children:"Staff Login"}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#9CA3AF",marginTop:4},children:"Hospital Complaint Management"})]}),U&&f.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,padding:"12px 14px",borderRadius:10,background:"#FFFBEB",border:"1px solid #FDE68A",marginBottom:18},children:[f.jsx(Fn,{size:16,color:"#F59E0B",style:{flexShrink:0,marginTop:1}}),f.jsxs("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#92400E",lineHeight:1.5},children:["Your account is ",f.jsx("strong",{children:"pending approval"})," by an administrator. You will be notified once approved."]})]}),$&&f.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,padding:"12px 14px",borderRadius:10,background:"#FEF2F2",border:"1px solid #FECACA",marginBottom:18},children:[f.jsx(Sn,{size:16,color:"#EF4444",style:{flexShrink:0,marginTop:1}}),f.jsxs("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#7F1D1D",lineHeight:1.5},children:["Your registration was ",f.jsx("strong",{children:"rejected"}),".",q&&f.jsxs(f.Fragment,{children:[" Reason: ",q]})]})]}),_&&f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 14px",borderRadius:10,background:"#FEF2F2",border:"1px solid #FECACA",marginBottom:18,fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#DC2626"},children:[f.jsx(Sn,{size:14,color:"#DC2626",style:{flexShrink:0}}),_]}),f.jsxs("form",{onSubmit:j,noValidate:!0,children:[f.jsxs("div",{style:{marginBottom:14},children:[f.jsx("label",{style:{display:"block",fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#6B7280",marginBottom:6},children:"Email"}),f.jsx("input",{type:"email",className:"form-input",placeholder:"Enter your email",value:o,onChange:Y=>{a(Y.target.value),S("")},disabled:V,autoComplete:"email"})]}),f.jsxs("div",{style:{marginBottom:22},children:[f.jsx("label",{style:{display:"block",fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#6B7280",marginBottom:6},children:"Password"}),f.jsxs("div",{style:{position:"relative"},children:[f.jsx("input",{type:m?"text":"password",className:"form-input",style:{paddingRight:44},placeholder:"Enter your password",value:u,onChange:Y=>{h(Y.target.value),S("")},disabled:V,autoComplete:"current-password"}),f.jsx("button",{type:"button",onClick:()=>g(Y=>!Y),style:{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",border:"none",background:"none",cursor:"pointer",padding:4,display:"flex",color:"#9CA3AF"},"aria-label":m?"Hide password":"Show password",children:m?f.jsx(lp,{size:17}):f.jsx(up,{size:17})})]})]}),f.jsx("button",{type:"submit",disabled:V||!o.trim()||!u,style:{width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:V||!o.trim()||!u?"not-allowed":"pointer",background:V||!o.trim()||!u?"linear-gradient(135deg, #9CA3AF, #6B7280)":"linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)",color:"#fff",fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:14,boxShadow:V||!o.trim()||!u?"none":"0 4px 16px rgba(13,115,119,0.28)",transition:"background 0.2s, box-shadow 0.2s, transform 0.15s"},onMouseEnter:Y=>{V||(Y.currentTarget.style.transform="translateY(-1px)")},onMouseLeave:Y=>{Y.currentTarget.style.transform=""},children:V?"Logging in…":"Login"})]}),f.jsxs("div",{style:{marginTop:20,textAlign:"center",fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#6B7280"},children:["Don't have an account?"," ",f.jsx(xr,{to:"/register",style:{color:"#0D7377",fontWeight:600,textDecoration:"none"},children:"Register here"})]})]})]})}function y4(n){switch(n){case"auth/email-already-in-use":return"This email is already registered. Try logging in instead.";case"auth/weak-password":return"Password must be at least 6 characters.";case"auth/invalid-email":return"Invalid email address.";default:return"Registration failed. Please try again."}}function v4(){const n=Pr(),{register:e}=di(),[t,i]=P.useState(""),[o,a]=P.useState(""),[u,h]=P.useState(""),[m,g]=P.useState(""),[_,S]=P.useState(!1),[T,D]=P.useState(!1),[V,F]=P.useState(""),[j,U]=P.useState(!1),[$,q]=P.useState(!1),Y={displayName:t.trim()?"":"Full name is required",email:o.trim()?"":"Email is required",password:u.length<6&&u?"Password must be at least 6 characters":"",confirmPw:m&&m!==u?"Passwords do not match":""};async function oe(re){if(re.preventDefault(),!t.trim()||!o.trim()||!u||u!==m){F("Please fill in all fields correctly.");return}if(u.length<6){F("Password must be at least 6 characters.");return}F(""),q(!0);try{await e(o.trim(),u,t.trim()),U(!0),setTimeout(()=>n("/login"),3e3)}catch(I){F(y4(I.code))}finally{q(!1)}}return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"32px 16px",position:"relative",overflow:"hidden"},children:[f.jsx("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,pointerEvents:"none",backgroundImage:"radial-gradient(circle, #0D7377 1px, transparent 1px)",backgroundSize:"28px 28px",opacity:.035}}),f.jsx("div",{style:{position:"fixed",top:16,left:16,zIndex:50},children:f.jsx(Dr,{to:"/login"})}),f.jsxs("div",{style:{width:"100%",maxWidth:400,background:"#fff",borderRadius:24,border:"1px solid #F0F2F5",boxShadow:"0 4px 32px rgba(0,0,0,0.08)",padding:"36px 28px 32px",animation:"fadeSlideUp 0.35s ease-out both",position:"relative",zIndex:1},children:[f.jsxs("div",{style:{textAlign:"center",marginBottom:24},children:[f.jsx(sg,{}),f.jsx("h1",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:800,fontSize:"1.6rem",color:"#0D7377",letterSpacing:"-0.02em",marginTop:12,lineHeight:1.1},children:"Staff Registration"}),f.jsx("p",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#9CA3AF",marginTop:4},children:"Request access to the management portal"})]}),j?f.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:12,padding:"24px 16px",textAlign:"center"},children:[f.jsx(Ht,{size:40,color:"#10B981"}),f.jsx("div",{style:{fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:16,color:"#111827"},children:"Registration Successful!"}),f.jsx("div",{style:{fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#6B7280",lineHeight:1.6},children:"Please wait for admin approval before logging in. Redirecting to login…"})]}):f.jsxs(f.Fragment,{children:[V&&f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 14px",borderRadius:10,background:"#FEF2F2",border:"1px solid #FECACA",marginBottom:18,fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#DC2626"},children:[f.jsx(Sn,{size:14,color:"#DC2626",style:{flexShrink:0}}),V]}),f.jsxs("form",{onSubmit:oe,noValidate:!0,children:[f.jsx(Vc,{label:"Full Name",error:Y.displayName&&t!==""?Y.displayName:"",children:f.jsx("input",{type:"text",className:"form-input",placeholder:"Your full name",value:t,onChange:re=>{i(re.target.value),F("")},disabled:$,autoComplete:"name"})}),f.jsx(Vc,{label:"Email",error:"",children:f.jsx("input",{type:"email",className:"form-input",placeholder:"Your email address",value:o,onChange:re=>{a(re.target.value),F("")},disabled:$,autoComplete:"email"})}),f.jsx(Vc,{label:"Password",error:Y.password,children:f.jsxs("div",{style:{position:"relative"},children:[f.jsx("input",{type:_?"text":"password",className:`form-input${Y.password?" error":""}`,style:{paddingRight:44},placeholder:"At least 6 characters",value:u,onChange:re=>{h(re.target.value),F("")},disabled:$,autoComplete:"new-password"}),f.jsx("button",{type:"button",onClick:()=>S(re=>!re),style:{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",border:"none",background:"none",cursor:"pointer",padding:4,display:"flex",color:"#9CA3AF"},children:_?f.jsx(lp,{size:17}):f.jsx(up,{size:17})})]})}),f.jsx(Vc,{label:"Confirm Password",error:Y.confirmPw,style:{marginBottom:22},children:f.jsxs("div",{style:{position:"relative"},children:[f.jsx("input",{type:T?"text":"password",className:`form-input${Y.confirmPw?" error":""}`,style:{paddingRight:44},placeholder:"Repeat your password",value:m,onChange:re=>{g(re.target.value),F("")},disabled:$,autoComplete:"new-password"}),f.jsx("button",{type:"button",onClick:()=>D(re=>!re),style:{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",border:"none",background:"none",cursor:"pointer",padding:4,display:"flex",color:"#9CA3AF"},children:T?f.jsx(lp,{size:17}):f.jsx(up,{size:17})})]})}),f.jsx("button",{type:"submit",disabled:$,style:{width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:$?"not-allowed":"pointer",background:$?"linear-gradient(135deg, #9CA3AF, #6B7280)":"linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)",color:"#fff",fontFamily:"'Plus Jakarta Sans', sans-serif",fontWeight:700,fontSize:14,boxShadow:$?"none":"0 4px 16px rgba(13,115,119,0.28)",transition:"background 0.2s, box-shadow 0.2s, transform 0.15s"},onMouseEnter:re=>{$||(re.currentTarget.style.transform="translateY(-1px)")},onMouseLeave:re=>{re.currentTarget.style.transform=""},children:$?"Creating account…":"Register"})]}),f.jsxs("div",{style:{marginTop:20,textAlign:"center",fontFamily:"'DM Sans', sans-serif",fontSize:13,color:"#6B7280"},children:["Already have an account?"," ",f.jsx(xr,{to:"/login",style:{color:"#0D7377",fontWeight:600,textDecoration:"none"},children:"Login here"})]})]})]})]})}function Vc({label:n,error:e,children:t,style:i}){return f.jsxs("div",{style:{marginBottom:14,...i},children:[f.jsx("label",{style:{display:"block",fontFamily:"'DM Sans', sans-serif",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",color:"#6B7280",marginBottom:6},children:n}),t,e&&f.jsxs("p",{style:{display:"flex",alignItems:"center",gap:4,marginTop:5,fontFamily:"'DM Sans', sans-serif",fontSize:12,color:"#EF4444"},children:[f.jsx(Sn,{size:11}),e]})]})}function _4(){const{userData:n,logout:e}=di(),[t,i]=P.useState({pending:0,approved:0,rejected:0}),[o,a]=P.useState(0);P.useEffect(()=>{const h=ui(Ks(li(dt,"users")),g=>{const _={pending:0,approved:0,rejected:0};g.forEach(S=>{const T=S.data().status;T==="pending"?_.pending++:T==="approved"?_.approved++:T==="rejected"&&_.rejected++}),i(_)}),m=ui(Ks(li(dt,"complaints")),g=>{a(g.size)});return()=>{h(),m()}},[]);const u=[{label:"Pending Approvals",value:t.pending,icon:Fn,color:"#F59E0B",bg:"#FFFBEB"},{label:"Approved Staff",value:t.approved,icon:Ht,color:"#10B981",bg:"#ECFDF5"},{label:"Rejected",value:t.rejected,icon:Xp,color:"#EF4444",bg:"#FEF2F2"},{label:"Total Complaints",value:o,icon:bI,color:"#0D7377",bg:"#F0FDFD"}];return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",fontFamily:"'DM Sans', sans-serif"},children:[f.jsxs("div",{style:{background:"#fff",borderBottom:"1px solid #E5E7EB",padding:"14px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:10},children:[f.jsxs("div",{children:[f.jsx("div",{style:{fontSize:18,fontWeight:700,color:"#111827"},children:"Admin Dashboard"}),f.jsxs("div",{style:{fontSize:12,color:"#6B7280",marginTop:1},children:["Welcome, ",(n==null?void 0:n.displayName)||"Admin"]})]}),f.jsxs("button",{onClick:e,style:{display:"flex",alignItems:"center",gap:6,background:"#FEF2F2",color:"#EF4444",border:"none",borderRadius:8,padding:"8px 14px",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit"},children:[f.jsx(Rd,{size:15}),"Logout"]})]}),f.jsxs("div",{style:{padding:"20px 16px",maxWidth:600,margin:"0 auto"},children:[f.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:28},children:u.map(({label:h,value:m,icon:g,color:_,bg:S})=>f.jsxs("div",{style:{background:"#fff",borderRadius:14,padding:"16px",border:"1px solid #E5E7EB",display:"flex",flexDirection:"column",gap:10},children:[f.jsx("div",{style:{width:36,height:36,borderRadius:10,background:S,display:"flex",alignItems:"center",justifyContent:"center"},children:f.jsx(g,{size:18,color:_})}),f.jsxs("div",{children:[f.jsx("div",{style:{fontSize:24,fontWeight:700,color:"#111827",lineHeight:1},children:m}),f.jsx("div",{style:{fontSize:12,color:"#6B7280",marginTop:4},children:h})]})]},h))}),f.jsx("div",{style:{fontSize:13,fontWeight:600,color:"#6B7280",marginBottom:10,textTransform:"uppercase",letterSpacing:"0.05em"},children:"Management"}),f.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:f.jsx(xr,{to:"/admin/users",style:{textDecoration:"none"},children:f.jsxs("div",{style:{background:"#fff",borderRadius:14,padding:"18px 20px",border:"1px solid #E5E7EB",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[f.jsx("div",{style:{width:42,height:42,borderRadius:12,background:"#F0FDFD",display:"flex",alignItems:"center",justifyContent:"center"},children:f.jsx(LI,{size:20,color:"#0D7377"})}),f.jsxs("div",{children:[f.jsx("div",{style:{fontSize:15,fontWeight:600,color:"#111827"},children:"User Management"}),f.jsx("div",{style:{fontSize:12,color:"#6B7280",marginTop:2},children:"Approve registrations, assign roles"})]})]}),t.pending>0&&f.jsx("div",{style:{background:"#F59E0B",color:"#fff",borderRadius:20,padding:"2px 8px",fontSize:12,fontWeight:700,minWidth:24,textAlign:"center"},children:t.pending})]})})})]})]})}const w4=[{key:"pending",label:"Pending",icon:Fn,color:"#F59E0B"},{key:"approved",label:"Approved",icon:Ht,color:"#10B981"},{key:"rejected",label:"Rejected",icon:Xp,color:"#EF4444"}],xd=[{value:"helpdesk",label:"Helpdesk",icon:OI},{value:"biomed",label:"Biomed",icon:tm},{value:"admin",label:"Admin",icon:MI}],Xc={helpdesk:{bg:"#EFF6FF",color:"#3B82F6"},biomed:{bg:"#F5F3FF",color:"#8B5CF6"},admin:{bg:"#FEF3C7",color:"#D97706"},"":{bg:"#F3F4F6",color:"#6B7280"}};function E4(n){return n?(n.toDate?n.toDate():new Date(n)).toLocaleDateString("en-MY",{day:"numeric",month:"short",year:"numeric"}):"—"}function S4({uid:n,currentRole:e,disabled:t}){const[i,o]=P.useState(!1),[a,u]=P.useState(!1),h=Xc[e]||Xc[""],m=xd.find(_=>_.value===e);async function g(_){if(_===e){o(!1);return}u(!0),o(!1);try{await lu(ln(dt,"users",n),{role:_,updatedAt:Zn()})}finally{u(!1)}}return f.jsxs("div",{style:{position:"relative"},children:[f.jsxs("button",{onClick:()=>!t&&o(_=>!_),disabled:t||a,style:{display:"flex",alignItems:"center",gap:6,background:h.bg,color:h.color,border:"none",borderRadius:8,padding:"5px 10px",fontSize:12,fontWeight:600,cursor:t?"default":"pointer",fontFamily:"'DM Sans', sans-serif",opacity:a?.6:1},children:[m?f.jsx(m.icon,{size:13}):f.jsx(Zs,{size:13}),a?"Saving…":(m==null?void 0:m.label)||"No role",!t&&f.jsx(Yp,{size:12})]}),i&&f.jsxs(f.Fragment,{children:[f.jsx("div",{onClick:()=>o(!1),style:{position:"fixed",inset:0,zIndex:40}}),f.jsx("div",{style:{position:"absolute",top:"calc(100% + 4px)",left:0,background:"#fff",borderRadius:10,border:"1px solid #E5E7EB",boxShadow:"0 8px 24px rgba(0,0,0,0.12)",zIndex:50,minWidth:140,overflow:"hidden"},children:xd.map(({value:_,label:S,icon:T})=>{const D=Xc[_];return f.jsxs("button",{onClick:()=>g(_),style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"10px 14px",border:"none",background:_===e?"#F9FAFB":"#fff",color:D.color,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"'DM Sans', sans-serif",textAlign:"left"},children:[f.jsx(T,{size:14}),S,_===e&&f.jsx(Ht,{size:12,style:{marginLeft:"auto"}})]},_)})})]})]})}function x4({user:n,tab:e}){const[t,i]=P.useState(!1);async function o(a,u={}){i(!0);try{await lu(ln(dt,"users",n.uid),{status:a,updatedAt:Zn(),...u})}finally{i(!1)}}return f.jsxs("div",{style:{background:"#fff",borderRadius:14,border:"1px solid #E5E7EB",padding:"16px",display:"flex",flexDirection:"column",gap:12},children:[f.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8},children:[f.jsxs("div",{style:{flex:1,minWidth:0},children:[f.jsx("div",{style:{fontSize:15,fontWeight:700,color:"#111827",marginBottom:2},children:n.displayName||"—"}),f.jsx("div",{style:{fontSize:12,color:"#6B7280",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:n.email}),f.jsxs("div",{style:{fontSize:11,color:"#9CA3AF",marginTop:4},children:["Registered ",E4(n.createdAt)]})]}),f.jsx(S4,{uid:n.uid,currentRole:n.role,disabled:e==="pending"})]}),e==="rejected"&&n.rejectionReason&&f.jsxs("div",{style:{background:"#FEF2F2",borderRadius:8,padding:"8px 12px",fontSize:12,color:"#B91C1C"},children:[f.jsx("span",{style:{fontWeight:600},children:"Reason: "}),n.rejectionReason]}),e==="pending"&&f.jsx(T4,{uid:n.uid,acting:t,onAction:o}),e==="approved"&&f.jsx("div",{style:{display:"flex",gap:8},children:f.jsx(Td,{label:"Revoke",disabled:t,onClick:()=>o("rejected",{rejectionReason:"Access revoked by admin."}),variant:"danger"})}),e==="rejected"&&f.jsx("div",{style:{display:"flex",gap:8},children:f.jsx(Td,{label:"Re-approve",disabled:t,onClick:()=>o("approved"),variant:"success"})})]})}function T4({uid:n,acting:e,onAction:t}){const[i,o]=P.useState(!1),[a,u]=P.useState(""),[h,m]=P.useState(""),[g,_]=P.useState(!1);async function S(){if(!h){_(!0);return}await t("approved",{role:h})}async function T(){await t("rejected",{rejectionReason:a.trim()||"Access denied."}),o(!1)}const D=xd.find(V=>V.value===h);return f.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[f.jsx("span",{style:{fontSize:12,color:"#6B7280",fontWeight:600},children:"Assign role:"}),f.jsx("div",{style:{display:"flex",gap:6},children:xd.map(({value:V,label:F,icon:j})=>{const U=Xc[V],$=h===V;return f.jsxs("button",{onClick:()=>m(q=>q===V?"":V),style:{display:"flex",alignItems:"center",gap:5,padding:"5px 10px",borderRadius:8,border:$?`2px solid ${U.color}`:"2px solid #E5E7EB",background:$?U.bg:"#F9FAFB",color:$?U.color:"#6B7280",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"'DM Sans', sans-serif"},children:[f.jsx(j,{size:12}),F]},V)})})]}),f.jsxs("div",{style:{display:"flex",gap:8},children:[f.jsx(Td,{label:h?`Approve as ${D==null?void 0:D.label}`:"Select role to approve",disabled:e||!h,onClick:S,variant:"success",flex:!0}),f.jsx(Td,{label:"Reject",disabled:e,onClick:()=>o(!0),variant:"danger"})]}),i&&f.jsx("div",{style:{position:"fixed",inset:0,zIndex:60,background:"rgba(0,0,0,0.4)",display:"flex",alignItems:"flex-end",justifyContent:"center"},children:f.jsxs("div",{style:{background:"#fff",borderRadius:"20px 20px 0 0",padding:"24px 20px 32px",width:"100%",maxWidth:500},children:[f.jsx("div",{style:{fontSize:16,fontWeight:700,color:"#111827",marginBottom:4},children:"Reject Registration"}),f.jsx("div",{style:{fontSize:13,color:"#6B7280",marginBottom:16},children:"Optionally provide a reason (visible to the user on next login)."}),f.jsx("textarea",{value:a,onChange:V=>u(V.target.value),placeholder:"e.g. Not a registered staff member.",rows:3,style:{width:"100%",borderRadius:10,border:"1px solid #D1D5DB",padding:"10px 12px",fontSize:16,fontFamily:"'DM Sans', sans-serif",resize:"none",boxSizing:"border-box",outline:"none"}}),f.jsxs("div",{style:{display:"flex",gap:10,marginTop:14},children:[f.jsx("button",{onClick:()=>o(!1),style:{flex:1,padding:"12px",borderRadius:10,border:"1px solid #E5E7EB",background:"#F9FAFB",fontSize:14,fontWeight:600,cursor:"pointer",color:"#374151",fontFamily:"inherit"},children:"Cancel"}),f.jsx("button",{onClick:T,disabled:e,style:{flex:1,padding:"12px",borderRadius:10,border:"none",background:"#EF4444",fontSize:14,fontWeight:600,cursor:"pointer",color:"#fff",fontFamily:"inherit",opacity:e?.6:1},children:"Confirm Reject"})]})]})})]})}function Td({label:n,onClick:e,disabled:t,variant:i,flex:o}){const u={success:{bg:"#10B981",color:"#fff"},danger:{bg:"#FEF2F2",color:"#EF4444"}}[i];return f.jsx("button",{onClick:e,disabled:t,style:{flex:o?1:void 0,padding:"10px 16px",borderRadius:10,border:"none",background:u.bg,color:u.color,fontSize:13,fontWeight:600,cursor:t?"not-allowed":"pointer",fontFamily:"'DM Sans', sans-serif",opacity:t?.5:1},children:n})}function I4(){const[n,e]=P.useState("pending"),[t,i]=P.useState([]);P.useEffect(()=>{const u=Ks(li(dt,"users"),Om("createdAt","desc"));return ui(u,m=>{i(m.docs.map(g=>({uid:g.id,...g.data()})))})},[]);const o=t.filter(u=>u.status===n),a={pending:0,approved:0,rejected:0};return t.forEach(u=>{a[u.status]!==void 0&&a[u.status]++}),f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",fontFamily:"'DM Sans', sans-serif"},children:[f.jsxs("div",{style:{background:"#fff",borderBottom:"1px solid #E5E7EB",padding:"14px 20px",position:"sticky",top:0,zIndex:10},children:[f.jsx(Dr,{to:"/admin"}),f.jsx("div",{style:{fontSize:18,fontWeight:700,color:"#111827",marginTop:10},children:"User Management"})]}),f.jsx("div",{style:{background:"#fff",borderBottom:"1px solid #E5E7EB",display:"flex",padding:"0 20px",position:"sticky",top:60,zIndex:9},children:w4.map(({key:u,label:h,icon:m,color:g})=>{const _=n===u;return f.jsxs("button",{onClick:()=>e(u),style:{display:"flex",alignItems:"center",gap:6,padding:"12px 16px",border:"none",borderBottom:_?`2px solid ${g}`:"2px solid transparent",background:"transparent",color:_?g:"#9CA3AF",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"'DM Sans', sans-serif",marginBottom:-1},children:[f.jsx(m,{size:14}),h,a[u]>0&&f.jsx("span",{style:{background:_?g:"#E5E7EB",color:_?"#fff":"#6B7280",borderRadius:10,padding:"1px 6px",fontSize:11,fontWeight:700},children:a[u]})]},u)})}),f.jsx("div",{style:{padding:"16px",maxWidth:600,margin:"0 auto",display:"flex",flexDirection:"column",gap:12},children:o.length===0?f.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,paddingTop:60,color:"#9CA3AF",fontSize:14},children:[n==="pending"&&f.jsx(Fn,{size:36,strokeWidth:1.5}),n==="approved"&&f.jsx(Ht,{size:36,strokeWidth:1.5}),n==="rejected"&&f.jsx(Xp,{size:36,strokeWidth:1.5}),"No ",n," users"]}):o.map(u=>f.jsx(x4,{user:u,tab:n},u.uid))})]})}function k4(){return f.jsxs("div",{style:{minHeight:"100dvh",background:"#F8FAFB",display:"flex",alignItems:"center",justifyContent:"center"},children:[f.jsx("div",{style:{width:36,height:36,borderRadius:"50%",border:"3px solid #E5E7EB",borderTopColor:"#0D7377",animation:"spin 0.7s linear infinite"}}),f.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})]})}function ea({children:n,allowedRoles:e}){const{user:t,userData:i,loading:o}=di();return o?f.jsx(k4,{}):t?!i||i.status!=="approved"?f.jsx(Nf,{to:"/",replace:!0}):e&&!e.includes(i.role)?f.jsx(Nf,{to:"/",replace:!0}):n:f.jsx(Nf,{to:"/",replace:!0})}function A4(){return f.jsx(dI,{children:f.jsxs(UT,{children:[f.jsx(vn,{path:"/",element:f.jsx(ON,{})}),f.jsx(vn,{path:"/nurse",element:f.jsx(LN,{})}),f.jsx(vn,{path:"/nurse/new-complaint",element:f.jsx(zN,{})}),f.jsx(vn,{path:"/feedback",element:f.jsx(p4,{})}),f.jsx(vn,{path:"/login",element:f.jsx(g4,{})}),f.jsx(vn,{path:"/register",element:f.jsx(v4,{})}),f.jsx(vn,{path:"/helpdesk",element:f.jsx(ea,{allowedRoles:["helpdesk","admin"],children:f.jsx(YN,{})})}),f.jsx(vn,{path:"/helpdesk/:id",element:f.jsx(ea,{allowedRoles:["helpdesk","admin"],children:f.jsx(e4,{})})}),f.jsx(vn,{path:"/biomed",element:f.jsx(ea,{allowedRoles:["biomed","admin"],children:f.jsx(l4,{})})}),f.jsx(vn,{path:"/biomed/:id",element:f.jsx(ea,{allowedRoles:["biomed","admin"],children:f.jsx(d4,{})})}),f.jsx(vn,{path:"/admin",element:f.jsx(ea,{allowedRoles:["admin"],children:f.jsx(_4,{})})}),f.jsx(vn,{path:"/admin/users",element:f.jsx(ea,{allowedRoles:["admin"],children:f.jsx(I4,{})})})]})})}const Up="admin@hsb.my",A_="adminhsb",sp="hcm_admin_initialized";async function b4(){if(!localStorage.getItem(sp))try{const n=await BE(Xr,Up,A_);await b_(n.user.uid),await _d(Xr),localStorage.setItem(sp,"1")}catch(n){if(n.code==="auth/user-not-found"||n.code==="auth/invalid-credential"||n.code==="auth/wrong-password")try{const t=await VE(Xr,Up,A_);await b_(t.user.uid),await _d(Xr),localStorage.setItem(sp,"1")}catch(t){console.warn("[setupAdmin] Failed to create admin account:",t.code)}else console.warn("[setupAdmin] Sign-in error:",n.code)}}async function b_(n){const e=ln(dt,"users",n),t=await Ia(e);t.exists()?t.data().role!=="admin"&&await pd(e,{role:"admin",status:"approved"},{merge:!0}):await pd(e,{uid:n,email:Up,displayName:"Administrator",role:"admin",status:"approved",createdAt:Zn()})}const R4=[{label:"Wards",items:["Ward 1A","Ward 1B","Ward 1C","Ward 1D","Ward 2A","Ward 2B","Ward 2C","Ward 2D","Ward 3A","Ward 3B","Ward 3C","Ward 3D","Ward 4A","Ward 4B","Ward 4C","Ward 4D","Ward 5A","Ward 5B","Ward 5C","Ward 5D","Ward 6A","Ward 6B","Ward 6C","Ward 6D","Ward 7A","Ward 7B","Ward 7C","Ward 7D"]},{label:"Departments & Units",items:["Klinik Pakar","Emergency","Radiology","Forensik","Blood Bank","Rehabilitation","NICU","Labour Room","MOT","Laboratory","ICU","PICU","PHDW","OT","ICL","CCU","CRW","Burn Unit","Hemodinamik"]}];async function C4(){const n=ln(dt,"wards","config");(await Ia(n)).exists()||await pd(n,{groups:R4})}b4().catch(n=>console.warn("[setupAdmin]",n));"serviceWorker"in navigator&&navigator.serviceWorker.register("/firebase-messaging-sw.js").then(n=>console.log("[SW] Registered:",n.scope)).catch(n=>console.warn("[SW] Registration failed:",n));C4().catch(n=>console.warn("[setupWards]",n));$x.createRoot(document.getElementById("root")).render(f.jsx(P.StrictMode,{children:f.jsx(NN,{children:f.jsx(A4,{})})}));
