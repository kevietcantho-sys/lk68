// Recovered from production Next.js chunk: app/(auth)/change-transaction-password/page-6be481d37a73b6fa.js
// Original webpack module id: 99921
// Original imports were compiled away, so numeric webpack module ids are preserved below.
// Unresolved webpack module ids used here: 2265, 6486, 16463, 29178, 43216, 47019, 55153, 55448, 57437, 64673, 73010, 75733, 78030, 83222, 98755, 98901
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
"use strict";r.r(t),r.d(t,{default:function(){return v}});var a=r(57437),s=r(2265),n=r(16463),o=r(64673),i=r(98755),l=r(98901),u=r(55448),d=r(73010),c=r(6486);let h=(0,r(78030).Z)("arrow-left",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);var m=r(29178),f=r(47019),g=r(75733),p=r(43216),b=r(55153),w=r(83222);function v(){(0,n.useRouter)();let e=(0,b.T_)(),[t,r]=(0,s.useState)(!1),[v,x]=(0,s.useState)(!0),[y,P]=(0,s.useState)(""),[k,Z]=(0,s.useState)(""),[j,N]=(0,s.useState)(""),[C,T]=(0,s.useState)(!1),[S,A]=(0,s.useState)(!1),[B,z]=(0,s.useState)(!1),[D,I]=(0,s.useState)(!1),L=(0,w.E)();(0,s.useEffect)(()=>{R()},[]);let R=async()=>{try{let{data:e}=await (0,c.rX)();r(e)}finally{x(!1)}},_=async()=>{if(t&&!y){p.A.error(e("changeTransactionPassword.enterOldPassword"));return}if(!k||!j){p.A.error(e("changeTransactionPassword.fillAllFields"));return}if(k!==j){p.A.error(e("changeTransactionPassword.passwordMismatch"));return}if(k.length<6){p.A.error(e("changeTransactionPassword.passwordTooShort"));return}T(!0);try{await (0,c.b9)(t?y:"",k),p.A.success(e("changeTransactionPassword.changeSuccess")),setTimeout(()=>{L()},1500)}finally{T(!1)}};return v?(0,a.jsx)("div",{className:"w-full flex justify-center items-center min-h-[25rem]",children:(0,a.jsx)(o.c,{size:"sm"})}):(0,a.jsxs)("div",{className:"w-full max-w-2xl mx-auto py-8 px-4",children:[(0,a.jsx)("div",{className:"mb-6",children:(0,a.jsx)(i.A,{variant:"light",startContent:(0,a.jsx)(h,{className:"w-4 h-4"}),onPress:L,children:e("common.back")})}),(0,a.jsx)(l.w,{className:"bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 rounded-lg",children:(0,a.jsxs)(u.G,{className:"p-8",children:[(0,a.jsxs)("div",{className:"flex items-center gap-3 mb-8",children:[(0,a.jsx)(m.Z,{className:"w-8 h-8"}),(0,a.jsx)("h1",{className:"text-2xl font-bold",children:t?e("changeTransactionPassword.titleChange"):e("changeTransactionPassword.titleSet")})]}),(0,a.jsxs)("div",{className:"space-y-6",children:[t&&(0,a.jsx)(d.Y,{type:S?"text":"password",label:e("changeTransactionPassword.oldPasswordLabel"),placeholder:e("changeTransactionPassword.oldPasswordPlaceholder"),value:y,onValueChange:P,size:"lg",isRequired:!0,endContent:(0,a.jsx)("button",{className:"focus:outline-none",type:"button",onClick:()=>A(!S),children:S?(0,a.jsx)(f.Z,{className:"w-5 h-5 text-gray-400"}):(0,a.jsx)(g.Z,{className:"w-5 h-5 text-gray-400"})})}),(0,a.jsx)(d.Y,{type:B?"text":"password",label:e("changeTransactionPassword.newPasswordLabel"),placeholder:e("changeTransactionPassword.newPasswordPlaceholder"),value:k,onValueChange:Z,size:"lg",isRequired:!0,endContent:(0,a.jsx)("button",{className:"focus:outline-none",type:"button",onClick:()=>z(!B),children:B?(0,a.jsx)(f.Z,{className:"w-5 h-5 text-gray-400"}):(0,a.jsx)(g.Z,{className:"w-5 h-5 text-gray-400"})})}),(0,a.jsx)(d.Y,{type:D?"text":"password",label:e("changeTransactionPassword.confirmPasswordLabel"),placeholder:e("changeTransactionPassword.confirmPasswordPlaceholder"),value:j,onValueChange:N,size:"lg",isRequired:!0,endContent:(0,a.jsx)("button",{className:"focus:outline-none",type:"button",onClick:()=>I(!D),children:D?(0,a.jsx)(f.Z,{className:"w-5 h-5 text-gray-400"}):(0,a.jsx)(g.Z,{className:"w-5 h-5 text-gray-400"})})}),(0,a.jsx)(i.A,{color:"secondary",size:"lg",className:"w-full font-semibold",onPress:_,isLoading:C,isDisabled:t&&!y||!k||!j,children:t?e("changeTransactionPassword.submitButtonChange"):e("changeTransactionPassword.submitButtonSet")})]})]})})]})}

export default v;

export const __recoveredMeta = {
  "chunkRelativePath": "app/(auth)/change-transaction-password/page-6be481d37a73b6fa.js",
  "defaultExportSymbol": "v",
  "kind": "page",
  "moduleId": 99921,
  "unresolvedModuleIds": [
    2265,
    6486,
    16463,
    29178,
    43216,
    47019,
    55153,
    55448,
    57437,
    64673,
    73010,
    75733,
    78030,
    83222,
    98755,
    98901
  ]
};
