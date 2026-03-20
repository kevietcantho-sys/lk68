// Recovered from production Next.js chunk: app/(auth)/change-login-password/page-a9a43b246ab1e739.js
// Original webpack module id: 34976
// Original imports were compiled away, so numeric webpack module ids are preserved below.
// Unresolved webpack module ids used here: 2265, 6486, 16463, 32197, 43216, 47019, 55153, 57437, 73010, 75733, 83222, 98755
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
"use strict";r.r(t),r.d(t,{default:function(){return g}});var a=r(57437),n=r(2265),s=r(16463),o=r(73010),i=r(98755),l=r(6486),u=r(47019),d=r(75733),c=r(43216),m=r(55153),p=r(32197),h=r(83222);function g(){(0,s.useRouter)();let e=(0,m.T_)(),[t,r]=(0,n.useState)(""),[g,f]=(0,n.useState)(""),[w,x]=(0,n.useState)(""),[v,y]=(0,n.useState)(!1),[b,Z]=(0,n.useState)(!1),[j,N]=(0,n.useState)(!1),[P,L]=(0,n.useState)(!1),k=(0,h.E)(),S=async()=>{if(!t||!g||!w){c.A.error(e("changeLoginPassword.fillAllFields"));return}if(g!==w){c.A.error(e("changeLoginPassword.passwordMismatch"));return}if(g.length<6){c.A.error(e("changeLoginPassword.passwordTooShort"));return}y(!0);try{await (0,l.GD)(t,g),c.A.success(e("changeLoginPassword.changeSuccess")),setTimeout(()=>{k()},1500)}finally{y(!1)}};return(0,a.jsx)("div",{className:"w-full max-w-4xl mx-auto py-8 px-4 space-y-8 md:py-4 md:space-y-4",children:(0,a.jsx)(p.Z,{title:e("changeLoginPassword.title"),children:(0,a.jsxs)("div",{className:"p-8 space-y-6 md:px-4 md:space-y-4",children:[(0,a.jsx)(o.Y,{type:b?"text":"password",label:e("changeLoginPassword.oldPasswordLabel"),placeholder:e("changeLoginPassword.oldPasswordPlaceholder"),value:t,onValueChange:r,size:"lg",isRequired:!0,classNames:{inputWrapper:"bg-white/5 rounded-md",input:"!text-primary placeholder:!text-primary/50",label:"!text-primary/50"},endContent:(0,a.jsx)("button",{className:"focus:outline-none",type:"button",onClick:()=>Z(!b),children:b?(0,a.jsx)(u.Z,{className:"w-5 h-5 text-primary/50 md:w-4 md:h-4"}):(0,a.jsx)(d.Z,{className:"w-5 h-5 text-primary/50 md:w-4 md:h-4"})})}),(0,a.jsx)(o.Y,{type:j?"text":"password",label:e("changeLoginPassword.newPasswordLabel"),placeholder:e("changeLoginPassword.newPasswordPlaceholder"),value:g,onValueChange:f,size:"lg",isRequired:!0,classNames:{inputWrapper:"bg-white/5 rounded-md",input:"!text-primary placeholder:!text-primary/50",label:"!text-primary/50"},endContent:(0,a.jsx)("button",{className:"focus:outline-none",type:"button",onClick:()=>N(!j),children:j?(0,a.jsx)(u.Z,{className:"w-5 h-5 text-primary/50 md:w-4 md:h-4"}):(0,a.jsx)(d.Z,{className:"w-5 h-5 text-primary/50 md:w-4 md:h-4"})})}),(0,a.jsx)(o.Y,{type:P?"text":"password",label:e("changeLoginPassword.confirmPasswordLabel"),placeholder:e("changeLoginPassword.confirmPasswordPlaceholder"),value:w,onValueChange:x,size:"lg",isRequired:!0,classNames:{inputWrapper:"bg-white/5 rounded-md",input:"!text-primary placeholder:!text-primary/50",label:"!text-primary/50"},endContent:(0,a.jsx)("button",{className:"focus:outline-none",type:"button",onClick:()=>L(!P),children:P?(0,a.jsx)(u.Z,{className:"w-5 h-5 text-primary/50 md:w-4 md:h-4"}):(0,a.jsx)(d.Z,{className:"w-5 h-5 text-primary/50 md:w-4 md:h-4"})})}),(0,a.jsx)(i.A,{size:"lg",className:"bg-btn-gradient-lg text-primary w-full font-semibold rounded-md",onPress:S,isLoading:v,isDisabled:!t||!g||!w,children:e("changeLoginPassword.submitButton")})]})})})}

export default g;

export const __recoveredMeta = {
  "chunkRelativePath": "app/(auth)/change-login-password/page-a9a43b246ab1e739.js",
  "defaultExportSymbol": "g",
  "kind": "page",
  "moduleId": 34976,
  "unresolvedModuleIds": [
    2265,
    6486,
    16463,
    32197,
    43216,
    47019,
    55153,
    57437,
    73010,
    75733,
    83222,
    98755
  ]
};
