(function(){
  var STORE = "https://tesseraloft.gumroad.com";
  var T = "/static/tiles/";

  var SHELVES = [
    {name:"Video overlays & loops", count:"49 packs", tiles:["video-aurora-loops","video-lens-flares","video-confetti-overlays"],
     text:"4K light leaks, film textures, weather, confetti, transitions, lower thirds and seamless background loops."},
    {name:"Kids & classroom", count:"40+ packs", tiles:["kids-easter-maths-colour-by-number","kids-abc-flashcards","kids-shapes-worksheets"],
     text:"Colour-by-number maths, phonics and sight words, handwriting, reward charts. A4 and US Letter."},
    {name:"Planners & printables", count:"35+ packs", tiles:["planners-digital-planner","planners-calendar-2027","planners-planner-stickers"],
     text:"Hyperlinked digital planners, 2027 calendars, meal, travel, fitness and home planners, stickers."},
    {name:"Puzzle & colouring books", count:"21 books", tiles:["puzzles-picture-nonograms","puzzles-maze-book","puzzles-skyscrapers"],
     text:"Large-print sudoku, word search, nonograms, mazes, cryptograms and mandalas, with solutions."},
    {name:"Tools & offline apps", count:"18 apps", tiles:["tools-dof-calculator","tools-timecode-calculator","tools-seating"],
     text:"Small apps that run in your browser with no account: timecode, depth of field, seating charts, subtitles."},
    {name:"Party & events", count:"15 packs", tiles:["party-birthday-party","party-board-games","party-baby-shower"],
     text:"Printable party games, birthday and shower kits, wedding signs, Christmas and New Year activities."},
    {name:"Design assets & fonts", count:"25 packs", tiles:["design-pattern-pack","design-paper-textures","design-halftone-pack"],
     text:"Seamless patterns, digital paper, textures, wall art, pixel fonts, icons and laser-cut craft files."},
    {name:"Spreadsheets", count:"13 sheets", tiles:["sheets-budget-planner","sheets-shop-tracker","sheets-net-worth-tracker"],
     text:"Budget, debt payoff, net worth, small shop and content planners for Excel and Google Sheets."},
    {name:"Audio & music", count:"9 packs", tiles:["audio-singing-bowls","audio-ui-sounds-124","audio-drum-kit"],
     text:"UI and game sounds, transition effects, ambience loops, singing bowls, wavetables and MIDI."}
  ];

  function el(tag, attrs, html){var e=document.createElement(tag);for(var k in attrs){e.setAttribute(k,attrs[k]);}if(html!=null)e.innerHTML=html;return e;}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});}

  var shelves=document.getElementById("shelves");
  if(shelves){
    SHELVES.forEach(function(s){
      var a=el("a",{class:"shelf",href:STORE,rel:"noopener"});
      var t=el("div",{class:"shelf-tiles"});
      s.tiles.forEach(function(n){t.appendChild(el("img",{src:T+n+".webp",alt:"Preview: "+n.replace(/^[a-z]+-/,"").replace(/-/g," "),loading:"lazy",width:"480",height:"480"}));});
      a.appendChild(t);
      a.appendChild(el("div",{class:"shelf-body"},
        '<div class="shelf-top"><h3>'+esc(s.name)+'</h3><span class="count">'+esc(s.count)+'</span></div><p>'+esc(s.text)+'</p>'));
      shelves.appendChild(a);
    });
  }

  // Products for sale: live list from the store via the EZsite edge function,
  // with the bundled snapshot in products.js as a fallback.
  var SHOW=12;
  var RULES=[
    [0,/overlay|loops?\b|fireworks|light leak|transition/i],
    [7,/spreadsheet|excel|google sheets/i],
    [1,/kids|colou?r by number|maths|worksheet|flashcard|phonics|handwriting|classroom/i],
    [3,/sudoku|word search|nonogram|maze|puzzle|cryptogram|colou?ring book/i],
    [4,/\bapp\b|calculator|offline tool/i],
    [8,/sound|audio|music|midi|wavetable|ambience/i],
    [6,/pattern|digital paper|ornament|svg|laser|font|texture|wall art|icon/i],
    [5,/party|games|secret santa|advent|letter to santa|gift box|gift tags|wedding|shower|birthday/i],
    [2,/planner|calendar|workbook|printable|tracker|journal/i]
  ];
  function shelfOf(name){for(var i=0;i<RULES.length;i++){if(RULES[i][1].test(name))return RULES[i][0];}return 2;}
  function money(c){return "$"+(c%100?(c/100).toFixed(2):String(c/100));}

  // Products with a free version next to paid ones: lowest PAID version in cents. Same list as in shelf-live.js.
  var PAID_FROM={"2027-printable-calendar-planner":500,"2027-digital-planner-goodnotes":500,"wedding-planner-printable":500,"2027-digital-reading-journal-habit-tracker":400,"bridal-shower-games-printable":500,"open-when-letters":500,"galentines-games-printable":400,"valentine-bingo-cards":300,"resume-templates-word":600,"wedding-planner-spreadsheet":500,"weekly-meal-planner-printable":400,"debt-payoff-planner":400,"handwriting-practice-sheets":400,"printable-cash-envelopes":400,"small-business-spreadsheet":900,"reading-journal-printable":400,"gratitude-journal-printable":400,"2027-bible-reading-plan":400,"homeschool-planner-printable":500,"savings-challenge-printable":400,"2027-budget-spreadsheet":400,"winter-math-color-by-number":400,"recipe-binder-printable":500,"garden-planner-printable":500,"100th-day-of-school-activities":400,"conversation-cards-for-couples":300,"rental-property-tracker":800,"printable-bookmarks-to-color":300,"fitness-planner":400,"reward-charts-for-kids":400,"study-planner-printable":300,"2027-goal-planner":500,"adhd-cleaning-planner":400,"2027-moon-calendar":500,"job-application-tracker":400,"valentine-math-color-by-number":400,"printable-valentines-day-cards":400,"easter-math-color-by-number":400,"substitute-teacher-binder":500,"end-of-year-awards":400,"yard-sale-signs-printable":400,"printable-birthday-banner":400,"mothers-day-printables":400,"home-management-binder-printable":500,"travel-planner-printable":400,"wizard-library-escape-room":500,"easter-egg-hunt-clues":400,"baby-shower-games-printable":400,"dfneec":300,"love-coupon-book-printable":300,"date-night-jar-printable":300,"hreivn":300,"eafocs":400,"printable-wall-art-sets":400,"invoice-template":600,"pdxuam":400,"monthly-budget-spreadsheet":300,"parent-teacher-conference-forms":400,"year-3-to-6-spelling-words":400,"medication-tracker-printable":400,"net-worth-tracker-spreadsheet":300,"mandala-coloring-pages-printable":400,"kgisuz":400,"multiplication-color-by-number":400,"large-print-word-search-printable":300,"animal-math-color-by-number":400,"large-print-sudoku-printable":300,"multiplication-bingo-printable":300,"dot-to-dot-printables":400,"telling-time-worksheets":400,"counting-worksheets-1-20":300,"logic-puzzles-printable":300,"nonogram-puzzles-printable":500,"kindness-challenge-printable":300,"wedding-seating-chart-maker":900,"abc-flashcards-printable":400,"family-game-night-printable":400,"large-print-cryptograms-printable":300,"geometric-coloring-pages-printable":400,"cross-stitch-alphabet-patterns":500,"classroom-jobs-chart-printable":400,"fathers-day-printables":400,"moving-checklist-printable":500,"teacher-gradebook-spreadsheet":400,"paper-textures":500};
  function kind(p){return p.price_cents?(p.pwyw?"Pay what you want":"One-time price"):"Free version";}
  function cost(p){if(p.price_cents)return money(p.price_cents)+(p.pwyw?"+":"");return PAID_FROM[p.slug]?"paid from "+money(PAID_FROM[p.slug]):"Free";}
  function render(list,total,skipShelves){
    list=(list||[]).filter(function(p){return p&&p.slug&&p.name;});var FEAT=["ovxytc","rcsvdo","lairfr","yituww","xzlmiy","miwjnw","xibgwn","gjfaw","nbtht","vpvvgj","2027-digital-planner-goodnotes","yqpvi"];var rank=function(p){var i=FEAT.indexOf(p.slug);return i<0?999:i;};list=list.map(function(p,i){return {p:p,i:i};}).sort(function(a,b){return rank(a.p)-rank(b.p)||a.i-b.i;}).map(function(x){return x.p;});
    var n=total||list.length;
    // Hero tile and section heading.
    var hb=document.querySelector(".accent-cell b"), hs=document.querySelector(".accent-cell span");
    if(hb&&n){hb.textContent=n;hs.textContent=(n===1?"pack":"packs")+" in the store";}
    var title=document.getElementById("rel-title"), note=document.getElementById("rel-note");
    if(title)title.textContent=n?"Featured packs":"Packs in the store";
    if(note)note.textContent=n?(n+" products for sale now. Editor favourites first, then the newest. Instant download."):"";
    // Shelf counts: how many of each kind are actually for sale.
    var counts=SHELVES.map(function(){return 0;});
    list.forEach(function(p){counts[shelfOf(p.name)]++;});
    [].forEach.call(skipShelves?[]:document.querySelectorAll("#shelves .shelf .count"),function(c,i){
      c.textContent=counts[i]?counts[i]+" in the store":"Coming soon";
      c.classList.toggle("soon",!counts[i]);var sh=c.closest(".shelf");if(sh)sh.style.display=counts[i]?"":"none";
    });
    // Product cards.
    if(!box)return;
    box.innerHTML="";
    list.slice(0,SHOW).forEach(function(p){
      var card=el("a",{class:"rel",href:STORE+"/l/"+encodeURIComponent(p.slug),rel:"noopener"});
      var img=p.thumb?'<img src="'+esc(p.thumb)+'" alt="'+esc(p.name)+'" loading="lazy" width="600" height="600">':'<div class="rel-ph">'+esc(p.name)+'</div>';
      card.innerHTML='<div class="rel-img">'+img+'</div><div class="rel-body"><div class="rel-name">'+esc(p.name)+'</div>'+
        '<div class="rel-meta"><span>'+esc(kind(p))+'</span><span>'+esc(cost(p))+'</span></div></div>';
      box.appendChild(card);
    });
    var more=document.getElementById("rel-all");
    if(more){more.hidden=n<=SHOW;more.textContent="See all "+n+" in the store";}
  }

  var box=document.getElementById("releases");
  if(box&&!document.getElementById("rel-all")){
    var all=el("a",{id:"rel-all",class:"btn rel-all",href:STORE,rel:"noopener",hidden:""});
    box.parentNode.insertBefore(all,box.nextSibling);
  }
  var F=window.TL_FALLBACK;
  render(F&&F.products,null,true);
  if(window.TL_ENDPOINT&&window.fetch){
    fetch(window.TL_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})
      .then(function(r){return r.json();})
      .then(function(j){var d=j&&j.Data; if(d&&d.products&&d.products.length&&d.count>=Math.min(d.total,100)*0.9)render(d.products,d.total,true);})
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

  // Slowly swap hero tiles through the collections.
  if(!reduce){
    var pool=[]; SHELVES.forEach(function(s){s.tiles.forEach(function(n){pool.push(n);});});
    var cells=document.querySelectorAll(".mosaic .cell[data-pool] img");
    var k=0;
    setInterval(function(){
      if(document.hidden||!cells.length)return;
      var img=cells[k%cells.length]; k++;
      var used=[].map.call(cells,function(c){return c.getAttribute("src");});
      var next; do{next=T+pool[Math.floor(Math.random()*pool.length)]+".webp";}while(used.indexOf(next)>-1);
      var pre=new Image(); pre.onload=function(){img.style.opacity=0;setTimeout(function(){img.src=next;img.style.opacity=1;},500);}; pre.src=next;
    },2600);
  }
})();
