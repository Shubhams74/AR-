
const video=document.getElementById('video');
const canvas=document.getElementById('canvas');
const ctx=canvas.getContext('2d');
const styleSelect=document.getElementById('styleSelect');

function resize(){canvas.width=innerWidth;canvas.height=innerHeight;}
resize(); addEventListener('resize',resize);

function drawAura(x,y){
 let color='#00aaff';
 if(styleSelect.value==='thunder') color='#ffd000';
 if(styleSelect.value==='flame') color='#ff5500';
 for(let i=0;i<40;i++){
   ctx.beginPath();
   ctx.arc(x+(Math.random()-0.5)*80,y+(Math.random()-0.5)*80,Math.random()*8,0,Math.PI*2);
   ctx.fillStyle=color;
   ctx.fill();
 }
}

const hands=new Hands({
 locateFile:(file)=>`https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
 maxNumHands:1,
 modelComplexity:1,
 minDetectionConfidence:0.7,
 minTrackingConfidence:0.7
});

hands.onResults((results)=>{
 ctx.clearRect(0,0,canvas.width,canvas.height);
 if(results.multiHandLandmarks?.length){
   const p=results.multiHandLandmarks[0][8];
   drawAura((1-p.x)*canvas.width,p.y*canvas.height);
 }
});

document.getElementById('startBtn').onclick=async()=>{
 const stream=await navigator.mediaDevices.getUserMedia({video:true});
 video.srcObject=stream;
 const camera=new Camera(video,{
   onFrame:async()=>{await hands.send({image:video});},
   width:1280,height:720
 });
 camera.start();
};
