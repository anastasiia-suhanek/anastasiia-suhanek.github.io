import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{S as n,x as r}from"./iframe-noEzFXAa.js";function i(e){return(0,o.jsx)(n,{title:`Header`,subheading:`Subheading`,lead:`flag`,value:`Text M`,valueSubheading:`Subheading`,follower:!0,density:`normal`,alignment:`center`,...e})}function a(){return(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(14rem, 1fr))`,gap:24},children:[(0,o.jsx)(n,{title:`Header`,subheading:`Subheading`,lead:`flag`,value:`Text M`,valueSubheading:`Subheading`,follower:!0,density:`normal`,alignment:`center`}),(0,o.jsx)(n,{title:`Header`,subheading:`Subheading`,lead:`flag`,value:`Text M`,valueSubheading:`Subheading`,follower:!0,density:`tight`,alignment:`center`}),(0,o.jsx)(n,{title:`Header`,subheading:`Subheading`,lead:`flag`,value:`Text M`,valueSubheading:`Subheading`,follower:!0,density:`normal`,alignment:`top`}),(0,o.jsx)(n,{title:`Header`,subheading:`Subheading`,lead:`flag`,value:`Text M`,valueSubheading:`Subheading`,follower:!0,density:`tight`,alignment:`top`})]})}var o;function s(){return(s=e((()=>{r(),o=t(),i.__docgenInfo={description:``,methods:[],displayName:`GeneratedListItem`},a.__docgenInfo={description:``,methods:[],displayName:`GeneratedListItemMatrix`}})))()}var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{s(),c=t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`Frame/List item`,component:i,tags:[`autodocs`],args:{title:`Header`,subheading:`Subheading`,value:`Text M`,valueSubheading:`Subheading`,lead:`flag`,follower:!0,density:`normal`,alignment:`center`},decorators:[e=>(0,c.jsx)(`div`,{style:{width:360},children:(0,c.jsx)(e,{})})]},d={},f={},p={args:{density:`tight`}},m={args:{alignment:`top`}},h={args:{density:`tight`,alignment:`top`}},g={render:()=>(0,c.jsx)(a,{})},_={play:async({canvas:e})=>{let t=await e.findByRole(`button`);l(t).toHaveTextContent(`Header`)}},v=[`Default`,`DensityNormalAlignmentCenter`,`DensityTightAlignmentCenter`,`DensityNormalAlignmentTop`,`DensityTightAlignmentTop`,`Matrix`,`Contract`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    density: 'tight'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    alignment: 'top'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    density: 'tight',
    alignment: 'top'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <GeneratedListItemMatrix />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    const el = await canvas.findByRole('button');
    expect(el).toHaveTextContent('Header');
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Contract,d as Default,f as DensityNormalAlignmentCenter,m as DensityNormalAlignmentTop,p as DensityTightAlignmentCenter,h as DensityTightAlignmentTop,g as Matrix,v as __namedExportsOrder,u as default};