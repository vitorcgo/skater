// The screen before the ride: the coast at golden hour, and a rider who comes down the hill as far as the loading has come.
// It reads the words that say() in main.js writes into #msg, draws nothing with WebGPU and needs no other file, so it stands from the first moment. An error text in #msg takes its place.
(()=>{
  const $=id=>document.getElementById(id),msg=$('msg'),box=$('load'),svg=$('l_hill'),rider=$('l_rider'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // what comes after the download has no percentage of its own: each step gets its share of the last stretch
  const DOWN=.88,AFTER={'Setting the road':.91,'Preparing the picture':.95,'Warming up':.99};
  let W,H,D,line,len=1,goal=0,at=0,last=0;
  // the hill: how high it stands at x. on a narrow screen it falls less, so that it never gets too steep to ride
  const hill=x=>{const u=x/W;return H*.86-D*(1-Math.pow(Math.max(0,u),.86))+D*.035*Math.sin(u*9+.6)};
  const dice=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};
  const draw=()=>{W=innerWidth;H=innerHeight;D=Math.min(H*.40,W*.46);
    let d='';for(let i=-2;i<=62;i++){const x=W*i/60;d+=(d?'L':'M')+x.toFixed(1)+' '+hill(x).toFixed(1)}
    let posts='',grass='';const gap=Math.max(34,W/26);for(let x=gap*.4;x<W+gap;x+=gap)posts+=`M${x.toFixed(1)} ${(hill(x)+1).toFixed(1)}v-17`;
    for(let i=0;i<W/7;i++){const x=dice(i)*W,y=hill(x)+15+dice(i+500)**2*H*.10,h=5+dice(i+900)*11,l=(dice(i+300)-.3)*9;grass+=`M${x.toFixed(1)} ${y.toFixed(1)}q${(l*.2).toFixed(1)} ${(-h*.6).toFixed(1)} ${l.toFixed(1)} ${(-h).toFixed(1)}`}
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    $('l_land').setAttribute('d',d+`L${W*1.1} ${H*1.1}L${-W*.1} ${H*1.1}Z`);$('l_posts').setAttribute('d',posts);$('l_grass').setAttribute('d',grass);
    for(const id of['l_road','l_mid','l_done'])$(id).setAttribute('d',d);
    line=$('l_done');len=line.getTotalLength();line.style.strokeDasharray=len+' '+len;put()};
  const put=()=>{
    // he starts a little inside the picture and ends just short of its edge
    const k=Math.max(1,Math.min(1.75,H/560,W/420)),pad=Math.max(W*.07,44*k),x=pad+(W-2*pad)*at,e=2,a=Math.atan2(hill(x+e)-hill(x-e),2*e);
    let lo=0,hi=len;for(let i=0;i<18;i++){const m=(lo+hi)/2;if(line.getPointAtLength(m).x<x)lo=m;else hi=m}
    line.style.strokeDashoffset=len-lo;rider.setAttribute('transform',`translate(${x.toFixed(2)} ${(hill(x)-4).toFixed(2)}) rotate(${(a*57.2958).toFixed(2)}) scale(${k.toFixed(3)})`);
    $('l_n').textContent=Math.round(at*100)};
  const read=()=>{const t=msg.textContent,bad=msg.classList.contains('bad');box.hidden=msg.hidden||bad;if(box.hidden)return;
    const m=t.match(/^(.*?), (\d+)%$/),name=m?m[1]:t;$('l_what').textContent=name;goal=Math.max(goal,m?m[2]/100*DOWN:AFTER[name]||0)};
  const roll=now=>{if(box.hidden){removeEventListener('resize',draw);watch.disconnect();return}const dt=Math.min(.05,(now-last)/1000);last=now;
    if(goal-at>.0004){at=still?goal:at+(goal-at)*(1-Math.exp(-dt*3.2));put()}requestAnimationFrame(roll)};
  const watch=new MutationObserver(read);watch.observe(msg,{childList:true,characterData:true,subtree:true,attributes:true});
  addEventListener('resize',draw);read();draw();requestAnimationFrame(roll);
})();
