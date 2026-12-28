(()=>{"use strict";
  const approved=Object.freeze({"MCHEUBCfU08":"The Rookminster Files latest official YouTube Short","-e58uFZdM3c":"Sunward Nine official YouTube Short","NdyZrfrTqgk":"Scrap Crown official YouTube Short","3CE0kP4_5xM":"SmashTally official YouTube Short","Wkpv-mc9Mww":"Heronwood Mahjong latest official YouTube Short","QoFpUnyKAdw":"Heronwood Mahjong official extended gameplay video","pMuS98pXcbg":"Namnamtide official YouTube Short","Zry_NiwwLL8":"Relic Rill official YouTube Short","Blewr3nRPoU":"Relic Rill official extended gameplay video","9CEU6-IlsF0":"Prismtug official extended gameplay video","-9QszboePz8":"Namnamtide official extended gameplay video","enQff6GPqus":"Gleamwharf official extended gameplay video","2wRgkqOtvyo":"Vialmirth official YouTube Short","eW91YNrYX6g":"Vialmirth official extended gameplay video","rWzJFYPhcik":"Mosswrench official YouTube Short","VGOgtjU4yIA":"Mosswrench official extended gameplay video","IKMRNapYB54":"Beaconlash official YouTube Short","h9afSBubfYI":"Beaconlash official extended gameplay video","KkX_f2QO864":"Tallowtrail official YouTube Short","VZa4p1kn7H4":"Tallowtrail official extended gameplay video"});
  for(const panel of document.querySelectorAll("[data-youtube-preview]")){
    const id=panel.dataset.videoId;
    if(!Object.prototype.hasOwnProperty.call(approved,id))continue;
    const load=panel.querySelector("[data-youtube-load]"),close=panel.querySelector("[data-youtube-close]"),target=panel.querySelector("[data-youtube-target]"),local=panel.querySelector("[data-youtube-local]"),link=panel.querySelector("[data-youtube-link]"),status=panel.querySelector("[data-youtube-status]");
    if(!load||!close||!target||!local||!link||!status)continue;
    let frame=null;
    const closePlayer=(focus=false)=>{
      if(!frame)return;
      frame.remove();frame=null;target.hidden=true;local.hidden=false;close.hidden=true;load.hidden=false;
      status.textContent="YouTube player closed. Local preview is available.";
      if(focus)load.focus();
    };
    if(navigator.globalPrivacyControl===true){status.textContent="Your browser privacy signal is enabled. The local preview is available; opening YouTube directly is your choice.";continue;}
    load.hidden=false;
    load.addEventListener("click",()=>{
      if(frame)return;
      if(navigator.globalPrivacyControl===true){load.hidden=true;status.textContent="Your browser privacy signal is enabled. The local preview remains available.";return;}
      for(const video of local.querySelectorAll("video"))video.pause();
      local.hidden=true;load.hidden=true;close.hidden=false;target.hidden=false;
      frame=document.createElement("iframe");
      frame.title=approved[id];frame.referrerPolicy="strict-origin-when-cross-origin";
      frame.setAttribute("allow","encrypted-media; picture-in-picture; fullscreen");
      frame.setAttribute("allowfullscreen","");
      frame.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=0&playsinline=1&controls=1";
      target.append(frame);
      status.textContent="YouTube player loaded. Press its Play button to watch, or close it to use the local preview.";
      close.focus();
    });
    close.addEventListener("click",()=>closePlayer(true));
    link.addEventListener("click",()=>closePlayer(false));
  }
})();
