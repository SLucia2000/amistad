const text = "Este es un recordatorio de..... QUE TE LAVES EL SIQUII XD GAAAAAAA... LA CARE CODO ... Atte: Tu mejora de toda la vida ♥ que te extraña mucho.... Atte2: Quien de tus kches te haria un detalle asi..obvio nadie mas que tu mejora gaaaaaaaaaaa........POBRE DE TI QUE OTRA VEZ ME ELIMINES POR UN CULO TUYO -.-  !!TE AMOOO♥!)";
let index = 0;

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function startMagic(){
  document.body.classList.add("dark");

  document.querySelector(".tulip-flower").classList.remove("pulse");
  document.getElementById("tulip").classList.add("open");
  document.getElementById("light").classList.add("active");

  playMusic();

  setTimeout(()=>{
    typeWriter();
    startFireworks();
  },2200);
}

/* Texto escribiéndose */

function typeWriter(){
  if(index < text.length){
    document.getElementById("text").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeWriter,70);
  }
}

/* Música */

function playMusic(){
  const music = document.getElementById("music");
  music.volume = 0.6;
  music.play();
}

/* Fuegos artificiales */

let particles = [];

function startFireworks(){
  setInterval(()=>{
    createFirework();
  },1000);
}

function createFirework(){
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height / 2;

  for(let i=0;i<80;i++){
    particles.push({
      x,
      y,
      dx:(Math.random()-0.5)*7,
      dy:(Math.random()-0.5)*7,
      life:120,
      color:`hsl(${Math.random()*360},100%,60%)`
    });
  }
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  particles.forEach((p,i)=>{
    p.x += p.dx;
    p.y += p.dy;
    p.life--;

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x,p.y,2.3,0,Math.PI*2);
    ctx.fill();

    if(p.life <= 0){
      particles.splice(i,1);
    }
  });

  requestAnimationFrame(animate);
}

animate();
