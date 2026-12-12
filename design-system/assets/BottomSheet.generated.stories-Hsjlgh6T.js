import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{E as n,x as r}from"./iframe-noEzFXAa.js";function i(e){return(0,o.jsx)(n,{type:`message`,title:`TODO: title`,subtitle:`TODO: subtitle`,illustration:`cat`,closable:!0,...e})}function a(){return(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(14rem, 1fr))`,gap:24},children:[(0,o.jsx)(n,{type:`message`,title:`TODO: title`,subtitle:`TODO: subtitle`,illustration:`cat`,closable:!0}),(0,o.jsx)(n,{type:`functional`,title:`TODO: title`,subtitle:`TODO: subtitle`,illustration:`cat`,closable:!0})]})}var o;function s(){return(s=e((()=>{r(),o=t(),i.__docgenInfo={description:``,methods:[],displayName:`GeneratedBottomSheet`},a.__docgenInfo={description:``,methods:[],displayName:`GeneratedBottomSheetMatrix`}})))()}var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{s(),c=t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`Frame/Bottom sheet`,component:i,tags:[`autodocs`],args:{type:`message`,illustration:`cat`,closable:!0,subtitle:`TODO: subtitle`,title:`TODO: title`},decorators:[e=>(0,c.jsx)(`div`,{style:{width:360},children:(0,c.jsx)(e,{})})]},d={},f={},p={args:{type:`functional`}},m={render:()=>(0,c.jsx)(a,{})},h={play:async({canvas:e})=>{let t=await e.findByRole(`dialog`);l(t).toHaveAccessibleName(`TODO: title`)}},g=[`Default`,`TypeMessage`,`TypeFunctional`,`Matrix`,`Contract`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'functional'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <GeneratedBottomSheetMatrix />
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    const el = await canvas.findByRole('dialog');
    expect(el).toHaveAccessibleName('TODO: title');
  }
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Contract,d as Default,m as Matrix,p as TypeFunctional,f as TypeMessage,g as __namedExportsOrder,u as default};