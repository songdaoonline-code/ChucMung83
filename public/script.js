
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch("/api/message?id="+id)
.then(res=>res.json())
.then(data=>{

 document.getElementById("title").innerText=data.title;
 document.getElementById("message").innerText=data.message;

 if(data.from){
 document.getElementById("from").innerText="— "+data.from;
 }

});


const canvas=document.getElementById("hearts");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let hearts=[];

function createHeart(){

hearts.push({
x:Math.random()*canvas.width,
y:canvas.height+20,
size:10+Math.random()*20,
speed:1+Math.random()*2
});

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

for(let i=0;i<hearts.length;i++){

let h=hearts[i];

ctx.fillStyle="rgba(255,64,129,0.8)";
ctx.beginPath();
ctx.arc(h.x,h.y,h.size/2,0,Math.PI*2);
ctx.fill();

h.y-=h.speed;

}

requestAnimationFrame(draw);

}

setInterval(createHeart,300);

draw();
