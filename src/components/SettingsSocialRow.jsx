import React from 'react';

export function pairSettingsTiles(items) {
  return Array.from({ length:Math.ceil(items.length / 2) }, (_, index) => items.slice(index * 2, index * 2 + 2));
}

export function SettingsSplitTile({ theme, tileStyle, label, items }) {
  return (
    <div className="ios-settings-tile" role="group" aria-label={label} style={{ ...tileStyle, boxSizing:'border-box', height:'100%', flexDirection:'row', gap:0, cursor:'default' }}>
      {items.map((item, index) => {
        const style = { flex:1, minWidth:0, minHeight:74, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:6, textDecoration:'none', color:theme.text, borderInlineStart:index ? `1px solid ${theme.border}` : undefined };
        const content = <>
          <span aria-hidden="true" style={{ position:'relative', width:34, height:34, borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', border:`1px solid ${theme.border}`, background:item.iconBg, fontFamily:'sans-serif', fontWeight:900, fontSize:16 }}>
            {item.icon}
            {!!item.badge && <span style={{ position:'absolute', top:-4, insetInlineEnd:-4, minWidth:16, height:16, padding:'0 3px', borderRadius:999, display:'flex', alignItems:'center', justifyContent:'center', background:theme.dangerSolid, color:theme.onPrimary, fontSize:9, fontWeight:900, border:`1px solid ${theme.cardBg}` }}>{item.badge > 9 ? '9+' : item.badge}</span>}
          </span>
          <span style={{ minHeight:34, display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:800, lineHeight:1.4, overflowWrap:'anywhere' }}>{item.label}</span>
        </>;
        return item.href
          ? <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} style={style}>{content}</a>
          : <button key={item.label} type="button" onClick={item.action} aria-label={item.badge ? `${item.label} (${item.badge})` : item.label} style={{ background:'transparent', border:'none', padding:0, fontFamily:'inherit', cursor:'pointer', ...style }}>{content}</button>;
      })}
    </div>
  );
}

export default function SettingsSocialRow({ theme, tileStyle, isAr, linkedinUrl, youtubeUrl, isSignedIn, onSignOut }) {
  const iconStyle = {
    width:34, height:34, borderRadius:10, display:'flex', alignItems:'center',
    justifyContent:'center', border:`1px solid ${theme.border}`, fontWeight:900,
  };
  const surface = { ...tileStyle, boxSizing:'border-box', height:'100%' };
  return (
    <div data-testid="settings-social-row" style={{ display:'grid', gridTemplateColumns:isSignedIn ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)', gap:10, marginBottom:10 }}>
      <SettingsSplitTile theme={theme} tileStyle={tileStyle} label={isAr ? 'تابعنا' : 'Follow us'} items={[
        { label:'LinkedIn', href:linkedinUrl, icon:'in', iconBg:theme.infoSoft },
        { label:'YouTube', href:youtubeUrl, icon:'▶', iconBg:theme.dangerSoft },
      ]} />
      {isSignedIn && (
        <button type="button" className="ios-settings-tile" onClick={onSignOut} style={{ ...surface, fontFamily:'inherit', color:theme.text }}>
          <span aria-hidden="true" style={{ ...iconStyle, background:theme.infoSoft, fontSize:18 }}>↪</span>
          <span style={{ fontSize:14, fontWeight:900, lineHeight:1.6 }}>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
        </button>
      )}
    </div>
  );
}
