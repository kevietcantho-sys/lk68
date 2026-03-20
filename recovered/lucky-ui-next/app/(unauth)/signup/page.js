// Recovered from production Next.js chunk: app/(unauth)/signup/page-9c095681a84ba77c.js
// Original webpack module id: 36009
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
const r = __recovered_require__;
"use strict";r.r(t),r.d(t,{default:function(){return b}});var s=r(57437),a=r(2265),n=r(16463),l=r(73010),o=r(53538),i=r(8127),d=r(98755),c=r(41550),u=r(47019),m=r(75733),p=r(6486),h=r(96592),x=r(23717),g=r(55153),f=r(7643);function b(){let e=(0,g.T_)(),t=(0,n.useRouter)(),[r,b]=(0,a.useState)(!1),[w,j]=(0,a.useState)(!1),[v,N]=(0,a.useState)(!1),[y,C]=(0,a.useState)({username:"",realname:"",country_code:"+84",phone:"",password:"",confirmPassword:"",referral:""}),k=e=>t=>{C(r=>({...r,[e]:t.target.value}))},_=async()=>{if(!y.username||!y.realname||!y.phone||!y.password||!y.confirmPassword){h.Am.error(e("auth.signup.fillAllFields"));return}if(!/^\d{5,}$/.test(y.phone)){h.Am.error(e("auth.signup.phoneInvalidFormat"));return}if(y.password.trim()!==y.confirmPassword.trim()){h.Am.error(e("auth.signup.passwordMismatch"));return}if(y.password.length<6){h.Am.error(e("auth.signup.passwordTooShort"));return}b(!0);try{await (0,p.me)(y.username,y.phone,y.realname,y.password,y.referral,y.country_code),h.Am.success(e("auth.signup.signupSuccess")),t.push("/signin")}catch(e){}finally{b(!1)}};return(0,s.jsxs)("div",{className:"min-h-[100dvh] flex flex-col items-center justify-center px-4",children:[(0,s.jsx)("img",{src:"/images/logo.png",draggable:!1,className:"w-[13.3125rem] h-[5.625rem]"}),(0,s.jsxs)("div",{className:"w-[41.625rem] relative ring-1 ring-border ring-inset overflow-hidden mt-7 md:w-full md:mt-4",children:[(0,s.jsx)("img",{src:"/images/box-header.png",draggable:!1,className:"w-full absolute left-0 top-0 md:h-[4rem]"}),(0,s.jsxs)("div",{className:"relative mt-[1.375rem] flex justify-center items-center gap-[0.375rem] space-x-10 md:mt-[1rem] md:space-x-4",children:[(0,s.jsx)("img",{src:"/images/game-header-line-left.svg",className:"flex-1 max-w-[4rem]"}),(0,s.jsx)("div",{className:"text-xl font-bold italic px-1 font-montserrat gradient-text-tr uppercase md:text-base",children:e("auth.signup.title")}),(0,s.jsx)("img",{src:"/images/game-header-line-right.svg",className:"flex-1 max-w-[4rem]"})]}),(0,s.jsx)("div",{className:"h-3"}),(0,s.jsxs)("div",{className:"space-y-2.5 w-[85%] mx-auto py-8 md:py-4",children:[(0,s.jsx)(l.Y,{placeholder:e("auth.signup.usernameLabel"),size:"sm",isClearable:!0,value:y.username,onChange:k("username"),onClear:()=>C(e=>({...e,username:""})),classNames:{inputWrapper:"h-11 rounded-none border border-border-light bg-[#0D141C]",input:"placeholder:text-white/50 placeholder:text-sm"}}),(0,s.jsx)(l.Y,{placeholder:e("auth.signup.passwordLabel"),size:"sm",type:w?"text":"password",value:y.password,onChange:k("password"),endContent:(0,s.jsx)("button",{className:"focus:outline-none",type:"button",onClick:()=>j(!w),children:w?(0,s.jsx)(u.Z,{className:"w-5 h-5 text-default-400 pointer-events-none"}):(0,s.jsx)(m.Z,{className:"w-5 h-5 text-default-400 pointer-events-none"})}),classNames:{inputWrapper:"h-11 rounded-none border border-border-light bg-[#0D141C]",input:"placeholder:text-white/50 placeholder:text-sm"}}),(0,s.jsx)(l.Y,{placeholder:e("auth.signup.confirmPasswordLabel"),size:"sm",type:v?"text":"password",value:y.confirmPassword,onChange:k("confirmPassword"),endContent:(0,s.jsx)("button",{className:"focus:outline-none",type:"button",onClick:()=>N(!v),children:v?(0,s.jsx)(u.Z,{className:"w-5 h-5 text-default-400 pointer-events-none"}):(0,s.jsx)(m.Z,{className:"w-5 h-5 text-default-400 pointer-events-none"})}),classNames:{inputWrapper:"h-11 rounded-none border border-border-light bg-[#0D141C]",input:"placeholder:text-white/50 placeholder:text-sm"}}),(0,s.jsx)(l.Y,{placeholder:e("auth.signup.mobileNumberLabel"),size:"sm",isClearable:!0,value:y.phone,onChange:k("phone"),onClear:()=>C(e=>({...e,phone:""})),startContent:(0,s.jsx)(o.g,{size:"sm",selectedKeys:[y.country_code],onChange:e=>C(t=>({...t,country_code:e.target.value})),disallowEmptySelection:!0,classNames:{base:"w-[7rem]",trigger:"!bg-transparent border-0 p-0 min-h-0 h-10 data-[hover=true]:!bg-transparent data-[focus=true]:!bg-transparent data-[open=true]:!bg-transparent data-[focus-visible=true]:!bg-transparent",value:"text-white text-xs text-center",popoverContent:"rounded-none bg-[#0D141C] border border-border-light w-[15rem]",innerWrapper:"!bg-transparent"},renderValue:e=>e.map(e=>{let t=f.Z.find(t=>t.dial_code===e.key);return(0,s.jsxs)("div",{className:"flex items-center justify-center gap-1.5 w-full",children:[(0,s.jsx)("span",{className:"fi fi-".concat(null==t?void 0:t.code.toLowerCase())}),(0,s.jsx)("span",{className:"text-xs",children:null==t?void 0:t.dial_code})]},e.key)}),children:f.Z.filter(e=>!e.secondary).map(e=>(0,s.jsx)(i.R,{value:e.dial_code,textValue:"".concat(e.dial_code," ").concat(e.name),children:(0,s.jsxs)("div",{className:"flex items-center gap-2",children:[(0,s.jsx)("span",{className:"fi fi-".concat(e.code.toLowerCase())}),(0,s.jsx)("span",{className:"w-10 flex-shrink-0",children:e.dial_code}),(0,s.jsx)("span",{className:"flex-1 truncate max-w-[8rem]",children:e.name})]})},e.dial_code))}),classNames:{inputWrapper:"h-11 rounded-none border border-border-light bg-[#0D141C] h-12",input:"placeholder:text-white/50 placeholder:text-sm"}}),(0,s.jsx)(l.Y,{placeholder:e("auth.signup.realNameLabel"),size:"sm",isClearable:!0,value:y.realname,onChange:k("realname"),onClear:()=>C(e=>({...e,realname:""})),classNames:{inputWrapper:"h-11 rounded-none border border-border-light bg-[#0D141C]",input:"placeholder:text-white/50 placeholder:text-sm"}}),(0,s.jsx)("div",{className:"py-3.5 md:py-1",children:(0,s.jsx)(d.A,{onPress:_,disabled:r,isLoading:r,className:"bg-btn-gradient-lg border-[0.09375rem] border-border-light w-full h-[2.6875rem] rounded-none rounded-tl-[0.625rem] rounded-br-[0.625rem] flex items-center justify-center",children:(0,s.jsx)("div",{className:"text-center text-primary text-xl font-semibold font-montserrat leading-snug md:text-base",children:r?e("auth.signup.submitting"):e("auth.signup.submitButton")})})}),(0,s.jsxs)("div",{className:"w-full text-center justify-start",children:[(0,s.jsx)("span",{className:"text-white text-base font-normal font-exo tracking-tight",children:e("auth.signup.haveAccount")}),(0,s.jsx)("span",{children:" "}),(0,s.jsx)(c.O,{href:"/signin",className:"text-gold text-base font-normal font-exo underline tracking-tight",children:e("auth.signup.loginLink")})]})]})]}),(0,s.jsx)("div",{className:"w-[41.625rem] flex justify-end mt-5 md:w-full md:mt-2",children:(0,s.jsx)(x.ZP,{full:!0})})]})}

export default b;

export const __recoveredMeta = {
  "chunkRelativePath": "app/(unauth)/signup/page-9c095681a84ba77c.js",
  "defaultExportSymbol": "b",
  "kind": "page",
  "moduleId": 36009,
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
