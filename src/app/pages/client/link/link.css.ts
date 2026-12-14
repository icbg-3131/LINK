// LINK 1.0 • SPDX-License-Identifier: AGPL-3.0-only
import { globalStyle, style } from '@vanilla-extract/css';
import { color, toRem } from 'folds';

const narrow = 'screen and (max-width: 600px)';

export const Header = style({
  display: 'flex', alignItems:'center', flexShrink: 0, gap: toRem(22),
  padding: '10px clamp(16px, 3vw, 40px)', minHeight: toRem(72),
  background: color.Surface.Container, color:color.Surface.OnContainer,
  borderBottom: `1px solid ${color.Surface.ContainerLine}`,
  '@media': { [narrow]: { padding: '8px 10px', gap: 10, minHeight: 62 } }
});
export const Brand = style({
  display:'flex', alignItems:'center', gap:12, fontWeight:850, fontSize:toRem(23),
  letterSpacing:'0.12em', flexShrink:0,
  '@media':{[narrow]:{fontSize:toRem(20)}}
});
globalStyle(`${Brand  }[data-chat] span`, {
  '@media':{[narrow]:{display:'none'}}
});
export const GroupTitle = style({
  textAlign:'left', cursor:'pointer', minWidth:0, borderLeft:`1px solid ${color.SurfaceVariant.ContainerLine}`, paddingLeft:toRem(22),
  '@media':{[narrow]:{border:0, paddingLeft:0}}
});
export const Security = style({
  display:'flex', alignItems:'center', gap:6, fontSize:toRem(13), marginTop:2,
  color:color.Surface.OnContainer,
  '@media':{[narrow]: {fontSize:toRem(11), gap:3}}
});
globalStyle(`${Security} span`,{opacity:0.72});
globalStyle(`${Security} svg`,{color:color.Primary.Main,flexShrink:0});
export const Members = style({
  display:'flex', alignItems:'center', justifyContent:'center', gap:6, minHeight:42, minWidth:42,
  padding:'0 8px', cursor:'pointer', borderRadius:10, fontWeight:550,
  ':hover':{background:color.Surface.ContainerHover},
  '@media':{[narrow]:{padding:'0 4px',gap:4,fontSize:toRem(14)}}
});
export const Account = style({
  display:'flex',padding:4, marginLeft:6, borderRadius:'50%',
  '@media':{[narrow]:{marginLeft:0}}
});
export const Setup = style({
  width:'100%',maxWidth:toRem(464),margin:'auto',padding:'48px 24px',
  display:'flex',flexDirection:'column',gap:24,overflowWrap:'anywhere',
});
globalStyle(`${Setup} h1`,{fontSize:toRem(28),letterSpacing:'-0.035em',lineHeight:1.2,margin:0});
globalStyle(`${Setup} p`,{margin:0,lineHeight:1.55});
export const Choice = style({
  padding:'14px 16px', borderRadius:12, textAlign:'left',
  background:color.SurfaceVariant.Container, color:color.SurfaceVariant.OnContainer,
});
export const Timeline = style({
  margin:'0 auto', width:'100%', maxWidth:toRem(970),
});
export const Composer = style({
  margin:'0 auto', width:'100%', maxWidth:toRem(1050), padding:'0 20px',
  '@media':{[narrow]:{padding:'0 8px'}}
});
export const Bottom = style({paddingBottom:'env(safe-area-inset-bottom)' });
