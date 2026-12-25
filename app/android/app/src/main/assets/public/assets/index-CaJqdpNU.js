(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const h of l.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function YE(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Nd={exports:{}},$a={},Dd={exports:{}},Re={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $g;function JE(){if($g)return Re;$g=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),h=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),w=Symbol.for("react.lazy"),T=Symbol.iterator;function S(O){return O===null||typeof O!="object"?null:(O=T&&O[T]||O["@@iterator"],typeof O=="function"?O:null)}var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,$={};function q(O,W,ue){this.props=O,this.context=W,this.refs=$,this.updater=ue||B}q.prototype.isReactComponent={},q.prototype.setState=function(O,W){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,W,"setState")},q.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function _e(){}_e.prototype=q.prototype;function fe(O,W,ue){this.props=O,this.context=W,this.refs=$,this.updater=ue||B}var ge=fe.prototype=new _e;ge.constructor=fe,L(ge,q.prototype),ge.isPureReactComponent=!0;var he=Array.isArray,Te=Object.prototype.hasOwnProperty,me={current:null},N={key:!0,ref:!0,__self:!0,__source:!0};function A(O,W,ue){var ke,Pe={},De=null,Ue=null;if(W!=null)for(ke in W.ref!==void 0&&(Ue=W.ref),W.key!==void 0&&(De=""+W.key),W)Te.call(W,ke)&&!N.hasOwnProperty(ke)&&(Pe[ke]=W[ke]);var Le=arguments.length-2;if(Le===1)Pe.children=ue;else if(1<Le){for(var qe=Array(Le),pt=0;pt<Le;pt++)qe[pt]=arguments[pt+2];Pe.children=qe}if(O&&O.defaultProps)for(ke in Le=O.defaultProps,Le)Pe[ke]===void 0&&(Pe[ke]=Le[ke]);return{$$typeof:n,type:O,key:De,ref:Ue,props:Pe,_owner:me.current}}function C(O,W){return{$$typeof:n,type:O.type,key:W,ref:O.ref,props:O.props,_owner:O._owner}}function D(O){return typeof O=="object"&&O!==null&&O.$$typeof===n}function x(O){var W={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(ue){return W[ue]})}var V=/\/+/g;function P(O,W){return typeof O=="object"&&O!==null&&O.key!=null?x(""+O.key):W.toString(36)}function tt(O,W,ue,ke,Pe){var De=typeof O;(De==="undefined"||De==="boolean")&&(O=null);var Ue=!1;if(O===null)Ue=!0;else switch(De){case"string":case"number":Ue=!0;break;case"object":switch(O.$$typeof){case n:case e:Ue=!0}}if(Ue)return Ue=O,Pe=Pe(Ue),O=ke===""?"."+P(Ue,0):ke,he(Pe)?(ue="",O!=null&&(ue=O.replace(V,"$&/")+"/"),tt(Pe,W,ue,"",function(pt){return pt})):Pe!=null&&(D(Pe)&&(Pe=C(Pe,ue+(!Pe.key||Ue&&Ue.key===Pe.key?"":(""+Pe.key).replace(V,"$&/")+"/")+O)),W.push(Pe)),1;if(Ue=0,ke=ke===""?".":ke+":",he(O))for(var Le=0;Le<O.length;Le++){De=O[Le];var qe=ke+P(De,Le);Ue+=tt(De,W,ue,qe,Pe)}else if(qe=S(O),typeof qe=="function")for(O=qe.call(O),Le=0;!(De=O.next()).done;)De=De.value,qe=ke+P(De,Le++),Ue+=tt(De,W,ue,qe,Pe);else if(De==="object")throw W=String(O),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.");return Ue}function wt(O,W,ue){if(O==null)return O;var ke=[],Pe=0;return tt(O,ke,"","",function(De){return W.call(ue,De,Pe++)}),ke}function Et(O){if(O._status===-1){var W=O._result;W=W(),W.then(function(ue){(O._status===0||O._status===-1)&&(O._status=1,O._result=ue)},function(ue){(O._status===0||O._status===-1)&&(O._status=2,O._result=ue)}),O._status===-1&&(O._status=0,O._result=W)}if(O._status===1)return O._result.default;throw O._result}var Oe={current:null},ee={transition:null},re={ReactCurrentDispatcher:Oe,ReactCurrentBatchConfig:ee,ReactCurrentOwner:me};function te(){throw Error("act(...) is not supported in production builds of React.")}return Re.Children={map:wt,forEach:function(O,W,ue){wt(O,function(){W.apply(this,arguments)},ue)},count:function(O){var W=0;return wt(O,function(){W++}),W},toArray:function(O){return wt(O,function(W){return W})||[]},only:function(O){if(!D(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},Re.Component=q,Re.Fragment=t,Re.Profiler=o,Re.PureComponent=fe,Re.StrictMode=s,Re.Suspense=g,Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=re,Re.act=te,Re.cloneElement=function(O,W,ue){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var ke=L({},O.props),Pe=O.key,De=O.ref,Ue=O._owner;if(W!=null){if(W.ref!==void 0&&(De=W.ref,Ue=me.current),W.key!==void 0&&(Pe=""+W.key),O.type&&O.type.defaultProps)var Le=O.type.defaultProps;for(qe in W)Te.call(W,qe)&&!N.hasOwnProperty(qe)&&(ke[qe]=W[qe]===void 0&&Le!==void 0?Le[qe]:W[qe])}var qe=arguments.length-2;if(qe===1)ke.children=ue;else if(1<qe){Le=Array(qe);for(var pt=0;pt<qe;pt++)Le[pt]=arguments[pt+2];ke.children=Le}return{$$typeof:n,type:O.type,key:Pe,ref:De,props:ke,_owner:Ue}},Re.createContext=function(O){return O={$$typeof:h,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:l,_context:O},O.Consumer=O},Re.createElement=A,Re.createFactory=function(O){var W=A.bind(null,O);return W.type=O,W},Re.createRef=function(){return{current:null}},Re.forwardRef=function(O){return{$$typeof:f,render:O}},Re.isValidElement=D,Re.lazy=function(O){return{$$typeof:w,_payload:{_status:-1,_result:O},_init:Et}},Re.memo=function(O,W){return{$$typeof:v,type:O,compare:W===void 0?null:W}},Re.startTransition=function(O){var W=ee.transition;ee.transition={};try{O()}finally{ee.transition=W}},Re.unstable_act=te,Re.useCallback=function(O,W){return Oe.current.useCallback(O,W)},Re.useContext=function(O){return Oe.current.useContext(O)},Re.useDebugValue=function(){},Re.useDeferredValue=function(O){return Oe.current.useDeferredValue(O)},Re.useEffect=function(O,W){return Oe.current.useEffect(O,W)},Re.useId=function(){return Oe.current.useId()},Re.useImperativeHandle=function(O,W,ue){return Oe.current.useImperativeHandle(O,W,ue)},Re.useInsertionEffect=function(O,W){return Oe.current.useInsertionEffect(O,W)},Re.useLayoutEffect=function(O,W){return Oe.current.useLayoutEffect(O,W)},Re.useMemo=function(O,W){return Oe.current.useMemo(O,W)},Re.useReducer=function(O,W,ue){return Oe.current.useReducer(O,W,ue)},Re.useRef=function(O){return Oe.current.useRef(O)},Re.useState=function(O){return Oe.current.useState(O)},Re.useSyncExternalStore=function(O,W,ue){return Oe.current.useSyncExternalStore(O,W,ue)},Re.useTransition=function(){return Oe.current.useTransition()},Re.version="18.3.1",Re}var qg;function xf(){return qg||(qg=1,Dd.exports=JE()),Dd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hg;function XE(){if(Hg)return $a;Hg=1;var n=xf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function h(f,g,v){var w,T={},S=null,B=null;v!==void 0&&(S=""+v),g.key!==void 0&&(S=""+g.key),g.ref!==void 0&&(B=g.ref);for(w in g)s.call(g,w)&&!l.hasOwnProperty(w)&&(T[w]=g[w]);if(f&&f.defaultProps)for(w in g=f.defaultProps,g)T[w]===void 0&&(T[w]=g[w]);return{$$typeof:e,type:f,key:S,ref:B,props:T,_owner:o.current}}return $a.Fragment=t,$a.jsx=h,$a.jsxs=h,$a}var Wg;function ZE(){return Wg||(Wg=1,Nd.exports=XE()),Nd.exports}var E=ZE(),Ne=xf();const eT=YE(Ne);var Hu={},bd={exports:{}},un={},xd={exports:{}},Od={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gg;function tT(){return Gg||(Gg=1,(function(n){function e(ee,re){var te=ee.length;ee.push(re);e:for(;0<te;){var O=te-1>>>1,W=ee[O];if(0<o(W,re))ee[O]=re,ee[te]=W,te=O;else break e}}function t(ee){return ee.length===0?null:ee[0]}function s(ee){if(ee.length===0)return null;var re=ee[0],te=ee.pop();if(te!==re){ee[0]=te;e:for(var O=0,W=ee.length,ue=W>>>1;O<ue;){var ke=2*(O+1)-1,Pe=ee[ke],De=ke+1,Ue=ee[De];if(0>o(Pe,te))De<W&&0>o(Ue,Pe)?(ee[O]=Ue,ee[De]=te,O=De):(ee[O]=Pe,ee[ke]=te,O=ke);else if(De<W&&0>o(Ue,te))ee[O]=Ue,ee[De]=te,O=De;else break e}}return re}function o(ee,re){var te=ee.sortIndex-re.sortIndex;return te!==0?te:ee.id-re.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var h=Date,f=h.now();n.unstable_now=function(){return h.now()-f}}var g=[],v=[],w=1,T=null,S=3,B=!1,L=!1,$=!1,q=typeof setTimeout=="function"?setTimeout:null,_e=typeof clearTimeout=="function"?clearTimeout:null,fe=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ge(ee){for(var re=t(v);re!==null;){if(re.callback===null)s(v);else if(re.startTime<=ee)s(v),re.sortIndex=re.expirationTime,e(g,re);else break;re=t(v)}}function he(ee){if($=!1,ge(ee),!L)if(t(g)!==null)L=!0,Et(Te);else{var re=t(v);re!==null&&Oe(he,re.startTime-ee)}}function Te(ee,re){L=!1,$&&($=!1,_e(A),A=-1),B=!0;var te=S;try{for(ge(re),T=t(g);T!==null&&(!(T.expirationTime>re)||ee&&!x());){var O=T.callback;if(typeof O=="function"){T.callback=null,S=T.priorityLevel;var W=O(T.expirationTime<=re);re=n.unstable_now(),typeof W=="function"?T.callback=W:T===t(g)&&s(g),ge(re)}else s(g);T=t(g)}if(T!==null)var ue=!0;else{var ke=t(v);ke!==null&&Oe(he,ke.startTime-re),ue=!1}return ue}finally{T=null,S=te,B=!1}}var me=!1,N=null,A=-1,C=5,D=-1;function x(){return!(n.unstable_now()-D<C)}function V(){if(N!==null){var ee=n.unstable_now();D=ee;var re=!0;try{re=N(!0,ee)}finally{re?P():(me=!1,N=null)}}else me=!1}var P;if(typeof fe=="function")P=function(){fe(V)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,wt=tt.port2;tt.port1.onmessage=V,P=function(){wt.postMessage(null)}}else P=function(){q(V,0)};function Et(ee){N=ee,me||(me=!0,P())}function Oe(ee,re){A=q(function(){ee(n.unstable_now())},re)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(ee){ee.callback=null},n.unstable_continueExecution=function(){L||B||(L=!0,Et(Te))},n.unstable_forceFrameRate=function(ee){0>ee||125<ee?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<ee?Math.floor(1e3/ee):5},n.unstable_getCurrentPriorityLevel=function(){return S},n.unstable_getFirstCallbackNode=function(){return t(g)},n.unstable_next=function(ee){switch(S){case 1:case 2:case 3:var re=3;break;default:re=S}var te=S;S=re;try{return ee()}finally{S=te}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(ee,re){switch(ee){case 1:case 2:case 3:case 4:case 5:break;default:ee=3}var te=S;S=ee;try{return re()}finally{S=te}},n.unstable_scheduleCallback=function(ee,re,te){var O=n.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?O+te:O):te=O,ee){case 1:var W=-1;break;case 2:W=250;break;case 5:W=1073741823;break;case 4:W=1e4;break;default:W=5e3}return W=te+W,ee={id:w++,callback:re,priorityLevel:ee,startTime:te,expirationTime:W,sortIndex:-1},te>O?(ee.sortIndex=te,e(v,ee),t(g)===null&&ee===t(v)&&($?(_e(A),A=-1):$=!0,Oe(he,te-O))):(ee.sortIndex=W,e(g,ee),L||B||(L=!0,Et(Te))),ee},n.unstable_shouldYield=x,n.unstable_wrapCallback=function(ee){var re=S;return function(){var te=S;S=re;try{return ee.apply(this,arguments)}finally{S=te}}}})(Od)),Od}var Kg;function nT(){return Kg||(Kg=1,xd.exports=tT()),xd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qg;function rT(){if(Qg)return un;Qg=1;var n=xf(),e=nT();function t(r){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+r,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+r+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(r,i){h(r,i),h(r+"Capture",i)}function h(r,i){for(o[r]=i,r=0;r<i.length;r++)s.add(i[r])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),g=Object.prototype.hasOwnProperty,v=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,w={},T={};function S(r){return g.call(T,r)?!0:g.call(w,r)?!1:v.test(r)?T[r]=!0:(w[r]=!0,!1)}function B(r,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(r=r.toLowerCase().slice(0,5),r!=="data-"&&r!=="aria-");default:return!1}}function L(r,i,a,c){if(i===null||typeof i>"u"||B(r,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function $(r,i,a,c,d,m,_){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=r,this.type=i,this.sanitizeURL=m,this.removeEmptyString=_}var q={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(r){q[r]=new $(r,0,!1,r,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(r){var i=r[0];q[i]=new $(i,1,!1,r[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(r){q[r]=new $(r,2,!1,r.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(r){q[r]=new $(r,2,!1,r,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(r){q[r]=new $(r,3,!1,r.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(r){q[r]=new $(r,3,!0,r,null,!1,!1)}),["capture","download"].forEach(function(r){q[r]=new $(r,4,!1,r,null,!1,!1)}),["cols","rows","size","span"].forEach(function(r){q[r]=new $(r,6,!1,r,null,!1,!1)}),["rowSpan","start"].forEach(function(r){q[r]=new $(r,5,!1,r.toLowerCase(),null,!1,!1)});var _e=/[\-:]([a-z])/g;function fe(r){return r[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(r){var i=r.replace(_e,fe);q[i]=new $(i,1,!1,r,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(r){var i=r.replace(_e,fe);q[i]=new $(i,1,!1,r,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(r){var i=r.replace(_e,fe);q[i]=new $(i,1,!1,r,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(r){q[r]=new $(r,1,!1,r.toLowerCase(),null,!1,!1)}),q.xlinkHref=new $("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(r){q[r]=new $(r,1,!1,r.toLowerCase(),null,!0,!0)});function ge(r,i,a,c){var d=q.hasOwnProperty(i)?q[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(L(i,a,d,c)&&(a=null),c||d===null?S(i)&&(a===null?r.removeAttribute(i):r.setAttribute(i,""+a)):d.mustUseProperty?r[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,c=d.attributeNamespace,a===null?r.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?r.setAttributeNS(c,i,a):r.setAttribute(i,a))))}var he=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Te=Symbol.for("react.element"),me=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),D=Symbol.for("react.provider"),x=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),P=Symbol.for("react.suspense"),tt=Symbol.for("react.suspense_list"),wt=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Oe=Symbol.for("react.offscreen"),ee=Symbol.iterator;function re(r){return r===null||typeof r!="object"?null:(r=ee&&r[ee]||r["@@iterator"],typeof r=="function"?r:null)}var te=Object.assign,O;function W(r){if(O===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);O=i&&i[1]||""}return`
`+O+r}var ue=!1;function ke(r,i){if(!r||ue)return"";ue=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(U){var c=U}Reflect.construct(r,[],i)}else{try{i.call()}catch(U){c=U}r.call(i.prototype)}else{try{throw Error()}catch(U){c=U}r()}}catch(U){if(U&&c&&typeof U.stack=="string"){for(var d=U.stack.split(`
`),m=c.stack.split(`
`),_=d.length-1,k=m.length-1;1<=_&&0<=k&&d[_]!==m[k];)k--;for(;1<=_&&0<=k;_--,k--)if(d[_]!==m[k]){if(_!==1||k!==1)do if(_--,k--,0>k||d[_]!==m[k]){var R=`
`+d[_].replace(" at new "," at ");return r.displayName&&R.includes("<anonymous>")&&(R=R.replace("<anonymous>",r.displayName)),R}while(1<=_&&0<=k);break}}}finally{ue=!1,Error.prepareStackTrace=a}return(r=r?r.displayName||r.name:"")?W(r):""}function Pe(r){switch(r.tag){case 5:return W(r.type);case 16:return W("Lazy");case 13:return W("Suspense");case 19:return W("SuspenseList");case 0:case 2:case 15:return r=ke(r.type,!1),r;case 11:return r=ke(r.type.render,!1),r;case 1:return r=ke(r.type,!0),r;default:return""}}function De(r){if(r==null)return null;if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case N:return"Fragment";case me:return"Portal";case C:return"Profiler";case A:return"StrictMode";case P:return"Suspense";case tt:return"SuspenseList"}if(typeof r=="object")switch(r.$$typeof){case x:return(r.displayName||"Context")+".Consumer";case D:return(r._context.displayName||"Context")+".Provider";case V:var i=r.render;return r=r.displayName,r||(r=i.displayName||i.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case wt:return i=r.displayName||null,i!==null?i:De(r.type)||"Memo";case Et:i=r._payload,r=r._init;try{return De(r(i))}catch{}}return null}function Ue(r){var i=r.type;switch(r.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return r=i.render,r=r.displayName||r.name||"",i.displayName||(r!==""?"ForwardRef("+r+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return De(i);case 8:return i===A?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Le(r){switch(typeof r){case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function qe(r){var i=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function pt(r){var i=qe(r)?"checked":"value",a=Object.getOwnPropertyDescriptor(r.constructor.prototype,i),c=""+r[i];if(!r.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(r,i,{configurable:!0,get:function(){return d.call(this)},set:function(_){c=""+_,m.call(this,_)}}),Object.defineProperty(r,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(_){c=""+_},stopTracking:function(){r._valueTracker=null,delete r[i]}}}}function Ln(r){r._valueTracker||(r._valueTracker=pt(r))}function Xr(r){if(!r)return!1;var i=r._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return r&&(c=qe(r)?r.checked?"true":"false":r.value),r=c,r!==a?(i.setValue(r),!0):!1}function En(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}function rr(r,i){var a=i.checked;return te({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??r._wrapperState.initialChecked})}function Zr(r,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Le(i.value!=null?i.value:a),r._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function K(r,i){i=i.checked,i!=null&&ge(r,"checked",i,!1)}function de(r,i){K(r,i);var a=Le(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&r.value===""||r.value!=a)&&(r.value=""+a):r.value!==""+a&&(r.value=""+a);else if(c==="submit"||c==="reset"){r.removeAttribute("value");return}i.hasOwnProperty("value")?Ke(r,i.type,a):i.hasOwnProperty("defaultValue")&&Ke(r,i.type,Le(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(r.defaultChecked=!!i.defaultChecked)}function Me(r,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+r._wrapperState.initialValue,a||i===r.value||(r.value=i),r.defaultValue=i}a=r.name,a!==""&&(r.name=""),r.defaultChecked=!!r._wrapperState.initialChecked,a!==""&&(r.name=a)}function Ke(r,i,a){(i!=="number"||En(r.ownerDocument)!==r)&&(a==null?r.defaultValue=""+r._wrapperState.initialValue:r.defaultValue!==""+a&&(r.defaultValue=""+a))}var xt=Array.isArray;function Mn(r,i,a,c){if(r=r.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<r.length;a++)d=i.hasOwnProperty("$"+r[a].value),r[a].selected!==d&&(r[a].selected=d),d&&c&&(r[a].defaultSelected=!0)}else{for(a=""+Le(a),i=null,d=0;d<r.length;d++){if(r[d].value===a){r[d].selected=!0,c&&(r[d].defaultSelected=!0);return}i!==null||r[d].disabled||(i=r[d])}i!==null&&(i.selected=!0)}}function Jo(r,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return te({},i,{value:void 0,defaultValue:void 0,children:""+r._wrapperState.initialValue})}function Ls(r,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(xt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}r._wrapperState={initialValue:Le(a)}}function Ms(r,i){var a=Le(i.value),c=Le(i.defaultValue);a!=null&&(a=""+a,a!==r.value&&(r.value=a),i.defaultValue==null&&r.defaultValue!==a&&(r.defaultValue=a)),c!=null&&(r.defaultValue=""+c)}function Xo(r){var i=r.textContent;i===r._wrapperState.initialValue&&i!==""&&i!==null&&(r.value=i)}function Tt(r){switch(r){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function It(r,i){return r==null||r==="http://www.w3.org/1999/xhtml"?Tt(i):r==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":r}var kr,Zo=(function(r){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,d){MSApp.execUnsafeLocalFunction(function(){return r(i,a,c,d)})}:r})(function(r,i){if(r.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in r)r.innerHTML=i;else{for(kr=kr||document.createElement("div"),kr.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=kr.firstChild;r.firstChild;)r.removeChild(r.firstChild);for(;i.firstChild;)r.appendChild(i.firstChild)}});function ei(r,i){if(i){var a=r.firstChild;if(a&&a===r.lastChild&&a.nodeType===3){a.nodeValue=i;return}}r.textContent=i}var Gi={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ki=["Webkit","ms","Moz","O"];Object.keys(Gi).forEach(function(r){Ki.forEach(function(i){i=i+r.charAt(0).toUpperCase()+r.substring(1),Gi[i]=Gi[r]})});function ea(r,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Gi.hasOwnProperty(r)&&Gi[r]?(""+i).trim():i+"px"}function ta(r,i){r=r.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=ea(a,i[a],c);a==="float"&&(a="cssFloat"),c?r.setProperty(a,d):r[a]=d}}var na=te({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ra(r,i){if(i){if(na[r]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,r));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ia(r,i){if(r.indexOf("-")===-1)return typeof i.is=="string";switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qi=null;function Fs(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var js=null,Tn=null,ir=null;function Us(r){if(r=Ca(r)){if(typeof js!="function")throw Error(t(280));var i=r.stateNode;i&&(i=ou(i),js(r.stateNode,r.type,i))}}function sr(r){Tn?ir?ir.push(r):ir=[r]:Tn=r}function sa(){if(Tn){var r=Tn,i=ir;if(ir=Tn=null,Us(r),i)for(r=0;r<i.length;r++)Us(i[r])}}function Yi(r,i){return r(i)}function oa(){}var Pr=!1;function aa(r,i,a){if(Pr)return r(i,a);Pr=!0;try{return Yi(r,i,a)}finally{Pr=!1,(Tn!==null||ir!==null)&&(oa(),sa())}}function ht(r,i){var a=r.stateNode;if(a===null)return null;var c=ou(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(r=r.type,c=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!c;break e;default:r=!1}if(r)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Bs=!1;if(f)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){Bs=!0}}),window.addEventListener("test",Fn,Fn),window.removeEventListener("test",Fn,Fn)}catch{Bs=!1}function Ji(r,i,a,c,d,m,_,k,R){var U=Array.prototype.slice.call(arguments,3);try{i.apply(a,U)}catch(Y){this.onError(Y)}}var Xi=!1,zs=null,jn=!1,la=null,ih={onError:function(r){Xi=!0,zs=r}};function $s(r,i,a,c,d,m,_,k,R){Xi=!1,zs=null,Ji.apply(ih,arguments)}function Dl(r,i,a,c,d,m,_,k,R){if($s.apply(this,arguments),Xi){if(Xi){var U=zs;Xi=!1,zs=null}else throw Error(t(198));jn||(jn=!0,la=U)}}function Un(r){var i=r,a=r;if(r.alternate)for(;i.return;)i=i.return;else{r=i;do i=r,(i.flags&4098)!==0&&(a=i.return),r=i.return;while(r)}return i.tag===3?a:null}function Zi(r){if(r.tag===13){var i=r.memoizedState;if(i===null&&(r=r.alternate,r!==null&&(i=r.memoizedState)),i!==null)return i.dehydrated}return null}function Bn(r){if(Un(r)!==r)throw Error(t(188))}function bl(r){var i=r.alternate;if(!i){if(i=Un(r),i===null)throw Error(t(188));return i!==r?null:r}for(var a=r,c=i;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return Bn(d),r;if(m===c)return Bn(d),i;m=m.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=m;else{for(var _=!1,k=d.child;k;){if(k===a){_=!0,a=d,c=m;break}if(k===c){_=!0,c=d,a=m;break}k=k.sibling}if(!_){for(k=m.child;k;){if(k===a){_=!0,a=m,c=d;break}if(k===c){_=!0,c=m,a=d;break}k=k.sibling}if(!_)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?r:i}function ua(r){return r=bl(r),r!==null?qs(r):null}function qs(r){if(r.tag===5||r.tag===6)return r;for(r=r.child;r!==null;){var i=qs(r);if(i!==null)return i;r=r.sibling}return null}var Hs=e.unstable_scheduleCallback,ca=e.unstable_cancelCallback,xl=e.unstable_shouldYield,sh=e.unstable_requestPaint,Qe=e.unstable_now,Ol=e.unstable_getCurrentPriorityLevel,es=e.unstable_ImmediatePriority,ti=e.unstable_UserBlockingPriority,In=e.unstable_NormalPriority,ha=e.unstable_LowPriority,Vl=e.unstable_IdlePriority,ts=null,fn=null;function Ll(r){if(fn&&typeof fn.onCommitFiberRoot=="function")try{fn.onCommitFiberRoot(ts,r,void 0,(r.current.flags&128)===128)}catch{}}var Yt=Math.clz32?Math.clz32:Fl,da=Math.log,Ml=Math.LN2;function Fl(r){return r>>>=0,r===0?32:31-(da(r)/Ml|0)|0}var Ws=64,Gs=4194304;function ni(r){switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return r&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return r}}function ns(r,i){var a=r.pendingLanes;if(a===0)return 0;var c=0,d=r.suspendedLanes,m=r.pingedLanes,_=a&268435455;if(_!==0){var k=_&~d;k!==0?c=ni(k):(m&=_,m!==0&&(c=ni(m)))}else _=a&~d,_!==0?c=ni(_):m!==0&&(c=ni(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=r.entangledLanes,i!==0)for(r=r.entanglements,i&=c;0<i;)a=31-Yt(i),d=1<<a,c|=r[a],i&=~d;return c}function oh(r,i){switch(r){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cr(r,i){for(var a=r.suspendedLanes,c=r.pingedLanes,d=r.expirationTimes,m=r.pendingLanes;0<m;){var _=31-Yt(m),k=1<<_,R=d[_];R===-1?((k&a)===0||(k&c)!==0)&&(d[_]=oh(k,i)):R<=i&&(r.expiredLanes|=k),m&=~k}}function pn(r){return r=r.pendingLanes&-1073741825,r!==0?r:r&1073741824?1073741824:0}function rs(){var r=Ws;return Ws<<=1,(Ws&4194240)===0&&(Ws=64),r}function ri(r){for(var i=[],a=0;31>a;a++)i.push(r);return i}function ii(r,i,a){r.pendingLanes|=i,i!==536870912&&(r.suspendedLanes=0,r.pingedLanes=0),r=r.eventTimes,i=31-Yt(i),r[i]=a}function We(r,i){var a=r.pendingLanes&~i;r.pendingLanes=i,r.suspendedLanes=0,r.pingedLanes=0,r.expiredLanes&=i,r.mutableReadLanes&=i,r.entangledLanes&=i,i=r.entanglements;var c=r.eventTimes;for(r=r.expirationTimes;0<a;){var d=31-Yt(a),m=1<<d;i[d]=0,c[d]=-1,r[d]=-1,a&=~m}}function si(r,i){var a=r.entangledLanes|=i;for(r=r.entanglements;a;){var c=31-Yt(a),d=1<<c;d&i|r[c]&i&&(r[c]|=i),a&=~d}}var Ve=0;function oi(r){return r&=-r,1<r?4<r?(r&268435455)!==0?16:536870912:4:1}var jl,Ks,Ul,Bl,zl,fa=!1,or=[],Ot=null,zn=null,$n=null,ai=new Map,Sn=new Map,ar=[],ah="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $l(r,i){switch(r){case"focusin":case"focusout":Ot=null;break;case"dragenter":case"dragleave":zn=null;break;case"mouseover":case"mouseout":$n=null;break;case"pointerover":case"pointerout":ai.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sn.delete(i.pointerId)}}function tn(r,i,a,c,d,m){return r===null||r.nativeEvent!==m?(r={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},i!==null&&(i=Ca(i),i!==null&&Ks(i)),r):(r.eventSystemFlags|=c,i=r.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),r)}function lh(r,i,a,c,d){switch(i){case"focusin":return Ot=tn(Ot,r,i,a,c,d),!0;case"dragenter":return zn=tn(zn,r,i,a,c,d),!0;case"mouseover":return $n=tn($n,r,i,a,c,d),!0;case"pointerover":var m=d.pointerId;return ai.set(m,tn(ai.get(m)||null,r,i,a,c,d)),!0;case"gotpointercapture":return m=d.pointerId,Sn.set(m,tn(Sn.get(m)||null,r,i,a,c,d)),!0}return!1}function ql(r){var i=ls(r.target);if(i!==null){var a=Un(i);if(a!==null){if(i=a.tag,i===13){if(i=Zi(a),i!==null){r.blockedOn=i,zl(r.priority,function(){Ul(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){r.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}r.blockedOn=null}function Rr(r){if(r.blockedOn!==null)return!1;for(var i=r.targetContainers;0<i.length;){var a=Qs(r.domEventName,r.eventSystemFlags,i[0],r.nativeEvent);if(a===null){a=r.nativeEvent;var c=new a.constructor(a.type,a);Qi=c,a.target.dispatchEvent(c),Qi=null}else return i=Ca(a),i!==null&&Ks(i),r.blockedOn=a,!1;i.shift()}return!0}function is(r,i,a){Rr(r)&&a.delete(i)}function Hl(){fa=!1,Ot!==null&&Rr(Ot)&&(Ot=null),zn!==null&&Rr(zn)&&(zn=null),$n!==null&&Rr($n)&&($n=null),ai.forEach(is),Sn.forEach(is)}function qn(r,i){r.blockedOn===i&&(r.blockedOn=null,fa||(fa=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Hl)))}function Hn(r){function i(d){return qn(d,r)}if(0<or.length){qn(or[0],r);for(var a=1;a<or.length;a++){var c=or[a];c.blockedOn===r&&(c.blockedOn=null)}}for(Ot!==null&&qn(Ot,r),zn!==null&&qn(zn,r),$n!==null&&qn($n,r),ai.forEach(i),Sn.forEach(i),a=0;a<ar.length;a++)c=ar[a],c.blockedOn===r&&(c.blockedOn=null);for(;0<ar.length&&(a=ar[0],a.blockedOn===null);)ql(a),a.blockedOn===null&&ar.shift()}var Nr=he.ReactCurrentBatchConfig,li=!0;function nt(r,i,a,c){var d=Ve,m=Nr.transition;Nr.transition=null;try{Ve=1,pa(r,i,a,c)}finally{Ve=d,Nr.transition=m}}function uh(r,i,a,c){var d=Ve,m=Nr.transition;Nr.transition=null;try{Ve=4,pa(r,i,a,c)}finally{Ve=d,Nr.transition=m}}function pa(r,i,a,c){if(li){var d=Qs(r,i,a,c);if(d===null)wh(r,i,c,ss,a),$l(r,c);else if(lh(d,r,i,a,c))c.stopPropagation();else if($l(r,c),i&4&&-1<ah.indexOf(r)){for(;d!==null;){var m=Ca(d);if(m!==null&&jl(m),m=Qs(r,i,a,c),m===null&&wh(r,i,c,ss,a),m===d)break;d=m}d!==null&&c.stopPropagation()}else wh(r,i,c,null,a)}}var ss=null;function Qs(r,i,a,c){if(ss=null,r=Fs(c),r=ls(r),r!==null)if(i=Un(r),i===null)r=null;else if(a=i.tag,a===13){if(r=Zi(i),r!==null)return r;r=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;r=null}else i!==r&&(r=null);return ss=r,null}function ma(r){switch(r){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ol()){case es:return 1;case ti:return 4;case In:case ha:return 16;case Vl:return 536870912;default:return 16}default:return 16}}var mn=null,Ys=null,nn=null;function ga(){if(nn)return nn;var r,i=Ys,a=i.length,c,d="value"in mn?mn.value:mn.textContent,m=d.length;for(r=0;r<a&&i[r]===d[r];r++);var _=a-r;for(c=1;c<=_&&i[a-c]===d[m-c];c++);return nn=d.slice(r,1<c?1-c:void 0)}function Js(r){var i=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&i===13&&(r=13)):r=i,r===10&&(r=13),32<=r||r===13?r:0}function lr(){return!0}function ya(){return!1}function Vt(r){function i(a,c,d,m,_){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=_,this.currentTarget=null;for(var k in r)r.hasOwnProperty(k)&&(a=r[k],this[k]=a?a(m):m[k]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?lr:ya,this.isPropagationStopped=ya,this}return te(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=lr)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=lr)},persist:function(){},isPersistent:lr}),i}var Wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xs=Vt(Wn),ur=te({},Wn,{view:0,detail:0}),ch=Vt(ur),Zs,Dr,ui,os=te({},ur,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cr,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==ui&&(ui&&r.type==="mousemove"?(Zs=r.screenX-ui.screenX,Dr=r.screenY-ui.screenY):Dr=Zs=0,ui=r),Zs)},movementY:function(r){return"movementY"in r?r.movementY:Dr}}),eo=Vt(os),va=te({},os,{dataTransfer:0}),Wl=Vt(va),to=te({},ur,{relatedTarget:0}),no=Vt(to),Gl=te({},Wn,{animationName:0,elapsedTime:0,pseudoElement:0}),br=Vt(Gl),Kl=te({},Wn,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),Ql=Vt(Kl),Yl=te({},Wn,{data:0}),_a=Vt(Yl),ro={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Jt={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jl={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xl(r){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(r):(r=Jl[r])?!!i[r]:!1}function cr(){return Xl}var u=te({},ur,{key:function(r){if(r.key){var i=ro[r.key]||r.key;if(i!=="Unidentified")return i}return r.type==="keypress"?(r=Js(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?Jt[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cr,charCode:function(r){return r.type==="keypress"?Js(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?Js(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),p=Vt(u),y=te({},os,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),I=Vt(y),M=te({},ur,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cr}),z=Vt(M),Z=te({},Wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),He=Vt(Z),St=te({},os,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),Fe=Vt(St),Ct=[9,13,27,32],mt=f&&"CompositionEvent"in window,An=null;f&&"documentMode"in document&&(An=document.documentMode);var gn=f&&"TextEvent"in window&&!An,as=f&&(!mt||An&&8<An&&11>=An),io=" ",Mp=!1;function Fp(r,i){switch(r){case"keyup":return Ct.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jp(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var so=!1;function G0(r,i){switch(r){case"compositionend":return jp(i);case"keypress":return i.which!==32?null:(Mp=!0,io);case"textInput":return r=i.data,r===io&&Mp?null:r;default:return null}}function K0(r,i){if(so)return r==="compositionend"||!mt&&Fp(r,i)?(r=ga(),nn=Ys=mn=null,so=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return as&&i.locale!=="ko"?null:i.data;default:return null}}var Q0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Up(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i==="input"?!!Q0[r.type]:i==="textarea"}function Bp(r,i,a,c){sr(c),i=ru(i,"onChange"),0<i.length&&(a=new Xs("onChange","change",null,a,c),r.push({event:a,listeners:i}))}var wa=null,Ea=null;function Y0(r){sm(r,0)}function Zl(r){var i=co(r);if(Xr(i))return r}function J0(r,i){if(r==="change")return i}var zp=!1;if(f){var hh;if(f){var dh="oninput"in document;if(!dh){var $p=document.createElement("div");$p.setAttribute("oninput","return;"),dh=typeof $p.oninput=="function"}hh=dh}else hh=!1;zp=hh&&(!document.documentMode||9<document.documentMode)}function qp(){wa&&(wa.detachEvent("onpropertychange",Hp),Ea=wa=null)}function Hp(r){if(r.propertyName==="value"&&Zl(Ea)){var i=[];Bp(i,Ea,r,Fs(r)),aa(Y0,i)}}function X0(r,i,a){r==="focusin"?(qp(),wa=i,Ea=a,wa.attachEvent("onpropertychange",Hp)):r==="focusout"&&qp()}function Z0(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return Zl(Ea)}function eE(r,i){if(r==="click")return Zl(i)}function tE(r,i){if(r==="input"||r==="change")return Zl(i)}function nE(r,i){return r===i&&(r!==0||1/r===1/i)||r!==r&&i!==i}var Gn=typeof Object.is=="function"?Object.is:nE;function Ta(r,i){if(Gn(r,i))return!0;if(typeof r!="object"||r===null||typeof i!="object"||i===null)return!1;var a=Object.keys(r),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!g.call(i,d)||!Gn(r[d],i[d]))return!1}return!0}function Wp(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function Gp(r,i){var a=Wp(r);r=0;for(var c;a;){if(a.nodeType===3){if(c=r+a.textContent.length,r<=i&&c>=i)return{node:a,offset:i-r};r=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Wp(a)}}function Kp(r,i){return r&&i?r===i?!0:r&&r.nodeType===3?!1:i&&i.nodeType===3?Kp(r,i.parentNode):"contains"in r?r.contains(i):r.compareDocumentPosition?!!(r.compareDocumentPosition(i)&16):!1:!1}function Qp(){for(var r=window,i=En();i instanceof r.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)r=i.contentWindow;else break;i=En(r.document)}return i}function fh(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i&&(i==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||i==="textarea"||r.contentEditable==="true")}function rE(r){var i=Qp(),a=r.focusedElem,c=r.selectionRange;if(i!==a&&a&&a.ownerDocument&&Kp(a.ownerDocument.documentElement,a)){if(c!==null&&fh(a)){if(i=c.start,r=c.end,r===void 0&&(r=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(r,a.value.length);else if(r=(i=a.ownerDocument||document)&&i.defaultView||window,r.getSelection){r=r.getSelection();var d=a.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!r.extend&&m>c&&(d=c,c=m,m=d),d=Gp(a,m);var _=Gp(a,c);d&&_&&(r.rangeCount!==1||r.anchorNode!==d.node||r.anchorOffset!==d.offset||r.focusNode!==_.node||r.focusOffset!==_.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),r.removeAllRanges(),m>c?(r.addRange(i),r.extend(_.node,_.offset)):(i.setEnd(_.node,_.offset),r.addRange(i)))}}for(i=[],r=a;r=r.parentNode;)r.nodeType===1&&i.push({element:r,left:r.scrollLeft,top:r.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)r=i[a],r.element.scrollLeft=r.left,r.element.scrollTop=r.top}}var iE=f&&"documentMode"in document&&11>=document.documentMode,oo=null,ph=null,Ia=null,mh=!1;function Yp(r,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;mh||oo==null||oo!==En(c)||(c=oo,"selectionStart"in c&&fh(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ia&&Ta(Ia,c)||(Ia=c,c=ru(ph,"onSelect"),0<c.length&&(i=new Xs("onSelect","select",null,i,a),r.push({event:i,listeners:c}),i.target=oo)))}function eu(r,i){var a={};return a[r.toLowerCase()]=i.toLowerCase(),a["Webkit"+r]="webkit"+i,a["Moz"+r]="moz"+i,a}var ao={animationend:eu("Animation","AnimationEnd"),animationiteration:eu("Animation","AnimationIteration"),animationstart:eu("Animation","AnimationStart"),transitionend:eu("Transition","TransitionEnd")},gh={},Jp={};f&&(Jp=document.createElement("div").style,"AnimationEvent"in window||(delete ao.animationend.animation,delete ao.animationiteration.animation,delete ao.animationstart.animation),"TransitionEvent"in window||delete ao.transitionend.transition);function tu(r){if(gh[r])return gh[r];if(!ao[r])return r;var i=ao[r],a;for(a in i)if(i.hasOwnProperty(a)&&a in Jp)return gh[r]=i[a];return r}var Xp=tu("animationend"),Zp=tu("animationiteration"),em=tu("animationstart"),tm=tu("transitionend"),nm=new Map,rm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ci(r,i){nm.set(r,i),l(i,[r])}for(var yh=0;yh<rm.length;yh++){var vh=rm[yh],sE=vh.toLowerCase(),oE=vh[0].toUpperCase()+vh.slice(1);ci(sE,"on"+oE)}ci(Xp,"onAnimationEnd"),ci(Zp,"onAnimationIteration"),ci(em,"onAnimationStart"),ci("dblclick","onDoubleClick"),ci("focusin","onFocus"),ci("focusout","onBlur"),ci(tm,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),aE=new Set("cancel close invalid load scroll toggle".split(" ").concat(Sa));function im(r,i,a){var c=r.type||"unknown-event";r.currentTarget=a,Dl(c,i,void 0,r),r.currentTarget=null}function sm(r,i){i=(i&4)!==0;for(var a=0;a<r.length;a++){var c=r[a],d=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var _=c.length-1;0<=_;_--){var k=c[_],R=k.instance,U=k.currentTarget;if(k=k.listener,R!==m&&d.isPropagationStopped())break e;im(d,k,U),m=R}else for(_=0;_<c.length;_++){if(k=c[_],R=k.instance,U=k.currentTarget,k=k.listener,R!==m&&d.isPropagationStopped())break e;im(d,k,U),m=R}}}if(jn)throw r=la,jn=!1,la=null,r}function Xe(r,i){var a=i[kh];a===void 0&&(a=i[kh]=new Set);var c=r+"__bubble";a.has(c)||(om(i,r,2,!1),a.add(c))}function _h(r,i,a){var c=0;i&&(c|=4),om(a,r,c,i)}var nu="_reactListening"+Math.random().toString(36).slice(2);function Aa(r){if(!r[nu]){r[nu]=!0,s.forEach(function(a){a!=="selectionchange"&&(aE.has(a)||_h(a,!1,r),_h(a,!0,r))});var i=r.nodeType===9?r:r.ownerDocument;i===null||i[nu]||(i[nu]=!0,_h("selectionchange",!1,i))}}function om(r,i,a,c){switch(ma(i)){case 1:var d=nt;break;case 4:d=uh;break;default:d=pa}a=d.bind(null,i,a,r),d=void 0,!Bs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?r.addEventListener(i,a,{capture:!0,passive:d}):r.addEventListener(i,a,!0):d!==void 0?r.addEventListener(i,a,{passive:d}):r.addEventListener(i,a,!1)}function wh(r,i,a,c,d){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var _=c.tag;if(_===3||_===4){var k=c.stateNode.containerInfo;if(k===d||k.nodeType===8&&k.parentNode===d)break;if(_===4)for(_=c.return;_!==null;){var R=_.tag;if((R===3||R===4)&&(R=_.stateNode.containerInfo,R===d||R.nodeType===8&&R.parentNode===d))return;_=_.return}for(;k!==null;){if(_=ls(k),_===null)return;if(R=_.tag,R===5||R===6){c=m=_;continue e}k=k.parentNode}}c=c.return}aa(function(){var U=m,Y=Fs(a),J=[];e:{var Q=nm.get(r);if(Q!==void 0){var ie=Xs,ae=r;switch(r){case"keypress":if(Js(a)===0)break e;case"keydown":case"keyup":ie=p;break;case"focusin":ae="focus",ie=no;break;case"focusout":ae="blur",ie=no;break;case"beforeblur":case"afterblur":ie=no;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ie=eo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ie=Wl;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ie=z;break;case Xp:case Zp:case em:ie=br;break;case tm:ie=He;break;case"scroll":ie=ch;break;case"wheel":ie=Fe;break;case"copy":case"cut":case"paste":ie=Ql;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ie=I}var le=(i&4)!==0,dt=!le&&r==="scroll",F=le?Q!==null?Q+"Capture":null:Q;le=[];for(var b=U,j;b!==null;){j=b;var X=j.stateNode;if(j.tag===5&&X!==null&&(j=X,F!==null&&(X=ht(b,F),X!=null&&le.push(ka(b,X,j)))),dt)break;b=b.return}0<le.length&&(Q=new ie(Q,ae,null,a,Y),J.push({event:Q,listeners:le}))}}if((i&7)===0){e:{if(Q=r==="mouseover"||r==="pointerover",ie=r==="mouseout"||r==="pointerout",Q&&a!==Qi&&(ae=a.relatedTarget||a.fromElement)&&(ls(ae)||ae[xr]))break e;if((ie||Q)&&(Q=Y.window===Y?Y:(Q=Y.ownerDocument)?Q.defaultView||Q.parentWindow:window,ie?(ae=a.relatedTarget||a.toElement,ie=U,ae=ae?ls(ae):null,ae!==null&&(dt=Un(ae),ae!==dt||ae.tag!==5&&ae.tag!==6)&&(ae=null)):(ie=null,ae=U),ie!==ae)){if(le=eo,X="onMouseLeave",F="onMouseEnter",b="mouse",(r==="pointerout"||r==="pointerover")&&(le=I,X="onPointerLeave",F="onPointerEnter",b="pointer"),dt=ie==null?Q:co(ie),j=ae==null?Q:co(ae),Q=new le(X,b+"leave",ie,a,Y),Q.target=dt,Q.relatedTarget=j,X=null,ls(Y)===U&&(le=new le(F,b+"enter",ae,a,Y),le.target=j,le.relatedTarget=dt,X=le),dt=X,ie&&ae)t:{for(le=ie,F=ae,b=0,j=le;j;j=lo(j))b++;for(j=0,X=F;X;X=lo(X))j++;for(;0<b-j;)le=lo(le),b--;for(;0<j-b;)F=lo(F),j--;for(;b--;){if(le===F||F!==null&&le===F.alternate)break t;le=lo(le),F=lo(F)}le=null}else le=null;ie!==null&&am(J,Q,ie,le,!1),ae!==null&&dt!==null&&am(J,dt,ae,le,!0)}}e:{if(Q=U?co(U):window,ie=Q.nodeName&&Q.nodeName.toLowerCase(),ie==="select"||ie==="input"&&Q.type==="file")var ce=J0;else if(Up(Q))if(zp)ce=tE;else{ce=Z0;var ye=X0}else(ie=Q.nodeName)&&ie.toLowerCase()==="input"&&(Q.type==="checkbox"||Q.type==="radio")&&(ce=eE);if(ce&&(ce=ce(r,U))){Bp(J,ce,a,Y);break e}ye&&ye(r,Q,U),r==="focusout"&&(ye=Q._wrapperState)&&ye.controlled&&Q.type==="number"&&Ke(Q,"number",Q.value)}switch(ye=U?co(U):window,r){case"focusin":(Up(ye)||ye.contentEditable==="true")&&(oo=ye,ph=U,Ia=null);break;case"focusout":Ia=ph=oo=null;break;case"mousedown":mh=!0;break;case"contextmenu":case"mouseup":case"dragend":mh=!1,Yp(J,a,Y);break;case"selectionchange":if(iE)break;case"keydown":case"keyup":Yp(J,a,Y)}var ve;if(mt)e:{switch(r){case"compositionstart":var Ie="onCompositionStart";break e;case"compositionend":Ie="onCompositionEnd";break e;case"compositionupdate":Ie="onCompositionUpdate";break e}Ie=void 0}else so?Fp(r,a)&&(Ie="onCompositionEnd"):r==="keydown"&&a.keyCode===229&&(Ie="onCompositionStart");Ie&&(as&&a.locale!=="ko"&&(so||Ie!=="onCompositionStart"?Ie==="onCompositionEnd"&&so&&(ve=ga()):(mn=Y,Ys="value"in mn?mn.value:mn.textContent,so=!0)),ye=ru(U,Ie),0<ye.length&&(Ie=new _a(Ie,r,null,a,Y),J.push({event:Ie,listeners:ye}),ve?Ie.data=ve:(ve=jp(a),ve!==null&&(Ie.data=ve)))),(ve=gn?G0(r,a):K0(r,a))&&(U=ru(U,"onBeforeInput"),0<U.length&&(Y=new _a("onBeforeInput","beforeinput",null,a,Y),J.push({event:Y,listeners:U}),Y.data=ve))}sm(J,i)})}function ka(r,i,a){return{instance:r,listener:i,currentTarget:a}}function ru(r,i){for(var a=i+"Capture",c=[];r!==null;){var d=r,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=ht(r,a),m!=null&&c.unshift(ka(r,m,d)),m=ht(r,i),m!=null&&c.push(ka(r,m,d))),r=r.return}return c}function lo(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5);return r||null}function am(r,i,a,c,d){for(var m=i._reactName,_=[];a!==null&&a!==c;){var k=a,R=k.alternate,U=k.stateNode;if(R!==null&&R===c)break;k.tag===5&&U!==null&&(k=U,d?(R=ht(a,m),R!=null&&_.unshift(ka(a,R,k))):d||(R=ht(a,m),R!=null&&_.push(ka(a,R,k)))),a=a.return}_.length!==0&&r.push({event:i,listeners:_})}var lE=/\r\n?/g,uE=/\u0000|\uFFFD/g;function lm(r){return(typeof r=="string"?r:""+r).replace(lE,`
`).replace(uE,"")}function iu(r,i,a){if(i=lm(i),lm(r)!==i&&a)throw Error(t(425))}function su(){}var Eh=null,Th=null;function Ih(r,i){return r==="textarea"||r==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Sh=typeof setTimeout=="function"?setTimeout:void 0,cE=typeof clearTimeout=="function"?clearTimeout:void 0,um=typeof Promise=="function"?Promise:void 0,hE=typeof queueMicrotask=="function"?queueMicrotask:typeof um<"u"?function(r){return um.resolve(null).then(r).catch(dE)}:Sh;function dE(r){setTimeout(function(){throw r})}function Ah(r,i){var a=i,c=0;do{var d=a.nextSibling;if(r.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){r.removeChild(d),Hn(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);Hn(i)}function hi(r){for(;r!=null;r=r.nextSibling){var i=r.nodeType;if(i===1||i===3)break;if(i===8){if(i=r.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return r}function cm(r){r=r.previousSibling;for(var i=0;r;){if(r.nodeType===8){var a=r.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return r;i--}else a==="/$"&&i++}r=r.previousSibling}return null}var uo=Math.random().toString(36).slice(2),hr="__reactFiber$"+uo,Pa="__reactProps$"+uo,xr="__reactContainer$"+uo,kh="__reactEvents$"+uo,fE="__reactListeners$"+uo,pE="__reactHandles$"+uo;function ls(r){var i=r[hr];if(i)return i;for(var a=r.parentNode;a;){if(i=a[xr]||a[hr]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(r=cm(r);r!==null;){if(a=r[hr])return a;r=cm(r)}return i}r=a,a=r.parentNode}return null}function Ca(r){return r=r[hr]||r[xr],!r||r.tag!==5&&r.tag!==6&&r.tag!==13&&r.tag!==3?null:r}function co(r){if(r.tag===5||r.tag===6)return r.stateNode;throw Error(t(33))}function ou(r){return r[Pa]||null}var Ph=[],ho=-1;function di(r){return{current:r}}function Ze(r){0>ho||(r.current=Ph[ho],Ph[ho]=null,ho--)}function Ye(r,i){ho++,Ph[ho]=r.current,r.current=i}var fi={},Bt=di(fi),rn=di(!1),us=fi;function fo(r,i){var a=r.type.contextTypes;if(!a)return fi;var c=r.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=i[m];return c&&(r=r.stateNode,r.__reactInternalMemoizedUnmaskedChildContext=i,r.__reactInternalMemoizedMaskedChildContext=d),d}function sn(r){return r=r.childContextTypes,r!=null}function au(){Ze(rn),Ze(Bt)}function hm(r,i,a){if(Bt.current!==fi)throw Error(t(168));Ye(Bt,i),Ye(rn,a)}function dm(r,i,a){var c=r.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,Ue(r)||"Unknown",d));return te({},a,c)}function lu(r){return r=(r=r.stateNode)&&r.__reactInternalMemoizedMergedChildContext||fi,us=Bt.current,Ye(Bt,r),Ye(rn,rn.current),!0}function fm(r,i,a){var c=r.stateNode;if(!c)throw Error(t(169));a?(r=dm(r,i,us),c.__reactInternalMemoizedMergedChildContext=r,Ze(rn),Ze(Bt),Ye(Bt,r)):Ze(rn),Ye(rn,a)}var Or=null,uu=!1,Ch=!1;function pm(r){Or===null?Or=[r]:Or.push(r)}function mE(r){uu=!0,pm(r)}function pi(){if(!Ch&&Or!==null){Ch=!0;var r=0,i=Ve;try{var a=Or;for(Ve=1;r<a.length;r++){var c=a[r];do c=c(!0);while(c!==null)}Or=null,uu=!1}catch(d){throw Or!==null&&(Or=Or.slice(r+1)),Hs(es,pi),d}finally{Ve=i,Ch=!1}}return null}var po=[],mo=0,cu=null,hu=0,kn=[],Pn=0,cs=null,Vr=1,Lr="";function hs(r,i){po[mo++]=hu,po[mo++]=cu,cu=r,hu=i}function mm(r,i,a){kn[Pn++]=Vr,kn[Pn++]=Lr,kn[Pn++]=cs,cs=r;var c=Vr;r=Lr;var d=32-Yt(c)-1;c&=~(1<<d),a+=1;var m=32-Yt(i)+d;if(30<m){var _=d-d%5;m=(c&(1<<_)-1).toString(32),c>>=_,d-=_,Vr=1<<32-Yt(i)+d|a<<d|c,Lr=m+r}else Vr=1<<m|a<<d|c,Lr=r}function Rh(r){r.return!==null&&(hs(r,1),mm(r,1,0))}function Nh(r){for(;r===cu;)cu=po[--mo],po[mo]=null,hu=po[--mo],po[mo]=null;for(;r===cs;)cs=kn[--Pn],kn[Pn]=null,Lr=kn[--Pn],kn[Pn]=null,Vr=kn[--Pn],kn[Pn]=null}var yn=null,vn=null,rt=!1,Kn=null;function gm(r,i){var a=Dn(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=r,i=r.deletions,i===null?(r.deletions=[a],r.flags|=16):i.push(a)}function ym(r,i){switch(r.tag){case 5:var a=r.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(r.stateNode=i,yn=r,vn=hi(i.firstChild),!0):!1;case 6:return i=r.pendingProps===""||i.nodeType!==3?null:i,i!==null?(r.stateNode=i,yn=r,vn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=cs!==null?{id:Vr,overflow:Lr}:null,r.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=Dn(18,null,null,0),a.stateNode=i,a.return=r,r.child=a,yn=r,vn=null,!0):!1;default:return!1}}function Dh(r){return(r.mode&1)!==0&&(r.flags&128)===0}function bh(r){if(rt){var i=vn;if(i){var a=i;if(!ym(r,i)){if(Dh(r))throw Error(t(418));i=hi(a.nextSibling);var c=yn;i&&ym(r,i)?gm(c,a):(r.flags=r.flags&-4097|2,rt=!1,yn=r)}}else{if(Dh(r))throw Error(t(418));r.flags=r.flags&-4097|2,rt=!1,yn=r}}}function vm(r){for(r=r.return;r!==null&&r.tag!==5&&r.tag!==3&&r.tag!==13;)r=r.return;yn=r}function du(r){if(r!==yn)return!1;if(!rt)return vm(r),rt=!0,!1;var i;if((i=r.tag!==3)&&!(i=r.tag!==5)&&(i=r.type,i=i!=="head"&&i!=="body"&&!Ih(r.type,r.memoizedProps)),i&&(i=vn)){if(Dh(r))throw _m(),Error(t(418));for(;i;)gm(r,i),i=hi(i.nextSibling)}if(vm(r),r.tag===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(t(317));e:{for(r=r.nextSibling,i=0;r;){if(r.nodeType===8){var a=r.data;if(a==="/$"){if(i===0){vn=hi(r.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}r=r.nextSibling}vn=null}}else vn=yn?hi(r.stateNode.nextSibling):null;return!0}function _m(){for(var r=vn;r;)r=hi(r.nextSibling)}function go(){vn=yn=null,rt=!1}function xh(r){Kn===null?Kn=[r]:Kn.push(r)}var gE=he.ReactCurrentBatchConfig;function Ra(r,i,a){if(r=a.ref,r!==null&&typeof r!="function"&&typeof r!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,r));var d=c,m=""+r;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(_){var k=d.refs;_===null?delete k[m]:k[m]=_},i._stringRef=m,i)}if(typeof r!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,r))}return r}function fu(r,i){throw r=Object.prototype.toString.call(i),Error(t(31,r==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":r))}function wm(r){var i=r._init;return i(r._payload)}function Em(r){function i(F,b){if(r){var j=F.deletions;j===null?(F.deletions=[b],F.flags|=16):j.push(b)}}function a(F,b){if(!r)return null;for(;b!==null;)i(F,b),b=b.sibling;return null}function c(F,b){for(F=new Map;b!==null;)b.key!==null?F.set(b.key,b):F.set(b.index,b),b=b.sibling;return F}function d(F,b){return F=Ti(F,b),F.index=0,F.sibling=null,F}function m(F,b,j){return F.index=j,r?(j=F.alternate,j!==null?(j=j.index,j<b?(F.flags|=2,b):j):(F.flags|=2,b)):(F.flags|=1048576,b)}function _(F){return r&&F.alternate===null&&(F.flags|=2),F}function k(F,b,j,X){return b===null||b.tag!==6?(b=Sd(j,F.mode,X),b.return=F,b):(b=d(b,j),b.return=F,b)}function R(F,b,j,X){var ce=j.type;return ce===N?Y(F,b,j.props.children,X,j.key):b!==null&&(b.elementType===ce||typeof ce=="object"&&ce!==null&&ce.$$typeof===Et&&wm(ce)===b.type)?(X=d(b,j.props),X.ref=Ra(F,b,j),X.return=F,X):(X=Mu(j.type,j.key,j.props,null,F.mode,X),X.ref=Ra(F,b,j),X.return=F,X)}function U(F,b,j,X){return b===null||b.tag!==4||b.stateNode.containerInfo!==j.containerInfo||b.stateNode.implementation!==j.implementation?(b=Ad(j,F.mode,X),b.return=F,b):(b=d(b,j.children||[]),b.return=F,b)}function Y(F,b,j,X,ce){return b===null||b.tag!==7?(b=_s(j,F.mode,X,ce),b.return=F,b):(b=d(b,j),b.return=F,b)}function J(F,b,j){if(typeof b=="string"&&b!==""||typeof b=="number")return b=Sd(""+b,F.mode,j),b.return=F,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Te:return j=Mu(b.type,b.key,b.props,null,F.mode,j),j.ref=Ra(F,null,b),j.return=F,j;case me:return b=Ad(b,F.mode,j),b.return=F,b;case Et:var X=b._init;return J(F,X(b._payload),j)}if(xt(b)||re(b))return b=_s(b,F.mode,j,null),b.return=F,b;fu(F,b)}return null}function Q(F,b,j,X){var ce=b!==null?b.key:null;if(typeof j=="string"&&j!==""||typeof j=="number")return ce!==null?null:k(F,b,""+j,X);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Te:return j.key===ce?R(F,b,j,X):null;case me:return j.key===ce?U(F,b,j,X):null;case Et:return ce=j._init,Q(F,b,ce(j._payload),X)}if(xt(j)||re(j))return ce!==null?null:Y(F,b,j,X,null);fu(F,j)}return null}function ie(F,b,j,X,ce){if(typeof X=="string"&&X!==""||typeof X=="number")return F=F.get(j)||null,k(b,F,""+X,ce);if(typeof X=="object"&&X!==null){switch(X.$$typeof){case Te:return F=F.get(X.key===null?j:X.key)||null,R(b,F,X,ce);case me:return F=F.get(X.key===null?j:X.key)||null,U(b,F,X,ce);case Et:var ye=X._init;return ie(F,b,j,ye(X._payload),ce)}if(xt(X)||re(X))return F=F.get(j)||null,Y(b,F,X,ce,null);fu(b,X)}return null}function ae(F,b,j,X){for(var ce=null,ye=null,ve=b,Ie=b=0,Dt=null;ve!==null&&Ie<j.length;Ie++){ve.index>Ie?(Dt=ve,ve=null):Dt=ve.sibling;var ze=Q(F,ve,j[Ie],X);if(ze===null){ve===null&&(ve=Dt);break}r&&ve&&ze.alternate===null&&i(F,ve),b=m(ze,b,Ie),ye===null?ce=ze:ye.sibling=ze,ye=ze,ve=Dt}if(Ie===j.length)return a(F,ve),rt&&hs(F,Ie),ce;if(ve===null){for(;Ie<j.length;Ie++)ve=J(F,j[Ie],X),ve!==null&&(b=m(ve,b,Ie),ye===null?ce=ve:ye.sibling=ve,ye=ve);return rt&&hs(F,Ie),ce}for(ve=c(F,ve);Ie<j.length;Ie++)Dt=ie(ve,F,Ie,j[Ie],X),Dt!==null&&(r&&Dt.alternate!==null&&ve.delete(Dt.key===null?Ie:Dt.key),b=m(Dt,b,Ie),ye===null?ce=Dt:ye.sibling=Dt,ye=Dt);return r&&ve.forEach(function(Ii){return i(F,Ii)}),rt&&hs(F,Ie),ce}function le(F,b,j,X){var ce=re(j);if(typeof ce!="function")throw Error(t(150));if(j=ce.call(j),j==null)throw Error(t(151));for(var ye=ce=null,ve=b,Ie=b=0,Dt=null,ze=j.next();ve!==null&&!ze.done;Ie++,ze=j.next()){ve.index>Ie?(Dt=ve,ve=null):Dt=ve.sibling;var Ii=Q(F,ve,ze.value,X);if(Ii===null){ve===null&&(ve=Dt);break}r&&ve&&Ii.alternate===null&&i(F,ve),b=m(Ii,b,Ie),ye===null?ce=Ii:ye.sibling=Ii,ye=Ii,ve=Dt}if(ze.done)return a(F,ve),rt&&hs(F,Ie),ce;if(ve===null){for(;!ze.done;Ie++,ze=j.next())ze=J(F,ze.value,X),ze!==null&&(b=m(ze,b,Ie),ye===null?ce=ze:ye.sibling=ze,ye=ze);return rt&&hs(F,Ie),ce}for(ve=c(F,ve);!ze.done;Ie++,ze=j.next())ze=ie(ve,F,Ie,ze.value,X),ze!==null&&(r&&ze.alternate!==null&&ve.delete(ze.key===null?Ie:ze.key),b=m(ze,b,Ie),ye===null?ce=ze:ye.sibling=ze,ye=ze);return r&&ve.forEach(function(QE){return i(F,QE)}),rt&&hs(F,Ie),ce}function dt(F,b,j,X){if(typeof j=="object"&&j!==null&&j.type===N&&j.key===null&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case Te:e:{for(var ce=j.key,ye=b;ye!==null;){if(ye.key===ce){if(ce=j.type,ce===N){if(ye.tag===7){a(F,ye.sibling),b=d(ye,j.props.children),b.return=F,F=b;break e}}else if(ye.elementType===ce||typeof ce=="object"&&ce!==null&&ce.$$typeof===Et&&wm(ce)===ye.type){a(F,ye.sibling),b=d(ye,j.props),b.ref=Ra(F,ye,j),b.return=F,F=b;break e}a(F,ye);break}else i(F,ye);ye=ye.sibling}j.type===N?(b=_s(j.props.children,F.mode,X,j.key),b.return=F,F=b):(X=Mu(j.type,j.key,j.props,null,F.mode,X),X.ref=Ra(F,b,j),X.return=F,F=X)}return _(F);case me:e:{for(ye=j.key;b!==null;){if(b.key===ye)if(b.tag===4&&b.stateNode.containerInfo===j.containerInfo&&b.stateNode.implementation===j.implementation){a(F,b.sibling),b=d(b,j.children||[]),b.return=F,F=b;break e}else{a(F,b);break}else i(F,b);b=b.sibling}b=Ad(j,F.mode,X),b.return=F,F=b}return _(F);case Et:return ye=j._init,dt(F,b,ye(j._payload),X)}if(xt(j))return ae(F,b,j,X);if(re(j))return le(F,b,j,X);fu(F,j)}return typeof j=="string"&&j!==""||typeof j=="number"?(j=""+j,b!==null&&b.tag===6?(a(F,b.sibling),b=d(b,j),b.return=F,F=b):(a(F,b),b=Sd(j,F.mode,X),b.return=F,F=b),_(F)):a(F,b)}return dt}var yo=Em(!0),Tm=Em(!1),pu=di(null),mu=null,vo=null,Oh=null;function Vh(){Oh=vo=mu=null}function Lh(r){var i=pu.current;Ze(pu),r._currentValue=i}function Mh(r,i,a){for(;r!==null;){var c=r.alternate;if((r.childLanes&i)!==i?(r.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),r===a)break;r=r.return}}function _o(r,i){mu=r,Oh=vo=null,r=r.dependencies,r!==null&&r.firstContext!==null&&((r.lanes&i)!==0&&(on=!0),r.firstContext=null)}function Cn(r){var i=r._currentValue;if(Oh!==r)if(r={context:r,memoizedValue:i,next:null},vo===null){if(mu===null)throw Error(t(308));vo=r,mu.dependencies={lanes:0,firstContext:r}}else vo=vo.next=r;return i}var ds=null;function Fh(r){ds===null?ds=[r]:ds.push(r)}function Im(r,i,a,c){var d=i.interleaved;return d===null?(a.next=a,Fh(i)):(a.next=d.next,d.next=a),i.interleaved=a,Mr(r,c)}function Mr(r,i){r.lanes|=i;var a=r.alternate;for(a!==null&&(a.lanes|=i),a=r,r=r.return;r!==null;)r.childLanes|=i,a=r.alternate,a!==null&&(a.childLanes|=i),a=r,r=r.return;return a.tag===3?a.stateNode:null}var mi=!1;function jh(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Sm(r,i){r=r.updateQueue,i.updateQueue===r&&(i.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,effects:r.effects})}function Fr(r,i){return{eventTime:r,lane:i,tag:0,payload:null,callback:null,next:null}}function gi(r,i,a){var c=r.updateQueue;if(c===null)return null;if(c=c.shared,(Be&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,Mr(r,a)}return d=c.interleaved,d===null?(i.next=i,Fh(c)):(i.next=d.next,d.next=i),c.interleaved=i,Mr(r,a)}function gu(r,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=r.pendingLanes,a|=c,i.lanes=a,si(r,a)}}function Am(r,i){var a=r.updateQueue,c=r.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var _={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=_:m=m.next=_,a=a.next}while(a!==null);m===null?d=m=i:m=m.next=i}else d=m=i;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},r.updateQueue=a;return}r=a.lastBaseUpdate,r===null?a.firstBaseUpdate=i:r.next=i,a.lastBaseUpdate=i}function yu(r,i,a,c){var d=r.updateQueue;mi=!1;var m=d.firstBaseUpdate,_=d.lastBaseUpdate,k=d.shared.pending;if(k!==null){d.shared.pending=null;var R=k,U=R.next;R.next=null,_===null?m=U:_.next=U,_=R;var Y=r.alternate;Y!==null&&(Y=Y.updateQueue,k=Y.lastBaseUpdate,k!==_&&(k===null?Y.firstBaseUpdate=U:k.next=U,Y.lastBaseUpdate=R))}if(m!==null){var J=d.baseState;_=0,Y=U=R=null,k=m;do{var Q=k.lane,ie=k.eventTime;if((c&Q)===Q){Y!==null&&(Y=Y.next={eventTime:ie,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var ae=r,le=k;switch(Q=i,ie=a,le.tag){case 1:if(ae=le.payload,typeof ae=="function"){J=ae.call(ie,J,Q);break e}J=ae;break e;case 3:ae.flags=ae.flags&-65537|128;case 0:if(ae=le.payload,Q=typeof ae=="function"?ae.call(ie,J,Q):ae,Q==null)break e;J=te({},J,Q);break e;case 2:mi=!0}}k.callback!==null&&k.lane!==0&&(r.flags|=64,Q=d.effects,Q===null?d.effects=[k]:Q.push(k))}else ie={eventTime:ie,lane:Q,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Y===null?(U=Y=ie,R=J):Y=Y.next=ie,_|=Q;if(k=k.next,k===null){if(k=d.shared.pending,k===null)break;Q=k,k=Q.next,Q.next=null,d.lastBaseUpdate=Q,d.shared.pending=null}}while(!0);if(Y===null&&(R=J),d.baseState=R,d.firstBaseUpdate=U,d.lastBaseUpdate=Y,i=d.shared.interleaved,i!==null){d=i;do _|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);ms|=_,r.lanes=_,r.memoizedState=J}}function km(r,i,a){if(r=i.effects,i.effects=null,r!==null)for(i=0;i<r.length;i++){var c=r[i],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Na={},dr=di(Na),Da=di(Na),ba=di(Na);function fs(r){if(r===Na)throw Error(t(174));return r}function Uh(r,i){switch(Ye(ba,i),Ye(Da,r),Ye(dr,Na),r=i.nodeType,r){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:It(null,"");break;default:r=r===8?i.parentNode:i,i=r.namespaceURI||null,r=r.tagName,i=It(i,r)}Ze(dr),Ye(dr,i)}function wo(){Ze(dr),Ze(Da),Ze(ba)}function Pm(r){fs(ba.current);var i=fs(dr.current),a=It(i,r.type);i!==a&&(Ye(Da,r),Ye(dr,a))}function Bh(r){Da.current===r&&(Ze(dr),Ze(Da))}var st=di(0);function vu(r){for(var i=r;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var zh=[];function $h(){for(var r=0;r<zh.length;r++)zh[r]._workInProgressVersionPrimary=null;zh.length=0}var _u=he.ReactCurrentDispatcher,qh=he.ReactCurrentBatchConfig,ps=0,ot=null,At=null,Rt=null,wu=!1,xa=!1,Oa=0,yE=0;function zt(){throw Error(t(321))}function Hh(r,i){if(i===null)return!1;for(var a=0;a<i.length&&a<r.length;a++)if(!Gn(r[a],i[a]))return!1;return!0}function Wh(r,i,a,c,d,m){if(ps=m,ot=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,_u.current=r===null||r.memoizedState===null?EE:TE,r=a(c,d),xa){m=0;do{if(xa=!1,Oa=0,25<=m)throw Error(t(301));m+=1,Rt=At=null,i.updateQueue=null,_u.current=IE,r=a(c,d)}while(xa)}if(_u.current=Iu,i=At!==null&&At.next!==null,ps=0,Rt=At=ot=null,wu=!1,i)throw Error(t(300));return r}function Gh(){var r=Oa!==0;return Oa=0,r}function fr(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rt===null?ot.memoizedState=Rt=r:Rt=Rt.next=r,Rt}function Rn(){if(At===null){var r=ot.alternate;r=r!==null?r.memoizedState:null}else r=At.next;var i=Rt===null?ot.memoizedState:Rt.next;if(i!==null)Rt=i,At=r;else{if(r===null)throw Error(t(310));At=r,r={memoizedState:At.memoizedState,baseState:At.baseState,baseQueue:At.baseQueue,queue:At.queue,next:null},Rt===null?ot.memoizedState=Rt=r:Rt=Rt.next=r}return Rt}function Va(r,i){return typeof i=="function"?i(r):i}function Kh(r){var i=Rn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=r;var c=At,d=c.baseQueue,m=a.pending;if(m!==null){if(d!==null){var _=d.next;d.next=m.next,m.next=_}c.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,c=c.baseState;var k=_=null,R=null,U=m;do{var Y=U.lane;if((ps&Y)===Y)R!==null&&(R=R.next={lane:0,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null}),c=U.hasEagerState?U.eagerState:r(c,U.action);else{var J={lane:Y,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null};R===null?(k=R=J,_=c):R=R.next=J,ot.lanes|=Y,ms|=Y}U=U.next}while(U!==null&&U!==m);R===null?_=c:R.next=k,Gn(c,i.memoizedState)||(on=!0),i.memoizedState=c,i.baseState=_,i.baseQueue=R,a.lastRenderedState=c}if(r=a.interleaved,r!==null){d=r;do m=d.lane,ot.lanes|=m,ms|=m,d=d.next;while(d!==r)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Qh(r){var i=Rn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=r;var c=a.dispatch,d=a.pending,m=i.memoizedState;if(d!==null){a.pending=null;var _=d=d.next;do m=r(m,_.action),_=_.next;while(_!==d);Gn(m,i.memoizedState)||(on=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,c]}function Cm(){}function Rm(r,i){var a=ot,c=Rn(),d=i(),m=!Gn(c.memoizedState,d);if(m&&(c.memoizedState=d,on=!0),c=c.queue,Yh(bm.bind(null,a,c,r),[r]),c.getSnapshot!==i||m||Rt!==null&&Rt.memoizedState.tag&1){if(a.flags|=2048,La(9,Dm.bind(null,a,c,d,i),void 0,null),Nt===null)throw Error(t(349));(ps&30)!==0||Nm(a,i,d)}return d}function Nm(r,i,a){r.flags|=16384,r={getSnapshot:i,value:a},i=ot.updateQueue,i===null?(i={lastEffect:null,stores:null},ot.updateQueue=i,i.stores=[r]):(a=i.stores,a===null?i.stores=[r]:a.push(r))}function Dm(r,i,a,c){i.value=a,i.getSnapshot=c,xm(i)&&Om(r)}function bm(r,i,a){return a(function(){xm(i)&&Om(r)})}function xm(r){var i=r.getSnapshot;r=r.value;try{var a=i();return!Gn(r,a)}catch{return!0}}function Om(r){var i=Mr(r,1);i!==null&&Xn(i,r,1,-1)}function Vm(r){var i=fr();return typeof r=="function"&&(r=r()),i.memoizedState=i.baseState=r,r={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Va,lastRenderedState:r},i.queue=r,r=r.dispatch=wE.bind(null,ot,r),[i.memoizedState,r]}function La(r,i,a,c){return r={tag:r,create:i,destroy:a,deps:c,next:null},i=ot.updateQueue,i===null?(i={lastEffect:null,stores:null},ot.updateQueue=i,i.lastEffect=r.next=r):(a=i.lastEffect,a===null?i.lastEffect=r.next=r:(c=a.next,a.next=r,r.next=c,i.lastEffect=r)),r}function Lm(){return Rn().memoizedState}function Eu(r,i,a,c){var d=fr();ot.flags|=r,d.memoizedState=La(1|i,a,void 0,c===void 0?null:c)}function Tu(r,i,a,c){var d=Rn();c=c===void 0?null:c;var m=void 0;if(At!==null){var _=At.memoizedState;if(m=_.destroy,c!==null&&Hh(c,_.deps)){d.memoizedState=La(i,a,m,c);return}}ot.flags|=r,d.memoizedState=La(1|i,a,m,c)}function Mm(r,i){return Eu(8390656,8,r,i)}function Yh(r,i){return Tu(2048,8,r,i)}function Fm(r,i){return Tu(4,2,r,i)}function jm(r,i){return Tu(4,4,r,i)}function Um(r,i){if(typeof i=="function")return r=r(),i(r),function(){i(null)};if(i!=null)return r=r(),i.current=r,function(){i.current=null}}function Bm(r,i,a){return a=a!=null?a.concat([r]):null,Tu(4,4,Um.bind(null,i,r),a)}function Jh(){}function zm(r,i){var a=Rn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Hh(i,c[1])?c[0]:(a.memoizedState=[r,i],r)}function $m(r,i){var a=Rn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Hh(i,c[1])?c[0]:(r=r(),a.memoizedState=[r,i],r)}function qm(r,i,a){return(ps&21)===0?(r.baseState&&(r.baseState=!1,on=!0),r.memoizedState=a):(Gn(a,i)||(a=rs(),ot.lanes|=a,ms|=a,r.baseState=!0),i)}function vE(r,i){var a=Ve;Ve=a!==0&&4>a?a:4,r(!0);var c=qh.transition;qh.transition={};try{r(!1),i()}finally{Ve=a,qh.transition=c}}function Hm(){return Rn().memoizedState}function _E(r,i,a){var c=wi(r);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Wm(r))Gm(i,a);else if(a=Im(r,i,a,c),a!==null){var d=Zt();Xn(a,r,c,d),Km(a,i,c)}}function wE(r,i,a){var c=wi(r),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Wm(r))Gm(i,d);else{var m=r.alternate;if(r.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var _=i.lastRenderedState,k=m(_,a);if(d.hasEagerState=!0,d.eagerState=k,Gn(k,_)){var R=i.interleaved;R===null?(d.next=d,Fh(i)):(d.next=R.next,R.next=d),i.interleaved=d;return}}catch{}finally{}a=Im(r,i,d,c),a!==null&&(d=Zt(),Xn(a,r,c,d),Km(a,i,c))}}function Wm(r){var i=r.alternate;return r===ot||i!==null&&i===ot}function Gm(r,i){xa=wu=!0;var a=r.pending;a===null?i.next=i:(i.next=a.next,a.next=i),r.pending=i}function Km(r,i,a){if((a&4194240)!==0){var c=i.lanes;c&=r.pendingLanes,a|=c,i.lanes=a,si(r,a)}}var Iu={readContext:Cn,useCallback:zt,useContext:zt,useEffect:zt,useImperativeHandle:zt,useInsertionEffect:zt,useLayoutEffect:zt,useMemo:zt,useReducer:zt,useRef:zt,useState:zt,useDebugValue:zt,useDeferredValue:zt,useTransition:zt,useMutableSource:zt,useSyncExternalStore:zt,useId:zt,unstable_isNewReconciler:!1},EE={readContext:Cn,useCallback:function(r,i){return fr().memoizedState=[r,i===void 0?null:i],r},useContext:Cn,useEffect:Mm,useImperativeHandle:function(r,i,a){return a=a!=null?a.concat([r]):null,Eu(4194308,4,Um.bind(null,i,r),a)},useLayoutEffect:function(r,i){return Eu(4194308,4,r,i)},useInsertionEffect:function(r,i){return Eu(4,2,r,i)},useMemo:function(r,i){var a=fr();return i=i===void 0?null:i,r=r(),a.memoizedState=[r,i],r},useReducer:function(r,i,a){var c=fr();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,r={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:i},c.queue=r,r=r.dispatch=_E.bind(null,ot,r),[c.memoizedState,r]},useRef:function(r){var i=fr();return r={current:r},i.memoizedState=r},useState:Vm,useDebugValue:Jh,useDeferredValue:function(r){return fr().memoizedState=r},useTransition:function(){var r=Vm(!1),i=r[0];return r=vE.bind(null,r[1]),fr().memoizedState=r,[i,r]},useMutableSource:function(){},useSyncExternalStore:function(r,i,a){var c=ot,d=fr();if(rt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),Nt===null)throw Error(t(349));(ps&30)!==0||Nm(c,i,a)}d.memoizedState=a;var m={value:a,getSnapshot:i};return d.queue=m,Mm(bm.bind(null,c,m,r),[r]),c.flags|=2048,La(9,Dm.bind(null,c,m,a,i),void 0,null),a},useId:function(){var r=fr(),i=Nt.identifierPrefix;if(rt){var a=Lr,c=Vr;a=(c&~(1<<32-Yt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Oa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=yE++,i=":"+i+"r"+a.toString(32)+":";return r.memoizedState=i},unstable_isNewReconciler:!1},TE={readContext:Cn,useCallback:zm,useContext:Cn,useEffect:Yh,useImperativeHandle:Bm,useInsertionEffect:Fm,useLayoutEffect:jm,useMemo:$m,useReducer:Kh,useRef:Lm,useState:function(){return Kh(Va)},useDebugValue:Jh,useDeferredValue:function(r){var i=Rn();return qm(i,At.memoizedState,r)},useTransition:function(){var r=Kh(Va)[0],i=Rn().memoizedState;return[r,i]},useMutableSource:Cm,useSyncExternalStore:Rm,useId:Hm,unstable_isNewReconciler:!1},IE={readContext:Cn,useCallback:zm,useContext:Cn,useEffect:Yh,useImperativeHandle:Bm,useInsertionEffect:Fm,useLayoutEffect:jm,useMemo:$m,useReducer:Qh,useRef:Lm,useState:function(){return Qh(Va)},useDebugValue:Jh,useDeferredValue:function(r){var i=Rn();return At===null?i.memoizedState=r:qm(i,At.memoizedState,r)},useTransition:function(){var r=Qh(Va)[0],i=Rn().memoizedState;return[r,i]},useMutableSource:Cm,useSyncExternalStore:Rm,useId:Hm,unstable_isNewReconciler:!1};function Qn(r,i){if(r&&r.defaultProps){i=te({},i),r=r.defaultProps;for(var a in r)i[a]===void 0&&(i[a]=r[a]);return i}return i}function Xh(r,i,a,c){i=r.memoizedState,a=a(c,i),a=a==null?i:te({},i,a),r.memoizedState=a,r.lanes===0&&(r.updateQueue.baseState=a)}var Su={isMounted:function(r){return(r=r._reactInternals)?Un(r)===r:!1},enqueueSetState:function(r,i,a){r=r._reactInternals;var c=Zt(),d=wi(r),m=Fr(c,d);m.payload=i,a!=null&&(m.callback=a),i=gi(r,m,d),i!==null&&(Xn(i,r,d,c),gu(i,r,d))},enqueueReplaceState:function(r,i,a){r=r._reactInternals;var c=Zt(),d=wi(r),m=Fr(c,d);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=gi(r,m,d),i!==null&&(Xn(i,r,d,c),gu(i,r,d))},enqueueForceUpdate:function(r,i){r=r._reactInternals;var a=Zt(),c=wi(r),d=Fr(a,c);d.tag=2,i!=null&&(d.callback=i),i=gi(r,d,c),i!==null&&(Xn(i,r,c,a),gu(i,r,c))}};function Qm(r,i,a,c,d,m,_){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(c,m,_):i.prototype&&i.prototype.isPureReactComponent?!Ta(a,c)||!Ta(d,m):!0}function Ym(r,i,a){var c=!1,d=fi,m=i.contextType;return typeof m=="object"&&m!==null?m=Cn(m):(d=sn(i)?us:Bt.current,c=i.contextTypes,m=(c=c!=null)?fo(r,d):fi),i=new i(a,m),r.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Su,r.stateNode=i,i._reactInternals=r,c&&(r=r.stateNode,r.__reactInternalMemoizedUnmaskedChildContext=d,r.__reactInternalMemoizedMaskedChildContext=m),i}function Jm(r,i,a,c){r=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==r&&Su.enqueueReplaceState(i,i.state,null)}function Zh(r,i,a,c){var d=r.stateNode;d.props=a,d.state=r.memoizedState,d.refs={},jh(r);var m=i.contextType;typeof m=="object"&&m!==null?d.context=Cn(m):(m=sn(i)?us:Bt.current,d.context=fo(r,m)),d.state=r.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Xh(r,i,m,a),d.state=r.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Su.enqueueReplaceState(d,d.state,null),yu(r,a,d,c),d.state=r.memoizedState),typeof d.componentDidMount=="function"&&(r.flags|=4194308)}function Eo(r,i){try{var a="",c=i;do a+=Pe(c),c=c.return;while(c);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:r,source:i,stack:d,digest:null}}function ed(r,i,a){return{value:r,source:null,stack:a??null,digest:i??null}}function td(r,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var SE=typeof WeakMap=="function"?WeakMap:Map;function Xm(r,i,a){a=Fr(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Du||(Du=!0,gd=c),td(r,i)},a}function Zm(r,i,a){a=Fr(-1,a),a.tag=3;var c=r.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;a.payload=function(){return c(d)},a.callback=function(){td(r,i)}}var m=r.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){td(r,i),typeof c!="function"&&(vi===null?vi=new Set([this]):vi.add(this));var _=i.stack;this.componentDidCatch(i.value,{componentStack:_!==null?_:""})}),a}function eg(r,i,a){var c=r.pingCache;if(c===null){c=r.pingCache=new SE;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(a)||(d.add(a),r=FE.bind(null,r,i,a),i.then(r,r))}function tg(r){do{var i;if((i=r.tag===13)&&(i=r.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return r;r=r.return}while(r!==null);return null}function ng(r,i,a,c,d){return(r.mode&1)===0?(r===i?r.flags|=65536:(r.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Fr(-1,1),i.tag=2,gi(a,i,1))),a.lanes|=1),r):(r.flags|=65536,r.lanes=d,r)}var AE=he.ReactCurrentOwner,on=!1;function Xt(r,i,a,c){i.child=r===null?Tm(i,null,a,c):yo(i,r.child,a,c)}function rg(r,i,a,c,d){a=a.render;var m=i.ref;return _o(i,d),c=Wh(r,i,a,c,m,d),a=Gh(),r!==null&&!on?(i.updateQueue=r.updateQueue,i.flags&=-2053,r.lanes&=~d,jr(r,i,d)):(rt&&a&&Rh(i),i.flags|=1,Xt(r,i,c,d),i.child)}function ig(r,i,a,c,d){if(r===null){var m=a.type;return typeof m=="function"&&!Id(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,sg(r,i,m,c,d)):(r=Mu(a.type,null,c,i,i.mode,d),r.ref=i.ref,r.return=i,i.child=r)}if(m=r.child,(r.lanes&d)===0){var _=m.memoizedProps;if(a=a.compare,a=a!==null?a:Ta,a(_,c)&&r.ref===i.ref)return jr(r,i,d)}return i.flags|=1,r=Ti(m,c),r.ref=i.ref,r.return=i,i.child=r}function sg(r,i,a,c,d){if(r!==null){var m=r.memoizedProps;if(Ta(m,c)&&r.ref===i.ref)if(on=!1,i.pendingProps=c=m,(r.lanes&d)!==0)(r.flags&131072)!==0&&(on=!0);else return i.lanes=r.lanes,jr(r,i,d)}return nd(r,i,a,c,d)}function og(r,i,a){var c=i.pendingProps,d=c.children,m=r!==null?r.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ye(Io,_n),_n|=a;else{if((a&1073741824)===0)return r=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:r,cachePool:null,transitions:null},i.updateQueue=null,Ye(Io,_n),_n|=r,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:a,Ye(Io,_n),_n|=c}else m!==null?(c=m.baseLanes|a,i.memoizedState=null):c=a,Ye(Io,_n),_n|=c;return Xt(r,i,d,a),i.child}function ag(r,i){var a=i.ref;(r===null&&a!==null||r!==null&&r.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function nd(r,i,a,c,d){var m=sn(a)?us:Bt.current;return m=fo(i,m),_o(i,d),a=Wh(r,i,a,c,m,d),c=Gh(),r!==null&&!on?(i.updateQueue=r.updateQueue,i.flags&=-2053,r.lanes&=~d,jr(r,i,d)):(rt&&c&&Rh(i),i.flags|=1,Xt(r,i,a,d),i.child)}function lg(r,i,a,c,d){if(sn(a)){var m=!0;lu(i)}else m=!1;if(_o(i,d),i.stateNode===null)ku(r,i),Ym(i,a,c),Zh(i,a,c,d),c=!0;else if(r===null){var _=i.stateNode,k=i.memoizedProps;_.props=k;var R=_.context,U=a.contextType;typeof U=="object"&&U!==null?U=Cn(U):(U=sn(a)?us:Bt.current,U=fo(i,U));var Y=a.getDerivedStateFromProps,J=typeof Y=="function"||typeof _.getSnapshotBeforeUpdate=="function";J||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(k!==c||R!==U)&&Jm(i,_,c,U),mi=!1;var Q=i.memoizedState;_.state=Q,yu(i,c,_,d),R=i.memoizedState,k!==c||Q!==R||rn.current||mi?(typeof Y=="function"&&(Xh(i,a,Y,c),R=i.memoizedState),(k=mi||Qm(i,a,k,c,Q,R,U))?(J||typeof _.UNSAFE_componentWillMount!="function"&&typeof _.componentWillMount!="function"||(typeof _.componentWillMount=="function"&&_.componentWillMount(),typeof _.UNSAFE_componentWillMount=="function"&&_.UNSAFE_componentWillMount()),typeof _.componentDidMount=="function"&&(i.flags|=4194308)):(typeof _.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=R),_.props=c,_.state=R,_.context=U,c=k):(typeof _.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{_=i.stateNode,Sm(r,i),k=i.memoizedProps,U=i.type===i.elementType?k:Qn(i.type,k),_.props=U,J=i.pendingProps,Q=_.context,R=a.contextType,typeof R=="object"&&R!==null?R=Cn(R):(R=sn(a)?us:Bt.current,R=fo(i,R));var ie=a.getDerivedStateFromProps;(Y=typeof ie=="function"||typeof _.getSnapshotBeforeUpdate=="function")||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(k!==J||Q!==R)&&Jm(i,_,c,R),mi=!1,Q=i.memoizedState,_.state=Q,yu(i,c,_,d);var ae=i.memoizedState;k!==J||Q!==ae||rn.current||mi?(typeof ie=="function"&&(Xh(i,a,ie,c),ae=i.memoizedState),(U=mi||Qm(i,a,U,c,Q,ae,R)||!1)?(Y||typeof _.UNSAFE_componentWillUpdate!="function"&&typeof _.componentWillUpdate!="function"||(typeof _.componentWillUpdate=="function"&&_.componentWillUpdate(c,ae,R),typeof _.UNSAFE_componentWillUpdate=="function"&&_.UNSAFE_componentWillUpdate(c,ae,R)),typeof _.componentDidUpdate=="function"&&(i.flags|=4),typeof _.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof _.componentDidUpdate!="function"||k===r.memoizedProps&&Q===r.memoizedState||(i.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||k===r.memoizedProps&&Q===r.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=ae),_.props=c,_.state=ae,_.context=R,c=U):(typeof _.componentDidUpdate!="function"||k===r.memoizedProps&&Q===r.memoizedState||(i.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||k===r.memoizedProps&&Q===r.memoizedState||(i.flags|=1024),c=!1)}return rd(r,i,a,c,m,d)}function rd(r,i,a,c,d,m){ag(r,i);var _=(i.flags&128)!==0;if(!c&&!_)return d&&fm(i,a,!1),jr(r,i,m);c=i.stateNode,AE.current=i;var k=_&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,r!==null&&_?(i.child=yo(i,r.child,null,m),i.child=yo(i,null,k,m)):Xt(r,i,k,m),i.memoizedState=c.state,d&&fm(i,a,!0),i.child}function ug(r){var i=r.stateNode;i.pendingContext?hm(r,i.pendingContext,i.pendingContext!==i.context):i.context&&hm(r,i.context,!1),Uh(r,i.containerInfo)}function cg(r,i,a,c,d){return go(),xh(d),i.flags|=256,Xt(r,i,a,c),i.child}var id={dehydrated:null,treeContext:null,retryLane:0};function sd(r){return{baseLanes:r,cachePool:null,transitions:null}}function hg(r,i,a){var c=i.pendingProps,d=st.current,m=!1,_=(i.flags&128)!==0,k;if((k=_)||(k=r!==null&&r.memoizedState===null?!1:(d&2)!==0),k?(m=!0,i.flags&=-129):(r===null||r.memoizedState!==null)&&(d|=1),Ye(st,d&1),r===null)return bh(i),r=i.memoizedState,r!==null&&(r=r.dehydrated,r!==null)?((i.mode&1)===0?i.lanes=1:r.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(_=c.children,r=c.fallback,m?(c=i.mode,m=i.child,_={mode:"hidden",children:_},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=_):m=Fu(_,c,0,null),r=_s(r,c,a,null),m.return=i,r.return=i,m.sibling=r,i.child=m,i.child.memoizedState=sd(a),i.memoizedState=id,r):od(i,_));if(d=r.memoizedState,d!==null&&(k=d.dehydrated,k!==null))return kE(r,i,_,c,k,d,a);if(m){m=c.fallback,_=i.mode,d=r.child,k=d.sibling;var R={mode:"hidden",children:c.children};return(_&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=R,i.deletions=null):(c=Ti(d,R),c.subtreeFlags=d.subtreeFlags&14680064),k!==null?m=Ti(k,m):(m=_s(m,_,a,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,_=r.child.memoizedState,_=_===null?sd(a):{baseLanes:_.baseLanes|a,cachePool:null,transitions:_.transitions},m.memoizedState=_,m.childLanes=r.childLanes&~a,i.memoizedState=id,c}return m=r.child,r=m.sibling,c=Ti(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,r!==null&&(a=i.deletions,a===null?(i.deletions=[r],i.flags|=16):a.push(r)),i.child=c,i.memoizedState=null,c}function od(r,i){return i=Fu({mode:"visible",children:i},r.mode,0,null),i.return=r,r.child=i}function Au(r,i,a,c){return c!==null&&xh(c),yo(i,r.child,null,a),r=od(i,i.pendingProps.children),r.flags|=2,i.memoizedState=null,r}function kE(r,i,a,c,d,m,_){if(a)return i.flags&256?(i.flags&=-257,c=ed(Error(t(422))),Au(r,i,_,c)):i.memoizedState!==null?(i.child=r.child,i.flags|=128,null):(m=c.fallback,d=i.mode,c=Fu({mode:"visible",children:c.children},d,0,null),m=_s(m,d,_,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&yo(i,r.child,null,_),i.child.memoizedState=sd(_),i.memoizedState=id,m);if((i.mode&1)===0)return Au(r,i,_,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var k=c.dgst;return c=k,m=Error(t(419)),c=ed(m,c,void 0),Au(r,i,_,c)}if(k=(_&r.childLanes)!==0,on||k){if(c=Nt,c!==null){switch(_&-_){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|_))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,Mr(r,d),Xn(c,r,d,-1))}return Td(),c=ed(Error(t(421))),Au(r,i,_,c)}return d.data==="$?"?(i.flags|=128,i.child=r.child,i=jE.bind(null,r),d._reactRetry=i,null):(r=m.treeContext,vn=hi(d.nextSibling),yn=i,rt=!0,Kn=null,r!==null&&(kn[Pn++]=Vr,kn[Pn++]=Lr,kn[Pn++]=cs,Vr=r.id,Lr=r.overflow,cs=i),i=od(i,c.children),i.flags|=4096,i)}function dg(r,i,a){r.lanes|=i;var c=r.alternate;c!==null&&(c.lanes|=i),Mh(r.return,i,a)}function ad(r,i,a,c,d){var m=r.memoizedState;m===null?r.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=a,m.tailMode=d)}function fg(r,i,a){var c=i.pendingProps,d=c.revealOrder,m=c.tail;if(Xt(r,i,c.children,a),c=st.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=i.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&dg(r,a,i);else if(r.tag===19)dg(r,a,i);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break e;for(;r.sibling===null;){if(r.return===null||r.return===i)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}c&=1}if(Ye(st,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)r=a.alternate,r!==null&&vu(r)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),ad(i,!1,d,a,m);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(r=d.alternate,r!==null&&vu(r)===null){i.child=d;break}r=d.sibling,d.sibling=a,a=d,d=r}ad(i,!0,a,null,m);break;case"together":ad(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ku(r,i){(i.mode&1)===0&&r!==null&&(r.alternate=null,i.alternate=null,i.flags|=2)}function jr(r,i,a){if(r!==null&&(i.dependencies=r.dependencies),ms|=i.lanes,(a&i.childLanes)===0)return null;if(r!==null&&i.child!==r.child)throw Error(t(153));if(i.child!==null){for(r=i.child,a=Ti(r,r.pendingProps),i.child=a,a.return=i;r.sibling!==null;)r=r.sibling,a=a.sibling=Ti(r,r.pendingProps),a.return=i;a.sibling=null}return i.child}function PE(r,i,a){switch(i.tag){case 3:ug(i),go();break;case 5:Pm(i);break;case 1:sn(i.type)&&lu(i);break;case 4:Uh(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Ye(pu,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ye(st,st.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?hg(r,i,a):(Ye(st,st.current&1),r=jr(r,i,a),r!==null?r.sibling:null);Ye(st,st.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(r.flags&128)!==0){if(c)return fg(r,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Ye(st,st.current),c)break;return null;case 22:case 23:return i.lanes=0,og(r,i,a)}return jr(r,i,a)}var pg,ld,mg,gg;pg=function(r,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)r.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},ld=function(){},mg=function(r,i,a,c){var d=r.memoizedProps;if(d!==c){r=i.stateNode,fs(dr.current);var m=null;switch(a){case"input":d=rr(r,d),c=rr(r,c),m=[];break;case"select":d=te({},d,{value:void 0}),c=te({},c,{value:void 0}),m=[];break;case"textarea":d=Jo(r,d),c=Jo(r,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(r.onclick=su)}ra(a,c);var _;a=null;for(U in d)if(!c.hasOwnProperty(U)&&d.hasOwnProperty(U)&&d[U]!=null)if(U==="style"){var k=d[U];for(_ in k)k.hasOwnProperty(_)&&(a||(a={}),a[_]="")}else U!=="dangerouslySetInnerHTML"&&U!=="children"&&U!=="suppressContentEditableWarning"&&U!=="suppressHydrationWarning"&&U!=="autoFocus"&&(o.hasOwnProperty(U)?m||(m=[]):(m=m||[]).push(U,null));for(U in c){var R=c[U];if(k=d!=null?d[U]:void 0,c.hasOwnProperty(U)&&R!==k&&(R!=null||k!=null))if(U==="style")if(k){for(_ in k)!k.hasOwnProperty(_)||R&&R.hasOwnProperty(_)||(a||(a={}),a[_]="");for(_ in R)R.hasOwnProperty(_)&&k[_]!==R[_]&&(a||(a={}),a[_]=R[_])}else a||(m||(m=[]),m.push(U,a)),a=R;else U==="dangerouslySetInnerHTML"?(R=R?R.__html:void 0,k=k?k.__html:void 0,R!=null&&k!==R&&(m=m||[]).push(U,R)):U==="children"?typeof R!="string"&&typeof R!="number"||(m=m||[]).push(U,""+R):U!=="suppressContentEditableWarning"&&U!=="suppressHydrationWarning"&&(o.hasOwnProperty(U)?(R!=null&&U==="onScroll"&&Xe("scroll",r),m||k===R||(m=[])):(m=m||[]).push(U,R))}a&&(m=m||[]).push("style",a);var U=m;(i.updateQueue=U)&&(i.flags|=4)}},gg=function(r,i,a,c){a!==c&&(i.flags|=4)};function Ma(r,i){if(!rt)switch(r.tailMode){case"hidden":i=r.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?r.tail=null:a.sibling=null;break;case"collapsed":a=r.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||r.tail===null?r.tail=null:r.tail.sibling=null:c.sibling=null}}function $t(r){var i=r.alternate!==null&&r.alternate.child===r.child,a=0,c=0;if(i)for(var d=r.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=r,d=d.sibling;else for(d=r.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=r,d=d.sibling;return r.subtreeFlags|=c,r.childLanes=a,i}function CE(r,i,a){var c=i.pendingProps;switch(Nh(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $t(i),null;case 1:return sn(i.type)&&au(),$t(i),null;case 3:return c=i.stateNode,wo(),Ze(rn),Ze(Bt),$h(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(r===null||r.child===null)&&(du(i)?i.flags|=4:r===null||r.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Kn!==null&&(_d(Kn),Kn=null))),ld(r,i),$t(i),null;case 5:Bh(i);var d=fs(ba.current);if(a=i.type,r!==null&&i.stateNode!=null)mg(r,i,a,c,d),r.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return $t(i),null}if(r=fs(dr.current),du(i)){c=i.stateNode,a=i.type;var m=i.memoizedProps;switch(c[hr]=i,c[Pa]=m,r=(i.mode&1)!==0,a){case"dialog":Xe("cancel",c),Xe("close",c);break;case"iframe":case"object":case"embed":Xe("load",c);break;case"video":case"audio":for(d=0;d<Sa.length;d++)Xe(Sa[d],c);break;case"source":Xe("error",c);break;case"img":case"image":case"link":Xe("error",c),Xe("load",c);break;case"details":Xe("toggle",c);break;case"input":Zr(c,m),Xe("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Xe("invalid",c);break;case"textarea":Ls(c,m),Xe("invalid",c)}ra(a,m),d=null;for(var _ in m)if(m.hasOwnProperty(_)){var k=m[_];_==="children"?typeof k=="string"?c.textContent!==k&&(m.suppressHydrationWarning!==!0&&iu(c.textContent,k,r),d=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(m.suppressHydrationWarning!==!0&&iu(c.textContent,k,r),d=["children",""+k]):o.hasOwnProperty(_)&&k!=null&&_==="onScroll"&&Xe("scroll",c)}switch(a){case"input":Ln(c),Me(c,m,!0);break;case"textarea":Ln(c),Xo(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=su)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{_=d.nodeType===9?d:d.ownerDocument,r==="http://www.w3.org/1999/xhtml"&&(r=Tt(a)),r==="http://www.w3.org/1999/xhtml"?a==="script"?(r=_.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild)):typeof c.is=="string"?r=_.createElement(a,{is:c.is}):(r=_.createElement(a),a==="select"&&(_=r,c.multiple?_.multiple=!0:c.size&&(_.size=c.size))):r=_.createElementNS(r,a),r[hr]=i,r[Pa]=c,pg(r,i,!1,!1),i.stateNode=r;e:{switch(_=ia(a,c),a){case"dialog":Xe("cancel",r),Xe("close",r),d=c;break;case"iframe":case"object":case"embed":Xe("load",r),d=c;break;case"video":case"audio":for(d=0;d<Sa.length;d++)Xe(Sa[d],r);d=c;break;case"source":Xe("error",r),d=c;break;case"img":case"image":case"link":Xe("error",r),Xe("load",r),d=c;break;case"details":Xe("toggle",r),d=c;break;case"input":Zr(r,c),d=rr(r,c),Xe("invalid",r);break;case"option":d=c;break;case"select":r._wrapperState={wasMultiple:!!c.multiple},d=te({},c,{value:void 0}),Xe("invalid",r);break;case"textarea":Ls(r,c),d=Jo(r,c),Xe("invalid",r);break;default:d=c}ra(a,d),k=d;for(m in k)if(k.hasOwnProperty(m)){var R=k[m];m==="style"?ta(r,R):m==="dangerouslySetInnerHTML"?(R=R?R.__html:void 0,R!=null&&Zo(r,R)):m==="children"?typeof R=="string"?(a!=="textarea"||R!=="")&&ei(r,R):typeof R=="number"&&ei(r,""+R):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?R!=null&&m==="onScroll"&&Xe("scroll",r):R!=null&&ge(r,m,R,_))}switch(a){case"input":Ln(r),Me(r,c,!1);break;case"textarea":Ln(r),Xo(r);break;case"option":c.value!=null&&r.setAttribute("value",""+Le(c.value));break;case"select":r.multiple=!!c.multiple,m=c.value,m!=null?Mn(r,!!c.multiple,m,!1):c.defaultValue!=null&&Mn(r,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(r.onclick=su)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return $t(i),null;case 6:if(r&&i.stateNode!=null)gg(r,i,r.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=fs(ba.current),fs(dr.current),du(i)){if(c=i.stateNode,a=i.memoizedProps,c[hr]=i,(m=c.nodeValue!==a)&&(r=yn,r!==null))switch(r.tag){case 3:iu(c.nodeValue,a,(r.mode&1)!==0);break;case 5:r.memoizedProps.suppressHydrationWarning!==!0&&iu(c.nodeValue,a,(r.mode&1)!==0)}m&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[hr]=i,i.stateNode=c}return $t(i),null;case 13:if(Ze(st),c=i.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(rt&&vn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)_m(),go(),i.flags|=98560,m=!1;else if(m=du(i),c!==null&&c.dehydrated!==null){if(r===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[hr]=i}else go(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;$t(i),m=!1}else Kn!==null&&(_d(Kn),Kn=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(r!==null&&r.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(r===null||(st.current&1)!==0?kt===0&&(kt=3):Td())),i.updateQueue!==null&&(i.flags|=4),$t(i),null);case 4:return wo(),ld(r,i),r===null&&Aa(i.stateNode.containerInfo),$t(i),null;case 10:return Lh(i.type._context),$t(i),null;case 17:return sn(i.type)&&au(),$t(i),null;case 19:if(Ze(st),m=i.memoizedState,m===null)return $t(i),null;if(c=(i.flags&128)!==0,_=m.rendering,_===null)if(c)Ma(m,!1);else{if(kt!==0||r!==null&&(r.flags&128)!==0)for(r=i.child;r!==null;){if(_=vu(r),_!==null){for(i.flags|=128,Ma(m,!1),c=_.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)m=a,r=c,m.flags&=14680066,_=m.alternate,_===null?(m.childLanes=0,m.lanes=r,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=_.childLanes,m.lanes=_.lanes,m.child=_.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=_.memoizedProps,m.memoizedState=_.memoizedState,m.updateQueue=_.updateQueue,m.type=_.type,r=_.dependencies,m.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext}),a=a.sibling;return Ye(st,st.current&1|2),i.child}r=r.sibling}m.tail!==null&&Qe()>So&&(i.flags|=128,c=!0,Ma(m,!1),i.lanes=4194304)}else{if(!c)if(r=vu(_),r!==null){if(i.flags|=128,c=!0,a=r.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Ma(m,!0),m.tail===null&&m.tailMode==="hidden"&&!_.alternate&&!rt)return $t(i),null}else 2*Qe()-m.renderingStartTime>So&&a!==1073741824&&(i.flags|=128,c=!0,Ma(m,!1),i.lanes=4194304);m.isBackwards?(_.sibling=i.child,i.child=_):(a=m.last,a!==null?a.sibling=_:i.child=_,m.last=_)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=Qe(),i.sibling=null,a=st.current,Ye(st,c?a&1|2:a&1),i):($t(i),null);case 22:case 23:return Ed(),c=i.memoizedState!==null,r!==null&&r.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(_n&1073741824)!==0&&($t(i),i.subtreeFlags&6&&(i.flags|=8192)):$t(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function RE(r,i){switch(Nh(i),i.tag){case 1:return sn(i.type)&&au(),r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 3:return wo(),Ze(rn),Ze(Bt),$h(),r=i.flags,(r&65536)!==0&&(r&128)===0?(i.flags=r&-65537|128,i):null;case 5:return Bh(i),null;case 13:if(Ze(st),r=i.memoizedState,r!==null&&r.dehydrated!==null){if(i.alternate===null)throw Error(t(340));go()}return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 19:return Ze(st),null;case 4:return wo(),null;case 10:return Lh(i.type._context),null;case 22:case 23:return Ed(),null;case 24:return null;default:return null}}var Pu=!1,qt=!1,NE=typeof WeakSet=="function"?WeakSet:Set,oe=null;function To(r,i){var a=r.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){lt(r,i,c)}else a.current=null}function ud(r,i,a){try{a()}catch(c){lt(r,i,c)}}var yg=!1;function DE(r,i){if(Eh=li,r=Qp(),fh(r)){if("selectionStart"in r)var a={start:r.selectionStart,end:r.selectionEnd};else e:{a=(a=r.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var _=0,k=-1,R=-1,U=0,Y=0,J=r,Q=null;t:for(;;){for(var ie;J!==a||d!==0&&J.nodeType!==3||(k=_+d),J!==m||c!==0&&J.nodeType!==3||(R=_+c),J.nodeType===3&&(_+=J.nodeValue.length),(ie=J.firstChild)!==null;)Q=J,J=ie;for(;;){if(J===r)break t;if(Q===a&&++U===d&&(k=_),Q===m&&++Y===c&&(R=_),(ie=J.nextSibling)!==null)break;J=Q,Q=J.parentNode}J=ie}a=k===-1||R===-1?null:{start:k,end:R}}else a=null}a=a||{start:0,end:0}}else a=null;for(Th={focusedElem:r,selectionRange:a},li=!1,oe=i;oe!==null;)if(i=oe,r=i.child,(i.subtreeFlags&1028)!==0&&r!==null)r.return=i,oe=r;else for(;oe!==null;){i=oe;try{var ae=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ae!==null){var le=ae.memoizedProps,dt=ae.memoizedState,F=i.stateNode,b=F.getSnapshotBeforeUpdate(i.elementType===i.type?le:Qn(i.type,le),dt);F.__reactInternalSnapshotBeforeUpdate=b}break;case 3:var j=i.stateNode.containerInfo;j.nodeType===1?j.textContent="":j.nodeType===9&&j.documentElement&&j.removeChild(j.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(X){lt(i,i.return,X)}if(r=i.sibling,r!==null){r.return=i.return,oe=r;break}oe=i.return}return ae=yg,yg=!1,ae}function Fa(r,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&r)===r){var m=d.destroy;d.destroy=void 0,m!==void 0&&ud(i,a,m)}d=d.next}while(d!==c)}}function Cu(r,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&r)===r){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function cd(r){var i=r.ref;if(i!==null){var a=r.stateNode;switch(r.tag){case 5:r=a;break;default:r=a}typeof i=="function"?i(r):i.current=r}}function vg(r){var i=r.alternate;i!==null&&(r.alternate=null,vg(i)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(i=r.stateNode,i!==null&&(delete i[hr],delete i[Pa],delete i[kh],delete i[fE],delete i[pE])),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}function _g(r){return r.tag===5||r.tag===3||r.tag===4}function wg(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||_g(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function hd(r,i,a){var c=r.tag;if(c===5||c===6)r=r.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(r,i):a.insertBefore(r,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(r,a)):(i=a,i.appendChild(r)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=su));else if(c!==4&&(r=r.child,r!==null))for(hd(r,i,a),r=r.sibling;r!==null;)hd(r,i,a),r=r.sibling}function dd(r,i,a){var c=r.tag;if(c===5||c===6)r=r.stateNode,i?a.insertBefore(r,i):a.appendChild(r);else if(c!==4&&(r=r.child,r!==null))for(dd(r,i,a),r=r.sibling;r!==null;)dd(r,i,a),r=r.sibling}var Lt=null,Yn=!1;function yi(r,i,a){for(a=a.child;a!==null;)Eg(r,i,a),a=a.sibling}function Eg(r,i,a){if(fn&&typeof fn.onCommitFiberUnmount=="function")try{fn.onCommitFiberUnmount(ts,a)}catch{}switch(a.tag){case 5:qt||To(a,i);case 6:var c=Lt,d=Yn;Lt=null,yi(r,i,a),Lt=c,Yn=d,Lt!==null&&(Yn?(r=Lt,a=a.stateNode,r.nodeType===8?r.parentNode.removeChild(a):r.removeChild(a)):Lt.removeChild(a.stateNode));break;case 18:Lt!==null&&(Yn?(r=Lt,a=a.stateNode,r.nodeType===8?Ah(r.parentNode,a):r.nodeType===1&&Ah(r,a),Hn(r)):Ah(Lt,a.stateNode));break;case 4:c=Lt,d=Yn,Lt=a.stateNode.containerInfo,Yn=!0,yi(r,i,a),Lt=c,Yn=d;break;case 0:case 11:case 14:case 15:if(!qt&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,_=m.destroy;m=m.tag,_!==void 0&&((m&2)!==0||(m&4)!==0)&&ud(a,i,_),d=d.next}while(d!==c)}yi(r,i,a);break;case 1:if(!qt&&(To(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){lt(a,i,k)}yi(r,i,a);break;case 21:yi(r,i,a);break;case 22:a.mode&1?(qt=(c=qt)||a.memoizedState!==null,yi(r,i,a),qt=c):yi(r,i,a);break;default:yi(r,i,a)}}function Tg(r){var i=r.updateQueue;if(i!==null){r.updateQueue=null;var a=r.stateNode;a===null&&(a=r.stateNode=new NE),i.forEach(function(c){var d=UE.bind(null,r,c);a.has(c)||(a.add(c),c.then(d,d))})}}function Jn(r,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var m=r,_=i,k=_;e:for(;k!==null;){switch(k.tag){case 5:Lt=k.stateNode,Yn=!1;break e;case 3:Lt=k.stateNode.containerInfo,Yn=!0;break e;case 4:Lt=k.stateNode.containerInfo,Yn=!0;break e}k=k.return}if(Lt===null)throw Error(t(160));Eg(m,_,d),Lt=null,Yn=!1;var R=d.alternate;R!==null&&(R.return=null),d.return=null}catch(U){lt(d,i,U)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Ig(i,r),i=i.sibling}function Ig(r,i){var a=r.alternate,c=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:if(Jn(i,r),pr(r),c&4){try{Fa(3,r,r.return),Cu(3,r)}catch(le){lt(r,r.return,le)}try{Fa(5,r,r.return)}catch(le){lt(r,r.return,le)}}break;case 1:Jn(i,r),pr(r),c&512&&a!==null&&To(a,a.return);break;case 5:if(Jn(i,r),pr(r),c&512&&a!==null&&To(a,a.return),r.flags&32){var d=r.stateNode;try{ei(d,"")}catch(le){lt(r,r.return,le)}}if(c&4&&(d=r.stateNode,d!=null)){var m=r.memoizedProps,_=a!==null?a.memoizedProps:m,k=r.type,R=r.updateQueue;if(r.updateQueue=null,R!==null)try{k==="input"&&m.type==="radio"&&m.name!=null&&K(d,m),ia(k,_);var U=ia(k,m);for(_=0;_<R.length;_+=2){var Y=R[_],J=R[_+1];Y==="style"?ta(d,J):Y==="dangerouslySetInnerHTML"?Zo(d,J):Y==="children"?ei(d,J):ge(d,Y,J,U)}switch(k){case"input":de(d,m);break;case"textarea":Ms(d,m);break;case"select":var Q=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var ie=m.value;ie!=null?Mn(d,!!m.multiple,ie,!1):Q!==!!m.multiple&&(m.defaultValue!=null?Mn(d,!!m.multiple,m.defaultValue,!0):Mn(d,!!m.multiple,m.multiple?[]:"",!1))}d[Pa]=m}catch(le){lt(r,r.return,le)}}break;case 6:if(Jn(i,r),pr(r),c&4){if(r.stateNode===null)throw Error(t(162));d=r.stateNode,m=r.memoizedProps;try{d.nodeValue=m}catch(le){lt(r,r.return,le)}}break;case 3:if(Jn(i,r),pr(r),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Hn(i.containerInfo)}catch(le){lt(r,r.return,le)}break;case 4:Jn(i,r),pr(r);break;case 13:Jn(i,r),pr(r),d=r.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(md=Qe())),c&4&&Tg(r);break;case 22:if(Y=a!==null&&a.memoizedState!==null,r.mode&1?(qt=(U=qt)||Y,Jn(i,r),qt=U):Jn(i,r),pr(r),c&8192){if(U=r.memoizedState!==null,(r.stateNode.isHidden=U)&&!Y&&(r.mode&1)!==0)for(oe=r,Y=r.child;Y!==null;){for(J=oe=Y;oe!==null;){switch(Q=oe,ie=Q.child,Q.tag){case 0:case 11:case 14:case 15:Fa(4,Q,Q.return);break;case 1:To(Q,Q.return);var ae=Q.stateNode;if(typeof ae.componentWillUnmount=="function"){c=Q,a=Q.return;try{i=c,ae.props=i.memoizedProps,ae.state=i.memoizedState,ae.componentWillUnmount()}catch(le){lt(c,a,le)}}break;case 5:To(Q,Q.return);break;case 22:if(Q.memoizedState!==null){kg(J);continue}}ie!==null?(ie.return=Q,oe=ie):kg(J)}Y=Y.sibling}e:for(Y=null,J=r;;){if(J.tag===5){if(Y===null){Y=J;try{d=J.stateNode,U?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(k=J.stateNode,R=J.memoizedProps.style,_=R!=null&&R.hasOwnProperty("display")?R.display:null,k.style.display=ea("display",_))}catch(le){lt(r,r.return,le)}}}else if(J.tag===6){if(Y===null)try{J.stateNode.nodeValue=U?"":J.memoizedProps}catch(le){lt(r,r.return,le)}}else if((J.tag!==22&&J.tag!==23||J.memoizedState===null||J===r)&&J.child!==null){J.child.return=J,J=J.child;continue}if(J===r)break e;for(;J.sibling===null;){if(J.return===null||J.return===r)break e;Y===J&&(Y=null),J=J.return}Y===J&&(Y=null),J.sibling.return=J.return,J=J.sibling}}break;case 19:Jn(i,r),pr(r),c&4&&Tg(r);break;case 21:break;default:Jn(i,r),pr(r)}}function pr(r){var i=r.flags;if(i&2){try{e:{for(var a=r.return;a!==null;){if(_g(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(ei(d,""),c.flags&=-33);var m=wg(r);dd(r,m,d);break;case 3:case 4:var _=c.stateNode.containerInfo,k=wg(r);hd(r,k,_);break;default:throw Error(t(161))}}catch(R){lt(r,r.return,R)}r.flags&=-3}i&4096&&(r.flags&=-4097)}function bE(r,i,a){oe=r,Sg(r)}function Sg(r,i,a){for(var c=(r.mode&1)!==0;oe!==null;){var d=oe,m=d.child;if(d.tag===22&&c){var _=d.memoizedState!==null||Pu;if(!_){var k=d.alternate,R=k!==null&&k.memoizedState!==null||qt;k=Pu;var U=qt;if(Pu=_,(qt=R)&&!U)for(oe=d;oe!==null;)_=oe,R=_.child,_.tag===22&&_.memoizedState!==null?Pg(d):R!==null?(R.return=_,oe=R):Pg(d);for(;m!==null;)oe=m,Sg(m),m=m.sibling;oe=d,Pu=k,qt=U}Ag(r)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,oe=m):Ag(r)}}function Ag(r){for(;oe!==null;){var i=oe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:qt||Cu(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!qt)if(a===null)c.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:Qn(i.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&km(i,m,c);break;case 3:var _=i.updateQueue;if(_!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}km(i,_,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var R=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":R.autoFocus&&a.focus();break;case"img":R.src&&(a.src=R.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var U=i.alternate;if(U!==null){var Y=U.memoizedState;if(Y!==null){var J=Y.dehydrated;J!==null&&Hn(J)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}qt||i.flags&512&&cd(i)}catch(Q){lt(i,i.return,Q)}}if(i===r){oe=null;break}if(a=i.sibling,a!==null){a.return=i.return,oe=a;break}oe=i.return}}function kg(r){for(;oe!==null;){var i=oe;if(i===r){oe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,oe=a;break}oe=i.return}}function Pg(r){for(;oe!==null;){var i=oe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Cu(4,i)}catch(R){lt(i,a,R)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(R){lt(i,d,R)}}var m=i.return;try{cd(i)}catch(R){lt(i,m,R)}break;case 5:var _=i.return;try{cd(i)}catch(R){lt(i,_,R)}}}catch(R){lt(i,i.return,R)}if(i===r){oe=null;break}var k=i.sibling;if(k!==null){k.return=i.return,oe=k;break}oe=i.return}}var xE=Math.ceil,Ru=he.ReactCurrentDispatcher,fd=he.ReactCurrentOwner,Nn=he.ReactCurrentBatchConfig,Be=0,Nt=null,gt=null,Mt=0,_n=0,Io=di(0),kt=0,ja=null,ms=0,Nu=0,pd=0,Ua=null,an=null,md=0,So=1/0,Ur=null,Du=!1,gd=null,vi=null,bu=!1,_i=null,xu=0,Ba=0,yd=null,Ou=-1,Vu=0;function Zt(){return(Be&6)!==0?Qe():Ou!==-1?Ou:Ou=Qe()}function wi(r){return(r.mode&1)===0?1:(Be&2)!==0&&Mt!==0?Mt&-Mt:gE.transition!==null?(Vu===0&&(Vu=rs()),Vu):(r=Ve,r!==0||(r=window.event,r=r===void 0?16:ma(r.type)),r)}function Xn(r,i,a,c){if(50<Ba)throw Ba=0,yd=null,Error(t(185));ii(r,a,c),((Be&2)===0||r!==Nt)&&(r===Nt&&((Be&2)===0&&(Nu|=a),kt===4&&Ei(r,Mt)),ln(r,c),a===1&&Be===0&&(i.mode&1)===0&&(So=Qe()+500,uu&&pi()))}function ln(r,i){var a=r.callbackNode;Cr(r,i);var c=ns(r,r===Nt?Mt:0);if(c===0)a!==null&&ca(a),r.callbackNode=null,r.callbackPriority=0;else if(i=c&-c,r.callbackPriority!==i){if(a!=null&&ca(a),i===1)r.tag===0?mE(Rg.bind(null,r)):pm(Rg.bind(null,r)),hE(function(){(Be&6)===0&&pi()}),a=null;else{switch(oi(c)){case 1:a=es;break;case 4:a=ti;break;case 16:a=In;break;case 536870912:a=Vl;break;default:a=In}a=Mg(a,Cg.bind(null,r))}r.callbackPriority=i,r.callbackNode=a}}function Cg(r,i){if(Ou=-1,Vu=0,(Be&6)!==0)throw Error(t(327));var a=r.callbackNode;if(Ao()&&r.callbackNode!==a)return null;var c=ns(r,r===Nt?Mt:0);if(c===0)return null;if((c&30)!==0||(c&r.expiredLanes)!==0||i)i=Lu(r,c);else{i=c;var d=Be;Be|=2;var m=Dg();(Nt!==r||Mt!==i)&&(Ur=null,So=Qe()+500,ys(r,i));do try{LE();break}catch(k){Ng(r,k)}while(!0);Vh(),Ru.current=m,Be=d,gt!==null?i=0:(Nt=null,Mt=0,i=kt)}if(i!==0){if(i===2&&(d=pn(r),d!==0&&(c=d,i=vd(r,d))),i===1)throw a=ja,ys(r,0),Ei(r,c),ln(r,Qe()),a;if(i===6)Ei(r,c);else{if(d=r.current.alternate,(c&30)===0&&!OE(d)&&(i=Lu(r,c),i===2&&(m=pn(r),m!==0&&(c=m,i=vd(r,m))),i===1))throw a=ja,ys(r,0),Ei(r,c),ln(r,Qe()),a;switch(r.finishedWork=d,r.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:vs(r,an,Ur);break;case 3:if(Ei(r,c),(c&130023424)===c&&(i=md+500-Qe(),10<i)){if(ns(r,0)!==0)break;if(d=r.suspendedLanes,(d&c)!==c){Zt(),r.pingedLanes|=r.suspendedLanes&d;break}r.timeoutHandle=Sh(vs.bind(null,r,an,Ur),i);break}vs(r,an,Ur);break;case 4:if(Ei(r,c),(c&4194240)===c)break;for(i=r.eventTimes,d=-1;0<c;){var _=31-Yt(c);m=1<<_,_=i[_],_>d&&(d=_),c&=~m}if(c=d,c=Qe()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*xE(c/1960))-c,10<c){r.timeoutHandle=Sh(vs.bind(null,r,an,Ur),c);break}vs(r,an,Ur);break;case 5:vs(r,an,Ur);break;default:throw Error(t(329))}}}return ln(r,Qe()),r.callbackNode===a?Cg.bind(null,r):null}function vd(r,i){var a=Ua;return r.current.memoizedState.isDehydrated&&(ys(r,i).flags|=256),r=Lu(r,i),r!==2&&(i=an,an=a,i!==null&&_d(i)),r}function _d(r){an===null?an=r:an.push.apply(an,r)}function OE(r){for(var i=r;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],m=d.getSnapshot;d=d.value;try{if(!Gn(m(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ei(r,i){for(i&=~pd,i&=~Nu,r.suspendedLanes|=i,r.pingedLanes&=~i,r=r.expirationTimes;0<i;){var a=31-Yt(i),c=1<<a;r[a]=-1,i&=~c}}function Rg(r){if((Be&6)!==0)throw Error(t(327));Ao();var i=ns(r,0);if((i&1)===0)return ln(r,Qe()),null;var a=Lu(r,i);if(r.tag!==0&&a===2){var c=pn(r);c!==0&&(i=c,a=vd(r,c))}if(a===1)throw a=ja,ys(r,0),Ei(r,i),ln(r,Qe()),a;if(a===6)throw Error(t(345));return r.finishedWork=r.current.alternate,r.finishedLanes=i,vs(r,an,Ur),ln(r,Qe()),null}function wd(r,i){var a=Be;Be|=1;try{return r(i)}finally{Be=a,Be===0&&(So=Qe()+500,uu&&pi())}}function gs(r){_i!==null&&_i.tag===0&&(Be&6)===0&&Ao();var i=Be;Be|=1;var a=Nn.transition,c=Ve;try{if(Nn.transition=null,Ve=1,r)return r()}finally{Ve=c,Nn.transition=a,Be=i,(Be&6)===0&&pi()}}function Ed(){_n=Io.current,Ze(Io)}function ys(r,i){r.finishedWork=null,r.finishedLanes=0;var a=r.timeoutHandle;if(a!==-1&&(r.timeoutHandle=-1,cE(a)),gt!==null)for(a=gt.return;a!==null;){var c=a;switch(Nh(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&au();break;case 3:wo(),Ze(rn),Ze(Bt),$h();break;case 5:Bh(c);break;case 4:wo();break;case 13:Ze(st);break;case 19:Ze(st);break;case 10:Lh(c.type._context);break;case 22:case 23:Ed()}a=a.return}if(Nt=r,gt=r=Ti(r.current,null),Mt=_n=i,kt=0,ja=null,pd=Nu=ms=0,an=Ua=null,ds!==null){for(i=0;i<ds.length;i++)if(a=ds[i],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,m=a.pending;if(m!==null){var _=m.next;m.next=d,c.next=_}a.pending=c}ds=null}return r}function Ng(r,i){do{var a=gt;try{if(Vh(),_u.current=Iu,wu){for(var c=ot.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}wu=!1}if(ps=0,Rt=At=ot=null,xa=!1,Oa=0,fd.current=null,a===null||a.return===null){kt=1,ja=i,gt=null;break}e:{var m=r,_=a.return,k=a,R=i;if(i=Mt,k.flags|=32768,R!==null&&typeof R=="object"&&typeof R.then=="function"){var U=R,Y=k,J=Y.tag;if((Y.mode&1)===0&&(J===0||J===11||J===15)){var Q=Y.alternate;Q?(Y.updateQueue=Q.updateQueue,Y.memoizedState=Q.memoizedState,Y.lanes=Q.lanes):(Y.updateQueue=null,Y.memoizedState=null)}var ie=tg(_);if(ie!==null){ie.flags&=-257,ng(ie,_,k,m,i),ie.mode&1&&eg(m,U,i),i=ie,R=U;var ae=i.updateQueue;if(ae===null){var le=new Set;le.add(R),i.updateQueue=le}else ae.add(R);break e}else{if((i&1)===0){eg(m,U,i),Td();break e}R=Error(t(426))}}else if(rt&&k.mode&1){var dt=tg(_);if(dt!==null){(dt.flags&65536)===0&&(dt.flags|=256),ng(dt,_,k,m,i),xh(Eo(R,k));break e}}m=R=Eo(R,k),kt!==4&&(kt=2),Ua===null?Ua=[m]:Ua.push(m),m=_;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var F=Xm(m,R,i);Am(m,F);break e;case 1:k=R;var b=m.type,j=m.stateNode;if((m.flags&128)===0&&(typeof b.getDerivedStateFromError=="function"||j!==null&&typeof j.componentDidCatch=="function"&&(vi===null||!vi.has(j)))){m.flags|=65536,i&=-i,m.lanes|=i;var X=Zm(m,k,i);Am(m,X);break e}}m=m.return}while(m!==null)}xg(a)}catch(ce){i=ce,gt===a&&a!==null&&(gt=a=a.return);continue}break}while(!0)}function Dg(){var r=Ru.current;return Ru.current=Iu,r===null?Iu:r}function Td(){(kt===0||kt===3||kt===2)&&(kt=4),Nt===null||(ms&268435455)===0&&(Nu&268435455)===0||Ei(Nt,Mt)}function Lu(r,i){var a=Be;Be|=2;var c=Dg();(Nt!==r||Mt!==i)&&(Ur=null,ys(r,i));do try{VE();break}catch(d){Ng(r,d)}while(!0);if(Vh(),Be=a,Ru.current=c,gt!==null)throw Error(t(261));return Nt=null,Mt=0,kt}function VE(){for(;gt!==null;)bg(gt)}function LE(){for(;gt!==null&&!xl();)bg(gt)}function bg(r){var i=Lg(r.alternate,r,_n);r.memoizedProps=r.pendingProps,i===null?xg(r):gt=i,fd.current=null}function xg(r){var i=r;do{var a=i.alternate;if(r=i.return,(i.flags&32768)===0){if(a=CE(a,i,_n),a!==null){gt=a;return}}else{if(a=RE(a,i),a!==null){a.flags&=32767,gt=a;return}if(r!==null)r.flags|=32768,r.subtreeFlags=0,r.deletions=null;else{kt=6,gt=null;return}}if(i=i.sibling,i!==null){gt=i;return}gt=i=r}while(i!==null);kt===0&&(kt=5)}function vs(r,i,a){var c=Ve,d=Nn.transition;try{Nn.transition=null,Ve=1,ME(r,i,a,c)}finally{Nn.transition=d,Ve=c}return null}function ME(r,i,a,c){do Ao();while(_i!==null);if((Be&6)!==0)throw Error(t(327));a=r.finishedWork;var d=r.finishedLanes;if(a===null)return null;if(r.finishedWork=null,r.finishedLanes=0,a===r.current)throw Error(t(177));r.callbackNode=null,r.callbackPriority=0;var m=a.lanes|a.childLanes;if(We(r,m),r===Nt&&(gt=Nt=null,Mt=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||bu||(bu=!0,Mg(In,function(){return Ao(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=Nn.transition,Nn.transition=null;var _=Ve;Ve=1;var k=Be;Be|=4,fd.current=null,DE(r,a),Ig(a,r),rE(Th),li=!!Eh,Th=Eh=null,r.current=a,bE(a),sh(),Be=k,Ve=_,Nn.transition=m}else r.current=a;if(bu&&(bu=!1,_i=r,xu=d),m=r.pendingLanes,m===0&&(vi=null),Ll(a.stateNode),ln(r,Qe()),i!==null)for(c=r.onRecoverableError,a=0;a<i.length;a++)d=i[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(Du)throw Du=!1,r=gd,gd=null,r;return(xu&1)!==0&&r.tag!==0&&Ao(),m=r.pendingLanes,(m&1)!==0?r===yd?Ba++:(Ba=0,yd=r):Ba=0,pi(),null}function Ao(){if(_i!==null){var r=oi(xu),i=Nn.transition,a=Ve;try{if(Nn.transition=null,Ve=16>r?16:r,_i===null)var c=!1;else{if(r=_i,_i=null,xu=0,(Be&6)!==0)throw Error(t(331));var d=Be;for(Be|=4,oe=r.current;oe!==null;){var m=oe,_=m.child;if((oe.flags&16)!==0){var k=m.deletions;if(k!==null){for(var R=0;R<k.length;R++){var U=k[R];for(oe=U;oe!==null;){var Y=oe;switch(Y.tag){case 0:case 11:case 15:Fa(8,Y,m)}var J=Y.child;if(J!==null)J.return=Y,oe=J;else for(;oe!==null;){Y=oe;var Q=Y.sibling,ie=Y.return;if(vg(Y),Y===U){oe=null;break}if(Q!==null){Q.return=ie,oe=Q;break}oe=ie}}}var ae=m.alternate;if(ae!==null){var le=ae.child;if(le!==null){ae.child=null;do{var dt=le.sibling;le.sibling=null,le=dt}while(le!==null)}}oe=m}}if((m.subtreeFlags&2064)!==0&&_!==null)_.return=m,oe=_;else e:for(;oe!==null;){if(m=oe,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Fa(9,m,m.return)}var F=m.sibling;if(F!==null){F.return=m.return,oe=F;break e}oe=m.return}}var b=r.current;for(oe=b;oe!==null;){_=oe;var j=_.child;if((_.subtreeFlags&2064)!==0&&j!==null)j.return=_,oe=j;else e:for(_=b;oe!==null;){if(k=oe,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Cu(9,k)}}catch(ce){lt(k,k.return,ce)}if(k===_){oe=null;break e}var X=k.sibling;if(X!==null){X.return=k.return,oe=X;break e}oe=k.return}}if(Be=d,pi(),fn&&typeof fn.onPostCommitFiberRoot=="function")try{fn.onPostCommitFiberRoot(ts,r)}catch{}c=!0}return c}finally{Ve=a,Nn.transition=i}}return!1}function Og(r,i,a){i=Eo(a,i),i=Xm(r,i,1),r=gi(r,i,1),i=Zt(),r!==null&&(ii(r,1,i),ln(r,i))}function lt(r,i,a){if(r.tag===3)Og(r,r,a);else for(;i!==null;){if(i.tag===3){Og(i,r,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(vi===null||!vi.has(c))){r=Eo(a,r),r=Zm(i,r,1),i=gi(i,r,1),r=Zt(),i!==null&&(ii(i,1,r),ln(i,r));break}}i=i.return}}function FE(r,i,a){var c=r.pingCache;c!==null&&c.delete(i),i=Zt(),r.pingedLanes|=r.suspendedLanes&a,Nt===r&&(Mt&a)===a&&(kt===4||kt===3&&(Mt&130023424)===Mt&&500>Qe()-md?ys(r,0):pd|=a),ln(r,i)}function Vg(r,i){i===0&&((r.mode&1)===0?i=1:(i=Gs,Gs<<=1,(Gs&130023424)===0&&(Gs=4194304)));var a=Zt();r=Mr(r,i),r!==null&&(ii(r,i,a),ln(r,a))}function jE(r){var i=r.memoizedState,a=0;i!==null&&(a=i.retryLane),Vg(r,a)}function UE(r,i){var a=0;switch(r.tag){case 13:var c=r.stateNode,d=r.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=r.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Vg(r,a)}var Lg;Lg=function(r,i,a){if(r!==null)if(r.memoizedProps!==i.pendingProps||rn.current)on=!0;else{if((r.lanes&a)===0&&(i.flags&128)===0)return on=!1,PE(r,i,a);on=(r.flags&131072)!==0}else on=!1,rt&&(i.flags&1048576)!==0&&mm(i,hu,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;ku(r,i),r=i.pendingProps;var d=fo(i,Bt.current);_o(i,a),d=Wh(null,i,c,r,d,a);var m=Gh();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,sn(c)?(m=!0,lu(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,jh(i),d.updater=Su,i.stateNode=d,d._reactInternals=i,Zh(i,c,r,a),i=rd(null,i,c,!0,m,a)):(i.tag=0,rt&&m&&Rh(i),Xt(null,i,d,a),i=i.child),i;case 16:c=i.elementType;e:{switch(ku(r,i),r=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=zE(c),r=Qn(c,r),d){case 0:i=nd(null,i,c,r,a);break e;case 1:i=lg(null,i,c,r,a);break e;case 11:i=rg(null,i,c,r,a);break e;case 14:i=ig(null,i,c,Qn(c.type,r),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Qn(c,d),nd(r,i,c,d,a);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Qn(c,d),lg(r,i,c,d,a);case 3:e:{if(ug(i),r===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,d=m.element,Sm(r,i),yu(i,c,null,a);var _=i.memoizedState;if(c=_.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:_.cache,pendingSuspenseBoundaries:_.pendingSuspenseBoundaries,transitions:_.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=Eo(Error(t(423)),i),i=cg(r,i,c,a,d);break e}else if(c!==d){d=Eo(Error(t(424)),i),i=cg(r,i,c,a,d);break e}else for(vn=hi(i.stateNode.containerInfo.firstChild),yn=i,rt=!0,Kn=null,a=Tm(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(go(),c===d){i=jr(r,i,a);break e}Xt(r,i,c,a)}i=i.child}return i;case 5:return Pm(i),r===null&&bh(i),c=i.type,d=i.pendingProps,m=r!==null?r.memoizedProps:null,_=d.children,Ih(c,d)?_=null:m!==null&&Ih(c,m)&&(i.flags|=32),ag(r,i),Xt(r,i,_,a),i.child;case 6:return r===null&&bh(i),null;case 13:return hg(r,i,a);case 4:return Uh(i,i.stateNode.containerInfo),c=i.pendingProps,r===null?i.child=yo(i,null,c,a):Xt(r,i,c,a),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Qn(c,d),rg(r,i,c,d,a);case 7:return Xt(r,i,i.pendingProps,a),i.child;case 8:return Xt(r,i,i.pendingProps.children,a),i.child;case 12:return Xt(r,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,m=i.memoizedProps,_=d.value,Ye(pu,c._currentValue),c._currentValue=_,m!==null)if(Gn(m.value,_)){if(m.children===d.children&&!rn.current){i=jr(r,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var k=m.dependencies;if(k!==null){_=m.child;for(var R=k.firstContext;R!==null;){if(R.context===c){if(m.tag===1){R=Fr(-1,a&-a),R.tag=2;var U=m.updateQueue;if(U!==null){U=U.shared;var Y=U.pending;Y===null?R.next=R:(R.next=Y.next,Y.next=R),U.pending=R}}m.lanes|=a,R=m.alternate,R!==null&&(R.lanes|=a),Mh(m.return,a,i),k.lanes|=a;break}R=R.next}}else if(m.tag===10)_=m.type===i.type?null:m.child;else if(m.tag===18){if(_=m.return,_===null)throw Error(t(341));_.lanes|=a,k=_.alternate,k!==null&&(k.lanes|=a),Mh(_,a,i),_=m.sibling}else _=m.child;if(_!==null)_.return=m;else for(_=m;_!==null;){if(_===i){_=null;break}if(m=_.sibling,m!==null){m.return=_.return,_=m;break}_=_.return}m=_}Xt(r,i,d.children,a),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,_o(i,a),d=Cn(d),c=c(d),i.flags|=1,Xt(r,i,c,a),i.child;case 14:return c=i.type,d=Qn(c,i.pendingProps),d=Qn(c.type,d),ig(r,i,c,d,a);case 15:return sg(r,i,i.type,i.pendingProps,a);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Qn(c,d),ku(r,i),i.tag=1,sn(c)?(r=!0,lu(i)):r=!1,_o(i,a),Ym(i,c,d),Zh(i,c,d,a),rd(null,i,c,!0,r,a);case 19:return fg(r,i,a);case 22:return og(r,i,a)}throw Error(t(156,i.tag))};function Mg(r,i){return Hs(r,i)}function BE(r,i,a,c){this.tag=r,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Dn(r,i,a,c){return new BE(r,i,a,c)}function Id(r){return r=r.prototype,!(!r||!r.isReactComponent)}function zE(r){if(typeof r=="function")return Id(r)?1:0;if(r!=null){if(r=r.$$typeof,r===V)return 11;if(r===wt)return 14}return 2}function Ti(r,i){var a=r.alternate;return a===null?(a=Dn(r.tag,i,r.key,r.mode),a.elementType=r.elementType,a.type=r.type,a.stateNode=r.stateNode,a.alternate=r,r.alternate=a):(a.pendingProps=i,a.type=r.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=r.flags&14680064,a.childLanes=r.childLanes,a.lanes=r.lanes,a.child=r.child,a.memoizedProps=r.memoizedProps,a.memoizedState=r.memoizedState,a.updateQueue=r.updateQueue,i=r.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=r.sibling,a.index=r.index,a.ref=r.ref,a}function Mu(r,i,a,c,d,m){var _=2;if(c=r,typeof r=="function")Id(r)&&(_=1);else if(typeof r=="string")_=5;else e:switch(r){case N:return _s(a.children,d,m,i);case A:_=8,d|=8;break;case C:return r=Dn(12,a,i,d|2),r.elementType=C,r.lanes=m,r;case P:return r=Dn(13,a,i,d),r.elementType=P,r.lanes=m,r;case tt:return r=Dn(19,a,i,d),r.elementType=tt,r.lanes=m,r;case Oe:return Fu(a,d,m,i);default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case D:_=10;break e;case x:_=9;break e;case V:_=11;break e;case wt:_=14;break e;case Et:_=16,c=null;break e}throw Error(t(130,r==null?r:typeof r,""))}return i=Dn(_,a,i,d),i.elementType=r,i.type=c,i.lanes=m,i}function _s(r,i,a,c){return r=Dn(7,r,c,i),r.lanes=a,r}function Fu(r,i,a,c){return r=Dn(22,r,c,i),r.elementType=Oe,r.lanes=a,r.stateNode={isHidden:!1},r}function Sd(r,i,a){return r=Dn(6,r,null,i),r.lanes=a,r}function Ad(r,i,a){return i=Dn(4,r.children!==null?r.children:[],r.key,i),i.lanes=a,i.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},i}function $E(r,i,a,c,d){this.tag=i,this.containerInfo=r,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ri(0),this.expirationTimes=ri(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ri(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function kd(r,i,a,c,d,m,_,k,R){return r=new $E(r,i,a,k,R),i===1?(i=1,m===!0&&(i|=8)):i=0,m=Dn(3,null,null,i),r.current=m,m.stateNode=r,m.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},jh(m),r}function qE(r,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:me,key:c==null?null:""+c,children:r,containerInfo:i,implementation:a}}function Fg(r){if(!r)return fi;r=r._reactInternals;e:{if(Un(r)!==r||r.tag!==1)throw Error(t(170));var i=r;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(sn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(r.tag===1){var a=r.type;if(sn(a))return dm(r,a,i)}return i}function jg(r,i,a,c,d,m,_,k,R){return r=kd(a,c,!0,r,d,m,_,k,R),r.context=Fg(null),a=r.current,c=Zt(),d=wi(a),m=Fr(c,d),m.callback=i??null,gi(a,m,d),r.current.lanes=d,ii(r,d,c),ln(r,c),r}function ju(r,i,a,c){var d=i.current,m=Zt(),_=wi(d);return a=Fg(a),i.context===null?i.context=a:i.pendingContext=a,i=Fr(m,_),i.payload={element:r},c=c===void 0?null:c,c!==null&&(i.callback=c),r=gi(d,i,_),r!==null&&(Xn(r,d,_,m),gu(r,d,_)),_}function Uu(r){if(r=r.current,!r.child)return null;switch(r.child.tag){case 5:return r.child.stateNode;default:return r.child.stateNode}}function Ug(r,i){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var a=r.retryLane;r.retryLane=a!==0&&a<i?a:i}}function Pd(r,i){Ug(r,i),(r=r.alternate)&&Ug(r,i)}function HE(){return null}var Bg=typeof reportError=="function"?reportError:function(r){console.error(r)};function Cd(r){this._internalRoot=r}Bu.prototype.render=Cd.prototype.render=function(r){var i=this._internalRoot;if(i===null)throw Error(t(409));ju(r,i,null,null)},Bu.prototype.unmount=Cd.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var i=r.containerInfo;gs(function(){ju(null,r,null,null)}),i[xr]=null}};function Bu(r){this._internalRoot=r}Bu.prototype.unstable_scheduleHydration=function(r){if(r){var i=Bl();r={blockedOn:null,target:r,priority:i};for(var a=0;a<ar.length&&i!==0&&i<ar[a].priority;a++);ar.splice(a,0,r),a===0&&ql(r)}};function Rd(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function zu(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11&&(r.nodeType!==8||r.nodeValue!==" react-mount-point-unstable "))}function zg(){}function WE(r,i,a,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var U=Uu(_);m.call(U)}}var _=jg(i,c,r,0,null,!1,!1,"",zg);return r._reactRootContainer=_,r[xr]=_.current,Aa(r.nodeType===8?r.parentNode:r),gs(),_}for(;d=r.lastChild;)r.removeChild(d);if(typeof c=="function"){var k=c;c=function(){var U=Uu(R);k.call(U)}}var R=kd(r,0,!1,null,null,!1,!1,"",zg);return r._reactRootContainer=R,r[xr]=R.current,Aa(r.nodeType===8?r.parentNode:r),gs(function(){ju(i,R,a,c)}),R}function $u(r,i,a,c,d){var m=a._reactRootContainer;if(m){var _=m;if(typeof d=="function"){var k=d;d=function(){var R=Uu(_);k.call(R)}}ju(i,_,r,d)}else _=WE(a,i,r,d,c);return Uu(_)}jl=function(r){switch(r.tag){case 3:var i=r.stateNode;if(i.current.memoizedState.isDehydrated){var a=ni(i.pendingLanes);a!==0&&(si(i,a|1),ln(i,Qe()),(Be&6)===0&&(So=Qe()+500,pi()))}break;case 13:gs(function(){var c=Mr(r,1);if(c!==null){var d=Zt();Xn(c,r,1,d)}}),Pd(r,1)}},Ks=function(r){if(r.tag===13){var i=Mr(r,134217728);if(i!==null){var a=Zt();Xn(i,r,134217728,a)}Pd(r,134217728)}},Ul=function(r){if(r.tag===13){var i=wi(r),a=Mr(r,i);if(a!==null){var c=Zt();Xn(a,r,i,c)}Pd(r,i)}},Bl=function(){return Ve},zl=function(r,i){var a=Ve;try{return Ve=r,i()}finally{Ve=a}},js=function(r,i,a){switch(i){case"input":if(de(r,a),i=a.name,a.type==="radio"&&i!=null){for(a=r;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==r&&c.form===r.form){var d=ou(c);if(!d)throw Error(t(90));Xr(c),de(c,d)}}}break;case"textarea":Ms(r,a);break;case"select":i=a.value,i!=null&&Mn(r,!!a.multiple,i,!1)}},Yi=wd,oa=gs;var GE={usingClientEntryPoint:!1,Events:[Ca,co,ou,sr,sa,wd]},za={findFiberByHostInstance:ls,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},KE={bundleType:za.bundleType,version:za.version,rendererPackageName:za.rendererPackageName,rendererConfig:za.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:he.ReactCurrentDispatcher,findHostInstanceByFiber:function(r){return r=ua(r),r===null?null:r.stateNode},findFiberByHostInstance:za.findFiberByHostInstance||HE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qu.isDisabled&&qu.supportsFiber)try{ts=qu.inject(KE),fn=qu}catch{}}return un.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=GE,un.createPortal=function(r,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Rd(i))throw Error(t(200));return qE(r,i,null,a)},un.createRoot=function(r,i){if(!Rd(r))throw Error(t(299));var a=!1,c="",d=Bg;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=kd(r,1,!1,null,null,a,!1,c,d),r[xr]=i.current,Aa(r.nodeType===8?r.parentNode:r),new Cd(i)},un.findDOMNode=function(r){if(r==null)return null;if(r.nodeType===1)return r;var i=r._reactInternals;if(i===void 0)throw typeof r.render=="function"?Error(t(188)):(r=Object.keys(r).join(","),Error(t(268,r)));return r=ua(i),r=r===null?null:r.stateNode,r},un.flushSync=function(r){return gs(r)},un.hydrate=function(r,i,a){if(!zu(i))throw Error(t(200));return $u(null,r,i,!0,a)},un.hydrateRoot=function(r,i,a){if(!Rd(r))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,m="",_=Bg;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(_=a.onRecoverableError)),i=jg(i,null,r,1,a??null,d,!1,m,_),r[xr]=i.current,Aa(r),c)for(r=0;r<c.length;r++)a=c[r],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new Bu(i)},un.render=function(r,i,a){if(!zu(i))throw Error(t(200));return $u(null,r,i,!1,a)},un.unmountComponentAtNode=function(r){if(!zu(r))throw Error(t(40));return r._reactRootContainer?(gs(function(){$u(null,null,r,!1,function(){r._reactRootContainer=null,r[xr]=null})}),!0):!1},un.unstable_batchedUpdates=wd,un.unstable_renderSubtreeIntoContainer=function(r,i,a,c){if(!zu(a))throw Error(t(200));if(r==null||r._reactInternals===void 0)throw Error(t(38));return $u(r,i,a,!1,c)},un.version="18.3.1-next-f1338f8080-20240426",un}var Yg;function iT(){if(Yg)return bd.exports;Yg=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),bd.exports=rT(),bd.exports}var Jg;function sT(){if(Jg)return Hu;Jg=1;var n=iT();return Hu.createRoot=n.createRoot,Hu.hydrateRoot=n.hydrateRoot,Hu}var oT=sT();const $r=[{id:"purifier-01",name:"AquaFlow Pure RO+UV 10L Wall Purifier",category:"Purifiers",price:12999,wholesalePrice:9359,mrp:17550,rating:4.6,badge:"Bestseller",blurb:"7-stage RO+UV+UF with 10L tank and TDS controller.",image:"/images/purifier-01.svg",stock:40,warranty:"1 year warranty"},{id:"purifier-02",name:"AquaFlow Pure RO+UV 8L Compact Purifier",category:"Purifiers",price:10499,wholesalePrice:7559,mrp:14170,rating:4.5,badge:"",blurb:"Compact 8L RO+UV purifier for small kitchens.",image:"/images/purifier-02.svg",stock:47,warranty:"1 year warranty"},{id:"purifier-03",name:"AquaFlow Alkaline RO 12L Purifier",category:"Purifiers",price:15999,wholesalePrice:11519,mrp:21600,rating:4.7,badge:"Premium",blurb:"Alkaline + copper infusion, 12L storage, smart LED alerts.",image:"/images/purifier-03.svg",stock:54,warranty:"1 year warranty"},{id:"purifier-04",name:"AquaFlow Copper RO+UV 10L Purifier",category:"Purifiers",price:14499,wholesalePrice:10439,mrp:19570,rating:4.6,badge:"",blurb:"Copper-charged RO+UV purification with mineral guard.",image:"/images/purifier-04.svg",stock:61,warranty:"1 year warranty"},{id:"purifier-05",name:"AquaFlow UV+UF 7L Non-Electric Purifier",category:"Purifiers",price:5499,wholesalePrice:3959,mrp:7420,rating:4.3,badge:"Value",blurb:"Gravity UV+UF purifier, works without electricity.",image:"/images/purifier-05.svg",stock:68,warranty:"1 year warranty"},{id:"purifier-06",name:"AquaFlow RO 15L Commercial Purifier",category:"Purifiers",price:21999,wholesalePrice:15839,mrp:29700,rating:4.7,badge:"Commercial",blurb:"15L high-flow RO for offices and small shops.",image:"/images/purifier-06.svg",stock:75,warranty:"1 year warranty"},{id:"purifier-07",name:"AquaFlow RO 25L Commercial Purifier",category:"Purifiers",price:28999,wholesalePrice:20879,mrp:39150,rating:4.8,badge:"Commercial",blurb:"25 LPH commercial RO with stainless frame.",image:"/images/purifier-07.svg",stock:82,warranty:"1 year warranty"},{id:"purifier-08",name:"AquaFlow RO 50 LPH Plant Purifier",category:"Purifiers",price:44999,wholesalePrice:32399,mrp:60750,rating:4.8,badge:"Commercial",blurb:"50 LPH plant for clinics, hostels and canteens.",image:"/images/purifier-08.svg",stock:89,warranty:"1 year warranty"},{id:"purifier-09",name:"AquaFlow Under-Sink RO 8L Purifier",category:"Purifiers",price:11999,wholesalePrice:8639,mrp:16200,rating:4.5,badge:"",blurb:"Hidden under-sink RO with designer faucet.",image:"/images/purifier-09.svg",stock:96,warranty:"1 year warranty"},{id:"purifier-10",name:"AquaFlow Hot & Cold RO 10L Purifier",category:"Purifiers",price:18999,wholesalePrice:13679,mrp:25650,rating:4.6,badge:"New",blurb:"Hot, cold and ambient water from one RO unit.",image:"/images/purifier-10.svg",stock:103,warranty:"1 year warranty"},{id:"purifier-11",name:"AquaFlow Smart WiFi RO 10L Purifier",category:"Purifiers",price:19999,wholesalePrice:14399,mrp:27e3,rating:4.6,badge:"Smart",blurb:"App alerts for filter life and tank level.",image:"/images/purifier-11.svg",stock:110,warranty:"1 year warranty"},{id:"purifier-12",name:"AquaFlow Borewell RO 10L Purifier",category:"Purifiers",price:13499,wholesalePrice:9719,mrp:18220,rating:4.5,badge:"",blurb:"High-TDS borewell water specialist, 10L tank.",image:"/images/purifier-12.svg",stock:117,warranty:"1 year warranty"},{id:"purifier-13",name:"AquaFlow Countertop RO 6L Purifier",category:"Purifiers",price:8999,wholesalePrice:6479,mrp:12150,rating:4.4,badge:"",blurb:"No-install countertop RO for rented homes.",image:"/images/purifier-13.svg",stock:124,warranty:"1 year warranty"},{id:"purifier-14",name:"AquaFlow Travel UV Bottle Purifier 750ml",category:"Purifiers",price:1499,wholesalePrice:1079,mrp:2020,rating:4.2,badge:"Portable",blurb:"UV-C self-cleaning bottle for travel and gym.",image:"/images/purifier-14.svg",stock:131,warranty:"1 year warranty"},{id:"dispenser-01",name:"AquaFlow Hot & Cold Water Dispenser",category:"Dispensers",price:8499,wholesalePrice:6119,mrp:11470,rating:4.5,badge:"Bestseller",blurb:"20L jar dispenser with hot, cold and normal taps.",image:"/images/dispenser-01.svg",stock:138,warranty:"1 year warranty"},{id:"dispenser-02",name:"AquaFlow Normal & Cold Water Dispenser",category:"Dispensers",price:6499,wholesalePrice:4679,mrp:8770,rating:4.4,badge:"",blurb:"Energy-saving cold and normal dispenser.",image:"/images/dispenser-02.svg",stock:145,warranty:"1 year warranty"},{id:"dispenser-03",name:"AquaFlow Tabletop Water Dispenser",category:"Dispensers",price:3999,wholesalePrice:2879,mrp:5400,rating:4.3,badge:"",blurb:"Compact tabletop dispenser for desks and cabins.",image:"/images/dispenser-03.svg",stock:152,warranty:"1 year warranty"},{id:"dispenser-04",name:"AquaFlow Bottom-Load Dispenser",category:"Dispensers",price:11499,wholesalePrice:8279,mrp:15520,rating:4.6,badge:"Premium",blurb:"No lifting — bottom-load jar with child lock.",image:"/images/dispenser-04.svg",stock:159,warranty:"1 year warranty"},{id:"dispenser-05",name:"AquaFlow Stainless Steel Dispenser 20L",category:"Dispensers",price:9999,wholesalePrice:7199,mrp:13500,rating:4.6,badge:"",blurb:"SS body dispenser built for heavy office use.",image:"/images/dispenser-05.svg",stock:166,warranty:"1 year warranty"},{id:"dispenser-06",name:"AquaFlow RO Dispenser with Storage 20L",category:"Dispensers",price:16999,wholesalePrice:12239,mrp:22950,rating:4.7,badge:"",blurb:"Inbuilt RO + 20L chilled storage dispenser.",image:"/images/dispenser-06.svg",stock:173,warranty:"1 year warranty"},{id:"dispenser-07",name:"AquaFlow Electric Jar Pump Dispenser",category:"Dispensers",price:899,wholesalePrice:649,mrp:1210,rating:4.2,badge:"Value",blurb:"USB rechargeable pump for 20L jars.",image:"/images/dispenser-07.svg",stock:180,warranty:"1 year warranty"},{id:"dispenser-08",name:"AquaFlow Manual Jar Pump Dispenser",category:"Dispensers",price:449,wholesalePrice:319,mrp:610,rating:4.1,badge:"",blurb:"Hand-press pump, no battery needed.",image:"/images/dispenser-08.svg",stock:187,warranty:"1 year warranty"},{id:"pump-01",name:"AquaFlow RO Booster Pump 100 GPD",category:"Pumps",price:1899,wholesalePrice:1369,mrp:2560,rating:4.5,badge:"Bestseller",blurb:"100 GPD diaphragm booster pump for home RO.",image:"/images/pump-01.svg",stock:194,warranty:"1 year warranty"},{id:"pump-02",name:"AquaFlow RO Booster Pump 75 GPD",category:"Pumps",price:1599,wholesalePrice:1149,mrp:2160,rating:4.4,badge:"",blurb:"75 GPD quiet booster pump with fittings.",image:"/images/pump-02.svg",stock:41,warranty:"1 year warranty"},{id:"pump-03",name:"AquaFlow RO Booster Pump 150 GPD",category:"Pumps",price:2499,wholesalePrice:1799,mrp:3370,rating:4.6,badge:"",blurb:"150 GPD pump for commercial RO units.",image:"/images/pump-03.svg",stock:48,warranty:"1 year warranty"},{id:"pump-04",name:"AquaFlow Pressure Pump 0.5 HP",category:"Pumps",price:5499,wholesalePrice:3959,mrp:7420,rating:4.5,badge:"",blurb:"Automatic pressure booster for low tap pressure.",image:"/images/pump-04.svg",stock:55,warranty:"1 year warranty"},{id:"pump-05",name:"AquaFlow Pressure Pump 1 HP",category:"Pumps",price:7999,wholesalePrice:5759,mrp:10800,rating:4.6,badge:"",blurb:"1 HP pressure pump for multi-floor homes.",image:"/images/pump-05.svg",stock:62,warranty:"1 year warranty"},{id:"pump-06",name:"AquaFlow Submersible Pump 0.5 HP",category:"Pumps",price:6999,wholesalePrice:5039,mrp:9450,rating:4.4,badge:"",blurb:"Borewell submersible pump, copper winding.",image:"/images/pump-06.svg",stock:69,warranty:"1 year warranty"},{id:"pump-07",name:"AquaFlow Self-Priming Pump 0.5 HP",category:"Pumps",price:4999,wholesalePrice:3599,mrp:6750,rating:4.4,badge:"",blurb:"Self-priming monoblock for sump to tank.",image:"/images/pump-07.svg",stock:76,warranty:"1 year warranty"},{id:"pump-08",name:"AquaFlow Mini DC Pump 12V",category:"Pumps",price:999,wholesalePrice:719,mrp:1350,rating:4.2,badge:"",blurb:"12V DC pump for dispensers and DIY setups.",image:"/images/pump-08.svg",stock:83,warranty:"1 year warranty"},{id:"filter-01",name:"AquaFlow RO Membrane 80 GPD",category:"Filters",price:1299,wholesalePrice:939,mrp:1750,rating:4.6,badge:"Bestseller",blurb:"80 GPD thin-film RO membrane, high rejection.",image:"/images/filter-01.svg",stock:90,warranty:"Genuine spare part"},{id:"filter-02",name:"AquaFlow RO Membrane 100 GPD",category:"Filters",price:1499,wholesalePrice:1079,mrp:2020,rating:4.6,badge:"",blurb:"100 GPD membrane for faster purification.",image:"/images/filter-02.svg",stock:97,warranty:"Genuine spare part"},{id:"filter-03",name:"AquaFlow Sediment Filter 10 Inch",category:"Filters",price:349,wholesalePrice:249,mrp:470,rating:4.5,badge:"",blurb:"5-micron spun sediment cartridge, 10 inch.",image:"/images/filter-03.svg",stock:104,warranty:"Genuine spare part"},{id:"filter-04",name:"AquaFlow Carbon Block Filter 10 Inch",category:"Filters",price:449,wholesalePrice:319,mrp:610,rating:4.5,badge:"",blurb:"Activated carbon block for chlorine and odour.",image:"/images/filter-04.svg",stock:111,warranty:"Genuine spare part"},{id:"filter-05",name:"AquaFlow Pre-Carbon Filter Cartridge",category:"Filters",price:399,wholesalePrice:289,mrp:540,rating:4.4,badge:"",blurb:"Granular pre-carbon cartridge for RO systems.",image:"/images/filter-05.svg",stock:118,warranty:"Genuine spare part"},{id:"filter-06",name:"AquaFlow Post-Carbon Inline Filter",category:"Filters",price:499,wholesalePrice:359,mrp:670,rating:4.5,badge:"",blurb:"Inline post-carbon for taste polishing.",image:"/images/filter-06.svg",stock:125,warranty:"Genuine spare part"},{id:"filter-07",name:"AquaFlow UV Lamp 11W with Quartz Sleeve",category:"Filters",price:899,wholesalePrice:649,mrp:1210,rating:4.4,badge:"",blurb:"11W UV lamp + quartz glass sleeve combo.",image:"/images/filter-07.svg",stock:132,warranty:"Genuine spare part"},{id:"filter-08",name:"AquaFlow UF Membrane Filter",category:"Filters",price:699,wholesalePrice:499,mrp:940,rating:4.4,badge:"",blurb:"Ultra-filtration membrane, bacteria removal.",image:"/images/filter-08.svg",stock:139,warranty:"Genuine spare part"},{id:"filter-09",name:"AquaFlow Alkaline Filter Cartridge",category:"Filters",price:799,wholesalePrice:579,mrp:1080,rating:4.5,badge:"",blurb:"Alkaline mineral cartridge, pH boost.",image:"/images/filter-09.svg",stock:146,warranty:"Genuine spare part"},{id:"filter-10",name:"AquaFlow Copper Filter Cartridge",category:"Filters",price:849,wholesalePrice:609,mrp:1150,rating:4.5,badge:"",blurb:"Copper infusion cartridge for RO outlet.",image:"/images/filter-10.svg",stock:153,warranty:"Genuine spare part"},{id:"filter-11",name:"AquaFlow Annual Filter Kit (4 Stage)",category:"Filters",price:1999,wholesalePrice:1439,mrp:2700,rating:4.7,badge:"Kit",blurb:"Sediment + carbon + membrane + post-carbon kit.",image:"/images/filter-11.svg",stock:160,warranty:"Genuine spare part"},{id:"filter-12",name:"AquaFlow Shower Filter for Hard Water",category:"Filters",price:1199,wholesalePrice:859,mrp:1620,rating:4.3,badge:"",blurb:"15-stage shower filter for hair and skin.",image:"/images/filter-12.svg",stock:167,warranty:"Genuine spare part"},{id:"spare-01",name:"AquaFlow RO Faucet Tap Chrome",category:"Spares",price:599,wholesalePrice:429,mrp:810,rating:4.4,badge:"",blurb:"Chrome gooseneck faucet for RO purifiers.",image:"/images/spare-01.svg",stock:174,warranty:"Genuine spare part"},{id:"spare-02",name:"AquaFlow Solenoid Valve 24V",category:"Spares",price:549,wholesalePrice:399,mrp:740,rating:4.4,badge:"",blurb:"24V inlet solenoid valve for RO systems.",image:"/images/spare-02.svg",stock:181,warranty:"Genuine spare part"},{id:"spare-03",name:"AquaFlow SMPS Adapter 24V 1.5A",category:"Spares",price:649,wholesalePrice:469,mrp:880,rating:4.5,badge:"",blurb:"24V SMPS power adapter for RO purifiers.",image:"/images/spare-03.svg",stock:188,warranty:"Genuine spare part"},{id:"spare-04",name:"AquaFlow Float Valve for RO Tank",category:"Spares",price:299,wholesalePrice:219,mrp:400,rating:4.3,badge:"",blurb:"Auto cut-off float valve, food-grade plastic.",image:"/images/spare-04.svg",stock:195,warranty:"Genuine spare part"},{id:"spare-05",name:"AquaFlow Storage Tank 10L Food Grade",category:"Spares",price:1299,wholesalePrice:939,mrp:1750,rating:4.5,badge:"",blurb:"10L pressurised food-grade storage tank.",image:"/images/spare-05.svg",stock:42,warranty:"Genuine spare part"},{id:"spare-06",name:"AquaFlow 1/4 Inch Pipe 10 Metres",category:"Spares",price:349,wholesalePrice:249,mrp:470,rating:4.4,badge:"",blurb:"Food-grade 1/4 inch RO pipe, 10 metre roll.",image:"/images/spare-06.svg",stock:49,warranty:"Genuine spare part"},{id:"spare-07",name:"AquaFlow Elbow Connector Pack of 10",category:"Spares",price:249,wholesalePrice:179,mrp:340,rating:4.3,badge:"",blurb:"Quick-fit elbow connectors, pack of 10.",image:"/images/spare-07.svg",stock:56,warranty:"Genuine spare part"},{id:"spare-08",name:"AquaFlow Membrane Housing with Wrench",category:"Spares",price:499,wholesalePrice:359,mrp:670,rating:4.4,badge:"",blurb:"RO membrane housing + spanner wrench.",image:"/images/spare-08.svg",stock:63,warranty:"Genuine spare part"},{id:"spare-09",name:"AquaFlow Pre-Filter Housing 10 Inch",category:"Spares",price:699,wholesalePrice:499,mrp:940,rating:4.5,badge:"",blurb:"Transparent pre-filter housing with bracket.",image:"/images/spare-09.svg",stock:70,warranty:"Genuine spare part"},{id:"spare-10",name:"AquaFlow TDS Meter Digital",category:"Spares",price:449,wholesalePrice:319,mrp:610,rating:4.4,badge:"",blurb:"Digital TDS meter for water quality checks.",image:"/images/spare-10.svg",stock:77,warranty:"Genuine spare part"},{id:"spare-11",name:"AquaFlow Pressure Gauge 0-150 PSI",category:"Spares",price:399,wholesalePrice:289,mrp:540,rating:4.3,badge:"",blurb:"Panel pressure gauge for RO plants.",image:"/images/spare-11.svg",stock:84,warranty:"Genuine spare part"},{id:"spare-12",name:"AquaFlow Service Tool Kit 12-in-1",category:"Spares",price:999,wholesalePrice:719,mrp:1350,rating:4.6,badge:"Kit",blurb:"Complete RO service and installation tool kit.",image:"/images/spare-12.svg",stock:91,warranty:"Genuine spare part"}],aT=["All","Purifiers","Dispensers","Pumps","Filters","Spares"],uc="aquaflow-db-v1",zr=typeof BroadcastChannel<"u"?new BroadcastChannel("aquaflow-db"):null,jv=[{id:"u-customer",name:"Bharath Raj P",email:"customer@demo.in",password:"demo123",role:"Customer",phone:"9344518573",referral:"BHARATH100"},{id:"u-dealer",name:"Sri Aqua Traders",email:"dealer@demo.in",password:"dealer123",role:"Dealer",phone:"9876543210",referral:"DEALER50",dealerStatus:"Approved"},{id:"u-admin",name:"AquaFlow Admin",email:"admin@demo.in",password:"admin123",role:"Admin",phone:"9000000000",referral:"ADMIN"}];function lT(){const n=Date.now();return{users:jv,orders:[{id:"ORD-DEMO1001",userId:"u-customer",customerName:"Bharath Raj P",role:"Customer",items:[{id:"filter-01",name:"AquaFlow RO Membrane 80 GPD",qty:1,price:1299}],total:1299,status:"Delivered",payment:"Razorpay Test · pay_demo1001",address:"Sri Meenakshi Mansion, Near Gandhipuram Bus Stand, Coimbatore",createdAt:new Date(n-864e5*3).toISOString()},{id:"ORD-DEMO1002",userId:"u-dealer",customerName:"Sri Aqua Traders",role:"Dealer",items:[{id:"filter-03",name:"AquaFlow Sediment Filter 10 Inch",qty:50,price:251}],total:12550,status:"Shipped",payment:"Razorpay Test · pay_demo1002",address:"Wholesale Market, Coimbatore",createdAt:new Date(n-864e5).toISOString()}],serviceBookings:[{id:"SRV-DEMO01",userId:"u-customer",customerName:"Bharath Raj P",product:"AquaFlow Pure RO+UV 10L Wall Purifier",issue:"Annual service + filter check",date:new Date(n+864e5*2).toISOString().slice(0,10),slot:"10 AM – 12 PM",status:"Scheduled",createdAt:new Date(n-36e5).toISOString()}],dealerApplications:[{id:"DLR-APP01",shopName:"City Water Solutions",owner:"Ramesh K",email:"ramesh@citywater.in",phone:"9843000000",city:"Chennai",status:"Pending",createdAt:new Date(n-72e5).toISOString()},{id:"DLR-APP02",shopName:"Sri Aqua Traders",owner:"Anitha S",email:"dealer@demo.in",phone:"9876543210",city:"Coimbatore",status:"Approved",createdAt:new Date(n-864e5*5).toISOString()}],notifications:[{id:"ntf-seed",channel:"Push (FCM simulated)",to:"customer@demo.in",title:"Welcome to AquaFlow",body:"Demo notifications appear here. Connect FCM/EmailJS/TextBee for real delivery.",createdAt:new Date(n-36e5).toISOString(),read:!1}]}}function ef(){try{const e=localStorage.getItem(uc);if(e)return JSON.parse(e)}catch{}const n=lT();return localStorage.setItem(uc,JSON.stringify(n)),n}function uT(n){localStorage.setItem(uc,JSON.stringify(n)),zr==null||zr.postMessage({type:"db-updated",at:Date.now()})}function cT(n){const e=()=>n(ef()),t=s=>{s.key===uc&&n(ef())};return zr==null||zr.addEventListener("message",e),window.addEventListener("storage",t),()=>{zr==null||zr.removeEventListener("message",e),window.removeEventListener("storage",t)}}const il=n=>`${n}-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random()*90+10)}`;function Uv({to:n,title:e,body:t}){return["Push (FCM simulated)","Email (EmailJS simulated)","SMS (TextBee simulated)"].map(o=>({id:il("ntf"),channel:o,to:n,title:e,body:t,createdAt:new Date().toISOString(),read:!1}))}function Vd(n,e){return{...n,notifications:[...Uv(e),...n.notifications]}}const Bv="rzp_test_SKmYp2ETrwBn0s";function hT(){return new Promise((n,e)=>{if(window.Razorpay)return n();const t=document.createElement("script");t.src="https://checkout.razorpay.com/v1/checkout.js",t.onload=n,t.onerror=()=>e(new Error("Razorpay checkout failed to load")),document.body.appendChild(t)})}async function dT({amountInr:n,name:e,email:t,phone:s}){return await hT(),new Promise((o,l)=>{new window.Razorpay({key:Bv,amount:Math.round(n*100),currency:"INR",name:"AquaFlow",description:"Water purifier store order (Test Mode)",prefill:{name:e,email:t,contact:s},theme:{color:"#0e7490"},handler:f=>o({mode:"razorpay-test",paymentId:f.razorpay_payment_id}),modal:{ondismiss:()=>l(new Error("Payment cancelled"))}}).open()})}const tf=!!Bv,fT=()=>{};var Xg={};/**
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
 */const zv=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let o=n.charCodeAt(s);o<128?e[t++]=o:o<2048?(e[t++]=o>>6|192,e[t++]=o&63|128):(o&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(o=65536+((o&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=o>>18|240,e[t++]=o>>12&63|128,e[t++]=o>>6&63|128,e[t++]=o&63|128):(e[t++]=o>>12|224,e[t++]=o>>6&63|128,e[t++]=o&63|128)}return e},pT=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const o=n[t++];if(o<128)e[s++]=String.fromCharCode(o);else if(o>191&&o<224){const l=n[t++];e[s++]=String.fromCharCode((o&31)<<6|l&63)}else if(o>239&&o<365){const l=n[t++],h=n[t++],f=n[t++],g=((o&7)<<18|(l&63)<<12|(h&63)<<6|f&63)-65536;e[s++]=String.fromCharCode(55296+(g>>10)),e[s++]=String.fromCharCode(56320+(g&1023))}else{const l=n[t++],h=n[t++];e[s++]=String.fromCharCode((o&15)<<12|(l&63)<<6|h&63)}}return e.join("")},$v={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let o=0;o<n.length;o+=3){const l=n[o],h=o+1<n.length,f=h?n[o+1]:0,g=o+2<n.length,v=g?n[o+2]:0,w=l>>2,T=(l&3)<<4|f>>4;let S=(f&15)<<2|v>>6,B=v&63;g||(B=64,h||(S=64)),s.push(t[w],t[T],t[S],t[B])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(zv(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):pT(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let o=0;o<n.length;){const l=t[n.charAt(o++)],f=o<n.length?t[n.charAt(o)]:0;++o;const v=o<n.length?t[n.charAt(o)]:64;++o;const T=o<n.length?t[n.charAt(o)]:64;if(++o,l==null||f==null||v==null||T==null)throw new mT;const S=l<<2|f>>4;if(s.push(S),v!==64){const B=f<<4&240|v>>2;if(s.push(B),T!==64){const L=v<<6&192|T;s.push(L)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class mT extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const gT=function(n){const e=zv(n);return $v.encodeByteArray(e,!0)},cc=function(n){return gT(n).replace(/\./g,"")},qv=function(n){try{return $v.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function yT(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const vT=()=>yT().__FIREBASE_DEFAULTS__,_T=()=>{if(typeof process>"u"||typeof Xg>"u")return;const n=Xg.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},wT=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&qv(n[1]);return e&&JSON.parse(e)},bc=()=>{try{return fT()||vT()||_T()||wT()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Hv=n=>{var e,t;return(t=(e=bc())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},ET=n=>{const e=Hv(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},Wv=()=>{var n;return(n=bc())===null||n===void 0?void 0:n.config},Gv=n=>{var e;return(e=bc())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class TT{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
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
 */function zo(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Kv(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function IT(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",o=n.iat||0,l=n.sub||n.user_id;if(!l)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const h=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:o,exp:o+3600,auth_time:o,sub:l,user_id:l,firebase:{sign_in_provider:"custom",identities:{}}},n);return[cc(JSON.stringify(t)),cc(JSON.stringify(h)),""].join(".")}const Xa={};function ST(){const n={prod:[],emulator:[]};for(const e of Object.keys(Xa))Xa[e]?n.emulator.push(e):n.prod.push(e);return n}function AT(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Zg=!1;function Qv(n,e){if(typeof window>"u"||typeof document>"u"||!zo(window.location.host)||Xa[n]===e||Xa[n]||Zg)return;Xa[n]=e;function t(S){return`__firebase__banner__${S}`}const s="__firebase__banner",l=ST().prod.length>0;function h(){const S=document.getElementById(s);S&&S.remove()}function f(S){S.style.display="flex",S.style.background="#7faaf0",S.style.position="fixed",S.style.bottom="5px",S.style.left="5px",S.style.padding=".5em",S.style.borderRadius="5px",S.style.alignItems="center"}function g(S,B){S.setAttribute("width","24"),S.setAttribute("id",B),S.setAttribute("height","24"),S.setAttribute("viewBox","0 0 24 24"),S.setAttribute("fill","none"),S.style.marginLeft="-6px"}function v(){const S=document.createElement("span");return S.style.cursor="pointer",S.style.marginLeft="16px",S.style.fontSize="24px",S.innerHTML=" &times;",S.onclick=()=>{Zg=!0,h()},S}function w(S,B){S.setAttribute("id",B),S.innerText="Learn more",S.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",S.setAttribute("target","__blank"),S.style.paddingLeft="5px",S.style.textDecoration="underline"}function T(){const S=AT(s),B=t("text"),L=document.getElementById(B)||document.createElement("span"),$=t("learnmore"),q=document.getElementById($)||document.createElement("a"),_e=t("preprendIcon"),fe=document.getElementById(_e)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(S.created){const ge=S.element;f(ge),w(q,$);const he=v();g(fe,_e),ge.append(fe,L,q,he),document.body.appendChild(ge)}l?(L.innerText="Preview backend disconnected.",fe.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(fe.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,L.innerText="Preview backend running in this workspace."),L.setAttribute("id",B)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",T):T()}/**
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
 */function Qt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function kT(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Qt())}function PT(){var n;const e=(n=bc())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function CT(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function RT(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function NT(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function DT(){const n=Qt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function bT(){return!PT()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Yv(){try{return typeof indexedDB=="object"}catch{return!1}}function Jv(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",o=self.indexedDB.open(s);o.onsuccess=()=>{o.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},o.onupgradeneeded=()=>{t=!1},o.onerror=()=>{var l;e(((l=o.error)===null||l===void 0?void 0:l.message)||"")}}catch(t){e(t)}})}function xT(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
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
 */const OT="FirebaseError";class Ar extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=OT,Object.setPrototypeOf(this,Ar.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,bs.prototype.create)}}class bs{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},o=`${this.service}/${e}`,l=this.errors[e],h=l?VT(l,s):"Error",f=`${this.serviceName}: ${h} (${o}).`;return new Ar(o,f,s)}}function VT(n,e){return n.replace(LT,(t,s)=>{const o=e[s];return o!=null?String(o):`<${s}?>`})}const LT=/\{\$([^}]+)}/g;function MT(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function As(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const o of t){if(!s.includes(o))return!1;const l=n[o],h=e[o];if(ey(l)&&ey(h)){if(!As(l,h))return!1}else if(l!==h)return!1}for(const o of s)if(!t.includes(o))return!1;return!0}function ey(n){return n!==null&&typeof n=="object"}/**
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
 */function yl(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(o=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(o))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Wa(n){const e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[o,l]=s.split("=");e[decodeURIComponent(o)]=decodeURIComponent(l)}}),e}function Ga(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function FT(n,e){const t=new jT(n,e);return t.subscribe.bind(t)}class jT{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let o;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");UT(e,["next","error","complete"])?o=e:o={next:e,error:t,complete:s},o.next===void 0&&(o.next=Ld),o.error===void 0&&(o.error=Ld),o.complete===void 0&&(o.complete=Ld);const l=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?o.error(this.finalError):o.complete()}catch{}}),this.observers.push(o),l}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function UT(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ld(){}/**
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
 */function it(n){return n&&n._delegate?n._delegate:n}class er{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const ws="[DEFAULT]";/**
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
 */class BT{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new TT;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const o=this.getOrInitializeService({instanceIdentifier:t});o&&s.resolve(o)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),o=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(l){if(o)return null;throw l}else{if(o)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if($T(e))try{this.getOrInitializeService({instanceIdentifier:ws})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(t);try{const l=this.getOrInitializeService({instanceIdentifier:o});s.resolve(l)}catch{}}}}clearInstance(e=ws){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=ws){return this.instances.has(e)}getOptions(e=ws){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const o=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[l,h]of this.instancesDeferred.entries()){const f=this.normalizeInstanceIdentifier(l);s===f&&h.resolve(o)}return o}onInit(e,t){var s;const o=this.normalizeInstanceIdentifier(t),l=(s=this.onInitCallbacks.get(o))!==null&&s!==void 0?s:new Set;l.add(e),this.onInitCallbacks.set(o,l);const h=this.instances.get(o);return h&&e(h,o),()=>{l.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const o of s)try{o(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:zT(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=ws){return this.component?this.component.multipleInstances?e:ws:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function zT(n){return n===ws?void 0:n}function $T(n){return n.instantiationMode==="EAGER"}/**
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
 */class qT{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new BT(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var be;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(be||(be={}));const HT={debug:be.DEBUG,verbose:be.VERBOSE,info:be.INFO,warn:be.WARN,error:be.ERROR,silent:be.SILENT},WT=be.INFO,GT={[be.DEBUG]:"log",[be.VERBOSE]:"log",[be.INFO]:"info",[be.WARN]:"warn",[be.ERROR]:"error"},KT=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),o=GT[e];if(o)console[o](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Of{constructor(e){this.name=e,this._logLevel=WT,this._logHandler=KT,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in be))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?HT[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,be.DEBUG,...e),this._logHandler(this,be.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,be.VERBOSE,...e),this._logHandler(this,be.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,be.INFO,...e),this._logHandler(this,be.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,be.WARN,...e),this._logHandler(this,be.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,be.ERROR,...e),this._logHandler(this,be.ERROR,...e)}}const QT=(n,e)=>e.some(t=>n instanceof t);let ty,ny;function YT(){return ty||(ty=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function JT(){return ny||(ny=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Xv=new WeakMap,nf=new WeakMap,Zv=new WeakMap,Md=new WeakMap,Vf=new WeakMap;function XT(n){const e=new Promise((t,s)=>{const o=()=>{n.removeEventListener("success",l),n.removeEventListener("error",h)},l=()=>{t(Wr(n.result)),o()},h=()=>{s(n.error),o()};n.addEventListener("success",l),n.addEventListener("error",h)});return e.then(t=>{t instanceof IDBCursor&&Xv.set(t,n)}).catch(()=>{}),Vf.set(e,n),e}function ZT(n){if(nf.has(n))return;const e=new Promise((t,s)=>{const o=()=>{n.removeEventListener("complete",l),n.removeEventListener("error",h),n.removeEventListener("abort",h)},l=()=>{t(),o()},h=()=>{s(n.error||new DOMException("AbortError","AbortError")),o()};n.addEventListener("complete",l),n.addEventListener("error",h),n.addEventListener("abort",h)});nf.set(n,e)}let rf={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return nf.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Zv.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Wr(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function eI(n){rf=n(rf)}function tI(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call(Fd(this),e,...t);return Zv.set(s,e.sort?e.sort():[e]),Wr(s)}:JT().includes(n)?function(...e){return n.apply(Fd(this),e),Wr(Xv.get(this))}:function(...e){return Wr(n.apply(Fd(this),e))}}function nI(n){return typeof n=="function"?tI(n):(n instanceof IDBTransaction&&ZT(n),QT(n,YT())?new Proxy(n,rf):n)}function Wr(n){if(n instanceof IDBRequest)return XT(n);if(Md.has(n))return Md.get(n);const e=nI(n);return e!==n&&(Md.set(n,e),Vf.set(e,n)),e}const Fd=n=>Vf.get(n);function xc(n,e,{blocked:t,upgrade:s,blocking:o,terminated:l}={}){const h=indexedDB.open(n,e),f=Wr(h);return s&&h.addEventListener("upgradeneeded",g=>{s(Wr(h.result),g.oldVersion,g.newVersion,Wr(h.transaction),g)}),t&&h.addEventListener("blocked",g=>t(g.oldVersion,g.newVersion,g)),f.then(g=>{l&&g.addEventListener("close",()=>l()),o&&g.addEventListener("versionchange",v=>o(v.oldVersion,v.newVersion,v))}).catch(()=>{}),f}function jd(n,{blocked:e}={}){const t=indexedDB.deleteDatabase(n);return e&&t.addEventListener("blocked",s=>e(s.oldVersion,s)),Wr(t).then(()=>{})}const rI=["get","getKey","getAll","getAllKeys","count"],iI=["put","add","delete","clear"],Ud=new Map;function ry(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ud.get(e))return Ud.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,o=iI.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(o||rI.includes(t)))return;const l=async function(h,...f){const g=this.transaction(h,o?"readwrite":"readonly");let v=g.store;return s&&(v=v.index(f.shift())),(await Promise.all([v[t](...f),o&&g.done]))[0]};return Ud.set(e,l),l}eI(n=>({...n,get:(e,t,s)=>ry(e,t)||n.get(e,t,s),has:(e,t)=>!!ry(e,t)||n.has(e,t)}));/**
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
 */class sI{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(oI(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function oI(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const sf="@firebase/app",iy="0.13.2";/**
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
 */const Kr=new Of("@firebase/app"),aI="@firebase/app-compat",lI="@firebase/analytics-compat",uI="@firebase/analytics",cI="@firebase/app-check-compat",hI="@firebase/app-check",dI="@firebase/auth",fI="@firebase/auth-compat",pI="@firebase/database",mI="@firebase/data-connect",gI="@firebase/database-compat",yI="@firebase/functions",vI="@firebase/functions-compat",_I="@firebase/installations",wI="@firebase/installations-compat",EI="@firebase/messaging",TI="@firebase/messaging-compat",II="@firebase/performance",SI="@firebase/performance-compat",AI="@firebase/remote-config",kI="@firebase/remote-config-compat",PI="@firebase/storage",CI="@firebase/storage-compat",RI="@firebase/firestore",NI="@firebase/ai",DI="@firebase/firestore-compat",bI="firebase",xI="11.10.0";/**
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
 */const of="[DEFAULT]",OI={[sf]:"fire-core",[aI]:"fire-core-compat",[uI]:"fire-analytics",[lI]:"fire-analytics-compat",[hI]:"fire-app-check",[cI]:"fire-app-check-compat",[dI]:"fire-auth",[fI]:"fire-auth-compat",[pI]:"fire-rtdb",[mI]:"fire-data-connect",[gI]:"fire-rtdb-compat",[yI]:"fire-fn",[vI]:"fire-fn-compat",[_I]:"fire-iid",[wI]:"fire-iid-compat",[EI]:"fire-fcm",[TI]:"fire-fcm-compat",[II]:"fire-perf",[SI]:"fire-perf-compat",[AI]:"fire-rc",[kI]:"fire-rc-compat",[PI]:"fire-gcs",[CI]:"fire-gcs-compat",[RI]:"fire-fst",[DI]:"fire-fst-compat",[NI]:"fire-vertex","fire-js":"fire-js",[bI]:"fire-js-all"};/**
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
 */const hc=new Map,VI=new Map,af=new Map;function sy(n,e){try{n.container.addComponent(e)}catch(t){Kr.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Tr(n){const e=n.name;if(af.has(e))return Kr.debug(`There were multiple attempts to register component ${e}.`),!1;af.set(e,n);for(const t of hc.values())sy(t,n);for(const t of VI.values())sy(t,n);return!0}function $o(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function bn(n){return n==null?!1:n.settings!==void 0}/**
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
 */const LI={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Di=new bs("app","Firebase",LI);/**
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
 */class MI{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new er("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Di.create("app-deleted",{appName:this._name})}}/**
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
 */const qo=xI;function e_(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s=Object.assign({name:of,automaticDataCollectionEnabled:!0},e),o=s.name;if(typeof o!="string"||!o)throw Di.create("bad-app-name",{appName:String(o)});if(t||(t=Wv()),!t)throw Di.create("no-options");const l=hc.get(o);if(l){if(As(t,l.options)&&As(s,l.config))return l;throw Di.create("duplicate-app",{appName:o})}const h=new qT(o);for(const g of af.values())h.addComponent(g);const f=new MI(t,s,h);return hc.set(o,f),f}function Lf(n=of){const e=hc.get(n);if(!e&&n===of&&Wv())return e_();if(!e)throw Di.create("no-app",{appName:n});return e}function On(n,e,t){var s;let o=(s=OI[n])!==null&&s!==void 0?s:n;t&&(o+=`-${t}`);const l=o.match(/\s|\//),h=e.match(/\s|\//);if(l||h){const f=[`Unable to register library "${o}" with version "${e}":`];l&&f.push(`library name "${o}" contains illegal characters (whitespace or "/")`),l&&h&&f.push("and"),h&&f.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Kr.warn(f.join(" "));return}Tr(new er(`${o}-version`,()=>({library:o,version:e}),"VERSION"))}/**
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
 */const FI="firebase-heartbeat-database",jI=1,sl="firebase-heartbeat-store";let Bd=null;function t_(){return Bd||(Bd=xc(FI,jI,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(sl)}catch(t){console.warn(t)}}}}).catch(n=>{throw Di.create("idb-open",{originalErrorMessage:n.message})})),Bd}async function UI(n){try{const t=(await t_()).transaction(sl),s=await t.objectStore(sl).get(n_(n));return await t.done,s}catch(e){if(e instanceof Ar)Kr.warn(e.message);else{const t=Di.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Kr.warn(t.message)}}}async function oy(n,e){try{const s=(await t_()).transaction(sl,"readwrite");await s.objectStore(sl).put(e,n_(n)),await s.done}catch(t){if(t instanceof Ar)Kr.warn(t.message);else{const s=Di.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Kr.warn(s.message)}}}function n_(n){return`${n.name}!${n.options.appId}`}/**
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
 */const BI=1024,zI=30;class $I{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new HI(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const o=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),l=ay();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===l||this._heartbeatsCache.heartbeats.some(h=>h.date===l))return;if(this._heartbeatsCache.heartbeats.push({date:l,agent:o}),this._heartbeatsCache.heartbeats.length>zI){const h=WI(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(h,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){Kr.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=ay(),{heartbeatsToSend:s,unsentEntries:o}=qI(this._heartbeatsCache.heartbeats),l=cc(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,o.length>0?(this._heartbeatsCache.heartbeats=o,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),l}catch(t){return Kr.warn(t),""}}}function ay(){return new Date().toISOString().substring(0,10)}function qI(n,e=BI){const t=[];let s=n.slice();for(const o of n){const l=t.find(h=>h.agent===o.agent);if(l){if(l.dates.push(o.date),ly(t)>e){l.dates.pop();break}}else if(t.push({agent:o.agent,dates:[o.date]}),ly(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class HI{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Yv()?Jv().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await UI(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const o=await this.read();return oy(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:o.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const o=await this.read();return oy(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:o.lastSentHeartbeatDate,heartbeats:[...o.heartbeats,...e.heartbeats]})}else return}}function ly(n){return cc(JSON.stringify({version:2,heartbeats:n})).length}function WI(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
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
 */function GI(n){Tr(new er("platform-logger",e=>new sI(e),"PRIVATE")),Tr(new er("heartbeat",e=>new $I(e),"PRIVATE")),On(sf,iy,n),On(sf,iy,"esm2017"),On("fire-js","")}GI("");var KI="firebase",QI="11.10.0";/**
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
 */On(KI,QI,"app");function Mf(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var o=0,s=Object.getOwnPropertySymbols(n);o<s.length;o++)e.indexOf(s[o])<0&&Object.prototype.propertyIsEnumerable.call(n,s[o])&&(t[s[o]]=n[s[o]]);return t}function r_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const YI=r_,i_=new bs("auth","Firebase",r_());/**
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
 */const dc=new Of("@firebase/auth");function JI(n,...e){dc.logLevel<=be.WARN&&dc.warn(`Auth (${qo}): ${n}`,...e)}function Zu(n,...e){dc.logLevel<=be.ERROR&&dc.error(`Auth (${qo}): ${n}`,...e)}/**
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
 */function tr(n,...e){throw Ff(n,...e)}function gr(n,...e){return Ff(n,...e)}function s_(n,e,t){const s=Object.assign(Object.assign({},YI()),{[e]:t});return new bs("auth","Firebase",s).create(e,{appName:n.name})}function Gr(n){return s_(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Ff(n,...e){if(typeof n!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return i_.create(n,...e)}function we(n,e,...t){if(!n)throw Ff(e,...t)}function qr(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Zu(e),new Error(e)}function Qr(n,e){n||qr(e)}/**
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
 */function lf(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function XI(){return uy()==="http:"||uy()==="https:"}function uy(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function ZI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(XI()||RT()||"connection"in navigator)?navigator.onLine:!0}function eS(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class vl{constructor(e,t){this.shortDelay=e,this.longDelay=t,Qr(t>e,"Short delay should be less than long delay!"),this.isMobile=kT()||NT()}get(){return ZI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function jf(n,e){Qr(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class o_{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;qr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;qr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;qr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const tS={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const nS=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],rS=new vl(3e4,6e4);function $i(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function qi(n,e,t,s,o={}){return a_(n,o,async()=>{let l={},h={};s&&(e==="GET"?h=s:l={body:JSON.stringify(s)});const f=yl(Object.assign({key:n.config.apiKey},h)).slice(1),g=await n._getAdditionalHeaders();g["Content-Type"]="application/json",n.languageCode&&(g["X-Firebase-Locale"]=n.languageCode);const v=Object.assign({method:e,headers:g},l);return CT()||(v.referrerPolicy="no-referrer"),n.emulatorConfig&&zo(n.emulatorConfig.host)&&(v.credentials="include"),o_.fetch()(await l_(n,n.config.apiHost,t,f),v)})}async function a_(n,e,t){n._canInitEmulator=!1;const s=Object.assign(Object.assign({},tS),e);try{const o=new sS(n),l=await Promise.race([t(),o.promise]);o.clearNetworkTimeout();const h=await l.json();if("needConfirmation"in h)throw Wu(n,"account-exists-with-different-credential",h);if(l.ok&&!("errorMessage"in h))return h;{const f=l.ok?h.errorMessage:h.error.message,[g,v]=f.split(" : ");if(g==="FEDERATED_USER_ID_ALREADY_LINKED")throw Wu(n,"credential-already-in-use",h);if(g==="EMAIL_EXISTS")throw Wu(n,"email-already-in-use",h);if(g==="USER_DISABLED")throw Wu(n,"user-disabled",h);const w=s[g]||g.toLowerCase().replace(/[_\s]+/g,"-");if(v)throw s_(n,w,v);tr(n,w)}}catch(o){if(o instanceof Ar)throw o;tr(n,"network-request-failed",{message:String(o)})}}async function _l(n,e,t,s,o={}){const l=await qi(n,e,t,s,o);return"mfaPendingCredential"in l&&tr(n,"multi-factor-auth-required",{_serverResponse:l}),l}async function l_(n,e,t,s){const o=`${e}${t}?${s}`,l=n,h=l.config.emulator?jf(n.config,o):`${n.config.apiScheme}://${o}`;return nS.includes(t)&&(await l._persistenceManagerAvailable,l._getPersistenceType()==="COOKIE")?l._getPersistence()._getFinalTarget(h).toString():h}function iS(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class sS{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(gr(this.auth,"network-request-failed")),rS.get())})}}function Wu(n,e,t){const s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const o=gr(n,e,s);return o.customData._tokenResponse=t,o}function cy(n){return n!==void 0&&n.enterprise!==void 0}class oS{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return iS(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function aS(n,e){return qi(n,"GET","/v2/recaptchaConfig",$i(n,e))}/**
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
 */async function lS(n,e){return qi(n,"POST","/v1/accounts:delete",e)}async function fc(n,e){return qi(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Za(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function uS(n,e=!1){const t=it(n),s=await t.getIdToken(e),o=Uf(s);we(o&&o.exp&&o.auth_time&&o.iat,t.auth,"internal-error");const l=typeof o.firebase=="object"?o.firebase:void 0,h=l==null?void 0:l.sign_in_provider;return{claims:o,token:s,authTime:Za(zd(o.auth_time)),issuedAtTime:Za(zd(o.iat)),expirationTime:Za(zd(o.exp)),signInProvider:h||null,signInSecondFactor:(l==null?void 0:l.sign_in_second_factor)||null}}function zd(n){return Number(n)*1e3}function Uf(n){const[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return Zu("JWT malformed, contained fewer than 3 sections"),null;try{const o=qv(t);return o?JSON.parse(o):(Zu("Failed to decode base64 JWT payload"),null)}catch(o){return Zu("Caught error parsing JWT payload as JSON",o==null?void 0:o.toString()),null}}function hy(n){const e=Uf(n);return we(e,"internal-error"),we(typeof e.exp<"u","internal-error"),we(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function ol(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof Ar&&cS(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function cS({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class hS{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const o=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,o)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class uf{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Za(this.lastLoginAt),this.creationTime=Za(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function pc(n){var e;const t=n.auth,s=await n.getIdToken(),o=await ol(n,fc(t,{idToken:s}));we(o==null?void 0:o.users.length,t,"internal-error");const l=o.users[0];n._notifyReloadListener(l);const h=!((e=l.providerUserInfo)===null||e===void 0)&&e.length?u_(l.providerUserInfo):[],f=fS(n.providerData,h),g=n.isAnonymous,v=!(n.email&&l.passwordHash)&&!(f!=null&&f.length),w=g?v:!1,T={uid:l.localId,displayName:l.displayName||null,photoURL:l.photoUrl||null,email:l.email||null,emailVerified:l.emailVerified||!1,phoneNumber:l.phoneNumber||null,tenantId:l.tenantId||null,providerData:f,metadata:new uf(l.createdAt,l.lastLoginAt),isAnonymous:w};Object.assign(n,T)}async function dS(n){const e=it(n);await pc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function fS(n,e){return[...n.filter(s=>!e.some(o=>o.providerId===s.providerId)),...e]}function u_(n){return n.map(e=>{var{providerId:t}=e,s=Mf(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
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
 */async function pS(n,e){const t=await a_(n,{},async()=>{const s=yl({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:o,apiKey:l}=n.config,h=await l_(n,o,"/v1/token",`key=${l}`),f=await n._getAdditionalHeaders();f["Content-Type"]="application/x-www-form-urlencoded";const g={method:"POST",headers:f,body:s};return n.emulatorConfig&&zo(n.emulatorConfig.host)&&(g.credentials="include"),o_.fetch()(h,g)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function mS(n,e){return qi(n,"POST","/v2/accounts:revokeToken",$i(n,e))}/**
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
 */class bo{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){we(e.idToken,"internal-error"),we(typeof e.idToken<"u","internal-error"),we(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):hy(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){we(e.length!==0,"internal-error");const t=hy(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(we(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:o,expiresIn:l}=await pS(e,t);this.updateTokensAndExpiration(s,o,Number(l))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:o,expirationTime:l}=t,h=new bo;return s&&(we(typeof s=="string","internal-error",{appName:e}),h.refreshToken=s),o&&(we(typeof o=="string","internal-error",{appName:e}),h.accessToken=o),l&&(we(typeof l=="number","internal-error",{appName:e}),h.expirationTime=l),h}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new bo,this.toJSON())}_performRefresh(){return qr("not implemented")}}/**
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
 */function Si(n,e){we(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Zn{constructor(e){var{uid:t,auth:s,stsTokenManager:o}=e,l=Mf(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new hS(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=o,this.accessToken=o.accessToken,this.displayName=l.displayName||null,this.email=l.email||null,this.emailVerified=l.emailVerified||!1,this.phoneNumber=l.phoneNumber||null,this.photoURL=l.photoURL||null,this.isAnonymous=l.isAnonymous||!1,this.tenantId=l.tenantId||null,this.providerData=l.providerData?[...l.providerData]:[],this.metadata=new uf(l.createdAt||void 0,l.lastLoginAt||void 0)}async getIdToken(e){const t=await ol(this,this.stsTokenManager.getToken(this.auth,e));return we(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return uS(this,e)}reload(){return dS(this)}_assign(e){this!==e&&(we(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Zn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){we(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await pc(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(bn(this.auth.app))return Promise.reject(Gr(this.auth));const e=await this.getIdToken();return await ol(this,lS(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,o,l,h,f,g,v,w;const T=(s=t.displayName)!==null&&s!==void 0?s:void 0,S=(o=t.email)!==null&&o!==void 0?o:void 0,B=(l=t.phoneNumber)!==null&&l!==void 0?l:void 0,L=(h=t.photoURL)!==null&&h!==void 0?h:void 0,$=(f=t.tenantId)!==null&&f!==void 0?f:void 0,q=(g=t._redirectEventId)!==null&&g!==void 0?g:void 0,_e=(v=t.createdAt)!==null&&v!==void 0?v:void 0,fe=(w=t.lastLoginAt)!==null&&w!==void 0?w:void 0,{uid:ge,emailVerified:he,isAnonymous:Te,providerData:me,stsTokenManager:N}=t;we(ge&&N,e,"internal-error");const A=bo.fromJSON(this.name,N);we(typeof ge=="string",e,"internal-error"),Si(T,e.name),Si(S,e.name),we(typeof he=="boolean",e,"internal-error"),we(typeof Te=="boolean",e,"internal-error"),Si(B,e.name),Si(L,e.name),Si($,e.name),Si(q,e.name),Si(_e,e.name),Si(fe,e.name);const C=new Zn({uid:ge,auth:e,email:S,emailVerified:he,displayName:T,isAnonymous:Te,photoURL:L,phoneNumber:B,tenantId:$,stsTokenManager:A,createdAt:_e,lastLoginAt:fe});return me&&Array.isArray(me)&&(C.providerData=me.map(D=>Object.assign({},D))),q&&(C._redirectEventId=q),C}static async _fromIdTokenResponse(e,t,s=!1){const o=new bo;o.updateFromServerResponse(t);const l=new Zn({uid:t.localId,auth:e,stsTokenManager:o,isAnonymous:s});return await pc(l),l}static async _fromGetAccountInfoResponse(e,t,s){const o=t.users[0];we(o.localId!==void 0,"internal-error");const l=o.providerUserInfo!==void 0?u_(o.providerUserInfo):[],h=!(o.email&&o.passwordHash)&&!(l!=null&&l.length),f=new bo;f.updateFromIdToken(s);const g=new Zn({uid:o.localId,auth:e,stsTokenManager:f,isAnonymous:h}),v={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:l,metadata:new uf(o.createdAt,o.lastLoginAt),isAnonymous:!(o.email&&o.passwordHash)&&!(l!=null&&l.length)};return Object.assign(g,v),g}}/**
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
 */const dy=new Map;function Hr(n){Qr(n instanceof Function,"Expected a class definition");let e=dy.get(n);return e?(Qr(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,dy.set(n,e),e)}/**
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
 */class c_{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}c_.type="NONE";const fy=c_;/**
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
 */function ec(n,e,t){return`firebase:${n}:${e}:${t}`}class xo{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;const{config:o,name:l}=this.auth;this.fullUserKey=ec(this.userKey,o.apiKey,l),this.fullPersistenceKey=ec("persistence",o.apiKey,l),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await fc(this.auth,{idToken:e}).catch(()=>{});return t?Zn._fromGetAccountInfoResponse(this.auth,t,e):null}return Zn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new xo(Hr(fy),e,s);const o=(await Promise.all(t.map(async v=>{if(await v._isAvailable())return v}))).filter(v=>v);let l=o[0]||Hr(fy);const h=ec(s,e.config.apiKey,e.name);let f=null;for(const v of t)try{const w=await v._get(h);if(w){let T;if(typeof w=="string"){const S=await fc(e,{idToken:w}).catch(()=>{});if(!S)break;T=await Zn._fromGetAccountInfoResponse(e,S,w)}else T=Zn._fromJSON(e,w);v!==l&&(f=T),l=v;break}}catch{}const g=o.filter(v=>v._shouldAllowMigration);return!l._shouldAllowMigration||!g.length?new xo(l,e,s):(l=g[0],f&&await l._set(h,f.toJSON()),await Promise.all(t.map(async v=>{if(v!==l)try{await v._remove(h)}catch{}})),new xo(l,e,s))}}/**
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
 */function py(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(p_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(h_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(g_(e))return"Blackberry";if(y_(e))return"Webos";if(d_(e))return"Safari";if((e.includes("chrome/")||f_(e))&&!e.includes("edge/"))return"Chrome";if(m_(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function h_(n=Qt()){return/firefox\//i.test(n)}function d_(n=Qt()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function f_(n=Qt()){return/crios\//i.test(n)}function p_(n=Qt()){return/iemobile/i.test(n)}function m_(n=Qt()){return/android/i.test(n)}function g_(n=Qt()){return/blackberry/i.test(n)}function y_(n=Qt()){return/webos/i.test(n)}function Bf(n=Qt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function gS(n=Qt()){var e;return Bf(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function yS(){return DT()&&document.documentMode===10}function v_(n=Qt()){return Bf(n)||m_(n)||y_(n)||g_(n)||/windows phone/i.test(n)||p_(n)}/**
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
 */function __(n,e=[]){let t;switch(n){case"Browser":t=py(Qt());break;case"Worker":t=`${py(Qt())}-${n}`;break;default:t=n}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${qo}/${s}`}/**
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
 */class vS{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=l=>new Promise((h,f)=>{try{const g=e(l);h(g)}catch(g){f(g)}});s.onAbort=t,this.queue.push(s);const o=this.queue.length-1;return()=>{this.queue[o]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const o of t)try{o()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function _S(n,e={}){return qi(n,"GET","/v2/passwordPolicy",$i(n,e))}/**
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
 */const wS=6;class ES{constructor(e){var t,s,o,l;const h=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=h.minPasswordLength)!==null&&t!==void 0?t:wS,h.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=h.maxPasswordLength),h.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=h.containsLowercaseCharacter),h.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=h.containsUppercaseCharacter),h.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=h.containsNumericCharacter),h.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=h.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(o=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&o!==void 0?o:"",this.forceUpgradeOnSignin=(l=e.forceUpgradeOnSignin)!==null&&l!==void 0?l:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,o,l,h,f;const g={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,g),this.validatePasswordCharacterOptions(e,g),g.isValid&&(g.isValid=(t=g.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),g.isValid&&(g.isValid=(s=g.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),g.isValid&&(g.isValid=(o=g.containsLowercaseLetter)!==null&&o!==void 0?o:!0),g.isValid&&(g.isValid=(l=g.containsUppercaseLetter)!==null&&l!==void 0?l:!0),g.isValid&&(g.isValid=(h=g.containsNumericCharacter)!==null&&h!==void 0?h:!0),g.isValid&&(g.isValid=(f=g.containsNonAlphanumericCharacter)!==null&&f!==void 0?f:!0),g}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,o=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),o&&(t.meetsMaxPasswordLength=e.length<=o)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let o=0;o<e.length;o++)s=e.charAt(o),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,o,l){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=o)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=l))}}/**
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
 */class TS{constructor(e,t,s,o){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=o,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new my(this),this.idTokenSubscription=new my(this),this.beforeStateQueue=new vS(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=i_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=o.sdkClientVersion,this._persistenceManagerAvailable=new Promise(l=>this._resolvePersistenceManagerAvailable=l)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Hr(t)),this._initializationPromise=this.queue(async()=>{var s,o,l;if(!this._deleted&&(this.persistenceManager=await xo.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((o=this._popupRedirectResolver)===null||o===void 0)&&o._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((l=this.currentUser)===null||l===void 0?void 0:l.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await fc(this,{idToken:e}),s=await Zn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(bn(this.app)){const h=this.app.settings.authIdToken;return h?new Promise(f=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(h).then(f,f))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let o=s,l=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const h=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,f=o==null?void 0:o._redirectEventId,g=await this.tryRedirectSignIn(e);(!h||h===f)&&(g!=null&&g.user)&&(o=g.user,l=!0)}if(!o)return this.directlySetCurrentUser(null);if(!o._redirectEventId){if(l)try{await this.beforeStateQueue.runMiddleware(o)}catch(h){o=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(h))}return o?this.reloadAndSetCurrentUserOrClear(o):this.directlySetCurrentUser(null)}return we(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===o._redirectEventId?this.directlySetCurrentUser(o):this.reloadAndSetCurrentUserOrClear(o)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await pc(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=eS()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(bn(this.app))return Promise.reject(Gr(this));const t=e?it(e):null;return t&&we(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&we(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return bn(this.app)?Promise.reject(Gr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return bn(this.app)?Promise.reject(Gr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Hr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await _S(this),t=new ES(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new bs("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await mS(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Hr(e)||this._popupRedirectResolver;we(t,this,"argument-error"),this.redirectPersistenceManager=await xo.create(this,[Hr(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,o){if(this._deleted)return()=>{};const l=typeof t=="function"?t:t.next.bind(t);let h=!1;const f=this._isInitialized?Promise.resolve():this._initializationPromise;if(we(f,this,"internal-error"),f.then(()=>{h||l(this.currentUser)}),typeof t=="function"){const g=e.addObserver(t,s,o);return()=>{h=!0,g()}}else{const g=e.addObserver(t);return()=>{h=!0,g()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return we(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=__(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);const o=await this._getAppCheckToken();return o&&(t["X-Firebase-AppCheck"]=o),t}async _getAppCheckToken(){var e;if(bn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&JI(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function xs(n){return it(n)}class my{constructor(e){this.auth=e,this.observer=null,this.addObserver=FT(t=>this.observer=t)}get next(){return we(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Oc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function IS(n){Oc=n}function w_(n){return Oc.loadJS(n)}function SS(){return Oc.recaptchaEnterpriseScript}function AS(){return Oc.gapiScript}function kS(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class PS{constructor(){this.enterprise=new CS}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class CS{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const RS="recaptcha-enterprise",E_="NO_RECAPTCHA";class NS{constructor(e){this.type=RS,this.auth=xs(e)}async verify(e="verify",t=!1){async function s(l){if(!t){if(l.tenantId==null&&l._agentRecaptchaConfig!=null)return l._agentRecaptchaConfig.siteKey;if(l.tenantId!=null&&l._tenantRecaptchaConfigs[l.tenantId]!==void 0)return l._tenantRecaptchaConfigs[l.tenantId].siteKey}return new Promise(async(h,f)=>{aS(l,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(g=>{if(g.recaptchaKey===void 0)f(new Error("recaptcha Enterprise site key undefined"));else{const v=new oS(g);return l.tenantId==null?l._agentRecaptchaConfig=v:l._tenantRecaptchaConfigs[l.tenantId]=v,h(v.siteKey)}}).catch(g=>{f(g)})})}function o(l,h,f){const g=window.grecaptcha;cy(g)?g.enterprise.ready(()=>{g.enterprise.execute(l,{action:e}).then(v=>{h(v)}).catch(()=>{h(E_)})}):f(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new PS().execute("siteKey",{action:"verify"}):new Promise((l,h)=>{s(this.auth).then(f=>{if(!t&&cy(window.grecaptcha))o(f,l,h);else{if(typeof window>"u"){h(new Error("RecaptchaVerifier is only supported in browser"));return}let g=SS();g.length!==0&&(g+=f),w_(g).then(()=>{o(f,l,h)}).catch(v=>{h(v)})}}).catch(f=>{h(f)})})}}async function gy(n,e,t,s=!1,o=!1){const l=new NS(n);let h;if(o)h=E_;else try{h=await l.verify(t)}catch{h=await l.verify(t,!0)}const f=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in f){const g=f.phoneEnrollmentInfo.phoneNumber,v=f.phoneEnrollmentInfo.recaptchaToken;Object.assign(f,{phoneEnrollmentInfo:{phoneNumber:g,recaptchaToken:v,captchaResponse:h,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in f){const g=f.phoneSignInInfo.recaptchaToken;Object.assign(f,{phoneSignInInfo:{recaptchaToken:g,captchaResponse:h,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return f}return s?Object.assign(f,{captchaResp:h}):Object.assign(f,{captchaResponse:h}),Object.assign(f,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(f,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),f}async function cf(n,e,t,s,o){var l;if(!((l=n._getRecaptchaConfig())===null||l===void 0)&&l.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const h=await gy(n,e,t,t==="getOobCode");return s(n,h)}else return s(n,e).catch(async h=>{if(h.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const f=await gy(n,e,t,t==="getOobCode");return s(n,f)}else return Promise.reject(h)})}/**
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
 */function DS(n,e){const t=$o(n,"auth");if(t.isInitialized()){const o=t.getImmediate(),l=t.getOptions();if(As(l,e??{}))return o;tr(o,"already-initialized")}return t.initialize({options:e})}function bS(n,e){const t=(e==null?void 0:e.persistence)||[],s=(Array.isArray(t)?t:[t]).map(Hr);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function xS(n,e,t){const s=xs(n);we(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const o=!1,l=T_(e),{host:h,port:f}=OS(e),g=f===null?"":`:${f}`,v={url:`${l}//${h}${g}/`},w=Object.freeze({host:h,port:f,protocol:l.replace(":",""),options:Object.freeze({disableWarnings:o})});if(!s._canInitEmulator){we(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),we(As(v,s.config.emulator)&&As(w,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=v,s.emulatorConfig=w,s.settings.appVerificationDisabledForTesting=!0,zo(h)?(Kv(`${l}//${h}${g}`),Qv("Auth",!0)):VS()}function T_(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function OS(n){const e=T_(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",o=/^(\[[^\]]+\])(:|$)/.exec(s);if(o){const l=o[1];return{host:l,port:yy(s.substr(l.length+1))}}else{const[l,h]=s.split(":");return{host:l,port:yy(h)}}}function yy(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function VS(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class zf{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return qr("not implemented")}_getIdTokenResponse(e){return qr("not implemented")}_linkToIdToken(e,t){return qr("not implemented")}_getReauthenticationResolver(e){return qr("not implemented")}}async function LS(n,e){return qi(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function MS(n,e){return _l(n,"POST","/v1/accounts:signInWithPassword",$i(n,e))}/**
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
 */async function FS(n,e){return _l(n,"POST","/v1/accounts:signInWithEmailLink",$i(n,e))}async function jS(n,e){return _l(n,"POST","/v1/accounts:signInWithEmailLink",$i(n,e))}/**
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
 */class al extends zf{constructor(e,t,s,o=null){super("password",s),this._email=e,this._password=t,this._tenantId=o}static _fromEmailAndPassword(e,t){return new al(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new al(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return cf(e,t,"signInWithPassword",MS);case"emailLink":return FS(e,{email:this._email,oobCode:this._password});default:tr(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return cf(e,s,"signUpPassword",LS);case"emailLink":return jS(e,{idToken:t,email:this._email,oobCode:this._password});default:tr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function Oo(n,e){return _l(n,"POST","/v1/accounts:signInWithIdp",$i(n,e))}/**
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
 */const US="http://localhost";class ks extends zf{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new ks(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):tr("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:o}=t,l=Mf(t,["providerId","signInMethod"]);if(!s||!o)return null;const h=new ks(s,o);return h.idToken=l.idToken||void 0,h.accessToken=l.accessToken||void 0,h.secret=l.secret,h.nonce=l.nonce,h.pendingToken=l.pendingToken||null,h}_getIdTokenResponse(e){const t=this.buildRequest();return Oo(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,Oo(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Oo(e,t)}buildRequest(){const e={requestUri:US,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=yl(t)}return e}}/**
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
 */function BS(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function zS(n){const e=Wa(Ga(n)).link,t=e?Wa(Ga(e)).deep_link_id:null,s=Wa(Ga(n)).deep_link_id;return(s?Wa(Ga(s)).link:null)||s||t||e||n}class $f{constructor(e){var t,s,o,l,h,f;const g=Wa(Ga(e)),v=(t=g.apiKey)!==null&&t!==void 0?t:null,w=(s=g.oobCode)!==null&&s!==void 0?s:null,T=BS((o=g.mode)!==null&&o!==void 0?o:null);we(v&&w&&T,"argument-error"),this.apiKey=v,this.operation=T,this.code=w,this.continueUrl=(l=g.continueUrl)!==null&&l!==void 0?l:null,this.languageCode=(h=g.lang)!==null&&h!==void 0?h:null,this.tenantId=(f=g.tenantId)!==null&&f!==void 0?f:null}static parseLink(e){const t=zS(e);try{return new $f(t)}catch{return null}}}/**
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
 */class Ho{constructor(){this.providerId=Ho.PROVIDER_ID}static credential(e,t){return al._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const s=$f.parseLink(t);return we(s,"argument-error"),al._fromEmailAndCode(e,s.code,s.tenantId)}}Ho.PROVIDER_ID="password";Ho.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Ho.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class I_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class wl extends I_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Ai extends wl{constructor(){super("facebook.com")}static credential(e){return ks._fromParams({providerId:Ai.PROVIDER_ID,signInMethod:Ai.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ai.credentialFromTaggedObject(e)}static credentialFromError(e){return Ai.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ai.credential(e.oauthAccessToken)}catch{return null}}}Ai.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ai.PROVIDER_ID="facebook.com";/**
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
 */class ki extends wl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ks._fromParams({providerId:ki.PROVIDER_ID,signInMethod:ki.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return ki.credentialFromTaggedObject(e)}static credentialFromError(e){return ki.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return ki.credential(t,s)}catch{return null}}}ki.GOOGLE_SIGN_IN_METHOD="google.com";ki.PROVIDER_ID="google.com";/**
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
 */class Pi extends wl{constructor(){super("github.com")}static credential(e){return ks._fromParams({providerId:Pi.PROVIDER_ID,signInMethod:Pi.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Pi.credentialFromTaggedObject(e)}static credentialFromError(e){return Pi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Pi.credential(e.oauthAccessToken)}catch{return null}}}Pi.GITHUB_SIGN_IN_METHOD="github.com";Pi.PROVIDER_ID="github.com";/**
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
 */class Ci extends wl{constructor(){super("twitter.com")}static credential(e,t){return ks._fromParams({providerId:Ci.PROVIDER_ID,signInMethod:Ci.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Ci.credentialFromTaggedObject(e)}static credentialFromError(e){return Ci.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return Ci.credential(t,s)}catch{return null}}}Ci.TWITTER_SIGN_IN_METHOD="twitter.com";Ci.PROVIDER_ID="twitter.com";/**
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
 */async function $S(n,e){return _l(n,"POST","/v1/accounts:signUp",$i(n,e))}/**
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
 */class Ps{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,o=!1){const l=await Zn._fromIdTokenResponse(e,s,o),h=vy(s);return new Ps({user:l,providerId:h,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const o=vy(s);return new Ps({user:e,providerId:o,_tokenResponse:s,operationType:t})}}function vy(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class mc extends Ar{constructor(e,t,s,o){var l;super(t.code,t.message),this.operationType=s,this.user=o,Object.setPrototypeOf(this,mc.prototype),this.customData={appName:e.name,tenantId:(l=e.tenantId)!==null&&l!==void 0?l:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,o){return new mc(e,t,s,o)}}function S_(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(l=>{throw l.code==="auth/multi-factor-auth-required"?mc._fromErrorAndOperation(n,l,e,s):l})}async function qS(n,e,t=!1){const s=await ol(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Ps._forOperation(n,"link",s)}/**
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
 */async function HS(n,e,t=!1){const{auth:s}=n;if(bn(s.app))return Promise.reject(Gr(s));const o="reauthenticate";try{const l=await ol(n,S_(s,o,e,n),t);we(l.idToken,s,"internal-error");const h=Uf(l.idToken);we(h,s,"internal-error");const{sub:f}=h;return we(n.uid===f,s,"user-mismatch"),Ps._forOperation(n,o,l)}catch(l){throw(l==null?void 0:l.code)==="auth/user-not-found"&&tr(s,"user-mismatch"),l}}/**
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
 */async function A_(n,e,t=!1){if(bn(n.app))return Promise.reject(Gr(n));const s="signIn",o=await S_(n,s,e),l=await Ps._fromIdTokenResponse(n,s,o);return t||await n._updateCurrentUser(l.user),l}async function WS(n,e){return A_(xs(n),e)}/**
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
 */async function k_(n){const e=xs(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function P_(n,e,t){if(bn(n.app))return Promise.reject(Gr(n));const s=xs(n),h=await cf(s,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",$S).catch(g=>{throw g.code==="auth/password-does-not-meet-requirements"&&k_(n),g}),f=await Ps._fromIdTokenResponse(s,"signIn",h);return await s._updateCurrentUser(f.user),f}function C_(n,e,t){return bn(n.app)?Promise.reject(Gr(n)):WS(it(n),Ho.credential(e,t)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&k_(n),s})}function GS(n,e,t,s){return it(n).onIdTokenChanged(e,t,s)}function KS(n,e,t){return it(n).beforeAuthStateChanged(e,t)}function QS(n,e,t,s){return it(n).onAuthStateChanged(e,t,s)}function qf(n){return it(n).signOut()}const gc="__sak";/**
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
 */class R_{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(gc,"1"),this.storage.removeItem(gc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const YS=1e3,JS=10;class N_ extends R_{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=v_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),o=this.localCache[t];s!==o&&e(t,o,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((h,f,g)=>{this.notifyListeners(h,g)});return}const s=e.key;t?this.detachListener():this.stopPolling();const o=()=>{const h=this.storage.getItem(s);!t&&this.localCache[s]===h||this.notifyListeners(s,h)},l=this.storage.getItem(s);yS()&&l!==e.newValue&&e.newValue!==e.oldValue?setTimeout(o,JS):o()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const o of Array.from(s))o(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},YS)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}N_.type="LOCAL";const XS=N_;/**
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
 */class D_ extends R_{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}D_.type="SESSION";const b_=D_;/**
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
 */function ZS(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class Vc{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(o=>o.isListeningto(e));if(t)return t;const s=new Vc(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:o,data:l}=t.data,h=this.handlersMap[o];if(!(h!=null&&h.size))return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:o});const f=Array.from(h).map(async v=>v(t.origin,l)),g=await ZS(f);t.ports[0].postMessage({status:"done",eventId:s,eventType:o,response:g})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Vc.receivers=[];/**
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
 */function Hf(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class e1{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const o=typeof MessageChannel<"u"?new MessageChannel:null;if(!o)throw new Error("connection_unavailable");let l,h;return new Promise((f,g)=>{const v=Hf("",20);o.port1.start();const w=setTimeout(()=>{g(new Error("unsupported_event"))},s);h={messageChannel:o,onMessage(T){const S=T;if(S.data.eventId===v)switch(S.data.status){case"ack":clearTimeout(w),l=setTimeout(()=>{g(new Error("timeout"))},3e3);break;case"done":clearTimeout(l),f(S.data.response);break;default:clearTimeout(w),clearTimeout(l),g(new Error("invalid_response"));break}}},this.handlers.add(h),o.port1.addEventListener("message",h.onMessage),this.target.postMessage({eventType:e,eventId:v,data:t},[o.port2])}).finally(()=>{h&&this.removeMessageHandler(h)})}}/**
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
 */function yr(){return window}function t1(n){yr().location.href=n}/**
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
 */function x_(){return typeof yr().WorkerGlobalScope<"u"&&typeof yr().importScripts=="function"}async function n1(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function r1(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function i1(){return x_()?self:null}/**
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
 */const O_="firebaseLocalStorageDb",s1=1,yc="firebaseLocalStorage",V_="fbase_key";class El{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Lc(n,e){return n.transaction([yc],e?"readwrite":"readonly").objectStore(yc)}function o1(){const n=indexedDB.deleteDatabase(O_);return new El(n).toPromise()}function hf(){const n=indexedDB.open(O_,s1);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const s=n.result;try{s.createObjectStore(yc,{keyPath:V_})}catch(o){t(o)}}),n.addEventListener("success",async()=>{const s=n.result;s.objectStoreNames.contains(yc)?e(s):(s.close(),await o1(),e(await hf()))})})}async function _y(n,e,t){const s=Lc(n,!0).put({[V_]:e,value:t});return new El(s).toPromise()}async function a1(n,e){const t=Lc(n,!1).get(e),s=await new El(t).toPromise();return s===void 0?null:s.value}function wy(n,e){const t=Lc(n,!0).delete(e);return new El(t).toPromise()}const l1=800,u1=3;class L_{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await hf(),this.db)}async _withRetries(e){let t=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(t++>u1)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return x_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Vc._getInstance(i1()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await n1(),!this.activeServiceWorker)return;this.sender=new e1(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||r1()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await hf();return await _y(e,gc,"1"),await wy(e,gc),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>_y(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(s=>a1(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>wy(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(o=>{const l=Lc(o,!1).getAll();return new El(l).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],s=new Set;if(e.length!==0)for(const{fbase_key:o,value:l}of e)s.add(o),JSON.stringify(this.localCache[o])!==JSON.stringify(l)&&(this.notifyListeners(o,l),t.push(o));for(const o of Object.keys(this.localCache))this.localCache[o]&&!s.has(o)&&(this.notifyListeners(o,null),t.push(o));return t}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const o of Array.from(s))o(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),l1)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}L_.type="LOCAL";const c1=L_;new vl(3e4,6e4);/**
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
 */function h1(n,e){return e?Hr(e):(we(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Wf extends zf{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Oo(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Oo(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Oo(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function d1(n){return A_(n.auth,new Wf(n),n.bypassAuthState)}function f1(n){const{auth:e,user:t}=n;return we(t,e,"internal-error"),HS(t,new Wf(n),n.bypassAuthState)}async function p1(n){const{auth:e,user:t}=n;return we(t,e,"internal-error"),qS(t,new Wf(n),n.bypassAuthState)}/**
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
 */class M_{constructor(e,t,s,o,l=!1){this.auth=e,this.resolver=s,this.user=o,this.bypassAuthState=l,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:s,postBody:o,tenantId:l,error:h,type:f}=e;if(h){this.reject(h);return}const g={auth:this.auth,requestUri:t,sessionId:s,tenantId:l||void 0,postBody:o||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(f)(g))}catch(v){this.reject(v)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return d1;case"linkViaPopup":case"linkViaRedirect":return p1;case"reauthViaPopup":case"reauthViaRedirect":return f1;default:tr(this.auth,"internal-error")}}resolve(e){Qr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Qr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const m1=new vl(2e3,1e4);class No extends M_{constructor(e,t,s,o,l){super(e,t,o,l),this.provider=s,this.authWindow=null,this.pollId=null,No.currentPopupAction&&No.currentPopupAction.cancel(),No.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return we(e,this.auth,"internal-error"),e}async onExecution(){Qr(this.filter.length===1,"Popup operations only handle one event");const e=Hf();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(gr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(gr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,No.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(gr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,m1.get())};e()}}No.currentPopupAction=null;/**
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
 */const g1="pendingRedirect",tc=new Map;class y1 extends M_{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=tc.get(this.auth._key());if(!e){try{const s=await v1(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}tc.set(this.auth._key(),e)}return this.bypassAuthState||tc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function v1(n,e){const t=E1(e),s=w1(n);if(!await s._isAvailable())return!1;const o=await s._get(t)==="true";return await s._remove(t),o}function _1(n,e){tc.set(n._key(),e)}function w1(n){return Hr(n._redirectPersistence)}function E1(n){return ec(g1,n.config.apiKey,n.name)}async function T1(n,e,t=!1){if(bn(n.app))return Promise.reject(Gr(n));const s=xs(n),o=h1(s,e),h=await new y1(s,o,t).execute();return h&&!t&&(delete h.user._redirectEventId,await s._persistUserIfCurrent(h.user),await s._setRedirectUser(null,e)),h}/**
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
 */const I1=600*1e3;class S1{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!A1(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!F_(e)){const o=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(gr(this.auth,o))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=I1&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ey(e))}saveEventToCache(e){this.cachedEventUids.add(Ey(e)),this.lastProcessedEventTime=Date.now()}}function Ey(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function F_({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function A1(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return F_(n);default:return!1}}/**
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
 */async function k1(n,e={}){return qi(n,"GET","/v1/projects",e)}/**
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
 */const P1=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,C1=/^https?/;async function R1(n){if(n.config.emulator)return;const{authorizedDomains:e}=await k1(n);for(const t of e)try{if(N1(t))return}catch{}tr(n,"unauthorized-domain")}function N1(n){const e=lf(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){const h=new URL(n);return h.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&h.hostname===s}if(!C1.test(t))return!1;if(P1.test(n))return s===n;const o=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+o+"|"+o+")$","i").test(s)}/**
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
 */const D1=new vl(3e4,6e4);function Ty(){const n=yr().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function b1(n){return new Promise((e,t)=>{var s,o,l;function h(){Ty(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Ty(),t(gr(n,"network-request-failed"))},timeout:D1.get()})}if(!((o=(s=yr().gapi)===null||s===void 0?void 0:s.iframes)===null||o===void 0)&&o.Iframe)e(gapi.iframes.getContext());else if(!((l=yr().gapi)===null||l===void 0)&&l.load)h();else{const f=kS("iframefcb");return yr()[f]=()=>{gapi.load?h():t(gr(n,"network-request-failed"))},w_(`${AS()}?onload=${f}`).catch(g=>t(g))}}).catch(e=>{throw nc=null,e})}let nc=null;function x1(n){return nc=nc||b1(n),nc}/**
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
 */const O1=new vl(5e3,15e3),V1="__/auth/iframe",L1="emulator/auth/iframe",M1={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},F1=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function j1(n){const e=n.config;we(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?jf(e,L1):`https://${n.config.authDomain}/${V1}`,s={apiKey:e.apiKey,appName:n.name,v:qo},o=F1.get(n.config.apiHost);o&&(s.eid=o);const l=n._getFrameworks();return l.length&&(s.fw=l.join(",")),`${t}?${yl(s).slice(1)}`}async function U1(n){const e=await x1(n),t=yr().gapi;return we(t,n,"internal-error"),e.open({where:document.body,url:j1(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:M1,dontclear:!0},s=>new Promise(async(o,l)=>{await s.restyle({setHideOnLeave:!1});const h=gr(n,"network-request-failed"),f=yr().setTimeout(()=>{l(h)},O1.get());function g(){yr().clearTimeout(f),o(s)}s.ping(g).then(g,()=>{l(h)})}))}/**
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
 */const B1={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},z1=500,$1=600,q1="_blank",H1="http://localhost";class Iy{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function W1(n,e,t,s=z1,o=$1){const l=Math.max((window.screen.availHeight-o)/2,0).toString(),h=Math.max((window.screen.availWidth-s)/2,0).toString();let f="";const g=Object.assign(Object.assign({},B1),{width:s.toString(),height:o.toString(),top:l,left:h}),v=Qt().toLowerCase();t&&(f=f_(v)?q1:t),h_(v)&&(e=e||H1,g.scrollbars="yes");const w=Object.entries(g).reduce((S,[B,L])=>`${S}${B}=${L},`,"");if(gS(v)&&f!=="_self")return G1(e||"",f),new Iy(null);const T=window.open(e||"",f,w);we(T,n,"popup-blocked");try{T.focus()}catch{}return new Iy(T)}function G1(n,e){const t=document.createElement("a");t.href=n,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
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
 */const K1="__/auth/handler",Q1="emulator/auth/handler",Y1=encodeURIComponent("fac");async function Sy(n,e,t,s,o,l){we(n.config.authDomain,n,"auth-domain-config-required"),we(n.config.apiKey,n,"invalid-api-key");const h={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:qo,eventId:o};if(e instanceof I_){e.setDefaultLanguage(n.languageCode),h.providerId=e.providerId||"",MT(e.getCustomParameters())||(h.customParameters=JSON.stringify(e.getCustomParameters()));for(const[w,T]of Object.entries({}))h[w]=T}if(e instanceof wl){const w=e.getScopes().filter(T=>T!=="");w.length>0&&(h.scopes=w.join(","))}n.tenantId&&(h.tid=n.tenantId);const f=h;for(const w of Object.keys(f))f[w]===void 0&&delete f[w];const g=await n._getAppCheckToken(),v=g?`#${Y1}=${encodeURIComponent(g)}`:"";return`${J1(n)}?${yl(f).slice(1)}${v}`}function J1({config:n}){return n.emulator?jf(n,Q1):`https://${n.authDomain}/${K1}`}/**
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
 */const $d="webStorageSupport";class X1{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=b_,this._completeRedirectFn=T1,this._overrideRedirectResult=_1}async _openPopup(e,t,s,o){var l;Qr((l=this.eventManagers[e._key()])===null||l===void 0?void 0:l.manager,"_initialize() not called before _openPopup()");const h=await Sy(e,t,s,lf(),o);return W1(e,h,Hf())}async _openRedirect(e,t,s,o){await this._originValidation(e);const l=await Sy(e,t,s,lf(),o);return t1(l),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:o,promise:l}=this.eventManagers[t];return o?Promise.resolve(o):(Qr(l,"If manager is not set, promise should be"),l)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await U1(e),s=new S1(e);return t.register("authEvent",o=>(we(o==null?void 0:o.authEvent,e,"invalid-auth-event"),{status:s.onEvent(o.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send($d,{type:$d},o=>{var l;const h=(l=o==null?void 0:o[0])===null||l===void 0?void 0:l[$d];h!==void 0&&t(!!h),tr(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=R1(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return v_()||d_()||Bf()}}const Z1=X1;var Ay="@firebase/auth",ky="1.10.8";/**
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
 */class eA{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){we(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function tA(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function nA(n){Tr(new er("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),o=e.getProvider("heartbeat"),l=e.getProvider("app-check-internal"),{apiKey:h,authDomain:f}=s.options;we(h&&!h.includes(":"),"invalid-api-key",{appName:s.name});const g={apiKey:h,authDomain:f,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:__(n)},v=new TS(s,o,l,g);return bS(v,t),v},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Tr(new er("auth-internal",e=>{const t=xs(e.getProvider("auth").getImmediate());return(s=>new eA(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),On(Ay,ky,tA(n)),On(Ay,ky,"esm2017")}/**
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
 */const rA=300,iA=Gv("authIdTokenMaxAge")||rA;let Py=null;const sA=n=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>iA)return;const o=t==null?void 0:t.token;Py!==o&&(Py=o,await fetch(n,{method:o?"POST":"DELETE",headers:o?{Authorization:`Bearer ${o}`}:{}}))};function oA(n=Lf()){const e=$o(n,"auth");if(e.isInitialized())return e.getImmediate();const t=DS(n,{popupRedirectResolver:Z1,persistence:[c1,XS,b_]}),s=Gv("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const l=new URL(s,location.origin);if(location.origin===l.origin){const h=sA(l.toString());KS(t,h,()=>h(t.currentUser)),GS(t,f=>h(f))}}const o=Hv("auth");return o&&xS(t,`http://${o}`),t}function aA(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}IS({loadJS(n){return new Promise((e,t)=>{const s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=o=>{const l=gr("internal-error");l.customData=o,t(l)},s.type="text/javascript",s.charset="UTF-8",aA().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});nA("Browser");var Cy=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var bi,j_;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(N,A){function C(){}C.prototype=A.prototype,N.D=A.prototype,N.prototype=new C,N.prototype.constructor=N,N.C=function(D,x,V){for(var P=Array(arguments.length-2),tt=2;tt<arguments.length;tt++)P[tt-2]=arguments[tt];return A.prototype[x].apply(D,P)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function o(N,A,C){C||(C=0);var D=Array(16);if(typeof A=="string")for(var x=0;16>x;++x)D[x]=A.charCodeAt(C++)|A.charCodeAt(C++)<<8|A.charCodeAt(C++)<<16|A.charCodeAt(C++)<<24;else for(x=0;16>x;++x)D[x]=A[C++]|A[C++]<<8|A[C++]<<16|A[C++]<<24;A=N.g[0],C=N.g[1],x=N.g[2];var V=N.g[3],P=A+(V^C&(x^V))+D[0]+3614090360&4294967295;A=C+(P<<7&4294967295|P>>>25),P=V+(x^A&(C^x))+D[1]+3905402710&4294967295,V=A+(P<<12&4294967295|P>>>20),P=x+(C^V&(A^C))+D[2]+606105819&4294967295,x=V+(P<<17&4294967295|P>>>15),P=C+(A^x&(V^A))+D[3]+3250441966&4294967295,C=x+(P<<22&4294967295|P>>>10),P=A+(V^C&(x^V))+D[4]+4118548399&4294967295,A=C+(P<<7&4294967295|P>>>25),P=V+(x^A&(C^x))+D[5]+1200080426&4294967295,V=A+(P<<12&4294967295|P>>>20),P=x+(C^V&(A^C))+D[6]+2821735955&4294967295,x=V+(P<<17&4294967295|P>>>15),P=C+(A^x&(V^A))+D[7]+4249261313&4294967295,C=x+(P<<22&4294967295|P>>>10),P=A+(V^C&(x^V))+D[8]+1770035416&4294967295,A=C+(P<<7&4294967295|P>>>25),P=V+(x^A&(C^x))+D[9]+2336552879&4294967295,V=A+(P<<12&4294967295|P>>>20),P=x+(C^V&(A^C))+D[10]+4294925233&4294967295,x=V+(P<<17&4294967295|P>>>15),P=C+(A^x&(V^A))+D[11]+2304563134&4294967295,C=x+(P<<22&4294967295|P>>>10),P=A+(V^C&(x^V))+D[12]+1804603682&4294967295,A=C+(P<<7&4294967295|P>>>25),P=V+(x^A&(C^x))+D[13]+4254626195&4294967295,V=A+(P<<12&4294967295|P>>>20),P=x+(C^V&(A^C))+D[14]+2792965006&4294967295,x=V+(P<<17&4294967295|P>>>15),P=C+(A^x&(V^A))+D[15]+1236535329&4294967295,C=x+(P<<22&4294967295|P>>>10),P=A+(x^V&(C^x))+D[1]+4129170786&4294967295,A=C+(P<<5&4294967295|P>>>27),P=V+(C^x&(A^C))+D[6]+3225465664&4294967295,V=A+(P<<9&4294967295|P>>>23),P=x+(A^C&(V^A))+D[11]+643717713&4294967295,x=V+(P<<14&4294967295|P>>>18),P=C+(V^A&(x^V))+D[0]+3921069994&4294967295,C=x+(P<<20&4294967295|P>>>12),P=A+(x^V&(C^x))+D[5]+3593408605&4294967295,A=C+(P<<5&4294967295|P>>>27),P=V+(C^x&(A^C))+D[10]+38016083&4294967295,V=A+(P<<9&4294967295|P>>>23),P=x+(A^C&(V^A))+D[15]+3634488961&4294967295,x=V+(P<<14&4294967295|P>>>18),P=C+(V^A&(x^V))+D[4]+3889429448&4294967295,C=x+(P<<20&4294967295|P>>>12),P=A+(x^V&(C^x))+D[9]+568446438&4294967295,A=C+(P<<5&4294967295|P>>>27),P=V+(C^x&(A^C))+D[14]+3275163606&4294967295,V=A+(P<<9&4294967295|P>>>23),P=x+(A^C&(V^A))+D[3]+4107603335&4294967295,x=V+(P<<14&4294967295|P>>>18),P=C+(V^A&(x^V))+D[8]+1163531501&4294967295,C=x+(P<<20&4294967295|P>>>12),P=A+(x^V&(C^x))+D[13]+2850285829&4294967295,A=C+(P<<5&4294967295|P>>>27),P=V+(C^x&(A^C))+D[2]+4243563512&4294967295,V=A+(P<<9&4294967295|P>>>23),P=x+(A^C&(V^A))+D[7]+1735328473&4294967295,x=V+(P<<14&4294967295|P>>>18),P=C+(V^A&(x^V))+D[12]+2368359562&4294967295,C=x+(P<<20&4294967295|P>>>12),P=A+(C^x^V)+D[5]+4294588738&4294967295,A=C+(P<<4&4294967295|P>>>28),P=V+(A^C^x)+D[8]+2272392833&4294967295,V=A+(P<<11&4294967295|P>>>21),P=x+(V^A^C)+D[11]+1839030562&4294967295,x=V+(P<<16&4294967295|P>>>16),P=C+(x^V^A)+D[14]+4259657740&4294967295,C=x+(P<<23&4294967295|P>>>9),P=A+(C^x^V)+D[1]+2763975236&4294967295,A=C+(P<<4&4294967295|P>>>28),P=V+(A^C^x)+D[4]+1272893353&4294967295,V=A+(P<<11&4294967295|P>>>21),P=x+(V^A^C)+D[7]+4139469664&4294967295,x=V+(P<<16&4294967295|P>>>16),P=C+(x^V^A)+D[10]+3200236656&4294967295,C=x+(P<<23&4294967295|P>>>9),P=A+(C^x^V)+D[13]+681279174&4294967295,A=C+(P<<4&4294967295|P>>>28),P=V+(A^C^x)+D[0]+3936430074&4294967295,V=A+(P<<11&4294967295|P>>>21),P=x+(V^A^C)+D[3]+3572445317&4294967295,x=V+(P<<16&4294967295|P>>>16),P=C+(x^V^A)+D[6]+76029189&4294967295,C=x+(P<<23&4294967295|P>>>9),P=A+(C^x^V)+D[9]+3654602809&4294967295,A=C+(P<<4&4294967295|P>>>28),P=V+(A^C^x)+D[12]+3873151461&4294967295,V=A+(P<<11&4294967295|P>>>21),P=x+(V^A^C)+D[15]+530742520&4294967295,x=V+(P<<16&4294967295|P>>>16),P=C+(x^V^A)+D[2]+3299628645&4294967295,C=x+(P<<23&4294967295|P>>>9),P=A+(x^(C|~V))+D[0]+4096336452&4294967295,A=C+(P<<6&4294967295|P>>>26),P=V+(C^(A|~x))+D[7]+1126891415&4294967295,V=A+(P<<10&4294967295|P>>>22),P=x+(A^(V|~C))+D[14]+2878612391&4294967295,x=V+(P<<15&4294967295|P>>>17),P=C+(V^(x|~A))+D[5]+4237533241&4294967295,C=x+(P<<21&4294967295|P>>>11),P=A+(x^(C|~V))+D[12]+1700485571&4294967295,A=C+(P<<6&4294967295|P>>>26),P=V+(C^(A|~x))+D[3]+2399980690&4294967295,V=A+(P<<10&4294967295|P>>>22),P=x+(A^(V|~C))+D[10]+4293915773&4294967295,x=V+(P<<15&4294967295|P>>>17),P=C+(V^(x|~A))+D[1]+2240044497&4294967295,C=x+(P<<21&4294967295|P>>>11),P=A+(x^(C|~V))+D[8]+1873313359&4294967295,A=C+(P<<6&4294967295|P>>>26),P=V+(C^(A|~x))+D[15]+4264355552&4294967295,V=A+(P<<10&4294967295|P>>>22),P=x+(A^(V|~C))+D[6]+2734768916&4294967295,x=V+(P<<15&4294967295|P>>>17),P=C+(V^(x|~A))+D[13]+1309151649&4294967295,C=x+(P<<21&4294967295|P>>>11),P=A+(x^(C|~V))+D[4]+4149444226&4294967295,A=C+(P<<6&4294967295|P>>>26),P=V+(C^(A|~x))+D[11]+3174756917&4294967295,V=A+(P<<10&4294967295|P>>>22),P=x+(A^(V|~C))+D[2]+718787259&4294967295,x=V+(P<<15&4294967295|P>>>17),P=C+(V^(x|~A))+D[9]+3951481745&4294967295,N.g[0]=N.g[0]+A&4294967295,N.g[1]=N.g[1]+(x+(P<<21&4294967295|P>>>11))&4294967295,N.g[2]=N.g[2]+x&4294967295,N.g[3]=N.g[3]+V&4294967295}s.prototype.u=function(N,A){A===void 0&&(A=N.length);for(var C=A-this.blockSize,D=this.B,x=this.h,V=0;V<A;){if(x==0)for(;V<=C;)o(this,N,V),V+=this.blockSize;if(typeof N=="string"){for(;V<A;)if(D[x++]=N.charCodeAt(V++),x==this.blockSize){o(this,D),x=0;break}}else for(;V<A;)if(D[x++]=N[V++],x==this.blockSize){o(this,D),x=0;break}}this.h=x,this.o+=A},s.prototype.v=function(){var N=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);N[0]=128;for(var A=1;A<N.length-8;++A)N[A]=0;var C=8*this.o;for(A=N.length-8;A<N.length;++A)N[A]=C&255,C/=256;for(this.u(N),N=Array(16),A=C=0;4>A;++A)for(var D=0;32>D;D+=8)N[C++]=this.g[A]>>>D&255;return N};function l(N,A){var C=f;return Object.prototype.hasOwnProperty.call(C,N)?C[N]:C[N]=A(N)}function h(N,A){this.h=A;for(var C=[],D=!0,x=N.length-1;0<=x;x--){var V=N[x]|0;D&&V==A||(C[x]=V,D=!1)}this.g=C}var f={};function g(N){return-128<=N&&128>N?l(N,function(A){return new h([A|0],0>A?-1:0)}):new h([N|0],0>N?-1:0)}function v(N){if(isNaN(N)||!isFinite(N))return T;if(0>N)return q(v(-N));for(var A=[],C=1,D=0;N>=C;D++)A[D]=N/C|0,C*=4294967296;return new h(A,0)}function w(N,A){if(N.length==0)throw Error("number format error: empty string");if(A=A||10,2>A||36<A)throw Error("radix out of range: "+A);if(N.charAt(0)=="-")return q(w(N.substring(1),A));if(0<=N.indexOf("-"))throw Error('number format error: interior "-" character');for(var C=v(Math.pow(A,8)),D=T,x=0;x<N.length;x+=8){var V=Math.min(8,N.length-x),P=parseInt(N.substring(x,x+V),A);8>V?(V=v(Math.pow(A,V)),D=D.j(V).add(v(P))):(D=D.j(C),D=D.add(v(P)))}return D}var T=g(0),S=g(1),B=g(16777216);n=h.prototype,n.m=function(){if($(this))return-q(this).m();for(var N=0,A=1,C=0;C<this.g.length;C++){var D=this.i(C);N+=(0<=D?D:4294967296+D)*A,A*=4294967296}return N},n.toString=function(N){if(N=N||10,2>N||36<N)throw Error("radix out of range: "+N);if(L(this))return"0";if($(this))return"-"+q(this).toString(N);for(var A=v(Math.pow(N,6)),C=this,D="";;){var x=he(C,A).g;C=_e(C,x.j(A));var V=((0<C.g.length?C.g[0]:C.h)>>>0).toString(N);if(C=x,L(C))return V+D;for(;6>V.length;)V="0"+V;D=V+D}},n.i=function(N){return 0>N?0:N<this.g.length?this.g[N]:this.h};function L(N){if(N.h!=0)return!1;for(var A=0;A<N.g.length;A++)if(N.g[A]!=0)return!1;return!0}function $(N){return N.h==-1}n.l=function(N){return N=_e(this,N),$(N)?-1:L(N)?0:1};function q(N){for(var A=N.g.length,C=[],D=0;D<A;D++)C[D]=~N.g[D];return new h(C,~N.h).add(S)}n.abs=function(){return $(this)?q(this):this},n.add=function(N){for(var A=Math.max(this.g.length,N.g.length),C=[],D=0,x=0;x<=A;x++){var V=D+(this.i(x)&65535)+(N.i(x)&65535),P=(V>>>16)+(this.i(x)>>>16)+(N.i(x)>>>16);D=P>>>16,V&=65535,P&=65535,C[x]=P<<16|V}return new h(C,C[C.length-1]&-2147483648?-1:0)};function _e(N,A){return N.add(q(A))}n.j=function(N){if(L(this)||L(N))return T;if($(this))return $(N)?q(this).j(q(N)):q(q(this).j(N));if($(N))return q(this.j(q(N)));if(0>this.l(B)&&0>N.l(B))return v(this.m()*N.m());for(var A=this.g.length+N.g.length,C=[],D=0;D<2*A;D++)C[D]=0;for(D=0;D<this.g.length;D++)for(var x=0;x<N.g.length;x++){var V=this.i(D)>>>16,P=this.i(D)&65535,tt=N.i(x)>>>16,wt=N.i(x)&65535;C[2*D+2*x]+=P*wt,fe(C,2*D+2*x),C[2*D+2*x+1]+=V*wt,fe(C,2*D+2*x+1),C[2*D+2*x+1]+=P*tt,fe(C,2*D+2*x+1),C[2*D+2*x+2]+=V*tt,fe(C,2*D+2*x+2)}for(D=0;D<A;D++)C[D]=C[2*D+1]<<16|C[2*D];for(D=A;D<2*A;D++)C[D]=0;return new h(C,0)};function fe(N,A){for(;(N[A]&65535)!=N[A];)N[A+1]+=N[A]>>>16,N[A]&=65535,A++}function ge(N,A){this.g=N,this.h=A}function he(N,A){if(L(A))throw Error("division by zero");if(L(N))return new ge(T,T);if($(N))return A=he(q(N),A),new ge(q(A.g),q(A.h));if($(A))return A=he(N,q(A)),new ge(q(A.g),A.h);if(30<N.g.length){if($(N)||$(A))throw Error("slowDivide_ only works with positive integers.");for(var C=S,D=A;0>=D.l(N);)C=Te(C),D=Te(D);var x=me(C,1),V=me(D,1);for(D=me(D,2),C=me(C,2);!L(D);){var P=V.add(D);0>=P.l(N)&&(x=x.add(C),V=P),D=me(D,1),C=me(C,1)}return A=_e(N,x.j(A)),new ge(x,A)}for(x=T;0<=N.l(A);){for(C=Math.max(1,Math.floor(N.m()/A.m())),D=Math.ceil(Math.log(C)/Math.LN2),D=48>=D?1:Math.pow(2,D-48),V=v(C),P=V.j(A);$(P)||0<P.l(N);)C-=D,V=v(C),P=V.j(A);L(V)&&(V=S),x=x.add(V),N=_e(N,P)}return new ge(x,N)}n.A=function(N){return he(this,N).h},n.and=function(N){for(var A=Math.max(this.g.length,N.g.length),C=[],D=0;D<A;D++)C[D]=this.i(D)&N.i(D);return new h(C,this.h&N.h)},n.or=function(N){for(var A=Math.max(this.g.length,N.g.length),C=[],D=0;D<A;D++)C[D]=this.i(D)|N.i(D);return new h(C,this.h|N.h)},n.xor=function(N){for(var A=Math.max(this.g.length,N.g.length),C=[],D=0;D<A;D++)C[D]=this.i(D)^N.i(D);return new h(C,this.h^N.h)};function Te(N){for(var A=N.g.length+1,C=[],D=0;D<A;D++)C[D]=N.i(D)<<1|N.i(D-1)>>>31;return new h(C,N.h)}function me(N,A){var C=A>>5;A%=32;for(var D=N.g.length-C,x=[],V=0;V<D;V++)x[V]=0<A?N.i(V+C)>>>A|N.i(V+C+1)<<32-A:N.i(V+C);return new h(x,N.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,j_=s,h.prototype.add=h.prototype.add,h.prototype.multiply=h.prototype.j,h.prototype.modulo=h.prototype.A,h.prototype.compare=h.prototype.l,h.prototype.toNumber=h.prototype.m,h.prototype.toString=h.prototype.toString,h.prototype.getBits=h.prototype.i,h.fromNumber=v,h.fromString=w,bi=h}).apply(typeof Cy<"u"?Cy:typeof self<"u"?self:typeof window<"u"?window:{});var Gu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var U_,Ka,B_,rc,df,z_,$_,q_;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(u,p,y){return u==Array.prototype||u==Object.prototype||(u[p]=y.value),u};function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof Gu=="object"&&Gu];for(var p=0;p<u.length;++p){var y=u[p];if(y&&y.Math==Math)return y}throw Error("Cannot find global object")}var s=t(this);function o(u,p){if(p)e:{var y=s;u=u.split(".");for(var I=0;I<u.length-1;I++){var M=u[I];if(!(M in y))break e;y=y[M]}u=u[u.length-1],I=y[u],p=p(I),p!=I&&p!=null&&e(y,u,{configurable:!0,writable:!0,value:p})}}function l(u,p){u instanceof String&&(u+="");var y=0,I=!1,M={next:function(){if(!I&&y<u.length){var z=y++;return{value:p(z,u[z]),done:!1}}return I=!0,{done:!0,value:void 0}}};return M[Symbol.iterator]=function(){return M},M}o("Array.prototype.values",function(u){return u||function(){return l(this,function(p,y){return y})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var h=h||{},f=this||self;function g(u){var p=typeof u;return p=p!="object"?p:u?Array.isArray(u)?"array":p:"null",p=="array"||p=="object"&&typeof u.length=="number"}function v(u){var p=typeof u;return p=="object"&&u!=null||p=="function"}function w(u,p,y){return u.call.apply(u.bind,arguments)}function T(u,p,y){if(!u)throw Error();if(2<arguments.length){var I=Array.prototype.slice.call(arguments,2);return function(){var M=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(M,I),u.apply(p,M)}}return function(){return u.apply(p,arguments)}}function S(u,p,y){return S=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?w:T,S.apply(null,arguments)}function B(u,p){var y=Array.prototype.slice.call(arguments,1);return function(){var I=y.slice();return I.push.apply(I,arguments),u.apply(this,I)}}function L(u,p){function y(){}y.prototype=p.prototype,u.aa=p.prototype,u.prototype=new y,u.prototype.constructor=u,u.Qb=function(I,M,z){for(var Z=Array(arguments.length-2),He=2;He<arguments.length;He++)Z[He-2]=arguments[He];return p.prototype[M].apply(I,Z)}}function $(u){const p=u.length;if(0<p){const y=Array(p);for(let I=0;I<p;I++)y[I]=u[I];return y}return[]}function q(u,p){for(let y=1;y<arguments.length;y++){const I=arguments[y];if(g(I)){const M=u.length||0,z=I.length||0;u.length=M+z;for(let Z=0;Z<z;Z++)u[M+Z]=I[Z]}else u.push(I)}}class _e{constructor(p,y){this.i=p,this.j=y,this.h=0,this.g=null}get(){let p;return 0<this.h?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function fe(u){return/^[\s\xa0]*$/.test(u)}function ge(){var u=f.navigator;return u&&(u=u.userAgent)?u:""}function he(u){return he[" "](u),u}he[" "]=function(){};var Te=ge().indexOf("Gecko")!=-1&&!(ge().toLowerCase().indexOf("webkit")!=-1&&ge().indexOf("Edge")==-1)&&!(ge().indexOf("Trident")!=-1||ge().indexOf("MSIE")!=-1)&&ge().indexOf("Edge")==-1;function me(u,p,y){for(const I in u)p.call(y,u[I],I,u)}function N(u,p){for(const y in u)p.call(void 0,u[y],y,u)}function A(u){const p={};for(const y in u)p[y]=u[y];return p}const C="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function D(u,p){let y,I;for(let M=1;M<arguments.length;M++){I=arguments[M];for(y in I)u[y]=I[y];for(let z=0;z<C.length;z++)y=C[z],Object.prototype.hasOwnProperty.call(I,y)&&(u[y]=I[y])}}function x(u){var p=1;u=u.split(":");const y=[];for(;0<p&&u.length;)y.push(u.shift()),p--;return u.length&&y.push(u.join(":")),y}function V(u){f.setTimeout(()=>{throw u},0)}function P(){var u=re;let p=null;return u.g&&(p=u.g,u.g=u.g.next,u.g||(u.h=null),p.next=null),p}class tt{constructor(){this.h=this.g=null}add(p,y){const I=wt.get();I.set(p,y),this.h?this.h.next=I:this.g=I,this.h=I}}var wt=new _e(()=>new Et,u=>u.reset());class Et{constructor(){this.next=this.g=this.h=null}set(p,y){this.h=p,this.g=y,this.next=null}reset(){this.next=this.g=this.h=null}}let Oe,ee=!1,re=new tt,te=()=>{const u=f.Promise.resolve(void 0);Oe=()=>{u.then(O)}};var O=()=>{for(var u;u=P();){try{u.h.call(u.g)}catch(y){V(y)}var p=wt;p.j(u),100>p.h&&(p.h++,u.next=p.g,p.g=u)}ee=!1};function W(){this.s=this.s,this.C=this.C}W.prototype.s=!1,W.prototype.ma=function(){this.s||(this.s=!0,this.N())},W.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function ue(u,p){this.type=u,this.g=this.target=p,this.defaultPrevented=!1}ue.prototype.h=function(){this.defaultPrevented=!0};var ke=(function(){if(!f.addEventListener||!Object.defineProperty)return!1;var u=!1,p=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const y=()=>{};f.addEventListener("test",y,p),f.removeEventListener("test",y,p)}catch{}return u})();function Pe(u,p){if(ue.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u){var y=this.type=u.type,I=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;if(this.target=u.target||u.srcElement,this.g=p,p=u.relatedTarget){if(Te){e:{try{he(p.nodeName);var M=!0;break e}catch{}M=!1}M||(p=null)}}else y=="mouseover"?p=u.fromElement:y=="mouseout"&&(p=u.toElement);this.relatedTarget=p,I?(this.clientX=I.clientX!==void 0?I.clientX:I.pageX,this.clientY=I.clientY!==void 0?I.clientY:I.pageY,this.screenX=I.screenX||0,this.screenY=I.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=typeof u.pointerType=="string"?u.pointerType:De[u.pointerType]||"",this.state=u.state,this.i=u,u.defaultPrevented&&Pe.aa.h.call(this)}}L(Pe,ue);var De={2:"touch",3:"pen",4:"mouse"};Pe.prototype.h=function(){Pe.aa.h.call(this);var u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var Ue="closure_listenable_"+(1e6*Math.random()|0),Le=0;function qe(u,p,y,I,M){this.listener=u,this.proxy=null,this.src=p,this.type=y,this.capture=!!I,this.ha=M,this.key=++Le,this.da=this.fa=!1}function pt(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function Ln(u){this.src=u,this.g={},this.h=0}Ln.prototype.add=function(u,p,y,I,M){var z=u.toString();u=this.g[z],u||(u=this.g[z]=[],this.h++);var Z=En(u,p,I,M);return-1<Z?(p=u[Z],y||(p.fa=!1)):(p=new qe(p,this.src,z,!!I,M),p.fa=y,u.push(p)),p};function Xr(u,p){var y=p.type;if(y in u.g){var I=u.g[y],M=Array.prototype.indexOf.call(I,p,void 0),z;(z=0<=M)&&Array.prototype.splice.call(I,M,1),z&&(pt(p),u.g[y].length==0&&(delete u.g[y],u.h--))}}function En(u,p,y,I){for(var M=0;M<u.length;++M){var z=u[M];if(!z.da&&z.listener==p&&z.capture==!!y&&z.ha==I)return M}return-1}var rr="closure_lm_"+(1e6*Math.random()|0),Zr={};function K(u,p,y,I,M){if(Array.isArray(p)){for(var z=0;z<p.length;z++)K(u,p[z],y,I,M);return null}return y=Xo(y),u&&u[Ue]?u.K(p,y,v(I)?!!I.capture:!1,M):de(u,p,y,!1,I,M)}function de(u,p,y,I,M,z){if(!p)throw Error("Invalid event type");var Z=v(M)?!!M.capture:!!M,He=Ls(u);if(He||(u[rr]=He=new Ln(u)),y=He.add(p,y,I,Z,z),y.proxy)return y;if(I=Me(),y.proxy=I,I.src=u,I.listener=y,u.addEventListener)ke||(M=Z),M===void 0&&(M=!1),u.addEventListener(p.toString(),I,M);else if(u.attachEvent)u.attachEvent(Mn(p.toString()),I);else if(u.addListener&&u.removeListener)u.addListener(I);else throw Error("addEventListener and attachEvent are unavailable.");return y}function Me(){function u(y){return p.call(u.src,u.listener,y)}const p=Jo;return u}function Ke(u,p,y,I,M){if(Array.isArray(p))for(var z=0;z<p.length;z++)Ke(u,p[z],y,I,M);else I=v(I)?!!I.capture:!!I,y=Xo(y),u&&u[Ue]?(u=u.i,p=String(p).toString(),p in u.g&&(z=u.g[p],y=En(z,y,I,M),-1<y&&(pt(z[y]),Array.prototype.splice.call(z,y,1),z.length==0&&(delete u.g[p],u.h--)))):u&&(u=Ls(u))&&(p=u.g[p.toString()],u=-1,p&&(u=En(p,y,I,M)),(y=-1<u?p[u]:null)&&xt(y))}function xt(u){if(typeof u!="number"&&u&&!u.da){var p=u.src;if(p&&p[Ue])Xr(p.i,u);else{var y=u.type,I=u.proxy;p.removeEventListener?p.removeEventListener(y,I,u.capture):p.detachEvent?p.detachEvent(Mn(y),I):p.addListener&&p.removeListener&&p.removeListener(I),(y=Ls(p))?(Xr(y,u),y.h==0&&(y.src=null,p[rr]=null)):pt(u)}}}function Mn(u){return u in Zr?Zr[u]:Zr[u]="on"+u}function Jo(u,p){if(u.da)u=!0;else{p=new Pe(p,this);var y=u.listener,I=u.ha||u.src;u.fa&&xt(u),u=y.call(I,p)}return u}function Ls(u){return u=u[rr],u instanceof Ln?u:null}var Ms="__closure_events_fn_"+(1e9*Math.random()>>>0);function Xo(u){return typeof u=="function"?u:(u[Ms]||(u[Ms]=function(p){return u.handleEvent(p)}),u[Ms])}function Tt(){W.call(this),this.i=new Ln(this),this.M=this,this.F=null}L(Tt,W),Tt.prototype[Ue]=!0,Tt.prototype.removeEventListener=function(u,p,y,I){Ke(this,u,p,y,I)};function It(u,p){var y,I=u.F;if(I)for(y=[];I;I=I.F)y.push(I);if(u=u.M,I=p.type||p,typeof p=="string")p=new ue(p,u);else if(p instanceof ue)p.target=p.target||u;else{var M=p;p=new ue(I,u),D(p,M)}if(M=!0,y)for(var z=y.length-1;0<=z;z--){var Z=p.g=y[z];M=kr(Z,I,!0,p)&&M}if(Z=p.g=u,M=kr(Z,I,!0,p)&&M,M=kr(Z,I,!1,p)&&M,y)for(z=0;z<y.length;z++)Z=p.g=y[z],M=kr(Z,I,!1,p)&&M}Tt.prototype.N=function(){if(Tt.aa.N.call(this),this.i){var u=this.i,p;for(p in u.g){for(var y=u.g[p],I=0;I<y.length;I++)pt(y[I]);delete u.g[p],u.h--}}this.F=null},Tt.prototype.K=function(u,p,y,I){return this.i.add(String(u),p,!1,y,I)},Tt.prototype.L=function(u,p,y,I){return this.i.add(String(u),p,!0,y,I)};function kr(u,p,y,I){if(p=u.i.g[String(p)],!p)return!0;p=p.concat();for(var M=!0,z=0;z<p.length;++z){var Z=p[z];if(Z&&!Z.da&&Z.capture==y){var He=Z.listener,St=Z.ha||Z.src;Z.fa&&Xr(u.i,Z),M=He.call(St,I)!==!1&&M}}return M&&!I.defaultPrevented}function Zo(u,p,y){if(typeof u=="function")y&&(u=S(u,y));else if(u&&typeof u.handleEvent=="function")u=S(u.handleEvent,u);else throw Error("Invalid listener argument");return 2147483647<Number(p)?-1:f.setTimeout(u,p||0)}function ei(u){u.g=Zo(()=>{u.g=null,u.i&&(u.i=!1,ei(u))},u.l);const p=u.h;u.h=null,u.m.apply(null,p)}class Gi extends W{constructor(p,y){super(),this.m=p,this.l=y,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:ei(this)}N(){super.N(),this.g&&(f.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ki(u){W.call(this),this.h=u,this.g={}}L(Ki,W);var ea=[];function ta(u){me(u.g,function(p,y){this.g.hasOwnProperty(y)&&xt(p)},u),u.g={}}Ki.prototype.N=function(){Ki.aa.N.call(this),ta(this)},Ki.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var na=f.JSON.stringify,ra=f.JSON.parse,ia=class{stringify(u){return f.JSON.stringify(u,void 0)}parse(u){return f.JSON.parse(u,void 0)}};function Qi(){}Qi.prototype.h=null;function Fs(u){return u.h||(u.h=u.i())}function js(){}var Tn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ir(){ue.call(this,"d")}L(ir,ue);function Us(){ue.call(this,"c")}L(Us,ue);var sr={},sa=null;function Yi(){return sa=sa||new Tt}sr.La="serverreachability";function oa(u){ue.call(this,sr.La,u)}L(oa,ue);function Pr(u){const p=Yi();It(p,new oa(p))}sr.STAT_EVENT="statevent";function aa(u,p){ue.call(this,sr.STAT_EVENT,u),this.stat=p}L(aa,ue);function ht(u){const p=Yi();It(p,new aa(p,u))}sr.Ma="timingevent";function Bs(u,p){ue.call(this,sr.Ma,u),this.size=p}L(Bs,ue);function Fn(u,p){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return f.setTimeout(function(){u()},p)}function Ji(){this.g=!0}Ji.prototype.xa=function(){this.g=!1};function Xi(u,p,y,I,M,z){u.info(function(){if(u.g)if(z)for(var Z="",He=z.split("&"),St=0;St<He.length;St++){var Fe=He[St].split("=");if(1<Fe.length){var Ct=Fe[0];Fe=Fe[1];var mt=Ct.split("_");Z=2<=mt.length&&mt[1]=="type"?Z+(Ct+"="+Fe+"&"):Z+(Ct+"=redacted&")}}else Z=null;else Z=z;return"XMLHTTP REQ ("+I+") [attempt "+M+"]: "+p+`
`+y+`
`+Z})}function zs(u,p,y,I,M,z,Z){u.info(function(){return"XMLHTTP RESP ("+I+") [ attempt "+M+"]: "+p+`
`+y+`
`+z+" "+Z})}function jn(u,p,y,I){u.info(function(){return"XMLHTTP TEXT ("+p+"): "+ih(u,y)+(I?" "+I:"")})}function la(u,p){u.info(function(){return"TIMEOUT: "+p})}Ji.prototype.info=function(){};function ih(u,p){if(!u.g)return p;if(!p)return null;try{var y=JSON.parse(p);if(y){for(u=0;u<y.length;u++)if(Array.isArray(y[u])){var I=y[u];if(!(2>I.length)){var M=I[1];if(Array.isArray(M)&&!(1>M.length)){var z=M[0];if(z!="noop"&&z!="stop"&&z!="close")for(var Z=1;Z<M.length;Z++)M[Z]=""}}}}return na(y)}catch{return p}}var $s={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Dl={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Un;function Zi(){}L(Zi,Qi),Zi.prototype.g=function(){return new XMLHttpRequest},Zi.prototype.i=function(){return{}},Un=new Zi;function Bn(u,p,y,I){this.j=u,this.i=p,this.l=y,this.R=I||1,this.U=new Ki(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new bl}function bl(){this.i=null,this.g="",this.h=!1}var ua={},qs={};function Hs(u,p,y){u.L=1,u.v=si(pn(p)),u.m=y,u.P=!0,ca(u,null)}function ca(u,p){u.F=Date.now(),Qe(u),u.A=pn(u.v);var y=u.A,I=u.R;Array.isArray(I)||(I=[String(I)]),ai(y.i,"t",I),u.C=0,y=u.j.J,u.h=new bl,u.g=Yl(u.j,y?p:null,!u.m),0<u.O&&(u.M=new Gi(S(u.Y,u,u.g),u.O)),p=u.U,y=u.g,I=u.ca;var M="readystatechange";Array.isArray(M)||(M&&(ea[0]=M.toString()),M=ea);for(var z=0;z<M.length;z++){var Z=K(y,M[z],I||p.handleEvent,!1,p.h||p);if(!Z)break;p.g[Z.key]=Z}p=u.H?A(u.H):{},u.m?(u.u||(u.u="POST"),p["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.A,u.u,u.m,p)):(u.u="GET",u.g.ea(u.A,u.u,null,p)),Pr(),Xi(u.i,u.u,u.A,u.l,u.R,u.m)}Bn.prototype.ca=function(u){u=u.target;const p=this.M;p&&nn(u)==3?p.j():this.Y(u)},Bn.prototype.Y=function(u){try{if(u==this.g)e:{const mt=nn(this.g);var p=this.g.Ba();const An=this.g.Z();if(!(3>mt)&&(mt!=3||this.g&&(this.h.h||this.g.oa()||ga(this.g)))){this.J||mt!=4||p==7||(p==8||0>=An?Pr(3):Pr(2)),es(this);var y=this.g.Z();this.X=y;t:if(xl(this)){var I=ga(this.g);u="";var M=I.length,z=nn(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){In(this),ti(this);var Z="";break t}this.h.i=new f.TextDecoder}for(p=0;p<M;p++)this.h.h=!0,u+=this.h.i.decode(I[p],{stream:!(z&&p==M-1)});I.length=0,this.h.g+=u,this.C=0,Z=this.h.g}else Z=this.g.oa();if(this.o=y==200,zs(this.i,this.u,this.A,this.l,this.R,mt,y),this.o){if(this.T&&!this.K){t:{if(this.g){var He,St=this.g;if((He=St.g?St.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!fe(He)){var Fe=He;break t}}Fe=null}if(y=Fe)jn(this.i,this.l,y,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,ha(this,y);else{this.o=!1,this.s=3,ht(12),In(this),ti(this);break e}}if(this.P){y=!0;let gn;for(;!this.J&&this.C<Z.length;)if(gn=sh(this,Z),gn==qs){mt==4&&(this.s=4,ht(14),y=!1),jn(this.i,this.l,null,"[Incomplete Response]");break}else if(gn==ua){this.s=4,ht(15),jn(this.i,this.l,Z,"[Invalid Chunk]"),y=!1;break}else jn(this.i,this.l,gn,null),ha(this,gn);if(xl(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),mt!=4||Z.length!=0||this.h.h||(this.s=1,ht(16),y=!1),this.o=this.o&&y,!y)jn(this.i,this.l,Z,"[Invalid Chunked Response]"),In(this),ti(this);else if(0<Z.length&&!this.W){this.W=!0;var Ct=this.j;Ct.g==this&&Ct.ba&&!Ct.M&&(Ct.j.info("Great, no buffering proxy detected. Bytes received: "+Z.length),va(Ct),Ct.M=!0,ht(11))}}else jn(this.i,this.l,Z,null),ha(this,Z);mt==4&&In(this),this.o&&!this.J&&(mt==4?no(this.j,this):(this.o=!1,Qe(this)))}else Js(this.g),y==400&&0<Z.indexOf("Unknown SID")?(this.s=3,ht(12)):(this.s=0,ht(13)),In(this),ti(this)}}}catch{}finally{}};function xl(u){return u.g?u.u=="GET"&&u.L!=2&&u.j.Ca:!1}function sh(u,p){var y=u.C,I=p.indexOf(`
`,y);return I==-1?qs:(y=Number(p.substring(y,I)),isNaN(y)?ua:(I+=1,I+y>p.length?qs:(p=p.slice(I,I+y),u.C=I+y,p)))}Bn.prototype.cancel=function(){this.J=!0,In(this)};function Qe(u){u.S=Date.now()+u.I,Ol(u,u.I)}function Ol(u,p){if(u.B!=null)throw Error("WatchDog timer not null");u.B=Fn(S(u.ba,u),p)}function es(u){u.B&&(f.clearTimeout(u.B),u.B=null)}Bn.prototype.ba=function(){this.B=null;const u=Date.now();0<=u-this.S?(la(this.i,this.A),this.L!=2&&(Pr(),ht(17)),In(this),this.s=2,ti(this)):Ol(this,this.S-u)};function ti(u){u.j.G==0||u.J||no(u.j,u)}function In(u){es(u);var p=u.M;p&&typeof p.ma=="function"&&p.ma(),u.M=null,ta(u.U),u.g&&(p=u.g,u.g=null,p.abort(),p.ma())}function ha(u,p){try{var y=u.j;if(y.G!=0&&(y.g==u||Yt(y.h,u))){if(!u.K&&Yt(y.h,u)&&y.G==3){try{var I=y.Da.g.parse(p)}catch{I=null}if(Array.isArray(I)&&I.length==3){var M=I;if(M[0]==0){e:if(!y.u){if(y.g)if(y.g.F+3e3<u.F)to(y),Wn(y);else break e;eo(y),ht(18)}}else y.za=M[1],0<y.za-y.T&&37500>M[2]&&y.F&&y.v==0&&!y.C&&(y.C=Fn(S(y.Za,y),6e3));if(1>=Ll(y.h)&&y.ca){try{y.ca()}catch{}y.ca=void 0}}else br(y,11)}else if((u.K||y.g==u)&&to(y),!fe(p))for(M=y.Da.g.parse(p),p=0;p<M.length;p++){let Fe=M[p];if(y.T=Fe[0],Fe=Fe[1],y.G==2)if(Fe[0]=="c"){y.K=Fe[1],y.ia=Fe[2];const Ct=Fe[3];Ct!=null&&(y.la=Ct,y.j.info("VER="+y.la));const mt=Fe[4];mt!=null&&(y.Aa=mt,y.j.info("SVER="+y.Aa));const An=Fe[5];An!=null&&typeof An=="number"&&0<An&&(I=1.5*An,y.L=I,y.j.info("backChannelRequestTimeoutMs_="+I)),I=y;const gn=u.g;if(gn){const as=gn.g?gn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(as){var z=I.h;z.g||as.indexOf("spdy")==-1&&as.indexOf("quic")==-1&&as.indexOf("h2")==-1||(z.j=z.l,z.g=new Set,z.h&&(da(z,z.h),z.h=null))}if(I.D){const io=gn.g?gn.g.getResponseHeader("X-HTTP-Session-Id"):null;io&&(I.ya=io,We(I.I,I.D,io))}}y.G=3,y.l&&y.l.ua(),y.ba&&(y.R=Date.now()-u.F,y.j.info("Handshake RTT: "+y.R+"ms")),I=y;var Z=u;if(I.qa=Ql(I,I.J?I.ia:null,I.W),Z.K){Ml(I.h,Z);var He=Z,St=I.L;St&&(He.I=St),He.B&&(es(He),Qe(He)),I.g=Z}else os(I);0<y.i.length&&ur(y)}else Fe[0]!="stop"&&Fe[0]!="close"||br(y,7);else y.G==3&&(Fe[0]=="stop"||Fe[0]=="close"?Fe[0]=="stop"?br(y,7):Vt(y):Fe[0]!="noop"&&y.l&&y.l.ta(Fe),y.v=0)}}Pr(4)}catch{}}var Vl=class{constructor(u,p){this.g=u,this.map=p}};function ts(u){this.l=u||10,f.PerformanceNavigationTiming?(u=f.performance.getEntriesByType("navigation"),u=0<u.length&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(f.chrome&&f.chrome.loadTimes&&f.chrome.loadTimes()&&f.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function fn(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function Ll(u){return u.h?1:u.g?u.g.size:0}function Yt(u,p){return u.h?u.h==p:u.g?u.g.has(p):!1}function da(u,p){u.g?u.g.add(p):u.h=p}function Ml(u,p){u.h&&u.h==p?u.h=null:u.g&&u.g.has(p)&&u.g.delete(p)}ts.prototype.cancel=function(){if(this.i=Fl(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function Fl(u){if(u.h!=null)return u.i.concat(u.h.D);if(u.g!=null&&u.g.size!==0){let p=u.i;for(const y of u.g.values())p=p.concat(y.D);return p}return $(u.i)}function Ws(u){if(u.V&&typeof u.V=="function")return u.V();if(typeof Map<"u"&&u instanceof Map||typeof Set<"u"&&u instanceof Set)return Array.from(u.values());if(typeof u=="string")return u.split("");if(g(u)){for(var p=[],y=u.length,I=0;I<y;I++)p.push(u[I]);return p}p=[],y=0;for(I in u)p[y++]=u[I];return p}function Gs(u){if(u.na&&typeof u.na=="function")return u.na();if(!u.V||typeof u.V!="function"){if(typeof Map<"u"&&u instanceof Map)return Array.from(u.keys());if(!(typeof Set<"u"&&u instanceof Set)){if(g(u)||typeof u=="string"){var p=[];u=u.length;for(var y=0;y<u;y++)p.push(y);return p}p=[],y=0;for(const I in u)p[y++]=I;return p}}}function ni(u,p){if(u.forEach&&typeof u.forEach=="function")u.forEach(p,void 0);else if(g(u)||typeof u=="string")Array.prototype.forEach.call(u,p,void 0);else for(var y=Gs(u),I=Ws(u),M=I.length,z=0;z<M;z++)p.call(void 0,I[z],y&&y[z],u)}var ns=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function oh(u,p){if(u){u=u.split("&");for(var y=0;y<u.length;y++){var I=u[y].indexOf("="),M=null;if(0<=I){var z=u[y].substring(0,I);M=u[y].substring(I+1)}else z=u[y];p(z,M?decodeURIComponent(M.replace(/\+/g," ")):"")}}}function Cr(u){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,u instanceof Cr){this.h=u.h,rs(this,u.j),this.o=u.o,this.g=u.g,ri(this,u.s),this.l=u.l;var p=u.i,y=new or;y.i=p.i,p.g&&(y.g=new Map(p.g),y.h=p.h),ii(this,y),this.m=u.m}else u&&(p=String(u).match(ns))?(this.h=!1,rs(this,p[1]||"",!0),this.o=Ve(p[2]||""),this.g=Ve(p[3]||"",!0),ri(this,p[4]),this.l=Ve(p[5]||"",!0),ii(this,p[6]||"",!0),this.m=Ve(p[7]||"")):(this.h=!1,this.i=new or(null,this.h))}Cr.prototype.toString=function(){var u=[],p=this.j;p&&u.push(oi(p,Ks,!0),":");var y=this.g;return(y||p=="file")&&(u.push("//"),(p=this.o)&&u.push(oi(p,Ks,!0),"@"),u.push(encodeURIComponent(String(y)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),y=this.s,y!=null&&u.push(":",String(y))),(y=this.l)&&(this.g&&y.charAt(0)!="/"&&u.push("/"),u.push(oi(y,y.charAt(0)=="/"?Bl:Ul,!0))),(y=this.i.toString())&&u.push("?",y),(y=this.m)&&u.push("#",oi(y,fa)),u.join("")};function pn(u){return new Cr(u)}function rs(u,p,y){u.j=y?Ve(p,!0):p,u.j&&(u.j=u.j.replace(/:$/,""))}function ri(u,p){if(p){if(p=Number(p),isNaN(p)||0>p)throw Error("Bad port number "+p);u.s=p}else u.s=null}function ii(u,p,y){p instanceof or?(u.i=p,ar(u.i,u.h)):(y||(p=oi(p,zl)),u.i=new or(p,u.h))}function We(u,p,y){u.i.set(p,y)}function si(u){return We(u,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),u}function Ve(u,p){return u?p?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function oi(u,p,y){return typeof u=="string"?(u=encodeURI(u).replace(p,jl),y&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function jl(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var Ks=/[#\/\?@]/g,Ul=/[#\?:]/g,Bl=/[#\?]/g,zl=/[#\?@]/g,fa=/#/g;function or(u,p){this.h=this.g=null,this.i=u||null,this.j=!!p}function Ot(u){u.g||(u.g=new Map,u.h=0,u.i&&oh(u.i,function(p,y){u.add(decodeURIComponent(p.replace(/\+/g," ")),y)}))}n=or.prototype,n.add=function(u,p){Ot(this),this.i=null,u=Sn(this,u);var y=this.g.get(u);return y||this.g.set(u,y=[]),y.push(p),this.h+=1,this};function zn(u,p){Ot(u),p=Sn(u,p),u.g.has(p)&&(u.i=null,u.h-=u.g.get(p).length,u.g.delete(p))}function $n(u,p){return Ot(u),p=Sn(u,p),u.g.has(p)}n.forEach=function(u,p){Ot(this),this.g.forEach(function(y,I){y.forEach(function(M){u.call(p,M,I,this)},this)},this)},n.na=function(){Ot(this);const u=Array.from(this.g.values()),p=Array.from(this.g.keys()),y=[];for(let I=0;I<p.length;I++){const M=u[I];for(let z=0;z<M.length;z++)y.push(p[I])}return y},n.V=function(u){Ot(this);let p=[];if(typeof u=="string")$n(this,u)&&(p=p.concat(this.g.get(Sn(this,u))));else{u=Array.from(this.g.values());for(let y=0;y<u.length;y++)p=p.concat(u[y])}return p},n.set=function(u,p){return Ot(this),this.i=null,u=Sn(this,u),$n(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[p]),this.h+=1,this},n.get=function(u,p){return u?(u=this.V(u),0<u.length?String(u[0]):p):p};function ai(u,p,y){zn(u,p),0<y.length&&(u.i=null,u.g.set(Sn(u,p),$(y)),u.h+=y.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],p=Array.from(this.g.keys());for(var y=0;y<p.length;y++){var I=p[y];const z=encodeURIComponent(String(I)),Z=this.V(I);for(I=0;I<Z.length;I++){var M=z;Z[I]!==""&&(M+="="+encodeURIComponent(String(Z[I]))),u.push(M)}}return this.i=u.join("&")};function Sn(u,p){return p=String(p),u.j&&(p=p.toLowerCase()),p}function ar(u,p){p&&!u.j&&(Ot(u),u.i=null,u.g.forEach(function(y,I){var M=I.toLowerCase();I!=M&&(zn(this,I),ai(this,M,y))},u)),u.j=p}function ah(u,p){const y=new Ji;if(f.Image){const I=new Image;I.onload=B(tn,y,"TestLoadImage: loaded",!0,p,I),I.onerror=B(tn,y,"TestLoadImage: error",!1,p,I),I.onabort=B(tn,y,"TestLoadImage: abort",!1,p,I),I.ontimeout=B(tn,y,"TestLoadImage: timeout",!1,p,I),f.setTimeout(function(){I.ontimeout&&I.ontimeout()},1e4),I.src=u}else p(!1)}function $l(u,p){const y=new Ji,I=new AbortController,M=setTimeout(()=>{I.abort(),tn(y,"TestPingServer: timeout",!1,p)},1e4);fetch(u,{signal:I.signal}).then(z=>{clearTimeout(M),z.ok?tn(y,"TestPingServer: ok",!0,p):tn(y,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout(M),tn(y,"TestPingServer: error",!1,p)})}function tn(u,p,y,I,M){try{M&&(M.onload=null,M.onerror=null,M.onabort=null,M.ontimeout=null),I(y)}catch{}}function lh(){this.g=new ia}function ql(u,p,y){const I=y||"";try{ni(u,function(M,z){let Z=M;v(M)&&(Z=na(M)),p.push(I+z+"="+encodeURIComponent(Z))})}catch(M){throw p.push(I+"type="+encodeURIComponent("_badmap")),M}}function Rr(u){this.l=u.Ub||null,this.j=u.eb||!1}L(Rr,Qi),Rr.prototype.g=function(){return new is(this.l,this.j)},Rr.prototype.i=(function(u){return function(){return u}})({});function is(u,p){Tt.call(this),this.D=u,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}L(is,Tt),n=is.prototype,n.open=function(u,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=u,this.A=p,this.readyState=1,Hn(this)},n.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const p={headers:this.u,method:this.B,credentials:this.m,cache:void 0};u&&(p.body=u),(this.D||f).fetch(new Request(this.A,p)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,qn(this)),this.readyState=0},n.Sa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Hn(this)),this.g&&(this.readyState=3,Hn(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof f.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Hl(this)}else u.text().then(this.Ra.bind(this),this.ga.bind(this))};function Hl(u){u.j.read().then(u.Pa.bind(u)).catch(u.ga.bind(u))}n.Pa=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var p=u.value?u.value:new Uint8Array(0);(p=this.v.decode(p,{stream:!u.done}))&&(this.response=this.responseText+=p)}u.done?qn(this):Hn(this),this.readyState==3&&Hl(this)}},n.Ra=function(u){this.g&&(this.response=this.responseText=u,qn(this))},n.Qa=function(u){this.g&&(this.response=u,qn(this))},n.ga=function(){this.g&&qn(this)};function qn(u){u.readyState=4,u.l=null,u.j=null,u.v=null,Hn(u)}n.setRequestHeader=function(u,p){this.u.append(u,p)},n.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],p=this.h.entries();for(var y=p.next();!y.done;)y=y.value,u.push(y[0]+": "+y[1]),y=p.next();return u.join(`\r
`)};function Hn(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(is.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function Nr(u){let p="";return me(u,function(y,I){p+=I,p+=":",p+=y,p+=`\r
`}),p}function li(u,p,y){e:{for(I in y){var I=!1;break e}I=!0}I||(y=Nr(y),typeof u=="string"?y!=null&&encodeURIComponent(String(y)):We(u,p,y))}function nt(u){Tt.call(this),this.headers=new Map,this.o=u||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}L(nt,Tt);var uh=/^https?$/i,pa=["POST","PUT"];n=nt.prototype,n.Ha=function(u){this.J=u},n.ea=function(u,p,y,I){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);p=p?p.toUpperCase():"GET",this.D=u,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Un.g(),this.v=this.o?Fs(this.o):Fs(Un),this.g.onreadystatechange=S(this.Ea,this);try{this.B=!0,this.g.open(p,String(u),!0),this.B=!1}catch(z){ss(this,z);return}if(u=y||"",y=new Map(this.headers),I)if(Object.getPrototypeOf(I)===Object.prototype)for(var M in I)y.set(M,I[M]);else if(typeof I.keys=="function"&&typeof I.get=="function")for(const z of I.keys())y.set(z,I.get(z));else throw Error("Unknown input type for opt_headers: "+String(I));I=Array.from(y.keys()).find(z=>z.toLowerCase()=="content-type"),M=f.FormData&&u instanceof f.FormData,!(0<=Array.prototype.indexOf.call(pa,p,void 0))||I||M||y.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[z,Z]of y)this.g.setRequestHeader(z,Z);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ys(this),this.u=!0,this.g.send(u),this.u=!1}catch(z){ss(this,z)}};function ss(u,p){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=p,u.m=5,Qs(u),mn(u)}function Qs(u){u.A||(u.A=!0,It(u,"complete"),It(u,"error"))}n.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=u||7,It(this,"complete"),It(this,"abort"),mn(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),mn(this,!0)),nt.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?ma(this):this.bb())},n.bb=function(){ma(this)};function ma(u){if(u.h&&typeof h<"u"&&(!u.v[1]||nn(u)!=4||u.Z()!=2)){if(u.u&&nn(u)==4)Zo(u.Ea,0,u);else if(It(u,"readystatechange"),nn(u)==4){u.h=!1;try{const Z=u.Z();e:switch(Z){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var y;if(!(y=p)){var I;if(I=Z===0){var M=String(u.D).match(ns)[1]||null;!M&&f.self&&f.self.location&&(M=f.self.location.protocol.slice(0,-1)),I=!uh.test(M?M.toLowerCase():"")}y=I}if(y)It(u,"complete"),It(u,"success");else{u.m=6;try{var z=2<nn(u)?u.g.statusText:""}catch{z=""}u.l=z+" ["+u.Z()+"]",Qs(u)}}finally{mn(u)}}}}function mn(u,p){if(u.g){Ys(u);const y=u.g,I=u.v[0]?()=>{}:null;u.g=null,u.v=null,p||It(u,"ready");try{y.onreadystatechange=I}catch{}}}function Ys(u){u.I&&(f.clearTimeout(u.I),u.I=null)}n.isActive=function(){return!!this.g};function nn(u){return u.g?u.g.readyState:0}n.Z=function(){try{return 2<nn(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(u){if(this.g){var p=this.g.responseText;return u&&p.indexOf(u)==0&&(p=p.substring(u.length)),ra(p)}};function ga(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.H){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function Js(u){const p={};u=(u.g&&2<=nn(u)&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let I=0;I<u.length;I++){if(fe(u[I]))continue;var y=x(u[I]);const M=y[0];if(y=y[1],typeof y!="string")continue;y=y.trim();const z=p[M]||[];p[M]=z,z.push(y)}N(p,function(I){return I.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function lr(u,p,y){return y&&y.internalChannelParams&&y.internalChannelParams[u]||p}function ya(u){this.Aa=0,this.i=[],this.j=new Ji,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=lr("failFast",!1,u),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=lr("baseRetryDelayMs",5e3,u),this.cb=lr("retryDelaySeedMs",1e4,u),this.Wa=lr("forwardChannelMaxRetries",2,u),this.wa=lr("forwardChannelRequestTimeoutMs",2e4,u),this.pa=u&&u.xmlHttpFactory||void 0,this.Xa=u&&u.Tb||void 0,this.Ca=u&&u.useFetchStreams||!1,this.L=void 0,this.J=u&&u.supportsCrossDomainXhr||!1,this.K="",this.h=new ts(u&&u.concurrentRequestLimit),this.Da=new lh,this.P=u&&u.fastHandshake||!1,this.O=u&&u.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=u&&u.Rb||!1,u&&u.xa&&this.j.xa(),u&&u.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&u&&u.detectBufferingProxy||!1,this.ja=void 0,u&&u.longPollingTimeout&&0<u.longPollingTimeout&&(this.ja=u.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=ya.prototype,n.la=8,n.G=1,n.connect=function(u,p,y,I){ht(0),this.W=u,this.H=p||{},y&&I!==void 0&&(this.H.OSID=y,this.H.OAID=I),this.F=this.X,this.I=Ql(this,null,this.W),ur(this)};function Vt(u){if(Xs(u),u.G==3){var p=u.U++,y=pn(u.I);if(We(y,"SID",u.K),We(y,"RID",p),We(y,"TYPE","terminate"),Dr(u,y),p=new Bn(u,u.j,p),p.L=2,p.v=si(pn(y)),y=!1,f.navigator&&f.navigator.sendBeacon)try{y=f.navigator.sendBeacon(p.v.toString(),"")}catch{}!y&&f.Image&&(new Image().src=p.v,y=!0),y||(p.g=Yl(p.j,null),p.g.ea(p.v)),p.F=Date.now(),Qe(p)}Kl(u)}function Wn(u){u.g&&(va(u),u.g.cancel(),u.g=null)}function Xs(u){Wn(u),u.u&&(f.clearTimeout(u.u),u.u=null),to(u),u.h.cancel(),u.s&&(typeof u.s=="number"&&f.clearTimeout(u.s),u.s=null)}function ur(u){if(!fn(u.h)&&!u.s){u.s=!0;var p=u.Ga;Oe||te(),ee||(Oe(),ee=!0),re.add(p,u),u.B=0}}function ch(u,p){return Ll(u.h)>=u.h.j-(u.s?1:0)?!1:u.s?(u.i=p.D.concat(u.i),!0):u.G==1||u.G==2||u.B>=(u.Va?0:u.Wa)?!1:(u.s=Fn(S(u.Ga,u,p),Gl(u,u.B)),u.B++,!0)}n.Ga=function(u){if(this.s)if(this.s=null,this.G==1){if(!u){this.U=Math.floor(1e5*Math.random()),u=this.U++;const M=new Bn(this,this.j,u);let z=this.o;if(this.S&&(z?(z=A(z),D(z,this.S)):z=this.S),this.m!==null||this.O||(M.H=z,z=null),this.P)e:{for(var p=0,y=0;y<this.i.length;y++){t:{var I=this.i[y];if("__data__"in I.map&&(I=I.map.__data__,typeof I=="string")){I=I.length;break t}I=void 0}if(I===void 0)break;if(p+=I,4096<p){p=y;break e}if(p===4096||y===this.i.length-1){p=y+1;break e}}p=1e3}else p=1e3;p=ui(this,M,p),y=pn(this.I),We(y,"RID",u),We(y,"CVER",22),this.D&&We(y,"X-HTTP-Session-Id",this.D),Dr(this,y),z&&(this.O?p="headers="+encodeURIComponent(String(Nr(z)))+"&"+p:this.m&&li(y,this.m,z)),da(this.h,M),this.Ua&&We(y,"TYPE","init"),this.P?(We(y,"$req",p),We(y,"SID","null"),M.T=!0,Hs(M,y,null)):Hs(M,y,p),this.G=2}}else this.G==3&&(u?Zs(this,u):this.i.length==0||fn(this.h)||Zs(this))};function Zs(u,p){var y;p?y=p.l:y=u.U++;const I=pn(u.I);We(I,"SID",u.K),We(I,"RID",y),We(I,"AID",u.T),Dr(u,I),u.m&&u.o&&li(I,u.m,u.o),y=new Bn(u,u.j,y,u.B+1),u.m===null&&(y.H=u.o),p&&(u.i=p.D.concat(u.i)),p=ui(u,y,1e3),y.I=Math.round(.5*u.wa)+Math.round(.5*u.wa*Math.random()),da(u.h,y),Hs(y,I,p)}function Dr(u,p){u.H&&me(u.H,function(y,I){We(p,I,y)}),u.l&&ni({},function(y,I){We(p,I,y)})}function ui(u,p,y){y=Math.min(u.i.length,y);var I=u.l?S(u.l.Na,u.l,u):null;e:{var M=u.i;let z=-1;for(;;){const Z=["count="+y];z==-1?0<y?(z=M[0].g,Z.push("ofs="+z)):z=0:Z.push("ofs="+z);let He=!0;for(let St=0;St<y;St++){let Fe=M[St].g;const Ct=M[St].map;if(Fe-=z,0>Fe)z=Math.max(0,M[St].g-100),He=!1;else try{ql(Ct,Z,"req"+Fe+"_")}catch{I&&I(Ct)}}if(He){I=Z.join("&");break e}}}return u=u.i.splice(0,y),p.D=u,I}function os(u){if(!u.g&&!u.u){u.Y=1;var p=u.Fa;Oe||te(),ee||(Oe(),ee=!0),re.add(p,u),u.v=0}}function eo(u){return u.g||u.u||3<=u.v?!1:(u.Y++,u.u=Fn(S(u.Fa,u),Gl(u,u.v)),u.v++,!0)}n.Fa=function(){if(this.u=null,Wl(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var u=2*this.R;this.j.info("BP detection timer enabled: "+u),this.A=Fn(S(this.ab,this),u)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,ht(10),Wn(this),Wl(this))};function va(u){u.A!=null&&(f.clearTimeout(u.A),u.A=null)}function Wl(u){u.g=new Bn(u,u.j,"rpc",u.Y),u.m===null&&(u.g.H=u.o),u.g.O=0;var p=pn(u.qa);We(p,"RID","rpc"),We(p,"SID",u.K),We(p,"AID",u.T),We(p,"CI",u.F?"0":"1"),!u.F&&u.ja&&We(p,"TO",u.ja),We(p,"TYPE","xmlhttp"),Dr(u,p),u.m&&u.o&&li(p,u.m,u.o),u.L&&(u.g.I=u.L);var y=u.g;u=u.ia,y.L=1,y.v=si(pn(p)),y.m=null,y.P=!0,ca(y,u)}n.Za=function(){this.C!=null&&(this.C=null,Wn(this),eo(this),ht(19))};function to(u){u.C!=null&&(f.clearTimeout(u.C),u.C=null)}function no(u,p){var y=null;if(u.g==p){to(u),va(u),u.g=null;var I=2}else if(Yt(u.h,p))y=p.D,Ml(u.h,p),I=1;else return;if(u.G!=0){if(p.o)if(I==1){y=p.m?p.m.length:0,p=Date.now()-p.F;var M=u.B;I=Yi(),It(I,new Bs(I,y)),ur(u)}else os(u);else if(M=p.s,M==3||M==0&&0<p.X||!(I==1&&ch(u,p)||I==2&&eo(u)))switch(y&&0<y.length&&(p=u.h,p.i=p.i.concat(y)),M){case 1:br(u,5);break;case 4:br(u,10);break;case 3:br(u,6);break;default:br(u,2)}}}function Gl(u,p){let y=u.Ta+Math.floor(Math.random()*u.cb);return u.isActive()||(y*=2),y*p}function br(u,p){if(u.j.info("Error code "+p),p==2){var y=S(u.fb,u),I=u.Xa;const M=!I;I=new Cr(I||"//www.google.com/images/cleardot.gif"),f.location&&f.location.protocol=="http"||rs(I,"https"),si(I),M?ah(I.toString(),y):$l(I.toString(),y)}else ht(2);u.G=0,u.l&&u.l.sa(p),Kl(u),Xs(u)}n.fb=function(u){u?(this.j.info("Successfully pinged google.com"),ht(2)):(this.j.info("Failed to ping google.com"),ht(1))};function Kl(u){if(u.G=0,u.ka=[],u.l){const p=Fl(u.h);(p.length!=0||u.i.length!=0)&&(q(u.ka,p),q(u.ka,u.i),u.h.i.length=0,$(u.i),u.i.length=0),u.l.ra()}}function Ql(u,p,y){var I=y instanceof Cr?pn(y):new Cr(y);if(I.g!="")p&&(I.g=p+"."+I.g),ri(I,I.s);else{var M=f.location;I=M.protocol,p=p?p+"."+M.hostname:M.hostname,M=+M.port;var z=new Cr(null);I&&rs(z,I),p&&(z.g=p),M&&ri(z,M),y&&(z.l=y),I=z}return y=u.D,p=u.ya,y&&p&&We(I,y,p),We(I,"VER",u.la),Dr(u,I),I}function Yl(u,p,y){if(p&&!u.J)throw Error("Can't create secondary domain capable XhrIo object.");return p=u.Ca&&!u.pa?new nt(new Rr({eb:y})):new nt(u.pa),p.Ha(u.J),p}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function _a(){}n=_a.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function ro(){}ro.prototype.g=function(u,p){return new Jt(u,p)};function Jt(u,p){Tt.call(this),this.g=new ya(p),this.l=u,this.h=p&&p.messageUrlParams||null,u=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(u?u["X-WebChannel-Content-Type"]=p.messageContentType:u={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.va&&(u?u["X-WebChannel-Client-Profile"]=p.va:u={"X-WebChannel-Client-Profile":p.va}),this.g.S=u,(u=p&&p.Sb)&&!fe(u)&&(this.g.m=u),this.v=p&&p.supportsCrossDomainXhr||!1,this.u=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!fe(p)&&(this.g.D=p,u=this.h,u!==null&&p in u&&(u=this.h,p in u&&delete u[p])),this.j=new cr(this)}L(Jt,Tt),Jt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Jt.prototype.close=function(){Vt(this.g)},Jt.prototype.o=function(u){var p=this.g;if(typeof u=="string"){var y={};y.__data__=u,u=y}else this.u&&(y={},y.__data__=na(u),u=y);p.i.push(new Vl(p.Ya++,u)),p.G==3&&ur(p)},Jt.prototype.N=function(){this.g.l=null,delete this.j,Vt(this.g),delete this.g,Jt.aa.N.call(this)};function Jl(u){ir.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var p=u.__sm__;if(p){e:{for(const y in p){u=y;break e}u=void 0}(this.i=u)&&(u=this.i,p=p!==null&&u in p?p[u]:void 0),this.data=p}else this.data=u}L(Jl,ir);function Xl(){Us.call(this),this.status=1}L(Xl,Us);function cr(u){this.g=u}L(cr,_a),cr.prototype.ua=function(){It(this.g,"a")},cr.prototype.ta=function(u){It(this.g,new Jl(u))},cr.prototype.sa=function(u){It(this.g,new Xl)},cr.prototype.ra=function(){It(this.g,"b")},ro.prototype.createWebChannel=ro.prototype.g,Jt.prototype.send=Jt.prototype.o,Jt.prototype.open=Jt.prototype.m,Jt.prototype.close=Jt.prototype.close,q_=function(){return new ro},$_=function(){return Yi()},z_=sr,df={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},$s.NO_ERROR=0,$s.TIMEOUT=8,$s.HTTP_ERROR=6,rc=$s,Dl.COMPLETE="complete",B_=Dl,js.EventType=Tn,Tn.OPEN="a",Tn.CLOSE="b",Tn.ERROR="c",Tn.MESSAGE="d",Tt.prototype.listen=Tt.prototype.K,Ka=js,nt.prototype.listenOnce=nt.prototype.L,nt.prototype.getLastError=nt.prototype.Ka,nt.prototype.getLastErrorCode=nt.prototype.Ba,nt.prototype.getStatus=nt.prototype.Z,nt.prototype.getResponseJson=nt.prototype.Oa,nt.prototype.getResponseText=nt.prototype.oa,nt.prototype.send=nt.prototype.ea,nt.prototype.setWithCredentials=nt.prototype.Ha,U_=nt}).apply(typeof Gu<"u"?Gu:typeof self<"u"?self:typeof window<"u"?window:{});const Ry="@firebase/firestore",Ny="4.8.0";/**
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
 */let Wo="11.10.0";/**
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
 */const Cs=new Of("@firebase/firestore");function ko(){return Cs.logLevel}function se(n,...e){if(Cs.logLevel<=be.DEBUG){const t=e.map(Gf);Cs.debug(`Firestore (${Wo}): ${n}`,...t)}}function Yr(n,...e){if(Cs.logLevel<=be.ERROR){const t=e.map(Gf);Cs.error(`Firestore (${Wo}): ${n}`,...t)}}function Vi(n,...e){if(Cs.logLevel<=be.WARN){const t=e.map(Gf);Cs.warn(`Firestore (${Wo}): ${n}`,...t)}}function Gf(n){if(typeof n=="string")return n;try{/**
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
*/return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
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
 */function Ee(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,H_(n,s,t)}function H_(n,e,t){let s=`FIRESTORE (${Wo}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw Yr(s),new Error(s)}function $e(n,e,t,s){let o="Unexpected state";typeof t=="string"?o=t:s=t,n||H_(e,o,s)}function Ae(n,e){return n}/**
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
 */const H={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class ne extends Ar{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class xi{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class W_{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class lA{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Wt.UNAUTHENTICATED)))}shutdown(){}}class uA{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class cA{constructor(e){this.t=e,this.currentUser=Wt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){$e(this.o===void 0,42304);let s=this.i;const o=g=>this.i!==s?(s=this.i,t(g)):Promise.resolve();let l=new xi;this.o=()=>{this.i++,this.currentUser=this.u(),l.resolve(),l=new xi,e.enqueueRetryable((()=>o(this.currentUser)))};const h=()=>{const g=l;e.enqueueRetryable((async()=>{await g.promise,await o(this.currentUser)}))},f=g=>{se("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=g,this.o&&(this.auth.addAuthTokenListener(this.o),h())};this.t.onInit((g=>f(g))),setTimeout((()=>{if(!this.auth){const g=this.t.getImmediate({optional:!0});g?f(g):(se("FirebaseAuthCredentialsProvider","Auth not yet detected"),l.resolve(),l=new xi)}}),0),h()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(se("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?($e(typeof s.accessToken=="string",31837,{l:s}),new W_(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return $e(e===null||typeof e=="string",2055,{h:e}),new Wt(e)}}class hA{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=Wt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class dA{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new hA(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Wt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Dy{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class fA{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,bn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){$e(this.o===void 0,3512);const s=l=>{l.error!=null&&se("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${l.error.message}`);const h=l.token!==this.m;return this.m=l.token,se("FirebaseAppCheckTokenProvider",`Received ${h?"new":"existing"} token.`),h?t(l.token):Promise.resolve()};this.o=l=>{e.enqueueRetryable((()=>s(l)))};const o=l=>{se("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=l,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((l=>o(l))),setTimeout((()=>{if(!this.appCheck){const l=this.V.getImmediate({optional:!0});l?o(l):se("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Dy(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?($e(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Dy(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function pA(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}/**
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
 */function G_(){return new TextEncoder}/**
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
 */class Kf{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const o=pA(40);for(let l=0;l<o.length;++l)s.length<20&&o[l]<t&&(s+=e.charAt(o[l]%62))}return s}}function Ce(n,e){return n<e?-1:n>e?1:0}function ff(n,e){let t=0;for(;t<n.length&&t<e.length;){const s=n.codePointAt(t),o=e.codePointAt(t);if(s!==o){if(s<128&&o<128)return Ce(s,o);{const l=G_(),h=mA(l.encode(by(n,t)),l.encode(by(e,t)));return h!==0?h:Ce(s,o)}}t+=s>65535?2:1}return Ce(n.length,e.length)}function by(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function mA(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return Ce(n[t],e[t]);return Ce(n.length,e.length)}function Mo(n,e,t){return n.length===e.length&&n.every(((s,o)=>t(s,e[o])))}/**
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
 */const xy="__name__";class mr{constructor(e,t,s){t===void 0?t=0:t>e.length&&Ee(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&Ee(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return mr.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof mr?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const s=Math.min(e.length,t.length);for(let o=0;o<s;o++){const l=mr.compareSegments(e.get(o),t.get(o));if(l!==0)return l}return Ce(e.length,t.length)}static compareSegments(e,t){const s=mr.isNumericId(e),o=mr.isNumericId(t);return s&&!o?-1:!s&&o?1:s&&o?mr.extractNumericId(e).compare(mr.extractNumericId(t)):ff(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return bi.fromString(e.substring(4,e.length-2))}}class Je extends mr{construct(e,t,s){return new Je(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const s of e){if(s.indexOf("//")>=0)throw new ne(H.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((o=>o.length>0)))}return new Je(t)}static emptyPath(){return new Je([])}}const gA=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class jt extends mr{construct(e,t,s){return new jt(e,t,s)}static isValidIdentifier(e){return gA.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),jt.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===xy}static keyField(){return new jt([xy])}static fromServerFormat(e){const t=[];let s="",o=0;const l=()=>{if(s.length===0)throw new ne(H.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""};let h=!1;for(;o<e.length;){const f=e[o];if(f==="\\"){if(o+1===e.length)throw new ne(H.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const g=e[o+1];if(g!=="\\"&&g!=="."&&g!=="`")throw new ne(H.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=g,o+=2}else f==="`"?(h=!h,o++):f!=="."||h?(s+=f,o++):(l(),o++)}if(l(),h)throw new ne(H.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new jt(t)}static emptyPath(){return new jt([])}}/**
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
 */class pe{constructor(e){this.path=e}static fromPath(e){return new pe(Je.fromString(e))}static fromName(e){return new pe(Je.fromString(e).popFirst(5))}static empty(){return new pe(Je.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Je.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Je.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new pe(new Je(e.slice()))}}/**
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
 */function K_(n,e,t){if(!t)throw new ne(H.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function yA(n,e,t,s){if(e===!0&&s===!0)throw new ne(H.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Oy(n){if(!pe.isDocumentKey(n))throw new ne(H.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Vy(n){if(pe.isDocumentKey(n))throw new ne(H.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Q_(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Mc(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Ee(12329,{type:typeof n})}function Vn(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new ne(H.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Mc(n);throw new ne(H.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function _t(n,e){const t={typeString:n};return e&&(t.value=e),t}function Tl(n,e){if(!Q_(n))throw new ne(H.INVALID_ARGUMENT,"JSON must be an object");let t;for(const s in e)if(e[s]){const o=e[s].typeString,l="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}const h=n[s];if(o&&typeof h!==o){t=`JSON field '${s}' must be a ${o}.`;break}if(l!==void 0&&h!==l.value){t=`Expected '${s}' field to equal '${l.value}'`;break}}if(t)throw new ne(H.INVALID_ARGUMENT,t);return!0}/**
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
 */const Ly=-62135596800,My=1e6;class et{static now(){return et.fromMillis(Date.now())}static fromDate(e){return et.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*My);return new et(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new ne(H.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new ne(H.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Ly)throw new ne(H.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new ne(H.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/My}_compareTo(e){return this.seconds===e.seconds?Ce(this.nanoseconds,e.nanoseconds):Ce(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:et._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Tl(e,et._jsonSchema))return new et(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Ly;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}et._jsonSchemaVersion="firestore/timestamp/1.0",et._jsonSchema={type:_t("string",et._jsonSchemaVersion),seconds:_t("number"),nanoseconds:_t("number")};/**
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
 */class Se{static fromTimestamp(e){return new Se(e)}static min(){return new Se(new et(0,0))}static max(){return new Se(new et(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const ll=-1;function vA(n,e){const t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,o=Se.fromTimestamp(s===1e9?new et(t+1,0):new et(t,s));return new Li(o,pe.empty(),e)}function _A(n){return new Li(n.readTime,n.key,ll)}class Li{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new Li(Se.min(),pe.empty(),ll)}static max(){return new Li(Se.max(),pe.empty(),ll)}}function wA(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=pe.comparator(n.documentKey,e.documentKey),t!==0?t:Ce(n.largestBatchId,e.largestBatchId))}/**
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
 */const EA="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class TA{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function Go(n){if(n.code!==H.FAILED_PRECONDITION||n.message!==EA)throw n;se("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class G{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Ee(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new G(((s,o)=>{this.nextCallback=l=>{this.wrapSuccess(e,l).next(s,o)},this.catchCallback=l=>{this.wrapFailure(t,l).next(s,o)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof G?t:G.resolve(t)}catch(t){return G.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):G.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):G.reject(t)}static resolve(e){return new G(((t,s)=>{t(e)}))}static reject(e){return new G(((t,s)=>{s(e)}))}static waitFor(e){return new G(((t,s)=>{let o=0,l=0,h=!1;e.forEach((f=>{++o,f.next((()=>{++l,h&&l===o&&t()}),(g=>s(g)))})),h=!0,l===o&&t()}))}static or(e){let t=G.resolve(!1);for(const s of e)t=t.next((o=>o?G.resolve(o):s()));return t}static forEach(e,t){const s=[];return e.forEach(((o,l)=>{s.push(t.call(this,o,l))})),this.waitFor(s)}static mapArray(e,t){return new G(((s,o)=>{const l=e.length,h=new Array(l);let f=0;for(let g=0;g<l;g++){const v=g;t(e[v]).next((w=>{h[v]=w,++f,f===l&&s(h)}),(w=>o(w)))}}))}static doWhile(e,t){return new G(((s,o)=>{const l=()=>{e()===!0?t().next((()=>{l()}),o):s()};l()}))}}function IA(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Ko(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class Fc{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}Fc.ue=-1;/**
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
 */const Qf=-1;function jc(n){return n==null}function vc(n){return n===0&&1/n==-1/0}function SA(n){return typeof n=="number"&&Number.isInteger(n)&&!vc(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const Y_="";function AA(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Fy(e)),e=kA(n.get(t),e);return Fy(e)}function kA(n,e){let t=e;const s=n.length;for(let o=0;o<s;o++){const l=n.charAt(o);switch(l){case"\0":t+="";break;case Y_:t+="";break;default:t+=l}}return t}function Fy(n){return n+Y_+""}/**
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
 */function jy(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Hi(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function J_(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class at{constructor(e,t){this.comparator=e,this.root=t||Ft.EMPTY}insert(e,t){return new at(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ft.BLACK,null,null))}remove(e){return new at(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ft.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){const o=this.comparator(e,s.key);if(o===0)return t+s.left.size;o<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){const e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ku(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ku(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ku(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ku(this.root,e,this.comparator,!0)}}class Ku{constructor(e,t,s,o){this.isReverse=o,this.nodeStack=[];let l=1;for(;!e.isEmpty();)if(l=t?s(e.key,t):1,t&&o&&(l*=-1),l<0)e=this.isReverse?e.left:e.right;else{if(l===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ft{constructor(e,t,s,o,l){this.key=e,this.value=t,this.color=s??Ft.RED,this.left=o??Ft.EMPTY,this.right=l??Ft.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,o,l){return new Ft(e??this.key,t??this.value,s??this.color,o??this.left,l??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let o=this;const l=s(e,o.key);return o=l<0?o.copy(null,null,null,o.left.insert(e,t,s),null):l===0?o.copy(null,t,null,null,null):o.copy(null,null,null,null,o.right.insert(e,t,s)),o.fixUp()}removeMin(){if(this.left.isEmpty())return Ft.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,o=this;if(t(e,o.key)<0)o.left.isEmpty()||o.left.isRed()||o.left.left.isRed()||(o=o.moveRedLeft()),o=o.copy(null,null,null,o.left.remove(e,t),null);else{if(o.left.isRed()&&(o=o.rotateRight()),o.right.isEmpty()||o.right.isRed()||o.right.left.isRed()||(o=o.moveRedRight()),t(e,o.key)===0){if(o.right.isEmpty())return Ft.EMPTY;s=o.right.min(),o=o.copy(s.key,s.value,null,null,o.right.removeMin())}o=o.copy(null,null,null,null,o.right.remove(e,t))}return o.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ft.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ft.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Ee(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Ee(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw Ee(27949);return e+(this.isRed()?0:1)}}Ft.EMPTY=null,Ft.RED=!0,Ft.BLACK=!1;Ft.EMPTY=new class{constructor(){this.size=0}get key(){throw Ee(57766)}get value(){throw Ee(16141)}get color(){throw Ee(16727)}get left(){throw Ee(29726)}get right(){throw Ee(36894)}copy(e,t,s,o,l){return this}insert(e,t,s){return new Ft(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Pt{constructor(e){this.comparator=e,this.data=new at(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const o=s.getNext();if(this.comparator(o.key,e[1])>=0)return;t(o.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Uy(this.data.getIterator())}getIteratorFrom(e){return new Uy(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof Pt)||this.size!==e.size)return!1;const t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){const o=t.getNext().key,l=s.getNext().key;if(this.comparator(o,l)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new Pt(this.comparator);return t.data=e,t}}class Uy{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class wn{constructor(e){this.fields=e,e.sort(jt.comparator)}static empty(){return new wn([])}unionWith(e){let t=new Pt(jt.comparator);for(const s of this.fields)t=t.add(s);for(const s of e)t=t.add(s);return new wn(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Mo(this.fields,e.fields,((t,s)=>t.isEqual(s)))}}/**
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
 */class X_ extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Ut{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(o){try{return atob(o)}catch(l){throw typeof DOMException<"u"&&l instanceof DOMException?new X_("Invalid base64 string: "+l):l}})(e);return new Ut(t)}static fromUint8Array(e){const t=(function(o){let l="";for(let h=0;h<o.length;++h)l+=String.fromCharCode(o[h]);return l})(e);return new Ut(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const s=new Uint8Array(t.length);for(let o=0;o<t.length;o++)s[o]=t.charCodeAt(o);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ce(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ut.EMPTY_BYTE_STRING=new Ut("");const PA=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Mi(n){if($e(!!n,39018),typeof n=="string"){let e=0;const t=PA.exec(n);if($e(!!t,46558,{timestamp:n}),t[1]){let o=t[1];o=(o+"000000000").substr(0,9),e=Number(o)}const s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:ft(n.seconds),nanos:ft(n.nanos)}}function ft(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Fi(n){return typeof n=="string"?Ut.fromBase64String(n):Ut.fromUint8Array(n)}/**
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
 */const Z_="server_timestamp",ew="__type__",tw="__previous_value__",nw="__local_write_time__";function Yf(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[ew])===null||t===void 0?void 0:t.stringValue)===Z_}function Uc(n){const e=n.mapValue.fields[tw];return Yf(e)?Uc(e):e}function ul(n){const e=Mi(n.mapValue.fields[nw].timestampValue);return new et(e.seconds,e.nanos)}/**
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
 */class CA{constructor(e,t,s,o,l,h,f,g,v,w){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=o,this.ssl=l,this.forceLongPolling=h,this.autoDetectLongPolling=f,this.longPollingOptions=g,this.useFetchStreams=v,this.isUsingEmulator=w}}const _c="(default)";class cl{constructor(e,t){this.projectId=e,this.database=t||_c}static empty(){return new cl("","")}get isDefaultDatabase(){return this.database===_c}isEqual(e){return e instanceof cl&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const rw="__type__",RA="__max__",Qu={mapValue:{}},iw="__vector__",wc="value";function ji(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Yf(n)?4:DA(n)?9007199254740991:NA(n)?10:11:Ee(28295,{value:n})}function Ir(n,e){if(n===e)return!0;const t=ji(n);if(t!==ji(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return ul(n).isEqual(ul(e));case 3:return(function(o,l){if(typeof o.timestampValue=="string"&&typeof l.timestampValue=="string"&&o.timestampValue.length===l.timestampValue.length)return o.timestampValue===l.timestampValue;const h=Mi(o.timestampValue),f=Mi(l.timestampValue);return h.seconds===f.seconds&&h.nanos===f.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(o,l){return Fi(o.bytesValue).isEqual(Fi(l.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(o,l){return ft(o.geoPointValue.latitude)===ft(l.geoPointValue.latitude)&&ft(o.geoPointValue.longitude)===ft(l.geoPointValue.longitude)})(n,e);case 2:return(function(o,l){if("integerValue"in o&&"integerValue"in l)return ft(o.integerValue)===ft(l.integerValue);if("doubleValue"in o&&"doubleValue"in l){const h=ft(o.doubleValue),f=ft(l.doubleValue);return h===f?vc(h)===vc(f):isNaN(h)&&isNaN(f)}return!1})(n,e);case 9:return Mo(n.arrayValue.values||[],e.arrayValue.values||[],Ir);case 10:case 11:return(function(o,l){const h=o.mapValue.fields||{},f=l.mapValue.fields||{};if(jy(h)!==jy(f))return!1;for(const g in h)if(h.hasOwnProperty(g)&&(f[g]===void 0||!Ir(h[g],f[g])))return!1;return!0})(n,e);default:return Ee(52216,{left:n})}}function hl(n,e){return(n.values||[]).find((t=>Ir(t,e)))!==void 0}function Fo(n,e){if(n===e)return 0;const t=ji(n),s=ji(e);if(t!==s)return Ce(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return Ce(n.booleanValue,e.booleanValue);case 2:return(function(l,h){const f=ft(l.integerValue||l.doubleValue),g=ft(h.integerValue||h.doubleValue);return f<g?-1:f>g?1:f===g?0:isNaN(f)?isNaN(g)?0:-1:1})(n,e);case 3:return By(n.timestampValue,e.timestampValue);case 4:return By(ul(n),ul(e));case 5:return ff(n.stringValue,e.stringValue);case 6:return(function(l,h){const f=Fi(l),g=Fi(h);return f.compareTo(g)})(n.bytesValue,e.bytesValue);case 7:return(function(l,h){const f=l.split("/"),g=h.split("/");for(let v=0;v<f.length&&v<g.length;v++){const w=Ce(f[v],g[v]);if(w!==0)return w}return Ce(f.length,g.length)})(n.referenceValue,e.referenceValue);case 8:return(function(l,h){const f=Ce(ft(l.latitude),ft(h.latitude));return f!==0?f:Ce(ft(l.longitude),ft(h.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return zy(n.arrayValue,e.arrayValue);case 10:return(function(l,h){var f,g,v,w;const T=l.fields||{},S=h.fields||{},B=(f=T[wc])===null||f===void 0?void 0:f.arrayValue,L=(g=S[wc])===null||g===void 0?void 0:g.arrayValue,$=Ce(((v=B==null?void 0:B.values)===null||v===void 0?void 0:v.length)||0,((w=L==null?void 0:L.values)===null||w===void 0?void 0:w.length)||0);return $!==0?$:zy(B,L)})(n.mapValue,e.mapValue);case 11:return(function(l,h){if(l===Qu.mapValue&&h===Qu.mapValue)return 0;if(l===Qu.mapValue)return 1;if(h===Qu.mapValue)return-1;const f=l.fields||{},g=Object.keys(f),v=h.fields||{},w=Object.keys(v);g.sort(),w.sort();for(let T=0;T<g.length&&T<w.length;++T){const S=ff(g[T],w[T]);if(S!==0)return S;const B=Fo(f[g[T]],v[w[T]]);if(B!==0)return B}return Ce(g.length,w.length)})(n.mapValue,e.mapValue);default:throw Ee(23264,{le:t})}}function By(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Ce(n,e);const t=Mi(n),s=Mi(e),o=Ce(t.seconds,s.seconds);return o!==0?o:Ce(t.nanos,s.nanos)}function zy(n,e){const t=n.values||[],s=e.values||[];for(let o=0;o<t.length&&o<s.length;++o){const l=Fo(t[o],s[o]);if(l)return l}return Ce(t.length,s.length)}function jo(n){return pf(n)}function pf(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const s=Mi(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Fi(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return pe.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",o=!0;for(const l of t.values||[])o?o=!1:s+=",",s+=pf(l);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){const s=Object.keys(t.fields||{}).sort();let o="{",l=!0;for(const h of s)l?l=!1:o+=",",o+=`${h}:${pf(t.fields[h])}`;return o+"}"})(n.mapValue):Ee(61005,{value:n})}function ic(n){switch(ji(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Uc(n);return e?16+ic(e):16;case 5:return 2*n.stringValue.length;case 6:return Fi(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((o,l)=>o+ic(l)),0)})(n.arrayValue);case 10:case 11:return(function(s){let o=0;return Hi(s.fields,((l,h)=>{o+=l.length+ic(h)})),o})(n.mapValue);default:throw Ee(13486,{value:n})}}function $y(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function mf(n){return!!n&&"integerValue"in n}function Jf(n){return!!n&&"arrayValue"in n}function qy(n){return!!n&&"nullValue"in n}function Hy(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function sc(n){return!!n&&"mapValue"in n}function NA(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[rw])===null||t===void 0?void 0:t.stringValue)===iw}function el(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Hi(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=el(s))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=el(n.arrayValue.values[t]);return e}return Object.assign({},n)}function DA(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===RA}/**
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
 */class hn{constructor(e){this.value=e}static empty(){return new hn({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!sc(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=el(t)}setAll(e){let t=jt.emptyPath(),s={},o=[];e.forEach(((h,f)=>{if(!t.isImmediateParentOf(f)){const g=this.getFieldsMap(t);this.applyChanges(g,s,o),s={},o=[],t=f.popLast()}h?s[f.lastSegment()]=el(h):o.push(f.lastSegment())}));const l=this.getFieldsMap(t);this.applyChanges(l,s,o)}delete(e){const t=this.field(e.popLast());sc(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Ir(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let o=t.mapValue.fields[e.get(s)];sc(o)&&o.mapValue.fields||(o={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=o),t=o}return t.mapValue.fields}applyChanges(e,t,s){Hi(t,((o,l)=>e[o]=l));for(const o of s)delete e[o]}clone(){return new hn(el(this.value))}}function sw(n){const e=[];return Hi(n.fields,((t,s)=>{const o=new jt([t]);if(sc(s)){const l=sw(s.mapValue).fields;if(l.length===0)e.push(o);else for(const h of l)e.push(o.child(h))}else e.push(o)})),new wn(e)}/**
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
 */class Gt{constructor(e,t,s,o,l,h,f){this.key=e,this.documentType=t,this.version=s,this.readTime=o,this.createTime=l,this.data=h,this.documentState=f}static newInvalidDocument(e){return new Gt(e,0,Se.min(),Se.min(),Se.min(),hn.empty(),0)}static newFoundDocument(e,t,s,o){return new Gt(e,1,t,Se.min(),s,o,0)}static newNoDocument(e,t){return new Gt(e,2,t,Se.min(),Se.min(),hn.empty(),0)}static newUnknownDocument(e,t){return new Gt(e,3,t,Se.min(),Se.min(),hn.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Se.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=hn.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=hn.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Se.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Gt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Gt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Ec{constructor(e,t){this.position=e,this.inclusive=t}}function Wy(n,e,t){let s=0;for(let o=0;o<n.position.length;o++){const l=e[o],h=n.position[o];if(l.field.isKeyField()?s=pe.comparator(pe.fromName(h.referenceValue),t.key):s=Fo(h,t.data.field(l.field)),l.dir==="desc"&&(s*=-1),s!==0)break}return s}function Gy(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Ir(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class Tc{constructor(e,t="asc"){this.field=e,this.dir=t}}function bA(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class ow{}class vt extends ow{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new OA(e,t,s):t==="array-contains"?new MA(e,s):t==="in"?new FA(e,s):t==="not-in"?new jA(e,s):t==="array-contains-any"?new UA(e,s):new vt(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new VA(e,s):new LA(e,s)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Fo(t,this.value)):t!==null&&ji(this.value)===ji(t)&&this.matchesComparison(Fo(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Ee(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class nr extends ow{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new nr(e,t)}matches(e){return aw(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function aw(n){return n.op==="and"}function lw(n){return xA(n)&&aw(n)}function xA(n){for(const e of n.filters)if(e instanceof nr)return!1;return!0}function gf(n){if(n instanceof vt)return n.field.canonicalString()+n.op.toString()+jo(n.value);if(lw(n))return n.filters.map((e=>gf(e))).join(",");{const e=n.filters.map((t=>gf(t))).join(",");return`${n.op}(${e})`}}function uw(n,e){return n instanceof vt?(function(s,o){return o instanceof vt&&s.op===o.op&&s.field.isEqual(o.field)&&Ir(s.value,o.value)})(n,e):n instanceof nr?(function(s,o){return o instanceof nr&&s.op===o.op&&s.filters.length===o.filters.length?s.filters.reduce(((l,h,f)=>l&&uw(h,o.filters[f])),!0):!1})(n,e):void Ee(19439)}function cw(n){return n instanceof vt?(function(t){return`${t.field.canonicalString()} ${t.op} ${jo(t.value)}`})(n):n instanceof nr?(function(t){return t.op.toString()+" {"+t.getFilters().map(cw).join(" ,")+"}"})(n):"Filter"}class OA extends vt{constructor(e,t,s){super(e,t,s),this.key=pe.fromName(s.referenceValue)}matches(e){const t=pe.comparator(e.key,this.key);return this.matchesComparison(t)}}class VA extends vt{constructor(e,t){super(e,"in",t),this.keys=hw("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class LA extends vt{constructor(e,t){super(e,"not-in",t),this.keys=hw("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function hw(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>pe.fromName(s.referenceValue)))}class MA extends vt{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Jf(t)&&hl(t.arrayValue,this.value)}}class FA extends vt{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&hl(this.value.arrayValue,t)}}class jA extends vt{constructor(e,t){super(e,"not-in",t)}matches(e){if(hl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!hl(this.value.arrayValue,t)}}class UA extends vt{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Jf(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>hl(this.value.arrayValue,s)))}}/**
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
 */class BA{constructor(e,t=null,s=[],o=[],l=null,h=null,f=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=o,this.limit=l,this.startAt=h,this.endAt=f,this.Pe=null}}function Ky(n,e=null,t=[],s=[],o=null,l=null,h=null){return new BA(n,e,t,s,o,l,h)}function Xf(n){const e=Ae(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>gf(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(l){return l.field.canonicalString()+l.dir})(s))).join(","),jc(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>jo(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>jo(s))).join(",")),e.Pe=t}return e.Pe}function Zf(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!bA(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!uw(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Gy(n.startAt,e.startAt)&&Gy(n.endAt,e.endAt)}function yf(n){return pe.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class Il{constructor(e,t=null,s=[],o=[],l=null,h="F",f=null,g=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=o,this.limit=l,this.limitType=h,this.startAt=f,this.endAt=g,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function zA(n,e,t,s,o,l,h,f){return new Il(n,e,t,s,o,l,h,f)}function Bc(n){return new Il(n)}function Qy(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function dw(n){return n.collectionGroup!==null}function tl(n){const e=Ae(n);if(e.Te===null){e.Te=[];const t=new Set;for(const l of e.explicitOrderBy)e.Te.push(l),t.add(l.field.canonicalString());const s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(h){let f=new Pt(jt.comparator);return h.filters.forEach((g=>{g.getFlattenedFilters().forEach((v=>{v.isInequality()&&(f=f.add(v.field))}))})),f})(e).forEach((l=>{t.has(l.canonicalString())||l.isKeyField()||e.Te.push(new Tc(l,s))})),t.has(jt.keyField().canonicalString())||e.Te.push(new Tc(jt.keyField(),s))}return e.Te}function vr(n){const e=Ae(n);return e.Ie||(e.Ie=$A(e,tl(n))),e.Ie}function $A(n,e){if(n.limitType==="F")return Ky(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((o=>{const l=o.dir==="desc"?"asc":"desc";return new Tc(o.field,l)}));const t=n.endAt?new Ec(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new Ec(n.startAt.position,n.startAt.inclusive):null;return Ky(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function vf(n,e){const t=n.filters.concat([e]);return new Il(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function _f(n,e,t){return new Il(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function zc(n,e){return Zf(vr(n),vr(e))&&n.limitType===e.limitType}function fw(n){return`${Xf(vr(n))}|lt:${n.limitType}`}function Po(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((o=>cw(o))).join(", ")}]`),jc(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((o=>(function(h){return`${h.field.canonicalString()} (${h.dir})`})(o))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((o=>jo(o))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((o=>jo(o))).join(",")),`Target(${s})`})(vr(n))}; limitType=${n.limitType})`}function $c(n,e){return e.isFoundDocument()&&(function(s,o){const l=o.key.path;return s.collectionGroup!==null?o.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(l):pe.isDocumentKey(s.path)?s.path.isEqual(l):s.path.isImmediateParentOf(l)})(n,e)&&(function(s,o){for(const l of tl(s))if(!l.field.isKeyField()&&o.data.field(l.field)===null)return!1;return!0})(n,e)&&(function(s,o){for(const l of s.filters)if(!l.matches(o))return!1;return!0})(n,e)&&(function(s,o){return!(s.startAt&&!(function(h,f,g){const v=Wy(h,f,g);return h.inclusive?v<=0:v<0})(s.startAt,tl(s),o)||s.endAt&&!(function(h,f,g){const v=Wy(h,f,g);return h.inclusive?v>=0:v>0})(s.endAt,tl(s),o))})(n,e)}function qA(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function pw(n){return(e,t)=>{let s=!1;for(const o of tl(n)){const l=HA(o,e,t);if(l!==0)return l;s=s||o.field.isKeyField()}return 0}}function HA(n,e,t){const s=n.field.isKeyField()?pe.comparator(e.key,t.key):(function(l,h,f){const g=h.data.field(l),v=f.data.field(l);return g!==null&&v!==null?Fo(g,v):Ee(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return Ee(19790,{direction:n.dir})}}/**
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
 */class Os{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(const[o,l]of s)if(this.equalsFn(o,e))return l}}has(e){return this.get(e)!==void 0}set(e,t){const s=this.mapKeyFn(e),o=this.inner[s];if(o===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let l=0;l<o.length;l++)if(this.equalsFn(o[l][0],e))return void(o[l]=[e,t]);o.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let o=0;o<s.length;o++)if(this.equalsFn(s[o][0],e))return s.length===1?delete this.inner[t]:s.splice(o,1),this.innerSize--,!0;return!1}forEach(e){Hi(this.inner,((t,s)=>{for(const[o,l]of s)e(o,l)}))}isEmpty(){return J_(this.inner)}size(){return this.innerSize}}/**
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
 */const WA=new at(pe.comparator);function Jr(){return WA}const mw=new at(pe.comparator);function Qa(...n){let e=mw;for(const t of n)e=e.insert(t.key,t);return e}function gw(n){let e=mw;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function Ts(){return nl()}function yw(){return nl()}function nl(){return new Os((n=>n.toString()),((n,e)=>n.isEqual(e)))}const GA=new at(pe.comparator),KA=new Pt(pe.comparator);function xe(...n){let e=KA;for(const t of n)e=e.add(t);return e}const QA=new Pt(Ce);function YA(){return QA}/**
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
 */function ep(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:vc(e)?"-0":e}}function vw(n){return{integerValue:""+n}}function JA(n,e){return SA(e)?vw(e):ep(n,e)}/**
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
 */class qc{constructor(){this._=void 0}}function XA(n,e,t){return n instanceof Ic?(function(o,l){const h={fields:{[ew]:{stringValue:Z_},[nw]:{timestampValue:{seconds:o.seconds,nanos:o.nanoseconds}}}};return l&&Yf(l)&&(l=Uc(l)),l&&(h.fields[tw]=l),{mapValue:h}})(t,e):n instanceof dl?ww(n,e):n instanceof fl?Ew(n,e):(function(o,l){const h=_w(o,l),f=Yy(h)+Yy(o.Ee);return mf(h)&&mf(o.Ee)?vw(f):ep(o.serializer,f)})(n,e)}function ZA(n,e,t){return n instanceof dl?ww(n,e):n instanceof fl?Ew(n,e):t}function _w(n,e){return n instanceof Sc?(function(s){return mf(s)||(function(l){return!!l&&"doubleValue"in l})(s)})(e)?e:{integerValue:0}:null}class Ic extends qc{}class dl extends qc{constructor(e){super(),this.elements=e}}function ww(n,e){const t=Tw(e);for(const s of n.elements)t.some((o=>Ir(o,s)))||t.push(s);return{arrayValue:{values:t}}}class fl extends qc{constructor(e){super(),this.elements=e}}function Ew(n,e){let t=Tw(e);for(const s of n.elements)t=t.filter((o=>!Ir(o,s)));return{arrayValue:{values:t}}}class Sc extends qc{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Yy(n){return ft(n.integerValue||n.doubleValue)}function Tw(n){return Jf(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function ek(n,e){return n.field.isEqual(e.field)&&(function(s,o){return s instanceof dl&&o instanceof dl||s instanceof fl&&o instanceof fl?Mo(s.elements,o.elements,Ir):s instanceof Sc&&o instanceof Sc?Ir(s.Ee,o.Ee):s instanceof Ic&&o instanceof Ic})(n.transform,e.transform)}class tk{constructor(e,t){this.version=e,this.transformResults=t}}class dn{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new dn}static exists(e){return new dn(void 0,e)}static updateTime(e){return new dn(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function oc(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Hc{}function Iw(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new tp(n.key,dn.none()):new Sl(n.key,n.data,dn.none());{const t=n.data,s=hn.empty();let o=new Pt(jt.comparator);for(let l of e.fields)if(!o.has(l)){let h=t.field(l);h===null&&l.length>1&&(l=l.popLast(),h=t.field(l)),h===null?s.delete(l):s.set(l,h),o=o.add(l)}return new Wi(n.key,s,new wn(o.toArray()),dn.none())}}function nk(n,e,t){n instanceof Sl?(function(o,l,h){const f=o.value.clone(),g=Xy(o.fieldTransforms,l,h.transformResults);f.setAll(g),l.convertToFoundDocument(h.version,f).setHasCommittedMutations()})(n,e,t):n instanceof Wi?(function(o,l,h){if(!oc(o.precondition,l))return void l.convertToUnknownDocument(h.version);const f=Xy(o.fieldTransforms,l,h.transformResults),g=l.data;g.setAll(Sw(o)),g.setAll(f),l.convertToFoundDocument(h.version,g).setHasCommittedMutations()})(n,e,t):(function(o,l,h){l.convertToNoDocument(h.version).setHasCommittedMutations()})(0,e,t)}function rl(n,e,t,s){return n instanceof Sl?(function(l,h,f,g){if(!oc(l.precondition,h))return f;const v=l.value.clone(),w=Zy(l.fieldTransforms,g,h);return v.setAll(w),h.convertToFoundDocument(h.version,v).setHasLocalMutations(),null})(n,e,t,s):n instanceof Wi?(function(l,h,f,g){if(!oc(l.precondition,h))return f;const v=Zy(l.fieldTransforms,g,h),w=h.data;return w.setAll(Sw(l)),w.setAll(v),h.convertToFoundDocument(h.version,w).setHasLocalMutations(),f===null?null:f.unionWith(l.fieldMask.fields).unionWith(l.fieldTransforms.map((T=>T.field)))})(n,e,t,s):(function(l,h,f){return oc(l.precondition,h)?(h.convertToNoDocument(h.version).setHasLocalMutations(),null):f})(n,e,t)}function rk(n,e){let t=null;for(const s of n.fieldTransforms){const o=e.data.field(s.field),l=_w(s.transform,o||null);l!=null&&(t===null&&(t=hn.empty()),t.set(s.field,l))}return t||null}function Jy(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,o){return s===void 0&&o===void 0||!(!s||!o)&&Mo(s,o,((l,h)=>ek(l,h)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Sl extends Hc{constructor(e,t,s,o=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=o,this.type=0}getFieldMask(){return null}}class Wi extends Hc{constructor(e,t,s,o,l=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=o,this.fieldTransforms=l,this.type=1}getFieldMask(){return this.fieldMask}}function Sw(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const s=n.data.field(t);e.set(t,s)}})),e}function Xy(n,e,t){const s=new Map;$e(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let o=0;o<t.length;o++){const l=n[o],h=l.transform,f=e.data.field(l.field);s.set(l.field,ZA(h,f,t[o]))}return s}function Zy(n,e,t){const s=new Map;for(const o of n){const l=o.transform,h=t.data.field(o.field);s.set(o.field,XA(l,h,e))}return s}class tp extends Hc{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class ik extends Hc{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class sk{constructor(e,t,s,o){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=o}applyToRemoteDocument(e,t){const s=t.mutationResults;for(let o=0;o<this.mutations.length;o++){const l=this.mutations[o];l.key.isEqual(e.key)&&nk(l,e,s[o])}}applyToLocalView(e,t){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(t=rl(s,e,t,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(t=rl(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const s=yw();return this.mutations.forEach((o=>{const l=e.get(o.key),h=l.overlayedDocument;let f=this.applyToLocalView(h,l.mutatedFields);f=t.has(o.key)?null:f;const g=Iw(h,f);g!==null&&s.set(o.key,g),h.isValidDocument()||h.convertToNoDocument(Se.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),xe())}isEqual(e){return this.batchId===e.batchId&&Mo(this.mutations,e.mutations,((t,s)=>Jy(t,s)))&&Mo(this.baseMutations,e.baseMutations,((t,s)=>Jy(t,s)))}}class np{constructor(e,t,s,o){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=o}static from(e,t,s){$e(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let o=(function(){return GA})();const l=e.mutations;for(let h=0;h<l.length;h++)o=o.insert(l[h].key,s[h].version);return new np(e,t,s,o)}}/**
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
 */class ok{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class ak{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var yt,je;function lk(n){switch(n){case H.OK:return Ee(64938);case H.CANCELLED:case H.UNKNOWN:case H.DEADLINE_EXCEEDED:case H.RESOURCE_EXHAUSTED:case H.INTERNAL:case H.UNAVAILABLE:case H.UNAUTHENTICATED:return!1;case H.INVALID_ARGUMENT:case H.NOT_FOUND:case H.ALREADY_EXISTS:case H.PERMISSION_DENIED:case H.FAILED_PRECONDITION:case H.ABORTED:case H.OUT_OF_RANGE:case H.UNIMPLEMENTED:case H.DATA_LOSS:return!0;default:return Ee(15467,{code:n})}}function Aw(n){if(n===void 0)return Yr("GRPC error has no .code"),H.UNKNOWN;switch(n){case yt.OK:return H.OK;case yt.CANCELLED:return H.CANCELLED;case yt.UNKNOWN:return H.UNKNOWN;case yt.DEADLINE_EXCEEDED:return H.DEADLINE_EXCEEDED;case yt.RESOURCE_EXHAUSTED:return H.RESOURCE_EXHAUSTED;case yt.INTERNAL:return H.INTERNAL;case yt.UNAVAILABLE:return H.UNAVAILABLE;case yt.UNAUTHENTICATED:return H.UNAUTHENTICATED;case yt.INVALID_ARGUMENT:return H.INVALID_ARGUMENT;case yt.NOT_FOUND:return H.NOT_FOUND;case yt.ALREADY_EXISTS:return H.ALREADY_EXISTS;case yt.PERMISSION_DENIED:return H.PERMISSION_DENIED;case yt.FAILED_PRECONDITION:return H.FAILED_PRECONDITION;case yt.ABORTED:return H.ABORTED;case yt.OUT_OF_RANGE:return H.OUT_OF_RANGE;case yt.UNIMPLEMENTED:return H.UNIMPLEMENTED;case yt.DATA_LOSS:return H.DATA_LOSS;default:return Ee(39323,{code:n})}}(je=yt||(yt={}))[je.OK=0]="OK",je[je.CANCELLED=1]="CANCELLED",je[je.UNKNOWN=2]="UNKNOWN",je[je.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",je[je.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",je[je.NOT_FOUND=5]="NOT_FOUND",je[je.ALREADY_EXISTS=6]="ALREADY_EXISTS",je[je.PERMISSION_DENIED=7]="PERMISSION_DENIED",je[je.UNAUTHENTICATED=16]="UNAUTHENTICATED",je[je.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",je[je.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",je[je.ABORTED=10]="ABORTED",je[je.OUT_OF_RANGE=11]="OUT_OF_RANGE",je[je.UNIMPLEMENTED=12]="UNIMPLEMENTED",je[je.INTERNAL=13]="INTERNAL",je[je.UNAVAILABLE=14]="UNAVAILABLE",je[je.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const uk=new bi([4294967295,4294967295],0);function ev(n){const e=G_().encode(n),t=new j_;return t.update(e),new Uint8Array(t.digest())}function tv(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),o=e.getUint32(8,!0),l=e.getUint32(12,!0);return[new bi([t,s],0),new bi([o,l],0)]}class rp{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new Ya(`Invalid padding: ${t}`);if(s<0)throw new Ya(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new Ya(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new Ya(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=bi.fromNumber(this.fe)}pe(e,t,s){let o=e.add(t.multiply(bi.fromNumber(s)));return o.compare(uk)===1&&(o=new bi([o.getBits(0),o.getBits(1)],0)),o.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=ev(e),[s,o]=tv(t);for(let l=0;l<this.hashCount;l++){const h=this.pe(s,o,l);if(!this.ye(h))return!1}return!0}static create(e,t,s){const o=e%8==0?0:8-e%8,l=new Uint8Array(Math.ceil(e/8)),h=new rp(l,o,t);return s.forEach((f=>h.insert(f))),h}insert(e){if(this.fe===0)return;const t=ev(e),[s,o]=tv(t);for(let l=0;l<this.hashCount;l++){const h=this.pe(s,o,l);this.we(h)}}we(e){const t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}}class Ya extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Wc{constructor(e,t,s,o,l){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=o,this.resolvedLimboDocuments=l}static createSynthesizedRemoteEventForCurrentChange(e,t,s){const o=new Map;return o.set(e,Al.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new Wc(Se.min(),o,new at(Ce),Jr(),xe())}}class Al{constructor(e,t,s,o,l){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=o,this.removedDocuments=l}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new Al(s,t,xe(),xe(),xe())}}/**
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
 */class ac{constructor(e,t,s,o){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=o}}class kw{constructor(e,t){this.targetId=e,this.De=t}}class Pw{constructor(e,t,s=Ut.EMPTY_BYTE_STRING,o=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=o}}class nv{constructor(){this.ve=0,this.Ce=rv(),this.Fe=Ut.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=xe(),t=xe(),s=xe();return this.Ce.forEach(((o,l)=>{switch(l){case 0:e=e.add(o);break;case 2:t=t.add(o);break;case 1:s=s.add(o);break;default:Ee(38017,{changeType:l})}})),new Al(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=rv()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,$e(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class ck{constructor(e){this.We=e,this.Ge=new Map,this.ze=Jr(),this.je=Yu(),this.Je=Yu(),this.He=new at(Ce)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:Ee(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,o)=>{this.nt(o)&&t(o)}))}it(e){const t=e.targetId,s=e.De.count,o=this.st(t);if(o){const l=o.target;if(yf(l))if(s===0){const h=new pe(l.path);this.Xe(t,h,Gt.newNoDocument(h,Se.min()))}else $e(s===1,20013,{expectedCount:s});else{const h=this.ot(t);if(h!==s){const f=this._t(e),g=f?this.ut(f,e,h):1;if(g!==0){this.rt(t);const v=g===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,v)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:s="",padding:o=0},hashCount:l=0}=t;let h,f;try{h=Fi(s).toUint8Array()}catch(g){if(g instanceof X_)return Vi("Decoding the base64 bloom filter in existence filter failed ("+g.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw g}try{f=new rp(h,o,l)}catch(g){return Vi(g instanceof Ya?"BloomFilter error: ":"Applying bloom filter failed: ",g),null}return f.fe===0?null:f}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){const s=this.We.getRemoteKeysForTarget(t);let o=0;return s.forEach((l=>{const h=this.We.lt(),f=`projects/${h.projectId}/databases/${h.database}/documents/${l.path.canonicalString()}`;e.mightContain(f)||(this.Xe(t,l,null),o++)})),o}Pt(e){const t=new Map;this.Ge.forEach(((l,h)=>{const f=this.st(h);if(f){if(l.current&&yf(f.target)){const g=new pe(f.target.path);this.Tt(g).has(h)||this.It(h,g)||this.Xe(h,g,Gt.newNoDocument(g,e))}l.Ne&&(t.set(h,l.Le()),l.ke())}}));let s=xe();this.Je.forEach(((l,h)=>{let f=!0;h.forEachWhile((g=>{const v=this.st(g);return!v||v.purpose==="TargetPurposeLimboResolution"||(f=!1,!1)})),f&&(s=s.add(l))})),this.ze.forEach(((l,h)=>h.setReadTime(e)));const o=new Wc(e,t,this.He,this.ze,s);return this.ze=Jr(),this.je=Yu(),this.Je=Yu(),this.He=new at(Ce),o}Ze(e,t){if(!this.nt(e))return;const s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;const o=this.tt(e);this.It(e,t)?o.qe(t,1):o.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new nv,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Pt(Ce),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Pt(Ce),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||se("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new nv),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function Yu(){return new at(pe.comparator)}function rv(){return new at(pe.comparator)}const hk={asc:"ASCENDING",desc:"DESCENDING"},dk={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},fk={and:"AND",or:"OR"};class pk{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function wf(n,e){return n.useProto3Json||jc(e)?e:{value:e}}function Ac(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Cw(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function mk(n,e){return Ac(n,e.toTimestamp())}function _r(n){return $e(!!n,49232),Se.fromTimestamp((function(t){const s=Mi(t);return new et(s.seconds,s.nanos)})(n))}function ip(n,e){return Ef(n,e).canonicalString()}function Ef(n,e){const t=(function(o){return new Je(["projects",o.projectId,"databases",o.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Rw(n){const e=Je.fromString(n);return $e(Ow(e),10190,{key:e.toString()}),e}function Tf(n,e){return ip(n.databaseId,e.path)}function qd(n,e){const t=Rw(e);if(t.get(1)!==n.databaseId.projectId)throw new ne(H.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new ne(H.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new pe(Dw(t))}function Nw(n,e){return ip(n.databaseId,e)}function gk(n){const e=Rw(n);return e.length===4?Je.emptyPath():Dw(e)}function If(n){return new Je(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Dw(n){return $e(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function iv(n,e,t){return{name:Tf(n,e),fields:t.value.mapValue.fields}}function yk(n,e){let t;if("targetChange"in e){e.targetChange;const s=(function(v){return v==="NO_CHANGE"?0:v==="ADD"?1:v==="REMOVE"?2:v==="CURRENT"?3:v==="RESET"?4:Ee(39313,{state:v})})(e.targetChange.targetChangeType||"NO_CHANGE"),o=e.targetChange.targetIds||[],l=(function(v,w){return v.useProto3Json?($e(w===void 0||typeof w=="string",58123),Ut.fromBase64String(w||"")):($e(w===void 0||w instanceof Buffer||w instanceof Uint8Array,16193),Ut.fromUint8Array(w||new Uint8Array))})(n,e.targetChange.resumeToken),h=e.targetChange.cause,f=h&&(function(v){const w=v.code===void 0?H.UNKNOWN:Aw(v.code);return new ne(w,v.message||"")})(h);t=new Pw(s,o,l,f||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const o=qd(n,s.document.name),l=_r(s.document.updateTime),h=s.document.createTime?_r(s.document.createTime):Se.min(),f=new hn({mapValue:{fields:s.document.fields}}),g=Gt.newFoundDocument(o,l,h,f),v=s.targetIds||[],w=s.removedTargetIds||[];t=new ac(v,w,g.key,g)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const o=qd(n,s.document),l=s.readTime?_r(s.readTime):Se.min(),h=Gt.newNoDocument(o,l),f=s.removedTargetIds||[];t=new ac([],f,h.key,h)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const o=qd(n,s.document),l=s.removedTargetIds||[];t=new ac([],l,o,null)}else{if(!("filter"in e))return Ee(11601,{At:e});{e.filter;const s=e.filter;s.targetId;const{count:o=0,unchangedNames:l}=s,h=new ak(o,l),f=s.targetId;t=new kw(f,h)}}return t}function vk(n,e){let t;if(e instanceof Sl)t={update:iv(n,e.key,e.value)};else if(e instanceof tp)t={delete:Tf(n,e.key)};else if(e instanceof Wi)t={update:iv(n,e.key,e.data),updateMask:Pk(e.fieldMask)};else{if(!(e instanceof ik))return Ee(16599,{Rt:e.type});t={verify:Tf(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(l,h){const f=h.transform;if(f instanceof Ic)return{fieldPath:h.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(f instanceof dl)return{fieldPath:h.field.canonicalString(),appendMissingElements:{values:f.elements}};if(f instanceof fl)return{fieldPath:h.field.canonicalString(),removeAllFromArray:{values:f.elements}};if(f instanceof Sc)return{fieldPath:h.field.canonicalString(),increment:f.Ee};throw Ee(20930,{transform:h.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(o,l){return l.updateTime!==void 0?{updateTime:mk(o,l.updateTime)}:l.exists!==void 0?{exists:l.exists}:Ee(27497)})(n,e.precondition)),t}function _k(n,e){return n&&n.length>0?($e(e!==void 0,14353),n.map((t=>(function(o,l){let h=o.updateTime?_r(o.updateTime):_r(l);return h.isEqual(Se.min())&&(h=_r(l)),new tk(h,o.transformResults||[])})(t,e)))):[]}function wk(n,e){return{documents:[Nw(n,e.path)]}}function Ek(n,e){const t={structuredQuery:{}},s=e.path;let o;e.collectionGroup!==null?(o=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(o=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=Nw(n,o);const l=(function(v){if(v.length!==0)return xw(nr.create(v,"and"))})(e.filters);l&&(t.structuredQuery.where=l);const h=(function(v){if(v.length!==0)return v.map((w=>(function(S){return{field:Co(S.field),direction:Sk(S.dir)}})(w)))})(e.orderBy);h&&(t.structuredQuery.orderBy=h);const f=wf(n,e.limit);return f!==null&&(t.structuredQuery.limit=f),e.startAt&&(t.structuredQuery.startAt=(function(v){return{before:v.inclusive,values:v.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(v){return{before:!v.inclusive,values:v.position}})(e.endAt)),{Vt:t,parent:o}}function Tk(n){let e=gk(n.parent);const t=n.structuredQuery,s=t.from?t.from.length:0;let o=null;if(s>0){$e(s===1,65062);const w=t.from[0];w.allDescendants?o=w.collectionId:e=e.child(w.collectionId)}let l=[];t.where&&(l=(function(T){const S=bw(T);return S instanceof nr&&lw(S)?S.getFilters():[S]})(t.where));let h=[];t.orderBy&&(h=(function(T){return T.map((S=>(function(L){return new Tc(Ro(L.field),(function(q){switch(q){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(L.direction))})(S)))})(t.orderBy));let f=null;t.limit&&(f=(function(T){let S;return S=typeof T=="object"?T.value:T,jc(S)?null:S})(t.limit));let g=null;t.startAt&&(g=(function(T){const S=!!T.before,B=T.values||[];return new Ec(B,S)})(t.startAt));let v=null;return t.endAt&&(v=(function(T){const S=!T.before,B=T.values||[];return new Ec(B,S)})(t.endAt)),zA(e,o,h,l,f,"F",g,v)}function Ik(n,e){const t=(function(o){switch(o){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Ee(28987,{purpose:o})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function bw(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const s=Ro(t.unaryFilter.field);return vt.create(s,"==",{doubleValue:NaN});case"IS_NULL":const o=Ro(t.unaryFilter.field);return vt.create(o,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const l=Ro(t.unaryFilter.field);return vt.create(l,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const h=Ro(t.unaryFilter.field);return vt.create(h,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Ee(61313);default:return Ee(60726)}})(n):n.fieldFilter!==void 0?(function(t){return vt.create(Ro(t.fieldFilter.field),(function(o){switch(o){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Ee(58110);default:return Ee(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return nr.create(t.compositeFilter.filters.map((s=>bw(s))),(function(o){switch(o){case"AND":return"and";case"OR":return"or";default:return Ee(1026)}})(t.compositeFilter.op))})(n):Ee(30097,{filter:n})}function Sk(n){return hk[n]}function Ak(n){return dk[n]}function kk(n){return fk[n]}function Co(n){return{fieldPath:n.canonicalString()}}function Ro(n){return jt.fromServerFormat(n.fieldPath)}function xw(n){return n instanceof vt?(function(t){if(t.op==="=="){if(Hy(t.value))return{unaryFilter:{field:Co(t.field),op:"IS_NAN"}};if(qy(t.value))return{unaryFilter:{field:Co(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Hy(t.value))return{unaryFilter:{field:Co(t.field),op:"IS_NOT_NAN"}};if(qy(t.value))return{unaryFilter:{field:Co(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Co(t.field),op:Ak(t.op),value:t.value}}})(n):n instanceof nr?(function(t){const s=t.getFilters().map((o=>xw(o)));return s.length===1?s[0]:{compositeFilter:{op:kk(t.op),filters:s}}})(n):Ee(54877,{filter:n})}function Pk(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Ow(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class Ni{constructor(e,t,s,o,l=Se.min(),h=Se.min(),f=Ut.EMPTY_BYTE_STRING,g=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=o,this.snapshotVersion=l,this.lastLimboFreeSnapshotVersion=h,this.resumeToken=f,this.expectedCount=g}withSequenceNumber(e){return new Ni(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Ni(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Ni(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Ni(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class Ck{constructor(e){this.gt=e}}function Rk(n){const e=Tk({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?_f(e,e.limit,"L"):e}/**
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
 */class Nk{constructor(){this.Dn=new Dk}addToCollectionParentIndex(e,t){return this.Dn.add(t),G.resolve()}getCollectionParents(e,t){return G.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return G.resolve()}deleteFieldIndex(e,t){return G.resolve()}deleteAllFieldIndexes(e){return G.resolve()}createTargetIndexes(e,t){return G.resolve()}getDocumentsMatchingTarget(e,t){return G.resolve(null)}getIndexType(e,t){return G.resolve(0)}getFieldIndexes(e,t){return G.resolve([])}getNextCollectionGroupToUpdate(e){return G.resolve(null)}getMinOffset(e,t){return G.resolve(Li.min())}getMinOffsetFromCollectionGroup(e,t){return G.resolve(Li.min())}updateCollectionGroup(e,t,s){return G.resolve()}updateIndexEntries(e,t){return G.resolve()}}class Dk{constructor(){this.index={}}add(e){const t=e.lastSegment(),s=e.popLast(),o=this.index[t]||new Pt(Je.comparator),l=!o.has(s);return this.index[t]=o.add(s),l}has(e){const t=e.lastSegment(),s=e.popLast(),o=this.index[t];return o&&o.has(s)}getEntries(e){return(this.index[e]||new Pt(Je.comparator)).toArray()}}/**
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
 */const sv={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Vw=41943040;class cn{static withCacheSize(e){return new cn(e,cn.DEFAULT_COLLECTION_PERCENTILE,cn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}}/**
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
 */cn.DEFAULT_COLLECTION_PERCENTILE=10,cn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,cn.DEFAULT=new cn(Vw,cn.DEFAULT_COLLECTION_PERCENTILE,cn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),cn.DISABLED=new cn(-1,0,0);/**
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
 */class Uo{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new Uo(0)}static ur(){return new Uo(-1)}}/**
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
 */const ov="LruGarbageCollector",bk=1048576;function av([n,e],[t,s]){const o=Ce(n,t);return o===0?Ce(e,s):o}class xk{constructor(e){this.Tr=e,this.buffer=new Pt(av),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const s=this.buffer.last();av(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}}class Ok{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){se(ov,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Ko(t)?se(ov,"Ignoring IndexedDB error during garbage collection: ",t):await Go(t)}await this.Rr(3e5)}))}}class Vk{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return G.resolve(Fc.ue);const s=new xk(t);return this.Vr.forEachTarget(e,(o=>s.Er(o.sequenceNumber))).next((()=>this.Vr.gr(e,(o=>s.Er(o))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(se("LruGarbageCollector","Garbage collection skipped; disabled"),G.resolve(sv)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(se("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),sv):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,o,l,h,f,g,v;const w=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((T=>(T>this.params.maximumSequenceNumbersToCollect?(se("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${T}`),o=this.params.maximumSequenceNumbersToCollect):o=T,h=Date.now(),this.nthSequenceNumber(e,o)))).next((T=>(s=T,f=Date.now(),this.removeTargets(e,s,t)))).next((T=>(l=T,g=Date.now(),this.removeOrphanedDocuments(e,s)))).next((T=>(v=Date.now(),ko()<=be.DEBUG&&se("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${h-w}ms
	Determined least recently used ${o} in `+(f-h)+`ms
	Removed ${l} targets in `+(g-f)+`ms
	Removed ${T} documents in `+(v-g)+`ms
Total Duration: ${v-w}ms`),G.resolve({didRun:!0,sequenceNumbersCollected:o,targetsRemoved:l,documentsRemoved:T}))))}}function Lk(n,e){return new Vk(n,e)}/**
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
 */class Mk{constructor(){this.changes=new Os((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Gt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const s=this.changes.get(t);return s!==void 0?G.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class Fk{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class jk{constructor(e,t,s,o){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=o}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((o=>(s=o,this.remoteDocumentCache.getEntry(e,t)))).next((o=>(s!==null&&rl(s.mutation,o,wn.empty(),et.now()),o)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,xe()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=xe()){const o=Ts();return this.populateOverlays(e,o,t).next((()=>this.computeViews(e,t,o,s).next((l=>{let h=Qa();return l.forEach(((f,g)=>{h=h.insert(f,g.overlayedDocument)})),h}))))}getOverlayedDocuments(e,t){const s=Ts();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,xe())))}populateOverlays(e,t,s){const o=[];return s.forEach((l=>{t.has(l)||o.push(l)})),this.documentOverlayCache.getOverlays(e,o).next((l=>{l.forEach(((h,f)=>{t.set(h,f)}))}))}computeViews(e,t,s,o){let l=Jr();const h=nl(),f=(function(){return nl()})();return t.forEach(((g,v)=>{const w=s.get(v.key);o.has(v.key)&&(w===void 0||w.mutation instanceof Wi)?l=l.insert(v.key,v):w!==void 0?(h.set(v.key,w.mutation.getFieldMask()),rl(w.mutation,v,w.mutation.getFieldMask(),et.now())):h.set(v.key,wn.empty())})),this.recalculateAndSaveOverlays(e,l).next((g=>(g.forEach(((v,w)=>h.set(v,w))),t.forEach(((v,w)=>{var T;return f.set(v,new Fk(w,(T=h.get(v))!==null&&T!==void 0?T:null))})),f)))}recalculateAndSaveOverlays(e,t){const s=nl();let o=new at(((h,f)=>h-f)),l=xe();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((h=>{for(const f of h)f.keys().forEach((g=>{const v=t.get(g);if(v===null)return;let w=s.get(g)||wn.empty();w=f.applyToLocalView(v,w),s.set(g,w);const T=(o.get(f.batchId)||xe()).add(g);o=o.insert(f.batchId,T)}))})).next((()=>{const h=[],f=o.getReverseIterator();for(;f.hasNext();){const g=f.getNext(),v=g.key,w=g.value,T=yw();w.forEach((S=>{if(!l.has(S)){const B=Iw(t.get(S),s.get(S));B!==null&&T.set(S,B),l=l.add(S)}})),h.push(this.documentOverlayCache.saveOverlays(e,v,T))}return G.waitFor(h)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,o){return(function(h){return pe.isDocumentKey(h.path)&&h.collectionGroup===null&&h.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):dw(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,o):this.getDocumentsMatchingCollectionQuery(e,t,s,o)}getNextDocuments(e,t,s,o){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,o).next((l=>{const h=o-l.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,o-l.size):G.resolve(Ts());let f=ll,g=l;return h.next((v=>G.forEach(v,((w,T)=>(f<T.largestBatchId&&(f=T.largestBatchId),l.get(w)?G.resolve():this.remoteDocumentCache.getEntry(e,w).next((S=>{g=g.insert(w,S)}))))).next((()=>this.populateOverlays(e,v,l))).next((()=>this.computeViews(e,g,v,xe()))).next((w=>({batchId:f,changes:gw(w)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new pe(t)).next((s=>{let o=Qa();return s.isFoundDocument()&&(o=o.insert(s.key,s)),o}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,o){const l=t.collectionGroup;let h=Qa();return this.indexManager.getCollectionParents(e,l).next((f=>G.forEach(f,(g=>{const v=(function(T,S){return new Il(S,null,T.explicitOrderBy.slice(),T.filters.slice(),T.limit,T.limitType,T.startAt,T.endAt)})(t,g.child(l));return this.getDocumentsMatchingCollectionQuery(e,v,s,o).next((w=>{w.forEach(((T,S)=>{h=h.insert(T,S)}))}))})).next((()=>h))))}getDocumentsMatchingCollectionQuery(e,t,s,o){let l;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((h=>(l=h,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,l,o)))).next((h=>{l.forEach(((g,v)=>{const w=v.getKey();h.get(w)===null&&(h=h.insert(w,Gt.newInvalidDocument(w)))}));let f=Qa();return h.forEach(((g,v)=>{const w=l.get(g);w!==void 0&&rl(w.mutation,v,wn.empty(),et.now()),$c(t,v)&&(f=f.insert(g,v))})),f}))}}/**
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
 */class Uk{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return G.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(o){return{id:o.id,version:o.version,createTime:_r(o.createTime)}})(t)),G.resolve()}getNamedQuery(e,t){return G.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(o){return{name:o.name,query:Rk(o.bundledQuery),readTime:_r(o.readTime)}})(t)),G.resolve()}}/**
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
 */class Bk{constructor(){this.overlays=new at(pe.comparator),this.kr=new Map}getOverlay(e,t){return G.resolve(this.overlays.get(t))}getOverlays(e,t){const s=Ts();return G.forEach(t,(o=>this.getOverlay(e,o).next((l=>{l!==null&&s.set(o,l)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((o,l)=>{this.wt(e,t,l)})),G.resolve()}removeOverlaysForBatchId(e,t,s){const o=this.kr.get(s);return o!==void 0&&(o.forEach((l=>this.overlays=this.overlays.remove(l))),this.kr.delete(s)),G.resolve()}getOverlaysForCollection(e,t,s){const o=Ts(),l=t.length+1,h=new pe(t.child("")),f=this.overlays.getIteratorFrom(h);for(;f.hasNext();){const g=f.getNext().value,v=g.getKey();if(!t.isPrefixOf(v.path))break;v.path.length===l&&g.largestBatchId>s&&o.set(g.getKey(),g)}return G.resolve(o)}getOverlaysForCollectionGroup(e,t,s,o){let l=new at(((v,w)=>v-w));const h=this.overlays.getIterator();for(;h.hasNext();){const v=h.getNext().value;if(v.getKey().getCollectionGroup()===t&&v.largestBatchId>s){let w=l.get(v.largestBatchId);w===null&&(w=Ts(),l=l.insert(v.largestBatchId,w)),w.set(v.getKey(),v)}}const f=Ts(),g=l.getIterator();for(;g.hasNext()&&(g.getNext().value.forEach(((v,w)=>f.set(v,w))),!(f.size()>=o)););return G.resolve(f)}wt(e,t,s){const o=this.overlays.get(s.key);if(o!==null){const h=this.kr.get(o.largestBatchId).delete(s.key);this.kr.set(o.largestBatchId,h)}this.overlays=this.overlays.insert(s.key,new ok(t,s));let l=this.kr.get(t);l===void 0&&(l=xe(),this.kr.set(t,l)),this.kr.set(t,l.add(s.key))}}/**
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
 */class zk{constructor(){this.sessionToken=Ut.EMPTY_BYTE_STRING}getSessionToken(e){return G.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,G.resolve()}}/**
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
 */class sp{constructor(){this.qr=new Pt(bt.Qr),this.$r=new Pt(bt.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const s=new bt(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new bt(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){const t=new pe(new Je([])),s=new bt(t,e),o=new bt(t,e+1),l=[];return this.$r.forEachInRange([s,o],(h=>{this.Wr(h),l.push(h.key)})),l}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new pe(new Je([])),s=new bt(t,e),o=new bt(t,e+1);let l=xe();return this.$r.forEachInRange([s,o],(h=>{l=l.add(h.key)})),l}containsKey(e){const t=new bt(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}}class bt{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return pe.comparator(e.key,t.key)||Ce(e.Hr,t.Hr)}static Ur(e,t){return Ce(e.Hr,t.Hr)||pe.comparator(e.key,t.key)}}/**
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
 */class $k{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Pt(bt.Qr)}checkEmpty(e){return G.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,o){const l=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const h=new sk(l,t,s,o);this.mutationQueue.push(h);for(const f of o)this.Yr=this.Yr.add(new bt(f.key,l)),this.indexManager.addToCollectionParentIndex(e,f.key.path.popLast());return G.resolve(h)}lookupMutationBatch(e,t){return G.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const s=t+1,o=this.Xr(s),l=o<0?0:o;return G.resolve(this.mutationQueue.length>l?this.mutationQueue[l]:null)}getHighestUnacknowledgedBatchId(){return G.resolve(this.mutationQueue.length===0?Qf:this.er-1)}getAllMutationBatches(e){return G.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const s=new bt(t,0),o=new bt(t,Number.POSITIVE_INFINITY),l=[];return this.Yr.forEachInRange([s,o],(h=>{const f=this.Zr(h.Hr);l.push(f)})),G.resolve(l)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new Pt(Ce);return t.forEach((o=>{const l=new bt(o,0),h=new bt(o,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([l,h],(f=>{s=s.add(f.Hr)}))})),G.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){const s=t.path,o=s.length+1;let l=s;pe.isDocumentKey(l)||(l=l.child(""));const h=new bt(new pe(l),0);let f=new Pt(Ce);return this.Yr.forEachWhile((g=>{const v=g.key.path;return!!s.isPrefixOf(v)&&(v.length===o&&(f=f.add(g.Hr)),!0)}),h),G.resolve(this.ei(f))}ei(e){const t=[];return e.forEach((s=>{const o=this.Zr(s);o!==null&&t.push(o)})),t}removeMutationBatch(e,t){$e(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return G.forEach(t.mutations,(o=>{const l=new bt(o.key,t.batchId);return s=s.delete(l),this.referenceDelegate.markPotentiallyOrphaned(e,o.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){const s=new bt(t,0),o=this.Yr.firstAfterOrEqual(s);return G.resolve(t.isEqual(o&&o.key))}performConsistencyCheck(e){return this.mutationQueue.length,G.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class qk{constructor(e){this.ni=e,this.docs=(function(){return new at(pe.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const s=t.key,o=this.docs.get(s),l=o?o.size:0,h=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:h}),this.size+=h-l,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const s=this.docs.get(t);return G.resolve(s?s.document.mutableCopy():Gt.newInvalidDocument(t))}getEntries(e,t){let s=Jr();return t.forEach((o=>{const l=this.docs.get(o);s=s.insert(o,l?l.document.mutableCopy():Gt.newInvalidDocument(o))})),G.resolve(s)}getDocumentsMatchingQuery(e,t,s,o){let l=Jr();const h=t.path,f=new pe(h.child("__id-9223372036854775808__")),g=this.docs.getIteratorFrom(f);for(;g.hasNext();){const{key:v,value:{document:w}}=g.getNext();if(!h.isPrefixOf(v.path))break;v.path.length>h.length+1||wA(_A(w),s)<=0||(o.has(w.key)||$c(t,w))&&(l=l.insert(w.key,w.mutableCopy()))}return G.resolve(l)}getAllFromCollectionGroup(e,t,s,o){Ee(9500)}ri(e,t){return G.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new Hk(this)}getSize(e){return G.resolve(this.size)}}class Hk extends Mk{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((s,o)=>{o.isValidDocument()?t.push(this.Or.addEntry(e,o)):this.Or.removeEntry(s)})),G.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class Wk{constructor(e){this.persistence=e,this.ii=new Os((t=>Xf(t)),Zf),this.lastRemoteSnapshotVersion=Se.min(),this.highestTargetId=0,this.si=0,this.oi=new sp,this.targetCount=0,this._i=Uo.ar()}forEachTarget(e,t){return this.ii.forEach(((s,o)=>t(o))),G.resolve()}getLastRemoteSnapshotVersion(e){return G.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return G.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),G.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),G.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Uo(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,G.resolve()}updateTargetData(e,t){return this.hr(t),G.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,G.resolve()}removeTargets(e,t,s){let o=0;const l=[];return this.ii.forEach(((h,f)=>{f.sequenceNumber<=t&&s.get(f.targetId)===null&&(this.ii.delete(h),l.push(this.removeMatchingKeysForTargetId(e,f.targetId)),o++)})),G.waitFor(l).next((()=>o))}getTargetCount(e){return G.resolve(this.targetCount)}getTargetData(e,t){const s=this.ii.get(t)||null;return G.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),G.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);const o=this.persistence.referenceDelegate,l=[];return o&&t.forEach((h=>{l.push(o.markPotentiallyOrphaned(e,h))})),G.waitFor(l)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),G.resolve()}getMatchingKeysForTargetId(e,t){const s=this.oi.Jr(t);return G.resolve(s)}containsKey(e,t){return G.resolve(this.oi.containsKey(t))}}/**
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
 */class Lw{constructor(e,t){this.ai={},this.overlays={},this.ui=new Fc(0),this.ci=!1,this.ci=!0,this.li=new zk,this.referenceDelegate=e(this),this.hi=new Wk(this),this.indexManager=new Nk,this.remoteDocumentCache=(function(o){return new qk(o)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new Ck(t),this.Ti=new Uk(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Bk,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new $k(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){se("MemoryPersistence","Starting transaction:",e);const o=new Gk(this.ui.next());return this.referenceDelegate.Ii(),s(o).next((l=>this.referenceDelegate.di(o).next((()=>l)))).toPromise().then((l=>(o.raiseOnCommittedEvent(),l)))}Ei(e,t){return G.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}}class Gk extends TA{constructor(e){super(),this.currentSequenceNumber=e}}class op{constructor(e){this.persistence=e,this.Ai=new sp,this.Ri=null}static Vi(e){return new op(e)}get mi(){if(this.Ri)return this.Ri;throw Ee(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),G.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),G.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),G.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((o=>this.mi.add(o.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((o=>{o.forEach((l=>this.mi.add(l.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return G.forEach(this.mi,(s=>{const o=pe.fromPath(s);return this.fi(e,o).next((l=>{l||t.removeEntry(o,Se.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return G.or([()=>G.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class kc{constructor(e,t){this.persistence=e,this.gi=new Os((s=>AA(s.path)),((s,o)=>s.isEqual(o))),this.garbageCollector=Lk(this,t)}static Vi(e,t){return new kc(e,t)}Ii(){}di(e){return G.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((o=>s+o))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return G.forEach(this.gi,((s,o)=>this.Sr(e,s,o).next((l=>l?G.resolve():t(o)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0;const o=this.persistence.getRemoteDocumentCache(),l=o.newChangeBuffer();return o.ri(e,(h=>this.Sr(e,h,t).next((f=>{f||(s++,l.removeEntry(h,Se.min()))})))).next((()=>l.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),G.resolve()}removeTarget(e,t){const s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),G.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),G.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),G.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=ic(e.data.value)),t}Sr(e,t,s){return G.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const o=this.gi.get(t);return G.resolve(o!==void 0&&o>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class ap{constructor(e,t,s,o){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=o}static Es(e,t){let s=xe(),o=xe();for(const l of t.docChanges)switch(l.type){case 0:s=s.add(l.doc.key);break;case 1:o=o.add(l.doc.key)}return new ap(e,t.fromCache,s,o)}}/**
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
 */class Kk{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class Qk{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return bT()?8:IA(Qt())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,o){const l={result:null};return this.ps(e,t).next((h=>{l.result=h})).next((()=>{if(!l.result)return this.ys(e,t,o,s).next((h=>{l.result=h}))})).next((()=>{if(l.result)return;const h=new Kk;return this.ws(e,t,h).next((f=>{if(l.result=f,this.Rs)return this.Ss(e,t,h,f.size)}))})).next((()=>l.result))}Ss(e,t,s,o){return s.documentReadCount<this.Vs?(ko()<=be.DEBUG&&se("QueryEngine","SDK will not create cache indexes for query:",Po(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),G.resolve()):(ko()<=be.DEBUG&&se("QueryEngine","Query:",Po(t),"scans",s.documentReadCount,"local documents and returns",o,"documents as results."),s.documentReadCount>this.fs*o?(ko()<=be.DEBUG&&se("QueryEngine","The SDK decides to create cache indexes for query:",Po(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,vr(t))):G.resolve())}ps(e,t){if(Qy(t))return G.resolve(null);let s=vr(t);return this.indexManager.getIndexType(e,s).next((o=>o===0?null:(t.limit!==null&&o===1&&(t=_f(t,null,"F"),s=vr(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((l=>{const h=xe(...l);return this.gs.getDocuments(e,h).next((f=>this.indexManager.getMinOffset(e,s).next((g=>{const v=this.bs(t,f);return this.Ds(t,v,h,g.readTime)?this.ps(e,_f(t,null,"F")):this.vs(e,v,t,g)}))))})))))}ys(e,t,s,o){return Qy(t)||o.isEqual(Se.min())?G.resolve(null):this.gs.getDocuments(e,s).next((l=>{const h=this.bs(t,l);return this.Ds(t,h,s,o)?G.resolve(null):(ko()<=be.DEBUG&&se("QueryEngine","Re-using previous result from %s to execute query: %s",o.toString(),Po(t)),this.vs(e,h,t,vA(o,ll)).next((f=>f)))}))}bs(e,t){let s=new Pt(pw(e));return t.forEach(((o,l)=>{$c(e,l)&&(s=s.add(l))})),s}Ds(e,t,s,o){if(e.limit===null)return!1;if(s.size!==t.size)return!0;const l=e.limitType==="F"?t.last():t.first();return!!l&&(l.hasPendingWrites||l.version.compareTo(o)>0)}ws(e,t,s){return ko()<=be.DEBUG&&se("QueryEngine","Using full collection scan to execute query:",Po(t)),this.gs.getDocumentsMatchingQuery(e,t,Li.min(),s)}vs(e,t,s,o){return this.gs.getDocumentsMatchingQuery(e,s,o).next((l=>(t.forEach((h=>{l=l.insert(h.key,h)})),l)))}}/**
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
 */const lp="LocalStore",Yk=3e8;class Jk{constructor(e,t,s,o){this.persistence=e,this.Cs=t,this.serializer=o,this.Fs=new at(Ce),this.Ms=new Os((l=>Xf(l)),Zf),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new jk(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function Xk(n,e,t,s){return new Jk(n,e,t,s)}async function Mw(n,e){const t=Ae(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let o;return t.mutationQueue.getAllMutationBatches(s).next((l=>(o=l,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((l=>{const h=[],f=[];let g=xe();for(const v of o){h.push(v.batchId);for(const w of v.mutations)g=g.add(w.key)}for(const v of l){f.push(v.batchId);for(const w of v.mutations)g=g.add(w.key)}return t.localDocuments.getDocuments(s,g).next((v=>({Bs:v,removedBatchIds:h,addedBatchIds:f})))}))}))}function Zk(n,e){const t=Ae(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const o=e.batch.keys(),l=t.Os.newChangeBuffer({trackRemovals:!0});return(function(f,g,v,w){const T=v.batch,S=T.keys();let B=G.resolve();return S.forEach((L=>{B=B.next((()=>w.getEntry(g,L))).next(($=>{const q=v.docVersions.get(L);$e(q!==null,48541),$.version.compareTo(q)<0&&(T.applyToRemoteDocument($,v),$.isValidDocument()&&($.setReadTime(v.commitVersion),w.addEntry($)))}))})),B.next((()=>f.mutationQueue.removeMutationBatch(g,T)))})(t,s,e,l).next((()=>l.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,o,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(f){let g=xe();for(let v=0;v<f.mutationResults.length;++v)f.mutationResults[v].transformResults.length>0&&(g=g.add(f.batch.mutations[v].key));return g})(e)))).next((()=>t.localDocuments.getDocuments(s,o)))}))}function Fw(n){const e=Ae(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function eP(n,e){const t=Ae(n),s=e.snapshotVersion;let o=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(l=>{const h=t.Os.newChangeBuffer({trackRemovals:!0});o=t.Fs;const f=[];e.targetChanges.forEach(((w,T)=>{const S=o.get(T);if(!S)return;f.push(t.hi.removeMatchingKeys(l,w.removedDocuments,T).next((()=>t.hi.addMatchingKeys(l,w.addedDocuments,T))));let B=S.withSequenceNumber(l.currentSequenceNumber);e.targetMismatches.get(T)!==null?B=B.withResumeToken(Ut.EMPTY_BYTE_STRING,Se.min()).withLastLimboFreeSnapshotVersion(Se.min()):w.resumeToken.approximateByteSize()>0&&(B=B.withResumeToken(w.resumeToken,s)),o=o.insert(T,B),(function($,q,_e){return $.resumeToken.approximateByteSize()===0||q.snapshotVersion.toMicroseconds()-$.snapshotVersion.toMicroseconds()>=Yk?!0:_e.addedDocuments.size+_e.modifiedDocuments.size+_e.removedDocuments.size>0})(S,B,w)&&f.push(t.hi.updateTargetData(l,B))}));let g=Jr(),v=xe();if(e.documentUpdates.forEach((w=>{e.resolvedLimboDocuments.has(w)&&f.push(t.persistence.referenceDelegate.updateLimboDocument(l,w))})),f.push(tP(l,h,e.documentUpdates).next((w=>{g=w.Ls,v=w.ks}))),!s.isEqual(Se.min())){const w=t.hi.getLastRemoteSnapshotVersion(l).next((T=>t.hi.setTargetsMetadata(l,l.currentSequenceNumber,s)));f.push(w)}return G.waitFor(f).next((()=>h.apply(l))).next((()=>t.localDocuments.getLocalViewOfDocuments(l,g,v))).next((()=>g))})).then((l=>(t.Fs=o,l)))}function tP(n,e,t){let s=xe(),o=xe();return t.forEach((l=>s=s.add(l))),e.getEntries(n,s).next((l=>{let h=Jr();return t.forEach(((f,g)=>{const v=l.get(f);g.isFoundDocument()!==v.isFoundDocument()&&(o=o.add(f)),g.isNoDocument()&&g.version.isEqual(Se.min())?(e.removeEntry(f,g.readTime),h=h.insert(f,g)):!v.isValidDocument()||g.version.compareTo(v.version)>0||g.version.compareTo(v.version)===0&&v.hasPendingWrites?(e.addEntry(g),h=h.insert(f,g)):se(lp,"Ignoring outdated watch update for ",f,". Current version:",v.version," Watch version:",g.version)})),{Ls:h,ks:o}}))}function nP(n,e){const t=Ae(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=Qf),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function rP(n,e){const t=Ae(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let o;return t.hi.getTargetData(s,e).next((l=>l?(o=l,G.resolve(o)):t.hi.allocateTargetId(s).next((h=>(o=new Ni(e,h,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,o).next((()=>o)))))))})).then((s=>{const o=t.Fs.get(s.targetId);return(o===null||s.snapshotVersion.compareTo(o.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function Sf(n,e,t){const s=Ae(n),o=s.Fs.get(e),l=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",l,(h=>s.persistence.referenceDelegate.removeTarget(h,o)))}catch(h){if(!Ko(h))throw h;se(lp,`Failed to update sequence numbers for target ${e}: ${h}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(o.target)}function lv(n,e,t){const s=Ae(n);let o=Se.min(),l=xe();return s.persistence.runTransaction("Execute query","readwrite",(h=>(function(g,v,w){const T=Ae(g),S=T.Ms.get(w);return S!==void 0?G.resolve(T.Fs.get(S)):T.hi.getTargetData(v,w)})(s,h,vr(e)).next((f=>{if(f)return o=f.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(h,f.targetId).next((g=>{l=g}))})).next((()=>s.Cs.getDocumentsMatchingQuery(h,e,t?o:Se.min(),t?l:xe()))).next((f=>(iP(s,qA(e),f),{documents:f,qs:l})))))}function iP(n,e,t){let s=n.xs.get(e)||Se.min();t.forEach(((o,l)=>{l.readTime.compareTo(s)>0&&(s=l.readTime)})),n.xs.set(e,s)}class uv{constructor(){this.activeTargetIds=YA()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class sP{constructor(){this.Fo=new uv,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new uv,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class oP{xo(e){}shutdown(){}}/**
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
 */const cv="ConnectivityMonitor";class hv{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){se(cv,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){se(cv,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Ju=null;function Af(){return Ju===null?Ju=(function(){return 268435456+Math.round(2147483648*Math.random())})():Ju++,"0x"+Ju.toString(16)}/**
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
 */const Hd="RestConnection",aP={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class lP{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),o=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${o}`,this.Ko=this.databaseId.database===_c?`project_id=${s}`:`project_id=${s}&database_id=${o}`}Wo(e,t,s,o,l){const h=Af(),f=this.Go(e,t.toUriEncodedString());se(Hd,`Sending RPC '${e}' ${h}:`,f,s);const g={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(g,o,l);const{host:v}=new URL(f),w=zo(v);return this.jo(e,f,g,s,w).then((T=>(se(Hd,`Received RPC '${e}' ${h}: `,T),T)),(T=>{throw Vi(Hd,`RPC '${e}' ${h} failed with error: `,T,"url: ",f,"request:",s),T}))}Jo(e,t,s,o,l,h){return this.Wo(e,t,s,o,l)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Wo})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((o,l)=>e[l]=o)),s&&s.headers.forEach(((o,l)=>e[l]=o))}Go(e,t){const s=aP[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}}/**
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
 */class uP{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const Ht="WebChannelConnection";class cP extends lP{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,o,l){const h=Af();return new Promise(((f,g)=>{const v=new U_;v.setWithCredentials(!0),v.listenOnce(B_.COMPLETE,(()=>{try{switch(v.getLastErrorCode()){case rc.NO_ERROR:const T=v.getResponseJson();se(Ht,`XHR for RPC '${e}' ${h} received:`,JSON.stringify(T)),f(T);break;case rc.TIMEOUT:se(Ht,`RPC '${e}' ${h} timed out`),g(new ne(H.DEADLINE_EXCEEDED,"Request time out"));break;case rc.HTTP_ERROR:const S=v.getStatus();if(se(Ht,`RPC '${e}' ${h} failed with status:`,S,"response text:",v.getResponseText()),S>0){let B=v.getResponseJson();Array.isArray(B)&&(B=B[0]);const L=B==null?void 0:B.error;if(L&&L.status&&L.message){const $=(function(_e){const fe=_e.toLowerCase().replace(/_/g,"-");return Object.values(H).indexOf(fe)>=0?fe:H.UNKNOWN})(L.status);g(new ne($,L.message))}else g(new ne(H.UNKNOWN,"Server responded with status "+v.getStatus()))}else g(new ne(H.UNAVAILABLE,"Connection failed."));break;default:Ee(9055,{c_:e,streamId:h,l_:v.getLastErrorCode(),h_:v.getLastError()})}}finally{se(Ht,`RPC '${e}' ${h} completed.`)}}));const w=JSON.stringify(o);se(Ht,`RPC '${e}' ${h} sending request:`,o),v.send(t,"POST",w,s,15)}))}P_(e,t,s){const o=Af(),l=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],h=q_(),f=$_(),g={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},v=this.longPollingOptions.timeoutSeconds;v!==void 0&&(g.longPollingTimeout=Math.round(1e3*v)),this.useFetchStreams&&(g.useFetchStreams=!0),this.zo(g.initMessageHeaders,t,s),g.encodeInitMessageHeaders=!0;const w=l.join("");se(Ht,`Creating RPC '${e}' stream ${o}: ${w}`,g);const T=h.createWebChannel(w,g);this.T_(T);let S=!1,B=!1;const L=new uP({Ho:q=>{B?se(Ht,`Not sending because RPC '${e}' stream ${o} is closed:`,q):(S||(se(Ht,`Opening RPC '${e}' stream ${o} transport.`),T.open(),S=!0),se(Ht,`RPC '${e}' stream ${o} sending:`,q),T.send(q))},Yo:()=>T.close()}),$=(q,_e,fe)=>{q.listen(_e,(ge=>{try{fe(ge)}catch(he){setTimeout((()=>{throw he}),0)}}))};return $(T,Ka.EventType.OPEN,(()=>{B||(se(Ht,`RPC '${e}' stream ${o} transport opened.`),L.s_())})),$(T,Ka.EventType.CLOSE,(()=>{B||(B=!0,se(Ht,`RPC '${e}' stream ${o} transport closed`),L.__(),this.I_(T))})),$(T,Ka.EventType.ERROR,(q=>{B||(B=!0,Vi(Ht,`RPC '${e}' stream ${o} transport errored. Name:`,q.name,"Message:",q.message),L.__(new ne(H.UNAVAILABLE,"The operation could not be completed")))})),$(T,Ka.EventType.MESSAGE,(q=>{var _e;if(!B){const fe=q.data[0];$e(!!fe,16349);const ge=fe,he=(ge==null?void 0:ge.error)||((_e=ge[0])===null||_e===void 0?void 0:_e.error);if(he){se(Ht,`RPC '${e}' stream ${o} received error:`,he);const Te=he.status;let me=(function(C){const D=yt[C];if(D!==void 0)return Aw(D)})(Te),N=he.message;me===void 0&&(me=H.INTERNAL,N="Unknown error status: "+Te+" with message "+he.message),B=!0,L.__(new ne(me,N)),T.close()}else se(Ht,`RPC '${e}' stream ${o} received:`,fe),L.a_(fe)}})),$(f,z_.STAT_EVENT,(q=>{q.stat===df.PROXY?se(Ht,`RPC '${e}' stream ${o} detected buffering proxy`):q.stat===df.NOPROXY&&se(Ht,`RPC '${e}' stream ${o} detected no buffering proxy`)})),setTimeout((()=>{L.o_()}),0),L}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Wd(){return typeof document<"u"?document:null}/**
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
 */function Gc(n){return new pk(n,!0)}/**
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
 */class jw{constructor(e,t,s=1e3,o=1.5,l=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=o,this.A_=l,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),o=Math.max(0,t-s);o>0&&se("ExponentialBackoff",`Backing off for ${o} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,o,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const dv="PersistentStream";class Uw{constructor(e,t,s,o,l,h,f,g){this.Fi=e,this.w_=s,this.S_=o,this.connection=l,this.authCredentialsProvider=h,this.appCheckCredentialsProvider=f,this.listener=g,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new jw(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===H.RESOURCE_EXHAUSTED?(Yr(t.toString()),Yr("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===H.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,o])=>{this.b_===t&&this.W_(s,o)}),(s=>{e((()=>{const o=new ne(H.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(o)}))}))}W_(e,t){const s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((o=>{s((()=>this.G_(o)))})),this.stream.onMessage((o=>{s((()=>++this.C_==1?this.j_(o):this.onNext(o)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return se(dv,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(se(dv,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class hP extends Uw{constructor(e,t,s,o,l,h){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,o,h),this.serializer=l}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=yk(this.serializer,e),s=(function(l){if(!("targetChange"in l))return Se.min();const h=l.targetChange;return h.targetIds&&h.targetIds.length?Se.min():h.readTime?_r(h.readTime):Se.min()})(e);return this.listener.J_(t,s)}H_(e){const t={};t.database=If(this.serializer),t.addTarget=(function(l,h){let f;const g=h.target;if(f=yf(g)?{documents:wk(l,g)}:{query:Ek(l,g).Vt},f.targetId=h.targetId,h.resumeToken.approximateByteSize()>0){f.resumeToken=Cw(l,h.resumeToken);const v=wf(l,h.expectedCount);v!==null&&(f.expectedCount=v)}else if(h.snapshotVersion.compareTo(Se.min())>0){f.readTime=Ac(l,h.snapshotVersion.toTimestamp());const v=wf(l,h.expectedCount);v!==null&&(f.expectedCount=v)}return f})(this.serializer,e);const s=Ik(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){const t={};t.database=If(this.serializer),t.removeTarget=e,this.k_(t)}}class dP extends Uw{constructor(e,t,s,o,l,h){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,o,h),this.serializer=l}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return $e(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,$e(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){$e(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=_k(e.writeResults,e.commitTime),s=_r(e.commitTime);return this.listener.ta(s,t)}na(){const e={};e.database=If(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((s=>vk(this.serializer,s)))};this.k_(t)}}/**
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
 */class fP{}class pP extends fP{constructor(e,t,s,o){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=o,this.ra=!1}ia(){if(this.ra)throw new ne(H.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,o){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([l,h])=>this.connection.Wo(e,Ef(t,s),o,l,h))).catch((l=>{throw l.name==="FirebaseError"?(l.code===H.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),l):new ne(H.UNKNOWN,l.toString())}))}Jo(e,t,s,o,l){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([h,f])=>this.connection.Jo(e,Ef(t,s),o,h,f,l))).catch((h=>{throw h.name==="FirebaseError"?(h.code===H.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),h):new ne(H.UNKNOWN,h.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class mP{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Yr(t),this._a=!1):se("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const Rs="RemoteStore";class gP{constructor(e,t,s,o,l){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=l,this.Ea.xo((h=>{s.enqueueAndForget((async()=>{Vs(this)&&(se(Rs,"Restarting streams for network reachability change."),await(async function(g){const v=Ae(g);v.Ia.add(4),await kl(v),v.Aa.set("Unknown"),v.Ia.delete(4),await Kc(v)})(this))}))})),this.Aa=new mP(s,o)}}async function Kc(n){if(Vs(n))for(const e of n.da)await e(!0)}async function kl(n){for(const e of n.da)await e(!1)}function Bw(n,e){const t=Ae(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),dp(t)?hp(t):Qo(t).x_()&&cp(t,e))}function up(n,e){const t=Ae(n),s=Qo(t);t.Ta.delete(e),s.x_()&&zw(t,e),t.Ta.size===0&&(s.x_()?s.B_():Vs(t)&&t.Aa.set("Unknown"))}function cp(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Se.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Qo(n).H_(e)}function zw(n,e){n.Ra.$e(e),Qo(n).Y_(e)}function hp(n){n.Ra=new ck({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),Qo(n).start(),n.Aa.aa()}function dp(n){return Vs(n)&&!Qo(n).M_()&&n.Ta.size>0}function Vs(n){return Ae(n).Ia.size===0}function $w(n){n.Ra=void 0}async function yP(n){n.Aa.set("Online")}async function vP(n){n.Ta.forEach(((e,t)=>{cp(n,e)}))}async function _P(n,e){$w(n),dp(n)?(n.Aa.la(e),hp(n)):n.Aa.set("Unknown")}async function wP(n,e,t){if(n.Aa.set("Online"),e instanceof Pw&&e.state===2&&e.cause)try{await(async function(o,l){const h=l.cause;for(const f of l.targetIds)o.Ta.has(f)&&(await o.remoteSyncer.rejectListen(f,h),o.Ta.delete(f),o.Ra.removeTarget(f))})(n,e)}catch(s){se(Rs,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Pc(n,s)}else if(e instanceof ac?n.Ra.Ye(e):e instanceof kw?n.Ra.it(e):n.Ra.et(e),!t.isEqual(Se.min()))try{const s=await Fw(n.localStore);t.compareTo(s)>=0&&await(function(l,h){const f=l.Ra.Pt(h);return f.targetChanges.forEach(((g,v)=>{if(g.resumeToken.approximateByteSize()>0){const w=l.Ta.get(v);w&&l.Ta.set(v,w.withResumeToken(g.resumeToken,h))}})),f.targetMismatches.forEach(((g,v)=>{const w=l.Ta.get(g);if(!w)return;l.Ta.set(g,w.withResumeToken(Ut.EMPTY_BYTE_STRING,w.snapshotVersion)),zw(l,g);const T=new Ni(w.target,g,v,w.sequenceNumber);cp(l,T)})),l.remoteSyncer.applyRemoteEvent(f)})(n,t)}catch(s){se(Rs,"Failed to raise snapshot:",s),await Pc(n,s)}}async function Pc(n,e,t){if(!Ko(e))throw e;n.Ia.add(1),await kl(n),n.Aa.set("Offline"),t||(t=()=>Fw(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{se(Rs,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Kc(n)}))}function qw(n,e){return e().catch((t=>Pc(n,t,e)))}async function Qc(n){const e=Ae(n),t=Ui(e);let s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Qf;for(;EP(e);)try{const o=await nP(e.localStore,s);if(o===null){e.Pa.length===0&&t.B_();break}s=o.batchId,TP(e,o)}catch(o){await Pc(e,o)}Hw(e)&&Ww(e)}function EP(n){return Vs(n)&&n.Pa.length<10}function TP(n,e){n.Pa.push(e);const t=Ui(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Hw(n){return Vs(n)&&!Ui(n).M_()&&n.Pa.length>0}function Ww(n){Ui(n).start()}async function IP(n){Ui(n).na()}async function SP(n){const e=Ui(n);for(const t of n.Pa)e.X_(t.mutations)}async function AP(n,e,t){const s=n.Pa.shift(),o=np.from(s,e,t);await qw(n,(()=>n.remoteSyncer.applySuccessfulWrite(o))),await Qc(n)}async function kP(n,e){e&&Ui(n).Z_&&await(async function(s,o){if((function(h){return lk(h)&&h!==H.ABORTED})(o.code)){const l=s.Pa.shift();Ui(s).N_(),await qw(s,(()=>s.remoteSyncer.rejectFailedWrite(l.batchId,o))),await Qc(s)}})(n,e),Hw(n)&&Ww(n)}async function fv(n,e){const t=Ae(n);t.asyncQueue.verifyOperationInProgress(),se(Rs,"RemoteStore received new credentials");const s=Vs(t);t.Ia.add(3),await kl(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Kc(t)}async function PP(n,e){const t=Ae(n);e?(t.Ia.delete(2),await Kc(t)):e||(t.Ia.add(2),await kl(t),t.Aa.set("Unknown"))}function Qo(n){return n.Va||(n.Va=(function(t,s,o){const l=Ae(t);return l.ia(),new hP(s,l.connection,l.authCredentials,l.appCheckCredentials,l.serializer,o)})(n.datastore,n.asyncQueue,{Zo:yP.bind(null,n),e_:vP.bind(null,n),n_:_P.bind(null,n),J_:wP.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),dp(n)?hp(n):n.Aa.set("Unknown")):(await n.Va.stop(),$w(n))}))),n.Va}function Ui(n){return n.ma||(n.ma=(function(t,s,o){const l=Ae(t);return l.ia(),new dP(s,l.connection,l.authCredentials,l.appCheckCredentials,l.serializer,o)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:IP.bind(null,n),n_:kP.bind(null,n),ea:SP.bind(null,n),ta:AP.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Qc(n)):(await n.ma.stop(),n.Pa.length>0&&(se(Rs,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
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
 */class fp{constructor(e,t,s,o,l){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=o,this.removalCallback=l,this.deferred=new xi,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((h=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,o,l){const h=Date.now()+s,f=new fp(e,t,h,o,l);return f.start(s),f}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new ne(H.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function pp(n,e){if(Yr("AsyncQueue",`${e}: ${n}`),Ko(n))return new ne(H.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class Vo{static emptySet(e){return new Vo(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||pe.comparator(t.key,s.key):(t,s)=>pe.comparator(t.key,s.key),this.keyedMap=Qa(),this.sortedSet=new at(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Vo)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){const o=t.getNext().key,l=s.getNext().key;if(!o.isEqual(l))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const s=new Vo;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}}/**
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
 */class pv{constructor(){this.fa=new at(pe.comparator)}track(e){const t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):Ee(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}}class Bo{constructor(e,t,s,o,l,h,f,g,v){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=o,this.mutatedKeys=l,this.fromCache=h,this.syncStateChanged=f,this.excludesMetadataChanges=g,this.hasCachedResults=v}static fromInitialDocuments(e,t,s,o,l){const h=[];return t.forEach((f=>{h.push({type:0,doc:f})})),new Bo(e,t,Vo.emptySet(t),h,s,o,!0,!1,l)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&zc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let o=0;o<t.length;o++)if(t[o].type!==s[o].type||!t[o].doc.isEqual(s[o].doc))return!1;return!0}}/**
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
 */class CP{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class RP{constructor(){this.queries=mv(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){const o=Ae(t),l=o.queries;o.queries=mv(),l.forEach(((h,f)=>{for(const g of f.wa)g.onError(s)}))})(this,new ne(H.ABORTED,"Firestore shutting down"))}}function mv(){return new Os((n=>fw(n)),zc)}async function Gw(n,e){const t=Ae(n);let s=3;const o=e.query;let l=t.queries.get(o);l?!l.Sa()&&e.ba()&&(s=2):(l=new CP,s=e.ba()?0:1);try{switch(s){case 0:l.ya=await t.onListen(o,!0);break;case 1:l.ya=await t.onListen(o,!1);break;case 2:await t.onFirstRemoteStoreListen(o)}}catch(h){const f=pp(h,`Initialization of query '${Po(e.query)}' failed`);return void e.onError(f)}t.queries.set(o,l),l.wa.push(e),e.va(t.onlineState),l.ya&&e.Ca(l.ya)&&mp(t)}async function Kw(n,e){const t=Ae(n),s=e.query;let o=3;const l=t.queries.get(s);if(l){const h=l.wa.indexOf(e);h>=0&&(l.wa.splice(h,1),l.wa.length===0?o=e.ba()?0:1:!l.Sa()&&e.ba()&&(o=2))}switch(o){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function NP(n,e){const t=Ae(n);let s=!1;for(const o of e){const l=o.query,h=t.queries.get(l);if(h){for(const f of h.wa)f.Ca(o)&&(s=!0);h.ya=o}}s&&mp(t)}function DP(n,e,t){const s=Ae(n),o=s.queries.get(e);if(o)for(const l of o.wa)l.onError(t);s.queries.delete(e)}function mp(n){n.Da.forEach((e=>{e.next()}))}var kf,gv;(gv=kf||(kf={})).Fa="default",gv.Cache="cache";class Qw{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){const s=[];for(const o of e.docChanges)o.type!==3&&s.push(o);e=new Bo(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Bo.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==kf.Cache}}/**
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
 */class Yw{constructor(e){this.key=e}}class Jw{constructor(e){this.key=e}}class bP{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=xe(),this.mutatedKeys=xe(),this.Xa=pw(e),this.eu=new Vo(this.Xa)}get tu(){return this.Ha}nu(e,t){const s=t?t.ru:new pv,o=t?t.eu:this.eu;let l=t?t.mutatedKeys:this.mutatedKeys,h=o,f=!1;const g=this.query.limitType==="F"&&o.size===this.query.limit?o.last():null,v=this.query.limitType==="L"&&o.size===this.query.limit?o.first():null;if(e.inorderTraversal(((w,T)=>{const S=o.get(w),B=$c(this.query,T)?T:null,L=!!S&&this.mutatedKeys.has(S.key),$=!!B&&(B.hasLocalMutations||this.mutatedKeys.has(B.key)&&B.hasCommittedMutations);let q=!1;S&&B?S.data.isEqual(B.data)?L!==$&&(s.track({type:3,doc:B}),q=!0):this.iu(S,B)||(s.track({type:2,doc:B}),q=!0,(g&&this.Xa(B,g)>0||v&&this.Xa(B,v)<0)&&(f=!0)):!S&&B?(s.track({type:0,doc:B}),q=!0):S&&!B&&(s.track({type:1,doc:S}),q=!0,(g||v)&&(f=!0)),q&&(B?(h=h.add(B),l=$?l.add(w):l.delete(w)):(h=h.delete(w),l=l.delete(w)))})),this.query.limit!==null)for(;h.size>this.query.limit;){const w=this.query.limitType==="F"?h.last():h.first();h=h.delete(w.key),l=l.delete(w.key),s.track({type:1,doc:w})}return{eu:h,ru:s,Ds:f,mutatedKeys:l}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,o){const l=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const h=e.ru.pa();h.sort(((w,T)=>(function(B,L){const $=q=>{switch(q){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Ee(20277,{At:q})}};return $(B)-$(L)})(w.type,T.type)||this.Xa(w.doc,T.doc))),this.su(s),o=o!=null&&o;const f=t&&!o?this.ou():[],g=this.Za.size===0&&this.current&&!o?1:0,v=g!==this.Ya;return this.Ya=g,h.length!==0||v?{snapshot:new Bo(this.query,e.eu,l,h,e.mutatedKeys,g===0,v,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:f}:{_u:f}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new pv,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=xe(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));const t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new Jw(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new Yw(s))})),t}uu(e){this.Ha=e.qs,this.Za=xe();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Bo.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const gp="SyncEngine";class xP{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}}class OP{constructor(e){this.key=e,this.lu=!1}}class VP{constructor(e,t,s,o,l,h){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=o,this.currentUser=l,this.maxConcurrentLimboResolutions=h,this.hu={},this.Pu=new Os((f=>fw(f)),zc),this.Tu=new Map,this.Iu=new Set,this.du=new at(pe.comparator),this.Eu=new Map,this.Au=new sp,this.Ru={},this.Vu=new Map,this.mu=Uo.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function LP(n,e,t=!0){const s=r0(n);let o;const l=s.Pu.get(e);return l?(s.sharedClientState.addLocalQueryTarget(l.targetId),o=l.view.cu()):o=await Xw(s,e,t,!0),o}async function MP(n,e){const t=r0(n);await Xw(t,e,!0,!1)}async function Xw(n,e,t,s){const o=await rP(n.localStore,vr(e)),l=o.targetId,h=n.sharedClientState.addLocalQueryTarget(l,t);let f;return s&&(f=await FP(n,e,l,h==="current",o.resumeToken)),n.isPrimaryClient&&t&&Bw(n.remoteStore,o),f}async function FP(n,e,t,s,o){n.gu=(T,S,B)=>(async function($,q,_e,fe){let ge=q.view.nu(_e);ge.Ds&&(ge=await lv($.localStore,q.query,!1).then((({documents:N})=>q.view.nu(N,ge))));const he=fe&&fe.targetChanges.get(q.targetId),Te=fe&&fe.targetMismatches.get(q.targetId)!=null,me=q.view.applyChanges(ge,$.isPrimaryClient,he,Te);return vv($,q.targetId,me._u),me.snapshot})(n,T,S,B);const l=await lv(n.localStore,e,!0),h=new bP(e,l.qs),f=h.nu(l.documents),g=Al.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",o),v=h.applyChanges(f,n.isPrimaryClient,g);vv(n,t,v._u);const w=new xP(e,t,h);return n.Pu.set(e,w),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),v.snapshot}async function jP(n,e,t){const s=Ae(n),o=s.Pu.get(e),l=s.Tu.get(o.targetId);if(l.length>1)return s.Tu.set(o.targetId,l.filter((h=>!zc(h,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(o.targetId),s.sharedClientState.isActiveQueryTarget(o.targetId)||await Sf(s.localStore,o.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(o.targetId),t&&up(s.remoteStore,o.targetId),Pf(s,o.targetId)})).catch(Go)):(Pf(s,o.targetId),await Sf(s.localStore,o.targetId,!0))}async function UP(n,e){const t=Ae(n),s=t.Pu.get(e),o=t.Tu.get(s.targetId);t.isPrimaryClient&&o.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),up(t.remoteStore,s.targetId))}async function BP(n,e,t){const s=KP(n);try{const o=await(function(h,f){const g=Ae(h),v=et.now(),w=f.reduce(((B,L)=>B.add(L.key)),xe());let T,S;return g.persistence.runTransaction("Locally write mutations","readwrite",(B=>{let L=Jr(),$=xe();return g.Os.getEntries(B,w).next((q=>{L=q,L.forEach(((_e,fe)=>{fe.isValidDocument()||($=$.add(_e))}))})).next((()=>g.localDocuments.getOverlayedDocuments(B,L))).next((q=>{T=q;const _e=[];for(const fe of f){const ge=rk(fe,T.get(fe.key).overlayedDocument);ge!=null&&_e.push(new Wi(fe.key,ge,sw(ge.value.mapValue),dn.exists(!0)))}return g.mutationQueue.addMutationBatch(B,v,_e,f)})).next((q=>{S=q;const _e=q.applyToLocalDocumentSet(T,$);return g.documentOverlayCache.saveOverlays(B,q.batchId,_e)}))})).then((()=>({batchId:S.batchId,changes:gw(T)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(o.batchId),(function(h,f,g){let v=h.Ru[h.currentUser.toKey()];v||(v=new at(Ce)),v=v.insert(f,g),h.Ru[h.currentUser.toKey()]=v})(s,o.batchId,t),await Pl(s,o.changes),await Qc(s.remoteStore)}catch(o){const l=pp(o,"Failed to persist write");t.reject(l)}}async function Zw(n,e){const t=Ae(n);try{const s=await eP(t.localStore,e);e.targetChanges.forEach(((o,l)=>{const h=t.Eu.get(l);h&&($e(o.addedDocuments.size+o.modifiedDocuments.size+o.removedDocuments.size<=1,22616),o.addedDocuments.size>0?h.lu=!0:o.modifiedDocuments.size>0?$e(h.lu,14607):o.removedDocuments.size>0&&($e(h.lu,42227),h.lu=!1))})),await Pl(t,s,e)}catch(s){await Go(s)}}function yv(n,e,t){const s=Ae(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){const o=[];s.Pu.forEach(((l,h)=>{const f=h.view.va(e);f.snapshot&&o.push(f.snapshot)})),(function(h,f){const g=Ae(h);g.onlineState=f;let v=!1;g.queries.forEach(((w,T)=>{for(const S of T.wa)S.va(f)&&(v=!0)})),v&&mp(g)})(s.eventManager,e),o.length&&s.hu.J_(o),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function zP(n,e,t){const s=Ae(n);s.sharedClientState.updateQueryState(e,"rejected",t);const o=s.Eu.get(e),l=o&&o.key;if(l){let h=new at(pe.comparator);h=h.insert(l,Gt.newNoDocument(l,Se.min()));const f=xe().add(l),g=new Wc(Se.min(),new Map,new at(Ce),h,f);await Zw(s,g),s.du=s.du.remove(l),s.Eu.delete(e),yp(s)}else await Sf(s.localStore,e,!1).then((()=>Pf(s,e,t))).catch(Go)}async function $P(n,e){const t=Ae(n),s=e.batch.batchId;try{const o=await Zk(t.localStore,e);t0(t,s,null),e0(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await Pl(t,o)}catch(o){await Go(o)}}async function qP(n,e,t){const s=Ae(n);try{const o=await(function(h,f){const g=Ae(h);return g.persistence.runTransaction("Reject batch","readwrite-primary",(v=>{let w;return g.mutationQueue.lookupMutationBatch(v,f).next((T=>($e(T!==null,37113),w=T.keys(),g.mutationQueue.removeMutationBatch(v,T)))).next((()=>g.mutationQueue.performConsistencyCheck(v))).next((()=>g.documentOverlayCache.removeOverlaysForBatchId(v,w,f))).next((()=>g.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(v,w))).next((()=>g.localDocuments.getDocuments(v,w)))}))})(s.localStore,e);t0(s,e,t),e0(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await Pl(s,o)}catch(o){await Go(o)}}function e0(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function t0(n,e,t){const s=Ae(n);let o=s.Ru[s.currentUser.toKey()];if(o){const l=o.get(e);l&&(t?l.reject(t):l.resolve(),o=o.remove(e)),s.Ru[s.currentUser.toKey()]=o}}function Pf(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||n0(n,s)}))}function n0(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(up(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),yp(n))}function vv(n,e,t){for(const s of t)s instanceof Yw?(n.Au.addReference(s.key,e),HP(n,s)):s instanceof Jw?(se(gp,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||n0(n,s.key)):Ee(19791,{yu:s})}function HP(n,e){const t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(se(gp,"New document in limbo: "+t),n.Iu.add(s),yp(n))}function yp(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new pe(Je.fromString(e)),s=n.mu.next();n.Eu.set(s,new OP(t)),n.du=n.du.insert(t,s),Bw(n.remoteStore,new Ni(vr(Bc(t.path)),s,"TargetPurposeLimboResolution",Fc.ue))}}async function Pl(n,e,t){const s=Ae(n),o=[],l=[],h=[];s.Pu.isEmpty()||(s.Pu.forEach(((f,g)=>{h.push(s.gu(g,e,t).then((v=>{var w;if((v||t)&&s.isPrimaryClient){const T=v?!v.fromCache:(w=t==null?void 0:t.targetChanges.get(g.targetId))===null||w===void 0?void 0:w.current;s.sharedClientState.updateQueryState(g.targetId,T?"current":"not-current")}if(v){o.push(v);const T=ap.Es(g.targetId,v);l.push(T)}})))})),await Promise.all(h),s.hu.J_(o),await(async function(g,v){const w=Ae(g);try{await w.persistence.runTransaction("notifyLocalViewChanges","readwrite",(T=>G.forEach(v,(S=>G.forEach(S.Is,(B=>w.persistence.referenceDelegate.addReference(T,S.targetId,B))).next((()=>G.forEach(S.ds,(B=>w.persistence.referenceDelegate.removeReference(T,S.targetId,B)))))))))}catch(T){if(!Ko(T))throw T;se(lp,"Failed to update sequence numbers: "+T)}for(const T of v){const S=T.targetId;if(!T.fromCache){const B=w.Fs.get(S),L=B.snapshotVersion,$=B.withLastLimboFreeSnapshotVersion(L);w.Fs=w.Fs.insert(S,$)}}})(s.localStore,l))}async function WP(n,e){const t=Ae(n);if(!t.currentUser.isEqual(e)){se(gp,"User change. New user:",e.toKey());const s=await Mw(t.localStore,e);t.currentUser=e,(function(l,h){l.Vu.forEach((f=>{f.forEach((g=>{g.reject(new ne(H.CANCELLED,h))}))})),l.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Pl(t,s.Bs)}}function GP(n,e){const t=Ae(n),s=t.Eu.get(e);if(s&&s.lu)return xe().add(s.key);{let o=xe();const l=t.Tu.get(e);if(!l)return o;for(const h of l){const f=t.Pu.get(h);o=o.unionWith(f.view.tu)}return o}}function r0(n){const e=Ae(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Zw.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=GP.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=zP.bind(null,e),e.hu.J_=NP.bind(null,e.eventManager),e.hu.pu=DP.bind(null,e.eventManager),e}function KP(n){const e=Ae(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=$P.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=qP.bind(null,e),e}class Cc{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Gc(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Xk(this.persistence,new Qk,e.initialUser,this.serializer)}Du(e){return new Lw(op.Vi,this.serializer)}bu(e){return new sP}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Cc.provider={build:()=>new Cc};class QP extends Cc{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){$e(this.persistence.referenceDelegate instanceof kc,46915);const s=this.persistence.referenceDelegate.garbageCollector;return new Ok(s,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?cn.withCacheSize(this.cacheSizeBytes):cn.DEFAULT;return new Lw((s=>kc.Vi(s,t)),this.serializer)}}class Cf{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>yv(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=WP.bind(null,this.syncEngine),await PP(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new RP})()}createDatastore(e){const t=Gc(e.databaseInfo.databaseId),s=(function(l){return new cP(l)})(e.databaseInfo);return(function(l,h,f,g){return new pP(l,h,f,g)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,o,l,h,f){return new gP(s,o,l,h,f)})(this.localStore,this.datastore,e.asyncQueue,(t=>yv(this.syncEngine,t,0)),(function(){return hv.C()?new hv:new oP})())}createSyncEngine(e,t){return(function(o,l,h,f,g,v,w){const T=new VP(o,l,h,f,g,v);return w&&(T.fu=!0),T})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(o){const l=Ae(o);se(Rs,"RemoteStore shutting down."),l.Ia.add(5),await kl(l),l.Ea.shutdown(),l.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Cf.provider={build:()=>new Cf};/**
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
 */class i0{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Yr("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */const Bi="FirestoreClient";class YP{constructor(e,t,s,o,l){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=o,this.user=Wt.UNAUTHENTICATED,this.clientId=Kf.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=l,this.authCredentials.start(s,(async h=>{se(Bi,"Received user=",h.uid),await this.authCredentialListener(h),this.user=h})),this.appCheckCredentials.start(s,(h=>(se(Bi,"Received new app check token=",h),this.appCheckCredentialListener(h,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new xi;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const s=pp(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}}async function Gd(n,e){n.asyncQueue.verifyOperationInProgress(),se(Bi,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async o=>{s.isEqual(o)||(await Mw(e.localStore,o),s=o)})),e.persistence.setDatabaseDeletedListener((()=>{Vi("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{se("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((o=>{Vi("Terminating Firestore due to IndexedDb database deletion failed",o)}))})),n._offlineComponents=e}async function _v(n,e){n.asyncQueue.verifyOperationInProgress();const t=await JP(n);se(Bi,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>fv(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,o)=>fv(e.remoteStore,o))),n._onlineComponents=e}async function JP(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){se(Bi,"Using user provided OfflineComponentProvider");try{await Gd(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(o){return o.name==="FirebaseError"?o.code===H.FAILED_PRECONDITION||o.code===H.UNIMPLEMENTED:!(typeof DOMException<"u"&&o instanceof DOMException)||o.code===22||o.code===20||o.code===11})(t))throw t;Vi("Error using user provided cache. Falling back to memory cache: "+t),await Gd(n,new Cc)}}else se(Bi,"Using default OfflineComponentProvider"),await Gd(n,new QP(void 0));return n._offlineComponents}async function s0(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(se(Bi,"Using user provided OnlineComponentProvider"),await _v(n,n._uninitializedComponentsProvider._online)):(se(Bi,"Using default OnlineComponentProvider"),await _v(n,new Cf))),n._onlineComponents}function XP(n){return s0(n).then((e=>e.syncEngine))}async function Rf(n){const e=await s0(n),t=e.eventManager;return t.onListen=LP.bind(null,e.syncEngine),t.onUnlisten=jP.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=MP.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=UP.bind(null,e.syncEngine),t}function ZP(n,e,t={}){const s=new xi;return n.asyncQueue.enqueueAndForget((async()=>(function(l,h,f,g,v){const w=new i0({next:S=>{w.Ou(),h.enqueueAndForget((()=>Kw(l,T)));const B=S.docs.has(f);!B&&S.fromCache?v.reject(new ne(H.UNAVAILABLE,"Failed to get document because the client is offline.")):B&&S.fromCache&&g&&g.source==="server"?v.reject(new ne(H.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):v.resolve(S)},error:S=>v.reject(S)}),T=new Qw(Bc(f.path),w,{includeMetadataChanges:!0,ka:!0});return Gw(l,T)})(await Rf(n),n.asyncQueue,e,t,s))),s.promise}/**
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
 */function o0(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const wv=new Map;/**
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
 */const a0="firestore.googleapis.com",Ev=!0;class Tv{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new ne(H.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=a0,this.ssl=Ev}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Ev;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Vw;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<bk)throw new ne(H.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}yA("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=o0((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(l){if(l.timeoutSeconds!==void 0){if(isNaN(l.timeoutSeconds))throw new ne(H.INVALID_ARGUMENT,`invalid long polling timeout: ${l.timeoutSeconds} (must not be NaN)`);if(l.timeoutSeconds<5)throw new ne(H.INVALID_ARGUMENT,`invalid long polling timeout: ${l.timeoutSeconds} (minimum allowed value is 5)`);if(l.timeoutSeconds>30)throw new ne(H.INVALID_ARGUMENT,`invalid long polling timeout: ${l.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,o){return s.timeoutSeconds===o.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Yc{constructor(e,t,s,o){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=o,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Tv({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new ne(H.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new ne(H.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Tv(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new lA;switch(s.type){case"firstParty":return new dA(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new ne(H.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const s=wv.get(t);s&&(se("ComponentProvider","Removing Datastore"),wv.delete(t),s.terminate())})(this),Promise.resolve()}}function eC(n,e,t,s={}){var o;n=Vn(n,Yc);const l=zo(e),h=n._getSettings(),f=Object.assign(Object.assign({},h),{emulatorOptions:n._getEmulatorOptions()}),g=`${e}:${t}`;l&&(Kv(`https://${g}`),Qv("Firestore",!0)),h.host!==a0&&h.host!==g&&Vi("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const v=Object.assign(Object.assign({},h),{host:g,ssl:l,emulatorOptions:s});if(!As(v,f)&&(n._setSettings(v),s.mockUserToken)){let w,T;if(typeof s.mockUserToken=="string")w=s.mockUserToken,T=Wt.MOCK_USER;else{w=IT(s.mockUserToken,(o=n._app)===null||o===void 0?void 0:o.options.projectId);const S=s.mockUserToken.sub||s.mockUserToken.user_id;if(!S)throw new ne(H.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");T=new Wt(S)}n._authCredentials=new uA(new W_(w,T))}}/**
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
 */class Yo{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new Yo(this.firestore,e,this._query)}}class ct{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Oi(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ct(this.firestore,e,this._key)}toJSON(){return{type:ct._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(Tl(t,ct._jsonSchema))return new ct(e,s||null,new pe(Je.fromString(t.referencePath)))}}ct._jsonSchemaVersion="firestore/documentReference/1.0",ct._jsonSchema={type:_t("string",ct._jsonSchemaVersion),referencePath:_t("string")};class Oi extends Yo{constructor(e,t,s){super(e,t,Bc(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ct(this.firestore,null,new pe(e))}withConverter(e){return new Oi(this.firestore,e,this._path)}}function Do(n,e,...t){if(n=it(n),K_("collection","path",e),n instanceof Yc){const s=Je.fromString(e,...t);return Vy(s),new Oi(n,null,s)}{if(!(n instanceof ct||n instanceof Oi))throw new ne(H.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(Je.fromString(e,...t));return Vy(s),new Oi(n.firestore,null,s)}}function Sr(n,e,...t){if(n=it(n),arguments.length===1&&(e=Kf.newId()),K_("doc","path",e),n instanceof Yc){const s=Je.fromString(e,...t);return Oy(s),new ct(n,null,new pe(s))}{if(!(n instanceof ct||n instanceof Oi))throw new ne(H.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(Je.fromString(e,...t));return Oy(s),new ct(n.firestore,n instanceof Oi?n.converter:null,new pe(s))}}/**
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
 */const Iv="AsyncQueue";class Sv{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new jw(this,"async_queue_retry"),this.oc=()=>{const s=Wd();s&&se(Iv,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;const t=Wd();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Wd();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new xi;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!Ko(e))throw e;se(Iv,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,Yr("INTERNAL UNHANDLED ERROR: ",Av(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const o=fp.createAndSchedule(this,e,t,s,(l=>this.lc(l)));return this.ec.push(o),o}ac(){this.tc&&Ee(47125,{hc:Av(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function Av(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}/**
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
 */function kv(n){return(function(t,s){if(typeof t!="object"||t===null)return!1;const o=t;for(const l of s)if(l in o&&typeof o[l]=="function")return!0;return!1})(n,["next","error","complete"])}class zi extends Yc{constructor(e,t,s,o){super(e,t,s,o),this.type="firestore",this._queue=new Sv,this._persistenceKey=(o==null?void 0:o.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Sv(e),this._firestoreClient=void 0,await e}}}function tC(n,e){const t=typeof n=="object"?n:Lf(),s=typeof n=="string"?n:_c,o=$o(t,"firestore").getImmediate({identifier:s});if(!o._initialized){const l=ET("firestore");l&&eC(o,...l)}return o}function Jc(n){if(n._terminated)throw new ne(H.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||nC(n),n._firestoreClient}function nC(n){var e,t,s;const o=n._freezeSettings(),l=(function(f,g,v,w){return new CA(f,g,v,w.host,w.ssl,w.experimentalForceLongPolling,w.experimentalAutoDetectLongPolling,o0(w.experimentalLongPollingOptions),w.useFetchStreams,w.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,o);n._componentsProvider||!((t=o.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=o.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:o.localCache._offlineComponentProvider,_online:o.localCache._onlineComponentProvider}),n._firestoreClient=new YP(n._authCredentials,n._appCheckCredentials,n._queue,l,n._componentsProvider&&(function(f){const g=f==null?void 0:f._online.build();return{_offline:f==null?void 0:f._offline.build(g),_online:g}})(n._componentsProvider))}/**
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
 */class xn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new xn(Ut.fromBase64String(e))}catch(t){throw new ne(H.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new xn(Ut.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:xn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Tl(e,xn._jsonSchema))return xn.fromBase64String(e.bytes)}}xn._jsonSchemaVersion="firestore/bytes/1.0",xn._jsonSchema={type:_t("string",xn._jsonSchemaVersion),bytes:_t("string")};/**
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
 */class Cl{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new ne(H.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new jt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class vp{constructor(e){this._methodName=e}}/**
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
 */class wr{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new ne(H.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new ne(H.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ce(this._lat,e._lat)||Ce(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:wr._jsonSchemaVersion}}static fromJSON(e){if(Tl(e,wr._jsonSchema))return new wr(e.latitude,e.longitude)}}wr._jsonSchemaVersion="firestore/geoPoint/1.0",wr._jsonSchema={type:_t("string",wr._jsonSchemaVersion),latitude:_t("number"),longitude:_t("number")};/**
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
 */class Er{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,o){if(s.length!==o.length)return!1;for(let l=0;l<s.length;++l)if(s[l]!==o[l])return!1;return!0})(this._values,e._values)}toJSON(){return{type:Er._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Tl(e,Er._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new Er(e.vectorValues);throw new ne(H.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Er._jsonSchemaVersion="firestore/vectorValue/1.0",Er._jsonSchema={type:_t("string",Er._jsonSchemaVersion),vectorValues:_t("object")};/**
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
 */const rC=/^__.*__$/;class iC{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new Wi(e,this.data,this.fieldMask,t,this.fieldTransforms):new Sl(e,this.data,t,this.fieldTransforms)}}class l0{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new Wi(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function u0(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Ee(40011,{Ec:n})}}class _p{constructor(e,t,s,o,l,h){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=o,l===void 0&&this.Ac(),this.fieldTransforms=l||[],this.fieldMask=h||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new _p(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),o=this.Rc({path:s,mc:!1});return o.fc(e),o}gc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),o=this.Rc({path:s,mc:!1});return o.Ac(),o}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Rc(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(u0(this.Ec)&&rC.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class sC{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||Gc(e)}Dc(e,t,s,o=!1){return new _p({Ec:e,methodName:t,bc:s,path:jt.emptyPath(),mc:!1,Sc:o},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Rl(n){const e=n._freezeSettings(),t=Gc(n._databaseId);return new sC(n._databaseId,!!e.ignoreUndefinedProperties,t)}function wp(n,e,t,s,o,l={}){const h=n.Dc(l.merge||l.mergeFields?2:0,e,t,o);Ep("Data must be an object, but it was:",h,s);const f=d0(s,h);let g,v;if(l.merge)g=new wn(h.fieldMask),v=h.fieldTransforms;else if(l.mergeFields){const w=[];for(const T of l.mergeFields){const S=Nf(e,T,t);if(!h.contains(S))throw new ne(H.INVALID_ARGUMENT,`Field '${S}' is specified in your field mask but missing from your input data.`);p0(w,S)||w.push(S)}g=new wn(w),v=h.fieldTransforms.filter((T=>g.covers(T.field)))}else g=null,v=h.fieldTransforms;return new iC(new hn(f),g,v)}class Xc extends vp{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Xc}}function c0(n,e,t,s){const o=n.Dc(1,e,t);Ep("Data must be an object, but it was:",o,s);const l=[],h=hn.empty();Hi(s,((g,v)=>{const w=Tp(e,g,t);v=it(v);const T=o.gc(w);if(v instanceof Xc)l.push(w);else{const S=Nl(v,T);S!=null&&(l.push(w),h.set(w,S))}}));const f=new wn(l);return new l0(h,f,o.fieldTransforms)}function h0(n,e,t,s,o,l){const h=n.Dc(1,e,t),f=[Nf(e,s,t)],g=[o];if(l.length%2!=0)throw new ne(H.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let S=0;S<l.length;S+=2)f.push(Nf(e,l[S])),g.push(l[S+1]);const v=[],w=hn.empty();for(let S=f.length-1;S>=0;--S)if(!p0(v,f[S])){const B=f[S];let L=g[S];L=it(L);const $=h.gc(B);if(L instanceof Xc)v.push(B);else{const q=Nl(L,$);q!=null&&(v.push(B),w.set(B,q))}}const T=new wn(v);return new l0(w,T,h.fieldTransforms)}function oC(n,e,t,s=!1){return Nl(t,n.Dc(s?4:3,e))}function Nl(n,e){if(f0(n=it(n)))return Ep("Unsupported field value:",e,n),d0(n,e);if(n instanceof vp)return(function(s,o){if(!u0(o.Ec))throw o.wc(`${s._methodName}() can only be used with update() and set()`);if(!o.path)throw o.wc(`${s._methodName}() is not currently supported inside arrays`);const l=s._toFieldTransform(o);l&&o.fieldTransforms.push(l)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,o){const l=[];let h=0;for(const f of s){let g=Nl(f,o.yc(h));g==null&&(g={nullValue:"NULL_VALUE"}),l.push(g),h++}return{arrayValue:{values:l}}})(n,e)}return(function(s,o){if((s=it(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return JA(o.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const l=et.fromDate(s);return{timestampValue:Ac(o.serializer,l)}}if(s instanceof et){const l=new et(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Ac(o.serializer,l)}}if(s instanceof wr)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof xn)return{bytesValue:Cw(o.serializer,s._byteString)};if(s instanceof ct){const l=o.databaseId,h=s.firestore._databaseId;if(!h.isEqual(l))throw o.wc(`Document reference is for database ${h.projectId}/${h.database} but should be for database ${l.projectId}/${l.database}`);return{referenceValue:ip(s.firestore._databaseId||o.databaseId,s._key.path)}}if(s instanceof Er)return(function(h,f){return{mapValue:{fields:{[rw]:{stringValue:iw},[wc]:{arrayValue:{values:h.toArray().map((v=>{if(typeof v!="number")throw f.wc("VectorValues must only contain numeric values.");return ep(f.serializer,v)}))}}}}}})(s,o);throw o.wc(`Unsupported field value: ${Mc(s)}`)})(n,e)}function d0(n,e){const t={};return J_(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Hi(n,((s,o)=>{const l=Nl(o,e.Vc(s));l!=null&&(t[s]=l)})),{mapValue:{fields:t}}}function f0(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof et||n instanceof wr||n instanceof xn||n instanceof ct||n instanceof vp||n instanceof Er)}function Ep(n,e,t){if(!f0(t)||!Q_(t)){const s=Mc(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function Nf(n,e,t){if((e=it(e))instanceof Cl)return e._internalPath;if(typeof e=="string")return Tp(n,e);throw Rc("Field path arguments must be of type string or ",n,!1,void 0,t)}const aC=new RegExp("[~\\*/\\[\\]]");function Tp(n,e,t){if(e.search(aC)>=0)throw Rc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Cl(...e.split("."))._internalPath}catch{throw Rc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Rc(n,e,t,s,o){const l=s&&!s.isEmpty(),h=o!==void 0;let f=`Function ${e}() called with invalid data`;t&&(f+=" (via `toFirestore()`)"),f+=". ";let g="";return(l||h)&&(g+=" (found",l&&(g+=` in field ${s}`),h&&(g+=` in document ${o}`),g+=")"),new ne(H.INVALID_ARGUMENT,f+n+g)}function p0(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class m0{constructor(e,t,s,o,l){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=o,this._converter=l}get id(){return this._key.path.lastSegment()}get ref(){return new ct(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new lC(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Ip("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class lC extends m0{data(){return super.data()}}function Ip(n,e){return typeof e=="string"?Tp(n,e):e instanceof Cl?e._internalPath:e._delegate._internalPath}/**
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
 */function uC(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new ne(H.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Sp{}class cC extends Sp{}function hC(n,e,...t){let s=[];e instanceof Sp&&s.push(e),s=s.concat(t),(function(l){const h=l.filter((g=>g instanceof Ap)).length,f=l.filter((g=>g instanceof Zc)).length;if(h>1||h>0&&f>0)throw new ne(H.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(const o of s)n=o._apply(n);return n}class Zc extends cC{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new Zc(e,t,s)}_apply(e){const t=this._parse(e);return g0(e._query,t),new Yo(e.firestore,e.converter,vf(e._query,t))}_parse(e){const t=Rl(e.firestore);return(function(l,h,f,g,v,w,T){let S;if(v.isKeyField()){if(w==="array-contains"||w==="array-contains-any")throw new ne(H.INVALID_ARGUMENT,`Invalid Query. You can't perform '${w}' queries on documentId().`);if(w==="in"||w==="not-in"){Cv(T,w);const L=[];for(const $ of T)L.push(Pv(g,l,$));S={arrayValue:{values:L}}}else S=Pv(g,l,T)}else w!=="in"&&w!=="not-in"&&w!=="array-contains-any"||Cv(T,w),S=oC(f,h,T,w==="in"||w==="not-in");return vt.create(v,w,S)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function dC(n,e,t){const s=e,o=Ip("where",n);return Zc._create(o,s,t)}class Ap extends Sp{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Ap(e,t)}_parse(e){const t=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return t.length===1?t[0]:nr.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(o,l){let h=o;const f=l.getFlattenedFilters();for(const g of f)g0(h,g),h=vf(h,g)})(e._query,t),new Yo(e.firestore,e.converter,vf(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}function Pv(n,e,t){if(typeof(t=it(t))=="string"){if(t==="")throw new ne(H.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!dw(e)&&t.indexOf("/")!==-1)throw new ne(H.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const s=e.path.child(Je.fromString(t));if(!pe.isDocumentKey(s))throw new ne(H.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return $y(n,new pe(s))}if(t instanceof ct)return $y(n,t._key);throw new ne(H.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Mc(t)}.`)}function Cv(n,e){if(!Array.isArray(n)||n.length===0)throw new ne(H.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function g0(n,e){const t=(function(o,l){for(const h of o)for(const f of h.getFlattenedFilters())if(l.indexOf(f.op)>=0)return f.op;return null})(n.filters,(function(o){switch(o){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new ne(H.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new ne(H.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class fC{convertValue(e,t="none"){switch(ji(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ft(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Fi(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Ee(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const s={};return Hi(e,((o,l)=>{s[o]=this.convertValue(l,t)})),s}convertVectorValue(e){var t,s,o;const l=(o=(s=(t=e.fields)===null||t===void 0?void 0:t[wc].arrayValue)===null||s===void 0?void 0:s.values)===null||o===void 0?void 0:o.map((h=>ft(h.doubleValue)));return new Er(l)}convertGeoPoint(e){return new wr(ft(e.latitude),ft(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const s=Uc(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(ul(e));default:return null}}convertTimestamp(e){const t=Mi(e);return new et(t.seconds,t.nanos)}convertDocumentKey(e,t){const s=Je.fromString(e);$e(Ow(s),9688,{name:e});const o=new cl(s.get(1),s.get(3)),l=new pe(s.popFirst(5));return o.isEqual(t)||Yr(`Document ${l} contains a document reference within a different database (${o.projectId}/${o.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),l}}/**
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
 */function kp(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}class Ja{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Ss extends m0{constructor(e,t,s,o,l,h){super(e,t,s,o,h),this._firestore=e,this._firestoreImpl=e,this.metadata=l}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new lc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const s=this._document.data.field(Ip("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new ne(H.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=Ss._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}Ss._jsonSchemaVersion="firestore/documentSnapshot/1.0",Ss._jsonSchema={type:_t("string",Ss._jsonSchemaVersion),bundleSource:_t("string","DocumentSnapshot"),bundleName:_t("string"),bundle:_t("string")};class lc extends Ss{data(e={}){return super.data(e)}}class Lo{constructor(e,t,s,o){this._firestore=e,this._userDataWriter=t,this._snapshot=o,this.metadata=new Ja(o.hasPendingWrites,o.fromCache),this.query=s}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new lc(this._firestore,this._userDataWriter,s.key,s,new Ja(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new ne(H.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(o,l){if(o._snapshot.oldDocs.isEmpty()){let h=0;return o._snapshot.docChanges.map((f=>{const g=new lc(o._firestore,o._userDataWriter,f.doc.key,f.doc,new Ja(o._snapshot.mutatedKeys.has(f.doc.key),o._snapshot.fromCache),o.query.converter);return f.doc,{type:"added",doc:g,oldIndex:-1,newIndex:h++}}))}{let h=o._snapshot.oldDocs;return o._snapshot.docChanges.filter((f=>l||f.type!==3)).map((f=>{const g=new lc(o._firestore,o._userDataWriter,f.doc.key,f.doc,new Ja(o._snapshot.mutatedKeys.has(f.doc.key),o._snapshot.fromCache),o.query.converter);let v=-1,w=-1;return f.type!==0&&(v=h.indexOf(f.doc.key),h=h.delete(f.doc.key)),f.type!==1&&(h=h.add(f.doc),w=h.indexOf(f.doc.key)),{type:pC(f.type),doc:g,oldIndex:v,newIndex:w}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new ne(H.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Lo._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Kf.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],s=[],o=[];return this.docs.forEach((l=>{l._document!==null&&(t.push(l._document),s.push(this._userDataWriter.convertObjectMap(l._document.data.value.mapValue.fields,"previous")),o.push(l.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function pC(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Ee(61501,{type:n})}}/**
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
 */function mC(n){n=Vn(n,ct);const e=Vn(n.firestore,zi);return ZP(Jc(e),n._key).then((t=>_0(e,n,t)))}Lo._jsonSchemaVersion="firestore/querySnapshot/1.0",Lo._jsonSchema={type:_t("string",Lo._jsonSchemaVersion),bundleSource:_t("string","QuerySnapshot"),bundleName:_t("string"),bundle:_t("string")};class y0 extends fC{constructor(e){super(),this.firestore=e}convertBytes(e){return new xn(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new ct(this.firestore,null,t)}}function Pp(n,e,t){n=Vn(n,ct);const s=Vn(n.firestore,zi),o=kp(n.converter,e,t);return eh(s,[wp(Rl(s),"setDoc",n._key,o,n.converter!==null,t).toMutation(n._key,dn.none())])}function pl(n,e,t,...s){n=Vn(n,ct);const o=Vn(n.firestore,zi),l=Rl(o);let h;return h=typeof(e=it(e))=="string"||e instanceof Cl?h0(l,"updateDoc",n._key,e,t,s):c0(l,"updateDoc",n._key,e),eh(o,[h.toMutation(n._key,dn.exists(!0))])}function v0(n,e){const t=Vn(n.firestore,zi),s=Sr(n),o=kp(n.converter,e);return eh(t,[wp(Rl(n.firestore),"addDoc",s._key,o,n.converter!==null,{}).toMutation(s._key,dn.exists(!1))]).then((()=>s))}function qa(n,...e){var t,s,o;n=it(n);let l={includeMetadataChanges:!1,source:"default"},h=0;typeof e[h]!="object"||kv(e[h])||(l=e[h++]);const f={includeMetadataChanges:l.includeMetadataChanges,source:l.source};if(kv(e[h])){const T=e[h];e[h]=(t=T.next)===null||t===void 0?void 0:t.bind(T),e[h+1]=(s=T.error)===null||s===void 0?void 0:s.bind(T),e[h+2]=(o=T.complete)===null||o===void 0?void 0:o.bind(T)}let g,v,w;if(n instanceof ct)v=Vn(n.firestore,zi),w=Bc(n._key.path),g={next:T=>{e[h]&&e[h](_0(v,n,T))},error:e[h+1],complete:e[h+2]};else{const T=Vn(n,Yo);v=Vn(T.firestore,zi),w=T._query;const S=new y0(v);g={next:B=>{e[h]&&e[h](new Lo(v,S,T,B))},error:e[h+1],complete:e[h+2]},uC(n._query)}return(function(S,B,L,$){const q=new i0($),_e=new Qw(B,q,L);return S.asyncQueue.enqueueAndForget((async()=>Gw(await Rf(S),_e))),()=>{q.Ou(),S.asyncQueue.enqueueAndForget((async()=>Kw(await Rf(S),_e)))}})(Jc(v),w,f,g)}function eh(n,e){return(function(s,o){const l=new xi;return s.asyncQueue.enqueueAndForget((async()=>BP(await XP(s),o,l))),l.promise})(Jc(n),e)}function _0(n,e,t){const s=t.docs.get(e._key),o=new y0(n);return new Ss(n,o,e._key,s,new Ja(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */class gC{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Rl(e)}set(e,t,s){this._verifyNotCommitted();const o=Kd(e,this._firestore),l=kp(o.converter,t,s),h=wp(this._dataReader,"WriteBatch.set",o._key,l,o.converter!==null,s);return this._mutations.push(h.toMutation(o._key,dn.none())),this}update(e,t,s,...o){this._verifyNotCommitted();const l=Kd(e,this._firestore);let h;return h=typeof(t=it(t))=="string"||t instanceof Cl?h0(this._dataReader,"WriteBatch.update",l._key,t,s,o):c0(this._dataReader,"WriteBatch.update",l._key,t),this._mutations.push(h.toMutation(l._key,dn.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Kd(e,this._firestore);return this._mutations=this._mutations.concat(new tp(t._key,dn.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new ne(H.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Kd(n,e){if((n=it(n)).firestore!==e)throw new ne(H.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */function yC(n){return Jc(n=Vn(n,zi)),new gC(n,(e=>eh(n,e)))}(function(e,t=!0){(function(o){Wo=o})(qo),Tr(new er("firestore",((s,{instanceIdentifier:o,options:l})=>{const h=s.getProvider("app").getImmediate(),f=new zi(new cA(s.getProvider("auth-internal")),new fA(h,s.getProvider("app-check-internal")),(function(v,w){if(!Object.prototype.hasOwnProperty.apply(v.options,["projectId"]))throw new ne(H.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new cl(v.options.projectId,w)})(h,o),h);return l=Object.assign({useFetchStreams:t},l),f._setSettings(l),f}),"PUBLIC").setMultipleInstances(!0)),On(Ry,Ny,e),On(Ry,Ny,"esm2017")})();const w0="@firebase/installations",Cp="0.6.18";/**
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
 */const E0=1e4,T0=`w:${Cp}`,I0="FIS_v2",vC="https://firebaseinstallations.googleapis.com/v1",_C=3600*1e3,wC="installations",EC="Installations";/**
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
 */const TC={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},Ns=new bs(wC,EC,TC);function S0(n){return n instanceof Ar&&n.code.includes("request-failed")}/**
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
 */function A0({projectId:n}){return`${vC}/projects/${n}/installations`}function k0(n){return{token:n.token,requestStatus:2,expiresIn:SC(n.expiresIn),creationTime:Date.now()}}async function P0(n,e){const s=(await e.json()).error;return Ns.create("request-failed",{requestName:n,serverCode:s.code,serverMessage:s.message,serverStatus:s.status})}function C0({apiKey:n}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":n})}function IC(n,{refreshToken:e}){const t=C0(n);return t.append("Authorization",AC(e)),t}async function R0(n){const e=await n();return e.status>=500&&e.status<600?n():e}function SC(n){return Number(n.replace("s","000"))}function AC(n){return`${I0} ${n}`}/**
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
 */async function kC({appConfig:n,heartbeatServiceProvider:e},{fid:t}){const s=A0(n),o=C0(n),l=e.getImmediate({optional:!0});if(l){const v=await l.getHeartbeatsHeader();v&&o.append("x-firebase-client",v)}const h={fid:t,authVersion:I0,appId:n.appId,sdkVersion:T0},f={method:"POST",headers:o,body:JSON.stringify(h)},g=await R0(()=>fetch(s,f));if(g.ok){const v=await g.json();return{fid:v.fid||t,registrationStatus:2,refreshToken:v.refreshToken,authToken:k0(v.authToken)}}else throw await P0("Create Installation",g)}/**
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
 */function N0(n){return new Promise(e=>{setTimeout(e,n)})}/**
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
 */function PC(n){return btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_")}/**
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
 */const CC=/^[cdef][\w-]{21}$/,Df="";function RC(){try{const n=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(n),n[0]=112+n[0]%16;const t=NC(n);return CC.test(t)?t:Df}catch{return Df}}function NC(n){return PC(n).substr(0,22)}/**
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
 */function th(n){return`${n.appName}!${n.appId}`}/**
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
 */const D0=new Map;function b0(n,e){const t=th(n);x0(t,e),DC(t,e)}function x0(n,e){const t=D0.get(n);if(t)for(const s of t)s(e)}function DC(n,e){const t=bC();t&&t.postMessage({key:n,fid:e}),xC()}let Is=null;function bC(){return!Is&&"BroadcastChannel"in self&&(Is=new BroadcastChannel("[Firebase] FID Change"),Is.onmessage=n=>{x0(n.data.key,n.data.fid)}),Is}function xC(){D0.size===0&&Is&&(Is.close(),Is=null)}/**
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
 */const OC="firebase-installations-database",VC=1,Ds="firebase-installations-store";let Qd=null;function Rp(){return Qd||(Qd=xc(OC,VC,{upgrade:(n,e)=>{switch(e){case 0:n.createObjectStore(Ds)}}})),Qd}async function Nc(n,e){const t=th(n),o=(await Rp()).transaction(Ds,"readwrite"),l=o.objectStore(Ds),h=await l.get(t);return await l.put(e,t),await o.done,(!h||h.fid!==e.fid)&&b0(n,e.fid),e}async function O0(n){const e=th(n),s=(await Rp()).transaction(Ds,"readwrite");await s.objectStore(Ds).delete(e),await s.done}async function nh(n,e){const t=th(n),o=(await Rp()).transaction(Ds,"readwrite"),l=o.objectStore(Ds),h=await l.get(t),f=e(h);return f===void 0?await l.delete(t):await l.put(f,t),await o.done,f&&(!h||h.fid!==f.fid)&&b0(n,f.fid),f}/**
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
 */async function Np(n){let e;const t=await nh(n.appConfig,s=>{const o=LC(s),l=MC(n,o);return e=l.registrationPromise,l.installationEntry});return t.fid===Df?{installationEntry:await e}:{installationEntry:t,registrationPromise:e}}function LC(n){const e=n||{fid:RC(),registrationStatus:0};return V0(e)}function MC(n,e){if(e.registrationStatus===0){if(!navigator.onLine){const o=Promise.reject(Ns.create("app-offline"));return{installationEntry:e,registrationPromise:o}}const t={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},s=FC(n,t);return{installationEntry:t,registrationPromise:s}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:jC(n)}:{installationEntry:e}}async function FC(n,e){try{const t=await kC(n,e);return Nc(n.appConfig,t)}catch(t){throw S0(t)&&t.customData.serverCode===409?await O0(n.appConfig):await Nc(n.appConfig,{fid:e.fid,registrationStatus:0}),t}}async function jC(n){let e=await Rv(n.appConfig);for(;e.registrationStatus===1;)await N0(100),e=await Rv(n.appConfig);if(e.registrationStatus===0){const{installationEntry:t,registrationPromise:s}=await Np(n);return s||t}return e}function Rv(n){return nh(n,e=>{if(!e)throw Ns.create("installation-not-found");return V0(e)})}function V0(n){return UC(n)?{fid:n.fid,registrationStatus:0}:n}function UC(n){return n.registrationStatus===1&&n.registrationTime+E0<Date.now()}/**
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
 */async function BC({appConfig:n,heartbeatServiceProvider:e},t){const s=zC(n,t),o=IC(n,t),l=e.getImmediate({optional:!0});if(l){const v=await l.getHeartbeatsHeader();v&&o.append("x-firebase-client",v)}const h={installation:{sdkVersion:T0,appId:n.appId}},f={method:"POST",headers:o,body:JSON.stringify(h)},g=await R0(()=>fetch(s,f));if(g.ok){const v=await g.json();return k0(v)}else throw await P0("Generate Auth Token",g)}function zC(n,{fid:e}){return`${A0(n)}/${e}/authTokens:generate`}/**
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
 */async function Dp(n,e=!1){let t;const s=await nh(n.appConfig,l=>{if(!L0(l))throw Ns.create("not-registered");const h=l.authToken;if(!e&&HC(h))return l;if(h.requestStatus===1)return t=$C(n,e),l;{if(!navigator.onLine)throw Ns.create("app-offline");const f=GC(l);return t=qC(n,f),f}});return t?await t:s.authToken}async function $C(n,e){let t=await Nv(n.appConfig);for(;t.authToken.requestStatus===1;)await N0(100),t=await Nv(n.appConfig);const s=t.authToken;return s.requestStatus===0?Dp(n,e):s}function Nv(n){return nh(n,e=>{if(!L0(e))throw Ns.create("not-registered");const t=e.authToken;return KC(t)?Object.assign(Object.assign({},e),{authToken:{requestStatus:0}}):e})}async function qC(n,e){try{const t=await BC(n,e),s=Object.assign(Object.assign({},e),{authToken:t});return await Nc(n.appConfig,s),t}catch(t){if(S0(t)&&(t.customData.serverCode===401||t.customData.serverCode===404))await O0(n.appConfig);else{const s=Object.assign(Object.assign({},e),{authToken:{requestStatus:0}});await Nc(n.appConfig,s)}throw t}}function L0(n){return n!==void 0&&n.registrationStatus===2}function HC(n){return n.requestStatus===2&&!WC(n)}function WC(n){const e=Date.now();return e<n.creationTime||n.creationTime+n.expiresIn<e+_C}function GC(n){const e={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},n),{authToken:e})}function KC(n){return n.requestStatus===1&&n.requestTime+E0<Date.now()}/**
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
 */async function QC(n){const e=n,{installationEntry:t,registrationPromise:s}=await Np(e);return s?s.catch(console.error):Dp(e).catch(console.error),t.fid}/**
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
 */async function YC(n,e=!1){const t=n;return await JC(t),(await Dp(t,e)).token}async function JC(n){const{registrationPromise:e}=await Np(n);e&&await e}/**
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
 */function XC(n){if(!n||!n.options)throw Yd("App Configuration");if(!n.name)throw Yd("App Name");const e=["projectId","apiKey","appId"];for(const t of e)if(!n.options[t])throw Yd(t);return{appName:n.name,projectId:n.options.projectId,apiKey:n.options.apiKey,appId:n.options.appId}}function Yd(n){return Ns.create("missing-app-config-values",{valueName:n})}/**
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
 */const M0="installations",ZC="installations-internal",eR=n=>{const e=n.getProvider("app").getImmediate(),t=XC(e),s=$o(e,"heartbeat");return{app:e,appConfig:t,heartbeatServiceProvider:s,_delete:()=>Promise.resolve()}},tR=n=>{const e=n.getProvider("app").getImmediate(),t=$o(e,M0).getImmediate();return{getId:()=>QC(t),getToken:o=>YC(t,o)}};function nR(){Tr(new er(M0,eR,"PUBLIC")),Tr(new er(ZC,tR,"PRIVATE"))}nR();On(w0,Cp);On(w0,Cp,"esm2017");/**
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
 */const rR="/firebase-messaging-sw.js",iR="/firebase-cloud-messaging-push-scope",F0="BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",sR="https://fcmregistrations.googleapis.com/v1",j0="google.c.a.c_id",oR="google.c.a.c_l",aR="google.c.a.ts",lR="google.c.a.e",Dv=1e4;var bv;(function(n){n[n.DATA_MESSAGE=1]="DATA_MESSAGE",n[n.DISPLAY_NOTIFICATION=3]="DISPLAY_NOTIFICATION"})(bv||(bv={}));/**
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
 */var ml;(function(n){n.PUSH_RECEIVED="push-received",n.NOTIFICATION_CLICKED="notification-clicked"})(ml||(ml={}));/**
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
 */function Br(n){const e=new Uint8Array(n);return btoa(String.fromCharCode(...e)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}function uR(n){const e="=".repeat((4-n.length%4)%4),t=(n+e).replace(/\-/g,"+").replace(/_/g,"/"),s=atob(t),o=new Uint8Array(s.length);for(let l=0;l<s.length;++l)o[l]=s.charCodeAt(l);return o}/**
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
 */const Jd="fcm_token_details_db",cR=5,xv="fcm_token_object_Store";async function hR(n){if("databases"in indexedDB&&!(await indexedDB.databases()).map(l=>l.name).includes(Jd))return null;let e=null;return(await xc(Jd,cR,{upgrade:async(s,o,l,h)=>{var f;if(o<2||!s.objectStoreNames.contains(xv))return;const g=h.objectStore(xv),v=await g.index("fcmSenderId").get(n);if(await g.clear(),!!v){if(o===2){const w=v;if(!w.auth||!w.p256dh||!w.endpoint)return;e={token:w.fcmToken,createTime:(f=w.createTime)!==null&&f!==void 0?f:Date.now(),subscriptionOptions:{auth:w.auth,p256dh:w.p256dh,endpoint:w.endpoint,swScope:w.swScope,vapidKey:typeof w.vapidKey=="string"?w.vapidKey:Br(w.vapidKey)}}}else if(o===3){const w=v;e={token:w.fcmToken,createTime:w.createTime,subscriptionOptions:{auth:Br(w.auth),p256dh:Br(w.p256dh),endpoint:w.endpoint,swScope:w.swScope,vapidKey:Br(w.vapidKey)}}}else if(o===4){const w=v;e={token:w.fcmToken,createTime:w.createTime,subscriptionOptions:{auth:Br(w.auth),p256dh:Br(w.p256dh),endpoint:w.endpoint,swScope:w.swScope,vapidKey:Br(w.vapidKey)}}}}}})).close(),await jd(Jd),await jd("fcm_vapid_details_db"),await jd("undefined"),dR(e)?e:null}function dR(n){if(!n||!n.subscriptionOptions)return!1;const{subscriptionOptions:e}=n;return typeof n.createTime=="number"&&n.createTime>0&&typeof n.token=="string"&&n.token.length>0&&typeof e.auth=="string"&&e.auth.length>0&&typeof e.p256dh=="string"&&e.p256dh.length>0&&typeof e.endpoint=="string"&&e.endpoint.length>0&&typeof e.swScope=="string"&&e.swScope.length>0&&typeof e.vapidKey=="string"&&e.vapidKey.length>0}/**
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
 */const fR="firebase-messaging-database",pR=1,gl="firebase-messaging-store";let Xd=null;function U0(){return Xd||(Xd=xc(fR,pR,{upgrade:(n,e)=>{switch(e){case 0:n.createObjectStore(gl)}}})),Xd}async function mR(n){const e=B0(n),s=await(await U0()).transaction(gl).objectStore(gl).get(e);if(s)return s;{const o=await hR(n.appConfig.senderId);if(o)return await bp(n,o),o}}async function bp(n,e){const t=B0(n),o=(await U0()).transaction(gl,"readwrite");return await o.objectStore(gl).put(e,t),await o.done,e}function B0({appConfig:n}){return n.appId}/**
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
 */const gR={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"only-available-in-window":"This method is available in a Window context.","only-available-in-sw":"This method is available in a service worker context.","permission-default":"The notification permission was not granted and dismissed instead.","permission-blocked":"The notification permission was not granted and blocked instead.","unsupported-browser":"This browser doesn't support the API's required to use the Firebase SDK.","indexed-db-unsupported":"This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)","failed-service-worker-registration":"We are unable to register the default service worker. {$browserErrorMessage}","token-subscribe-failed":"A problem occurred while subscribing the user to FCM: {$errorInfo}","token-subscribe-no-token":"FCM returned no token when subscribing the user to push.","token-unsubscribe-failed":"A problem occurred while unsubscribing the user from FCM: {$errorInfo}","token-update-failed":"A problem occurred while updating the user from FCM: {$errorInfo}","token-update-no-token":"FCM returned no token when updating the user to push.","use-sw-after-get-token":"The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.","invalid-sw-registration":"The input to useServiceWorker() must be a ServiceWorkerRegistration.","invalid-bg-handler":"The input to setBackgroundMessageHandler() must be a function.","invalid-vapid-key":"The public VAPID key must be a string.","use-vapid-key-after-get-token":"The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used."},Kt=new bs("messaging","Messaging",gR);/**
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
 */async function yR(n,e){const t=await Op(n),s=z0(e),o={method:"POST",headers:t,body:JSON.stringify(s)};let l;try{l=await(await fetch(xp(n.appConfig),o)).json()}catch(h){throw Kt.create("token-subscribe-failed",{errorInfo:h==null?void 0:h.toString()})}if(l.error){const h=l.error.message;throw Kt.create("token-subscribe-failed",{errorInfo:h})}if(!l.token)throw Kt.create("token-subscribe-no-token");return l.token}async function vR(n,e){const t=await Op(n),s=z0(e.subscriptionOptions),o={method:"PATCH",headers:t,body:JSON.stringify(s)};let l;try{l=await(await fetch(`${xp(n.appConfig)}/${e.token}`,o)).json()}catch(h){throw Kt.create("token-update-failed",{errorInfo:h==null?void 0:h.toString()})}if(l.error){const h=l.error.message;throw Kt.create("token-update-failed",{errorInfo:h})}if(!l.token)throw Kt.create("token-update-no-token");return l.token}async function _R(n,e){const s={method:"DELETE",headers:await Op(n)};try{const l=await(await fetch(`${xp(n.appConfig)}/${e}`,s)).json();if(l.error){const h=l.error.message;throw Kt.create("token-unsubscribe-failed",{errorInfo:h})}}catch(o){throw Kt.create("token-unsubscribe-failed",{errorInfo:o==null?void 0:o.toString()})}}function xp({projectId:n}){return`${sR}/projects/${n}/registrations`}async function Op({appConfig:n,installations:e}){const t=await e.getToken();return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":n.apiKey,"x-goog-firebase-installations-auth":`FIS ${t}`})}function z0({p256dh:n,auth:e,endpoint:t,vapidKey:s}){const o={web:{endpoint:t,auth:e,p256dh:n}};return s!==F0&&(o.web.applicationPubKey=s),o}/**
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
 */const wR=10080*60*1e3;async function ER(n){const e=await IR(n.swRegistration,n.vapidKey),t={vapidKey:n.vapidKey,swScope:n.swRegistration.scope,endpoint:e.endpoint,auth:Br(e.getKey("auth")),p256dh:Br(e.getKey("p256dh"))},s=await mR(n.firebaseDependencies);if(s){if(SR(s.subscriptionOptions,t))return Date.now()>=s.createTime+wR?TR(n,{token:s.token,createTime:Date.now(),subscriptionOptions:t}):s.token;try{await _R(n.firebaseDependencies,s.token)}catch(o){console.warn(o)}return Ov(n.firebaseDependencies,t)}else return Ov(n.firebaseDependencies,t)}async function TR(n,e){try{const t=await vR(n.firebaseDependencies,e),s=Object.assign(Object.assign({},e),{token:t,createTime:Date.now()});return await bp(n.firebaseDependencies,s),t}catch(t){throw t}}async function Ov(n,e){const s={token:await yR(n,e),createTime:Date.now(),subscriptionOptions:e};return await bp(n,s),s.token}async function IR(n,e){const t=await n.pushManager.getSubscription();return t||n.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:uR(e)})}function SR(n,e){const t=e.vapidKey===n.vapidKey,s=e.endpoint===n.endpoint,o=e.auth===n.auth,l=e.p256dh===n.p256dh;return t&&s&&o&&l}/**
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
 */function Vv(n){const e={from:n.from,collapseKey:n.collapse_key,messageId:n.fcmMessageId};return AR(e,n),kR(e,n),PR(e,n),e}function AR(n,e){if(!e.notification)return;n.notification={};const t=e.notification.title;t&&(n.notification.title=t);const s=e.notification.body;s&&(n.notification.body=s);const o=e.notification.image;o&&(n.notification.image=o);const l=e.notification.icon;l&&(n.notification.icon=l)}function kR(n,e){e.data&&(n.data=e.data)}function PR(n,e){var t,s,o,l,h;if(!e.fcmOptions&&!(!((t=e.notification)===null||t===void 0)&&t.click_action))return;n.fcmOptions={};const f=(o=(s=e.fcmOptions)===null||s===void 0?void 0:s.link)!==null&&o!==void 0?o:(l=e.notification)===null||l===void 0?void 0:l.click_action;f&&(n.fcmOptions.link=f);const g=(h=e.fcmOptions)===null||h===void 0?void 0:h.analytics_label;g&&(n.fcmOptions.analyticsLabel=g)}/**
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
 */function CR(n){return typeof n=="object"&&!!n&&j0 in n}/**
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
 */function RR(n){if(!n||!n.options)throw Zd("App Configuration Object");if(!n.name)throw Zd("App Name");const e=["projectId","apiKey","appId","messagingSenderId"],{options:t}=n;for(const s of e)if(!t[s])throw Zd(s);return{appName:n.name,projectId:t.projectId,apiKey:t.apiKey,appId:t.appId,senderId:t.messagingSenderId}}function Zd(n){return Kt.create("missing-app-config-values",{valueName:n})}/**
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
 */class NR{constructor(e,t,s){this.deliveryMetricsExportedToBigQueryEnabled=!1,this.onBackgroundMessageHandler=null,this.onMessageHandler=null,this.logEvents=[],this.isLogServiceStarted=!1;const o=RR(e);this.firebaseDependencies={app:e,appConfig:o,installations:t,analyticsProvider:s}}_delete(){return Promise.resolve()}}/**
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
 */async function DR(n){try{n.swRegistration=await navigator.serviceWorker.register(rR,{scope:iR}),n.swRegistration.update().catch(()=>{}),await bR(n.swRegistration)}catch(e){throw Kt.create("failed-service-worker-registration",{browserErrorMessage:e==null?void 0:e.message})}}async function bR(n){return new Promise((e,t)=>{const s=setTimeout(()=>t(new Error(`Service worker not registered after ${Dv} ms`)),Dv),o=n.installing||n.waiting;n.active?(clearTimeout(s),e()):o?o.onstatechange=l=>{var h;((h=l.target)===null||h===void 0?void 0:h.state)==="activated"&&(o.onstatechange=null,clearTimeout(s),e())}:(clearTimeout(s),t(new Error("No incoming service worker found.")))})}/**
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
 */async function xR(n,e){if(!e&&!n.swRegistration&&await DR(n),!(!e&&n.swRegistration)){if(!(e instanceof ServiceWorkerRegistration))throw Kt.create("invalid-sw-registration");n.swRegistration=e}}/**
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
 */async function OR(n,e){e?n.vapidKey=e:n.vapidKey||(n.vapidKey=F0)}/**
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
 */async function $0(n,e){if(!navigator)throw Kt.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw Kt.create("permission-blocked");return await OR(n,e==null?void 0:e.vapidKey),await xR(n,e==null?void 0:e.serviceWorkerRegistration),ER(n)}/**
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
 */async function VR(n,e,t){const s=LR(e);(await n.firebaseDependencies.analyticsProvider.get()).logEvent(s,{message_id:t[j0],message_name:t[oR],message_time:t[aR],message_device_time:Math.floor(Date.now()/1e3)})}function LR(n){switch(n){case ml.NOTIFICATION_CLICKED:return"notification_open";case ml.PUSH_RECEIVED:return"notification_foreground";default:throw new Error}}/**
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
 */async function MR(n,e){const t=e.data;if(!t.isFirebaseMessaging)return;n.onMessageHandler&&t.messageType===ml.PUSH_RECEIVED&&(typeof n.onMessageHandler=="function"?n.onMessageHandler(Vv(t)):n.onMessageHandler.next(Vv(t)));const s=t.data;CR(s)&&s[lR]==="1"&&await VR(n,t.messageType,s)}const Lv="@firebase/messaging",Mv="0.12.22";/**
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
 */const FR=n=>{const e=new NR(n.getProvider("app").getImmediate(),n.getProvider("installations-internal").getImmediate(),n.getProvider("analytics-internal"));return navigator.serviceWorker.addEventListener("message",t=>MR(e,t)),e},jR=n=>{const e=n.getProvider("messaging").getImmediate();return{getToken:s=>$0(e,s)}};function UR(){Tr(new er("messaging",FR,"PUBLIC")),Tr(new er("messaging-internal",jR,"PRIVATE")),On(Lv,Mv),On(Lv,Mv,"esm2017")}/**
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
 */async function Vp(){try{await Jv()}catch{return!1}return typeof window<"u"&&Yv()&&xT()&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&"fetch"in window&&ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification")&&PushSubscription.prototype.hasOwnProperty("getKey")}/**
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
 */function BR(n,e){if(!navigator)throw Kt.create("only-available-in-window");return n.onMessageHandler=e,()=>{n.onMessageHandler=null}}/**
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
 */function q0(n=Lf()){return Vp().then(e=>{if(!e)throw Kt.create("unsupported-browser")},e=>{throw Kt.create("indexed-db-unsupported")}),$o(it(n),"messaging").getImmediate()}async function zR(n,e){return n=it(n),$0(n,e)}function $R(n,e){return n=it(n),BR(n,e)}UR();const Ri={apiKey:"<redacted>",authDomain:"califnco-aquaflow.firebaseapp.com",projectId:"califnco-aquaflow",storageBucket:"califnco-aquaflow.firebasestorage.app",messagingSenderId:"472761703215",appId:"1:472761703215:web:ba89065ab69e53692edfda"},rh=!!(Ri.apiKey&&Ri.projectId);let Ha=null;function en(){return rh?(Ha||(Ha=e_(Ri)),{app:Ha,auth:oA(Ha),db:tC(Ha)}):null}async function qR(){if(!rh||!await Vp())return null;const{app:n}=en();if(await Notification.requestPermission()!=="granted")return null;const t=new URLSearchParams({apiKey:Ri.apiKey,authDomain:Ri.authDomain||"",projectId:Ri.projectId,messagingSenderId:Ri.messagingSenderId||"",appId:Ri.appId||""}),s=await navigator.serviceWorker.register(`/firebase-messaging-sw.js?${t.toString()}`);return zR(q0(n),{vapidKey:"BKlt_U2U2-DPZ0HeGMe5SBb9MveVYraSc28hqahcDw_kf-S_qz8chLCGd_sEgwVavKamPrhohospPY0MP0PIGbM",serviceWorkerRegistration:s})}function HR(n){if(!rh)return()=>{};let e=()=>{};return Vp().then(t=>{if(!t)return;const{app:s}=en();e=$R(q0(s),o=>{var l,h;n({title:((l=o.notification)==null?void 0:l.title)||"AquaFlow",body:((h=o.notification)==null?void 0:h.body)||""})})}).catch(()=>{}),()=>e()}const Ge=rh,H0=n=>jv.find(e=>e.email.toLowerCase()===String(n).trim().toLowerCase());function bf(n,e,t){return{id:n,name:e.name||t,email:e.email||t,phone:e.phone||"",role:e.role||"Customer",referral:e.referral||"AQUA100",dealerStatus:e.dealerStatus,intendedRole:e.intendedRole}}async function Lp(n){const{db:e}=en(),t=Sr(e,"users",n.uid),s=await mC(t);if(s.exists())return bf(n.uid,s.data(),n.email);const o=H0(n.email),l={name:(o==null?void 0:o.name)||n.email.split("@")[0],email:n.email,phone:(o==null?void 0:o.phone)||"",role:"Customer",intendedRole:(o==null?void 0:o.role)||"Customer",referral:(o==null?void 0:o.referral)||"AQUA100",...(o==null?void 0:o.role)==="Dealer"?{dealerStatus:"Approved"}:{},createdAt:new Date().toISOString()};return await Pp(t,l),bf(n.uid,l,n.email)}async function WR(n,e){const{auth:t}=en(),s=n.trim().toLowerCase();let o;try{o=await C_(t,s,e)}catch(h){if(!H0(s))throw Dc(h);try{o=await P_(t,s,e)}catch(f){throw f.code==="auth/email-already-in-use"?new Error("Invalid email or password for this demo account"):Dc(f)}}const l=await Lp(o.user);if(l.role==="Dealer"&&l.dealerStatus==="Pending")throw await qf(t),new Error("Dealer account pending admin approval");return l}function Dc(n){const e={"auth/invalid-credential":"Invalid email or password","auth/user-not-found":"No account for this email — use a demo account below","auth/wrong-password":"Invalid email or password","auth/weak-password":"Password must be at least 6 characters","auth/email-already-in-use":"This email already has an account — login instead","auth/network-request-failed":"Network error — check your connection and retry"};return new Error(e[n==null?void 0:n.code]||(n==null?void 0:n.message)||"Login failed")}function GR(n){const{auth:e}=en();return QS(e,async t=>{if(!t)return n(null);try{n(await Lp(t))}catch{n(null)}})}async function KR(){const{auth:n}=en();await qf(n)}const QR=(n,e)=>String(e.createdAt||"").localeCompare(String(n.createdAt||"")),Xu=n=>n.docs.map(e=>({id:e.id,...e.data()})).sort(QR);function YR(n,e,t){const{db:s}=en(),o=n.role==="Admin",l=f=>o?Do(s,f):hC(Do(s,f),dC("userId","==",n.id)),h=[qa(l("orders"),f=>e({orders:Xu(f)}),t),qa(l("serviceBookings"),f=>e({serviceBookings:Xu(f)}),t),qa(l("notifications"),f=>e({notifications:Xu(f)}),t)];return o?h.push(qa(Do(s,"dealerApplications"),f=>e({dealerApplications:Xu(f)}),t),qa(Do(s,"users"),f=>e({users:f.docs.map(g=>bf(g.id,g.data(),g.data().email))}),t)):e({dealerApplications:[],users:[n]}),()=>h.forEach(f=>f())}async function JR(n){const{db:e}=en();await Pp(Sr(e,"orders",n.id),n)}async function XR(n){const{db:e}=en();await Pp(Sr(e,"serviceBookings",n.id),n)}async function ZR(n,e){const{db:t}=en();await pl(Sr(t,"serviceBookings",n),{status:e})}async function eN(n,e){const{db:t}=en();await pl(Sr(t,"orders",n.id),{status:e});const s=["Push (FCM)","Email (EmailJS simulated)","SMS (TextBee simulated)"];await Promise.all(s.map(o=>v0(Do(t,"notifications"),{userId:n.userId,channel:o,to:n.customerName,title:`Order ${n.id} ${e}`,body:`Your AquaFlow order status is now ${e}.`,createdAt:new Date().toISOString(),read:!1})))}async function tN(n,e){const{auth:t,db:s}=en(),o=n.email.trim().toLowerCase();let l;try{l=await P_(t,o,e)}catch(h){if(h.code!=="auth/email-already-in-use")throw Dc(h);try{l=await C_(t,o,e)}catch(f){throw Dc(f)}}try{await Lp(l.user);const h={uid:l.user.uid,shopName:n.shopName,owner:n.owner,email:o,phone:n.phone,city:n.city,status:"Pending",createdAt:new Date().toISOString()};return{id:(await v0(Do(s,"dealerApplications"),h)).id,...h}}finally{await qf(t).catch(()=>{})}}async function nN(n,e){const{db:t}=en();await pl(Sr(t,"dealerApplications",n.id),{status:e}),e==="Approved"&&n.uid&&await pl(Sr(t,"users",n.uid),{role:"Dealer",dealerStatus:"Approved",name:n.shopName,phone:n.phone})}async function rN(n){const{db:e}=en(),t=yC(e);return n.forEach(s=>t.set(Sr(e,"products",s.id),{...s})),await t.commit(),n.length}async function iN(n,e){const{db:t}=en();await pl(Sr(t,"users",n),{fcmToken:e})}const Fv={users:[],orders:[],serviceBookings:[],dealerApplications:[],notifications:[]},ut=n=>"₹"+Math.round(n).toLocaleString("en-IN"),Es=(n,e)=>(e==null?void 0:e.role)==="Dealer"?n.wholesalePrice:n.price,sN=n=>n>=50?.1:n>=20?.05:0;function oN(){const[n,e]=Ne.useState(()=>Ge?Fv:ef()),[t,s]=Ne.useState(()=>{if(Ge)return null;try{return JSON.parse(sessionStorage.getItem("aquaflow-user"))}catch{return null}}),[o,l]=Ne.useState(!Ge),[h,f]=Ne.useState(()=>{try{return JSON.parse(localStorage.getItem("aquaflow-local-notifs"))||[]}catch{return[]}}),[g,v]=Ne.useState(()=>{try{return JSON.parse(localStorage.getItem("aquaflow-read-notifs"))||[]}catch{return[]}}),[w,T]=Ne.useState("catalog"),[S,B]=Ne.useState(()=>localStorage.getItem("aquaflow-dark")==="1"),[L,$]=Ne.useState(""),[q,_e]=Ne.useState("All"),[fe,ge]=Ne.useState("popular"),[he,Te]=Ne.useState(null),[me,N]=Ne.useState(!1),[A,C]=Ne.useState(()=>{try{return JSON.parse(localStorage.getItem("aquaflow-cart"))||{}}catch{return{}}}),[D,x]=Ne.useState(""),[V,P]=Ne.useState(null),[tt,wt]=Ne.useState(!1),Et=Ne.useRef(null);Ne.useEffect(()=>Ge?void 0:cT(e),[]),Ne.useEffect(()=>{if(Ge)return GR(K=>{l(!0),s(K),K&&T(de=>de==="catalog"&&K.role==="Admin"?"admin":de)})},[]),Ne.useEffect(()=>{if(!(!Ge||!t))return YR(t,K=>e(de=>({...de,...K})),K=>re(`Firestore: ${K.message}`))},[t==null?void 0:t.id,t==null?void 0:t.role]),Ne.useEffect(()=>{if(Ge)return HR(({title:K,body:de})=>re(`${K} — ${de}`))},[]),Ne.useEffect(()=>{localStorage.setItem("aquaflow-local-notifs",JSON.stringify(h))},[h]),Ne.useEffect(()=>{localStorage.setItem("aquaflow-read-notifs",JSON.stringify(g))},[g]),Ne.useEffect(()=>{localStorage.setItem("aquaflow-cart",JSON.stringify(A))},[A]),Ne.useEffect(()=>{document.documentElement.dataset.theme=S?"dark":"light",localStorage.setItem("aquaflow-dark",S?"1":"0")},[S]);const Oe=K=>{e(K),uT(K)},ee=K=>f(de=>[...Uv(K),...de].slice(0,60)),re=K=>{x(K),clearTimeout(Et.current),Et.current=setTimeout(()=>x(""),3200)},te=Ne.useMemo(()=>Object.entries(A).map(([K,de])=>{const Me=$r.find(Mn=>Mn.id===K);if(!Me)return null;const Ke=Es(Me,t),xt=(t==null?void 0:t.role)==="Dealer"?sN(de):0;return{...Me,qty:de,unit:Ke,discount:xt,lineTotal:Ke*de*(1-xt)}}).filter(Boolean),[A,t]),O=te.reduce((K,de)=>K+de.qty,0),W=te.reduce((K,de)=>K+de.lineTotal,0),ue=(K,de=1)=>{C(Me=>({...Me,[K.id]:(Me[K.id]||0)+de})),re(`${K.name} added to cart`)},ke=(K,de)=>C(Me=>{const Ke={...Me};return de<=0?delete Ke[K]:Ke[K]=de,Ke}),Pe=K=>{s(K),Ge||sessionStorage.setItem("aquaflow-user",JSON.stringify(K)),T(K.role==="Admin"?"admin":"catalog"),re(`Welcome, ${K.name} (${K.role})`)},De=async()=>{Ge&&await KR().catch(()=>{}),s(null),e(Ge?Fv:n),sessionStorage.removeItem("aquaflow-user"),T("catalog")},Ue=async(K,de)=>{Ge?(await JR(K),ee(de)):Oe(Vd({...n,orders:[K,...n.orders]},de))},Le=async(K,de)=>{Ge?(await XR(K),ee(de)):Oe(Vd({...n,serviceBookings:[K,...n.serviceBookings]},de))},qe=async(K,de)=>{Ge?await ZR(K,de):Oe({...n,serviceBookings:n.serviceBookings.map(Me=>Me.id===K?{...Me,status:de}:Me)})},pt=async(K,de)=>{Ge?await eN(K,de):Oe(Vd({...n,orders:n.orders.map(Me=>Me.id===K.id?{...Me,status:de}:Me)},{to:K.customerName,title:`Order ${K.id} ${de}`,body:`Your AquaFlow order status is now ${de}.`})),re(`${K.id} → ${de}`)},Ln=async(K,de)=>{if(Ge){await nN(K,de),re(de==="Approved"?`Approved ${K.shopName} — they can now login as Dealer`:`${K.shopName} ${de.toLowerCase()}`);return}let Me=n.users;de==="Approved"&&!Me.some(Ke=>Ke.email===K.email)?(Me=[...Me,{id:il("u-dealer"),name:K.shopName,email:K.email,password:"dealer123",role:"Dealer",phone:K.phone,referral:"DEALER50",dealerStatus:"Approved"}],re(`Approved ${K.shopName} — login ${K.email} / dealer123`)):re(`${K.shopName} ${de.toLowerCase()}`),Oe({...n,users:Me,dealerApplications:n.dealerApplications.map(Ke=>Ke.id===K.id?{...Ke,status:de}:Ke)})};if(!o)return E.jsx("div",{className:"login-wrap",children:E.jsxs("section",{className:"card login-card",children:[E.jsx("h1",{children:"💧 AquaFlow"}),E.jsx("p",{className:"muted",children:"Connecting to Firebase…"})]})});if(!t)return E.jsx(aN,{db:n,updateDb:Oe,onLogin:Pe,dark:S,setDark:B,showToast:re,toast:D});const Xr=n.orders.filter(K=>t.role==="Admin"||K.userId===t.id),En=[...h,...n.notifications].filter((K,de,Me)=>Me.findIndex(Ke=>Ke.id===K.id)===de).map(K=>({...K,read:K.read||g.includes(K.id)})).sort((K,de)=>String(de.createdAt).localeCompare(String(K.createdAt))),rr=En.filter(K=>!K.read).length,Zr=Ge&&t.intendedRole&&t.intendedRole!=="Customer"&&t.role==="Customer";return E.jsxs("div",{className:"app",children:[E.jsxs("header",{className:"topbar",children:[E.jsxs("button",{className:"brand",onClick:()=>T("catalog"),children:[E.jsx("span",{className:"brand-drop",children:"💧"})," AquaFlow",E.jsxs("small",{children:[t.role," · ",t.name]})]}),E.jsxs("nav",{className:"topnav",children:[E.jsx("button",{className:w==="catalog"?"active":"",onClick:()=>T("catalog"),children:"Shop"}),E.jsx("button",{className:w==="orders"?"active":"",onClick:()=>T("orders"),children:"Orders"}),E.jsx("button",{className:w==="service"?"active":"",onClick:()=>T("service"),children:"Service"}),t.role==="Admin"&&E.jsx("button",{className:w==="admin"?"active":"",onClick:()=>T("admin"),children:"Admin Panel"}),E.jsxs("button",{className:w==="notifications"?"active":"",onClick:()=>T("notifications"),children:["Alerts",rr?` (${rr})`:""]}),E.jsx("button",{className:w==="profile"?"active":"",onClick:()=>T("profile"),children:"Profile"})]}),E.jsxs("div",{className:"top-actions",children:[E.jsx("button",{className:"icon-btn","aria-label":"Toggle dark mode",onClick:()=>B(!S),children:S?"☀️":"🌙"}),E.jsxs("button",{className:"cart-btn",onClick:()=>T("cart"),children:["🛒 Cart",O?` · ${O}`:""]}),E.jsx("button",{className:"ghost-btn",onClick:De,children:"Logout"})]})]}),E.jsxs("div",{className:"mode-banner",children:[Ge?"Live mode: Firebase Auth + Firestore sync (orders appear in Admin and Firestore with the same ID, no refresh).":"Demo mode: live sync, payments and notifications are simulated locally. Add Firebase/Razorpay keys in .env.local to go live (README).",tf?" Razorpay Test Mode key detected.":""]}),Zr&&E.jsxs("div",{className:"mode-banner",children:["⚠️ One-time setup: this ",t.intendedRole," demo account was created in Firebase with role Customer (security rules block self-promotion). In Firebase Console → Firestore → users → the doc with email ",t.email," → edit role to “",t.intendedRole,"”, then logout and login again. See README §4."]}),E.jsxs("main",{className:"main",children:[w==="catalog"&&E.jsx(lN,{user:t,search:L,setSearch:$,category:q,setCategory:_e,sort:fe,setSort:ge,onDetail:K=>{Te(K),N(!1)},onAdd:ue}),w==="cart"&&E.jsx(uN,{items:te,subtotal:W,user:t,setQty:ke,onCheckout:()=>T("checkout"),onShop:()=>T("catalog")}),w==="checkout"&&E.jsx(cN,{user:t,items:te,subtotal:W,paying:tt,onBack:()=>T("cart"),onPlaceOrder:async(K,de)=>{wt(!0);try{const Me=await dT({amountInr:de,name:t.name,email:t.email,phone:t.phone}),Ke={id:il("ORD"),userId:t.id,customerName:t.name,role:t.role,items:te.map(xt=>({id:xt.id,name:xt.name,qty:xt.qty,price:xt.unit})),total:de,status:"Placed",payment:Me.mode==="demo"?`Demo payment (simulated) · ${Me.paymentId}`:`Razorpay Test · ${Me.paymentId}`,address:K.address,lat:K.lat,lng:K.lng,createdAt:new Date().toISOString()};await Ue(Ke,{to:t.email,title:`Order ${Ke.id} confirmed`,body:`${ut(de)} · ${Ke.items.length} item(s) · Delivery to ${K.address}`}),C({}),P(Ke),T("success")}catch(Me){re(Me.message||"Payment failed")}finally{wt(!1)}}}),w==="success"&&V&&E.jsxs("section",{className:"card success-card",children:[E.jsx("div",{className:"success-icon",children:"✅"}),E.jsx("h2",{children:"Order placed successfully"}),E.jsxs("p",{children:[E.jsx("strong",{children:"Order ID:"})," ",V.id]}),E.jsxs("p",{children:[E.jsx("strong",{children:"Total:"})," ",ut(V.total)," · ",E.jsx("strong",{children:"Payment:"})," ",V.payment]}),E.jsxs("p",{children:["This order is already visible in the Admin Panel",Ge?" and in Firestore (orders collection, same ID)":""," and notifications centre — no refresh needed."]}),E.jsxs("div",{className:"row",children:[E.jsx("button",{className:"primary",onClick:()=>T("orders"),children:"View order history"}),t.role==="Admin"&&E.jsx("button",{onClick:()=>T("admin"),children:"Open Admin Panel"}),E.jsx("button",{onClick:()=>T("notifications"),children:"See notifications"})]})]}),w==="orders"&&E.jsx(hN,{orders:Xr,user:t}),w==="service"&&E.jsx(W0,{user:t,db:n,onBook:Le,onSetStatus:qe,showToast:re,admin:!1}),w==="admin"&&t.role==="Admin"&&E.jsx(dN,{db:n,showToast:re,onSetOrderStatus:pt,onDecideDealer:Ln,onSetServiceStatus:qe,onBook:Le}),w==="notifications"&&E.jsxs("section",{children:[E.jsx("h2",{children:"Notifications centre"}),E.jsxs("p",{className:"muted",children:["Push (FCM), email (EmailJS) and SMS (TextBee) events. ",Ge?"Admin order-status updates arrive here live from Firestore; your own order/service events are logged on this device. Email/SMS delivery is simulated until EmailJS/TextBee are connected.":"In demo mode they are logged here as simulated; connect the providers for real delivery."]}),En.map(K=>E.jsxs("article",{className:`card notif ${K.read?"":"unread"}`,children:[E.jsxs("div",{children:[E.jsx("span",{className:"chip",children:K.channel})," ",E.jsx("span",{className:"muted",children:new Date(K.createdAt).toLocaleString("en-IN")})]}),E.jsx("strong",{children:K.title}),E.jsx("p",{children:K.body}),E.jsxs("small",{className:"muted",children:["To: ",K.to]})]},K.id)),E.jsx("button",{onClick:()=>v(En.map(K=>K.id)),children:"Mark all read"})]}),w==="profile"&&E.jsxs("section",{className:"card",children:[E.jsx("h2",{children:"Profile"}),E.jsxs("p",{children:[E.jsx("strong",{children:t.name})," · ",t.role]}),E.jsxs("p",{children:[t.email," · ",t.phone]}),t.role==="Dealer"&&E.jsxs("p",{children:["Dealer status: ",E.jsx("strong",{children:t.dealerStatus||"Approved"})," · Wholesale pricing active · Bulk discount: 5% on 20+, 10% on 50+ units per item."]}),E.jsx("h3",{children:"Refer & earn"}),E.jsxs("p",{children:["Share your referral code — friends get ₹100 off their first order over ₹999 (code ",E.jsx("code",{children:"WELCOME100"})," at checkout)."]}),E.jsxs("div",{className:"row",children:[E.jsx("code",{className:"referral",children:t.referral}),E.jsx("button",{onClick:()=>{var K;(K=navigator.clipboard)==null||K.writeText(t.referral),re("Referral code copied")},children:"Copy code"})]}),Ge&&E.jsxs(E.Fragment,{children:[E.jsx("h3",{children:"Push notifications (FCM)"}),E.jsx("button",{onClick:async()=>{try{const K=await qR();if(!K)return re("Push permission not granted or not supported here");await iN(t.id,K),re("Push enabled — FCM token saved to your Firestore profile")}catch(K){re(`Push setup failed: ${K.message}`)}},children:"Enable push notifications"})]}),E.jsx("h3",{children:"Appearance"}),E.jsx("button",{onClick:()=>B(!S),children:S?"Switch to light mode":"Switch to dark mode"})]})]}),he&&E.jsx("div",{className:"lightbox",role:"dialog","aria-label":he.name,onClick:()=>Te(null),children:E.jsxs("div",{className:"lightbox-card",onClick:K=>K.stopPropagation(),children:[E.jsx("button",{className:"lightbox-close",onClick:()=>Te(null),children:"✕"}),E.jsx("div",{className:`lightbox-img ${me?"zoomed":""}`,onClick:()=>N(!me),title:"Click to zoom",children:E.jsx("img",{src:he.image,alt:he.name})}),E.jsx("p",{className:"muted center",children:me?"Click image to zoom out":"Click image to zoom in"}),E.jsx("h2",{children:he.name}),E.jsx("p",{children:he.blurb}),E.jsxs("p",{children:["⭐ ",he.rating," · ",he.warranty," · Stock: ",he.stock]}),E.jsxs("p",{className:"price-row",children:[E.jsx("strong",{children:ut(Es(he,t))}),t.role==="Dealer"?E.jsxs("span",{className:"muted",children:[" wholesale (retail ",ut(he.price),")"]}):E.jsxs("span",{className:"muted",children:[" ",E.jsx("s",{children:ut(he.mrp)})]})]}),E.jsxs("div",{className:"row",children:[E.jsx("button",{className:"primary",onClick:()=>ue(he,1),children:"Add to cart"}),t.role==="Dealer"&&E.jsxs(E.Fragment,{children:[E.jsx("button",{onClick:()=>ue(he,20),children:"Bulk +20 (5% off)"}),E.jsx("button",{onClick:()=>ue(he,50),children:"Bulk +50 (10% off)"})]})]})]})}),tt&&E.jsx("div",{className:"paying-overlay",children:"Processing payment…"}),D&&E.jsx("div",{className:"toast",children:D}),E.jsxs("nav",{className:"bottomnav",children:[E.jsxs("button",{onClick:()=>T("catalog"),children:["🏠",E.jsx("span",{children:"Shop"})]}),E.jsxs("button",{onClick:()=>T("cart"),children:["🛒",E.jsxs("span",{children:["Cart",O?` ${O}`:""]})]}),E.jsxs("button",{onClick:()=>T("orders"),children:["📦",E.jsx("span",{children:"Orders"})]}),E.jsxs("button",{onClick:()=>T("service"),children:["🔧",E.jsx("span",{children:"Service"})]}),t.role==="Admin"?E.jsxs("button",{onClick:()=>T("admin"),children:["🛠️",E.jsx("span",{children:"Admin"})]}):E.jsxs("button",{onClick:()=>T("profile"),children:["👤",E.jsx("span",{children:"Profile"})]})]})]})}function aN({db:n,updateDb:e,onLogin:t,dark:s,setDark:o,showToast:l,toast:h}){const[f,g]=Ne.useState("customer@demo.in"),[v,w]=Ne.useState("demo123"),[T,S]=Ne.useState("login"),[B,L]=Ne.useState(!1),[$,q]=Ne.useState({shopName:"",owner:"",email:"",phone:"",city:""}),[_e,fe]=Ne.useState("dealer123"),ge=async Te=>{if(Te.preventDefault(),Ge){L(!0);try{t(await WR(f,v))}catch(N){l(N.message||"Login failed")}finally{L(!1)}return}const me=n.users.find(N=>N.email.toLowerCase()===f.trim().toLowerCase()&&N.password===v);if(!me)return l("Invalid email or password — use a demo account below");if(me.role==="Dealer"&&me.dealerStatus!=="Approved")return l("Dealer account pending admin approval");t(me)},he=async Te=>{if(Te.preventDefault(),Ge){L(!0);try{await tN($,_e),l("Dealer application submitted to Firestore — admin can approve it in the Admin Panel"),S("login")}catch(N){l(N.message||"Application failed")}finally{L(!1)}return}const me={id:il("DLR-APP"),...$,status:"Pending",createdAt:new Date().toISOString()};e({...n,dealerApplications:[me,...n.dealerApplications]}),l("Dealer application submitted — admin can approve it in the Admin Panel"),S("login")};return E.jsxs("div",{className:"login-wrap",children:[E.jsx("button",{className:"icon-btn login-theme","aria-label":"Toggle dark mode",onClick:()=>o(!s),children:s?"☀️":"🌙"}),E.jsxs("section",{className:"card login-card",children:[E.jsx("h1",{children:"💧 AquaFlow"}),E.jsx("p",{className:"muted",children:"Water purifiers, dispensers, pumps, filters & spares — for customers and dealers."}),T==="login"?E.jsxs("form",{onSubmit:ge,className:"form",children:[E.jsxs("label",{children:["Email",E.jsx("input",{value:f,onChange:Te=>g(Te.target.value),required:!0})]}),E.jsxs("label",{children:["Password",E.jsx("input",{type:"password",value:v,onChange:Te=>w(Te.target.value),required:!0})]}),E.jsx("button",{className:"primary big",type:"submit",disabled:B,children:B?"Logging in…":"Login"}),Ge&&E.jsx("p",{className:"muted small",children:"Firebase Auth login. Demo accounts are created automatically on first use."})]}):E.jsxs("form",{onSubmit:he,className:"form",children:[E.jsx("h2",{children:"Apply as Dealer"}),["shopName","owner","email","phone","city"].map(Te=>E.jsxs("label",{children:[Te==="shopName"?"Shop name":Te[0].toUpperCase()+Te.slice(1),E.jsx("input",{value:$[Te],required:!0,onChange:me=>q({...$,[Te]:me.target.value})})]},Te)),Ge&&E.jsxs("label",{children:["Password for your dealer login",E.jsx("input",{type:"password",value:_e,required:!0,minLength:"6",onChange:Te=>fe(Te.target.value)})]}),E.jsx("button",{className:"primary big",type:"submit",disabled:B,children:B?"Submitting…":"Submit dealer application"}),E.jsx("button",{type:"button",onClick:()=>S("login"),children:"Back to login"})]}),E.jsxs("div",{className:"demo-box",children:[E.jsx("strong",{children:"Demo accounts (tap to fill)"}),[["Customer","customer@demo.in","demo123"],["Dealer","dealer@demo.in","dealer123"],["Admin","admin@demo.in","admin123"]].map(([Te,me,N])=>E.jsxs("button",{className:"demo-account",onClick:()=>{g(me),w(N),S("login")},children:[Te,": ",me," / ",N]},Te)),T==="login"&&E.jsx("button",{className:"link-btn",onClick:()=>S("dealer"),children:"New dealer? Apply for wholesale account →"})]})]}),h&&E.jsx("div",{className:"toast",children:h})]})}function lN({user:n,search:e,setSearch:t,category:s,setCategory:o,sort:l,setSort:h,onDetail:f,onAdd:g}){const v=Ne.useMemo(()=>{let w=$r.filter(T=>(s==="All"||T.category===s)&&(T.name+T.category+T.blurb).toLowerCase().includes(e.toLowerCase()));return l==="price-low"&&(w=[...w].sort((T,S)=>Es(T,n)-Es(S,n))),l==="price-high"&&(w=[...w].sort((T,S)=>Es(S,n)-Es(T,n))),l==="rating"&&(w=[...w].sort((T,S)=>S.rating-T.rating)),w},[e,s,l,n]);return E.jsxs("section",{children:[E.jsxs("div",{className:"hero",children:[E.jsx("h1",{children:n.role==="Dealer"?"Wholesale catalog":"Pure water for every home"}),E.jsxs("p",{children:[$r.length," products · ",n.role==="Dealer"?"Wholesale prices shown. Extra 5% off on 20+, 10% off on 50+ units per item.":"Free installation guidance · Service booking · Genuine spares"]})]}),E.jsxs("div",{className:"toolbar",children:[E.jsx("input",{className:"search",placeholder:"Search purifiers, filters, pumps…",value:e,onChange:w=>t(w.target.value)}),E.jsxs("select",{value:l,onChange:w=>h(w.target.value),"aria-label":"Sort products",children:[E.jsx("option",{value:"popular",children:"Popular"}),E.jsx("option",{value:"price-low",children:"Price: low to high"}),E.jsx("option",{value:"price-high",children:"Price: high to low"}),E.jsx("option",{value:"rating",children:"Top rated"})]})]}),E.jsx("div",{className:"chips",children:aT.map(w=>E.jsxs("button",{className:`chip-btn ${s===w?"active":""}`,onClick:()=>o(w),children:[w," (",w==="All"?$r.length:$r.filter(T=>T.category===w).length,")"]},w))}),E.jsx("div",{className:"grid",children:v.map((w,T)=>E.jsxs("article",{className:"card product",style:{animationDelay:`${Math.min(T,12)*40}ms`},children:[E.jsxs("button",{className:"product-img",onClick:()=>f(w),"aria-label":`View ${w.name}`,children:[E.jsx("img",{src:w.image,alt:w.name,loading:"lazy"}),w.badge&&E.jsx("span",{className:"badge",children:w.badge})]}),E.jsx("h3",{children:w.name}),E.jsx("p",{className:"muted small",children:w.blurb}),E.jsxs("p",{className:"small",children:["⭐ ",w.rating," · ",w.category]}),E.jsxs("p",{className:"price-row",children:[E.jsx("strong",{children:ut(Es(w,n))}),n.role==="Dealer"?E.jsxs("span",{className:"save",children:[" wholesale · retail ",ut(w.price)]}):E.jsxs("span",{className:"muted",children:[" ",E.jsx("s",{children:ut(w.mrp)})]})]}),E.jsxs("div",{className:"row",children:[E.jsx("button",{className:"primary",onClick:()=>g(w,1),children:"Add to cart"}),n.role==="Dealer"&&E.jsx("button",{onClick:()=>g(w,20),children:"Bulk +20"})]})]},w.id))}),v.length===0&&E.jsx("p",{className:"card center",children:"No products match your search."})]})}function uN({items:n,subtotal:e,user:t,setQty:s,onCheckout:o,onShop:l}){return n.length?E.jsxs("section",{children:[E.jsxs("h2",{children:["Cart ",t.role==="Dealer"?"(wholesale / bulk)":""]}),n.map(h=>E.jsxs("article",{className:"card cart-row",children:[E.jsx("img",{src:h.image,alt:h.name}),E.jsxs("div",{className:"grow",children:[E.jsx("strong",{children:h.name}),E.jsxs("p",{className:"muted small",children:[ut(h.unit)," each",h.discount?` · bulk discount ${h.discount*100}% applied`:""]}),E.jsxs("div",{className:"qty",children:[E.jsx("button",{onClick:()=>s(h.id,h.qty-1),children:"−"}),E.jsx("input",{type:"number",min:"0",value:h.qty,onChange:f=>s(h.id,parseInt(f.target.value||"0",10)),"aria-label":`Quantity for ${h.name}`}),E.jsx("button",{onClick:()=>s(h.id,h.qty+1),children:"+"}),t.role==="Dealer"&&E.jsx("button",{onClick:()=>s(h.id,h.qty+20),children:"+20"})]})]}),E.jsx("strong",{children:ut(h.lineTotal)})]},h.id)),E.jsxs("section",{className:"card summary",children:[E.jsxs("p",{children:["Subtotal ",E.jsx("strong",{children:ut(e)})]}),E.jsx("p",{className:"muted small",children:"Delivery free above ₹999 · GST included"}),E.jsx("button",{className:"primary big",onClick:o,children:"Proceed to checkout"})]})]}):E.jsxs("section",{className:"card center",children:[E.jsx("h2",{children:"Your cart is empty"}),E.jsx("button",{className:"primary",onClick:l,children:"Browse products"})]})}function cN({user:n,items:e,subtotal:t,paying:s,onBack:o,onPlaceOrder:l}){const[h,f]=Ne.useState({name:n.name,phone:n.phone,address:"Sri Meenakshi Mansion, Near Gandhipuram Bus Stand, Coimbatore",lat:"11.0168",lng:"76.9558",coupon:""}),g=t>=999||t===0?0:79,v=h.coupon.trim().toUpperCase()==="WELCOME100"&&t>999?100:0,w=Math.max(0,t+g-v),T=parseFloat(h.lat)||11.0168,S=parseFloat(h.lng)||76.9558,B=`https://www.openstreetmap.org/export/embed.html?bbox=${S-.02}%2C${T-.015}%2C${S+.02}%2C${T+.015}&layer=mapnik&marker=${T}%2C${S}`;return e.length?E.jsxs("section",{children:[E.jsx("h2",{children:"Checkout"}),E.jsxs("div",{className:"checkout-grid",children:[E.jsxs("form",{className:"card form",onSubmit:L=>{L.preventDefault(),l(h,w)},children:[E.jsxs("label",{children:["Name",E.jsx("input",{value:h.name,onChange:L=>f({...h,name:L.target.value}),required:!0})]}),E.jsxs("label",{children:["Phone",E.jsx("input",{value:h.phone,onChange:L=>f({...h,phone:L.target.value}),required:!0})]}),E.jsxs("label",{children:["Delivery address",E.jsx("textarea",{value:h.address,onChange:L=>f({...h,address:L.target.value}),required:!0,rows:"2"})]}),E.jsxs("div",{className:"row",children:[E.jsxs("label",{className:"grow",children:["Latitude",E.jsx("input",{value:h.lat,onChange:L=>f({...h,lat:L.target.value})})]}),E.jsxs("label",{className:"grow",children:["Longitude",E.jsx("input",{value:h.lng,onChange:L=>f({...h,lng:L.target.value})})]})]}),E.jsxs("div",{className:"row",children:[E.jsx("button",{type:"button",onClick:()=>f({...h,lat:"11.0168",lng:"76.9558",address:"Sri Meenakshi Mansion, Near Gandhipuram Bus Stand, Coimbatore"}),children:"📍 Gandhipuram, Coimbatore"}),E.jsx("button",{type:"button",onClick:()=>f({...h,lat:"13.0206",lng:"80.2206",address:"Saidapet, Chennai"}),children:"📍 Saidapet, Chennai"}),E.jsx("button",{type:"button",onClick:()=>{var L;return(L=navigator.geolocation)==null?void 0:L.getCurrentPosition($=>f(q=>({...q,lat:$.coords.latitude.toFixed(5),lng:$.coords.longitude.toFixed(5)})),()=>alert("Location permission denied — type coordinates or use a preset."))},children:"Use my location"})]}),E.jsx("iframe",{title:"Delivery location map (OpenStreetMap)",className:"map",src:B,loading:"lazy"}),E.jsxs("label",{children:["Coupon (try WELCOME100)",E.jsx("input",{value:h.coupon,onChange:L=>f({...h,coupon:L.target.value})})]}),E.jsx("button",{className:"primary big",type:"submit",disabled:s,children:s?"Processing…":`Pay ${ut(w)} with Razorpay${tf?" (Test Mode)":" (Demo)"}`}),E.jsx("p",{className:"muted small",children:tf?"Razorpay Test Mode: pay with test card 5267 3181 8797 5449 (Razorpay domestic test Mastercard; 4111 fails as international), any future expiry, any CVV.":"No Razorpay key configured — this is a simulated demo payment. Add VITE_RAZORPAY_KEY_ID=rzp_test_… for real test checkout."}),E.jsx("button",{type:"button",onClick:o,children:"Back to cart"})]}),E.jsxs("aside",{className:"card summary",children:[E.jsx("h3",{children:"Order summary"}),e.map(L=>E.jsxs("p",{className:"summary-line",children:[E.jsxs("span",{children:[L.name," × ",L.qty]}),E.jsx("strong",{children:ut(L.lineTotal)})]},L.id)),E.jsx("hr",{}),E.jsxs("p",{className:"summary-line",children:[E.jsx("span",{children:"Subtotal"}),E.jsx("span",{children:ut(t)})]}),E.jsxs("p",{className:"summary-line",children:[E.jsx("span",{children:"Delivery"}),E.jsx("span",{children:g?ut(g):"Free"})]}),v>0&&E.jsxs("p",{className:"summary-line",children:[E.jsx("span",{children:"Coupon WELCOME100"}),E.jsxs("span",{children:["−",ut(v)]})]}),E.jsxs("p",{className:"summary-line total",children:[E.jsx("span",{children:"Total"}),E.jsx("strong",{children:ut(w)})]})]})]})]}):E.jsxs("section",{className:"card center",children:[E.jsx("h2",{children:"Cart is empty"}),E.jsx("button",{onClick:o,children:"Back"})]})}function hN({orders:n,user:e}){return E.jsxs("section",{children:[E.jsx("h2",{children:e.role==="Admin"?"All orders":"My order history"}),n.length===0&&E.jsx("p",{className:"card center",children:"No orders yet."}),n.map(t=>E.jsxs("article",{className:"card",children:[E.jsxs("div",{className:"row space",children:[E.jsx("strong",{children:t.id}),E.jsx("span",{className:`status status-${t.status.toLowerCase()}`,children:t.status})]}),E.jsxs("p",{className:"muted small",children:[new Date(t.createdAt).toLocaleString("en-IN")," · ",t.customerName," (",t.role,")"]}),t.items.map(s=>E.jsxs("p",{className:"summary-line",children:[E.jsxs("span",{children:[s.name," × ",s.qty]}),E.jsx("span",{children:ut(s.price*s.qty)})]},s.id)),E.jsxs("p",{className:"summary-line total",children:[E.jsx("span",{children:"Total"}),E.jsx("strong",{children:ut(t.total)})]}),E.jsxs("p",{className:"muted small",children:["Payment: ",t.payment,E.jsx("br",{}),"Deliver to: ",t.address]}),E.jsx("div",{className:"timeline",children:["Placed","Packed","Shipped","Delivered"].map(s=>E.jsx("span",{className:["Placed","Packed","Shipped","Delivered"].indexOf(t.status)>=["Placed","Packed","Shipped","Delivered"].indexOf(s)?"done":"",children:s},s))})]},t.id))]})}function W0({user:n,db:e,onBook:t,onSetStatus:s,showToast:o,admin:l}){const[h,f]=Ne.useState({product:$r[0].name,issue:"Annual service",date:new Date().toISOString().slice(0,10),slot:"10 AM – 12 PM"}),g=l?e.serviceBookings:e.serviceBookings.filter(T=>T.userId===n.id),v=async T=>{T.preventDefault();const S={id:il("SRV"),userId:n.id,customerName:n.name,...h,status:"Scheduled",createdAt:new Date().toISOString()};try{await t(S,{to:n.email,title:`Service booked ${S.id}`,body:`${h.product} · ${h.issue} · ${h.date} ${h.slot}`}),o(`Service booked: ${S.id}`)}catch(B){o(B.message||"Booking failed")}},w=async(T,S)=>{try{await s(T,S)}catch(B){o(B.message||"Update failed")}};return E.jsxs("section",{children:[E.jsx("h2",{children:l?"Service desk":"Book a service"}),!l&&E.jsxs("form",{className:"card form",onSubmit:v,children:[E.jsxs("label",{children:["Product",E.jsx("select",{value:h.product,onChange:T=>f({...h,product:T.target.value}),children:$r.filter(T=>["Purifiers","Dispensers"].includes(T.category)).map(T=>E.jsx("option",{children:T.name},T.id))})]}),E.jsxs("label",{children:["Issue / service",E.jsx("select",{value:h.issue,onChange:T=>f({...h,issue:T.target.value}),children:["Annual service","Filter replacement","Installation","Low water flow","Leakage repair","Taste / smell issue"].map(T=>E.jsx("option",{children:T},T))})]}),E.jsxs("div",{className:"row",children:[E.jsxs("label",{className:"grow",children:["Date",E.jsx("input",{type:"date",value:h.date,onChange:T=>f({...h,date:T.target.value}),required:!0})]}),E.jsxs("label",{className:"grow",children:["Time slot",E.jsx("select",{value:h.slot,onChange:T=>f({...h,slot:T.target.value}),children:["10 AM – 12 PM","12 – 2 PM","2 – 4 PM","4 – 6 PM"].map(T=>E.jsx("option",{children:T},T))})]})]}),E.jsx("button",{className:"primary big",type:"submit",children:"Book service"})]}),E.jsx("h3",{children:l?"All service bookings":"My service bookings"}),g.length===0&&E.jsx("p",{className:"card center",children:"No service bookings yet."}),g.map(T=>E.jsxs("article",{className:"card",children:[E.jsxs("div",{className:"row space",children:[E.jsx("strong",{children:T.id}),E.jsx("span",{className:"status",children:T.status})]}),E.jsx("p",{children:T.product}),E.jsxs("p",{className:"muted small",children:[T.issue," · ",T.date," · ",T.slot," · ",T.customerName]}),l&&E.jsx("select",{value:T.status,onChange:S=>w(T.id,S.target.value),"aria-label":`Status for ${T.id}`,children:["Scheduled","Technician Assigned","Completed","Cancelled"].map(S=>E.jsx("option",{children:S},S))})]},T.id))]})}function dN({db:n,showToast:e,onSetOrderStatus:t,onDecideDealer:s,onSetServiceStatus:o,onBook:l}){const[h,f]=Ne.useState("orders"),[g,v]=Ne.useState(!1),w=n.orders.reduce((L,$)=>L+$.total,0),T=n.dealerApplications.filter(L=>L.status==="Pending").length,S=async(L,$)=>{try{await t(L,$)}catch(q){e(q.message||"Update failed")}},B=async(L,$)=>{try{await s(L,$)}catch(q){e(q.message||"Update failed")}};return E.jsxs("section",{children:[E.jsx("h2",{children:"Admin Panel"}),E.jsxs("div",{className:"stats",children:[E.jsxs("div",{className:"card stat",children:[E.jsx("strong",{children:n.orders.length}),E.jsx("span",{children:"Orders"})]}),E.jsxs("div",{className:"card stat",children:[E.jsx("strong",{children:ut(w)}),E.jsxs("span",{children:["Revenue",Ge?"":" (demo)"]})]}),E.jsxs("div",{className:"card stat",children:[E.jsx("strong",{children:T}),E.jsx("span",{children:"Pending dealers"})]}),E.jsxs("div",{className:"card stat",children:[E.jsx("strong",{children:n.serviceBookings.length}),E.jsx("span",{children:"Service bookings"})]}),E.jsxs("div",{className:"card stat",children:[E.jsx("strong",{children:$r.length}),E.jsx("span",{children:"Products"})]})]}),E.jsx("div",{className:"chips",children:[["orders","Orders"],["dealers",`Dealers${T?` (${T} pending)`:""}`],["service","Service desk"]].map(([L,$])=>E.jsx("button",{className:`chip-btn ${h===L?"active":""}`,onClick:()=>f(L),children:$},L))}),h==="orders"&&n.orders.map(L=>E.jsxs("article",{className:"card",children:[E.jsxs("div",{className:"row space",children:[E.jsx("strong",{children:L.id}),E.jsx("select",{value:L.status,onChange:$=>S(L,$.target.value),"aria-label":`Status for ${L.id}`,children:["Placed","Packed","Shipped","Delivered","Cancelled"].map($=>E.jsx("option",{children:$},$))})]}),E.jsxs("p",{className:"muted small",children:[new Date(L.createdAt).toLocaleString("en-IN")," · ",L.customerName," (",L.role,") · ",L.payment]}),L.items.map($=>E.jsxs("p",{className:"summary-line",children:[E.jsxs("span",{children:[$.name," × ",$.qty]}),E.jsx("span",{children:ut($.price*$.qty)})]},$.id)),E.jsxs("p",{className:"summary-line total",children:[E.jsx("span",{children:"Total"}),E.jsx("strong",{children:ut(L.total)})]}),E.jsxs("p",{className:"muted small",children:["Deliver to: ",L.address]})]},L.id)),h==="dealers"&&n.dealerApplications.map(L=>E.jsxs("article",{className:"card",children:[E.jsxs("div",{className:"row space",children:[E.jsx("strong",{children:L.shopName}),E.jsx("span",{className:"status",children:L.status})]}),E.jsxs("p",{className:"muted small",children:[L.owner," · ",L.email," · ",L.phone," · ",L.city]}),L.status==="Pending"&&E.jsxs("div",{className:"row",children:[E.jsx("button",{className:"primary",onClick:()=>B(L,"Approved"),children:"Approve dealer"}),E.jsx("button",{className:"danger",onClick:()=>B(L,"Rejected"),children:"Reject"})]})]},L.id)),h==="service"&&E.jsx(W0,{user:{id:"admin",name:"Admin",email:"admin@demo.in"},db:n,onBook:l,onSetStatus:o,showToast:e,admin:!0}),Ge&&E.jsx("p",{children:E.jsx("button",{disabled:g,onClick:async()=>{v(!0);try{const L=await rN($r);e(`Seeded ${L} products into Firestore products collection`)}catch(L){e(L.message||"Seeding failed")}finally{v(!1)}},children:g?"Seeding…":"Seed catalog to Firestore (products collection)"})}),E.jsx("p",{className:"muted small",children:Ge?"Live sync: orders/bookings created by customers or dealers appear here without refresh via Firestore onSnapshot, with the same document ID in the Firestore console.":"Live sync: orders/bookings created in customer or dealer view (even in another tab) appear here without refresh via the shared store; with Firebase configured this maps to Firestore onSnapshot."})]})}oT.createRoot(document.getElementById("root")).render(E.jsx(eT.StrictMode,{children:E.jsx(oN,{})}));"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
