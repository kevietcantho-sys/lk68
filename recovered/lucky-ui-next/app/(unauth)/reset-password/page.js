// Recovered from production Next.js chunk: app/(unauth)/reset-password/page-9b1d8ebddfe64df3.js
// Original webpack module id: 73660
// Original imports were compiled away, so numeric webpack module ids are preserved below.
// Unresolved webpack module ids used here: 2265, 6486, 7643, 8127, 16463, 23717, 41550, 47019, 53538, 55153, 57437, 73010, 75733, 96592, 98755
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
const s = __recovered_require__;
"use strict";s.r(t),s.d(t,{default:function(){return w}});var r=s(57437),a=s(2265),n=s(16463),o=s(73010),l=s(53538),d=s(8127),i=s(98755),c=s(41550),m=s(47019),u=s(75733),h=s(6486),p=s(96592),x=s(55153),f=s(23717),g=s(7643);function w(){let e=(0,n.useRouter)(),t=(0,x.T_)(),[s,w]=(0,a.useState)(!1),[b,j]=(0,a.useState)(!1),[v,y]=(0,a.useState)(!1),[N,P]=(0,a.useState)(!1),[C,_]=(0,a.useState)(0),[k,Z]=(0,a.useState)({country_code:"+84",phone:"",otp:"",password:"",confirmPassword:""}),L=e=>t=>{Z(s=>({...s,[e]:t.target.value}))},S=async()=>{if(!k.phone){p.Am.error(t("auth.resetPassword.pleaseEnterPhone"));return}j(!0);try{let e=k.phone.trim();await (0,h.QE)("reset_password",e,k.country_code),p.Am.success(t("auth.resetPassword.verificationCodeSent")),_(60);let s=setInterval(()=>{_(e=>e<=1?(clearInterval(s),0):e-1)},1e3)}finally{j(!1)}},A=async()=>{if(!k.phone||!k.otp||!k.password||!k.confirmPassword){p.Am.error(t("auth.resetPassword.fillAllFields"));return}if(k.password!==k.confirmPassword){p.Am.error(t("auth.resetPassword.passwordMismatch"));return}if(k.password.length<6){p.Am.error(t("auth.resetPassword.passwordTooShort"));return}w(!0);try{await (0,h.c0)(k.phone.trim(),k.password,k.otp.trim(),k.country_code),p.Am.success(t("auth.resetPassword.resetSuccess")),e.push("/signin")}finally{w(!1)}};return(0,r.jsxs)("div",{className:"min-h-[100dvh] flex flex-col items-center justify-center px-4",children:[(0,r.jsx)("img",{src:"/images/logo.png",draggable:!1,className:"w-[13.3125rem] h-[5.625rem]"}),(0,r.jsxs)("div",{className:"w-[41.625rem] relative ring-1 ring-border ring-inset overflow-hidden mt-7 md:w-full md:mt-4",children:[(0,r.jsx)("img",{src:"/images/box-header.png",draggable:!1,className:"w-full absolute left-0 top-0 md:h-[4rem]"}),(0,r.jsxs)("div",{className:"relative mt-[1.375rem] flex justify-center items-center gap-[0.375rem] space-x-10 md:mt-[1rem] md:space-x-4",children:[(0,r.jsx)("img",{src:"/images/game-header-line-left.svg",className:"flex-1 max-w-[4rem]"}),(0,r.jsx)("div",{className:"text-xl font-bold italic px-1 font-montserrat gradient-text-tr uppercase md:text-base",children:t("auth.resetPassword.title")}),(0,r.jsx)("img",{src:"/images/game-header-line-right.svg",className:"flex-1 max-w-[4rem]"})]}),(0,r.jsx)("div",{className:"h-3"}),(0,r.jsxs)("div",{className:"space-y-2.5 w-[85%] mx-auto py-8 md:py-4",children:[(0,r.jsx)(o.Y,{placeholder:t("auth.resetPassword.phoneLabel"),size:"sm",isClearable:!0,value:k.phone,onChange:L("phone"),onClear:()=>Z(e=>({...e,phone:""})),startContent:(0,r.jsx)(l.g,{size:"sm",selectedKeys:[k.country_code],onChange:e=>Z(t=>({...t,country_code:e.target.value})),disallowEmptySelection:!0,classNames:{base:"w-[7rem]",trigger:"!bg-transparent border-0 p-0 min-h-0 h-8 data-[hover=true]:!bg-transparent data-[focus=true]:!bg-transparent data-[open=true]:!bg-transparent data-[focus-visible=true]:!bg-transparent",value:"text-white text-xs text-center",popoverContent:"rounded-none bg-[#0D141C] border border-border-light w-[15rem]",innerWrapper:"!bg-transparent"},renderValue:e=>e.map(e=>{let t=g.Z.find(t=>t.dial_code===e.key);return(0,r.jsxs)("div",{className:"flex items-center justify-center gap-1.5 w-full",children:[(0,r.jsx)("span",{className:"fi fi-".concat(null==t?void 0:t.code.toLowerCase())}),(0,r.jsx)("span",{className:"text-xs",children:null==t?void 0:t.dial_code})]},e.key)}),children:g.Z.filter(e=>!e.secondary).map(e=>(0,r.jsx)(d.R,{value:e.dial_code,textValue:"".concat(e.dial_code," ").concat(e.name),children:(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsx)("span",{className:"fi fi-".concat(e.code.toLowerCase())}),(0,r.jsx)("span",{className:"w-10 flex-shrink-0",children:e.dial_code}),(0,r.jsx)("span",{className:"flex-1 truncate max-w-[8rem]",children:e.name})]})},e.dial_code))}),classNames:{inputWrapper:"h-11 rounded-none border border-border-light bg-[#0D141C] h-12",input:"placeholder:text-white/50 placeholder:text-sm"}}),(0,r.jsx)("div",{className:"relative",children:(0,r.jsx)(o.Y,{placeholder:t("auth.resetPassword.verificationCodeLabel"),size:"sm",value:k.otp,onChange:L("otp"),maxLength:6,classNames:{inputWrapper:"h-11 rounded-none border border-border-light bg-[#0D141C]",input:"placeholder:text-white/50 placeholder:text-sm"},endContent:(0,r.jsx)(i.A,{size:"sm",onPress:S,isDisabled:b||C>0,isLoading:b,className:"bg-btn-gradient border-[0.09375rem] text-primary border-border-light relative rounded-none rounded-tl-[0.5rem] rounded-br-[0.5rem] flex items-center justify-center",children:(0,r.jsx)("span",{className:"text-xs",children:C>0?"".concat(C,"s"):t("auth.resetPassword.sendCode")})})})}),(0,r.jsx)(o.Y,{placeholder:t("auth.resetPassword.newPasswordLabel"),size:"sm",type:v?"text":"password",value:k.password,onChange:L("password"),endContent:(0,r.jsx)("button",{className:"focus:outline-none",type:"button",onClick:()=>y(!v),children:v?(0,r.jsx)(m.Z,{className:"w-5 h-5 text-default-400 pointer-events-none"}):(0,r.jsx)(u.Z,{className:"w-5 h-5 text-default-400 pointer-events-none"})}),classNames:{inputWrapper:"h-11 rounded-none border border-border-light bg-[#0D141C]",input:"placeholder:text-white/50 placeholder:text-sm"}}),(0,r.jsx)(o.Y,{placeholder:t("auth.resetPassword.confirmPasswordLabel"),size:"sm",type:N?"text":"password",value:k.confirmPassword,onChange:L("confirmPassword"),endContent:(0,r.jsx)("button",{className:"focus:outline-none",type:"button",onClick:()=>P(!N),children:N?(0,r.jsx)(m.Z,{className:"w-5 h-5 text-default-400 pointer-events-none"}):(0,r.jsx)(u.Z,{className:"w-5 h-5 text-default-400 pointer-events-none"})}),classNames:{inputWrapper:"h-11 rounded-none border border-border-light bg-[#0D141C]",input:"placeholder:text-white/50 placeholder:text-sm"}}),(0,r.jsx)("div",{className:"py-3.5 md:py-1",children:(0,r.jsx)(i.A,{onPress:A,disabled:s,isLoading:s,className:"bg-btn-gradient-lg border-[0.09375rem] border-border-light w-full h-[2.6875rem] rounded-none rounded-tl-[0.625rem] rounded-br-[0.625rem] flex items-center justify-center",children:(0,r.jsx)("div",{className:"text-center text-primary text-xl font-semibold font-montserrat leading-snug md:text-base",children:s?t("auth.resetPassword.resetting"):t("auth.resetPassword.resetButton")})})}),(0,r.jsxs)("div",{className:"w-full text-center justify-start",children:[(0,r.jsx)("span",{className:"text-white text-xs font-normal font-exo tracking-tight",children:t("auth.resetPassword.rememberPassword")}),(0,r.jsx)("span",{children:" "}),(0,r.jsx)(c.O,{href:"/signin",className:"text-gold text-xs font-normal font-exo underline tracking-tight",children:t("common.backToLogin")})]})]})]}),(0,r.jsx)("div",{className:"w-[41.625rem] flex justify-end mt-5 md:w-full md:mt-2",children:(0,r.jsx)(f.ZP,{full:!0})})]})}

export default w;

export const __recoveredMeta = {
  "chunkRelativePath": "app/(unauth)/reset-password/page-9b1d8ebddfe64df3.js",
  "defaultExportSymbol": "w",
  "kind": "page",
  "moduleId": 73660,
  "unresolvedModuleIds": [
    2265,
    6486,
    7643,
    8127,
    16463,
    23717,
    41550,
    47019,
    53538,
    55153,
    57437,
    73010,
    75733,
    96592,
    98755
  ]
};
