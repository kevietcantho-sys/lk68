// Recovered from production Next.js chunk: app/layout-55757711e55fa001.js
// Original webpack module id: 8973
// Original imports were compiled away, so numeric webpack module ids are preserved below.
// Unresolved webpack module ids used here: 565, 2265, 12094, 14805, 15204, 18621, 23612, 29791, 30458, 34909, 42367, 43216, 46671, 52339, 54887, 57232, 57437, 62737, 64673, 66508, 67234, 71756, 88879, 89960, 96592, 97694, 98755
"use client";
const __recoveredModuleProxy = new Proxy(function () {}, {
  get() {
    return __recoveredModuleProxy;
  },
  apply() {
    return undefined;
  },
  construct() {
    return __recoveredModuleProxy;
  },
});
const __recovered_require__ = () => __recoveredModuleProxy;
__recovered_require__.d = () => {};
__recovered_require__.r = () => {};
__recovered_require__.t = () => __recoveredModuleProxy;
__recovered_require__.e = () => Promise.resolve();
__recovered_require__.n = (mod) => mod;
const t = {};
const e = {};
const n = __recovered_require__;
"use strict";n.r(e),n.d(e,{default:function(){return J}});var r=n(57437),s=n(14805),i=n.n(s),a=n(52339),o=n.n(a),c=n(67234),u=n.n(c),l=n(23612),d=n.n(l),h=n(71756),f=n.n(h);n(15204),n(97694);var m=n(64673),v=n(12094),g=n(34909),p=n(46671),y=n(2265);n(54887);let $=y.createContext(null);function w(t){let{children:e}=t,n=(0,y.useContext)($),[r,s]=(0,y.useState)(0),i=(0,y.useMemo)(()=>({parent:n,modalCount:r,addModal(){s(t=>t+1),n&&n.addModal()},removeModal(){s(t=>t-1),n&&n.removeModal()}}),[n,r]);return y.createElement($.Provider,{value:i},e)}function x(t){let e;let{modalProviderProps:n}={modalProviderProps:{"aria-hidden":!!(e=(0,y.useContext)($))&&e.modalCount>0||void 0}};return y.createElement("div",{"data-overlay-container":!0,...t,...n})}function b(t){return y.createElement(w,null,y.createElement(x,t))}var S=n(565),_=n(29791),M=n(42367),j=n(30458);function D(t){let{children:e,isValidProp:n,...s}=t;n&&(0,M.K)(n),(s={...(0,y.useContext)(_._),...s}).isStatic=(0,j.h)(()=>s.isStatic);let i=(0,y.useMemo)(()=>s,[JSON.stringify(s.transition),s.transformPagePoint,s.reducedMotion]);return(0,r.jsx)(_._.Provider,{value:i,children:e})}var k=t=>{let{children:e,navigate:n,disableAnimation:s,useHref:i,disableRipple:a=!1,skipFramerMotionAnimations:o=s,reducedMotion:c="never",validationBehavior:u,locale:l="en-US",defaultDates:d,createCalendar:h,...f}=t,m=e;n&&(m=(0,r.jsx)(p.pG,{navigate:n,useHref:i,children:m}));let $=(0,y.useMemo)(()=>(s&&o&&(S.c.skipAnimations=!0),{createCalendar:h,defaultDates:d,disableAnimation:s,disableRipple:a,validationBehavior:u}),[h,null==d?void 0:d.maxDate,null==d?void 0:d.minDate,s,a,u]);return(0,r.jsx)(v.a,{value:$,children:(0,r.jsx)(g.b,{locale:l,children:(0,r.jsx)(D,{reducedMotion:c,children:(0,r.jsx)(b,{...f,children:m})})})})},N=n(57232);function E(t){let{locale:e,...n}=t;if(!e)throw Error(void 0);return(0,r.jsx)(N.Pj,{locale:e,...n})}function O(t){let{children:e}=t,[s,i]=(0,y.useState)(null),[a,o]=(0,y.useState)("vi-VN");return((0,y.useEffect)(()=>{let t=localStorage.getItem("locale")||"vi-VN";o(t),n(18621)("./".concat(t,".json")).then(t=>{i(t.default)}).catch(()=>{n.e(4027).then(n.t.bind(n,84027,19)).then(t=>{i(t.default)})})},[]),s)?(0,r.jsx)(E,{messages:s,locale:a,children:(0,r.jsx)(k,{children:e})}):(0,r.jsx)("div",{className:"w-screen h-[100dvh] flex justify-center items-center",children:(0,r.jsx)(m.c,{color:"white",size:"sm"})})}var F=n(96592),P=n(43216),L=()=>{let{toasts:t}=(0,F.TB)();return(0,y.useEffect)(()=>{t.filter(t=>t.visible).filter((t,e)=>e>=1).forEach(t=>P.A.remove(t.id))},[t]),(0,r.jsx)(F.x7,{position:"top-center",reverseOrder:!1,gutter:8,containerClassName:"",containerStyle:{},toastOptions:{className:"",duration:2e3,style:{fontSize:"0.85rem",fontWeight:500,borderRadius:"0.625rem",boxShadow:"0rem 0rem 0.1rem 0rem #ffffffaa",padding:"0.5rem 1rem",color:"#FFFFFF",background:"#2a2a2a"},success:{duration:2e3,iconTheme:{primary:"#4DD580",secondary:"#FFFFFF"},style:{color:"#4DD580",background:"#031D26"}},error:{duration:2e3,iconTheme:{primary:"#031D26",secondary:"#FE4921"},style:{color:"#FE4921",background:"#031D26"}}}})},I=n(89960),T=n.n(I),Y=n(62737),A=n.n(Y),C=function(t){(0,y.useEffect)(t,[])},H=function(t){var e=(0,y.useRef)(t);e.current=t,C(function(){return function(){return e.current()}})},U=function(t){var e=(0,y.useRef)(0),n=(0,y.useState)(t),r=n[0],s=n[1],i=(0,y.useCallback)(function(t){cancelAnimationFrame(e.current),e.current=requestAnimationFrame(function(){s(t)})},[]);return H(function(){cancelAnimationFrame(e.current)}),[r,i]},z=n(88879),W=function(t){var e=void 0===t?{}:t,n=e.initialWidth,r=e.initialHeight,s=e.onChange,i=U({width:z.jU?window.innerWidth:void 0===n?1/0:n,height:z.jU?window.innerHeight:void 0===r?1/0:r}),a=i[0],o=i[1];return(0,y.useEffect)(function(){if(z.jU){var t=function(){var t=window.innerWidth,e=window.innerHeight;o({width:t,height:e}),s&&s(t,e)};return(0,z.on)(window,"resize",t),function(){(0,z.S1)(window,"resize",t)}}},[]),a};let V=()=>{let{width:t}=W(),[e,n]=(0,y.useState)(16);return(0,y.useEffect)(()=>{let e=16;e=t<1440?16:t>1440?16:t/1440*16,document.documentElement.style.fontSize="".concat(e,"px"),n(e)},[t]),{width:t,fontSize:e}};var Z=n(98755),B=n(66508);let K={en:{title:"Application Error",description:"The application encountered a critical error. Please refresh the page and try again.",refresh:"Refresh Page"},zh:{title:"應用程序出錯了",description:"應用程序遇到了一個嚴重錯誤，請刷新頁面重試。",refresh:"刷新頁面"},vi:{title:"Lỗi ứng dụng",description:"Ứng dụng gặp lỗi nghi\xeam trọng. Vui l\xf2ng l\xe0m mới trang v\xe0 thử lại.",refresh:"L\xe0m mới"}};function R(t){let{onReset:e}=t,n=K[navigator.language.startsWith("zh")?"zh":navigator.language.startsWith("vi")?"vi":"en"];return(0,r.jsx)("div",{className:"flex flex-col items-center justify-center min-h-screen bg-[#15161B] text-white p-4",children:(0,r.jsxs)("div",{className:"text-center max-w-md",children:[(0,r.jsx)("h1",{className:"text-2xl font-bold mb-4",children:n.title}),(0,r.jsx)("p",{className:"text-gray-400 mb-6",children:n.description}),(0,r.jsx)(Z.A,{className:"text-white bg-white/20",onPress:e,children:n.refresh})]})})}class q extends y.Component{static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,e){console.error("ErrorBoundary caught an error:",t,e),this.reportError(t,e)}async reportError(t,e){try{let n="undefined"!=typeof navigator,r={timestamp:new Date().toISOString()};r.path=window.location.pathname,r.search=window.location.search,r.hash=window.location.hash,r.href=window.location.href,n&&(r.language=navigator.language,r.online=navigator.onLine,r.platform=navigator.platform),await B.Z.post("/api/error-report",{message:t.message||"Unknown error",name:t.name||"Error",stack:t.stack||null,componentStack:(null==e?void 0:e.componentStack)||null,url:window.location.href,userAgent:n?navigator.userAgent:null,metadata:r},{disableToast:!0})}catch(t){console.error("Failed to report UI error",t)}}render(){return this.state.hasError?(0,r.jsx)(R,{onReset:()=>{this.setState({hasError:!1,error:null}),window.location.reload()}}):this.props.children}constructor(t){super(t),this.state={hasError:!1,error:null}}}function J(t){let{children:e}=t;return V(),(0,r.jsxs)("html",{lang:"vi",className:"".concat(i().className," ").concat(i().variable," ").concat(o().variable," ").concat(u().variable," ").concat(d().variable," ").concat(f().variable),style:{backgroundColor:"#15161B"},children:[(0,r.jsxs)("head",{children:[(0,r.jsx)("meta",{name:"google",content:"notranslate"}),(0,r.jsx)("meta",{name:"theme-color",content:"#15161B",media:"(prefers-color-scheme: dark)"}),(0,r.jsx)("meta",{name:"theme-color",content:"#15161B",media:"(prefers-color-scheme: light)"}),(0,r.jsx)("meta",{name:"apple-mobile-web-app-capable",content:"yes"}),(0,r.jsx)("meta",{name:"apple-mobile-web-app-status-bar-style",content:"black"}),(0,r.jsx)("meta",{name:"viewport",content:"width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"}),(0,r.jsx)("link",{rel:"icon",href:"/favicon.ico"}),(0,r.jsx)("title",{children:"LK68VIP"}),(0,r.jsx)("meta",{name:"title",content:"LK68VIP"}),(0,r.jsx)("meta",{name:"description",content:"LK68VIP"}),(0,r.jsx)("meta",{property:"og:type",content:"website"}),(0,r.jsx)("meta",{property:"og:url",content:""}),(0,r.jsx)("meta",{property:"og:title",content:"LK68VIP"}),(0,r.jsx)("meta",{property:"og:description",content:"LK68VIP"}),(0,r.jsx)("meta",{property:"og:image",content:""}),(0,r.jsx)("meta",{property:"twitter:card",content:""}),(0,r.jsx)("meta",{property:"twitter:url",content:""}),(0,r.jsx)("meta",{property:"twitter:title",content:"LK68VIP"}),(0,r.jsx)("meta",{property:"twitter:description",content:"LK68VIP"}),(0,r.jsx)("meta",{property:"twitter:image",content:""}),(0,r.jsx)("link",{href:"/tcplayer/tcplayer.min.css",rel:"stylesheet"}),(0,r.jsx)("script",{src:"/tcplayer/tcplayer.v5.3.3.min.js"})]}),(0,r.jsx)("body",{className:"relative dark",children:(0,r.jsxs)(q,{children:[(0,r.jsx)(O,{children:(0,r.jsx)(y.Suspense,{children:e})}),(0,r.jsx)(L,{})]})})]})}A().extend(T())

export default J;

export const __recoveredMeta = {
  "chunkRelativePath": "app/layout-55757711e55fa001.js",
  "defaultExportSymbol": "J",
  "kind": "layout",
  "moduleId": 8973,
  "unresolvedModuleIds": [
    565,
    2265,
    12094,
    14805,
    15204,
    18621,
    23612,
    29791,
    30458,
    34909,
    42367,
    43216,
    46671,
    52339,
    54887,
    57232,
    57437,
    62737,
    64673,
    66508,
    67234,
    71756,
    88879,
    89960,
    96592,
    97694,
    98755
  ]
};
