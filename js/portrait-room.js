"use strict";
// В комнате один набор действующих предметов. При повороте меняются их опоры и перспектива.
window.makePortraitRoom = function ({room, el, defs, groups, parts}) {
  const W = 935, H = 1683;
  const plate = el("image", {id:"portrait-interior", href:"assets/layers/interior-portrait.webp", width:W, height:H}, defs);
  const scene = el("g", {"data-layer":"portrait", display:"none"});
  const ground = el("g", {}, scene);
  const painted = el("use", {href:"#portrait-interior"}, ground);
  const wide = el("image",{href:"assets/layers/interior-wide.webp",x:-346,y:-3,width:1733,height:1733},ground);
  const holders = new Map(), targets = new Map();
  let active = false, home = null;

  // Дальние края фона продолжаются за пределами основной иллюстрации на высоких телефонах.
  function extend(box) {
    const panel = el("svg", {viewBox:box, preserveAspectRatio:"none", overflow:"hidden"}, ground);
    el("use", {href:"#portrait-interior"}, panel);
    return panel;
  }
  const top = extend("0 0 935 22"), bottom = extend("0 1657 935 26");
  const shade = el("linearGradient", {id:"evening-edge", x2:"0", y2:"1"}, defs);
  for(const [offset,opacity] of [[0,.6],[.16,0],[.82,0],[1,.56]])
    el("stop",{offset,"stop-color":"#140e0a","stop-opacity":opacity},shade);
  const vignette = el("rect",{fill:"url(#evening-edge)",width:W},ground);

  // Масштаб и смещение одни и те же для видимой детали и зоны касания.
  const plan = {
    house: [838,20,467.5,411,1.135],
    cat: [262,786,217,1513,1.19],
    record: [365,512,203,474,.98],
    candle: [398,134,251,77,1.04],
    steam: [187,491,50,455,1],
    books: [193,308.5,86,235,1.21],
    branch: [452.5,318,303,246,1.1],
    drawer: [404.5,586,132,571,1.18],
    presents: [1165,492,506,1286,1.2],
    chest: [1157,652,426,1493,1.01],
    signs: [1470,851,780,1654,1.5]
  };
  const move = ([cx,cy,x,y,k]) => 'translate('+x+' '+y+') scale('+k+') translate('+(-cx)+' '+(-cy)+')';
  const hit = (key,id) => targets.set(key,plan[id]);
  function mapBox(key,box) {
    const transform = /^(door|gift)-/.test(key) ? plan.house : targets.get(key);
    if (!transform) throw Error("Нет опоры в комнате: "+key);
    const [cx,cy,x,y,k] = transform;
    return [x+(box[0]-cx)*k,y+(box[1]-cy)*k,box[2]*k,box[3]*k];
  }
  hit("cat","cat");hit("record","record");hit("chest","chest");
  hit("settings","signs");hit("book","signs");
  ["books","branch","drawer","presents","presents"].forEach((id,i)=>hit("clue-"+ChestReviewData.clues[i].id,id));

  // Только стекло, без рамы и ветвей, получает частицы исходного снега.
  const clip = el("clipPath", {id:"portrait-panes"}, defs);
  for (const [x,y,w,h] of [[590,107,125,120],[730,107,121,120],[590,242,125,141],[590,395,125,118]])
    el("rect", {x,y,width:w,height:h},clip);
  el("path",{d:"M730 242H850L832 275 797 326 771 380H730ZM730 395H774L761 460 742 512H730Z"},clip);
  const windowSnow = el("g",{"clip-path":"url(#portrait-panes)"},scene);
  const particles=el("g",{transform:"translate(586 104) scale(1.03 1.16) translate(-1170 -127)"},windowSnow);
  const glow = el("radialGradient",{id:"portrait-lights"},defs);
  for (const [offset,a] of [[0,.99],[.14,.78],[.5,.24],[1,0]])
    el("stop",{offset,"stop-color":"#ffcd6a","stop-opacity":a},glow);
  for (let i=0;i<3;i++) {
    const bulbs=el("g",{"data-string":i+1},scene);
    [[886,282],[844,380],[929,410],[827,469],[871,547],[770,583],[904,615],[766,644],[820,746],[912,747],[895,843],[868,905]].forEach(([cx,cy],n)=>{
      if(n%3===i)el("circle",{cx,cy,r:31,fill:"url(#portrait-lights)"},bulbs);
    });
  }
  // Тени остаются на полу при открытии шкатулки и при движении кота.
  const blur=el("filter",{id:"on-floor",x:"-40%",y:"-250%",width:"180%",height:"600%"},defs);
  el("feGaussianBlur",{stdDeviation:12},blur);
  for(const [cx,cy,rx,ry] of [[468,1335,380,24],[219,1510,157,20],[695,1511,194,24],[531,1642,108,12],[783,1640,133,8]])
    el("ellipse",{cx,cy,rx,ry,fill:"#210e08",opacity:.64,filter:"url(#on-floor)"},scene);
  for(const id of ["candle","steam","record","books","branch","drawer","house","presents","cat","chest","signs"])
    holders.set(id,el("g",{transform:move(plan[id]),"data-anchor":id},scene));
  const strings = [...scene.querySelectorAll("[data-string]")];
  function compose(next) {
    if (active===next) return;
    active=next;
    if (!home) home=[...room.children].filter(n=>n!==defs && n!==scene);
    const tags=groups.get("tags");
    if (next) {
      for(const n of home) n.style.display="none";
      particles.append(groups.get("snow").firstElementChild);
      for(const [id,layers] of Object.entries({
        house:["house","niches","gifts","doors"],cat:["cat-shadow","cat"],
        record:["record","tonearm","notes"],candle:["glow","flame"],
        presents:["giftboxes"],chest:["chest"],signs:["stand","buttons"],steam:["steam"]
      })) {
        for(const label of layers){
          const n=groups.get(label)||home.find(n=>n.dataset.layer===label);
          holders.get(id).append(n);n.style.display="";
        }
      }
      ["books","branch","drawer","presents","presents"].forEach((anchor,i)=>{
        holders.get(anchor).append(parts.get("tag-"+ChestReviewData.clues[i].symbol));
      });
      particles.firstElementChild.removeAttribute("clip-path");
      scene.removeAttribute("display");
    } else {
      const mask=particles.firstElementChild;
      mask.setAttribute("clip-path","url(#panes)");groups.get("snow").append(mask);
      for (const clue of ChestReviewData.clues) tags.append(parts.get("tag-"+clue.symbol));
      for (const n of home){room.append(n); n.style.display="";}
      scene.setAttribute("display","none");
      room.setAttribute("viewBox","0 0 1672 941");
    }
    room.classList.toggle("single-room",active);
    document.getElementById("extension").hidden=active;
  }
  function fit(viewport){
    const {width,height}=viewport;
    const scale=Math.min(width/W,height/H), y=Math.max(0,(height-scale*H)/2);
    const isWide=width>scale*W+.01;
    const x=Math.min((width-scale*W)/2,344*scale);
    wide.style.display=isWide?"":"none";
    for(const n of [top,bottom,painted,vignette]) n.style.display=isWide?"none":"";
    plan.house[2]=467.5+((width/2-x)/scale-467.5);
    holders.get("house").setAttribute("transform",move(plan.house));
    const extra=y/scale;
    function place(n,start,size){
      n.setAttribute("width",W);n.setAttribute("height",Math.max(0,size));n.setAttribute("y",start);
    }
    place(top,-extra-1,extra+23);place(bottom,H-26,extra+27);place(vignette,-extra,H+2*extra);
    room.setAttribute("viewBox","0 0 "+W+" "+H);
    Object.assign(room.style,{width:W*scale+"px",height:H*scale+"px",left:x+"px",top:y+"px"});
    return {scale,x,y,viewport,mapBox};
  }
  return {compose,fit,strings,get active(){return active;}};
};

