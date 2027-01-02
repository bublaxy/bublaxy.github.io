(function(){
  'use strict';
  var started=false;
  function supports3d(){
    try {
      if(!window.PointerEvent || !window.ResizeObserver || !window.HTMLDialogElement || !CSS.supports('container-type','size') || !CSS.supports('height','100dvh'))return false;
      // Probe separately, then free that GPU context.
      var probe=document.createElement('canvas'),gl=probe.getContext('webgl2');
      if(!gl)return false;
      var lose=gl.getExtension('WEBGL_lose_context');if(lose)lose.loseContext();
      return true;
    }catch(e){return false;}
  }
  function fallback(){
    if(window.__squishyFallbackActive)return;
    window.__squishyFallbackActive=true;
    document.getElementById('studio').hidden=true;
    document.getElementById('loading').hidden=true;
    var box=document.createElement('div');
    box.id='lite';
    box.innerHTML='<header><div><small>BUBLAXY · SWEET SQUISHY</small><h1>Sweet Squishy Studio</h1></div></header><div class="lite-tag">Lite mode · Berry Paw</div><div class="lite-board" aria-label="Press or swipe the paw"><img alt="Berry Paw" src="./paw-preview.webp"><canvas aria-hidden="true"></canvas></div><article><div class="lite-meter"><span></span></div><p id="liteProgress">Shell left 100%</p><p>Hold and slide to crack the shell</p><footer><button id="liteReset">Again</button></footer></article>';
    document.body.appendChild(box);
    var board=box.querySelector('.lite-board'),img=board.querySelector('img'),cv=board.querySelector('canvas'),ctx=cv.getContext('2d'),meter=box.querySelector('.lite-meter span'),progress=box.querySelector('#liteProgress'),marks=[],down=false,prev=null,last=0,acc=0;
    function resize(){cv.width=board.clientWidth;cv.height=board.clientHeight;draw();}
    function draw(){ctx.clearRect(0,0,cv.width,cv.height);ctx.lineWidth=2;ctx.strokeStyle='#b45d52';ctx.lineJoin='round';
      marks.forEach(function(m){var x=m.x*cv.width,y=m.y*cv.height;ctx.beginPath();ctx.moveTo(x-12,y-8);ctx.lineTo(x-5,y-2);ctx.lineTo(x+5,y-6);ctx.lineTo(x+9,y+4);ctx.lineTo(x+2,y+13);ctx.stroke();ctx.fillStyle='#ffe1b4';ctx.beginPath();ctx.arc(x+8,y+10,3,0,Math.PI*2);ctx.fill();});
      meter.style.width=(Math.max(0,100-marks.length*5))+'%';progress.textContent=marks.length>=20?'Shell shattered!':'Shell left '+Math.max(0,100-marks.length*5)+'%';
    }
    function interact(x,y){var r=board.getBoundingClientRect(),nx=(x-r.left)/r.width,ny=(y-r.top)/r.height;if(Math.pow((nx-.5)/.43,2)+Math.pow((ny-.5)/.44,2)>1||marks.length>=20)return;
      if(!prev||Math.hypot(nx-prev.x,ny-prev.y)>.045||Date.now()-last>230){marks.push({x:nx,y:ny});prev={x:nx,y:ny};last=Date.now();img.style.transform='scale(.92,1.04)';draw();}}
    function end(){down=false;prev=null;img.style.transform='';}
    if(window.PointerEvent){board.addEventListener('pointerdown',function(e){down=true;board.setPointerCapture(e.pointerId);interact(e.clientX,e.clientY);});board.addEventListener('pointermove',function(e){if(down)interact(e.clientX,e.clientY);});board.addEventListener('pointerup',end);board.addEventListener('pointercancel',end);}
    else {board.addEventListener('touchstart',function(e){e.preventDefault();down=true;interact(e.touches[0].clientX,e.touches[0].clientY);},{passive:false});board.addEventListener('touchmove',function(e){e.preventDefault();if(down)interact(e.touches[0].clientX,e.touches[0].clientY);},{passive:false});board.addEventListener('touchend',end);board.addEventListener('touchcancel',end);board.addEventListener('mousedown',function(e){down=true;interact(e.clientX,e.clientY);});board.addEventListener('mousemove',function(e){if(down)interact(e.clientX,e.clientY);});window.addEventListener('mouseup',end);}
    box.querySelector('#liteReset').addEventListener('click',function(){marks=[];end();draw();});window.addEventListener('resize',resize);resize();
  }
  async function boot(){
    if(started)return;started=true;
    if(!supports3d()){fallback();return;}
    await window.loadNativeCache();
    try{
      document.querySelector('#studio canvas').addEventListener('webglcontextlost',function(e){e.preventDefault();fallback();},{once:true});
      if(window.bublaxyRedirecting)return;
      window.startSquishy();
      if(window.firstRoomFrame){
        let timeout;
        const ready=await Promise.race([window.firstRoomFrame,new Promise(resolve=>{
          timeout=setTimeout(()=>resolve(false),15000);
        })]);
        clearTimeout(timeout);
        if(!ready){fallback();return;}
        await new Promise(requestAnimationFrame);
      }
      document.getElementById('loading').hidden=true;
    }catch(e){console.warn('3D unavailable; switching to light mode',e);fallback();}
  }
  requestAnimationFrame(function(){setTimeout(boot,0);});
})();
