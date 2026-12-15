'use strict';
chrome.action.onClicked.addListener(async tab => {
  const url = new URL(tab.url ?? 'about:blank');
  const allowed = url.protocol === 'https:' && ['instagram.com','www.instagram.com','m.instagram.com'].includes(url.hostname);
  if (!allowed || !tab.id) {
    if (tab.id) {
      await chrome.action.setBadgeText({tabId:tab.id,text:'IG'});
      await chrome.action.setTitle({tabId:tab.id,title:'Reel Tempo: open a Reel on instagram.com first'});
    }
    return;
  }
  try {
    await chrome.scripting.executeScript({target:{tabId:tab.id},files:['controls.js']});
    await chrome.action.setBadgeText({tabId:tab.id,text:''});
  } catch {
    await chrome.action.setBadgeText({tabId:tab.id,text:'!'});
    await chrome.action.setTitle({tabId:tab.id,title:'Reel Tempo: could not add controls to this tab'});
  }
});
