(function(){
  // Home page. The collection cards and the in-season cards are plain HTML in index.html (tools/home-page);
  // this script only refreshes prices, pictures and the number of products from the live store list.
  // Products with a free version next to paid ones: lowest PAID version in cents. Same list as in shelf-live.js.
  var PAID_FROM={"2027-printable-calendar-planner":500,"2027-digital-planner-goodnotes":500,"wedding-planner-printable":500,"2027-digital-reading-journal-habit-tracker":400,"bridal-shower-games-printable":500,"open-when-letters":500,"galentines-games-printable":400,"valentine-bingo-cards":300,"resume-templates-word":600,"wedding-planner-spreadsheet":500,"weekly-meal-planner-printable":400,"debt-payoff-planner":400,"handwriting-practice-sheets":400,"printable-cash-envelopes":400,"small-business-spreadsheet":900,"reading-journal-printable":400,"gratitude-journal-printable":400,"2027-bible-reading-plan":400,"homeschool-planner-printable":500,"savings-challenge-printable":400,"2027-budget-spreadsheet":400,"winter-math-color-by-number":400,"recipe-binder-printable":500,"garden-planner-printable":500,"100th-day-of-school-activities":400,"conversation-cards-for-couples":300,"rental-property-tracker":800,"printable-bookmarks-to-color":300,"fitness-planner":400,"reward-charts-for-kids":400,"study-planner-printable":300,"2027-goal-planner":500,"adhd-cleaning-planner":400,"2027-moon-calendar":500,"job-application-tracker":400,"valentine-math-color-by-number":400,"printable-valentines-day-cards":400,"easter-math-color-by-number":400,"substitute-teacher-binder":500,"end-of-year-awards":400,"yard-sale-signs-printable":400,"printable-birthday-banner":400,"mothers-day-printables":400,"home-management-binder-printable":500,"travel-planner-printable":400,"wizard-library-escape-room":500,"easter-egg-hunt-clues":400,"baby-shower-games-printable":400,"dfneec":300,"love-coupon-book-printable":300,"date-night-jar-printable":300,"hreivn":300,"eafocs":400,"printable-wall-art-sets":400,"invoice-template":600,"pdxuam":400,"monthly-budget-spreadsheet":300,"parent-teacher-conference-forms":400,"year-3-to-6-spelling-words":400,"medication-tracker-printable":400,"net-worth-tracker-spreadsheet":300,"mandala-coloring-pages-printable":400,"kgisuz":400,"multiplication-color-by-number":400,"large-print-word-search-printable":300,"animal-math-color-by-number":400,"large-print-sudoku-printable":300,"multiplication-bingo-printable":300,"dot-to-dot-printables":400,"telling-time-worksheets":400,"counting-worksheets-1-20":300,"logic-puzzles-printable":300,"nonogram-puzzles-printable":500,"kindness-challenge-printable":300,"wedding-seating-chart-maker":900,"abc-flashcards-printable":400,"family-game-night-printable":400,"large-print-cryptograms-printable":300,"geometric-coloring-pages-printable":400,"cross-stitch-alphabet-patterns":500,"classroom-jobs-chart-printable":400,"fathers-day-printables":400,"moving-checklist-printable":500,"teacher-gradebook-spreadsheet":400,"paper-textures":500};
  function money(c){return "$"+(c%100?(c/100).toFixed(2):String(c/100));}
  function kind(p){return p.price_cents?(p.pwyw?"Pay what you want":"One-time price"):"Free version";}
  function cost(p){if(p.price_cents)return money(p.price_cents)+(p.pwyw?"+":"");return PAID_FROM[p.slug]?"paid from "+money(PAID_FROM[p.slug]):"Free";}
  function refresh(list,total,complete){
    var by={};list.forEach(function(p){if(p&&p.slug)by[p.slug]=p;});
    var n=total||list.length,hb=document.querySelector(".accent-cell b"),all=document.getElementById("see-all");
    if(hb)hb.textContent=n;
    if(all)all.textContent="See all "+n+" in the store";
    [].forEach.call(document.querySelectorAll("a.rel[data-store]"),function(a){
      var p=by[a.getAttribute("data-store")];
      if(!p){if(complete)a.style.display="none";return;} // no longer for sale
      var m=a.querySelectorAll(".rel-meta span");
      if(m.length>1){m[0].textContent=kind(p);m[1].textContent=cost(p);}
    });
    [].forEach.call(document.querySelectorAll("img[data-store]"),function(i){
      var p=by[i.getAttribute("data-store")];
      if(p&&p.thumb&&i.getAttribute("src")!==p.thumb)i.src=p.thumb;
    });
  }
  if(window.TL_ENDPOINT&&window.fetch){
    fetch(window.TL_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})
      .then(function(r){return r.json();})
      .then(function(j){var d=j&&j.Data;if(d&&d.products&&d.products.length&&d.count>=Math.min(d.total,100)*0.9)refresh(d.products,d.total,d.count>=d.total&&d.count>=150);})
      .catch(function(){});
  }

  var yr=document.getElementById("yr"); if(yr) yr.textContent=new Date().getFullYear();

  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var vids=document.querySelectorAll("video");
  if(reduce){vids.forEach(function(v){v.removeAttribute("autoplay");v.pause();});}
  else if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){var p=e.target.play();if(p&&p.catch)p.catch(function(){});}else{e.target.pause();}
    });},{threshold:.2});
    vids.forEach(function(v){io.observe(v);});
  }

  // Slowly swap the hero tiles through the pictures of the collection cards.
  if(!reduce){
    var cells=document.querySelectorAll(".mosaic .cell[data-pool] img"),k=0;
    setInterval(function(){
      var pool=[].map.call(document.querySelectorAll(".shelf-tiles img:not(.wide)"),function(i){return i.getAttribute("src");});
      if(document.hidden||!cells.length||pool.length<=cells.length)return;
      var img=cells[k%cells.length];k++;
      var used=[].map.call(cells,function(c){return c.getAttribute("src");});
      var next;do{next=pool[Math.floor(Math.random()*pool.length)];}while(used.indexOf(next)>-1);
      var pre=new Image();pre.onload=function(){img.removeAttribute("data-store");img.style.opacity=0;setTimeout(function(){img.src=next;img.style.opacity=1;},500);};pre.src=next;
    },2600);
  }
})();
