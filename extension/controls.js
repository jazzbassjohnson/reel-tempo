(() => {
  'use strict';
  const finish = (text) => { if (typeof completion === 'function') completion(text); };
  if (location.protocol !== 'https:' || !['instagram.com', 'www.instagram.com', 'm.instagram.com'].includes(location.hostname)) {
    finish('Open a playable Reel on instagram.com in Safari, then run Reel Tempo.');
    return;
  }
  const id = 'reel-tempo-controls-v1';
  if (document.getElementById(id)?.dataset.reelTempo === '1') {
    finish('Reel Tempo is already on this page.');
    return;
  }
  const rates = [0.25, 0.5, 0.75, 1];
  const originals = new Map();
  const host = document.createElement('div');
  host.id = id;
  host.dataset.reelTempo = '1';
  // Inline fallback keeps the panel out of Instagram's layout on strict pages.
  const frameStyle = {position:'fixed',zIndex:'2147483647',width:'min(306px, calc(100vw - 24px))',right:'12px',bottom:'max(72px, env(safe-area-inset-bottom))'};
  Object.assign(host.style, frameStyle);
  const root = host.attachShadow({ mode: 'open' });
  const node = (tag, content) => {
    const element = document.createElement(tag);
    if (content !== undefined) element.textContent = content;
    return element;
  };
  const set = (el, style) => { Object.assign(el.style, style); return el; };
  const panel = set(node('section'), {background:'#19241f',color:'#f0fcf3',border:'1px solid #6a8c79',borderRadius:'16px',padding:'12px',boxShadow:'0 10px 32px #0008',font:'14px/1.4 system-ui,sans-serif',boxSizing:'border-box'});
  panel.setAttribute('aria-label', 'Reel Tempo playback speed');
  const head = set(node('div'), {display:'flex',alignItems:'center',justifyContent:'space-between'});
  const label = set(node('strong', 'Reel Tempo'), {fontSize:'16px',fontWeight:'700'});
  const baseButton = {minHeight:'44px',font:'600 14px system-ui,sans-serif',color:'#f0fcf3',background:'#2b3b32',border:'1px solid #718a7b',borderRadius:'8px',cursor:'pointer',padding:'0 4px'};
  const close = set(node('button', '×'), {...baseButton,minWidth:'44px',background:'transparent',fontSize:'22px'});
  close.type = 'button';
  close.setAttribute('aria-label','Close Reel Tempo and restore playback');
  head.append(label, close);
  const status = set(node('p', 'Choose a speed for the Reel in view.'), {margin:'7px 0 10px',color:'#d8e7da',minHeight:'20px'});
  status.setAttribute('role', 'status');
  const buttons = set(node('div'), {display:'grid',gridTemplateColumns:'repeat(4,minmax(0,1fr))',gap:'6px'});
  const controls = new Map();
  function currentVideo() {
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    const candidates = [...document.querySelectorAll('video')].flatMap(video => {
      if (video.readyState < 1 || video.error) return [];
      const rect = video.getBoundingClientRect();
      const style = getComputedStyle(video);
      if (style.visibility !== 'visible' || style.display === 'none' || Number(style.opacity) === 0) return [];
      const area = Math.max(0, Math.min(width, rect.right) - Math.max(0, rect.left)) * Math.max(0, Math.min(height, rect.bottom) - Math.max(0, rect.top));
      if (area < 1200) return [];
      const distance = Math.abs(Math.max(0,rect.top) + Math.min(height,rect.bottom) - height);
      return [{video, score: area / (width * height || 1) * 4 - distance / (height || 1) + (!video.paused && !video.ended ? 0.5 : 0)}];
    });
    return candidates.sort((a,b) => b.score - a.score)[0]?.video;
  }
  function mark(rate) {
    for (const [value, button] of controls) {
      const chosen = value === rate;
      button.setAttribute('aria-pressed', String(chosen));
      button.style.background = chosen ? '#b4f2c6' : '#2b3b32';
      button.style.color = chosen ? '#15241b' : '#f0fcf3';
    }
  }
  function apply(rate) {
    if ([...document.querySelectorAll('[role=dialog], dialog[open]')].some(dialog => {
      const box = dialog.getBoundingClientRect();
      const style = getComputedStyle(dialog);
      return box.width > 0 && box.height > 0 && style.visibility === 'visible' && style.display !== 'none';
    })) {
      mark(); status.textContent = 'Close the Instagram dialog and return to the Reel first.'; return;
    }
    const video = currentVideo();
    if (!video) { mark(); status.textContent = 'Start the Reel in this tab, then try again.'; return; }
    try {
      if (video.playbackRate !== rate) {
        const before = video.playbackRate;
        video.playbackRate = rate;
        if (video.playbackRate !== rate) throw new Error('Rate not applied');
        if (rate === 1) originals.delete(video);
        else originals.set(video, {before: originals.get(video)?.before ?? before, applied: rate});
      }
      mark(rate);
      status.textContent = rate === 1 ? 'Normal speed.' : `${rate}× playback.`;
    } catch {
      mark(); status.textContent = 'This browser or player did not accept that speed.';
    }
  }
  for (const rate of rates) {
    const button = set(node('button', `${rate}×`), baseButton);
    button.type = 'button';
    button.setAttribute('aria-label',rate === 1 ? 'Normal speed, 1×' : `Play at ${rate}×`);
    button.setAttribute('aria-pressed','false');
    button.addEventListener('click', () => apply(rate));
    buttons.append(button);
    controls.set(rate, button);
  }
  function dismiss() {
    for (const [video, state] of originals) {
      try { if (video.playbackRate === state.applied) video.playbackRate = state.before; } catch { /* Player no longer accepts changes. */ }
    }
    originals.clear();
    host.remove();
  }
  close.addEventListener('click', dismiss);
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); dismiss(); } });
  panel.append(head, status, buttons);
  root.append(panel);
  document.documentElement.append(host);
  finish('Reel Tempo controls added. Return to the Reel and tap a speed.');
})();
