import { useEffect, useRef } from "react";

// Draw the landscape once per theme at a fixed pixel resolution.
function paint(canvas, light) {
  const g = canvas.getContext("2d");
  const w = 720, h = 380;
  let seed = 794;
  const rand = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const box = (x, y, a, b, color) => {
    g.fillStyle = color;
    g.fillRect(Math.floor(x), Math.floor(y), Math.ceil(a), Math.ceil(b));
  };
  const disc = (x, y, r, c) => {
    for(let i = -r; i <= r; i++) {
      const dx = Math.round(Math.sqrt(r*r-i*i));
      box(x-dx, y+i, dx*2+1, 1, c);
    }
  };
  const glow = (x,y,r,c) => {
    const gradient = g.createRadialGradient(x,y,0,x,y,r);
    gradient.addColorStop(0,c);
    gradient.addColorStop(1,c.slice(0,7)+"00");
    box(0,0,w,h,gradient);
  };
  const sky = g.createLinearGradient(0,0,0,h);
  const colors = light ? ["#b4c8fa","#bebafd","#ffddf4","#bc92ea"] : ["#090c1e","#231d55","#8e65c9","#e5a5ce"];
  [0,.37,.74,1].forEach((p,i)=>sky.addColorStop(p,colors[i]));
  box(0,0,w,h,sky);
  glow(532,202,208,light?"#ffedfea1":"#9b72ff91");
  for(let i=0;i<590;i++){
    const x=rand()*w, y=rand()*275;
    const alpha=rand();
    box(x,y,1,1,alpha>.75?"#fff9ffbb":"#dbc7ff55");
    if(alpha>.97){
      box(x-1,y,3,1,"#fff6ffa8");
      box(x,y-2,1,5,"#fff6ffa8");
      glow(x,y,7,"#cdabff61");
    }
  }
  for (const [x,y,n] of [[432,66,47],[646,113,33],[329,142,25],[580,23,21]]) {
    for(let i=0;i<n;i++){
      g.globalAlpha = (1-i/n)**2;
      box(x+i,y-i*.45,2,1,"#edeaff");
    }
    g.globalAlpha=1;
  }
  const mx=549, my=154;
  glow(mx,my,101,"#e1bcffca");
  glow(mx,my,71,"#fbeaffde");
  disc(mx,my,54,"#fff5ff");
  disc(mx,my,52,light?"#fffce7":"#f6e5ff");
  for(let i=0;i<135;i++){
    const a=rand()*Math.PI*2, dist=rand()*46;
    disc(mx+Math.cos(a)*dist,my+Math.sin(a)*dist,Math.floor(1+rand()*6),"#d39fed1a");
  }
  // Banks of backlit cloud.
  for (const [x,y,s] of [[402,184,90],[608,164,83],[466,206,90],[546,218,85],[356,117,54],[690,108,60],[636,194,99]]) {
    for(let i=0;i<48;i++){
      const t=rand()-.5;
      const top=y-(1-4*t*t)*rand()*s*.21;
      box(x+t*s,top,10+rand()*s*.5,1+rand()*3,light?"#fff3ff65":"#c79df342");
    }
    box(x-s*.6,y,1.7*s,1,"#ffeaff60");
  }
  const ridge = (base,amp,ink,offset) => {
    let drift=0;
    for(let x=0;x<w;x++){
      drift = drift*.93 + rand()*3-1.5;
      const y=base+amp*(Math.sin(x/31+offset)+.42*Math.cos(x/11+offset)+.15*Math.sin(x/4))+drift;
      box(x,y,1,h,ink);
    }
  };
  ridge(242,14,light?"#a395d8":"#69539d",1);
  const tower=(x,y,r,c)=>{
    box(x-r,y,r*2,116,c);
    box(x-r-1,y,r*2+2,3,c);
    for(let j=0;j<r;j++) box(x-j,y-4*(r-j),2*j+1,4*r,c);
    box(x,y-r*4-9,1,12,c);
    for(let j=0;j<13;j++) box(x-r+1+rand()*(2*r-2),y+3+rand()*44,1,2,rand()>.4?"#fcbad49c":"#221d5044");
  };
  const stone=light?"#786bba":"#483778";
  for (let i=0;i<14;i++) tower(363+rand()*85,222+rand()*30,3+Math.floor(rand()*4),stone);
  for (const [x,y,r] of [[388,207,5],[398,198,8],[412,177,7],[423,200,6],[434,219,4],[637,214,6],[645,194,4],[655,209,7]]) tower(x,y,r,stone);
  ridge(267,13,light?"#7263ad":"#392c67",4);
  glow(505,266,116,"#ffb8ee70");
  const pine = (x,y,size,color)=>{
    box(x,y-size,1,size,color);
    for(let j=2;j<size;j+=2){
      const a=j*.17*(rand()*.5+.65);
      box(x-a,y-size+j,2*a+1,2,color);
      box(x-a-1,y-size+j+2,2*a+3,1,color);
    }
  };
  const forest=light?"#4f4c8b":"#251e4e";
  for(let x=0;x<w;x+=3) pine(x,314+22*Math.sin(x*.04),13+rand()*48,forest);
  ridge(306,16,forest,2);
  const dark=light?"#242345":"#0b0e22";
  for (let i=0;i<22;i++) pine(624+rand()*100,290,45+rand()*93,dark);
  for(let x=493;x<w;x++){
    const y = 263 + .065*(x-541)+Math.sin(x/9)*1.6+rand()*2;
    const edge = x < 542 ? (x-493)*1.7 + 8 : 128;
    box(x,y,1,edge,dark);
    box(x,y,1,2,"#7461a0");
    if(rand()>.38) box(x,y-rand()*5,1,5,"#413765");
    if(rand()>.68) box(x,y+3,1,rand()*18,"#211d40");
  }
  for(let i=0;i<56;i++) {
    const x=493+rand()*64;
    box(x,263+rand()*4,1,rand()*23,"#151431");
  }
  for(let i=0;i<23;i++) pine(308+rand()*118,400,68+rand()*65,dark);
  // Original silver knight, facing the towers, with a long red scarf.
  g.save();
  g.translate(541,262);
  const steel="#8894bc", shine="#eee7ff", shade="#373555";
  for (const side of [-1,1]) {
    box(side*6-4,-18,8,18,dark);
    box(side*6-4,-10,5,7,shade);
    box(side*6-6,-4,10,4,dark);
    box(side*6-4,-11,2,6,steel);
  }
  for(let i=0;i<24;i++){
    const radius=7+Math.floor(i*.28);
    box(-radius,-36+i,radius*2,1,dark);
    box(-radius+1,-36+i,3,1,shade);
    box(radius-4,-36+i,2,1,shade);
  }
  box(-10,-24,20,3,"#a97966");
  box(-11,-25,4,4,"#f5bd89");
  box(-12,-35,8,10,steel);box(-12,-35,7,2,shine);box(-13,-32,2,7,shine);
  box(-13,-27,6,8,shade);box(-14,-24,4,5,steel);
  for(let i=0;i<25;i++){
    box(-14-i,-20+i*.77,3,4,steel);
    box(-14-i,-20+i*.77,2,1,shine);
  }
  for(let i=0;i<10;i++) box(-20+i,-23+i,2,2,"#ffc292");
  disc(-1,-45,11,dark);disc(-2,-46,10,steel);disc(-3,-47,9,shine);
  box(-12,-47,21,11,shade);box(-12,-46,18,4,dark);
  box(-11,-45,7,1,"#a4f7ff");box(-11,-41,9,5,steel);
  box(-12,-42,3,6,shine);box(-13,-48,18,2,shine);
  box(1,-52,6,14,steel);box(4,-51,3,12,shade);box(7,-47,3,10,dark);
  for(let i=0;i<60;i++){
    const y=-38+Math.sin(i/8)*3-i*.14;
    box(i-10,y,1,7-i*.07,"#bf254c");box(i-10,y,1,2,"#ff6563");
    if(i>15) box(i-9,y+6+Math.sin(i/6)*3,1,2,"#bc244d");
  }
  g.restore();
  for(let i=0;i<65;i++){
    const x=470+rand()*234, y=212+rand()*83;
    box(x,y,rand()*2,1,rand()>.4?"#ffbc86":"#fac5fa");
  }
}

export function StarBackground({light}) {
  const ref = useRef(null);
  useEffect(()=>{paint(ref.current,light)},[light]);
  return <div className="landscape" aria-hidden="true"><canvas ref={ref} width="720" height="380" /></div>;
}