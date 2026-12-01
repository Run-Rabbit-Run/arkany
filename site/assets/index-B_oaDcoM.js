(function(){const f=document.createElement("link").relList;if(f&&f.supports&&f.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))s(m);new MutationObserver(m=>{for(const b of m)if(b.type==="childList")for(const C of b.addedNodes)C.tagName==="LINK"&&C.rel==="modulepreload"&&s(C)}).observe(document,{childList:!0,subtree:!0});function d(m){const b={};return m.integrity&&(b.integrity=m.integrity),m.referrerPolicy&&(b.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?b.credentials="include":m.crossOrigin==="anonymous"?b.credentials="omit":b.credentials="same-origin",b}function s(m){if(m.ep)return;m.ep=!0;const b=d(m);fetch(m.href,b)}})();function Wm(u){return u&&u.__esModule&&Object.prototype.hasOwnProperty.call(u,"default")?u.default:u}var ir={exports:{}},ui={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qd;function Fm(){if(qd)return ui;qd=1;var u=Symbol.for("react.transitional.element"),f=Symbol.for("react.fragment");function d(s,m,b){var C=null;if(b!==void 0&&(C=""+b),m.key!==void 0&&(C=""+m.key),"key"in m){b={};for(var w in m)w!=="key"&&(b[w]=m[w])}else b=m;return m=b.ref,{$$typeof:u,type:s,key:C,ref:m!==void 0?m:null,props:b}}return ui.Fragment=f,ui.jsx=d,ui.jsxs=d,ui}var Hd;function Im(){return Hd||(Hd=1,ir.exports=Fm()),ir.exports}var r=Im(),cr={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bd;function Pm(){if(Bd)return le;Bd=1;var u=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),b=Symbol.for("react.consumer"),C=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),A=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),U=Symbol.for("react.lazy"),R=Symbol.for("react.activity"),Q=Symbol.iterator;function D(p){return p===null||typeof p!="object"?null:(p=Q&&p[Q]||p["@@iterator"],typeof p=="function"?p:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},W=Object.assign,ee={};function ue(p,_,q){this.props=p,this.context=_,this.refs=ee,this.updater=q||L}ue.prototype.isReactComponent={},ue.prototype.setState=function(p,_){if(typeof p!="object"&&typeof p!="function"&&p!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,p,_,"setState")},ue.prototype.forceUpdate=function(p){this.updater.enqueueForceUpdate(this,p,"forceUpdate")};function re(){}re.prototype=ue.prototype;function Y(p,_,q){this.props=p,this.context=_,this.refs=ee,this.updater=q||L}var I=Y.prototype=new re;I.constructor=Y,W(I,ue.prototype),I.isPureReactComponent=!0;var k=Array.isArray;function ae(){}var H={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function Ne(p,_,q){var X=q.ref;return{$$typeof:u,type:p,key:_,ref:X!==void 0?X:null,props:q}}function Xe(p,_){return Ne(p.type,_,p.props)}function Ce(p){return typeof p=="object"&&p!==null&&p.$$typeof===u}function qe(p){var _={"=":"=0",":":"=2"};return"$"+p.replace(/[=:]/g,function(q){return _[q]})}var De=/\/+/g;function Je(p,_){return typeof p=="object"&&p!==null&&p.key!=null?qe(""+p.key):_.toString(36)}function ne(p){switch(p.status){case"fulfilled":return p.value;case"rejected":throw p.reason;default:switch(typeof p.status=="string"?p.then(ae,ae):(p.status="pending",p.then(function(_){p.status==="pending"&&(p.status="fulfilled",p.value=_)},function(_){p.status==="pending"&&(p.status="rejected",p.reason=_)})),p.status){case"fulfilled":return p.value;case"rejected":throw p.reason}}throw p}function S(p,_,q,X,P){var ie=typeof p;(ie==="undefined"||ie==="boolean")&&(p=null);var ye=!1;if(p===null)ye=!0;else switch(ie){case"bigint":case"string":case"number":ye=!0;break;case"object":switch(p.$$typeof){case u:case f:ye=!0;break;case U:return ye=p._init,S(ye(p._payload),_,q,X,P)}}if(ye)return P=P(p),ye=X===""?"."+Je(p,0):X,k(P)?(q="",ye!=null&&(q=ye.replace(De,"$&/")+"/"),S(P,_,q,"",function(Ql){return Ql})):P!=null&&(Ce(P)&&(P=Xe(P,q+(P.key==null||p&&p.key===P.key?"":(""+P.key).replace(De,"$&/")+"/")+ye)),_.push(P)),1;ye=0;var $e=X===""?".":X+":";if(k(p))for(var Oe=0;Oe<p.length;Oe++)X=p[Oe],ie=$e+Je(X,Oe),ye+=S(X,_,q,ie,P);else if(Oe=D(p),typeof Oe=="function")for(p=Oe.call(p),Oe=0;!(X=p.next()).done;)X=X.value,ie=$e+Je(X,Oe++),ye+=S(X,_,q,ie,P);else if(ie==="object"){if(typeof p.then=="function")return S(ne(p),_,q,X,P);throw _=String(p),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(p).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.")}return ye}function E(p,_,q){if(p==null)return p;var X=[],P=0;return S(p,X,"","",function(ie){return _.call(q,ie,P++)}),X}function Z(p){if(p._status===-1){var _=p._result;_=_(),_.then(function(q){(p._status===0||p._status===-1)&&(p._status=1,p._result=q)},function(q){(p._status===0||p._status===-1)&&(p._status=2,p._result=q)}),p._status===-1&&(p._status=0,p._result=_)}if(p._status===1)return p._result.default;throw p._result}var de=typeof reportError=="function"?reportError:function(p){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var _=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof p=="object"&&p!==null&&typeof p.message=="string"?String(p.message):String(p),error:p});if(!window.dispatchEvent(_))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",p);return}console.error(p)},ge={map:E,forEach:function(p,_,q){E(p,function(){_.apply(this,arguments)},q)},count:function(p){var _=0;return E(p,function(){_++}),_},toArray:function(p){return E(p,function(_){return _})||[]},only:function(p){if(!Ce(p))throw Error("React.Children.only expected to receive a single React element child.");return p}};return le.Activity=R,le.Children=ge,le.Component=ue,le.Fragment=d,le.Profiler=m,le.PureComponent=Y,le.StrictMode=s,le.Suspense=A,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,le.__COMPILER_RUNTIME={__proto__:null,c:function(p){return H.H.useMemoCache(p)}},le.cache=function(p){return function(){return p.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(p,_,q){if(p==null)throw Error("The argument must be a React element, but you passed "+p+".");var X=W({},p.props),P=p.key;if(_!=null)for(ie in _.key!==void 0&&(P=""+_.key),_)!te.call(_,ie)||ie==="key"||ie==="__self"||ie==="__source"||ie==="ref"&&_.ref===void 0||(X[ie]=_[ie]);var ie=arguments.length-2;if(ie===1)X.children=q;else if(1<ie){for(var ye=Array(ie),$e=0;$e<ie;$e++)ye[$e]=arguments[$e+2];X.children=ye}return Ne(p.type,P,X)},le.createContext=function(p){return p={$$typeof:C,_currentValue:p,_currentValue2:p,_threadCount:0,Provider:null,Consumer:null},p.Provider=p,p.Consumer={$$typeof:b,_context:p},p},le.createElement=function(p,_,q){var X,P={},ie=null;if(_!=null)for(X in _.key!==void 0&&(ie=""+_.key),_)te.call(_,X)&&X!=="key"&&X!=="__self"&&X!=="__source"&&(P[X]=_[X]);var ye=arguments.length-2;if(ye===1)P.children=q;else if(1<ye){for(var $e=Array(ye),Oe=0;Oe<ye;Oe++)$e[Oe]=arguments[Oe+2];P.children=$e}if(p&&p.defaultProps)for(X in ye=p.defaultProps,ye)P[X]===void 0&&(P[X]=ye[X]);return Ne(p,ie,P)},le.createRef=function(){return{current:null}},le.forwardRef=function(p){return{$$typeof:w,render:p}},le.isValidElement=Ce,le.lazy=function(p){return{$$typeof:U,_payload:{_status:-1,_result:p},_init:Z}},le.memo=function(p,_){return{$$typeof:g,type:p,compare:_===void 0?null:_}},le.startTransition=function(p){var _=H.T,q={};H.T=q;try{var X=p(),P=H.S;P!==null&&P(q,X),typeof X=="object"&&X!==null&&typeof X.then=="function"&&X.then(ae,de)}catch(ie){de(ie)}finally{_!==null&&q.types!==null&&(_.types=q.types),H.T=_}},le.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},le.use=function(p){return H.H.use(p)},le.useActionState=function(p,_,q){return H.H.useActionState(p,_,q)},le.useCallback=function(p,_){return H.H.useCallback(p,_)},le.useContext=function(p){return H.H.useContext(p)},le.useDebugValue=function(){},le.useDeferredValue=function(p,_){return H.H.useDeferredValue(p,_)},le.useEffect=function(p,_){return H.H.useEffect(p,_)},le.useEffectEvent=function(p){return H.H.useEffectEvent(p)},le.useId=function(){return H.H.useId()},le.useImperativeHandle=function(p,_,q){return H.H.useImperativeHandle(p,_,q)},le.useInsertionEffect=function(p,_){return H.H.useInsertionEffect(p,_)},le.useLayoutEffect=function(p,_){return H.H.useLayoutEffect(p,_)},le.useMemo=function(p,_){return H.H.useMemo(p,_)},le.useOptimistic=function(p,_){return H.H.useOptimistic(p,_)},le.useReducer=function(p,_,q){return H.H.useReducer(p,_,q)},le.useRef=function(p){return H.H.useRef(p)},le.useState=function(p){return H.H.useState(p)},le.useSyncExternalStore=function(p,_,q){return H.H.useSyncExternalStore(p,_,q)},le.useTransition=function(){return H.H.useTransition()},le.version="19.2.0",le}var Yd;function Cr(){return Yd||(Yd=1,cr.exports=Pm()),cr.exports}var K=Cr();const Xl=Wm(K);var ur={exports:{}},si={},sr={exports:{}},rr={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xd;function ev(){return Xd||(Xd=1,(function(u){function f(S,E){var Z=S.length;S.push(E);e:for(;0<Z;){var de=Z-1>>>1,ge=S[de];if(0<m(ge,E))S[de]=E,S[Z]=ge,Z=de;else break e}}function d(S){return S.length===0?null:S[0]}function s(S){if(S.length===0)return null;var E=S[0],Z=S.pop();if(Z!==E){S[0]=Z;e:for(var de=0,ge=S.length,p=ge>>>1;de<p;){var _=2*(de+1)-1,q=S[_],X=_+1,P=S[X];if(0>m(q,Z))X<ge&&0>m(P,q)?(S[de]=P,S[X]=Z,de=X):(S[de]=q,S[_]=Z,de=_);else if(X<ge&&0>m(P,Z))S[de]=P,S[X]=Z,de=X;else break e}}return E}function m(S,E){var Z=S.sortIndex-E.sortIndex;return Z!==0?Z:S.id-E.id}if(u.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var b=performance;u.unstable_now=function(){return b.now()}}else{var C=Date,w=C.now();u.unstable_now=function(){return C.now()-w}}var A=[],g=[],U=1,R=null,Q=3,D=!1,L=!1,W=!1,ee=!1,ue=typeof setTimeout=="function"?setTimeout:null,re=typeof clearTimeout=="function"?clearTimeout:null,Y=typeof setImmediate<"u"?setImmediate:null;function I(S){for(var E=d(g);E!==null;){if(E.callback===null)s(g);else if(E.startTime<=S)s(g),E.sortIndex=E.expirationTime,f(A,E);else break;E=d(g)}}function k(S){if(W=!1,I(S),!L)if(d(A)!==null)L=!0,ae||(ae=!0,qe());else{var E=d(g);E!==null&&ne(k,E.startTime-S)}}var ae=!1,H=-1,te=5,Ne=-1;function Xe(){return ee?!0:!(u.unstable_now()-Ne<te)}function Ce(){if(ee=!1,ae){var S=u.unstable_now();Ne=S;var E=!0;try{e:{L=!1,W&&(W=!1,re(H),H=-1),D=!0;var Z=Q;try{t:{for(I(S),R=d(A);R!==null&&!(R.expirationTime>S&&Xe());){var de=R.callback;if(typeof de=="function"){R.callback=null,Q=R.priorityLevel;var ge=de(R.expirationTime<=S);if(S=u.unstable_now(),typeof ge=="function"){R.callback=ge,I(S),E=!0;break t}R===d(A)&&s(A),I(S)}else s(A);R=d(A)}if(R!==null)E=!0;else{var p=d(g);p!==null&&ne(k,p.startTime-S),E=!1}}break e}finally{R=null,Q=Z,D=!1}E=void 0}}finally{E?qe():ae=!1}}}var qe;if(typeof Y=="function")qe=function(){Y(Ce)};else if(typeof MessageChannel<"u"){var De=new MessageChannel,Je=De.port2;De.port1.onmessage=Ce,qe=function(){Je.postMessage(null)}}else qe=function(){ue(Ce,0)};function ne(S,E){H=ue(function(){S(u.unstable_now())},E)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(S){S.callback=null},u.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):te=0<S?Math.floor(1e3/S):5},u.unstable_getCurrentPriorityLevel=function(){return Q},u.unstable_next=function(S){switch(Q){case 1:case 2:case 3:var E=3;break;default:E=Q}var Z=Q;Q=E;try{return S()}finally{Q=Z}},u.unstable_requestPaint=function(){ee=!0},u.unstable_runWithPriority=function(S,E){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var Z=Q;Q=S;try{return E()}finally{Q=Z}},u.unstable_scheduleCallback=function(S,E,Z){var de=u.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?de+Z:de):Z=de,S){case 1:var ge=-1;break;case 2:ge=250;break;case 5:ge=1073741823;break;case 4:ge=1e4;break;default:ge=5e3}return ge=Z+ge,S={id:U++,callback:E,priorityLevel:S,startTime:Z,expirationTime:ge,sortIndex:-1},Z>de?(S.sortIndex=Z,f(g,S),d(A)===null&&S===d(g)&&(W?(re(H),H=-1):W=!0,ne(k,Z-de))):(S.sortIndex=ge,f(A,S),L||D||(L=!0,ae||(ae=!0,qe()))),S},u.unstable_shouldYield=Xe,u.unstable_wrapCallback=function(S){var E=Q;return function(){var Z=Q;Q=E;try{return S.apply(this,arguments)}finally{Q=Z}}}})(rr)),rr}var Gd;function tv(){return Gd||(Gd=1,sr.exports=ev()),sr.exports}var or={exports:{}},at={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ld;function lv(){if(Ld)return at;Ld=1;var u=Cr();function f(A){var g="https://react.dev/errors/"+A;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var U=2;U<arguments.length;U++)g+="&args[]="+encodeURIComponent(arguments[U])}return"Minified React error #"+A+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var s={d:{f:d,r:function(){throw Error(f(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},m=Symbol.for("react.portal");function b(A,g,U){var R=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:R==null?null:""+R,children:A,containerInfo:g,implementation:U}}var C=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function w(A,g){if(A==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return at.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,at.createPortal=function(A,g){var U=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(f(299));return b(A,g,null,U)},at.flushSync=function(A){var g=C.T,U=s.p;try{if(C.T=null,s.p=2,A)return A()}finally{C.T=g,s.p=U,s.d.f()}},at.preconnect=function(A,g){typeof A=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(A,g))},at.prefetchDNS=function(A){typeof A=="string"&&s.d.D(A)},at.preinit=function(A,g){if(typeof A=="string"&&g&&typeof g.as=="string"){var U=g.as,R=w(U,g.crossOrigin),Q=typeof g.integrity=="string"?g.integrity:void 0,D=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;U==="style"?s.d.S(A,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:R,integrity:Q,fetchPriority:D}):U==="script"&&s.d.X(A,{crossOrigin:R,integrity:Q,fetchPriority:D,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},at.preinitModule=function(A,g){if(typeof A=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var U=w(g.as,g.crossOrigin);s.d.M(A,{crossOrigin:U,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0})}}else g==null&&s.d.M(A)},at.preload=function(A,g){if(typeof A=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var U=g.as,R=w(U,g.crossOrigin);s.d.L(A,U,{crossOrigin:R,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},at.preloadModule=function(A,g){if(typeof A=="string")if(g){var U=w(g.as,g.crossOrigin);s.d.m(A,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:U,integrity:typeof g.integrity=="string"?g.integrity:void 0})}else s.d.m(A)},at.requestFormReset=function(A){s.d.r(A)},at.unstable_batchedUpdates=function(A,g){return A(g)},at.useFormState=function(A,g,U){return C.H.useFormState(A,g,U)},at.useFormStatus=function(){return C.H.useHostTransitionStatus()},at.version="19.2.0",at}var Qd;function av(){if(Qd)return or.exports;Qd=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(f){console.error(f)}}return u(),or.exports=lv(),or.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zd;function nv(){if(Zd)return si;Zd=1;var u=tv(),f=Cr(),d=av();function s(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)t+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function b(e){var t=e,l=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(l=t.return),e=t.return;while(e)}return t.tag===3?l:null}function C(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function w(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function A(e){if(b(e)!==e)throw Error(s(188))}function g(e){var t=e.alternate;if(!t){if(t=b(e),t===null)throw Error(s(188));return t!==e?null:e}for(var l=e,a=t;;){var n=l.return;if(n===null)break;var i=n.alternate;if(i===null){if(a=n.return,a!==null){l=a;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===l)return A(n),e;if(i===a)return A(n),t;i=i.sibling}throw Error(s(188))}if(l.return!==a.return)l=n,a=i;else{for(var c=!1,o=n.child;o;){if(o===l){c=!0,l=n,a=i;break}if(o===a){c=!0,a=n,l=i;break}o=o.sibling}if(!c){for(o=i.child;o;){if(o===l){c=!0,l=i,a=n;break}if(o===a){c=!0,a=i,l=n;break}o=o.sibling}if(!c)throw Error(s(189))}}if(l.alternate!==a)throw Error(s(190))}if(l.tag!==3)throw Error(s(188));return l.stateNode.current===l?e:t}function U(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=U(e),t!==null)return t;e=e.sibling}return null}var R=Object.assign,Q=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),L=Symbol.for("react.portal"),W=Symbol.for("react.fragment"),ee=Symbol.for("react.strict_mode"),ue=Symbol.for("react.profiler"),re=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),I=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),H=Symbol.for("react.memo"),te=Symbol.for("react.lazy"),Ne=Symbol.for("react.activity"),Xe=Symbol.for("react.memo_cache_sentinel"),Ce=Symbol.iterator;function qe(e){return e===null||typeof e!="object"?null:(e=Ce&&e[Ce]||e["@@iterator"],typeof e=="function"?e:null)}var De=Symbol.for("react.client.reference");function Je(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===De?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case W:return"Fragment";case ue:return"Profiler";case ee:return"StrictMode";case k:return"Suspense";case ae:return"SuspenseList";case Ne:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case L:return"Portal";case Y:return e.displayName||"Context";case re:return(e._context.displayName||"Context")+".Consumer";case I:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case H:return t=e.displayName||null,t!==null?t:Je(e.type)||"Memo";case te:t=e._payload,e=e._init;try{return Je(e(t))}catch{}}return null}var ne=Array.isArray,S=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},de=[],ge=-1;function p(e){return{current:e}}function _(e){0>ge||(e.current=de[ge],de[ge]=null,ge--)}function q(e,t){ge++,de[ge]=e.current,e.current=t}var X=p(null),P=p(null),ie=p(null),ye=p(null);function $e(e,t){switch(q(ie,t),q(P,e),q(X,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?id(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=id(t),e=cd(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}_(X),q(X,e)}function Oe(){_(X),_(P),_(ie)}function Ql(e){e.memoizedState!==null&&q(ye,e);var t=X.current,l=cd(t,e.type);t!==l&&(q(P,e),q(X,l))}function Zl(e){P.current===e&&(_(X),_(P)),ye.current===e&&(_(ye),ai._currentValue=Z)}var on,bi;function Kt(e){if(on===void 0)try{throw Error()}catch(l){var t=l.stack.trim().match(/\n( *(at )?)/);on=t&&t[1]||"",bi=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+on+e+bi}var ma=!1;function fn(e,t){if(!e||ma)return"";ma=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var N=function(){throw Error()};if(Object.defineProperty(N.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(N,[])}catch(T){var z=T}Reflect.construct(e,[],N)}else{try{N.call()}catch(T){z=T}e.call(N.prototype)}}else{try{throw Error()}catch(T){z=T}(N=e())&&typeof N.catch=="function"&&N.catch(function(){})}}catch(T){if(T&&z&&typeof T.stack=="string")return[T.stack,z.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),c=i[0],o=i[1];if(c&&o){var v=c.split(`
`),j=o.split(`
`);for(n=a=0;a<v.length&&!v[a].includes("DetermineComponentFrameRoot");)a++;for(;n<j.length&&!j[n].includes("DetermineComponentFrameRoot");)n++;if(a===v.length||n===j.length)for(a=v.length-1,n=j.length-1;1<=a&&0<=n&&v[a]!==j[n];)n--;for(;1<=a&&0<=n;a--,n--)if(v[a]!==j[n]){if(a!==1||n!==1)do if(a--,n--,0>n||v[a]!==j[n]){var O=`
`+v[a].replace(" at new "," at ");return e.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",e.displayName)),O}while(1<=a&&0<=n);break}}}finally{ma=!1,Error.prepareStackTrace=l}return(l=e?e.displayName||e.name:"")?Kt(l):""}function Vl(e,t){switch(e.tag){case 26:case 27:case 5:return Kt(e.type);case 16:return Kt("Lazy");case 13:return e.child!==t&&t!==null?Kt("Suspense Fallback"):Kt("Suspense");case 19:return Kt("SuspenseList");case 0:case 15:return fn(e.type,!1);case 11:return fn(e.type.render,!1);case 1:return fn(e.type,!0);case 31:return Kt("Activity");default:return""}}function dn(e){try{var t="",l=null;do t+=Vl(e,l),l=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var B=Object.prototype.hasOwnProperty,J=u.unstable_scheduleCallback,_e=u.unstable_cancelCallback,nt=u.unstable_shouldYield,vt=u.unstable_requestPaint,we=u.unstable_now,Xt=u.unstable_getCurrentPriorityLevel,mn=u.unstable_ImmediatePriority,vn=u.unstable_UserBlockingPriority,Si=u.unstable_NormalPriority,N1=u.unstable_LowPriority,Hr=u.unstable_IdlePriority,_1=u.log,D1=u.unstable_setDisableYieldValue,hn=null,ht=null;function dl(e){if(typeof _1=="function"&&D1(e),ht&&typeof ht.setStrictMode=="function")try{ht.setStrictMode(hn,e)}catch{}}var pt=Math.clz32?Math.clz32:q1,R1=Math.log,U1=Math.LN2;function q1(e){return e>>>=0,e===0?32:31-(R1(e)/U1|0)|0}var xi=256,ji=262144,zi=4194304;function kl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ti(e,t,l){var a=e.pendingLanes;if(a===0)return 0;var n=0,i=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~i,a!==0?n=kl(a):(c&=o,c!==0?n=kl(c):l||(l=o&~e,l!==0&&(n=kl(l))))):(o=a&~i,o!==0?n=kl(o):c!==0?n=kl(c):l||(l=a&~e,l!==0&&(n=kl(l)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,l=t&-t,i>=l||i===32&&(l&4194048)!==0)?t:n}function pn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function H1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Br(){var e=zi;return zi<<=1,(zi&62914560)===0&&(zi=4194304),e}function Kc(e){for(var t=[],l=0;31>l;l++)t.push(e);return t}function gn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function B1(e,t,l,a,n,i){var c=e.pendingLanes;e.pendingLanes=l,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=l,e.entangledLanes&=l,e.errorRecoveryDisabledLanes&=l,e.shellSuspendCounter=0;var o=e.entanglements,v=e.expirationTimes,j=e.hiddenUpdates;for(l=c&~l;0<l;){var O=31-pt(l),N=1<<O;o[O]=0,v[O]=-1;var z=j[O];if(z!==null)for(j[O]=null,O=0;O<z.length;O++){var T=z[O];T!==null&&(T.lane&=-536870913)}l&=~N}a!==0&&Yr(e,a,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(c&~t))}function Yr(e,t,l){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-pt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|l&261930}function Xr(e,t){var l=e.entangledLanes|=t;for(e=e.entanglements;l;){var a=31-pt(l),n=1<<a;n&t|e[a]&t&&(e[a]|=t),l&=~n}}function Gr(e,t){var l=t&-t;return l=(l&42)!==0?1:Jc(l),(l&(e.suspendedLanes|t))!==0?0:l}function Jc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function $c(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Lr(){var e=E.p;return e!==0?e:(e=window.event,e===void 0?32:wd(e.type))}function Qr(e,t){var l=E.p;try{return E.p=e,t()}finally{E.p=l}}var ml=Math.random().toString(36).slice(2),Ie="__reactFiber$"+ml,ut="__reactProps$"+ml,va="__reactContainer$"+ml,Wc="__reactEvents$"+ml,Y1="__reactListeners$"+ml,X1="__reactHandles$"+ml,Zr="__reactResources$"+ml,yn="__reactMarker$"+ml;function Fc(e){delete e[Ie],delete e[ut],delete e[Wc],delete e[Y1],delete e[X1]}function ha(e){var t=e[Ie];if(t)return t;for(var l=e.parentNode;l;){if(t=l[va]||l[Ie]){if(l=t.alternate,t.child!==null||l!==null&&l.child!==null)for(e=md(e);e!==null;){if(l=e[Ie])return l;e=md(e)}return t}e=l,l=e.parentNode}return null}function pa(e){if(e=e[Ie]||e[va]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function bn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function ga(e){var t=e[Zr];return t||(t=e[Zr]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function We(e){e[yn]=!0}var Vr=new Set,kr={};function Kl(e,t){ya(e,t),ya(e+"Capture",t)}function ya(e,t){for(kr[e]=t,e=0;e<t.length;e++)Vr.add(t[e])}var G1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Kr={},Jr={};function L1(e){return B.call(Jr,e)?!0:B.call(Kr,e)?!1:G1.test(e)?Jr[e]=!0:(Kr[e]=!0,!1)}function Ei(e,t,l){if(L1(t))if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+l)}}function Ai(e,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+l)}}function Jt(e,t,l,a){if(a===null)e.removeAttribute(l);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(l);return}e.setAttributeNS(t,l,""+a)}}function At(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $r(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Q1(e,t,l){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(c){l=""+c,i.call(this,c)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(c){l=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ic(e){if(!e._valueTracker){var t=$r(e)?"checked":"value";e._valueTracker=Q1(e,t,""+e[t])}}function Wr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var l=t.getValue(),a="";return e&&(a=$r(e)?e.checked?"true":"false":e.value),e=a,e!==l?(t.setValue(e),!0):!1}function Ci(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Z1=/[\n"\\]/g;function Ct(e){return e.replace(Z1,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Pc(e,t,l,a,n,i,c,o){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),t!=null?c==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+At(t)):e.value!==""+At(t)&&(e.value=""+At(t)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),t!=null?eu(e,c,At(t)):l!=null?eu(e,c,At(l)):a!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+At(o):e.removeAttribute("name")}function Fr(e,t,l,a,n,i,c,o){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||l!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Ic(e);return}l=l!=null?""+At(l):"",t=t!=null?""+At(t):l,o||t===e.value||(e.value=t),e.defaultValue=t}a=a??n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),Ic(e)}function eu(e,t,l){t==="number"&&Ci(e.ownerDocument)===e||e.defaultValue===""+l||(e.defaultValue=""+l)}function ba(e,t,l,a){if(e=e.options,t){t={};for(var n=0;n<l.length;n++)t["$"+l[n]]=!0;for(l=0;l<e.length;l++)n=t.hasOwnProperty("$"+e[l].value),e[l].selected!==n&&(e[l].selected=n),n&&a&&(e[l].defaultSelected=!0)}else{for(l=""+At(l),t=null,n=0;n<e.length;n++){if(e[n].value===l){e[n].selected=!0,a&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function Ir(e,t,l){if(t!=null&&(t=""+At(t),t!==e.value&&(e.value=t),l==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=l!=null?""+At(l):""}function Pr(e,t,l,a){if(t==null){if(a!=null){if(l!=null)throw Error(s(92));if(ne(a)){if(1<a.length)throw Error(s(93));a=a[0]}l=a}l==null&&(l=""),t=l}l=At(t),e.defaultValue=l,a=e.textContent,a===l&&a!==""&&a!==null&&(e.value=a),Ic(e)}function Sa(e,t){if(t){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=t;return}}e.textContent=t}var V1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function eo(e,t,l){var a=t.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,l):typeof l!="number"||l===0||V1.has(t)?t==="float"?e.cssFloat=l:e[t]=(""+l).trim():e[t]=l+"px"}function to(e,t,l){if(t!=null&&typeof t!="object")throw Error(s(62));if(e=e.style,l!=null){for(var a in l)!l.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var n in t)a=t[n],t.hasOwnProperty(n)&&l[n]!==a&&eo(e,n,a)}else for(var i in t)t.hasOwnProperty(i)&&eo(e,i,t[i])}function tu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var k1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),K1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Oi(e){return K1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function $t(){}var lu=null;function au(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var xa=null,ja=null;function lo(e){var t=pa(e);if(t&&(e=t.stateNode)){var l=e[ut]||null;e:switch(e=t.stateNode,t.type){case"input":if(Pc(e,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),t=l.name,l.type==="radio"&&t!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Ct(""+t)+'"][type="radio"]'),t=0;t<l.length;t++){var a=l[t];if(a!==e&&a.form===e.form){var n=a[ut]||null;if(!n)throw Error(s(90));Pc(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<l.length;t++)a=l[t],a.form===e.form&&Wr(a)}break e;case"textarea":Ir(e,l.value,l.defaultValue);break e;case"select":t=l.value,t!=null&&ba(e,!!l.multiple,t,!1)}}}var nu=!1;function ao(e,t,l){if(nu)return e(t,l);nu=!0;try{var a=e(t);return a}finally{if(nu=!1,(xa!==null||ja!==null)&&(hc(),xa&&(t=xa,e=ja,ja=xa=null,lo(t),e)))for(t=0;t<e.length;t++)lo(e[t])}}function Sn(e,t){var l=e.stateNode;if(l===null)return null;var a=l[ut]||null;if(a===null)return null;l=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(s(231,t,typeof l));return l}var Wt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),iu=!1;if(Wt)try{var xn={};Object.defineProperty(xn,"passive",{get:function(){iu=!0}}),window.addEventListener("test",xn,xn),window.removeEventListener("test",xn,xn)}catch{iu=!1}var vl=null,cu=null,wi=null;function no(){if(wi)return wi;var e,t=cu,l=t.length,a,n="value"in vl?vl.value:vl.textContent,i=n.length;for(e=0;e<l&&t[e]===n[e];e++);var c=l-e;for(a=1;a<=c&&t[l-a]===n[i-a];a++);return wi=n.slice(e,1<a?1-a:void 0)}function Mi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ni(){return!0}function io(){return!1}function st(e){function t(l,a,n,i,c){this._reactName=l,this._targetInst=n,this.type=a,this.nativeEvent=i,this.target=c,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(l=e[o],this[o]=l?l(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ni:io,this.isPropagationStopped=io,this}return R(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Ni)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Ni)},persist:function(){},isPersistent:Ni}),t}var Jl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_i=st(Jl),jn=R({},Jl,{view:0,detail:0}),J1=st(jn),uu,su,zn,Di=R({},jn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ou,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==zn&&(zn&&e.type==="mousemove"?(uu=e.screenX-zn.screenX,su=e.screenY-zn.screenY):su=uu=0,zn=e),uu)},movementY:function(e){return"movementY"in e?e.movementY:su}}),co=st(Di),$1=R({},Di,{dataTransfer:0}),W1=st($1),F1=R({},jn,{relatedTarget:0}),ru=st(F1),I1=R({},Jl,{animationName:0,elapsedTime:0,pseudoElement:0}),P1=st(I1),e2=R({},Jl,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),t2=st(e2),l2=R({},Jl,{data:0}),uo=st(l2),a2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},n2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},i2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function c2(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=i2[e])?!!t[e]:!1}function ou(){return c2}var u2=R({},jn,{key:function(e){if(e.key){var t=a2[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Mi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?n2[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ou,charCode:function(e){return e.type==="keypress"?Mi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Mi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),s2=st(u2),r2=R({},Di,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),so=st(r2),o2=R({},jn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ou}),f2=st(o2),d2=R({},Jl,{propertyName:0,elapsedTime:0,pseudoElement:0}),m2=st(d2),v2=R({},Di,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),h2=st(v2),p2=R({},Jl,{newState:0,oldState:0}),g2=st(p2),y2=[9,13,27,32],fu=Wt&&"CompositionEvent"in window,Tn=null;Wt&&"documentMode"in document&&(Tn=document.documentMode);var b2=Wt&&"TextEvent"in window&&!Tn,ro=Wt&&(!fu||Tn&&8<Tn&&11>=Tn),oo=" ",fo=!1;function mo(e,t){switch(e){case"keyup":return y2.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vo(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var za=!1;function S2(e,t){switch(e){case"compositionend":return vo(t);case"keypress":return t.which!==32?null:(fo=!0,oo);case"textInput":return e=t.data,e===oo&&fo?null:e;default:return null}}function x2(e,t){if(za)return e==="compositionend"||!fu&&mo(e,t)?(e=no(),wi=cu=vl=null,za=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ro&&t.locale!=="ko"?null:t.data;default:return null}}var j2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ho(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!j2[e.type]:t==="textarea"}function po(e,t,l,a){xa?ja?ja.push(a):ja=[a]:xa=a,t=jc(t,"onChange"),0<t.length&&(l=new _i("onChange","change",null,l,a),e.push({event:l,listeners:t}))}var En=null,An=null;function z2(e){P0(e,0)}function Ri(e){var t=bn(e);if(Wr(t))return e}function go(e,t){if(e==="change")return t}var yo=!1;if(Wt){var du;if(Wt){var mu="oninput"in document;if(!mu){var bo=document.createElement("div");bo.setAttribute("oninput","return;"),mu=typeof bo.oninput=="function"}du=mu}else du=!1;yo=du&&(!document.documentMode||9<document.documentMode)}function So(){En&&(En.detachEvent("onpropertychange",xo),An=En=null)}function xo(e){if(e.propertyName==="value"&&Ri(An)){var t=[];po(t,An,e,au(e)),ao(z2,t)}}function T2(e,t,l){e==="focusin"?(So(),En=t,An=l,En.attachEvent("onpropertychange",xo)):e==="focusout"&&So()}function E2(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ri(An)}function A2(e,t){if(e==="click")return Ri(t)}function C2(e,t){if(e==="input"||e==="change")return Ri(t)}function O2(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var gt=typeof Object.is=="function"?Object.is:O2;function Cn(e,t){if(gt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var l=Object.keys(e),a=Object.keys(t);if(l.length!==a.length)return!1;for(a=0;a<l.length;a++){var n=l[a];if(!B.call(t,n)||!gt(e[n],t[n]))return!1}return!0}function jo(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function zo(e,t){var l=jo(e);e=0;for(var a;l;){if(l.nodeType===3){if(a=e+l.textContent.length,e<=t&&a>=t)return{node:l,offset:t-e};e=a}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=jo(l)}}function To(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?To(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Eo(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ci(e.document);t instanceof e.HTMLIFrameElement;){try{var l=typeof t.contentWindow.location.href=="string"}catch{l=!1}if(l)e=t.contentWindow;else break;t=Ci(e.document)}return t}function vu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var w2=Wt&&"documentMode"in document&&11>=document.documentMode,Ta=null,hu=null,On=null,pu=!1;function Ao(e,t,l){var a=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;pu||Ta==null||Ta!==Ci(a)||(a=Ta,"selectionStart"in a&&vu(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),On&&Cn(On,a)||(On=a,a=jc(hu,"onSelect"),0<a.length&&(t=new _i("onSelect","select",null,t,l),e.push({event:t,listeners:a}),t.target=Ta)))}function $l(e,t){var l={};return l[e.toLowerCase()]=t.toLowerCase(),l["Webkit"+e]="webkit"+t,l["Moz"+e]="moz"+t,l}var Ea={animationend:$l("Animation","AnimationEnd"),animationiteration:$l("Animation","AnimationIteration"),animationstart:$l("Animation","AnimationStart"),transitionrun:$l("Transition","TransitionRun"),transitionstart:$l("Transition","TransitionStart"),transitioncancel:$l("Transition","TransitionCancel"),transitionend:$l("Transition","TransitionEnd")},gu={},Co={};Wt&&(Co=document.createElement("div").style,"AnimationEvent"in window||(delete Ea.animationend.animation,delete Ea.animationiteration.animation,delete Ea.animationstart.animation),"TransitionEvent"in window||delete Ea.transitionend.transition);function Wl(e){if(gu[e])return gu[e];if(!Ea[e])return e;var t=Ea[e],l;for(l in t)if(t.hasOwnProperty(l)&&l in Co)return gu[e]=t[l];return e}var Oo=Wl("animationend"),wo=Wl("animationiteration"),Mo=Wl("animationstart"),M2=Wl("transitionrun"),N2=Wl("transitionstart"),_2=Wl("transitioncancel"),No=Wl("transitionend"),_o=new Map,yu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");yu.push("scrollEnd");function qt(e,t){_o.set(e,t),Kl(t,[e])}var Ui=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ot=[],Aa=0,bu=0;function qi(){for(var e=Aa,t=bu=Aa=0;t<e;){var l=Ot[t];Ot[t++]=null;var a=Ot[t];Ot[t++]=null;var n=Ot[t];Ot[t++]=null;var i=Ot[t];if(Ot[t++]=null,a!==null&&n!==null){var c=a.pending;c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n}i!==0&&Do(l,n,i)}}function Hi(e,t,l,a){Ot[Aa++]=e,Ot[Aa++]=t,Ot[Aa++]=l,Ot[Aa++]=a,bu|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Su(e,t,l,a){return Hi(e,t,l,a),Bi(e)}function Fl(e,t){return Hi(e,null,null,t),Bi(e)}function Do(e,t,l){e.lanes|=l;var a=e.alternate;a!==null&&(a.lanes|=l);for(var n=!1,i=e.return;i!==null;)i.childLanes|=l,a=i.alternate,a!==null&&(a.childLanes|=l),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-pt(l),e=i.hiddenUpdates,a=e[n],a===null?e[n]=[t]:a.push(t),t.lane=l|536870912),i):null}function Bi(e){if(50<Wn)throw Wn=0,ws=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ca={};function D2(e,t,l,a){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yt(e,t,l,a){return new D2(e,t,l,a)}function xu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ft(e,t){var l=e.alternate;return l===null?(l=yt(e.tag,t,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=t,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&65011712,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l.refCleanup=e.refCleanup,l}function Ro(e,t){e.flags&=65011714;var l=e.alternate;return l===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,e.type=l.type,t=l.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Yi(e,t,l,a,n,i){var c=0;if(a=e,typeof e=="function")xu(e)&&(c=1);else if(typeof e=="string")c=Bm(e,l,X.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Ne:return e=yt(31,l,t,n),e.elementType=Ne,e.lanes=i,e;case W:return Il(l.children,n,i,t);case ee:c=8,n|=24;break;case ue:return e=yt(12,l,t,n|2),e.elementType=ue,e.lanes=i,e;case k:return e=yt(13,l,t,n),e.elementType=k,e.lanes=i,e;case ae:return e=yt(19,l,t,n),e.elementType=ae,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Y:c=10;break e;case re:c=9;break e;case I:c=11;break e;case H:c=14;break e;case te:c=16,a=null;break e}c=29,l=Error(s(130,e===null?"null":typeof e,"")),a=null}return t=yt(c,l,t,n),t.elementType=e,t.type=a,t.lanes=i,t}function Il(e,t,l,a){return e=yt(7,e,a,t),e.lanes=l,e}function ju(e,t,l){return e=yt(6,e,null,t),e.lanes=l,e}function Uo(e){var t=yt(18,null,null,0);return t.stateNode=e,t}function zu(e,t,l){return t=yt(4,e.children!==null?e.children:[],e.key,t),t.lanes=l,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var qo=new WeakMap;function wt(e,t){if(typeof e=="object"&&e!==null){var l=qo.get(e);return l!==void 0?l:(t={value:e,source:t,stack:dn(t)},qo.set(e,t),t)}return{value:e,source:t,stack:dn(t)}}var Oa=[],wa=0,Xi=null,wn=0,Mt=[],Nt=0,hl=null,Gt=1,Lt="";function It(e,t){Oa[wa++]=wn,Oa[wa++]=Xi,Xi=e,wn=t}function Ho(e,t,l){Mt[Nt++]=Gt,Mt[Nt++]=Lt,Mt[Nt++]=hl,hl=e;var a=Gt;e=Lt;var n=32-pt(a)-1;a&=~(1<<n),l+=1;var i=32-pt(t)+n;if(30<i){var c=n-n%5;i=(a&(1<<c)-1).toString(32),a>>=c,n-=c,Gt=1<<32-pt(t)+n|l<<n|a,Lt=i+e}else Gt=1<<i|l<<n|a,Lt=e}function Tu(e){e.return!==null&&(It(e,1),Ho(e,1,0))}function Eu(e){for(;e===Xi;)Xi=Oa[--wa],Oa[wa]=null,wn=Oa[--wa],Oa[wa]=null;for(;e===hl;)hl=Mt[--Nt],Mt[Nt]=null,Lt=Mt[--Nt],Mt[Nt]=null,Gt=Mt[--Nt],Mt[Nt]=null}function Bo(e,t){Mt[Nt++]=Gt,Mt[Nt++]=Lt,Mt[Nt++]=hl,Gt=t.id,Lt=t.overflow,hl=e}var Pe=null,Re=null,pe=!1,pl=null,_t=!1,Au=Error(s(519));function gl(e){var t=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Mn(wt(t,e)),Au}function Yo(e){var t=e.stateNode,l=e.type,a=e.memoizedProps;switch(t[Ie]=e,t[ut]=a,l){case"dialog":fe("cancel",t),fe("close",t);break;case"iframe":case"object":case"embed":fe("load",t);break;case"video":case"audio":for(l=0;l<In.length;l++)fe(In[l],t);break;case"source":fe("error",t);break;case"img":case"image":case"link":fe("error",t),fe("load",t);break;case"details":fe("toggle",t);break;case"input":fe("invalid",t),Fr(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":fe("invalid",t);break;case"textarea":fe("invalid",t),Pr(t,a.value,a.defaultValue,a.children)}l=a.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||t.textContent===""+l||a.suppressHydrationWarning===!0||ad(t.textContent,l)?(a.popover!=null&&(fe("beforetoggle",t),fe("toggle",t)),a.onScroll!=null&&fe("scroll",t),a.onScrollEnd!=null&&fe("scrollend",t),a.onClick!=null&&(t.onclick=$t),t=!0):t=!1,t||gl(e,!0)}function Xo(e){for(Pe=e.return;Pe;)switch(Pe.tag){case 5:case 31:case 13:_t=!1;return;case 27:case 3:_t=!0;return;default:Pe=Pe.return}}function Ma(e){if(e!==Pe)return!1;if(!pe)return Xo(e),pe=!0,!1;var t=e.tag,l;if((l=t!==3&&t!==27)&&((l=t===5)&&(l=e.type,l=!(l!=="form"&&l!=="button")||Zs(e.type,e.memoizedProps)),l=!l),l&&Re&&gl(e),Xo(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Re=dd(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Re=dd(e)}else t===27?(t=Re,Nl(e.type)?(e=$s,$s=null,Re=e):Re=t):Re=Pe?Rt(e.stateNode.nextSibling):null;return!0}function Pl(){Re=Pe=null,pe=!1}function Cu(){var e=pl;return e!==null&&(dt===null?dt=e:dt.push.apply(dt,e),pl=null),e}function Mn(e){pl===null?pl=[e]:pl.push(e)}var Ou=p(null),ea=null,Pt=null;function yl(e,t,l){q(Ou,t._currentValue),t._currentValue=l}function el(e){e._currentValue=Ou.current,_(Ou)}function wu(e,t,l){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===l)break;e=e.return}}function Mu(e,t,l,a){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var c=n.child;i=i.firstContext;e:for(;i!==null;){var o=i;i=n;for(var v=0;v<t.length;v++)if(o.context===t[v]){i.lanes|=l,o=i.alternate,o!==null&&(o.lanes|=l),wu(i.return,l,e),a||(c=null);break e}i=o.next}}else if(n.tag===18){if(c=n.return,c===null)throw Error(s(341));c.lanes|=l,i=c.alternate,i!==null&&(i.lanes|=l),wu(c,l,e),c=null}else c=n.child;if(c!==null)c.return=n;else for(c=n;c!==null;){if(c===e){c=null;break}if(n=c.sibling,n!==null){n.return=c.return,c=n;break}c=c.return}n=c}}function Na(e,t,l,a){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var c=n.alternate;if(c===null)throw Error(s(387));if(c=c.memoizedProps,c!==null){var o=n.type;gt(n.pendingProps.value,c.value)||(e!==null?e.push(o):e=[o])}}else if(n===ye.current){if(c=n.alternate,c===null)throw Error(s(387));c.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(ai):e=[ai])}n=n.return}e!==null&&Mu(t,e,l,a),t.flags|=262144}function Gi(e){for(e=e.firstContext;e!==null;){if(!gt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ta(e){ea=e,Pt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function et(e){return Go(ea,e)}function Li(e,t){return ea===null&&ta(e),Go(e,t)}function Go(e,t){var l=t._currentValue;if(t={context:t,memoizedValue:l,next:null},Pt===null){if(e===null)throw Error(s(308));Pt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Pt=Pt.next=t;return l}var R2=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(l,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(l){return l()})}},U2=u.unstable_scheduleCallback,q2=u.unstable_NormalPriority,Qe={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Nu(){return{controller:new R2,data:new Map,refCount:0}}function Nn(e){e.refCount--,e.refCount===0&&U2(q2,function(){e.controller.abort()})}var _n=null,_u=0,_a=0,Da=null;function H2(e,t){if(_n===null){var l=_n=[];_u=0,_a=Us(),Da={status:"pending",value:void 0,then:function(a){l.push(a)}}}return _u++,t.then(Lo,Lo),t}function Lo(){if(--_u===0&&_n!==null){Da!==null&&(Da.status="fulfilled");var e=_n;_n=null,_a=0,Da=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function B2(e,t){var l=[],a={status:"pending",value:null,reason:null,then:function(n){l.push(n)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var n=0;n<l.length;n++)(0,l[n])(t)},function(n){for(a.status="rejected",a.reason=n,n=0;n<l.length;n++)(0,l[n])(void 0)}),a}var Qo=S.S;S.S=function(e,t){C0=we(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&H2(e,t),Qo!==null&&Qo(e,t)};var la=p(null);function Du(){var e=la.current;return e!==null?e:Me.pooledCache}function Qi(e,t){t===null?q(la,la.current):q(la,t.pool)}function Zo(){var e=Du();return e===null?null:{parent:Qe._currentValue,pool:e}}var Ra=Error(s(460)),Ru=Error(s(474)),Zi=Error(s(542)),Vi={then:function(){}};function Vo(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ko(e,t,l){switch(l=e[l],l===void 0?e.push(t):l!==t&&(t.then($t,$t),t=l),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Jo(e),e;default:if(typeof t.status=="string")t.then($t,$t);else{if(e=Me,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=a}},function(a){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Jo(e),e}throw na=t,Ra}}function aa(e){try{var t=e._init;return t(e._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(na=l,Ra):l}}var na=null;function Ko(){if(na===null)throw Error(s(459));var e=na;return na=null,e}function Jo(e){if(e===Ra||e===Zi)throw Error(s(483))}var Ua=null,Dn=0;function ki(e){var t=Dn;return Dn+=1,Ua===null&&(Ua=[]),ko(Ua,e,t)}function Rn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ki(e,t){throw t.$$typeof===Q?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function $o(e){function t(y,h){if(e){var x=y.deletions;x===null?(y.deletions=[h],y.flags|=16):x.push(h)}}function l(y,h){if(!e)return null;for(;h!==null;)t(y,h),h=h.sibling;return null}function a(y){for(var h=new Map;y!==null;)y.key!==null?h.set(y.key,y):h.set(y.index,y),y=y.sibling;return h}function n(y,h){return y=Ft(y,h),y.index=0,y.sibling=null,y}function i(y,h,x){return y.index=x,e?(x=y.alternate,x!==null?(x=x.index,x<h?(y.flags|=67108866,h):x):(y.flags|=67108866,h)):(y.flags|=1048576,h)}function c(y){return e&&y.alternate===null&&(y.flags|=67108866),y}function o(y,h,x,M){return h===null||h.tag!==6?(h=ju(x,y.mode,M),h.return=y,h):(h=n(h,x),h.return=y,h)}function v(y,h,x,M){var $=x.type;return $===W?O(y,h,x.props.children,M,x.key):h!==null&&(h.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===te&&aa($)===h.type)?(h=n(h,x.props),Rn(h,x),h.return=y,h):(h=Yi(x.type,x.key,x.props,null,y.mode,M),Rn(h,x),h.return=y,h)}function j(y,h,x,M){return h===null||h.tag!==4||h.stateNode.containerInfo!==x.containerInfo||h.stateNode.implementation!==x.implementation?(h=zu(x,y.mode,M),h.return=y,h):(h=n(h,x.children||[]),h.return=y,h)}function O(y,h,x,M,$){return h===null||h.tag!==7?(h=Il(x,y.mode,M,$),h.return=y,h):(h=n(h,x),h.return=y,h)}function N(y,h,x){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return h=ju(""+h,y.mode,x),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case D:return x=Yi(h.type,h.key,h.props,null,y.mode,x),Rn(x,h),x.return=y,x;case L:return h=zu(h,y.mode,x),h.return=y,h;case te:return h=aa(h),N(y,h,x)}if(ne(h)||qe(h))return h=Il(h,y.mode,x,null),h.return=y,h;if(typeof h.then=="function")return N(y,ki(h),x);if(h.$$typeof===Y)return N(y,Li(y,h),x);Ki(y,h)}return null}function z(y,h,x,M){var $=h!==null?h.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return $!==null?null:o(y,h,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case D:return x.key===$?v(y,h,x,M):null;case L:return x.key===$?j(y,h,x,M):null;case te:return x=aa(x),z(y,h,x,M)}if(ne(x)||qe(x))return $!==null?null:O(y,h,x,M,null);if(typeof x.then=="function")return z(y,h,ki(x),M);if(x.$$typeof===Y)return z(y,h,Li(y,x),M);Ki(y,x)}return null}function T(y,h,x,M,$){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return y=y.get(x)||null,o(h,y,""+M,$);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case D:return y=y.get(M.key===null?x:M.key)||null,v(h,y,M,$);case L:return y=y.get(M.key===null?x:M.key)||null,j(h,y,M,$);case te:return M=aa(M),T(y,h,x,M,$)}if(ne(M)||qe(M))return y=y.get(x)||null,O(h,y,M,$,null);if(typeof M.then=="function")return T(y,h,x,ki(M),$);if(M.$$typeof===Y)return T(y,h,x,Li(h,M),$);Ki(h,M)}return null}function G(y,h,x,M){for(var $=null,be=null,V=h,se=h=0,ve=null;V!==null&&se<x.length;se++){V.index>se?(ve=V,V=null):ve=V.sibling;var Se=z(y,V,x[se],M);if(Se===null){V===null&&(V=ve);break}e&&V&&Se.alternate===null&&t(y,V),h=i(Se,h,se),be===null?$=Se:be.sibling=Se,be=Se,V=ve}if(se===x.length)return l(y,V),pe&&It(y,se),$;if(V===null){for(;se<x.length;se++)V=N(y,x[se],M),V!==null&&(h=i(V,h,se),be===null?$=V:be.sibling=V,be=V);return pe&&It(y,se),$}for(V=a(V);se<x.length;se++)ve=T(V,y,se,x[se],M),ve!==null&&(e&&ve.alternate!==null&&V.delete(ve.key===null?se:ve.key),h=i(ve,h,se),be===null?$=ve:be.sibling=ve,be=ve);return e&&V.forEach(function(ql){return t(y,ql)}),pe&&It(y,se),$}function F(y,h,x,M){if(x==null)throw Error(s(151));for(var $=null,be=null,V=h,se=h=0,ve=null,Se=x.next();V!==null&&!Se.done;se++,Se=x.next()){V.index>se?(ve=V,V=null):ve=V.sibling;var ql=z(y,V,Se.value,M);if(ql===null){V===null&&(V=ve);break}e&&V&&ql.alternate===null&&t(y,V),h=i(ql,h,se),be===null?$=ql:be.sibling=ql,be=ql,V=ve}if(Se.done)return l(y,V),pe&&It(y,se),$;if(V===null){for(;!Se.done;se++,Se=x.next())Se=N(y,Se.value,M),Se!==null&&(h=i(Se,h,se),be===null?$=Se:be.sibling=Se,be=Se);return pe&&It(y,se),$}for(V=a(V);!Se.done;se++,Se=x.next())Se=T(V,y,se,Se.value,M),Se!==null&&(e&&Se.alternate!==null&&V.delete(Se.key===null?se:Se.key),h=i(Se,h,se),be===null?$=Se:be.sibling=Se,be=Se);return e&&V.forEach(function($m){return t(y,$m)}),pe&&It(y,se),$}function Ae(y,h,x,M){if(typeof x=="object"&&x!==null&&x.type===W&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case D:e:{for(var $=x.key;h!==null;){if(h.key===$){if($=x.type,$===W){if(h.tag===7){l(y,h.sibling),M=n(h,x.props.children),M.return=y,y=M;break e}}else if(h.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===te&&aa($)===h.type){l(y,h.sibling),M=n(h,x.props),Rn(M,x),M.return=y,y=M;break e}l(y,h);break}else t(y,h);h=h.sibling}x.type===W?(M=Il(x.props.children,y.mode,M,x.key),M.return=y,y=M):(M=Yi(x.type,x.key,x.props,null,y.mode,M),Rn(M,x),M.return=y,y=M)}return c(y);case L:e:{for($=x.key;h!==null;){if(h.key===$)if(h.tag===4&&h.stateNode.containerInfo===x.containerInfo&&h.stateNode.implementation===x.implementation){l(y,h.sibling),M=n(h,x.children||[]),M.return=y,y=M;break e}else{l(y,h);break}else t(y,h);h=h.sibling}M=zu(x,y.mode,M),M.return=y,y=M}return c(y);case te:return x=aa(x),Ae(y,h,x,M)}if(ne(x))return G(y,h,x,M);if(qe(x)){if($=qe(x),typeof $!="function")throw Error(s(150));return x=$.call(x),F(y,h,x,M)}if(typeof x.then=="function")return Ae(y,h,ki(x),M);if(x.$$typeof===Y)return Ae(y,h,Li(y,x),M);Ki(y,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,h!==null&&h.tag===6?(l(y,h.sibling),M=n(h,x),M.return=y,y=M):(l(y,h),M=ju(x,y.mode,M),M.return=y,y=M),c(y)):l(y,h)}return function(y,h,x,M){try{Dn=0;var $=Ae(y,h,x,M);return Ua=null,$}catch(V){if(V===Ra||V===Zi)throw V;var be=yt(29,V,null,y.mode);return be.lanes=M,be.return=y,be}finally{}}}var ia=$o(!0),Wo=$o(!1),bl=!1;function Uu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Sl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xl(e,t,l){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(xe&2)!==0){var n=a.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),a.pending=t,t=Bi(e),Do(e,null,l),t}return Hi(e,a,t,l),Bi(e)}function Un(e,t,l){if(t=t.updateQueue,t!==null&&(t=t.shared,(l&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,l|=a,t.lanes=l,Xr(e,l)}}function Hu(e,t){var l=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,l===a)){var n=null,i=null;if(l=l.firstBaseUpdate,l!==null){do{var c={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};i===null?n=i=c:i=i.next=c,l=l.next}while(l!==null);i===null?n=i=t:i=i.next=t}else n=i=t;l={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=t:e.next=t,l.lastBaseUpdate=t}var Bu=!1;function qn(){if(Bu){var e=Da;if(e!==null)throw e}}function Hn(e,t,l,a){Bu=!1;var n=e.updateQueue;bl=!1;var i=n.firstBaseUpdate,c=n.lastBaseUpdate,o=n.shared.pending;if(o!==null){n.shared.pending=null;var v=o,j=v.next;v.next=null,c===null?i=j:c.next=j,c=v;var O=e.alternate;O!==null&&(O=O.updateQueue,o=O.lastBaseUpdate,o!==c&&(o===null?O.firstBaseUpdate=j:o.next=j,O.lastBaseUpdate=v))}if(i!==null){var N=n.baseState;c=0,O=j=v=null,o=i;do{var z=o.lane&-536870913,T=z!==o.lane;if(T?(me&z)===z:(a&z)===z){z!==0&&z===_a&&(Bu=!0),O!==null&&(O=O.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var G=e,F=o;z=t;var Ae=l;switch(F.tag){case 1:if(G=F.payload,typeof G=="function"){N=G.call(Ae,N,z);break e}N=G;break e;case 3:G.flags=G.flags&-65537|128;case 0:if(G=F.payload,z=typeof G=="function"?G.call(Ae,N,z):G,z==null)break e;N=R({},N,z);break e;case 2:bl=!0}}z=o.callback,z!==null&&(e.flags|=64,T&&(e.flags|=8192),T=n.callbacks,T===null?n.callbacks=[z]:T.push(z))}else T={lane:z,tag:o.tag,payload:o.payload,callback:o.callback,next:null},O===null?(j=O=T,v=N):O=O.next=T,c|=z;if(o=o.next,o===null){if(o=n.shared.pending,o===null)break;T=o,o=T.next,T.next=null,n.lastBaseUpdate=T,n.shared.pending=null}}while(!0);O===null&&(v=N),n.baseState=v,n.firstBaseUpdate=j,n.lastBaseUpdate=O,i===null&&(n.shared.lanes=0),Al|=c,e.lanes=c,e.memoizedState=N}}function Fo(e,t){if(typeof e!="function")throw Error(s(191,e));e.call(t)}function Io(e,t){var l=e.callbacks;if(l!==null)for(e.callbacks=null,e=0;e<l.length;e++)Fo(l[e],t)}var qa=p(null),Ji=p(0);function Po(e,t){e=rl,q(Ji,e),q(qa,t),rl=e|t.baseLanes}function Yu(){q(Ji,rl),q(qa,qa.current)}function Xu(){rl=Ji.current,_(qa),_(Ji)}var bt=p(null),Dt=null;function jl(e){var t=e.alternate;q(Ge,Ge.current&1),q(bt,e),Dt===null&&(t===null||qa.current!==null||t.memoizedState!==null)&&(Dt=e)}function Gu(e){q(Ge,Ge.current),q(bt,e),Dt===null&&(Dt=e)}function ef(e){e.tag===22?(q(Ge,Ge.current),q(bt,e),Dt===null&&(Dt=e)):zl()}function zl(){q(Ge,Ge.current),q(bt,bt.current)}function St(e){_(bt),Dt===e&&(Dt=null),_(Ge)}var Ge=p(0);function $i(e){for(var t=e;t!==null;){if(t.tag===13){var l=t.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Ks(l)||Js(l)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var tl=0,ce=null,Te=null,Ze=null,Wi=!1,Ha=!1,ca=!1,Fi=0,Bn=0,Ba=null,Y2=0;function Be(){throw Error(s(321))}function Lu(e,t){if(t===null)return!1;for(var l=0;l<t.length&&l<e.length;l++)if(!gt(e[l],t[l]))return!1;return!0}function Qu(e,t,l,a,n,i){return tl=i,ce=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,S.H=e===null||e.memoizedState===null?Bf:ns,ca=!1,i=l(a,n),ca=!1,Ha&&(i=lf(t,l,a,n)),tf(e),i}function tf(e){S.H=Gn;var t=Te!==null&&Te.next!==null;if(tl=0,Ze=Te=ce=null,Wi=!1,Bn=0,Ba=null,t)throw Error(s(300));e===null||Ve||(e=e.dependencies,e!==null&&Gi(e)&&(Ve=!0))}function lf(e,t,l,a){ce=e;var n=0;do{if(Ha&&(Ba=null),Bn=0,Ha=!1,25<=n)throw Error(s(301));if(n+=1,Ze=Te=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}S.H=Yf,i=t(l,a)}while(Ha);return i}function X2(){var e=S.H,t=e.useState()[0];return t=typeof t.then=="function"?Yn(t):t,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&(ce.flags|=1024),t}function Zu(){var e=Fi!==0;return Fi=0,e}function Vu(e,t,l){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l}function ku(e){if(Wi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Wi=!1}tl=0,Ze=Te=ce=null,Ha=!1,Bn=Fi=0,Ba=null}function it(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?ce.memoizedState=Ze=e:Ze=Ze.next=e,Ze}function Le(){if(Te===null){var e=ce.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Ze===null?ce.memoizedState:Ze.next;if(t!==null)Ze=t,Te=e;else{if(e===null)throw ce.alternate===null?Error(s(467)):Error(s(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Ze===null?ce.memoizedState=Ze=e:Ze=Ze.next=e}return Ze}function Ii(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yn(e){var t=Bn;return Bn+=1,Ba===null&&(Ba=[]),e=ko(Ba,e,t),t=ce,(Ze===null?t.memoizedState:Ze.next)===null&&(t=t.alternate,S.H=t===null||t.memoizedState===null?Bf:ns),e}function Pi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Yn(e);if(e.$$typeof===Y)return et(e)}throw Error(s(438,String(e)))}function Ku(e){var t=null,l=ce.updateQueue;if(l!==null&&(t=l.memoCache),t==null){var a=ce.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),l===null&&(l=Ii(),ce.updateQueue=l),l.memoCache=t,l=t.data[t.index],l===void 0)for(l=t.data[t.index]=Array(e),a=0;a<e;a++)l[a]=Xe;return t.index++,l}function ll(e,t){return typeof t=="function"?t(e):t}function ec(e){var t=Le();return Ju(t,Te,e)}function Ju(e,t,l){var a=e.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=l;var n=e.baseQueue,i=a.pending;if(i!==null){if(n!==null){var c=n.next;n.next=i.next,i.next=c}t.baseQueue=n=i,a.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var o=c=null,v=null,j=t,O=!1;do{var N=j.lane&-536870913;if(N!==j.lane?(me&N)===N:(tl&N)===N){var z=j.revertLane;if(z===0)v!==null&&(v=v.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),N===_a&&(O=!0);else if((tl&z)===z){j=j.next,z===_a&&(O=!0);continue}else N={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},v===null?(o=v=N,c=i):v=v.next=N,ce.lanes|=z,Al|=z;N=j.action,ca&&l(i,N),i=j.hasEagerState?j.eagerState:l(i,N)}else z={lane:N,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},v===null?(o=v=z,c=i):v=v.next=z,ce.lanes|=N,Al|=N;j=j.next}while(j!==null&&j!==t);if(v===null?c=i:v.next=o,!gt(i,e.memoizedState)&&(Ve=!0,O&&(l=Da,l!==null)))throw l;e.memoizedState=i,e.baseState=c,e.baseQueue=v,a.lastRenderedState=i}return n===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function $u(e){var t=Le(),l=t.queue;if(l===null)throw Error(s(311));l.lastRenderedReducer=e;var a=l.dispatch,n=l.pending,i=t.memoizedState;if(n!==null){l.pending=null;var c=n=n.next;do i=e(i,c.action),c=c.next;while(c!==n);gt(i,t.memoizedState)||(Ve=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),l.lastRenderedState=i}return[i,a]}function af(e,t,l){var a=ce,n=Le(),i=pe;if(i){if(l===void 0)throw Error(s(407));l=l()}else l=t();var c=!gt((Te||n).memoizedState,l);if(c&&(n.memoizedState=l,Ve=!0),n=n.queue,Iu(uf.bind(null,a,n,e),[e]),n.getSnapshot!==t||c||Ze!==null&&Ze.memoizedState.tag&1){if(a.flags|=2048,Ya(9,{destroy:void 0},cf.bind(null,a,n,l,t),null),Me===null)throw Error(s(349));i||(tl&127)!==0||nf(a,t,l)}return l}function nf(e,t,l){e.flags|=16384,e={getSnapshot:t,value:l},t=ce.updateQueue,t===null?(t=Ii(),ce.updateQueue=t,t.stores=[e]):(l=t.stores,l===null?t.stores=[e]:l.push(e))}function cf(e,t,l,a){t.value=l,t.getSnapshot=a,sf(t)&&rf(e)}function uf(e,t,l){return l(function(){sf(t)&&rf(e)})}function sf(e){var t=e.getSnapshot;e=e.value;try{var l=t();return!gt(e,l)}catch{return!0}}function rf(e){var t=Fl(e,2);t!==null&&mt(t,e,2)}function Wu(e){var t=it();if(typeof e=="function"){var l=e;if(e=l(),ca){dl(!0);try{l()}finally{dl(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ll,lastRenderedState:e},t}function of(e,t,l,a){return e.baseState=l,Ju(e,Te,typeof a=="function"?a:ll)}function G2(e,t,l,a,n){if(ac(e))throw Error(s(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){i.listeners.push(c)}};S.T!==null?l(!0):i.isTransition=!1,a(i),l=t.pending,l===null?(i.next=t.pending=i,ff(t,i)):(i.next=l.next,t.pending=l.next=i)}}function ff(e,t){var l=t.action,a=t.payload,n=e.state;if(t.isTransition){var i=S.T,c={};S.T=c;try{var o=l(n,a),v=S.S;v!==null&&v(c,o),df(e,t,o)}catch(j){Fu(e,t,j)}finally{i!==null&&c.types!==null&&(i.types=c.types),S.T=i}}else try{i=l(n,a),df(e,t,i)}catch(j){Fu(e,t,j)}}function df(e,t,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(a){mf(e,t,a)},function(a){return Fu(e,t,a)}):mf(e,t,l)}function mf(e,t,l){t.status="fulfilled",t.value=l,vf(t),e.state=l,t=e.pending,t!==null&&(l=t.next,l===t?e.pending=null:(l=l.next,t.next=l,ff(e,l)))}function Fu(e,t,l){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=l,vf(t),t=t.next;while(t!==a)}e.action=null}function vf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function hf(e,t){return t}function pf(e,t){if(pe){var l=Me.formState;if(l!==null){e:{var a=ce;if(pe){if(Re){t:{for(var n=Re,i=_t;n.nodeType!==8;){if(!i){n=null;break t}if(n=Rt(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){Re=Rt(n.nextSibling),a=n.data==="F!";break e}}gl(a)}a=!1}a&&(t=l[0])}}return l=it(),l.memoizedState=l.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hf,lastRenderedState:t},l.queue=a,l=Uf.bind(null,ce,a),a.dispatch=l,a=Wu(!1),i=as.bind(null,ce,!1,a.queue),a=it(),n={state:t,dispatch:null,action:e,pending:null},a.queue=n,l=G2.bind(null,ce,n,i,l),n.dispatch=l,a.memoizedState=e,[t,l,!1]}function gf(e){var t=Le();return yf(t,Te,e)}function yf(e,t,l){if(t=Ju(e,t,hf)[0],e=ec(ll)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Yn(t)}catch(c){throw c===Ra?Zi:c}else a=t;t=Le();var n=t.queue,i=n.dispatch;return l!==t.memoizedState&&(ce.flags|=2048,Ya(9,{destroy:void 0},L2.bind(null,n,l),null)),[a,i,e]}function L2(e,t){e.action=t}function bf(e){var t=Le(),l=Te;if(l!==null)return yf(t,l,e);Le(),t=t.memoizedState,l=Le();var a=l.queue.dispatch;return l.memoizedState=e,[t,a,!1]}function Ya(e,t,l,a){return e={tag:e,create:l,deps:a,inst:t,next:null},t=ce.updateQueue,t===null&&(t=Ii(),ce.updateQueue=t),l=t.lastEffect,l===null?t.lastEffect=e.next=e:(a=l.next,l.next=e,e.next=a,t.lastEffect=e),e}function Sf(){return Le().memoizedState}function tc(e,t,l,a){var n=it();ce.flags|=e,n.memoizedState=Ya(1|t,{destroy:void 0},l,a===void 0?null:a)}function lc(e,t,l,a){var n=Le();a=a===void 0?null:a;var i=n.memoizedState.inst;Te!==null&&a!==null&&Lu(a,Te.memoizedState.deps)?n.memoizedState=Ya(t,i,l,a):(ce.flags|=e,n.memoizedState=Ya(1|t,i,l,a))}function xf(e,t){tc(8390656,8,e,t)}function Iu(e,t){lc(2048,8,e,t)}function Q2(e){ce.flags|=4;var t=ce.updateQueue;if(t===null)t=Ii(),ce.updateQueue=t,t.events=[e];else{var l=t.events;l===null?t.events=[e]:l.push(e)}}function jf(e){var t=Le().memoizedState;return Q2({ref:t,nextImpl:e}),function(){if((xe&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function zf(e,t){return lc(4,2,e,t)}function Tf(e,t){return lc(4,4,e,t)}function Ef(e,t){if(typeof t=="function"){e=e();var l=t(e);return function(){typeof l=="function"?l():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Af(e,t,l){l=l!=null?l.concat([e]):null,lc(4,4,Ef.bind(null,t,e),l)}function Pu(){}function Cf(e,t){var l=Le();t=t===void 0?null:t;var a=l.memoizedState;return t!==null&&Lu(t,a[1])?a[0]:(l.memoizedState=[e,t],e)}function Of(e,t){var l=Le();t=t===void 0?null:t;var a=l.memoizedState;if(t!==null&&Lu(t,a[1]))return a[0];if(a=e(),ca){dl(!0);try{e()}finally{dl(!1)}}return l.memoizedState=[a,t],a}function es(e,t,l){return l===void 0||(tl&1073741824)!==0&&(me&261930)===0?e.memoizedState=t:(e.memoizedState=l,e=w0(),ce.lanes|=e,Al|=e,l)}function wf(e,t,l,a){return gt(l,t)?l:qa.current!==null?(e=es(e,l,a),gt(e,t)||(Ve=!0),e):(tl&42)===0||(tl&1073741824)!==0&&(me&261930)===0?(Ve=!0,e.memoizedState=l):(e=w0(),ce.lanes|=e,Al|=e,t)}function Mf(e,t,l,a,n){var i=E.p;E.p=i!==0&&8>i?i:8;var c=S.T,o={};S.T=o,as(e,!1,t,l);try{var v=n(),j=S.S;if(j!==null&&j(o,v),v!==null&&typeof v=="object"&&typeof v.then=="function"){var O=B2(v,a);Xn(e,t,O,zt(e))}else Xn(e,t,a,zt(e))}catch(N){Xn(e,t,{then:function(){},status:"rejected",reason:N},zt())}finally{E.p=i,c!==null&&o.types!==null&&(c.types=o.types),S.T=c}}function Z2(){}function ts(e,t,l,a){if(e.tag!==5)throw Error(s(476));var n=Nf(e).queue;Mf(e,n,t,Z,l===null?Z2:function(){return _f(e),l(a)})}function Nf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ll,lastRenderedState:Z},next:null};var l={};return t.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ll,lastRenderedState:l},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function _f(e){var t=Nf(e);t.next===null&&(t=e.alternate.memoizedState),Xn(e,t.next.queue,{},zt())}function ls(){return et(ai)}function Df(){return Le().memoizedState}function Rf(){return Le().memoizedState}function V2(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var l=zt();e=Sl(l);var a=xl(t,e,l);a!==null&&(mt(a,t,l),Un(a,t,l)),t={cache:Nu()},e.payload=t;return}t=t.return}}function k2(e,t,l){var a=zt();l={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},ac(e)?qf(t,l):(l=Su(e,t,l,a),l!==null&&(mt(l,e,a),Hf(l,t,a)))}function Uf(e,t,l){var a=zt();Xn(e,t,l,a)}function Xn(e,t,l,a){var n={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(ac(e))qf(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var c=t.lastRenderedState,o=i(c,l);if(n.hasEagerState=!0,n.eagerState=o,gt(o,c))return Hi(e,t,n,0),Me===null&&qi(),!1}catch{}finally{}if(l=Su(e,t,n,a),l!==null)return mt(l,e,a),Hf(l,t,a),!0}return!1}function as(e,t,l,a){if(a={lane:2,revertLane:Us(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ac(e)){if(t)throw Error(s(479))}else t=Su(e,l,a,2),t!==null&&mt(t,e,2)}function ac(e){var t=e.alternate;return e===ce||t!==null&&t===ce}function qf(e,t){Ha=Wi=!0;var l=e.pending;l===null?t.next=t:(t.next=l.next,l.next=t),e.pending=t}function Hf(e,t,l){if((l&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,l|=a,t.lanes=l,Xr(e,l)}}var Gn={readContext:et,use:Pi,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useLayoutEffect:Be,useInsertionEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useSyncExternalStore:Be,useId:Be,useHostTransitionStatus:Be,useFormState:Be,useActionState:Be,useOptimistic:Be,useMemoCache:Be,useCacheRefresh:Be};Gn.useEffectEvent=Be;var Bf={readContext:et,use:Pi,useCallback:function(e,t){return it().memoizedState=[e,t===void 0?null:t],e},useContext:et,useEffect:xf,useImperativeHandle:function(e,t,l){l=l!=null?l.concat([e]):null,tc(4194308,4,Ef.bind(null,t,e),l)},useLayoutEffect:function(e,t){return tc(4194308,4,e,t)},useInsertionEffect:function(e,t){tc(4,2,e,t)},useMemo:function(e,t){var l=it();t=t===void 0?null:t;var a=e();if(ca){dl(!0);try{e()}finally{dl(!1)}}return l.memoizedState=[a,t],a},useReducer:function(e,t,l){var a=it();if(l!==void 0){var n=l(t);if(ca){dl(!0);try{l(t)}finally{dl(!1)}}}else n=t;return a.memoizedState=a.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},a.queue=e,e=e.dispatch=k2.bind(null,ce,e),[a.memoizedState,e]},useRef:function(e){var t=it();return e={current:e},t.memoizedState=e},useState:function(e){e=Wu(e);var t=e.queue,l=Uf.bind(null,ce,t);return t.dispatch=l,[e.memoizedState,l]},useDebugValue:Pu,useDeferredValue:function(e,t){var l=it();return es(l,e,t)},useTransition:function(){var e=Wu(!1);return e=Mf.bind(null,ce,e.queue,!0,!1),it().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,l){var a=ce,n=it();if(pe){if(l===void 0)throw Error(s(407));l=l()}else{if(l=t(),Me===null)throw Error(s(349));(me&127)!==0||nf(a,t,l)}n.memoizedState=l;var i={value:l,getSnapshot:t};return n.queue=i,xf(uf.bind(null,a,i,e),[e]),a.flags|=2048,Ya(9,{destroy:void 0},cf.bind(null,a,i,l,t),null),l},useId:function(){var e=it(),t=Me.identifierPrefix;if(pe){var l=Lt,a=Gt;l=(a&~(1<<32-pt(a)-1)).toString(32)+l,t="_"+t+"R_"+l,l=Fi++,0<l&&(t+="H"+l.toString(32)),t+="_"}else l=Y2++,t="_"+t+"r_"+l.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ls,useFormState:pf,useActionState:pf,useOptimistic:function(e){var t=it();t.memoizedState=t.baseState=e;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=l,t=as.bind(null,ce,!0,l),l.dispatch=t,[e,t]},useMemoCache:Ku,useCacheRefresh:function(){return it().memoizedState=V2.bind(null,ce)},useEffectEvent:function(e){var t=it(),l={impl:e};return t.memoizedState=l,function(){if((xe&2)!==0)throw Error(s(440));return l.impl.apply(void 0,arguments)}}},ns={readContext:et,use:Pi,useCallback:Cf,useContext:et,useEffect:Iu,useImperativeHandle:Af,useInsertionEffect:zf,useLayoutEffect:Tf,useMemo:Of,useReducer:ec,useRef:Sf,useState:function(){return ec(ll)},useDebugValue:Pu,useDeferredValue:function(e,t){var l=Le();return wf(l,Te.memoizedState,e,t)},useTransition:function(){var e=ec(ll)[0],t=Le().memoizedState;return[typeof e=="boolean"?e:Yn(e),t]},useSyncExternalStore:af,useId:Df,useHostTransitionStatus:ls,useFormState:gf,useActionState:gf,useOptimistic:function(e,t){var l=Le();return of(l,Te,e,t)},useMemoCache:Ku,useCacheRefresh:Rf};ns.useEffectEvent=jf;var Yf={readContext:et,use:Pi,useCallback:Cf,useContext:et,useEffect:Iu,useImperativeHandle:Af,useInsertionEffect:zf,useLayoutEffect:Tf,useMemo:Of,useReducer:$u,useRef:Sf,useState:function(){return $u(ll)},useDebugValue:Pu,useDeferredValue:function(e,t){var l=Le();return Te===null?es(l,e,t):wf(l,Te.memoizedState,e,t)},useTransition:function(){var e=$u(ll)[0],t=Le().memoizedState;return[typeof e=="boolean"?e:Yn(e),t]},useSyncExternalStore:af,useId:Df,useHostTransitionStatus:ls,useFormState:bf,useActionState:bf,useOptimistic:function(e,t){var l=Le();return Te!==null?of(l,Te,e,t):(l.baseState=e,[e,l.queue.dispatch])},useMemoCache:Ku,useCacheRefresh:Rf};Yf.useEffectEvent=jf;function is(e,t,l,a){t=e.memoizedState,l=l(a,t),l=l==null?t:R({},t,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var cs={enqueueSetState:function(e,t,l){e=e._reactInternals;var a=zt(),n=Sl(a);n.payload=t,l!=null&&(n.callback=l),t=xl(e,n,a),t!==null&&(mt(t,e,a),Un(t,e,a))},enqueueReplaceState:function(e,t,l){e=e._reactInternals;var a=zt(),n=Sl(a);n.tag=1,n.payload=t,l!=null&&(n.callback=l),t=xl(e,n,a),t!==null&&(mt(t,e,a),Un(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var l=zt(),a=Sl(l);a.tag=2,t!=null&&(a.callback=t),t=xl(e,a,l),t!==null&&(mt(t,e,l),Un(t,e,l))}};function Xf(e,t,l,a,n,i,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,c):t.prototype&&t.prototype.isPureReactComponent?!Cn(l,a)||!Cn(n,i):!0}function Gf(e,t,l,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(l,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(l,a),t.state!==e&&cs.enqueueReplaceState(t,t.state,null)}function ua(e,t){var l=t;if("ref"in t){l={};for(var a in t)a!=="ref"&&(l[a]=t[a])}if(e=e.defaultProps){l===t&&(l=R({},l));for(var n in e)l[n]===void 0&&(l[n]=e[n])}return l}function Lf(e){Ui(e)}function Qf(e){console.error(e)}function Zf(e){Ui(e)}function nc(e,t){try{var l=e.onUncaughtError;l(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Vf(e,t,l){try{var a=e.onCaughtError;a(l.value,{componentStack:l.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function us(e,t,l){return l=Sl(l),l.tag=3,l.payload={element:null},l.callback=function(){nc(e,t)},l}function kf(e){return e=Sl(e),e.tag=3,e}function Kf(e,t,l,a){var n=l.type.getDerivedStateFromError;if(typeof n=="function"){var i=a.value;e.payload=function(){return n(i)},e.callback=function(){Vf(t,l,a)}}var c=l.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){Vf(t,l,a),typeof n!="function"&&(Cl===null?Cl=new Set([this]):Cl.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function K2(e,t,l,a,n){if(l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=l.alternate,t!==null&&Na(t,l,n,!0),l=bt.current,l!==null){switch(l.tag){case 31:case 13:return Dt===null?pc():l.alternate===null&&Ye===0&&(Ye=3),l.flags&=-257,l.flags|=65536,l.lanes=n,a===Vi?l.flags|=16384:(t=l.updateQueue,t===null?l.updateQueue=new Set([a]):t.add(a),_s(e,a,n)),!1;case 22:return l.flags|=65536,a===Vi?l.flags|=16384:(t=l.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},l.updateQueue=t):(l=t.retryQueue,l===null?t.retryQueue=new Set([a]):l.add(a)),_s(e,a,n)),!1}throw Error(s(435,l.tag))}return _s(e,a,n),pc(),!1}if(pe)return t=bt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,a!==Au&&(e=Error(s(422),{cause:a}),Mn(wt(e,l)))):(a!==Au&&(t=Error(s(423),{cause:a}),Mn(wt(t,l))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,a=wt(a,l),n=us(e.stateNode,a,n),Hu(e,n),Ye!==4&&(Ye=2)),!1;var i=Error(s(520),{cause:a});if(i=wt(i,l),$n===null?$n=[i]:$n.push(i),Ye!==4&&(Ye=2),t===null)return!0;a=wt(a,l),l=t;do{switch(l.tag){case 3:return l.flags|=65536,e=n&-n,l.lanes|=e,e=us(l.stateNode,a,e),Hu(l,e),!1;case 1:if(t=l.type,i=l.stateNode,(l.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Cl===null||!Cl.has(i))))return l.flags|=65536,n&=-n,l.lanes|=n,n=kf(n),Kf(n,e,l,a),Hu(l,n),!1}l=l.return}while(l!==null);return!1}var ss=Error(s(461)),Ve=!1;function tt(e,t,l,a){t.child=e===null?Wo(t,null,l,a):ia(t,e.child,l,a)}function Jf(e,t,l,a,n){l=l.render;var i=t.ref;if("ref"in a){var c={};for(var o in a)o!=="ref"&&(c[o]=a[o])}else c=a;return ta(t),a=Qu(e,t,l,c,i,n),o=Zu(),e!==null&&!Ve?(Vu(e,t,n),al(e,t,n)):(pe&&o&&Tu(t),t.flags|=1,tt(e,t,a,n),t.child)}function $f(e,t,l,a,n){if(e===null){var i=l.type;return typeof i=="function"&&!xu(i)&&i.defaultProps===void 0&&l.compare===null?(t.tag=15,t.type=i,Wf(e,t,i,a,n)):(e=Yi(l.type,null,a,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!ps(e,n)){var c=i.memoizedProps;if(l=l.compare,l=l!==null?l:Cn,l(c,a)&&e.ref===t.ref)return al(e,t,n)}return t.flags|=1,e=Ft(i,a),e.ref=t.ref,e.return=t,t.child=e}function Wf(e,t,l,a,n){if(e!==null){var i=e.memoizedProps;if(Cn(i,a)&&e.ref===t.ref)if(Ve=!1,t.pendingProps=a=i,ps(e,n))(e.flags&131072)!==0&&(Ve=!0);else return t.lanes=e.lanes,al(e,t,n)}return rs(e,t,l,a,n)}function Ff(e,t,l,a){var n=a.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|l:l,e!==null){for(a=t.child=e.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~i}else a=0,t.child=null;return If(e,t,i,l,a)}if((l&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qi(t,i!==null?i.cachePool:null),i!==null?Po(t,i):Yu(),ef(t);else return a=t.lanes=536870912,If(e,t,i!==null?i.baseLanes|l:l,l,a)}else i!==null?(Qi(t,i.cachePool),Po(t,i),zl(),t.memoizedState=null):(e!==null&&Qi(t,null),Yu(),zl());return tt(e,t,n,l),t.child}function Ln(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function If(e,t,l,a,n){var i=Du();return i=i===null?null:{parent:Qe._currentValue,pool:i},t.memoizedState={baseLanes:l,cachePool:i},e!==null&&Qi(t,null),Yu(),ef(t),e!==null&&Na(e,t,a,!0),t.childLanes=n,null}function ic(e,t){return t=uc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Pf(e,t,l){return ia(t,e.child,null,l),e=ic(t,t.pendingProps),e.flags|=2,St(t),t.memoizedState=null,e}function J2(e,t,l){var a=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(pe){if(a.mode==="hidden")return e=ic(t,a),t.lanes=536870912,Ln(null,e);if(Gu(t),(e=Re)?(e=fd(e,_t),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:hl!==null?{id:Gt,overflow:Lt}:null,retryLane:536870912,hydrationErrors:null},l=Uo(e),l.return=t,t.child=l,Pe=t,Re=null)):e=null,e===null)throw gl(t);return t.lanes=536870912,null}return ic(t,a)}var i=e.memoizedState;if(i!==null){var c=i.dehydrated;if(Gu(t),n)if(t.flags&256)t.flags&=-257,t=Pf(e,t,l);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558));else if(Ve||Na(e,t,l,!1),n=(l&e.childLanes)!==0,Ve||n){if(a=Me,a!==null&&(c=Gr(a,l),c!==0&&c!==i.retryLane))throw i.retryLane=c,Fl(e,c),mt(a,e,c),ss;pc(),t=Pf(e,t,l)}else e=i.treeContext,Re=Rt(c.nextSibling),Pe=t,pe=!0,pl=null,_t=!1,e!==null&&Bo(t,e),t=ic(t,a),t.flags|=4096;return t}return e=Ft(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function cc(e,t){var l=t.ref;if(l===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(s(284));(e===null||e.ref!==l)&&(t.flags|=4194816)}}function rs(e,t,l,a,n){return ta(t),l=Qu(e,t,l,a,void 0,n),a=Zu(),e!==null&&!Ve?(Vu(e,t,n),al(e,t,n)):(pe&&a&&Tu(t),t.flags|=1,tt(e,t,l,n),t.child)}function e0(e,t,l,a,n,i){return ta(t),t.updateQueue=null,l=lf(t,a,l,n),tf(e),a=Zu(),e!==null&&!Ve?(Vu(e,t,i),al(e,t,i)):(pe&&a&&Tu(t),t.flags|=1,tt(e,t,l,i),t.child)}function t0(e,t,l,a,n){if(ta(t),t.stateNode===null){var i=Ca,c=l.contextType;typeof c=="object"&&c!==null&&(i=et(c)),i=new l(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=cs,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},Uu(t),c=l.contextType,i.context=typeof c=="object"&&c!==null?et(c):Ca,i.state=t.memoizedState,c=l.getDerivedStateFromProps,typeof c=="function"&&(is(t,l,c,a),i.state=t.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(c=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),c!==i.state&&cs.enqueueReplaceState(i,i.state,null),Hn(t,a,i,n),qn(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var o=t.memoizedProps,v=ua(l,o);i.props=v;var j=i.context,O=l.contextType;c=Ca,typeof O=="object"&&O!==null&&(c=et(O));var N=l.getDerivedStateFromProps;O=typeof N=="function"||typeof i.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,O||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o||j!==c)&&Gf(t,i,a,c),bl=!1;var z=t.memoizedState;i.state=z,Hn(t,a,i,n),qn(),j=t.memoizedState,o||z!==j||bl?(typeof N=="function"&&(is(t,l,N,a),j=t.memoizedState),(v=bl||Xf(t,l,v,a,z,j,c))?(O||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=j),i.props=a,i.state=j,i.context=c,a=v):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,qu(e,t),c=t.memoizedProps,O=ua(l,c),i.props=O,N=t.pendingProps,z=i.context,j=l.contextType,v=Ca,typeof j=="object"&&j!==null&&(v=et(j)),o=l.getDerivedStateFromProps,(j=typeof o=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c!==N||z!==v)&&Gf(t,i,a,v),bl=!1,z=t.memoizedState,i.state=z,Hn(t,a,i,n),qn();var T=t.memoizedState;c!==N||z!==T||bl||e!==null&&e.dependencies!==null&&Gi(e.dependencies)?(typeof o=="function"&&(is(t,l,o,a),T=t.memoizedState),(O=bl||Xf(t,l,O,a,z,T,v)||e!==null&&e.dependencies!==null&&Gi(e.dependencies))?(j||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,T,v),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,T,v)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||c===e.memoizedProps&&z===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&z===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=T),i.props=a,i.state=T,i.context=v,a=O):(typeof i.componentDidUpdate!="function"||c===e.memoizedProps&&z===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&z===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,cc(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,l=a&&typeof l.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=ia(t,e.child,null,n),t.child=ia(t,null,l,n)):tt(e,t,l,n),t.memoizedState=i.state,e=t.child):e=al(e,t,n),e}function l0(e,t,l,a){return Pl(),t.flags|=256,tt(e,t,l,a),t.child}var os={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fs(e){return{baseLanes:e,cachePool:Zo()}}function ds(e,t,l){return e=e!==null?e.childLanes&~l:0,t&&(e|=jt),e}function a0(e,t,l){var a=t.pendingProps,n=!1,i=(t.flags&128)!==0,c;if((c=i)||(c=e!==null&&e.memoizedState===null?!1:(Ge.current&2)!==0),c&&(n=!0,t.flags&=-129),c=(t.flags&32)!==0,t.flags&=-33,e===null){if(pe){if(n?jl(t):zl(),(e=Re)?(e=fd(e,_t),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:hl!==null?{id:Gt,overflow:Lt}:null,retryLane:536870912,hydrationErrors:null},l=Uo(e),l.return=t,t.child=l,Pe=t,Re=null)):e=null,e===null)throw gl(t);return Js(e)?t.lanes=32:t.lanes=536870912,null}var o=a.children;return a=a.fallback,n?(zl(),n=t.mode,o=uc({mode:"hidden",children:o},n),a=Il(a,n,l,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=fs(l),a.childLanes=ds(e,c,l),t.memoizedState=os,Ln(null,a)):(jl(t),ms(t,o))}var v=e.memoizedState;if(v!==null&&(o=v.dehydrated,o!==null)){if(i)t.flags&256?(jl(t),t.flags&=-257,t=vs(e,t,l)):t.memoizedState!==null?(zl(),t.child=e.child,t.flags|=128,t=null):(zl(),o=a.fallback,n=t.mode,a=uc({mode:"visible",children:a.children},n),o=Il(o,n,l,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,ia(t,e.child,null,l),a=t.child,a.memoizedState=fs(l),a.childLanes=ds(e,c,l),t.memoizedState=os,t=Ln(null,a));else if(jl(t),Js(o)){if(c=o.nextSibling&&o.nextSibling.dataset,c)var j=c.dgst;c=j,a=Error(s(419)),a.stack="",a.digest=c,Mn({value:a,source:null,stack:null}),t=vs(e,t,l)}else if(Ve||Na(e,t,l,!1),c=(l&e.childLanes)!==0,Ve||c){if(c=Me,c!==null&&(a=Gr(c,l),a!==0&&a!==v.retryLane))throw v.retryLane=a,Fl(e,a),mt(c,e,a),ss;Ks(o)||pc(),t=vs(e,t,l)}else Ks(o)?(t.flags|=192,t.child=e.child,t=null):(e=v.treeContext,Re=Rt(o.nextSibling),Pe=t,pe=!0,pl=null,_t=!1,e!==null&&Bo(t,e),t=ms(t,a.children),t.flags|=4096);return t}return n?(zl(),o=a.fallback,n=t.mode,v=e.child,j=v.sibling,a=Ft(v,{mode:"hidden",children:a.children}),a.subtreeFlags=v.subtreeFlags&65011712,j!==null?o=Ft(j,o):(o=Il(o,n,l,null),o.flags|=2),o.return=t,a.return=t,a.sibling=o,t.child=a,Ln(null,a),a=t.child,o=e.child.memoizedState,o===null?o=fs(l):(n=o.cachePool,n!==null?(v=Qe._currentValue,n=n.parent!==v?{parent:v,pool:v}:n):n=Zo(),o={baseLanes:o.baseLanes|l,cachePool:n}),a.memoizedState=o,a.childLanes=ds(e,c,l),t.memoizedState=os,Ln(e.child,a)):(jl(t),l=e.child,e=l.sibling,l=Ft(l,{mode:"visible",children:a.children}),l.return=t,l.sibling=null,e!==null&&(c=t.deletions,c===null?(t.deletions=[e],t.flags|=16):c.push(e)),t.child=l,t.memoizedState=null,l)}function ms(e,t){return t=uc({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function uc(e,t){return e=yt(22,e,null,t),e.lanes=0,e}function vs(e,t,l){return ia(t,e.child,null,l),e=ms(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function n0(e,t,l){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),wu(e.return,t,l)}function hs(e,t,l,a,n,i){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:l,tailMode:n,treeForkCount:i}:(c.isBackwards=t,c.rendering=null,c.renderingStartTime=0,c.last=a,c.tail=l,c.tailMode=n,c.treeForkCount=i)}function i0(e,t,l){var a=t.pendingProps,n=a.revealOrder,i=a.tail;a=a.children;var c=Ge.current,o=(c&2)!==0;if(o?(c=c&1|2,t.flags|=128):c&=1,q(Ge,c),tt(e,t,a,l),a=pe?wn:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&n0(e,l,t);else if(e.tag===19)n0(e,l,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"forwards":for(l=t.child,n=null;l!==null;)e=l.alternate,e!==null&&$i(e)===null&&(n=l),l=l.sibling;l=n,l===null?(n=t.child,t.child=null):(n=l.sibling,l.sibling=null),hs(t,!1,n,l,i,a);break;case"backwards":case"unstable_legacy-backwards":for(l=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&$i(e)===null){t.child=n;break}e=n.sibling,n.sibling=l,l=n,n=e}hs(t,!0,l,null,i,a);break;case"together":hs(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function al(e,t,l){if(e!==null&&(t.dependencies=e.dependencies),Al|=t.lanes,(l&t.childLanes)===0)if(e!==null){if(Na(e,t,l,!1),(l&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,l=Ft(e,e.pendingProps),t.child=l,l.return=t;e.sibling!==null;)e=e.sibling,l=l.sibling=Ft(e,e.pendingProps),l.return=t;l.sibling=null}return t.child}function ps(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Gi(e)))}function $2(e,t,l){switch(t.tag){case 3:$e(t,t.stateNode.containerInfo),yl(t,Qe,e.memoizedState.cache),Pl();break;case 27:case 5:Ql(t);break;case 4:$e(t,t.stateNode.containerInfo);break;case 10:yl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Gu(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(jl(t),t.flags|=128,null):(l&t.child.childLanes)!==0?a0(e,t,l):(jl(t),e=al(e,t,l),e!==null?e.sibling:null);jl(t);break;case 19:var n=(e.flags&128)!==0;if(a=(l&t.childLanes)!==0,a||(Na(e,t,l,!1),a=(l&t.childLanes)!==0),n){if(a)return i0(e,t,l);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),q(Ge,Ge.current),a)break;return null;case 22:return t.lanes=0,Ff(e,t,l,t.pendingProps);case 24:yl(t,Qe,e.memoizedState.cache)}return al(e,t,l)}function c0(e,t,l){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ve=!0;else{if(!ps(e,l)&&(t.flags&128)===0)return Ve=!1,$2(e,t,l);Ve=(e.flags&131072)!==0}else Ve=!1,pe&&(t.flags&1048576)!==0&&Ho(t,wn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=aa(t.elementType),t.type=e,typeof e=="function")xu(e)?(a=ua(e,a),t.tag=1,t=t0(null,t,e,a,l)):(t.tag=0,t=rs(null,t,e,a,l));else{if(e!=null){var n=e.$$typeof;if(n===I){t.tag=11,t=Jf(null,t,e,a,l);break e}else if(n===H){t.tag=14,t=$f(null,t,e,a,l);break e}}throw t=Je(e)||e,Error(s(306,t,""))}}return t;case 0:return rs(e,t,t.type,t.pendingProps,l);case 1:return a=t.type,n=ua(a,t.pendingProps),t0(e,t,a,n,l);case 3:e:{if($e(t,t.stateNode.containerInfo),e===null)throw Error(s(387));a=t.pendingProps;var i=t.memoizedState;n=i.element,qu(e,t),Hn(t,a,null,l);var c=t.memoizedState;if(a=c.cache,yl(t,Qe,a),a!==i.cache&&Mu(t,[Qe],l,!0),qn(),a=c.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:c.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=l0(e,t,a,l);break e}else if(a!==n){n=wt(Error(s(424)),t),Mn(n),t=l0(e,t,a,l);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Re=Rt(e.firstChild),Pe=t,pe=!0,pl=null,_t=!0,l=Wo(t,null,a,l),t.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(Pl(),a===n){t=al(e,t,l);break e}tt(e,t,a,l)}t=t.child}return t;case 26:return cc(e,t),e===null?(l=gd(t.type,null,t.pendingProps,null))?t.memoizedState=l:pe||(l=t.type,e=t.pendingProps,a=zc(ie.current).createElement(l),a[Ie]=t,a[ut]=e,lt(a,l,e),We(a),t.stateNode=a):t.memoizedState=gd(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ql(t),e===null&&pe&&(a=t.stateNode=vd(t.type,t.pendingProps,ie.current),Pe=t,_t=!0,n=Re,Nl(t.type)?($s=n,Re=Rt(a.firstChild)):Re=n),tt(e,t,t.pendingProps.children,l),cc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&pe&&((n=a=Re)&&(a=Em(a,t.type,t.pendingProps,_t),a!==null?(t.stateNode=a,Pe=t,Re=Rt(a.firstChild),_t=!1,n=!0):n=!1),n||gl(t)),Ql(t),n=t.type,i=t.pendingProps,c=e!==null?e.memoizedProps:null,a=i.children,Zs(n,i)?a=null:c!==null&&Zs(n,c)&&(t.flags|=32),t.memoizedState!==null&&(n=Qu(e,t,X2,null,null,l),ai._currentValue=n),cc(e,t),tt(e,t,a,l),t.child;case 6:return e===null&&pe&&((e=l=Re)&&(l=Am(l,t.pendingProps,_t),l!==null?(t.stateNode=l,Pe=t,Re=null,e=!0):e=!1),e||gl(t)),null;case 13:return a0(e,t,l);case 4:return $e(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ia(t,null,a,l):tt(e,t,a,l),t.child;case 11:return Jf(e,t,t.type,t.pendingProps,l);case 7:return tt(e,t,t.pendingProps,l),t.child;case 8:return tt(e,t,t.pendingProps.children,l),t.child;case 12:return tt(e,t,t.pendingProps.children,l),t.child;case 10:return a=t.pendingProps,yl(t,t.type,a.value),tt(e,t,a.children,l),t.child;case 9:return n=t.type._context,a=t.pendingProps.children,ta(t),n=et(n),a=a(n),t.flags|=1,tt(e,t,a,l),t.child;case 14:return $f(e,t,t.type,t.pendingProps,l);case 15:return Wf(e,t,t.type,t.pendingProps,l);case 19:return i0(e,t,l);case 31:return J2(e,t,l);case 22:return Ff(e,t,l,t.pendingProps);case 24:return ta(t),a=et(Qe),e===null?(n=Du(),n===null&&(n=Me,i=Nu(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=l),n=i),t.memoizedState={parent:a,cache:n},Uu(t),yl(t,Qe,n)):((e.lanes&l)!==0&&(qu(e,t),Hn(t,null,null,l),qn()),n=e.memoizedState,i=t.memoizedState,n.parent!==a?(n={parent:a,cache:a},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),yl(t,Qe,a)):(a=i.cache,yl(t,Qe,a),a!==n.cache&&Mu(t,[Qe],l,!0))),tt(e,t,t.pendingProps.children,l),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function nl(e){e.flags|=4}function gs(e,t,l,a,n){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(D0())e.flags|=8192;else throw na=Vi,Ru}else e.flags&=-16777217}function u0(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!jd(t))if(D0())e.flags|=8192;else throw na=Vi,Ru}function sc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Br():536870912,e.lanes|=t,Qa|=t)}function Qn(e,t){if(!pe)switch(e.tailMode){case"hidden":t=e.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e.tail=null:l.sibling=null;break;case"collapsed":l=e.tail;for(var a=null;l!==null;)l.alternate!==null&&(a=l),l=l.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,l=0,a=0;if(t)for(var n=e.child;n!==null;)l|=n.lanes|n.childLanes,a|=n.subtreeFlags&65011712,a|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)l|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=a,e.childLanes=l,t}function W2(e,t,l){var a=t.pendingProps;switch(Eu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Ue(t),null;case 3:return l=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),el(Qe),Oe(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(Ma(t)?nl(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Cu())),Ue(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(nl(t),i!==null?(Ue(t),u0(t,i)):(Ue(t),gs(t,n,null,a,l))):i?i!==e.memoizedState?(nl(t),Ue(t),u0(t,i)):(Ue(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&nl(t),Ue(t),gs(t,n,e,a,l)),null;case 27:if(Zl(t),l=ie.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&nl(t);else{if(!a){if(t.stateNode===null)throw Error(s(166));return Ue(t),null}e=X.current,Ma(t)?Yo(t):(e=vd(n,a,l),t.stateNode=e,nl(t))}return Ue(t),null;case 5:if(Zl(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&nl(t);else{if(!a){if(t.stateNode===null)throw Error(s(166));return Ue(t),null}if(i=X.current,Ma(t))Yo(t);else{var c=zc(ie.current);switch(i){case 1:i=c.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=c.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=c.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?c.createElement("select",{is:a.is}):c.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?c.createElement(n,{is:a.is}):c.createElement(n)}}i[Ie]=t,i[ut]=a;e:for(c=t.child;c!==null;){if(c.tag===5||c.tag===6)i.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break e;for(;c.sibling===null;){if(c.return===null||c.return===t)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}t.stateNode=i;e:switch(lt(i,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&nl(t)}}return Ue(t),gs(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,l),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&nl(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(s(166));if(e=ie.current,Ma(t)){if(e=t.stateNode,l=t.memoizedProps,a=null,n=Pe,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}e[Ie]=t,e=!!(e.nodeValue===l||a!==null&&a.suppressHydrationWarning===!0||ad(e.nodeValue,l)),e||gl(t,!0)}else e=zc(e).createTextNode(a),e[Ie]=t,t.stateNode=e}return Ue(t),null;case 31:if(l=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ma(t),l!==null){if(e===null){if(!a)throw Error(s(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Ie]=t}else Pl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),e=!1}else l=Cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),e=!0;if(!e)return t.flags&256?(St(t),t):(St(t),null);if((t.flags&128)!==0)throw Error(s(558))}return Ue(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=Ma(t),a!==null&&a.dehydrated!==null){if(e===null){if(!n)throw Error(s(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(s(317));n[Ie]=t}else Pl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),n=!1}else n=Cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(St(t),t):(St(t),null)}return St(t),(t.flags&128)!==0?(t.lanes=l,t):(l=a!==null,e=e!==null&&e.memoizedState!==null,l&&(a=t.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==n&&(a.flags|=2048)),l!==e&&l&&(t.child.flags|=8192),sc(t,t.updateQueue),Ue(t),null);case 4:return Oe(),e===null&&Ys(t.stateNode.containerInfo),Ue(t),null;case 10:return el(t.type),Ue(t),null;case 19:if(_(Ge),a=t.memoizedState,a===null)return Ue(t),null;if(n=(t.flags&128)!==0,i=a.rendering,i===null)if(n)Qn(a,!1);else{if(Ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=$i(e),i!==null){for(t.flags|=128,Qn(a,!1),e=i.updateQueue,t.updateQueue=e,sc(t,e),t.subtreeFlags=0,e=l,l=t.child;l!==null;)Ro(l,e),l=l.sibling;return q(Ge,Ge.current&1|2),pe&&It(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&we()>mc&&(t.flags|=128,n=!0,Qn(a,!1),t.lanes=4194304)}else{if(!n)if(e=$i(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,sc(t,e),Qn(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!pe)return Ue(t),null}else 2*we()-a.renderingStartTime>mc&&l!==536870912&&(t.flags|=128,n=!0,Qn(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(e=a.last,e!==null?e.sibling=i:t.child=i,a.last=i)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=we(),e.sibling=null,l=Ge.current,q(Ge,n?l&1|2:l&1),pe&&It(t,a.treeForkCount),e):(Ue(t),null);case 22:case 23:return St(t),Xu(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(l&536870912)!==0&&(t.flags&128)===0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),l=t.updateQueue,l!==null&&sc(t,l.retryQueue),l=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==l&&(t.flags|=2048),e!==null&&_(la),null;case 24:return l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),el(Qe),Ue(t),null;case 25:return null;case 30:return null}throw Error(s(156,t.tag))}function F2(e,t){switch(Eu(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return el(Qe),Oe(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Zl(t),null;case 31:if(t.memoizedState!==null){if(St(t),t.alternate===null)throw Error(s(340));Pl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(St(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Pl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return _(Ge),null;case 4:return Oe(),null;case 10:return el(t.type),null;case 22:case 23:return St(t),Xu(),e!==null&&_(la),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return el(Qe),null;case 25:return null;default:return null}}function s0(e,t){switch(Eu(t),t.tag){case 3:el(Qe),Oe();break;case 26:case 27:case 5:Zl(t);break;case 4:Oe();break;case 31:t.memoizedState!==null&&St(t);break;case 13:St(t);break;case 19:_(Ge);break;case 10:el(t.type);break;case 22:case 23:St(t),Xu(),e!==null&&_(la);break;case 24:el(Qe)}}function Zn(e,t){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var n=a.next;l=n;do{if((l.tag&e)===e){a=void 0;var i=l.create,c=l.inst;a=i(),c.destroy=a}l=l.next}while(l!==n)}}catch(o){ze(t,t.return,o)}}function Tl(e,t,l){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){var c=a.inst,o=c.destroy;if(o!==void 0){c.destroy=void 0,n=t;var v=l,j=o;try{j()}catch(O){ze(n,v,O)}}}a=a.next}while(a!==i)}}catch(O){ze(t,t.return,O)}}function r0(e){var t=e.updateQueue;if(t!==null){var l=e.stateNode;try{Io(t,l)}catch(a){ze(e,e.return,a)}}}function o0(e,t,l){l.props=ua(e.type,e.memoizedProps),l.state=e.memoizedState;try{l.componentWillUnmount()}catch(a){ze(e,t,a)}}function Vn(e,t){try{var l=e.ref;if(l!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof l=="function"?e.refCleanup=l(a):l.current=a}}catch(n){ze(e,t,n)}}function Qt(e,t){var l=e.ref,a=e.refCleanup;if(l!==null)if(typeof a=="function")try{a()}catch(n){ze(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(n){ze(e,t,n)}else l.current=null}function f0(e){var t=e.type,l=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break e;case"img":l.src?a.src=l.src:l.srcSet&&(a.srcset=l.srcSet)}}catch(n){ze(e,e.return,n)}}function ys(e,t,l){try{var a=e.stateNode;bm(a,e.type,l,t),a[ut]=t}catch(n){ze(e,e.return,n)}}function d0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Nl(e.type)||e.tag===4}function bs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||d0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Nl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ss(e,t,l){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(e,t):(t=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,t.appendChild(e),l=l._reactRootContainer,l!=null||t.onclick!==null||(t.onclick=$t));else if(a!==4&&(a===27&&Nl(e.type)&&(l=e.stateNode,t=null),e=e.child,e!==null))for(Ss(e,t,l),e=e.sibling;e!==null;)Ss(e,t,l),e=e.sibling}function rc(e,t,l){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?l.insertBefore(e,t):l.appendChild(e);else if(a!==4&&(a===27&&Nl(e.type)&&(l=e.stateNode),e=e.child,e!==null))for(rc(e,t,l),e=e.sibling;e!==null;)rc(e,t,l),e=e.sibling}function m0(e){var t=e.stateNode,l=e.memoizedProps;try{for(var a=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);lt(t,a,l),t[Ie]=e,t[ut]=l}catch(i){ze(e,e.return,i)}}var il=!1,ke=!1,xs=!1,v0=typeof WeakSet=="function"?WeakSet:Set,Fe=null;function I2(e,t){if(e=e.containerInfo,Ls=Mc,e=Eo(e),vu(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var n=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break e}var c=0,o=-1,v=-1,j=0,O=0,N=e,z=null;t:for(;;){for(var T;N!==l||n!==0&&N.nodeType!==3||(o=c+n),N!==i||a!==0&&N.nodeType!==3||(v=c+a),N.nodeType===3&&(c+=N.nodeValue.length),(T=N.firstChild)!==null;)z=N,N=T;for(;;){if(N===e)break t;if(z===l&&++j===n&&(o=c),z===i&&++O===a&&(v=c),(T=N.nextSibling)!==null)break;N=z,z=N.parentNode}N=T}l=o===-1||v===-1?null:{start:o,end:v}}else l=null}l=l||{start:0,end:0}}else l=null;for(Qs={focusedElem:e,selectionRange:l},Mc=!1,Fe=t;Fe!==null;)if(t=Fe,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Fe=e;else for(;Fe!==null;){switch(t=Fe,i=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(l=0;l<e.length;l++)n=e[l],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,l=t,n=i.memoizedProps,i=i.memoizedState,a=l.stateNode;try{var G=ua(l.type,n);e=a.getSnapshotBeforeUpdate(G,i),a.__reactInternalSnapshotBeforeUpdate=e}catch(F){ze(l,l.return,F)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,l=e.nodeType,l===9)ks(e);else if(l===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ks(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=t.sibling,e!==null){e.return=t.return,Fe=e;break}Fe=t.return}}function h0(e,t,l){var a=l.flags;switch(l.tag){case 0:case 11:case 15:ul(e,l),a&4&&Zn(5,l);break;case 1:if(ul(e,l),a&4)if(e=l.stateNode,t===null)try{e.componentDidMount()}catch(c){ze(l,l.return,c)}else{var n=ua(l.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(c){ze(l,l.return,c)}}a&64&&r0(l),a&512&&Vn(l,l.return);break;case 3:if(ul(e,l),a&64&&(e=l.updateQueue,e!==null)){if(t=null,l.child!==null)switch(l.child.tag){case 27:case 5:t=l.child.stateNode;break;case 1:t=l.child.stateNode}try{Io(e,t)}catch(c){ze(l,l.return,c)}}break;case 27:t===null&&a&4&&m0(l);case 26:case 5:ul(e,l),t===null&&a&4&&f0(l),a&512&&Vn(l,l.return);break;case 12:ul(e,l);break;case 31:ul(e,l),a&4&&y0(e,l);break;case 13:ul(e,l),a&4&&b0(e,l),a&64&&(e=l.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(l=um.bind(null,l),Cm(e,l))));break;case 22:if(a=l.memoizedState!==null||il,!a){t=t!==null&&t.memoizedState!==null||ke,n=il;var i=ke;il=a,(ke=t)&&!i?sl(e,l,(l.subtreeFlags&8772)!==0):ul(e,l),il=n,ke=i}break;case 30:break;default:ul(e,l)}}function p0(e){var t=e.alternate;t!==null&&(e.alternate=null,p0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Fc(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var He=null,rt=!1;function cl(e,t,l){for(l=l.child;l!==null;)g0(e,t,l),l=l.sibling}function g0(e,t,l){if(ht&&typeof ht.onCommitFiberUnmount=="function")try{ht.onCommitFiberUnmount(hn,l)}catch{}switch(l.tag){case 26:ke||Qt(l,t),cl(e,t,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:ke||Qt(l,t);var a=He,n=rt;Nl(l.type)&&(He=l.stateNode,rt=!1),cl(e,t,l),ei(l.stateNode),He=a,rt=n;break;case 5:ke||Qt(l,t);case 6:if(a=He,n=rt,He=null,cl(e,t,l),He=a,rt=n,He!==null)if(rt)try{(He.nodeType===9?He.body:He.nodeName==="HTML"?He.ownerDocument.body:He).removeChild(l.stateNode)}catch(i){ze(l,t,i)}else try{He.removeChild(l.stateNode)}catch(i){ze(l,t,i)}break;case 18:He!==null&&(rt?(e=He,rd(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.stateNode),Fa(e)):rd(He,l.stateNode));break;case 4:a=He,n=rt,He=l.stateNode.containerInfo,rt=!0,cl(e,t,l),He=a,rt=n;break;case 0:case 11:case 14:case 15:Tl(2,l,t),ke||Tl(4,l,t),cl(e,t,l);break;case 1:ke||(Qt(l,t),a=l.stateNode,typeof a.componentWillUnmount=="function"&&o0(l,t,a)),cl(e,t,l);break;case 21:cl(e,t,l);break;case 22:ke=(a=ke)||l.memoizedState!==null,cl(e,t,l),ke=a;break;default:cl(e,t,l)}}function y0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Fa(e)}catch(l){ze(t,t.return,l)}}}function b0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Fa(e)}catch(l){ze(t,t.return,l)}}function P2(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new v0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new v0),t;default:throw Error(s(435,e.tag))}}function oc(e,t){var l=P2(e);t.forEach(function(a){if(!l.has(a)){l.add(a);var n=sm.bind(null,e,a);a.then(n,n)}})}function ot(e,t){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var n=l[a],i=e,c=t,o=c;e:for(;o!==null;){switch(o.tag){case 27:if(Nl(o.type)){He=o.stateNode,rt=!1;break e}break;case 5:He=o.stateNode,rt=!1;break e;case 3:case 4:He=o.stateNode.containerInfo,rt=!0;break e}o=o.return}if(He===null)throw Error(s(160));g0(i,c,n),He=null,rt=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)S0(t,e),t=t.sibling}var Ht=null;function S0(e,t){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ot(t,e),ft(e),a&4&&(Tl(3,e,e.return),Zn(3,e),Tl(5,e,e.return));break;case 1:ot(t,e),ft(e),a&512&&(ke||l===null||Qt(l,l.return)),a&64&&il&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(l=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=l===null?a:l.concat(a))));break;case 26:var n=Ht;if(ot(t,e),ft(e),a&512&&(ke||l===null||Qt(l,l.return)),a&4){var i=l!==null?l.memoizedState:null;if(a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null){e:{a=e.type,l=e.memoizedProps,n=n.ownerDocument||n;t:switch(a){case"title":i=n.getElementsByTagName("title")[0],(!i||i[yn]||i[Ie]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(a),n.head.insertBefore(i,n.querySelector("head > title"))),lt(i,a,l),i[Ie]=e,We(i),a=i;break e;case"link":var c=Sd("link","href",n).get(a+(l.href||""));if(c){for(var o=0;o<c.length;o++)if(i=c[o],i.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&i.getAttribute("rel")===(l.rel==null?null:l.rel)&&i.getAttribute("title")===(l.title==null?null:l.title)&&i.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){c.splice(o,1);break t}}i=n.createElement(a),lt(i,a,l),n.head.appendChild(i);break;case"meta":if(c=Sd("meta","content",n).get(a+(l.content||""))){for(o=0;o<c.length;o++)if(i=c[o],i.getAttribute("content")===(l.content==null?null:""+l.content)&&i.getAttribute("name")===(l.name==null?null:l.name)&&i.getAttribute("property")===(l.property==null?null:l.property)&&i.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&i.getAttribute("charset")===(l.charSet==null?null:l.charSet)){c.splice(o,1);break t}}i=n.createElement(a),lt(i,a,l),n.head.appendChild(i);break;default:throw Error(s(468,a))}i[Ie]=e,We(i),a=i}e.stateNode=a}else xd(n,e.type,e.stateNode);else e.stateNode=bd(n,a,e.memoizedProps);else i!==a?(i===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):i.count--,a===null?xd(n,e.type,e.stateNode):bd(n,a,e.memoizedProps)):a===null&&e.stateNode!==null&&ys(e,e.memoizedProps,l.memoizedProps)}break;case 27:ot(t,e),ft(e),a&512&&(ke||l===null||Qt(l,l.return)),l!==null&&a&4&&ys(e,e.memoizedProps,l.memoizedProps);break;case 5:if(ot(t,e),ft(e),a&512&&(ke||l===null||Qt(l,l.return)),e.flags&32){n=e.stateNode;try{Sa(n,"")}catch(G){ze(e,e.return,G)}}a&4&&e.stateNode!=null&&(n=e.memoizedProps,ys(e,n,l!==null?l.memoizedProps:n)),a&1024&&(xs=!0);break;case 6:if(ot(t,e),ft(e),a&4){if(e.stateNode===null)throw Error(s(162));a=e.memoizedProps,l=e.stateNode;try{l.nodeValue=a}catch(G){ze(e,e.return,G)}}break;case 3:if(Ac=null,n=Ht,Ht=Tc(t.containerInfo),ot(t,e),Ht=n,ft(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{Fa(t.containerInfo)}catch(G){ze(e,e.return,G)}xs&&(xs=!1,x0(e));break;case 4:a=Ht,Ht=Tc(e.stateNode.containerInfo),ot(t,e),ft(e),Ht=a;break;case 12:ot(t,e),ft(e);break;case 31:ot(t,e),ft(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,oc(e,a)));break;case 13:ot(t,e),ft(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(dc=we()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,oc(e,a)));break;case 22:n=e.memoizedState!==null;var v=l!==null&&l.memoizedState!==null,j=il,O=ke;if(il=j||n,ke=O||v,ot(t,e),ke=O,il=j,ft(e),a&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(l===null||v||il||ke||sa(e)),l=null,t=e;;){if(t.tag===5||t.tag===26){if(l===null){v=l=t;try{if(i=v.stateNode,n)c=i.style,typeof c.setProperty=="function"?c.setProperty("display","none","important"):c.display="none";else{o=v.stateNode;var N=v.memoizedProps.style,z=N!=null&&N.hasOwnProperty("display")?N.display:null;o.style.display=z==null||typeof z=="boolean"?"":(""+z).trim()}}catch(G){ze(v,v.return,G)}}}else if(t.tag===6){if(l===null){v=t;try{v.stateNode.nodeValue=n?"":v.memoizedProps}catch(G){ze(v,v.return,G)}}}else if(t.tag===18){if(l===null){v=t;try{var T=v.stateNode;n?od(T,!0):od(v.stateNode,!1)}catch(G){ze(v,v.return,G)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;l===t&&(l=null),t=t.return}l===t&&(l=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(l=a.retryQueue,l!==null&&(a.retryQueue=null,oc(e,l))));break;case 19:ot(t,e),ft(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,oc(e,a)));break;case 30:break;case 21:break;default:ot(t,e),ft(e)}}function ft(e){var t=e.flags;if(t&2){try{for(var l,a=e.return;a!==null;){if(d0(a)){l=a;break}a=a.return}if(l==null)throw Error(s(160));switch(l.tag){case 27:var n=l.stateNode,i=bs(e);rc(e,i,n);break;case 5:var c=l.stateNode;l.flags&32&&(Sa(c,""),l.flags&=-33);var o=bs(e);rc(e,o,c);break;case 3:case 4:var v=l.stateNode.containerInfo,j=bs(e);Ss(e,j,v);break;default:throw Error(s(161))}}catch(O){ze(e,e.return,O)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function x0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;x0(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function ul(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)h0(e,t.alternate,t),t=t.sibling}function sa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Tl(4,t,t.return),sa(t);break;case 1:Qt(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&o0(t,t.return,l),sa(t);break;case 27:ei(t.stateNode);case 26:case 5:Qt(t,t.return),sa(t);break;case 22:t.memoizedState===null&&sa(t);break;case 30:sa(t);break;default:sa(t)}e=e.sibling}}function sl(e,t,l){for(l=l&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,n=e,i=t,c=i.flags;switch(i.tag){case 0:case 11:case 15:sl(n,i,l),Zn(4,i);break;case 1:if(sl(n,i,l),a=i,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(j){ze(a,a.return,j)}if(a=i,n=a.updateQueue,n!==null){var o=a.stateNode;try{var v=n.shared.hiddenCallbacks;if(v!==null)for(n.shared.hiddenCallbacks=null,n=0;n<v.length;n++)Fo(v[n],o)}catch(j){ze(a,a.return,j)}}l&&c&64&&r0(i),Vn(i,i.return);break;case 27:m0(i);case 26:case 5:sl(n,i,l),l&&a===null&&c&4&&f0(i),Vn(i,i.return);break;case 12:sl(n,i,l);break;case 31:sl(n,i,l),l&&c&4&&y0(n,i);break;case 13:sl(n,i,l),l&&c&4&&b0(n,i);break;case 22:i.memoizedState===null&&sl(n,i,l),Vn(i,i.return);break;case 30:break;default:sl(n,i,l)}t=t.sibling}}function js(e,t){var l=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==l&&(e!=null&&e.refCount++,l!=null&&Nn(l))}function zs(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Nn(e))}function Bt(e,t,l,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)j0(e,t,l,a),t=t.sibling}function j0(e,t,l,a){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Bt(e,t,l,a),n&2048&&Zn(9,t);break;case 1:Bt(e,t,l,a);break;case 3:Bt(e,t,l,a),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Nn(e)));break;case 12:if(n&2048){Bt(e,t,l,a),e=t.stateNode;try{var i=t.memoizedProps,c=i.id,o=i.onPostCommit;typeof o=="function"&&o(c,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(v){ze(t,t.return,v)}}else Bt(e,t,l,a);break;case 31:Bt(e,t,l,a);break;case 13:Bt(e,t,l,a);break;case 23:break;case 22:i=t.stateNode,c=t.alternate,t.memoizedState!==null?i._visibility&2?Bt(e,t,l,a):kn(e,t):i._visibility&2?Bt(e,t,l,a):(i._visibility|=2,Xa(e,t,l,a,(t.subtreeFlags&10256)!==0||!1)),n&2048&&js(c,t);break;case 24:Bt(e,t,l,a),n&2048&&zs(t.alternate,t);break;default:Bt(e,t,l,a)}}function Xa(e,t,l,a,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,c=t,o=l,v=a,j=c.flags;switch(c.tag){case 0:case 11:case 15:Xa(i,c,o,v,n),Zn(8,c);break;case 23:break;case 22:var O=c.stateNode;c.memoizedState!==null?O._visibility&2?Xa(i,c,o,v,n):kn(i,c):(O._visibility|=2,Xa(i,c,o,v,n)),n&&j&2048&&js(c.alternate,c);break;case 24:Xa(i,c,o,v,n),n&&j&2048&&zs(c.alternate,c);break;default:Xa(i,c,o,v,n)}t=t.sibling}}function kn(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var l=e,a=t,n=a.flags;switch(a.tag){case 22:kn(l,a),n&2048&&js(a.alternate,a);break;case 24:kn(l,a),n&2048&&zs(a.alternate,a);break;default:kn(l,a)}t=t.sibling}}var Kn=8192;function Ga(e,t,l){if(e.subtreeFlags&Kn)for(e=e.child;e!==null;)z0(e,t,l),e=e.sibling}function z0(e,t,l){switch(e.tag){case 26:Ga(e,t,l),e.flags&Kn&&e.memoizedState!==null&&Ym(l,Ht,e.memoizedState,e.memoizedProps);break;case 5:Ga(e,t,l);break;case 3:case 4:var a=Ht;Ht=Tc(e.stateNode.containerInfo),Ga(e,t,l),Ht=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Kn,Kn=16777216,Ga(e,t,l),Kn=a):Ga(e,t,l));break;default:Ga(e,t,l)}}function T0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Jn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var a=t[l];Fe=a,A0(a,e)}T0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)E0(e),e=e.sibling}function E0(e){switch(e.tag){case 0:case 11:case 15:Jn(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:Jn(e);break;case 12:Jn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,fc(e)):Jn(e);break;default:Jn(e)}}function fc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var a=t[l];Fe=a,A0(a,e)}T0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),fc(t);break;case 22:l=t.stateNode,l._visibility&2&&(l._visibility&=-3,fc(t));break;default:fc(t)}e=e.sibling}}function A0(e,t){for(;Fe!==null;){var l=Fe;switch(l.tag){case 0:case 11:case 15:Tl(8,l,t);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var a=l.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Nn(l.memoizedState.cache)}if(a=l.child,a!==null)a.return=l,Fe=a;else e:for(l=e;Fe!==null;){a=Fe;var n=a.sibling,i=a.return;if(p0(a),a===l){Fe=null;break e}if(n!==null){n.return=i,Fe=n;break e}Fe=i}}}var em={getCacheForType:function(e){var t=et(Qe),l=t.data.get(e);return l===void 0&&(l=e(),t.data.set(e,l)),l},cacheSignal:function(){return et(Qe).controller.signal}},tm=typeof WeakMap=="function"?WeakMap:Map,xe=0,Me=null,oe=null,me=0,je=0,xt=null,El=!1,La=!1,Ts=!1,rl=0,Ye=0,Al=0,ra=0,Es=0,jt=0,Qa=0,$n=null,dt=null,As=!1,dc=0,C0=0,mc=1/0,vc=null,Cl=null,Ke=0,Ol=null,Za=null,ol=0,Cs=0,Os=null,O0=null,Wn=0,ws=null;function zt(){return(xe&2)!==0&&me!==0?me&-me:S.T!==null?Us():Lr()}function w0(){if(jt===0)if((me&536870912)===0||pe){var e=ji;ji<<=1,(ji&3932160)===0&&(ji=262144),jt=e}else jt=536870912;return e=bt.current,e!==null&&(e.flags|=32),jt}function mt(e,t,l){(e===Me&&(je===2||je===9)||e.cancelPendingCommit!==null)&&(Va(e,0),wl(e,me,jt,!1)),gn(e,l),((xe&2)===0||e!==Me)&&(e===Me&&((xe&2)===0&&(ra|=l),Ye===4&&wl(e,me,jt,!1)),Zt(e))}function M0(e,t,l){if((xe&6)!==0)throw Error(s(327));var a=!l&&(t&127)===0&&(t&e.expiredLanes)===0||pn(e,t),n=a?nm(e,t):Ns(e,t,!0),i=a;do{if(n===0){La&&!a&&wl(e,t,0,!1);break}else{if(l=e.current.alternate,i&&!lm(l)){n=Ns(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){t=c;e:{var o=e;n=$n;var v=o.current.memoizedState.isDehydrated;if(v&&(Va(o,c).flags|=256),c=Ns(o,c,!1),c!==2){if(Ts&&!v){o.errorRecoveryDisabledLanes|=i,ra|=i,n=4;break e}i=dt,dt=n,i!==null&&(dt===null?dt=i:dt.push.apply(dt,i))}n=c}if(i=!1,n!==2)continue}}if(n===1){Va(e,0),wl(e,t,0,!0);break}e:{switch(a=e,i=n,i){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t)break;case 6:wl(a,t,jt,!El);break e;case 2:dt=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(n=dc+300-we(),10<n)){if(wl(a,t,jt,!El),Ti(a,0,!0)!==0)break e;ol=t,a.timeoutHandle=ud(N0.bind(null,a,l,dt,vc,As,t,jt,ra,Qa,El,i,"Throttled",-0,0),n);break e}N0(a,l,dt,vc,As,t,jt,ra,Qa,El,i,null,-0,0)}}break}while(!0);Zt(e)}function N0(e,t,l,a,n,i,c,o,v,j,O,N,z,T){if(e.timeoutHandle=-1,N=t.subtreeFlags,N&8192||(N&16785408)===16785408){N={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$t},z0(t,i,N);var G=(i&62914560)===i?dc-we():(i&4194048)===i?C0-we():0;if(G=Xm(N,G),G!==null){ol=i,e.cancelPendingCommit=G(Y0.bind(null,e,t,i,l,a,n,c,o,v,O,N,null,z,T)),wl(e,i,c,!j);return}}Y0(e,t,i,l,a,n,c,o,v)}function lm(e){for(var t=e;;){var l=t.tag;if((l===0||l===11||l===15)&&t.flags&16384&&(l=t.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var a=0;a<l.length;a++){var n=l[a],i=n.getSnapshot;n=n.value;try{if(!gt(i(),n))return!1}catch{return!1}}if(l=t.child,t.subtreeFlags&16384&&l!==null)l.return=t,t=l;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function wl(e,t,l,a){t&=~Es,t&=~ra,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var n=t;0<n;){var i=31-pt(n),c=1<<i;a[i]=-1,n&=~c}l!==0&&Yr(e,l,t)}function hc(){return(xe&6)===0?(Fn(0),!1):!0}function Ms(){if(oe!==null){if(je===0)var e=oe.return;else e=oe,Pt=ea=null,ku(e),Ua=null,Dn=0,e=oe;for(;e!==null;)s0(e.alternate,e),e=e.return;oe=null}}function Va(e,t){var l=e.timeoutHandle;l!==-1&&(e.timeoutHandle=-1,jm(l)),l=e.cancelPendingCommit,l!==null&&(e.cancelPendingCommit=null,l()),ol=0,Ms(),Me=e,oe=l=Ft(e.current,null),me=t,je=0,xt=null,El=!1,La=pn(e,t),Ts=!1,Qa=jt=Es=ra=Al=Ye=0,dt=$n=null,As=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-pt(a),i=1<<n;t|=e[n],a&=~i}return rl=t,qi(),l}function _0(e,t){ce=null,S.H=Gn,t===Ra||t===Zi?(t=Ko(),je=3):t===Ru?(t=Ko(),je=4):je=t===ss?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,xt=t,oe===null&&(Ye=1,nc(e,wt(t,e.current)))}function D0(){var e=bt.current;return e===null?!0:(me&4194048)===me?Dt===null:(me&62914560)===me||(me&536870912)!==0?e===Dt:!1}function R0(){var e=S.H;return S.H=Gn,e===null?Gn:e}function U0(){var e=S.A;return S.A=em,e}function pc(){Ye=4,El||(me&4194048)!==me&&bt.current!==null||(La=!0),(Al&134217727)===0&&(ra&134217727)===0||Me===null||wl(Me,me,jt,!1)}function Ns(e,t,l){var a=xe;xe|=2;var n=R0(),i=U0();(Me!==e||me!==t)&&(vc=null,Va(e,t)),t=!1;var c=Ye;e:do try{if(je!==0&&oe!==null){var o=oe,v=xt;switch(je){case 8:Ms(),c=6;break e;case 3:case 2:case 9:case 6:bt.current===null&&(t=!0);var j=je;if(je=0,xt=null,ka(e,o,v,j),l&&La){c=0;break e}break;default:j=je,je=0,xt=null,ka(e,o,v,j)}}am(),c=Ye;break}catch(O){_0(e,O)}while(!0);return t&&e.shellSuspendCounter++,Pt=ea=null,xe=a,S.H=n,S.A=i,oe===null&&(Me=null,me=0,qi()),c}function am(){for(;oe!==null;)q0(oe)}function nm(e,t){var l=xe;xe|=2;var a=R0(),n=U0();Me!==e||me!==t?(vc=null,mc=we()+500,Va(e,t)):La=pn(e,t);e:do try{if(je!==0&&oe!==null){t=oe;var i=xt;t:switch(je){case 1:je=0,xt=null,ka(e,t,i,1);break;case 2:case 9:if(Vo(i)){je=0,xt=null,H0(t);break}t=function(){je!==2&&je!==9||Me!==e||(je=7),Zt(e)},i.then(t,t);break e;case 3:je=7;break e;case 4:je=5;break e;case 7:Vo(i)?(je=0,xt=null,H0(t)):(je=0,xt=null,ka(e,t,i,7));break;case 5:var c=null;switch(oe.tag){case 26:c=oe.memoizedState;case 5:case 27:var o=oe;if(c?jd(c):o.stateNode.complete){je=0,xt=null;var v=o.sibling;if(v!==null)oe=v;else{var j=o.return;j!==null?(oe=j,gc(j)):oe=null}break t}}je=0,xt=null,ka(e,t,i,5);break;case 6:je=0,xt=null,ka(e,t,i,6);break;case 8:Ms(),Ye=6;break e;default:throw Error(s(462))}}im();break}catch(O){_0(e,O)}while(!0);return Pt=ea=null,S.H=a,S.A=n,xe=l,oe!==null?0:(Me=null,me=0,qi(),Ye)}function im(){for(;oe!==null&&!nt();)q0(oe)}function q0(e){var t=c0(e.alternate,e,rl);e.memoizedProps=e.pendingProps,t===null?gc(e):oe=t}function H0(e){var t=e,l=t.alternate;switch(t.tag){case 15:case 0:t=e0(l,t,t.pendingProps,t.type,void 0,me);break;case 11:t=e0(l,t,t.pendingProps,t.type.render,t.ref,me);break;case 5:ku(t);default:s0(l,t),t=oe=Ro(t,rl),t=c0(l,t,rl)}e.memoizedProps=e.pendingProps,t===null?gc(e):oe=t}function ka(e,t,l,a){Pt=ea=null,ku(t),Ua=null,Dn=0;var n=t.return;try{if(K2(e,n,t,l,me)){Ye=1,nc(e,wt(l,e.current)),oe=null;return}}catch(i){if(n!==null)throw oe=n,i;Ye=1,nc(e,wt(l,e.current)),oe=null;return}t.flags&32768?(pe||a===1?e=!0:La||(me&536870912)!==0?e=!1:(El=e=!0,(a===2||a===9||a===3||a===6)&&(a=bt.current,a!==null&&a.tag===13&&(a.flags|=16384))),B0(t,e)):gc(t)}function gc(e){var t=e;do{if((t.flags&32768)!==0){B0(t,El);return}e=t.return;var l=W2(t.alternate,t,rl);if(l!==null){oe=l;return}if(t=t.sibling,t!==null){oe=t;return}oe=t=e}while(t!==null);Ye===0&&(Ye=5)}function B0(e,t){do{var l=F2(e.alternate,e);if(l!==null){l.flags&=32767,oe=l;return}if(l=e.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!t&&(e=e.sibling,e!==null)){oe=e;return}oe=e=l}while(e!==null);Ye=6,oe=null}function Y0(e,t,l,a,n,i,c,o,v){e.cancelPendingCommit=null;do yc();while(Ke!==0);if((xe&6)!==0)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));if(i=t.lanes|t.childLanes,i|=bu,B1(e,l,i,c,o,v),e===Me&&(oe=Me=null,me=0),Za=t,Ol=e,ol=l,Cs=i,Os=n,O0=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,rm(Si,function(){return Z0(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=S.T,S.T=null,n=E.p,E.p=2,c=xe,xe|=4;try{I2(e,t,l)}finally{xe=c,E.p=n,S.T=a}}Ke=1,X0(),G0(),L0()}}function X0(){if(Ke===1){Ke=0;var e=Ol,t=Za,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=S.T,S.T=null;var a=E.p;E.p=2;var n=xe;xe|=4;try{S0(t,e);var i=Qs,c=Eo(e.containerInfo),o=i.focusedElem,v=i.selectionRange;if(c!==o&&o&&o.ownerDocument&&To(o.ownerDocument.documentElement,o)){if(v!==null&&vu(o)){var j=v.start,O=v.end;if(O===void 0&&(O=j),"selectionStart"in o)o.selectionStart=j,o.selectionEnd=Math.min(O,o.value.length);else{var N=o.ownerDocument||document,z=N&&N.defaultView||window;if(z.getSelection){var T=z.getSelection(),G=o.textContent.length,F=Math.min(v.start,G),Ae=v.end===void 0?F:Math.min(v.end,G);!T.extend&&F>Ae&&(c=Ae,Ae=F,F=c);var y=zo(o,F),h=zo(o,Ae);if(y&&h&&(T.rangeCount!==1||T.anchorNode!==y.node||T.anchorOffset!==y.offset||T.focusNode!==h.node||T.focusOffset!==h.offset)){var x=N.createRange();x.setStart(y.node,y.offset),T.removeAllRanges(),F>Ae?(T.addRange(x),T.extend(h.node,h.offset)):(x.setEnd(h.node,h.offset),T.addRange(x))}}}}for(N=[],T=o;T=T.parentNode;)T.nodeType===1&&N.push({element:T,left:T.scrollLeft,top:T.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<N.length;o++){var M=N[o];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Mc=!!Ls,Qs=Ls=null}finally{xe=n,E.p=a,S.T=l}}e.current=t,Ke=2}}function G0(){if(Ke===2){Ke=0;var e=Ol,t=Za,l=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||l){l=S.T,S.T=null;var a=E.p;E.p=2;var n=xe;xe|=4;try{h0(e,t.alternate,t)}finally{xe=n,E.p=a,S.T=l}}Ke=3}}function L0(){if(Ke===4||Ke===3){Ke=0,vt();var e=Ol,t=Za,l=ol,a=O0;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ke=5:(Ke=0,Za=Ol=null,Q0(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(Cl=null),$c(l),t=t.stateNode,ht&&typeof ht.onCommitFiberRoot=="function")try{ht.onCommitFiberRoot(hn,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=S.T,n=E.p,E.p=2,S.T=null;try{for(var i=e.onRecoverableError,c=0;c<a.length;c++){var o=a[c];i(o.value,{componentStack:o.stack})}}finally{S.T=t,E.p=n}}(ol&3)!==0&&yc(),Zt(e),n=e.pendingLanes,(l&261930)!==0&&(n&42)!==0?e===ws?Wn++:(Wn=0,ws=e):Wn=0,Fn(0)}}function Q0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Nn(t)))}function yc(){return X0(),G0(),L0(),Z0()}function Z0(){if(Ke!==5)return!1;var e=Ol,t=Cs;Cs=0;var l=$c(ol),a=S.T,n=E.p;try{E.p=32>l?32:l,S.T=null,l=Os,Os=null;var i=Ol,c=ol;if(Ke=0,Za=Ol=null,ol=0,(xe&6)!==0)throw Error(s(331));var o=xe;if(xe|=4,E0(i.current),j0(i,i.current,c,l),xe=o,Fn(0,!1),ht&&typeof ht.onPostCommitFiberRoot=="function")try{ht.onPostCommitFiberRoot(hn,i)}catch{}return!0}finally{E.p=n,S.T=a,Q0(e,t)}}function V0(e,t,l){t=wt(l,t),t=us(e.stateNode,t,2),e=xl(e,t,2),e!==null&&(gn(e,2),Zt(e))}function ze(e,t,l){if(e.tag===3)V0(e,e,l);else for(;t!==null;){if(t.tag===3){V0(t,e,l);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Cl===null||!Cl.has(a))){e=wt(l,e),l=kf(2),a=xl(t,l,2),a!==null&&(Kf(l,a,t,e),gn(a,2),Zt(a));break}}t=t.return}}function _s(e,t,l){var a=e.pingCache;if(a===null){a=e.pingCache=new tm;var n=new Set;a.set(t,n)}else n=a.get(t),n===void 0&&(n=new Set,a.set(t,n));n.has(l)||(Ts=!0,n.add(l),e=cm.bind(null,e,t,l),t.then(e,e))}function cm(e,t,l){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&l,e.warmLanes&=~l,Me===e&&(me&l)===l&&(Ye===4||Ye===3&&(me&62914560)===me&&300>we()-dc?(xe&2)===0&&Va(e,0):Es|=l,Qa===me&&(Qa=0)),Zt(e)}function k0(e,t){t===0&&(t=Br()),e=Fl(e,t),e!==null&&(gn(e,t),Zt(e))}function um(e){var t=e.memoizedState,l=0;t!==null&&(l=t.retryLane),k0(e,l)}function sm(e,t){var l=0;switch(e.tag){case 31:case 13:var a=e.stateNode,n=e.memoizedState;n!==null&&(l=n.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(s(314))}a!==null&&a.delete(t),k0(e,l)}function rm(e,t){return J(e,t)}var bc=null,Ka=null,Ds=!1,Sc=!1,Rs=!1,Ml=0;function Zt(e){e!==Ka&&e.next===null&&(Ka===null?bc=Ka=e:Ka=Ka.next=e),Sc=!0,Ds||(Ds=!0,fm())}function Fn(e,t){if(!Rs&&Sc){Rs=!0;do for(var l=!1,a=bc;a!==null;){if(e!==0){var n=a.pendingLanes;if(n===0)var i=0;else{var c=a.suspendedLanes,o=a.pingedLanes;i=(1<<31-pt(42|e)+1)-1,i&=n&~(c&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(l=!0,W0(a,i))}else i=me,i=Ti(a,a===Me?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||pn(a,i)||(l=!0,W0(a,i));a=a.next}while(l);Rs=!1}}function om(){K0()}function K0(){Sc=Ds=!1;var e=0;Ml!==0&&xm()&&(e=Ml);for(var t=we(),l=null,a=bc;a!==null;){var n=a.next,i=J0(a,t);i===0?(a.next=null,l===null?bc=n:l.next=n,n===null&&(Ka=l)):(l=a,(e!==0||(i&3)!==0)&&(Sc=!0)),a=n}Ke!==0&&Ke!==5||Fn(e),Ml!==0&&(Ml=0)}function J0(e,t){for(var l=e.suspendedLanes,a=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var c=31-pt(i),o=1<<c,v=n[c];v===-1?((o&l)===0||(o&a)!==0)&&(n[c]=H1(o,t)):v<=t&&(e.expiredLanes|=o),i&=~o}if(t=Me,l=me,l=Ti(e,e===t?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,l===0||e===t&&(je===2||je===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&_e(a),e.callbackNode=null,e.callbackPriority=0;if((l&3)===0||pn(e,l)){if(t=l&-l,t===e.callbackPriority)return t;switch(a!==null&&_e(a),$c(l)){case 2:case 8:l=vn;break;case 32:l=Si;break;case 268435456:l=Hr;break;default:l=Si}return a=$0.bind(null,e),l=J(l,a),e.callbackPriority=t,e.callbackNode=l,t}return a!==null&&a!==null&&_e(a),e.callbackPriority=2,e.callbackNode=null,2}function $0(e,t){if(Ke!==0&&Ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var l=e.callbackNode;if(yc()&&e.callbackNode!==l)return null;var a=me;return a=Ti(e,e===Me?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(M0(e,a,t),J0(e,we()),e.callbackNode!=null&&e.callbackNode===l?$0.bind(null,e):null)}function W0(e,t){if(yc())return null;M0(e,t,!0)}function fm(){zm(function(){(xe&6)!==0?J(mn,om):K0()})}function Us(){if(Ml===0){var e=_a;e===0&&(e=xi,xi<<=1,(xi&261888)===0&&(xi=256)),Ml=e}return Ml}function F0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Oi(""+e)}function I0(e,t){var l=t.ownerDocument.createElement("input");return l.name=t.name,l.value=t.value,e.id&&l.setAttribute("form",e.id),t.parentNode.insertBefore(l,t),e=new FormData(e),l.parentNode.removeChild(l),e}function dm(e,t,l,a,n){if(t==="submit"&&l&&l.stateNode===n){var i=F0((n[ut]||null).action),c=a.submitter;c&&(t=(t=c[ut]||null)?F0(t.formAction):c.getAttribute("formAction"),t!==null&&(i=t,c=null));var o=new _i("action","action",null,a,n);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ml!==0){var v=c?I0(n,c):new FormData(n);ts(l,{pending:!0,data:v,method:n.method,action:i},null,v)}}else typeof i=="function"&&(o.preventDefault(),v=c?I0(n,c):new FormData(n),ts(l,{pending:!0,data:v,method:n.method,action:i},i,v))},currentTarget:n}]})}}for(var qs=0;qs<yu.length;qs++){var Hs=yu[qs],mm=Hs.toLowerCase(),vm=Hs[0].toUpperCase()+Hs.slice(1);qt(mm,"on"+vm)}qt(Oo,"onAnimationEnd"),qt(wo,"onAnimationIteration"),qt(Mo,"onAnimationStart"),qt("dblclick","onDoubleClick"),qt("focusin","onFocus"),qt("focusout","onBlur"),qt(M2,"onTransitionRun"),qt(N2,"onTransitionStart"),qt(_2,"onTransitionCancel"),qt(No,"onTransitionEnd"),ya("onMouseEnter",["mouseout","mouseover"]),ya("onMouseLeave",["mouseout","mouseover"]),ya("onPointerEnter",["pointerout","pointerover"]),ya("onPointerLeave",["pointerout","pointerover"]),Kl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Kl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Kl("onBeforeInput",["compositionend","keypress","textInput","paste"]),Kl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Kl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Kl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var In="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(In));function P0(e,t){t=(t&4)!==0;for(var l=0;l<e.length;l++){var a=e[l],n=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var c=a.length-1;0<=c;c--){var o=a[c],v=o.instance,j=o.currentTarget;if(o=o.listener,v!==i&&n.isPropagationStopped())break e;i=o,n.currentTarget=j;try{i(n)}catch(O){Ui(O)}n.currentTarget=null,i=v}else for(c=0;c<a.length;c++){if(o=a[c],v=o.instance,j=o.currentTarget,o=o.listener,v!==i&&n.isPropagationStopped())break e;i=o,n.currentTarget=j;try{i(n)}catch(O){Ui(O)}n.currentTarget=null,i=v}}}}function fe(e,t){var l=t[Wc];l===void 0&&(l=t[Wc]=new Set);var a=e+"__bubble";l.has(a)||(ed(t,e,2,!1),l.add(a))}function Bs(e,t,l){var a=0;t&&(a|=4),ed(l,e,a,t)}var xc="_reactListening"+Math.random().toString(36).slice(2);function Ys(e){if(!e[xc]){e[xc]=!0,Vr.forEach(function(l){l!=="selectionchange"&&(hm.has(l)||Bs(l,!1,e),Bs(l,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xc]||(t[xc]=!0,Bs("selectionchange",!1,t))}}function ed(e,t,l,a){switch(wd(t)){case 2:var n=Qm;break;case 8:n=Zm;break;default:n=er}l=n.bind(null,t,l,e),n=void 0,!iu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),a?n!==void 0?e.addEventListener(t,l,{capture:!0,passive:n}):e.addEventListener(t,l,!0):n!==void 0?e.addEventListener(t,l,{passive:n}):e.addEventListener(t,l,!1)}function Xs(e,t,l,a,n){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var c=a.tag;if(c===3||c===4){var o=a.stateNode.containerInfo;if(o===n)break;if(c===4)for(c=a.return;c!==null;){var v=c.tag;if((v===3||v===4)&&c.stateNode.containerInfo===n)return;c=c.return}for(;o!==null;){if(c=ha(o),c===null)return;if(v=c.tag,v===5||v===6||v===26||v===27){a=i=c;continue e}o=o.parentNode}}a=a.return}ao(function(){var j=i,O=au(l),N=[];e:{var z=_o.get(e);if(z!==void 0){var T=_i,G=e;switch(e){case"keypress":if(Mi(l)===0)break e;case"keydown":case"keyup":T=s2;break;case"focusin":G="focus",T=ru;break;case"focusout":G="blur",T=ru;break;case"beforeblur":case"afterblur":T=ru;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=co;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=W1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=f2;break;case Oo:case wo:case Mo:T=P1;break;case No:T=m2;break;case"scroll":case"scrollend":T=J1;break;case"wheel":T=h2;break;case"copy":case"cut":case"paste":T=t2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=so;break;case"toggle":case"beforetoggle":T=g2}var F=(t&4)!==0,Ae=!F&&(e==="scroll"||e==="scrollend"),y=F?z!==null?z+"Capture":null:z;F=[];for(var h=j,x;h!==null;){var M=h;if(x=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||x===null||y===null||(M=Sn(h,y),M!=null&&F.push(Pn(h,M,x))),Ae)break;h=h.return}0<F.length&&(z=new T(z,G,null,l,O),N.push({event:z,listeners:F}))}}if((t&7)===0){e:{if(z=e==="mouseover"||e==="pointerover",T=e==="mouseout"||e==="pointerout",z&&l!==lu&&(G=l.relatedTarget||l.fromElement)&&(ha(G)||G[va]))break e;if((T||z)&&(z=O.window===O?O:(z=O.ownerDocument)?z.defaultView||z.parentWindow:window,T?(G=l.relatedTarget||l.toElement,T=j,G=G?ha(G):null,G!==null&&(Ae=b(G),F=G.tag,G!==Ae||F!==5&&F!==27&&F!==6)&&(G=null)):(T=null,G=j),T!==G)){if(F=co,M="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(F=so,M="onPointerLeave",y="onPointerEnter",h="pointer"),Ae=T==null?z:bn(T),x=G==null?z:bn(G),z=new F(M,h+"leave",T,l,O),z.target=Ae,z.relatedTarget=x,M=null,ha(O)===j&&(F=new F(y,h+"enter",G,l,O),F.target=x,F.relatedTarget=Ae,M=F),Ae=M,T&&G)t:{for(F=pm,y=T,h=G,x=0,M=y;M;M=F(M))x++;M=0;for(var $=h;$;$=F($))M++;for(;0<x-M;)y=F(y),x--;for(;0<M-x;)h=F(h),M--;for(;x--;){if(y===h||h!==null&&y===h.alternate){F=y;break t}y=F(y),h=F(h)}F=null}else F=null;T!==null&&td(N,z,T,F,!1),G!==null&&Ae!==null&&td(N,Ae,G,F,!0)}}e:{if(z=j?bn(j):window,T=z.nodeName&&z.nodeName.toLowerCase(),T==="select"||T==="input"&&z.type==="file")var be=go;else if(ho(z))if(yo)be=C2;else{be=E2;var V=T2}else T=z.nodeName,!T||T.toLowerCase()!=="input"||z.type!=="checkbox"&&z.type!=="radio"?j&&tu(j.elementType)&&(be=go):be=A2;if(be&&(be=be(e,j))){po(N,be,l,O);break e}V&&V(e,z,j),e==="focusout"&&j&&z.type==="number"&&j.memoizedProps.value!=null&&eu(z,"number",z.value)}switch(V=j?bn(j):window,e){case"focusin":(ho(V)||V.contentEditable==="true")&&(Ta=V,hu=j,On=null);break;case"focusout":On=hu=Ta=null;break;case"mousedown":pu=!0;break;case"contextmenu":case"mouseup":case"dragend":pu=!1,Ao(N,l,O);break;case"selectionchange":if(w2)break;case"keydown":case"keyup":Ao(N,l,O)}var se;if(fu)e:{switch(e){case"compositionstart":var ve="onCompositionStart";break e;case"compositionend":ve="onCompositionEnd";break e;case"compositionupdate":ve="onCompositionUpdate";break e}ve=void 0}else za?mo(e,l)&&(ve="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(ve="onCompositionStart");ve&&(ro&&l.locale!=="ko"&&(za||ve!=="onCompositionStart"?ve==="onCompositionEnd"&&za&&(se=no()):(vl=O,cu="value"in vl?vl.value:vl.textContent,za=!0)),V=jc(j,ve),0<V.length&&(ve=new uo(ve,e,null,l,O),N.push({event:ve,listeners:V}),se?ve.data=se:(se=vo(l),se!==null&&(ve.data=se)))),(se=b2?S2(e,l):x2(e,l))&&(ve=jc(j,"onBeforeInput"),0<ve.length&&(V=new uo("onBeforeInput","beforeinput",null,l,O),N.push({event:V,listeners:ve}),V.data=se)),dm(N,e,j,l,O)}P0(N,t)})}function Pn(e,t,l){return{instance:e,listener:t,currentTarget:l}}function jc(e,t){for(var l=t+"Capture",a=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=Sn(e,l),n!=null&&a.unshift(Pn(e,n,i)),n=Sn(e,t),n!=null&&a.push(Pn(e,n,i))),e.tag===3)return a;e=e.return}return[]}function pm(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function td(e,t,l,a,n){for(var i=t._reactName,c=[];l!==null&&l!==a;){var o=l,v=o.alternate,j=o.stateNode;if(o=o.tag,v!==null&&v===a)break;o!==5&&o!==26&&o!==27||j===null||(v=j,n?(j=Sn(l,i),j!=null&&c.unshift(Pn(l,j,v))):n||(j=Sn(l,i),j!=null&&c.push(Pn(l,j,v)))),l=l.return}c.length!==0&&e.push({event:t,listeners:c})}var gm=/\r\n?/g,ym=/\u0000|\uFFFD/g;function ld(e){return(typeof e=="string"?e:""+e).replace(gm,`
`).replace(ym,"")}function ad(e,t){return t=ld(t),ld(e)===t}function Ee(e,t,l,a,n,i){switch(l){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||Sa(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&Sa(e,""+a);break;case"className":Ai(e,"class",a);break;case"tabIndex":Ai(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Ai(e,l,a);break;case"style":to(e,a,i);break;case"data":if(t!=="object"){Ai(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||l!=="href")){e.removeAttribute(l);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=Oi(""+a),e.setAttribute(l,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(l==="formAction"?(t!=="input"&&Ee(e,t,"name",n.name,n,null),Ee(e,t,"formEncType",n.formEncType,n,null),Ee(e,t,"formMethod",n.formMethod,n,null),Ee(e,t,"formTarget",n.formTarget,n,null)):(Ee(e,t,"encType",n.encType,n,null),Ee(e,t,"method",n.method,n,null),Ee(e,t,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=Oi(""+a),e.setAttribute(l,a);break;case"onClick":a!=null&&(e.onclick=$t);break;case"onScroll":a!=null&&fe("scroll",e);break;case"onScrollEnd":a!=null&&fe("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(s(61));if(l=a.__html,l!=null){if(n.children!=null)throw Error(s(60));e.innerHTML=l}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}l=Oi(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,""+a):e.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,""):e.removeAttribute(l);break;case"capture":case"download":a===!0?e.setAttribute(l,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,a):e.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(l,a):e.removeAttribute(l);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(l):e.setAttribute(l,a);break;case"popover":fe("beforetoggle",e),fe("toggle",e),Ei(e,"popover",a);break;case"xlinkActuate":Jt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Jt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Jt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Jt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Jt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Jt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Ei(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=k1.get(l)||l,Ei(e,l,a))}}function Gs(e,t,l,a,n,i){switch(l){case"style":to(e,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(s(61));if(l=a.__html,l!=null){if(n.children!=null)throw Error(s(60));e.innerHTML=l}}break;case"children":typeof a=="string"?Sa(e,a):(typeof a=="number"||typeof a=="bigint")&&Sa(e,""+a);break;case"onScroll":a!=null&&fe("scroll",e);break;case"onScrollEnd":a!=null&&fe("scrollend",e);break;case"onClick":a!=null&&(e.onclick=$t);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!kr.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(n=l.endsWith("Capture"),t=l.slice(2,n?l.length-7:void 0),i=e[ut]||null,i=i!=null?i[l]:null,typeof i=="function"&&e.removeEventListener(t,i,n),typeof a=="function")){typeof i!="function"&&i!==null&&(l in e?e[l]=null:e.hasAttribute(l)&&e.removeAttribute(l)),e.addEventListener(t,a,n);break e}l in e?e[l]=a:a===!0?e.setAttribute(l,""):Ei(e,l,a)}}}function lt(e,t,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":fe("error",e),fe("load",e);var a=!1,n=!1,i;for(i in l)if(l.hasOwnProperty(i)){var c=l[i];if(c!=null)switch(i){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:Ee(e,t,i,c,l,null)}}n&&Ee(e,t,"srcSet",l.srcSet,l,null),a&&Ee(e,t,"src",l.src,l,null);return;case"input":fe("invalid",e);var o=i=c=n=null,v=null,j=null;for(a in l)if(l.hasOwnProperty(a)){var O=l[a];if(O!=null)switch(a){case"name":n=O;break;case"type":c=O;break;case"checked":v=O;break;case"defaultChecked":j=O;break;case"value":i=O;break;case"defaultValue":o=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(s(137,t));break;default:Ee(e,t,a,O,l,null)}}Fr(e,i,o,v,j,c,n,!1);return;case"select":fe("invalid",e),a=c=i=null;for(n in l)if(l.hasOwnProperty(n)&&(o=l[n],o!=null))switch(n){case"value":i=o;break;case"defaultValue":c=o;break;case"multiple":a=o;default:Ee(e,t,n,o,l,null)}t=i,l=c,e.multiple=!!a,t!=null?ba(e,!!a,t,!1):l!=null&&ba(e,!!a,l,!0);return;case"textarea":fe("invalid",e),i=n=a=null;for(c in l)if(l.hasOwnProperty(c)&&(o=l[c],o!=null))switch(c){case"value":a=o;break;case"defaultValue":n=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(s(91));break;default:Ee(e,t,c,o,l,null)}Pr(e,a,n,i);return;case"option":for(v in l)if(l.hasOwnProperty(v)&&(a=l[v],a!=null))switch(v){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Ee(e,t,v,a,l,null)}return;case"dialog":fe("beforetoggle",e),fe("toggle",e),fe("cancel",e),fe("close",e);break;case"iframe":case"object":fe("load",e);break;case"video":case"audio":for(a=0;a<In.length;a++)fe(In[a],e);break;case"image":fe("error",e),fe("load",e);break;case"details":fe("toggle",e);break;case"embed":case"source":case"link":fe("error",e),fe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in l)if(l.hasOwnProperty(j)&&(a=l[j],a!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:Ee(e,t,j,a,l,null)}return;default:if(tu(t)){for(O in l)l.hasOwnProperty(O)&&(a=l[O],a!==void 0&&Gs(e,t,O,a,l,void 0));return}}for(o in l)l.hasOwnProperty(o)&&(a=l[o],a!=null&&Ee(e,t,o,a,l,null))}function bm(e,t,l,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,c=null,o=null,v=null,j=null,O=null;for(T in l){var N=l[T];if(l.hasOwnProperty(T)&&N!=null)switch(T){case"checked":break;case"value":break;case"defaultValue":v=N;default:a.hasOwnProperty(T)||Ee(e,t,T,null,a,N)}}for(var z in a){var T=a[z];if(N=l[z],a.hasOwnProperty(z)&&(T!=null||N!=null))switch(z){case"type":i=T;break;case"name":n=T;break;case"checked":j=T;break;case"defaultChecked":O=T;break;case"value":c=T;break;case"defaultValue":o=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(137,t));break;default:T!==N&&Ee(e,t,z,T,a,N)}}Pc(e,c,o,v,j,O,i,n);return;case"select":T=c=o=z=null;for(i in l)if(v=l[i],l.hasOwnProperty(i)&&v!=null)switch(i){case"value":break;case"multiple":T=v;default:a.hasOwnProperty(i)||Ee(e,t,i,null,a,v)}for(n in a)if(i=a[n],v=l[n],a.hasOwnProperty(n)&&(i!=null||v!=null))switch(n){case"value":z=i;break;case"defaultValue":o=i;break;case"multiple":c=i;default:i!==v&&Ee(e,t,n,i,a,v)}t=o,l=c,a=T,z!=null?ba(e,!!l,z,!1):!!a!=!!l&&(t!=null?ba(e,!!l,t,!0):ba(e,!!l,l?[]:"",!1));return;case"textarea":T=z=null;for(o in l)if(n=l[o],l.hasOwnProperty(o)&&n!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ee(e,t,o,null,a,n)}for(c in a)if(n=a[c],i=l[c],a.hasOwnProperty(c)&&(n!=null||i!=null))switch(c){case"value":z=n;break;case"defaultValue":T=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(s(91));break;default:n!==i&&Ee(e,t,c,n,a,i)}Ir(e,z,T);return;case"option":for(var G in l)if(z=l[G],l.hasOwnProperty(G)&&z!=null&&!a.hasOwnProperty(G))switch(G){case"selected":e.selected=!1;break;default:Ee(e,t,G,null,a,z)}for(v in a)if(z=a[v],T=l[v],a.hasOwnProperty(v)&&z!==T&&(z!=null||T!=null))switch(v){case"selected":e.selected=z&&typeof z!="function"&&typeof z!="symbol";break;default:Ee(e,t,v,z,a,T)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var F in l)z=l[F],l.hasOwnProperty(F)&&z!=null&&!a.hasOwnProperty(F)&&Ee(e,t,F,null,a,z);for(j in a)if(z=a[j],T=l[j],a.hasOwnProperty(j)&&z!==T&&(z!=null||T!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(s(137,t));break;default:Ee(e,t,j,z,a,T)}return;default:if(tu(t)){for(var Ae in l)z=l[Ae],l.hasOwnProperty(Ae)&&z!==void 0&&!a.hasOwnProperty(Ae)&&Gs(e,t,Ae,void 0,a,z);for(O in a)z=a[O],T=l[O],!a.hasOwnProperty(O)||z===T||z===void 0&&T===void 0||Gs(e,t,O,z,a,T);return}}for(var y in l)z=l[y],l.hasOwnProperty(y)&&z!=null&&!a.hasOwnProperty(y)&&Ee(e,t,y,null,a,z);for(N in a)z=a[N],T=l[N],!a.hasOwnProperty(N)||z===T||z==null&&T==null||Ee(e,t,N,z,a,T)}function nd(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Sm(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,l=performance.getEntriesByType("resource"),a=0;a<l.length;a++){var n=l[a],i=n.transferSize,c=n.initiatorType,o=n.duration;if(i&&o&&nd(c)){for(c=0,o=n.responseEnd,a+=1;a<l.length;a++){var v=l[a],j=v.startTime;if(j>o)break;var O=v.transferSize,N=v.initiatorType;O&&nd(N)&&(v=v.responseEnd,c+=O*(v<o?1:(o-j)/(v-j)))}if(--a,t+=8*(i+c)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ls=null,Qs=null;function zc(e){return e.nodeType===9?e:e.ownerDocument}function id(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function cd(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Zs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Vs=null;function xm(){var e=window.event;return e&&e.type==="popstate"?e===Vs?!1:(Vs=e,!0):(Vs=null,!1)}var ud=typeof setTimeout=="function"?setTimeout:void 0,jm=typeof clearTimeout=="function"?clearTimeout:void 0,sd=typeof Promise=="function"?Promise:void 0,zm=typeof queueMicrotask=="function"?queueMicrotask:typeof sd<"u"?function(e){return sd.resolve(null).then(e).catch(Tm)}:ud;function Tm(e){setTimeout(function(){throw e})}function Nl(e){return e==="head"}function rd(e,t){var l=t,a=0;do{var n=l.nextSibling;if(e.removeChild(l),n&&n.nodeType===8)if(l=n.data,l==="/$"||l==="/&"){if(a===0){e.removeChild(n),Fa(t);return}a--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")a++;else if(l==="html")ei(e.ownerDocument.documentElement);else if(l==="head"){l=e.ownerDocument.head,ei(l);for(var i=l.firstChild;i;){var c=i.nextSibling,o=i.nodeName;i[yn]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&i.rel.toLowerCase()==="stylesheet"||l.removeChild(i),i=c}}else l==="body"&&ei(e.ownerDocument.body);l=n}while(l);Fa(t)}function od(e,t){var l=e;e=0;do{var a=l.nextSibling;if(l.nodeType===1?t?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(t?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),a&&a.nodeType===8)if(l=a.data,l==="/$"){if(e===0)break;e--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||e++;l=a}while(l)}function ks(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var l=t;switch(t=t.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":ks(l),Fc(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}e.removeChild(l)}}function Em(e,t,l,a){for(;e.nodeType===1;){var n=l;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[yn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Rt(e.nextSibling),e===null)break}return null}function Am(e,t,l){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!l||(e=Rt(e.nextSibling),e===null))return null;return e}function fd(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Rt(e.nextSibling),e===null))return null;return e}function Ks(e){return e.data==="$?"||e.data==="$~"}function Js(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Cm(e,t){var l=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||l.readyState!=="loading")t();else{var a=function(){t(),l.removeEventListener("DOMContentLoaded",a)};l.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Rt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var $s=null;function dd(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"||l==="/&"){if(t===0)return Rt(e.nextSibling);t--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||t++}e=e.nextSibling}return null}function md(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(t===0)return e;t--}else l!=="/$"&&l!=="/&"||t++}e=e.previousSibling}return null}function vd(e,t,l){switch(t=zc(l),e){case"html":if(e=t.documentElement,!e)throw Error(s(452));return e;case"head":if(e=t.head,!e)throw Error(s(453));return e;case"body":if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function ei(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Fc(e)}var Ut=new Map,hd=new Set;function Tc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var fl=E.d;E.d={f:Om,r:wm,D:Mm,C:Nm,L:_m,m:Dm,X:Um,S:Rm,M:qm};function Om(){var e=fl.f(),t=hc();return e||t}function wm(e){var t=pa(e);t!==null&&t.tag===5&&t.type==="form"?_f(t):fl.r(e)}var Ja=typeof document>"u"?null:document;function pd(e,t,l){var a=Ja;if(a&&typeof t=="string"&&t){var n=Ct(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof l=="string"&&(n+='[crossorigin="'+l+'"]'),hd.has(n)||(hd.add(n),e={rel:e,crossOrigin:l,href:t},a.querySelector(n)===null&&(t=a.createElement("link"),lt(t,"link",e),We(t),a.head.appendChild(t)))}}function Mm(e){fl.D(e),pd("dns-prefetch",e,null)}function Nm(e,t){fl.C(e,t),pd("preconnect",e,t)}function _m(e,t,l){fl.L(e,t,l);var a=Ja;if(a&&e&&t){var n='link[rel="preload"][as="'+Ct(t)+'"]';t==="image"&&l&&l.imageSrcSet?(n+='[imagesrcset="'+Ct(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(n+='[imagesizes="'+Ct(l.imageSizes)+'"]')):n+='[href="'+Ct(e)+'"]';var i=n;switch(t){case"style":i=$a(e);break;case"script":i=Wa(e)}Ut.has(i)||(e=R({rel:"preload",href:t==="image"&&l&&l.imageSrcSet?void 0:e,as:t},l),Ut.set(i,e),a.querySelector(n)!==null||t==="style"&&a.querySelector(ti(i))||t==="script"&&a.querySelector(li(i))||(t=a.createElement("link"),lt(t,"link",e),We(t),a.head.appendChild(t)))}}function Dm(e,t){fl.m(e,t);var l=Ja;if(l&&e){var a=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Ct(a)+'"][href="'+Ct(e)+'"]',i=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Wa(e)}if(!Ut.has(i)&&(e=R({rel:"modulepreload",href:e},t),Ut.set(i,e),l.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(li(i)))return}a=l.createElement("link"),lt(a,"link",e),We(a),l.head.appendChild(a)}}}function Rm(e,t,l){fl.S(e,t,l);var a=Ja;if(a&&e){var n=ga(a).hoistableStyles,i=$a(e);t=t||"default";var c=n.get(i);if(!c){var o={loading:0,preload:null};if(c=a.querySelector(ti(i)))o.loading=5;else{e=R({rel:"stylesheet",href:e,"data-precedence":t},l),(l=Ut.get(i))&&Ws(e,l);var v=c=a.createElement("link");We(v),lt(v,"link",e),v._p=new Promise(function(j,O){v.onload=j,v.onerror=O}),v.addEventListener("load",function(){o.loading|=1}),v.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Ec(c,t,a)}c={type:"stylesheet",instance:c,count:1,state:o},n.set(i,c)}}}function Um(e,t){fl.X(e,t);var l=Ja;if(l&&e){var a=ga(l).hoistableScripts,n=Wa(e),i=a.get(n);i||(i=l.querySelector(li(n)),i||(e=R({src:e,async:!0},t),(t=Ut.get(n))&&Fs(e,t),i=l.createElement("script"),We(i),lt(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(n,i))}}function qm(e,t){fl.M(e,t);var l=Ja;if(l&&e){var a=ga(l).hoistableScripts,n=Wa(e),i=a.get(n);i||(i=l.querySelector(li(n)),i||(e=R({src:e,async:!0,type:"module"},t),(t=Ut.get(n))&&Fs(e,t),i=l.createElement("script"),We(i),lt(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(n,i))}}function gd(e,t,l,a){var n=(n=ie.current)?Tc(n):null;if(!n)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(t=$a(l.href),l=ga(n).hoistableStyles,a=l.get(t),a||(a={type:"style",instance:null,count:0,state:null},l.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){e=$a(l.href);var i=ga(n).hoistableStyles,c=i.get(e);if(c||(n=n.ownerDocument||n,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,c),(i=n.querySelector(ti(e)))&&!i._p&&(c.instance=i,c.state.loading=5),Ut.has(e)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Ut.set(e,l),i||Hm(n,e,l,c.state))),t&&a===null)throw Error(s(528,""));return c}if(t&&a!==null)throw Error(s(529,""));return null;case"script":return t=l.async,l=l.src,typeof l=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Wa(l),l=ga(n).hoistableScripts,a=l.get(t),a||(a={type:"script",instance:null,count:0,state:null},l.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function $a(e){return'href="'+Ct(e)+'"'}function ti(e){return'link[rel="stylesheet"]['+e+"]"}function yd(e){return R({},e,{"data-precedence":e.precedence,precedence:null})}function Hm(e,t,l,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),lt(t,"link",l),We(t),e.head.appendChild(t))}function Wa(e){return'[src="'+Ct(e)+'"]'}function li(e){return"script[async]"+e}function bd(e,t,l){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Ct(l.href)+'"]');if(a)return t.instance=a,We(a),a;var n=R({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),We(a),lt(a,"style",n),Ec(a,l.precedence,e),t.instance=a;case"stylesheet":n=$a(l.href);var i=e.querySelector(ti(n));if(i)return t.state.loading|=4,t.instance=i,We(i),i;a=yd(l),(n=Ut.get(n))&&Ws(a,n),i=(e.ownerDocument||e).createElement("link"),We(i);var c=i;return c._p=new Promise(function(o,v){c.onload=o,c.onerror=v}),lt(i,"link",a),t.state.loading|=4,Ec(i,l.precedence,e),t.instance=i;case"script":return i=Wa(l.src),(n=e.querySelector(li(i)))?(t.instance=n,We(n),n):(a=l,(n=Ut.get(i))&&(a=R({},l),Fs(a,n)),e=e.ownerDocument||e,n=e.createElement("script"),We(n),lt(n,"link",a),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(s(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Ec(a,l.precedence,e));return t.instance}function Ec(e,t,l){for(var a=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,i=n,c=0;c<a.length;c++){var o=a[c];if(o.dataset.precedence===t)i=o;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=l.nodeType===9?l.head:l,t.insertBefore(e,t.firstChild))}function Ws(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Fs(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ac=null;function Sd(e,t,l){if(Ac===null){var a=new Map,n=Ac=new Map;n.set(l,a)}else n=Ac,a=n.get(l),a||(a=new Map,n.set(l,a));if(a.has(e))return a;for(a.set(e,null),l=l.getElementsByTagName(e),n=0;n<l.length;n++){var i=l[n];if(!(i[yn]||i[Ie]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var c=i.getAttribute(t)||"";c=e+c;var o=a.get(c);o?o.push(i):a.set(c,[i])}}return a}function xd(e,t,l){e=e.ownerDocument||e,e.head.insertBefore(l,t==="title"?e.querySelector("head > title"):null)}function Bm(e,t,l){if(l===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function jd(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Ym(e,t,l,a){if(l.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var n=$a(a.href),i=t.querySelector(ti(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Cc.bind(e),t.then(e,e)),l.state.loading|=4,l.instance=i,We(i);return}i=t.ownerDocument||t,a=yd(a),(n=Ut.get(n))&&Ws(a,n),i=i.createElement("link"),We(i);var c=i;c._p=new Promise(function(o,v){c.onload=o,c.onerror=v}),lt(i,"link",a),l.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(l,t),(t=l.state.preload)&&(l.state.loading&3)===0&&(e.count++,l=Cc.bind(e),t.addEventListener("load",l),t.addEventListener("error",l))}}var Is=0;function Xm(e,t){return e.stylesheets&&e.count===0&&wc(e,e.stylesheets),0<e.count||0<e.imgCount?function(l){var a=setTimeout(function(){if(e.stylesheets&&wc(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Is===0&&(Is=62500*Sm());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&wc(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Is?50:800)+t);return e.unsuspend=l,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function Cc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)wc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Oc=null;function wc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Oc=new Map,t.forEach(Gm,e),Oc=null,Cc.call(e))}function Gm(e,t){if(!(t.state.loading&4)){var l=Oc.get(e);if(l)var a=l.get(null);else{l=new Map,Oc.set(e,l);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var c=n[i];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(l.set(c.dataset.precedence,c),a=c)}a&&l.set(null,a)}n=t.instance,c=n.getAttribute("data-precedence"),i=l.get(c)||a,i===a&&l.set(null,n),l.set(c,n),this.count++,a=Cc.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var ai={$$typeof:Y,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function Lm(e,t,l,a,n,i,c,o,v){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Kc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Kc(0),this.hiddenUpdates=Kc(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=v,this.incompleteTransitions=new Map}function zd(e,t,l,a,n,i,c,o,v,j,O,N){return e=new Lm(e,t,l,c,v,j,O,N,o),t=1,i===!0&&(t|=24),i=yt(3,null,null,t),e.current=i,i.stateNode=e,t=Nu(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:l,cache:t},Uu(i),e}function Td(e){return e?(e=Ca,e):Ca}function Ed(e,t,l,a,n,i){n=Td(n),a.context===null?a.context=n:a.pendingContext=n,a=Sl(t),a.payload={element:l},i=i===void 0?null:i,i!==null&&(a.callback=i),l=xl(e,a,t),l!==null&&(mt(l,e,t),Un(l,e,t))}function Ad(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<t?l:t}}function Ps(e,t){Ad(e,t),(e=e.alternate)&&Ad(e,t)}function Cd(e){if(e.tag===13||e.tag===31){var t=Fl(e,67108864);t!==null&&mt(t,e,67108864),Ps(e,67108864)}}function Od(e){if(e.tag===13||e.tag===31){var t=zt();t=Jc(t);var l=Fl(e,t);l!==null&&mt(l,e,t),Ps(e,t)}}var Mc=!0;function Qm(e,t,l,a){var n=S.T;S.T=null;var i=E.p;try{E.p=2,er(e,t,l,a)}finally{E.p=i,S.T=n}}function Zm(e,t,l,a){var n=S.T;S.T=null;var i=E.p;try{E.p=8,er(e,t,l,a)}finally{E.p=i,S.T=n}}function er(e,t,l,a){if(Mc){var n=tr(a);if(n===null)Xs(e,t,a,Nc,l),Md(e,a);else if(km(n,e,t,l,a))a.stopPropagation();else if(Md(e,a),t&4&&-1<Vm.indexOf(e)){for(;n!==null;){var i=pa(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var c=kl(i.pendingLanes);if(c!==0){var o=i;for(o.pendingLanes|=2,o.entangledLanes|=2;c;){var v=1<<31-pt(c);o.entanglements[1]|=v,c&=~v}Zt(i),(xe&6)===0&&(mc=we()+500,Fn(0))}}break;case 31:case 13:o=Fl(i,2),o!==null&&mt(o,i,2),hc(),Ps(i,2)}if(i=tr(a),i===null&&Xs(e,t,a,Nc,l),i===n)break;n=i}n!==null&&a.stopPropagation()}else Xs(e,t,a,null,l)}}function tr(e){return e=au(e),lr(e)}var Nc=null;function lr(e){if(Nc=null,e=ha(e),e!==null){var t=b(e);if(t===null)e=null;else{var l=t.tag;if(l===13){if(e=C(t),e!==null)return e;e=null}else if(l===31){if(e=w(t),e!==null)return e;e=null}else if(l===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Nc=e,null}function wd(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Xt()){case mn:return 2;case vn:return 8;case Si:case N1:return 32;case Hr:return 268435456;default:return 32}default:return 32}}var ar=!1,_l=null,Dl=null,Rl=null,ni=new Map,ii=new Map,Ul=[],Vm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Md(e,t){switch(e){case"focusin":case"focusout":_l=null;break;case"dragenter":case"dragleave":Dl=null;break;case"mouseover":case"mouseout":Rl=null;break;case"pointerover":case"pointerout":ni.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ii.delete(t.pointerId)}}function ci(e,t,l,a,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:l,eventSystemFlags:a,nativeEvent:i,targetContainers:[n]},t!==null&&(t=pa(t),t!==null&&Cd(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function km(e,t,l,a,n){switch(t){case"focusin":return _l=ci(_l,e,t,l,a,n),!0;case"dragenter":return Dl=ci(Dl,e,t,l,a,n),!0;case"mouseover":return Rl=ci(Rl,e,t,l,a,n),!0;case"pointerover":var i=n.pointerId;return ni.set(i,ci(ni.get(i)||null,e,t,l,a,n)),!0;case"gotpointercapture":return i=n.pointerId,ii.set(i,ci(ii.get(i)||null,e,t,l,a,n)),!0}return!1}function Nd(e){var t=ha(e.target);if(t!==null){var l=b(t);if(l!==null){if(t=l.tag,t===13){if(t=C(l),t!==null){e.blockedOn=t,Qr(e.priority,function(){Od(l)});return}}else if(t===31){if(t=w(l),t!==null){e.blockedOn=t,Qr(e.priority,function(){Od(l)});return}}else if(t===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function _c(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var l=tr(e.nativeEvent);if(l===null){l=e.nativeEvent;var a=new l.constructor(l.type,l);lu=a,l.target.dispatchEvent(a),lu=null}else return t=pa(l),t!==null&&Cd(t),e.blockedOn=l,!1;t.shift()}return!0}function _d(e,t,l){_c(e)&&l.delete(t)}function Km(){ar=!1,_l!==null&&_c(_l)&&(_l=null),Dl!==null&&_c(Dl)&&(Dl=null),Rl!==null&&_c(Rl)&&(Rl=null),ni.forEach(_d),ii.forEach(_d)}function Dc(e,t){e.blockedOn===t&&(e.blockedOn=null,ar||(ar=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,Km)))}var Rc=null;function Dd(e){Rc!==e&&(Rc=e,u.unstable_scheduleCallback(u.unstable_NormalPriority,function(){Rc===e&&(Rc=null);for(var t=0;t<e.length;t+=3){var l=e[t],a=e[t+1],n=e[t+2];if(typeof a!="function"){if(lr(a||l)===null)continue;break}var i=pa(l);i!==null&&(e.splice(t,3),t-=3,ts(i,{pending:!0,data:n,method:l.method,action:a},a,n))}}))}function Fa(e){function t(v){return Dc(v,e)}_l!==null&&Dc(_l,e),Dl!==null&&Dc(Dl,e),Rl!==null&&Dc(Rl,e),ni.forEach(t),ii.forEach(t);for(var l=0;l<Ul.length;l++){var a=Ul[l];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Ul.length&&(l=Ul[0],l.blockedOn===null);)Nd(l),l.blockedOn===null&&Ul.shift();if(l=(e.ownerDocument||e).$$reactFormReplay,l!=null)for(a=0;a<l.length;a+=3){var n=l[a],i=l[a+1],c=n[ut]||null;if(typeof i=="function")c||Dd(l);else if(c){var o=null;if(i&&i.hasAttribute("formAction")){if(n=i,c=i[ut]||null)o=c.formAction;else if(lr(n)!==null)continue}else o=c.action;typeof o=="function"?l[a+1]=o:(l.splice(a,3),a-=3),Dd(l)}}}function Rd(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(c){return n=c})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),a||setTimeout(l,20)}function l(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(l,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function nr(e){this._internalRoot=e}Uc.prototype.render=nr.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));var l=t.current,a=zt();Ed(l,a,e,t,null,null)},Uc.prototype.unmount=nr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ed(e.current,2,null,e,null,null),hc(),t[va]=null}};function Uc(e){this._internalRoot=e}Uc.prototype.unstable_scheduleHydration=function(e){if(e){var t=Lr();e={blockedOn:null,target:e,priority:t};for(var l=0;l<Ul.length&&t!==0&&t<Ul[l].priority;l++);Ul.splice(l,0,e),l===0&&Nd(e)}};var Ud=f.version;if(Ud!=="19.2.0")throw Error(s(527,Ud,"19.2.0"));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=g(t),e=e!==null?U(e):null,e=e===null?null:e.stateNode,e};var Jm={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:S,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qc.isDisabled&&qc.supportsFiber)try{hn=qc.inject(Jm),ht=qc}catch{}}return si.createRoot=function(e,t){if(!m(e))throw Error(s(299));var l=!1,a="",n=Lf,i=Qf,c=Zf;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=zd(e,1,!1,null,null,l,a,null,n,i,c,Rd),e[va]=t.current,Ys(e),new nr(t)},si.hydrateRoot=function(e,t,l){if(!m(e))throw Error(s(299));var a=!1,n="",i=Lf,c=Qf,o=Zf,v=null;return l!=null&&(l.unstable_strictMode===!0&&(a=!0),l.identifierPrefix!==void 0&&(n=l.identifierPrefix),l.onUncaughtError!==void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(c=l.onCaughtError),l.onRecoverableError!==void 0&&(o=l.onRecoverableError),l.formState!==void 0&&(v=l.formState)),t=zd(e,1,!0,t,l??null,a,n,v,i,c,o,Rd),t.context=Td(null),l=t.current,a=zt(),a=Jc(a),n=Sl(a),n.callback=null,xl(l,n,a),l=a,t.current.lanes=l,gn(t,l),Zt(t),e[va]=t.current,Ys(e),new Uc(t)},si.version="19.2.0",si}var Vd;function iv(){if(Vd)return ur.exports;Vd=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(f){console.error(f)}}return u(),ur.exports=nv(),ur.exports}var cv=iv(),r1={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},kd=Xl.createContext&&Xl.createContext(r1),uv=["attr","size","title"];function sv(u,f){if(u==null)return{};var d,s,m=rv(u,f);if(Object.getOwnPropertySymbols){var b=Object.getOwnPropertySymbols(u);for(s=0;s<b.length;s++)d=b[s],f.indexOf(d)===-1&&{}.propertyIsEnumerable.call(u,d)&&(m[d]=u[d])}return m}function rv(u,f){if(u==null)return{};var d={};for(var s in u)if({}.hasOwnProperty.call(u,s)){if(f.indexOf(s)!==-1)continue;d[s]=u[s]}return d}function Bc(){return Bc=Object.assign?Object.assign.bind():function(u){for(var f=1;f<arguments.length;f++){var d=arguments[f];for(var s in d)({}).hasOwnProperty.call(d,s)&&(u[s]=d[s])}return u},Bc.apply(null,arguments)}function Kd(u,f){var d=Object.keys(u);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(u);f&&(s=s.filter(function(m){return Object.getOwnPropertyDescriptor(u,m).enumerable})),d.push.apply(d,s)}return d}function Yc(u){for(var f=1;f<arguments.length;f++){var d=arguments[f]!=null?arguments[f]:{};f%2?Kd(Object(d),!0).forEach(function(s){ov(u,s,d[s])}):Object.getOwnPropertyDescriptors?Object.defineProperties(u,Object.getOwnPropertyDescriptors(d)):Kd(Object(d)).forEach(function(s){Object.defineProperty(u,s,Object.getOwnPropertyDescriptor(d,s))})}return u}function ov(u,f,d){return(f=fv(f))in u?Object.defineProperty(u,f,{value:d,enumerable:!0,configurable:!0,writable:!0}):u[f]=d,u}function fv(u){var f=dv(u,"string");return typeof f=="symbol"?f:f+""}function dv(u,f){if(typeof u!="object"||!u)return u;var d=u[Symbol.toPrimitive];if(d!==void 0){var s=d.call(u,f);if(typeof s!="object")return s;throw new TypeError("@@toPrimitive must return a primitive value.")}return(f==="string"?String:Number)(u)}function o1(u){return u&&u.map((f,d)=>Xl.createElement(f.tag,Yc({key:d},f.attr),o1(f.child)))}function cn(u){return f=>Xl.createElement(mv,Bc({attr:Yc({},u.attr)},f),o1(u.child))}function mv(u){var f=d=>{var s=u.attr,m=u.size,b=u.title,C=sv(u,uv),w=m||d.size||"1em",A;return d.className&&(A=d.className),u.className&&(A=(A?A+" ":"")+u.className),Xl.createElement("svg",Bc({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},d.attr,s,C,{className:A,style:Yc(Yc({color:u.color||d.color},d.style),u.style),height:w,width:w,xmlns:"http://www.w3.org/2000/svg"}),b&&Xl.createElement("title",null,b),u.children)};return kd!==void 0?Xl.createElement(kd.Consumer,null,d=>f(d)):f(r1)}function f1(u){return cn({attr:{viewBox:"0 0 256 256",fill:"currentColor"},child:[{tag:"path",attr:{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"},child:[]}]})(u)}function vv(u){return cn({attr:{viewBox:"0 0 256 256",fill:"currentColor"},child:[{tag:"path",attr:{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"},child:[]}]})(u)}function hv(u){return cn({attr:{viewBox:"0 0 256 256",fill:"currentColor"},child:[{tag:"path",attr:{d:"M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"},child:[]}]})(u)}function Jd(u){return cn({attr:{viewBox:"0 0 256 256",fill:"currentColor"},child:[{tag:"path",attr:{d:"M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"},child:[]}]})(u)}function pv(u){return cn({attr:{viewBox:"0 0 256 256",fill:"currentColor"},child:[{tag:"path",attr:{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"},child:[]}]})(u)}function gv(u){return cn({attr:{viewBox:"0 0 256 256",fill:"currentColor"},child:[{tag:"path",attr:{d:"M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"},child:[]}]})(u)}const d1=[["ace","Туз","I"],["two","Двойка","II"],["three","Тройка","III"],["four","Четвёрка","IV"],["five","Пятёрка","V"],["six","Шестёрка","VI"],["seven","Семёрка","VII"],["eight","Восьмёрка","VIII"],["nine","Девятка","IX"],["ten","Десятка","X"],["page","Паж","XI"],["knight","Рыцарь","XII"],["queen","Королева","XIII"],["king","Король","XIV"]],m1=[{id:"wands",label:"Жезлы",genitive:"Жезлов"},{id:"cups",label:"Кубки",genitive:"Кубков"},{id:"swords",label:"Мечи",genitive:"Мечей"},{id:"pentacles",label:"Пентакли",genitive:"Пентаклей"}],yv=Object.fromEntries(m1.flatMap(({id:u,genitive:f})=>d1.map(([d,s,m])=>[u+"-"+d,{number:m,name:s+" "+f}]))),v1=m1.map(({id:u,label:f})=>({id:u,label:f,cardIds:d1.map(([d])=>u+"-"+d)})),bv=["fool","magician","high-priestess","empress","emperor","hierophant","lovers","chariot","justice","hermit","wheel-of-fortune","strength","hanged-man","death","temperance","devil","tower","star","moon","sun","judgement","world"],Sv={paragraphs:["Woodcut Tarot воссоздаёт цветные гравюры парижских карт Жана Нобле XVII века. На числовых картах знаки масти образуют узор. В марсельском порядке Справедливость идёт под номером VIII, Сила под номером XI.","На картах Мечей с VI по X в наборе Woodcut Tarot видны перекрещённые жезлы. Эти рисунки и отнесение карт к Мечам сохранены в «Арканах»."],sources:[{label:"Оригинал Woodcut Tarot, CC0",href:"https://github.com/SONDLecT/woodcut-tarot/tree/e017dd5c8eb6991b53325f69c53acd9568d63201"},{label:"Колода Жана Нобле в каталоге BnF",href:"https://catalogue.bnf.fr/ark:/12148/cb43634904c"}]},xv={paragraphs:["Майк Коз создал Soimoi Tarot в 2025 году с помощью генеративной модели. На картах повторяются красные листья, фонари и звери на лесных тропах. В колоде Сила идёт под номером VIII, Справедливость под номером XI.","Для «Арканов» мы вписали иллюстрации в общую рамку, добавили номера и русские подписи, а обложку использовали как рубашку. Карты экспортированы в WebP."],sources:[{label:"Майк Коз (Mike Koz)",href:"https://koz.tv/"},{label:"Исходные изображения",href:"https://github.com/mixvlad/TarotCards/tree/840b84d012c6b74dc1634fa2d00d1b21f5b28093/tarot/soimoi/full"},{label:"Лицензия CC BY 4.0",href:"https://creativecommons.org/licenses/by/4.0/deed.ru"}]},jv={paragraphs:["Карты Таро, выпущенные вместе с кратким изданием этой работы, «Ключом к Таро», нарисовала и раскрасила мисс Памела Колман Смит. Думаю, они поразят красотой и замысла, и исполнения. За изменения в символике, отразившиеся в рисунках, отвечаю я один.","Что до младших арканов, то впервые в новое время, хотя и не впервые в истории, на них кроме знаков масти, обозначающих число, появились сюжетные рисунки. Эти рисунки передают гадательные значения, собранные из многих источников."],sources:[{href:"https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot",label:"А. Э. Уэйт, The Pictorial Key to the Tarot"},{href:"https://arcanebra.com/methodology/",label:"Источник иллюстраций Памелы Колман Смит"}]},zv={magician:{description:["Юноша в одеянии мага, с лицом божественного Аполлона, уверенной улыбкой и сияющими глазами. Над его головой таинственный знак Святого Духа и жизни, как бесконечный шнур в форме лежащей восьмёрки. Его пояс обвивает змей, словно пожирающий свой хвост. Это знакомый многим символ вечности, но здесь он означает прежде всего вечность того, что обретается в духе. Правой рукой Маг поднимает жезл к небу, левой указывает на землю. Этот двойной знак известен на высоких ступенях посвящения в Мистерии. Он означает нисхождение благодати, добродетели и света из высшего мира в низший. Весь образ говорит об обладании силами и дарами Духа и об их передаче. На столе перед Магом лежат знаки четырёх мастей Таро. Это стихии природной жизни, которые лежат перед адептом словно жетоны, и он распоряжается ими по своей воле. Внизу розы и лилии, flos campi и lilium convallium. Полевые цветы стали садовыми, как знак взращённого устремления. Карта означает божественное побуждение в человеке, отражающее Бога, и волю, которая обрела свободу в союзе с высшим. Это также единство личности на всех планах и, в высоком смысле, сосредоточенная мысль. О знаке жизни и его связи с числом восемь стоит вспомнить, что христианские гностики называли возрождение во Христе переходом в Огдоаду. Среди имён мистического числа вышний Иерусалим, земля, где текут молоко и мёд, Святой Дух и земля Господа. В мартинизме восемь — число Христа."],brief:"Умение, дипломатия, ловкость, тонкость. Болезнь, боль, потеря, бедствие, козни врагов. Уверенность в себе, воля. Сам спрашивающий, если это мужчина.",reversed:"Врач, Маг, психическое заболевание, позор, беспокойство."},"high-priestess":{description:["У её ног лунный серп, на голове рогатая диадема с шаром посередине, на груди большой солнечный крест. На свитке у неё в руках написано «Тора». Так обозначены высший Закон, Тайный Закон и второй смысл Слова. Мантия прикрывает часть свитка, потому что одно подразумевается, а другое произносится. Жрица сидит между белой и чёрной колоннами мистического Храма, J и B. За ней храмовая завеса с вышитыми пальмами и гранатами. Одежды струятся, ткань прозрачна, мантия напоминает мерцающий свет. Её называли оккультным знанием на пороге святилища Исиды, но она Тайная Церковь, дом Бога и человека. Она также олицетворяет второй брак Князя, который уже не от мира сего. Она духовная Невеста и Мать, дочь звёзд и вышнего Эдема. Она царица заимствованного света, и этот свет принадлежит всем. Она Луна, вскормленная молоком Вышней Матери.","В известном смысле она и сама Вышняя Мать, её светлое отражение. Как отражение она носит своё высшее и истиннейшее имя в символике: Шехина, пребывающая слава. По каббале Шехина есть вверху и внизу. В высшем мире её называют Биной, Вышним Разумением, свет которого отражается в эманациях ниже. В нижнем мире она Малхут. Этот мир здесь понимается как благословенное Царство, а благословляет его пребывающая в нём слава. В мистическом смысле Шехина — духовная невеста праведника. Когда он читает Закон, она открывает ему божественный смысл. В некоторых отношениях это высшая и святейшая карта старших арканов."],brief:"Тайны, загадка, пока ещё не открывшееся будущее. Если спрашивает мужчина, женщина, которая его интересует. Если спрашивает женщина, она сама. Молчание, упорство, тайна, мудрость, наука.",reversed:"Страсть, душевный или телесный пыл, самомнение, поверхностное знание."},empress:{description:["Величественная женщина в богатых одеждах восседает с царственным видом, словно дочь неба и земли. В её диадеме двенадцать звёзд, собранных вместе. На щите рядом с нею знак Венеры. Перед ней поспевают хлеба, а вдали падает вода. Её скипетр увенчан земным шаром. Она земной Эдем, земной рай и всё то, что обозначает видимое обиталище человека. Она не Царица Небесная, но остаётся прибежищем грешников, плодовитой матерью тысяч. В некоторых отношениях её верно называли желанием и его крыльями, женой, облечённой в солнце, славой мира и завесой Святая святых. Однако она не душа, уже обретшая крылья, если только всю символику не понимать иначе, непривычным образом. Прежде всего она всеобщее плодородие и внешний смысл Слова. Это ясно: человек не получил послания столь прямого, как то, которое несёт женщина. Но его толкования она сама не несёт.","В другом ряду представлений Императрица означает врата, через которые входят в эту жизнь, как в сад Венеры. Путь из него к тому, что лежит за его пределами, знает Верховная Жрица. Она сообщает эту тайну избранным. Большинство прежних толкований расходятся с символикой карты, например её отождествление со Словом, божественной природой или Триадой."],brief:"Плодородие, действие, инициатива, долголетие. Неизвестное, тайное, а также трудности, сомнение, неведение.",reversed:"Свет, истина, прояснение запутанных дел, всеобщее ликование. По другому толкованию, колебания."},emperor:{description:["Его скипетр подобен кресту с петлёй, а в левой руке он держит земной шар. Он — коронованный монарх, властный, величественный, восседающий на троне, на подлокотниках которого изображены бараньи головы. Он воплощает власть, которая действует и осуществляет задуманное. Здесь земное могущество наделено высшими из своих природных признаков. Иногда его изображают сидящим на кубическом камне, что, однако, вносит путаницу в некоторые вопросы. Он — мужественная сила, на которую откликается Императрица, и в этом смысле он стремится снять Завесу Исиды. Тем не менее, она остается нетронутой Девой.","Следует понимать, что эта карта и карта Императрицы не совсем точно отражают супружескую жизнь, хотя намёк на неё есть. На первый взгляд, как я уже говорил, они изображают мирских правителей на престолах. Над ними угадывается иное присутствие. Обе фигуры, особенно мужская, означают и высшую царственную власть, восседающую на престоле разума. В этом заключается господство мысли, а не животного мира. Обе личности, по-своему, «полны необычного опыта», но в них нет сознательной мудрости, черпаемой из высшего мира. Император описывался как (а) воплощённая воля, но это лишь одно из ее применений, и (б) как выражение потенциальных возможностей, содержащихся в Абсолютном Существе — но это фантазия."],brief:"Устойчивость, могущество, защита, осуществление замысла. Влиятельный человек. Помощь, рассудок, убеждённость, а также власть и воля.",reversed:"Благожелательность, сострадание, доверие. Смятение врагов, помехи, незрелость."},hierophant:{description:["Он носит тройную корону и восседает между двумя колоннами, но это не те колонны Храма, который охраняет Верховная Жрица. В левой руке он держит скипетр, оканчивающийся тройным крестом, а правой рукой подает известный церковный знак, называемый знаком эзотеризма, различающий явную и скрытую часть учения. Верховная Жрица, примечательно, такого знака не делает. У его ног лежат скрещенные ключи, и два священнослужителя в альбах преклоняют перед ним колени. Его обычно называли Папой, но это лишь частный случай того сана, который он олицетворяет. Он — правящая сила внешней религии, так же как Верховная Жрица — гений тайной власти, скрытой от мира. Почти все толкователи прискорбно исказили значение карты. Гранд Ориент верно говорит, что Иерофант — это власть ключей, экзотерическая ортодоксальная доктрина и внешняя сторона жизни, ведущая к этой доктрине. Но он, конечно, не является князем оккультной доктрины, как предположил другой комментатор.","Он скорее олицетворяет всю полноту богословия, когда то обрело предельно жёсткую форму. Но он также символизирует всё праведное и священное в явном мире. В этом качестве через него нисходит благодать в мире установлений, отличном от мира Природы. Он ведёт человечество к спасению. Он есть порядок и глава признанной иерархии, которая является отражением другого, более великого иерархического порядка. Но может случиться так, что понтифик забудет значение своего сана и начнёт действовать так, словно всё, на что указывает его символ, заключено в нём самом. Он не является, как считалось, философией, за исключением теологической стороны. Он не вдохновение. И он не религия, хотя и способ ее выражения."],brief:"Брак, союз, плен, подневольное служение. По другому толкованию, милосердие и доброта. Вдохновение. Мужчина, к которому спрашивающий обращается за помощью.",reversed:"Общество, взаимопонимание, согласие, чрезмерная доброта, слабость."},lovers:{description:["Солнце сияет в зените, а под ним — огромная крылатая фигура, простирающая руки и ниспосылающая силы. На переднем плане две человеческие фигуры, мужская и женская, обнажённые друг перед другом, словно Адам и Ева, впервые вступившие в рай земного тела. Позади мужчины — Древо Жизни, приносящее двенадцать плодов, а за женщиной — Древо Познания Добра и Зла. Змея обвивает его. Фигуры символизируют молодость, девственность, невинность и любовь до того, как она будет осквернена грубыми материальными желаниями. Во всей своей простоте это карта человеческой любви, представленная здесь как часть пути, истины и жизни. Возвращаясь к первоначальному смыслу, этот образ заменяет старую карту брака, которую я описал ранее, и более поздние нелепые варианты, изображавшие человека между пороком и добродетелью. В очень высоком смысле карта представляет собой тайну Завета и Субботы.","В отношении женщины предполагается, что она означает влечение к чувственной жизни, несущей в себе идею грехопадения человека, но в ней скорее действует тайный закон Провидения, чем воля сознательной соблазнительницы. Через падение, которое ей вменяют, мужчина в итоге восстанет и лишь благодаря ей обретёт полноту. Так карта по-своему приоткрывает великую тайну женственности. Старые значения по необходимости распадаются вместе со старыми изображениями, но даже будучи интерпретациями последних, некоторые из них были банальными, а другие искажали символику."],brief:"Влечение, любовь, красота, преодоление испытаний.",reversed:"Неудача, глупые замыслы. По другому толкованию, несостоявшийся брак и всевозможные неурядицы."},chariot:{description:["Прямая, царственная фигура с обнажённым мечом, в общих чертах соответствующая традиционному описанию из первой части. На плечах героя-победителя, по замыслу, Урим и Туммим. Он взял пленника. Он воплощает победу на всех планах: в мысли, науке, прогрессе и некоторых испытаниях посвящения. Так он ответил на загадку Сфинкса. Поэтому я принял вариант Элифаса Леви: колесницу влекут два сфинкса. Прежде всего это победа ума.","Загадка Сфинкса касается тайны Природы. На вопрос о мире Благодати возничий ответить не мог бы. Его победы относятся к явному, внешнему миру. Даже обретя свободу, он может остаться в плену логического рассудка. Испытания посвящения, пройденные им с торжеством, следует понимать в телесном или рассудочном смысле. Дойди он до колонн Храма, между которыми сидит Верховная Жрица, он не смог бы ни раскрыть свиток Торы, ни ответить на её вопрос. Он не принадлежит ни к царскому роду, ни к священству."],brief:"Помощь, провидение. Также война, триумф, самонадеянность, месть, беда.",reversed:"Бунт, ссора, спор, тяжба, поражение."},strength:{description:["Женщина смыкает пасть льва. Над её головой тот же знак жизни, который мы видели на карте Иерофанта. Рисунок отличается от обычного тем, что благая сила женщины уже подчинила льва. Теперь его ведут на цепочке из цветов. По причинам, которые я считаю достаточными, я поменял эту карту местами со Справедливостью, которой обычно присваивают восьмой номер. Для читателя эта перестановка ничего существенного не меняет, поэтому объяснять её незачем. В одном из высших своих проявлений стойкость связана с божественной тайной единения. Эта добродетель действует на всех планах и берёт для своей символики черты каждого из них. Она связана также с незапятнанной невинностью и силой, которая живёт в созерцании.","Эти высшие значения выводятся из рисунка, и я не утверждаю, что они лежат на поверхности. Скрытый намёк на них в цепочке цветов. Среди прочего она означает благое иго и лёгкое бремя божественного Закона, когда его принимают всем сердцем. Карту связывали с уверенностью в себе, но здесь речь об уверенности тех, чья сила в Боге и кто нашёл в Нём прибежище. В одном из толкований лев означает страсти, а та, которую зовут Силой, — высшую природу, обретающую свободу. Она ступала по аспиду и василиску, попирала льва и дракона."],brief:"Сила, энергия, действие, смелость, великодушие. Также полный успех и почести.",reversed:"Деспотизм, злоупотребление властью, слабость, раздор, иногда даже позор."},hermit:{description:["Отличие от традиционных моделей на этой карте состоит только в том, что фонарь не прикрыт краем плаща того, кто его держит, который сочетает в себе идею Ветхого Днями со Светом Мира. В фонаре сияет звезда. Я сказал, что это карта достижений, и смысл этот развивает фигура, которая высоко держит свой светоч. Следовательно, Отшельник не святой мудрец, каким его считал Кур де Жебелен, не человек, ищущим истину и справедливость. Он также не является, как предполагает более позднее объяснение, особым примером опыта. Его маяк намекает: «Там, где я, можешь быть и ты».","Далее, эта карта понимается совершенно неправильно, когда она связана с идеей оккультной изоляции, как защиты личного магнетизма от примесей. Это одна из фривольных интерпретаций, которыми мы обязаны Элифасу Леви. Она была принята французским Орденом Мартинизма, и некоторые из нас слышали многое о Безмолвной и Неизвестной Философии, укрытой под его плащом от непосвящённых. В истинном мартинизме имя «Неизвестный философ» имело другой смысл. Оно относилось не к намеренному сокрытию Установленных Тайн и тем более к их заменителям, а, как и сама карта, к истине о том, что Божественные Тайны обеспечивают собственную защиту от тех, кто не подготовлен."],brief:"Благоразумие, осмотрительность. Также, и в особенности, предательство, притворство, плутовство, порочность.",reversed:"Сокрытие, маскировка, расчёт, страх, необоснованная осторожность."},"wheel-of-fortune":{description:["В этом символе я снова последовал реконструкции Элифаса Леви, который предложил несколько вариантов. Как я уже говорил, законно использовать египетскую символику, когда она служит нашей цели, при условии, что в ней не подразумевается никакая теория происхождения. Однако я представил Тифона в его змеиной форме. Символика, конечно, не исключительно египетская, поскольку четыре живых существа Иезекииля занимают углы карты, а само колесо следует другим указаниям Леви в отношении видения Иезекииля, иллюстрирующего конкретный Ключ Таро. И у французского оккультиста, и на рисунке колесо означает вечное движение изменчивой вселенной и течение человеческой жизни. Сфинкс означает равновесие посреди этого движения. На колесе начертано ROTA, переложение слова Tarot, вперемежку с буквами божественного имени, чтобы показать, что Провидение подразумевается во всем. Но это божественный замысел изнутри. Тот же замысел извне выражают четыре живых существа. Иногда сфинкса изображают лежащим на пьедестале наверху, что искажает символизм, сводя на нет основную идею стабильности среди движения.","За общим представлением, выраженным в символе, лежит отрицание случая и рока, который за ним видят. Можно добавить, что со времен Леви оккультные объяснения этой карты носят — даже для самого оккультизма — исключительно бессмысленный характер. Говорят, что оно означает принцип, плодовитость, мужественную честь, правящую власть и т. д. Результаты обычного гадания на их собственном уровне лучше, чем эти."],brief:"Судьба, везение, успех, возвышение, удача, счастье.",reversed:"Увеличение, изобилие, избыток."},justice:{description:["Поскольку эта карта следует традиционному символизму и несет в себе, прежде всего, очевидные значения, о ней мало что можно сказать, кроме нескольких соображений, собранных в первой части, к которой я и отсылаю читателя.","Однако можно заметить, что фигура восседает между колоннами, как Верховная Жрица, и по этой причине кажется желательным указать, что нравственный принцип, воздающий каждому по его делам — хотя он, конечно, находится в строгой аналогии с высшими вещами — отличается по своей сути от духовной справедливости, заключённой в идее избрания. Последнее принадлежит к таинственному порядку Провидения, благодаря которому у некоторых людей может возникнуть идея посвящения высшим вещам. Действие этого подобно дыханию Духа там, где он пожелает, и у нас нет ни правил, по которым можно судить об этом, ни оснований это объяснить. Так же обстоит дело с дарами фей и высокими дарами поэта: мы имеем их или не имеем, и их присутствие является такой же загадкой, как и их отсутствие. Однако ни одна из альтернатив не затрагивает Закон Справедливости. Наконец, колонны Справедливости открываются в один мир, а столпы Верховной Жрицы — в другой."],brief:"Беспристрастие, правота, порядочность, исполнение закона и победа правой стороны в суде.",reversed:"Закон во всех его аспектах, юридические сложности, фанатизм, предвзятость, чрезмерная строгость."},"hanged-man":{description:["Виселица, на которой он подвешен, образует тау-крест, а положение ног фигуры образует крест филфот. Над головой кажущегося мученика виден нимб. Заметьте три вещи. Древо жертвы живое, на нём есть листья. Лицо выражает глубокое упоение, а не страдание. Вся фигура говорит о приостановленной жизни, именно о жизни, а не о смерти. Это карта глубокого значения, но все значение скрыто. Один из издателей предполагает, что Элифас Леви не знал смысла карты. Это несомненно, как и то, что его не знал сам издатель. Ее ошибочно называли картой мученичества, картой благоразумия, картой Великого Дела, картой долга. Но мы можем перебрать все опубликованные толкования и найти одну суету. Со своей стороны я скажу очень просто, что оно выражает в одном из своих аспектов отношение между Божественным и Вселенной.","Тот, кто сможет понять, что история его высшей природы заключена в этом символизме, получит намеки на возможное великое пробуждение и узнает, что за священной тайной смерти следует славная тайна воскресения."],brief:"Мудрость, осмотрительность, проницательность, испытания, жертва, интуиция, гадание, пророчество.",reversed:"Эгоизм, толпа, государство как единое целое."},death:{description:["Завеса или маска жизни сохраняется через перемену, трансформации и переходе от низшего к высшему, и в исправленном Таро это более точно представлено одним из апокалиптических видений, чем грубым представлением о скелете с косой. За этим образом открывается целый мир восхождения духа. Таинственный всадник движется медленно, неся черное знамя, украшенное Мистической розой, символизирующей жизнь. Между двумя столбами на краю горизонта сияет солнце бессмертия. У всадника нет видимого оружия, но перед ним падают король, ребенок и девушка, а прелат со сложенными руками ожидает своего конца.","Нет необходимости указывать, что намёк на смерть, которое я сделал в связи с предыдущей картой, конечно, следует понимать мистически, но здесь речь о другом. Естественный переход человека на следующую стадию его бытия либо является, либо может быть одной из форм его прогресса, но редкое и почти неведомое людям вступление в мистическую смерть ещё при жизни меняет саму форму сознания и переход в состояние, к которому обычная смерть не является ни путем, ни вратами. Существующие оккультные объяснения 13-й карты в целом лучше обычных: возрождение, созидание, предназначение, обновление и прочее."],brief:"Конец, смертность, разрушение, тление. Для мужчины также потеря благодетеля, для женщины многочисленные неурядицы, для незамужней девушки расстройство брачных планов.",reversed:"Инерция, сон, летаргия, оцепенение, лунатизм. Крушение надежды."},temperance:{description:["Крылатый ангел со знаком солнца на лбу, квадратом и треугольником семерицы на груди. Я говорю о нём в мужском роде, но у этой фигуры нет пола. Считается, что ангел переливает из чаши в чашу сущности жизни. Одной ногой он стоит на земле, другой в воде. Так показана природа этих сущностей. Прямая тропа ведёт к высотам у горизонта. Над ними разлит сильный свет, в котором едва различима корона. В этом заключена часть тайны вечной жизни, насколько она доступна человеку в его воплощении. Здесь я оставил в стороне все обычные эмблемы.","То же относится к привычным значениям, таким как смена времён года, вечное движение жизни и даже сочетание идей. Неверно считать фигуру гением солнца, хотя она подобна солнечному свету, явленному в третьей части человеческой триады. Имя «Умеренность» дано в переносном смысле. Когда то, что она обозначает, начинает править нашим сознанием, оно умеряет, соединяет и согласует душевное и телесное. Под этим началом разуму отчасти открывается, откуда мы пришли и куда идём."],brief:"Экономность, умеренность, бережливость, распорядительность, умение приноровиться.",reversed:"Дела, связанные с церквями, религиями, сектами и священством, иногда даже со священником, который обвенчает спрашивающего. Также разлад, неудачные сочетания и столкновение интересов."},devil:{description:["Рисунок сводит воедино нескольких мотивов, упомянутых в первой части. Рогатый козёл Мендеса с крыльями, как у летучей мыши, стоит на алтаре. Под ложечкой у него знак Меркурия. Он поднял и вытянул правую руку. Жест обратен благословению Иерофанта на пятой карте. В левой руке большой пылающий факел, обращенный к земле. На лбу перевернутая пентаграмма. Перед алтарем находится кольцо, от которого к шеям двух фигур, мужчины и женщины, тянутся две цепи. Они соответствуют фигурам на пятой карте и напоминают Адама и Еву после грехопадения. В этом образ оков и неумолимости материальной жизни.","Хвосты у фигур выдают животное начало. В их лицах читается человеческий разум, и стоящий над ними не будет их господином навеки. Даже сейчас он также является рабом, поддерживаемым злом, которое находится в нем, и слепым к свободе служения. С большим, чем обычно, пренебрежением к искусствам, которые он якобы уважал и интерпретировал как мастер в них, Элифас Леви утверждает, что фигура Бафомета — это оккультная наука и магия. Другой комментатор говорит, что в Божественном мире оно означает предопределение, но в том мире нет соответствия с тем, что в нижнем мире принадлежит животному началу. На самом деле это означает Обитателя Порога вне Мистического Сада, когда оттуда изгоняются те, кто вкусил запретный плод."],brief:"Опустошение, насилие, неистовство, чрезвычайные усилия, сила, рок. Предначертанное, которое само по себе ещё не зло.",reversed:"Злой рок, слабость, мелочность, слепота."},tower:{description:["Оккультные объяснения, прилагаемые к этой карте, скудны и по большей части сбивают с толку. Бесполезно указывать, что оно изображает разрушение во всех его аспектах, поскольку оно несет эту очевидность на поверхности. Далее говорится, что в ней содержится первый намек на материальное здание, но я не думаю, что Башня более или менее материальна, чем колонны, с которыми мы встречались в трех предыдущих случаях. Я не вижу ничего, что могло бы оправдать Папюса в предположении, что это буквальное падение Адама, но есть больше в пользу его альтернативы — то, что она означает материализацию духовного слова. Библиограф Христианин воображает, что это падение ума, стремящегося проникнуть в тайну Божию. Я скорее согласен с Гранд Ориентом в том, что это разрушение Дома Жизни, когда зло возобладает в нем, и, прежде всего, это крушение Дома Учения. Однако я понимаю, что речь идет о Доме Лжи. Карта также наглядно передаёт старую истину о том, что «если Господь не созиждет дома, напрасно трудятся строящие его».","В каком-то смысле катастрофа является отражением предыдущей карты, но не со стороны той символики, которую я пытался в ней указать. Вернее, это вопрос аналогии. Один связан с падением в материальное и животное состояние, тогда как другой означает разрушение на интеллектуальной стороне. В Башне видели кару за гордыню и гибель разума, дерзнувшего проникнуть в тайну Бога. Но ни одно из этих толкований не объясняет двух людей, которые терпят бедствие. Один олицетворяет утратившее силу буквальное слово, другой — его ложное толкование. В еще более глубоком смысле это может также означать конец одного из порядков мироустройства, но здесь нет возможности рассмотреть этот сложный вопрос."],brief:"Несчастье, бедственное положение, нищета, невзгоды, бедствие, позор, обман, разорение. Прежде всего это карта непредвиденной катастрофы.",reversed:"По одному толкованию, то же, но в меньшей степени. Также угнетение, заключение, тирания."},star:{description:["Большая сияющая восьмилучевая звезда, окруженная семью меньшими звездами, тоже восьмилучевыми. Женская фигура на переднем плане полностью обнажена. Ее левое колено стоит на земле, а правая ступня — на воде. Она льет Воду Жизни из двух огромных кувшинов, орошая море и сушу. Позади нее возвышается холм, а справа куст или дерево, на которое садится птица. Фигура выражает вечную молодость и красоту. Это пламенеющая звезда масонской символики, смысл которой там исказился. Женщина передаёт живому миру саму сущность небес и стихий. Было справедливо сказано, что девизами этой карты являются «Воды жизни даются даром» и «Дары Духа».","Если свести вместе несколько невнятных толкований, это карта надежды. В других толкованиях ей приписывали бессмертие и внутренний свет. Большинству сведущих людей в ней откроется образ явленной Истины в её бессмертной красоте, изливающей на воды души часть своего бесценного достояния. Но она Великая Мать в каббалистической сефире Бина, Вышнем Разумении. Она передаёт сефирот ниже столько, сколько они способны от неё принять."],brief:"Потеря, кража, лишение, покинутость. По другому толкованию, надежда и светлые перспективы.",reversed:"Высокомерие, надменность, бессилие."},moon:{description:["На этой карте, в отличие от некоторых традиционных образцов, луна растёт на так называемой стороне милосердия, справа от зрителя. У неё шестнадцать главных и шестнадцать второстепенных лучей. Карта изображает жизнь воображения, обособленную от жизни духа. Тропа между башнями ведёт в неизвестность. Собака и волк олицетворяют страхи природного ума перед этим выходом, когда путь освещает один лишь отражённый свет.","Сказанное о свете открывает другой смысл рисунка. Свет разума отражённый, а за его пределами лежит тайна, которой он не может открыть. Он освещает нашу животную природу. Внизу она предстаёт в образе собаки, волка и того, что поднимается из глубины. Это безымянное, отвратительное влечение, стоящее ниже свирепого зверя. Оно стремится обнаружить себя, выползая из воды на сушу, но обычно погружается обратно. Лик разума спокойно смотрит на волнение внизу. Падает роса мысли, и звучит слово «Умолкни, перестань». Быть может, животная природа успокоится, а бездна перестанет порождать образы."],brief:"Скрытые враги, опасность, клевета, тьма, ужас, обман, оккультные силы, ошибка.",reversed:"Неустойчивость, непостоянство, молчание, обман и ошибки в меньшей степени."},sun:{description:["Обнажённый ребёнок на белом коне с красным знаменем, как уже было сказано, лучше всего передаёт символику карты. Это удел сверхъестественного Востока и великого святого света. Свет идёт впереди нескончаемого шествия людей, покидающих ограждённый сад чувственной жизни и направляющихся домой. Так карта означает переход от явного света этого мира, который олицетворяет славное земное солнце, к свету грядущего мира. Он идёт впереди устремления, и его образ — сердце ребёнка.","Последняя мысль помогает увидеть другую сторону символики. Здесь солнце означает сознание в духе, прямой свет в отличие от отражённого. Человечество воплощено в образе малого ребёнка. Он ребёнок по простоте и невинности, понимаемой как мудрость. В простоте на нём печать Природы и Искусства, в невинности он означает восстановленный мир. Когда познающий себя дух восходит в сознании над природным умом, обновлённый ум приводит животную природу в полное согласие с ним."],brief:"Материальное счастье, удачный брак, довольство.",reversed:"То же, но в меньшей мере."},judgement:{description:["Я уже говорил, что этот символ по существу неизменен во всех колодах Таро, или, по крайней мере, вариации не меняют его характера. Великий ангел здесь окутан облаками, но он трубит, и на знамени его трубы, как обычно, изображён крест. Мертвые восстают из своих могил: женщина справа, мужчина слева, а между ними их ребенок, повернутый спиной. Но на этой карте воскресают больше трёх человек, и было сочтено целесообразным сделать этот вариант, чтобы показать, чего не хватает существующим толкованиям. Следует отметить, что в позах всех фигур читаются изумление, преклонение и восторг. Карта знаменует завершение великого дела преображения в ответ на зов свыше, который человек слышит внутри себя и на который отвечает изнутри.","В этом намёк на смысл, о котором я здесь не могу сказать больше. Что в нас звучит, словно труба, и все низшее в нашей природе поднимается в ответ — почти мгновенно, почти в одно мгновение ока? Пусть карта продолжает изображать для тех, кто не видит дальше, Страшный суд и воскресение в естественном теле. Но пусть те, кто наделён внутренним зрением, смотрят и делают открытия. Они поймут, что в прошлом ее действительно называли картой вечной жизни, и по этой причине ее можно сравнить с той, что проходит под именем Умеренности."],brief:"Перемена положения, обновление, исход. По другому толкованию, полная потеря из-за судебной тяжбы.",reversed:"Слабость, малодушие, простодушие. Также обдумывание, решение, приговор."},fool:{description:["Лёгким шагом, словно земля и её путы почти не могут его удержать, юноша в роскошных одеждах доходит до края пропасти высоко в горах. Он всматривается в синюю даль, скорее в простор неба, чем в открывшийся внизу вид. В его позе ещё читается порыв вперёд, хотя в это мгновение он замер. Пёс всё ещё скачет. Край обрыва его не страшит, словно ангелы готовы подхватить его, случись ему шагнуть в бездну. В его лице ум и мечтательное ожидание. В одной руке роза, в другой дорогой жезл, с которого за правым плечом свисает затейливо расшитая сума. Он принц иного мира, странствующий по этому, в сиянии утра и на пронзительном ветру. Солнце за его спиной знает, откуда он пришёл, куда идёт и как спустя много дней вернётся другой дорогой. Он дух, ищущий опыта. В этой карте сходятся многие знаки Мистерий посвящения. По веским причинам она переворачивает прежние путаные объяснения.","В своём руководстве по картомантии Гранд Ориент предположил, какую роль Мистический Шут может играть в его способе высшего гадания. Чтобы эта роль раскрылась, возможно, нужны дары выше обычных. Мы увидим, как карты ведут себя в обычном гадании. Для способного понять это послужит примером и без того очевидной мысли: старшим арканам изначально не было места в этой игре с психикой, где карты служат фишками и предлогом. Об обстоятельствах её возникновения мы, однако, знаем мало. В традиционных толкованиях Шут означает плоть и чувственную жизнь. С особой насмешкой его когда-то называли алхимиком, поскольку он изображал безумие в самой безумной его стадии."],brief:"Безрассудство, мания, расточительность, опьянение, бред, исступление, разоблачение.",reversed:"Небрежность, отсутствие, раздача, беспечность, апатия, ничтожность, тщеславие."},world:{description:["Рисунок этого последнего послания старших арканов неизменен, да и не может измениться. Его более глубокий смысл я уже отчасти изложил. Оно представляет также совершенство и конец Космоса, его сокровенную тайну, восторг вселенной, осознающей себя в Боге. Это далее состояние души в сознании Божественного Видения, отражённого от духа, познающего себя. Но эти значения совместимы с тем, что я сказал о материальной стороне.","В отношении макрокосма карта имеет несколько смыслов. Среди них состояние восстановленного мира, когда закон проявления должен быть доведен до высшей степени естественного совершенства. Но, возможно, в большей степени это история прошлого, относящаяся к тому дню, когда было объявлено, что все хорошо, когда утренние звезды пели вместе и все сыны Божии восклицали от радости. Одно из худших объяснений этого состоит в том, что эта фигура символизирует Мага, когда он достиг высшей степени посвящения. По другому толкованию это абсолют, что смешно. Говорят, что эта фигура означает Истину, которую, однако, правильнее отнести к семнадцатой карте. Наконец, его называли Венцом магов."],brief:"Верный успех, вознаграждение, путешествие, путь, эмиграция, бегство, перемена места.",reversed:"Инерция, неподвижность, застой, постоянство."},"wands-king":{brief:"Смуглый мужчина, дружелюбный сельский житель, обычно женатый, честный и добросовестный. Карта всегда означает честность. Она может предвещать весть о неожиданном наследстве, которое вскоре достанется спрашивающему.",reversed:"Добрый, но суровый. Строгий, но терпимый.",additional:"В целом благоприятное значение. Возможен удачный брак.",additionalReversed:"Совет, которому следует последовать."},"wands-queen":{brief:"Смуглая женщина из сельской местности, дружелюбная, целомудренная, любящая, благородная. Если соседняя карта означает мужчину, королева благосклонна к нему. Если она означает женщину, королева проявляет интерес к спрашивающему. Также любовь к деньгам или некоторый успех в делах.",reversed:"Добрая, бережливая, отзывчивая, готовая помочь. В некоторых позициях и рядом с картами сходного смысла может означать противодействие, ревность, даже обман и неверность.",additional:"Хороший урожай, что можно понимать по-разному.",additionalReversed:"Доброжелательность к спрашивающему без возможности её проявить."},"wands-knight":{brief:"Отъезд, отсутствие, бегство, эмиграция. Смуглый дружелюбный юноша. Смена места жительства.",reversed:"Разрыв, разделение, перерыв, разлад.",additional:"Плохая карта. По некоторым толкованиям, отчуждение.",additionalReversed:"Для женщины брак, который, вероятно, расстроится."},"wands-page":{brief:"Смуглый юноша, верный человек, возлюбленный, посланник, почтальон. Если рядом карта мужчины, паж скажет о нём доброе слово. Если следом идёт Паж Кубков, он опасный соперник. Пажу присущи главные свойства его масти. Он может означать вести о семье.",reversed:"Рассказы, объявления, дурные вести. Также нерешительность и связанная с нею непостоянность.",additional:"Юноша из знатной семьи ищет девушку.",additionalReversed:"Плохие новости."},"wands-ten":{brief:"У карты много значений, и некоторые толкования несовместимы. Я оставлю в стороне то, которое связывает карту с честью и добросовестностью. Основное значение карты состоит в том, что на человека давит бремя. Она означает также удачу, выгоду и всякий успех, и тогда речь о бремени, которое они налагают. Карта говорит и о притворстве, маскировке, вероломстве. Место, к которому идёт человек, может пострадать от жезлов, которые он несёт. Если следом идёт Девятка Мечей, успех сойдёт на нет, а если речь о тяжбе, проигрыш неизбежен.",reversed:"Противоречия, трудности, интриги и тому подобное.",additional:"Трудности и противоречия, если рядом хорошая карта."},"wands-nine":{brief:"Карта означает силу в противостоянии. При нападении человек смело встретит натиск. По его сложению видно, что он может оказаться грозным противником. С этим основным значением связаны задержка, приостановка и перенос на другой срок.",reversed:"Препятствия, невзгоды, бедствия.",additional:"В общем, плохая карта."},"wands-eight":{brief:"Деятельность в начинаниях и её ход, быстрота гонца. Сильная поспешность, большая надежда, стремление к цели, сулящей верное счастье. Вообще всё, что находится в движении. Также стрелы любви.",reversed:"Стрелы ревности, внутренний разлад, угрызения совести, ссоры. Для состоящих в браке также домашние споры.",additional:"Домашние споры у человека, состоящего в браке."},"wands-seven":{brief:"Карта отваги. На первый взгляд шестеро нападают на одного, но у него преимущество. В области мысли карта означает обсуждение и словесную борьбу. В делах она означает переговоры, торговую войну, обмен и соперничество. Это также карта успеха, поскольку боец стоит на вершине и враги могут до него не добраться.",reversed:"Растерянность, смущение, тревога. Это также предостережение от нерешительности.",additional:"Смуглый ребёнок."},"wands-six":{brief:"Рисунок допускает несколько значений. Сразу виден торжествующий победитель. Карта может означать и важную весть, какую торжественно доставил бы королевский гонец. Это ожидание, увенчанное исполнением желания, венец надежды и тому подобное.",reversed:"Тревога и страх, словно у ворот стоит победивший враг. Предательство и неверность, словно ворота открывают врагу. Также отсрочка без определённого срока.",additional:"Слуги могут потерять доверие своих хозяев. Девушку может предать друг.",additionalReversed:"Исполнение надежды, которого долго ждали."},"wands-five":{brief:"Подражание, например притворная схватка. Также напряжённое соперничество и борьба за богатство и удачу. Так карта связана с борьбой за место в жизни. Отсюда толкования, связывающие её с золотом, прибылью и роскошью.",reversed:"Судебные разбирательства, споры, обман, противоречия.",additional:"Успех в финансовых спекуляциях.",additionalReversed:"Ссоры можно обратить в свою пользу."},"wands-four":{brief:"На этот раз значения почти на поверхности. Сельская жизнь, убежище, подобие семейного праздника урожая, покой, согласие, гармония, процветание, мир и их совершенный плод.",reversed:"Значение остаётся прежним. Процветание, приумножение, счастье, красота, убранство.",additional:"Неожиданная удача.",additionalReversed:"У замужней женщины будут красивые дети."},"wands-three":{brief:"Он олицетворяет прочную силу, предприимчивость, усилия, торговлю, деловые начинания и открытия. По морю плывут его корабли с его товаром. Карта означает также умелое сотрудничество в делах, будто богатый купец с другого берега глядит на ваш и готов вам помочь.",reversed:"Конец неприятностям, приостановка или прекращение невзгод, тяжелого труда и разочарований.",additional:"Очень хорошая карта. Сотрудничество пойдёт на пользу начинанию."},"wands-two":{brief:"Эти два толкования непримиримы. Одно говорит о богатстве, удаче и великолепии, другое о телесных страданиях, болезни, досаде, печали и унижении. Рисунок подсказывает одно толкование. Властитель оглядывает свои владения и переводит взгляд на земной шар. В этом угадываются недуг, унижение и печаль Александра среди всех богатств мира.",reversed:"Неожиданность, удивление, очарование, волнение, беда, страх.",additional:"Девушку могут ждать мелкие разочарования."},"wands-ace":{brief:"Творчество, изобретение, предприимчивость и силы, которые к ним ведут. Принцип, начало, источник. Рождение, семья, происхождение и, в известном смысле, мужская сила, которая за ними стоит. Начало предприятий. По другому толкованию, деньги, состояние, наследство.",reversed:"Падение, упадок, разорение, гибель, погибель. Также некоторая омрачённая радость.",additional:"Бедствия всех видов.",additionalReversed:"Знак рождения."},"cups-king":{brief:"Светловолосый мужчина, деловой человек, юрист или богослов. Он ответственный и готов оказать услугу спрашивающему. Также справедливость, искусство и наука, включая тех, кто занимается наукой, правом и искусством. Творческий ум.",reversed:"Нечестный, двуличный мужчина. Плутовство, поборы, несправедливость, порок, скандал, грабёж, значительные потери.",additional:"Остерегайтесь недоброжелательства человека высокого положения и лицемерия того, кто только притворяется, что помогает.",additionalReversed:"Потеря."},"cups-queen":{brief:"Добрая, светловолосая, честная и преданная женщина, которая окажет услугу спрашивающему. Любящий ум, а оттого и дар видеть. Успех, счастье, удовольствие, а также мудрость и добродетель. Идеальная супруга и хорошая мать.",reversed:"Толкования расходятся. Это может быть добрая женщина или видная женщина, которой нельзя доверять. Также порочная женщина, порок, бесчестие, разврат.",additional:"Иногда означает женщину неоднозначного нрава.",additionalReversed:"Для мужчины брак с богатой невестой, для женщины брак с человеком высокого положения."},"cups-knight":{brief:"Прибытие, приближение, иногда приближение гонца. Попытки сблизиться, предложение, манера держаться, приглашение, побуждение.",reversed:"Обман, уловка, изощрённость, плутовство, двуличие, мошенничество.",additional:"Визит друга, который неожиданно принесёт спрашивающему деньги.",additionalReversed:"Нарушение порядка."},"cups-page":{brief:"Светловолосый юноша, готовый помочь. Спрашивающий будет с ним связан. Прилежный юноша. Новости, послание, усердие, размышление, созерцание. Те же качества могут относиться к делам.",reversed:"Вкус, склонность, привязанность, соблазнение, обман, хитрость.",additional:"Доброе предзнаменование. Также юноша, которому не везёт в любви.",additionalReversed:"Препятствия всех видов."},"cups-ten":{brief:"Довольство и покой всего сердца, совершенство этого покоя, а также совершенство человеческой любви и дружбы. Рядом с несколькими фигурными картами означает человека, который взял на себя заботу об интересах спрашивающего. Также город, деревня или страна, где живёт спрашивающий.",reversed:"Покой лживого сердца, негодование, насилие.",additional:"Для мужчины, задающего вопрос, удачный брак, который превзойдёт его ожидания.",additionalReversed:"Печаль, а также серьёзная ссора."},"cups-nine":{brief:"Согласие, довольство, хорошее самочувствие. Также победа, успех, преимущество. Удовлетворение для спрашивающего или для того, кому гадают.",reversed:"Истина, верность, свобода. В других толкованиях также ошибки, несовершенства и тому подобное.",additional:"Хорошее предзнаменование для военных.",additionalReversed:"Удачные сделки."},"cups-eight":{brief:"На первый взгляд карта говорит сама за себя. Есть и прямо противоположные толкования, в которых она означает радость, кротость, робость, честь и скромность. На практике карта обычно говорит об упадке дела или о том, что дело, которое считали важным, на самом деле мало значит и к добру, и к худу.",reversed:"Великая радость, счастье, пиршество.",additional:"Брак со светловолосой женщиной.",additionalReversed:"Полное удовлетворение."},"cups-seven":{brief:"Дары фей, образы размышления, чувств и воображения, то, что видно в зеркале созерцания. Возможен некоторый успех в этой области, но о чём-либо прочном или существенном речь не идёт.",reversed:"Желание, воля, решимость, проект.",additional:"Светловолосый ребёнок. Идея, замысел, решимость, движение.",additionalReversed:"Успех, если рядом Тройка Кубков."},"cups-six":{brief:"Карта прошлого и воспоминаний, например о детстве. Счастье и удовольствие, которые приходят из прошлого. Исчезнувшие вещи. Другое толкование меняет смысл на противоположный. Оно говорит о новых отношениях, новых знаниях и новом окружении, а дети тогда резвятся в незнакомом месте.",reversed:"Будущее, обновление, то, что вскоре случится.",additional:"Приятные воспоминания.",additionalReversed:"Скорое получение наследства."},"cups-five":{brief:"Карта потери, при которой кое-что уцелело. Три кубка утрачены, а два остались. Наследование, родовое имущество или передача имущества, которые не оправдают ожиданий. У некоторых толкователей карта означает брак с горечью или разочарованием.",reversed:"Вести, союзы, близость, кровное родство, происхождение, возвращение, ложные замыслы.",additional:"В целом благоприятное значение. Счастливый брак, родовое имущество, наследство по завещанию, дары, успех в начинании.",additionalReversed:"Возвращение родственника, которого давно не видели."},"cups-four":{brief:"Усталость, отвращение, неприязнь, мнимые неприятности, словно вино этого мира принесло одно пресыщение. Гуляке предлагают другое вино, будто волшебный дар, но он не находит в нём утешения. Эта карта также означает удовольствие, смешанное с другими чувствами.",reversed:"Новизна, предзнаменование, новое наставление, новые отношения.",additional:"Противоречия.",additionalReversed:"Предчувствие."},"cups-three":{brief:"Завершение дела в изобилии, совершенстве и веселье. Счастливый исход, победа, исполнение, утешение, исцеление.",reversed:"Расторопность, быстрота, достижение, завершение. Также чрезмерность в телесных наслаждениях и чувственных удовольствиях.",additional:"Неожиданное повышение по службе для военного.",additionalReversed:"Утешение, исцеление, окончание дела."},"cups-two":{brief:"Любовь, страсть, дружба, близость, союз, согласие, симпатия, отношения между полами. Вне всякого гадания карта наводит также на мысль о желании, которого нет в Природе, но которым она освящается.",additional:"Благоприятна в удовольствиях, делах и любви. Также богатство и честь.",additionalReversed:"Страсть."},"cups-ace":{brief:"Обитель искреннего сердца, радость, довольство, кров, пропитание, изобилие, плодородие. Святой престол и блаженство, которое он дарует.",reversed:"Обитель лживого сердца, перемена, неустойчивость, переворот.",additional:"Несгибаемая воля, неизменный закон.",additionalReversed:"Неожиданная перемена положения."},"swords-king":{brief:"Всё, что связано с судом. Власть, командование, авторитет, воинственный ум, закон, должности на службе короны и тому подобное.",reversed:"Жестокость, порочность, варварство, вероломство, злой умысел.",additional:"Юрист, сенатор, врач.",additionalReversed:"Дурной человек. Также предостережение, что пора положить конец разорительной тяжбе."},"swords-queen":{brief:"Вдовство, женская скорбь и затруднения, отсутствие, бесплодие, траур, лишения, разлука.",reversed:"Недоброжелательство, фанатизм, ухищрения, ханжество, злоба, обман.",additional:"Вдова.",additionalReversed:"Дурная женщина, которая желает зла спрашивающему."},"swords-knight":{brief:"Умение, храбрость, способности, защита, ловкость, вражда, гнев, война, разрушение, противодействие, сопротивление, гибель. В известном смысле карта означает смерть, но лишь рядом с другими картами, сулящими роковой исход.",reversed:"Неосмотрительность, неспособность, расточительность.",additional:"Солдат, вооружённый человек, прислужник, человек на жалованье. Солдату предвещает героический поступок.",additionalReversed:"Спор с человеком слабого ума. Для женщины борьба с соперницей, которую она одолеет."},"swords-page":{brief:"Власть, надзор, тайная служба, бдительность, слежка, проверка и связанные с ними качества.",reversed:"Дурная сторона этих качеств. Непредвиденное, неготовность. Возможна и болезнь.",additional:"Бестактный человек станет выпытывать тайны спрашивающего.",additionalReversed:"Поразительная весть."},"swords-ten":{brief:"Всё, что подсказывает рисунок, а также боль, горе, слёзы, печаль и опустошение. Насильственная смерть для этой карты не характерна.",reversed:"Преимущество, прибыль, успех, благосклонность. Всё это непрочно. Также власть и авторитет.",additional:"Если за картой следуют Туз и Король, она означает тюрьму. Для девушки или замужней женщины означает предательство друзей.",additionalReversed:"Победа и последующая удача для солдата на войне."},"swords-nine":{brief:"Смерть, неудача, выкидыш, промедление, обман, разочарование, отчаяние.",reversed:"Тюремное заключение, подозрение, сомнение, обоснованный страх, стыд.",additional:"Духовное лицо, священник. В целом карта дурного предзнаменования.",additionalReversed:"Веские основания подозревать сомнительного человека."},"swords-eight":{brief:"Дурные вести, сильная досада, кризис, порицание, скованная сила, конфликт, клевета. Также болезнь.",reversed:"Беспокойство, трудности, противодействие, несчастный случай, предательство, непредвиденное, рок.",additional:"О женщине распустят скандальные слухи.",additionalReversed:"Отъезд родственника."},"swords-seven":{brief:"Замысел, попытка, желание, надежда, уверенность. Также ссора, план, который может сорваться, досада. Смысл рисунка неясен, поскольку толкования сильно расходятся.",reversed:"Добрый совет, наставление, указание, клевета, болтовня.",additional:"Смуглая девушка. Хорошая карта, которая обещает жизнь в деревне, когда будет нажито достаточное состояние.",additionalReversed:"Добрый совет, которым, вероятно, пренебрегли."},"swords-six":{brief:"Путешествие по воде, маршрут, путь, посланник, уполномоченный, подходящее средство.",reversed:"Заявление, признание, огласка. По одному из толкований, признание в любви.",additional:"Путешествие будет приятным.",additionalReversed:"Неблагоприятный исход судебного процесса."},"swords-five":{brief:"Падение, разрушение, отмена, позор, бесчестие, потеря и всё подобное.",reversed:"То же самое, а также погребение и похоронный обряд.",additional:"Посягательство на состояние спрашивающего.",additionalReversed:"Знак печали и траура."},"swords-four":{brief:"Бдительность, отступление, уединение, покой отшельника, изгнание, могила и гроб. Два последних образа подсказали рисунок.",reversed:"Мудрое управление, осмотрительность, экономность, алчность, предосторожность, завещание.",additional:"Плохая карта, но в перевёрнутом положении разумное ведение дел может принести ограниченный успех.",additionalReversed:"Некоторый успех благодаря разумному ведению дел."},"swords-three":{brief:"Отдаление, отсутствие, задержка, разъединение, разрыв, расхождение и всё, что само собой следует из рисунка. Он так прост и ясен, что нет нужды перечислять значения порознь.",reversed:"Помешательство, ошибка, потеря, рассеянность, беспорядок, смятение.",additional:"Для женщины бегство возлюбленного.",additionalReversed:"Встреча с человеком, чью репутацию спрашивающий поставил под удар. Также монахиня."},"swords-two":{brief:"Соответствие и равновесие, которое оно предполагает, мужество, дружба, согласие при оружии. Другое толкование говорит о нежности, привязанности и близости. К согласию и другим благоприятным толкованиям следует относиться с оговоркой. В человеческих делах мечи обычно не означают благотворных сил.",reversed:"Самозванство, ложь, двуличие, неверность.",additional:"Дары женщине. Для мужчины, ищущего помощи, покровительство влиятельного лица.",additionalReversed:"Сделки с мошенниками."},"swords-ace":{brief:"Триумф, крайность во всём, завоевание, торжество силы. Карта огромной силы и в любви, и в ненависти. Корона может иметь смысл гораздо более высокий, чем тот, что обычно открывается в гадании.",reversed:"То же, но с гибельными последствиями. По другому толкованию, зачатие, рождение ребёнка, приумножение, множественность.",additional:"Великое процветание или великое несчастье.",additionalReversed:"Для женщины брак сорвётся из-за её собственной неосмотрительности."},"pentacles-king":{brief:"Отвага, практический ум, деловые способности и обычные умственные дарования, иногда талант к математике и достижения в ней. Успех на этих поприщах.",reversed:"Порок, слабость, уродство, порочность, испорченность, опасность.",additional:"Довольно смуглый мужчина, купец, хозяин, профессор.",additionalReversed:"Порочный старик."},"pentacles-queen":{brief:"Богатство, щедрость, великолепие, безопасность, свобода.",reversed:"Зло, подозрение, томительная неопределённость, страх, недоверие.",additional:"Смуглая женщина. Подарки от богатого родственника. Для молодого мужчины брак, который принесёт богатство и счастье.",additionalReversed:"Болезнь."},"pentacles-knight":{brief:"Польза, готовность служить, интерес, ответственность, честность. Всё это в обычных внешних делах.",reversed:"Инерция, праздность, покой такого рода, застой. Также безмятежность, уныние, беспечность.",additional:"Человек, способный принести пользу. Полезные открытия.",additionalReversed:"Смелый человек без работы."},"pentacles-page":{brief:"Усердие, учёба, учёность, размышление. Другое толкование говорит о вестях, посланиях и том, кто их приносит. Также власть, управление.",reversed:"Расточительность, разгул, щедрость, роскошь. Дурные вести.",additional:"Смуглый юноша, молодой офицер или солдат, ребёнок.",additionalReversed:"Иногда падение, иногда грабёж."},"pentacles-ten":{brief:"Прибыль, богатство, семейные дела, архивы, происхождение, родной дом.",reversed:"Случай, рок, утрата, грабёж, азартные игры. Иногда дар, приданое, пенсия.",additional:"Означает дом или жилище. Смысл здесь зависит от других карт.",additionalReversed:"Случай, который может быть удачным или нет."},"pentacles-nine":{brief:"Благоразумие, безопасность, успех, достижения, уверенность, проницательность.",reversed:"Плутовство, обман, сорванный замысел, недобросовестность.",additional:"Скорое исполнение того, что предвещают соседние карты.",additionalReversed:"Напрасные надежды."},"pentacles-eight":{brief:"Работа, занятие, заказ, мастерство, умение в ремесле и делах, возможно, ещё на стадии подготовки.",reversed:"Несбывшееся честолюбие, тщеславие, алчность, поборы, ростовщичество. Карта может также означать умение, если изобретательный ум обращён к хитростям и интригам.",additional:"Молодой человек, который занят делами и связан со спрашивающим. Смуглая девушка.",additionalReversed:"Спрашивающий поставит себя в дурное положение в деле о денежной ссуде."},"pentacles-seven":{brief:"Толкования крайне противоречивы. В основном это карта денег, дел и обмена. По одному толкованию, она означает перебранку и ссору, по другому невинность, изобретательность и очищение.",reversed:"Тревога из-за денег, которые, возможно, предложат дать взаймы.",additional:"Улучшение положения будущего мужа дамы.",additionalReversed:"Нетерпение, опасения, подозрения."},"pentacles-six":{brief:"Дары, подарки, удовлетворение. По другому толкованию, внимание, бдительность. Теперь благоприятная пора, время процветания и тому подобное.",reversed:"Желание, жадность, зависть, ревность, иллюзия.",additional:"На настоящее нельзя полагаться.",additionalReversed:"Препятствие честолюбивым замыслам спрашивающего."},"pentacles-five":{brief:"Прежде всего карта предвещает материальные трудности, будь то показанная на рисунке нищета или иная беда. Для некоторых гадателей она означает любовь и близких людей, жену, мужа, друга, любовницу. Также согласие, близость. Эти толкования несовместимы.",reversed:"Беспорядок, хаос, разруха, разлад, расточительство.",additional:"Верх разума над превратностями судьбы.",additionalReversed:"Проблемы в любви."},"pentacles-four":{brief:"Сохранность имущества, привязанность к тому, чем владеешь, дар, завещанный дар, наследство.",reversed:"Неопределённость, задержка, противодействие.",additional:"Для холостяка приятная новость от дамы.",additionalReversed:"Наблюдение, помехи."},"pentacles-three":{brief:"Ремесло, профессия, искусный труд. Однако обычно карта означает благородство, аристократию, известность и славу.",reversed:"Посредственность в работе и в остальном, ребячество, мелочность, слабость.",additional:"Если гадают мужчине, его старший сын прославится.",additionalReversed:"Зависит от соседних карт."},"pentacles-two":{brief:"На рисунке видна карта веселья, отдыха и всего, что с ними связано. Её толкуют также как вести и письменные послания или как препятствия, волнение, неприятности и запутанные дела.",reversed:"Вынужденное веселье, притворное удовольствие, буквальный смысл, почерк, сочинение, переводные векселя.",additional:"Неприятности скорее воображаемые, чем реальные.",additionalReversed:"Плохое предзнаменование, невежество, несправедливость."},"pentacles-ace":{brief:"Совершенное довольство, блаженство, восторг. Также скорые известия и золото.",reversed:"Дурная сторона богатства, плохие вести, а также большое богатство. В обоих положениях карта означает достаток и обеспеченную жизнь, но принесут ли они пользу владельцу, зависит от положения карты.",additional:"Самая благоприятная из всех карт.",additionalReversed:"Доля найденного клада."}},Or=["Прошлое","Настоящее","Будущее"],Xc=["moon","star","sun"],h1={fool:{number:"0",name:"Шут"},magician:{number:"I",name:"Маг"},"high-priestess":{number:"II",name:"Верховная Жрица"},empress:{number:"III",name:"Императрица"},emperor:{number:"IV",name:"Император"},hierophant:{number:"V",name:"Иерофант"},lovers:{number:"VI",name:"Влюблённые"},chariot:{number:"VII",name:"Колесница"},strength:{number:"VIII",name:"Сила"},hermit:{number:"IX",name:"Отшельник"},"wheel-of-fortune":{number:"X",name:"Колесо Фортуны"},justice:{number:"XI",name:"Справедливость"},"hanged-man":{number:"XII",name:"Повешенный"},death:{number:"XIII",name:"Смерть"},temperance:{number:"XIV",name:"Умеренность"},devil:{number:"XV",name:"Дьявол"},tower:{number:"XVI",name:"Башня"},star:{number:"XVII",name:"Звезда"},moon:{number:"XVIII",name:"Луна"},sun:{number:"XIX",name:"Солнце"},judgement:{number:"XX",name:"Суд"},world:{number:"XXI",name:"Мир"}},Bl={...h1,...yv},fi=[{id:"major",label:"Старшие арканы",cardIds:Object.keys(h1)},...v1],Sr=[{...fi[0],cardIds:bv},...v1.map(u=>u.id==="pentacles"?{...u,label:"Монеты"}:u)],Tv={justice:{number:"VIII"},strength:{number:"XI"},hierophant:{name:"Папа"},...Object.fromEntries(Sr.at(-1).cardIds.map(u=>[u,{name:Bl[u].name.replace("Пентаклей","Монет")}]))},he={classic:{name:"Небесные арканы",description:"78 карт · старшие и младшие арканы",cardIds:Object.keys(Bl),groups:fi,prefix:"",animatedAppearance:{cards:Object.fromEntries(Object.keys(Bl).map(u=>[u,u])),hint:"Анимированы все 78 карт колоды."},guideLabel:"Инструкция к колоде"},garden:{name:"Ночной сад",description:"78 карт · старшие и младшие арканы",cardIds:Object.keys(Bl),groups:fi,prefix:"garden-"},waite:{name:"Таро Райдера — Уэйта — Смит",description:"78 карт · иллюстрации Памелы Колман Смит",cardIds:Object.keys(Bl),groups:fi,prefix:"waite/",guideLabel:"О колоде",authorGuide:jv,allowReversed:!0},marseille:{name:"Марсельское Таро — Woodcut Tarot",description:"78 карт · цветные гравюры",cardIds:Sr.flatMap(u=>u.cardIds),groups:Sr,prefix:"marseille/",back:"marseille/back.webp",guideLabel:"О колоде",guide:Sv,cardOverrides:Tv},soimoi:{name:"Soimoi Tarot",description:"78 карт · иллюстрации Майка Коза",cardIds:Object.keys(Bl),groups:fi,prefix:"soimoi/",back:"soimoi/back.webp",guideLabel:"О колоде",guide:xv}};function Et(u,f){var s,m;const d=(m=(s=he[u])==null?void 0:s.cardOverrides)==null?void 0:m[f];return d?{...Bl[f],...d}:Bl[f]}function Ev(u,f){return`./assets/${he[u].prefix}${f}.webp`}function fr(u=new Date){return Date.UTC(u.getFullYear(),u.getMonth(),u.getDate())/864e5}function $d(u,f,d=he[u].cardIds){const s=Math.imul(f^f>>>16,73244475),m=((s^s>>>16)>>>0)%d.length;return d[m]}function Av(u){const f=(u+3)%7;return u-(f+7)%7}function p1(u,f,d){if(f>u.length)throw new RangeError("Too few cards for this spread");return Array.from({length:f},()=>{const s=Math.floor(d()*u.length);return u.splice(s,1)[0]})}function xr(u,f=[],d=Or.length){let s=[...he[u].cardIds];d===1&&s.length>1&&(s=s.filter(b=>b!==f[0]));const m=p1(s,d,Math.random);return m.length>1&&m.every((b,C)=>b===f[C])&&m.push(m.shift()),m}function Wd(u,f,d,s=he[u].cardIds){let m=(f^2654435769)>>>0;return p1([...s],d,()=>(m=Math.imul(m,1664525)+1013904223>>>0,m/4294967296))}const dr={label:"Что мешает",topic:"shadow"},mr={label:"Что поможет",topic:"light"},Fd={label:"Следующий шаг",topic:"light"},Tt={spread:{name:"Три карты",title:"Расклад на три карты",positions:Or.map((u,f)=>({label:u,topic:["past","present","future"][f]})),reflection:"Какая из трёх мыслей откликается тебе сильнее всего?"},daily:{name:"Карта дня",positions:[{label:"Совет на сегодня",topic:"light"}]},question:{name:"Карта на вопрос",positions:[{label:"На что обратить внимание?",topic:"general"}],intro:"Задай вопрос и открой карту."},paths:{name:"Два пути",positions:["Вариант А","Вариант Б"].map(u=>({label:u,topic:"future"})),intro:"Подпиши варианты под картами и открой обе.",reflection:"Что важно проверить в каждом варианте, прежде чем выбирать?"},step:{name:"Следующий шаг",positions:[dr,mr,{...Fd,label:"С чего начать"}],intro:"Вспомни ситуацию, в которой хочется сдвинуться с места.",reflection:"Какое из этих действий тебе по силам сделать сегодня?"},week:{name:"Тема недели",positions:[{label:"На чём сосредоточиться",topic:"general"},{...dr,label:"Что может отвлечь"},{...mr,label:"На что опереться"}],intro:"Открой карты, чтобы выбрать фокус на неделю.",reflection:"Вернись к раскладу в конце недели и вспомни, что помогло удержать фокус."},situation:{name:"Разбор ситуации",positions:[{label:"Суть",topic:"general"},{label:"Что упускаю",topic:"deeper"},dr,mr,Fd],intro:"Выбери ситуацию, которую хочется рассмотреть подробнее.",reflection:"Какую деталь стоит проверить и какой шаг сделать после этого?"}},g1="deeper";function oa(u,f){return"reading/"+u+"/"+f}const Ia=u=>u!==null&&typeof u=="object"&&!Array.isArray(u),Yl=(u,f)=>typeof u=="string"&&u.length<=f,Id=u=>Number.isInteger(u)&&Math.abs(u)<=1e8,wr=(u,f)=>Number.isInteger(u)&&u>=0&&u<f,jr=(u,f)=>Array.isArray(u)&&u.length<=f&&u.every(d=>wr(d,f)),di=(u,f)=>Object.hasOwn(he,f)&&he[f].cardIds.includes(u),kt=(u,f)=>u===void 0||f(u),y1=u=>typeof u=="string"&&/^[a-z0-9-]{1,100}$/.test(u);function Mr(u,f){return Ia(u)&&di(u.id,u.deck)&&wr(u.index,f)&&kt(u.reversed,d=>typeof d=="boolean")}function Pd(u,f){return jr(u.revealed,f)&&kt(u.reversed,d=>jr(d,f))&&(u.active==null||wr(u.active,f))&&kt(u.showSummary,d=>typeof d=="boolean")&&kt(u.clarification,d=>Mr(d,f))}function Cv(u,f){const d=Object.hasOwn(Tt,f.mode)&&Tt[f.mode].positions.length;return d&&y1(u)&&f.id===u&&Yl(f.createdAt,40)&&Number.isFinite(Date.parse(f.createdAt))&&Yl(f.question,180)&&Yl(f.note,3e3)&&Yl(f.outcome,3e3)&&Array.isArray(f.cards)&&f.cards.length===d&&f.cards.every(s=>Ia(s)&&di(s.id,f.deck)&&Yl(s.label,180)&&e1(s))&&kt(f.clarification,s=>Mr(s,d)&&e1(s))}function e1(u){return["brief","meaning","reversedMeaning"].every(f=>u[f]==null||Yl(u[f],2e4))&&kt(u.reversed,f=>typeof f=="boolean")}function vr(u,f){if(u==="theme")return f==="dark"||f==="light";if(u==="deck")return typeof f=="string"&&Object.hasOwn(he,f);if(u==="mode")return typeof f=="string"&&Object.hasOwn(Tt,f);const[d,s,m,...b]=u.split("/");if(d==="journal")return m===void 0&&Ia(f)&&Cv(s,f);if(d==="reading"){if(b.length||!Object.hasOwn(he,m)||!Object.hasOwn(Tt,s)||s==="daily"||s==="week"||!Ia(f))return!1;const w=Tt[s].positions.length;return y1(f.id)&&Array.isArray(f.ids)&&f.ids.length===w&&f.ids.every(A=>di(A,m))&&Pd(f,w)&&Ia(f.fields)&&Object.entries(f.fields).every(([A,g])=>s==="question"&&A==="question"&&Yl(g,180)||s==="paths"&&(A==="0"||A==="1")&&Yl(g,80))}if(m!==void 0||!Object.hasOwn(he,s))return!1;if(d==="reversed")return he[s].allowReversed&&typeof f=="boolean";if(d==="appearance")return he[s].animatedAppearance&&(f==="animated"||f==="classic");if(!Ia(f))return!1;if(d==="daily")return Id(f.day)&&kt(f.cardId,w=>di(w,s))&&kt(f.reversed,w=>jr(w,1))&&kt(f.clarification,w=>Mr(w,1));const C=Tt.week.positions.length;return d==="weekly"&&Id(f.week)&&Pd(f,C)&&kt(f.ids,w=>Array.isArray(w)&&w.length===C&&new Set(w).size===C&&w.every(A=>di(A,s)))}function zr(u,f){return Object.fromEntries(Object.entries(u).filter(([d])=>d.startsWith(f)).map(([d,s])=>[d.slice(f.length),s]))}function Ov(u){function f(C,w){try{return JSON.parse(u.getItem(C))??w}catch{return w}}const d={},s=u.getItem("arkany-theme");vr("theme",s)&&(d.theme=s);const m={"arkany-weekly-progress":"weekly/","arkany-reversed-decks":"reversed/","arkany-deck-appearances":"appearance/"};for(const[C,w]of Object.entries(m))for(const[A,g]of Object.entries(f(C,{})))vr(w+A,g)&&(d[w+A]=g);const b=f("arkany-reading-journal",[]);if(Array.isArray(b))for(const C of b){const w="journal/"+(C==null?void 0:C.id);vr(w,C)&&(d[w]=C)}return d}function wv(){return{id:Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-"),ids:Xc,revealed:[0,1,2],active:1,showSummary:!1,fields:{}}}const Nr="arkany-browser-state";let Ll={guest:{},accounts:{}},Gl={},da="",vi=null,ct=null,_r={},ln="idle",Pa,hi=!1,Gc,b1;const Tr=new Set;function Dr(){try{const u=localStorage.getItem(Nr);return u?JSON.parse(u):{guest:Ov(localStorage),accounts:{}}}catch{return Ll}}Ll=Dr();function Lc(){return ct&&Ll.accounts[ct.id]}function un(){const u=Lc(),f=ct?{...u==null?void 0:u.transfer,..._r,...u==null?void 0:u.edits}:{...Ll.guest,...Gl};b1={account:ct,methods:vi,records:f,syncStatus:ln,storageError:da};for(const d of Tr)d()}un();function gi(u){const f=u(da?Ll:Dr());Ll=f;try{localStorage.setItem(Nr,JSON.stringify(f)),da=""}catch{da="storage"}}function S1(u,f){gi(d=>{const s={...d.accounts},m=f(s[u]??{transfer:{},edits:{}});return Object.keys(m.transfer).length||Object.keys(m.edits).length?s[u]=m:delete s[u],{...d,accounts:s}})}function Qc(u){ct=u.account,_r=u.records,ct&&(Object.keys(Ll.guest).length||Object.keys(Gl).length)&&(gi(f=>{const d=f.accounts[ct.id]??{transfer:{},edits:{}};return{guest:{},accounts:{...f.accounts,[ct.id]:{...d,transfer:{...f.guest,...Gl,...d.transfer}}}}}),Gl={}),ln=Lc()?"pending":"idle",un()}function Hl(u){if(ct)S1(ct.id,f=>({...f,edits:{...f.edits,...u}})),ln="pending",window.clearTimeout(Gc),Gc=window.setTimeout(Vt,250);else{const f={};for(const[d,s]of Object.entries(u))d==="deck"||d==="mode"||d.startsWith("reading/")||d.startsWith("daily/")?Gl={...Gl,[d]:s}:f[d]=s;Object.keys(f).length&&gi(d=>({...d,guest:{...d.guest,...f}}))}return un(),!da}class Zc extends Error{constructor(f,d){super(f),this.status=d}}async function sn(u,{method:f="GET",body:d,accountId:s}={}){var C;const m=await fetch("/api/account/"+u,{method:f,credentials:"same-origin",cache:"no-store",headers:{...d&&{"Content-Type":"application/json"},...s&&{"X-Arkany-Account":s}},body:d&&JSON.stringify(d),signal:AbortSignal.timeout(25e3)});if(m.status===204)return null;if(!((C=m.headers.get("content-type"))!=null&&C.includes("application/json")))throw new Zc("unavailable",m.status);const b=await m.json();if(!m.ok)throw new Zc(b.error,m.status);return b}async function x1(){var f;if(!ct)return;const u=ct.id;for(const d of["transfer","edits"]){const s=(f=Lc())==null?void 0:f[d];if(!s||!Object.keys(s).length)continue;_r=(await sn("records",{method:"PATCH",body:{records:s,migrate:d==="transfer"},accountId:u})).records,S1(u,b=>({...b,[d]:Object.fromEntries(Object.entries(b[d]).filter(([C,w])=>JSON.stringify(w)!==JSON.stringify(s[C])))}))}ln=Lc()?"pending":"synced",un(),ln==="pending"&&(window.clearTimeout(Gc),Gc=window.setTimeout(Vt,250))}async function Mv(){try{const u=await sn("session");vi=u.methods,Qc(u),await x1()}catch(u){u.status===404||u.status===200&&u.message==="unavailable"?vi={}:u.status===401?Qc({account:null,records:{}}):ln="error",un()}}function Vt(){return hi||vi&&!Object.values(vi).some(Boolean)||(Pa??(Pa=Mv().finally(()=>{Pa=void 0}))),Pa}const Nv=u=>sn("email/request",{method:"POST",body:{email:u}});async function _v(u,f){hi=!0;try{await Pa,Qc(await sn("email/verify",{method:"POST",body:{challenge:u,code:f}}))}finally{hi=!1,ct&&Vt()}}async function Dv(u){const{url:f}=await sn("oauth/"+u,{method:"POST",body:{}});if(Object.keys(Gl).length&&(gi(d=>({...d,guest:{...d.guest,...Gl}})),da))throw new Zc("storage");window.location.assign(f)}async function Rv(){hi=!0;try{await Pa;try{await x1()}catch(u){if(u.status!==401)throw new Zc("sync",u.status)}if(ct)try{await sn("logout",{method:"POST",accountId:ct.id})}catch(u){if(u.status!==401)throw u}Qc({account:null,records:{}}),gi(u=>({...u,sessionChangedAt:Date.now()}))}finally{hi=!1}}const Uv=u=>(Tr.add(u),()=>Tr.delete(u));function qv(){return K.useEffect(()=>{function u(d){d.key!==Nr&&d.key!==null||(da||(Ll=Dr()),un(),Vt())}Vt();const f=window.setInterval(()=>{document.hidden||Vt()},2e4);return window.addEventListener("focus",Vt),window.addEventListener("online",Vt),window.addEventListener("storage",u),()=>{window.clearInterval(f),window.removeEventListener("focus",Vt),window.removeEventListener("online",Vt),window.removeEventListener("storage",u)}},[]),K.useSyncExternalStore(Uv,()=>b1)}function Rr({scrollRef:u,contentRef:f}){const d=K.useRef(null),s=K.useRef(null),m=!u;return K.useEffect(()=>{const b=m?document.scrollingElement:u.current,C=m?document.getElementById("root"):f.current,w=m?document:b,A=d.current,g=s.current;let U,R=0,Q=0,D=null;function L(){A.removeAttribute("data-visible")}function W(){R<=0||Q<=0||(A.dataset.visible="true",window.clearTimeout(U),D||(U=window.setTimeout(L,1e3)))}function ee(){const H=Math.max(0,Math.min(1,b.scrollTop/R));g.style.transform=`translateY(${H*Q}px)`}function ue(){const H=A.clientHeight;R=b.scrollHeight-b.clientHeight;const te=Math.min(H,Math.max(28,H*b.clientHeight/(b.scrollHeight||1)));if(Q=H-te,R<=0||Q<=0){L();return}g.style.height=`${te}px`,ee()}function re(){R<=0||Q<=0||(ee(),W())}function Y(H){D||H.button!==0||Q<=0||(H.preventDefault(),D={pointerId:H.pointerId,y:H.clientY,scrollTop:b.scrollTop},g.setPointerCapture(H.pointerId),W())}function I(H){(D==null?void 0:D.pointerId)!==H.pointerId||Q<=0||(b.scrollTop=D.scrollTop+(H.clientY-D.y)*R/Q)}function k(H){(D==null?void 0:D.pointerId)===H.pointerId&&(D=null,W())}const ae=new ResizeObserver(ue);return ae.observe(A),ae.observe(C),w.addEventListener("scroll",re,{passive:!0}),g.addEventListener("pointerdown",Y),g.addEventListener("pointermove",I),g.addEventListener("lostpointercapture",k),ue(),()=>{ae.disconnect(),w.removeEventListener("scroll",re),g.removeEventListener("pointerdown",Y),g.removeEventListener("pointermove",I),g.removeEventListener("lostpointercapture",k),window.clearTimeout(U),L()}},[m,u,f]),r.jsx("div",{className:`overlay-scrollbar${m?" overlay-scrollbar-page":""}`,ref:d,"aria-hidden":"true",children:r.jsx("div",{className:"overlay-scrollbar-thumb",ref:s})})}function rn({title:u,view:f=u,className:d,onClose:s,children:m}){const b=K.useId(),C=K.useRef(null),w=K.useRef(null),A=K.useRef(null);return K.useLayoutEffect(()=>{C.current.open||C.current.showModal()},[]),K.useLayoutEffect(()=>{w.current.scrollTop=0,w.current.focus({preventScroll:!0})},[f]),r.jsxs("dialog",{className:["collection reading-dialog",d].filter(Boolean).join(" "),ref:C,"aria-labelledby":b,onClose:g=>{g.target===g.currentTarget&&s()},children:[r.jsxs("div",{className:"collection-heading",children:[r.jsx("h2",{id:b,children:u}),r.jsx("form",{method:"dialog",children:r.jsx("button",{className:"close-button","aria-label":`Закрыть окно «${u}»`,children:r.jsx(f1,{"aria-hidden":"true"})})})]}),r.jsxs("div",{className:"collection-body",children:[r.jsx("div",{className:"collection-scroll",ref:w,tabIndex:0,role:"region","aria-labelledby":b,children:r.jsx("div",{className:"collection-content reading-tool-content",ref:A,children:m})}),r.jsx(Rr,{scrollRef:w,contentRef:A})]})]})}const Hv={code:"Код неверный или срок его действия истёк. Проверьте код или запросите новый.",email:"Проверьте адрес почты.",limit:"Слишком много запросов. Попробуйте через несколько минут.",delivery:"Не удалось отправить код. Попробуйте ещё раз.",storage:"Освободите место в браузере, чтобы сохранить текущий расклад перед входом.",sync:"Не удалось сохранить последние изменения в аккаунте. Проверьте подключение и повторите выход."},t1={email:"Почта",google:"Google",vk:"VK ID"};function Bv({state:u,result:f,onClose:d}){const{account:s,methods:m,syncStatus:b,storageError:C}=u,[w,A]=K.useState(""),[g,U]=K.useState(""),[R,Q]=K.useState(""),[D,L]=K.useState(!1),[W,ee]=K.useState(f==="error"?"Не удалось войти. Попробуйте ещё раз.":"");async function ue(Y){L(!0),ee("");try{await Y()}catch(I){ee(Hv[I.message]??"Не удалось связаться с сервером. Попробуйте ещё раз.")}finally{L(!1)}}function re(){return ue(async()=>{const Y=await Nv(w);Q(""),U(Y.challenge)})}return r.jsxs(rn,{title:"Аккаунт",className:"account-dialog",view:s?"profile":g?"code":"sign-in",onClose:d,children:[W&&r.jsx("p",{className:"reading-tool-error",role:"alert",children:W}),s?r.jsxs("div",{className:"account-panel",children:[r.jsx("p",{className:"account-label",children:s.label}),r.jsxs("p",{className:"reading-tool-muted",children:["Способ входа · ",t1[s.provider]]}),r.jsx("p",{role:"status",children:b==="error"?"Связь с сервером прервалась. Синхронизация продолжится автоматически.":b==="pending"?"Сохраняем изменения…":"Настройки, дневник и расклады синхронизированы."}),C&&r.jsx("p",{className:"reading-tool-error",role:"alert",children:"Браузер не смог сохранить изменения локально."}),r.jsx("button",{className:"catalogue-toggle",type:"button",disabled:D,onClick:()=>ue(Rv),children:"Выйти из аккаунта"})]}):r.jsxs("div",{className:"account-panel",children:[!m&&r.jsx("p",{role:"status",children:b==="error"?"Сервер пока недоступен.":"Подключаемся…"}),(m==null?void 0:m.email)&&(g?r.jsxs("form",{className:"reading-tool-form",onSubmit:Y=>{Y.preventDefault(),ue(()=>_v(g,R))},children:[r.jsxs("p",{children:["Отправили код на ",w.trim(),"."]}),r.jsxs("label",{children:["Код из письма",r.jsx("input",{className:"reading-input account-code",type:"text",inputMode:"numeric",autoComplete:"one-time-code",pattern:"[0-9]{6}",maxLength:6,required:!0,value:R,disabled:D,onChange:Y=>Q(Y.target.value.replace(/\D/g,""))})]}),r.jsx("button",{className:"primary-button",disabled:D,children:"Войти по коду"}),r.jsxs("div",{className:"account-actions",children:[r.jsx("button",{className:"catalogue-toggle",type:"button",disabled:D,onClick:re,children:"Отправить новый код"}),r.jsx("button",{className:"catalogue-toggle",type:"button",disabled:D,onClick:()=>{U(""),ee("")},children:"Сменить почту"})]})]}):r.jsxs("form",{className:"reading-tool-form",onSubmit:Y=>{Y.preventDefault(),re()},children:[r.jsxs("label",{children:["Электронная почта",r.jsx("input",{className:"reading-input",type:"email",autoComplete:"email",required:!0,maxLength:254,value:w,disabled:D,onChange:Y=>A(Y.target.value)})]}),r.jsx("button",{className:"primary-button",disabled:D,children:"Получить код"})]})),!g&&((m==null?void 0:m.google)||(m==null?void 0:m.vk))&&r.jsx("div",{className:"account-providers",children:["google","vk"].filter(Y=>m[Y]).map(Y=>r.jsxs("button",{className:"catalogue-toggle",type:"button",disabled:D,onClick:()=>ue(()=>Dv(Y)),children:["Войти через ",t1[Y]]},Y))}),!g&&m&&r.jsx("p",{className:"reading-tool-muted",children:"При первом входе данные из этого браузера перенесутся в аккаунт."})]})]})}const Yv=`
moon
Лунный свет меняет знакомый сад. На той же тропе вещи выглядят иначе, и догадки опережают зрение. Здесь можно и испугаться, и захотеть подойти ближе.
Знакомый поворот выглядит чужим, хотя дорожка та же. В этом раскладе стоит различать реальные перемены и то, что при слабом свете кажется новым. Иногда достаточно подойти к привычной вещи с другой стороны.
Шорох заставляет прислушаться, хотя ещё трудно понять, стоит ли бояться. Любопытство может оказаться таким же сильным, как желание поскорее миновать это место.
Когда сдерживать страх уже не нужно, становится слышно любопытство. Непонятный звук поначалу мешает идти, а потом может привлечь внимание к тому, чего днём никто не замечал.
У работы может быть продуктивный черновой этап, где образы складываются раньше объяснений. Проверка нужна там, где от догадки зависит чужое решение. При работе над рассказом или рисунком атмосферу иногда удаётся поймать раньше, чем становится ясно, о чём работа.
Предложение о деньгах или жилье может казаться заманчивым из-за атмосферы. Точные условия пока не так видны, как впечатление. Уют вечернего просмотра может скрыть обычный дневной шум. Повторный визит показывает, сколько было в первом впечатлении от самой обстановки.
Недосказанность оставляет простор фантазии. Собственное прочтение жестов способно расходиться с переживанием другого. Чужую тишину легко принять на свой счёт, особенно если рядом давно хочется услышать определённый ответ.
Под вечер впечатления дня могут ощущаться острее, а знакомые звуки будто приближаются. После спокойной прогулки тот же шум иногда воспринимается ровнее.
Весь сад пока скрыт, но можно сравнить одно наблюдение с другим. Например, вернуться к силуэту со стороны, где за ним виден свет, и понять, меняются ли его очертания.
Воображение превращает единичный звук в целую историю угрозы. Из впечатления о тихом месте легко вырастает история, в которой ничего уже нельзя проверить.
Очертаний становится больше, но привычка видеть опасность может ещё удерживать туман. У старого страха может не остаться убедительной причины, хотя в знакомой темноте он возвращается первым.
Со Звездой можно представить прогулку, на которой идти пока тревожно, но виден ориентир над деревьями. С Солнцем в утреннем свете обнаруживается, что скрывалось за тревожными ночными очертаниями.
Ночной наблюдатель у поворота тропы. Он умеет стоять тихо до тех пор, пока глаза не привыкнут и не покажут ему несколько вариантов пройти дальше.
Место в саду легко кажется другим, когда один и тот же силуэт виден с противоположной стороны. На знакомую скамейку днём никто не обратил бы внимания, а ночью она легко становится таким силуэтом.
Когда-то на знакомой дорожке могло что-то напугать. При возвращении к ней это впечатление способно изменить восприятие обычных звуков, хотя с тех пор сама обстановка почти не менялась.
Сейчас вокруг вопроса много полутонов, а знакомые детали допускают несколько убедительных прочтений. Предметы и люди выглядят неоднозначно. Доступная картина зависит от ракурса, времени и состояния того, кто смотрит.
Возможен переход от смутной тревоги к более точному пониманию, когда постепенно проступят очертания прежде скрытого. Со временем могут стать видны простые причины, которые сейчас скрыты темнотой и кажутся весьма сложными.

star
Звезда даёт тихий ориентир в ночном саду. Дорога ещё видна не вся, но уже понятно, к чему идти. О начале перемен говорят самые обычные вещи.
Среди неясности появляется одна точка, по которой можно различить направление. Путь становится различимым раньше, чем достигается цель. Достаточно одного ориентира, чтобы сделать путь осмысленным, хотя тёмные участки пока никуда не делись.
Возвращается любопытство к будущему. Доверие хрупкое, но уже помогает снова замечать возможности. Вместо привычной тревоги начинает возвращаться интерес к тому, что может случиться за следующим поворотом.
У надежды появляется опора в том, что сохраняет ценность даже в темноте. Здесь важна доверенная себе мечта, ради которой получается сделать хотя бы одно настоящее дело.
Долгий проект оживает, когда понятен его смысл и появился отклик хотя бы на часть работы. Проект может ожить, когда от черновика хочется оставить одну удачную страницу и продолжить именно её.
Стабильность может возвращаться через бережные поправки в быту и обращение с ресурсами, без внезапного скачка. Удачное улучшение дома бывает крошечным. Например, снова появился свет у места, где хочется вечером посидеть.
Тихий знак внимания помогает сблизиться после разлада. Близость раскрывается там, где у неё остаётся пространство. Выдержать неловкость после разлада иногда помогает простой жест, который другой может принять в своём темпе.
Покою помогает чувство, что перемены происходят в посильном темпе и без требования сразу стать прежним. Тихий отдых начинает радовать сам по себе, и больше не нужно сравнивать себя с тем, как было раньше.
Одно спокойное действие, связанное с долгим ориентиром, даёт надежде форму. Одно дело, после которого ориентир остаётся видимым, даёт основание продолжить на другой день.
Далёкий свет может заслонить состояние тропы прямо под ногами. Взгляд на небо не показывает ямы на дорожке. В тревожное время от маленьких трудностей тоже зависит, как пройдёт путь.
Ориентир слабее виден после усталости, и признаки улучшения кажутся слишком малыми. Пока человек устал, ему может казаться, что сад по-прежнему весь тёмный, хотя уже есть несколько светлых мест.
С Луной тихая надежда держит направление, пока причина беспокойства ещё неясна. С Солнцем сделанное постепенно становится видимым, например давний план оборачивается встречей, на которую раньше не хватало решимости.
Тот, кто держит направление по одной звезде. С одной звездой над деревьями он может идти даже тогда, когда все дорожные указатели уже скрылись из виду.
Восстановление здесь узнаётся по одному делу, к которому снова тянет вернуться вечером. Знак перемен можно заметить, когда после долгого перерыва удаётся спокойно провести вечер за любимым занятием.
Скромный знак поддержки или прежняя надежда помогли пройти неясный участок пути и сохранили направление. Давний знак внимания или небольшой успех мог сохранить направление, когда остальные возможности казались закрыты.
На фоне продолжающейся неопределённости уже видна одна устойчивая опора, связанная с будущим. Одно устойчивое желание уже выделяется на фоне сомнений, даже если до перемен далеко.
Небольшие признаки восстановления могут сложиться в доверие к пути, который сейчас виден лишь частично. Несколько посильных дел могут вернуть доверие к дороге, у которой сегодня видно лишь начало.

sun
Солнце освещает сад после ночи. Тропа становится ясной, и рядом видно других людей. Появляется радость от того, что этим можно поделиться.
После темноты становится понятно, где проходит тропа и кто рядом. Привычное можно увидеть открыто и с удовольствием. Утром становятся видны и препятствия, и знакомые повороты, которые раньше легко было перепутать.
Возвращается лёгкость присутствия, желание проявляться и разделять радость. Хочется выйти из укрытия и говорить прямо, не протискиваясь между чужими догадками.
Ясность позволяет принять ночной опыт как часть целой картины сада. Тот же сад остаётся частью истории и в темноте, и на свету. Ясность позволяет увидеть, как эти переживания связаны.
Результат, прежде доступный лишь автору, можно показать и обсудить при понятных условиях. Работа, которую делали в одиночку, становится понятной после одного показа при хорошем свете.
Жильё или рабочее место может стать просторнее по ощущениям, когда порядок расходов и вещей ясен. Когда вещи и расходы обретают понятные места, обжитой угол может казаться заметно просторнее.
Становится легче видеть друг друга прямо. Совместная прогулка или простое дело может дать больше близости, чем долгое угадывание. Двое могут просто пройти одну и ту же дорогу и увидеть, как давно им не удавалось разделить столь обычную радость.
Облегчение выражается в открытости, интересе к движению и радости от знакомых мест. Вместо напряжённого ожидания возвращается удовольствие от движения и знакомой среды.
Открыто разделённое достижение укрепляет чувство совместного участия. Осмысленный праздник или короткий рассказ о сделанном даёт другим место в удачном итоге.
Яркость момента легко заслоняет тихого человека или оставшийся вопрос. Открытая радость одного может невольно оставить кого-то в тени. Это заметно, например, когда за общим столом не слышат тихую реплику.
Положительный сдвиг уже есть, хотя радость приглушается напряжением или страхом внимания. Хорошее уже видно, но человек всё ещё боится вынести свой результат из укрытия на общий свет.
С Луной становятся видны причины того, что казалось тревожным в сумерках. Со Звездой видно, как тихая уверенность одного человека становится радостью, которую могут разделить и другие.
Первый посетитель сада на рассвете. Он входит в сад первым и видит, что дрожавшие ночью силуэты отбрасывают совершенно обычные тени.
Карта узнаётся по знакомой вещи, которая вдруг снова выглядит живой и простой. О прояснении говорит момент, когда знакомое дело снова приносит удовольствие.
Предыдущий опыт открытости или общей радости дал уверенность, которая освещает нынешний этап. Общая радость или опыт откровенности могли дать участникам уверенность снова появиться друг перед другом открыто.
Происходящее видно яснее по простым деталям. Например, за общим столом у каждого теперь хватает слов, чтобы рассказать, как он на самом деле пережил трудный вечер.
Может наступить период открытой радости и общего понимания после того, что до сих пор оставалось в полумраке. Открытость может вырасти после прояснения вопроса, из-за которого людям прежде приходилось держаться на расстоянии.

fool
Шут приносит свободу первого шага. Лисёнок уже поднял лапу над ручьём, хотя тропа видна только до поворота. Любопытство даёт повод двинуться с места, а глубину воды всё равно приходится учитывать.
Начинание ещё может принять любую форму. Пробный урок, короткая поездка или разговор без готового предложения дадут больше сведений, чем попытка спланировать весь путь.
Лёгкость возвращается, когда можно перестать изображать знатока. Новичок на первом занятии задаёт простой вопрос, который вся группа давно стеснялась произнести.
Лисёнок ещё не носит с собой карту всех прошлых неудач. Человек после смены места иногда впервые пробует занятие, которое в прежнем кругу считалось неподходящим для него.
Короткий пробный проект помогает понять, с какой задачей хочется остаться. Например, один макет для знакомого даёт почувствовать работу дизайнера со сроками и чужими правками.
У нового маршрута бывают незаметные расходы. Съём на месяц покажет, сколько времени и денег съедает дорога из района, который понравился на прогулке.
Знакомство может начаться с прогулки без повода. Оба получают возможность узнать, приятно ли им бывать вместе, пока от встречи никто не ждёт ответа на всю жизнь.
Ожидание нового иногда ощущается как избыток воздуха в груди. После смены маршрута знакомая прогулка снова будит внимание к запахам и звукам.
Свобода крепнет там, где цена первой пробы посильна. Одного незнакомого ответвления тропы достаточно, чтобы вечер запомнился.
Вслед за красивым мотыльком легко сойти на скользкий камень. Азарт мешает заметить, что на короткую затею уже ушли деньги, отложенные на обязательный платёж.
Шаг задерживается из страха показаться смешным. Бывает и обратное движение, когда человек соглашается на авантюру, лишь бы окружающие считали его смелым.
С Магом проба обретает инструмент и замысел. С Луной полезно различать то, что действительно мелькнуло над водой, и историю, которую успело достроить воображение.
Шут здесь похож на зверька, который первым выходит к ручью. Своей смелостью он делится даже с наблюдающим за ним из укрытия.
У поднятой лапы ещё есть опора, а за ручьём уже виден следующий камень. Вся сцена держится на коротком мгновении между этими двумя точками.
Прежний случайный выбор мог вывести к людям или занятиям, которые с тех пор стали важны. Его случайность оставила привычку замечать обходные дороги.
Вопрос сейчас открыт, и участники стараются понять его, пробуя на ходу. Пара таких попыток уже дала сведения, которых нельзя было добыть расчётом.
Небольшое приключение может обернуться началом нового дела. Его направление способно измениться после первой встречи с человеком, для которого это уже привычное занятие.

magician
Маг соединяет намерение с умением. На каменном столе садовника лежат простые инструменты, и каждый пригодится в своё время. Свеча освещает рабочее место ровно настолько, чтобы сделать первую вещь своими руками.
Возможность становится реальной, когда у замысла появляется осязаемый результат. Показанный черновик полки помогает договориться о размере быстрее, чем ещё один разговор о мебели.
Появляется желание влиять на ход дела. Проще говорить о своём предложении, когда к нему можно приложить сделанный образец.
По отдельности чашу, ветку и нож легко принять за случайные вещи. С опытом человек замечает, как изученные в разное время навыки складываются, когда ему нужно решить одну конкретную задачу.
Рабочий стол Мага подходит для пробы метода. Один набор данных, обработанный до конца, показывает, где при большем объёме понадобится помощь.
Ловкость экономит деньги, когда под рукой есть подходящий инструмент. Одолженная дрель даёт возможность повесить полку и понять, понадобится ли своя.
Слова здесь многое начинают. Приглашение с выбранным днём и местом передаёт интерес яснее череды остроумных реплик.
Когда руки заняты понятным делом, внутренний шум ослабевает. После часа за верстаком даже свет вокруг кажется собраннее.
Маг достаёт то, что подходит к задаче. Иногда умение проявляется в отказе от эффектного приёма, когда достаточно простого узла.
Убедительный показ легко принять за готовность всего проекта. На свету свечи виден хороший образец, а сырые детали за его пределами остаются в тени.
Навык может пропадать под напряжением. Человек берётся за все инструменты сразу, хотя достаточно выбрать тот, которым он пользовался сотни раз.
С Двойкой Пентаклей умение нужно для двух дел с разным ритмом. Рядом с Иерофантом собственный опыт пригодится для объяснения приёма другому.
Мастер небольшой ночной мастерской. Он знает, на какой полке искать нужный инструмент даже тогда, когда в помещении погас свет.
Ладони берегут огонёк прежде, чем вернутся к работе. Тонкой лозе достаточно пробиться выше кромки камня, чтобы попасть в свет.
Нынешнее мастерство выросло из прошлых проб и исправлений. Даже неудачные поделки научили различать подходящий материал и красивую бесполезную заготовку.
Инструменты уже доступны, и дело дошло до первой проверки на практике. Сильнее всего результат сейчас зависит от того, какой приём выберут.
У замысла может появиться форма, которую получится показать другим. Первое применение подскажет, что годится для постоянной работы, а что стоит переделать.

high-priestess
Жрица хранит знание, которому пока нужна тишина. Она сидит у пруда с закрытой книгой и замечает то, что видно лишь в спокойной воде. Пауза помогает отделить внимательное наблюдение от поспешной догадки.
В происходящем остаётся часть, доступная тихому вниманию. Перед трудным разговором момент, когда собеседник вдруг замолчал, может сказать больше, чем все заранее подготовленные ответы.
Внутри уже складывается впечатление, которому пока трудно дать имя. Вспоминая встречу, человек заново слышит интонацию фразы, мимо которой сперва прошёл.
Закрытая книга оставляет место опыту, которым нельзя поделиться между делом. Непоказанное письмо может хранить смысл, понятный автору только после перечитывания через несколько лет.
Тихая стадия работы уместна, когда материал ещё нужно освоить. Черновик исследования поспевает после чтения писем и записей, о которых в кратком обзоре никто не упомянул.
Часть условий может быть скрыта за любезным тоном обсуждения. То, как устраняют течь в доме, легче выяснить у жильца, которому уже приходилось обращаться за помощью.
Здесь ценится предел доступного. Если близкий пока держит историю при себе, спокойное присутствие помогает ему самому выбрать момент для разговора.
В тишине ровного вечера легче услышать, какие впечатления ещё волнуют. Слабая рябь в мыслях становится различимой, когда разговоры вокруг стихают.
Умение подождать сохраняет смысл детали. Наутро становится яснее, почему вчера рука сама остановилась перед отправкой письма.
Молчание может превратиться в способ держать других в неведении. Так люди в одной семье годами гадали о событии, которое всем было заметно и никем не обсуждалось.
Желание получить ответ немедленно мешает прислушаться к впечатлению. Каждая чужая версия кажется убедительной, пока длится разговор с её автором.
С Луной тишина усиливает и точность слуха, и тревогу. Со Справедливостью внутреннее ощущение рядом с проверяемым фактом получает верный вес.
Сторожница закрытой книги, знающая, когда слова начнут мешать. Она может часами оставаться у одной и той же воды и замечает каждую перемену на её поверхности.
Открытая вода видна между тяжёлыми опорами. Книга остаётся закрытой, хотя взгляду уже есть за чем следить.
Ранний опыт научил узнавать настроение по малой перемене голоса. Сейчас этот навык помогает заметить напряжение до того, как оно становится предметом разговора.
Некоторые сведения пока хранят в узком кругу. По тому, что люди выбирают рассказать и о чём умолкают, уже проступают границы доверия.
После спокойного ожидания может проясниться значение того, что сперва выглядело случайным. Наблюдения с разных встреч могут сложиться в одну картину.

empress
Императрица показывает заботу, из которой вырастает избыток. Сад уже даёт плоды, и среди веток видно руку, которая много раз их подвязывала. Щедрость здесь держится на привычке замечать, чему пора дать место.
Хороший рост заметен по тому, что о части урожая можно подумать заранее. Пекарня, которая наконец справляется с утренним потоком, может выделить противень для новой выпечки.
Внимание охотно возвращается к вещам, которые приятно трогать и делать. После долгой спешки появляется желание разложить фрукты по тарелкам и посидеть за столом.
Живое дело зависит от среды. Подросток осваивает рисование свободнее, когда дома есть угол с карандашами, куда он может вернуться и после неудачного рисунка.
Серия удачных работ растёт из налаженного быта. Когда инструменты лежат на месте, час в мастерской уходит на вещь, которая ждала продолжения.
Дом может давать больше при внимательном уходе за тем, что в нём есть. Старый сад снова приносит урожай после обрезки и нескольких вёдер воды в сухие недели.
В близости есть место повседневной щедрости. Человек приносит вторую чашку на веранду, потому что знает, что друг скоро выйдет.
Хочется чувствовать опору в привычных запахах и вкусах. Тёплый хлеб и окно с вечерним воздухом помогают заметить простое удовольствие после трудного дня.
Забота становится видна по свободному месту рядом. Например, взрослый даёт ребёнку самому выбрать и посадить семена, оставив ему целую секцию грядки.
Человеку можно так тщательно устраивать жизнь, что у него пропадает право на собственный беспорядок. Подвязанная ветка перестаёт двигаться, если слишком туго затянуть ленту.
Щедрость иссякает, когда вся забота идёт только в одну сторону. Поднос с ужином для всех делается тяжёлым оттого, что его каждый вечер несёт один и тот же человек.
С Императором плодородному месту нужны выдерживающие его стены. С Девяткой Пентаклей можно увидеть, что из выросшего человек сумел оставить для себя.
Хозяйка сада, которая помнит, какая ветка уже плодоносила и какой ещё нужно время. Она узнаёт хороший урожай по весу в ладони.
Некоторые плоды уже созрели, а над ними по-прежнему тянутся молодые побеги. Рука человека видна среди растений наравне с ветками.
В настоящем сказывается прежняя забота о доме, работе или людях. Её след заметен в привычном порядке, который когда-то потребовал долгих усилий.
У дела есть подходящая среда, и первые плоды уже нашли применение. Появившийся избыток побуждает участников думать, с кем им хочется им поделиться.
Достаток может закрепиться благодаря постоянному уходу. Выросшее потребует нового пространства, прежде чем появится следующий урожай.

emperor
Император отвечает за сооружение, на которое опираются другие. В ночном саду его обозначают каменная кладка и ключ у входа. Прочность нужна, чтобы удержать почву, и ей приходится считаться с корнями под стеной.
Порядок складывается вокруг человека, который берёт на себя тяжёлое решение. Если ремонт ведёт несколько бригад, кто-то отвечает за последнюю проверку перед тем, как закрыть трубы плиткой.
Хочется понять, за какую часть происходящего отвечаешь сам. После неясной недели даже чёткий список домашних обязанностей возвращает чувство опоры.
Власть имеет вес, пока вместе с ключом у человека остаётся ответственность за тех, кто входит. Хранитель сада помнит о тропах, даже когда гулять по ним будут уже без него.
На работе нужны понятные полномочия. Если от руководителя зависит приём заказа, у него должно быть право вернуть изделие с недоделкой.
Устойчивость начинается с расходов на то, что держит дом. Когда деньги идут на кровлю до покупки обстановки, порядок виден по сухим стенам после первого дождя.
Договорённости освобождают близких от угадывания. Спокойнее жить вместе, когда оба знают, кто и в какие дни может забрать ребёнка.
Тело иногда ищет опору в повторяемом ритме. Ощущение тяжёлой недели ослабевает, когда вечером удаётся в привычное время добраться домой и закрыть дверь.
Ясная граница защищает общее дело. Ключ хранят там, где его найдёт ответственный за открытие, даже если хозяин далеко.
Управление ослабевает от стремления предусмотреть каждую мелочь. Если начальник проверяет время каждого перерыва, команда перестаёт сама сообщать о действительно важных сбоях.
Правил много, а человека, готового отвечать за последствия, не видно. Каждый отправляет вопрос дальше, и никто не открывает калитку.
С Императрицей порядок поддерживает рост. Башня рядом показывает, что произойдёт с тяжёлой кладкой, если годами оставлять без внимания её слабый участок.
Хранитель ключей, которого зовут, когда у двоих разные представления о границе участка. После его решения становится ясно, кто будет чинить забор.
У стены есть прямая верхняя линия и неровные швы между камнями. Плотность кладки заметнее всего в местах, где камни оказались разного размера.
В прежнем порядке было понятно, кто принимает последнее решение. В нынешнюю ситуацию перешли и полученная тогда надёжность, и привычка ждать разрешения.
Ход событий зависит от того, на ком сейчас лежит ответственность. Границы возможного особенно ясно видны в момент, когда кому-то нужен доступ.
Может сложиться порядок, в котором обязанности будут видны по результату. Если решения останутся собраны у одного человека, от его присутствия по-прежнему будет зависеть многое.

hierophant
Иерофант передаёт надёжный приём от мастера к ученику. В оранжерее старая рука придерживает привой, пока рядом смотрят двое. Понимание приходит к ним в тот миг, когда им самим доверяют живую ветку.
У задачи есть история и люди, которые уже набили на ней руку. Совет старшего соседа про отвод воды может сберечь сезон, потому что он видел эту дорожку после многих ливней.
Хочется найти среду, где знакомые ценности легко назвать вслух. Первый визит в многолетний любительский кружок приносит чувство, что здешние привычки понятны.
Обычай передаёт опыт за пределами одной жизни. Иногда смысл семейного рецепта открывается через замечание о том, как пальцами различить готовое тесто.
Добрый наставник даёт исполнить приём целиком и успевает поправить руку вовремя. Показанное на странице правило становится навыком, когда ученик видит результат собственного движения.
У общей собственности работают давние правила. Например, порядок взносов в товариществе удаётся понять, когда кто-то из старых жильцов показывает прошлую смету и объясняет спорные строки.
Общий ритуал помогает узнавать друг друга после долгих разлук. Семья по воскресеньям собирает один стол, хотя поводы к разговорам каждый раз разные.
Повторяемый жест даёт вечеру знакомый ритм. Когда после суеты снова слышен звук чайника в привычный час, плечи постепенно опускаются.
Знание держится в руках, которые готовы его передать. Опытный садовник показывает новый срез и терпеливо дожидается, пока ученик повторит его сам.
Авторитет может мешать увидеть изменившиеся обстоятельства. Старинная прививка срабатывала на одном сорте, а учеников бранят за гибель совсем другого.
Слова учителя звучат убедительно, хотя применить совет уже негде. Человек понемногу вырастает из учреждения, в котором привык искать подтверждение каждого шага.
С Магом совет мастера пригодится в собственной пробе. Рядом с Шутом старому правилу предстоит встреча с человеком, у которого ещё нет привычки ему подчиняться.
Наставник у стола для прививок. Под его взглядом новичок может впервые сделать срез сам и узнать, как выглядит настоящая ошибка.
Стволик вначале держит опора, хотя сам привой посажен на живое дерево. Долгая часть работы начнётся, когда ученики уйдут.
Нынешние способы учиться и спорить сложились рядом с прежними учителями. Из тех уроков могла остаться одна привычка, которую теперь повторяют уже в другом деле.
Участники опираются на общие представления о правильном ходе дела. Заметно и то, где им пока нужен собеседник, способный объяснить происхождение правила.
У одной из находок может появиться продолжение в руках другого человека. Привычный способ работы изменится, когда ученику придётся применить его без мастера.

lovers
Влюблённые показывают выбор, в котором открываются чувства и ценности. Две руки держат ветку над развилкой, и пройти дальше можно вместе. Такой шаг имеет вес, если у каждого была возможность выбрать свою дорогу.
Ситуация проясняется, когда нужно назвать то, ради чего хочется остаться. Два хороших предложения о работе могут показать, что сейчас дороже свобода вечера, чем быстрый карьерный шаг.
Чужая близость делает заметными собственные желания. Перед встречей человек впервые понимает, почему ему так хочется показать кому-то именно этот давно закрытый угол сада.
Согласие требует встречного движения. Поднятая ветка позволяет пройти под ней обоим, пока каждый держит свою сторону и видит движение другого.
Партнёрство зависит от цели, которую разделяют участники. Два автора способны написать одну книгу, когда им одинаково важно, кому и зачем её читать.
Совместное жильё выявляет приоритеты через быт. Выбор между меньшей квартирой в своём районе и большой вдали от знакомых заставляет обоих назвать, по чему они будут скучать.
Откровенность даёт близким шанс решить, хотят ли они одного. Простой разговор о том, сколько времени каждому нужно проводить в одиночестве, может изменить совместные планы.
Чувства отражаются в том, как легко рядом дышать и говорить. После честного разговора простая вечерняя прогулка может показаться длиннее и спокойнее.
Свет карты в добровольном согласии. Двое договариваются о встрече так, что любой может перенести её, сохранив уверенность в отношении другого.
Желание быть выбранным иногда заставляет отвечать за двоих. Чужое молчание принимают за согласие, хотя человек так и не сказал, готов ли идти дальше.
Колебание затягивается, если попытаться сохранить обе возможности. В результате каждое приглашение звучит временно и ни у кого не появляется уверенности в следующей встрече.
С Двойкой Кубков взаимность уже видна в простом жесте. Со Справедливостью близость доходит до договора, последствия которого будут касаться обоих.
Двое у одной ветки. Их объединяет движение, которое легко прекратить, и именно потому ясно, что каждый участвует по своей воле.
Руки входят в изображение с разных сторон. Над ними розы растут на одной арке, а дорога расходится на две тропы.
Прежняя важная связь могла изменить то, каким теперь кажется достойный выбор. В новом деле узнаются условия, которых тогда хватило для доверия или оказалось слишком мало.
Одного тёплого чувства уже недостаточно, чтобы считать выбор сделанным. Оба участника сейчас по тому, как действуют, показывают своё отношение к общей дороге.
Со временем может проясниться, кому и чему участники готовы отдать время. Если желания совпадут, бытовые шаги постепенно придадут этому выбору форму.

chariot
Колесница ведёт вперёд разнонаправленную силу. Две лошади проходят в узкие ворота под одной рукой. Ход зависит от того, насколько внимательно возница слышит обе упряжи.
Дело начинает двигаться, когда у него есть маршрут и кто-то держит курс. В день переезда десяток отдельных задач можно собрать вокруг времени, когда приедет машина.
Собранность приходит вместе с ясной целью. На ходу легче выдержать шум и перемены, если человек знает, к какому повороту ему надо успеть.
Разные желания можно направить к общему делу. Переезд даёт и независимость, и страх потерять знакомое, поэтому в одном маршруте находятся места и для нового дома, и для прежних связей.
Работа требует распоряжаться реальным темпом. Перед запуском руководитель сверяет, какая команда может прибавить, а кому ещё надо закончить предыдущий этап.
Движение стоит денег и времени на дорогу. Покупка машины становится понятней после подсчёта поездок, для которых она действительно нужна семье.
Двое могут быстро устроить общее дело, пока цель понятна каждому. В поездке помогает договориться, кто следит за маршрутом и у кого в руках расписание.
Напряжение ощущается как хватка на поводьях. Даже после трудной дороги руки постепенно теплеют, когда наконец есть куда их положить.
Один ориентир упрощает множество решений. Если важно привезти живые саженцы, водителю легче принять спокойный объезд вместо тряской короткой дороги.
Скорость лишает возможности услышать, как меняется ход упряжи. Человек продолжает тянуть проект, хотя работа рядом уже упирается в нехватку людей.
Заданное направление перестало устраивать часть участников. Снаружи дело ещё катится, но следующие узкие ворота могут остановить его совсем.
С Силой управление становится мягче, а темп устойчивее. С Восьмёркой Жезлов окно для движения открывается быстро и требует готовности.
Возница, которому достались два сильных коня с разным характером. Он чувствует их шаг через натяжение в ладони.
Светлая и тёмная лошади проходят через один проём. Воспользоваться его шириной можно только под соседний шаг.
Прежний успех приучил собирать разрозненные задачи и спешить к одной точке. Этот опыт всё ещё помогает, хотя теперешняя дорога выглядит иначе.
Дело набрало ход, и сильно сказывается выбор скорости. У той части команды, которая идёт медленнее, появились причины чаще поднимать голос.
Возможен рывок там, где несколько усилий удастся направить в одну сторону. На ближайшем повороте темп могут задать те, кому до сих пор приходилось догонять.

strength
Сила действует без хватки. Женщина остаётся рядом со львом, и зверь подходит сам, пока её ладони раскрыты. Спокойствие здесь требует больше выдержки, чем громкая команда.
Упорство помогает пройти через напряжение без лишней борьбы. Резкий собеседник иногда начинает говорить тише, когда ему дают закончить первую фразу и спокойно отвечают на её суть.
Проявляется способность остаться на месте рядом с сильным чувством. Человек слышит неприятные слова и до ответа успевает выбрать, какое из них действительно задело.
Приручить свой порыв бывает легче, когда у него есть имя и причина. За вспышкой раздражения дома может скрываться усталость от обязанности, которую никто не заметил.
Сложного ученика или коллегу удерживает уважение к его темпу. Приём удаётся повторить, когда человеку позволяют остановиться перед трудным движением и снова попробовать.
Устойчивость может держаться на малой привычке. Благодаря регулярным посильным взносам домашний фонд вырастает без необходимости отказываться от всего сразу.
Доверие крепнет от выдержки в трудном разговоре. Если испуганному человеку дают время, он может подойти к тому, о чём недавно отказывался говорить.
Сильное чувство ощущается волной, которая достигает плеч и постепенно спадает. Рядом с человеком, принимающим молчание, бывает легче дождаться её обычного хода.
В открытой ладони есть твёрдость. Женщина у стены заняла своё место и дала зверю столько пространства, сколько ему нужно, чтобы остановиться.
Терпение подменяют обязанностью выносить чужие вспышки. Привычка спокойно переносить крик может оставить главное дело вообще без обсуждения.
Самоконтроль превращается в борьбу с собой. Слова долго копятся, а первая мелкая помеха вызывает реакцию на всё сразу.
С Колесницей выдержка поддерживает заданный темп. С Дьяволом она нужна там, где привычное удовольствие начинает распоряжаться расписанием целиком.
Укротительница, рядом с которой зверь сохраняет свой характер. Она слышит, когда шаг становится тяжёлым, и выдерживает паузу.
Крепкую стену видно сразу. Граница между зверем и человеком проходит по свободному пространству и меняется вместе с их движением.
Память о сильном переживании, которое удалось выдержать, даёт опору в настоящем. Способ спокойно переждать первый порыв мог сохраниться с той поры.
Сейчас многое зависит от тона и дистанции. Ситуацию держат те, кто умеет выдерживать несколько мгновений тишины посреди вспышки.
Доверие может вырасти из повторившегося опыта спокойно быть рядом. Там, где давление прежде вызывало оборону, у участников может появиться возможность разговаривать раньше.

hermit
Отшельник уносит свет туда, где ему можно доверять собственному глазу. Его фонарь освещает один дорожный знак и ближайшие камни. Этого хватает для шага, пока дальний склон остаётся тёмным.
Отстранение даёт увидеть то, что терялось среди чужих мнений. Вечер наедине с записями может показать, какая часть общего плана постоянно вызывает сомнения.
Нужда в тишине становится сильнее тяги к немедленному ответу. Человек отменяет одну встречу и вдруг находит время вспомнить детали и свои чувства.
Собственный путь иногда начинается с признания пределов видимости. Отшельник не видит весь склон, зато знает, что написано на знаке перед ним.
Работа в одиночестве помогает сверить собственный способ решения. Час повторения без подсказок показывает, какой приём уже запомнился, а где всё ещё нужна опора.
Маленькое личное пространство может оказаться дороже большого общего. При выборе комнаты решающей бывает дверь, которую можно закрыть на час после рабочего дня.
Отношениям полезна близость с правом отойти. После прогулки в одиночестве человек возвращается с собственным впечатлением, которым ему хочется поделиться.
В тишине из множества впечатлений остаются шаги и дыхание. В таком темпе становится различимым то, что в суете ощущалось общим утомлением.
Фонарь можно поставить возле одной трудной вещи и рассмотреть её. Например, перечитать одно неприятное замечание к работе и выделить в нём точную поправку.
Слишком долгая жизнь в круге света от одного фонаря лишает внешних подсказок. Старый способ работы кажется единственным, пока его никто даже не видел.
Одиночество перестаёт успокаивать, а выйти из него трудно. Привычный вечер без связи вдруг только продлевает чувство, что говорить уже не с кем.
Со Жрицей тишина углубляет наблюдение. С Тройкой Кубков после неё появляется круг, где можно вслух назвать найденное.
Путник, который проводит ночь у дорожных знаков. Утром он может рассказать, где камни требуют особой осторожности.
Фонарь высвечивает камень целиком и только часть дорожки за ним. Самая тёмная зона начинается там, где взгляд обычно ищет горизонт.
Раньше у человека уже был период, когда пришлось искать ответ в одиночку. Полученная тогда привычка проверять свои догадки помогает сейчас.
Пока сосредоточенность требует уединения и защищённого времени. Обсуждение движется медленнее, зато одна важная деталь уже стала различима.
Углублённая работа над одним вопросом может дать решение, пригодное при возвращении к людям. Остальная дорога способна проясниться уже после этого шага.

wheel-of-fortune
Колесо Фортуны показывает перемену, которую приводит в движение весь сад. Поток нажимает на лопасти, и с мокрого обода срываются листья. В момент поворота ещё можно выбрать, где встать, чтобы вода прошла мимо.
Привычная расстановка изменяется под действием более широких событий. У дворовой мастерской появляется спрос в тот сезон, когда рядом закрывается большая ремонтная площадка.
Новое положение вызывает смесь азарта и растерянности. Привычный способ определять удачный день перестаёт работать, когда внезапно открывается свободное время.
Снаружи каждый оборот похож на предыдущий. Знание цикла складывается из того, что меняется между ними, как меняет уровень вода после листопада.
В деле появились обстоятельства, при которых прежний запасной вариант подходит лучше основного. Черновик со скромным бюджетом вдруг оказывается пригодным для срока, который сократили на месяц.
Разные сезоны приносят разные расходы. Тот, кто летом отложил деньги на обслуживание дома, встречает первый холод с уже оплаченным ремонтом.
В отношениях меняется ритм, когда жизнь одного входит в новую фазу. Новый рабочий график даёт повод заново решить, какой вечер останется общим.
Смена темпа иногда ощущается как шаг с движущейся опоры на землю. Даже радостная новость может оставить усталость после нескольких часов резкой перемены планов.
У поворота можно заметить открывшееся место. Давно отложенный звонок становится своевременным, когда у собеседника закончился его самый загруженный сезон.
Ожидание удачи вытесняет подготовку. В запасной сезон человек расходует весь остаток, рассчитывая, что за ним уже идёт доходный.
Цикл задерживается там, где все ждут возвращения прежних времён. Разговор снова доходит до прошлогоднего уклада, хотя его основные условия давно переменились.
Со Смертью следующий оборот начинается после окончания старой формы. С Двойкой Пентаклей внимание уходит на повседневный ритм среди более крупной перемены.
Мельник, который знает, как звучит вода перед сменой уровня. Он привык готовить каналы до того, как мельницу начнёт трясти.
Капли с обода показывают направление движения. Лист вот-вот упадёт, хотя на мгновение висит вместе с ним.
Прошлая перемена положения открыла нынешние условия. То, что тогда выглядело случайным совпадением, могло оставить новый круг знакомых или новый способ зарабатывать.
Темп сейчас задаёт движение более крупное, чем планы одного участника. Начинает меняться доступность того, что ещё недавно давалось в привычное время.
Новый оборот может сделать пригодными запасы и идеи, отложенные раньше. Некоторые связи сохранятся, хотя обстоятельства для встречи будут уже другими.

justice
Справедливость взвешивает поступки вместе с их последствиями. В саду выверенные чаши удерживают два камня на одном уровне. Прежде чем сравнивать, приходится очистить каждую от того, что попало туда случайно.
Для решения нужны сведения, на которые можно положиться при споре. В общем деле таким сведением бывает запись, сделанная в день передачи денег при обоих участниках.
Хочется проверить, освещает ли собственный взгляд обе стороны. Вспомнив обиду, человек может отдельно назвать, какое обещание было дано и что он ожидал сверх него.
Равное обращение иногда требует понять разницу в положении. Две одинаковые лейки мало уравнивают работу, если один человек носит воду через весь участок.
Оценка полезна, пока её критерии доступны до результата. Ученик может исправить работу, когда знает, за что сняли балл и по какому примеру это видно.
Отношения с деньгами и жильём проясняются на бумаге. Список вещей с датами покупок облегчает разговор о разделе после переезда.
Справедливое участие видно по тому, как устроены неудобные обязанности. Система дежурств работает, когда оба одинаково могут обменять тяжёлый для себя день.
Напряжение ослабевает, когда вещи называют точно. Вечером проще отпустить разговор, после которого понятно, за что человек отвечал сам.
Сильное решение можно объяснить и тому, кого оно огорчило. Например, отказ в обмене сменой становится понятен, если всем доступен один и тот же порядок исключений.
Счёт бывает точным и всё же вводит в заблуждение. За равным числом смен иногда скрывается разница между спокойным понедельником и загруженной субботой.
Правило используют выборочно, закрывая глаза на собственные исключения. Тогда внешний порядок держится до первого вопроса о похожем случае.
С Королём Мечей проверяемые основания ложатся в ясное решение. С Луной важно дождаться таких деталей, которые не зависят от одного впечатления.
Мерщик, готовый сравнить вес камней при обоих владельцах. Его особенно ценят там, где никто из спорящих не доверяет чужой памяти.
Каждый камень находится в собственной чаше, и между ними есть зазор. Проще сравнить их вес, когда ничто не опирается сразу на обе.
Нынешнее положение выросло из прежних обещаний и условий обмена. Теперь можно увидеть, на кого легла их цена.
Сейчас спор дошёл до проверки оснований. Положение каждого становится яснее, когда рядом оказываются общая договорённость и записи о том, как её соблюдали.
Сверка свидетельств может дать прочное основание для решения. Участникам могут достаться разные последствия, если обнаружится, что одинаковые условия в прошлом соблюдались по-разному.

hanged-man
Повешенный обживает вынужденную паузу. Качели замерли над водой, и сад в отражении перевёрнут. Пока движение прервалось, видны детали, которые на обычной высоте терялись.
Точка остановки меняет положение наблюдателя. Задержка открытия мастерской даёт будущему хозяину время впервые побыть на месте в часы, когда туда будут приходить люди.
Возникает ощущение подвешенности между привычным делом и ещё не сложившимся занятием. Сначала оно тревожит, затем иногда появляется интерес к свободным часам.
Пауза может затронуть роль, которой человек держался годами. В команде ему временно поручают наблюдать, и он впервые видит работу тех, кого привык подгонять.
Проверка проекта со стороны пользователя выявляет то, что изнутри казалось неважным. Например, ручка открывается удобно тому, кто сам её установил, а для остальных её движение неожиданно.
Не каждое вложение даёт быстрый возврат. Временная потеря сдаваемой комнаты во время ремонта может изменить представление о том, как ей лучше распорядиться потом.
Пауза в общем ритме обнаруживает скрытую работу. Когда один уезжает ненадолго, за столом становятся заметны мелочи, которые раньше делались только его рукой.
После резкой остановки суета иногда ещё некоторое время продолжается внутри. Затем тишина становится похожа на воду, успевшую выровняться после раскачивания.
Изменение точки зрения уже считается движением. Обед у окна, мимо которого обычно спешили, может впервые показать, когда во дворе шумно.
Ждать легко начать по привычке. Если для ответа давно есть всё нужное, новая отсрочка может служить лишь защитой от неприятного решения.
Застой колеблется между попыткой сорваться с места и желанием ещё немного подождать. Ни один ракурс не успевает стать привычным и полезным.
С Отшельником пауза отдаёт время изучению детали. С Колесницей всё зависит от того, какой прежний курс потерял смысл за время остановки.
Дежурный на остановившихся качелях. Он терпеливо различает в отражении то, мимо чего другие проходят сверху.
Пустое сиденье оставляет зрителю выбор, где смотреть на сад. Вода показывает ту же сцену с невозможной для обычной прогулки стороны.
Прежняя задержка изменила понимание дела. Из неё мог сохраниться способ отделять видимость быстроты от настоящего продвижения.
Происходящее временно застыло, и из этого положения виднее действия соседей. Тот, кто обычно задаёт темп, сейчас наблюдает за ответом других.
Если пауза продлится, может измениться само представление о цели. То, что раньше считалось помехой, способно оказаться причиной выбрать другой маршрут.

death
Смерть обозначает конец формы, которая своё прожила. Расколотый ствол больше не держит крону, а возле него уже растёт молодой побег. Новый рост виден рядом с утратой, и у обоих свой срок.
Необратимая перемена требует пересмотреть то, что ещё вчера считалось опорой. Закрытая мастерская может оставить инструменты и учеников, хотя прежнего места встреч больше нет.
Чувства расходятся между печалью по исчезнувшему и облегчением, что за ним больше не нужно ухаживать. Такое случается, когда разбор вещей завершает долго тянувшийся отъезд.
Утрата очерчивает наследство. Обстановка старого дома рассыпается, а привычка приглашать людей к большому столу переезжает в новое место.
Профессия или проект могут закончиться раньше, чем исчезнут навыки. Распавшаяся редакция оставляет людей, которые всё ещё умеют держать сложный выпуск вдвоём.
Содержание пустого помещения поглощает силы и деньги. Отказ от него может высвободить средства, хотя потребует расстаться с вещами, которым прежде находилось место.
Прежний способ отношений может завершиться сам по себе. После отъезда взрослых детей семья заново учится звонить по желанию, когда из быта исчезает обязанность встречаться ежедневно.
Тишина после завершения иногда ощущается как заметный холод. Потом в освободившемся дне становится слышно, на что уже давно не было сил.
Свет карты в честном прощании перед новой работой. Оставленный ствол ещё даёт почву, когда время поливать его крону уже прошло.
Требование немедленно начать заново обесценивает утерянное. Человек хранит пустое место, хотя снаружи его просят уже встречать гостей и радоваться перемене.
Отжившую форму поддерживают из последних сил. Так несколько человек продолжают каждую неделю приходить на встречу, которая давно перестала им что-либо давать.
С Башней конец происходит внезапнее, чем успевает сложиться план. С Тузом Пентаклей в освободившемся месте уже видна небольшая возможность для дела.
Садовник, который оставляет старый ствол разлагаться и следит, куда уходит молодая поросль. Он умеет замечать оба темпа сразу.
Старая древесина и молодой рост занимают разные участки изображения. Живой побег виден возле излома, подальше от тяжёлой верхней части дерева.
Давнее завершение изменило доступные возможности. В нынешнее дело перешли люди и навыки, которых оно не сумело унести с собой.
Прежняя форма уже закончилась, хотя её следы ещё вокруг. Разные участники с разной скоростью понимают, что из старого события можно сохранить.
Может появиться место для нового дела, когда перестанет уходить время на поддержку прежнего. Первые ростки способны обнаружиться позднее, чем хотелось поначалу.

temperance
Умеренность соединяет разное в рабочей пропорции. Вода переходит из верхнего кувшина в нижний одной струёй. Согласие здесь поддерживает мера, которую меняют вместе с напором.
Ситуация просит регулировки в мелочах. Два человека, привыкшие работать в разное время, могут найти короткий общий час, в который удобно принимать решения.
Внутреннее состояние ровнее, когда день допускает несколько скоростей. После напряжённого утра человеку легче сохранить силы, если вечер оставляет место спокойной работе.
Разное можно соединить, дав каждой части сохранить своё свойство. В воде для черенков старая привычная примесь и новая среда смешиваются понемногу.
При освоении материала пригодны два способа проверки. Чередование коротких занятий с одной длинной задачей показывает, где знания уже можно применять.
Устойчивые расходы требуют подстройки к сезону. Изменение одного платежа может дать нужную передышку, когда сразу менять жильё слишком тяжело.
Компромисс получается заметить в обычном дне. Соседи по комнате находят время для гостей и часы тишины, а затем проверяют, подходит ли им этот порядок.
Ровный звук струи помогает представить день, в котором напряжение убывает постепенно. После нескольких спокойных вечеров знакомая спешка может начать казаться громче.
Свет карты в бережной проверке пропорции. Одно малое изменение оказывается убедительнее, когда появляется возможность сравнить с ним прежний ход дела.
Сглаживание всех различий может оставить без голоса того, кому действительно тесно. Общее удобное время разговора мало значит, если его выбирают всегда в ущерб одному.
Поток сбивается, потому что порядок меняют сразу в нескольких местах. В итоге трудно понять, почему вчера спокойный час опять оказался занят.
С Двойкой Пентаклей настройка касается двух практических нагрузок. Со Звездой восстановление держится на тихом ориентире и ритме, который удаётся выдержать.
Смотрительница фонтана, которая узнаёт избыток напора по звуку. Её работу видно по ровной поверхности внизу.
Верхний и нижний сосуды стоят на разных уровнях. У нити воды хватает длины соединить их, и последняя часть падения уже видна на пруду.
Прежнее сочетание разных привычек когда-то нашло своё равновесие. Сейчас из того опыта особенно помогает способность менять одну часть за раз.
Соглашение работает, пока участники слышат обратную связь. Временная неточность уже заметна по мелочам распорядка.
За несколькими точными поправками может последовать более ровный период. Новая мера удержится, если её окажется достаточно при обычной нагрузке.

devil
Дьявол показывает удовольствие, которое стало назначать правила. Мотыльки держатся у свечи в клетке, хотя дверца открыта. Привычный свет облегчает выбор ровно до того дня, когда всё остальное перестаёт быть видимым.
Вопрос может держаться на выгоде, которую трудно признать вслух. Человек берёт чужую смену, чтобы услышать благодарность, и потом обнаруживает, что просьбы уже идут по умолчанию.
Притяжение бывает сильнее намерения заняться чем-то другим. Садовник замечает, что третий вечер подряд отложил простую работу ради одного и того же возбуждающего разговора.
Зависимость крепнет там, где знакомый жест приносит мгновенное облегчение от другого чувства. Смысл привычки становится различим после спокойного вечера, в котором её вдруг не было.
В работе привлекательная оплата иногда связывает больше часов, чем стояло в объявлении. Заметить это можно по тому, сколько вечеров отдано ожиданию следующего сообщения.
Покупка или кредит могут держаться на сладком первом впечатлении. Полная стоимость проявляется потом в небольших обязательных платежах, которые меняют повседневный выбор.
Ревность и желание могут делать внимание очень плотным. Сложность слышна в разговоре, где ласковое сообщение уже стало обязательным доказательством верности.
Избыток возбуждения ощущается как яркий свет перед глазами, который остаётся и после закрытой двери. От этого бывает трудно уловить момент обычной усталости.
Свобода начинается с разглядывания дверцы. Один вечер без привычной покупки показывает, какой части ритуала человеку недостаёт сильнее всего.
Тёплая клетка заслоняет цену того, что осталось снаружи. Когда расписание устроено вокруг одной привязанности, даже давно обещанная встреча начинает ощущаться помехой.
Попытка выйти сопровождается качанием между прежней привычкой и строгим запретом. Каждый возврат кажется доказательством, что иначе жить уже не получится.
С Силой появляется возможность выдержать притяжение без резкого жеста. С Башней порядок клетки меняется от события, которое никто внутри не смог предвидеть.
Привратник, который разводит огонь в открытой клетке. Всем хорошо видно пламя, а выход остаётся сбоку.
Свет концентрируется у свечи, хотя створка отбрасывает тень наружу. Мотылёк расположен ближе к огню, чем к щели за прутьями.
Давно найденный способ быстро облегчать усталость мог стать частью нынешнего распорядка. Его достоинства всё ещё помнят даже те, кому теперь мешают расходы времени.
Один привычный источник удовольствия сейчас влияет на решения сильнее других. Это уже заметно по встречам и делам, которые сдвигают ради него.
Может обнаружиться возможность ослабить привязку, когда станет понятна её цена. Некоторое время знакомое притяжение всё ещё способно возвращаться с прежней силой.

tower
Башня обозначает резкое разрушение привычного устройства. Молния высвечивает беседку в тот момент, когда часть кладки уже падает. По открытому краю становится видно, на чём всё прежде держалось.
Неожиданный сбой меняет условия почти сразу. Если помещение затопило накануне выставки, главным становится то, какие работы можно вывезти и где их временно разместить.
Ошибка или новость могут на время оставить без слов. Первое чувство часто связано с потерей знакомого порядка, а мысли о следующих шагах приходят позднее.
Разрушение обнажает слабый стык. После увольнения начальника виднее, какие решения держались на его личных связях, хотя на бумаге выглядели общим правилом.
После сбоя стоит по видимым следам восстановить, что было потеряно. Копия проекта у коллеги может сохранить часть работы даже после поломки основного диска.
Внезапная трата показывает цену отсутствия запасов. После протечки становится видно, какой ремонт был давно необходим и где можно переждать его без лишней платы.
Ссора может открыть вопрос, который держался за стеной вежливости. После резкой реплики становится понятнее, какой из старых договоров люди давно перестали соблюдать.
После вспышки мир на мгновение кажется слишком резким. Стряхнуть ощущение каменной пыли помогают самые знакомые движения, когда снова появляется возможность спокойно их делать.
Карта даёт увидеть конструкцию открытой. После обрушения часть полезного можно вынести, пока остальные участки ещё хорошо различимы.
В панике легко ломать то, что выдержало удар. Поспешное решение закрыть всю работу иногда лишает людей той опоры, которая уже сохранилась.
Треснувшая часть всё ещё держится, и каждый уговаривает себя подождать. Небольшое движение рядом уже заметно, хотя разговор о причинах откладывают.
Со Звездой после удара постепенно появляется ориентир. С Императором особенно видна связь между разрушением и порядком, который держал эту кладку.
Свидетель грозы, первым увидевший излом при вспышке. Через несколько мгновений ему приходится различать место по другим признакам.
Пыль легче и медленнее камня. По этим двум движениям видно, как мало времени отделяет вспышку от разрушения.
Прежний внезапный сбой оставил след в нынешнем устройстве. Некоторые запасные решения появились именно потому, что тогда исчез привычный выход.
Неподвижная раньше конструкция сейчас теряет часть опоры. Рядом одновременно заметны последствия и те элементы, которые после удара всё ещё держатся.
Порядок может измениться резко, если уязвимый участок окончательно сдаст. После этого станут различимы черты дела, которые раньше скрывала его внешняя прочность.

judgement
Суд зовёт ответить на то, что давно назревало. Над грядками слышны колокола, а первые крокусы выходят сквозь прошлогодние листья. Зов становится событием, когда человек узнаёт в нём свою историю.
Прошлое возвращается в виде вопроса, от которого уже трудно отмахнуться. Например, просьба прежнего товарища о разговоре поднимает старое решение в совсем новых обстоятельствах.
Появляется ясность, что относится к тебе лично. Из множества пришедших писем внимание вдруг останавливается на том, на которое много лет хотелось ответить.
Новый взгляд на прошлый поступок может снять тяжесть прежнего объяснения. Человек понимает, что его долгий уход был связан с усталостью, хотя много лет называл его ленью.
Учебный или рабочий итог даёт увидеть развитие целиком. Показ ранней и нынешней версии работы рядом проясняет, чему человек на самом деле научился.
Вопрос собственности может вернуться после семейного разговора. Старые бумаги о доме иногда неожиданно помогают осуществить план, который прежде казался мечтой.
Давний поступок требует участия того, кто сам его совершил. Просьба о прощении звучит весомее, когда человек может назвать, что он сделал и какой след это оставило.
После долгого молчания знакомый звук способен вернуть чувство присутствия. Первый ясный звон после зимы бывает таким же пронзительным, как запах оттаявшей земли.
Возможность ответить приходит после узнавания своего дела. Подняв записку из старого ящика, человек может решить, что стоит закончить начатый тогда разговор.
Чужой призыв заглушает собственный голос. Человек зовёт всех за собой по новому пути, прежде чем выяснит, готовы ли они куда-нибудь идти.
Отклик задерживается из стыда или страха показаться прежним. Старое письмо остаётся в черновиках, хотя через него уже можно было бы многое прояснить.
С Шестёркой Кубков давний опыт возвращается через конкретное воспоминание. Со Справедливостью из признанного поступка вырастает необходимость учитывать его последствия.
Звонарь, слышащий, как один удар уходит в разные углы сада. Даже знакомое утреннее дело достигает каждого в его собственной точке пути.
Цветы открываются у самой земли, и их легко пропустить в поиске колоколов. Событие на высоте здесь имеет отклик внизу.
Прошлая история осталась открытой, хотя о ней подолгу никто не говорил. Сейчас она вернулась через человека или вещь, у которых сохранилась память о ней.
Ответ назрел, и люди уже по-разному слышат один и тот же зов. У каждого становится заметнее связь с тем, что давно ждало признания.
Отложенный разговор может перейти в действие, когда один из участников назовёт свою часть истории. Услышанное может изменить взгляд на старый опыт.

world
Мир показывает целое, собранное из пройденных частей. Дорожки сходятся к фонтану, и с высоты читается устройство сада. Здесь можно остановиться и увидеть связь между местами, которые прежде удавалось посещать только порознь.
Цикл завершён настолько, что его итог уже доступен взгляду. Можно собрать работы в одну выставку и по соседству вещей увидеть, чему был посвящён долгий поиск.
Чувство завершения бывает спокойным, без желания сразу занять освободившееся время. Вещи наконец разложены по местам, и можно посидеть дома целый вечер.
Место человека в большом деле проступает рядом с местами других. Последняя встреча команды даёт услышать, какие незаметные жесты каждого оказались нужными остальным.
Готовность проверяется тем, что результат можно передать. Если задание проходит из одних рук в другие вместе с понятными пояснениями, работа выдержала свой круг.
Пространство стало обжитым, когда хватает места и рутине, и отдыху. После ремонта в доме наконец можно принимать гостей без обычного обхода коробок.
Связь выдерживает разные ритмы, пока остаётся место для общей жизни. В большой семье участники могут жить в разных городах и всё же знать, что приготовят вместе в ближайшую встречу.
После длинного пути телу иногда приятнее всего остаться на месте. Скамья у воды даёт возможность почувствовать, сколько шагов привели к этому вечеру.
Завершение стоит сделать видимым. Последнее письмо участникам может собрать вместе фотографии и названия работ, которые долго существовали раздельно.
Стремление достичь идеальной формы отодвигает точку окончания. Из-за полировки последней детали живое общее дело надолго остаётся запертым в мастерской.
Почти весь круг пройден, но у людей разное представление о последней части. Праздник откладывается, пока никто не решается назвать условие, после которого его можно устроить.
С Шутом рядом завершение уже соприкасается с новым первым шагом. С Десяткой Пентаклей общий итог обретает место, которое может достаться следующим хозяевам.
Знаток сада, способный показать, где заканчиваются тропы и почему между ними оставили промежутки. С высоты он видит работу тех, кто ходил внизу.
Изогнутый венок собирает четыре участка изображения вокруг центра. Пространству между ветвями хватает просветов, чтобы за ними читались дорожки.
Прежний полный цикл дал умение узнавать целое по частям. Нынешняя уверенность опирается на опыт однажды увидеть работу до конца.
В укладе сейчас хорошо видны связи между его частями. Отдельные решения уже можно оценить по тому, как они служат устройству целиком.
Долгое дело, возможно, представят другим в завершённом виде. Общий показ может открыть участникам ту часть труда, которая была скрыта от каждого по отдельности.

wands-ace
Туз Жезлов приносит первый порыв к делу. Из тёмной земли поднимается ветка, и в трещине коры уже видно тепло. Побег просит небольшой пробы, прежде чем ему можно отдать весь участок.
Вопрос оживает от одного выполнимого действия. Заготовка из обрезков покажет, стоит ли браться за целую мебельную серию.
Новый интерес заметен по желанию вернуться к вещи без напоминания. После позднего ужина руки сами тянутся к незаконченной поделке.
Замысел часто начинается со смутного телесного узнавания. Человек берёт в руки непривычный материал и понимает, что именно так давно хотел работать.
Первый образец помогает найти предмет учёбы. Попытка выточить ручку выявит приём, ради которого стоит пойти к мастеру.
Небольшая сумма даёт время проверить интерес. Одного купленного инструмента пока хватает, чтобы понять, где им пользоваться и нужен ли второй.
Симпатия заметна по неожиданному приглашению. Прогулка после общей работы покажет, интересно ли двоим встречаться вне неё.
После долгого однообразия новый запах или свет возвращает остроту внимания. Усталый человек замечает, что ему впервые за неделю хочется выйти во двор.
Искру поддерживает простое дело с быстрым видимым результатом. Несколько набросков за вечер дают материал, к которому завтра можно вернуться.
Первый подъём легко потратить на покупки и объявления. Тогда к утру остаются упаковки, а ни один инструмент ещё не опробован.
Намерение задерживается, если первая попытка кажется слишком мелкой. В ожидании подходящей мастерской ветка на подоконнике успевает высохнуть.
С Магом порыв получает приём и инструмент. С Семёркой Пентаклей виднее, сколько времени молодому побегу предстоит расти.
Тот, кто увидел тепло под корой, пока сад ещё выглядит спящим. Ему достаточно одного живого признака, чтобы начать.
Свечение идёт из узкой щели, а у ветки уже есть почка. Живое изменение занимает пока совсем малый участок.
Недавний интерес пробудил силы, которые прежде уходили на рутину. Из той первой пробы мог сохраниться черновик, пригодный сейчас.
У начинания есть источник энергии и ближайший шаг. О его продолжении пока удаётся судить только по коротким пробам.
Порыв может вырасти в занятие, к которому хочется возвращаться. Опыт первой недели покажет, какая часть дела удерживает внимание после новизны.

wands-two
Двойка Жезлов смотрит, куда приложить уже доступную силу. От парапета видно две дороги. Выбор маршрута зависит от того, какие возможности останутся после ухода с террасы.
Пока обе линии открыты, можно сравнить то, чего потребует каждая. Разговор с двумя группами помогает выяснить, где к новому участнику готовы сейчас.
Уверенность соседствует с непривычной ответственностью выбирать. Человек начинает примерять к каждому варианту конкретный день в своей жизни.
Широкий вид поднимает вопрос о собственной мере свободы. Может оказаться, что ценнее иметь утро для своего дела, чем жить ближе к самому центру событий.
Прежде чем расширять работу, полезно увидеть, что изменится в распорядке. Один пробный заказ из другого города покажет цену доставки и созвонов.
Расходы стоит сравнивать по общему устройству будущих недель. Дешёвая комната может потребовать дополнительных поездок в те же часы, что нужны для работы.
Общий выбор рождается из двух отдельных представлений. Планируя отъезд, люди называют, чем каждому хотелось бы продолжать заниматься по выходным.
С высоты легко утомиться от всех возможных дорог. После тихой прогулки до ближайшей развилки дальнейший выбор иногда воспринимается спокойнее.
Свет карты в ясной пробе направления. По одной дороге можно пройти до первого ориентира, сохранив время вернуться к развилке.
Вид с террасы соблазняет планировать дольше, чем позволяет сезон. К моменту решения один из путей уже может быть закрыт на ремонт.
Человек заранее выбирает самое знакомое, чтобы не сравнивать возможности. Новый маршрут остаётся на карте, хотя его удобство никто ещё не проверял.
С Двойкой Мечей вопрос упирается в трудность назвать предпочтение. С Тройкой Жезлов одна из дорог уже выбрана и приносит первые вести.
Путник у ограды, придерживающий одну из двух ветвей. У него есть минутное преимущество высоты перед теми, кто уже идёт внизу.
Один жезл опирается на камень, другой ещё можно унести. Два пути читаются именно из точки, где жезлы оказываются рядом.
В прошлом была развилка, на которой удалось собрать несколько жизнеспособных вариантов. Часть нынешней свободы осталась от того выбора.
В распоряжении участников есть больше одного направления. Сейчас виднее стоимость ближайшего отрезка каждого из путей.
Планы могут сузиться до одного маршрута, когда появятся сведения о сроках и силах. У второго варианта может сохраниться роль запасного выхода.

wands-three
Тройка Жезлов ждёт ответа на сделанный шаг. За цветущими опорами виден мост и маленький огонь вдали. Теперь дело зависит ещё и от людей, которым оно было доверено.
Первая отправка уже позади, и пора понять, что придёт в ответ. Отклик на приглашение иногда полезнее числа получателей.
Появляется спокойное ожидание. После того как пакет передали с посыльным, привычка мысленно проверять его содержимое ослабевает.
Выход во внешний мир меняет смысл работы. Первые отзывы показывают назначение вещи, которое создатель не мог узнать за верстаком.
После небольшой поставки пора сверить интерес и возможности исполнения. Несколько повторных заказов могут потребовать другого запаса сырья.
Расширение приносит деньги позже, чем возникают расходы. Первую поездку или отправку приходится оплачивать до того, как становится виден спрос.
В отношениях уже сделан жест, который обретает смысл у другого человека. На приглашение пожить вместе требуется время ответить со своим представлением о быте.
Ожидание ощущается как взгляд вдаль после трудного подъёма. Когда огонёк заметен, легче расслабить пальцы, всё ещё сжимающие ограду.
Видимость результата можно поддержать простым вниманием. Договорённый срок ответа избавляет от ежедневной проверки пустой почты.
Короткий свет над мостом легко принять за подтверждение всех планов. Назначать следующую поставку рано, пока никто не знает, как дошла первая.
Задержка заставляет переделывать уже отправленное в воображении. Полезные сведения при этом могут оставаться в стороне, в обычном письме другого участника.
С Колесницей путь становится быстрее при ясном курсе. С Семёркой Пентаклей дорога уже началась, а отдача всё ещё зависит от длительности сезона.
Тот, кто провожает фонарь взглядом. Ему уже есть о чём спросить, когда путник вернётся через мост.
Стебли находятся ближе моста и ярче читаются. Далёкий огонёк так мал, что его легко увидеть только после паузы.
В нынешние обстоятельства вывел сделанный прежде шаг за пределы знакомого. Его настоящий размер тогда нельзя было определить с места отправки.
Связь с внешним миром уже устроена, хотя ответ поступает по частям. Из них начинает складываться картина возможного продолжения.
Возможен ответ, который сделает прежний шаг частью регулярной работы. Для её продолжения может понадобиться изменить первоначальный объём или сроки.

wands-four
Четвёрка Жезлов находит повод побыть вместе. Гирлянда держится на четырёх шестах, и под ней остаётся место столу. Устроенный полог хорош тем, что сюда легко пригласить других.
У дела появился этап, который можно разделить с участниками. Небольшое застолье по окончании ремонта помогает прожить первую ночь дома как событие.
Становится легче занимать своё место среди знакомых. Радость заметна по тому, что человек добровольно приходит раньше помочь накрыть стол.
Праздник даёт общую форму времени. Поправляя гирлянду, участники могут впервые увидеть законченный двор глазами будущих гостей.
На работе промежуточный итог нуждается в короткой остановке. Показ готовой части возвращает силы команде и даёт проверить, удобно ли ею пользоваться.
Устойчивый дом узнаётся по возможности собраться без тяжёлых приготовлений. Важнее всего может оказаться общий стол, которому нашлось место после переезда.
В близости появляется общее место и обычай. Семейный вечер держится, когда подготовка посильна каждому и гостю можно прийти без особого повода.
Свет в укрытой части двора снимает напряжение длинного дня. Иногда достаточно услышать знакомый смех до того, как входишь за ограду.
Удачное событие помещается в простой форме. Несколько людей, открытая калитка и знакомая еда позволяют отметить работу в её настоящем масштабе.
Традиция теряет теплоту, когда подготовка ложится на одного. Чтобы гирлянда висела ровно, её приходится крепить в каждом углу.
Общее дело почти готово, а собраться пока не удаётся. Когда планы расходятся, праздник легко превращается в обязанность согласовать ещё один срок.
С Тройкой Кубков заметнее радость самой встречи. С Миром общая точка подводит итог более длинной дороге.
Хозяин, зажигающий фонарь раньше прихода гостей. Он оставляет проход открытым и проверяет, видно ли стол со входа.
Опоры расположены по углам, поэтому центр свободен. Под цветами достаточно высоты для стоящих людей.
Прежний опыт праздника или хорошо устроенного совместного быта стал мерой нынешнего удобства. От него осталась привычка оставлять время на встречу.
Участники достигли точки, в которой способны остановиться и увидеть результат вместе. Происходящее приближается к простому общему обряду.
Вероятна встреча, которая поможет заметить небольшое завершение. Повторить её будет легче, если каждый сможет внести посильный вклад в подготовку.

wands-five
Пятёрка Жезлов поднимает шум тесного участка. Ветки сталкиваются, и рыхлая земля летит в стороны. Из борьбы может выйти удачный приём, если каждому достанется место для пробы.
Несогласие проявляется через одновременные действия. Когда все начинают исправлять один чертёж, полезно сначала увидеть, какие разные задачи они на нём решают.
В соревновании просыпается азарт. Человек замечает, что громче всего спорит там, где ему самому интересно испытать собственное умение.
Столкновение выявляет скрытое сходство желаний. Садовники заняли один край грядки, потому что каждый выбрал самое удобное место для воды.
Рабочий спор пригодится, когда можно сравнить результаты. Два способа крепления легче обсудить после одинаковой пробной нагрузки.
Несколько небольших расходов конкурируют за одну сумму. Потребность каждого яснее, если он может показать, что конкретно даст его покупка в общем доме.
Шутливое состязание оживляет близость, пока оба могут остановиться. У старой ссоры другой звук, когда победа в ней становится важнее совместного вечера.
Обстановка похожа на комнату с несколькими голосами сразу. После выхода тишина на лестнице может поначалу казаться непривычно глубокой.
Спор легче перевести в честную пробу. Каждый получает один и тот же материал и сам показывает, что получается при его способе.
Человек может подавлять соседа одним шумом. В тесной работе разбросанная по участку земля затрудняет следующий шаг уже всем.
Участники изображают согласие, хотя каждый продолжает тянуть в свою сторону. Скрытая борьба проявляется позже в мелких отклонениях от решения.
С Шестёркой Жезлов из общей толкотни выделяется удачная работа. С Пятёркой Мечей состязание переходит черту, за которой победа разрушает сотрудничество.
Соперник на грядке, который искренне хочет попробовать свой ход. Ему нужен такой же простор, какой он занимает у других.
У веток разные направления роста, а корни остаются совсем близко. Видно, почему даже малое движение оказывается общим событием.
Прошлое соперничество могло дать нынешнему делу испытанные приёмы и старые обиды. Часть участников помнит, кому тогда дали место для пробы.
Несколько намерений сталкиваются прямо на рабочем участке. Пока открыты разные способы решить задачу, и общий ритм сбивается от каждого нового хода.
Спор может перейти в проверку, если у разных участников окажется одинаковый доступ к материалу. Без этого часть разногласий способна уйти в скрытое соперничество.

wands-six
Шестёрка Жезлов выносит результат на видное место. Лавр висит выше остальных ветвей, и его можно различить издали. Признание показывает, что в работе увидели другие, и не исчерпывает её ценности.
Чей-то вклад получает внимание и становится ориентиром. После удачного выступления слушатели могут назвать, какой пример помог им понять трудное место.
Публичное признание иногда возвращает доверие собственному голосу. Человек вспоминает, что волновался, и всё же согласился показать старый проект.
Успех становится устойчивее, когда в нём есть место помощникам. Венок выделяет одного, а дорогу для него приготовило несколько человек.
Хороший отзыв выгодно перевести в сведения о результате. На следующую работу пригодится понимание, какой именно приём заметили и попросили повторить.
Признание может помочь получить заказ или договориться о цене. Убедительнее общей похвалы конкретное свидетельство о законченной работе.
Радоваться за близкого легче, когда известна цена его стараний. Друг приходит на показ работы, о которой месяцами слышал за вечерним чаем.
Удачный день может ощущаться как лёгкость расправленных плеч. После него приятно спокойно пройти домой без необходимости ещё кого-то убеждать.
Лавр удобно разделить словами благодарности. Человек со сцены называет того, кто вовремя нашёл материал, без которого работа бы встала.
Успех легко перепутать с привычным правом быть первым. Постоянная погоня за похвалой меняет даже то, какие части общей работы показывают.
Вклад получил меньше внимания, чем ожидалось. Из-за этого человек может перестать замечать отдельные отзывы, в которых уже есть признание.
С Пятёркой Жезлов видно, как из множества попыток выделилась одна удачная. С Солнцем его легче отметить вместе с теми, кто участвовал.
Участник шествия, несущий лавр выше листвы. Когда он опускает руки, становятся видны остальные, без которых колонна не двигалась.
Венок притягивает взгляд. Нижние жезлы остаются различимы и продолжают образовывать ряд.
Прошлый видимый успех дал человеку право говорить смелее. От времени той работы мог сохраниться круг людей, готовых поддержать новую попытку.
Результат уже заметен, и кто-то становится его представителем. Вклад остальных особенно хорошо читается по тому, кого называют при рассказе о работе.
Дело может получить публичное признание после убедительного показа. Последующий интерес будет зависеть от того, сможет ли команда повторить увиденное.

wands-seven
Семёрка Жезлов защищает занятое место. На верхней ступени виден жезл, снизу тянутся ещё шесть. Высота даёт преимущество, а удержать её помогает выбор, на какие движения отвечать.
Своё решение нужно отстоять перед несколькими требованиями сразу. Установив общие часы работы, человек может отдельно ответить на редкую просьбу без отмены всего порядка.
Возникает готовность спорить там, где прежде уступали. Она особенно заметна, когда после первого отказа приходится выдержать недовольное молчание.
Защищать стоит границу, которая даёт жить делу. Место наверху мало значит, если на его охрану уходит всё время и не остаётся сил им пользоваться.
В работе уязвим переход от общего согласия к первым требованиям. Автору полезно назвать, какие части задания можно менять и что должно дойти до проверки.
Домашний бюджет легче удержать при заранее понятной сумме. Когда родственники просят помочь, конкретный предел раскрывает разницу между возможностью и обещанием.
Своё время остаётся предметом личного решения. Спокойный отказ на приглашение позволяет сохранить договор о встрече, которую уже давно ждали.
Напряжение ощущается как усилие мокрой ноги на ступени. Короткая передышка с надёжной опорой даёт заметить, какие мышцы всё ещё зажаты.
Граница становится ясной через одно короткое действие. Закрытая после условленного часа калитка объясняет порядок лучше каждого нового спора.
Привычка видеть нападение портит доступные договоры. Тогда и просьбу переставить общий стул встречают как попытку занять весь верхний двор.
Изматывает необходимость отвечать всем. Слабеющая защита распадается на мелкие споры, и важный рубеж остаётся без внимания.
С Силой границу удаётся удерживать спокойным тоном. С Девяткой Жезлов видно, сколько времени уже уходит на охрану того же места.
Сторож верхней ступени. Он умеет отличать шаг по лестнице от попытки ударить по земле рядом с ней.
Жезлы снизу крупнее вблизи края, и непонятно, где многие из них опираются. У верхнего есть хорошо видимая площадка.
Опыт прежней защиты помог занять нынешнее положение. Из него могла остаться готовность ждать сопротивления даже там, где раньше было спокойно.
Требования подходят с нескольких сторон, а возможность отвечать ограничена. Твёрдость уже проявляется в том, где проходит граница обсуждаемого.
Занятое место может сохраниться, если часть требований потеряет срочность. При постоянной защите другой участок дела рискует остаться без ухода.

wands-eight
Восьмёрка Жезлов приносит быстрое движение сквозь открытое место. Побеги летят в одну сторону, пока воздух между ними свободен. Потом темп изменится, и значение приобретёт место их посадки.
Несколько событий могут уложиться в короткий срок. Письмо, звонок и свободное окно в расписании иногда позволяют закончить дело, зависавшее неделями.
Накопленная энергия находит выход. Человеку приятно заметить, что на давно составленный список вдруг есть силы ответить несколькими делами подряд.
Ускорение проявляет подготовленность. Посылка быстро покидает руки, потому что адрес, упаковка и оплата уже были готовы к её отправке.
Короткое окно помогает довести до конца серию однотипных задач. Общая форма ответа экономит время, пока похожие письма идут один за другим.
От срочности сделки могут вырасти расходы. Когда перевозка сдвинулась на завтра, особенно важны сведения о доплате и времени разгрузки.
Разговор набирает ход после долгого молчания. За один вечер собеседники могут обменяться больше, чем за месяц осторожных сообщений.
Поток дел ощущается как ветер в открытом поле. Когда он стихает, нужна минута, чтобы снова услышать обычный темп собственных шагов.
Пока открылось окно, знакомое движение можно повторить без пауз между каждой попыткой. Такой ритм помогает быстро разослать приглашения по готовому списку.
Скорость распространяет и случайную ошибку. Непроверенный адрес может уйти сразу к нескольким людям, когда никто не остановился перечитать первую строку.
Поток сбивается, если длинная цепочка ждёт одного пропущенного ответа. Несколько готовых действий приходится удерживать в воздухе.
С Колесницей движение получает курс и управление. С Четвёркой Мечей разогнавшемуся делу предстоит найти безопасное место для остановки.
Посыльный, который знает, когда тропа перед ним свободна целиком. Его бег готовили люди, расставлявшие фонари до прихода темноты.
Диагонали побегов почти параллельны. Просвет между ними позволяет различить движение каждого даже при общем направлении.
В прошлом было короткое окно, в которое удалось передать несколько важных вещей. Нынешнее дело движется благодаря тому, что тогда успели сделать.
События пошли подряд, и задержка одного из них почти сразу меняет общий порядок. Прежняя подготовка сейчас видна по лёгкости первых шагов.
Ближайший этап может пройти быстрее, чем предполагали. Значение приобретут условия, в которых быстрый обмен закончится и начнётся обычная работа.

wands-nine
Девятка Жезлов бережёт дело после трудной полосы. На переднем плане осталась опора, а другие шесты держат границу участка. Настороженность понятна, и ей нужен отдых, если охрана продлится.
Усталость меняет оценку опасности. После двух срывов срока третий спокойный день иногда воспринимается как затишье перед новым авралом.
Человек способен собраться при шуме, но с трудом замечает, что уже стало безопаснее. Об этом бывает слышно в слишком резком ответе на безобидный зов.
Защита остаётся частью тела после исчезновения угрозы. Рука продолжает тянуться к закрытому замку перед сном, хотя дежурство давно передано.
Последний участок работы нуждается в запасе сил. Очередную проверку легче пройти, когда список оставшихся задач уже сокращён до действительно необходимых.
После неожиданной траты уверенность возвращает посильный запас. Ценность фонда видна по тому, что мелкая поломка перестаёт сбивать целый месяц.
Близкому может требоваться больше времени, чтобы поверить спокойному тону. Доверие возвращается через несколько случаев, когда прежняя резкая реакция так и не повторилась.
Ожидание слышно по шагам в коридоре раньше, чем видно их причину. Тихий вечер способен понемногу вернуть ощущение обычного порога.
Свет карты в сохранившейся выучке. Человек знает уязвимый участок и может передать наблюдение тому, кто на время сменит его у ограды.
Воинственность съедает время для восстановления. Если каждую новую ветку за оградой принимают за угрозу, садовник так и не уходит спать.
Привычная стойкость больше не даёт прежнего результата. Человек заканчивает день на ногах, а утром уже не помнит, какое дежурство было действительно нужно.
С Девяткой Мечей усталость усиливает тревогу после наступления темноты. С Четвёркой Мечей возникает возможность передать охрану и сделать паузу.
Последний дежурный у ограды. Он знает каждый шест на ощупь и помнит, в каких местах после дождя земля проседает.
Передняя опора отличается от дальнего строя. По её наклону можно понять, где на время остановился наблюдатель.
Прошлый трудный опыт приучил заранее готовиться к помехам. В нынешнем деле эта готовность иногда сохраняется дольше, чем сами помехи.
Участок удержан, но накопилась усталость. Люди постепенно замечают, что часть сил теперь расходуется на ожидание нового удара.
Рубеж может выстоять, если его охрана перестанет зависеть от одного человека. Некоторое время прежние тревоги ещё будут возвращаться при знакомых звуках.

wands-ten
Десятка Жезлов показывает цену слишком тяжёлой ноши. Ветки уже собраны, и сарай светится впереди. Из-за перевеса человек видит меньше дороги, хотя конечная точка совсем недалеко.
Выполнимые по отдельности задачи могут стать непосильными вместе. Перегруз заметен, когда из-за последнего поручения все предыдущие возвращаются с недоделками.
Ответственность начинает ощущаться тяжестью ещё до выхода из дома. Даже приятное приглашение сначала воспринимается как прибавка к списку.
Человек может связывать собственную значимость с количеством взятого. Пауза после передачи простого поручения показывает, как много места занимала эта привычка.
Нагрузку полезно разложить по этапам завершения. Если двум людям передать проверку мелких заказов, один успеет закончить работу, ради которой собрался весь участок.
Мелкие обязательные платежи способны давить вместе. После одного перечня становится видно, какая услуга давно не нужна и почему месяц заканчивается без запаса.
Забота перегружает, когда в ней остаётся только исполнение. В семье можно неделями не замечать, что один человек возит всех и ни разу не выбирал время поездки.
Тяжёлый день проясняется, когда удаётся поставить ношу на пол. Спина и руки ещё помнят вес даже после того, как свет в сарае погас.
Свет карты в знании, где разложить принесённое. Часть веток пригодится другому уже сейчас, если он сможет забрать их у порога.
Чужая благодарность удерживает человека под грузом. Согласия берут заранее, и к моменту отказа кто-то уже рассчитывает на готовую помощь.
Ноша начинает рассыпаться, потому что рук больше не хватает. Первое выпавшее дело иногда показывает, что часть груза можно было оставить в самом начале.
С Императором важно понять, у кого были полномочия раздать работу. С Тройкой Пентаклей груз удаётся разложить по нескольким подходящим рукам.
Работник, возвращающийся последним. Он различает сарай по свету, даже когда связка почти закрывает обзор.
Прямые концы веток собираются выше плеч. Из-за их веса вся фигура немного наклонена вперёд.
Новые поручения когда-то добавились одно за другим и стали обычным распорядком. Сейчас особенно заметна тяжесть того, что так и не распределили заново.
Большая часть дела уже сделана, но завершение легло на слишком узкий круг. У тех, кто несёт ношу, самый простой путь вперёд занял почти всё внимание.
После завершения старого этапа нагрузка может оказаться посильнее. Если её не распределят до начала нового, тот же путь способен снова закончиться перегрузкой.

wands-page
Паж Жезлов осматривает первое живое дело. В руках ученика свежая ветка, на камнях возле него мелькает саламандра. Любопытство здесь уже получило предмет, а привычка заниматься им только складывается.
Новость приносит конкретную возможность. За внезапным приглашением на пробу может скрываться настоящее дело, если на уроке найдётся занятие для собственных рук.
Подъём ощущается как желание сразу всё потрогать. Человек перебирает инструмент и всё же задерживает внимание на одном удачном образце.
Юный интерес надо отличить от привычки собирать новизну. Ветка остаётся в руках достаточно долго, чтобы человек заметил мелкое изменение её цвета.
В работе подходит роль наблюдателя с небольшой задачей. Один измеренный и закреплённый отрезок даёт ученику право задать вопрос о всей конструкции.
Первое вложение лучше знакомит с действительными расходами, если связано с практикой. Купленный пробный материал не так дорог, как целый набор для занятий, которых ещё не было.
Готовность познакомиться видна по открытым простым вопросам. Вечер может потеплеть, когда оба расскажут о недавнем увлечении.
Оживление слышно в голосе и шаге. После свежей работы часы уходят незаметно, а обычная усталость догоняет только в тишине.
Изучение можно начать с одного хорошо видимого свойства. Срез ветки скажет больше о её пригодности, если сравнить его с уже высохшим.
Знакомство с приёмом легко принять за умение им пользоваться. Пересказ чужого приёма легко сделать убедительным до момента, когда его просят повторить на деле.
Человек боится новой пробы после первого неловкого движения. Или так часто меняет предмет, что ни один из опытов не успевает дать ответ.
С Тузом Жезлов у ученика появляется своё первое дело. С Иерофантом рядом доступен старший, готовый показать, как проверить результат.
Ученик у освещённого входа мастерской. Наблюдая за веткой, он впервые различает материал по тому, как тот держится в руках.
Саламандра остаётся возле камня, пока ученик смотрит на ветку. Видимое внизу движение не мешает ему сосредоточиться.
Давнее увлечение могло оставить привычку внимательно смотреть на первые признаки роста. Сейчас оно возвращается с более ясным пониманием, чего ему не хватало.
Интерес уже стал заметен в действии. Сильнее всего он держится там, где есть возможность сделать небольшой выбор самому.
Увлечение может перейти в учёбу, если найдётся первая задача с видимым результатом. Дальнейший интерес будет понятнее после работы с обычным материалом.

wands-knight
Рыцарь Жезлов входит в дело с разбега. Всадник мчится сквозь рощу, и за ним остаётся медный след листьев. Решимость полезна там, где цель уже видна, а остальным ещё нужно успеть за ней.
Открылась возможность быстрого действия. Там, где важно забрать материал до закрытия, лишнее обсуждение может стоить больше, чем ранний выезд.
Порыв даёт уверенность в своих силах. После нескольких дней без движения человек вдруг берётся за первую открытую дверь, пока у него есть ход.
Энергия наезда может скрывать трудность остановиться и дождаться ответа. Помощник едет дальше потому, что в пути ему проще чувствовать пользу.
Рабочий рывок подходит для срочной вылазки. Он полезен, если возвращение уже входит в план и следующий участник знает, что от него потребуется.
Ускорение приносит незапланированные расходы на дорогу и замену покупок. Проверка одного условия заранее покажет, за что придётся платить дважды.
Близость наполняется импульсом, когда один приносит смелое приглашение. Оно лучше доходит до второго, если у того ещё есть время назвать собственные условия.
Любимая спешка ощущается как жар после галопа. Остановка поначалу кажется неудобной, пока дыхание не поймает более ровный темп.
Смелости пригодится короткая задача с ясным финишем. В таком деле первый порыв приносит пользу и оставляет другим возможность продолжать.
Нетерпение толкает к ходу, который приходится разгребать соседям. Прежде чем догонять всадника, они останавливаются поднять рассыпанные вещи.
После резкого старта темп может сорваться. Тогда поздняя попытка всё исправить повторяет ту же спешку в обратную сторону.
С Восьмёркой Жезлов рывок поддерживают внешние обстоятельства. С Рыцарем Пентаклей становится видна цена, за которую скорость можно сделать регулярной.
Гонец с живой веткой вместо герба. Его заметят по опавшим листьям раньше, чем успеют рассмотреть лицо.
Стволы остаются вертикальны, а всадник вырывается вперёд. Листья отмечают пространство, которое он только что покинул.
Прежний решительный шаг открыл теперешние связи. В памяти оставалась скорость удачи, хотя часть сделанного позже пришлось доводить в спокойном темпе.
Событие захвачено сильным начальным порывом. Те, кто двигался медленнее, уже по последствиям выясняют, куда направлено дело.
Возможен быстрый выход на короткую дистанцию. За её пределами движение может замедлиться, когда потребуется согласие людей, которых не было в начале.

wands-queen
Королева Жезлов умеет согреть место своим присутствием. У скамьи уже светлеют цветы, и рядом спокойно сидит чёрный кот. Её уверенность передаётся другим, когда у них остаётся возможность выбрать собственную роль.
В деле назрел человек, способный вызвать интерес у окружающих. Уверенный показ мастерской приглашает новичков самим решить, на какой стол им подойти.
Человек легче проявляет себя, когда доверяет вкусу. На выставку он приносит работу, которую прежде считал слишком личной.
Влияние видно по кругу людей, готовых расти своим способом. Хозяйка сада даёт другому выбрать цветы на вечер и сохраняет его решение на столе.
Выступление или обучение удаются через ясную увлечённость. Ведущая показывает первый трудный приём и сразу отдаёт одну задачу тем, кто его повторил.
Уверенный вкус помогает решить, что покупается для жизни дома. На полезную лампу можно потратить больше, если у её света собираются каждый вечер.
В отношениях тянет к видимой теплоте. Бывает приятно, когда близкий прямо зовёт за стол и одинаково легко принимает отказ.
За день, в котором есть любимое дело, усталость приходит в другом тоне. Её сопровождает желание ещё немного посидеть в тёплом месте.
Открытое присутствие облегчает чужую пробу. Человеку, который принёс незнакомый сорт, выделяют отдельный угол и обещают посмотреть на результат.
Очарование может заполнять комнату до краёв. Тогда чужие тихие идеи остаются неуслышанными, хотя именно они приложимы к работе.
Свет держится с усилием, когда человек постоянно изображает бодрость. Наедине после собрания становится трудно почувствовать собственный интерес.
С Императрицей становятся заметнее условия, которые поддерживают рост. С Шестёркой Жезлов уверенная работа выходит к людям и получает ответ.
Хозяйка вечерней скамьи, рядом с которой легко остаться и трудно потерять голос. Она знает, когда вход открыт для каждого.
Цветок на жезле поднимается выше головы, а кот остаётся у земли. На разных уровнях композиции видны разные состояния покоя.
Чей-то открытый пример мог дать уверенность в своём вкусе. Из встречи сохранилось умение приглашать других к общей работе без лишнего шума.
Сейчас чужое внимание собирается вокруг уверенного присутствия. В центре хорошо видно, кто пользуется этим теплом для собственной пробы.
Может сложиться круг, где работа одного побуждает других попробовать свои силы. Его устойчивость покажет, остаётся ли у всех место для собственного способа работать.

wands-king
Король Жезлов отвечает за направление общего огня. У входа в плодовый сад он держит один жезл, а свет за спиной остаётся в очаге. Его уверенность даёт людям курс и требует сдерживать собственную спешку.
Делу полезен человек, который несёт замысел до дальнего срока. Понимание, для кого в итоге открыт сад, помогает решить, какую часть высаживать первой.
Уверенность чувствуется как готовность отвечать за последствия. Человек берёт слово, пока другие ещё обсуждают, кому достанется первое трудное решение.
Замысел созревает вместе с терпением к чужому способу исполнения. Удаётся удержать общий вид сада, даже если отдельную грядку посадили по совету ученика.
В работе лидер распределяет право действовать. Взяв ответственность за результат, он доверяет исполнителям решать обычные вопросы на месте.
Крупные расходы оправданы тем, что будет ими пользоваться долго. Покупка общей теплицы уместна, когда известны обязанности по её уходу в холодный сезон.
Защитить общее намерение можно без права распоряжаться другим. План переезда выигрывает, когда инициатор объясняет своё желание и даёт близкому время предложить другое место.
Собранное тепло ощущается как огонь, который можно оставить гореть без надзора каждую минуту. Тогда усталость дня уже не требует немедленно занять вечер.
Уверенный замысел легче передать через одну точную цель. Понятная причина открыть калитку помогает дежурному самому решить, как встречать людей в дождь.
Чужую скорость легко принять за отсутствие рвения. Хозяин отдаёт всем свой темп и теряет тех, кто делал надёжно, но спокойно.
Инициатива превращается в окрик, когда горячий человек мечется между задачами. После каждого нового распоряжения садовники ждут следующего и перестают выбирать.
С Императором огонь получает хозяйственный порядок. С Рыцарем Жезлов особенно заметна разница между долгой целью и скоростью выезда.
Старший у ворот, которому приходилось вести людей через несколько разных сезонов. Он держит огонь там, где к его теплу можно вернуться.
Жезл стоит у входа, очаг остаётся дальше. Свет показывает, откуда приходит тепло, хотя хозяйские руки сейчас заняты снаружи.
Прежнее общее дело дало опыт вести людей, пока меняются условия. От той работы остался ясный способ объяснять дальнюю цель.
Сейчас направление уже названо и собрало вокруг себя людей. Многое зависит от того, получат ли они достаточно свободы на своих участках.
Большой замысел может закрепиться в повседневной работе. Его следующий сезон покажет, способен ли он опираться на собственную выучку участников.

cups-ace
Туз Кубков показывает, как рождается чувство. Тихая вода переливается из старой чаши и сразу продолжает движение в пруду. Переполненность может быть радостной, если у неё есть куда уйти.
Готовность принять доброе заметна в небольшом событии. Письмо с благодарностью иногда открывает разговор, который обе стороны давно откладывали.
Чувство появляется раньше подходящих слов. Человек впервые надолго замолкает над музыкой, которая раньше звучала фоном.
То, что трогает сейчас, может касаться давней нехватки тепла. Предложение остаться после ужина вдруг меняет воспоминание о множестве одиноких вечеров.
Творческое начало питается откликом на материал. Один рассказ, прочитанный на занятии вслух, возвращает внимание к теме, которую ученик считал исчерпанной.
Дом становится своим через повторяемое удовольствие. Место для чашки у окна даёт больше поводов здесь задерживаться, чем дорогая покупка на весь угол.
Встреча может тронуть своей непосредственностью. Простой вопрос о самочувствии звучит по-новому, когда собеседник остаётся дослушать ответ.
Облегчение растекается, как тёплое пятно на холодной поверхности. После доброго разговора иногда легче заметить, как долго хотелось просто выдохнуть.
Чувство получает форму через маленький жест. Записка с двумя точными словами может дойти до другого лучше длинного объяснения от переполненного сердца.
Первый восторг заслоняет пределы чаши. Можно так быстро отдать незнакомому человеку все вечера, что собственная жизнь начнёт ощущаться неудобством.
Бывает трудно дать чувству выйти и трудно остановить его поток. Даже небольшая просьба о внимании представляется слишком большим признанием.
Со Звездой открытость возвращается вслед за надеждой. С Двойкой Кубков она получает ответ в жесте равного участника.
Смотритель чистого источника. Он замечает, когда воде пора течь дальше, хотя наполнившаяся чаша всё ещё красива.
Пруд принимает воду, хотя сосуд остаётся полным. Движение легче всего увидеть там, где заканчивается кромка металла.
Давний опыт принятого тепла оставил способность снова откликнуться. Один знакомый жест теперь будит гораздо больше чувств, чем можно ожидать со стороны.
Эмоция уже вышла на поверхность в простой вещи. Пока ясно, что человек затронут, хотя он только ищет слова для произошедшего.
Новый отклик может дать начало близости или творческой работе. Его дальнейший ход станет заметен по тому, найдётся ли способ отвечать на него в обычные дни.

cups-two
Двойка Кубков показывает взаимный отклик. Две чаши стоят над одной водой, и каждой достаётся своё отражение. Близость растёт, когда люди замечают выбор друг друга.
На обеих сторонах уже есть интерес. Предложение заварить чай встречает ответное приглашение остаться подольше, и разговор перестаёт зависеть от одного.
Сочувствие ощущается как возможность говорить в своём темпе. Рядом с другим человеком удаётся наконец услышать и собственные слова.
Взаимность даёт почувствовать границу между двумя переживаниями. После примирения люди могут одинаково хотеть встречи и по-разному помнить её причину.
Рабочее партнёрство начинает складываться после малой общей задачи. Полезно увидеть, готов ли каждый доделать свою часть, когда второй уже ушёл.
Совместная покупка прочнее при понятном согласии о пользовании. Один предмет может обжить дом, если оба знают, куда поставят его и когда он им нужен.
Симпатия приобретает вес в ответном движении. Охотно принятая прогулка становится началом связи, когда другое приглашение приходит уже с противоположной стороны.
В доброй встрече плечи могут опуститься раньше, чем разговор станет откровенным. Спокойная вода под мостом передаёт это телесное облегчение.
Встречное внимание прибавляется в простом обмене. Сделав свой жест, можно оставить другому достаточно времени для его собственного ответа.
Согласие начинают изображать из страха потерять тепло. Одна чаша остаётся пустой, пока каждый вечер наполняют другую по умолчанию.
Темп сбивается от несоответствия жеста и намерения. Один считает встречу обещанием, а второй всё ещё воспринимает её как знакомство.
Со Влюблёнными взаимность ведёт к важному выбору. Со Справедливостью поднимается вопрос о том, как оба примут условия общего договора.
Двое на мосту, каждый со своей чашей. Они могут подойти ближе, сохранив опору на своей стороне.
Граница чаш различима, хотя вода для отражений общая. Переплетённые розы тоже удерживают свой цвет.
Прежде чей-то ответ подтвердил ценность первого жеста. Этот опыт помогает сейчас отличать взаимное участие от простой вежливости.
Внимание идёт с двух сторон. Значение встречи уточняется по тому, кто потом сам предлагает следующий шаг.
Может появиться устойчивая связь с местом для обоих. Основанием станет ряд небольших ответных действий, из которых вырастет доверие.

cups-three
Тройка Кубков делит радость на троих. Над каменным столом сходятся края кубков, и у каждой руки свой путь к центру. Тепло встречи крепнет, если к общему жесту можно присоединиться своим способом.
Хороший результат хочется пережить вместе. Несколько друзей могут отметить чужой успех просто тем, что освобождают один будний вечер.
Принимающий круг возвращает лёгкость. Рассказ, который в одиночестве казался неловким, за столом оказывается началом узнавания.
Общность умеет принимать разные роли. Кто-то произносит тост, кто-то своевременно наполняет кувшин, и оба помогают состояться вечеру.
Командному делу полезна неформальная пауза. Несколько минут за столом после показа дают услышать отзывы, потерявшиеся бы в письменной отчётности.
Общий отдых требует посильных расходов. Встреча у одного дома может быть доступна тем, для кого ресторан превращает приглашение в трудный выбор.
Друзья помогают отношениям дышать. После общего ужина ближе становятся люди, которым прежде не удавалось разговаривать один на один.
Смех снимает тяжесть недели постепенно. После встречи человек может обнаружить, что давно не слышал свой голос таким свободным.
Удачный повод можно предложить без сложных приготовлений. Небольшой стол с едой от трёх человек справляется со встречей лучше, чем дорогой зал наедине.
Сплочённость легко закрывает вход новому. Одна повторяемая шутка за общим столом может оставить гостя на целый вечер без возможности ответить.
Общий праздник перестаёт совпадать с настроением. Часть людей приходит из вежливости, и друг другу всё труднее говорить об этом прямо.
С Четвёркой Жезлов у встречи появляется своё место. С Тройкой Мечей круг способен выдержать ещё и рассказ о неприятном.
Собиратель гостей, умеющий заметить одиноко стоящего у трельяжа. Он приглашает сесть рядом, оставляя право промолчать.
Края встречаются в одной точке, а ручки смотрят в разные стороны. Равное место сохраняется у каждой чаши.
В прежнем круге было место радости, которую не требовалось объяснять. Сохранившаяся привычка звать людей и теперь помогает переживать перемены.
Общий повод уже собрал нескольких участников. Их отклик заметен по тому, как легко каждый добавляет к вечеру что-то своё.
Может сложиться круг регулярных встреч, если участие по-прежнему будет посильным. Привычная компания способна принять ещё одного человека без потери тепла.

cups-four
Четвёрка Кубков задерживает взгляд на привычном. Под ивой стоят знакомые чаши, а одна отдельно попала в свет. Новая возможность остаётся доступной, пока человеку требуется передышка от предложений.
Усталость от похожих вариантов влияет на оценку. В очередной вакансии нужное условие может потеряться среди слов, которые уже много раз читали.
Внутри держится пресыщенность. Человек отказывается от любимого вечера, потому что сейчас сама необходимость выбирать кажется нагрузкой.
Безразличие иногда хранит желание другого качества. После многих шумных встреч человек впервые понимает, насколько скучает по тихому разговору с одним другом.
Пауза в знакомой задаче помогает заново услышать интерес. Один урок из соседнего предмета выявляет связь, которую преподаватель не успел показать в своём курсе.
Трата ради смены впечатления даёт недолгий эффект. При осмотре новой комнаты может обнаружиться, что домашнему отдыху давно мешает режим, а не мебель.
Внимание близкого иногда проходит мимо уже закрывшегося человека. Маленький жест легче принять, если он оставляет возможность побыть одному.
Оцепенение похоже на долгий час под покоем ивы. Силы могут вернуться в простом интересе к предмету, который раньше не требовал усилий заметить.
Пауза даёт возможность вновь выбрать знакомое. За отдельной чашей можно сходить тогда, когда захочется узнать, что в неё налито.
Привычный отказ закрывает и те предложения, которых ждали. Внимание цепляется за прежнее разочарование и пропускает изменение условий.
Интерес пробуждается рывками после долгого однообразия. Бывает трудно отличить настоящее желание подняться от чувства вины за спокойный вечер.
С Отшельником временное уединение помогает рассмотреть состояние. С Тузом Кубков отдельный жест может вернуть способность испытывать отклик.
Сидящий под ивой наблюдатель, привыкший видеть двор с одного места. Покинуть скамью ему легче, когда дорога остаётся короткой.
Отдельная чаша стоит на иной высоте, чем три другие. Чтобы её заметить, достаточно перевести взгляд с края скамьи.
Прежнее однообразие истощило внимание к тому, что раньше радовало. Возможно, тогда несколько раз предложили прежний выбор в другой упаковке.
Вопрос застыл между знакомыми вариантами и чем-то ещё мало замеченным. Тишина здесь уже показывает, какой прежний ход потерял привлекательность.
Интерес может постепенно вернуться через отличающееся предложение. Его смысл станет различим после того, как спадёт усталость от прежних попыток.

cups-five
Пятёрка Кубков даёт время заметить потерю. На переднем плане вылилось содержимое опрокинутых чаш, и внимание естественно остаётся с ним. Две чаши дальше ещё держатся, хотя человек пока не видит их пользы.
Неудавшаяся часть заслоняет остальное. После отмены выставки сперва важнее понять, каких встреч лишились, и только потом оценить сохранённые работы.
Печаль может возвращаться при виде самой обычной вещи. Пустой крючок в прихожей снова напоминает, какая часть привычного вечера исчезла.
Утрата становится частью связной истории через точное имя. Грусть по закрытому саду иногда оказывается грустью по знакомому человеку, которого там встречали.
Неудача вызывает разочарование, но может оставить материалы и опыт. Три отклонённых черновика хотя бы показывают, где следующий автор начнёт с более ясной задачи.
Невозвратная трата меняет дальнейшие решения. После потери задатка можно отдельно увидеть сумму, которой ещё хватает на новый поиск.
Раненому человеку иногда трудно повернуться к тому, кто остался рядом. Тихое присутствие друга даёт опору, даже пока нет желания о ней говорить.
Печаль движется медленнее, чем мысли о ней. Волна возвращается так же внезапно, как слышимый с берега плеск после затишья.
Смысл оставшегося виднее после признания потери. Два целых сосуда можно оставить на месте, вместо того чтобы немедленно наполнять их из долга.
Сожаление превращает обычную память в бесконечную проверку прошлого выбора. Ответы меняются, а пролитая вода к вечеру остаётся той же.
Восстановление может начаться с проблеска интереса и снова отступить. Один смех за столом пока уживается с прежней тяжестью.
С Тройкой Мечей можно различить слова, которые ранили, и их долгий след. Со Звездой за потерей проступает одна живая связь.
Хранитель опрокинутого места. Он знает, что уйти через мост можно позднее и что сейчас кто-то должен спокойно посидеть у воды.
Передние чаши поднимают взгляд к потере, а за ними остаётся путь. Обе части видны одновременно, если отойти на несколько шагов.
Прежняя утрата изменила меру ожиданий. С тех пор человек может заранее сравнивать новое знакомство или дело с тем, которое уже исчезло.
Потерянное пока притягивает больше внимания, чем уцелевшее. Рядом остаются связи и вещи, которым только предстоит снова стать заметными.
Со временем может проясниться, чем ещё способны служить сохранённые опоры. Воспоминание о потере при этом останется частью дальнейшей дороги.

cups-six
Шестёрка Кубков возвращает тепло конкретного воспоминания. На старых ступенях стоят посаженные в чаши фиалки, рядом забыта игрушка. Прошлое остаётся живым, когда человеку удаётся увидеть, что из него пришло в сегодняшний день.
Старое знакомство или вещь может вернуться с новым смыслом. Короткая встреча после долгой разлуки иногда оживляет навык, освоенный вдвоём.
В знакомом запахе вдруг обнаруживается прежнее настроение. Узнавание приносит тепло даже тогда, когда к возвращению в старую жизнь нет желания.
Память выбирает малые вещи, которые можно унести дальше. Из детской игры способен вырасти взрослый способ занимать руки в долгом ожидании.
К ранним учебным пробам можно присмотреться заново. Тетрадь с первыми рисунками показывает темы, к которым человек возвращался прежде всякой оценки.
Вещь досталась от прежнего дома и сохраняет пользу сейчас. Найденная чашка занимает место на полке, хотя сам кухонный гарнитур давно распался.
Нежность живёт в знакомом жесте. Старые друзья вспоминают друг друга по тому, как один привык переставлять сахарницу ближе ко второму.
Воспоминание звучит как детский голос из открытого окна. Оно может на минуту вернуть спокойный ритм, которым давно не удавалось идти.
Хорошее из прежних времён становится подарком, если его можно применить сегодня. Семейный рецепт по-прежнему работает на новом столе.
Из тёплой картины легко вычеркнуть прежнюю тесноту. Решение вернуться в старый дом иногда держится на памяти о лете и забывает о зимней жизни.
Невозможно повторить старое чувство точь-в-точь. Слишком настойчивое воспроизведение деталей может заслонить то, что действительно удалось сохранить.
С Судом одно воспоминание зовёт ответить на старый вопрос. С Десяткой Кубков привычный жест становится частью общей жизни сейчас.
Хранитель игрушки на ступенях. Он понимает, почему простая вещь вызывает долгий разговор у тех, кто помнит её на другом месте.
Игрушка сделана из старого материала, цветы живые. Их соседство даёт сразу заметить разные возрасты вещей.
Прежняя простая забота оставила знакомый способ поддерживать близких. Его смысл сейчас виден яснее, чем в те годы, когда он казался обычным.
Прошлое вернулось через знакомый предмет или жест. Впечатление от него меняет то, как человек понимает сегодняшние отношения.
Старая связь может продолжиться в новом виде. Сохранится та её часть, для которой оба найдут место в нынешнем распорядке.

cups-seven
Семёрка Кубков показывает соблазн многих версий. На ступенях фонтана каждый сосуд скрывает собственный мир. Пока выбор только разглядывают, трудно заметить, чего он потребует после первого восхищения.
Воображение даёт больше вариантов, чем доступно одновременно. Из семи задумок о поездке стоит выделить те, для которых есть время выехать и вернуться.
Ум перебирает возможности и быстро устает. Иногда вечером человек подробно представляет другой быт, а утром с трудом помнит, какой из него действительно хотел.
В каждой привлекательной картине можно узнать отдельное желание. В разных объявлениях о жилье один и тот же человек ищет тишину, статус и близость друзей.
Рабочий замысел проясняется через проверку одного обещанного эффекта. Вместо семи концепций полезно увидеть, сколько людей справляется с формой в собранном образце.
Мечта о покупке скрывает ежедневные издержки. Дальняя дача выглядит прекрасной, пока не приходилось ехать туда после работы с вещами и продуктами.
Ожидания так различны, что другому трудно с ними встретиться. Участники успевают вообразить несколько вариантов будущего, не договорившись даже о следующем вечере.
Множество образов утомляет, как слишком яркие отражения на воде. В тишине постепенно возвращается способность держать внимание на одной вещи.
Из мечты можно вынуть проверяемое желание. Картинка лесного дома иногда сводится к возможности несколько раз в неделю выходить на прогулку к деревьям.
Игрушки фонтана выглядят одинаково доступными, пока никто не тянется за ними. Если бесконечно сравнивать, удобное время для простой пробы проходит.
Утомление от выбора толкает к первому исчезающему варианту. Нужное решение остаётся трудным, даже когда число чаш уменьшилось.
С Луной привлекательные версии легко принять за наблюдение. С Тузом Мечей одно честно названное условие сокращает их число.
Собиратель отражений у ступеней. В необычных предметах он узнаёт желания, к которым давно не находилось дороги.
В чашах лежат вещи, требующие разного обращения. Чтобы увидеть отличие, приходится переводить взгляд с сосуда на его содержимое.
Прежний период больших надежд оставил несколько незавершённых направлений. Сейчас они могут оживать при встрече с возможностью, которая на них похожа.
Вариантов стало достаточно много, и часть из них отражает одно желание по-разному. Пока легко представить результат и труднее представить обычную дорогу к нему.
Картина может сузиться после первой пробы в реальных условиях. Из нескольких ярких вариантов один способен сохранить привлекательность в будний день.

cups-eight
Восьмёрка Кубков разрешает выйти из места, где многое уже собрано. На террасе остаются чаши, и фигура успела отойти к дальнему склону. Их ценность сохраняется, хотя путнику пора искать другое.
Отдаление начинается, когда привычное перестало давать смысл. Человек может спокойно закончить смену и впервые пойти искать место, где нужны его нынешние силы.
Решение чувствуется как тихая усталость, а не внезапная обида. Знакомая встреча проходит приятно и всё же больше не будит желания её повторять.
Старые привязанности могут цениться уже как часть пути. Выходить легче, когда человек способен вспомнить, что хорошего действительно взял с покидаемого места.
Уйти из полноценной работы порой труднее, чем из проваленной. Обновить образцы и попробовать новое позволяют несколько часов снаружи прежнего распорядка.
Вещи, созданные для прошлого дома, не всегда нужны в нынешнем. Решение оставить часть мебели проясняет, чем человек собирается пользоваться после отъезда.
Расстояние показывает, какая часть отношений была привычкой. После спокойного расставания могут сохраняться уважение и память о времени, в котором людям было хорошо.
Первые шаги прочь иногда почти беззвучны. Непривычная тишина по сторонам дороги становится заметней после отдаления от освещённой террасы.
Выйти можно, оставив прежнему ценность. Передача ключей и полезной записи новому человеку бережёт связь без обязанности возвращаться к прежней роли.
Уход от повторяющейся встречи способен лишь сменить место старого вопроса. В новом кругу те же реакции могут вернуться при первом трудном разговоре.
Следующий шаг задерживает страх потерять вложенное. Человек несколько раз доходит до края террасы и возвращается пересчитать чаши.
С Отшельником уход становится временем собственного поиска. Со Смертью подчёркнуто завершение уклада, который до сих пор держал людей вместе.
Уходящий с полностью накрытой террасы. Он успел узнать её уют и уже различает линию следующего склона.
Передние чаши хорошо видны, а фигура почти теряется вдали. Путь вперёд занимает меньше места на карте, чем всё однажды собранное.
Давнее решение покинуть знакомое вывело к нынешнему укладу. Его след заметен в привычке ценить прошлое без желания повторить его целиком.
Связь с прежним местом уже ослабевает. Оставшееся там по-прежнему важно, хотя практические шаги ведут в другую сторону.
Возможен уход, который долго готовился без заметного конфликта. Прошлый опыт при этом может сохранить ценность в той части, которую удастся унести с собой.

cups-nine
Девятка Кубков даёт почувствовать достаток в пределах одного вечера. Чаши на полке собраны, под ними ждёт скамья. Обычное удовольствие становится заметным, когда человек позволяет себе им воспользоваться.
Часть искомого уже есть под рукой. Свободный час в готовой мастерской способен дать больше радости, чем разговор о её будущем расширении.
Удовлетворение звучит как желание остаться там, где уже хорошо. Человек замечает это, когда отказывается искать ещё один повод покинуть дом.
Личное довольство проверяется доступностью для самого человека. Нравящаяся чашка приносит пользу, пока ждёт на столе, а не за стеклом для гостей.
Готовой работе пора послужить автору. Сборник пробных рецептов можно достать для своего ужина и впервые уточнить, какие из них хочется повторить.
Предметы подтверждают достаток через повседневное пользование. Мягкую скамью оценит тот, кто каждый вечер снимает на ней обувь.
У каждого есть собственные радости, и ими можно делиться без обязанности. Один выбирает тихий фильм, другой приносит чай, и вечер устраивает обоих.
Отдых здесь похож на тепло мягкой подушки после долгого дня. Сидя спокойно, человек постепенно перестаёт мысленно искать новое поручение.
Приятное уже наступило, и у него есть конкретная форма. Назвать одну вещь, от которой стало хорошо, помогает различить покой среди ожиданий.
Удовлетворение может замкнуться на собственном удобстве. За хорошо накрытым столом легко пропустить того, кому ни разу не предложили места.
Полка выглядит полной, а пользоваться чашами всё равно трудно. Ожидание более подходящего повода начинает занимать все обычные вечера.
С Четвёркой Кубков важно заметить имеющееся до поисков нового. С Десяткой Кубков личное довольство находит место среди радостей других.
Садовник на выходном, который пришёл в беседку без инструмента. Он умеет ценить уже расставленное по местам.
Чаши высоко, а подушка лежит на уровне рук сидящего. Глаз замечает ряд раньше, чем видит открытое место для себя.
Прежние усилия уже дали часть удобств, которыми теперь можно пользоваться. Когда-то эти небольшие вещи составляли весь предмет желания.
Под рукой есть достаточно, чтобы почувствовать удовольствие в настоящий момент. Человек постепенно замечает, что именно из собранного даёт ему покой.
Достигнутая часть цели может превратиться в устойчивую привычку отдыха. Для этого выстроенный распорядок должен оставлять время пользоваться тем, что уже получено.

cups-ten
Десятка Кубков собирает близких в общем свете. Чаши идут по дуге над садом, а вдали светятся окна дома. Уклад поддерживается, пока у каждого участника есть своё место внутри.
Вопрос касается доброго согласия, которое стало повторяемым. Если в доме знают, у кого гостит заболевший родственник, поддержка перестаёт быть исключительным событием.
Принадлежность чувствуется как возможность возвращаться без представления заслуг. Человеку легче достать тарелку, когда он уже знает, где её хранят.
Общее счастье состоит из устойчивых действий. Именно то, как люди встречают опоздавшего к ужину, показывает, кому в доме рады в обычную неделю.
Слаженная команда умеет делиться готовым делом. После проекта остаётся круг, который знает, в чём участники могут помочь друг другу снова.
Ресурс дома виден в том, кого он способен принять. Дополнительный стул или свободная комната иногда меняют семейную жизнь сильнее внешнего обновления.
Долгое тепло строится на обычаях с местом для разных людей. За общим столом можно оставить место и тому, кто сегодня предпочитает молчать.
Свет знакомого окна помогает ослабить тревогу дороги. С первого запаха ужина начинается ощущение, что можно замедлиться.
Свет сохраняется благодаря людям, которые умеют принять помощь. Тому, кто всегда варил суп, иногда дают прийти к уже накрытому столу.
Показное благополучие превращает общий вечер в проверку лояльности. Опоздавшему приходится скрывать трудности, чтобы семья сохранила привычную картину себя.
Образ идеального дома не совпадает с сегодняшними нуждами. Из-за этого даже искренний жест кажется повторением роли, которой человек давно не может следовать.
С Четвёркой Жезлов общий уклад находит место для праздника. С Десяткой Пентаклей он получает дом и вещи, которые способны пережить нынешнее поколение.
Хранитель окна с ночным светом. Он узнаёт своих по шагам во дворе и умеет встретить того, кто пришёл с неожиданным вопросом.
Дуга кубков обозначает общее пространство, а тёплый свет собирается вдали. Между воротами и домом остаётся дорога.
Семейное или дружеское согласие когда-то дало опыт долговременной опоры. Его след читается в том, как теперь человек принимает гостей и просит о помощи.
Вокруг дела есть круг, готовый поддерживать его в обычные дни. Состояние круга видно по поступкам тех, кто редко оказывается в центре внимания.
Знакомые посильные обязанности могут укрепить совместный уклад. Небольшие изменения позволят сохранить тепло там, где состав участников меняется.

cups-page
Паж Кубков принимает неожиданный ответ всерьёз. Рыбка всплывает из медной чаши, и ученик на мгновение забывает приготовленный вопрос. Необычному впечатлению для начала достаточно внимательного слушателя.
Разговор иногда начинается с маленькой неожиданности. Неловкий рисунок на полях письма иногда говорит о настроении точнее готового приветствия.
Уязвимость рядом с интересом делает взгляд живее. Человек позволяет себе внимательно слушать то, что обычно считал детской темой.
Скрытое чувство иногда проявляется в малом образе. Крошечная рыба может передать радость, для которой долго не находилось слов.
Ученик растёт от возможности показать ещё странную вещь. Бережный вопрос о детали черновика помогает ему сохранить найденный голос.
Негромкое удовольствие часто стоит очень мало. Принесённая домой расписная чашка даёт собственный ритуал без перекройки всех расходов.
Симпатия может проявиться неловко. Искренности хватает в коротком сообщении, которое человек решился отправить без чужой проверки.
Внезапная нежность похожа на лёгкий всплеск в тишине. После него ещё какое-то время хочется прислушиваться к саду.
Взять необычное чувство можно в маленькую форму. Пара линий в блокноте удержат впечатление, для которого пока нет точных слов.
Случайный жест начинает казаться обещанием. Воображение успевает устроить целую встречу, о которой другой человек только вскользь подумал.
Чувство остаётся спрятанным из страха неловкости. Либо оно выражается намёками, для понимания которых собеседнику не хватает половины истории.
С Тузом Кубков чувство уже нашло первый образ. Со Жрицей рядом стоит дать впечатлению отстояться до знакомого смысла.
Ученик, который заглянул в свою чашу и нашёл незнакомое. Теней вокруг хватает, чтобы удивление осталось личным.
У чаши тесный край, а рыбка уже вышла к воздуху. Тот, кто наклонился над ней, должен сохранять покой, чтобы не расплескать воду.
Был небольшой знак внимания, который дал право воспринимать свою чувствительность всерьёз. С тех пор человек легче замечает тихие приглашения.
Необычная эмоция уже просится в слова или рисунок. Пока важнее ясность её первого образа, чем знание, как это воспримут другие.
Тихий порыв может найти безопасную форму выражения. С ответом другого человека станет яснее, была ли это только личная находка или начало разговора.

cups-knight
Рыцарь Кубков везёт предложение, которому нужен бережный ход. Светлая лошадь переходит между прудами, а чаша остаётся на уровне груди. Ценность жеста раскрывается на том берегу, где его могут принять.
К человеку или группе приближается приглашение. О его смысле судят по тому, что обещают на встрече и какого ответа ждут.
Настроение побуждает выразить чувство красиво. Человек долго обдумывает одну фразу и наконец выбирает ту, которую сможет произнести без чужой уверенности.
Забота о форме помогает донести искреннее содержание. Если вся работа ушла на вид чаши, стоит вспомнить, зачем её вообще несут другому.
Мягкая подача меняет отношение к идее. Сделанное для знакомой задачи предложение воспринимают легче, когда его сразу можно испытать у себя.
Сделка может понравиться обстоятельностью и красотой первого показа. Обычную цену всё равно будет видно в расходах после первого месяца.
Уместен жест, в котором учтён адресат. Любимое место другого человека говорит о внимании больше, чем эффектный сюрприз по чужому вкусу.
Спокойный ход даёт удерживать чувство без постоянной встряски. Вечерняя прогулка возвращает телу подходящий темп для долгого разговора.
Искреннему предложению помогает ясная форма. Выбранное время и право ответить позже дают прежнему намёку шанс стать встречей.
Красивый жест заслоняет практическое содержание. Восхищение тихим всадником может оставить без ответа, сможет ли он снова приехать завтра.
Обещание звучит мягко, однако действия остаются неопределёнными. За одной красивой встречей не обязательно следует готовность ещё держать слово.
С Пажом Кубков чувство получает дорогу к адресату. Со Справедливостью становится видно, какие обязательства действительно содержит предложение.
Гонец, который не даёт воде дрогнуть на опасном переходе. Он умеет довезти чувство в том виде, в каком его можно принять.
Всадник и сосуд движутся как одно целое, а вода по обе стороны пути спокойна. У сцены есть место для приближения без скачки.
Чьё-то прежнее искреннее предложение открыло один из нынешних путей. Из него сохранилась привычка взвешивать и смысл предложения, и способ его передать.
Предложение уже в пути или прозвучало. Теперь смысл жеста уточняется по ответу, который ему оставили право дождаться.
Чувство может перейти в поступок, если будет понятен адресат и посильное продолжение. Мягкий тон при этом ещё не определяет конечного ответа.

cups-queen
Королева Кубков умеет оставаться рядом с сильным чувством. Она держит закрытый сосуд у тёмного пруда и даёт глазам привыкнуть к отражениям. Её забота различает, чем можно делиться и что пока требует защиты.
Чуткость помогает прочесть ситуацию вне первых слов. Из паузы в обычном ответе иногда становится понятно, что разговор удобнее продолжить позднее.
Настроение другого улавливается тонко, и поэтому важно знать собственное. После встречи помогает увидеть, какая тяжесть пришла с ней и какая была раньше.
Беречь чувство значит знать предел доступа. Закрытая чаша может хранить историю, которой человек поделится в ином месте и при большем доверии.
При трудной работе полезен собеседник, позволяющий дойти до сути без спешки. В учебной группе это видят, когда после тихого вопроса новичок всё же объясняет свой ход.
Жильё выбирают и по тому, можно ли в нём выдохнуть. Тихий угол с удобной дверью даёт ежедневную пользу, которую трудно прикладывать к цене за метр.
Поддержку видно в памяти о границе. Близкому оставляют тёплый ужин и позволяют самому решить, хочет ли он сегодня говорить.
Чужая тревога может долго звенеть в тишине после встречи. В уединении постепенно возвращается различие между своим настроением и чужим отзвуком.
Понимать другого можно, сохраняя дистанцию. Один вопрос о том, что ему сейчас удобно, помогает выбрать между беседой и спокойным присутствием.
Чуткость перегружает, если заставляет заранее пережить за каждого. Домашний вечер становится дежурством, хотя о помощи никто ещё не просил.
Чувство захлёстывает после долгой привычки его удерживать. Малая просьба звучит резко, потому что прежде человек месяцами обходился без неё.
Со Жрицей чуткость бережёт скрытое. С Королём Кубков рядом появляется способ оставаться спокойным, пока тяжёлое чувство ещё длится.
Хранительница чаши у пруда. Она замечает малую перемену на воде и оставляет себе выбор, когда приблизиться.
Блики воды открыты взгляду, а содержимое чаши скрыто. Два пространства рядом, и у них разные правила доступа.
Прежний опыт доброго слушания помог вырастить способность быть рядом. Сейчас оттуда сохранилась и память о том, как редко личное нужно объяснять спешно.
Внимание к настроению людей сейчас многое меняет. Там, где чувствительность не требует отвечать за всех, участники могут говорить точнее.
Доверие может углубиться через принятые границы и повторённое внимание. Его темп будет зависеть от того, где человеку ещё требуется сохранить своё переживание при себе.

cups-king
Король Кубков держит спокойную речь над взволнованной водой. На мокром камне он сохраняет чашу ровной, пока поверхность пруда рябит. Выдержка полезна, пока оставляет ему право чувствовать происходящее.
Сложный разговор выдержит тот, кто способен долго удерживать тон. Один спокойный вопрос проясняет суть, чем несколько поспешных попыток всех примирить.
Эмоция уже слышна, и человек располагает временем выбрать, как на неё ответить. Это заметно по паузе между неприятным известием и первым обещанием.
Взрослая внимательность удерживает переживание рядом с ответственностью. Испуганный рулевой остаётся способным назвать берег и вести к нему лодку.
Вести людей через напряжение помогает точный разговор без лишнего шума. Руководитель сначала узнаёт, кто что успел, и только потом решает, кому задержаться.
Крупные покупки и долги удобно обсуждать, сохраняя тон при различии взглядов. Разговор после отдыха лучше показывает действительный предел расходов семьи.
Временами поддержка включает и собственный отказ. Близкому честно называют день, когда сил на тяжёлую беседу уже не хватит, и предлагают время, когда её смогут выдержать.
Внутреннее течение может оставаться быстрым при внешнем покое. Когда напряжение проходит, важно ощутить, где в теле всё ещё держится привычное усилие.
Уравновешенность слышна по точному ответу. Знать одну тяжёлую новость и отдельно назвать дальнейший шаг полезнее, чем скрыть оба ради общего спокойствия.
Спокойное лицо иногда служит способом не участвовать. Тогда окружающим остаётся угадывать, из-за чего человек меняет планы при каждом трудном разговоре.
Усталость пробивает сдержанный тон. Резкая короткая фраза сообщает о долгом напряжении, которому раньше не оставляли места.
С Королевой Кубков чувство получает и внимание, и опору. С Умеренностью устойчивый тон становится частью долгого совместного распорядка.
Старший у неспокойной воды, знакомый с её подъёмами. Он удерживает свой сосуд так, чтобы заметить даже малое изменение уровня.
В отражении всё время меняются линии, а край чаши остаётся ровным. Край тёмного берега остаётся резким среди ряби.
Испытанный когда-то способ не поддаваться первому порыву пригодился снова. Из него выросла способность отвечать и слышать, пока другие спорят.
Чувства участников различимы, и ситуация допускает спокойное обсуждение. Выдержка сейчас особенно видна в том, какие слова выбирают после плохой новости.
Может сложиться доверие к человеку, умеющему слышать трудное без спешки. Оно сохранится, если и он сможет открыто обращаться за поддержкой.

swords-ace
Туз Мечей рассекает неясность одним точным словом. Стальной клинок поднимается из трещины среди камней. С ясным лезвием легче начать, хотя сила первого вывода всё ещё зависит от оснований.
Вопрос можно свести к условию, которое обе стороны способны проверить. Если нужен ключ к пятнице, разговор о доступе сразу обретает срок и предмет.
Прояснение чувствуется как короткая тишина после долгого гула. Человек наконец может сказать одну фразу, которая объясняет остальные сомнения.
Название перемены меняет поле действия. После признания, что старая договорённость закончилась, появляются вопросы, которые раньше казались недопустимыми.
Точная постановка задачи часто полезнее быстрого решения. Простой тест с одним входом помогает понять, какая часть метода даёт разные результаты.
В споре о плате нужна одна проверяемая цифра. Когда известен полный месячный счёт, становится легче сравнить реальные варианты жилья.
Прямой вопрос бережёт время обоих. Иногда спросить о намерении встретиться снова легче, чем неделю угадывать его по времени ответа.
Ясная мысль приносит облегчение, похожее на прохладный воздух после душной комнаты. Тело ещё помнит напряжение, когда в голове уже тихо.
Свет карты в слове, которое можно проверить действием. Чёткая просьба назвать срок возвращает разговор к тому, что можно сделать сегодня.
Точная формулировка способна ранить, если её используют для унижения. Доказанная ошибка полезна тому, кому после этого дали возможность её исправить.
Резкость подменяет ясность, и спор начинается вокруг тона. При этом вопрос о факте остаётся таким же нерешённым.
С Семёркой Кубков ясное условие отделяет часть мечтаний от пути. Со Справедливостью первый вывод выдерживает сверку оснований.
Тот, кто точит клинок до единственного движения. Он осматривает камень, прежде чем выбирать место для разреза.
Клинок идёт вверх по линии трещины, а лавр касается лишь пространства рядом. Свет лежит на самой узкой части металла.
Когда-то названный факт изменил весь ход разговора. Его точность может служить опорой сейчас, когда речь снова распадается на впечатления.
Одна деталь уже позволяет ясно описать происходящее. Остальные вопросы постепенно отделяются от того, что было названо.
Прояснение может открыть короткий ход к решению. Оно сохранит силу, если сказанное подтвердится за пределами первого разговора.

swords-two
Двойка Мечей удерживает два решения на одинаковой высоте. Повязка убирает вид на воду, пока сторож держит клинки скрещёнными. Временное равновесие полезно, если позже удастся снова открыть взгляд.
Выбор застыл потому, что у каждого пути есть трудная цена. Двум предложениям о работе бывает полезно приложить описание одной обычной недели.
Пауза защищает от поспешной реакции. Когда одно сообщение резко прерывает вечер, желание отложить телефон может дать время услышать свою мысль.
Равновесие иногда держится на отказе замечать разницу. При мысленной примерке оба пути выглядят похожими, пока человек обходит вопрос, кому придётся помогать ему каждый день.
Для рабочей развилки может не хватать одного наблюдения. Небольшой опыт с обоими методами позволит измерить разницу вместо общего спора о вкусе.
Если оба варианта жилья допустимы по цене, выбор мог застопориться на других расходах. Время дороги станет виднее после поездки с настоящим расписанием.
Нейтралитет сохраняет покой до первого вопроса о встрече. Тишина между близкими усложняется, когда её принимают за решённый спор.
Удерживать одинаковый вес в обеих руках утомительно. После короткой передышки проще заметить, к какой мысли возвращаешься без усилия.
Малую паузу можно употребить для спокойной сверки. Новое свидетельство иногда меняет вес одной стороны без необходимости выбирать тем же вечером.
Осторожность затягивается до момента, когда две дороги начинают закрываться сами. В это время прежнее равновесие легко принять за отсутствие последствий.
Клинки опускаются резко после долгой неподвижности. Вместе с напряжением может уйти и часть сведений, которую так и не сравнили.
С Влюблёнными различие проявляется через ценности. С Тузом Мечей одна точная деталь даёт возможность разнять скрещённые руки.
Ночной страж, желающий сохранить спокойствие на обеих сторонах. Его временная неподвижность даёт другим паузу.
Месяц над водой освещает то, чего сидящий страж пока не видит. Лезвия пересекаются высоко и оставляют низ изображения свободным.
Прежний трудный выбор мог закрепить осторожность перед сравнением. Его след заметен в готовности удерживать обе возможности до последнего.
Две версии всё ещё сохраняют равный вес для участников. Имеющиеся сведения пока расходятся с тем, что каждый боится потерять.
Пауза может закончиться после одного различимого изменения условий. Тогда станет заметнее, почему возможность временно отложить выбор была ценной.

swords-three
Тройка Мечей называет боль, которую трудно развидеть. Три клинка сходятся в красной розе под дождём. Понимание причины даёт переживанию границу, хотя дождь от этого сразу не кончается.
В вопросе есть уязвимое место, задетое действием или словами. Разговор становится яснее после признания, что неприятна была сама отмена встречи, а не способ о ней сообщить.
Обиду трудно держать только в памяти. Точная реплика снова приходит на ум, пока человек занимается самым обычным вечерним делом.
Боль раскрывает истинную привязанность. Из всех потерянных частей работы особенно жалко той, к которой человек относился с собственным вниманием.
Критика лучше действует после отделения цены результата от собственной ценности. Резкий отзыв может всё же показать место, где объяснение действительно проваливается.
Материальный ущерб иногда задевает через связанное с ним воспоминание. Старый предмет можно оценить по цене и всё равно считать его потерю тяжёлой.
В близости ранит ясное расхождение ожиданий. Признание этого даёт людям возможность обсуждать настоящий разлад, когда хватит сил его выдерживать.
Боль ощущается как ровный холод дождя, который не удаётся сразу стряхнуть. Тепло возвращается по капле в окружении знакомых звуков и людей.
Разговору полезны точные слова для раны. Они дают понять, где нужна тишина, а где участники уже способны спросить о продолжении.
Повторять обидные слова можно дольше, чем сохраняется их первое действие. Внутренняя проверка каждой детали оставляет сердце под тем же дождём.
О пережитом трудно говорить без попытки преуменьшить его. Обычная забота другого может на время снять необходимость подбирать верное объяснение.
С Пятёркой Кубков рана связана с конкретной потерей. Со Звездой за ясным признанием начинает виднеться дальняя опора.
Тот, кто увидел, куда пришлись удары, и может назвать это прямо. Ему нужно время посидеть рядом с повреждённым цветком.
Красный цвет остался и после пересечения лезвий. Дождь размывает дальние детали, оставляя взгляду одно точное место.
Давние резкие слова или известие изменили доверие. В нынешнем разговоре может звучать их след, хотя люди уже обсуждают совсем другое.
Уяснилось, какая деталь оказалась болезненной. Одновременно становится заметно, кому уже удаётся о ней говорить, а кому пока требуется отойти.
Может открыться возможность назвать урон без повторения ссоры. Близость к прежней ране ещё сохранится, даже когда дело сможет идти дальше.

swords-four
Четвёрка Мечей даёт труду перерыв в укрытии. Три клинка висят над пустой скамьёй, ещё один лежит у неё. Покой становится настоящим, когда за готовность действовать можно на время перестать отвечать.
Перед возвращением к вопросу пригодится защищённая остановка. Отложенный до утра разговор иногда выигрывает от того, что все участники успели просто поспать.
Хочется сесть там, где не нужно собираться с силами для объяснения. Тишина после тревожного дня помогает различить глубокую усталость и обычную скуку.
Временное отстранение позволяет вернуться к себе вне полезной роли. Исполнитель узнаёт, о чём ему интересно читать, когда больше нет обязательного отчёта.
Сложный проект лучше переносит паузу с ясной точкой возврата. Короткая запись о последней проверке позволяет спустя день продолжить без угадывания.
После серьёзного решения полезно на время остановить новые траты. Обычная неделя в доме показывает, что уже удобно и каких вещей действительно не хватает.
Близкие могут поддержать, приняв временное уменьшение разговоров. Договориться о коротком сообщении вечером иногда проще, чем снова обсуждать утомивший спор.
Покой чувствуется в тяжести сада после дождя, когда ничто не зовёт за собой. Постепенно из общего шума выделяется ритм собственного дыхания.
Укрытие стоит сделать настоящим. Один час без входящих сообщений возвращает больше внимания, чем такой же час рядом с телефоном.
Пауза рискует стать бессрочным избеганием. Клинок остаётся под рукой, а дела собираются у порога, потому что к ним никто не обещал вернуться.
Покой прерывают слишком часто, чтобы он успел помочь. После каждого короткого отдыха приходится снова входить в тот же ушедший ритм.
С Девяткой Жезлов пауза нужна после долгой охраны. С Восьмёркой Жезлов приближается время вернуться к более быстрому движению.
Сторож, который оставил клинки на стене и знает путь обратно. Его достойный отдых составлен из времени, о котором договорились заранее.
Три вертикали на стене отделены от горизонтали у скамьи. В промежутке между ними остаётся пустое место для отдыха.
Прежняя остановка помогла сохранить силы, хотя дело какое-то время не менялось. Сейчас привычка делать паузу выросла из этого опыта.
Работа временно отступила и оставила тишину. В ней заметнее, какие вопросы можно отложить, а какие продолжают удерживать внимание.
После защищённой передышки может вернуться способность дольше заниматься главным. Возвращение окажется плавнее, если первое поручение останется обозримым.

swords-five
Пятёрка Мечей спрашивает, чего стоила победа. У столба остались собранные клинки, а двое уходят прочь. В выигранном споре важно заметить то, что после него уже нельзя будет делать вместе.
Один участник получил желаемое с ущербом для общего дела. Выигранное время встречи мало помогает, когда часть людей перестаёт на неё приходить.
Обида на сопротивление может сохраниться и после успеха. Человек повторяет свою лучшую реплику, хотя больше никто не хочет отвечать.
Победа иногда служит способом защититься от ощущения слабости. Наказание за мелкую оплошность даёт краткое чувство контроля, оставляя причину тревоги нетронутой.
Разбор спора имеет смысл, если можно назвать полезный результат. Удачное решение технического вопроса всё равно хуже служит работе, когда лишило её важного участника.
В имущественном споре цена разрыва может превышать стоимость предмета. Порядок пользования общего двора зависит от людей, которым ещё предстоит встречаться изо дня в день.
Привычка выигрывать фразы разрушает место для честного ответа. Если после ссоры оба говорят только о том, кто начал, живой вопрос откладывается.
Спор оставляет сухость и шум, как порыв ветра с песком. Тишина становится уместной, когда человек уже может вспомнить начало разговора без новой вспышки.
Иногда лучшая часть выигранного состоит в возможности остановиться. После короткого признания нанесённого ущерба у уходящих остаётся право решать самим.
Соперника превращают в удобное объяснение всей неудачи. Собранные клинки отвлекают от того, что на площадке ещё предстоит работать тем же людям.
Стороны хотят мира, но каждая ждёт первого признания от другой. Оставшиеся поводы к встречам становятся проверкой на память о споре.
С Пятёркой Жезлов борьба начинает мешать общей пробе. Со Справедливостью результат сверяют с тем, какая цена досталась каждой стороне.
Победитель у столба, который впервые заметил, что никто не остался слушать. Его новая задача видна по удаляющимся силуэтам.
Два клинка лежат отдельно от остальных. Пустое место между ними отмечает уже произошедший уход.
Прежний спор мог дать одному человеку преимущество и испортить общее доверие. Сейчас результат заметен по тем, кто перестал участвовать.
Исход столкновения понятен, хотя его цена только проясняется. Возобновление общей работы зависит от того, будет ли у ушедших повод вернуться.
Дальнейший спор может стихнуть после признания потерь с каждой стороны. Если общее дело сохранится, его участники, вероятно, поначалу будут осторожны.

swords-six
Шестёрка Мечей переносит через ещё не совсем спокойную воду. В лодке стоят мечи, ношу пришлось взять с собой. Путь приносит перемену, хотя понимание пережитого может прийти уже на другом берегу.
Выход сейчас важнее полного разбора причины. Временный перенос встречи даёт участникам безопасное расстояние, с которого легче увидеть следующий шаг.
Утомлённый человек замечает облегчение по простым деталям. В новом месте вода ещё темна, зато её слышно ровнее.
С расстоянием меняется отношение к тому, что несёшь. Документы о старой работе из повода для спора могут превратиться в память о приобретённом умении.
Уход с прежнего проекта требует сопровождения. Коллега, готовый передать файлы с коротким объяснением, помогает не начинать работу с нуля.
Переезд стоит меньше нервов, когда его разделяют на обозримые части. Простой список того, что понадобится в первую ночь, помогает разобраться с перевозкой остального.
Отношения иногда допускают тихую перемену вместо окончательной точки. Один человек отходит от ссоры, а другой оставляет способ позже к разговору вернуться.
После сильного ветра даже небольшое затишье чувствуется как ровный пол под ногами. Уши ещё могут ждать прежнего звука, когда вокруг уже тише.
Полезно принять помощь в переходе. С человеком, знающим переправу, легче сохранить внимание к тому, что перевозишь.
Переход не завершает личный спор автоматически. Если тщательно избегать оставшихся вопросов, они доберутся до нового места вместе с остальными вещами.
Возвращение к старому берегу задерживает перемену. Бывает, что нужная вещь там давно собрана, а желание проверить ещё раз продолжает тянуть лодку обратно.
С Восьмёркой Кубков особенно ясно тихое решение уйти. С Умеренностью после переправы предстоит выстроить пригодный ритм.
Перевозчик, знающий границу волнения по ходу лодки. Он везёт через неё и людей, и их тяжёлые покупки.
Мечи держатся прямо, а путь проходит между полосами воды разного цвета. Вода на дальнем участке выглядит менее ломкой.
Прежний переход сохранил часть навыков и связей. В нынешнем укладе их можно узнать по тому, к чему после перемены удалось вернуться.
Смена места или обстоятельств уже началась. Многое из старой жизни ещё рядом и теперь требует другого способа обращения.
Дорога может вывести на более спокойный участок. Уже там станет яснее, что из привычного груза пригодится, а что было взято по инерции.

swords-seven
Семёрка Мечей ищет обходной ход. Лиса у низкой стены видит оружие по обе её стороны. Скрытность иногда спасает замысел, и по тому, кто узнает последним, можно понять её цену.
Часть плана существует вне общего разговора. Это может быть закрытая подготовка к уходу, о котором человек сможет рассказать после получения подтверждения.
Хочется сохранить за собой хотя бы один ход. Человек выбирает промолчать о замысле, чтобы услышать чужую мысль до её изменения.
Секретность часто служит уязвимости. Непоказанный черновик защищает незрелую мысль, пока ей ещё легко навязать чужое направление.
Работа допускает отдельный опыт, если его результат потом можно проверить. Сложный приём удаётся попробовать на копии, прежде чем обсуждать замену общего инструмента.
Недосказанность иногда скрывает существенный расход. Стоимость хранения в объявлении может стоять отдельно, хотя без неё невозможно сравнить варианты.
Личное пространство отличается от обхода общей договорённости. Заметнее всего разница там, где умолчание оставляет другому уже принятый за него выбор.
Скрываться утомительно, как двигаться вдоль стены на согнутых ногах. Дома может потребоваться время, чтобы замечать шаги без привычной настороженности.
Тихий ход подходит для защиты ещё сырой пробы. Безопасная копия или личная запись позволяет довести мысль до точности, прежде чем показать её.
Ловкость показывает уведённое и скрывает остаток. Когда человек пользуется чужим трудом тайно, работу за него вскоре приходится заканчивать остальным.
Спрятанное начинает обнаруживаться по маленьким несоответствиям. Долго запоминать разным людям разные объяснения оказывается труднее, чем ожидалось.
Со Жрицей скрытность может беречь личную часть дела. Со Справедливостью по следам незаметного хода предстоит разбирать ответственность.
Ночной обходчик, привыкший искать самый тихий участок стены. По оставленному снаружи можно узнать, на чью помощь он надеется.
Две группы мечей разделены стеной и несколькими шагами. Вид сзади скрывает выражение лисы, зато хорошо показывает её направление.
Прежняя уловка могла позволить человеку выйти из тесного положения. С того времени сохранилась привычка держать запасной план при себе.
У происходящего есть видимая и скрытая части. Несколько мелких несогласованных действий позволяют уже различить, где проходит граница между ними.
Обходной замысел может сработать на короткой дистанции. Более дальние последствия выяснятся, когда об оставленном за стеной узнают другие.

swords-eight
Восьмёрка Мечей находит проход внутри тесноты. Строй клинков и ветвей окружает бледную ленту. Первая щель становится видна, когда взгляд перестаёт принимать весь ряд за сплошную стену.
Ограничения стоит различить по действию. На пути к новой работе отсутствие одного документа может тормозить настоящее движение, тогда как прежний отказ только пугает.
Внутри возникает ощущение, что каждый ответ что-нибудь испортит. Человек снова выбирает молчание, хотя ему уже доступен один короткий честный вопрос.
Граница крепнет из ожидания повторения знакомой боли. Тело заранее отклоняется от ветки, которую прошлой ночью не успело заметить.
Работу может держать одно реальное правило среди множества догадок. Письмо ответственному покажет, какие шаги доступны ещё до подписания общего решения.
Ограниченный бюджет нередко оставляет один пригодный вариант. Его можно заметить после отделения обязательного срока от условий, возникших только в воображении.
Трудно заговорить, если долго ждали знакомой резкости. Новую возможность покажет ответ на малую просьбу, в которой никто не ставит на карту всю связь.
Теснота чувствуется по тому, как осторожно человек поворачивает плечи. Спокойный свет постепенно делает расстояния между препятствиями различимыми.
Малый безопасный шаг подтверждает реальный зазор. Проверка одной доступной двери даёт больше сведений, чем повторённый мысленно обход всех стен.
Излишняя осторожность начинает рисовать угрозу в каждом просвете. Лента свободно качается, пока человеку кажется, что её удерживают сразу восемь рук.
Первое ослабление границы пугает возможностью ошибиться уже без оправдания. Выйти бывает проще вместе с тем, кто может показать ближайший шаг.
С Луной труднее различить видимость и наличие препятствий. С Тузом Мечей одно ясное условие помогает измерить настоящий проход.
Человек, долго смотревший из середины. Он знает вымытые дождём клинки близко и может первым заметить изменившийся зазор.
Лента лежит между клинками, а не привязана к каждому. По её изгибу видно направление свободного воздуха.
Прежние ограничения научили делать движение с оглядкой. Сейчас часть этого навыка всё ещё полезна, хотя некоторые прежние запреты уже исчезли.
Теснота реальна, но складывается из участков разной плотности. Ближайшая возможность становится виднее у границы, которую уже удалось проверить.
Может обнаружиться безопасный способ выйти из части ограничений. После первого шага положение следующего просвета будет видно с другого места.

swords-nine
Девятка Мечей передаёт долгую ночную тревогу. На высокой стене висят клинки, а на скамье не горит фонарь. Мысль возвращается по одному ряду, пока её причина и её отзвук кажутся одинаково отчётливыми.
Беспокойство способно пережить саму трудную встречу. После короткой ошибки человек полвечера представляет последствия, о которых ещё никто ему не сказал.
Тревога обостряется в пустом часе. При звуке из коридора опять возвращается вопрос, который днём удавалось отложить.
Повторяемая мысль может охранять место стыда. Увидев, что неприятная сцена возвращается целиком, человек начинает понимать, какая её часть нуждается в добром свидетельстве.
Сложный вопрос полезно сделать обозримым. Один коллега может проверить настоящую поломку, пока автор перестаёт мысленно её увеличивать.
Страх расходов особенно тяжёл, пока суммы собирают в уме. Спокойная бумажная запись помогает отличить известный платёж от тех, которых ещё только боятся.
Долгое молчание становится поводом придумать чужие мысли. Обычный вопрос о том, всё ли в порядке, возвращает разговаривающим разные голоса.
Ночь кажется длиннее, когда взгляд движется от одной тени к другой. Мягкий свет и знакомый голос меняют обстановку, пусть сами вопросы пока остались.
Одну тревогу можно назвать человеку, который сумеет её выслушать. Рассказ в собственном темпе даёт возможность увидеть, где мысль опять пошла по кругу.
Себя судят за всё возможное сразу. Когда ночью перебирают каждую фразу, исчезает возможность отдельно взглянуть хотя бы на одну.
Спрятанная тревога меняет распорядок, оставаясь неназванной. Утомление копится именно в тех часах, когда человек должен был отдыхать.
С Луной прибавляется неопределённость ночного зрения. С Четвёркой Мечей появляется место для настоящей паузы между попытками разобраться.
Ночной сторож, который засиделся перед стойкой с клинками. Он помнит, в каком порядке они висят, хотя свет уже погас.
Тени спускаются к пустой скамье, а сами клинки остаются высоко. На этом разрыве между предметом и следом держится настроение.
Прежнее неприятное событие могло закрепить ожидание повторения. Нынешняя тревога подхватывает особенно те детали, которые похожи на него.
Мало сведений о действительном исходе, однако мысль уже дошла до тяжёлых подробностей. Участникам пока слышно, как тревога мешает понять предмет разговора.
Беспокойство может уменьшиться, когда выяснится часть фактов или появится возможность разделить рассказ с другим человеком. Прежний отзвук ещё какое-то время будет возвращаться ночью.

swords-ten
Десятка Мечей обозначает исчерпание борьбы. На земле лежат мечи, а упавшее пугало больше не держит свой пост. У края поля уже виден свет, которому предстоит осветить новый порядок.
Дело дошло до конца доступными средствами. Проект, который больше некому поддерживать, может оставить законченные части и ясное понимание последней поломки.
После кульминации приходит опустошение. Порой человек перестаёт перечитывать переписку, когда у него уже не хватает сил находить в ней новый ответ.
Драматичный конец даёт увидеть, за какую форму держались по привычке. Пустая одежда пугала продолжала обозначать сторожа даже после того, как вышла из строя сама опора.
Рабочая остановка имеет практические последствия. Закрытие задачи полезно сопровождать записью причин и состояния материалов, чтобы те не потерялись при смене людей.
Окончательная трата или отказ по договору требуют расчёта оставшегося. После этого можно отделить стоимость прошедшего решения от доступных средств на сегодня.
У завершённой связи могут ещё быть бытовые обязанности. Передача ключей по условленному времени помогает закончить их без повтора прежней борьбы.
После долгого давления тишина ощущается необычайно глубокой. Первые простые дела требуют мало сил, и именно поэтому движение может вернуться через них.
Предел позволяет остановить бесполезную оборону. Упавшее приспособление можно разобрать на добротные детали, когда больше не нужно пытаться поставить его целиком.
К концу прежней борьбы легко прибавить мысленный приговор себе. Тогда починка одного дела начинает казаться условием пригодности для любого другого.
Завершившееся продолжает удерживать часть внимания. Порыв снова поднять пугало пропадает, когда видно, что его опора уже сломана.
Со Смертью исчезла прежняя форма дела. Со Звездой первая живая точка начинает различаться за полем, когда перестали ждать прежнего результата.
Тот, кто первым выйдет снять остатки с поля. Ему нужно отличить железо, которое можно унести, от того, что держалось вокруг пустой фигуры.
У светлой полосы вдали иной тон, чем у металла вокруг пугала. Конец темноты виден прежде, чем поле начинает светлеть целиком.
В прошлом уже исчерпался способ удерживать прежнее дело. Остатки той борьбы всё ещё определяют, каких усилий человек теперь избегает.
Сохранить старое положение больше не удаётся. Положение проясняется по тем признакам, на которые раньше ещё рассчитывали, а теперь перестали.
На освободившемся месте может появиться иной порядок. Первые признаки будут связаны с простыми делами, которые стали доступны после конца борьбы.

swords-page
Паж Мечей прислушивается к первой перемене. Молодой страж держит клинок над изгородью, а птицы уже поднялись над ветками. Хороший вопрос даёт направление наблюдению, прежде чем перемена успеет стать очевидной всем.
Известие стоит проверить по деталям. Поспешный рассказ о новом правиле может относиться только к одному месту, если посмотреть на первоначальную формулировку.
Любопытство усиливается рядом с тревогой. Человек быстро замечает каждую перемену голоса и ещё учится выбирать, о какой стоит спросить.
Внимание обретает точность, когда человек знает предел видимого. Страж слышит птиц и понимает, что причиной могло быть больше одного движения.
Рабочий вопрос хорош тем, что меняет наблюдение. После уточнения, в какой час заклинивает дверь, ученик приходит к ней вовремя и видит причину.
Перед тратой полезно собрать подтверждения. Сравнение по документам показывает, почему два внешне одинаковых инструмента служат по-разному.
Любопытный разговор сохраняет тепло, пока вопросы можно пропускать. Человеку проще рассказать о себе, когда его ответ не превращают сразу в проверку.
Ожидание ощущается как ветер, который хочется уловить раньше остальных. После уходящего звука внимание ещё некоторое время держится на пустом месте.
Короткий проверяемый вопрос даёт ориентир. Когда известно, откуда поднялись птицы, легче проверить именно тот участок изгороди.
Легко увлечься наблюдением сверх меры. Если проверять каждый визит соседа, простое внимание скоро начнёт мешать жить обоим.
Слух о событии бежит быстрее проверки. В обсуждение возвращаются даже тогда, когда новый пересказ не добавил ни одной детали.
С Тузом Мечей из наблюдений выделяется точная формулировка. С Луной чуткость полезна, пока последнее слово не остаётся за впечатлением.
Молодой дозорный на ветру. Он ещё часто принимает лишнее движение за знак и учится различать направления.
Птицы уже удаляются, а трава остаётся согнутой. Передний и дальний планы дают два следа одной перемены.
Прежняя неожиданность научила задавать вопросы и искать первый источник. Полезная привычка сохранилась вместе с некоторой настороженностью.
Новые сведения приходят малыми частями. Вопрос уже достаточно точен, чтобы отделить увиденное своими глазами от догадок о его причине.
Заметная перемена может подтвердиться после ещё нескольких наблюдений. Тогда у любопытства появится предмет, о котором можно говорить без догадок.

swords-knight
Рыцарь Мечей спешит навстречу сопротивлению. Всадник выносит клинок вперёд, пока ветер гнёт кипарисы. Быстрое вмешательство бывает нужно, и его последствия зависят от точности выбранной цели.
В срочном вопросе нужен ясный удар по причине. Если трубы уже льются, близкий вентиль важнее спора о том, кто оставил хозяйственный шкаф запертым.
Решимость даёт почувствовать себя быстрее препятствия. В этот момент особенно трудно услышать человека, который успел заметить другой источник проблемы.
Резкость порой прикрывает страх оставаться бессильным. Немедленный ответ приносит движение, даже если позже всё равно придётся ждать подтверждения.
При аварии полезен человек, готовый взять одну ближайшую задачу. Полный план работы уточняют после остановки простого сбоя.
Договор наспех может оставить дорогой след. Перед срочной покупкой проще сверить то условие, по которому её завтра можно будет вернуть.
Спор быстро проясняет разницу позиций, пока никто не требует разом признать неправоту. Резкое сообщение легче понять после того, как у адресата появится время ответить.
Быстрота ощущается как холодный воздух на лице. Когда движение стихает, ещё какое-то время хочется делать резкие выводы и так же быстро менять их.
Решительный шаг уместен, если его воздействие заранее видно. Один звонок тому, кто может остановить поломку, помогает сохранить силы всей команды.
Скорость легко расходует доверие. В споре человек уже доходит до чужого характера, хотя начал с одной плохо закрытой двери.
Действие дёргается между рывком и поздней отменой. После этого у окружающих уходит время проверить, какое из распоряжений ещё действует.
С Восьмёркой Жезлов быстрота находит открытый путь. С Королём Мечей импульс сталкивается с необходимостью учесть основания и последствия.
Всадник перед порывом ветра, который ещё успевает выбрать линию. Он может ясно назвать место, где заканчивается дозволенная скорость.
Тонкий металл указывает вперёд, а листья летят поперёк. Их траектории показывают, с какой стороны приходит сопротивление.
Прежняя готовность быстро вмешаться могла спасти важную часть дела. Из неё сохранилась привычка отвечать резко даже при меньшей угрозе.
Дело уже вовлечено в короткий рывок. Пока видно, кто принимает первый удар и какая часть последствий ещё остаётся за полем зрения.
Ближайшая помеха может быть преодолена быстро при ясной цели. Скорость затем придётся согласовывать с теми, на кого подействует резкий ход.

swords-queen
Королева Мечей говорит прямо и оставляет место ответу. На террасе одна её рука держит меч, другая открыта. Ясность границы становится уважением, если сосед может назвать свою.
Вопрос выиграет от разговора с ясным предметом. Участникам легче вспомнить, что произошло, когда сначала прозвучали место и время, а затем уже оценка.
После долгого усилия притворяться удобным приходит желание говорить точнее. В простом отказе человек впервые слышит собственный голос без привычного оправдания.
Точность бывает выучена на потерях. Память о том, как дорого обошлось одно умолчание, помогает не превращать всякую осторожность в вежливую ложь.
Хорошая правка выделяет один проверяемый дефект. Сухая точность замечания даёт автору сохранить те части работы, которые уже полезны.
Чёткий предел расходов упрощает торг. Когда цена названа заранее, продавцу проще объяснить, какие условия он готов дать в этой сумме.
Уважение держится на способности услышать неудобный ответ. Прямой разговор о совместных выходных возвращает обоим право распорядиться частью времени самим.
Ясность напоминает узкую полосу рассвета в холодном саду. Первая определённость приносит облегчение, хотя оставшиеся чувства пока не изменились.
Меч и открытая ладонь работают рядом. Коротко названная причина отказа оставляет другому возможность предложить иной способ.
Безошибочный тон бывает формой недоступности. Если собеседнику постоянно исправляют слова, тот вскоре перестаёт сообщать, что имел в виду.
Цепкость к неточностям может скрывать собственную ранимость. Человек замечает чужую оговорку, пока отдельный вопрос остаётся для него самого слишком острым.
Со Справедливостью прямая речь помогает сделать условия заметными. С Королевой Кубков ясную границу удаётся провести с вниманием к чувству.
Хозяйка террасы, готовая выдержать точный вопрос и его точный ответ. Она видит разные способы остаться честными в одном разговоре.
Меч тянет взгляд вверх, раскрытая рука возвращает его вниз. У жестов разные задачи, и каждый легко рассмотреть отдельно.
Опыт прежней ошибки научил выбирать слова, за которыми стоит собственное действие. Этот способ теперь помогает выдерживать откровенные разговоры.
Появилась возможность назвать границу прямо. Ход разговора в основном зависит от того, сколько места после этого достанется встречному объяснению.
Ясная беседа может вернуть доверие среди людей с разными ожиданиями. Она окажется полезнее, если каждый сможет применить новые границы в следующем общем деле.

swords-king
Король Мечей принимает решение, которое может объяснить. Под сводом видны ровный клинок и отвес. Выдержанный порядок требует сверяться с мерой, когда выбрать привычное было бы проще.
Делу нужна ясная причина для окончательного решения. Собранные высказывания полезны, если из них можно выделить проверенный факт и отказаться от случайного впечатления.
Уверенность соединяется с ответственностью за слова. Человек чувствует, что способен выдержать возражение и при необходимости поправить вывод.
Разум даёт возможность принять чужую правоту в неудобной части. Умение приложить отвес к собственной постройке отличает меру от уверенного вида.
В работе руководитель выбирает критерий, который можно повторить. Тогда следующий исполнитель понимает, по чему он сможет определить хороший результат без свидетеля.
Большое финансовое решение выдерживает несколько разных вопросов. Чёткая запись условий раскрывает, где цена зависит от срока, а где включены расходы общей стороны.
Разговор о границах помогает близости, когда правило распространяется и на того, кто его предлагает. Оба слышат, на какой отдых могут рассчитывать.
Собранность ощущается как прохлада под каменным сводом. После неё появляется возможность заметить чувства, которые в горячем споре смешались между собой.
Свет карты в объяснении, доступном участникам. Одно правило проще соблюдать, когда известно, какой случай привёл к его появлению.
Одной меры иногда мало для двух разных случаев. Хорошая схема не учитывает погоду, пока человек смотрит исключительно на строительный чертёж.
Чёткие слова маскируют произвольный выбор. Его слышно в разговоре, где похожие доводы разных людей получают разные ответы без ясной причины.
Со Справедливостью решение обретает проверяемость. С Королём Кубков сохраняется внимание к тому, как объяснение будет принято живыми людьми.
Судья двора, проверяющий камень отвесом при всех участниках. Его силу узнают по готовности выслушать ответ.
Тонкая нить отвеса повторяет направление клинка. Большие линии арки вокруг них смотрятся менее правильными из-за неровностей старого камня.
Прежнее трудное решение дало опыт отвечать за выбранную меру. Из него мог сохраниться способ обсуждать неудобные последствия без смены правил.
Основания для решения уже собраны, и требуется выбрать, какие из них действительно значимы. Участники сейчас замечают, насколько последовательно к ним применяют общую меру.
Может сложиться понятное решение с проверяемыми основаниями. Его устойчивость во многом определит готовность пересмотреть вывод при появлении нового факта.

pentacles-ace
Туз Пентаклей даёт осязаемую возможность. В каменной нише блестит один диск, а за воротами уже виден участок земли. Малый ресурс имеет значение, если из него можно вырастить дело.
Открылся доступ к материалу, рабочему месту или оплачиваемой пробе. Значение такой возможности выясняется в первую неделю настоящего пользования.
Появляется спокойная уверенность, когда можно потрогать первую заготовку. Человек перестаёт обсуждать все варианты и выбирает ближайшее действие с ней.
Материальная опора даёт воображению предел и помощь. Ключ от маленького помещения меняет представление о работе, потому что теперь нужно действительно разместить стол.
Пробная задача ценна своим результатом. Час в открытой мастерской позволяет увидеть, какие навыки понадобятся после заказа.
Новая сумма или свободное место требуют назначения. Отложив деньги на одну необходимую починку, хозяин уже даёт будущему делу опору.
Расположение проявляется через конкретную помощь. Переданная лейка или место за столом позволяет принять участие без больших обещаний.
Осязаемое занятие возвращает внимание к собственным рукам. Свежая земля в пальцах приносит ощущение, что вечер удалось прожить на своём месте.
Пользу легче увидеть после малой посадки. Один ресурс, употреблённый по делу, покажет, понадобятся ли дополнительные вложения.
Привлекательный диск можно долго хранить ради одного блеска. Тогда предложение уже теряет срок, пока человек радуется его наличию.
Возможность выглядит надёжнее, чем её основания. Ранний взнос требует проверки, что заявленное место действительно кому-то доступно.
С Магом материальная возможность получает назначение. С Семёркой Пентаклей становится виден срок, за который можно ожидать первой отдачи.
Первый владелец ключа от участка. Пока он стоит в проёме, ему доступны и собранное зерно, и дорога к земле.
Диск висит прямо над началом пути. Взгляд проходит под диском и дальше по дороге в сад.
Прежний доступ к материалу или учителю дал нынешнему делу первую осязаемую форму. От того времени сохранилось умение начинать с малого.
Малый ресурс уже в пределах досягаемости. Его настоящая ценность различима по тому, какое дело он позволяет попробовать.
Доступный ресурс может дать начало более долгой работе. Первая отдача будет зависеть от того, где и в каком объёме его удастся применить.

pentacles-two
Двойка Пентаклей подстраивается под две текущие нагрузки. Лента держит оба диска над меняющейся водой. Устойчивость здесь выглядит как возвращение к ритму после каждого сбоя.
Два дела требуют внимания в разное время. Чтобы не потерять ни одного, можно определить, какое из них легче подвинуть при неожиданной просьбе.
Многозадачность приносит азарт, пока человек способен отложить одну мелочь. При чрезмерном напряжении даже выбор, за какой конверт взяться, утомляет.
Равновесие складывается из людей и вещей, которые компенсируют друг друга. Перестановка одной обязанности может вернуть прежний запас сил, хотя работы в целом столько же.
Полезно заранее защитить время переключения. После занятия легче продолжить проект, если оставлен короткий след того, на каком месте остановились.
Неровные доходы требуют порядка в датах. Сверив два обязательных платежа, можно установить, какой из них стоит оплачивать при первом поступлении денег.
Близким помогает видимый календарь. Тогда предложение перенести ужин звучит как поправка к распорядку, которую можно спокойно обсудить.
День иногда ощущается раскачиванием, которое не кончается сразу после работы. Ходьба в простом темпе помогает поймать привычный шаг.
Два дела можно держать, если различить их срочность. Одной задаче достаточно короткого ответа, пока другой требуется непрерывный час.
Гибкость становится постоянным жонглированием, когда лишнюю обязанность никто так и не снял. От этого даже простая неделя начинает требовать вечерних проверок.
Один из предметов выпадает из ритма. Картина проясняется по тому, какую оплату или встречу пропускают всякий раз при новом аврале.
С Умеренностью обе нагрузки получают более ровную пропорцию. С Десяткой Жезлов становится видно, где из распорядка пора убрать целую ношу.
Тот, кто знает движение ленты по натяжению. Он чувствует приближение сбоя по одному диску прежде, чем дрогнет второй.
Диски наклонены под разным углом, а лента возвращается в центр. Её мягкая петля соединяет движения, которые не обязаны совпадать.
Прежняя необходимость вести два дела оставила привычку быстро перестраиваться. Сейчас она полезна до той черты, за которой на переключение уходит весь день.
Темп меняется от одной обязанности к другой. Пока всё удерживается, особенно по коротким поправкам видно, где в распорядке мало запаса.
Две нагрузки могут войти в устойчивый ритм после разделения по времени. Если одна станет заметно тяжелее, обычную очередность придётся пересмотреть.

pentacles-three
Тройка Пентаклей строит из разного мастерства. Трое собрались над чертежом у входа в оранжерею. Хороший результат возникает в том месте, где после обсуждения действия действительно стыкуются.
Общая работа дошла до сравнения замысла с исполнением. В мастерской полезно дать каждому показать, где его участок переходит в работу другого.
Участие ощущается яснее, когда собственный навык узнают в общем результате. Вклад понятен по тому, какую часть к концу дня ждут именно от тебя.
Вещь хранит несколько способов думать. Рама хорошо закрывается, когда размеры из чертежа учитывают, как исполнитель на месте будет регулировать древесину.
Практика ценна рядом с предметным отзывом. Пробный фрагмент становится уроком, когда следующий исполнитель показывает, почему его трудно соединить со своей частью.
Смета проекта может распределять деньги по законченной работе. Точная запись материалов помогает не платить дважды за один проём, которым занимаются разные люди.
Совместный быт становится понятнее через разделение навыков. Один выбирает место для полки, второй крепит её, а за окончательный вид отвечают оба.
В согласованной работе движения понемногу становятся легче. Усталость от споров ослабевает, когда видишь, как сосед подхватывает сделанное с нужной стороны.
Свет карты в проверке стыка. Если две детали совпали при обычной нагрузке, команда узнала больше, чем после рассказа каждой о своей прочности.
Разговор о мастерстве может забыть людей, которые будут пользоваться постройкой. Дверь выставляют красиво, хотя с сумкой в одной руке через неё трудно пройти.
Сотрудничество размывается, если чертёж у каждого свой. Похожие объяснения не спасают, когда две важные детали подгоняли к разным размерам.
С Магом отдельный навык входит в общую работу. С Восьмёркой Пентаклей по повторяемой удачной детали можно судить о выучке каждого.
Трое мастеров у одного проёма. Общаться им удобнее всего через дерево, разметку и вещи, которые лежат под рукой.
Золотые знаки повторяют изгиб арки над чертежом. Строение уже видно над теми, кто всё ещё уточняет его устройство.
Прежняя совместная задача дала опыт согласовывать приёмы через результат. Оттуда взялась привычка проверять чертёж рядом с готовой вещью.
Несколько умений сейчас необходимы одному делу. Участники лучше замечают, где законченный общий участок зависит от точности чужой части.
Удачный способ сверки может укрепить сотрудничество, если его удастся повторить. Следующая задача покажет, выдерживает ли он иной состав участников.

pentacles-four
Четвёрка Пентаклей держит приобретённое рядом. На каменном основании стоит запертый сундук, и по дискам виден его достаток. Замок бережёт содержимое, пока хозяин помнит, ради чего однажды откроет крышку.
Ситуация требует сохранить часть накопленного. В трудный месяц отдельный неприкосновенный остаток помогает отличать срочную покупку от той, что может подождать.
Уверенность зависит от того, что лежит в предсказуемом месте. Тревога возникает, когда знакомый предмет вдруг оказывается у другого человека.
Накопление может быть ответом на давнюю нехватку. Даже полный сундук не даёт покоя тому, кто помнит, как нечем было встретить зиму.
Сохранить рабочий запас полезно, пока знают его назначение. Передача доступа одному подготовленному человеку защищает запас и от растраты, и от полной остановки.
Стабильность поддерживает сумма или место, состав которых ясен хозяину. У бюджетного запаса появляются разные роли, когда в нём отделены ремонт и ежедневные расходы.
Забота о безопасности может выглядеть как ревность к времени и вещам. Доверие растёт там, где можно заранее договориться, о чём разумно спрашивать.
Сжатость чувствуется как ладонь на холодной крышке. Расслабление приходит медленно, когда больше не приходится весь вечер ждать новой траты.
Границу запаса стоит видеть до возникновения просьбы. Сумма на срочный ремонт сохраняет смысл, если в обычное время её отделяют от текущих покупок.
Страх потери лишает накопленное пользы. Тёплая одежда лежит под замком, пока человек продолжает мёрзнуть на улице.
Запас держат рывками, то затягивая расходы, то внезапно их отпуская. От этого следующая маленькая просьба снова кажется угрозой всему.
С Пятёркой Пентаклей видно, от какого опыта защищает замок. С Шестёркой Пентаклей появляется способ делиться частью, сохраняя достаточную опору.
Ключник, который помнит, когда каждый предмет появился в сундуке. Ему ещё нужно решиться назвать условия, на которых ими можно воспользоваться.
Часть дисков лежит прямо на камне, часть крепится к сундуку. Замок заметен раньше, чем можно разглядеть, что действительно внутри.
Из прошлого осталась осторожность с вещами или деньгами. То, что когда-то помогло пережить нехватку, теперь влияет даже на посильные траты.
Ресурс уже собран, и внимание направлено на его сохранение. По способу распределения ключей видно, кто участвует в решении о расходе.
Защищённый запас может дать больше свободы при понятных условиях использования. Если пределов не появится, сохранность сама станет занятием, требующим всё больше времени.

pentacles-five
Пятёрка Пентаклей замечает нехватку у окна с теплом. Двое стоят на заснеженной стороне двери, пока внутри светится стекло. Поддержка близко, и для неё ещё нужен доступный путь.
Часть потребностей остаётся без ответа. Получить уже доступную помощь может мешать долгая дорога, неудобное время или стыд спросить.
Нехватка сужает внимание до первой неприятной подробности. После трудной недели человеку сложно поверить, что у приветливо освещённого места есть вход и для него.
Отчуждение крепнет при опыте закрытых дверей. Даже новая возможность может казаться чужой тому, кто несколько раз получал отказ на старом месте.
При срыве работы важна доступная поддержка. Человеку, у которого сломался инструмент, полезнее отдельное рабочее место на день, чем общее предложение потерпеть.
В стеснённом быту особенно заметны обязательные платежи. Разделение их по срокам показывает, о какой отсрочке или помощи нужно просить в первую очередь.
Вместе идти легче, когда оба называют свою усталость. Тогда поддержка может принять простую форму, например один ждёт у двери, пока второй узнаёт, открыта ли она.
Холод похож на чувство, что привычные вещи находятся чуть дальше руки. Живой голос изнутри становится первым знаком, что расстояние можно измерить.
Малый шаг помогает проверить доступ. Один звонок о свободном месте даёт сведения, которых нельзя добыть, стоя у красивого окна.
Стыд заставляет обходить нужное место стороной. Тогда человеку приходится самому нести нехватку, которую при ясной просьбе могли бы разделить.
Помощь становится видимой, но пока трудно ею воспользоваться. Старое ожидание отказа ещё держит сильнее свидетельств, что условия уже другие.
С Четвёркой Пентаклей нехватка объясняет прежнюю заботу о запасе. Со Звездой появляется один ориентир, до которого поначалу можно дойти хотя бы ради тепла.
Двое на заснеженном пороге. Их связь сохраняется в том, что ни один не уходит к теплу, оставив второго на месте.
Свет виден снаружи, хотя вход сдвинут от центра. Расстояние между окном и дверью может показаться больше в снегу.
Прежняя нехватка могла изменить степень доверия к чужой помощи. Её след сохраняется в том, как долго человек ждёт перед первой просьбой.
Один ресурс сейчас недоступен тем, кому нужен. Рядом могут существовать способы поддержки, но воспользоваться ими без дополнительного шага ещё трудно.
Прямой доступ к помощи может смягчить практические ограничения. Когда удастся решить ближайший вопрос, чужое тепло постепенно перестанет казаться таким далёким.

pentacles-six
Шестёрка Пентаклей рассматривает помощь через меру и доступ. Ладони разделяют шесть монет на две группы. Решение видно и тому, кто даёт, и тому, кому предстоит ими воспользоваться.
Средства можно распределить так, что они сразу меняют положение. Важно выяснить, кому из ожидающих они нужны до закрытия сегодняшнего дела.
Получать иногда неловко даже при ясной нужде. Спокойствие приходит, когда источник помощи объясняет её условия и остаётся доступным для ответа.
Щедрость связана с долей власти. Человек, открывающий общую мастерскую, влияет на тех, кому выделяет часы, даже если денег при этом не берёт.
Рабочая помощь полезна в подходящий момент. Дать новичку два часа рядом с опытным коллегой иногда эффективнее, чем выдать много инструкций на потом.
Подарок или заём проще принимать при ясной разнице между ними. От ответа зависит, останется ли место для самостоятельного расхода после первой помощи.
Равенство в отношениях не требует совпадения каждого жеста. Поддержка бывает взаимной по времени, хотя на этой неделе больше сил есть только у одного.
Тепло ладоней приходит раньше чувства полной уверенности. Малый принятый жест даёт понять, что сегодня часть тяжести уже можно отпустить.
Помощь проходит лучше, если учитывает действительный запрос. Привезённый вовремя материал помогает больше, чем деньги на другой предмет, купленный без разговора.
Подарок может закреплять зависимость. Она слышна в просьбе отчитаться за ужин, хотя поддержку предложили без условий.
Обмен становится односторонним, если все знают приблизительные суммы, но никто не говорит о сроках. Тот, кто помогает, постепенно теряет возможность спокойно отказаться.
Со Справедливостью заметнее условия распределения. С Пятёркой Пентаклей помощь даёт доступ к тому, что уже было близко и оставалось за дверью.
Распорядитель рабочего стола, видящий обе стороны передачи. Он спрашивает, какие монеты человеку удобно унести прямо сейчас.
Монеты обозначены отдельными группами, и ладони не закрывают их целиком. Благодаря этому зритель может сам рассмотреть сделанный выбор.
Прежде полученная поддержка открыла путь к нынешней устойчивости. Из того опыта сохранилось знание о цене помощи именно в нужный момент.
Средства или силы переходят от одного участника к другому. Уместность движения видно по тому, какие реальные дела после этого могут начаться.
Помощь может перерасти в устойчивый обмен, если условия окажутся понятны обеим сторонам. Возможность в следующий раз отказаться станет одной из его опор.

pentacles-seven
Семёрка Пентаклей смотрит на рост после тяжёлой работы. Садовник опирается на лопату возле ряда монет на шпалере. Пауза нужна, чтобы решить, что ещё стоит его времени до сбора.
Результат уже виден по частям, но оценка пока не окончательна. Работая над садом второй сезон, человек может сравнить места, где уход давал разную отдачу.
Работавший долго человек немного отстраняется и впервые видит объём сделанного. Это ощущение соседствует с вопросом, хватает ли ему сил на следующий отрезок.
В ожидании раскрывается отношение к собственному труду. Уход продолжается охотнее, когда можно признать полезной хотя бы часть уже полученного.
Длинный проект нуждается в пересмотре на промежуточной точке. Готовая пробная группа покажет, какой навык требует доработки, а что продолжает расти само.
Вложение пока следует сравнивать с расходами на поддержание. Прежде чем добавлять деньги на угол дома, стоит оценить, какой из прежних ремонтов дал ощутимую пользу.
Отношения выдерживают паузу, где оба смотрят на прожитое. Спокойный разговор о том, что за полгода действительно изменилось, даёт основание для дальнейшего ожидания.
Долгая работа чувствуется в спине в первую минуту остановки. Усталость становится различимой, когда лопата уже держит часть веса.
Свет карты в точном наблюдении роста. Сравнение двух рядов после одинакового срока помогает выбрать, на что уместно потратить следующий час.
Давние затраты мешают трезво взглянуть на отстающий участок. Человек продолжает ухаживать за ним тем же способом, хотя сезон за сезоном получает одинаковый ответ.
Нетерпение толкает переделать то, что ещё может созреть. Утрачивается возможность увидеть пользу от последней разумной поправки.
С Умеренностью уход удаётся подстроить по напору. С Восьмёркой Пентаклей наблюдение подсказывает, какую ежедневную деталь имеет смысл улучшать.
Садовник, знающий характер своей земли по нескольким сезонам. Сейчас он изучает рост с края, хотя обычно видит его под лопатой.
Шпалера удерживает отдельные монеты в одном видимом порядке. Лопата уже неподвижна, и в это время заметнее высота зелени.
Сделанные раньше вложения создали нынешний рост, но забрали часть времени и сил. Теперь пригодится опыт отличать нужный регулярный уход от лишнего повторения.
У дела есть видимые признаки результата. Пока остаётся оценить, какие из них переживут следующий сезон без увеличения нагрузки.
Часть урожая может поспеть при прежней мере заботы. На другом участке отдачи будет труднее добиться без изменения способа работы.

pentacles-eight
Восьмёрка Пентаклей уточняет умение повторением. На полке сохнут уже обработанные диски, а мастер склонился над следующим. Каждая попытка даёт чему-то научиться, если её можно честно сравнить с предыдущей.
Полезен последовательный ход вместо ожидания внезапного мастерства. Несколько одинаковых срезов позволяют увидеть, при какой хватке край получается чище.
Удовольствие от сосредоточения приходит после первых повторов. Руки постепенно перестают искать инструмент, и внимание освобождается для детали.
Постоянство делает малый выбор частью характера. Человек привыкает перепроверять последний штрих, даже когда никто не видит его сразу.
Учебную задачу полезно закончить несколько раз с одной поправкой. Когда изменился только угол движения, легко заметить влияние именно этого жеста.
Покупка инструмента оправдывается через регулярное применение. По месяцу работы видно, какого качества уже не хватает у простой заготовки.
Тёплая связь вырастает из небольших повторений. Слушать конкретный рассказ за ужином бывает важнее долгого разговора, который удаётся устроить раз в сезон.
Размеренное дело оставляет внимание в ладонях. После него время может ощущаться спокойнее, словно предметы на полке перестали путать места.
Хорошо сохранившаяся работа служит образцом для следующей. На неё можно смотреть, подбирая один точный элемент, которому нужно больше внимания.
Бездумное повторение закрепляет ошибку. Если сушить все изделия на кривой полке, аккуратность отдельных движений уже не спасёт их форму.
Кропотливость утомляет, когда никто не видит цели кроме следующего предмета. Перерыв позволяет обнаружить, какое связное дело выпало из череды повторов.
С Тройкой Пентаклей своё умение пригодится общей работе. С Пажом Пентаклей мастерство начинается с подходящего предмета и терпения смотреть.
Гравёр у вечернего верстака, который узнаёт каждую работу по малой разнице края. Эта разница учит его больше громкой похвалы.
Полка собирает предыдущие попытки в один ряд. Открытое место на столе отделяет текущее движение от уже сделанного.
Прежняя практика оставила движение, которое теперь удаётся без больших усилий. Оно даёт внимание на другие места нынешней работы.
Одно умение уже растёт, и результат сравним от попытки к попытке. Назначение каждого повторения станет яснее по маленьким различиям изделий.
Внимание к повторяемому движению может выработать надёжный навык. Такой результат вероятнее там, где остаётся время замечать и поправлять конкретную деталь.

pentacles-nine
Девятка Пентаклей пользуется плодами собственного распорядка. Виноградная шпалера полна монет, а на перчатке отдыхает сокол. Самостоятельность здесь даёт и красивое место, и право выбирать, когда открыть калитку.
Результат уже даёт человеку больше свободы в повседневности. Готовая работа освободила время или деньги на выбор следующего дела.
Удовольствие связано с ощущением своего пространства. Можно провести вечер среди выращенного во дворе, ничего никому при этом не доказывая.
Достаток проявляется в способности выбрать близость добровольно. Человек приглашает гостя в обжитый дом и сохраняет возможность иногда ужинать один.
Самостоятельная работа ценна, пока есть условия ею распоряжаться. После появления постоянных заказов полезно решить, в какой день мастерская останется закрытой.
Ресурс уже пригоден для жизни каждый день. Удобство дома ощущается на спокойном вечере, который получилось сохранить без расчёта каждой мелкой траты.
Близость уважает то, что у каждого было выращено отдельно. Друг помогает вынести стол и уходит в нужный час, оставляя хозяину его вечер.
Покой ощущается как вес сокола на перчатке. Его легко выдерживать тогда, когда под рукой привычная опора и никакое движение не приходится делать из спешки.
Плодам стоит оставлять место в собственном распорядке. Скамья среди винограда нужна и тому, кто весь сезон ухаживал за ним.
Защищённая жизнь порой становится слишком закрытой. Привычка делать всё самостоятельно постепенно лишает места даже тех, кто умеет спокойно помогать.
Внешний вид достатка держится, хотя повседневность уже тесная. Сохранение чужого представления о красивом доме способно расходовать часы настоящего отдыха.
С Императрицей видно, сколько постоянного ухода потребовал достаток. С Девяткой Кубков появляется время спокойно пользоваться тем, что уже есть.
Садовница со своим ключом и птицей на руке. Ей больше не нужно рассказывать всем, где она нашла опору.
Монеты занимают всю верхнюю часть шпалеры, а хозяйка спокойно остаётся сбоку. Урожай хорошо виден даже с места, где никто его не держит.
Прежняя самостоятельная работа дала защищённое место или привычку управлять временем. Нынешняя свобода выросла из решений, которые долго выглядели небольшими.
У привычного дела теперь есть видимые плоды. Человек замечает, какие из них действительно дают возможность иначе выстроить обычный день.
Достаток может позволить более свободно выбирать занятия и людей рядом. Его сохранение будет зависеть от того, насколько посилен прежний уход.

pentacles-ten
Десятка Пентаклей передаёт устойчивое место через время. Гербы с дисками сидят на воротах, старая собака отдыхает между столбами. Прочность общего дома зависит от того, знает ли очередной хозяин его назначение и цену.
Дело опирается на накопленные вещи, правила и память. Участники могут оценить его прочность по тому, сколько из этого доступно новичку без личного поручителя.
Принадлежность ощущается уверенностью в знакомом проходе. Иногда человеку нужно отойти, чтобы понять, какую долю опоры он получил вместе с ключом.
Наследуется и материал, и способ им распоряжаться. Семейный участок легче сохранить, когда кто-то помнит, как обнаруживали утечку и кому звонили ночью.
Устойчивое рабочее место имеет память о многих сроках. Инструмент и записи помогают новому человеку продолжить, даже если прежнего мастера поблизости уже нет.
Для общего имущества особенно важны понятные обязанности. Если жильём пользуются несколько поколений, значимы и расходы на крыши, и доступ к дому зимой.
Старая связь держится через вклад тех, кто бывает дома в разные дни. Общее пространство сохраняет тепло, когда новые жильцы могут понемногу менять его под себя.
Долгий покой похож на присутствие старой собаки на пути. Тихий знакомый знак даёт понять, что место продолжает принимать людей и в обычный вечер.
Хорошее наследство сопровождается доступным объяснением. Простая карта труб оставляет новому хозяину больше свободы, чем совет никогда не трогать стену.
Внешняя прочность превращается в тяжесть, если человека считают частью имущества. Ожидание жить в родном доме может лишить его права выбрать подходящее ему место.
Уклад держит ценные вещи, хотя передавать работу уже некому. Мелкие неисправности копятся у красивых ворот, потому что право решать остаётся неопределённым.
С Миром собранное видно на всей территории. С Десяткой Кубков у прочных стен появляется ежедневный человеческий свет.
Хранитель ворот, который помнит несколько поколений шагов. Его работа заключается в том, чтобы очередной человек мог пройти своей дорогой.
Ряды дисков обрамляют пустой проход. При свете из дома видно, что пространство между ними ещё используется.
Прежние поколения или участники собрали основу нынешней жизни. К настоящему перешли и удобства, и старые расходы, связанные с их сохранением.
У общей жизни есть вещественное основание. Сейчас особенно заметно, кто умеет им пользоваться и как передаёт знания о нём дальше.
Ценное устройство может сохраниться при смене хозяев. Оно окажется устойчивее, если новые люди смогут принять обязанности и изменить детали под свой обычный день.

pentacles-page
Паж Пентаклей учится видеть работу в одной настоящей вещи. Ученик рассматривает диск над рядами всходов. Любопытство превращается в навык, когда у наблюдения появляется следующая практическая проба.
Новое занятие уже доступно через малую вещь. Достаточно разобрать одну простую деталь и понять, где дальше испытают это знание.
Сосредоточенность даёт покой рядом с терпеливой новизной. Человеку приятно заметить привычную форму на материале, который он впервые держит сам.
Учение начинается с согласия некоторое время быть медленным. Чтобы увидеть резьбу, ученик и правда опускает голову и забывает о том, как выглядит со стороны.
Короткое практическое поручение даёт хорошую основу. Вырастив несколько растений из одного ряда, новичок понимает работу света лучше, чем после одного чтения.
Небольшая покупка может оплатить опыт. Пакета семян и простого ящика хватит, чтобы проверить возможность выращивать зелень на своём окне.
Участие видно в маленькой выучке о другом. Человек запоминает, какую чашку тот берёт, и ставит именно её к следующему ужину.
Внимательная работа руками позволяет заметить собственный ритм. Тепло старого металла раскрывается, если удержать его дольше обычного.
Польза начнётся с одной понятной пробы. Ученик может проверить, как выглядит один отмеченный всход на следующее утро.
Педантичное изучение удерживает взгляд на диске, хотя в уходе нуждается вся грядка. Первая красивая находка бывает слишком удобной для занятий, которых человек ещё боится.
Метод всё время меняют после одной ошибки. Из-за этого не успевает проявиться ни одна закономерность, которой новичок мог бы доверять.
С Тузом Пентаклей доступный материал превращается в предмет учёбы. С Восьмёркой Пентаклей первая проба получает ряд, по которому видно рост умения.
Наблюдатель у грядок, выучивший вес одного диска. Он умеет удерживать вопрос в ладонях, пока не найдёт для него подходящее действие.
Монета освещена вблизи, а ряды земли ведут взгляд дальше. Два масштаба показывают отдельную деталь и место, где её предстоит проверить.
Одна прежняя практическая проба помогла понять ценность обучения руками. Сейчас память о ней поддерживает внимание к медленному результату.
Материал уже доступен, и человек присматривается к его свойствам. Следующий шаг можно определить по тому, что получается повторить без наблюдателя.
Из внимательного занятия может вырасти полезный навык. Сохранится он, если после первой удачной детали найдётся следующий предмет для такой же пробы.

pentacles-knight
Рыцарь Пентаклей отвечает за медленный, верный ход. Тяжёлая лошадь стоит у борозды, всадник держит диск ровно. Работу поддерживает постоянство, способное замечать, когда у земли меняется состояние.
Дело уже можно вести небольшими шагами. Повторяемый выезд с нужными материалами помогает закончить ремонт надёжнее редкого большого рывка.
Собранность ощущается как готовность вернуться к обычной работе завтра. Даже скучная часть дня кажется посильной, когда известен её конец.
Терпение становится частью доверия. Доверие появляется после того, как груз несколько раз подряд увозят в условленный час.
В учёбе постоянный короткий срок позволяет сохранить движение. Полчаса для примеров каждый вечер даёт ровный ряд попыток, который легко проверить позднее.
Сбережения растут от маленьких повторяемых взносов. Расчёт срока важнее впечатления, которое производит одна крупная сумма в начале.
В отношениях чувствуется надёжность действием. Человек приходит в обещанный час, хотя на этот раз никто не напоминает ему о встрече.
Усталость приходит в мерном темпе, как свет, медленно уходящий с полосы земли. В таком дне проще заметить последнюю нагрузку до изнеможения.
Долгая работа держится на ближайшем повторении. Если заранее поставить инструмент туда, где он понадобится завтра, нужное дело реже отдают случаю.
Упорство превращается в тугой распорядок. Всадник продолжает идти по знакомой борозде, хотя после дождя ей уже нужно просохнуть.
Медлительность служит оправданием переносов. Проверка места может бесконечно повторяться, когда человек боится начать давно посильную работу.
С Рыцарем Жезлов надёжность сдерживает ненужный рывок. С Семёркой Пентаклей ответственный человек получает право оглядеться и изменить уход по результату.
Всадник на земной обочине, которого знают по времени возвращения. Его путь короче там, где к следующему шагу всё уже положено рядом.
Лошадь и всадник пока неподвижны, борозда видна целиком. Диск находится на высоте свободной руки, несмотря на тяжёлый вид сцены.
Прежнее постоянство дало надёжную основу нынешнему делу. Из него сохранилась привычка заранее готовить условия для следующего обычного дня.
Задача движется в медленном устойчивом темпе. Качество можно оценить по тому, что именно становится завершённым после каждого повторения.
Упорный ход может принести надёжный результат в обозримой части работы. Его темп изменится, если погода или состояние участка потребуют другого ухода.

pentacles-queen
Королева Пентаклей устраивает заботу, которой можно пользоваться каждый день. У её скамьи есть травы для дела, а на коленях лежит диск. Достаток приносит тепло, когда у самой хозяйки тоже остаётся время сесть.
О вопросе полезно думать через простое пользование. Перед устройством общего места можно посмотреть, где сейчас сидят уставшие и чего им там не хватает.
Спокойная устроенность появляется при живом интересе к быту. Человек знает, какую вещь захочет взять в руки после долгой дороги.
Забота даёт опору, если учитывает повседневные жесты получателя. Небольшой стол с нужной высотой освобождает больше сил, чем красивое обещание позже всё переделать.
Хорошее рабочее место хранит порядок через доступ. Коллега сам находит чистую посуду и оставляет её к следующему утру в том же понятном месте.
Стабильность расходов видна в удобной жизни между крупными оплатами. Полезный запас на дому позволяет встретить случайного гостя без отдельного похода за всем.
Тепло чувствуется в заботе, которая оставляет право другого позаботиться о себе. Еду держат готовой и дают человеку самому решить, сколько ему удобно взять.
Покой здесь сродни минуте у травяного стола, где всё своё. По знакомому запаху становится ясно, как далеко успел уйти тяжёлый день.
Поддержка может прийти через полезное устройство места. Удобный стул и чёткий доступ к нему иногда меняют больше, чем ежедневные приглашения присесть.
Постоянная готовность заботиться способна истощать хозяйку. Дома красиво до того часа, когда ей самой негде выпить остывающий чай.
Распорядок на вид прежний. Усталость накапливается, и следовать ему становится труднее.
С Императрицей уход поддерживает рост живого вокруг. С Четвёркой Пентаклей возникает вопрос, можно ли тратить накопленное на собственный покой.
Хозяйка скамьи, рядом с которой рук хватает и на работу, и на отдых. О её заботе судят по мелочам, которыми давно пользуются другие.
Кролик держится возле края скамьи, травы остаются под рукой. Большой диск лежит так, что его не нужно всё время удерживать напряжёнными пальцами.
Прежняя забота о простых бытовых вещах дала нынешнюю устойчивость. Её след слышен в том, как люди берут необходимое без лишних пояснений.
Обстановка помогает многим, и теперь виднее, за счёт чьего времени это стало возможным. В общем порядке есть место для проверки удобства самой хозяйки.
Повседневность может сделаться спокойнее после нескольких точных поправок. При этом новый уклад дольше сохранится, если всем доступно посильное участие в уходе.

pentacles-king
Король Пентаклей отвечает за сохранность дела через годы. Старый смотритель держит монету у добротной каменной кладовой. Достаток измеряется тем, сколько полезного ещё сможет принять и передать устроенное им место.
Важный выбор оценивают по работе в обычный сезон. У прочной постройки видно, как её обслуживать, пока ещё не нужны срочные расходы.
Уверенность чувствуется как возможность спокойно отвечать за несколько привычных вещей. Человек знает, какой запас остался и для чего именно бережёт его.
Обладание становится зрелым, когда место может служить многим. В садовом доме красивое крыльцо сохраняет вид, а доступные инструменты помогают следующему поколению ухаживать за ним.
Рабочее дело держится на понятном обслуживании. Хороший хозяин знает, где найти запасную деталь и кто сможет поставить её без него.
Крупный ресурс требует знания обычных издержек. После расчёта нескольких сезонов видно, где покупка земли выигрывает у платы за уже обслуженное место.
Надёжность выражается в накопленном доверии. Близкий заранее объясняет, какое обязательство сможет держать долго, и оставляет другому возможность планировать.
Устойчивость ощущается как толстая стена, успевшая согреться за день. У неё можно посидеть в тишине, пока за воротами ещё прохладно.
Свет карты в доступности полезного. Снятый с высокого крюка ключ помогает человеку войти и сделать свою работу до прихода хозяина.
Материальная власть легко ограничивает выбор других. Если весь дом слушает одного держателя ключей, мелкие нужды начинают скрывать перед ним.
Уклад сохраняет богатый вид, хотя уход становится слишком дорогим. Ценность передаваемого падает, когда новый хозяин получает обязанности без права решать.
С Императором ощутимый достаток получает понятную ответственность. С Десяткой Пентаклей становится видно, какая часть дела готова перейти к другим.
Хранитель кладовой, знающий происхождение каждой вещи. Его опыт даёт другим возможность открыть нужную дверь своим ключом.
Окно тёплое, а стена сохраняет тяжесть камня. Удобство дома и его прочная опора читаются на одной плоскости.
Долгая практическая работа создала запас, на который можно опереться сегодня. От неё остались и вещи, и привычка узнавать признаки дорогой поломки раньше срока.
У дела уже есть человек, способный удерживать его на обычном ходу. Становится важно, каким участникам доступно знание о том, как всё устроено.
Накопленный достаток может дать другим людям средства для работы. Предстоящий этап покажет, сумеет ли место сохранить пользу при смене того, кто держит ключ.
`,Xv=`
fool
Шут появляется в начале незнакомого пути. Есть интерес и свобода попробовать. О том, куда это приведёт, станет понятно по дороге.
На пороге нового опыта правила ещё не сложились. Первый шаг открывает возможности, которых с места не видно. Привычного маршрута больше нет, зато есть шанс впервые выбрать его самостоятельно.
Любопытство перевешивает страх показаться неопытным. В таком состоянии легко увлечься первым предложением. Новая затея захватывает так быстро, что вопрос об условиях приходит уже после согласия.
Роль новичка освобождает от необходимости заранее знать, кем закончится этот путь. Даже опытному человеку иногда нужно снова стать новичком, чтобы перестать мерить всё прежними успехами.
Первые пробы в профессии дают материал для выбора направления, а каждая небольшая ошибка уточняет задачу. На пробном занятии часто выясняется больше, чем за месяц чтения программ курсов.
Новое жильё или расход пока выглядят как опыт с открытыми условиями. Ценность здесь в свободе менять решение. Так бывает перед съёмом первой квартиры, когда свобода переменить район важнее обстановки.
Знакомство растёт из спонтанного интереса. Ожидания сторон могут оформиться позже самого чувства. Двое могут прекрасно провести день вместе, почти ничего пока не зная о планах друг друга.
Ощущение свежести сопровождает смену обстановки, хотя внимание к усталости легко теряется среди впечатлений. От новых впечатлений легко забыть, как давно получилось толком поесть или отдохнуть.
Свобода исследовать лучше всего раскрывается в небольшой пробе с обратимыми последствиями. Пробный день в мастерской даёт почувствовать работу, не связывая на год.
Увлечение неизвестным может скрывать цену обещания, данного сгоряча. Обещание поехать куда угодно может обернуться чужими хлопотами уже на этапе подготовки.
Начало застревает между боязнью сделать шаг и прыжком без понимания, куда он ведёт. Приглашение есть, но человек то отменяет его из страха, то соглашается лишь бы что-то изменилось.
С Магом первый импульс получает инструмент, а с Императором свобода встречает рамки. С Отшельником у первого шага появляется личная причина, которую трудно объяснить окружающим.
Странник у порога. Его интересует сама дорога, поэтому на старте он берёт с собой лишь то, что может унести.
Особенно заметен в делах, которые начались с удачной случайности и обрели форму лишь по дороге. Старт может выглядеть скромно. Человек просто впервые заходит туда, мимо чего давно проходил.
Спонтанное начинание вывело ситуацию за пределы привычного и стало причиной нынешней открытости. Первая необязательная проба могла привести к знакомству или делу, которое теперь стало важным.
Начинается этап, на котором ещё можно выбирать направление и пробовать разные роли. От человека пока требуется согласие попробовать, а привычки и обязанности ещё не успели сложиться.
Может открыться незапланированный путь, который сначала покажется скорее приключением, чем обязательством. Новая возможность может прийти через приглашение, к которому прежде не было причин относиться всерьёз.

magician
Маг знает, чем может повлиять на дело. Нужный навык или инструмент уже под рукой. Всё решает то, как человек им воспользуется.
Подходящие средства уже доступны. Исход во многом зависит от того, соединятся ли умение, намерение и действие. Так бывает, когда никто ещё не взялся за задачу, а у одного из участников уже есть и план, и средства.
Человек сосредоточен и чувствует, что от его решения многое зависит. Уверенность помогает заявить о себе. Собранность чувствуется по простому желанию сразу проверить, сработает ли придуманное.
Воля становится ощутимой, когда получает инструмент и форму, понятную другим. Слова становятся делом в тот момент, когда другой человек уже может увидеть или повторить результат.
Работа сдвигается благодаря мастерству, презентации или умению быстро собрать рабочий прототип. Даже собранный за вечер макет способен прояснить, чем команда будет заниматься неделю.
Небольшой набор ресурсов даёт ощутимую отдачу в умелых руках. В быту многое решается организацией того, что есть. Перестановка или умелый мелкий ремонт иногда дают дому больше новой покупки.
Инициатива и ясный разговор помогают сближению. Красивое обещание приобретает вес через поступок. Тот, кто первым позвонил и назначил время встречи, меняет ход знакомства заметнее, чем самые красивые сообщения.
Энергия собирается вокруг занятия, в котором быстро виден эффект собственных усилий. Чувство, что руки слушаются и дело спорится, возвращает бодрость после долгого ожидания.
Одна проба с тем, что уже под рукой, переводит идею из обсуждения в практику. Можно сделать один рабочий образец и проверить, понятна ли идея без объяснений.
Обаяние и техника могут прикрывать пустоту, когда видимость результата ценится выше самого дела. Ловкий рассказ о ходе проекта легко заглушает вопрос, что уже действительно готово.
Умения распыляются или служат чужому замыслу, а намерение остаётся без конкретного действия. Человек может владеть тремя инструментами, но ни одним пока не воспользовался для самой задачи.
С Тузом Пентаклей появляется материал для замысла, с Семёркой Мечей особенно важна прозрачность метода. С Тройкой Пентаклей первое решение можно улучшить благодаря людям, умеющим дать точный отзыв.
Мастер за рабочим столом. Он умеет взять обычный предмет и показать, зачем он может пригодиться.
Карту выдаёт грубый, но работающий образец посреди разговоров о планах. Нередко автор собирает его из того, что остальные считали слишком простым для задачи.
Прежняя инициатива или освоенный навык создали возможность, доступную теперь. Задача могла сдвинуться после одного письма, звонка или проверки, которую кто-то взял на себя.
На ход событий сейчас можно влиять напрямую, используя имеющийся опыт и средства. Умение сейчас можно проверить делом, например в разговоре, пробном заказе или первой сборке.
Шанс может появиться, когда человек первым предложит работающий вариант. Если его легко показать или повторить, обсуждение способно перейти от замысла к условиям работы.

high-priestess
Жрица появляется, когда известно ещё далеко не всё. Что-то уже чувствуется, но объяснить это трудно. Особенно много говорит то, о чём пока молчат.
Часть смысла пока скрыта. Паузы, оговорки и слабые сигналы дополняют то, что лежит на поверхности. Один спокойный разговор может подтвердить догадку, которая раньше держалась на нескольких странных паузах.
Внимание обращено внутрь. Есть ощущение, что ответ назревает, хотя ему ещё трудно дать имя. Человек слушает внимательнее, чем говорит, и ещё не решил, кому доверить своё ощущение.
Внутреннее знание созревает в промежутке между наблюдением и объяснением. Иногда понять переживание удаётся лишь после того, как отпадает необходимость немедленно его назвать.
Исследование, конфиденциальная информация или работа за кулисами дают ключ к задаче. Решающей может оказаться короткая запись в чужих заметках или тихое наблюдение за процессом изнутри.
У документа или предложения могут оставаться условия, о которых пока не сообщили. Дом может стать местом уединения. За приятным обещанием могут скрываться правила доступа, о которых узнают у прежних жильцов или из договора.
Невысказанное занимает много места. Тишина бывает знаком доверия или способом скрыть сомнение. В паузе после трудной темы иногда слышно больше, чем в готовом ответе. Её смысл прояснится по дальнейшим поступкам.
Хочется меньше шума и больше тишины, в которой легче различить обычные сигналы тела. В тихой комнате легче заметить усталость, которая целый день терялась среди чужих голосов.
Внимательное наблюдение за повторяющейся деталью даёт больше, чем быстрый вывод. Когда деталь повторяется в разных обстоятельствах, появляется основание проверить догадку.
Молчание затягивает неопределённость, если важное ощущение так и остаётся частной догадкой. Неделями хранить вопрос при себе бывает так же трудно, как задать его со слишком большой уверенностью.
Внутренний сигнал заглушён, либо любая догадка принимается за достоверное знание. Карту можно узнать и по ошибке, когда человек уступает чужому мнению, хотя сам видел важную подробность.
С Луной легко спутать интуицию с тревогой, со Справедливостью смутное впечатление можно сопоставить с фактами. С Пажом Мечей личное впечатление получает точный вопрос, который можно задать вслух.
Хранительница тайны. Она знает, что доступ к тайне зависит от доверия и времени.
Перелом иногда происходит, когда спустя время становится понятна давно замеченная мелочь. В заметке, сделанной ещё до разговора, иногда оказывается вернее схвачено настроение собеседника.
Недосказанность или прежнее интуитивное решение повлияли на ход событий, хотя тогда их значение было неявным. Молчание близкого или давно замеченное несоответствие могло повлиять на решение, о котором тогда узнали немногие.
В картине ещё есть скрытая часть. Новые выводы складываются постепенно из косвенных признаков. Некоторые детали сейчас читаются лишь косвенно. Их значение зависит от того, сложатся ли они в устойчивую картину.
Важная деталь может проясниться с задержкой, когда появится больше наблюдений или доверия. Причина странного поведения или задержки может открыться после спокойного разговора, на который прежде не хватало доверия.

empress
Императрица говорит о том, что растёт благодаря заботе. Первые плоды появляются, когда делу дают время и силы. У каждого роста свой темп.
Дело набирает силу благодаря питательной среде. Вклад времени и внимания постепенно становится видимым. Успех заметен, когда новую работу, сад или команду уже не приходится поддерживать одним энтузиазмом.
Есть щедрость, телесная включённость и удовольствие от процесса. Чужие нужды легко воспринимаются как свои. Человеку хочется кормить, учить, обустраивать и видеть, как результат живёт дальше.
Созидание требует пространства, в котором у живого есть свой темп. Среду можно сделать плодородной, но сам побег тянется к свету в своём темпе.
Подходят задачи, где важно вырастить продукт, навык или команду через регулярную поддержку. У новичка появляется больше самостоятельности, если ему достаются посильное дело, внимание и время на ошибки.
Повседневный комфорт и обустройство могут стать плодом долгой заботы о ресурсах. Уют иногда растёт постепенно, с удобной лампы, нормального стола и регулярного времени на дом.
Тепло выражается через время, присутствие и помощь. Близость становится тесной, когда забота подменяет свободу. Принести ужин после трудного дня может быть понятно обоим. Забота без спроса иногда ставит другого в положение ребёнка.
Ощущение полноты связано с уютом, отдыхом и занятиями, которые возвращают удовольствие от повседневности. Знакомая еда, сон и время в тёплом месте помогают почувствовать себя дома в собственном теле.
Улучшение одного условия, от которого зависит рост, даёт больше постоянного давления. Одно удобное место для занятий может изменить их частоту сильнее очередного обещания заниматься.
Избыточная опека отнимает самостоятельность, а привычная щедрость оставляет мало сил для себя. Постоянно подхватывая чужие дела, легко устать и лишить другого возможности освоиться.
Плоды задерживаются из-за истощения среды, чрезмерной опеки или бесконечных ожиданий отдачи. Много времени уходит на поддержание видимости заботы, а живой отклик пропадает из-за усталости.
С Семёркой Пентаклей рост требует терпения, с Императором забота получает ясные границы. С Пажом Пентаклей благоприятные условия помогают небольшому учебному делу прижиться.
Та, кто выращивает сад. Её легко представить за работой, после которой цветы растут уже без её присутствия.
Результат становится заметен, когда внимание к процессу постепенно меняет среду вокруг. Иногда только со стороны видно, как многое держалось на маленьких ежедневных усилиях одного человека.
Длительная забота создала основу, которой пользуются сейчас, даже если прежде её вклад оставался незаметным. Полезная привычка или терпеливая поддержка могла дать людям навык, которым они пользуются без прежней помощи.
Ситуация развивается там, где хватает времени, внимания и пространства для роста. Дело уже даёт первые плоды там, где ему хватает внимания и пространства.
Замысел может дать ощутимые плоды, если условия останутся устойчивыми. Урожай, проект или близкая связь могут окрепнуть, если повседневная забота останется по силам.

emperor
Император наводит порядок. С ним становятся понятны обязанности и границы. Надёжность зависит от того, кто отвечает за принятые решения.
Положение становится управляемым, когда ясны роли, правила и пределы полномочий. Хаос уменьшается, когда каждому ясно, какие решения он принимает сам и за что даёт ответ.
Есть желание навести порядок и взять ответственность. Неопределённость воспринимается тяжело. Неясность раздражает, потому что из-за неё простые действия приходится каждый раз согласовывать.
Зрелая власть строится на способности удерживать границы и отвечать за последствия своих решений. Здесь важны две стороны власти. Право решать всегда идёт рядом с готовностью отвечать за результат.
Полезна ясная иерархия решений, договорённость о сроках и человек, отвечающий за результат. Если несколько человек думают, что за срок отвечает кто-то другой, порядок нужен прежде всего в распределении ролей.
Ресурсы опираются на учёт и понятные правила владения. В доме важны обязанности, закреплённые за каждым. Тому, кто живёт вместе, легче распределять платежи и ремонт по понятной договорённости.
Надёжность выражается в последовательности. Тепло слабеет, когда договор превращается в единоличное распоряжение. Ощущение безопасности растёт, когда обещания выполняются. Односторонние правила могут лишить близкого голоса.
Распорядок даёт отдых от мелких решений и чувство безопасности. Слишком жёсткий график заставляет оставаться начеку даже дома.
Один ясный договор о границах ответственности способен убрать множество мелких споров. Один точно названный ответственный убирает вопрос о том, кому решать при первом сбое.
Жёсткость блокирует сведения и инициативу тех, на кого правило распространяется. При суровом контроле люди начинают докладывать об успехе раньше, чем сообщают об ошибке.
Система либо рассыпается из-за отсутствия ответственного, либо держится на излишнем контроле. Распоряжений бывает много, но в момент трудности оказывается, что ответственного нет.
Со Справедливостью важна равная мера для всех, с Башней проверяется прочность самого устройства. С Тройкой Пентаклей ясный порядок работы оставляет мастерам право выбирать свои приёмы.
Правитель и устроитель. Такой правитель устанавливает правила и отвечает за то, как они повлияют на жизнь под его началом.
Его действие заметно там, где после распределения ролей исчезает путаница в самых простых вопросах. О порядке легче судить по тому, как люди реагируют на сбой в отсутствие начальника.
Прежние правила или решения авторитетного человека задали рамки нынешней ситуации. Давно принятый порядок дал людям устойчивость, но в тех же рамках теперь приходится решать новые задачи.
Назревает необходимость в определённом порядке, защите границ и распределении ответственности. Спор сейчас упирается в границы полномочий и в то, кто будет отвечать за результат.
Может появиться более строгий порядок или роль, требующая последовательных решений. Кому-то может достаться больше ответственности, вместе с ней придёт необходимость выстроить понятный порядок.

hierophant
Иерофант связан с традицией и учёбой. Здесь многое становится понятнее рядом с тем, кто уже прошёл этот путь. Общие правила дают опору, пока у них есть живой смысл.
Значение происходящего раскрывается через правила сообщества, обучение или разговор с наставником. За привычным правилом часто стоит чей-то опыт. Разговор со знающим человеком может показать, каким риском оно управляет.
Человеку важно найти опору в понятной системе ценностей и почувствовать принадлежность. Хочется быть среди тех, кто понимает знакомые нормы и разделяет важные убеждения.
Унаследованное знание оживает, когда его смысл передаётся через практику и собственное понимание. Повторять ритуал легче, когда понятно, что именно он когда-то помог людям сохранить.
Учёба, консультация и принятые в профессии методы помогают расти в сложной среде. Хороший наставник может поправить движение руки там, где десяток уроков оставлял одну и ту же ошибку.
Условия сделки или проживания зависят от правил организации, семьи или сообщества. Семейный обычай помогать с жильём способен определять и то, кто в нём принимает решения.
Сближение опирается на общие ценности и ясное понимание обязательств. Разные традиции требуют разговора. Два человека по-разному представляют обязательства, если привыкли к разным семейным правилам.
Повторяемые ритуалы и привычный распорядок могут давать ощущение устойчивости. Знакомая последовательность действий в конце дня помогает оставить работу за дверью.
Один точный вопрос опытному человеку помогает отличить работающий принцип от привычки. Точный вопрос о причине правила позволяет воспользоваться опытом и решить, где он уместен.
Непроверенный авторитет превращает уместное правило в жёсткую догму. Норму продолжают выполнять, хотя обстоятельства, для которых её придумали, давно изменились.
Когда связь с традицией ослабевает, начинается поиск своего подхода или теряется доступ к наставничеству. Ученик может начать спорить с учителем после того, как освоил сам способ работы.
С Тройкой Пентаклей знание передаётся через совместную работу, с Шутом привычное правило проходит проверку новым опытом. С Влюблёнными принадлежность к общине или семье проверяется личными убеждениями.
Наставник у общего стола. Наставник сначала показывает, как действует правило, а потом даёт ученику самому им воспользоваться.
Карта проявляется, когда становится ясно, от кого человек перенял привычный способ решать задачи. Совет становится заметен через годы, когда человек передаёт его дальше уже со своим примером.
Полученный совет, обучение или принятая когда-то норма продолжают влиять на ситуацию. Способ решения задачи мог перейти от учителя, семьи или работы и стать привычным задолго до нынешнего вопроса.
Решение сейчас связано с общими правилами, договорённостями или знаниями более опытных людей. На происходящее влияют нормы группы и доступ к человеку, который умеет их объяснить.
Следующий этап может включать обучение, вступление в сообщество или осознанный пересмотр его ценностей. Может начаться обучение, в ходе которого одни прежние правила подтвердятся, а другие придётся пересмотреть.

lovers
Влюблённые связывают близость с выбором. Притяжение уже есть, и теперь у него могут появиться последствия. По решению видно, чем человек дорожит.
В ситуации есть притяжение или развилка, где выбор показывает, чему человек готов оставаться верен. Два варианта могут быть одинаково привлекательны. Разница обнаруживается в обещании, которое каждое решение потребует дать.
Сильная симпатия соседствует с уязвимостью. Особенно важно внутреннее согласие с решением. Хочется, чтобы собственное желание совпало с тем, кому или чему уже обещана верность.
Свобода выбора становится зрелой, когда человек признаёт и желание, и обязательства перед другим. Здесь выбор нельзя целиком переложить на судьбу. Даже сильное чувство оставляет личную ответственность.
На результат влияют совместимость целей и добровольность союза, особенно если выбор связывает надолго. В партнёрстве красиво совпавшие цели проходят проверку на первом разговоре о том, кто чем поступится.
Общие траты или жильё раскрывают реальные приоритеты сторон и характер их договорённостей. Разговор о совместном жилье быстро покажет, чьи привычки и свобода важнее красивой картинки.
Взаимное притяжение получает глубину через открытый выбор друг друга и согласие в важном. Чувство крепнет, когда люди открыто выбирают друг друга и могут назвать условия, в которых им обоим хорошо.
Эмоциональный подъём может сопровождаться напряжением, когда желания и обязательства расходятся. Радость от встречи может перемежаться тяжестью, если у человека есть обещание, которое она ставит под вопрос.
Ясный разговор о том, что для каждой стороны принципиально, помогает принять решение с открытыми глазами. Обсуждение одного принципиального условия даёт обоим возможность увидеть, на что они соглашаются.
Желание никого не разочаровать удерживает человека между несовместимыми обещаниями. Стараясь сохранить два обещания, человек рискует выполнить каждое лишь наполовину.
Видимое согласие скрывает разные намерения, либо решение принято в отрыве от собственных ценностей. С виду договорённость есть, но кто-то принял её из страха разочаровать, и это проступает в поступках.
С Двойкой Кубков подчёркнута взаимность, с Дьяволом притяжение испытывается зависимостью. С Двойкой Мечей выбор пока висит в воздухе, хотя чувства по поводу него уже ясны.
Союзники на развилке. У развилки можно держаться за руки и всё равно хотеть идти в разные стороны.
Здесь смысл выбора особенно ясно виден по тем обязательствам, которые человек берёт добровольно. Ценности лучше видно там, где желанный вариант заставляет отказаться от чего-то тоже важного.
Прежний союз или ценностный выбор определил, какие связи и возможности важны сейчас. Прежний союз или принятая сторона в споре могли изменить круг людей, с которыми теперь легко договариваться.
Притяжение или развилка показывают, что для человека сейчас важнее. По тому, какие обещания он готов дать по своему желанию, можно судить о будущем союзе.
Возможен союз или решение, которое сделает совпадение либо расхождение ценностей очевидным. Может состояться разговор или выбор, после которого станет видно, насколько совпадают важные для сторон вещи.

chariot
Колесница набирает ход. Разные усилия удаётся собрать вокруг одной цели. Скорость помогает, пока человек удерживает направление.
Ситуация ускоряется, когда усилия собраны вокруг одной цели. Противоречия всё ещё требуют управления. Две сильные стороны могут тянуть врозь. Результат появляется, когда становится понятно, куда надо доехать прежде всего.
Есть собранность и желание взять ход событий в свои руки. Остановка может ощущаться как потеря темпа. Появляется желание ускориться и наконец увидеть, как проступает результат усилий.
Внутренние силы начинают работать вместе, когда у них появляется общее направление. Возница удерживает ход, заранее учитывая силу каждой лошади. Без этого одна задаёт курс всей упряжке.
Подходит для проекта с понятным рубежом, конкуренции или задачи, которую можно протолкнуть координацией. У команды быстрее получается закончить этап, когда у неё есть одинаковое понимание ближайшего рубежа.
Переезд, покупка транспорта или крупный расход требуют управления сроками и ресурсами сразу. При переезде приходится одновременно держать в голове оплату, транспорт и день освобождения квартиры.
В отношениях может возникнуть вопрос о совместном курсе и о том, чей темп задаёт движение. Совместная цель сближает, если выбранный темп позволяет двигаться обоим.
Активный период даёт чувство бодрости, пока напряжение не вытесняет возможность восстановиться. Во время движения чувствуется подъём. Лишь под вечер может стать ясно, сколько сил ушло на этот темп.
Одна измеримая веха помогает собрать разрозненные усилия в движение. Одна измеримая веха помогает понять, движется ли дело туда, куда задумано.
Скорость скрывает расхождение целей, пока ресурсы не начинают уходить в разные стороны. Ускорение уводит в сторону, если каждый участник обгоняет остальных по своему маршруту.
Движение теряет управление, либо контроль за каждой деталью мешает сдвинуться с места. План может выглядеть расписанным поминутно, пока один задержавшийся этап не лишит всех направления.
С Восьмёркой Жезлов темп растёт ещё сильнее, с Умеренностью появляется рабочий ритм. С Императором проще договориться о том, кто держит курс и кто отвечает за отдельные части.
Возница, удерживающий вожжи. Он смотрит вперёд и при этом чувствует, как меняется натяжение каждой вожжи.
При этой карте бывает заметно, сколько времени уходило на согласование до появления общей цели. Вращение колёс ничего не говорит о курсе. Его видно по тому, какие точки остаются за спиной.
Ранее взятый курс и усилия по его удержанию привели ситуацию туда, где она находится сейчас. Собранные ради одного направления силы могли позволить выдержать прежнюю конкуренцию или пройти трудный отрезок.
События набирают ход, а исход зависит от способности координировать разные силы. Дело уже ускорилось. Качество управления сейчас важнее ещё одного усилия сверх остальных.
Может приблизиться продвижение, переезд или другая проверка выбранного направления на деле. Может приблизиться проверка курса, например поездка, сдача этапа или выход на другую роль.

strength
Сила здесь держится на выдержке. Человек может оставаться спокойным рядом с сильными чувствами. Мягкость помогает ему сохранить и близость, и границы.
Напряжение поддаётся влиянию через терпение и самообладание. Устойчивость важнее разового рывка. В трудном разговоре это тот, кто умеет сказать последнее важное спокойно, даже когда слышит резкий ответ.
Чувства сильны, но человек способен выдержать их и выбирать способ реакции. Сильное чувство остаётся ощутимым. Между ним и поступком появляется время выбрать реакцию.
Сила растёт из контакта с собственными инстинктами и уважения к их энергии. Терпение начинается со знания, где кончаются собственные силы и что именно вызывает вспышку.
Сложная работа требует выдержки и последовательного внимания к людям и проблеме, даже когда быстрый результат невозможен. Терпеливый человек может помогать команде разбирать одну трудную ошибку за раз, пока возвращается уверенность.
Бытовая или финансовая устойчивость складывается из привычек, которые можно поддерживать долго. Небольшие устойчивые ограничения в быту часто посильнее резкого решения убрать все траты.
Терпение позволяет выдержать трудный разговор без давления. Так сохраняются и близость, и границы. Мягкий тон не мешает прямо сказать, какое обращение уже причиняет боль.
Спокойный темп помогает заметить усталость раньше, чем приходится преодолевать её усилием воли. Тело может долго держать напряжение. Спокойный темп даёт почувствовать его прежде, чем придётся идти через силу.
Мягко и последовательно удерживаемая граница часто меняет больше, чем вспышка решительности. Одна граница, которую удаётся удерживать спокойно каждый день, действует сильнее разового окрика.
Самообладание истощается, когда от человека постоянно ждут терпения без встречной поддержки. Своя выдержка истощается, если приходится постоянно сглаживать чужое раздражение без помощи.
Когда внутренняя опора слабеет, напряжение прорывается наружу или надолго застревает внутри. Долго сдерживавшийся человек может неожиданно ответить резче, чем требует сегодняшняя мелочь.
С Королём Кубков усиливается эмоциональная выдержка, с Пятёркой Жезлов она проходит проверку трением. С Девяткой Жезлов выдержка ещё помогает продолжать, но карта напоминает о коротком запасе сил.
Укротительница, рядом с которой зверь успокаивается. Она остаётся рядом со зверем, не путая осторожность с паникой.
Её легче заметить по повторяющимся спокойным действиям, чем по одному эффектному жесту. Здесь о силе судят по тому, как человек отвечает, когда ему уже есть на что рассердиться.
Именно выдержка в прежнем напряжении помогла сохранить то, на что ситуация опирается теперь. Спокойная реакция в прежнем конфликте могла сохранить связь или дело, на которые теперь можно опереться.
В происходящем много эмоциональной силы, и сейчас она становится управляемой через терпение и границы. Напряжение уже есть, но способность выдержать его даёт время для более точного ответа.
Длительное напряжение может стать посильным благодаря устойчивой реакции и накопленной уверенности. При длительном давлении может пригодиться терпение, которое сохраняет границу без нового витка конфликта.

hermit
Отшельник ищет тишины, чтобы разобраться. В стороне от общего шума проще услышать собственную мысль. На ответ может уйти время.
Дистанция от шума помогает разобрать сложный вопрос. Значимое решение может созреть в собственном темпе. Полезная пауза наступает после того, как чужих советов становится слишком много и они начинают противоречить друг другу.
Нужны тишина, самостоятельность и время на размышление. Избыток контактов мешает сосредоточиться. Хочется закрыть дверь, чтобы понять, какой именно вопрос не отпускает даже в отсутствие остальных.
Зрелое уединение возвращает способность различать собственное мнение и голоса окружающих. В одиночестве проще заметить, какие решения человек давно принимает ради спокойствия других.
Самостоятельное исследование, редактура или точечный разговор с экспертом полезнее потока случайных мнений. Час с черновиком и заметками иногда даёт больше, чем очередное большое обсуждение без новых сведений.
Финансовые приоритеты могут упрощаться. Жильё приобретает ценность как место покоя и самостоятельности. Небольшое жильё может нравиться тем, что даёт возможность закрыть дверь и остаться одному.
Потребность в личном пространстве особенно сильна. Её легко прочесть как охлаждение, если значение паузы неясно. Потребность побыть отдельно понятнее, когда другому ясно, когда вернётся контакт.
Снижение количества впечатлений может приносить ощущение тишины и собранности. После длинного дня встреч тишина может ощущаться буквально как облегчение для ушей.
Отдельное время на один важный вопрос помогает увидеть, что в нём действительно требует ответа. Время в одиночестве полезно, когда остаётся возможность вернуться и сверить вывод с другими.
Отстранение растягивается и лишает поддержки, когда любой контакт начинает казаться помехой. Отстранение постепенно лишает связи с людьми, которые могли бы дать новый взгляд на вопрос.
Уединение становится изоляцией, либо внешняя занятость не оставляет места для осмысления. Уединение перестаёт прояснять мысли, если человек каждый день прокручивает одни и те же слова.
С Жрицей усиливается наблюдение, с Тройкой Кубков появляется возможность вернуться к людям на своих условиях. С Пажом Мечей самостоятельный поиск получает направление благодаря одному хорошо поставленному вопросу.
Проводник с фонарём. Света его фонаря хватает на ближайшие шаги. Этого достаточно, чтобы идти своим ходом.
Карта узнаваема по тому, что в тишине вопрос нередко становится проще ещё до появления ответа. После нескольких часов без чужих мнений человеку иногда проще сразу назвать то, что его тревожит.
Предыдущий период самостоятельного поиска сформировал понимание, которым человек руководствуется теперь. Прежний период вдали от чужого шума мог дать вывод, к которому теперь возвращаются при каждом сомнении.
Ситуация требует пространства для проверки собственных выводов, вдали от давления окружающих. Внешние разговоры временно уступают самостоятельному поиску. Ясность приходит из того, что уже удалось увидеть самому.
Может наступить период уединённой работы или обдумывания, после которого направление станет яснее. Может появиться тихий отрезок для отдельной работы, после которого легче будет объяснить своё решение.

wheel-of-fortune
Колесо Фортуны меняет расстановку сил. Вчерашний план может потерять смысл за одно утро. Вместе с переменой появляется новый расклад возможностей.
Внешние условия меняются и перераспределяют возможности. Знакомый сценарий может вернуться в другой форме. Всё может сдвинуться вслед за чужим решением, пока сами участники делают то же самое.
Реакция колеблется между азартом и растерянностью. Старое ощущение контроля уступает гибкости. Радость от удачи соседствует со страхом, что следующий поворот снова нарушит планы.
Повторяющиеся циклы показывают, где выбор действительно принадлежит человеку. По тому, что повторяется при разных обстоятельствах, можно увидеть собственную долю выбора.
Проект меняется из-за внешнего решения, спроса или удачного совпадения. Перенастройка часто важнее идеального плана. Перенос срока, новый заказчик или закрытие площадки могут внезапно сделать полезным заготовленный вариант.
Доходы, расходы или условия проживания могут войти в новую фазу из-за перемен вокруг. После смены работы, тарифа или соседей прежний бюджет может измениться без новых желаний.
Неожиданный поворот меняет привычные роли. Прежняя тема может всплыть снова при новых обстоятельствах. Обстоятельства меняют роли, когда, например, у одного внезапно оказывается больше времени на общий быт.
Чередование подъёмов и спадов заметнее обычного на фоне меняющегося распорядка. После нескольких смен распорядка бодрость и усталость могут приходить в непривычные часы.
Рабочий запасной вариант помогает воспользоваться поворотом, пока основная цель остаётся прежней. Заранее понятный запасной маршрут позволяет использовать перемену без долгой паники.
Азарт заставляет принимать единичную удачу за надёжный порядок вещей. Хороший случай обманчив, если по нему уже строят ожидания на весь следующий год.
Прежний цикл заедает, когда в изменившихся условиях снова воспроизводится знакомая реакция. Снова возникает знакомая развилка, потому что на изменившиеся условия отвечают так же, как раньше.
С Колесницей важна реакция на смену курса, с Семёркой Пентаклей видна разница между циклом и отдачей усилий. С Башней поворот может прийти через сбой. С Умеренностью проще выстроить ритм уже после перемены.
Колесо, меняющее положение спиц. На колесе одна спица поднимается, пока другая идёт вниз. Никто не занимает верхнее место навсегда.
Карта особенно заметна в событиях, которые сдвигаются вслед за сменой условий, хотя люди действуют по-старому. Вспомнить, кто сдвинул события, иногда невозможно. Всё поменялось после нескольких совпадений.
Неожиданный поворот или возврат знакомого сценария создал нынешние условия. Случайность или перемена чужих планов могла привести участников туда, где они теперь встретились.
Сейчас меняется сама обстановка, поэтому вчерашняя оценка возможностей уже устаревает. Условия уже меняются. Вариант, считавшийся закрытым вчера, теперь может снова оказаться доступным.
Обстановка может измениться, и тогда откроется вариант, которого раньше не было. Возможен поворот, при котором то, что сейчас кажется препятствием, перестанет играть прежнюю роль.

justice
Справедливость просит посмотреть на факты. Значение имеют правила и последствия прежних решений. У каждой стороны должна быть возможность объясниться.
Внимание переходит к договорённостям и ответственности. Разница между версиями проверяется по фактам и поступкам. Спор становится проще, когда понятно, что было обещано, что произошло и за что кто отвечает.
Человек хочет взвесить стороны и выносит суждение после сравнения. Справедливость может переживаться острее симпатии. Потребность в честном разборе может быть сильнее желания, чтобы человека поддержали из сочувствия.
Личный выбор приобретает вес, когда понятны его последствия для других. Объясняя своё решение тому, кого оно затронуло, человек лучше видит его цену.
Полезны прозрачные критерии, ясные условия и одинаковая мера оценки для всех участников. Оценить двух сотрудников по одной мере получится, если критерии появились до разговора об их результатах.
Основной смысл у договоров, квитанций и распределения расходов. Бумажные условия могут решать больше впечатлений. Запись о платеже или пункт договора может прояснить спор о том, кто оплатит ремонт.
Важны честный обмен и озвученные ожидания. Старая договорённость требует пересмотра, если изменились обстоятельства. Вопрос о справедливости нередко начинается с бытовой мелочи, которую один считал подарком, а другой правилом.
Понимание причин и последствий может давать спокойствие. После выхода из долгой неопределённости человек иногда чувствует, что впервые за долгое время свободно выдохнул.
Один заранее названный критерий помогает обсуждать решение предметно. Один заранее согласованный критерий позволяет сравнить версии и не менять правила посреди спора.
Строгое требование равенства может заслонить различия в положении сторон. Формальное равенство может выглядеть безупречно и всё же возлагать тяжёлую долю на того, у кого меньше возможностей.
Оценка искажается избирательными фактами, двойным стандартом или отказом принять последствия. Решение может оказаться необъективным, если одни и те же поступки объясняют по-разному в зависимости от человека.
С Шестёркой Пентаклей важны условия обмена, с Луной качество решения зависит от прояснения неизвестного. С Тузом Мечей у решения появляется ясная формулировка, которую можно одинаково прочесть обеим сторонам.
Судья с весами. На её весах обещание и поступок получают вес по одной мере.
Значение становится явным, когда стороны начинают обсуждать одни и те же условия раздельно от взаимных оценок. Карта напоминает о разнице между тем, что все помнят, и тем, о чём действительно договорились.
Прежнее соглашение или решение теперь даёт последствия, которые можно соотнести с его условиями. Если раньше решение считали пустой формальностью, теперь оно может задавать реальные права и обязанности.
Положение зависит от проверки фактов, сопоставления сторон и ясного распределения ответственности. Пока версии расходятся, решающее значение имеют подтверждённые события и условия, известные сторонам.
Может наступить момент подведения итогов, принятия формального решения или восстановления равновесия. Может прийти срок, после которого придётся признать последствия прежнего выбора или разделить ответственность яснее.

hanged-man
Повешенный описывает остановку. Прежний способ двигаться больше не работает. С неожиданной точки зрения становятся видны другие причины и варианты.
Привычный путь вперёд временно закрыт. Вынужденная остановка даёт увидеть условия, которые в движении оставались незаметны. Например, задержка обнажает зависимость проекта от чужого согласия, которое прежде считалось гарантированным.
Поспешность сменяется наблюдением. У человека может быть ощущение подвешенности и странной ясности одновременно. С одной стороны тяготит ожидание, с другой становится любопытно, почему доселе был виден всего один выход.
Готовность отпустить старую роль освобождает место для другого взгляда на происходящее. Отказ от привычной роли может открыть участие людей, которых раньше оставляли за пределами разговора.
Задержка делает видимыми зависимость задачи от чужих сроков или необходимость изменить метод. Иногда ожидание ревью показывает, что задачу можно закончить иначе и больше не зависеть от одного ответа.
Ресурс временно связан обязательством или ожиданием решения. Быстрой отдачи от него пока нет. Временная задержка переезда меняет ценность сбережений, потому что они теперь обеспечивают свободу переждать.
Пауза может дать понять, чьи ожидания удерживали связь в прежнем виде. Уступка требует ясной причины. Перерыв в привычных переписках показывает, кто проявлял инициативу и кто лишь отвечал.
После остановки становится заметно напряжение, которое активный режим позволял долго не ощущать. После нескольких тихих дней может стать ясно, насколько трудным был обычный темп.
Ограниченная пауза с понятной причиной помогает увидеть доступный ракурс. Пауза с ясным сроком даёт место поиску другого ракурса, и к решению можно вернуться по его истечении.
Ожидание превращается в инерцию, а добровольная уступка становится ролью, из которой трудно выйти. Человек может продолжать уступать даже после того, как первый смысл уступки давно исчез.
Движение блокируется сопротивлением паузе или ожидание продолжается, хотя прежняя причина уже отпала. Есть разница между остановкой для переоценки и ситуацией, когда никто не решается завершить ожидание.
С Четвёркой Мечей пауза восстанавливает, с Колесницей она заставляет пересмотреть сам курс. С Отшельником остановка даёт время подумать отдельно от людей, чьих решений приходится ждать.
Наблюдатель, увидевший мир перевёрнутым. Перевёрнутая точка зрения делает заметным то, что в обычном положении всегда оставалось под ногами.
Его смысл узнаётся в паузе, когда неожиданно оказывается, что первоначальный вопрос был поставлен слишком узко. Карта узнаётся, когда вопрос «почему это не движется» постепенно уступает более точному описанию задачи.
Предыдущая задержка или уступка сместила угол зрения и повлияла на нынешнюю оценку происходящего. Задержка могла показать цену прежней уступки и таким образом изменить взгляд на нынешние возможности.
Сейчас прямое продвижение ограничено. Пауза делает заметными скрытые условия и цену прежнего подхода. Темп сейчас задаёт препятствие, на которое нельзя повлиять прямым усилием. Из-за остановки видны другие условия.
Возможна задержка, которая приведёт к пересмотру цели или освободит от обязательства без смысла. Невозможность продолжить прежним путём может привести к пересмотру самого замысла.

death
Смерть означает конец прежнего этапа. Возвращаться к старому порядку становится всё труднее. На освобождённом месте постепенно может сложиться что-то новое.
Прежний этап утратил способность продолжаться в том же виде. Освободившееся место ещё предстоит заполнить. Работа, связь или уклад успевают измениться настолько, что попытки восстановить прежний вид только затягивают переход.
Рядом существуют скорбь по привычному и облегчение от того, что больше не нужно его поддерживать. Можно одновременно скучать по старому расписанию и чувствовать облегчение от того, что оно закончилось.
Переход требует признания конечности формы, в которой когда-то было много жизни. Когда привычная роль уходит, часть опыта остаётся с человеком и больше не зависит от этой роли.
Проект, роль или способ работы исчерпаны. Перестройка на их месте требует признать реальный конец старого этапа. О закрытии проекта проще говорить после того, как сняты последние задачи и ясно, кому передать готовое.
Изменение может касаться закрытия расходов, смены жилья или освобождения от вещей с прежней ролью. При смене жилья освобождается место, которое долго занимали вещи, нужные для совсем другого уклада.
Прежний формат отношений заканчивается. Связь может измениться настолько, что старые условия утратят силу. Иногда остаётся важна сама связь, хотя её прежние обязанности и ожидания больше не действуют.
Смена привычного уклада может отнимать силы даже тогда, когда именно этой перемены давно ждали. Перестройка отнимает силы даже тогда, когда перемену долго ждали и сами о ней просили.
Ясное завершение одного обязательства возвращает силы, которые уходили на его поддержание. Одно закрытое обязательство даёт понять, каким временем человек снова может распоряжаться по своему желанию.
Попытка сохранить исчерпанную форму удерживает ресурсы в прошлом. Поддержание пустого проекта способно отнять те же часы, которые нужны для начала нового.
Переход растягивается, пока старые привязки продолжают диктовать действия даже после признанного завершения. Карта может описывать состояние, когда внешне всё закончилось, но расписание до сих пор строится вокруг прежней роли.
С Миром подчёркнута полнота завершения, с Тузом Жезлов на освободившемся месте появляется новый интерес. С Четвёркой Мечей между концом и новым началом есть время прийти в себя.
Проводник через границу этапов. Он ведёт через порог и знает, что часть вещей останется на прежней стороне.
В чтении карта часто проясняется, когда исчезновение привычного расписания важнее любого нового события. Конец становится явным по обычной детали, например когда вечером больше никто не ждёт привычного звонка.
Уже случившееся завершение освободило место для нынешней ситуации и изменило её условия. Ранее закрытое дело или окончившийся уклад освободили время и изменили круг доступных решений.
Прежний способ существования дела или связи сейчас исчерпывается, а новая форма остаётся открытой. Старый порядок больше нельзя поддерживать прежними усилиями, и переход уже начался.
Возможен окончательный выход из старого этапа с периодом освоения нового уклада. Может закончиться ещё действующее обязательство, после чего начнётся постепенное освоение новых условий.

temperance
Умеренность помогает согласовать разные потребности. Для этого хватает небольших, повторяемых поправок. Подходящий темп можно выдерживать долго.
Две потребности или два подхода можно согласовать через постепенную настройку. Сдвиг происходит небольшими дозами. Оба подхода могут пригодиться, если каждый занимает своё место в порядке действий.
У человека достаточно терпения, чтобы менять пропорции и замечать тонкие эффекты. Человек замечает небольшие отличия и спокойно меняет пропорции вместо полной переделки.
Равновесие рождается, когда разные части сохраняют свои свойства и учатся работать вместе. Смешивая две вещи, можно сохранить узнаваемый вкус каждой, если пробовать понемногу.
Полезно согласование методов и графиков вместо резкой реорганизации. Отдача видна после серии небольших поправок. Иногда хватает одного пробного графика, чтобы две команды научились передавать задачи без аврала.
Поступления и расходы можно согласовать через повторяемый порядок. В быту важна совместимость расписаний. Когда разные люди по-разному получают деньги, регулярность общих платежей поддерживает календарь.
Связь выдерживает различия, когда каждая сторона оставляет место темпу другой. Один может говорить быстро, другой сначала обдумывает. Связь крепнет, когда обоим хватает времени ответить.
Самочувствие связано с посильным распорядком и переходами между нагрузкой и отдыхом. Удобство режима выдаёт то, что его удаётся пережить даже в день, полный обычных хлопот.
Одна небольшая поправка в регулярном процессе показывает, подходят ли друг к другу его части. Небольшое изменение в распорядке можно повторить несколько раз и оценить по тому, стало ли проще.
Слишком долгое сглаживание различий откладывает решение вопроса о несовместимости. Компромисс становится способом отложить разговор, если даже маленькая поправка больше не помогает.
Колебания между крайностями мешают найти пропорцию, которая выдержит повседневность. Крайности сменяют друг друга, как обещание работать до ночи после дня, когда ничего не получилось.
С Двойкой Пентаклей важна нагрузка на ритм, с Башней постепенность сталкивается с резкой переменой. С Семёркой Пентаклей подходящий темп виден по отдаче, которая появляется спустя время.
Тот, кто смешивает два раствора. Он понемногу переливает из одного сосуда в другой и каждый раз проверяет, что изменилось.
Карту бывает легче заметить по спокойному месяцу, чем по ощущениям одного удачного дня. Если после изменения перестали случаться привычные срывы, равновесие уже работает, даже когда его никто не замечает.
Серия небольших согласований или уступок создала нынешнее равновесие. Несколько небольших уступок могли позволить людям впервые действовать в удобном для обоих ритме.
Сейчас разные части ситуации притираются друг к другу, и результат зависит от сохранения рабочего темпа. Текущие различия ещё требуют настройки. Каждая посильная поправка показывает, выдержит ли договорённость обычную неделю.
Дела могут выровняться постепенно, по мере нахождения пропорции, которую легко поддерживать. Ровный порядок может сложиться после нескольких спокойных изменений, сохранив полезное из каждого подхода.

devil
Дьявол показывает сильную привязанность. Она что-то даёт и заодно сужает свободу выбора. Цена привычки становится видна, когда хочется от неё отступить.
Ситуацию удерживает выгода или удовольствие, за которое приходится платить свободой выбора. Эта связь может быть добровольной и тесной. Знакомое удовольствие или выгода могут держать человека в условиях, которые он давно хотел изменить.
Желание сильнее обычного, а перспектива отказаться ощущается как потеря важной части жизни. Отказ кажется большой потерей ещё до того, как человек пробует выдержать один вечер без привычного действия.
Признанное желание даёт возможность видеть, какую власть человек сам отдаёт объекту привязанности. Хорошо понять, что именно цепляет, помогает разница между желанием и страхом лишиться награды.
Проект может удерживать статусом, деньгами или одобрением, хотя условия становятся всё менее свободными. При привлекательной должности особенно заметно, какие неприятные условия человек годами соглашался терпеть.
Удобство, долг или привлекательная покупка могут связать будущий выбор плотнее, чем кажется поначалу. Небольшое удобство сейчас может привязать к заметным выплатам на годы. Эту цену полезно считать отдельно.
Сильная химия соседствует с ревностью, властью или страхом потерять близость. Сильное влечение становится тяжёлым, когда один ждёт отчёта о каждом самостоятельном шаге другого.
Повторяемый импульс приносит быстрое облегчение, которое может соседствовать с усталостью от самого цикла. Знакомое действие может быстро успокоить, оставив после себя усталость и желание повторить всё сначала.
Один понятный предел помогает заметить, где желание ещё остаётся свободным выбором. Заранее выбранный небольшой предел позволяет почувствовать, как много свободы ещё осталось.
Быстрая награда усиливает зависимость от привычного сценария и скрывает его накопленную цену. Быстрая награда смягчает недовольство лишь на время, поэтому издержки продолжают расти почти незаметно.
Связь начинает ослабевать, либо её цена уже ясна, а разорвать привычку пока трудно. Иногда человек уже ясно видит цену привычки и впервые способен отказаться хотя бы от одного её звена.
С Влюблёнными проверяется добровольность выбора, с Четвёркой Пентаклей сильнее видна власть страха потерь. С Шестёркой Пентаклей особенно важны условия помощи и то, не превращается ли благодарность в долг.
Искуситель и знакомая цепь. Искуситель предлагает выгоду, а цепь остаётся на виду, пока человек занят самой наградой.
Нередко карту выдаёт облегчение при мысли о привычном решении, которое совсем недавно обещали изменить. След хорошо виден в обещании, которое человек всякий раз нарушает в похожем месте и в похожий час.
Прежняя привычка или сделка создала привязанность, которая до сих пор определяет доступный выбор. Решение, принятое ради выгоды или утешения, могло стать повторяемым условием, от которого теперь трудно отказаться.
Ситуацию держит привлекательная выгода, хотя цена свободы или покоя уже ощущается. Из привычной связи всё ещё приходит важная награда, но ради неё остаётся доступно всё меньше других вариантов.
Может повториться знакомое искушение, при котором станет яснее, чего стоит сохранение привычной связи. Привычное искушение может снова возникнуть там, где раньше помогало быстро снять напряжение. На этот раз цена способна стать заметнее.

tower
Башня рушит порядок, который казался прочным. Слабое место сразу становится видно. После потрясения обнаруживается, на что ещё можно опереться.
Событие делает уязвимость системы открытой. То, что выглядело устойчивым, перестаёт держаться в прежнем виде. Прямой сбой иногда за день показывает то, о чём предупреждали мелкие неполадки годами.
Прежнее объяснение теряет силу, вызывая шок, злость или внезапное облегчение. Человека может одновременно трясти от внезапности и радовать, что происходящее больше не приходится оправдывать.
Кризис отделяет реальные опоры от конструкции, на защиту которой уходила энергия. Когда привычное объяснение перестаёт работать, реальность становится проще назвать вслух.
Сбой обнаруживает системное слабое место. Пересборка процесса важнее косметического ремонта. После сбоя видно, у кого были доступы, почему никто не проверял запасную копию и где система держалась на одном человеке.
Неожиданные издержки или бытовой сбой показывают, где не было резерва либо ясного порядка. Срочный ремонт может показать, что откладывалась уже необходимая работа или что общего запаса вообще не было.
Вспышка конфликта или известие может разрушить привычную версию отношений и сделать противоречие явным. Один разговор иногда рушит уверенность в общем понимании, которое каждый на самом деле толковал по-своему.
Резкая смена условий ощущается как перегрузка внимания, даже когда угроза уже миновала. Напряжение может держаться до вечера, хотя непосредственная неприятность уже миновала.
Работа с одной реально доступной опорой помогает вернуть управляемость после сбоя. Восстановление проще начать с того, что уцелело и о чём люди ещё способны договориться.
Защита старого устройства любой ценой затягивает последствия и расходует остаток сил. Желание скорее вернуть привычный вид мешает заметить ту самую трещину, с которой всё началось.
Трещины заметны давно, а резкая перемена откладывается или переживается внутри. Мелкие перебои остаются частным делом людей, пока большая поломка снова откладывается удачным совпадением.
Со Звездой после слома виден горизонт восстановления, с Императором особенно важен вопрос о качестве структуры. С Тузом Пентаклей в деле после сбоя может обнаружиться небольшой реальный ресурс для начала заново.
Молния, обнажающая трещину. Молния освещает всё строение на миг. Именно тогда видны детали, ускользавшие при обычном свете.
Карта узнаётся по событию, после которого участники наконец одинаково называют проблему. Карта заметна, когда участники после переполоха наконец одинаково называют причину трудностей.
Резкое нарушение прежнего порядка разрушило уверенность, на которой строился старый план. Неожиданная потеря привычной опоры могла оставить после себя правила, которые теперь необходимо собрать заново.
Сейчас слабая опора перестаёт выдерживать нагрузку, и скрытый сбой становится явным. Скрытая уязвимость на виду, и прежнее объяснение уже не помогает участникам действовать как прежде.
Возможна быстрая перестройка после события, которое выявит слабость прежних договорённостей. Возможен быстрый пересмотр порядка после сбоя, из-за которого станут видны реальные пределы прежнего плана.

star
Звезда возвращает надежду после трудного времени. Впереди снова есть что-то по-настоящему важное. Улучшение заметно по простым вещам, к которым хочется вернуться.
После напряжения появляется ясный горизонт. Уверенность возвращается постепенно, в делах обычного масштаба. Планы ещё скромные, но они уже выходят за пределы одного дня и перестают казаться бессмысленными.
Становится легче верить в долгий путь и делиться тем, что по-настоящему радует. Появляется желание поделиться маленьким успехом, хотя до большого результата ещё далеко.
Надежда питается вниманием к тому, что остаётся ценным даже без скорой награды. Надежда держится и без обещаний, если само направление остаётся важным человеку.
Появляется мотив вернуться к замыслу, показывать незавершённое и строить работу на долгую перспективу. Бывает, что желанию вернуться к проекту хватает первой главы, которую хочется дать прочесть хотя бы одному человеку.
Ресурсы восстанавливаются постепенно. В доме помогает ощущение, что малые улучшения складываются во что-то целое. О восстановлении может сказать что-то простое. Например, снова получается отложить часть денег или обустроить угол в доме.
Открытость помогает близости стать спокойнее. У доверия появляется пространство расти своим темпом. Доверие может вернуться в одном спокойном разговоре, где никого не подгоняют к прежней близости.
Облегчение заметно в возвращении интереса к простым делам и в способности снова строить планы. Восстановление ощущается по знакомой музыке, еде или прогулке, которая снова доставляет удовольствие.
Один посильный шаг по направлению к тому, что всё ещё важно, придаёт надежде вес. Малое действие в важном направлении придаёт надежде ощутимый результат, даже если до цели далеко.
Дальний идеал легко превращается в оправдание ожидания, когда у него нет связи с повседневностью. Идеальный далёкий исход способен увлечь так сильно, что на ближайший посильный шаг так и не находится времени.
Ориентир временно тускнеет, а медленные признаки улучшения остаются незамеченными. Из-за усталости человек иногда перестаёт замечать улучшение, пока кто-то рядом не назовёт его по памяти.
С Башней подчёркнуто восстановление после слома, с Восьмёркой Пентаклей надежда подкрепляется регулярной работой. С Умеренностью надежда держится на ритме, который можно спокойно повторять.
Путеводный свет вдали. Путнику ещё далеко до дома, но в темноте у него уже есть точка, по которой он сверяет путь.
Звезда проявляется в первых обыкновенных вещах, которые снова хочется делать без принуждения. Интерес возвращается тихо. Человек вдруг сам открывает старый блокнот, который прежде обходил стороной.
Надежда или найденный ранее ориентир помогли пережить трудный период и влияют на нынешний выбор. Небольшой знак поддержки или важная мечта могли удержать направление в трудное время и дать основу нынешним планам.
Появляется ощущение открытого горизонта. Восстановление уже различимо, хотя развивается без спешки. Силы возвращаются постепенно, и интерес к будущему уже виден в обычных делах.
Может окрепнуть доверие к выбранному направлению, а небольшие улучшения сложатся в устойчивый подъём. Могут накопиться небольшие улучшения, благодаря которым станет легче доверять выбранному направлению.

moon
Луна описывает время, когда многое неясно. Воображение быстро заполняет пробелы. Одни догадки помогают заметить важное, другие отражают страх.
Сведения неполны, поэтому страхи и желания быстро заполняют пробелы. Реальные сигналы смешиваются с предположениями. Одно и то же молчание легко объяснить и обидой, и занятостью. Разницу покажет то, что происходит дальше.
В таком состоянии обычное сообщение без приветствия легко задеть. Внимание замечает тонкие сигналы, и то же внимание при тревоге может преувеличить их значение.
Сон или знакомый образ могут дать форму тому, о чём трудно рассказать прямо. Например, возвращающееся воспоминание о пустом доме может навести на мысль, что тревога связана с одиночеством.
Если поручение звучит туманно, двое могут сделать совершенно разные вещи и считать, что поняли его одинаково. В творческой работе такая открытость помогает искать образы, а перед общей сдачей стоит договориться, чего ждёт каждый.
О расходах или жилье пока известно меньше, чем кажется. Догадки легко занимают место подтверждённых условий. Хорошее впечатление от жилья может держаться на свете и тишине просмотра. В другое время суток картина бывает другой.
Молчание и полутона оставляют много пространства для идеализации, ревности или тонкой эмпатии. Ревность и надежда особенно легко растут вокруг слов, которые каждый понял по-своему.
К вечеру впечатления дня могут стать ярче и мешать отвлечься. Даже когда вокруг тихо, человек иногда ещё вздрагивает при мысли о несостоявшемся разговоре.
Сопоставление одной сильной догадки с проверяемым фактом помогает понять, чему можно доверять. Один спокойный вопрос по конкретной детали отличает наблюдение от того, что подсказала тревога.
Страшный сценарий становится убедительнее от повторения, хотя новых подтверждений нет. Так одно опоздание может превратиться в уверенность, что следующий разговор закончится ссорой.
Туман рассеивается по частям, либо скрытая тревога заставляет избегать даже тех сведений, которые доступны. Конкретные ответы начинают возвращать ясность, но старое чувство опасности может ещё держаться.
Со Справедливостью чувства сталкиваются с проверкой, с Семёркой Кубков возрастает роль воображаемых вариантов. С Девяткой Мечей догадка кормит ночные мысли. С Солнцем часть неопределённости может уйти благодаря открытому разговору.
Путник, различающий тропу в полумраке. Он сперва видит силуэт, а прекрасно знакомое дерево узнаёт лишь с другого ракурса.
Одно и то же молчание вечером кажется угрозой, а утром выглядит случайностью. Это особенно заметно, если никаких новых сведений за ночь не прибавилось.
Прежняя недомолвка могла научить человека видеть подвох там, где ему сейчас просто не хватает ответа. Причина сегодняшней настороженности может относиться к той истории, а не к поведению нового собеседника.
Обстановка пока двусмысленна. Интуиция улавливает детали, но тревога искажает их связь. В происходящем есть настоящие пробелы, и разные объяснения пока кажутся убедительными.
Часть вопроса может оставаться неясной ещё какое-то время. Если станут известны обстоятельства, которых сейчас не видно, у самых тревожных версий может оказаться мало оснований.

sun
Солнце приносит ясность и радость. Результат можно увидеть и разделить с другими. Становится легче проявить себя открыто.
То, что раньше оставалось в тени, становится понятным и доступным другим. Простой успех возвращает энергию. Там, где раньше приходилось объяснять свою версию, теперь у всех есть возможность взглянуть на происходящее самим.
Присутствуют уверенность, открытость и удовольствие от возможности быть заметным. Хочется смеяться, играть и говорить прямо, не прикидывая заранее реакцию каждого.
Свобода проявляться вырастает из опыта, в котором ясность и радость можно разделить. Ясность становится источником радости, когда есть с кем разделить увиденное.
Результат можно показать, обсудить и признать. Открытая обратная связь помогает двигаться дальше. Уже готовую работу можно показать целиком и получить отзыв о конкретном результате.
Освоенное пространство или прозрачный бюджет дают ощущение ясности и возможности свободно пользоваться заработанным. Стало проще пользоваться тем, что есть, если в доме понятен порядок, а расходы больше не приходится угадывать.
В отношениях больше прямоты, игры и доверия к видимому. Радость укрепляется совместным простым опытом. Простая поездка или встреча даёт близким почувствовать, как хорошо им проводить время вместе.
Бодрость связана с ощущением лёгкости, открытости и возвращением удовольствия от привычных дел. Появляется удовольствие от движения или общих дел, которые недавно ощущались как лишняя нагрузка.
Открыто назвать достигнутый результат помогает сделать его общим и получить отклик. Показать общий результат и назвать, кто что сделал, помогает каждому увидеть свою долю в успехе.
Потребность всегда выглядеть счастливым или успешным скрывает усталость и сложные чувства. От человека, которого привыкли считать самым весёлым, легко не услышать обычную просьбу об отдыхе.
Радость становится приглушённой или зависит от внешнего признания сильнее, чем от самого опыта. Радость присутствует, но человеку трудно её признать, пока она не получит чьего-то одобрения.
С Луной проясняются сомнения, с Шестёркой Жезлов личная удача получает публичное признание. С Тройкой Кубков ясная радость становится общей и собирает вокруг себя друзей.
Ребёнок, свободно выходящий на свет. Ребёнок играет на свету, где его видно и ему не нужно ничего объяснять.
Солнце часто видно по исчезновению необходимости долго объяснять, почему происходящее радует. При этой карте слова часто становятся проще, потому что достижение понятно без оправданий.
Прежний опыт успеха, радости или ясности создал доверие, на котором строится нынешний этап. Прежний открытый успех или тёплая встреча могли дать людям уверенность действовать вместе и теперь.
Ситуация проясняется. Результат виден, а открытое участие приносит энергию и радость. Становится видно, что получилось и где люди действительно понимают друг друга.
Возможен период большей ясности, когда достижение станет заметным и им можно будет поделиться. Может наступить время, когда результат станет заметен, а на смену догадкам придёт общее понимание.

judgement
Суд возвращает к вопросу, который трудно считать закрытым. Теперь его можно увидеть с опорой на прожитый опыт. Такая переоценка меняет дальнейший выбор.
Возвращается вопрос, который пора увидеть в свете накопленного опыта. Переоценка даёт возможность перейти на другой этап. Прежняя ошибка, заслуга или обещание снова имеют значение, потому что у человека впервые есть возможность на них ответить иначе.
Появляется серьёзное желание откликнуться на то, что давно имело значение. Вместе с ним может подняться вина за промедление. Позыв откликнуться бывает сильным, хотя разговор поднимает чувство вины за прежнее молчание.
Прошлое перестаёт быть приговором, когда поступок можно признать частью опыта и изменить дальнейший выбор. Признание собственного поступка даёт понять, чему он научил и что в следующий раз можно сделать по-другому.
Итоги прежней работы влияют на новое назначение, возвращение к делу или смену направления. Итог давнего проекта может привести к важному предложению или к трезвому решению сменить направление.
Старое обязательство или семейный вопрос может снова требовать ясности. Доступные решения теперь отличаются от прежних. Старый семейный вопрос о жилье возвращается, когда меняются возможности сторон и прежний договор теряет смысл.
Повторный разговор даёт шанс признать свою часть истории и понять, какой формат связи возможен теперь. При возвращении к трудному разговору видно, готов ли каждый назвать своё участие в случившемся.
Переживание подъёма может соседствовать с утомлением от долгого внутреннего пересмотра. Даже воодушевление после важного признания может соседствовать с усталостью от долгих сомнений.
Подведение итога одного завершённого этапа помогает отделить усвоенное от того, что ещё тянется следом. Понятный итог прошедшего этапа помогает услышать, какое предложение по-прежнему вызывает отклик.
Переоценка превращается в самосуд, если всё внимание уходит на обвинение. Если разбор сводится к обвинению, полезное из прошлого так и остаётся без внимания.
Отклик откладывается из страха оценки, а старые обязательства сохраняют власть даже после перемены условий. Призыв к перемене долго остаётся без ответа, когда любое открытое решение кажется приглашением к чужому суду.
Со Справедливостью важны последствия прежних решений, со Звездой отчётливее видно, к чему стоит возвращаться. С Шестёркой Кубков прежний опыт возвращается вместе с людьми или местами, с которыми он связан.
Человек, услышавший зов. Услышав голос, человек впервые отвечает на то, о чём прежде предпочитал молчать.
Карта заметна, когда знакомый вопрос вдруг получает ответ из накопившегося за годы опыта. Старый вопрос меняется на слух, когда человек наконец может рассказать свою версию целиком.
Предыдущее признание ошибки, важный итог или зов к перемене изменили оценку нынешней ситуации. Важное признание или пересмотр прежнего решения могли поменять то, как человек расценивает своё участие теперь.
Прошлый опыт снова выходит на первый план и позволяет увидеть своё участие с новой ясностью. Прошлый опыт снова требует ответа, а имеющиеся сведения позволяют дать его с большей ясностью.
Может вернуться незакрытый вопрос. Новый ответ станет возможен благодаря тому, что уже было понято и прожито. Может возобновиться старый разговор или вернуться дело, для которого наконец появился другой ответ.

world
Мир завершает большой этап. Разные части пути складываются в понятный результат. Теперь накопленный опыт можно взять с собой дальше.
Работа приближается к завершению, когда её могут принять и понять те, кто не видел каждого её шага. У результата может начаться новая жизнь в другой команде или среди незнакомой публики.
Есть чувство достаточности и понимание своего места в более широком круге людей и дел. Есть спокойное удовольствие от сделанного и свобода смотреть за пределы знакомой обстановки.
Целостность возникает, когда разные части пути получают своё место в общей истории. Даже неприятные отрезки получают место в общей истории, когда становится ясно, чему каждый из них научил.
Проект выходит к готовому результату, передаче или признанию за пределами привычной среды. Проект готов к передаче, выставке или другой точке, после которой результат существует в руках новых людей.
Устройство дел или пространства складывается в завершённую систему. Возникает возможность распоряжаться ею свободнее. Устроенное жильё или дело уже работает как целое, и прежние срочные мелочи больше не определяют каждый день.
У связи появляется цельный формат, согласованный обеими сторонами. Законченный цикл тоже может быть таким итогом. Связь может обрести устойчивый общий вид, а завершение отношений иногда даёт обоим пространство идти дальше.
Завершение длительной нагрузки приносит ощущение простора и возможности вернуться к своему темпу. После долгой работы ощущение простора приходит в обычное утро, когда больше не нужно срочно возвращаться к списку задач.
Явное подведение итогов закрепляет достигнутое и освобождает внимание для следующего цикла. Передача результата и короткое подведение итогов оставляют опыт у людей, которые смогут его применять.
Стремление к идеальной завершённости удерживает работу открытой, когда результат уже достаточен. Желание довести до идеала последнюю деталь поддерживает работу открытой после фактической готовности.
На финише остаётся один зависший элемент, либо завершение произошло, но внутреннего признания ещё нет. Всё готово, кроме одного обещания или формальности, из-за которой человек продолжает считать себя на прежнем этапе.
С Шутом завершение открывает новый цикл, с Десяткой Пентаклей речь об устойчивом наследии результата. С Колесницей завершённый этап может смениться движением в новую среду, где прежнее умение окажется полезным.
Танцор в завершённом круге. Круг сомкнулся, и танцор занимает в нём своё место, сохраняя свободу движения.
Часто заметен по тому, как легко объяснить весь долгий путь, когда наконец виден его итог. Карта видна, когда длинный путь наконец легко пересказать без десятка оговорок о том, что должно было случиться.
Завершённый ранее этап дал целый набор навыков или связей, с которыми началось нынешнее движение. Окончание прежнего этапа принесло опыт или связи, благодаря которым нынешнее дело вообще смогло начаться.
Теперь части ситуации сходятся в результат, а возможности прежнего этапа уже почти исчерпаны. Части сходятся в достаточно ясный результат. Сейчас становятся заметны и его польза, и пределы старой задачи.
Может завершиться крупный цикл, после которого станет доступна более широкая среда или новая задача. Может закрыться крупный этап, после чего уже готовое дело принесёт доступ к новой среде или роли.
`,Gv=`
fool
Шут начинает путь, когда карты местности ещё нет. Узелок за плечом позволяет двинуться налегке. Свобода здесь идёт рука об руку с риском забыть, куда и зачем ты вышел.
У ног путника тянется зверёк, а за плечом у него небольшой узел. Походка и наклон посоха задают рисунку движение, хотя цель пути остаётся за рамкой.

magician
Маг начинает с вещей, разложенных на столе. Несколько простых предметов дают ему возможность сразу показать, что он умеет. Его ловкость становится мастерством там, где результат можно повторить.
Перед фигурой стоит стол с мелкими предметами, и одна рука держит жезл. Посмотри, как по-разному работают руки фокусника. Одна показывает, другая ещё занята делом.

high-priestess
Верховная Жрица бережёт знание, которое требует времени. Раскрытая книга у неё на коленях напоминает, что смысл приходит по мере чтения. Молчание помогает сохранить услышанное, пока рано оглашать вывод.
Книга раскрыта, но сидящая фигура держит её близко к себе. Между открытыми страницами и сдержанной позой возникает напряжение. Знание видно, но доступ к нему ограничен.

empress
Императрица даёт замыслу форму, пригодную для жизни. То, что начиналось с идеи, становится заметным в конкретном деле или вещи. На развитие уйдут внимание и время, даже если первые результаты уже красивы.
В руках Императрицы видны скипетр и щит с орлом. Эти предметы заставляют видеть в ней распорядительницу того, что она взялась вырастить.

emperor
Император определяет границы и держит порядок, за который отвечает. Его сила видна в договорённости, действующей и в его отсутствие. Правило приносит пользу, пока защищает дело, ради которого появилось.
Император сидит боком, рядом с ним виден щит с орлом. В позе есть устойчивость человека, которому достаточно занять своё место, чтобы его заметили.

hierophant
Папа передаёт знание и следит за тем, как его применяют. Совет здесь весит больше, если наставник сам следует сказанному. При этом авторитет учителя может помешать ученику услышать собственные доводы.
Папа поднимает руку перед двумя фигурами, стоящими ниже. Жест и положение слушателей показывают, кто говорит и кому предстоит решить, как принять сказанное.

lovers
Влюблённые показывают выбор, от которого меняются отношения. Трое на карте стоят близко, и решение одного касается остальных. Влечение помогает увидеть, что дорого, хотя само по себе ещё ничего не решает.
Под крылатой фигурой стоят трое, и их руки направлены друг к другу. Взгляды и жесты тянут центрального человека в разные стороны.

chariot
Колесница трогается, когда разрозненные силы работают на один маршрут. Когда цель названа, участники могут по-разному видеть дорогу и всё же двигаться вместе. Направление важнее скорости.
Возничий находится высоко над парой коней. Кони повернули головы в разные стороны. Оба впряжены в одну колесницу.

justice
Справедливость взвешивает вклад и последствия. Воздаяние становится понятнее, когда на обеих чашах лежат сопоставимые вещи. Меч напоминает, что за ясной оценкой часто следует решение.
Фигура держит весы и меч. Весы показывают сомнение и сравнение, а поднятый меч даёт увидеть решение, которое ещё предстоит вынести.

hermit
Отшельник идёт медленно и освещает небольшой участок перед собой. Он замечает детали, которых не видно при беглом взгляде. Дистанция даёт ясность, хотя слишком долгая пауза затрудняет возвращение к разговору.
Одна рука поднимает фонарь, другая опирается на посох. Такой свет невелик. С ним легче различить следующий шаг, чем увидеть дорогу целиком.

wheel-of-fortune
Колесо Фортуны меняет положение тех, кто был наверху и внизу. Привычная роль может исчезнуть быстрее, чем успеет появиться новая. В перемене полезно различать то, что зависит от тебя, и обстоятельства, которые уже пришли в движение.
Фигуры занимают разные места на одном колесе, а ось остаётся на месте. По этому различию удобно замечать, что в сцене меняется и что удерживает её вместе.

strength
Сила проявляется в том, как человек обходится с чужим или собственным напором. Женщина удерживает льва рядом и остаётся собранной. Выдержка помогает повлиять на ситуацию, сохранив живое усилие.
Руки женщины находятся у пасти льва, а их фигуры образуют тесную пару. В рисунке можно заметить, сколько действия помещается в почти неподвижной позе.

hanged-man
Повешенный показывает время, когда привычное усилие уже мало что решает. Неподвижность меняет взгляд на то, что до сих пор казалось единственным ходом. Такая пауза может быть плодотворной, пока не становится способом отложить решение.
Фигура висит вниз головой между двумя опорами. Верх и низ меняются местами, хотя рамка карты и мир вокруг фигуры остаются прежними.

death
Смерть ставит точку в форме, которая исчерпалась. После завершения остаются вещи и обязательства, требующие разбора. Следующий этап становится возможен, когда освобождается место для него.
Косарь движется по земле, на которой лежат обломки и остатки. Карта показывает саму работу завершения, а её итог остаётся за пределами рисунка.

temperance
Умеренность соединяет то, что до сих пор жило в разных ритмах. Переливание идёт понемногу, и его легко остановить, если мера найдена. Важно дать смеси время, прежде чем менять пропорции снова.
Два сосуда находятся на разной высоте, один наклонён к другому. Плавное движение рук связывает две части рисунка в одно действие.

devil
Дьявол показывает связь, которая даёт удовольствие или власть и постепенно требует всё больше. Привязанность держится, пока её выгода кажется незаменимой. Свобода выбора возвращается, когда становится видна цена привычки.
Под крылатой фигурой стоят две фигуры поменьше, привязанные рядом с основанием. Масштаб делает власть заметной, а привязь показывает, чем она держится.

tower
Башня показывает, как быстро обнаруживается слабое место привычного устройства. После резкой перемены видно, какая опора выдержала и что держалось по инерции. Эта ясность появляется раньше, чем успевает сложиться новый порядок.
Верх сооружения сдвинут, а рядом видны падающие фигуры и цветные отметки. Сравни неподвижное основание и всё, что уже сорвалось с высоты.

star
Звезда возвращает внимание к тому, что можно понемногу поддерживать. Возобновление заметно по простому действию, которое снова хочется повторить. Надежда живёт рядом с заботой о конкретном месте или человеке.
Под звёздами фигура наклоняет два сосуда у воды. Большое небо и небольшое действие внизу существуют рядом, не затмевая друг друга.

moon
Луна показывает путь при неполной видимости. В темноте знакомый звук легко принять за признак того, чего мы боимся. Неясность становится переносимее, когда впечатление удаётся отделить от наблюдаемого факта.
Под луной видны два зверя, башни и вода с небольшим существом. Между дальним светом и ближними деталями много пространства, смысл которого приходится домысливать.

sun
Солнце делает заметным то, что прежде приходилось угадывать. Встреча или совместный труд становятся проще, когда можно открыто назвать происходящее. Ясность помогает сближению, если у обоих остаётся место говорить за себя.
Под солнцем стоят двое, повернувшиеся друг к другу. Их жесты особенно хорошо видны на фоне стены, где глазу почти не за что зацепиться.

judgement
Суд начинается с вести, на которую трудно не откликнуться. Она может вернуть к забытому разговору или показать новую цену прежнего решения. Подняться на зов значит признать, что время ответа настало.
Фигура над людьми трубит, и нижняя часть сцены отвечает на этот звук поднятыми лицами. Взгляд проходит по рисунку сверху вниз, а затем возвращается к тем, кто услышал зов.

world
Мир показывает завершение, при котором у каждой части находится своё место. В рамке целого становится видно, зачем понадобились отдельные усилия. Конец дела оставляет свободу направить внимание дальше.
Фигура окружена венком, по углам видны четыре символа. Центр удерживает композицию, хотя ни один угол не исчезает из общего вида.

wands-ace
Туз Жезлов даёт первый толчок делу. Эту энергию легко проверить сразу, набросав эскиз или опробовав инструмент. От одной пробы зависит, будет ли у затеи следующий день.
Рука держит крупный жезл, а вокруг рассыпаны цветные отметки. Толщина жезла выделяет его на фоне всего остального.

wands-two
Двойка Жезлов ставит рядом два направления. Их можно сравнить, когда ясно, какого усилия потребует каждое. Пока обе возможности открыты, на первый шаг остаётся всё меньше времени.
Два жезла пересекаются по диагонали. Между их концами остаётся место для ветвей.

wands-three
Тройка Жезлов показывает переход от выбора к общему делу. В плане уже выделилось направление, вокруг которого могут собраться люди. Дальнейшее зависит от того, как распределят первые задачи.
К диагоналям прибавляется вертикальный жезл. Его положение хорошо видно в месте, где рисунок собирается вокруг середины.

wands-four
Четвёрка Жезлов даёт делу устойчивую раму. Участники могут отдохнуть и отметить, что уже удалось сделать вместе. Такой праздник особенно приятен, когда устоявшийся порядок ещё оставляет место для гостей.
Четыре жезла образуют решётку и обрамляют растительный узор. Вокруг плотного пересечения остаются свободные участки, на которых видны цветы.

wands-five
Пятёрка Жезлов сталкивает несколько инициатив. Если всем приходится делить время или внимание, разногласия проявляются даже в мелких решениях. Соперничество может дать полезную пробу, пока участники помнят о деле.
Вертикальный жезл проходит сквозь компактное пересечение диагоналей. Хорошо видно, как появление одной линии меняет ритм всего рисунка.

wands-six
Шестёрка Жезлов показывает результат, который виден со стороны. Признание помогает продолжить работу и привлечь союзников. Вклад остальных становится особенно важен в тот момент, когда поздравляют одного человека.
Несколько жезлов с каждой стороны сходятся к плотной середине. Веточки у краёв делают заметнее порядок в переплетении.

wands-seven
Семёрка Жезлов показывает, как трудно удержать своё место в занятом пространстве. У человека уже есть опора, хотя её приходится отстаивать сразу с нескольких сторон. Выдержать напор помогает ясное понимание того, что здесь стоит защищать.
Посреди диагоналей выделяется прямой стержень. Часть узора словно удерживает отдельную линию, а часть теснит её.

wands-eight
Восьмёрка Жезлов собирает несколько движений в один быстрый ход. События ускоряются, когда подготовленные части дела начинают встречаться. Темп помогает, если среди срочных новостей всё ещё видно порядок действий.
Жезлы лежат тесными параллельными рядами по двум диагоналям. Повтор полос ведёт взгляд от одного края рисунка к другому.

wands-nine
Девятка Жезлов показывает запас сил после долгого напряжения. Часть дела уже сделана, поэтому так хочется оградить её от новой нагрузки. Осторожность полезна, пока не отнимает силы у оставшейся работы.
Почти всё поле занимает плетение, но заметны отдельные концы жезлов. По ним видно, как много раз пришлось провести линии через одну середину.

wands-ten
Десятка Жезлов показывает дело, перегруженное собственными задачами. Даже хороший результат становится тяжёлым, если его обслуживание ложится на одного. Граница видна там, где всё время уходит на поддержание того, что уже собрано.
Две плотные группы жезлов образуют тугое переплетение. По краям остались небольшие промежутки, хотя середина почти полностью заполнена.

wands-page
Паж Жезлов замечает возможность, которую опытный человек мог счесть мелочью. Любопытство быстро превращается в первую пробу или приглашение. Яркого начала пока мало, чтобы судить о всём деле.
Молодая фигура стоит рядом с почти таким же высоким жезлом. Оба ещё неподвижны, хотя поворот корпуса и головы указывает возможное направление.

wands-knight
Рыцарь Жезлов приносит делу скорость и смелость. Ему проще откликнуться на вызов, чем долго выдерживать один и тот же темп. Порыв становится надёжным, когда за ним виден маршрут.
Жезл у всадника подведён к плечу, а голову коня легко отличить от фигуры человека. Эта пара соединяет замысел с движением, которое может изменить направление.

wands-queen
Королева Жезлов умеет сделать дело привлекательным для других. Она поддерживает общий интерес своим вниманием к людям и происходящему. Её присутствие помогает больше, когда у остальных сохраняется собственная инициатива.
Сидящая фигура держит жезл рядом с собой и занимает немало места в раме. Устойчивое положение позволяет заметить жезл, даже когда вокруг много деталей.

wands-king
Король Жезлов задаёт направление и собирает людей вокруг понятной задачи. Он отвечает за продолжение работы после первой вспышки интереса. Уверенность помогает, пока Король слышит тех, кому предстоит действовать.
Жезл находится в руках сидящего короля, а одежда и трон образуют широкий силуэт. Снаряжение для действия остаётся при фигуре, которая в эту минуту держит своё место.

cups-ace
Туз Кубков показывает место для нового чувства. Значение становится яснее после первой искренней встречи или возвращения к любимому занятию. Открытость помогает принять то, что ещё невозможно назвать отношениями или планом.
В центре стоит один крупный кубок с верхом, похожим на сооружение. На узком основании держится вся верхняя часть.

cups-two
Двойка Кубков показывает взаимность, которую оба участника замечают и признают. Она начинается с ответа на жест, приглашение или просьбу. Двое могут сохранить каждый свой голос, даже когда между ними возникает согласие.
Между двумя кубками виден стебель. Они образуют пару благодаря расстоянию и ритму, хотя у каждого остаётся своё место.

cups-three
Тройка Кубков показывает радость, которую легче разделить, чем удержать в себе. В кругу друзей участие заметно даже по тому, кто первым откликается на хорошие новости. Праздник сближает, когда место находится каждому.
Три кубка распределены по высоте, а растительный узор связывает их. Верхний кубок читается отдельно и одновременно завершает тройку.

cups-four
Четвёрка Кубков показывает привычный круг чувств. В нём есть удобство, но повторение может притупить интерес даже к тому, что раньше радовало. Маленькое обновление заметнее, когда человек понимает, чего ему стало мало.
Четыре кубка стоят парами, а узор занимает промежуток между ними. По сторонам много сходства, и внимание легко возвращается в середину.

cups-five
Пятёрка Кубков даёт место горечи после потери. Внимание надолго остаётся с тем, чего уже нет, и рядом трудно заметить то, что сохранилось. Оба переживания могут существовать одновременно.
Один кубок находится в середине между четырьмя другими. Его отдельное положение позволяет посмотреть на один предмет, не теряя из виду остальные.

cups-six
Шестёрка Кубков возвращает к опыту, в котором было тепло и спокойно. Воспоминание может поддержать нынешние отношения или напомнить о вещи, которая до сих пор важна. Прошлое становится тяжёлым, если от настоящего требуют его точного повторения.
Кубки собраны в пары, которые повторяются по высоте. Небольшие изменения в орнаменте мешают принять повтор за неподвижность.

cups-seven
Семёрка Кубков показывает несколько привлекательных образов будущего. Воображение успевает примерить каждый прежде, чем возникают затраты или обязательства. Выбор становится понятнее по тому, какое желание выдерживает первый контакт с реальностью.
Кубки заполняют рисунок неравномерно. Между группами остался узор, который позволяет увидеть и отдельный кубок, и всю фигуру целиком.

cups-eight
Восьмёрка Кубков показывает момент, когда привычного участия уже недостаточно. На месте, откуда человек уходит, могут оставаться хорошие вещи и воспоминания. Дальше его ведёт потребность найти то, чего нынешняя связь дать не смогла.
По сторонам от растительного узора стоят почти одинаковые ряды кубков. Сходство помогает заметить, насколько трудно выбрать, на какой части рисунка задержаться.

cups-nine
Девятка Кубков показывает радость, которая уже стала ощутимой. Довольство легче признать, если можно назвать конкретную вещь или событие, за которое благодарен. Удовольствие остаётся живым, пока рядом есть интерес к чему-то ещё.
Девять кубков занимают почти всю поверхность рисунка, и у каждого есть свой промежуток. Плотность не мешает заметить, как устроено целое.

cups-ten
Десятка Кубков показывает близость, которая выдерживает обычную жизнь. Общая радость заметна по привычкам дома или круга людей, собиравшимся со временем. Даже в тёплой связи каждому нужно место для собственного настроения.
Большая чаша положена поперёк над рядами меньших. Неожиданный верх особенно хорошо виден на фоне регулярного порядка внизу.

cups-page
Паж Кубков замечает чувство, которому ещё ищет слова. Он может откликнуться на чужое приглашение или впервые назвать свой интерес. Выход из неловкости начинается с простого, уместного жеста.
Молодая фигура держит кубок на виду и поворачивает к нему лицо. Между взглядом и рукой есть небольшая пауза, как перед первым глотком.

cups-knight
Рыцарь Кубков несёт открытое приглашение или признание. Он превращает чувство в шаг навстречу и готов услышать ответ. Красота жеста получает смысл, когда человек приходит и после первой встречи.
Всадник держит кубок перед собой. Чаша остаётся на виду, пока конь движется.

cups-queen
Королева Кубков замечает то, что человек не сразу может высказать. Её внимание помогает ему найти слова и вернуться к разговору позже. Сочувствие легче сохранить, если помнить о границах собственного участия.
Королева держит заметный закрытый кубок, сидя в пределах плотной рамы рисунка. Положение сосуда придаёт чувству и вес, и защищённость.

cups-king
Король Кубков помогает выдержать разговор, в котором чувства сильны. Он может признать своё переживание и остаться внимательным к собеседнику. Самообладание приносит пользу, когда за спокойным голосом слышно живое участие.
У сидящего короля кубок хорошо виден на фоне одежды. Устойчивость позы даёт взгляду задержаться на том, что фигура держит в руке.

swords-ace
Туз Мечей отделяет вопрос, который можно решить, от клубка сопутствующих тревог. Точная формулировка открывает возможность для действия. Точное слово бывает резким.
Рука поднимает один прямой меч к венцу, рядом видны ветви. У оружия гораздо меньше линий, чем у орнамента вокруг, поэтому взгляд сразу находит его ось.

swords-two
Двойка Мечей возникает, когда доводы по обе стороны кажутся весомыми. Пауза помогает собрать недостающий факт или выслушать второго человека. Она становится затяжной, если главная причина колебания остаётся невысказанной.
Две изогнутые линии обрамляют отдельный растительный знак. Середина пока свободна, хотя с обеих сторон к ней подходит оружие.

swords-three
Тройка Мечей показывает боль, которую проясняет сказанное вслух. Разговор может разрушить привычную версию событий и оставить человеку время на печаль. Понимание случившегося приходит раньше, чем проходит сама боль.
Прямой меч поднимается между двумя изогнутыми. Смешение прямой и дуг хорошо передаёт появление нового, резкого акцента в знакомом рисунке.

swords-four
Четвёрка Мечей предлагает время, когда из разговора можно выйти и восстановиться. Временный покой возвращает способность слышать точные слова и отличать их от шума. Решение обычно даётся легче, если у передышки есть конец.
Изогнутые мечи образуют рамку вокруг свободного центра с растительным узором. Сила рисунка сосредоточена по краям, оставляя середине покой.

swords-five
Пятёрка Мечей показывает цену спора, в котором важно победить. Выигрыш может оказаться мал рядом с тем, что перестанет держаться на доверии. Выход появляется, когда результат оценивают вместе с последствиями для людей.
Внутри пересекающихся дуг помещён прямой меч. Он остаётся отчётливо виден, хотя середина рисунка уже занята другими линиями.

swords-six
Шестёрка Мечей показывает постепенный выход из тяжёлого спора или усталой обстановки. Решение двигаться уже принято, хотя часть забот пока остаётся с человеком. Смена места или порядка даёт время увидеть, что перестало его удерживать.
Две группы прямых линий сходятся к переплетению в центре. Так устроен узор на VI–X Мечей из Woodcut Tarot.

swords-seven
Семёрка Мечей показывает действие в обход прямого столкновения. Иногда небольшая хитрость бережёт время и силы, иногда заставляет скрывать то, что важно другим. Различие видно по тому, кто окажется перед последствиями без предупреждения.
В центре рисунка заметна отдельная прямая линия среди диагональных групп. Она создаёт путь для взгляда через тесное переплетение.

swords-eight
Восьмёрка Мечей показывает, как ограничения постепенно становятся привычкой мысли. Даже там, где препятствие реально, часто остаётся небольшой выбор порядка или темпа. Свой ход бывает легче заметить, если выписать запреты отдельно от предположений.
Перекрещенные группы плотно занимают большую часть карты. Небольшие участки у краёв особенно хорошо видны рядом с загруженной серединой.

swords-nine
Девятка Мечей показывает беспокойство, которое успевает разрастись в тишине. Страшный исход в мыслях может казаться таким же реальным, как уже случившееся. Разговор или запись помогают увидеть, где заканчиваются факты.
Плотному узору мешает стать ровным одна вертикаль. Глаз возвращается к ней примерно так, как внимание возвращается к упорной мысли.

swords-ten
Десятка Мечей завершает дело, в котором прежние доводы больше не действуют. Стало ясно, что удерживать старый ход слишком дорого. Понимание конца освобождает время для первого небольшого восстановления.
Плотное переплетение почти не оставляет свободного места в центре. За его пределами ещё заметен орнамент, хотя привычный маршрут взгляда закрыт.

swords-page
Паж Мечей ловит противоречие и хочет проверить его на деле. Его вопрос иногда полезнее поспешного ответа более опытного человека. Любопытство помогает, если у собеседника остаётся время обдумать ответ.
Паж держит меч перед собой, а взгляд обращён в сторону. Так можно заметить разницу между готовностью ответить и тем, куда на самом деле направлено внимание.

swords-knight
Рыцарь Мечей стремится быстро развязать спор или пробить дорогу решению. Его прямота помогает там, где всё застряло в оговорках. Скорость может навредить, если причиной промедления был недостающий факт.
Меч всадника вынесен вперёд, а конь занимает почти нижнюю половину рисунка. Виден общий напор фигуры, даже если долго не вглядываться в детали.

swords-queen
Королева Мечей умеет назвать неприятную вещь ясно. Её прямота помогает установить границу и оставить предмет спора на виду. Самый точный ответ полезен, когда сохраняет человеческий тон.
Королева держит длинный меч рядом с собой, сидя прямо. Оружие находится под рукой, хотя на рисунке она ни на кого не замахивается.

swords-king
Король Мечей отвечает за правила, по которым принимают решение. Он умеет отделить его причину от давления или привычной симпатии. Справедливый порядок можно объяснить тем, кого он затрагивает.
Сидящий король держит меч, а его голова и одежда направляют взгляд в разные стороны. Опора трона удерживает вместе эти линии.

pentacles-ace
Туз Монет показывает возможность, которую можно взять в работу. Она приходит как вещь, сумма, место или выполнимое приглашение. Ценность предложения становится видна после того, как понятны его условия.
В центре лежит крупная монета, окружённая ветвями. Размер выделяет её, а узор показывает, сколько места отведено одному предмету.

pentacles-two
Двойка Монет показывает два дела, между которыми нужно делить время или деньги. Равновесие держится на небольших поправках по ходу дела. Для начала хватает списка дел, которые могут подождать до завтра.
Две монеты связаны широкой извилистой лентой. В рисунке видно, как два отдельных круга держатся в одной форме благодаря промежутку между ними.

pentacles-three
Тройка Монет показывает работу, которую легче выполнить вместе. Разные навыки становятся полезными, когда участники заранее видят, кому передадут результат. Договорённость укрепляет ясный пример того, что считать законченной частью.
Три монеты складываются в треугольник, а ветви соединяют расстояния между ними. Каждая монета заметна отдельно, хотя порядок читается только целиком.

pentacles-four
Четвёрка Монет говорит о желании удержать то, что даёт опору. Запас позволяет не соглашаться на первое предложение и переждать сложное время. Страх потерять иногда мешает воспользоваться тем же запасом по назначению.
Четыре монеты стоят вокруг небольшого щита в центре. Середина защищена со всех сторон, но по краям рисунка остаются ветви.

pentacles-five
Пятёрка Монет показывает нехватку, которую приходится учитывать каждый день. Когда не хватает денег, пространства или сил, даже обычный выбор требует расчёта. Небольшая помощь заметна уже по одной задаче, которую больше не нужно выполнять самому.
Монета в середине окружена четырьмя другими, между ними проходят тонкие ветви. Её положение позволяет увидеть и отдельный предмет, и то, чем он окружён.

pentacles-six
Шестёрка Монет показывает, как люди делят посильную помощь. Передача денег, времени или инструментов меняет отношения, если условия остаются туманными. Договорённость облегчает участие и тому, кто даёт, и тому, кто принимает.
Монеты стоят в повторяющихся рядах, хотя растительный рисунок между ними меняется. Порядок позволяет сравнивать части без труда.

pentacles-seven
Семёрка Монет показывает время оценки после вложенного труда. У дела уже есть результат, но ещё неясно, стоит ли вкладывать столько же дальше. Внимание к тому, что реально прибавилось, помогает выбрать следующий срок или объём.
Несколько кругов лежат вокруг центрального узора, и верхняя часть отвечает нижней. Небольшое отличие между рядами удерживает взгляд от простого пересчёта.

pentacles-eight
Восьмёрка Монет говорит о навыке, который растёт из повторения. После нескольких проб руки и глаз начинают сами замечать погрешность. Качество повышается, когда в ряду похожих попыток есть время проверить одну деталь.
Монеты повторяются по обе стороны разветвлённого стебля. В каждом ряду можно сравнить оттиски и увидеть, что при общем порядке они различаются.

pentacles-nine
Девятка Монет показывает свободу, которую дали собственные ресурсы и привычки. Человек может сам выбрать темп работы или время для отдыха. Хорошо видеть, какой частью этого уклада хочется делиться и какую стоит оставить себе.
Монеты образуют плотный порядок вокруг растительного узора. В середине и у края всё ещё видны отдельные круги, несмотря на массу деталей.

pentacles-ten
Десятка Монет показывает достаток, которым пользуются несколько поколений или участников. У него есть привычки, правила и цена обслуживания. Долгая опора держится на том, что её умеют передавать вместе с ответственностью.
По краям и в середине поля повторяются монеты и элементы орнамента. Смысл числа виден именно в том, как все круги распределены на одном листе.

pentacles-page
Паж Монет начинает осваивать то, результат чего можно проверить. Ему помогает небольшая задача, которую удастся повторить и сравнить с первой попыткой. Любопытство становится навыком, когда к делу возвращаются на следующий день.
Молодая фигура рассматривает монету, рядом виден ещё один круг у земли. Положение двух знаков позволяет сравнить то, что уже под рукой, и то, что ещё предстоит подобрать.

pentacles-knight
Рыцарь Монет доводит работу до места назначения. Он ценит повторяемый порядок, в котором ясно, что потребуется на каждом следующем участке. Надёжность становится упрямством, если маршрут давно изменился, а темп остался прежним.
Всадник держит монету впереди себя. Конь и его снаряжение занимают большую часть карты. Круглый знак выделяется среди тяжёлых прямых деталей.

pentacles-queen
Королева Монет поддерживает дела и людей через конкретную заботу. Она замечает, где не хватает удобного места, времени или нужного предмета. Помощь держится дольше, если на неё остаются силы и у самой Королевы.
Сидящая фигура поднимает монету, а другая рука удерживает длинный предмет. Взгляд останавливается на круге, хотя у всего рисунка есть устойчивая нижняя часть.

pentacles-king
Король Монет отвечает за ресурс, которым пользуются другие. От него зависит, будут ли запасы работать и какой риск могут выдержать люди рядом. Достаток даёт свободу, когда за удобствами виден их источник.
Король сидит широко и держит монету на виду. Рука, одежда и трон помогают заметить, сколько пространства отведено хранителю знака.
`,Lv={"cups-five":{general:"После потери трудно распределить внимание между тем, что ушло, и тем, что ещё есть. После отмены встречи человек может несколько дней думать о сорвавшемся разговоре. Друг, который остался рядом, помогает заметить, что общение с остальными продолжается."}},Qv=`
wands-ace
Туз Жезлов приносит вспышку интереса. Хочется немедленно взяться за новую затею. Первая проба покажет, хватит ли огня на продолжение.
Возможность рождается из внезапного прилива интереса. Её ценность станет яснее после первой пробы. Сейчас ценен момент, когда идея вызывает желание попробовать её собственными руками.
Появляется азарт созидания и желание действовать без долгих приготовлений. Азарт ощущается уже при мысли о том, с чего можно начать сегодня.
Живой импульс показывает, какие занятия сами дают силы, пока остальные лишь требуют их. Появляется разница между делом, которое хочется хотя бы раз сделать самому, и тем, которое интересно только обсуждать.
Есть энергия для запуска, эскиза, пробы инструмента или первой презентации. Один быстрый эскиз может передать замысел лучше готовой презентации.
Небольшой расход на пробу способен прояснить, нужна ли более серьёзная покупка. Образец материала за небольшую сумму подскажет, стоит ли покупать большой набор.
Внезапное притяжение даёт повод начать общение, пока его дальнейший смысл открыт. За внезапной симпатией может последовать встреча, хотя общих ожиданий пока нет.
Чувствуется прилив бодрости, который может быть ярким и недолгим. Новый интерес иногда даёт много энергии на один вечер, а утром привычный темп возвращается.
Первая небольшая проба позволяет использовать свежий интерес и даёт идее форму. Достаточно выбрать пробу, после которой будет что рассмотреть или показать.
Желание немедленно получить большой результат способно погасить ещё слабый импульс. Затея легко гаснет, если уже для первого шага требуются идеальные условия и большой результат.
Искра появляется в неудобный момент, теряется в ожидании или быстро гаснет без подходящей задачи. Импульс бывает сильным, но теряется, пока человек слишком долго ждёт момента, подходящего для старта.
С Магом появляется средство осуществить замысел, с Семёркой Пентаклей ему потребуется время. С Шутом у замысла больше свободы, а с Пажом Пентаклей проще выбрать материал для первой пробы.
Огонь, перенесённый на новую ветку. Искра сама по себе живёт недолго. Новая ветка даёт ей возможность разгореться.
Карта заметна, когда человек оставляет прочие дела и начинает рисовать первый набросок. Чёткого плана ещё нет, но уже хочется проверить одну деталь, которая не даёт покоя.
Короткая вспышка увлечения когда-то запустила дело, последствия которого видны теперь. Нынешнее дело могло вырасти из идеи, взятой когда-то на пробу без особых ожиданий.
Новая идея даёт энергию, а её форма пока зависит от первых действий. Энергия у начала уже есть. Понять его форму можно будет по тому, что получится сделать с этим порывом.
Может появиться свежая возможность проявить инициативу или начать творческий опыт. Приглашение или свежая мысль могут дать повод начать маленькое творческое дело.

wands-two
Двойка Жезлов показывает выбор направления. На знакомом месте уже есть опора. Теперь интересно понять, что получится за её пределами.
Достигнутая опора позволяет сравнить оставаться на знакомом месте или расширять территорию действия. Один путь продолжает то, что уже устроено, другой меняет масштаб и цену следующего шага.
Амбиция соседствует с осторожностью. Планировать пока уютнее, чем действовать за привычной чертой. Готовить план приятно, пока не приходится ставить конкретную дату выезда.
Отказ от одного горизонта делает другой достижимым. Выбор приобретает вес, когда человек понимает, чего лишится, пытаясь сохранить оба маршрута.
Намечаются разные рынки, форматы работы или траектории обучения. Важна цена каждого направления. Какой объём заказов хочется брать, становится понятнее после расчёта одного рабочего месяца.
Бюджет или жильё оцениваются с точки зрения будущей свободы, которую дадут или заберут. Далёкое жильё может дать больше места и при этом забрать часть свободного времени дорогой.
У каждого может быть своё представление о следующем этапе, даже при устойчивой связи сейчас. Двое могут хорошо жить сегодня и ещё ни разу не обсудить, где хотят оказаться через год.
Предвкушение перемены чередуется с напряжением от множества открытых вопросов. Предвкушение помогает собраться, а несколько висящих решений съедают внимание по одному.
Сравнение двух маршрутов по одному важному критерию делает выбор осязаемым. Если для обоих маршрутов понятна одна и та же цена, сравнение становится честнее.
Бесконечное проектирование оставляет все пути открытыми только на бумаге. Пока нет первого срока, почти любой путь можно годами считать подходящим.
Решение откладывается из страха потерять знакомую опору, либо масштаб вырастает скачком, без подготовки. План может сузиться из страха или вырасти сразу слишком сильно в ответ на одно удачное предложение.
С Влюблёнными выбор проверяется ценностями, с Тройкой Жезлов план выходит за пределы чертежа. С Миром выбор касается следующего цикла, для которого уже есть опыт прежнего пути.
Картограф перед двумя маршрутами. На карте маршрутов хорошо видно, где две линии расходятся и что остаётся по каждую сторону.
Карта заметна там, где свободное окно уже есть, а дата выхода ещё не назначена. Билеты ещё не куплены, но человек уже примеряет новый распорядок к каждому из вариантов.
Ранее выбранный масштаб или отложенная развилка определили рамки нынешних возможностей. Прежнее решение остаться или расширить дело могло привести к тем ресурсам, между которыми сейчас приходится выбирать.
Стабильная исходная точка даёт возможность сравнить несколько направлений до начала движения. Опора доступна. На происходящее сильнее всего влияет выбор будущего направления.
Один из доступных путей может получить конкретный план, при этом цена расширения станет яснее. Один маршрут может перейти в конкретные даты и обязанности, после чего его цена станет понятнее.

wands-three
Тройка Жезлов показывает дело, уже отправленное в путь. Теперь многое зависит от чужого отклика. По первым ответам видно, насколько далеко оно может зайти.
Первые шаги уже сделаны. Теперь результат зависит от отклика среды и способности работать на большей дистанции. После выхода из знакомого круга на замысел начинают влиять люди, которых на старте ещё не было.
Растёт уверенность, хотя важные события уже происходят вне непосредственного контроля. Есть гордость за сделанное и беспокойство от того, что ответа уже нельзя добиться одному.
Настоящее расширение начинается там, где другие люди подхватывают инициативу по-своему. Смысл инициативы может измениться после того, как ею воспользуется человек с другими задачами.
Проект выходит к новой аудитории, филиалу или партнёрам. Видны первые данные об интересе. Первые обращения из нового города или круга клиентов помогают понять реальный размер спроса.
Расходы и сроки затрагивают логистику, расстояние или несколько площадок сразу. Доставка в несколько мест быстро показывает, какие траты оставались невидимыми при работе рядом с домом.
Связь может развиваться через общий горизонт и договор о том, как быть рядом на расстоянии. Общий план на будущее важен и при разлуке, если у обоих есть способ оставаться на связи.
Оживление от перспективы соседствует с усталостью от ожидания ответов. В ожидании сообщений трудно мысленно закончить день, хотя свою часть работы человек уже сделал.
Отслеживание первых признаков отклика помогает скорректировать следующий этап, пока он ещё гибок. Один ранний отзыв помогает поправить замысел до того, как его начнут повторять многие.
План роста рискует обогнать способность выполнять уже данные обещания. Легко пообещать масштаб, который доступная команда пока не способна обслуживать.
Ответы задерживаются, а прежние представления о масштабе приходится уменьшить или уточнить. Когда на запуск долго никто не отвечает, приходится уточнить, к тем ли людям он обращён.
С Восьмёркой Жезлов ответы приходят быстрее, с Миром расширение выводит к новому кругу людей. С Пажом Мечей становится полезно выяснить, кто именно откликнулся и каким образом узнал о деле.
Тот, кто смотрит вслед отправленному кораблю. Он выпустил корабль из гавани и теперь может судить о плавании по редким вестям.
Значение проявляется, когда приходится дождаться обратной связи на уже совершённый шаг. Главное уже сделано, а до первого ответа ещё остаётся время, на которое нельзя повлиять напрямую.
Ранее сделанная ставка на рост вывела дело к людям или возможностям, которые теперь на него влияют. Прежняя ставка на рост могла привести в нынешнее дело партнёров или новых участников.
Дело уже запущено, но практический результат зависит от того, каким будет внешний отклик. Движение уже началось. Насколько широкий путь откроется, зависит от первых внешних ответов.
Возможно расширение масштаба по мере того, как отклик на первые шаги станет измеримым. Может появиться доступ к людям и задачам, которые раньше находились вне обычного круга.

wands-four
Четвёрка Жезлов даёт повод собраться и выдохнуть. Часть дела закончилась, и это можно отметить вместе. Появляется чувство, что здесь тебе рады.
Совместный этап достаточно устойчив, чтобы отметить промежуточный итог и пригласить других разделить его. Общий успех становится по-настоящему общим, когда у каждого есть возможность его признать.
После работы приходит облегчение. Хочется побыть в кругу тех, рядом с кем легко радоваться. Подъём приходит рядом с людьми, с которыми можно наконец перестать спешить к результату.
Ритуал отмечает перемену и превращает отдельное событие в часть общей истории. Маленький праздник делает границу этапа заметной и создаёт общее воспоминание.
Завершённый этап можно представить команде и отметить вклад каждого до начала следующего. После сдачи первой части работы команде бывает полезно ненадолго остановиться и отметить, что уже готово.
Дом, переезд или обустройство получают значение общего достижения. Новоселье означает, что жильё перестало быть набором задач и впервые приняло гостей.
Сближение выражается через общие ритуалы, гостей и укрепление ощущения «мы дома». Знакомые встречи, ужины или праздники придают связи ощущение дома.
Уют и общение в знакомом кругу помогают почувствовать, что можно расслабиться. В своём кругу легче расслабить плечи, когда нет нужды объяснять, почему нужна пауза.
Небольшой знак завершения отделяет сделанное от очереди новых задач. Пара обычных слов о сделанном может дать завершению такое же место, как у большого торжества.
Требование устроить идеальный праздник превращает отдых в работу и прячет разногласия. Список дел для идеального праздника способен в точности повторить нагрузку, от которой все собирались отдохнуть.
Уют остаётся частным или хрупким, а момент признания общего результата всё время откладывается. Иногда удачный результат есть, а отметить его мешают спор о вкладе или ощущение, что места в кругу хватает не всем.
С Тройкой Кубков усиливается радость встречи, с Десяткой Пентаклей праздник приобретает семейный масштаб. С Двойкой Кубков общий праздник может отмечать согласие или сближение двух людей.
Хозяева, украсившие вход. У украшенного входа становятся гостями даже те, кто только вчера помогал его строить.
Эта карта видна по простому ощущению, что достижения уже достаточно, чтобы отпраздновать его. Карту легко заметить по первому вечеру, когда в новом месте никому не хочется поскорее уйти.
Прежний общий успех или гостеприимное место создали чувство принадлежности и нынешнюю опору. Общий праздник или удачное завершение прошлого этапа могли создать нынешнее чувство дома.
Есть устойчивый промежуточный итог, который можно разделить и признать вместе. Достаточно многое уже получилось. Есть время заметить вклад и порадоваться ему вместе.
Промежуточный успех может собрать людей вместе. Поводом для встречи станет уже сделанное, даже если впереди ещё один этап.

wands-five
Пятёрка Жезлов показывает столкновение инициатив. У каждого есть силы и своё представление о задаче. По ходу спора становится видно, какие идеи выдерживают проверку.
Несколько людей или идей претендуют на одно пространство. Столкновение выявляет различия и может стать проверкой навыка. Некоторые разногласия появляются лишь потому, что два человека одновременно взялись за одно место или решение.
Энергии много, а согласованности мало. Желание доказать свою состоятельность усиливает реакцию. Хочется доказать, что собственный способ работает, хотя ещё никто не успел выслушать чужой.
Соперничество полезно, когда сравниваются способы действия и сами участники остаются в безопасности. Соперничество может давать опыт, если после него участники способны попробовать удачное решение друг друга.
Распределение внимания и ресурсов вызывает споры, особенно если цели команды ещё не согласованы. Спор двух команд об одной задаче помогает увидеть, нужен ли им один результат или совершенно разные.
Соперничающие нужды спорят за бюджет или место в доме. Не все претензии одинаково важны. При ремонте мелкие споры о шкафе иногда скрывают нужду каждого в своём участке пространства.
Раздражение может скрывать живой интерес друг к другу или усталость от постоянной конкуренции. Поддразнивание может быть игрой, пока ни для кого не становится постоянной проверкой положения в паре.
Избыток стимулов даёт азарт, но после него трудно переключиться в покой. После оживлённой перепалки трудно замедлиться, хотя в комнате уже спокойно.
Простое правило обсуждения позволяет сохранить пользу несогласия без лишней схватки. Единый способ испытывать предложения даёт каждому возможность показать результат без перекрикивания.
Энергия уходит на борьбу за внимание, и ни одна идея не доходит до проверки. Все тратят время на защиту собственной идеи, а ни одну так и не успевают испытать.
Открытый спор стихает, а противоречия могут перейти в закулисное раздражение, если их не разобрали. После окончания открытых споров люди могут начать мешать друг другу тише, например перестать делиться сведениями.
С Силой трение требует выдержки, с Пятёркой Мечей возрастает цена победы. С Тройкой Пентаклей спор о приёмах может превратиться в совместную работу по понятному чертежу.
Участники учебного поединка. Участники учебного поединка крепнут, пока каждый считает задачу общей тренировкой.
Карта часто проявляется в разговоре, где все начинают отвечать прежде, чем услышат вопрос. Признак карты слышен за столом, где уже перебивают вопрос, чтобы предложить свой ответ.
Прежние споры или соперничество сформировали роли, из которых стороны действуют теперь. Старое соперничество могло определить, кто в нынешнем деле привык вести, уступать или защищать своё.
Действия сталкиваются, потому что у участников разный темп, критерии или цели. Одновременно действуют разные намерения. Из-за столкновения становятся видны различия, которые нельзя было заметить в разговоре о планах.
Возможен период конкуренции, который покажет, какие идеи выдерживают сравнение на практике. Возможна конкуренция за одно место или решение, благодаря которой станет видно, какой подход работает лучше.

wands-six
Шестёрка Жезлов показывает успех, который замечают другие. Отклик приносит уверенность и меняет отношение к человеку. За признанием могут последовать новые ожидания.
Результат выходит на публику. Чужой отклик подтверждает, что успех стал виден и важен за пределами личного опыта. Результат становится виден за пределами команды или комнаты, где его получили.
Гордость даёт энергию, а внимание окружающих создаёт желание снова соответствовать ожиданиям. Приятно услышать похвалу, и сразу появляется желание оправдать впечатление в следующем деле.
Признание особенно устойчиво, когда оно связано с реальным вкладом и может быть разделено. Когда можно назвать точный вклад, гордость перестаёт зависеть от того, кто громче аплодирует.
Хорошая работа становится заметной руководству, клиентам или аудитории и меняет положение автора. Публичный отзыв или удачная защита проекта могут принести работу, которой раньше человеку не доверяли.
Успех может дать больше переговорной силы, хотя внимание само по себе ещё не создаёт финансовый запас. Право обсуждать оплату растёт после результата, но само признание ещё не пополняет запас.
Важен искренний отклик на достижения другого. Постоянное сравнение превращает поддержку в соревнование. Приятно, когда близкий умеет порадоваться чужой победе без попытки сравнить заслуги.
После облегчения и подъёма может проявиться усталость, которую скрывало стремление дойти до результата. После финиша бывает день, когда облегчение сменяется всей усталостью, которую приходилось не замечать.
Ясное признание конкретного вклада укрепляет доверие к успеху и людям, которые его сделали возможным. Точная благодарность человеку за конкретное дело помогает разделить заслуги справедливо.
Зависимость от аплодисментов сдвигает внимание с качества работы на её видимость. Внимание публики начинает управлять решениями, даже если более полезные действия остаются за кулисами.
Заслуга остаётся незамеченной, признание задерживается или расходится с реальным вкладом. Иногда заметна работа, а имя сделавшего её теряется, или похвала достаётся тому, кто лучше выступил.
С Солнцем успех виден открыто, с Девяткой Жезлов внимание приходит после изматывающего усилия. С Миром признание может прийти от людей, которые увидели лишь уже готовый итог.
Победитель, встреченный на площади. Ему верят по возвращении, потому что за видимым почётом есть завершённый путь.
Карта становится ощутимой, когда о результате начинают говорить люди, не участвовавшие в работе. Карта заметна, когда разговор о достижении неожиданно заводит человек, которого не было рядом при работе.
Полученное прежде признание повысило ожидания и открыло доступ к нынешней роли. Признание за прежнее достижение могло дать доступ к сегодняшней роли и сделать требования к ней строже.
Достижение становится публичным, а внимание окружающих способно усилить его эффект. Готовый результат видят окружающие, и это уже влияет на отношение к делу и его автору.
Прогресс может стать заметен другим и принести отклик, новый статус или возможность показать работу. Достижение может получить огласку, благодарность или новое предложение показать себя.

wands-seven
Семёрка Жезлов говорит о защите завоёванного места. Вопросы и давление проверяют, на чём оно держится. На защиту важного может уйти много сил.
Место уже завоёвано, но его устойчивость проверяют вопросы, конкуренты или новые требования. Предложенное изменение может касаться самого смысла договорённости, хотя с виду речь об одной детали.
Человек собран и готов защищать то, что для него важно. Когда почти каждый разговор кажется новой проверкой, даже простые вопросы начинают раздражать.
Граница становится ясной, когда можно объяснить, что именно она защищает. Понятная граница держится лучше, если человек сам знает, что изменится в случае уступки.
Работа требует аргументировать решение, отстаивать стандарт или ограничить рост требований. Например, работнику приходится объяснять, почему привычное нарушение стандарта теперь создаст реальные проблемы.
Возникает необходимость защитить долю ресурсов, личное пространство или ранее согласованные условия. Спор о месте или расходах может показать, насколько хорошо был определён личный участок в общем доме.
Отстаивание границ помогает сохранить отдельность. Защитная реакция может восприниматься как закрытость. Один человек защищает время на себя, а другой слышит в этом охлаждение, пока смысл просьбы остаётся неясен.
После долгого ожидания возражений трудно расслабиться. Разговор уже час как закончился, а человек всё ещё ловит себя на том, что держит плечи высоко и мысленно перебирает ответы.
Чёткое называние одной принципиальной границы экономит усилия на второстепенных спорах. Названный вслух принцип помогает не вступать в новый спор о каждой мелочи.
Оборона каждой мелочи превращает все контакты в проверку лояльности. Когда любая просьба похожа на давление, даже добрые предложения вызывают раздражение.
Устав от давления, человек может прекратить любой спор и уступить то, что хотел сохранить. Иногда усталость проявляется иначе. Человек отвергает даже полезную поправку, потому что услышал в ней знакомый нажим.
С Императором у защиты появляется правило, с Девяткой Жезлов на первый план выходит накопленная усталость. С Пятёркой Жезлов обостряется вопрос, какие разногласия заслуживают защиты и какие нужны для пробы.
Страж уже занял высоту. С неё хорошо видно, кто приближается и с какой стороны. Самое трудное для него теперь понять, кто действительно пришёл помешать.
Карту выдаёт момент, когда половина усилий уходит на объяснение давно принятого решения. Когда давнее решение приходится снова и снова объяснять новым людям, становится видна цена защиты.
Спор за место или принцип создал границы, которые защищают нынешнюю позицию. Прежний спор определил границы, внутри которых теперь можно сохранять своё место или решение.
Сейчас требуется выдержать давление и различить существенное и уступаемое. Давление уже ощущается. Важно, какие условия можно изменить без ущерба тому, ради чего всё защищалось.
Возможна проверка позиции, после которой станет яснее, на что она действительно опирается. Может наступить проверка устойчивости, после которой останутся яснее и цена позиции, и основания её сохранять.

wands-eight
Восьмёрка Жезлов ускоряет события. Ответы и решения могут прийти один за другим. Полезно понимать их порядок, пока всё быстро меняется.
Задержка ослабевает, и несколько разработок или сообщений двигаются почти одновременно. Важно, куда направлен этот поток. Затор снимается сразу у нескольких людей, если всех задерживал один и тот же неотвеченный вопрос.
Легко войти в быстрый ритм, отвечать и переключаться. Тишина начинает казаться паузой между событиями. Темп бодрит, хотя любой новый звонок сразу меняет ход мыслей.
Когда направление уже выбрано, своевременная передача импульса важнее усилий одного человека. Прежняя работа может передаваться дальше без новых усилий автора, если адресаты понимают общий курс.
Согласования, поездки и поставки ускоряются. Деталь, упущенная при передаче, распространяется так же быстро, как решение. Быстрый ответ полезен, когда из него ясно, что уже решено и кто следующий берётся за работу.
Смена условий может быстро вызвать несколько связанных расходов или бытовых перестановок. Несколько бытовых перемен могут последовать подряд за датой въезда или ответом о доставке.
Переписка, приглашение или встреча могут быстро сократить дистанцию. Сообщение, которого долго ждали, нередко почти сразу заканчивается договорённостью о встрече.
Бодрость поддерживает быстрый темп, но переключения осложняют спокойный переход к отдыху. После цепочки коротких задач легче продолжать отвечать, чем перейти к тишине и отдыху.
Один ясный ответ в нужный момент убирает задержку сразу для нескольких людей. Один полный ответ в общем разговоре способен снять несколько взаимных задержек.
Скорость побуждает принимать за решение то, что ещё было только сообщением или предположением. Когда сообщения идут быстро, обсуждение легко принимают за согласованный план.
Поток застревает на связи, сообщения расходятся в разные стороны или теряют актуальность. Новость может прийти после нужного момента, а два быстрых ответа будут описывать разные договорённости.
С Колесницей ускоряется движение к цели, с Двойкой Мечей скорость упирается в непринятое решение. С Магом скорость усиливает действие человека, который готов использовать открывшееся окно.
Стрелы на одной траектории. Все стрелы летят уже после выпуска. Теперь важнее то, куда они были направлены.
Часто проявляется как несколько ожидавшихся ответов, пришедших почти одновременно. В одно утро могут прийти письма, которых не получалось дождаться всю неделю.
Ранее полученная весть или серия быстрых действий резко сократили время для нынешнего выбора. Недавняя весть или короткая серия решений могла резко изменить время, оставшееся на нынешний выбор.
События приходят плотным потоком, и промежуток между решением и действием уменьшается. Между сообщением и движением почти нет паузы. Несколько линий развиваются разом.
Ожидавшееся продвижение может ускориться после ответа, договорённости или снятия задержки. Ответ или снятая задержка могут запустить цепочку событий быстрее, чем участники ожидали.

wands-nine
Девятка Жезлов показывает усталого, но стойкого человека. Предыдущий опыт научил его держать оборону. Теперь многое зависит от того, где она ещё нужна.
Есть опыт выдержанного давления и понимание, что дело близко к рубежу. Силы требуют бережного расходования. До конца дела может оставаться немного, хотя запас сил уже заметно меньше, чем в начале.
Терпение соседствует с подозрительностью, поскольку трудный опыт заставляет ждать нового удара. Подозрение вспыхивает раньше, чем человек успевает понять, действительно ли положение похоже на прежнее.
Устойчивость включает способность обновлять защиту, даже если старая когда-то спасла. Защита пригодилась в прошлом, и теперь её полезность зависит от новых условий.
Может требоваться закрыть последний риск в долгом проекте, не перерабатывая всё с нуля. В последнюю неделю проекта особенно дорого может стоить попытка заново перепроверить уже работающие части.
Резерв для ремонта или непредвиденных расходов ценен, пока не превращается в постоянную готовность к беде. Резерв даёт уверенность после дорогой поломки. При этом бесконечное ожидание следующей мешает пользоваться домом.
Накопленный опыт конфликтов объясняет оборону, которую нынешний партнёр может воспринимать как недоверие. Резкая реакция на маленькую перемену может продолжать старый спор, в котором нынешний близкий не участвовал.
Усталость заметна, хотя привычная мобилизация пока позволяет справляться. Человек справляется по привычке, но внезапно замечает, что одна тихая ночь стала очень желанной.
Посильный предел нагрузки позволяет удержать то, что действительно нужно сохранить до конца. Один предел нагрузки даёт возможность завершить главное и оставить силы на следующий день.
Готовность отражать старую угрозу поглощает силы, которые понадобились бы на нынешнюю задачу. Старые угрозы продолжают отнимать внимание всякий раз, когда что-то напоминает о них по форме.
Защитные силы исчерпываются, либо настороженность остаётся даже при исчезновении причины. Когда тревога держится дольше самой угрозы, человек может отказаться даже от действительно нужной помощи.
С Четвёркой Мечей необходима передышка, с Семёркой Жезлов особенно важно выбрать защищаемую границу. С Силой удержать важное помогает спокойное терпение. С Четвёркой Мечей на первом месте возможность остановиться.
Уставший часовой. Часовой видит дорогу ясно и всё же вздрагивает, потому что уже слишком долго не спал.
Карта заметна по тому, что знакомый сигнал вызывает более сильную реакцию, чем сам новый риск. Иногда тело узнаёт знакомую угрозу раньше, чем человек проверяет, похожи ли обстоятельства.
Прежние испытания оставили одновременно опыт защиты и привычку ожидать нового давления. Прежнее давление могло дать полезный навык самозащиты и оставить привычку ждать повторения.
До конца этапа ещё требуется выдержка, а запас внимания ограничен предыдущей нагрузкой. Дело близко к важной границе, и выдерживать нагрузку приходится с учётом уже накопленной усталости.
Может понадобиться выдержать последний рубеж, после которого напряжение начнёт ослабевать. Может потребоваться последнее усилие. После него у человека будет больше возможностей понять, как долго ещё держать защиту.

wands-ten
Десятка Жезлов показывает накопившуюся тяжесть. Каждое обещание по отдельности казалось посильным. Теперь их общий вес мешает видеть дорогу.
Каждая обязанность могла казаться посильной отдельно. Вместе они закрывают обзор и замедляют движение. Снаружи дело ещё идёт, хотя почти всё управление уже держится на одном перегруженном человеке.
Надёжность переживается как необходимость везти всё самому, даже при заметной усталости. Человек боится отказаться от любой обязанности, потому что привык считать надёжность своим главным достоинством.
Ответственность теряет живой смысл, когда любое освобождение от неё воспринимается как вина. Когда отдых вызывает вину, сама ноша начинает определять, кем человек себя считает.
Работа держится на перегруженном человеке или процессе. Узкое место становится очевидным при взгляде на весь объём. Передача даже небольшой повторяемой работы может открыть время на то, что никто кроме перегруженного пока не умеет делать.
Несколько регулярных платежей или домашних обязанностей сужают свободу манёвра сильнее одной крупной траты. Мелкие платежи или просьбы могут занять весь остаток бюджета, хотя любой один расход кажется незначительным.
Повседневные обязанности заглушают близость, особенно когда распределение нагрузки считается само собой разумеющимся. Когда совместное время целиком уходит на текущие обязанности, нежной части связи достаётся то, что ещё осталось после дел.
Долгая занятость ощущается телесной тяжестью и нехваткой пространства для простого отдыха. Усталость может чувствоваться в теле до начала дня, едва вспоминается привычный список.
Передача одной повторяющейся обязанности возвращает внимание к тому, что требует личного участия. Первым шагом часто может стать понятная передача одной обязанности с её сроком и условиями.
Привычка подхватывать лишнее оставляет всё больше дел без другого ответственного. Чем чаще человек спасает работу в последний момент, тем меньше причин у остальных заранее искать другое решение.
Перегрузка начинает спадать после передачи дел, либо ношу приходится резко отпустить из-за исчерпанных сил. Ношу иногда удаётся сложить постепенно. Если сил уже нет, часть дел может остановиться сразу.
С Императором важна ясная ответственность, с Шестёркой Пентаклей возможна реальная передача части нагрузки. С Двойкой Пентаклей гибкое расписание ещё удерживает перегрузку, но не сокращает её.
Носильщик, которому груз закрывает дорогу. Носильщик держит связку обеими руками. От тяжести он опускает голову и перестаёт видеть путь целиком.
Значение видно по тому, какие мелкие обязательства никто больше даже не замечает. Когда человек впервые записывает все свои мелкие обязанности рядом, становится виден их настоящий размер.
Накопленные раньше обещания или неравномерная нагрузка определяют нынешние ограничения. Старые обещания и накопленная работа могли привести к тому, что сейчас почти любое новое дело вызывает перегрузку.
Дело близится к завершению или пределу, а обязанности мешают видеть общую задачу. Вес обязанностей уже ограничивает внимание и свободу. Это особенно заметно после ещё одной небольшой просьбы.
При сохранении прежнего распределения нагрузка может стать предельной, сделав передачу дел необходимой. Если прежний порядок сохранится, передача части обязанностей может стать необходимым условием продолжения.

wands-page
Паж Жезлов загорается от новой идеи. Ему хочется узнать, на что он способен. Смелость появляется после первых проб.
Новость, вдохновение или чужой пример вызывают желание испытать себя. Опыт только начинается. Новость может открыть простую возможность попробовать то, к чему раньше не было доступа.
Человек открыт впечатлениям и легко загорается, хотя интерес ещё ищет форму. Интерес идёт впереди уверенности. К первому черновику человек приступает охотнее, чем к долгой подготовке.
Ученик становится смелее, когда право пробовать появляется раньше обязанности преуспеть. Право ошибиться на первой попытке сохраняет любопытство, из которого позже вырастет умение.
Подходит для мастерской, первой демонстрации или знакомства с новым способом работы. Одна открытая мастерская может дать новичку понятное представление о новом занятии.
Расход на пробное занятие или простой инструмент даёт более точное представление о потребности. Разовый урок или простой материал помогают заметить реальную потребность до покупки всего набора.
Лёгкий интерес раскрывается через игру, переписку и приглашение сделать что-то новое вместе. Предложение сходить в незнакомое место способно показать, насколько обоим нравится пробовать вместе.
Бодрость рождается из новизны, зато монотонное ожидание быстро утомляет. Изобретательность бодрит, хотя ожидание разрешения или ответа может быстро утомить.
Небольшой черновой показ превращает любопытство в опыт с живой обратной связью. Маленький показ даёт первый живой отклик, даже если результат ещё далёк от задуманного.
Желание собрать впечатления без обязательств даёт много начал и мало проверенных навыков. Интерес перескакивает, и ни одну из начатых вещей не получается испытать второй раз.
Энтузиазм глохнет от страха оценки или разбегается между слишком многими затеями. Страх оценки иногда удерживает идею внутри, а иногда прикрывается несколькими новыми занятиями сразу.
С Тузом Жезлов подчёркнуто рождение идеи, с Пажом Пентаклей появляется шанс превратить её в практику. С Рыцарем Жезлов ученическая проба может очень быстро стать большим порывом.
Ученик, впервые взявший искру в руки. Первую искру ученик старается удержать, пока ещё не знает, как долго горят разные ветки.
Карта слышна в вопросе о том, что получится, если нарушить привычный порядок действий. Карту можно заметить по новому увлечению, о котором приятно рассказывать уже после первой попытки.
Прежняя проба или неожиданная весть разбудила интерес, из которого вырос нынешний сюжет. Когда-то случайная проба или весть могла пробудить интерес, который до сих пор ведёт к новым занятиям.
Появился новый повод испытать способности, хотя устойчивого занятия пока не сложилось. Свежий опыт вызывает много энтузиазма. Ему ещё предстоит обрести подходящую форму.
Возможны сообщение, приглашение или черновой опыт, из которого появится более определённый замысел. Может прийти приглашение или случай проверить новый навык в простой задаче.

wands-knight
Рыцарь Жезлов приносит быстрый порыв. Дело сдвигается, едва за него кто-то всерьёз берётся. Первого огня может не хватить на всю дорогу.
Ситуация срывается с места под действием решительного импульса. Направление может меняться вместе с увлечением. Решительность выводит из долгого ожидания, а увлечение способно так же быстро поменять направление.
Есть жажда свободы, интенсивности и быстрых решений. Медленный темп вызывает нетерпение. Хочется движения и новых впечатлений. Медленная работа кажется труднее самого риска.
Огонь помогает покинуть привычное, а новую устойчивость приходится создавать по дороге. Хорошо уметь тронуться с места, а устойчивый темп всадник подбирает уже в дороге.
Хорош для старта, выступления и задачи на инициативу. Сопровождение после запуска требует другого ритма. Рывок полезен на открытии проекта или выступлении, если после него понятно, кто обеспечит спокойное продолжение.
Экспресс-переезд, поездка или спонтанная покупка могут дать свободу ценой дополнительных хлопот. Решение уехать за один день может дать свободу и оставить неделю бытовых хлопот, которых не было в плане.
Влечение развивается быстро и ярко, а устойчивость намерений проясняется позже. Бурное начало даёт много переживаний, хотя способность держать обещания ещё только проверяется.
Всплеск энергии способен скрывать необходимость передышки и сделать спад неожиданным. Во время подъёма легко согласиться на долгий день и удивиться, как неожиданно потом наступил спад.
Быстрый выход на одну конкретную веху помогает использовать порыв и увидеть его границы. Одна достижимая веха позволяет использовать силы, пока интерес яркий.
Нетерпение толкает менять цель прежде, чем успевает проявиться итог усилий. Новое увлечение отвлекает от результата предыдущего ещё до того, как его можно оценить.
Рывок срывается из-за поспешности или сменяется бездействием, как только исчезает азарт. Человек может броситься вперёд без средств продолжать и остановиться на первой обычной трудности.
С Колесницей импульс получает курс, с Умеренностью движение выдерживает дистанцию. С Рыцарем Пентаклей хорошо видна разница между смелостью начать и терпением остаться.
Всадник с горячим конём. Всадник трогается сразу, и волнение жеребца добавляет ему скорости вместе с риском выбиться из колеи.
Карта часто заметна по тому, как обещания и планы растут быстрее времени, выделенного на их выполнение. Его порыв слышен в обещании, для которого время и дорогу подсчитали только позже.
Предыдущий рывок или рискованная инициатива быстро перенесли дело в нынешние условия. Прежний быстрый шаг мог изменить место, работу или круг связей, прежде чем удалось оценить все последствия.
Много энергии уходит на скорость и перемены, а дальнейший курс ещё способен поменяться. События движутся быстро. Скорость пока держится на порыве, который может изменить направление.
Может возникнуть период быстрого движения, поездки или увлечения с высокой ценой поспешности. Возможны активный запуск, поездка или сильное увлечение, у которого затем обнаружатся вопросы о продолжении.

wands-queen
Королева Жезлов умеет быть заметной и оставаться собой. Спокойная уверенность притягивает людей. Рядом с ней другие тоже чаще решаются проявиться.
Личное присутствие оживляет дело и привлекает людей. Внимание держится на подлинном интересе. Дело собирает людей, когда кто-то говорит о нём с искренним интересом и даёт им своё место.
Есть способность быть заметным и сохранять независимость, даже встречая разные оценки. Присутствие приносит удовольствие, даже если ответ от окружающих бывает неоднозначным.
Внутренний огонь становится притягательным, когда помогает проявляться и другим. Чужой успех здесь может радовать, поскольку собственного огня хватает, чтобы не бояться делиться им.
Поддерживает публичную роль, творческую команду или проект, где важен живой контакт с аудиторией. Руководитель может помочь тихому участнику показать свою работу, если сам уже чувствует себя уверенно перед публикой.
Собственный вкус помогает устроить гостеприимное или рабочее пространство, где хочется оставаться. Комната оживает за счёт того, что в ней видны вкусы хозяина и есть место для гостей.
Тепло и самостоятельность могут усиливать притяжение, если обеим сторонам хватает внимания. Самостоятельность усиливает притяжение, когда оба умеют интересоваться тем, чем живёт другой.
Уверенность связана с удовольствием от себя и среды. Постоянная публичность может её истощать. После долгой роли самого активного человека в комнате иногда нужен вечер, когда никого не приходится вдохновлять.
Открыто показать одну вещь, которой по-настоящему гордишься, легче в кругу, где есть живой отклик. Поделиться тем, чем действительно гордишься, проще среди людей, которым можно доверить честную реакцию.
Потребность оставаться источником энергии для всех заставляет прятать неуверенность и усталость. Человек может чувствовать себя обязанным всегда быть ярким и перестать замечать, что уже устал.
Открытость защищается резкостью или исчезает при сравнении с другими. Сравнение с другими делает присутствие нарочитым или подталкивает уйти в тень.
С Солнцем усиливается открытое самовыражение, с Королевой Кубков заметнее эмоциональная чуткость. С Императрицей тёплая уверенность помогает окружающим расти спокойнее и в собственном темпе.
Хозяйка у живого очага. У очага достаточно тепла, чтобы возле хозяйки устроились и те, кто пришёл впервые.
Карта узнаётся по тому, как уверенность одного человека даёт другим разрешение проявляться. Карта проявляется, когда после одной искренней реплики другие перестают стесняться собственных идей.
Прежняя смелость проявиться привлекла людей или закрепила доверие к нынешней роли. Прежнее открытое выступление или смелая затея могли привлечь тех, кто теперь доверяет человеку заметную роль.
Ситуацию заметно меняют уверенное присутствие, энтузиазм и способность объединить людей. Уверенное присутствие уже влияет на людей. Рядом с ним легче проявлять собственную инициативу.
Человеку могут доверить заметную роль, например представить работу команды. В ней будет возможность сохранить свой стиль и дать слово тем, кто обычно остаётся в стороне.

wands-king
Король Жезлов задаёт направление и собирает людей. Большой замысел требует решительности. Он становится общим делом, когда другим доверяют его часть.
Ситуация требует человека, который видит больше ближайшей задачи и способен зажечь интерес к общему курсу. Появляется человек, который может объяснить, ради чего стоит дойти дальше ближайшего рубежа.
Много уверенности и готовности принимать решения. Чужая медлительность может раздражать. Скорость собственных решений кажется естественной, хотя другим понадобится время согласиться или возразить.
Авторитет становится творческим, когда направление переживает отсутствие самого руководителя. Хорошее руководство проверяется там, где общего курса хватает для работы и без постоянного присутствия лидера.
Важны ясное видение, делегирование и ответственность за риск, который принимает команда. Выбрать цель бывает проще, чем выяснить, какие полномочия реально получают те, кто будет за неё отвечать.
Управление ресурсами связано с долгосрочной ставкой. Прежде чем решение станет общим, людям нужно понять, чем каждый из них за него отвечает и от чего рискует отказаться.
Притягательны решительность и щедрый темперамент. Близость слабеет, если общую жизнь ведут как чужой проект. Характер и щедрость притягивают, пока у близкого остаётся возможность выбирать направление своей жизни.
Энергия собирается вокруг большого замысла, а отдых легко кажется необязательным. Интерес к большому делу держит в тонусе, но свой день легко оценивать лишь по тому, сколько удалось продвинуть.
Названный общий результат и пространство для чужой инициативы помогают курсу стать по-настоящему общим. Одна ясно названная цель и распределённые части работы помогают замыслу жить вне кабинета руководителя.
Уверенность превращается в нетерпимость к сомнению, и окружающие перестают сообщать о рисках. Если на сомнение отвечают раздражением, о рисках узнают лишь после их наступления.
Большое видение остаётся декларацией или используется как оправдание непредсказуемого давления. Руководство становится непредсказуемым, когда общая цель всякий раз уступает свежему распоряжению.
С Тройкой Жезлов видение выходит к новой аудитории, с Императором ему требуется работающая структура. С Королём Пентаклей у большого замысла появляется человек, который поможет посчитать необходимые ресурсы.
Руководитель, умеющий передать огонь. Его огонь остаётся у других, и уже они решают, как поддерживать его на своём участке.
Карта заметна по тому, могут ли другие продолжать работу, когда лидера нет рядом. Эту карту можно узнать по решению, которое команда принимает самостоятельно на основе знакомой всем цели.
Прежняя инициатива и заданное кем-то направление собрали людей вокруг нынешней задачи. Организатор или ранее выбранный курс могли определить, почему эти люди сейчас работают вместе.
Сейчас важно, кто отвечает за общий курс и сколько свободы у исполнителей. Положение зависит от общей цели и от того, сколько инициативы достаётся людям рядом с руководителем.
Может укрепиться роль лидера или появиться проект, который потребует одновременно видения и делегирования. Может появиться проект, в котором потребуется взять ответственность за направление и разделить работу с другими.

cups-ace
Туз Кубков приносит первый отклик. Встреча, добрые слова или простой жест могут неожиданно тронуть. Пока достаточно самого чувства.
Ситуация начинает наполняться смыслом через чувство, приятную встречу или неожиданную отзывчивость. Так начинается интерес, который можно узнать по желанию снова оказаться рядом с человеком или вернуться к занятию.
Переживания легче текут и выражаются. Восприимчивость бывает нежной и беззащитной. Уязвимость ощущается сильнее обычного, и даже простое доброе слово может застать врасплох.
Чувство становится ресурсом, когда для него есть место, даже если оно пока ничего не обещает. Чувству легче созреть, если ему не приходится сразу доказывать, что оно приведёт к чему-то большому.
Возвращается интерес к работе, где важны воображение, отклик и человеческое участие. Бывает, один отзыв оживляет желание делать работу, от которой человек уже почти отстранился.
В быту хочется обустроить место для отдыха или близости. Эмоциональная ценность может перевесить удобство. Знакомое жильё хочется устроить иначе, чтобы в нём было где отдохнуть рядом с близким.
Назревает симпатия, примирение или более свободное выражение нежности. После размолвки тёплый ответ может стать первым знаком, что разговаривать друг с другом снова хочется.
Ощущение свежести может прийти вместе с эмоциональной разрядкой или возвращением удовольствия. Освобождение чувств иногда заметно по тому, как после разговора возвращается удовольствие от простых занятий.
Простое выражение искреннего чувства открывает пространство для ответного отклика. Один искренний жест даёт возможность другому откликнуться без обязательства продолжать.
Сила первого впечатления легко принимается за готовую близость. Сильную симпатию можно принять за доверие, которое на деле ещё только предстоит узнать.
Чувство остаётся невысказанным, переполняет человека или долго не находит безопасной формы. Иногда чувство настолько внезапно, что человек не знает, как его выразить, и оставляет весь разговор несостоявшимся.
С Двойкой Кубков открытость становится взаимной, с Луной её смысл ещё неясен. С Пажом Кубков первый отклик может превратиться в письмо или небольшой подарок.
Источник, наполняющий чашу. У источника сначала наполняется одна чаша. Дальнейшее движение воды ещё не видно.
Иногда самый обыкновенный знак внимания трогает неожиданно сильно. Если прежде легко было промолчать, теперь вдруг хочется ответить полным письмом или позвонить.
Предыдущий эмоциональный отклик открыл связь или интерес, который оказался значимым для настоящего. Такой первый отклик мог стать началом интереса, который до сих пор связывает человека с нынешним делом или близким.
Чувства оживают и уже влияют на происходящее, хотя направление связи ещё не сложилось. Эмоциональная сторона происходящего находится на первом плане. Даже маленький жест теперь имеет заметный вес.
Может углубиться симпатия или вернуться эмоциональная вовлечённость в знакомое дело. Может появиться чувство, которое сначала даст о себе знать через простую радость от встречи или возвращения к делу.

cups-two
Двойка Кубков говорит о взаимном интересе. Оба человека готовы сделать встречный шаг. По этому отклику становится видно, на чём может держаться связь.
Две стороны замечают интерес друг друга. Сближение подкрепляется готовностью к ответному жесту. Близость здесь слышна по тому, что оба задают вопросы и хотят продолжить встречу.
Хочется быть услышанным и одновременно услышать другого. Общение приносит ощущение равновесия. Приятно рассказать о себе и обнаружить, что точно так же интересно выслушать чужой ответ.
Близость начинается там, где участие можно принять свободно, без скрытого долга. Подлинное согласие видно, когда и отказ, и ответный жест остаются для другого возможны.
Хороша для работы в паре, примирения коллег и договорённости с конкретным партнёром. Хорошо начинать парное дело с небольшой задачи, которую обе стороны взяли по собственному желанию.
Взаимно понятный обмен облегчает общий быт и совместные расходы. Если один берёт на себя покупку, а второй ремонт, понимание условий помогает обоим чувствовать себя на равных.
Проявляются взаимное притяжение, признание чувств или готовность восстанавливать контакт. После неловкой паузы каждый может подать знак, что готов снова поговорить, и дождаться ответного знака.
Спокойствие усиливается после тёплого разговора, в котором было место обеим сторонам. Тёплый разговор способен вернуть лёгкость, особенно если обе стороны успели высказаться.
Небольшой открытый жест с возможностью ответить помогает проверить взаимность. Ответный жест можно сделать маленьким. Добровольный отклик на него уже многое прояснит.
Желание увидеть согласие делает незаметной разницу во вкладах и ожиданиях. Влюблённый иногда додумывает взаимность по собственной инициативе, пока второй человек лишь вежливо отвечает.
Контакт теряет симметрию или две стороны готовы к сближению в разной степени. Каждый может по-своему понимать близость, хотя оба произнесли почти одинаковые слова.
С Влюблёнными взаимность становится основанием для выбора союза. С Шестёркой Пентаклей заметнее условия, на которых стороны помогают друг другу. Луна оставляет часть чувств пока неясной.
Двое, поднимающие чаши навстречу. Чаши поднимают оба, и ни одному не приходится делать этот жест за другого.
Взаимность здесь узнаётся по инициативе обеих сторон. Интерес узнаётся по тому, кто сам вспоминает о следующей встрече.
Прежняя встреча или взаимный договор заложили основу нынешней связи. Знакомство или договор могли дать нынешней связи редкое ощущение, что участие важно для обоих.
Две стороны готовы откликаться друг на друга. Качество контакта зависит от понимания общих ожиданий. Сейчас обе стороны способны откликнуться на предложение, если оно совпадает с их представлением о близости.
Может возникнуть равноправное партнёрство или восстановиться связь после прямого взаимного разговора. Может появиться союз людей, готовых вкладываться вместе, или восстановиться разговор после прежней паузы.

cups-three
Тройка Кубков собирает друзей. Встреча позволяет разделить радость и почувствовать поддержку. Иногда хватает одного вечера в своём кругу.
Поддержку даёт участие нескольких людей. Успех, облегчение или переживание становятся общими. Поддержку легче почувствовать в разговоре, где участники не обязаны сразу решать общую проблему.
Хочется делиться теплом, быть среди своих и отвечать на их радость. Хочется рассказать о маленькой победе тем, кто понимает, сколько усилий она стоила.
Принадлежность строится из маленьких повторяющихся знаков участия. В дружбе значение имеет повторяемость простых жестов, например привычка спрашивать, как прошёл день.
Успех команды становится поводом сверить вклад и укрепить негласные связи между её участниками. Отдельная встреча после сдачи проекта помогает команде вспомнить, что у общей работы есть человеческая сторона.
Совместные траты на встречу или общее пространство приобретают ценность благодаря общению. Комната для встреч или расходы на ужин важны тем, что дают кругу настоящее место собраться.
Дружба и круг общения поддерживают близость. Привязанность к группе может заслонять личный разговор. Друзья способны поддержать обоих, пока общий круг не берёт на себя их разговор о личном.
Общение возвращает лёгкость, пока собрания оставляют время на тихое восстановление. Даже хорошее общение берёт силы, если для тишины и сна в графике уже почти нет места.
Один совместный ритуал или простая встреча позволяют почувствовать поддержку делом. Небольшая встреча или общая прогулка дают поддержку в форме, которой легко воспользоваться.
Желание сохранить приятную атмосферу скрывает напряжение или исключает того, кому сейчас трудно. Веселье может стать обязанностью, если неудобное чувство считают угрозой для настроения всей компании.
Участие даётся неровно, а радость встречи может смениться ощущением, что человек в круге лишний. Компания сохранилась, но член круга может обнаружить, что о его трудностях никто давно не спрашивал.
С Четвёркой Жезлов усиливается тема праздника, с Отшельником важен баланс общения и уединения. С Шестёркой Жезлов удача получает признание, а с Четвёркой Жезлов появляется место её отметить.
Круг друзей, поднявших чаши. Чаши поднимает круг, и каждый в нём добавляет что-то своё к одному поводу.
Карта часто заметна по тому, что короткая встреча действует сильнее длинного совета. Простой совместный ужин иногда возвращает силы после целой недели советов по телефону.
Предыдущая поддержка друзей или общий праздник создали чувство связи, доступное теперь. Нынешнее чувство поддержки могло вырасти из давней дружбы, где обычные встречи пережили несколько перемен.
Общение и дружеское участие дают ситуации ресурс, который трудно получить в одиночку. На ход дела сейчас заметно влияет дружеский круг. В нём есть то, чего не даёт самостоятельная работа.
Может появиться повод собраться, отметить результат или войти в поддержку нового круга. Может представиться случай снова собрать людей или почувствовать своё место в новой компании.

cups-four
Четвёрка Кубков показывает усталость от привычного. Варианты есть, но ни один пока не радует. Так бывает, когда человек ещё не понял, чего ему хочется.
Доступные варианты оставляют равнодушным. Причина может быть в усталости, прежнем разочаровании или отсутствии реального интереса. После нескольких похожих предложений бывает трудно заметить то единственное, которое действительно отличается.
Человек замкнут в своём настроении, и от него трудно ждать быстрого отклика. Человек отвечает рассеянно даже на то, что прежде вызывало любопытство.
Пауза в желаниях помогает различить настоящую потребность и привычку соглашаться на то, что дают. Пока новые желания молчат, становится понятнее, какие старые решения принимались из вежливости или привычки.
Даже подходящее предложение может не вызывать интереса. Интерес к профессии может сохраняться даже при усталости от формата. В похожих задачах может надоесть именно распорядок, хотя сам навык по-прежнему хочется применять.
Ресурсы позволяют выбирать, но новое жильё или покупки не обязательно меняют ощущение однообразия. Новые покупки иногда ненадолго меняют обстановку, оставляя основной источник скуки прежним.
Жесты другого остаются без ответа. Может требоваться разговор о том, почему близость перестала ощущаться. Попытка порадовать партнёра не встречает отклика. За этим бывает усталость, о которой пара пока не говорила.
Однообразие притупляет удовольствие, особенно если попытки развлечься добавляют только стимулов. После целой недели развлечений может стать ясно, что утомляло даже ожидание нового приятного события.
Тихая пауза без новых обязательств помогает почувствовать, возникнет ли настоящее желание. Один свободный вечер помогает различить спокойствие и потерю интереса, если его не требуется срочно чем-то заполнить.
Привычное «мне всё равно» закрывает доступ и к подходящим возможностям. Удобное «мне всё равно» перестаёт различать предложения, которые прежде рассмотрели бы отдельно.
Интерес постепенно возвращается, либо безучастность отнимает силы даже у важных дел. Интерес способен вернуться внезапно после паузы, иногда к совсем обычному занятию.
С Тузом Кубков новый отклик ещё возможен, с Четвёркой Мечей подчёркнута потребность в паузе. С Отшельником у дистанции появляется осмысленная цель, а с Тузом Кубков она прерывается настоящим откликом.
Созерцатель перед незамеченной чашей. У человека перед глазами знакомые чаши, поэтому поднесённую сбоку он замечает последней.
Отказ здесь часто звучит вяло и одинаково по поводу совсем разных предложений. Усталость слышна по одинаковому ответу на приглашения, которые раньше вызывали разные чувства.
Прежнее пресыщение или разочарование притупили интерес к тому, что теперь предлагается. Предыдущее однообразие или разочарование могли притупить способность радоваться новому предложению в нынешних условиях.
Чувства откликаются слабо, а новые варианты видны через усталость или привычную скуку. Часть возможностей доступна. При этом внимание и желание сейчас обращены в другое место или вовсе притихли.
Может наступить период дистанции, после которого станет яснее, что способно вернуть живой интерес. Возможен тихий отрезок, после которого один из ранее неинтересных вариантов будет выглядеть иначе.

cups-five
Пятёрка Кубков говорит о потере или разочаровании. Пока больно, легко видеть только то, что не сбылось. Уцелевшее тоже важно, даже если сейчас его трудно заметить.
На карте человек смотрит на опрокинутые чаши. Одна стоит в стороне, но сейчас до неё нет дела. Так бывает после разрыва, неприятного отказа или провала того, во что вложили много сил. Постепенно становится видно, что ушло безвозвратно, а что осталось и может помочь дальше.
Человек то злится на себя, то возвращается к одному и тому же моменту. Простое «ну зато…» вряд ли отвлечёт его от того, что он потерял. Он может знать, что друзья рядом, и всё же пока не чувствовать их поддержки.
Печаль показывает, сколько значило ушедшее. Иногда кажется, будто признать что-то хорошее сейчас значит обесценить то, что случилось. Со временем человек может дорожить прошлым и одновременно снова интересоваться тем, что происходит вокруг.
После отказа легко решить, что месяцы работы пропали зря. У проекта могло не быть будущего в прежнем виде, но удачный черновик может стать частью другого дела. Сохраняются и навыки, например умение выполнить задачу, которая до этой работы казалась непосильной.
Карта описывает момент, когда потерянный залог, отменившаяся покупка или вынужденный переезд занимают все мысли. Ущерб может быть вполне реальным. Позже становится легче понять, из каких средств всё ещё можно оплатить ближайшие расходы и кто может помочь с переездом.
После разрыва или ссоры человек мысленно возвращается к тому, как всё было раньше. Новые знакомства на этом фоне могут казаться пресными. Даже если прежний формат связи закончился, сохранившееся доверие иногда позволяет говорить друг с другом без старых ожиданий.
У печали бывает самый обычный вес. Труднее встать с постели, любимая музыка раздражает, а день будто проходит мимо. Тепло знакомого места или спокойное присутствие близкого иногда ощущаются заметнее чужих ободряющих слов.
Польза карты в том, что она позволяет назвать потерю по имени. Если сорвалось дело, можно понять, чего жаль больше всего, и увидеть, что пригодится в следующий раз. Иногда человек особенно дорожит чем-то, что за общей неудачей сначала не замечал.
В тени один неудавшийся разговор становится доказательством, что весь год прошёл зря. Человек может снова и снова прокручивать удачную реплику, которую так и не сказал, пока всё настоящее проходит на заднем плане. При этом из памяти легко выпадают реальные усилия и удачные моменты.
В перевёрнутом виде карта часто показывает, что внимание понемногу отходит от потери. Например, уже получается поговорить и о том, что было хорошего, и о том, чем заняться на выходных. Бывает и так, что человек внешне вернулся к делам, а в тишине всё так же корит себя.
С Тройкой Мечей острее чувствуется недавний удар или неприятная правда. Со Звездой рядом заметнее первые признаки восстановления, например возвращение к делу или интерес к планам, которые ещё вчера казались пустыми.
Это человек перед опрокинутыми чашами. Он ещё смотрит на пролитое и не видит стоящей рядом чаши. После потери взгляд так и держится на том месте, где она произошла.
В быту карту легко узнать по рассказу, который каждый раз возвращается к одному эпизоду. В нём может забываться всё, что произошло потом. Иногда первым признаком перемены становится момент, когда человек сам упоминает что-то, сохранившееся после этой истории.
Прошлая утрата или разочарование могли сделать человека осторожнее. Например, после долгой работы над закрытым проектом ему труднее поверить в новое предложение. Нынешняя реакция отчасти объясняется тем, сколько тогда стоило расстаться с надеждой.
Сейчас сильнее всего ощущается то, что не сбылось. Оставшаяся поддержка может быть вполне реальной, но горечь пока перевешивает её. Так, друзья готовы встретиться, а человек всё ещё думает прежде всего о том, кто перестал звонить.
Возможен период, когда разочарование всё ещё чувствуется, а внимание уже понемногу возвращается к остальной жизни. Об этом может сказать мелочь. Например, на месте прежних планов появляется собственное занятие или снова хочется отвечать на сообщения. Память о случившемся при этом может оставаться важной.

cups-six
Шестёрка Кубков возвращает что-то знакомое. Встреча или воспоминание приносит тепло. Память легко оставляет в свете самое хорошее.
В настоящее возвращается человек, место или чувство из прошлого. Знакомый опыт влияет на оценку нового. Прежний опыт может стать поддержкой, если человек замечает и сходство, и различия между двумя временами.
Пробуждаются ностальгия и тяга к простому доверию. Неприятные стороны прошлого легко теряются. Хочется снова оказаться там, где всё понятно без долгих объяснений.
Память даёт доступ к прежней живости, одновременно сохраняя следы отбора и идеализации. Знакомый жест возвращает прежнее чувство, хотя место и окружающие люди могли измениться.
Прежний навык, контакт или старый проект снова пригодны. Привычный метод может требовать обновления. Давний контакт может помочь с проектом, а старый способ работы нужно заново примерить к сегодняшней задаче.
Семейные вещи и знакомое жильё ценятся за историю. Удобство и эмоциональная привязанность могут расходиться. Привычную мебель бывает трудно отдать из-за связанной с ней истории, даже когда новой квартире она уже мешает.
Возможна встреча с давней симпатией или возвращение тепла через общий добрый опыт. Разговор со старым другом приносит нежность и показывает, сколько у каждого появилось новой жизни.
Знакомые запахи, звуки и вещи могут давать уют или неожиданно усиливать тоску. Знакомая музыка может согреть или усилить тоску в зависимости от того, какая память открылась вместе с ней.
Один добрый жест с узнаваемым для обоих смыслом может оживить контакт. Один маленький жест, знакомый обоим, помогает вернуть тепло без требования жить по-прежнему.
Сравнение с отобранными воспоминаниями лишает настоящее шанса оказаться хорошим по-своему. С теплом вспоминают те дни, когда всё получалось, и забывают вещи, из-за которых тогда решили что-то менять.
Взгляд на прошлое становится трезвее, либо человек держится за роль, из которой давно вырос. Память становится точнее, когда удаётся признать и радость, и неудобство давно прошедшего времени.
С Судом прошлый сюжет возвращается к переоценке, с Солнцем ярче простое доверие. С Десяткой Кубков прошлое связано с принадлежностью к семье, а с Судом появляется повод пересмотреть эту историю.
Гость у ворот знакомого двора. Он возвращается во двор, который в детстве был целым миром, и замечает его настоящий размер.
Карту можно узнать по тому, что маленькая вещь внезапно возвращает целую атмосферу. Маленькая привычная вещь способна напомнить не событие целиком, а то, как человек тогда жил.
Давняя привязанность или ранний опыт доверия повлияли на ожидания в нынешней ситуации. Давний опыт доверия или разлуки мог определить, чего человек ждёт от нынешней связи.
Что-то знакомое возвращается и окрашивает настоящее нежностью либо идеализацией. В настоящем отзывается память о людях и местах, с которыми когда-то было особенно спокойно.
Возможна встреча или занятие, которое восстановит связь с важной частью прежнего опыта. Возможна встреча со знакомым человеком или занятием, через которую проявится связь между нынешним выбором и прежней жизнью.

cups-seven
Семёрка Кубков показывает множество заманчивых вариантов. Каждый легко представить во всех подробностях. Их реальные условия пока видны хуже.
Мечты делают несколько путей одинаково убедительными. Пока ни один не проверен, трудно понять, сколько времени или денег потребуется хотя бы на один. Впрочем, даже несбыточная идея может подсказать, чего действительно хочется.
Человек мечтает, меняет предпочтения и пробует будущие роли в мыслях. Человек примеряет на себя разные жизни и каждый раз замечает в выбранной картине самое приятное.
Образ желания сообщает о потребности, даже если выбранный предмет воображаемый или неподходящий. Даже несбыточный сценарий может указать на настоящую потребность, например желание больше свободы.
Много идей требуют быстрой проверки на ресурсы и сроки. Творческое изобилие полезно, пока есть время отбора. Короткая проба позволяет понять, какая из красивых идей выдерживает обычный рабочий день.
На витрине разные варианты могут выглядеть одинаково заманчиво. При выборе жилья первое впечатление от светлой комнаты способно поменяться после обычной поездки до дома или расчёта расходов на месяц.
Идеализация нескольких сценариев мешает увидеть реального человека и определиться с ожиданиями. Пока о человеке известно немного, легко придумать, как он поступил бы в ещё ни разу не случившейся ситуации.
Поток фантазий вдохновляет и перегружает внимание, затрудняя переход к спокойному ритму. Воображение оживляет вечер. После долгого перебора вариантов становится трудно сосредоточиться на бытовой мелочи.
Одна конкретная проверка переводит привлекательный образ в наблюдаемую возможность. Одно проверенное условие даёт выбранному варианту реальный размер.
Поиск идеального варианта поддерживает мечту ценой движения по доступному пути. Следующая красивая перспектива позволяет ещё раз отложить первую пробу.
Иллюзии начинают спадать, либо человек цепляется за один красивый сценарий вопреки новым сведениям. К концу сравнения один вариант может удерживать внимание только потому, что в его мечту уже вложено слишком много ожиданий.
С Луной усиливается неоднозначность образов, с Тузом Пентаклей один вариант получает материальную форму. С Королём Мечей у выбора появляется ясный критерий, по которому часть вариантов сразу отпадает.
Мечтатель перед чашами видений. Перед ним много чаш с видениями, и ни одно из них пока не существует за их краем.
Хорошо видна в списке планов, где пока ни у одного пункта нет цены или первого действия. Карту выдаёт список красивых планов, в котором почти не встречаются условия начала.
Прежнее обилие соблазнительных возможностей сформировало ожидания, которые сейчас трудно сопоставить с реальностью. Разнообразие прежних предложений или одна долгая мечта могли создать ожидания, с которыми сравнивают реальность теперь.
Варианты пока существуют главным образом как образы. Их осуществимость различается сильнее, чем привлекательность. Выбор богат образами. Понимание того, что действительно доступно, пока отстаёт от ожиданий.
Проверка может лишить блеска несколько вариантов и дать одному конкретные очертания. Например, после разговора о цене и сроках в списке может остаться один осуществимый план.

cups-eight
Восьмёрка Кубков показывает уход от того, что перестало наполнять. На прежнем месте осталось много хорошего. Этого уже может не хватать, чтобы остаться.
Внешне устройство дела может оставаться целым. Внутренне причина оставаться уже ослабла, и начинается поиск смысла за пределами знакомого. Человек может уйти без прямого конфликта после того, как спокойно признает, что продолжение больше ничего ему не даёт.
Есть тихая решимость и печаль о хорошем, которое больше не удерживает. Решимость становится заметна в том, что о цене ухода уже подумали и всё равно готовятся уйти.
Отказ от привычной формы создаёт пространство для потребности, название которой ещё не найдено. Уход способен открыть потребность, которую старый распорядок заставлял всё время откладывать.
Появляется готовность покинуть роль или проект, где возможности смысла и роста исчерпались. Даже удобная работа может исчерпаться, если у человека больше нет ни задачи, которая волнует, ни пути к росту.
Переезд или смена расходов могут сопровождать уход из удобного уклада, который больше не подходит. На решение о переезде влияет то, чего больше нельзя получить в знакомом месте, хотя его условия ещё выгодны.
Дистанция нарастает, когда близость перестаёт поддерживать важную часть жизни. Уход бывает спокойным и обдуманным. Дистанция начинается ещё до расставания, например когда человек перестаёт делиться важным и говорит только о быте.
Усталость от привычного может стать заметна только после появления расстояния. После паузы вдали от старого места может стать заметно, насколько мало сил там оставалось каждую неделю.
Названная причина ухода позволяет завершить прежний этап с уважением к оставшемуся хорошему. Ясная причина позволяет закончить разговор о будущем и признать хорошее, которое уже было.
Бегство от разочарования повторяет сценарий, если каждый трудный этап принимается за потерю смысла. Если любое надломившееся чувство быстро означает уход, трудные, но обратимые перемены и настоящие завершения становятся неразличимы.
Уход задерживается из-за привычки или страха, либо человек возвращается, чтобы проверить причину прежнего решения. Можно задержаться из-за удобства или вернуться на короткое время, чтобы понять, ушло ли прежнее чувство окончательно.
Со Смертью сильнее тема завершения, с Отшельником уход ведёт к самостоятельному поиску. С Луной причина ухода ещё может быть неясна, а с Отшельником поиск становится самостоятельным.
Путник, покинувший ряд целых чаш. Путник оставляет целые чаши. Их сохранность как раз показывает, что причина ухода находится в другом месте.
Значение видно по облегчению от мысли уйти даже из места, где формально всё в порядке. Первым знаком часто бывает облегчение при мысли о последнем дне там, где формально всё устроено.
Прежнее решение оставить эмоционально исчерпанный уклад открыло дорогу нынешнему поиску. Решение когда-то уйти из удобных, но опустевших условий могло дать начало сегодняшнему поиску.
Смысл оставаться в знакомых условиях убывает, и часть внимания уже обращена за их пределы. В привычных условиях осталось меньше смысла, и часть интереса уже обращена к тому, чего там не было.
Возможна дистанция от прежней работы, места или связи ради поиска более содержательного направления. Может произойти спокойное отдаление от дела или связи, которые внешне ещё можно было бы продолжать.

cups-nine
Девятка Кубков даёт насладиться тем, чего хотелось. Результат уже перед человеком. Впервые за долгое время хватает того, что есть.
Желание получает форму, которой можно пользоваться уже сейчас. Появляется время присвоить результат себе. Смысл положения в возможности пожить с результатом, ради которого раньше приходилось много стараться.
Человек доволен достигнутым и способен отдыхать в ощущении достаточности. Человеку удаётся улыбнуться собственной удаче, даже если никто ещё её специально не отметил.
Радость становится устойчивее, когда у неё есть связь с реальными потребностями и пережитым усилием. Удовольствие становится глубже, когда ясно, почему именно этого желания стоило добиваться.
Работа даёт результат, которым приятно поделиться или воспользоваться. Это момент признания собственной удачи. Достигнутый результат даёт повод спокойно оценить, какой части работы хочется продолжения и какой уже достаточно.
Домашняя покупка радует, когда место ею уже устроено и можно почувствовать разницу. В уютной комнате достаточно на время забыть цену и насладиться вечером, ради которого хотелось её обустроить.
Личное довольство делает общение свободнее, пока остаётся место для чужого настроения. Когда одному в целом хорошо с собой, ему проще радоваться встрече и оставлять другому свободу настроения.
Хорошее самочувствие напоминает о приятности простых ощущений и неспешного отдыха. Неспешная еда, отдых или любимое занятие снова могут приносить удовольствие без ощущения пустой траты времени.
Выделенное время на радость от достигнутого помогает почувствовать результат полностью. Свободное время на сам результат помогает почувствовать, зачем на него потратили силы.
Поиск ещё большего удовольствия быстро делает достигнутое фоном и создаёт новую неудовлетворённость. Если за каждым исполненным желанием немедленно следует большее, предыдущая радость почти не успевает состояться.
Желание сбывается с неожиданным послевкусием или удовлетворение всё время зависит от следующей награды. Внешне человек получил желаемое, а в использовании обнаружилось, что ему была нужна совсем другая вещь.
С Солнцем радость становится открытой, с Дьяволом особенно заметна цена привычного удовольствия. С Девяткой Пентаклей удовольствие связано со своим трудом и возможностью самостоятельно распоряжаться его плодами.
Хозяин, довольный наполненным столом. Хозяин уже сидит за накрытым столом. Приготовление закончилось и уступило место удовольствию.
Карта проявляется в минуту, когда уже можно перестать добиваться и спокойно воспользоваться результатом. Карта заметна по минуте, которую наконец можно оставить для себя без оправданий.
Ранее исполненное желание или полученное удовольствие сформировали нынешнее чувство достаточности. Ранее исполненное желание могло создать комфорт или сравнение, от которого зависит нынешнее ощущение достатка.
Доступен приятный результат, и главное переживание ситуации связано с удовлетворением от него. Удовольствие доступно уже сейчас. Его качество видно по тому, может ли человек спокойно пользоваться результатом.
Может исполниться конкретное желание или стать доступен результат, который принесёт личную радость. Возможен итог, который принесёт личную радость и окажется ближе к исходному желанию, чем прежние обещания.

cups-ten
Десятка Кубков описывает тепло общего дома. Каждый здесь важен и может разделить радость с другими. У такого согласия есть место для разных чувств.
Общий счастливый итог складывается, когда разные люди находят место внутри одной истории. Общий счастливый момент складывается из участия нескольких людей, каждый из которых узнаёт в нём что-то своё.
Есть тепло, доверие и ощущение, что собственный покой связан с покоем близких. Спокойствие становится общим, когда рядом могут принимать радость и грусть разных людей.
Общий дом складывается там, где личное благополучие можно разделять без потери отдельности. Чувство дома вырастает из возможности быть собой даже тогда, когда у большинства другой настрой.
Важны тёплая команда и ощущение общего смысла. Результат улучшает связь между участниками. Работа приобретает общий смысл, если результат улучшает жизнь команды или тех, кто пользуется им вместе.
Дом приобретает эмоциональную ценность через совместный опыт и распределение повседневной заботы. Распределение ухода за домом определяет, останутся ли силы на то общение, ради которого хочется в нём жить.
Семья или выбранный круг дают чувство принятия. Образ идеального согласия может мешать замечать отдельные потребности. Близким легче оставаться вместе, когда им не приходится усилием поддерживать обязательную картину счастья.
Близкое общение приносит расслабление, особенно когда в кругу есть право на разные переживания. В знакомом кругу проще расслабиться, если можно спокойно признаться, что сегодня грустно.
Один регулярно повторяемый совместный момент поддерживает общность лучше редких больших жестов. Одна повторяемая семейная привычка даёт больше поводов встретиться в обычные дни.
Требование всегда выглядеть счастливой семьёй делает сложные чувства трудными для обсуждения. Из желания сохранить красивую картину кто-то может никогда не рассказать о том, что ему в ней тесно.
Картинка общего счастья расходится с опытом участников, и идею дома приходится собирать по-новому. Семья внешне остаётся благополучной, хотя каждый участник мог бы описать своё место совсем по-другому.
С Десяткой Пентаклей эмоциональная общность получает материальную опору, с Луной важны невысказанные переживания внутри круга. С Четвёркой Жезлов общность получает конкретный повод для встречи, а с Десяткой Пентаклей у неё есть прочный быт.
Люди, смотрящие на одно небо. Люди смотрят на одно небо. Каждый видит его со своего места и остаётся частью общей картины.
Общее тепло видно там, где у каждого своя роль в радости, которую никто не присваивает целиком. Иногда принадлежность чувствуется по тому, как человеку оставляют место за столом без специальных приглашений.
Опыт общей радости или принятия стал образцом близости, влияющим на настоящую ситуацию. Прежние моменты принятия или их отсутствие могли сформировать представление о том, какой близости человек сейчас ищет.
Связь даёт ощущение дома, и внимание обращено на благополучие всего близкого круга. На первом плане благополучие близкого круга, в котором личная удача уже ощущается общей.
Может сложиться устойчивая общность, в которой у личных успехов появится разделяемый смысл. Может укрепиться общность, где каждому хватает места и связь переживает обычные различия в настроении и заботах.

cups-page
Паж Кубков показывает чувство, которое только ищет слова. Оно может появиться в письме, рисунке или неловком признании. Для первого шага достаточно небольшого знака.
Небольшой эмоциональный сигнал открывает неожиданный взгляд. Он требует внимания, пока не стал привычным. Иногда неожиданный отклик начинается с одной фразы, которая кажется слишком маленькой, чтобы менять весь разговор.
Восприимчивость и фантазия соединяются с застенчивостью. Прямое выражение чувства даётся легче в игре. Человеку хочется рассказать о переживании, но пока легче написать, нарисовать или пошутить.
Воображение служит первым языком того, что ещё трудно выразить напрямую. Воображение помогает попробовать форму признания прежде, чем понятен ответ другого.
Образ, эскиз или мягкая обратная связь может открыть полезный путь, особенно в начале обучения. Черновой образ может сказать о работе больше подробной инструкции и подсказать тему следующего упражнения.
В пространстве хочется уютной творческой детали. Небольшое вложение ценно как возможность для пробы. Простой материал для творческого занятия даст больше представления о его пользе, чем покупка всех принадлежностей.
Намёк, извинение или робкое признание проверяет, безопасно ли быть откровеннее. Короткое извинение или личная шутка бывают первыми пробами вернуть близость без тяжёлого разговора.
Настроение живо откликается на красоту, тон разговора и мелкие знаки участия. Тон голоса и маленькие жесты могут быстро менять настроение, особенно после насыщенного дня.
Один простой жест или образ помогает передать чувство без тяжёлых объяснений. Одна точная деталь в сообщении помогает сделать чувство узнаваемым, даже когда говорить о нём трудно.
Обидчивость превращает неоднозначную реакцию другого в вывод о всей связи. Неловкая реакция другого может показаться слишком важной, хотя он сам ещё не понял смысла жеста.
Робость задерживает сообщение, либо воображение заполняет паузу слишком личными выводами. Робость иногда удерживает готовое послание, а в паузе воображение рисует ответы, которых никто не давал.
С Тузом Кубков чувство ищет первый выход, с Пажом Мечей эмоциональный сигнал проходит проверку вопросами. С Тройкой Кубков хрупкую весть может поддержать отклик дружеского круга.
Юный посланник с необычной чашей. В необычной чаше юный посланник несёт то, чему ещё трудно найти знакомое название.
Карта заметна по маленькому сообщению, которое долго не решались отправить. Карта слышна в коротком сообщении, которое несколько раз писали и стирали до отправки.
Прежняя искренняя весть или творческая проба запустили нынешний эмоциональный сюжет. Давняя весть или первый творческий опыт могли открыть чувствительность, проявившуюся позднее в нынешнем выборе.
Тонко выраженное чувство уже присутствует, но ещё ищет форму и подтверждение. Чувство уже есть, но способ выразить его приходится искать по первым намёкам и ответам.
Может появиться неловкое, но искреннее приглашение. О том, что человеку важно, больше расскажет сам способ его выразить, например отправленный рисунок или письмо.

cups-knight
Рыцарь Кубков действует под впечатлением чувства. Оно ведёт к приглашению, красивому жесту или смелому признанию. Дальше важен отклик живого человека.
Ситуацию ведёт чувство, воплощённое в приглашении, предложении или поиске красивой формы. Обаяние предложения видно сразу, а его способность пережить обычные дела и сомнения обнаружится потом.
Настроение романтичное и увлечённое, а образ будущего иногда ярче происходящего. Предвкушение может быть настолько сильным, что человек уже заранее живёт в желанном исходе.
Идеал даёт направление до тех пор, пока способен изменяться при встрече с реальным человеком. Хороший идеал оставляет место для ответа, который изменит первоначальную мечту.
Удачны творческая подача и предложения, где важен человеческий отклик. Детали закрепляют привлекательное впечатление. Сильное впечатление от показа полезно подтвердить парой ясно оговорённых условий работы.
Щедрый жест или покупка могут быть ценны символически, хотя их материальный эффект ограничен. Подарок может быть эмоционально точным, даже если для бюджета он не выгоднее более простой вещи.
Появляется ухаживание, примирение или попытка сказать о чувствах красиво. Последовательность выяснится позже. После нежного примирения становится видно, готовы ли люди делать что-то по-новому и в обычные дни.
Подъём от предвкушения соседствует с чувствительностью к ответу и смене настроения. Ожидание ответа поднимает настроение и одновременно делает день особенно чувствительным к одной реплике.
Чувство, выраженное в одном выполнимом жесте, становится понятным и проверяемым. Красивый жест понятнее, если его можно принять в удобное время и без скрытых ожиданий.
Красивый образ заставляет прощать отсутствие действий или фактов. Человек продолжает впечатляться словами, хотя важные вопросы о поступках давно остаются без ответа.
Чувство становится непостоянным, если за обещанием нет готовности продолжать его в обычных условиях. В порыве легко пообещать продолжение, а после романтического вечера не суметь найти для него времени.
С Влюблёнными жест становится частью выбора, с Семёркой Кубков легче увлечься собственным сценарием. С Четвёркой Кубков красивое предложение может встретить равнодушие человека, который ещё не готов откликнуться.
Рыцарь, несущий предложение в чаше. Он привозит приглашение и предлагает его в форме, которая сама уже выражает отношение.
Его роль видна по моменту, когда жест уже впечатлил, а условия ещё никто не обсудил. При этой карте о красоте жеста обычно рассказывают раньше, чем о том, на каких условиях он мог бы продолжиться.
Давнее предложение или романтический идеал стали причиной нынешней вовлечённости. Прежнее приглашение или представление о красивом будущем могло привести человека к нынешнему выбору.
Чувство уже движет действиями, а образ желаемого будущего особенно притягателен. Чувство прямо влияет на поступки. При этом часть того, что сейчас притягивает, ещё существует только в ожидании.
Может прийти приглашение или появиться связь, реальность которой станет яснее после первых жестов. Возможен эмоционально значимый жест, после которого станет понятнее, насколько реальные ожидания совпадают с мечтой.

cups-queen
Королева Кубков замечает то, что другие едва успели почувствовать. Она умеет выслушать и остаться рядом. Чуткость помогает, когда человек помнит о собственных границах.
Понимание приходит через эмоциональные оттенки. Важно удержать различие между чужим переживанием и собственным. Эмоциональная атмосфера нередко объясняет, почему нейтральные слова в одном разговоре помогают, а в другом задевают.
Человек умеет слушать и выдерживать сложные чувства. Высокая чуткость делает его восприимчивым к атмосфере. После встречи настроение может поменяться раньше, чем человек поймёт, чьё переживание он принёс с собой.
Самая глубокая забота оставляет другому право понимать и проживать свой опыт по-своему. Глубокое участие оставляет место чувствам другого, даже если он понимает их иначе.
Сильны работа с переживаниями, тонкая редактура и творческая интуиция. Неявные нагрузки важно делать видимыми. На обсуждении бывает полезен человек, который замечает усталость команды ещё до первых срывов и раздражения.
Дом становится местом эмоциональной безопасности, если в нём есть границы и пространство для себя. Дом становится тише, если у каждого есть угол, где можно побыть отдельно и не отвечать на чужое настроение.
Доверие растёт через искренний отклик. Попытка заранее чувствовать за обоих осложняет близость. В близости помогает выдержать чужую печаль, пока другому самому не захочется объяснить её.
От атмосферы и общения зависит много сил, поэтому тихая смена обстановки ощущается особенно ясно. Иногда после спокойной смены места впервые становится понятно, сколько сил отнимала атмосфера привычной комнаты.
Один внимательный вопрос и пауза для ответа помогают поддержать человека без догадок за него. Внимательная пауза после вопроса даёт время на ответ, который невозможно было предугадать.
Чувствительность становится истощающей, когда любое чужое переживание воспринимается как личная ответственность. Постоянная привычка угадывать чужие нужды оставляет мало места для собственных.
Эмпатия заслоняется перегрузкой, либо забота становится способом удержать связь любой ценой. Когда забота идёт от страха потерять близость, другой начинает чувствовать себя обязанным принимать её в любом виде.
С Жрицей усиливается слух к невысказанному, с Королевой Мечей чуткость получает ясную границу. С Силой к чуткости добавляется выдержка, а с Королевой Мечей легче назвать предел участия.
Хранительница глубокого сосуда. Её сосуд глубок. В нём помещается сложное чувство, которому не обязательно сразу давать выход.
Чаще всего заметна по способности оставаться рядом с чувством, которое пока не требует решения. Карту видно по человеку, рядом с которым получается договорить то, что обычно приходится быстро объяснять.
Прежний чуткий отклик или пережитое сопереживание сформировали нынешнее доверие. Сочувствие или опыт бережного разговора могли создать доверие, на которое люди опираются сегодня.
Эмоциональная атмосфера много объясняет. Сейчас особенно заметны полутона, забота и границы восприимчивости. Многое уже понятно по эмоциональным полутонам. Важно, чей отклик из них слышен яснее, а чей ещё трудно различить.
Может углубиться эмоциональное понимание, если в ситуации появится место для бережной открытости. Может стать возможным разговор о тонком переживании, для которого раньше было мало доверия или тишины.

cups-king
Король Кубков выдерживает сильные чувства. Он может продолжать разговор, когда другие теряют спокойствие. Его собственные переживания не всегда видны.
Эмоции существенны, и их можно выдержать без потери ясности. Спокойный участник способен удержать разговор. Спокойный участник удерживает контакт даже тогда, когда звучат слова, которые легко было бы принять как нападение.
Переживания глубоки, но выражаются сдержанно. Внешнее спокойствие способно скрыть личную вовлечённость. Чувство заметно изнутри, а со стороны человек может казаться почти незатронутым.
Управление чувством начинается с признания его силы и права существовать. Умение управлять реакцией работает лучше всего у того, кто не отрицает силу самого чувства.
Поддерживает переговоры, наставничество и руководство в напряжении, где важен ровный контакт. Ровный руководитель способен выслушать жалобу до конца и помочь найти решение, пока остальным трудно говорить спокойно.
Решения о помощи или расходах выигрывают от сочетания сострадания и устойчивых условий. Сочувствие в жилищном или денежном вопросе надёжнее, если мера помощи понятна обеим сторонам.
В связи ценна способность слышать сильные чувства и отвечать без нападения. О своей уязвимости труднее сказать прямо. Партнёр замечает поддержку, но может долго не догадываться, что человеку тоже нужно услышать тёплый ответ.
Внутренняя устойчивость зависит от возможности давать чувствам выход вне ответственной роли. Даже выдержанному человеку бывает важно отдельное место, где больше не приходится держать разговор на плаву.
Спокойное название переживания повышает ясность прежде, чем разговор перейдёт к решению. Простое признание собственного чувства помогает сохранить уверенность в разговоре и дать другим более честную картину.
Внешняя невозмутимость мешает другим заметить обиду и становится формой дистанции. Молчаливая невозмутимость лишает окружающих возможности заметить, когда их поступок оказался болезненным.
Сдержанность превращается в холодность, либо долго удерживаемые чувства неожиданно управляют реакцией. Под внешним спокойствием может копиться раздражение, которое выйдет наружу при слишком маленьком поводе.
С Силой выдержка становится мягче, с Луной труднее различить реальные основания переживания. С Двойкой Кубков спокойствие поддерживает взаимность, а с Луной предстоит отделить сильное чувство от недоказанной догадки.
Капитан, сохраняющий курс на волнах. Капитан знает силу волны и держит направление, не требуя, чтобы море стояло спокойно.
Его действие заметно, когда после напряжённого признания разговаривать становится легче. Его роль видна по тому, как тяжёлое признание становится началом разговора, который удаётся продолжить.
Прежний опыт управления сложными чувствами сохранил отношения или выстроил нынешнюю эмоциональную опору. Прежний опыт сохранять спокойный контакт мог помочь пережить спор и выстроить доверие до нынешнего момента.
На первом плане способность оставаться в контакте и принимать взвешенное решение при высокой эмоциональной нагрузке. Сильные чувства уже влияют на происходящее, а выдержка даёт время ясно оценить ответ.
Трудный вопрос может стать проще обсуждать рядом с человеком, который выдерживает паузы. Например, в споре впервые получится выслушать признание до конца, прежде чем кто-то предложит решение.

swords-ace
Туз Мечей приносит ясную мысль. Одно точное слово может разрубить давний узел. От того, как сказать правду, зависит продолжение разговора.
В запутанной ситуации появляется формулировка, которая отделяет важное от лишнего и позволяет решить спор. Иногда хватает назвать один факт, чтобы разные версии перестали заслонять сам вопрос.
Ум собран, а готовность назвать вещи прямо приносит облегчение и иногда резкость. Решимость выражается в желании прямо произнести то, к чему долго подбирали формулировку.
Ясность получает силу вместе с ответственностью за то, как она выражена. С мыслью можно спорить и соглашаться, как только её удаётся сказать без привычного тумана.
Удачны чёткое техническое задание, аргумент или новый принцип решения задачи. Короткое и проверяемое задание заменяет спор о том, что каждый понял под словом «готово».
Смысл предложения становится понятен после разбора условий. Формулировка в договоре имеет вес. Точная формулировка в договоре способна изменить смысл привлекательного на вид предложения.
Честный разговор способен снять давнее недоразумение или ясно показать разницу позиций. Один прямой разговор позволяет больше не строить догадки о прежних словах.
После периода сомнений определённость освобождает внимание и снижает внутренний шум. Когда решение наконец получает имя, становится легче заняться привычными делами и завершить вечер.
Один точный вопрос превращает расплывчатый спор в предметный разговор. Вопрос, на который есть конкретный ответ, помогает освободиться от второстепенных споров.
Прямота ранит, когда целью разговора становится победа. Резкая фраза способна точно назвать ошибку и всё же лишить другого готовности говорить дальше.
Мысль остаётся размытой или выразительная формулировка производит ложное чувство уверенности. Слишком гладкий ответ может скрывать тот факт, ради которого люди вообще начали спорить.
Со Справедливостью ясность поддержана критериями, с Луной она проверяет силу догадки. С Двойкой Мечей проясняется то, что до сих пор удерживало решение в паузе.
Клинок, рассёкший узел. Острый клинок нужен, чтобы разрезать именно узел, сохранив остальную нить.
Значение видно по фразе, после которой для спора больше не нужны длинные предисловия. После ясной фразы люди часто обнаруживают, что больше не спорят о значении одних и тех же слов.
Предыдущее решение или честная фраза прояснили границу, от которой теперь зависит ситуация. Ранее найденный ответ мог убрать путаницу и создать границы, от которых нынешний вопрос теперь зависит.
Основную роль играет мысль, способная собрать факты и изменить ход решения. В происходящем уже можно выделить точную мысль. Она помогает принять решение исходя из фактов.
Может появиться точный ответ, открытый разговор или решение, снимающее прежнюю путаницу. Может прозвучать формулировка, которая прояснит долгий спор или позволит наконец начать работу.

swords-two
Двойка Мечей оставляет выбор в паузе. У обоих вариантов есть вес и своя цена. Положение меняется, когда появляется сведение, которого не хватало.
Две позиции удерживают равновесие. Решению мешают нехватка сведений и цена, которую придётся признать при любом исходе. Задержка иногда держится на известном условии, которое обе стороны пока предпочитают не произносить.
Человек находит покой, пока варианты остаются равными. Он может избегать одной подробности, если подозревает, что её уже нельзя будет забыть после выбора.
Нейтралитет какое-то время бережёт силы. По мере приближения срока ожидание само становится решением. Например, возможность отдать свой голос может исчезнуть, пока ещё обсуждаются старые доводы.
Решение или согласование застряло между равными аргументами. Один новый факт может поменять картину. Решение стоит на месте, пока никто не знает, что важнее для общего результата при столкновении двух критериев.
Покупка, переезд или расход отложены из-за условий, которые трудно сравнить без дополнительных сведений. Из двух похожих квартир трудно выбрать, пока не ясны расходы, которые одинаково скрыты в объявлениях.
Две стороны избегают темы, способной нарушить хрупкий покой. Молчание становится частью договора. Молчание сохраняет вечер спокойным. Через неделю становится заметно, сколько новых разговоров из-за него тоже пришлось отложить.
В незакрытом вопросе устаёт даже тот, кто внешне спокойно занимается другим. В свободный час внимание то и дело возвращается к двум вариантам, хотя новых сведений не появилось.
Один конкретный вопрос может придать решению опору. При выборе между двумя работами им бывает вопрос о том, насколько каждая допускает удобный график.
Варианты остаются на бумаге открытыми, пока реального времени для выбора всё меньше. Когда не хочется спрашивать именно о цене или самом неудобном условии, пауза может закончиться просто пропущенным сроком.
Равновесие нарушается потоком сведений, либо появляется готовность открыть глаза на цену решения. Новые сведения могут нарушить покой, который давала невозможность выбрать. Наконец приходится посмотреть на оба исхода.
С Влюблёнными решение упирается в ценности и обязательства. Повешенный даёт время увидеть ситуацию иначе. С Тузом Мечей может проясниться факт, которого не хватало.
Сидящий между двумя скрещёнными клинками. Два клинка пока удерживаются на равном расстоянии, а закрытые глаза защищают от неприятного зрелища.
Карту часто выдаёт решение, которое каждый раз переносят до появления ещё одного аргумента. При карте часто звучит «давай решим позже», хотя причины для ожидания давно не менялись.
Прежнюю развилку могли оставить открытой, чтобы никого не подвести сразу. Теперь может оказаться, что оба обещания всё ещё действуют, хотя выполнить их вместе трудно.
У обеих сторон пока есть вес. Для решения не хватает сведения или признания, что у каждой дороги есть своя цена.
Появление ясного срока или нового ответа может вывести вопрос из паузы. Тогда условия станут достаточно понятными, чтобы оценить, какая из двух уступок посильнее.

swords-three
Тройка Мечей говорит о болезненной правде. Слова или событие задели то, что было дорого. После признания боли становятся понятнее прежние ожидания.
Событие делает неприятную реальность явной. От признания боли начинается более точное понимание отношений или надежд. Речь может идти об отказе, признании или поступке, после которого прежнее объяснение больше не убеждает.
Обиду, скорбь или разочарование трудно отделить от мыслей о причине случившегося. Человеку трудно отделить то, как его задело, от попыток снова понять причину.
Пережитая уязвимость показывает, что связь или ожидание действительно имели ценность. Сила боли иногда впервые показывает человеку, насколько он был связан с тем, что теперь изменилось.
Критика, отказ или разрыв договорённости требуют признать конкретный ущерб прежде, чем перестраивать работу. Разбор отказа от проекта даёт больше, если участники могут сначала честно назвать, чьи ожидания рухнули.
Потеря или неприятное известие меняют планы о деньгах, быте или жилье. Значение может выходить за пределы суммы. Неприятная сумма может задевать сильнее из-за обещания, с которым выбор жилья или покупку когда-то связали.
Прямое столкновение с болью делает понятнее, где были нарушены ожидания и насколько связь выдерживает честность. Признание подлинной причины ссоры даёт ясность и может на время сделать контакт труднее.
Переживание может ощущаться тяжестью, рассеянностью и нежеланием включаться в обычный ритм. После неприятного известия даже обычные дела иногда требуют заметно больше внимания.
Одна честная фраза о том, что задело, делает боль доступной для разговора и поддержки. Честно назвать, что именно ранило, бывает первым способом объяснить своё состояние тому, кто рядом.
Мысленное повторение ранивших слов сохраняет остроту, даже если новая информация уже не появляется. Снова переживать одну и ту же резкую фразу легче, чем понять, что с ней делать сейчас.
Боль становится менее острой, либо долго остаётся скрытым мотивом, потому что о ней невозможно говорить. Боль может начать стихать после того, как о ней удаётся сказать без повторного спора о виноватых.
С Пятёркой Кубков сильнее скорбь по утраченному, со Звездой появляется возможность восстановления. С Судом обсуждается прежняя ошибка, а со Звездой видна жизнь за пределами её последствий.
Сердце, открытое острой правде. Клинки видны прямо в сердце. То, что было значимо, стало уязвимым для услышанных слов.
Часто проявляется, когда факт давно известен, а его эмоциональный вес признают только сейчас. Смысл открывается, когда известную уже давно подробность кто-то впервые называет вслух без оправданий.
Прежнее разочарование или раскрытая правда изменили степень доверия в нынешней ситуации. Прежний отказ, обида или резкое открытие могли повлиять на то, насколько безопасным человек считает нынешний контакт.
Боль находится на поверхности и делает прежнее объяснение связи или событий невозможным. Боль выходит на поверхность и заставляет иначе посмотреть на историю связи или события.
Может открыться факт или состояться разговор, который уточнит причину боли и изменит ожидания. Объяснение или откровение может затронуть чувствительное место и уточнить, из-за чего именно оно болит.

swords-four
Четвёрка Мечей даёт передышку. Дело может подождать, пока уляжется напряжение. После тишины проще снова думать ясно.
Активность временно уступает место восстановлению. Пауза позволяет порядку мыслей сложиться заново. Остановка здесь похожа на ночь между двумя трудными днями, когда полезнее набраться сил, чем ещё раз обдумать пройденное.
Возникает потребность в тишине и освобождении от постоянной реакции на сообщения и решения. Сигналом служит усталость от обязанности отвечать сразу, даже когда разговор уже о пустяках.
Пространство без требований даёт почувствовать, где заканчивается необходимость усилия. В перерыве видно, какую часть усилий движение успело превратить в привычку.
Делу полезен ограниченный перерыв между этапами, чтобы вернуться с вниманием вместо продолжения по инерции. После сложной сдачи отдельный день между этапами может вернуть способность замечать ошибки спокойно.
Ресурс временно сохраняется в запасе, а жильё ценится за возможность отдыха и уединения. Запас времени или денег пока остаётся нетронутым. Самым ценным в жилье становится возможность выспаться и закрыть дверь.
Пауза в общении снижает напряжение, если обе стороны понимают её срок и смысл. Срок перерыва делает дистанцию понятнее. Тогда тишину реже принимают за отказ от связи.
На первом плане потребность в покое, простом распорядке и уменьшении потока впечатлений. Когда тише, может стать понятно, насколько раздражал непрерывный звук уведомлений.
Один защищённый от дел промежуток даёт передышке стать ощутимой. Короткий час без рабочих сообщений превращает случайную паузу в реальный отдых.
Пауза превращается в откладывание, когда возвращение к делу не имеет ясного условия. Затянувшаяся тишина заменяет решение о возвращении, если никто заранее не оговорил этот момент.
Отдых всё время прерывается, либо после длительной остановки только начинает возвращаться готовность действовать. После длительной паузы человек может хотеть вернуться к делу и всё ещё не выдерживать прежнего темпа.
С Девяткой Жезлов отдых важен после долгой обороны, с Восьмёркой Жезлов пауза стоит между быстрыми этапами. С Повешенным остановка меняет взгляд, а с Силой передышка помогает сохранившейся выдержке.
Воин, положивший оружие рядом. Воин положил оружие рядом и на время перестал сторожить каждый шум.
Карту легко узнать по ясности, которая появляется после обычного отдыха без нового аргумента. Важный признак иногда виден лишь после хорошего сна, когда ответ становится проще без новых сведений.
Прежняя пауза дала возможность восстановиться или оставила вопрос, который только теперь можно рассмотреть. Прежняя остановка могла восстановить силы или оставить незавершённый вопрос, к которому теперь легче вернуться.
Действие отступает на второй план, а восстановление внимания становится центральной задачей. Действие временно отодвинулось. Внимание возвращается по мере восстановления, а не ускорения дел.
Спокойный промежуток может отделить два напряжённых этапа. По возвращении в задаче могут стать заметны мелочи, на которые раньше просто не хватало внимания.

swords-five
Пятёрка Мечей показывает спор с дорогой победой. Можно доказать свою правоту и остаться без доверия. Итог заметен по тому, кто готов сотрудничать после.
Одна сторона может выйти формально правой, утратив доверие и возможность действовать вместе. После последнего слова исход может выглядеть ясным, хотя причина конфликта остаётся на месте.
Задето самолюбие, и желание добиться последнего слова легко становится главной целью. Самолюбие требует ответа даже в ту минуту, когда человеку уже понятно, что он ничего от спора не выиграет.
Конфликт показывает, какую часть себя человек связывает с необходимостью быть правым. Здесь конфликт показывает, почему собственной правоте отдали больше веса, чем сохранению разговора.
Изнурительный спор может уничтожить сотрудничество, ради которого начиналось обсуждение. Команда может согласиться с одним участником и перестать приносить ему сведения, без которых работа пострадает.
Жёсткая борьба за деньги или жильё способна стоить времени и отношений больше, чем спорная доля. Расходы на продолжение тяжбы способны превысить сумму, ради которой стороны начали спорить.
Уязвимость прячется за колкостями и подсчётом побед. После разговора остаётся меньше доверия. Повторяемые колкости уменьшают готовность делиться чувствительной информацией, даже когда позже становится тихо.
От напряжённого разговора может долго оставаться ощущение мобилизации и мысленного продолжения спора. После разговора человек может ещё долго подбирать реплики, хотя адресат давно ушёл.
Предметное обсуждение одного условия позволяет выйти из борьбы за последнее слово. Один предметный вопрос возвращает разговаривающих к условиям, которые можно реально поменять.
Желание победы сужает цель настолько, что сотрудничество кажется уступкой. Если главное оставить последнее слово, сотрудничество принимают за проигрыш ещё до первой попытки договориться.
Появляется готовность признать ущерб или спор уходит в молчание, оставляя под собой обиду. За общей тишиной может скрываться обида. Иногда разговор возвращается, когда один готов признать, чем обошлась победа.
С Пятёркой Жезлов живое соперничество рискует стать личным, с Двойкой Кубков возможно восстановление равного контакта. С Королём Мечей ясные критерии помогают увидеть, где спор давно перестал быть предметным.
Победитель на пустеющей площадке. Победитель остался с собранными клинками, а другие уже уходят с площадки.
Карта узнаваема по неприятному чувству у всех сторон даже после того, как исход спора определён. О победе здесь приходится спрашивать отдельно, потому что по лицам окружающих её трудно заметить.
Предыдущий конфликт оставил преимущество одной стороне и недостаток доверия у всех. Старый спор мог закрепить чужое преимущество и оставить недоверие, с которым участники входят в нынешний разговор.
В споре выделяется цена, которую участники платят за сохранение правоты или преимущества. Правота или статус сейчас заслоняют задачу, ради которой когда-то стоило договариваться.
Если одна сторона добьётся своего любой ценой, общее дело может потерять опору. При прежнем ходе разговора возможна формальная победа, после которой общие дела станет труднее продолжать.

swords-six
Шестёрка Мечей означает переход к более спокойным условиям. Трудный берег уже позади. Прежний опыт ещё едет вместе с человеком.
Дорога уже началась. Смена среды постепенно облегчает положение, хотя прежний опыт ещё едет вместе с человеком. Переезд или смена работы часто снимают часть напряжения раньше, чем возникает чувство, что новое место стало своим.
Облегчение соседствует с тихой печалью и осторожностью. Полного чувства дома пока нет. Есть тихое облегчение, хотя мысли всё ещё возвращаются к тому, что было на старом берегу.
Переход позволяет унести опыт с собой, не сохраняя условия, в которых он был получен. Прежний опыт можно взять с собой без необходимости снова жить в тех же условиях.
Обучение, перевод или смена команды помогают уйти от хронического напряжения. Освоение займёт время. В новой команде может быть спокойнее, но потребуется время привыкнуть, что ошибки там разбирают иначе.
Для переезда или перестройки быта особенно ценны простая логистика и надёжная помощь. При сложном переезде неожиданно ценен человек, который помогает с одним этапом и знает местный порядок.
Отношения могут отойти от конфликта благодаря дистанции, смене условий или участию нейтрального человека. После конфликта смена обстановки может сделать контакт легче. Сами трудные вопросы при этом остаются доступными для разговора.
По мере ослабления прежней нагрузки становится заметна усталость, которую приходилось нести дальше. Иногда усталость от перехода становится ощутима лишь тогда, когда больше не нужно каждый день защищаться.
Согласованный промежуточный этап делает переход посильным и снижает число решений в дороге. Промежуточная остановка с понятными делами уменьшает объём решений, которые приходится принимать по дороге.
Старый способ отвечать на напряжение переносится в новое место вместе с вещами. Старая привычка напрягаться при любом замечании способна поехать вместе с человеком и в более тихое место.
Переход задерживается, либо физическая перемена произошла раньше, чем сформировалась внутренняя готовность. Можно уже сменить квартиру или работу и ещё какое-то время по привычке жить мыслями там, откуда уехал.
С Колесницей движение быстрее и более целенаправленно, со Звездой акцент на надежде после трудного участка. С Восьмёркой Кубков уход связан с потерей смысла связи, а со Звездой виден ориентир после дороги.
Пассажир, переправляющийся через воду. Пассажир не сразу оставляет всё прежнее на берегу. В переправе есть место и тому, что нужно довезти.
На карте важнее сравнение берега, от которого уходят, и воды впереди, чем точная дата прибытия. Главное различие видно по тому, как меняется сама нагрузка между берегами.
Уход из напряжённых условий позволил сохранить важное и привёл к нынешней промежуточной точке. Прежний переход мог сохранить важные условия или связи, даже если за него пришлось заплатить сменой привычного уклада.
Трудный участок уже отдаляется, а новое место или состояние ещё осваиваются. Самый бурный участок уходит за спину. Положение пока промежуточное, и к новому ритму ещё предстоит привыкнуть.
Может появиться помощь или путь к более спокойным условиям, при этом прежний опыт ещё будет ощущаться. Может открыться возможность перейти в более спокойную среду с поддержкой человека, уже знакомого с дорогой.

swords-seven
Семёрка Мечей указывает на непрямой ход. Часть плана кто-то оставляет при себе. От причины молчания зависит, как это повлияет на доверие.
Действие идёт непрямым путём. Кому-то выгодно сохранить часть замысла при себе, и причины этого заслуживают внимания. Так бывает, когда люди действуют в одной ситуации, но обладают разными сведениями о договорённостях.
Ум занят расчётом и обходными ходами. Недоверие усиливает потребность контролировать доступ к информации. Человеку хочется заранее учесть чужую реакцию и выбрать, когда и кому говорить о решении.
Хранить личное естественно, особенно когда человеку ещё нужно обдумать своё положение. Если спрятанное условие меняет чужой выбор, оно становится частью общего разговора.
Самостоятельный ход, частный план или спор об авторстве меняют динамику команды. Важна проверка условий. Обход согласований иногда помогает сделать пробу и заодно поднимает вопрос о том, кто отвечал за риск.
За привлекательной ценой может не сразу обнаружиться обязательный платёж. В общем быту разный доступ к документам или расходам тоже способен дать кому-то преимущество.
Недосказанность защищает личное пространство или разрушает доверие, если скрыто само правило отношений. Приватность даёт пространство каждому. Обещание, смысл которого известен только одному, меняет почву доверия.
Постоянная проверка того, кому что известно, даёт чувство контроля и отнимает внимание у других дел. Необходимость держать в голове, кто что знает, может утомлять даже при удачном исходе.
Проверка одного скрытого условия помогает решить, где нужна приватность, а где честное согласие участников. Один уточнённый факт помогает решить, чего стоило бы спросить прямо и где можно сохранить личную тайну.
Обходной путь отнимает больше сил, чем прямой разговор, когда приходится поддерживать несколько версий. Скрытно менять условия становится всё дороже, если приходится каждый день поддерживать разные версии для коллег.
Непрямой ход становится явным, либо человек пересматривает использование скрытности после ошибки. Иногда в рассказе впервые сходятся детали, которые до этого удавалось сообщать разным людям по отдельности.
Со Справедливостью стратегия проверяется фактами, с Магом особенно важна цель, которой служит умение. С Жрицей на первый план выходит право на тайну, а со Справедливостью важны факты, доступные обеим сторонам.
Стратег, уносящий часть клинков. Стратег уносит ровно столько, сколько может удержать, и понимает, что часть останется на виду.
Узнаваема в случае, когда план становится понятным только после вопроса о том, кто ничего о нём не знал. План начинает звучать иначе после вопроса о тех, кого забыли поставить в известность.
Предыдущее скрытое решение или договорённость изменили условия, из которых люди исходят сейчас. Неизвестное другим прежнее решение могло определить, почему у людей сейчас разные представления о правилах.
Важна часть замысла, которая пока не раскрыта и влияет на доступные ходы. Скрытая часть плана уже влияет на ход дела, даже если обсуждается только его видимая сторона.
Может понадобиться непрямой подход, либо станут известны условия, которыми до сих пор располагала лишь одна сторона. Может стать известным условие, которое объяснит недавние обходные действия или позволит выбрать другой путь.

swords-eight
Восьмёрка Мечей описывает чувство тупика. Некоторые границы действительно есть, другие кажутся непреодолимыми из-за страха. Даже маленький доступный ход меняет картину.
Некоторые ограничения реальны, а некоторые держатся на предположениях. Вместе они создают ощущение полной неподвижности. Человек способен заранее отвергнуть простой вариант, если привык считать последствия любой попытки слишком тяжёлыми.
Человек боится выбрать неверно и перестаёт проверять возможность даже небольшого движения. Страх ошибиться захватывает столько внимания, что возможностей вокруг словно действительно становится меньше.
Страх постепенно превращается в границу, если различие между условием и ожиданием остаётся неясным. Опыт неудачного шага может превратиться во внутреннее правило, которое переживёт сам запрет.
Ограничения процесса или страх наказания мешают проявлять инициативу. Часть правил может существовать только в пересказах. За словами «здесь так нельзя» иногда обнаруживается привычка коллег, у которой нет официального основания.
Финансовые или жилищные ограничения кажутся сплошными, хотя отдельное условие может быть гибким. Даже когда бюджет или договор сильно ограничивают выбор, одно условие всё ещё может допускать изменение.
Связь сужает выбор, если одна или обе стороны заранее считают разговор о границах невозможным. Молчаливая уверенность, что любая просьба приведёт к ссоре, удерживает человека от выяснения, что ему доступно сегодня.
Сильное чувство скованности может сохраняться даже в моменты, когда срочного действия не требуется. Телесная скованность бывает ощутима даже в спокойной комнате, где никто не требует принимать решение.
Проверка одного предполагаемого ограничения возвращает информацию о доступном выборе. Проверка узкого правила показывает, какая часть ограничения действительно действует.
Чувство беспомощности заставляет отказываться от маленьких возможностей раньше их проверки. Когда любое действие представляется бесполезным, человек теряет возможность проверить даже самый осторожный вариант.
Скованность начинает слабеть, когда становятся видны доступные ходы, или страх углубляется без новой информации. Страх ослабевает, если впервые получилось сделать небольшой ход и увидеть, что именно произошло.
С Дьяволом заметна цена зависимости, с Тузом Мечей точная формулировка помогает вскрыть ложное ограничение. С Императором границы могут быть внешними и формальными. С Луной часть их становится страшнее из-за догадок.
Тот, кто стоит между клинками с завязанными глазами. Человек с повязкой ощущает клинки совсем рядом и пока не знает, где между ними достаточно места.
Карта заметна по уверенности в запрете, у которого никто не может назвать источник. Карту выдаёт запрет, который все пересказывают, но никто не может связать с конкретным правилом.
Прежние запреты или опыт неудачных попыток сформировали нынешнее ощущение, что выбор закрыт. Опыт реальных запретов или неудачных попыток мог стать причиной того, что выбор кажется закрытым сейчас.
Реальные рамки усиливаются страхом последствий. Часть доступного пространства пока не видна. Часть рамок настоящая, и страх делает их ещё теснее. Доступный проход пока трудно увидеть.
Может проясниться различие между настоящим запретом и привычным ожиданием запрета, открывая небольшой выход. Может выясниться, что одно ограничение давно потеряло власть или было понято слишком широко.

swords-nine
Девятка Мечей описывает тревожные мысли, которые ходят по кругу. В тишине худший сценарий кажется особенно убедительным. Его сила может быть больше того, что о ситуации известно.
Размышления повторяются и становятся тяжелее при отсутствии новых сведений. Значительная часть нагрузки находится в ожидании. Человек ещё ничего нового не узнал, но за час успел пережить последствия нескольких воображаемых исходов.
Мысленный круг соединяет страх, вину и попытки предугадать худшее. Отвлечься от него нелегко. Вина за прошлое и страх будущего переплетаются, поэтому трудно дослушать даже собственную мысль.
Чёткая граница между переживанием и событием возвращает тревоге её реальный масштаб. Чувство реально и заслуживает внимания, хотя самая страшная догадка по-прежнему остаётся догадкой.
Страх ошибки продолжает работу после её окончания. Требования могут казаться строже, чем были предъявлены. Обычная правка может вечером казаться угрозой всей работе, если ожидания руководителя остались неясны.
Ночные опасения о деньгах или жилье усиливаются, если суммы, сроки и условия остаются смутными. Тревога о расходах легко растёт в темноте, пока реальные суммы и сроки приходится удерживать в голове.
Страх потери ведёт к мысленным диалогам и чтению намерений, пока реального разговора нет. При страхе разлуки человек может провести долгий разговор мысленно, хотя другой о нём даже не подозревает.
Образ карты связан с напряжением в тишине и трудностью переключить внимание на отдых. После напряжённого дня тишина иногда усиливает мысли в ту минуту, когда хочется уснуть.
Один проверяемый факт помогает дать тревожной мысли её реальный вес. Один установленный факт даёт мыслям границу, после которой начинается предположение.
Повторение страшного сценария делает его привычным и потому субъективно убедительным. Чем привычнее становится страшный сценарий, тем проще перепутать узнаваемость с вероятностью.
Тревога теряет силу при поддержке или уходит глубже, становясь менее заметной для окружающих. Можно начать говорить об этом с кем-то или, напротив, скрывать тревогу всё лучше, хотя легче от этого не становится.
С Луной неопределённость усиливает страхи, с Четвёркой Мечей на первый план выходит возможность передышки. С Восьмёркой Мечей тревога уменьшает ощущение выбора, а с Четвёркой Мечей появляется пространство передохнуть.
Бодрствующий среди ночных мыслей. Бодрствующий ночью остался наедине с мыслями, которые днём терялись за занятиями.
Разница между вечером и утром бывает здесь показательнее разницы между двумя объяснениями. Утром та же подробность нередко выглядит менее убедительной, хотя ни сама подробность, ни факты не поменялись.
Предыдущий тревожный опыт усилил ожидание плохого исхода и влияет на трактовку сегодняшних сигналов. Тревожный прежний опыт мог усилить ожидание, что любой неопределённый исход повторит худшее из случившегося.
Сейчас страхи и мысленные повторы несут значительную часть нагрузки, пока фактов о причине мало. Ожидание приносит много напряжения. Пока новых сведений мало, заметную часть картины составляют возвращающиеся мысли.
Если неопределённость сохранится, тревога может усилиться. Конкретные сведения способны изменить масштаб ожиданий. При сохранении неопределённости мысли могут продолжить ходить по кругу. Конкретный ответ способен изменить их масштаб.

swords-ten
Десятка Мечей отмечает болезненный предел. Прежнюю борьбу больше нечем поддерживать. Конец может принести облегчение, даже если к нему всё ещё трудно привыкнуть.
Напряжённый сюжет исчерпал пространство для продолжения в прежнем виде. Ясность конца приносит и боль, и возможность остановиться. С окончанием тяжёлого дела появляется возможность перестать ждать нового витка той же проблемы.
Есть усталость от борьбы и ощущение, что ресурсы на неё закончились. Выглядит так, словно человек больше не готов тратить и вечер на то, что занимало у него каждый предыдущий.
Признание предела освобождает от обязанности доказывать жизнеспособность исчерпанного дела. Признание предела меняет вопрос с «как это спасти» на «что действительно остаётся после конца».
Проект или конфликт дошёл до ясного финала. Попытка немедленно продолжить прежнее вернёт уже знакомое истощение. Закрытый проект бывает разумно разобрать по частям, чтобы сохранить результат, пригодный для других задач.
Расход или бытовой сценарий достиг предела, после которого требуется свернуть нагрузку и восстановить резерв. Когда прежние расходы исчерпали запас, дальнейшие решения становятся проще после остановки постоянных утечек.
Связь или спор не могут продолжаться как раньше. Главное различие проходит между завершением и его признанием. Разговор перестаёт крутиться вокруг возвращения к привычному, хотя у людей ещё может оставаться много чувств по его поводу.
Может ощущаться сильная усталость, которая становится заметна после прекращения борьбы. Усталость способна ощущаться сильнее после финиша, когда уже не требуется каждый день собираться через силу.
Посильное закрытие одного оставшегося обязательства даёт концу практическую форму. Понятное завершение одного оставшегося обязательства освобождает внимание на обычное восстановление.
Последняя попытка спасти исчерпанный этап затягивает восстановление. Попытка спасти всё ещё раз оставляет человека в той же нагрузке при отсутствии прежнего запаса сил.
Внутренне всё уже закончилось, а последствия ещё требуют разбора. Понемногу могут возвращаться силы. Можно перестать возвращаться к причине завершения каждый день, хотя её практические последствия никуда пока не делись.
Со Смертью усиливается необратимость перемены, со Звездой видна опора после окончания кризиса. Со Звездой конец оставляет видимый ориентир, а с Миром итог легче признать завершённым.
Упавший путник на границе рассвета. Путник уже упал. Свет на горизонте обозначает время, которое начнётся, когда не нужно будет подниматься ради той же борьбы.
Иногда признак этой карты слышен в том, как человек впервые описывает конец в прошедшем времени. У участников уже нет сил возвращаться к спору о продолжении.
Трудный этап достиг предела и оставил нынешней ситуации необходимость восстановить силы и опоры. Причина нынешней усталости может лежать в давнем конфликте, который пришлось довести до последнего возможного рубежа.
Продолжение прежней борьбы становится невозможным, и конец уже определяет доступные решения. Продолжение по-старому уже упирается в предел. Нынешние решения складываются вокруг окончания этапа и последствий.
Может наступить ясный финал напряжённого сюжета, после которого станет возможным восстановление. Может состояться окончательное закрытие тяжёлого обязательства, после которого на обычные дела начнут возвращаться силы.

swords-page
Паж Мечей замечает детали и задаёт вопросы. Любопытство ведёт к важным сведениям. Догадка становится полезной после проверки.
Значение ситуации раскрывается через подробности и источники. Любопытство способно вывести к важному, пока отличает факт от слуха. За одной странной мелочью может оказаться новое объяснение, если выяснить, откуда о ней известно.
Мысли быстрые и цепкие. Многое хочется спросить, а чужая неопределённость вызывает нетерпение. Мысли бегут от вопроса к вопросу, особенно когда окружающие отвечают слишком расплывчато.
Зрелый вопрос оставляет возможность получить ответ, который изменит первоначальную догадку. Открытый вопрос ценен именно возможностью услышать ответ, которого не предполагали.
Подходят исследование, проверка гипотез и обучение через короткие уточняющие вопросы. Проверка первого источника помогает не дать техническому спору вырасти из пересказа чужих слов.
Надёжность предложения о покупке или жилье раскрывается через мелкий шрифт, историю и сравнение условий. История предложения и мелкие условия аренды бывают полезнее уверенного тона в объявлении.
Любопытство помогает узнать другого, пока не превращается в постоянную проверку намерений. Точные и доброжелательные вопросы помогают узнаванию, пока они не превращаются в постоянную проверку.
Поток сведений бодрит внимание, а привычка следить за всем одновременно быстро его рассыпает. Частые сообщения поддерживают бодрость, но заснуть после дня, полного несвязанных сведений, бывает трудно.
Проверка одного важного утверждения у первоисточника убирает целую цепочку догадок. Один конкретный вопрос тому, кто действительно там был, убирает много косвенных версий.
Сбор слухов создаёт уверенность в осведомлённости и отодвигает прямой вопрос. Любопытство становится шумом, если собираются новые пересказы, а первый источник так никто и не спросил.
Наблюдение становится подозрительностью, либо интерес затухает раньше первой проверки. Подозрительность заставляет заранее читать любой ответ как признак того, чего человек ждал встретить.
С Тузом Мечей вопрос ведёт к ясной формулировке, с Семёркой Мечей важна полнота открытых сведений. С Жрицей вопрос помогает исследовать смутное впечатление. С Тузом Мечей проверка ведёт к ясной формулировке.
Дозорный, который учится читать ветер. Молодой дозорный замечает смену ветра, хотя ещё только учится отличать её от случайного порыва.
Самый простой вопрос иногда задаёт новичок, которому ещё никто не успел объяснить, почему это очевидно. Его уточнение может прояснить больше, чем долгий разговор о чужих мотивах.
Предыдущий вопрос или обнаруженная деталь изменили точку отсчёта для нынешнего разговора. Давно заданный вопрос или найденное сообщение могли изменить исходные сведения, которыми участники пользуются сейчас.
Любопытство и внимательное наблюдение помогают различить надёжные сведения среди множества версий. Многое можно выяснить по источникам и мелким несходствам. Главный ответ пока предстоит проверить.
Небольшая новость может дать повод проверить то, что до сих пор знали с чужих слов. Часто это выглядит скромно, например находится письмо, в котором нужное обещание сформулировано совсем иначе.

swords-knight
Рыцарь Мечей бросается действовать вслед за мыслью. Он пробивается через задержку благодаря скорости и прямоте. В спешке легко пропустить важное возражение.
Мысль быстро становится поступком. Прямота помогает прорваться через задержку, но у других мало времени отреагировать. Ответ уже готов и может изменить ход дела быстрее, чем остальные успеют сопоставить его со своими сведениями.
Чувствуется резкая собранность и уверенность в логике решения. Возражения воспринимаются как помеха. Ясность первого вывода даёт резкий подъём. Новые подробности в этот момент часто раздражают.
Острая мысль сохраняет точность, пока готова заметить сведения, которые не вписываются в первый вывод. Быстрый ум сохраняет точность, если у него остаётся место для сведений, меняющих ответ.
Полезен решительный ответ на ясную проблему, особенно в короткий срок. Смена курса труднее после публичного заявления. При горящем сроке прямое решение спасает время, пока проверено то условие, от которого зависит вся работа.
Срочность расходов или жилищного решения увеличивает цену одного неверного допущения. Срочная покупка даёт меньше времени увидеть расходы, которые завтра уже трудно будет отменить.
Резкий разговор может быстро прояснить позицию и одновременно задеть того, кого не успели выслушать. Откровенный разговор может быстро раскрыть позицию, а скорость не дать собеседнику закончить объяснение.
После умственного рывка может оставаться напряжение, даже если задача уже формально закрыта. Задача закрыта, но мысли всё ещё бегут дальше и продолжают разбирать случившееся.
Короткая проверка ключевого факта сохраняет скорость и удерживает решение от промаха. Проверка одного ключевого допущения занимает меньше времени, чем откат слишком стремительного решения.
Желание ответить первым вытесняет возможность услышать содержание возражения. Когда главное успеть ответить первым, возражение часто слышат только как помеху темпу.
Напор идёт в неверную сторону или сменяется остановкой из-за споров о первом решении. Первый резкий шаг может вынудить долго спорить о направлении вместо того, чтобы воспользоваться выигранными минутами.
С Колесницей скорость получает ясную цель, с Четвёркой Мечей заметна потребность в паузе перед ответом. С Восьмёркой Жезлов общий темп ещё выше. С Справедливостью быстрый вывод проходит проверку фактов.
Всадник, обгоняющий собственную мысль. Всадник замечает шум ветра раньше, чем видит, откуда пришёл новый поворот дороги.
Карта заметна по письму или заявлению, отправленному прежде, чем появились все ответы. Карта часто слышна в ответе, который хочется уточнить сразу после отправки.
Предыдущий быстрый вывод и действия вслед за ним создали условия нынешней спешки. Быстро принятое прежнее решение могло создать и нынешнее движение, и спешку, с которой теперь приходится его исправлять.
Решение принимается на ходу, а разница между точностью и скоростью сейчас особенно существенна. Действия следуют за выводами почти сразу. Одно пропущенное допущение может изменить курс.
Может начаться стремительное обсуждение или наступить срок, который заставит быстро занять позицию. Возможен резкий разговор или срок, который потребует быстро принять решение при неполной картине.

swords-queen
Королева Мечей говорит прямо и знает свои границы. Опыт помогает ей отделять главное от лишнего. Чувства при этом никуда не исчезают.
Опыт позволяет убрать лишнее и назвать границу без долгих оправданий. Решающую роль играет независимое суждение. Чёткая фраза способна закрыть долгий спор о том, чего человек действительно готов принять.
Человек внимателен к точности и неохотно раздаёт доверие авансом. Чувства присутствуют под строгой ясностью. Доверие приходит постепенно. Вежливость ценна, пока с её помощью не приходится скрывать смысл.
Различение защищает близость, если даёт назвать отдельность обоих людей. Ясность границ может уменьшить напряжение и дать обеим сторонам больше места оставаться собой.
Сильна в редактировании, независимой оценке и трудном разговоре о качестве работы. Независимая оценка полезна, когда нужно произнести то, что дружеские участники долго обходят из вежливости.
Понятные условия защищают собственные средства и дают возможность жить отдельно без неявного долга. Когда приходится делить расходы, яснее работают условия, в которых названо право каждой стороны.
Честность важнее привычной вежливости. Граница облегчает контакт там, где обе стороны её слышат. Одна честная просьба уточнить, как с человеком можно говорить, часто устраняет целую привычку взаимных обид.
Ощущение свободы приходит с ясным отказом, а длительная внутренняя суровость может утомлять. За ясным отказом может прийти облегчение, тогда как ежедневное ожидание подвоха тратит силы.
Одно точное условие позволяет высказать границу без оценки чужих намерений. Точное условие о своём участии обычно понятнее общего разговора о чужих намерениях.
Резкая проницательность становится испытанием для других, когда любой промах воспринимается как доказательство ненадёжности. Если любой промах объявляется признаком ненадёжности, люди начинают меньше говорить о реальных затруднениях.
Защита усиливается до холодности, либо человеку трудно высказать то, что он ясно видит. Защитная резкость иногда скрывает вопрос, который человек давно пытается задать из более уязвимого места.
С Королевой Кубков к точности добавляется эмпатия, со Справедливостью важнее общий стандарт. Со Справедливостью важна общая мера, с Жрицей ясно произносится то, что до этого считывалось лишь в тишине.
Знаток, поднявший клинок и оставивший ладонь открытой. Рука с клинком держит границу. Свободная ладонь даёт возможность честно ответить.
Замечается по тому, что один ясный отказ освобождает время и уменьшает взаимные претензии. Карта узнаётся по спокойному «мне это не подходит», после которого спор не приходится повторять.
Прежний трудный опыт сформировал ясное различение, на которое теперь опирается решение. Прошлый трудный разговор или обман могли научить человека яснее различать то, что для него допустимо.
Теперь важны точная оценка, личные границы и способность говорить о них спокойно. Оценка опирается на опыт, ясные слова и право самостоятельно устанавливать границы.
Может понадобиться честный разговор или независимое решение, которое прояснит пределы участия. Может понадобиться прямо обозначить предел участия или дать независимую оценку, которой прежде избегали.

swords-king
Король Мечей ищет решение, которое можно объяснить. Он сопоставляет факты и применяет ясное правило. Его авторитет зависит от готовности отвечать за вывод.
Ситуация нуждается в ясном принципе и человеке, готовом отвечать за вывод. Разум связывает подробности в последовательный порядок. У участников появляется способ проверить, откуда взялось решение и что могло бы его изменить.
Человек владеет аргументами и отстраняется от эмоционального давления. Чужой опыт может казаться недостаточно измеримым. Человек уверен в ходе мысли, хотя рядом есть люди, которым легче объяснить свой опыт через чувство.
Интеллектуальная власть полезна, пока допускает пересмотр правил под воздействием новых фактов. Правило остаётся полезным, пока оно может измениться при появлении сведений, которых раньше не было.
Силен в управлении через стандарты, экспертизу и объяснимые решения. Особенно важны прозрачные критерии. Королю подходят задачи, где решение по одному случаю создаст понятное правило для десятка следующих.
Сложная договорённость о деньгах или жилье выигрывает от точного разбора условий и роли каждого. Сложный раздел расходов или имущества проще обсудить, когда обе стороны увидели одинаковый список условий.
Партнёр ценит чёткие слова и обязательства. Открытое признание переживаний может даваться труднее объяснений. Партнёр может требовать точности и верности слову, но иногда близкому нужно сначала услышать, что его поняли.
Ясная последовательность мыслей приносит порядок, а постоянный анализ оставляет мало тишины. Ясный план освобождает внимание, когда не возникает новой необходимости разобрать каждое переживание по пунктам.
Формулировка основания решения и условия, при котором оно изменится, делает вывод доступным для проверки. Прямо сказать, на каком факте держится вывод, особенно полезно в разговоре, где у людей разная власть.
Уверенность в логике укрепляет вывод даже после того, как исчезло его фактическое основание. Спор о логике может стать ширмой, за которой уже давно никто не замечает изменившихся обстоятельств.
Эрудиция служит оправданию власти, либо нельзя принять решение из-за борьбы конкурирующих правил. Формально убедительное правило может служить давлению, если его применяет лишь одна сторона.
Со Справедливостью важна проверяемость вывода, с Королём Кубков логика получает эмоциональную опору. С Императором появляются и правило, и ответственный за порядок. С Королём Кубков решение легче обсуждать в напряжении.
Арбитр способен объяснить выбранное правило. По его ответу видно, какие обстоятельства он учёл и что изменило бы его решение.
В чтении его проще узнать по готовности отвечать за критерий, чем по уверенности тона. Авторитет заметен по готовности назвать обстоятельство, которое изменило бы его мнение.
Прежнее обоснованное решение или установленный стандарт до сих пор задают порядок действий. Ранее установленное правило или важное решение могли дать нынешним действиям понятный порядок.
Сейчас определяющую роль играют факты, непротиворечивое правило и ответственность за его применение. Спор сейчас можно разложить по основаниям. Дальнейшее многое зависит от того, кто готов отвечать за применение правила.
Может укрепиться власть ясного решения или появиться эксперт, который поможет разложить вопрос по основаниям. Может понадобиться твёрдое решение или помощь человека, способного объяснить, почему принято именно оно.

pentacles-ace
Туз Пентаклей приносит возможность, которую можно взять в руки. Появляются время, инструмент или предложение. От первой пробы зависит, во что вырастет этот шанс.
В распоряжении появляется время, инструмент, предложение или место для работы. Его ценность раскрывается в применении. От общей мечты это отличается тем, что один шаг уже можно сделать известным способом и по понятной цене.
Появляется уверенность от того, что у идеи есть ощутимая опора. Замысел перестаёт быть отвлечённым. Больше уверенности приносит не обещание, а видимое средство приступить к делу.
Новое становится реальным через предмет и повторяемое действие, которые можно включить в повседневность. После первого результата человеку проще понять, подходит ли ему то, что прежде было интересно только на словах.
Подходит для первого заказа, оплачиваемой пробы или начала практического обучения с доступным инструментом. Небольшой оплаченный заказ может дать образец будущей работы и реальное представление о спросе.
Возникла конкретная возможность вложить ресурс, изменить быт или получить место. Её условия пока только предстоит оценить. Свободная комната, небольшой запас или доступный инструмент помогают оценить вариант без спешки.
Доверие зарождается через выполнимое обещание, конкретную помощь или время, действительно предоставленное другому. Отношения начинаются с вещи, которой можно доверять на практике, например с простого обещания прийти вовремя.
Телесное ощущение опоры может приходить из простого занятия с видимым результатом. Работа с осязаемым результатом может успокоить, особенно если остальной день прошёл среди неопределённых разговоров.
Небольшой опыт с доступным ресурсом показывает, во что он способен вырасти. Выделенная пробная сумма или час работы позволяют оценить пользу до крупного вложения.
Желание немедленной отдачи заставляет недооценить время, нужное для роста. Если от первого посева ожидать полного урожая, легко решить, что дело исчерпано раньше времени.
Ресурс задерживается, оказывается менее доступным, чем казалось, или остаётся без применения. Ресурс как будто есть, но его нельзя использовать без дополнительного условия, которое пока не обеспечено.
С Магом инструмент встречает умение, с Семёркой Пентаклей результат раскрывается как долгосрочный вклад. С Пажом Пентаклей возможность даёт материал для учёбы, а с Восьмёркой Пентаклей может стать регулярной практикой.
Садовник, получивший семя. Семя уже у садовника. Он знает, что оно подойдёт только для той земли, в которую сможет его посадить.
Важен конкретный предмет, договор или отрезок времени, которых не было в распоряжении раньше. Полезно различать предложение о вещи и возможность действительно начать ею пользоваться.
Прежний ресурс или практическое предложение создали действующую основу нынешней возможности. Нынешняя работа могла вырасти из небольшого ресурса, доступ к которому когда-то получили впервые.
Сейчас замысел обеспечен хотя бы одним конкретным средством и способен перейти к пробе. У начинания уже есть материальная основа, хотя её ценность пока видна только в пределах первой пробы.
Возможны новое дело, предложение или материальная опора, которая даст первый практический результат. Может появиться предложение, небольшой заказ или место, благодаря которому идея станет осуществимой.

pentacles-two
Двойка Пентаклей помогает справляться с несколькими делами. Сроки и расходы приходится переставлять по ходу. Баланс держится, пока есть запас для манёвра.
Несколько обязанностей удерживаются в движении. Удобный ритм помогает дать каждой задаче своё время. Одна задача движется, пока другая ждёт. Порядок всё время зависит от мелких перемен в нагрузке.
Человек ловко перестраивается, но внимание утомляется от частой смены задач. Человек успевает переключаться и может выглядеть беззаботно, хотя к концу дня вниманию уже трудно собраться.
Равновесие живёт в смене нагрузок и опор, пока есть свобода менять их порядок. Баланс хорошо служит до тех пор, пока перестановка не стала отдельным делом на каждый вечер.
Проекты или смены приходится согласовывать в одном графике. Полезно видеть реальную цену переключения. Две работы могут ладить при разведённых сроках, пока обе не потребуют неожиданно заняться ими одновременно.
Поступления и расходы имеют разные сроки. Быт требует манёвра между несколькими обязательными тратами. При неровном доходе даже небольшая разница между датой поступления и сроком платежа определяет весь распорядок.
Занятость проверяет способность сохранять контакт без соревнования за место в расписании. Встречи могут оставаться важными для обоих, хотя договориться о времени сложнее, чем раньше.
Чередование дел бодрит, пока в графике сохраняются промежутки для спокойного внимания. Смена дел даёт ощущение движения, а при плотном графике обычная еда и сон могут незаметно сдвигаться.
Перенос одной задачи способен освободить непрерывное время на всё, что требует сосредоточения. Один час без переключений помогает понять, какая задача действительно требовала всей этой беготни.
Ловкость маскирует перегрузку, пока обе стороны баланса продолжают набирать вес. Временная ловкость скрывает, что пустых мест в расписании больше нет.
Текущий ритм распадается или упрощается вслед за отказом от части задач. Расписание может рассыпаться после одного нового обязательства или стать свободнее, если часть нагрузки отпадёт.
С Умеренностью важен устойчивый темп, с Десяткой Жезлов гибкость рискует стать обслуживанием перегруза. С Восьмёркой Жезлов темп растёт, и необходимость быстро менять порядок ощущается сильнее.
Жонглёр, подстраивающийся под качку. Жонглёр ловит один предмет и одновременно следит, где сейчас второй.
Карта заметна, когда расписание удалось сохранить только за счёт постоянных мелких перестановок. Признак карты хорошо виден в календаре, где ничего крупного не сорвалось, но почти всё передвигали дважды.
Прежняя привычка держать несколько дел одновременно привела к нынешнему гибкому, но напряжённому ритму. Привычка совмещать несколько дел могла помочь сохранить нынешние возможности и сделать распорядок напряжённым.
Сейчас приходится перераспределять время и средства между задачами с разными сроками. Время и деньги приходится делить между задачами с разными сроками. Часть работы уже зависит от удачных перестановок.
Может потребоваться новый порядок чередования дел, если нагрузка или поступления снова изменятся. Новые сроки могут заставить по-другому распределить нагрузку или освободить место после окончания одного из дел.

pentacles-three
Тройка Пентаклей показывает работу нескольких мастеров. Каждый умеет что-то своё. Результат зависит от того, одинаково ли они понимают, что делают вместе.
Дело приобретает форму, когда навыки нескольких людей сходятся вокруг понятного результата. Смысл становится виден над общим черновиком, где замечание одного помогает другому улучшить собственную часть.
Человек готов учиться у чужого взгляда и показывать работу в процессе, сохраняя гордость за ремесло. В работе есть и гордость за умение, и готовность услышать замечание прежде, чем всё окончательно готово.
Умение становится частью общего дела через обратную связь и ясное признание вкладов. Способность показать незавершённое делает личное ремесло полезным для общего результата.
Сильна там, где нужно согласовать чертёж, показать черновик или учиться у более опытного коллеги. Совместный взгляд на первый образец помогает понять, какую деталь каждая профессия считала само собой разумеющейся.
Ремонт, покупка или обустройство зависят от работы мастеров и согласованного представления о результате. При ремонте качество зависит от общего понимания задачи, ещё до того как мастера приступят каждый к своей части.
Повседневная близость крепнет через дело, где каждый может внести вклад по своим навыкам. Совместное дело сближает, когда один умеет сделать то, чего не умеет другой, и оба видят вклад партнёра.
Посильная конкретная работа с откликом других даёт чувство включённости и полезности. Работа с понятным итогом может давать удовлетворение даже после физической усталости.
Показ черновика и один вопрос о качестве делают следующее улучшение понятным всей команде. Чертёж или черновик даёт конкретное место, где можно обсуждать качество без оценок человека.
Работа распадается на части, если у людей есть навыки, но нет общей меры хорошего результата. Мастера могут прекрасно выполнить отдельные части и только на сборке обнаружить, что они не подходят друг к другу.
Вклад не различим, навыки используются невпопад или обратная связь приходит слишком поздно. Обратная связь приходит последней, когда ошибку уже трудно исправить без переделки всей работы.
С Иерофантом ремесло передаётся через обучение, с Восьмёркой Пентаклей усиливается индивидуальная практика. С Тузом Мечей появляется точный критерий качества. С Императором становятся яснее роли.
Мастера над общим чертежом. Мастера стоят над одним чертежом и видят разные подробности, которые понадобятся для общего здания.
Влияние карты видно по улучшению, которое никто из участников не придумал бы в одиночку. Настоящее сотрудничество заметно по улучшению, которое возникло между двумя предложениями.
Прежняя совместная работа или наставничество заложили навык и взаимное понимание, доступные теперь. Прежнее ремесло или сотрудничество могли дать людям общий язык, пригодный для нынешней работы.
Результат зависит от согласования вкладов и способности учиться прямо по ходу работы. Навыки уже есть. На результате сейчас сказывается то, насколько хорошо идут обсуждение и согласование частей.
Может сложиться продуктивная команда или появиться обратная связь, которая ощутимо улучшит качество. Может сложиться сотрудничество, в котором своевременное замечание заметно изменит качество работы.

pentacles-four
Четвёрка Пентаклей держится за накопленное. Запас даёт спокойствие, а потеря кажется слишком дорогой. Иногда из-за осторожности трудно пользоваться тем, что удалось сохранить.
Устойчивость поддерживается удержанием накопленного. Важна граница, после которой защита мешает использовать сам ресурс. Предложение изменить порядок может вызвать сопротивление, даже если накопленного уже хватает для небольшой перемены.
Чувство покоя связано с возможностью знать, чем человек владеет и что может потерять. На вопрос о расходе человек сначала думает о том, сколько останется, и лишь потом о том, что может получить.
Сбережение даёт свободу, пока возможность расстаться с частью запаса остаётся реальной. Сбережения дают свободу, если с ними действительно можно что-то сделать при подходящих условиях.
Надёжность процессов держится на бережном учёте, но слишком плотный контроль затрудняет изменения. В работе понятный учёт защищает от потерь, а постоянное согласование даже мелочей заставляет людей избегать простых поправок.
Деньги, вещи или жилище охраняются как основа безопасности. Новый расход проверяет реальную достаточность запаса. Деньги на ремонт уже отложены, но решение воспользоваться ими каждый раз кажется слишком рискованным.
Сохранение привычного уклада защищает отношения и может закрывать их для изменений или щедрости. Привычный быт защищает договорённость, пока появление у другого новых нужд не приходится воспринимать как угрозу всему дому.
Опора на знакомые вещи успокаивает, а необходимость всё удерживать создаёт постоянное напряжение. Знакомое место успокаивает. От мысли, что любое изменение способно нарушить его порядок, покой может быстро уйти.
Названный предел пробных трат позволяет использовать часть ресурса, сохраняя нужный запас. Заранее выбранный запас даёт простую границу, в пределах которой часть средств можно использовать спокойно.
Страх потерь лишает пользы то, что старательно сохраняли. Страх потерь превращает сохранённый ресурс в то, к чему нельзя притрагиваться даже по его прямому назначению.
Запас открывается для разумного использования или уменьшается быстрее ожидаемого после долгого удержания. Лишнее удержание может ослабеть, если видна цена бездействия. Иногда траты происходят резко после долгого отказа ими заниматься.
С Императором контроль получает ясные правила, с Дьяволом особенно заметна привязанность к безопасности. С Семёркой Пентаклей возникает выбор, где разумнее держать запас и где он способен принести отдачу.
Хранитель запертого сундука. Хранитель так привык сидеть у сундука, что редко задумывается, для какого случая его когда-то наполнили.
Узнаётся по вещи, на которую годами копили, но которой страшно начать пользоваться. Карта узнаётся по вещи, на которую долго копили и которой теперь боятся пользоваться.
Прежнее накопление или страх потери создали нынешнюю материальную опору и способ её защищать. Привычка сохранять запас или пережитая нехватка могли создать нынешнее ощущение, что безопасность зависит от контроля.
Сохранять достигнутое сейчас важнее расширения, хотя удержание занимает часть доступных сил. Положение держится на сохранении того, что есть. Сам контроль уже занимает часть сил, доступных для перемен.
Может возникнуть вопрос, какую долю накопленного сохранить и какую привести в движение. Может стать актуальным выбор, где оставить неприкосновенный запас и каким ресурсом уже можно воспользоваться.

pentacles-five
Пятёрка Пентаклей показывает время нехватки. Трудность становится тяжелее, когда кажется, что с ней приходится справляться одному. Помощь иногда ближе, чем видно из этого положения.
При ограниченных средствах даже обычная вещь может требовать выбора, который остальным не приходится делать. Так бывает, когда нужно решить, оплатить ли дорогу или оставить деньги на ужин. Нехватка бывает особенно тяжёлой, если человек чувствует себя исключённым из привычного круга.
Стыд или отчуждение осложняют просьбу о поддержке. Внимание сосредоточено на ближайших нуждах. Сложнее всего бывает произнести простую просьбу, если человек успел решить, что его трудность сочтут собственной ошибкой.
Иногда только в трудный день становится ясно, насколько многое держалось на других людях. Образ освещённого окна рядом с холодной улицей показывает, как много может значить возможность попросить тепла и быть услышанным.
Перерыв в работе или нехватка инструментов усиливают неравенство ресурсов. Доступ к совместной поддержке особенно важен. Работу затрудняет отсутствие простого инструмента, который у соседней команды считается повседневной вещью.
Бюджет или жильё под давлением. Ценность имеет конкретная, доступная форма содействия. Небольшой временный запас или доступная комната иногда имеют больше значения, чем обещание большой помощи потом.
Пара может сблизиться вокруг общей заботы или отдалиться, если трудности остаются невысказанными. Двое могут сблизиться, если обсуждают трудность прямо. Молчание оставляет каждого один на один со своей версией происходящего.
Ощущения холода, усталости или оторванности подчёркивают потребность в базовом комфорте. Уставшему человеку может быть особенно ощутимо тепло, сухая одежда или возможность присесть в знакомом месте.
Конкретная просьба даёт другому возможность ответить выполнимым жестом. Подвезти домой или одолжить инструмент проще, когда понятно, какая именно помощь нужна.
Стыд закрепляет изоляцию именно в период, когда собственных ресурсов меньше всего. Стыд убеждает человека обходить двери, за которыми кто-то мог бы отозваться.
Помощь становится доступнее или нехватка уходит из поля зрения окружающих, продолжая ощущаться человеком. Помощь может наконец стать доступной, хотя бывают ситуации, где люди видят лишь то, как умело человек прячет нехватку.
С Шестёркой Пентаклей имеет значение доступ к помощи и её условия. Со Звездой уязвимость ещё остаётся, но уже виден человек, место или небольшой запас, на который можно опереться.
Путник за порогом тёплого дома. Снаружи путнику холодно, а чужое тепло видно совсем рядом. Доступ к нему ещё нужно найти.
Часто проявляется не в размере нехватки, а в ощущении, что с ней приходится справляться отдельно от всех. О нехватке особенно ясно говорит привычка заранее отказываться от обычных вещей, которые пришлось бы просить у других.
Прежняя потеря ресурсов или опыт оставленности повлияли на чувство безопасности в нынешних условиях. Ранняя потеря средств или поддержки могла повлиять и на нынешние возможности, и на готовность просить о помощи.
Ресурсов сейчас мало, и обычные дела требуют лишних решений. Ощущение, что рядом никого нет, может сделать даже знакомый путь к помощи менее заметным.
Может стать доступна помощь в ближайшем деле, например с проездом, вещью или временным местом. Если станет понятна конкретная потребность, окружающим может быть проще предложить то, что они действительно могут дать.

pentacles-six
Шестёрка Пентаклей говорит об обмене и помощи. У сторон разные возможности, и они могут поддержать друг друга. Ясные условия сохраняют свободу принять или отказаться.
Ресурс переходит от того, у кого он сейчас есть, к тому, кому он нужнее. Важны условия и разница в возможностях сторон. Дар, одолжение или перераспределение можно оценить по тому, что получатель должен будет сделать после него.
Готовность делиться или принять поддержку соседствует с вопросом о справедливости и долге. Согласие принять помощь бывает лёгким, пока человеку понятно, какую меру участия от него ожидают.
Щедрость сохраняет достоинство, когда участие можно принять свободно и с ясными условиями. Поддержка уважает другого, если он может сам назвать свою нужду и решить, принять ли предложенное.
Перераспределение нагрузки, наставничество или доступ к фондам способны вернуть команде рабочий баланс. Один опытный коллега может разгрузить новичка в точном месте, где тому не хватает доступа или знания.
Значимы условия займа, раздела трат или поддержки с жильём. Вежливость не заменяет понимания обязательств. Оговорённый срок возврата и понятный размер помощи убирают разные представления о долге.
Помощь укрепляет доверие, если за ней нет скрытого ожидания, что отныне другой обязан соглашаться. Щедрый человек может ждать, что другой станет соглашаться чаще. Доверие держится лучше, когда это ожидание можно обсудить.
Помощь снимает часть бытового напряжения, хотя привычному дарителю самому может понадобиться пауза. Получателю иногда легче оценить поддержку спустя время, когда снова освободилось место для отдыха.
Разговор об ожиданиях до передачи ресурса помогает сохранить и помощь, и свободу сторон. Одно сказанное заранее условие помогает различить подарок, заём и услугу в обмен на другую.
Неравный обмен выглядит добровольным, хотя благодарность постепенно превращается в обязательство. Неявное обязательство может постепенно поглощать свободу, которую помощь сначала дала.
Помощь даётся выборочно или становится инструментом контроля, либо прежний дисбаланс начинает исправляться. Даритель начинает распоряжаться решениями получателя или, наоборот, обе стороны наконец пересматривают неравные условия.
Со Справедливостью важна мера обмена, с Пятёркой Пентаклей виднее реальные последствия доступа к ресурсам. С Двойкой Кубков видна взаимность, а с Дьяволом важнее спросить, какую свободу отдали за поддержку.
Тот, кто делит ресурс у весов. Тот, кто делит ресурс, решает и кому он достанется, и что будет считаться справедливой долей.
Карта раскрывается в момент, когда становится понятно, чего, кроме самой вещи, ждут от получателя. Смысл обмена проясняется, когда стороны одинаково могут назвать, что останется после передачи.
Предыдущая помощь или распределение ресурсов определили нынешнюю взаимность и чувство долга. Прежняя поддержка или спор о её цене могли определить, насколько свободно человек принимает участие теперь.
Ресурс можно перераспределить, но отношения зависят от того, ясны ли условия обеим сторонам. Ресурсы можно перераспределить, и качество обмена сейчас зависит от того, что обе стороны понимают под помощью.
Может состояться обмен или появиться поддержка, которая изменит баланс возможностей. Может возникнуть обмен, который изменит возможности участников и позволит пересмотреть прежнее равновесие.

pentacles-seven
Семёрка Пентаклей появляется после долгих усилий. Первые плоды видны, но урожай ещё не собран. Пора понять, чего стоит дальнейшее ожидание.
Основная работа проделана, а дальнейшая отдача пока не ясна. Это подходящее время соотнести рост с потраченными силами. Уже есть с чем сравнить первые надежды, хотя весь результат пока рано считать окончательным.
Терпение соседствует с сомнением, стоило ли вкладываться именно сюда. Напряжение рождается из желания понять, имело ли смысл тратить столько времени.
Зрелое ожидание различает медленную жизнеспособность и инерцию уже потраченного усилия. Долгое ожидание полезно, когда есть реальное изменение, по которому можно судить о росте.
У проекта есть промежуточные результаты для проверки. Оценка может подтвердить курс или показать необходимость изменить масштаб. Промежуточный отчёт может показать маленький, но устойчивый эффект, который не виден в крупной цифре результата.
Вложения, ремонт или накопление оцениваются по фактической отдаче и времени до результата. При ремонте бывает полезно сравнить цену оставшихся работ с тем, сколько дом выигрывает от их завершения.
Связь требует времени, а качество вклада можно увидеть по тому, что выросло за период ожидания. После нескольких месяцев взаимных усилий уже видно, какие привычки между людьми действительно изменились.
Долгий процесс способен утомлять отсутствием видимого отклика, даже если темп объективно нормален. Ожидание без видимого ответа утомляет, даже если сама работа шла вполне посильным темпом.
Один конкретный показатель и дата его оценки превращают ожидание в осмысленный этап. Отдельная дата и простой наблюдаемый признак помогают проверить результат там, где невозможно его ускорить.
Прежние вложения удерживают в деле дольше, чем оправдывает его текущая отдача. Слишком легко продолжать лишь потому, что переключение означало бы признать прежние затраты.
Терпение истощается, либо медленное развитие ошибочно принимают за окончательную неудачу. Нетерпение может заставить прекратить работу как раз перед первым результатом. Бывает и так, что ждать действительно уже нечего.
С Императрицей рост поддержан средой, с Колесом Фортуны в оценке важен внешний цикл. С Восьмёркой Пентаклей важно ещё раз осмыслить качество практики, а с Императрицей видно, в каких условиях сделанное растёт.
Садовник, глядящий на ещё не собранный урожай. Садовник смотрит на ветви, стараясь понять, чего уже достаточно и сколько им ещё нужно времени.
Карта узнаётся по вопросу, достаточно ли выросло за время, когда результат нельзя было ускорить. Карта чаще заметна в середине долгого дела, когда уже есть результат, но вопрос о продолжении остался открытым.
Регулярные прежние вложения дают нынешний промежуточный результат и объясняют ожидание большей отдачи. Прежние вложения могли дать нынешний промежуточный плод и объяснить, почему от него так много ждут.
Сейчас наступил момент оценки уже проделанного и цены дальнейшего ожидания. Наступает проверка того, что уже выросло, на фоне реальной цены ещё одного отрезка ожидания.
По первым плодам можно будет судить о вложениях точнее. С дальнейшим ростом может проясниться, какие вложения созрели для отдачи и куда разумнее направить силы потом.

pentacles-eight
Восьмёрка Пентаклей показывает, как растёт мастерство. Внимательные повторы постепенно меняют качество. Результат виден в деталях, которые раньше не удавались.
Результат складывается из серии внимательных повторов. Следы прогресса заметнее в качестве, чем в масштабе. Улучшение становится заметно после сравнения первых и последних образцов, хотя каждый новый шаг кажется маленьким.
Человек погружён в ремесло и получает удовольствие от заметной точности, хотя мелкие ошибки могут раздражать. Человек может с удовольствием часами разбирать один и тот же приём, пока различия остаются для него видимыми.
Мастерство развивается, когда повторение сохраняет внимание и каждый раз чуть меняет способ работы. Осмысленный повтор помогает, когда внимание остаётся на том, что изменилось с предыдущей попытки.
Полезны учебные образцы, стажировка и обратная связь по конкретному приёму. Способность растёт с объёмом осмысленной практики. Показать мастеру одно конкретное упражнение часто полезнее, чем просить общую оценку всего курса.
Регулярные небольшие доходы или бытовые улучшения складываются в ощутимую опору. Повторяемое бытовое улучшение или небольшой регулярный доход могут оказаться прочнее редкого заметного приобретения.
Близость улучшается через повторяемые усилия обоих, хотя одностороннее старание может стать рутиной. Доверие растёт через обычные поступки. Одна сторона может устать, если все повторы держатся лишь на её усилии.
Монотонное занятие успокаивает, если нагрузка посильна и в нём остаётся интерес к небольшим отличиям. Тихая ручная работа успокаивает, если при каждом повторе остаётся возможность услышать усталость и сделать остановку.
Осознанный повтор одного приёма с заметкой о результате делает следующий шаг понятнее. Повторить один приём и сравнить два результата проще, чем пытаться исправить весь способ работы сразу.
Перфекционизм заставляет полировать привычную деталь и избегать трудной части обучения. Мелкую удачную деталь иногда полируют снова, чтобы не подходить к тому, что действительно трудно.
Повторение стало механическим, либо спешка оставляет ошибки в основе будущего навыка. Стремясь закончить быстрее, человек может закрепить неверное движение и затем долго его переучивать.
С Тройкой Пентаклей практика получает отклик, со Звездой ей помогает дальний ориентир. С Иерофантом появляется наставник, который объяснит, что именно полезно замечать между повторами.
Подмастерье, сравнивающий очередной образец с первым. У подмастерья несколько похожих предметов. Он уже видит между ними разницу, незаметную случайному посетителю.
Влияние видно, когда вчерашнее трудное действие сегодня удаётся почти само. То, что раньше требовало всех сил, однажды получается спокойнее и точнее.
Постоянная прежняя практика дала навык, на котором держится нынешняя работа. Прежняя практика могла сделать доступным навык, без которого нынешняя работа занимала бы гораздо больше времени.
Внимание к повторяемым деталям уже повышает качество, хотя общий масштаб меняется медленно. Точные повторы уже меняют качество. Разницу можно заметить, например сравнив края двух деталей или время, за которое их удалось сделать.
Постепенная практика может дать уверенное мастерство и узнаваемый уровень качества. Если внимательную практику удастся продолжить, результат может стать ровнее, а навык ощутимо надёжнее.

pentacles-nine
Девятка Пентаклей показывает плоды собственного труда. Теперь ими можно пользоваться в своём ритме. Независимость ощущается по свободе распоряжаться обычным днём.
Человек может пользоваться результатом без немедленной необходимости что-то доказывать. Вложенное время стало свободой. Достаток заметен в том, что человек может отказаться от неудобной просьбы и не лишиться сразу всей устойчивости.
Есть удовлетворение от независимости и возможность выбирать собственный ритм. Удовольствие приносит возможность выбирать, когда работать и когда побыть с собой.
Плоды труда приобретают личную ценность, когда человек позволяет себе ими пользоваться. Самостоятельность становится живой, когда накопленное время и силы используют для своей жизни.
Опыт или завершённое дело дают больше свободы в выборе клиентов, расписания или способа работы. Заказчик или работник получает больше свободы выбора там, где уже не зависит от одного результата или договора.
Достаточный личный запас и освоенное пространство позволяют делать часть решений самостоятельно. Личный запас и знакомый домашний порядок дают возможность принять бытовое решение без чьего-то разрешения.
Личная устойчивость даёт свободу выбора связи. Уважение к самостоятельности укрепляет близость. Двум самостоятельным людям проще встречаться по желанию, пока независимость не становится причиной держать дистанцию любой ценой.
Покой связан с распоряжением своим временем, привычным комфортом и возможностью выбирать нагрузку. Покой чувствуется, когда хотя бы часть времени можно потратить по своему усмотрению без объяснений.
Время, которое можно посвятить пользованию уже созданным, помогает ощутить практический смысл накопленного. Использовать сделанное ради собственного удобства полезно так же, как было полезно когда-то его создать.
Охрана независимости отсекает предложения о сотрудничестве даже там, где оно не требует отказа от свободы. Боясь потерять независимость, человек может отказываться даже от той помощи, которая ничего у неё не отнимает.
Внешний комфорт не ощущается своим, либо его поддержание требует больше усилий, чем он возвращает. Со стороны есть комфорт, а изнутри всё время уходит на его содержание и защиту.
С Девяткой Кубков сильнее личное удовлетворение, с Десяткой Пентаклей самостоятельность встречается с общими обязательствами. С Миром плодами можно поделиться за пределами своей привычной среды, сохраняя за собой право выбирать.
Хозяйка, гуляющая в собственном саду. Сад уже вырос, и хозяйка может пройти по нему ради удовольствия, не беря с собой лопату.
Заметна по возможности менять расписание без немедленного ущерба делу. О достатке здесь говорит возможность отменить одну работу и не потерять обычный уклад.
Прежняя самостоятельная работа создала запас и свободу, которыми можно распоряжаться теперь. Прежняя работа в своём ритме могла дать сегодняшний запас, свободу решения и возможность выбирать участие.
Достаток и автономия позволяют выбирать свой темп и пользоваться уже достигнутым. Нынешнему положению свойственна самостоятельность. Особенно ясно она видна по тому, чем человек может распоряжаться без спешки.
Может укрепиться независимое положение или появиться доступ к плодам долгой работы. Может укрепиться свобода пользоваться результатом долгой работы и выбирать занятия на собственных условиях.

pentacles-ten
Десятка Пентаклей показывает общую опору, рассчитанную надолго. Это может быть дом, дело или семейный запас. Их устойчивость зависит от того, как люди ими пользуются и кому передают.
Ресурс существует дольше отдельного этапа или участника. Его устойчивость зависит от того, как он передаётся и поддерживается. Дело сохраняется, когда у следующих участников есть доступ и ясные правила, даже если создатели больше им не управляют.
Человек ощущает принадлежность к большему укладу и думает о последствиях дальше ближайшего дня. Принадлежность даёт спокойствие и заодно заставляет учитывать людей, которые будут жить с последствиями ещё долго.
Наследие живо, когда следующее поколение может пользоваться им и менять его. Наследие полезно, когда его можно унаследовать вместе со свободой менять устаревшие условия.
У зрелого дела надёжность проверяется передачей. Новому хозяину мастерской надо знать, кому звонить при поломке, кто отвечает за ключи и в какие дни можно принять чужой заказ.
Жильё, имущество, семейный бюджет или общее дело связывают интересы нескольких людей на долгий срок. Стоимость общей квартиры зависит и от того, кто отвечает за её сохранность, кто ей пользуется и как решается спор.
Семейные обстоятельства влияют на связь через правила принадлежности, обязанности и историю помощи. Поддержка семьи даёт опору, хотя старые ожидания могут менять то, насколько свободно пара принимает собственные решения.
Надёжный уклад даёт покой, пока в нём есть достаточно свободы для индивидуального ритма. В хорошем укладе есть место человеку, который отдыхает в другое время или ведёт жизнь иначе, чем старшие.
Понятное общее правило для будущего пользования ресурсом снижает число скрытых конфликтов. Доступные всем условия пользования помогают заранее заметить разницу между вкладом, правом и семейной привычкой.
Стремление сохранять наследие любой ценой закрывает разговор о том, кому оно служит сейчас. Охрана прежнего порядка становится тяжёлой, если его сохраняют в интересах людей, давно из него ушедших.
Общая структура ослабевает из-за спора о вкладе, доступе или праве менять давние правила. Спор о собственности, обязанностях или передаче дела способен ослабить даже внешне прочное устройство.
С Миром результат передаётся за границы первоначального круга, с Десяткой Кубков прочнее связь с чувством дома. С Четвёркой Жезлов общее место даёт повод собраться, с Десяткой Кубков теплее чувствуется личная принадлежность.
Общий двор нескольких поколений. В одном дворе живут люди разного возраста, и у каждого свой способ считать его домом.
Карта проявляется, когда вопрос звучит о том, кто сможет пользоваться плодами труда через много лет. Карту легко узнать по вопросу, кто сможет пользоваться созданным, когда нынешние хозяева уйдут.
Прежние семейные решения или общий накопленный ресурс задали устойчивую основу нынешнего уклада. Семейный выбор или сохранённый общий ресурс могли задать порядок, в котором люди живут и работают теперь.
Важен долгосрочный порядок владения, участия и передачи того, что создано вместе. Речь идёт о прочной системе участия. Её значение видно по тому, у кого есть доступ и кто поддерживает её каждый день.
Может сформироваться устойчивая материальная опора, от которой будут зависеть сразу несколько людей. Может появиться опора, которой будут пользоваться сразу несколько людей или которой предстоит перейти к следующему поколению.

pentacles-page
Паж Пентаклей учится на практике. Перед ним простой материал и понятная задача. Первый образец помогает увидеть, чему ещё предстоит научиться.
Появляется возможность попробовать навык на простом предмете или задаче. Знание постепенно становится материальным опытом. Воплотить короткое упражнение полезно, потому что реальная ошибка сразу показывает, где пока не хватает умения.
Есть терпеливый интерес к тому, как устроена вещь и почему один образец получается лучше другого. Новичок может долго рассматривать незаметную другим деталь и получать удовольствие от поиска её устройства.
Начало мастерства опирается на готовность долго видеть маленькую разницу между попытками. Когда человек сравнивает две свои попытки, знания впервые становятся опытом, который можно повторить.
Подходит для первого задания, стажировки и занятий, где полезнее один готовый образец, чем прочитанный курс. Пробное задание приносит больше пользы, если у новичка есть доступ к инструменту и один понятный пример.
Небольшой бюджет на обучение, материал или рабочее место может дать заметную отдачу. Недорогой урок или отдельное рабочее место помогают оценить интерес без покупки всего, что могло бы понадобиться потом.
Доверие проявляется через простые выполненные договорённости и готовность узнавать повседневность другого. Доверие набирается по маленьким выполненным обещаниям, особенно когда люди только знакомятся с бытом друг друга.
Предсказуемое занятие руками или ясно ограниченная задача помогают собрать внимание. Прикладное занятие руками помогает собрать мысли вокруг детали, которую видно и можно изменить.
Черновая попытка с одним доступным материалом показывает, чему именно стоит учиться. Черновой образец подсказывает следующий урок точнее, чем длинный список того, чему хотелось бы научиться за год.
Сбор принадлежностей даёт ощущение подготовки без самого опыта работы. Подготовка может нравиться сама по себе, пока времени на настоящий первый опыт так и не нашлось.
Новые знания остаются на бумаге, либо слишком сложный первый опыт отбивает интерес к навыку. Если задача для первой попытки слишком велика, легче решить, что навык не подходит, ещё не попробовав его простую часть.
С Пажом Жезлов идея получает материал, с Восьмёркой Пентаклей проба переходит в регулярную практику. С Магом ученик находит способ использовать доступный инструмент, а с Тройкой Пентаклей получает отзыв о результате.
Ученик, внимательно осматривающий образец. Ученик вертит первый образец в руках, пытаясь понять, где и как у него будет получаться лучше.
Карта заметна по искреннему интересу к элементарной детали, с которой начинается всё ремесло. О начале учёбы часто говорят самые простые вопросы, которые опытные люди перестали себе задавать.
Прежняя практическая проба или начальный урок дали материал, на котором строится нынешнее обучение. Прежняя первая проба или короткий урок могли дать начало навыку, который человек только теперь стал применять чаще.
Есть доступная задача, через которую навык можно впервые проверить в действии. Есть материал и доступная задача. Продвижение зависит от первой попытки, которую можно увидеть и разобрать.
Может появиться конкретное учебное задание или предложение, способное дать первый осязаемый опыт. Кто-то может предложить работу или занятие, из которого получится вынести первый ощутимый результат.

pentacles-knight
Рыцарь Пентаклей движется медленно и надёжно. Он делает обещанное даже в самый обычный день. Плоды становятся видны благодаря постоянству.
Движение медленное и предсказуемое. Посильное повторение даёт результат со временем. Если процесс требует регулярного ухода, успех во многом зависит от того, кто завтра снова вернётся к нему в срок.
Человек сосредоточен на том, что берётся выполнить. Незапланированный поворот требует времени для перестройки. Человек осторожно берёт новые обязательства, потому что мысленно уже прикидывает, как будет их выполнять.
Обязательство становится опорой, когда встроено в повторяемый ход жизни. Привычка помогает доводить дело до конца, если в неё уже включена возможность поправить порядок.
Стабильный процесс, поддержка сервиса и ежедневная работа требуют внимания к обычным, малозаметным действиям. Обслуживание, поставки и долгие проекты держатся на работе, которую вспоминают вслух обычно в день, когда её никто не сделал.
Накопление и устройство быта улучшаются через проверяемый график. Быстрый скачок здесь маловероятен. Небольшой запас может вырасти из одинакового ежемесячного действия, которое легко продолжать в обычных условиях.
Верность видна по присутствию и выполнению обещаний. Медленный эмоциональный отклик может быть ошибочно прочитан как равнодушие. Верность хорошо видна по выполненным обещаниям. Медленный отклик на новые чувства иногда требует прямого разговора.
Устойчивый ритм даёт чувство опоры, хотя чрезмерная однообразность притупляет внимание к переменам. Ровный распорядок даёт телу опору, хотя потребность изменить ритм может долго оставаться незаметной.
Упрощение одного повторяющегося действия помогает соблюдать обещанный темп без лишнего усилия. Понятное ежедневное действие помогает не тратить каждое утро силы на новое решение о том же.
Привычный порядок сохраняется дольше его пользы и делает разумные перемены похожими на угрозу. Рабочий порядок мог перестать приносить пользу, а менять его всё ещё страшнее, чем продолжать по привычке.
Ритм вязнет в упрямстве или разрушается из-за накопленной скуки и незаметных сбоев. Обязанность тянется по инерции, если никто не проверяет, приносит ли регулярная работа прежний эффект.
С Умеренностью поддерживается ровный темп, с Рыцарем Жезлов становится видна разница между запуском и сопровождением. С Рыцарем Жезлов заметна разница между первым порывом и тем, как устраивают продолжение после старта.
Всадник, остановившийся сверить дорогу. Всадник спокойно сверяет путь и знает, сколько ему до следующей остановки в выбранном темпе.
Карта узнаётся по работе, отсутствие которой все замечают быстрее, чем ежедневное выполнение. Хорошо сделанное повторяемое дело замечают по спокойствию, которое неожиданно исчезает, когда его пропускают.
Длительная последовательность действий создала нынешнюю надёжность и одновременно закрепила привычный порядок. Прежняя регулярная работа могла дать нынешнюю устойчивость и закрепить порядок, который теперь трудно поменять.
Продвижение есть, но оно зависит от выполнения обычной работы и точности сроков. Продвижение продолжается в обычном ритме, а результат зависит от точности и повторяемости работы.
Текущий ритм может привести к надёжному результату, если его сохранит простая и посильная последовательность. При сохранении удобного ритма может накопиться достаточно усилий, чтобы получить надёжный результат без рывка.

pentacles-queen
Королева Пентаклей заботится о конкретных вещах. Рядом с ней проще устроить быт, поесть и отдохнуть. Такая забота помогает, пока остаются силы и у самой хозяйки.
Ситуацию поддерживают налаженный быт, отдых и наличие нужных средств в нужное время. Обстановка способна поддержать человека раньше всяких разговоров, если в нужный момент в ней есть всё простое и необходимое.
Внимание направлено на конкретные нужды. Уют и практичность приносят удовольствие, пока забота остаётся посильной. Человек видит практические нужды быстро и получает удовольствие, когда может их решить по силам.
Забота о материальном становится способом уважать жизнь и её пределы. Забота о материальном оказывается формой уважения, если человек учитывает, сколько труда она занимает.
Полезно улучшение условий, в которых люди работают каждый день. Маленькое бытовое изменение может заметно освободить внимание. Предсказуемый перерыв или более удобное рабочее место могут освободить внимание лучше нового призыва стараться.
Домашний бюджет, еда и пространство организованы с учётом того, чем люди реально пользуются. О доме многое говорит готовность тратить силы на те вещи, которыми люди действительно каждый день пользуются.
Нежность проявляется в конкретных действиях. Близость крепче, если забота о другом соседствует с заботой о себе. Удобство можно предложить простым поступком, сохранив у близкого возможность попросить что-то другое.
Удобное место, простая еда и посильный распорядок могут возвращать ощущение устойчивости. Силы возвращаются, когда есть возможность выспаться, поесть и провести день в спокойном ритме.
Одно подготовленное бытовое условие облегчает завтра и оставляет больше места для важных дел. Одна приготовленная с вечера вещь уменьшает утреннюю суету и освобождает внимание на трудное дело.
Постоянная забота обо всех делает личные нужды незаметными и постепенно лишает щедрость добровольности. Когда один человек знает о нуждах всех, окружающим легко забыть спросить о его собственных.
Уют требует чрезмерного труда, либо забота о других становится единственным источником признания. Уют может поддерживаться такими усилиями, после которых хозяйке самой уже трудно им пользоваться.
С Императрицей усиливается питающая среда, с Королевой Мечей забота получает ясные границы. С Королевой Кубков сочувствие получает практическую форму, а с Императрицей из такой среды может вырасти новое дело.
Хозяйка, знающая, где лежит нужное. Хозяйка знает, где лежит нужное, потому что замечает то, чем люди пользуются чаще всего.
Её вклад видно по мелочи, благодаря которой родным не приходится решать очередную проблему на ходу. Её помощь особенно заметна по одной мелочи, о которой больше никому не пришлось беспокоиться в спешке.
Прежняя практическая забота создала бытовые условия и ресурс, которые поддерживают ситуацию сейчас. Прежняя забота о повседневных вещах могла создать удобство, которым люди пользуются теперь уже по привычке.
Многое зависит от устройства повседневности и того, хватает ли заботы самому заботящемуся. Дела сейчас зависят от небольших бытовых условий и того, хватает ли сил тем, кто их поддерживает.
Может улучшиться устойчивость быта или появиться человек, способный поддержать конкретным делом. Может появиться помощь практическим делом или возможность устроить быт так, чтобы жить в более спокойном ритме.

pentacles-king
Король Пентаклей умеет распоряжаться тем, что накоплено. Он думает о том, выдержит ли дело обычные расходы и трудные месяцы. Запас нужен, чтобы оставалось из чего выбирать.
Дело держится на понятном учёте и долгой способности обеспечить результат. Достаток приобретает смысл через устойчивость. Крепость дела проверяется в тот месяц, когда ожидали обычной отдачи, а привычный ресурс внезапно пришлось сберечь.
Человек практичен, уверен в накопленном опыте и неохотно рискует основой ради быстрой перемены. Человек уверен в своём опыте и может долго сравнивать выгоду перемены с риском потерять проверенную опору.
Управление становится ответственным, когда запас даёт свободу всем, кто от него зависит. Долгая устойчивость ценна, когда её результаты доступны и людям, которые помогли её создать.
Подходит для устойчивого бизнеса, управления бюджетом и решений, где важно обслуживать систему после её роста. Рост становится надёжным, когда можно обеспечить изо дня в день и новую работу, и то, на чём она стоит.
Значимы долгие условия владения, резерв и понятная отдача. Жилище может стать устойчивой опорой для других планов. Покупка жилья или расширение дела лучше видны из расчёта платы за содержание, чем из одной цены входа.
Безопасность и верность проявляются через выполненные обязательства. Договорённости об опоре важно не путать с контролем. Готовность выполнять обязательства даёт близким спокойствие, пока помощь не становится правом решать за остальных.
Надёжный уклад даёт чувство земли под ногами, пока работа по его поддержанию оставляет время на отдых. Устойчивый уклад позволяет отдыхать, когда забота о нём не заполняет всё свободное время.
Запас времени или средств, предусмотренный до начала дела, позволяет выдержать обычные непредвиденные изменения. Посильный резерв помогает продолжать выбранное дело после обычной поломки или задержки.
Ориентация на измеримую выгоду заставляет недооценивать то, что нельзя сразу посчитать. В привычке считать выгоду легко перестать замечать труд, который никто не умеет измерить отдельной суммой.
Управление служит удержанию власти, либо материальный порядок ослабевает без достаточного внимания к запасу. Владелец может держаться за право решить всё сам или экономить на содержании того, что и даёт ему устойчивость.
С Императором управление получает структуру, с Шестёркой Пентаклей важен способ распределять созданное. С Десяткой Пентаклей особое значение получают люди, которым передадут управление после нынешнего хозяина.
Устроитель, поддерживающий плодородие владений. Устроитель бережёт и запасы, и землю, на которой вырастет то, чем их можно будет пополнить.
Узнаётся по тому, что система выдерживает неудачный месяц без паники и спешной перестройки. Смысл карты видно в обычный плохой месяц, когда порядок удалось сохранить без спешных решений.
Долгие прежние решения о доходах, запасах или владении создали устойчивые условия для настоящего. Долгая работа с доходами, запасом или собственностью могла дать нынешнему делу прочную основу.
Сейчас решающую роль играет способность сохранить резерв и последовательно распоряжаться материальными средствами. На происходящее влияет тот, кто распоряжается запасом и может выдержать обычные перемены без лишней спешки.
Может закрепиться устойчивое положение или появиться возможность отвечать за ресурс, важный для других. Может укрепиться устойчивое положение или появиться роль, где от человека будет зависеть сохранность общего ресурса.
`,Zv=`
fool
Шут пробует дорогу, которая ещё не стала привычной. Первый шаг меняет обзор и сразу показывает что-то новое. Лёгкость полезна, пока человек замечает, на что опирается.
Путник раскинул руки над узкой опорой, город остаётся внизу. Положение ног важнее размаха жеста.

magician
Маг собирает доступные средства вокруг одного замысла. Он может показать действие прежде, чем успеет всё объяснить. Умение становится надёжным, когда результат получается повторить.
Из жезла в поднятой руке тянется нить света. Она ведёт к ярким кругам над столом.

high-priestess
Верховная Жрица держит при себе то, чему пока рано давать окончательное имя. Она замечает больше, чем произносит вслух. Тишина помогает различить догадку и то, что постепенно подтверждается.
У решётчатой двери женщина держит свиток обеими руками. Фонарь освещает ближний край сцены, оставляя решётку в полумраке.

empress
Императрица растит дело, которому уже досталась часть её времени. Забота проявляется в понятных вещах, будь то еда, место или ежедневный разговор. Первые плоды уже видны.
Женщина сидит среди растений с тонким жезлом, на конце которого горит огонёк. Вторая рука лежит у неё на колене.

emperor
Император отвечает за порядок, на который рассчитывают другие. Ясные границы помогают понять, кто может принять решение и кто исполняет его на деле. Правила сохраняют смысл, пока понятна их цель.
Прямая фигура в тёмной одежде стоит посередине зала. Светлый круг позади делает стойку заметной, хотя вокруг много неподвижных деталей.

hierophant
Иерофант сохраняет знание, которое нужно передавать из рук в руки. Слова наставника легче проверить, если у ученика есть пример и возможность задать вопрос. Привычная форма помогает обучению, пока её можно обсуждать.
Седой мужчина раскрывает свиток перед двумя слушателями. Его поднятая рука связывает письменные знаки с живым разговором.

lovers
Влюблённые показывают выбор, который касается двоих. Симпатия сближает, но решение всё равно складывается из двух ответов. У каждого сохраняются собственные ожидания и право назвать их.
Две фигуры стоят рядом среди красных листьев и городских огней. Их силуэты хорошо различимы даже там, где общий свет касается обоих.

chariot
Колесница набирает ход, когда у усилий появляется одно направление. Разные побуждения можно собрать вокруг конкретной цели. Стоит потерять её из виду, и та же энергия начинает тянуть в стороны.
У ног фигуры расходятся красный и голубой потоки, похожие на зверей. Взгляд возвращается к человеку между ними, где сходятся яркие линии.

strength
Сила помогает оставаться собранным рядом с сильным чувством. Выдержка проявляется в том, как человек выдерживает близость, риск или чужой напор. Мягкое движение иногда требует больше усилий, чем резкий ответ.
Женщина повернулась к золотому льву. Её ладонь касается львиной морды.

hermit
Отшельник оставляет разговор на время, чтобы расслышать собственную мысль. В одиночестве видны мелочи, которые раньше терялись в голосах. Ясности может хватить лишь на ближайший шаг.
Фигура с фонарём идёт по тёмной тропе. Свет собирает вокруг руки небольшой круг, а дорога уходит за него.

wheel-of-fortune
Колесо Фортуны показывает ситуацию, где меняются условия. То, что вчера мешало, сегодня может освободить место для другого хода. Удачное обстоятельство даёт шанс. Остальное зависит от того, кто его заметит.
Светящееся колесо поднимается над сидящей фигурой, у воды движутся яркие рыбы. Колесо держит взгляд наверху, рыбы ведут его вдоль воды.

justice
Справедливость помогает проверить решение по тому, что известно о деле. Ясный критерий даёт участникам возможность понять результат. Равное внимание к сторонам ценно, даже когда вывод уже кажется очевидным.
Сидящая фигура держит меч и весы, по сторонам горят фонари. Весы занимают мало места, поэтому к ним приходится присмотреться.

hanged-man
Повешенный показывает паузу, в которой старый способ действия уже исчерпался. Смена положения помогает заметить условие, прежде скрытое привычкой. Такая остановка приносит пользу, пока у неё есть смысл.
Фигура висит вниз головой под веткой, фонари сохраняют обычное положение. По ним видно, что изменился взгляд человека, а окружающий мир остался на месте.

death
Смерть завершает форму жизни, которая исчерпалась. Часть вещей и обязанностей после неё ещё требует разбора. Новое становится заметно по мере того, как освобождается место.
У ног фигуры лежат красные листья. Рядом с бледным лицом особенно ярко горит птица.

temperance
Умеренность находит меру между разными темпами. Небольшая поправка позволяет сразу заметить, как меняется целое. Пропорции лучше оценить после короткой паузы.
Женщина переливает жидкость из одного сосуда в другой при слабом свете. Наклон чаш и рук показывает, сколько внимания требует простое движение.

devil
Дьявол говорит о выгоде или удовольствии, с которыми трудно расстаться. Привычка крепнет, когда её цена кажется мелочью. Признать эту цену помогает один честный взгляд на то, без чего стало трудно обходиться.
За человеком у стола проступает большая тёмная морда, на столе тянется красная петля. Маленький предмет спереди и фигура в тени заставляют по-разному прочитать одну сцену.

tower
Башня показывает удар, после которого привычное устройство уже не держится. Скрытая слабость становится очевидной в тот момент, когда конструкция даёт трещину. Оставшиеся опоры помогают понять, с чего можно начать восстановление.
Молния проходит сквозь крышу многоярусной башни и тянется до земли. Молния на миг освещает каждый ярус.

star
Звезда возвращает надежду после долгого напряжения. Её легко узнать по тому, что человек снова готов уделить время обычным вещам. Забота о посильном помогает пережить дни, когда больших перемен пока нет.
Женщина тянется к светящимся птицам под большой звездой. Самый яркий свет находится высоко, а жест руки обращён к тому, что подлетело ближе.

moon
Луна показывает момент, когда впечатление сильнее факта. Знакомое место в сумерках может вызвать тревогу, даже если ничего в нём не изменилось. Определённость постепенно возвращается по мере проверки деталей.
Лунный диск и несколько низких фонарей освещают бамбуковую тропу. Лицо путницы почти скрыто, зато хорошо заметен промежуток между источниками света.

sun
Солнце делает общее дело видимым и открывает место для радости. Успех легче разделить, когда можно назвать, кто и что сделал. Свет помогает увидеть человека рядом, пока каждый может идти в своём темпе.
Двое бегут среди цветов, у них за спиной большое солнце. По поднятым рукам и шагам видно, как много движения помещается в одном светлом поле.

judgement
Суд начинается с зова, на который приходит время ответить. Новая весть может вернуть к разговору, отложенному много лет назад. Важно услышать, что от старой истории ещё зависит сегодня.
Человек стоит под красными воротами и держит колокольную верёвку. Над ним видны светлые птицы.

world
Мир собирает пройденное в законченную форму. Отдельные усилия становятся понятнее, когда видно, как они поддерживали друг друга. Завершение оставляет время выбрать, чем заняться дальше.
Танцующая фигура находится внутри светлого круга. Вокруг него расположены разные звери и узоры, и у каждого остаётся место в общей сцене.

wands-ace
Туз Жезлов показывает вспышку, из которой может начаться дело. Силу импульса легко проверить маленькой пробой, пока интерес свеж. Дальше понадобится понять, что поддержит его после первого вечера.
В полумраке над жезлом поднимается пламя, а рядом летят красные листья. Яркое пятно высоко, остальная сцена лишь начинает проступать.

wands-two
Двойка Жезлов появляется, когда предстоит выбрать направление. Замысел уже можно записать и сравнить с тем, сколько сил он потребует. Пока оба пути открыты, проще сверить затраты с тем, ради чего затевалось дело.
Мужчина держит развёрнутый лист между высокими жезлами. За перилами уже зажглись городские огни.

wands-three
Тройка Жезлов показывает время после первого шага. Дальше нужно увидеть, кто готов продолжить дело и что ему передать. Широкий обзор помогает заметить возможность, которой не было на старте.
Фигура с листом стоит у тропы рядом с жезлами и небольшим зверьком. Человек смотрит вдаль и пока держит лист при себе.

wands-four
Четвёрка Жезлов отмечает участок работы, который теперь можно считать собранным. На нём получается ненадолго остановиться и увидеть, что уже сделано. Такой покой легче разделить с теми, кто помогал.
Человек несёт поперёк плеч несколько прямых жезлов. Сквозь ветви виден светлый участок пути, куда обращён его корпус.

wands-five
Пятёрка Жезлов выводит наружу спор нескольких инициатив. Каждый видит свою задачу, и общий порядок приходится договаривать заново. Столкновение помогает делу, пока люди могут говорить о результате.
Фигура сидит у плотно поставленных жезлов. Между ними видны узкие просветы.

wands-six
Шестёрка Жезлов показывает результат, который замечают окружающие. Поддержка даёт возможность продолжить работу и собрать людей для следующего шага. Полезно видеть, какой вклад скрывается за одной похвалой.
Человек идёт по осенней тропе со связкой жезлов. По развороту фигуры видно направление, хотя лица почти не видно.

wands-seven
Семёрка Жезлов показывает, как приходится защищать уже занятое место. Разговаривать легче, если понятно, за что собственно идёт спор. Можно сохранить решимость и всё же выбрать, на какие вызовы отвечать.
Фигура поднялась на камень с жезлом, ниже торчат другие. Высота меняет расстояние до них и даёт человеку обзор.

wands-eight
Восьмёрка Жезлов ускоряет дело, которое давно готовилось. Письма, отклики и мелкие решения начинают приходить одно за другим. Быстрый темп приносит пользу, если участникам ясно, кому передавать следующий шаг.
Человек в венке держит жезл на плече. Перед ним стоят остальные жезлы с привязанными к ним лентами.

wands-nine
Девятка Жезлов показывает усталость после долгой работы. Человек ещё может держать оборону, хотя запас сил изменился. В сложный день полезно различать нужную защиту и усилия, которые съедает одна настороженность.
Фигура согнулась под связкой жезлов, за спиной стоит красный диск. По наклону корпуса видно, где приходится удерживать тяжесть.

wands-ten
Десятка Жезлов показывает момент, когда поддержание дела стало отдельной тяжёлой работой. Новая обязанность быстро прибавляется к старым. Сдача одной задачи другому человеку может вернуть время для всего остального.
Путник смотрит на связку жезлов. Она лежит поперёк лесной тропы.

wands-page
Паж Жезлов первым замечает затею, которую можно попробовать. Он быстро откликается на приглашение и по ходу учится действовать. Одного увлечения пока мало для большого обязательства.
Молодой человек держит источник огня, рядом в лесу виднеется зверёк. В складках одежды и на стволах различим ближний свет.

wands-knight
Рыцарь Жезлов помогает быстро двинуть дело с места. Ему легко откликнуться на риск и взять на себя первый участок. Когда скорость падает, главным испытанием становится продолжение.
Всадник скачет на тёплом светлом поле, за ним тянется красная ткань. Движение заметно сразу по ногам коня и откинутой одежде.

wands-queen
Королева Жезлов помогает другим заинтересоваться общим делом. Она держит внимание на происходящем и оставляет каждому место для своей инициативы. Поддержка особенно заметна после первой неудачной попытки.
Сидящая женщина держит жезл. Другую руку она положила на голову чёрного кота, который сидит рядом на ступени.

wands-king
Король Жезлов отвечает за направление и за людей, которые идут следом. Он показывает решимость, когда нужно назначить срок или договориться о следующем шаге. Управлять делом легче, если слышны ответы исполнителей.
Мужчина стоит у перил с горящим жезлом. Устойчивость фигуры особенно заметна рядом с подвижным огнём.

cups-ace
Туз Кубков даёт место новому чувству. Оно может вырасти из разговора, прикосновения к привычному делу или неожиданного внимания. Поначалу достаточно заметить, что отклик вообще появился.
У освещённой решётки стоит чаша. Над её краем вьётся тонкая струйка света.

cups-two
Двойка Кубков показывает встречу, на которую оба отвечают. Взаимность становится видна в обоюдном внимании или готовности сделать следующий шаг. Даже в согласии у каждого остаётся собственный выбор.
Двое сидят друг напротив друга среди бамбука. Поворот плеч и взглядов делает расстояние между ними частью разговора.

cups-three
Тройка Кубков показывает радость, которую хочется разделить. Участие друзей заметно по простым жестам, когда у каждого находится повод откликнуться. Общий праздник сближает, если никого не приходится оставлять зрителем.
Трое поднимают чаши при свете фонарей. Человек в середине держит свою чашу над головой, двое других держат чаши на уровне груди.

cups-four
Четвёрка Кубков показывает пресыщение привычным. Человеку бывает трудно услышать новое предложение, когда даже знакомые вещи перестали радовать. Прежде чем соглашаться, ему может понадобиться немного тишины.
Фигура сидит низко среди посуды, рядом виден небольшой зверь. Взгляд направлен вниз, а внимание зрителя легко уходит к тому, что осталось сбоку.

cups-five
Пятёрка Кубков даёт место переживанию утраты. Сразу после отказа или расставания человек может видеть только несбывшееся. Позже становится заметно, что рядом сохранились связи и дела, к которым ещё можно вернуться.
Сидящая фигура наклонилась, у лица видна рука. Небольшие светлые пятна на краях сцены особенно заметны рядом с её тёмным силуэтом.

cups-six
Шестёрка Кубков возвращает к знакомому жесту заботы. Воспоминание согревает, когда помогает понять, чего не хватает сегодня. Оно становится тяжёлым, если человек ждёт, что всё повторится как раньше.
Двое детей вместе держат одну чашу. Остальные пять стоят в ряд.

cups-seven
Семёрка Кубков показывает несколько привлекательных возможностей. Воображение успевает примерить их раньше, чем становится понятна цена каждой. Разница между желаниями видна по тому, какое из них выдерживает первую пробу.
Перед двумя сидящими фигурами поставлено несколько чаш, у края сидит зверёк. Ни один сосуд сразу не занимает всё внимание.

cups-eight
Восьмёрка Кубков говорит об уходе из места, которое уже не даёт нужного отклика. В нём могут оставаться хорошие вещи, и от этого уход кажется труднее. Свою причину человек иногда понимает только после первого шага.
Фигура уходит в темноту, чаши остаются группой сбоку. Тонкий месяц и пустой участок дороги ведут взгляд дальше оставленных вещей.

cups-nine
Девятка Кубков показывает довольство, которое уже можно ощутить. Его легче заметить, если назвать одну вещь, действительно принесшую радость. Удовольствие остаётся живым рядом с интересом к тому, что ещё впереди.
Человек спокойно сидит за столом. Перед ним в два ряда стоят чаши.

cups-ten
Десятка Кубков показывает радость, которую выдерживают будни. Её поддерживают общие привычки и место, куда участники готовы возвращаться. В близком кругу каждому всё ещё нужно время на собственное настроение.
Семья собралась вокруг стола с чашами. Мужчина и дети подняли руки, женщина поддерживает младшего.

cups-page
Паж Кубков впервые замечает чувство, которому ищет слова. Он может сделать небольшой жест или откликнуться на чужое приглашение. Промах поправим.
Юноша смотрит на чашу, из которой поднимается синее свечение. Завиток привлекает внимание сильнее, чем поза сидящей фигуры.

cups-knight
Рыцарь Кубков превращает чувство в приглашение или признание. Движение навстречу даёт возможность услышать ответ. За красивым жестом важна готовность снова прийти на встречу.
Всадник держит маленькую чашу впереди себя. Она остаётся светлым акцентом, хотя конь и ветви занимают почти весь рисунок.

cups-queen
Королева Кубков замечает переживание раньше, чем человек успевает назвать его. В её присутствии бывает легче начать трудный разговор. Сочувствие держится дольше, когда ясны границы помощи.
Женщина сидит с чашей и смотрит на струйку света над ней. Рядом видны два белых журавля.

cups-king
Король Кубков выдерживает разговор, в котором чувствуют больше, чем могут сказать сразу. Он способен выслушать собеседника и признать собственный отклик. Равновесие видно по тому, что разговор остаётся открытым.
Сидящий мужчина держит чашу, рядом с ним стоит журавль. Свет над чашей поднимается, а рука остаётся неподвижной.

swords-ace
Туз Мечей помогает выделить один вопрос, который можно решить. Найденная формулировка задаёт следующий ход и прекращает бесплодный спор. Даже точная мысль требует внимания к тому, как она прозвучит.
Один меч стоит прямо посреди изгибов света и листьев. Вокруг многое движется, но вертикаль остаётся на месте.

swords-two
Двойка Мечей показывает временное равновесие между двумя доводами. Пауза помогает, если ждут конкретного факта или ответа. Решение усложняется, когда подвешенность становится привычной.
Фигура со скрытыми глазами держит два скрещённых меча. Хорошо видно, как оружие закрывает пространство перед человеком.

swords-three
Тройка Мечей говорит о боли, которая стала яснее после разговора или новости. Найденные слова помогают понять случившееся, хотя само чувство ещё держится. Человеку может понадобиться время, прежде чем он снова заговорит.
Три клинка сходятся у красного сердца, вокруг летят листья. Цвет делает уязвимое место видимым раньше, чем удаётся рассмотреть оружие.

swords-four
Четвёрка Мечей даёт короткую передышку после напряжённого разговора или работы. Тишина помогает восстановить внимание. Вернуться к делу бывает проще, если известно, сколько времени есть на отдых.
Фигура сидит низко, рядом видны клинки и деревья. На тёмном рисунке не сразу понятно, где заканчивается одежда и начинается лес.

swords-five
Пятёрка Мечей показывает результат спора, в котором победа досталась слишком дорогой ценой. Сказанное остаётся между людьми даже после того, как правота установлена. Перед новым разговором полезно понять, что ещё можно восстановить.
Пять мечей торчат из плоского камня среди осенних листьев. Людей в кадре нет.

swords-six
Шестёрка Мечей показывает выход из обстановки, которая долго отнимала силы. Человек уносит с собой часть прежних забот, но ближайшая задача уже другая. Меняется не всё сразу, поэтому важна сама возможность пройти дальше.
Мужчина с ношей на плече и ребёнок идут по деревянному мостику среди мечей. Справа видна белая птица.

swords-seven
Семёрка Мечей показывает ход, который оставили за пределами открытого разговора. Иногда обход позволяет избежать лишнего спора. Если другим придётся иметь дело с последствиями, скрытность уже меняет цену решения.
Человек лежит среди мечей у фонаря. Свет выделяет небольшой участок сцены, остальные предметы различимы только по силуэтам.

swords-eight
Восьмёрка Мечей показывает, как ограничения занимают всё внимание. Сначала полезно отделить условия, которые заданы извне, от мысленного списка запретов. Маленький доступный ход иногда виден только после такой проверки.
Фигура стоит среди вертикальных клинков с опущенной головой. Промежутки между мечами легче различить внизу, возле земли.

swords-nine
Девятка Мечей говорит о тревоге, которая особенно громко звучит в одиночестве. Мысль возвращается к одному исходу и вытесняет всё остальное. Разговор или запись могут помочь понять, что уже известно, а чего человек боится.
Человек закрыл лицо руками, позади проходит частый ряд мечей. Повтор линий заставляет взгляд снова возвращаться к той же позе.

swords-ten
Десятка Мечей отмечает момент, когда старый способ уже исчерпан. Признать конец бывает легче после того, как стало ясно, что именно больше не работает. Остаток сил можно оставить на самое необходимое.
Фигура опустилась на колени среди клинков, позади встаёт красное солнце. Сначала виден тёмный силуэт человека, затем проступает ряд клинков.

swords-page
Паж Мечей замечает противоречие и хочет его проверить. Один внятный вопрос может дать больше, чем уверенный вывод. Любопытство приносит пользу, если собеседнику оставляют время на ответ.
Молодая фигура держит меч, рядом вьётся светлая лента. Взгляд направлен в сторону, где в траве виден маленький зверёк.

swords-knight
Рыцарь Мечей быстро вмешивается, когда решение слишком долго откладывали. Его прямота помогает назвать предмет спора. Перед рывком бывает достаточно проверить факт, от которого зависит маршрут.
Всадник занёс меч, конь идёт через листья. Линии оружия и движения коня ведут взгляд почти в одну сторону.

swords-queen
Королева Мечей умеет поставить границу ясными словами. Она оставляет собеседнику право возразить и удерживает разговор вокруг конкретного поступка. Прямота помогает, когда в ней ещё слышно внимание.
Сидящая женщина держит длинный клинок, у края видны птицы. Спокойная поза позволяет увидеть оружие без ощущения немедленного удара.

swords-king
Король Мечей отвечает за то, по каким правилам принимают решение. Он может назвать основание, пригодное и для неудобного случая. Его авторитет проверяется тем, готовы ли остальные следовать тому же правилу.
Фигура в тёмной одежде стоит с мечом среди деревьев и птиц. Клинок остаётся прямым ориентиром в окружении гибких ветвей.

pentacles-ace
Туз Пентаклей показывает предложение, которое можно проверить на деле. Оно может прийти как инструмент, небольшая сумма или удобное место для начала. Возможность становится ценной, когда понятны условия и цена первой пробы.
Крупная золотая монета стоит ребром на мшистом камне. Рядом в траве виден зверёк.

pentacles-two
Двойка Пентаклей показывает два дела, между которыми приходится делить время или деньги. Равновесие складывается из небольших поправок по ходу дня. Сначала полезно понять, какое обязательство можно сдвинуть без последствий.
Красная линия связывает два золотых круга по сторонам фигуры. По её изгибу легко проследить, как внимание переходит с одной стороны на другую.

pentacles-three
Тройка Пентаклей говорит о работе, для которой нужны разные навыки. Результат становится надёжнее, когда участники видят, что передают друг другу. Образец готовой детали может заменить длинный спор о качестве.
Трое мастеров работают над золотыми кругами. Двое держат инструменты.

pentacles-four
Четвёрка Пентаклей показывает запас, который человек хочет сохранить. Он даёт возможность выждать и отказаться от неудачного предложения. Со временем важно вспомнить, для чего этот запас собирался.
У фонаря собрались трое. Тёплый свет падает на четыре золотых круга перед ними.

pentacles-five
Пятёрка Пентаклей показывает нехватку, меняющую обычный распорядок. Из-за денег, жилья или усталости даже простая задача может требовать больше сил. Поддержка заметна по одному делу, которое стало возможным сегодня.
Человек с золотыми знаками стоит рядом с сидящими людьми. По уровням сцены хорошо видно, у кого есть возможность передать ресурс.

pentacles-six
Шестёрка Пентаклей говорит о помощи, которую можно распределить по силам. Участие меньше тяготит обе стороны, когда ясно, что передаётся и на каких условиях. Даже небольшой обмен меняет ход дела, если приходит вовремя.
Мужчина держит весы. На каждой чаше лежат по три золотых круга.

pentacles-seven
Семёрка Пентаклей показывает момент оценки уже вложенного труда. Результат появился, хотя рано решать, сколько он принесёт дальше. Пауза позволяет сравнить прирост с затратами времени и сил.
Человек стоит у ветвей, на которых видны золотые круги. Он выглядит так, словно остановился посмотреть, что успело измениться.

pentacles-eight
Восьмёрка Пентаклей показывает навык, который растёт от повторения. После нескольких проб видна разница, которую поначалу легко пропустить. Качество зависит от времени, оставленного на проверку деталей.
Работник склонился над столом с несколькими готовыми кругами. По положению рук видно, какой из похожих предметов занимает его сейчас.

pentacles-nine
Девятка Пентаклей показывает самостоятельность, которой помогли собственные ресурсы. Человек может выбирать темп и видеть, откуда берётся эта свобода. Часть устроенной жизни хочется разделить, а другую оставить себе.
Женщина держит монету, рядом с ней птица, за спиной видны другие круги. Каждый знак хорошо различим, хотя сохранён общий рисунок сада.

pentacles-ten
Десятка Пентаклей говорит о достатке, которым пользуются несколько человек или поколений. Его можно увидеть в общих привычках, доме и накопленных инструментах. Передавать такой ресурс проще вместе с понятными обязанностями.
Пожилой мужчина с посохом стоит перед стеной с золотыми кругами. Рядом сидит женщина, к ней повернулся ребёнок.

pentacles-page
Паж Пентаклей начинает учиться делу, результат которого можно потрогать или проверить. Небольшая задача помогает увидеть собственный прогресс. Устойчивый навык складывается, когда к ней возвращаются завтра.
Молодая фигура держит крупную монету двумя руками. Красный диск вдалеке повторяет её форму, но весь жест сосредоточен на ближнем предмете.

pentacles-knight
Рыцарь Пентаклей доводит дело до места назначения, даже если путь требует повторений. Он сверяет следующий шаг с ресурсами и условиями. Надёжный темп помогает, пока остаётся возможность пересмотреть маршрут.
Всадник несёт золотой знак, а за ним виден красный диск. Монета выделяется рядом с тяжёлым силуэтом коня и тёмной одеждой человека.

pentacles-queen
Королева Пентаклей заботится через конкретные вещи. Она замечает, где человеку не хватает времени, удобного места или нужного инструмента. Помогая другим, важно сохранить запас сил и для себя.
Сидящая женщина держит монету, вокруг видны листья и скромные огни. Предмет у неё в руках выделяется сильнее, чем то, что остаётся за деревьями.

pentacles-king
Король Пентаклей отвечает за ресурс, которым пользуются другие. Хороший распорядитель понимает, сколько может вложить и какой риск выдержит хозяйство. Достаток помогает, когда людям ясно, как он поддерживает повседневную жизнь.
Пожилой мужчина держит золотой круг, рядом в траве сидит зверёк. Спокойная стойка позволяет долго рассматривать один предмет среди светлого пейзажа.
`,Vv={"cups-five":{general:"После утраты трудно сразу вернуться к другим делам. После неприятного отказа человек может мысленно перебрать весь разговор. Тот, кто готов его выслушать, помогает пережить этот момент."}},an={general:"Общее значение в раскладе",personal:"Личностное состояние",deeper:"На более глубоком уровне",work:"Работа и учёба",resources:"Деньги и жильё",relationships:"Личные отношения",wellbeing:"Самочувствие",light:"Свет карты",shadow:"Тень карты",reversed:"Перевёрнутая карта",combinations:"Сочетания с другими картами",archetype:"Архетип",observation:"Наблюдение",past:"Прошлое",present:"Настоящее",future:"Будущее"},kv=["brief",...Object.keys(an)];function Ur(u,f=kv){const d=u.trim().split(/\n\s*\n/).map(m=>{const[b,...C]=m.split(`
`).map(w=>w.trim());if(C.length!==f.length||C.some(w=>!w))throw new Error(`Incomplete card meanings: ${b} (${C.length}/${f.length})`);return[b,Object.fromEntries(f.map((w,A)=>[w,C[A]]))]}),s=Object.fromEntries(d);if(Object.keys(s).length!==d.length)throw new Error("Duplicate card meanings");return s}const j1=Ur(`${Xv}

${Qv}`);function l1(u,f,d){const s=Ur(u,["brief","observation"]);return Object.fromEntries(Object.entries(s).map(([m,b])=>{const{reversed:C,...w}=j1[m],A=d?Object.fromEntries(Object.entries(w).map(([g,U])=>[g,d(U)])):w;return[m,{...A,...b,...f[m]}]}))}const yi={classic:j1,garden:Ur(Yv),waite:zv,marseille:l1(Gv,Lv,u=>u.replaceAll("Пентаклей","Монет").replaceAll("Иерофантом","Папой").replaceAll("Иерофант","Папа")),soimoi:l1(Zv,Vv)};function Vc(u,f){var s,m;const d=yi[u][f];return((s=d.reversed)==null?void 0:s.trim())||((m=d.additionalReversed)==null?void 0:m.trim())}function Kv(u){var f;return((f=he[u])==null?void 0:f.allowReversed)===!0&&he[u].cardIds.some(d=>Vc(u,d))}function z1(u,f,d,s=Math.random){return d&&he[u].allowReversed===!0&&!!Vc(u,f)&&s()<.5}const Jv=""+new URL("classic-D3I0CmVm.png",import.meta.url).href,$v=`
vec4 frameOverlay(vec2 p) {
  vec2 edge = min(p, size - p);
  if (min(edge.x, edge.y) > 12.0 && max(edge.x, edge.y) > 58.0) return vec4(0.0);

  vec4 pattern = texture2D(framePattern, uv);
  float metal = pattern.a * smoothstep(0.28, 0.62, pattern.r);
  if (metal <= 0.0) return vec4(0.0);

  vec4 original = texture2D(artwork, uv);
  float value = dot(pattern.rgb, vec3(0.28, 0.61, 0.11));
  float relief = smoothstep(0.18, 0.81, value);
  vec3 gold = mix(vec3(0.46, 0.22, 0.061), vec3(1.0, 0.81, 0.42), relief);
  vec3 color = mix(original.rgb, gold, 0.74);

  // Положение блика меняется вдоль периметра, а рисунок оправы берётся из шаблона.
  vec2 position = uv - 0.5;
  float angle = atan(position.y, position.x);
  float lead = max(0.0, cos(angle - 0.92 * time));
  float echo = max(0.0, cos(angle - 0.66 * time + 2.8));
  float reflection = max(0.56 * pow(lead, 92.0) + 0.43 * pow(lead, 21.0), 0.68 * pow(echo, 54.0));
  float shine = clamp(reflection + 0.08 * (0.5 + 0.5 * cos(angle * 2.0 - 0.85 * time)), 0.0, 1.0);
  color = mix(color, vec3(1.0, 0.975, 0.79), shine * mix(0.46, 0.98, relief));
  return vec4(color, metal * original.a * 0.88);
}

vec4 overFrame(vec4 scene, vec4 frame) {
  if (frame.a <= 0.0) return scene;
  float background = scene.a * (1.0 - frame.a);
  float alpha = frame.a + background;
  return vec4((frame.rgb * frame.a + scene.rgb * background) / alpha, alpha);
}
`,en=420,Er=735,Wv=1e3/24,hr=new Map,pr=new Map,Fv={},Iv=`
attribute vec2 position;
varying vec2 uv;

void main() {
  uv = vec2(position.x + 1.0, 1.0 - position.y) * 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;function a1(u,f,d){const s=u.createShader(f);return u.shaderSource(s,d),u.compileShader(s),s}function Pv(u){if(!pr.has(u.width)){const f=document.createElement("canvas");f.width=u.width,f.height=u.height,pr.set(u.width,f)}return pr.get(u.width)}function eh(u,f,d,s){const m=u.getContext("webgl",{antialias:!1,premultipliedAlpha:!1}),b=s==null?void 0:s.getContext("2d");if(!m||s&&!b)return null;b&&(b.globalCompositeOperation="copy");const C=a1(m,m.VERTEX_SHADER,Iv),w=a1(m,m.FRAGMENT_SHADER,`
    precision highp float;
    uniform sampler2D artwork;
    uniform sampler2D framePattern;
    uniform float time;
    varying vec2 uv;
    const vec2 size = vec2(${en}.0, ${Er}.0);
    ${$v}
    ${f}
  `),A=m.createProgram();if(m.attachShader(A,C),m.attachShader(A,w),m.linkProgram(A),m.deleteShader(C),m.deleteShader(w),!m.getProgramParameter(A,m.LINK_STATUS))return m.deleteProgram(A),null;m.useProgram(A);const g=m.createBuffer();m.bindBuffer(m.ARRAY_BUFFER,g),m.bufferData(m.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),m.STATIC_DRAW);const U=m.getAttribLocation(A,"position"),R=Object.entries(d).map(([D,L],W)=>{const ee=m.createTexture();if(m.activeTexture(m.TEXTURE0+W),m.bindTexture(m.TEXTURE_2D,ee),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.LINEAR),m.uniform1i(m.getUniformLocation(A,D),W),typeof L=="function"){const[ue,re,Y]=L(en);m.texImage2D(m.TEXTURE_2D,0,m.RGBA,ue,re,0,m.RGBA,m.UNSIGNED_BYTE,Y)}else m.texImage2D(m.TEXTURE_2D,0,m.RGBA,m.RGBA,m.UNSIGNED_BYTE,L);return ee}),Q=m.getUniformLocation(A,"time");return{draw(D){b&&(m.useProgram(A),m.bindBuffer(m.ARRAY_BUFFER,g),R.forEach((L,W)=>{m.activeTexture(m.TEXTURE0+W),m.bindTexture(m.TEXTURE_2D,L)})),m.enableVertexAttribArray(U),m.vertexAttribPointer(U,2,m.FLOAT,!1,0,0),m.uniform1f(Q,D),m.drawArrays(m.TRIANGLES,0,3),b==null||b.drawImage(u,0,0)},dispose(){R.forEach(D=>m.deleteTexture(D)),m.deleteBuffer(g),m.deleteProgram(A)}}}function n1(u){return hr.has(u)||hr.set(u,Object.assign(new Image,{src:u})),hr.get(u)}function kc({imageRef:u,name:f,shader:d,textures:s=Fv,particles:m,shared:b=!1,thumbnail:C=!1}){const w=K.useRef(null),A=K.useRef(null),g=K.useRef(null),U=b&&(globalThis.devicePixelRatio??1)<=1,R=C?en/3:U?224:en,Q=R*Er/en;return K.useEffect(()=>{const D=w.current,L=A.current,W=b?Pv(L):L,ee={artwork:u.current,framePattern:n1(Jv)};for(const[ne,S]of Object.entries(s))ee[ne]=typeof S=="string"?n1(S):S;const ue=Object.values(ee).filter(ne=>typeof ne!="function"),re=matchMedia("(prefers-reduced-motion: reduce)");let Y,I=!1,k=!1,ae=0,H=0,te;function Ne(){cancelAnimationFrame(ae),ae=0,H=0,delete D.dataset.rendering}function Xe(ne){if(ae=requestAnimationFrame(Xe),C&&ne+.5<H)return;H=Math.max(ne,H)+Wv;const S=ne*.001;te.draw(S),Y==null||Y(S),D.dataset.rendering||(D.dataset.rendering="true")}function Ce(){const ne=ue.every(S=>S.complete&&S.naturalWidth>0);if(re.matches||document.hidden||!I||k||!ne){Ne();return}ae||(te===void 0&&(te=eh(W,d,ee,b?L:void 0)),te&&(m&&Y===void 0&&(Y=m(g.current)),ae=requestAnimationFrame(Xe)))}function qe(ne){ne.preventDefault(),k=!0,Ne(),te=void 0}function De(){k=!1,Ce()}const Je=new IntersectionObserver(([ne])=>{I=ne.isIntersecting,Ce()});return Je.observe(D),ue.forEach(ne=>ne.addEventListener("load",Ce)),re.addEventListener("change",Ce),document.addEventListener("visibilitychange",Ce),W.addEventListener("webglcontextlost",qe),W.addEventListener("webglcontextrestored",De),()=>{Ne(),Je.disconnect(),ue.forEach(ne=>ne.removeEventListener("load",Ce)),re.removeEventListener("change",Ce),document.removeEventListener("visibilitychange",Ce),W.removeEventListener("webglcontextlost",qe),W.removeEventListener("webglcontextrestored",De),te==null||te.dispose()}},[u,m,R,d,b,s,C]),r.jsxs("span",{className:`card-motion ${f}-motion`,ref:w,"aria-hidden":"true",children:[r.jsx("canvas",{ref:A,width:R,height:Q}),m&&r.jsx("canvas",{className:`${f}-particles`,ref:g,width:en,height:Er})]})}const th={fool:`
    bend(art, p, vec2(33, 162), vec2(52, 75), vec2(12, 5), warm(art), 2.25);
    float dawn = spot(p, vec2(186, 55), vec2(62, 51));
    light(art, cream, dawn * (0.30 + 0.60 * pulse(1.5, p.x * 0.12 - p.y * 0.12)));
    light(art, ice, water(p, vec2(167, 163), vec2(39, 40), 4.0) * 0.58);
    motes(art, p, vec2(130, 316), vec2(59, -86), vec2(70, 37), lilac, 0.34, 2.6);
  `,magician:`
    vec2 wand = vec2(37, 23);
    light(art, cream, spot(p, wand, vec2(31, 45)) * (0.52 + 0.43 * pulse(3.6, 0.0)));
    light(art, gold, sweep(p, vec2(105, 34), vec2(33, 21), 3.2, 0.0) * 0.85);
    light(art, cream, flow(p, wand, vec2(102, 39), 12.0, 0.65, 0.1) * 0.76);
    light(art, gold, sweep(p, vec2(73, 247), vec2(55, 43), 2.2, 2.0) * warm(art) * 0.78);
    motes(art, p, vec2(44, 28), vec2(61, 48), vec2(30, 13), gold, 0.47, 2.6);
  `,"high-priestess":`
    light(art, ice, sweep(p, vec2(103, 48), vec2(50, 29), 2.2, 0.0) * 0.86);
    light(art, cream, orbit(p, vec2(105, 282), vec2(35, 33), 0.26, 1.9)
      * smoothstep(268.0, 293.0, p.y) * 0.68);
    bend(art, p, vec2(58, 159), vec2(43, 84), vec2(9, -3), smoothstep(-0.08, 0.18, art.r - art.b), 1.65);
    bend(art, p, vec2(156, 160), vec2(34, 91), vec2(-8, 3), smoothstep(-0.08, 0.18, art.r - art.b), 1.45);
    motes(art, p, vec2(59, 242), vec2(94, -123), vec2(43, 63), ice, 0.23, 2.15);
  `,empress:`
    bend(art, p, vec2(171, 154), vec2(45, 43), vec2(14, 4), warm(art), 2.55);
    bend(art, p, vec2(49, 280), vec2(62, 66), vec2(13, -4), warm(art), 2.08);
    light(art, cream, sweep(p, vec2(158, 58), vec2(59, 37), 1.57, 2.3) * 0.66);
    light(art, gold, water(p, vec2(170, 113), vec2(33, 22), 3.0) * 0.79);
    motes(art, p, vec2(58, 289), vec2(104, -109), vec2(68, 46), cream, 0.39, 2.8);
  `,emperor:`
    bend(art, p, vec2(122, 271), vec2(66, 58), vec2(10, 7), fabric(art), 1.75);
    light(art, gold, spot(p, vec2(23, 42), vec2(32, 41)) * (0.24 + 0.65 * pulse(2.31, 0.4)));
    light(art, cream, flow(p, vec2(28, 56), vec2(32, 174), 12.0, 0.52, 0.45) * warm(art) * 0.88);
    light(art, cream, sweep(p, vec2(151, 144), vec2(25, 22), 2.85, 1.7) * 0.98);
    motes(art, p, vec2(151, 141), vec2(24, -70), vec2(24, 17), gold, 0.35, 2.6);
  `,hierophant:`
    light(art, gold, sweep(p, vec2(104, 72), vec2(78, 49), 1.85, 0.8) * 0.84);
    light(art, lilac, flow(p, vec2(143, 48), vec2(160, 170), 36.0, 0.31, 0.4) * 0.44);
    vec2 smoke = vec2(p.x + 9.0 * sin(p.y * 0.075 + time * 1.7), p.y);
    float incense = flow(smoke, vec2(103, 332), vec2(102, 245), 19.0, 0.61, 0.2)
      + 0.43 * flow(smoke, vec2(103, 332), vec2(106, 267), 22.0, 0.73, 0.62);
    light(art, lilac, incense * 0.58);
    light(art, ember, spot(p, vec2(104, 331), vec2(24, 21)) * (0.35 + 0.58 * pulse(3.8, 0.2)));
  `,lovers:`
    vec2 star = vec2(104, 27);
    light(art, cream, spot(p, star, vec2(42, 35)) * (0.20 + 0.68 * pulse(2.4, 0.2)));
    light(art, rose, sweep(p, vec2(52, 83), vec2(61, 47), 2.05, 0.5) * 0.69);
    light(art, cream, sweep(p, vec2(151, 92), vec2(61, 57), 2.05, 2.5) * 0.76);
    light(art, gold, flow(p, vec2(101, 61), vec2(102, 163), 21.0, 0.44, 0.1) * 0.63);
    light(art, rose, spot(p, vec2(103, 150), vec2(36, 30)) * (0.27 + 0.54 * pulse(2.76, 0.9)));
    motes(art, p, vec2(109, 297), vec2(32, -109), vec2(105, 37), rose, 0.34, 3.5);
  `,chariot:`
    bend(art, p, vec2(49, 86), vec2(55, 39), vec2(11, 12), smoothstep(-0.16, 0.19, art.b - art.r), 2.54);
    bend(art, p, vec2(54, 36), vec2(57, 22), vec2(13, 9), fabric(art), 2.06);
    light(art, gold, sweep(p, vec2(85, 213), vec2(76, 30), 3.6, 0.6) * warm(art) * 0.9);
    light(art, cream, flow(p, vec2(125, 244), vec2(98, 337), 32.0, 0.72, 0.11) * 0.56);
    motes(art, p, vec2(159, 61), vec2(38, -31), vec2(46, 46), ice, 0.39, 2.5);
    motes(art, p, vec2(100, 285), vec2(-40, 58), vec2(101, 31), gold, 0.65, 3.15);
  `,strength:`
    bend(art, p, vec2(165, 168), vec2(53, 65), vec2(12, -10), warm(art), 2.28);
    light(art, cream, sweep(p, vec2(63, 28), vec2(46, 25), 2.75, 0.0) * 0.87);
    light(art, gold, sweep(p, vec2(178, 189), vec2(43, 70), 1.69, 2.1) * warm(art) * 0.68);
    bend(art, p, vec2(38, 316), vec2(46, 36), vec2(11, -8), warm(art), 2.54);
    motes(art, p, vec2(120, 316), vec2(-103, -105), vec2(86, 30), cream, 0.36, 2.75);
  `,hermit:`
    vec2 lamp = vec2(151, 79);
    float flame = 0.36 + 0.30 * pulse(4.6, 0.8) + 0.29 * pulse(6.5, 1.5);
    light(art, gold, spot(p, lamp, vec2(55, 58)) * flame);
    light(art, cream, flow(p, lamp, vec2(96, 181), 53.0, 0.47, 0.23) * flame * 0.81);
    bend(art, p, vec2(51, 175), vec2(41, 126), vec2(12, 8), smoothstep(-0.19, 0.16, art.b - art.r), 1.87);
    motes(art, p, vec2(41, 46), vec2(107, 222), vec2(131, 63), ice, 0.39, 3.05);
    motes(art, p, vec2(96, 162), vec2(77, 148), vec2(131, 46), cream, 0.49, 2.5);
  `,"wheel-of-fortune":`
    vec2 center = vec2(105, 159);
    vec2 q = p - center;
    float angle = atan(q.y, q.x + 0.0001);
    float radius = length(q);
    float metal = warm(art) * smoothstep(0.04, 0.25, art.g - art.b);
    float spokeMask = (1.0 - smoothstep(0.0, 7.5, abs(sin(angle * 4.0)) * radius * 0.25))
      * (1.0 - smoothstep(86.0, 98.0, radius));
    light(art, cream, pow(pulse(1.86, -angle), 8.0) * spokeMask * metal * 0.80);
    light(art, gold, orbit(p, center, vec2(90, 94), 0.08, 1.86) * (0.38 + metal * 0.48));
    light(art, cream, spot(p, center, vec2(29, 30)) * (0.20 + 0.76 * pulse(3.0, 0.0)));
    light(art, ice, sweep(p, vec2(62, 201), vec2(42, 33), 1.77, 0.3) * 0.67);
    light(art, rose, sweep(p, vec2(145, 203), vec2(41, 34), 1.77, 3.3) * 0.63);
    motes(art, p, vec2(39, 244), vec2(125, 49), vec2(42, 36), lilac, 0.27, 2.65);
  `,justice:`
    light(art, cream, flow(p, vec2(36, 320), vec2(35, 102), 10.0, 0.50, 0.13) * 0.94);
    float scales = flow(p, vec2(165, 120), vec2(147, 167), 13.0, 0.59, 0.23)
      + flow(p, vec2(165, 120), vec2(194, 174), 11.0, 0.59, 0.60);
    light(art, gold, scales * (0.30 + 0.65 * warm(art)));
    light(art, cream, sweep(p, vec2(97, 42), vec2(48, 28), 1.78, 2.6) * 0.81);
    light(art, rose, sweep(p, vec2(48, 260), vec2(50, 68), 2.05, 1.4) * fabric(art) * 0.62);
  `,"hanged-man":`
    bend(art, p, vec2(35, 54), vec2(45, 49), vec2(12, 10), warm(art), 2.42);
    bend(art, p, vec2(163, 44), vec2(40, 42), vec2(11, -7), warm(art), 1.84);
    light(art, cream, orbit(p, vec2(103, 251), vec2(35, 33), 0.22, 2.6)
      * smoothstep(247.0, 271.0, p.y) * 0.79);
    light(art, gold, water(p, vec2(165, 306), vec2(39, 33), 3.6) * 0.76);
    motes(art, p, vec2(43, 72), vec2(114, 203), vec2(63, 70), gold, 0.30, 3.35);
  `,death:`
    bend(art, p, vec2(76, 58), vec2(76, 36), vec2(16, -12), fabric(art), 2.6);
    bend(art, p, vec2(57, 147), vec2(44, 49), vec2(12, 9), fabric(art), 1.92);
    light(art, cream, sweep(p, vec2(104, 48), vec2(28, 24), 2.33, 1.0) * 0.82);
    light(art, ember, spot(p, vec2(176, 107), vec2(52, 39)) * (0.27 + 0.57 * pulse(1.65, 1.1)));
    light(art, gold, water(p, vec2(187, 239), vec2(25, 76), 3.75) * 0.87);
    motes(art, p, vec2(34, 110), vec2(141, 111), vec2(34, 154), ember, 0.43, 3.1);
  `,temperance:`
    vec2 waterStart = vec2(99, 94);
    vec2 waterEnd = vec2(123, 134);
    float ribbon = 0.23 * line(p, waterStart, waterEnd, 4.5)
      + 0.74 * flow(p, waterStart, waterEnd, 6.8, 1.35, 0.0)
      + 0.51 * flow(p, waterStart, waterEnd, 5.5, 1.35, 0.53);
    light(art, ice, ribbon);
    light(art, cream, sweep(p, vec2(152, 68), vec2(54, 53), 1.95, 0.8) * 0.73);
    light(art, gold, sweep(p, vec2(49, 56), vec2(51, 57), 1.69, 2.1) * 0.65);
    light(art, ice, water(p, vec2(77, 333), vec2(53, 22), 4.8) * 0.81);
    motes(art, p, vec2(124, 131), vec2(19, 49), vec2(9, 12), ice, 0.88, 2.8);
  `,devil:`
    float leftChain = flow(p, vec2(37, 102), vec2(104, 175), 13.0, 0.51, 0.09);
    float rightChain = flow(p, vec2(178, 109), vec2(104, 175), 13.0, 0.51, 0.31);
    light(art, gold, (0.23 + 0.77 * warm(art)) * (leftChain + rightChain));
    bend(art, p, vec2(102, 299), vec2(35, 51), vec2(12, -5), 1.0, 3.18);
    light(art, ember, water(p, vec2(102, 314), vec2(58, 46), 4.25) * 0.89);
    light(art, rose, sweep(p, vec2(103, 199), vec2(77, 113), 2.5, 0.4) * 0.50);
    motes(art, p, vec2(104, 332), vec2(20, -152), vec2(70, 20), ember, 0.60, 3.55);
    motes(art, p, vec2(79, 301), vec2(-16, -111), vec2(57, 30), gold, 0.46, 2.8);
  `,tower:`
    vec2 a = vec2(150, 21);
    vec2 b = vec2(140, 40);
    vec2 c = vec2(126, 48);
    vec2 d = vec2(114, 73);
    vec2 e = vec2(103, 86);
    float strike = pow(pulse(1.66, 0.0), 8.0);
    float bolt = max(max(line(p, a, b, 9.0), line(p, b, c, 10.0)),
      max(line(p, c, d, 11.0), line(p, d, e, 13.0)));
    float charge = flow(p, a, e, 32.0, 0.56, 0.19);
    light(art, cream, bolt * (0.14 + 0.61 * strike) + charge * 0.39);
    light(art, lilac, spot(p, vec2(109, 76), vec2(91, 68)) * strike * 0.66);
    light(art, ember, sweep(p, vec2(96, 155), vec2(39, 75), 3.65, 1.4) * warm(art) * 0.82);
    light(art, gold, sweep(p, vec2(84, 229), vec2(17, 30), 4.02, 0.7) * 0.74);
    motes(art, p, vec2(106, 73), vec2(-57, 123), vec2(55, 27), ember, 0.59, 3.9);
    motes(art, p, vec2(111, 75), vec2(77, 83), vec2(36, 28), gold, 0.43, 2.75);
  `,judgement:`
    vec2 trumpet = vec2(178, 26);
    float note = pow(pulse(2.0, 0.4), 5.0);
    light(art, cream, spot(p, trumpet, vec2(40, 35)) * (0.29 + 0.68 * note));
    light(art, gold, flow(p, vec2(103, 50), trumpet, 15.0, 0.72, 0.45) * 0.81);
    light(art, cream, orbit(p, trumpet, vec2(51, 60), 0.23, 2.85) * note * 0.82);
    bend(art, p, vec2(51, 131), vec2(47, 50), vec2(12, 9), smoothstep(-0.12, 0.15, art.b - art.g), 2.4);
    light(art, cream, sweep(p, vec2(132, 215), vec2(66, 55), 2.0, 1.2) * 0.77);
    light(art, gold, water(p, vec2(151, 282), vec2(24, 56), 3.9) * 0.78);
    motes(art, p, vec2(126, 228), vec2(40, -150), vec2(48, 38), gold, 0.37, 2.7);
  `,world:`
    vec2 center = vec2(105, 145);
    float crown = orbit(p, center, vec2(88, 124), 0.19, 1.89);
    light(art, cream, crown * (0.38 + 0.59 * warm(art)));
    bend(art, p, vec2(53, 183), vec2(43, 58), vec2(13, 10), fabric(art), 2.21);
    bend(art, p, vec2(156, 107), vec2(39, 50), vec2(-12, 10), fabric(art), 2.04);
    light(art, rose, sweep(p, vec2(52, 183), vec2(39, 75), 2.74, 1.0) * fabric(art) * 0.77);
    light(art, lilac, sweep(p, vec2(154, 114), vec2(44, 55), 2.74, 2.5) * fabric(art) * 0.87);
    light(art, gold, sweep(p, vec2(105, 307), vec2(58, 29), 1.8, 1.6) * 0.72);
    motes(art, p, vec2(49, 225), vec2(108, -142), vec2(57, 62), cream, 0.33, 2.95);
  `},lh=`
const vec3 teal = vec3(0.42, 0.92, 0.84);
const vec3 leaf = vec3(0.82, 0.88, 0.37);

float leafColor(vec3 art) {
  return smoothstep(0.03, 0.23, art.g - art.b) * smoothstep(-0.24, 0.08, art.g - art.r);
}

float clothColor(vec3 art) {
  return max(fabric(art), smoothstep(-0.03, 0.17, art.b - art.r));
}

void breeze(inout vec3 art, vec2 p, vec2 root, vec2 tip, float width, float strength, float rate, float colorMask) {
  vec2 axis = tip - root;
  float along = dot(p - root, axis) / dot(axis, axis);
  float influence = line(p, root, tip, width) * smoothstep(0.0, 0.85, along) * colorMask;
  if (influence <= 0.002) return;
  vec2 across = normalize(vec2(axis.y, -axis.x));
  vec2 shift = across * strength * influence * sin(time * rate - along * 3.6);
  vec3 displaced = texture2D(artwork, (p + shift) * 2.8 / size).rgb;
  art = mix(art, displaced, influence);
}

void gleam(inout vec3 art, vec2 p, vec2 from, vec2 to, float width, vec3 color, float rate, float phase) {
  float gloss = smoothstep(0.16, 0.66, max(art.r, max(art.g, art.b)));
  float streak = flow(p, from, to, width, rate, phase);
  light(art, color, streak * (0.32 + 0.60 * gloss));
}

void metal(inout vec3 art, vec2 p, vec2 center, vec2 radius, float rate, float phase) {
  float gilt = smoothstep(0.03, 0.30, art.g - art.b) * smoothstep(0.31, 0.73, art.r);
  float reflection = 0.75 * sweep(p, center, radius * 1.3, rate, phase)
    + 0.44 * orbit(p, center, radius, 0.29, rate);
  light(art, cream, reflection * (0.22 + 0.78 * gilt));
}

void blaze(inout vec3 art, vec2 p, vec2 origin, vec2 extent, float rate, float phase) {
  vec2 q = (p - origin) / extent;
  float halo = spot(p, origin, extent);
  if (halo <= 0.0) return;
  float breath = 0.48 + 0.31 * pulse(rate, phase) + 0.21 * pulse(rate * 1.57, phase + 0.5);
  float tongues = pow(pulse(rate * 1.24, q.y * 9.0 + sin(q.x * 11.0 - time * 1.7) + phase), 4.0);
  light(art, ember, halo * (0.42 + 0.55 * breath));
  light(art, cream, halo * tongues * breath);
}

void reflection(inout vec3 art, vec2 p, vec2 center, vec2 radius, vec3 color, float rate) {
  float ripple = water(p, center, radius, rate);
  float crest = water(p + vec2(6.0, 4.0), center, radius, rate);
  light(art, color, ripple * 0.77 + crest * 0.26);
}

void fallingWater(inout vec3 art, vec2 p, vec2 lip, vec2 pool, float width, float phase) {
  float stream = line(p, lip, pool, width) * 0.16;
  stream += flow(p, lip, pool, width * 1.22, 1.48, phase) * 0.82;
  stream += flow(p, lip, pool, width, 1.48, phase + 0.48) * 0.52;
  light(art, ice, stream);
}

void shower(inout vec3 art, vec2 p, vec2 center, vec2 radius, float slant, float pace) {
  float mask = spot(p, center, radius);
  if (mask <= 0.0) return;
  vec2 grid = vec2(p.x - p.y * slant, p.y - time * pace) / vec2(12.0, 45.0);
  float seed = fract(sin(floor(grid.x) * 65.3) * 153.7);
  vec2 cell = fract(grid + vec2(0.0, seed));
  float drop = (1.0 - smoothstep(0.02, 0.13, abs(cell.x - 0.50)))
    * smoothstep(0.0, 0.14, cell.y) * (1.0 - smoothstep(0.18, 0.49, cell.y));
  light(art, ice, mask * drop * (0.34 + 0.59 * seed));
}
`,ah={ace:[["breeze",[72,56],[110,13],27,8,2.5,"leafColor(art)"],["gleam",[69,224],[75,32],8,"gold",.4,0],["blaze",[73,229],[65,38],3.4,.5],["motes",[69,227],[34,-116],[51,20],"ember",.52,2.4]],two:[["metal",[87,88],[12,12],2.5,.8],["reflection",[111,111],[27,40],"gold",3.9],["breeze",[63,85],[20,192],26,10,2,"clothColor(art)"]],three:[["reflection",[119,63],[41,46],"cream",4.6],["breeze",[69,68],[20,174],43,11,2.25,"fabric(art)"],["gleam",[121,226],[121,104],7,"gold",.51,.2]],four:[["blaze",[55,77],[29,34],4.2,.4],["blaze",[79,79],[27,40],3.1,1.6],["blaze",[100,72],[28,33],3.7,2.2],["breeze",[52,37],[86,57],27,6,1.8,"leafColor(art)"],["reflection",[79,203],[61,39],"gold",2.7],["motes",[74,119],[44,-58],[89,26],"cream",.3,2]],five:[["gleam",[12,98],[115,161],8,"gold",.65,.06],["gleam",[40,166],[110,126],8,"cream",.65,.54],["blaze",[76,133],[56,44],4.9,1],["motes",[75,135],[-50,51],[42,36],"ember",.56,2.4]],six:[["breeze",[29,24],[47,45],25,9,2.4,"leafColor(art)"],["metal",[65,91],[13,11],3,.5],["breeze",[76,88],[35,126],24,9,2.4,"fabric(art)"],["motes",[30,49],[98,51],[47,80],"gold",.4,2.7]],seven:[["gleam",[53,98],[144,34],10,"cream",.51,.37],["breeze",[47,35],[12,97],27,11,2.8,"fabric(art)"],["blaze",[132,60],[53,28],2.3,1.9],["motes",[39,195],[99,-39],[55,46],"ember",.42,2.5]],eight:[["gleam",[10,11],[125,60],4,"cream",.78,.08],["gleam",[10,29],[136,84],4,"gold",.78,.2],["gleam",[10,48],[137,102],4,"cream",.78,.34],["gleam",[10,66],[136,121],4,"gold",.78,.48],["gleam",[10,85],[138,140],4,"cream",.78,.62],["gleam",[10,103],[137,158],4,"gold",.78,.76],["gleam",[10,121],[138,176],4,"cream",.78,.9],["motes",[18,94],[122,55],[27,103],"gold",.67,2.45]],nine:[["gleam",[22,206],[26,31],6,"gold",.45,.36],["blaze",[135,104],[37,27],4.1,2.2],["breeze",[70,111],[115,124],23,8,2,"fabric(art)"],["motes",[131,110],[-57,-34],[39,26],"ember",.4,2]],ten:[["gleam",[27,76],[142,26],15,"gold",.62,.2],["breeze",[94,84],[40,140],34,7,2.2,"fabric(art)"],["blaze",[134,92],[49,42],2.1,1.6],["motes",[34,231],[78,-35],[55,23],"gold",.44,2.65]],page:[["breeze",[100,49],[118,18],23,9,2.65,"leafColor(art)"],["breeze",[71,89],[12,73],31,10,2,"warm(art)"],["gleam",[90,118],[109,29],8,"cream",.49,.54],["motes",[96,47],[38,58],[32,38],"gold",.36,2.65]],knight:[["breeze",[65,61],[11,47],28,12,3.2,"fabric(art)"],["gleam",[26,74],[31,19],7,"gold",.82,.2],["blaze",[125,51],[57,42],2.7,.34],["motes",[95,222],[-86,20],[48,30],"ember",.71,2.7]],queen:[["gleam",[30,142],[34,25],8,"cream",.45,.7],["blaze",[132,204],[27,26],1.95,.8],["breeze",[69,119],[121,159],38,7,1.65,"fabric(art)"],["motes",[126,211],[-37,-118],[76,30],"gold",.34,2.35]],king:[["blaze",[9,220],[38,39],4.8,.7],["gleam",[30,129],[31,18],8,"cream",.49,.1],["metal",[90,93],[10,11],2.6,.4],["motes",[15,224],[42,-72],[28,27],"ember",.56,2.7]]},nh={ace:[["fallingWater",[23,79],[19,197],5,.13],["fallingWater",[32,80],[33,199],4,.61],["fallingWater",[117,78],[124,193],5,.28],["fallingWater",[104,85],[101,177],4,.81],["reflection",[78,205],[67,45],"teal",6.2],["metal",[75,78],[44,11],2.3,.2],["motes",[77,208],[24,-37],[91,17],"ice",.68,2.75]],two:[["metal",[63,87],[12,15],2.6,0],["metal",[89,87],[13,15],2.6,2.2],["gleam",[61,79],[90,78],10,"cream",.71,.1],["reflection",[75,149],[35,21],"gold",4.2],["motes",[74,85],[8,-54],[27,12],"rose",.39,1.95]],three:[["metal",[73,41],[12,13],2.9,0],["metal",[97,57],[12,14],2.9,1.7],["metal",[77,73],[11,16],2.9,3.3],["blaze",[12,38],[36,34],3.8,1.6],["motes",[80,84],[26,-60],[66,35],"rose",.45,2.55]],four:[["breeze",[103,18],[117,74],37,10,1.8,"leafColor(art)"],["reflection",[128,129],[34,50],"ice",3.4],["metal",[84,208],[37,15],2.2,.1],["motes",[110,73],[-27,63],[38,24],"leaf",.26,2.05]],five:[["reflection",[118,101],[27,45],"gold",4.6],["shower",[96,97],[61,71],.14,47],["metal",[135,148],[12,16],2.55,.4],["breeze",[48,101],[34,190],28,8,1.75,"clothColor(art)"]],six:[["metal",[74,121],[13,15],2.34,.4],["breeze",[76,124],[71,98],22,8,2,"leafColor(art)"],["blaze",[112,74],[44,43],2,1.7],["motes",[76,101],[46,-48],[39,36],"cream",.34,2.45]],seven:[["gleam",[17,124],[138,57],29,"lilac",.46,.33],["metal",[76,34],[15,12],2.6,.1],["metal",[48,76],[16,13],2.6,1.8],["metal",[104,77],[14,14],2.6,3.5],["motes",[39,119],[84,-92],[40,61],"lilac",.39,2.55]],eight:[["breeze",[107,56],[43,119],37,10,2.6,"clothColor(art)"],["reflection",[21,131],[27,41],"ice",4.4],["metal",[47,181],[33,19],1.85,.4],["motes",[86,201],[53,-85],[42,32],"gold",.38,2.2]],nine:[["metal",[18,106],[13,22],3,.4],["gleam",[79,73],[141,62],17,"gold",.52,.1],["gleam",[146,25],[64,23],17,"cream",.44,.53],["metal",[123,189],[13,18],2.15,1]],ten:[["reflection",[60,107],[47,39],"rose",4],["blaze",[56,66],[57,40],2,1.1],["breeze",[34,160],[20,212],30,8,2.13,"clothColor(art)"],["motes",[84,204],[53,-84],[82,30],"gold",.37,2.6]],page:[["metal",[116,80],[15,14],2.7,.4],["blaze",[116,64],[24,25],3,1.5],["reflection",[125,177],[34,73],"ice",4.9],["motes",[116,74],[4,-48],[25,19],"teal",.55,2.05]],knight:[["metal",[114,21],[12,20],2.8,2.4],["breeze",[63,62],[13,113],31,9,1.9,"clothColor(art)"],["reflection",[123,203],[36,45],"rose",5.2],["motes",[101,230],[44,-27],[54,22],"ice",.58,2.6]],queen:[["metal",[90,132],[16,19],2.25,.8],["reflection",[129,87],[24,39],"ice",4],["gleam",[124,142],[41,217],37,"lilac",.42,.3],["motes",[129,117],[-28,-67],[43,35],"ice",.26,2.2]],king:[["metal",[42,50],[11,15],3,.9],["reflection",[69,228],[72,25],"teal",5.4],["gleam",[132,83],[119,193],28,"teal",.43,.1],["motes",[18,214],[110,-25],[43,24],"ice",.52,2.55]]},ih={ace:[["gleam",[75,140],[75,28],7,"ice",.65,.3],["gleam",[24,72],[127,39],38,"cream",.36,.62],["metal",[75,28],[29,13],2.5,.1],["motes",[74,35],[36,83],[63,28],"ice",.49,2.5]],two:[["gleam",[54,107],[10,27],6,"ice",.54,.04],["gleam",[100,104],[147,20],6,"cream",.54,.54],["reflection",[128,96],[26,33],"ice",3.5],["breeze",[100,130],[131,208],20,8,2.21,"clothColor(art)"]],three:[["gleam",[49,93],[22,53],6,"ice",.57,.14],["gleam",[76,171],[75,23],7,"ice",.57,.43],["gleam",[103,98],[126,63],6,"cream",.57,.75],["shower",[79,166],[83,90],.26,85],["gleam",[33,198],[113,204],31,"rose",.43,.08]],four:[["gleam",[80,29],[80,111],5,"ice",.38,.1],["gleam",[107,31],[107,113],5,"cream",.38,.43],["gleam",[132,36],[132,112],5,"ice",.38,.77],["gleam",[15,26],[72,142],34,"lilac",.32,.58],["motes",[32,59],[58,112],[39,26],"ice",.27,2.05]],five:[["gleam",[78,224],[70,133],7,"ice",.59,.42],["reflection",[109,111],[47,44],"rose",4.8],["breeze",[31,46],[17,170],27,9,2.7,"fabric(art)"],["motes",[120,138],[-81,29],[37,26],"ice",.44,2.15]],six:[["reflection",[104,211],[56,42],"ice",5.2],["gleam",[104,132],[122,91],13,"ice",.49,.25],["gleam",[121,67],[32,59],29,"lilac",.24,.56],["motes",[85,196],[29,49],[32,18],"ice",.44,2.25]],seven:[["gleam",[92,134],[102,73],12,"ice",.66,.24],["gleam",[126,56],[142,40],25,"cream",.47,.5],["breeze",[45,65],[11,132],38,12,3.06,"clothColor(art)"],["motes",[36,165],[96,-62],[46,73],"lilac",.5,2.05]],eight:[["gleam",[15,172],[15,102],6,"ice",.5,.04],["gleam",[95,153],[95,81],6,"ice",.5,.32],["gleam",[115,146],[115,91],6,"cream",.5,.62],["breeze",[53,68],[38,148],24,10,2.25,"fabric(art)"],["motes",[48,218],[95,-67],[48,35],"cream",.38,2.1]],nine:[["blaze",[16,187],[43,47],4.6,.6],["gleam",[85,83],[129,89],22,"lilac",.34,.31],["gleam",[15,45],[46,144],30,"ice",.28,.63],["motes",[17,184],[24,-61],[22,17],"gold",.48,2.05]],ten:[["reflection",[121,116],[32,34],"gold",4.5],["gleam",[115,98],[70,37],40,"cream",.39,.42],["gleam",[20,153],[96,105],25,"cream",.52,.24],["breeze",[57,169],[132,206],28,10,2.3,"fabric(art)"]],page:[["gleam",[104,113],[107,20],7,"ice",.67,.14],["breeze",[67,91],[10,123],37,12,2.7,"clothColor(art)"],["breeze",[131,235],[135,174],22,8,2.8,"leafColor(art)"],["motes",[26,187],[115,-57],[51,45],"cream",.47,2.5]],knight:[["gleam",[41,77],[44,22],7,"ice",.79,.3],["breeze",[55,68],[10,119],33,12,3.25,"clothColor(art)"],["shower",[108,153],[61,84],-.55,101],["motes",[117,190],[-110,28],[46,64],"ice",.71,2.75]],queen:[["gleam",[68,175],[68,37],7,"ice",.54,.27],["breeze",[40,29],[12,100],31,9,2.55,"fabric(art)"],["gleam",[129,100],[105,177],34,"lilac",.4,.26],["motes",[128,112],[-45,-61],[40,26],"ice",.41,2]],king:[["gleam",[70,217],[70,122],8,"ice",.57,.33],["metal",[68,115],[17,7],2.92,.27],["gleam",[134,53],[20,51],22,"ice",.34,.08],["breeze",[123,199],[137,239],20,8,1.9,"clothColor(art)"]]},ch={ace:[["metal",[74,52],[29,29],2.5,.2],["gleam",[49,73],[98,28],13,"cream",.54,.35],["breeze",[37,108],[19,175],27,9,2,"leafColor(art)"],["motes",[75,124],[-45,100],[75,27],"gold",.38,2.45]],two:[["metal",[15,60],[18,17],3,.2],["metal",[133,35],[17,17],3,3.1],["gleam",[24,63],[129,35],13,"teal",.6,.31],["breeze",[78,135],[23,172],42,11,2.9,"leafColor(art)"],["reflection",[124,105],[30,25],"teal",3.8]],three:[["metal",[29,27],[13,13],2.3,.2],["metal",[76,23],[12,10],2.3,1.4],["metal",[124,25],[12,12],2.3,2.8],["gleam",[42,202],[125,171],25,"cream",.37,.18],["motes",[81,72],[46,86],[55,20],"gold",.34,2.4]],four:[["metal",[74,82],[14,14],2.28,.1],["metal",[56,225],[18,8],2.28,1.8],["metal",[120,223],[19,8],2.28,3.6],["gleam",[139,38],[101,69],26,"gold",.37,.3],["motes",[122,130],[-84,92],[56,59],"gold",.33,2.15]],five:[["blaze",[119,56],[43,59],2.9,.3],["gleam",[119,15],[109,102],24,"gold",.54,.35],["motes",[87,52],[38,158],[113,74],"ice",.49,2.7],["motes",[39,94],[-18,124],[75,89],"ice",.46,2.2]],six:[["metal",[67,111],[10,6],3.15,.5],["gleam",[21,115],[22,147],13,"gold",.52,.42],["breeze",[103,34],[139,17],31,8,2.24,"leafColor(art)"],["motes",[31,210],[70,-66],[67,44],"gold",.36,2.35]],seven:[["metal",[121,58],[14,11],2.6,.2],["metal",[100,84],[12,11],2.6,1.2],["metal",[135,136],[14,14],2.6,2.5],["breeze",[132,81],[119,146],28,9,2.34,"leafColor(art)"],["motes",[118,94],[-44,100],[57,57],"leaf",.38,2.4]],eight:[["blaze",[72,175],[38,29],5.1,.3],["metal",[128,219],[20,12],2.92,1.2],["gleam",[137,39],[82,155],31,"cream",.42,.19],["motes",[77,175],[28,-49],[21,15],"ember",.8,2.8]],nine:[["breeze",[132,103],[115,190],39,11,2.5,"leafColor(art)"],["metal",[125,135],[13,13],2.5,.27],["metal",[117,212],[13,13],2.5,2.8],["gleam",[117,21],[108,44],11,"gold",.46,.3],["motes",[118,169],[-35,-66],[84,39],"leaf",.37,2.55]],ten:[["gleam",[18,69],[131,37],35,"gold",.42,.25],["metal",[42,29],[12,12],2.3,.4],["metal",[127,30],[12,12],2.3,2.6],["blaze",[91,143],[51,35],2.6,1.9],["motes",[70,53],[45,75],[50,33],"gold",.33,2.45]],page:[["metal",[102,79],[14,15],3.1,.4],["gleam",[89,88],[110,69],9,"cream",.58,.18],["breeze",[109,226],[138,175],30,10,2.65,"leafColor(art)"],["motes",[108,92],[-30,-47],[35,13],"gold",.4,2.35]],knight:[["metal",[81,29],[12,12],3.01,.35],["breeze",[104,64],[86,103],21,9,2.4,"clothColor(art)"],["gleam",[90,217],[145,179],27,"gold",.35,.62],["motes",[81,230],[58,-59],[73,31],"gold",.38,2.55]],queen:[["metal",[79,117],[29,25],2.7,.41],["gleam",[59,126],[96,102],12,"gold",.44,.1],["blaze",[135,27],[30,29],3.55,.85],["breeze",[38,210],[13,173],23,7,2.18,"leafColor(art)"],["motes",[27,199],[85,-54],[57,47],"rose",.34,2.65]],king:[["metal",[134,152],[16,10],2.72,.1],["metal",[40,111],[9,12],2.45,.81],["gleam",[84,87],[118,102],19,"gold",.4,.52],["breeze",[18,233],[43,213],26,8,2.17,"leafColor(art)"],["motes",[126,88],[-74,56],[43,39],"gold",.34,2.3]]};function T1(u){return Array.isArray(u)?`vec2(${u.map(T1).join(", ")})`:Number.isInteger(u)?u.toFixed(1):String(u)}const uh=Object.fromEntries(Object.entries({wands:ah,cups:nh,swords:ih,pentacles:ch}).flatMap(([u,f])=>Object.entries(f).map(([d,s])=>[`${u}-${d}`,["vec2 q = p / 1.4;",...s.map(([m,...b])=>`${m}(art, q, ${b.map(T1).join(", ")});`)].join(`
`)]))),sh=`
const vec3 gold = vec3(1.0, 0.74, 0.32);
const vec3 cream = vec3(1.0, 0.91, 0.63);
const vec3 ice = vec3(0.64, 0.84, 1.0);
const vec3 lilac = vec3(0.77, 0.64, 1.0);
const vec3 rose = vec3(1.0, 0.60, 0.61);
const vec3 ember = vec3(1.0, 0.39, 0.12);

float pulse(float speed, float phase) {
  return 0.5 + 0.5 * sin(time * speed + phase);
}

float spot(vec2 p, vec2 center, vec2 radius) {
  float edge = max(0.0, 1.0 - length((p - center) / radius));
  return edge * edge;
}

void light(inout vec3 art, vec3 color, float amount) {
  art += color * (1.0 - art) * clamp(amount, 0.0, 1.0);
}

float warm(vec3 art) {
  return smoothstep(0.03, 0.28, art.r - art.b) * smoothstep(0.18, 0.70, art.r);
}

float fabric(vec3 art) {
  return smoothstep(0.03, 0.24, art.r - art.g) * smoothstep(-0.20, -0.01, art.g - art.b);
}

float flow(vec2 p, vec2 start, vec2 end, float width, float repeatRate, float phase) {
  vec2 axis = end - start;
  float along = dot(p - start, axis) / dot(axis, axis);
  float distance = length(p - start - axis * along);
  float banks = 1.0 - smoothstep(width * 0.12, width, distance);
  float ends = smoothstep(-0.06, 0.14, along) * (1.0 - smoothstep(0.78, 1.04, along));
  float crest = pow(0.5 + 0.5 * cos(6.28318 * (along - time * repeatRate + phase)), 10.0);
  return banks * ends * crest;
}

float orbit(vec2 p, vec2 center, vec2 radius, float width, float speed) {
  vec2 q = (p - center) / radius;
  float rim = 1.0 - smoothstep(0.0, width, abs(length(q) - 1.0));
  if (rim <= 0.0) return 0.0;
  float angle = atan(q.y, q.x + 0.0001);
  return rim * (0.15 + 0.56 * pow(pulse(speed, -angle), 10.0)
    + 0.29 * pow(pulse(-speed * 0.7, angle + 2.8), 18.0));
}

float sweep(vec2 p, vec2 center, vec2 radius, float speed, float phase) {
  vec2 q = (p - center) / radius;
  float mask = spot(p, center, radius);
  float streak = pow(pulse(speed, -2.9 * q.x - 2.2 * q.y + phase), 7.0);
  return mask * (0.15 + streak);
}

void bend(inout vec3 art, vec2 p, vec2 center, vec2 radius, vec2 direction, float tintMask, float speed) {
  float shape = spot(p, center, radius) * tintMask;
  if (shape <= 0.002) return;
  vec2 offset = direction * sin(time * speed + p.y * 0.055 + p.x * 0.035) * shape;
  art = mix(art, texture2D(artwork, (p + offset) * 2.0 / size).rgb, min(1.0, shape * 2.8));
}

float water(vec2 p, vec2 center, vec2 radius, float speed) {
  float envelope = spot(p, center, radius);
  float ripples = pow(pulse(speed, -p.y * 0.25 + 0.5 * sin(p.x * 0.29)), 7.0);
  return envelope * (0.10 + ripples);
}

void motes(inout vec3 art, vec2 p, vec2 start, vec2 travel, vec2 spread, vec3 color, float pace, float scale) {
  vec2 end = start + travel;
  vec2 padding = abs(spread) * 0.75 + vec2(13.0);
  if (any(lessThan(p, min(start, end) - padding)) || any(greaterThan(p, max(start, end) + padding))) return;
  float glow = 0.0;
  for (int i = 0; i < 7; i++) {
    float seed = float(i);
    float age = fract(time * pace * (0.81 + 0.38 * fract(seed * 0.61)) + seed * 0.3819);
    vec2 offset = vec2(fract(seed * 0.618 + 0.31), fract(seed * 0.414 + 0.22)) - 0.5;
    vec2 center = start + offset * spread + travel * age;
    center += vec2(sin(age * 6.0 + seed), cos(age * 7.0 + seed)) * vec2(5.0, 3.0);
    float life = smoothstep(0.0, 0.16, age) * (1.0 - smoothstep(0.62, 1.0, age));
    float radius = scale * (0.7 + 0.4 * fract(seed * 0.53));
    glow += life * (0.73 * spot(p, center, vec2(radius)) + 0.31 * spot(p, center, vec2(radius * 2.35)));
  }
  light(art, color, glow);
}

float line(vec2 p, vec2 start, vec2 end, float width) {
  vec2 axis = end - start;
  float along = clamp(dot(p - start, axis) / dot(axis, axis), 0.0, 1.0);
  return 1.0 - smoothstep(width * 0.12, width, length(p - start - axis * along));
}
`,rh=`
void main() {
  vec2 p = uv * size * 0.5;
  vec4 layer = vec4(0.0);
  if (p.x > 9.0 && p.x < 201.0 && p.y > 22.0 && p.y < 346.0) {
    vec3 original = texture2D(artwork, uv).rgb;
    vec3 art = original;
    animate(p, art);
    float edges = smoothstep(9.0, 18.0, p.x) * (1.0 - smoothstep(192.0, 201.0, p.x))
      * smoothstep(22.0, 30.0, p.y) * (1.0 - smoothstep(338.0, 346.0, p.y));
    if (length(art - original) > 0.001) layer = vec4(art, edges);
  }
  gl_FragColor = overFrame(layer, frameOverlay(uv * size));
}
`,E1=Object.fromEntries([...Object.entries(th).map(([u,f])=>[u,i1(f)]),...Object.entries(uh).map(([u,f])=>[u,i1(f,lh)])]);function i1(u,f=""){return`${sh}
${f}
void animate(vec2 p, inout vec3 art) {
${u}
}
${rh}`}const oh=Object.keys(E1);function fh({id:u,imageRef:f,thumbnail:d}){return r.jsx(kc,{imageRef:f,name:u,shader:E1[u],shared:!0,thumbnail:d})}const mi=118,fa=229,dh=[`M5 217 C12 217 19 222 20 227 C28 229 28 240 36 242
    L35 252 C47 250 53 258 57 261 C64 257 74 264 77 271
    C87 269 88 259 102 261 C116 259 117 266 125 271 C133 272 135 280 137 286
    C148 287 156 293 164 299 C174 300 186 306 192 311
    C176 312 169 308 162 311 C148 307 144 312 133 308 L121 311 L106 307
    C99 308 92 304 84 305 C67 300 60 304 47 302 C28 302 18 293 5 298 Z`,`M267 197 C279 193 291 192 300 186 C306 182 313 184 321 183
    C327 179 326 173 334 171 C341 169 341 172 346 171 C353 169 354 156 362 153
    C370 147 377 151 380 145 C386 144 391 137 397 135 L412 132
    L414 195 C405 198 401 193 396 191 C386 199 379 199 373 199
    C367 204 361 206 352 205 C340 211 330 209 320 205
    C313 207 305 201 300 200 C289 201 278 197 267 197 Z`];let ri;function mh(u){if(ri)return ri;const f=document.createElement("canvas");f.width=u,f.height=fa;const d=f.getContext("2d",{willReadFrequently:!0});return d.translate(0,-mi),d.filter="blur(2px)",d.lineWidth=5,ri=new Uint8Array(u*fa*4),dh.forEach((s,m)=>{const b=new Path2D(s);d.clearRect(0,mi,u,fa),d.fill(b),d.stroke(b);const{data:C}=d.getImageData(0,0,u,fa);for(let w=0;w<C.length;w+=4)ri[w+m]=C[w+3]}),ri}const vh={cloudMasks:u=>[u,fa,mh(u)]},hh=`
uniform sampler2D cloudMasks;

const vec2 moonCenter = vec2(208.0, 190.0);
const vec2 moonRadius = vec2(149.0, 147.0);

float diskMask(vec2 p) {
  float distance = length((p - moonCenter) / moonRadius);
  return 1.0 - smoothstep(0.992, 1.008, distance);
}

vec4 lunarHalo(vec2 p, vec3 original) {
  vec2 disk = (p - moonCenter) / moonRadius;
  float edge = length(disk) - 1.0;
  if (edge < -0.02 || edge > 0.28) return vec4(0.0);

  float pulse = 0.5 + 0.5 * sin(time * 1.18);
  float glow = exp(-max(edge, 0.0) / mix(0.065, 0.12, pulse));
  float rim = smoothstep(-0.02, 0.02, edge) * (1.0 - smoothstep(0.20, 0.28, edge));
  float sky = smoothstep(47.0, 66.0, p.y) * (1.0 - smoothstep(0.015, 0.16, original.r - original.b));
  return vec4(0.78, 0.70, 0.97, rim * glow * sky * mix(0.07, 0.34, pulse));
}

vec4 lunarLight(vec2 p, vec3 surface) {
  vec2 disk = (p - moonCenter) / moonRadius;
  float travel = mix(-1.65, 1.65, fract(time / 6.4));
  float distance = (dot(disk, vec2(0.84, 0.54)) - travel) / 0.38;
  float beam = exp(-distance * distance);
  vec3 color = mix(surface * 0.86, surface * 1.08, beam);
  color = mix(color, vec3(1.0, 0.96, 0.85), 0.23 * beam);
  return vec4(color, diskMask(p) * smoothstep(45.0, 52.0, p.y));
}

vec2 cloudMaskAt(vec2 p) {
  return texture2D(cloudMasks, vec2(p.x / size.x, (p.y - ${mi}.0) / ${fa}.0)).rg;
}

vec3 restoredSky(vec2 p, vec2 mask) {
  // Отражённая выборка сохраняет кривизну диска на месте исходного облака.
  vec2 moonSample = vec2(2.0 * moonCenter.x - p.x, p.y);
  vec3 surface = texture2D(artwork, moonSample / size).rgb;
  vec2 skySample = vec2(clamp(p.x * 0.38, 14.0, 51.0), p.y - 62.0);
  if (mask.g > mask.r) skySample = vec2(clamp(p.x, 368.0, 400.0), p.y - 63.0);
  vec3 sky = texture2D(artwork, skySample / size).rgb;
  return mix(sky, surface, diskMask(p));
}

float cloudDensity(vec2 p, vec2 layer) {
  float shape = dot(cloudMaskAt(p), layer);
  if (shape <= 0.0) return 0.0;

  vec3 painted = texture2D(artwork, p / size).rgb;
  float moonlight = smoothstep(0.12, 0.29, painted.r - painted.b);
  float boundary = smoothstep(8.0, 34.0, p.x) * (1.0 - smoothstep(386.0, 412.0, p.x));
  return shape * boundary * (1.0 - moonlight * diskMask(p));
}

vec4 cloudAt(vec2 p, vec2 samplePoint, vec2 layer) {
  float density = cloudDensity(samplePoint, layer);
  if (density <= 0.0) return vec4(0.0);

  vec3 painted = texture2D(artwork, samplePoint / size).rgb;
  float outer = cloudDensity(samplePoint - vec2(0.0, 3.0), layer);
  float disk = diskMask(p);
  float silver = smoothstep(0.0, 0.42, density - outer) * disk;
  vec3 color = mix(painted, vec3(0.89, 0.86, 0.99), silver * 0.68);
  return vec4(color, density * mix(0.92, 0.84, disk));
}

vec4 driftingCloud(vec2 p, vec2 layer, float phase, float travel) {
  // Две копии смещены на полцикла и растворяются перед повтором.
  float nextPhase = fract(phase + 0.5);
  float weight = sin(phase * 3.141593);
  weight *= weight;
  vec4 first = cloudAt(p, p + vec2((phase - 0.5) * travel, 0.0), layer);
  vec4 next = cloudAt(p, p + vec2((nextPhase - 0.5) * travel, 0.0), layer);
  float firstAlpha = first.a * weight;
  float nextAlpha = next.a * (1.0 - weight);
  float alpha = firstAlpha + nextAlpha;
  return vec4((first.rgb * firstAlpha + next.rgb * nextAlpha) / max(alpha, 0.001), alpha);
}

vec4 moonSky(vec2 p) {
  vec3 original = texture2D(artwork, uv).rgb;
  vec4 scene = vec4(0.0);
  vec3 background = original;
  if (p.y > ${mi}.0 && p.y < ${mi+fa}.0 && p.x > 8.0 && p.x < 412.0) {
    vec2 mask = cloudMaskAt(p);
    float repair = max(mask.r, mask.g);
    if (repair > 0.0) {
      vec3 restored = restoredSky(p, mask);
      background = mix(original, restored, repair);
      scene = vec4(restored, repair);
    }
  }
  scene = overFrame(scene, lunarHalo(p, background));
  scene = overFrame(scene, lunarLight(p, background));
  if (p.y > 122.0 && p.y < 320.0) {
    float fade = smoothstep(9.0, 18.0, p.x) * (1.0 - smoothstep(402.0, 411.0, p.x));
    vec4 distant = driftingCloud(p, vec2(0.0, 1.0), fract(time / 23.0 + 0.19), 150.0);
    vec4 near = driftingCloud(p, vec2(1.0, 0.0), fract(time / 16.0 + 0.42), 144.0);
    distant.a *= fade;
    near.a *= fade;
    scene = overFrame(overFrame(scene, distant), near);
  }
  return scene;
}

vec4 lakeReflection(vec2 p, vec3 original) {
  float depth = clamp((p.y - 462.0) / 235.0, 0.0, 1.0);
  float distance = abs(p.x - mix(207.0, 213.0, depth));
  float banks = 1.0 - smoothstep(mix(58.0, 90.0, depth), mix(103.0, 132.0, depth), distance);
  float water = smoothstep(462.0, 480.0, p.y) * (1.0 - smoothstep(672.0, 692.0, p.y));
  float coverage = banks * water;
  if (coverage <= 0.0) return vec4(0.0);

  // Расстояние между гребнями растёт к переднему плану.
  float wave = 43.0 * log(1.0 + 3.0 * depth) - time * 3.2 + 0.7 * sin(p.x * 0.028);
  float crossWave = p.x * 0.086 + p.y * 0.042 + time * 0.68;
  vec2 offset = vec2(7.8 * sin(wave) + 3.2 * sin(wave * 0.64 + crossWave), 1.8 * cos(wave + crossWave));
  offset *= coverage * mix(0.26, 1.0, depth);
  vec3 reflection = texture2D(artwork, (p + offset) / size).rgb;

  float warm = smoothstep(0.02, 0.29, reflection.r - reflection.b);
  float crest = pow(0.5 + 0.5 * cos(wave + 0.65 * sin(crossWave)), 3.0);
  float lit = warm * smoothstep(0.24, 0.67, reflection.r);
  vec3 color = reflection * (1.0 - lit * (1.0 - crest) * 0.28);
  color = mix(color, vec3(1.0, 0.95, 0.80), crest * lit * 0.52);
  return vec4(color, coverage * max(0.68, smoothstep(0.03, 0.27, original.r - original.b)));
}

void main() {
  vec2 p = uv * size;
  vec4 scene = vec4(0.0);
  if (p.y > 46.0 && p.y < 380.0) {
    scene = moonSky(p);
  }
  if (p.y > 462.0 && p.y < 692.0) {
    scene = lakeReflection(p, texture2D(artwork, uv).rgb);
  }
  gl_FragColor = overFrame(scene, frameOverlay(p));
}
`;function ph({imageRef:u}){return r.jsx(kc,{imageRef:u,name:"moon",shader:hh,textures:vh})}const Hc=28,gr=49,c1=692;function yr(u){return u-Math.floor(u)}function gh(u){const f=Math.max(0,Math.min(1,u));return f*f*(3-2*f)}function yh(u){const f=u.getContext("2d");if(!f)return null;const{width:d,height:s}=u,m=Array.from({length:Hc},(A,g)=>{const U=yr(Math.sin(g*67.13+12.4)*43758.55),R=yr(Math.sin(g*127.1+29)*43758.55);return{xOffset:(g*11%Hc+R)/Hc,y:gr+(c1-gr)*(g+R)/Hc,speed:11+12*U,size:4.5+5.6*U**1.3,opacity:.25+.36*U,phase:R*2*Math.PI}}),b=document.createElement("canvas");b.width=16,b.height=16;const C=b.getContext("2d"),w=C.createRadialGradient(8,8,0,8,8,8);return w.addColorStop(0,"#fff4dc"),w.addColorStop(.3,"#ffeecdc7"),w.addColorStop(.6,"#dbe8ff2e"),w.addColorStop(1,"#dbe8ff00"),C.fillStyle=w,C.fillRect(0,0,16,16),A=>{f.clearRect(0,0,d,s);for(const g of m){const U=yr(g.xOffset+A*g.speed/d)*d,R=9*Math.sin(A*.54+g.phase)+4*Math.sin(A*1.06+U*.026),Q=g.y+R,D=Math.min(U-12,d-12-U,Q-gr,c1-Q),L=.71+.29*Math.sin(A*.87+g.phase),W=g.size*1.42;f.globalAlpha=g.opacity*L*gh(D/28),f.drawImage(b,U-W/2,Q-g.size/2,W,g.size)}f.globalAlpha=1}}const bh=`
const vec2 star = vec2(209.0, 161.0);

float goldMask(vec3 color) {
  return smoothstep(0.09, 0.31, color.r - color.b) * smoothstep(0.25, 0.57, color.r);
}

float twinkle(vec2 p, vec2 center, float phase, float scale) {
  vec2 delta = abs(p - center) / scale;
  if (max(delta.x, delta.y) > 27.0) return 0.0;
  float radius = length(delta);
  float pulse = pow(0.5 + 0.5 * sin(time * 1.45 + phase), 2.0);
  float crossLight = exp(-delta.x * 1.7 - delta.y * 0.33) + exp(-delta.x * 0.36 - delta.y * 1.9);
  float halo = exp(-radius * radius / mix(115.0, 220.0, pulse));
  float light = 0.22 * crossLight * pulse + halo * mix(0.29, 0.54, pulse);
  return min(light, 0.92) * (1.0 - smoothstep(16.0, 27.0, radius));
}

vec4 starlight(vec2 p, vec3 original) {
  vec2 delta = p - star;
  float distance = length(delta);
  float boundary = smoothstep(44.0, 59.0, p.y) * (1.0 - smoothstep(325.0, 348.0, p.y));
  float halo = exp(-distance / 28.0) * (1.0 - smoothstep(74.0, 118.0, distance));
  float phase = distance * 0.057 - time * 3.0;
  float pulse = 0.5 + 0.5 * sin(phase);
  float sweep = pulse * pulse * smoothstep(7.0, 28.0, distance) * (1.0 - smoothstep(111.0, 173.0, distance));
  float rays = goldMask(original) * (1.0 - smoothstep(152.0, 190.0, distance));
  vec3 color = original * (1.0 - 0.19 * rays * (1.0 - pulse));
  color = mix(color, vec3(1.0, 0.97, 0.78), 0.66 * rays * sweep + halo * (0.13 + 0.11 * sin(time * 1.55 + 1.0)));

  float smallStars = twinkle(p, vec2(56.0, 35.0), 1.4, 0.72)
    + twinkle(p, vec2(355.0, 74.0), 0.4, 1.25)
    + twinkle(p, vec2(50.0, 246.0), 3.6, 1.15)
    + twinkle(p, vec2(121.0, 301.0), 5.0, 1.1)
    + twinkle(p, vec2(269.0, 279.0), 2.6, 0.82);
  color = mix(original, color, boundary);
  float coverage = boundary * max(rays, smoothstep(0.002, 0.043, halo));
  return overFrame(vec4(color, coverage), vec4(1.0, 0.94, 0.73, smallStars));
}

float riverMask(vec2 p) {
  float left = 157.0 + 89.0 * smoothstep(474.0, 508.0, p.y) - 229.0 * smoothstep(508.0, 567.0, p.y);
  float right = 302.0 + 68.0 * smoothstep(485.0, 515.0, p.y) - 119.0 * smoothstep(521.0, 593.0, p.y)
    + 147.0 * smoothstep(603.0, 651.0, p.y);
  float banks = smoothstep(left, left + 20.0, p.x) * (1.0 - smoothstep(right - 20.0, right, p.x));
  return banks * smoothstep(472.0, 496.0, p.y) * (1.0 - smoothstep(676.0, 697.0, p.y));
}

vec4 riverLight(vec2 p, vec3 original) {
  float flow = smoothstep(474.0, 697.0, p.y);
  float mask = riverMask(p);
  if (mask <= 0.0) return vec4(0.0);

  float wave = p.y * 0.19 - time * 3.1 + sin(p.x * 0.035 + p.y * 0.046);
  vec2 refraction = vec2(4.1 * sin(wave) + 1.5 * sin(wave * 1.7), 1.5 * cos(wave + p.x * 0.035));
  vec3 water = texture2D(artwork, (p + refraction * mix(0.20, 1.0, flow) * mask) / size).rgb;
  float glint = pow(0.5 + 0.5 * sin(wave + 0.74 * sin(p.x * 0.15 - time * 1.3)), 3.0);
  float reflection = goldMask(water);
  water *= 1.0 - 0.22 * reflection * (1.0 - glint);
  water = mix(water, vec3(1.0, 0.95, 0.69), glint * (0.10 + 0.68 * reflection));
  float blue = smoothstep(0.015, 0.12, original.b - original.r);
  return vec4(water, mask * max(0.48 * blue, max(reflection, goldMask(original))));
}

void main() {
  vec2 p = uv * size;
  vec3 original = texture2D(artwork, uv).rgb;
  vec4 scene = vec4(0.0);
  if (p.y < 348.0) scene = starlight(p, original);
  if (p.y > 472.0 && p.y < 697.0) scene = riverLight(p, original);
  gl_FragColor = overFrame(scene, frameOverlay(p));
}
`;function Sh({imageRef:u}){return r.jsx(kc,{imageRef:u,name:"star",shader:bh,particles:yh})}const u1=36,Yt=8,xh=58;function jh(u,f,d){return u<f?[Yt+u,Yt]:(u-=f,u<d?[Yt+f,Yt+u]:(u-=d,u<f?[Yt+f-u,Yt+d]:[Yt,Yt+d-(u-f)]))}function zh(u,f,d){const s=u.getContext("2d");if(!s)return null;const{width:m,height:b}=u,C=m-2*Yt,w=b-2*Yt,A=2*(C+w),g=Array.from({length:u1},(D,L)=>{const W=Math.sin(L*127.1+29)*43758.5453,ee=W-Math.floor(W),[ue,re]=jh(A*(L+.2+.6*ee)/u1,C,w),Y=ue-f,I=re-d,k=Math.hypot(Y,I),ae=96/Math.hypot(Y,I*1.035),H=k*(1-ae)/(62+46*ee),te=H+.3+.7*ee;return{dx:Y,dy:I,distance:k,rim:ae,travel:H,period:te,offset:te*ee,seed:ee}}),U=document.createElement("canvas");U.width=16,U.height=16;const R=U.getContext("2d"),Q=R.createRadialGradient(8,8,0,8,8,8);return Q.addColorStop(0,"#fffbe2"),Q.addColorStop(.25,"#ffe4a7"),Q.addColorStop(.55,"#ffb95655"),Q.addColorStop(1,"#ff931900"),R.fillStyle=Q,R.fillRect(0,0,16,16),D=>{s.clearRect(0,0,m,b);for(const{dx:L,dy:W,distance:ee,rim:ue,travel:re,period:Y,offset:I,seed:k}of g){const ae=(D+I)%Y;if(ae>=re)continue;const H=ae/re,te=ue+(1-ue)*H,Ne=Math.sin(Math.PI*H)*(6+8*k)*Math.sin(ae*1.8+k*9),Xe=f+L*te-W/ee*Ne,Ce=d+W*te+L/ee*Ne,qe=Math.min(Xe,m-Xe,Ce,b-Ce)-Yt,De=Math.max(0,Math.min(1,qe/xh)),Je=De*De*(3-2*De),ne=5+6*k;s.globalAlpha=(.7+.3*k)*Math.min(1,ae*5)*Je,s.drawImage(U,Xe-ne/2,Ce-ne/2,ne,ne)}s.globalAlpha=1}}const Ar=527,tn=173,Th=[`M259 553 C258 548 266 546 270 545 C271 538 280 533 290 532
    C296 532 301 533 306 537 C313 539 315 543 313 546
    C320 547 320 553 315 557 C317 561 310 566 305 568
    C300 572 296 573 289 573 C286 584 291 600 289 618
    L287 627 L285 627 C287 609 284 596 283 582
    C281 578 278 576 277 572 C272 571 267 568 263 564
    C256 562 253 557 259 553 Z`,`M36 575 C35 568 40 564 43 560 C40 555 45 551 53 549
    C58 544 65 543 73 544 C81 539 93 538 102 543
    C110 543 116 547 123 550 C130 550 140 550 142 557
    C145 563 153 568 154 574 C158 578 160 584 156 589
    C157 596 153 603 146 606 C140 609 130 608 121 610
    C112 615 105 612 99 617 C96 636 97 647 93 662
    C91 675 90 687 88 695 L85 695 C88 678 87 664 90 651
    C91 637 90 627 90 618 C87 616 83 614 83 611
    C73 612 64 609 55 610 C46 609 42 605 43 599
    C38 597 37 591 41 588 C36 584 34 580 36 575 Z`,`M327 583 C332 579 337 577 343 576 C346 570 353 564 361 564
    C370 560 381 562 389 564 C397 563 407 566 411 571
    L413 614 C407 616 400 614 392 615 C387 620 379 623 372 622
    C371 635 375 647 377 660 C380 670 382 685 381 695
    L378 695 C378 682 376 671 373 661 C370 647 369 634 367 624
    C359 623 354 618 353 615 C343 616 335 613 333 609
    C325 607 322 603 324 598 C321 593 323 587 327 583 Z`,`M179 646 C178 638 186 632 195 629 C202 623 210 625 217 626
    C225 619 234 616 245 617 C252 617 261 621 269 624
    C275 626 279 633 278 639 C286 641 291 647 295 652
    C301 657 301 665 297 670 C294 680 286 681 279 679
    C270 678 264 682 259 684 C250 692 241 693 225 691
    C225 695 224 697 223 700 L219 700 L220 691
    C211 690 204 692 200 696 C194 700 183 699 180 693
    C172 690 171 683 173 678 C169 672 172 667 176 664
    C170 657 173 651 179 646 Z`];let oi;function Eh(u){if(oi)return oi;const f=document.createElement("canvas");f.width=u,f.height=tn;const d=f.getContext("2d",{willReadFrequently:!0});return d.translate(0,-Ar),oi=new Uint8Array(u*tn*4),Th.forEach((s,m)=>{d.clearRect(0,Ar,u,tn),d.fill(new Path2D(s));const{data:b}=d.getImageData(0,0,u,tn);for(let C=0;C<b.length;C+=4)oi[C+m]=b[C+3]}),oi}const A1=207,C1=192,Ah="./assets/sun-field.webp",Ch=`
uniform sampler2D fieldPlate;
uniform sampler2D plantMasks;
const float fieldTop = ${Ar}.0;
const vec2 fieldSize = vec2(420.0, ${tn}.0);
const vec2 sun = vec2(${A1}.0, ${C1}.0);

vec2 fieldUv(vec2 p) {
  return (p - vec2(0.0, fieldTop)) / fieldSize;
}

vec4 masksAt(vec2 p) {
  vec2 local = fieldUv(p);
  if (local.y < 0.0 || local.y >= 1.0 || local.x < 0.0 || local.x >= 1.0) return vec4(0.0);
  return texture2D(plantMasks, local);
}

float hole(vec2 p) {
  vec4 mask = masksAt(p);
  return max(max(mask.r, mask.g), max(mask.b, mask.a));
}

void paintPoppy(inout vec3 color, inout float coverage, vec2 p, vec4 bounds, vec2 anchor,
                vec4 channel, float phase, vec2 bend, float margin) {
  if (p.x < bounds.x || p.y < bounds.y || p.x > bounds.z || p.y > bounds.w) return;

  float gust = 0.76 * sin(time * 1.85 + phase) + 0.24 * sin(time * 3.2 + phase);
  float angle = mix(bend.x, bend.y, 0.5 + 0.5 * gust);
  float c = cos(angle);
  float s = sin(angle);
  vec2 source = anchor + mat2(c, -s, s, c) * (p - anchor);
  float alpha = dot(masksAt(source), channel) * margin;
  if (alpha > 0.0) {
    color = mix(color, texture2D(artwork, source / size).rgb, alpha);
    coverage = max(coverage, alpha);
  }
}

float hashCell(vec2 point) {
  vec3 cell = fract(vec3(point.xyx) * 0.1031);
  cell += dot(cell, cell.yzx + 33.33);
  return fract((cell.x + cell.y) * cell.z);
}

float valueNoise(vec2 point) {
  vec2 cell = floor(point);
  vec2 blend = fract(point);
  blend = blend * blend * (3.0 - 2.0 * blend);
  float top = mix(hashCell(cell), hashCell(cell + vec2(1.0, 0.0)), blend.x);
  float bottom = mix(hashCell(cell + vec2(0.0, 1.0)), hashCell(cell + vec2(1.0, 1.0)), blend.x);
  return mix(top, bottom, blend.y);
}

vec4 coronaOverlay(vec2 p, float artworkMask) {
  vec2 delta = (p - sun) * vec2(1.0, 1.035);
  float radius = length(delta);
  float cloudTop = min(375.0, min(255.0 + 0.65 * p.x, 507.0 - 0.49 * p.x));
  float sky = 1.0 - smoothstep(cloudTop - 18.0, cloudTop, p.y);
  if (radius <= 94.0 || radius >= 209.0 || artworkMask <= 0.0 || sky <= 0.0) return vec4(0.0);

  float angle = atan(delta.y, delta.x);
  float outward = max(0.0, radius - 97.0);
  float turn = angle - 0.23 * time;
  vec2 arc = vec2(cos(turn), sin(turn));
  float surge = valueNoise(3.6 * arc + time * vec2(0.21, -0.17));
  float agitation = valueNoise(7.2 * arc + time * vec2(-0.29, 0.18));
  float waves = 0.5 + 0.5 * sin(4.0 * turn + 2.5 * surge + 0.48 * time);
  float activity = smoothstep(0.24, 0.81, 0.46 * surge + 0.20 * agitation + 0.34 * waves);

  // От обода расходятся неровные волны. Внешние гребни загибаются по ходу движения.
  float curled = turn + outward * (0.004 + 0.002 * sin(4.0 * angle - 0.68 * time));
  vec2 trail = vec2(cos(curled), sin(curled));
  float eddies = valueNoise(8.8 * trail + vec2(0.063 * outward - 0.92 * time, -0.035 * outward));
  float filaments = valueNoise(16.0 * trail + vec2(0.12 * outward - 1.43 * time, 0.067 * outward));
  float crest = mix(21.0, 104.0, activity) + 14.0 * (eddies - 0.5);
  float body = 1.0 - smoothstep(crest * 0.32, crest, outward);
  float folds = smoothstep(0.15, 0.76, 0.68 * eddies + 0.32 * filaments);
  float plasma = body * folds * mix(0.19, 1.0, activity) * exp(-0.0075 * outward);
  float rim = exp(-abs(radius - (97.7 + 3.5 * activity)) / (3.6 + 3.0 * activity));
  rim *= mix(0.28, 1.0, activity);
  // Гребень каждого всполоха проходит от диска к внешней части короны.
  float age = fract(0.50 * time + 0.25 * sin(3.0 * turn) + 0.12 * sin(7.0 * turn + 1.7 * surge));
  float head = mix(7.0, 110.0, age) + 14.0 * (eddies - 0.5);
  float distance = outward - head;
  float ridge = exp(-abs(distance) / (5.2 + 5.8 * age));
  float wake = exp(min(0.0, distance) / (11.0 + 20.0 * age)) * (1.0 - smoothstep(-4.0, 11.0, distance));
  float life = smoothstep(0.02, 0.20, age) * (1.0 - smoothstep(0.78, 1.0, age));
  float flare = (0.69 * ridge + 0.31 * wake) * life * smoothstep(0.33, 0.79, activity)
                * mix(0.27, 1.0, smoothstep(0.18, 0.70, folds));
  float halo = 0.11 * exp(-0.038 * outward) * (0.33 + activity);

  vec3 light = mix(vec3(1.0, 0.47, 0.10), vec3(1.0, 0.99, 0.73),
                   clamp(0.81 * rim + 0.73 * plasma + 0.92 * flare, 0.0, 1.0));
  float opacity = min(0.89, halo + rim * 0.58 + plasma * 0.65 + flare * 0.68);
  float mask = smoothstep(94.0, 99.0, radius) * (1.0 - smoothstep(194.0, 209.0, radius));
  return vec4(light, opacity * mask * artworkMask * sky);
}

void main() {
  vec2 p = uv * size;
  vec4 frame = frameOverlay(p);
  float edge = min(p.x, size.x - p.x);
  float inner = smoothstep(9.0, 29.0, edge);
  float top = smoothstep(47.0, 69.0, p.y);
  if (p.y < 375.0) {
    gl_FragColor = overFrame(coronaOverlay(p, inner * top), frame);
    return;
  }

  float bottom = 1.0 - smoothstep(681.0, 697.0, p.y);
  float artworkMask = inner * bottom;
  float field = smoothstep(496.0, 562.0, p.y);
  float plantMargin = smoothstep(6.5, 8.0, edge) * (1.0 - smoothstep(697.15, 698.65, p.y));
  bool plants = p.y >= fieldTop && plantMargin > 0.0;

  if (!plants && (artworkMask <= 0.0 || field <= 0.0)) {
    gl_FragColor = frame;
    return;
  }

  float foreground = smoothstep(508.0, 689.0, p.y);
  float gust = sin(p.x * 0.019 + p.y * 0.046 - time * 2.9);
  float stalks = sin(p.x * 0.093 - p.y * 0.037 + time * 3.6);
  float drift = field * (1.8 + 3.7 * foreground) * (0.75 * gust + 0.25 * stalks);
  vec2 scenePoint = p + vec2(drift * artworkMask, 0.0);
  vec3 color = texture2D(artwork, scenePoint / size).rgb;
  float coverage = artworkMask * field;

  if (plants) {
    // Небольшой запас по краю маски убирает лепестки из-под подвижного слоя.
    float clear = max(hole(scenePoint), max(hole(scenePoint + vec2(2.1, 0.0)), hole(scenePoint - vec2(2.1, 0.0))));
    clear = max(clear, max(hole(scenePoint + vec2(0.0, 1.8)), hole(scenePoint - vec2(0.0, 1.8))));
    float repair = smoothstep(0.08, 0.94, clear) * plantMargin;
    color = mix(color, texture2D(fieldPlate, fieldUv(scenePoint)).rgb, repair);
    coverage = max(coverage, repair);

    paintPoppy(color, coverage, p, vec4(241.0, 527.0, 334.0, 635.0), vec2(286.0, 627.0),
               vec4(1.0, 0.0, 0.0, 0.0), 0.95, vec2(-0.095, 0.095), plantMargin);
    paintPoppy(color, coverage, p, vec4(20.0, 530.0, 176.0, 699.0), vec2(87.0, 695.0),
               vec4(0.0, 1.0, 0.0, 0.0), 0.15, vec2(-0.075, 0.075), plantMargin);
    // Крайний цветок наклоняется к рамке, чтобы обрезанный лепесток не выходил из-за неё.
    paintPoppy(color, coverage, p, vec4(305.0, 552.0, 425.0, 699.0), vec2(380.0, 695.0),
               vec4(0.0, 0.0, 1.0, 0.0), 0.75, vec2(0.0, 0.089), plantMargin);
    paintPoppy(color, coverage, p, vec4(155.0, 606.0, 317.0, 699.0), vec2(223.0, 720.0),
               vec4(0.0, 0.0, 0.0, 1.0), 0.43, vec2(-0.082, 0.082), plantMargin);
  }

  gl_FragColor = overFrame(vec4(color, coverage), frame);
}
`;function Oh({imageRef:u}){return r.jsx(kc,{imageRef:u,name:"sun",shader:Ch,textures:wh,particles:Mh})}const wh={fieldPlate:Ah,plantMasks:u=>[u,tn,Eh(u)]};function Mh(u){return zh(u,A1,C1)}const qr=K.createContext({}),Nh={...Object.fromEntries(oh.map(u=>[u,fh])),star:Sh,moon:ph,sun:Oh};function nn({deck:u,id:f,gallery:d=!1,thumbnail:s=!1,revealed:m=!0,reversed:b=!1,alt:C=""}){var R;const w=K.useRef(null),g=K.useContext(qr)[u]==="animated"?(R=he[u].animatedAppearance)==null?void 0:R.cards[f]:void 0,U=Nh[g];return r.jsxs("span",{className:d?"gallery-face":"card-front","data-reversed":b||void 0,children:[r.jsx("img",{ref:w,src:Ev(u,f),width:"420",height:"735",alt:C,loading:d?"lazy":void 0}),U&&m&&r.jsx(U,{id:g,imageRef:w,thumbnail:s})]})}function _h({deck:u,id:f}){const d=yi[u][f];return r.jsxs("details",{className:"meaning-spoiler card-topics",children:[r.jsx("summary",{children:"Трактовки по темам"}),r.jsx("div",{className:"card-topics-list",children:Object.entries(an).filter(([s])=>d[s]).map(([s,m])=>r.jsxs("details",{className:"meaning-spoiler card-topic",children:[r.jsx("summary",{children:m}),r.jsx("p",{children:d[s]})]},s))})]})}function O1({deck:u,id:f}){var s;const d=yi[u][f];return he[u].authorGuide?r.jsxs("div",{className:"author-meaning",children:[((s=d.description)==null?void 0:s.length)>0&&r.jsxs(r.Fragment,{children:[r.jsx("h3",{children:"Описание карты"}),d.description.map((m,b)=>r.jsx("p",{children:m},b))]}),r.jsx("h3",{children:"Гадательное значение"}),r.jsx("p",{className:"card-brief",children:d.brief}),d.reversed&&r.jsxs(r.Fragment,{children:[r.jsx("h3",{children:an.reversed}),r.jsx("p",{children:d.reversed})]}),d.additional&&r.jsxs(r.Fragment,{children:[r.jsx("h3",{children:"Дополнительные значения"}),r.jsx("p",{children:d.additional}),d.additionalReversed&&r.jsxs("p",{children:[r.jsxs("strong",{children:[an.reversed,". "]}),d.additionalReversed]})]})]}):r.jsxs(r.Fragment,{children:[r.jsx("p",{className:"card-brief",children:d.brief}),r.jsx(_h,{deck:u,id:f})]})}function w1({deck:u,id:f,reversed:d}){const s=Et(u,f);return r.jsxs("div",{className:"card-detail",children:[r.jsx(nn,{deck:u,id:f,reversed:d,gallery:!0,alt:`Иллюстрация карты «${s.name}»`}),r.jsxs("div",{className:"card-detail-copy",children:[r.jsxs("p",{className:"card-detail-number",children:[s.number," · ",he[u].name]}),r.jsx(O1,{deck:u,id:f})]})]})}function pi({deck:u,id:f,topic:d,brief:s,meaning:m,reversed:b,reversedMeaning:C}){const[w,A]=K.useState(!1),g=Et(u,f),U=yi[u][f],R=b?C??Vc(u,f):void 0;return r.jsxs("div",{className:"reading-card-meaning",children:[r.jsxs("div",{className:"reading-card-brief",children:[r.jsx("span",{children:s??U.brief}),r.jsx("button",{className:"card-meaning-link",type:"button","aria-haspopup":"dialog","aria-label":`О карте «${g.name}»`,onClick:()=>A(!0),children:"О карте"})]}),!he[u].authorGuide&&r.jsxs("details",{className:"meaning-spoiler",children:[r.jsx("summary",{children:"В этом раскладе"}),r.jsx("p",{children:m??U[d]})]}),R&&r.jsxs("p",{className:"reading-card-reversed",children:[r.jsxs("strong",{children:[an.reversed,". "]}),R]}),w&&r.jsx(rn,{title:g.name,onClose:()=>A(!1),children:r.jsx(w1,{deck:u,id:f,reversed:b})})]})}function Dh({deck:u,onClose:f}){const[d,s]=K.useState(()=>xr(u,[],1)[0]),[m,b]=K.useState(""),[C,w]=K.useState(!1),A=Et(u,d),g=K.useRef(null);K.useLayoutEffect(()=>{C&&g.current.focus()},[C]);function U(){s(xr(u,[d],1)[0]),b(""),w(!1)}return r.jsx(rn,{title:"Изучение колоды",view:d,onClose:f,children:r.jsxs("div",{className:"reading-tool-card",children:[r.jsxs("figure",{children:[r.jsx(nn,{deck:u,id:d,gallery:!0,alt:`Иллюстрация карты «${A.name}»`}),r.jsx("figcaption",{children:A.name})]}),r.jsxs("div",{children:[r.jsxs("form",{className:"reading-tool-form",onSubmit:R=>{R.preventDefault(),m.trim()&&w(!0)},children:[r.jsxs("label",{children:["Что ты замечаешь на иллюстрации?",r.jsx("textarea",{className:"reading-input",rows:3,maxLength:1e3,required:!0,value:m,onChange:R=>b(R.target.value)})]}),!C&&r.jsx("button",{className:"primary-button",disabled:!m.trim(),children:"Свериться с трактовкой"})]}),r.jsx("div",{"aria-live":"polite",children:C&&r.jsxs("div",{className:"reading-tool-meaning",children:[r.jsx("h3",{ref:g,tabIndex:-1,children:"Значение карты"}),r.jsx(O1,{deck:u,id:d})]})}),r.jsx("button",{className:"reading-tool-button",type:"button",onClick:U,children:"Другая карта"})]})]})})}function Rh({deck:u,ids:f,labels:d,clarification:s,reversedDecks:m,onDraw:b,onClose:C}){const[w,A]=K.useState(f.length===1?"0":""),g=he[u].cardIds.filter(D=>!f.includes(D)),U=g.length?u:"classic",R=s&&Et(s.deck,s.id);function Q(D){D.preventDefault();const L=g.length?g:he[U].cardIds.filter(ue=>!f.includes(ue)),W=L[Math.floor(Math.random()*L.length)],ee=z1(U,W,m[U]===!0);b({index:Number(w),id:W,deck:U,reversed:ee})}return r.jsxs(rn,{title:"Уточняющая карта",view:s==null?void 0:s.id,onClose:C,children:[r.jsx("div",{"aria-live":"polite",children:s&&r.jsxs("div",{className:"reading-tool-card",children:[r.jsxs("figure",{children:[r.jsx(nn,{deck:s.deck,id:s.id,reversed:s.reversed,gallery:!0,alt:`Иллюстрация карты «${R.name}»`}),r.jsx("figcaption",{children:R.name})]}),r.jsxs("div",{className:"reading-tool-meaning",children:[r.jsx("h3",{children:"Что здесь важно понять?"}),r.jsxs("p",{className:"reading-tool-muted",children:[d[s.index]," · ",Et(u,f[s.index]).name]}),r.jsx(pi,{deck:s.deck,id:s.id,reversed:s.reversed,topic:g1}),s.deck!==u&&r.jsx("p",{className:"reading-tool-muted",children:he[s.deck].name})]})]})}),!s&&r.jsxs("form",{className:"reading-tool-form clarification-form",onSubmit:Q,children:[r.jsx("p",{children:"Что здесь важно понять?"}),r.jsxs("label",{children:["Позиция для уточнения",r.jsxs("select",{className:"reading-input",value:w,onChange:D=>A(D.target.value),required:!0,children:[r.jsx("option",{value:"",disabled:!0,children:"Выбери позицию"}),f.map((D,L)=>r.jsxs("option",{value:L,children:[d[L]," · ",Et(u,D).name]},D))]})]}),!g.length&&r.jsxs("p",{className:"reading-tool-muted",children:["В «",he[u].name,"» все карты уже в раскладе."]}),r.jsx("button",{className:"primary-button",disabled:w==="",children:g.length?"Вытянуть карту":"Вытянуть из «Небесных арканов»"})]})]})}const s1=new Intl.DateTimeFormat("ru",{dateStyle:"medium"});function Uh(u,f){return{...u,createdAt:(f==null?void 0:f.createdAt)??new Date().toISOString(),question:(f==null?void 0:f.question)??u.question,note:(f==null?void 0:f.note)??"",outcome:(f==null?void 0:f.outcome)??""}}function qh({entry:u}){return r.jsxs("details",{className:"journal-details",children:[r.jsx("summary",{children:"Карты и трактовки"}),r.jsxs("dl",{className:"summary",children:[u.cards.map(({id:f,label:d,brief:s,meaning:m,reversed:b,reversedMeaning:C})=>r.jsxs("div",{children:[r.jsxs("dt",{children:[d," · ",Et(u.deck,f).name]}),r.jsx("dd",{children:r.jsx(pi,{deck:u.deck,id:f,brief:s,meaning:m,reversed:b,reversedMeaning:C})})]},f)),u.clarification&&r.jsxs("div",{children:[r.jsxs("dt",{children:["Уточнение «",u.cards[u.clarification.index].label,"» · ",Et(u.clarification.deck,u.clarification.id).name]}),r.jsx("dd",{children:r.jsx(pi,{...u.clarification})}),u.clarification.deck!==u.deck&&r.jsx("dd",{className:"reading-tool-muted",children:he[u.clarification.deck].name})]})]})]})}function Hh({reading:u,onClose:f,records:d,account:s}){const m=Object.values(zr(d,"journal/")).sort((D,L)=>L.createdAt.localeCompare(D.createdAt)),[b,C]=K.useState(""),[w,A]=K.useState(""),[g,U]=K.useState(()=>u?Uh(u,m.find(D=>D.id===u.id)):null);function R(D){D.preventDefault();const L={...g,question:g.question.trim(),note:g.note.trim(),outcome:g.outcome.trim()};Hl({["journal/"+L.id]:L})?(C(""),U(null),A("Запись сохранена.")):C("Не удалось сохранить запись в браузере. Текст остался в форме.")}function Q(D,L){U(W=>({...W,[D]:L}))}return r.jsxs(rn,{title:"Дневник",view:(g==null?void 0:g.id)??"journal-list",onClose:f,children:[b&&r.jsx("p",{className:"reading-tool-error",role:"alert",children:b}),g?r.jsxs(r.Fragment,{children:[r.jsx("button",{className:"catalogue-toggle",type:"button",onClick:()=>U(null),children:"К записям"}),r.jsxs("div",{className:"journal-heading",children:[r.jsx("h3",{children:Tt[g.mode].name}),r.jsxs("p",{className:"reading-tool-muted",children:[s1.format(new Date(g.createdAt))," · ",he[g.deck].name]})]}),r.jsx(qh,{entry:g}),r.jsxs("form",{className:"reading-tool-form journal-form",onSubmit:R,children:[r.jsxs("label",{children:["Вопрос",r.jsx("input",{className:"reading-input",maxLength:180,value:g.question,onChange:D=>Q("question",D.target.value)})]}),r.jsxs("label",{children:["Что откликнулось?",r.jsx("textarea",{className:"reading-input",rows:3,maxLength:3e3,value:g.note,onChange:D=>Q("note",D.target.value)})]}),r.jsxs("label",{children:["Как всё вышло?",r.jsx("textarea",{className:"reading-input",rows:3,maxLength:3e3,value:g.outcome,onChange:D=>Q("outcome",D.target.value)})]}),r.jsx("button",{className:"primary-button",children:"Сохранить запись"})]})]}):r.jsxs(r.Fragment,{children:[w&&r.jsx("p",{className:"reading-tool-muted",role:"status",children:w}),m.length>0?r.jsx("ul",{className:"journal-list",children:m.map(D=>r.jsx("li",{children:r.jsxs("button",{type:"button",onClick:()=>{U(D),A("")},children:[r.jsx("span",{className:"journal-entry-title",children:Tt[D.mode].name}),r.jsxs("span",{className:"reading-tool-muted",children:[s1.format(new Date(D.createdAt))," · ",he[D.deck].name]}),D.question&&r.jsx("span",{className:"journal-entry-question",children:D.question})]})},D.id))}):!b&&r.jsx("p",{children:"Здесь будут сохранённые расклады. Нажми «Сохранить в дневник» после чтения."}),r.jsx("p",{className:"reading-tool-muted journal-local",children:s?"Записи сохраняются в аккаунте.":"Записи хранятся в этом браузере."})]})]})}const Bh=["Что из прежнего опыта повлияло на ситуацию?","Что происходит сейчас? На что ты можешь повлиять?","Какое развитие ситуации показывает карта?"],Yh={wands:"Замыслы, энергия и действия.",cups:"Чувства, отношения и близость.",swords:"Мысли, решения и разговоры.",pentacles:"Работа, деньги и повседневные опоры."};function Xh({deck:u,onBack:f}){const d=u.authorGuide??u.guide;if(d){const{paragraphs:s,sources:m}=d,b=s.map(C=>r.jsx("p",{children:C},C));return r.jsxs("div",{className:"deck-guide",children:[r.jsx("button",{className:"catalogue-toggle",type:"button",onClick:f,children:"К картам колоды"}),r.jsxs("p",{className:"deck-guide-intro",children:[u.name," · ",u.cardIds.length," карт"]}),u.authorGuide?r.jsx("blockquote",{className:"deck-excerpt",cite:m[0].href,children:b}):b,r.jsx("p",{className:"deck-source",children:m.map(({href:C,label:w})=>r.jsx("a",{href:C,target:"_blank",rel:"noreferrer",children:w},C))})]})}return r.jsxs("div",{className:"deck-guide",children:[r.jsx("button",{className:"catalogue-toggle",type:"button",onClick:f,children:"К картам колоды"}),r.jsxs("p",{className:"deck-guide-intro",children:[u.name," · ",u.cardIds.length," карт"]}),r.jsx("p",{children:"С помощью колоды можно взглянуть на ситуацию с другой стороны и выбрать следующий шаг. Начни с вопроса, на который можно ответить действием. Подойдёт, например, вопрос «Как мне вернуться к делу, которое я откладываю?»"}),r.jsxs("section",{children:[r.jsx("h3",{children:"Расклад на три карты"}),r.jsx("p",{children:"Перемешай колоду и выложи три карты рубашкой вверх слева направо. В приложении выбери «Три карты». Если карты уже открыты, нажми «Новый расклад». Открывай карты по порядку и читай каждую в её позиции."}),r.jsx("dl",{className:"deck-guide-terms",children:Or.map((s,m)=>r.jsxs("div",{children:[r.jsx("dt",{children:s}),r.jsx("dd",{children:Bh[m]})]},s))}),r.jsx("p",{children:"Нажми «Читать итог», чтобы увидеть базовые значения всех трёх карт целиком. Чтобы прочитать трактовку для позиции карты, раскрой «В этом раскладе»."})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Пример чтения"}),r.jsx("p",{children:"На вопрос об отложенном деле выпали Луна, Звезда и Туз Жезлов."}),r.jsxs("ol",{children:[r.jsxs("li",{children:[r.jsx("strong",{children:"Луна в прошлом."})," Я откладывал дело, потому что многое оставалось неясным."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Звезда в настоящем."})," Работа снова интересна, если вспомнить, ради чего я её начал."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Туз Жезлов в будущем."})," Свежую идею можно проверить маленькой пробой."]})]}),r.jsx("p",{children:"В этом примере можно выделить двадцать минут на черновик и посмотреть, что ещё нужно выяснить."})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Карта дня"}),r.jsx("p",{children:"Начни с вопроса «На что мне стоит обратить внимание сегодня?» В приложении выбери «Карта дня», открой карту и раскрой «В этом раскладе», чтобы увидеть её подсказку на день."})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Другие расклады"}),r.jsx("p",{children:"Открой список «Другие расклады» над картами и выбери подходящий."}),r.jsx("dl",{className:"deck-guide-terms",children:["question","paths","step","week","situation"].map(s=>r.jsxs("div",{children:[r.jsx("dt",{children:Tt[s].name}),r.jsxs("dd",{children:[Tt[s].intro," ",s==="week"&&"Карты обновляются по понедельникам.",s==="situation"&&"Для пяти карт нужна полная колода."]})]},s))})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Как найти значение карты"}),r.jsx("p",{children:"Старшие арканы описывают темы вроде выбора, перемены или завершения. Младшие помогают увидеть, какой стороны жизни касается вопрос."}),r.jsx("dl",{className:"deck-guide-terms",children:u.groups.slice(1).map(({id:s,label:m})=>r.jsxs("div",{children:[r.jsx("dt",{children:m}),r.jsx("dd",{children:Yh[s]})]},s))}),r.jsx("p",{children:"Открой карту в коллекции или нажми «О карте» в раскладе. Рядом с иллюстрацией появится базовое значение целиком. В разделе «Трактовки по темам» есть значения для работы, отношений, прошлого, настоящего и будущего, а также для перевёрнутой карты."})]})]})}const Gh=[{id:"static",label:"Классический"},{id:"animated",label:"Анимированный"}];function Lh({dialogRef:u,deck:f,onSelect:d,reversedDecks:s,onReversedChange:m,onAppearanceChange:b}){const C=K.useContext(qr),[w,A]=K.useState(null),[g,U]=K.useState(0),[R,Q]=K.useState(null),[D,L]=K.useState(!1),W=K.useRef(null),ee=K.useRef(null),ue=K.useRef(null),re=K.useRef(null),Y=K.useRef(null),I=K.useRef(null),k=he[w],ae=C[w]==="animated"?"animated":"static",H=k==null?void 0:k.groups[g],te=Et(w,R);K.useLayoutEffect(()=>{const S=re.current;S&&(re.current=null,(S.element??W.current).focus({preventScroll:!0}),ee.current.scrollTop=S.scrollTop)},[w,R,D]);function Ne(S,E){Y.current={element:E,scrollTop:ee.current.scrollTop},re.current={scrollTop:0},U(0),A(S)}function Xe(S,E){I.current={element:E,scrollTop:ee.current.scrollTop},re.current={scrollTop:0},Q(S)}function Ce(S){I.current={element:S,scrollTop:ee.current.scrollTop},re.current={scrollTop:0},L(!0)}function qe(){re.current=Y.current,A(null)}function De(){re.current=I.current,Q(null),L(!1)}function Je(S){(te||k)&&(S.preventDefault(),te||D?De():qe())}function ne(){re.current=null,Y.current=null,I.current=null,A(null),Q(null),L(!1),U(0)}return r.jsxs("dialog",{className:"collection",ref:u,"aria-labelledby":"collection-title",onCancel:Je,onClose:ne,children:[r.jsxs("div",{className:"collection-heading",children:[r.jsx("h2",{id:"collection-title",ref:W,tabIndex:-1,children:D?k.guideLabel:(te==null?void 0:te.name)??(k==null?void 0:k.name)??"Коллекция колод"}),r.jsx("form",{method:"dialog",children:r.jsx("button",{className:"close-button","aria-label":"Закрыть коллекцию",children:r.jsx(f1,{"aria-hidden":"true"})})})]}),r.jsxs("div",{className:"collection-body",children:[r.jsx("div",{className:"collection-scroll",ref:ee,tabIndex:0,role:"region","aria-labelledby":"collection-title",children:r.jsxs("div",{className:"collection-content",ref:ue,children:[r.jsx("div",{className:"deck-list",hidden:!!k,children:Object.entries(he).map(([S,E])=>r.jsxs("button",{className:"deck-option",type:"button","data-current":f===S,onClick:Z=>Ne(S,Z.currentTarget),children:[r.jsx(nn,{deck:S,id:"star",gallery:!0}),r.jsxs("span",{className:"deck-description",children:[r.jsx("strong",{children:E.name}),r.jsx("span",{children:E.description})]}),f===S&&r.jsxs("span",{className:"deck-selected",children:[r.jsx(Jd,{"aria-hidden":"true"}),r.jsx("span",{className:"visually-hidden",children:"В текущем раскладе"})]})]},S))}),k&&r.jsxs("div",{hidden:!!te||D,children:[r.jsxs("div",{className:"collection-actions",children:[r.jsx("button",{className:"catalogue-toggle",type:"button",onClick:qe,children:"К списку колод"}),k.guideLabel&&r.jsxs("button",{className:"collection-use guide-trigger",type:"button",onClick:S=>Ce(S.currentTarget),children:[r.jsx(pv,{"aria-hidden":"true"})," ",k.guideLabel]}),f===w?r.jsxs("span",{className:"current-deck",children:[r.jsx(Jd,{"aria-hidden":"true"})," В текущем раскладе"]}):r.jsx("button",{className:"collection-use",type:"button",onClick:()=>d(w),children:"Выбрать для расклада"})]}),k.animatedAppearance&&r.jsxs("fieldset",{className:"deck-appearance",children:[r.jsx("legend",{children:"Вид карт"}),r.jsxs("div",{className:"deck-appearance-options",children:[Gh.map(({id:S,label:E})=>r.jsxs("label",{children:[r.jsx("input",{type:"radio",name:"deck-appearance",value:S,checked:S===ae,onChange:()=>b(w,S)}),E]},S)),r.jsx("p",{children:k.animatedAppearance.hint})]})]}),Kv(w)&&r.jsxs("label",{className:"reversed-option",children:[r.jsx("input",{type:"checkbox",checked:s[w]===!0,onChange:S=>m(w,S.target.checked)}),"Перевёрнутые карты"]}),k.groups.length>1&&r.jsx("div",{className:"catalogue-groups",role:"group","aria-label":"Разделы колоды",children:k.groups.map(({id:S,label:E},Z)=>r.jsx("button",{type:"button","aria-pressed":Z===g,onClick:()=>U(Z),children:E},S))}),r.jsx("ul",{className:"arcana-grid","aria-label":H.label,children:H.cardIds.map(S=>{const{name:E,number:Z}=Et(w,S);return r.jsx("li",{children:r.jsxs("button",{className:"arcana-tile",type:"button",onClick:de=>Xe(S,de.currentTarget),children:[r.jsx(nn,{deck:w,id:S,gallery:!0,thumbnail:!0}),r.jsxs("span",{className:"arcana-caption",children:[r.jsxs("span",{className:"visually-hidden",children:[Z," · "]}),E]})]})},S)})})]}),D&&r.jsx(Xh,{deck:k,onBack:De}),te&&r.jsxs(r.Fragment,{children:[r.jsx("button",{className:"catalogue-toggle",type:"button",onClick:De,children:"К картам колоды"}),r.jsx(w1,{deck:w,id:R})]})]})}),r.jsx(Rr,{scrollRef:ee,contentRef:ue})]})]})}const Qh=[{id:"dark",label:"Тёмная"},{id:"light",label:"Светлая"}];function Zh({theme:u,onChange:f,onClose:d}){return r.jsx(rn,{title:"Настройки",className:"settings-dialog",onClose:d,children:r.jsxs("fieldset",{className:"theme-options",children:[r.jsx("legend",{children:"Тема"}),r.jsx("div",{className:"theme-grid",children:Qh.map(({id:s,label:m})=>r.jsxs("label",{className:"theme-option",children:[r.jsxs("span",{className:"theme-preview","data-palette":s,"aria-hidden":"true",children:[r.jsxs("span",{className:"theme-preview-cards",children:[r.jsx("span",{}),r.jsx("span",{}),r.jsx("span",{})]}),r.jsx("span",{className:"theme-preview-panel"})]}),r.jsxs("span",{className:"theme-option-label",children:[r.jsx("input",{type:"radio",name:"theme",value:s,checked:u===s,onChange:()=>f(s)}),m]})]},s))})]})})}const Vh=Object.entries(Tt).filter(([u])=>u!=="spread"&&u!=="daily"),kh=[null,"Осталась одна карта","Осталось две карты","Осталось три карты","Осталось четыре карты"],M1="./assets/mark.webp";function Kh(){return Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")}function br(u,f,d){return{id:Kh(),ids:xr(u,d==null?void 0:d.ids,f),revealed:[],active:null,showSummary:!1,fields:(d==null?void 0:d.fields)??{}}}function Jh(u,f,d,s){const m=(s==null?void 0:s.week)===f?s.ids??Wd(u,f,d,u==="garden"?Xc:void 0):Wd(u,f,d),b=(s==null?void 0:s.week)===f&&Array.isArray(s.revealed)?m.flatMap((C,w)=>s.revealed.includes(w)?[w]:[]):[];return{id:"week-"+u+"-"+f,ids:m,revealed:b,reversed:(s==null?void 0:s.week)===f?s.reversed:void 0,clarification:(s==null?void 0:s.week)===f?s.clarification:void 0,active:b.includes(s==null?void 0:s.active)?s.active:b.at(-1)??null,showSummary:b.length===d&&s.showSummary===!0}}function $h({deck:u,id:f,position:d,revealed:s,reversed:m,active:b,onSelect:C,buttonRef:w,field:A}){const g=m?` (${an.reversed.toLowerCase()})`:"",U=s?`${d} — ${Et(u,f).name}${g}`:`Открыть карту «${d}»`,R=he[u].back;return r.jsxs("div",{className:"card-slot",children:[r.jsx("button",{ref:w,className:"tarot-card",type:"button","data-revealed":s,"aria-label":U,"aria-pressed":b,onClick:C,children:r.jsxs("span",{className:"card-flip","aria-hidden":"true",children:[r.jsx("span",{className:"card-back","data-art":R?!0:void 0,children:r.jsx("img",{src:R?`./assets/${R}`:M1,alt:""})}),r.jsx(nn,{deck:u,id:f,revealed:s,reversed:m})]})}),A??r.jsx("span",{className:"position",children:d})]})}function Wh(){var dn;const u=qv(),{account:f,methods:d,records:s}=u,m=(f==null?void 0:f.id)??null,b=s.deck??"classic",C=s.mode??"spread",w=s.theme??"dark",[A,g]=K.useState(fr),[U]=K.useState(wv),R=zr(s,"reversed/"),Q=zr(s,"appearance/"),[D,L]=K.useState(()=>{const B=new URLSearchParams(location.search).get("account");return B==="success"||B==="error"?{name:"account",result:B}:null}),W=K.useRef(null),ee=K.useRef(null),ue=K.useRef(null),re=K.useRef(null),Y=Tt[C],I=Y.positions.length,k=C==="daily",ae=C==="week",H=I<=he[b].cardIds.length,te=Av(A),Ne=s["daily/"+b],Xe=(Ne==null?void 0:Ne.day)===A,Ce=oa(C,b),qe=oa(C,"classic"),De=s[qe]??(C==="spread"?U:null),Je=b==="garden"&&(De!=null&&De.ids.every(B=>Xc.includes(B)))?{...De,id:("garden-"+De.id).slice(0,100)}:null,ne=s[Ce]??(b==="classic"?De:Je),S=K.useMemo(()=>k||ae||!H?null:ne!=null&&ne.ids.every(B=>he[b].cardIds.includes(B))?ne:br(b,I,ne),[k,ae,H,ne,b,I]),E=k?{id:"day-"+b+"-"+A,ids:[Xe?Ne.cardId??$d(b,A,b==="garden"?Xc:void 0):$d(b,A)],clarification:Xe?Ne.clarification:void 0,reversed:Xe?Ne.reversed:void 0,revealed:Xe?[0]:[],active:Xe?0:null}:ae?Jh(b,te,I,s["weekly/"+b]):S,Z=E==null?void 0:E.active,de=E==null?void 0:E.ids[Z],ge=I-((E==null?void 0:E.revealed.length)??0),p=E==null?void 0:E.showSummary,_=H&&(p||I===1&&ge===0);K.useEffect(()=>{const B=new URL(location.href);B.searchParams.has("account")&&(B.searchParams.delete("account"),history.replaceState(history.state,"",B));function J(){g(fr())}const _e=window.setInterval(J,6e4);return window.addEventListener("focus",J),()=>{window.clearInterval(_e),window.removeEventListener("focus",J)}},[]),K.useLayoutEffect(()=>{const B=document.documentElement;B.dataset.theme=w;const J=getComputedStyle(B).getPropertyValue("--page-color").trim();document.querySelector('meta[name="theme-color"]').content=J},[w]);function q(B){Hl({theme:B})}function X(B,J,_e){const nt=Tt[B].positions.length;if(B!=="daily"&&B!=="week"&&nt<=he[J].cardIds.length){const vt=oa(B,J),we=s[vt]??(vt===oa("spread","classic")?U:null);we!=null&&we.ids.every(Xt=>he[J].cardIds.includes(Xt))||(_e[vt]=br(J,nt,we))}Hl(_e)}function P(B){g(fr()),X(B,b,{mode:B})}function ie(B){if(k){const{reversed:J,clarification:_e}=B;Hl({["daily/"+b]:{day:A,cardId:B.ids[0],reversed:J,clarification:_e}});return}if(ae){const{ids:J,revealed:_e,reversed:nt,active:vt,showSummary:we,clarification:Xt}=B;Hl({["weekly/"+b]:{week:te,ids:J,revealed:_e,reversed:nt,active:vt,showSummary:we,clarification:Xt}});return}Hl({[oa(C,b)]:B})}function ye(B){const J=E.revealed.includes(B),_e=J?E.revealed:[...E.revealed,B];let nt=E.reversed;!J&&z1(b,E.ids[B],R[b]===!0)&&(nt=[...nt??[],B]),ie({...E,revealed:_e,reversed:nt,active:B,showSummary:!1})}function $e(B,J){ie({...E,fields:{...E.fields,[B]:J}})}function Oe(B){var J,_e;return((_e=(J=E.fields)==null?void 0:J[B])==null?void 0:_e.trim())||Y.positions[B].label}function Ql(){ie(br(b,I,E)),ue.current.focus()}function Zl(B){X(C,B,{deck:B}),W.current.close(),!H||I>he[B].cardIds.length?ee.current.focus():!k&&!ae&&(oa(C,b)!==oa(C,B)||E.ids.some(J=>!he[B].cardIds.includes(J)))&&ue.current.focus()}function on(B,J){Hl({["reversed/"+B]:J})}function bi(B,J){Hl({["appearance/"+B]:J})}function Kt(){ie({...E,showSummary:!0}),re.current.focus()}function ma(){W.current.showModal()}function fn(){var _e,nt;function B(vt,we,Xt,mn){const vn=yi[vt][we];return{brief:vn.brief,meaning:vn[Xt],reversed:mn,reversedMeaning:mn?Vc(vt,we):void 0}}const J={id:E.id,mode:C,deck:b,question:((nt=(_e=E.fields)==null?void 0:_e.question)==null?void 0:nt.trim())??"",cards:E.ids.map((vt,we)=>{var Xt;return{id:vt,label:Oe(we),...B(b,vt,Y.positions[we].topic,(Xt=E.reversed)==null?void 0:Xt.includes(we))}}),clarification:E.clarification&&{...E.clarification,...B(E.clarification.deck,E.clarification.id,g1,E.clarification.reversed)}};L({name:"journal",reading:J,owner:m})}function Vl(){L(null)}return r.jsxs(qr,{value:Q,children:[r.jsx("header",{className:"topbar",children:r.jsxs("div",{className:"topbar-inner",children:[r.jsxs("div",{className:"brand",children:[r.jsx("img",{src:M1,alt:"",width:"31",height:"35"}),r.jsx("span",{children:"Арканы"})]}),r.jsxs("nav",{className:"topbar-actions","aria-label":"Основные разделы",children:[r.jsx("button",{className:"nav-button",onClick:()=>L({name:"journal",owner:m}),children:"Дневник"}),r.jsx("button",{className:"nav-button",onClick:()=>L({name:"study"}),children:"Изучение колоды"}),r.jsx("button",{className:"nav-button",onClick:ma,children:"Коллекция"}),r.jsxs("button",{className:"nav-button settings-button",type:"button","aria-label":"Настройки","aria-haspopup":"dialog",onClick:()=>L({name:"settings"}),children:[r.jsx(hv,{"aria-hidden":"true"}),r.jsx("span",{children:"Настройки"})]}),(f||d&&Object.values(d).some(Boolean))&&r.jsxs("button",{className:"nav-button settings-button",type:"button","aria-label":f?"Аккаунт":"Войти","aria-haspopup":"dialog",onClick:()=>L({name:"account"}),children:[r.jsx(vv,{"aria-hidden":"true"}),r.jsx("span",{children:f?"Аккаунт":"Войти"})]})]})]})}),r.jsxs("main",{className:"reading","data-deck":b,"data-mode":C,"data-summary":p||void 0,children:[r.jsxs("div",{className:"reading-modes",role:"group","aria-label":"Расклады",children:[r.jsx("button",{type:"button","aria-pressed":C==="spread",onClick:()=>P("spread"),children:"Три карты"}),r.jsx("button",{type:"button","aria-pressed":k,onClick:()=>P("daily"),children:"Карта дня"}),r.jsxs("select",{"aria-label":"Другие расклады",value:C==="spread"||k?"":C,onChange:B=>P(B.target.value),children:[r.jsx("option",{value:"",disabled:!0,children:"Другие расклады"}),Vh.map(([B,J])=>r.jsx("option",{value:B,children:J.name},B))]})]}),r.jsxs("div",{className:"reading-heading",children:[r.jsx("h1",{children:Y.title??Y.name}),r.jsxs("button",{className:"deck-button",ref:ee,onClick:ma,children:[r.jsx(gv,{"aria-hidden":"true"}),"Сменить колоду"]})]}),r.jsxs("div",{className:"reading-layout",children:[H&&r.jsxs("section",{className:"tabletop","aria-label":k?"Карта дня":"Карты расклада","data-cards":I,children:[C==="question"&&r.jsxs("label",{className:"question-field",children:["Твой вопрос",r.jsx("input",{className:"reading-input",type:"text",maxLength:180,value:E.fields.question??"",onChange:B=>$e("question",B.target.value),placeholder:"На что мне стоит обратить внимание?"})]}),r.jsx("div",{className:"cards",children:E.ids.map((B,J)=>{var _e;return r.jsx($h,{deck:b,id:B,position:Oe(J),revealed:E.revealed.includes(J),reversed:(_e=E.reversed)==null?void 0:_e.includes(J),active:Z===J&&!p,onSelect:()=>ye(J),buttonRef:J===0?ue:null,field:C==="paths"?r.jsx("input",{className:"reading-input path-field",type:"text","aria-label":Y.positions[J].label,placeholder:Y.positions[J].label,maxLength:80,value:E.fields[J]??"",onChange:nt=>$e(J,nt.target.value)}):null},J)})},k?A:ae?te:C)]}),r.jsx("section",{className:"interpretation",ref:re,tabIndex:-1,"aria-label":k?"Трактовка карты дня":"Трактовка расклада",children:H?r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"interpretation-text","aria-live":"polite",children:p?r.jsxs(r.Fragment,{children:[r.jsx("h2",{children:"Итог расклада"}),r.jsx("dl",{className:"summary",children:E.ids.map((B,J)=>{var _e;return r.jsxs("div",{children:[r.jsxs("dt",{children:[Oe(J)," · ",Et(b,B).name]}),r.jsx("dd",{children:r.jsx(pi,{deck:b,id:B,topic:Y.positions[J].topic,reversed:(_e=E.reversed)==null?void 0:_e.includes(J)})})]},`${E.id}-${b}-${J}`)})}),!he[b].authorGuide&&r.jsx("p",{className:"reflection",children:Y.reflection})]}):de?r.jsxs(r.Fragment,{children:[I>1&&C!=="spread"&&r.jsx("p",{className:"reading-position",children:Oe(Z)}),r.jsx("h2",{children:Et(b,de).name}),r.jsx(pi,{deck:b,id:de,topic:Y.positions[Z].topic,reversed:(dn=E.reversed)==null?void 0:dn.includes(Z)},`${E.id}-${b}-${Z}`)]}):r.jsxs(r.Fragment,{children:[r.jsx("h2",{children:I===1?"Открой карту":"Открой первую карту"}),r.jsx("p",{children:Y.intro??(k?"Переверни карту, чтобы узнать её значение.":"Коснись любой карты, чтобы увидеть её значение.")})]})}),I>1&&!p&&ge===0&&r.jsx("button",{className:"primary-button",onClick:Kt,children:"Читать итог"}),de&&ge>0&&r.jsx("p",{className:"reading-hint",children:kh[ge]}),!k&&!ae&&de&&r.jsx("button",{className:p||I===1?"primary-button":"restart-button",onClick:Ql,children:I===1?"Новая карта":"Новый расклад"}),_&&r.jsxs("div",{className:"reading-actions",children:[r.jsx("button",{className:"reading-tool-button",type:"button",onClick:fn,children:"Сохранить в дневник"}),r.jsx("button",{className:"reading-tool-button",type:"button",onClick:()=>L({name:"clarification",readingId:E.id}),children:E.clarification?"Посмотреть уточнение":"Уточняющая карта"})]}),ae&&r.jsx("p",{className:"reading-hint",children:"Расклад обновляется по понедельникам."})]}):r.jsxs("div",{className:"interpretation-text",children:[r.jsx("h2",{children:"Нужна полная колода"}),r.jsx("p",{children:"Для этого расклада нужно пять карт. В «Ночном саде» их три."}),r.jsx("button",{className:"primary-button",onClick:()=>Zl("classic"),children:"Выбрать «Небесные арканы»"})]})})]})]}),r.jsx(Rr,{}),r.jsx(Lh,{dialogRef:W,deck:b,onSelect:Zl,reversedDecks:R,onReversedChange:on,onAppearanceChange:bi}),(D==null?void 0:D.name)==="settings"&&r.jsx(Zh,{theme:w,onChange:q,onClose:Vl}),(D==null?void 0:D.name)==="account"&&r.jsx(Bv,{state:u,result:D.result,onClose:Vl}),(D==null?void 0:D.name)==="journal"&&D.owner===m&&r.jsx(Hh,{reading:D.reading,records:s,account:f,onClose:Vl}),(D==null?void 0:D.name)==="study"&&r.jsx(Dh,{deck:b,onClose:Vl}),(D==null?void 0:D.name)==="clarification"&&D.readingId===E.id&&r.jsx(Rh,{deck:b,ids:E.ids,labels:E.ids.map((B,J)=>Oe(J)),clarification:E.clarification,reversedDecks:R,onDraw:B=>ie({...E,clarification:B}),onClose:Vl})]})}cv.createRoot(document.getElementById("root")).render(r.jsx(Xl.StrictMode,{children:r.jsx(Wh,{})}));
