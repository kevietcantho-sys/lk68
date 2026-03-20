// Recovered from production Next.js chunk: app/(auth)/layout-3f0df3a8b1303d55.js
// Original webpack module id: 92988
// Original imports were compiled away, so numeric webpack module ids are preserved below.
// Unresolved webpack module ids used here: 2265, 2354, 6486, 6884, 16463, 17976, 18832, 19914, 21160, 23717, 41550, 42421, 43216, 54174, 55153, 57437, 59725, 65563, 68434, 70136, 71145, 71568, 80042, 89896, 95737, 98755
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
const e = {};
const t = {};
const n = __recovered_require__;
"use strict";n.r(t),n.d(t,{default:function(){return T}});var r=n(57437),s=n(98755),i=n(23717),a=n(16463),o=n(71145),l=n(89896),c=n(18832),d=n(2354),u=n(17976),m=n(95737),h=n(71568),p=n(54174),x=n(42421),f=n(6884),g=n(2265),v=n(43216),b=n(80042),w=n.n(b),j=n(68434),N=n(21160),y=n(19914),Z=n(55153);function k(){let[e,t]=(0,g.useState)(!1),[n,i]=(0,g.useState)(!1),b=(0,a.useRouter)(),{user:k,setUser:P}=(0,N.L)(),C=(0,Z.T_)(),E=[{icon:(0,r.jsx)(o.Z,{className:"w-4"}),title:C("components.menuPopover.profile"),key:"profile",description:C("components.menuPopover.profileDesc"),variant:"default"},{icon:(0,r.jsx)(m.Z,{className:"w-4"}),title:C("components.menuPopover.wallet"),key:"wallet",description:C("components.menuPopover.walletDesc"),variant:"default"},{icon:(0,r.jsx)(h.Z,{className:"w-4"}),title:C("components.menuPopover.betHistory"),key:"bet-history",description:C("components.menuPopover.betHistoryDesc"),variant:"default"},{icon:(0,r.jsx)(l.Z,{className:"w-4"}),title:C("components.menuPopover.logout"),key:"logout",description:C("components.menuPopover.logoutDesc"),variant:"danger"}],A=e=>{w()(e),v.A.success(C("common.copied"))},S=e=>{switch(t(!1),e){case"profile":b.push("/profile/");break;case"wallet":b.push("/wallet");break;case"invite":b.push("/invite");break;case"bet-history":b.push("/bet-history");break;case"invites":b.push("/invites");break;case"logout":i(!0)}};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(y.Z,{show:n,onClose:()=>i(!1),onConfirm:()=>{(0,j.gy)(),P(null),i(!1)},title:C("components.menuPopover.logoutConfirmTitle"),content:C("components.menuPopover.logoutConfirmMessage"),confirmText:C("common.logout"),cancelText:C("common.cancel")}),(0,r.jsxs)(c.j,{isOpen:e,onOpenChange:t,triggerScaleOnOpen:!1,placement:"bottom-end",classNames:{content:"bg-gradient-to-br from-card/95 to-slate-900/95 backdrop-blur-xl border border-white/10 rounded-xl p-2 shadow-2xl shadow-black/50 min-w-[15rem]"},children:[(0,r.jsx)(d.b,{children:(0,r.jsxs)(s.A,{className:"flex-shrink-0 h-auto px-3 py-1.5 gap-2 bg-primary-gradient text-sm font-medium rounded-lg hover:scale-105 transition-all duration-200 shadow-lg md:px-3 md:py-2",children:[(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsx)(p.Z,{className:"w-6 h-6 text-primary"}),(0,r.jsx)("span",{className:"font-mono",children:C("components.menuPopover.me")})]}),(0,r.jsx)(x.Z,{className:"w-4 transition-all duration-300 ".concat(e?"rotate-180":"")})]})}),(0,r.jsx)(u.g,{className:"min-w-0 bg-[#17130D]",children:(0,r.jsxs)("div",{className:"flex flex-col gap-1",children:[(0,r.jsx)("div",{className:"px-3 py-3 border-b border-white/10",children:(0,r.jsxs)("div",{className:"flex items-center gap-3",children:[(0,r.jsx)("img",{src:"/images/user-demo.png",alt:"User avatar",className:"w-10 h-10 rounded-full object-cover ring-2 ring-white/20"}),(0,r.jsxs)("div",{className:"flex-1 min-w-0",children:[(0,r.jsx)("div",{className:"text-sm font-medium text-white truncate",children:(null==k?void 0:k.username)||"--"}),(0,r.jsxs)("div",{className:"text-xs text-white/60 font-mono truncate",children:[C("components.menuPopover.uidPrefix"),(null==k?void 0:k.id)||"--"]})]}),(0,r.jsx)("button",{onClick:()=>A(null==k?void 0:k.id),className:"p-2 rounded-lg opacity-60 hover:opacity-100",children:(0,r.jsx)(f.Z,{className:"w-4"})})]})}),E.map(e=>(0,r.jsxs)("div",{className:"\n                group relative flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200\n                ".concat("danger"===e.variant?"text-red-300 hover:text-red-200 hover:bg-red-500/10":"text-white/80 hover:text-white hover:bg-white/10","\n                hover:scale-[1.02] hover:shadow-md\n              "),onClick:()=>S(e.key),children:[(0,r.jsx)("div",{className:"\n                w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200\n                ".concat("danger"===e.variant?"bg-red-500/20 group-hover:bg-red-500/30":"bg-white/10 group-hover:bg-white/20","\n              "),children:e.icon}),(0,r.jsxs)("div",{className:"flex-1 min-w-0",children:[(0,r.jsx)("div",{className:"text-sm font-medium",children:e.title}),(0,r.jsx)("div",{className:"text-xs text-white/50 truncate",children:e.description})]})]},e.key))]})})]})]})}var P=n(41550),C=n(6486),E=n(59725);function A(){(0,a.useRouter)();let e=(0,Z.T_)(),[t,n]=(0,g.useState)(0),[i,o]=(0,g.useState)(!0);return(0,g.useEffect)(()=>{(async()=>{try{var e;let t=await (0,C.iL)();(null==t?void 0:null===(e=t.data)||void 0===e?void 0:e.balance)!==void 0&&n(Number(t.data.balance))}catch(e){console.error("Failed to fetch wallet balance:",e)}finally{o(!1)}})()},[]),(0,g.useEffect)(()=>{let e=e=>{n(e||0)};return E.Z.on("EventBalanceChanged",e),()=>E.Z.off("EventBalanceChanged",e)},[]),(0,r.jsx)("div",{className:"flex items-center gap-3 px-3 md:gap-2 md:px-2",children:(0,r.jsxs)("div",{className:"flex gap-3",children:[(0,r.jsx)(s.A,{as:P.O,href:"/deposit",className:"text-xs bg-btn-gradient border-[0.09375rem] border-border-light relative px-3 h-[1.6rem] min-w-[4rem] rounded-none rounded-tl-[0.3125rem] rounded-br-[0.3125rem] flex items-center justify-center",children:e("wallet.depositButton")}),(0,r.jsx)(s.A,{as:P.O,href:"/withdraw",className:"text-xs bg-btn-gradient border-[0.09375rem] border-border-light relative px-3 h-[1.6rem] min-w-[4rem] rounded-none rounded-tl-[0.3125rem] rounded-br-[0.3125rem] flex items-center justify-center",children:e("wallet.withdrawButton")})]})})}var S=n(65563);function _(){let e=(0,a.useRouter)(),{user:t,setUser:n}=(0,N.L)(),c=(0,Z.T_)();return(0,S.Z)("(max-width: 47.9375rem)"),o.Z,c("components.nav.profile"),c("components.nav.profileDesc"),l.Z,c("components.nav.disconnect"),c("components.nav.disconnectDesc"),(0,r.jsx)(r.Fragment,{children:(0,r.jsx)("div",{className:"nav-bg h-[2.6875rem] flex justify-center items-center md:h-[2.4rem]",children:(0,r.jsxs)("div",{className:"w-[58.125rem] flex justify-between items-center md:w-full md:px-4 md:pl-2",children:[(0,r.jsxs)("div",{className:"flex gap-2",children:[(0,r.jsx)("img",{src:"/images/logo.png",onClick:()=>e.push("/"),className:"w-[4rem] h-[2rem] cursor-pointer flex md:flex"}),(0,r.jsx)(i.ZP,{className:"flex md:hidden"})]}),(0,r.jsxs)("div",{className:"flex justify-end items-center",children:[t?(0,r.jsxs)("div",{className:"flex gap-4 md:gap-0",children:[(0,r.jsx)(A,{}),(0,r.jsx)(k,{})]}):(0,r.jsxs)("div",{className:"flex items-center justify-center gap-3",children:[(0,r.jsx)(s.A,{onPress:()=>e.push("/signin"),size:"sm",className:"bg-btn-gradient font-montserrat h-[1.625rem] w-[3.9375rem] text-[0.5rem] text-primary font-semibold border-[0.046875rem] border-border-light px-4 py-2 rounded-[0.3125rem_0_0.3125rem_0]",children:c("components.nav.login")}),(0,r.jsx)(s.A,{onPress:()=>e.push("/signup"),size:"sm",className:"bg-btn-gradient font-montserrat h-[1.625rem] w-[3.9375rem] text-[0.5rem] text-primary font-semibold border-[0.046875rem] border-border-light px-4 py-2 rounded-[0.3125rem_0_0.3125rem_0]",children:c("components.nav.register")})]}),(0,r.jsx)(i.ZP,{className:"hidden md:flex"})]})]})})})}function L(e){let{children:t}=e,n=(0,a.useRouter)(),{user:s}=(0,N.L)();return((0,g.useEffect)(()=>{s||n.push("/signin")},[s,n]),s)?(0,r.jsx)(r.Fragment,{children:t}):null}var I=n(70136);function T(e){let{children:t}=e,{fetchUserInfo:n}=(0,N.L)(),{hideMenu:s}=(0,I.q)(),i=(0,S.Z)("(max-width: 47.9375rem)");return(0,g.useEffect)(()=>{n()},[]),(0,r.jsx)(L,{children:(0,r.jsxs)("div",{className:"app-bg flex flex-col min-h-[100dvh]",children:[!(i&&s)&&(0,r.jsx)(_,{}),(0,r.jsx)("main",{className:"main-bg flex flex-1 self-stretch container mx-auto flex-grow box-border",children:t})]})})}

export default T;

export const __recoveredMeta = {
  "chunkRelativePath": "app/(auth)/layout-3f0df3a8b1303d55.js",
  "defaultExportSymbol": "T",
  "kind": "layout",
  "moduleId": 92988,
  "unresolvedModuleIds": [
    2265,
    2354,
    6486,
    6884,
    16463,
    17976,
    18832,
    19914,
    21160,
    23717,
    41550,
    42421,
    43216,
    54174,
    55153,
    57437,
    59725,
    65563,
    68434,
    70136,
    71145,
    71568,
    80042,
    89896,
    95737,
    98755
  ]
};
