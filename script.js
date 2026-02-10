const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

let particles = [];
let petals = [];
let mouse = { x: innerWidth/2, y: innerHeight/2 };

// 🌸 Hoa mai / đào bay theo chiều sâu
for(let i=0;i<120;i++){
  petals.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    z: Math.random(),
    r: Math.random()*3+2,
    vy: Math.random()*0.5+0.2
  });
}

canvas.onmousemove = e=>{
  mouse.x = e.clientX;
  mouse.y = e.clientY;
};

function firework(x,y){
  for(let i=0;i<120;i++){
    const a = Math.random()*Math.PI*2;
    const s = Math.random()*6+2;
    particles.push({
      x,y,
      vx: Math.cos(a)*s,
      vy: Math.sin(a)*s,
      life: 120,
      trail: [],
      color: `hsl(${Math.random()*40+20},100%,60%)`
    });
  }
}

function drawPetals(){
  petals.forEach(p=>{
    p.y += p.vy * (1+p.z*2);
    if(p.y>canvas.height) p.y = -10;

    ctx.fillStyle = `rgba(255,200,100,${0.3+p.z})`;
    ctx.beginPath();
    ctx.ellipse(p.x,p.y,p.r,p.r*1.5,0,0,Math.PI*2);
    ctx.fill();
  });
}

function animate(){
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  drawPetals();

  particles.forEach((p,i)=>{
    p.trail.push({x:p.x,y:p.y});
    if(p.trail.length>8) p.trail.shift();

    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04;
    p.life--;

    ctx.strokeStyle = p.color;
    ctx.beginPath();
    p.trail.forEach((t,j)=>{
      j?ctx.lineTo(t.x,t.y):ctx.moveTo(t.x,t.y);
    });
    ctx.stroke();

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x,p.y,2.2,0,Math.PI*2);
    ctx.fill();

    if(p.life<=0) particles.splice(i,1);
  });

  // Ánh sáng theo chuột
  const g = ctx.createRadialGradient(
    mouse.x, mouse.y, 0,
    mouse.x, mouse.y, 200
  );
  g.addColorStop(0,"rgba(255,215,0,0.15)");
  g.addColorStop(1,"transparent");
  ctx.fillStyle = g;
  ctx.fillRect(0,0,canvas.width,canvas.height);

  requestAnimationFrame(animate);
}
animate();

document.getElementById("boom").onclick = ()=>{
  firework(
    Math.random()*canvas.width,
    Math.random()*canvas.height*0.5
  );
};

// Auto cinematic
setInterval(()=>{
  firework(
    Math.random()*canvas.width,
    Math.random()*canvas.height*0.5
  );
},1500);
