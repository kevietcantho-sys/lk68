// Recovered from production Next.js chunk: app/(auth)/wallet/page-20fcf5db805a439a.js
// Original webpack module id: 81459
// Original imports were compiled away, so numeric webpack module ids are preserved below.
// Unresolved webpack module ids used here: 2265, 5217, 6486, 16463, 29056, 32197, 41550, 47606, 55153, 57437, 64673, 78030, 98755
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
const r = __recovered_require__;
"use strict";r.r(t),r.d(t,{default:function(){return v}});var a=r(57437),n=r(16463),s=r(2265),i=r(64673),l=r(98755),o=r(41550),c=r(47606),d=r(6486),u=r(78030);let m=(0,u.Z)("arrow-down",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]),f=(0,u.Z)("arrow-up",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);var h=r(29056),p=r(55153),x=r(5217),g=r(32197);function v(){(0,n.useRouter)();let e=(0,p.T_)(),[t,r]=(0,s.useState)(null),[u,v]=(0,s.useState)([]),[b,y]=(0,s.useState)(!0),[w,j]=(0,s.useState)(!0),[N,k]=(0,s.useState)(1),[Z,S]=(0,s.useState)(0);(0,s.useEffect)(()=>{L()},[]),(0,s.useEffect)(()=>{P(N)},[N]);let L=async()=>{try{let{data:e}=await (0,d.iL)();r(e)}catch(e){console.error("Failed to fetch wallet data:",e)}finally{y(!1)}},P=async e=>{j(!0);try{let{data:t}=await (0,d._G)(e,6);v(t.list||[]),S(t.total||0)}finally{j(!1)}},T=e=>new Date(e).toLocaleString(),B=e=>e>0?"text-green-500":"text-red-500",D=e=>"deposit"===e||"income"===e?(0,a.jsx)(m,{className:"w-6 h-6 text-green-500"}):(0,a.jsx)(f,{className:"w-6 h-6 text-red-500"});return b?(0,a.jsx)("div",{className:"w-full flex justify-center items-center min-h-[25rem]",children:(0,a.jsx)(i.c,{size:"sm"})}):(0,a.jsxs)("div",{className:"relative w-full max-w-4xl mx-auto py-8 px-4 space-y-8 md:w-full md:py-4 md:space-y-4",children:[(0,a.jsx)(g.Z,{title:e("wallet.title"),children:(0,a.jsxs)("div",{className:"p-8 md:px-0 md:py-8",children:[(0,a.jsx)("div",{className:"flex items-center justify-center mb-8 md:flex-col md:gap-6",children:(0,a.jsxs)("div",{className:"flex gap-10",children:[(0,a.jsxs)(l.A,{as:o.O,href:"/deposit",className:"bg-btn-gradient border-[0.09375rem] border-border-light relative h-[2.4rem] rounded-none rounded-tl-[0.3125rem] rounded-br-[0.3125rem] flex items-center justify-center",children:[(0,a.jsx)(m,{className:"w-4 h-4 text-primary"}),(0,a.jsx)("div",{className:"text-center text-primary text-xs font-semibold font-montserrat leading-tight",children:e("wallet.depositButton")})]}),(0,a.jsxs)(l.A,{as:o.O,href:"/withdraw",className:"bg-btn-gradient border-[0.09375rem] border-border-light relative h-[2.4rem] rounded-none rounded-tl-[0.3125rem] rounded-br-[0.3125rem] flex items-center justify-center",children:[(0,a.jsx)(f,{className:"w-4 h-4 text-primary"}),(0,a.jsx)("div",{className:"text-center text-primary text-xs font-semibold font-montserrat leading-tight",children:e("wallet.withdrawButton")})]})]})}),(0,a.jsxs)("div",{className:"grid grid-cols-3 divide-x divide-white/10",children:[(0,a.jsxs)("div",{className:"flex flex-col items-center justify-center",children:[(0,a.jsx)("p",{className:"text-xs text-gray-400 mb-2",children:e("wallet.totalBalance")}),(0,a.jsx)("p",{className:"text-2xl font-bold gradient-text-t md:text-xs",children:(0,x.xG)(null==t?void 0:t.total_balance)})]}),(0,a.jsxs)("div",{className:"flex flex-col items-center justify-center",children:[(0,a.jsx)("p",{className:"text-xs text-gray-400 mb-2",children:e("wallet.availableBalance")}),(0,a.jsx)("p",{className:"text-2xl font-bold gradient-text-t md:text-xs",children:(0,x.xG)(null==t?void 0:t.balance)})]}),(0,a.jsxs)("div",{className:"flex flex-col items-center justify-center",children:[(0,a.jsx)("p",{className:"text-xs text-gray-400 mb-2",children:e("wallet.frozenBalance")}),(0,a.jsx)("p",{className:"text-2xl font-bold gradient-text-t md:text-xs",children:(0,x.xG)(null==t?void 0:t.frozen_balance)})]})]})]})}),(0,a.jsx)(g.Z,{title:e("wallet.transactionHistory"),children:(0,a.jsx)("div",{className:"p-8 md:px-4 md:py-8",children:w?(0,a.jsx)("div",{className:"flex justify-center py-8",children:(0,a.jsx)(i.c,{size:"sm"})}):0===u.length?(0,a.jsxs)("div",{className:"w-full flex flex-col justify-center items-center py-8 md:py-5",children:[(0,a.jsx)(h.Z,{strokeWidth:1.5,className:"w-16 h-16 text-primary/50 md:w-12 md:h-12"}),(0,a.jsx)("p",{className:"text-primary/50 md:text-sm",children:e("wallet.noTransactions")})]}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("div",{children:u.map((e,t)=>(0,a.jsxs)("div",{children:[(0,a.jsxs)("div",{className:"flex items-center justify-between py-4 md:py-2",children:[(0,a.jsxs)("div",{className:"flex items-center gap-3",children:[(0,a.jsx)("div",{className:"flex-shrink-0",children:D(e.type)}),(0,a.jsxs)("div",{children:[(0,a.jsx)("div",{className:"font-medium capitalize gradient-text-tr md:text-sm",children:e.type}),(0,a.jsx)("div",{className:"text-xs text-primary/50",children:T(e.created_at)})]})]}),(0,a.jsxs)("div",{className:"text-2xl font-bold md:text-base ".concat(B(Number(e.amount))),children:[Number(e.amount)>0?"+":"",(0,x.xG)(e.amount)]})]}),t<u.length-1&&(0,a.jsx)("div",{className:"border-b border-white/5 border-divider"})]},e.id))}),Z>6&&(0,a.jsx)("div",{className:"flex justify-center mt-4",children:(0,a.jsx)(c.g,{total:Math.ceil(Z/6),page:N,onChange:k,classNames:{item:"bg-transparent hover:bg-white/10 text-primary",cursor:"bg-white/10 text-primary"}})})]})})})]})}

export default v;

export const __recoveredMeta = {
  "chunkRelativePath": "app/(auth)/wallet/page-20fcf5db805a439a.js",
  "defaultExportSymbol": "v",
  "kind": "page",
  "moduleId": 81459,
  "unresolvedModuleIds": [
    2265,
    5217,
    6486,
    16463,
    29056,
    32197,
    41550,
    47606,
    55153,
    57437,
    64673,
    78030,
    98755
  ]
};
