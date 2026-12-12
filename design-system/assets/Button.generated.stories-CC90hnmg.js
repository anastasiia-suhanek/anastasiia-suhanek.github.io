import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{t as n}from"./Button-CvTfOxGd.js";import{x as r}from"./iframe-noEzFXAa.js";function i(e){return(0,o.jsx)(n,{variant:`primary`,children:`Action button`,...e})}function a(){return(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(14rem, 1fr))`,gap:24},children:[(0,o.jsx)(n,{variant:`primary`,children:`Action button`}),(0,o.jsx)(n,{variant:`primary`,pressed:!0,children:`Action button`}),(0,o.jsx)(n,{variant:`primary`,disabled:!0,children:`Action button`}),(0,o.jsx)(n,{variant:`primary`,loading:!0,children:`Action button`}),(0,o.jsx)(n,{variant:`secondary`,children:`Action button`}),(0,o.jsx)(n,{variant:`secondary`,pressed:!0,children:`Action button`}),(0,o.jsx)(n,{variant:`secondary`,disabled:!0,children:`Action button`}),(0,o.jsx)(n,{variant:`secondary`,loading:!0,children:`Action button`}),(0,o.jsx)(n,{variant:`ghost`,children:`Action button`}),(0,o.jsx)(n,{variant:`ghost`,pressed:!0,children:`Action button`}),(0,o.jsx)(n,{variant:`ghost`,disabled:!0,children:`Action button`}),(0,o.jsx)(n,{variant:`ghost`,loading:!0,children:`Action button`})]})}var o;function s(){return(s=e((()=>{r(),o=t(),i.__docgenInfo={description:``,methods:[],displayName:`GeneratedButton`},a.__docgenInfo={description:``,methods:[],displayName:`GeneratedButtonMatrix`}})))()}var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{s(),c=t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`Frame/Button`,component:i,tags:[`autodocs`],args:{children:`Action button`,variant:`primary`}},d={},f={},p={args:{pressed:!0}},m={args:{disabled:!0}},h={args:{loading:!0}},g={args:{variant:`secondary`}},_={args:{variant:`secondary`,pressed:!0}},v={args:{variant:`secondary`,disabled:!0}},y={args:{variant:`secondary`,loading:!0}},b={args:{variant:`ghost`}},x={args:{variant:`ghost`,pressed:!0}},S={args:{variant:`ghost`,disabled:!0}},C={args:{variant:`ghost`,loading:!0}},w={render:()=>(0,c.jsx)(a,{})},T={play:async({canvas:e})=>{let t=await e.findByRole(`button`);l(t).toHaveTextContent(`Action button`)}},E=[`Default`,`TypePrimaryStateDefault`,`TypePrimaryStatePressed`,`TypePrimaryStateDisabled`,`TypePrimaryStateLoading`,`TypeSecondaryStateDefault`,`TypeSecondaryStatePressed`,`TypeSecondaryStateDisabled`,`TypeSecondaryStateLoading`,`TypeGhostStateDefault`,`TypeGhostStatePressed`,`TypeGhostStateDisabled`,`TypeGhostStateLoading`,`Matrix`,`Contract`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    pressed: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    pressed: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    disabled: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    loading: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'ghost'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'ghost',
    pressed: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'ghost',
    disabled: true
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'ghost',
    loading: true
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <GeneratedButtonMatrix />
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    const el = await canvas.findByRole('button');
    expect(el).toHaveTextContent('Action button');
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{T as Contract,d as Default,w as Matrix,b as TypeGhostStateDefault,S as TypeGhostStateDisabled,C as TypeGhostStateLoading,x as TypeGhostStatePressed,f as TypePrimaryStateDefault,m as TypePrimaryStateDisabled,h as TypePrimaryStateLoading,p as TypePrimaryStatePressed,g as TypeSecondaryStateDefault,v as TypeSecondaryStateDisabled,y as TypeSecondaryStateLoading,_ as TypeSecondaryStatePressed,E as __namedExportsOrder,u as default};