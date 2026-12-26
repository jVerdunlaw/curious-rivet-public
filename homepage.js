(()=>{"use strict";
 const bar=document.querySelector(".catalog-toolbar"),cards=[...document.querySelectorAll(".catalog-card")];
 if(!bar||!cards.length)return;
 const input=bar.querySelector("#game-search"),clear=bar.querySelector("#clear-search"),buttons=[...bar.querySelectorAll("button[data-filter]")],count=bar.querySelector("#filter-count"),empty=document.querySelector("#filter-empty");
 let current="all";
 function render(){
  const q=input.value.trim().toLocaleLowerCase();let n=0;
  for(const card of cards){
   const filter=current==="all"||(current==="open-beta"?card.dataset.ios==="open":current==="review-pending"?card.dataset.ios==="pending":current==="android-approved"?card.dataset.android==="approved":card.dataset.genre===current);
   const query=!q||card.dataset.search.toLocaleLowerCase().includes(q);
   card.hidden=!(filter&&query);if(!card.hidden)n++;
  }
  for(const b of buttons)b.setAttribute("aria-pressed",String(b.dataset.filter===current));
  count.textContent=n+" "+(n===1?"game":"games");
  empty.hidden=n!==0;clear.hidden=!input.value;
 }
 for(const b of buttons)b.addEventListener("click",()=>{current=b.dataset.filter;render()});
 input.addEventListener("input",render);clear.addEventListener("click",()=>{input.value="";render();input.focus()});
 bar.hidden=false;render();
})();
