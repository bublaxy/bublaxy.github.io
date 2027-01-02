(function(){
  'use strict';
  var records = Object.create(null), queues=Object.create(null), failedReads=Object.create(null), api=null, ready=false;
  var keys=['squishy.bowl.v1','squishy.room.v1','squishy.recipes.v1','squishy.store.v1','squishy.shelf.v1','squishy.paint.draft.v1','squishy.clay.v1','squishyCoins','silent'];
  function hint(message){
    var el=document.getElementById('saveNotice'); el.textContent=message; el.hidden=false; var studio=document.getElementById('studio'); if(el.parentElement!==studio)studio.insertBefore(el,studio.querySelector('nav'));
  }
  function timeout(p,ms){return Promise.race([Promise.resolve(p),new Promise(function(_,reject){setTimeout(function(){reject(new Error('timeout'));},ms);})]);}
  async function load(){
    api=window.xhs && window.xhs.miniTool;
    try {
      if(!api){
        keys.forEach(function(k){var v=localStorage.getItem(k);if(v!==null) records[k]=v;});
        return;
      }
      if(!api || typeof api.getLaunchOptions!=='function') throw Error('SDK unavailable');
      var info=await timeout(api.getLaunchOptions(),1500);
      var build=Number(info && info.miniToolEnv && info.miniToolEnv.buildVersion);
      if(!Number.isFinite(build)||Math.floor(build/1000)<9460||typeof api.getStorage!=='function'||typeof api.setStorage!=='function'||typeof api.removeStorage!=='function') throw Error('Storage unavailable');
      ready=true;
      await Promise.all(keys.map(async function(key){
        try{
          var r=await timeout(api.getStorage({key:key}),1600);
          if(!r || r.errMsg!=='getStorage:ok') throw Error('read');
          if(r.data!==null && r.data!==''){
            var parsed=JSON.parse(r.data);
            if(typeof parsed!=='string')throw Error('unexpected storage type');
            records[key]=parsed;
          }
        }catch(e){failedReads[key]=true;hint('部分存档读取失败；当前进度仅保留在本次体验中。');}
      }));
    }catch(e){ready=false;hint('当前环境未确认可用存档，本次体验仍可正常玩。');}
  }
  function queue(key,value,remove){
    if(!api){try{if(remove)localStorage.removeItem(key);else localStorage.setItem(key,value);return;}catch(e){hint('浏览器存储不可用，进度仅在本次体验保留。');return;}}
    if(!ready||failedReads[key]){hint('本次进度仅在当前体验中保留，未确认保存到设备。');return;}
    queues[key]=Promise.resolve(queues[key]).catch(function(){}).then(async function(){
      try{
        var result=await timeout(remove?api.removeStorage({key:key}):api.setStorage({key:key,data:JSON.stringify(value)}),2500);
        if(!result || result.errMsg!==(remove?'removeStorage:ok':'setStorage:ok'))throw Error('write');
      }catch(e){hint('存档未确认保存；当前游戏进度仍保留，请勿退出后依赖该记录。');}
    });
  }
  var cache={
    getItem:function(key){return Object.prototype.hasOwnProperty.call(records,key)?records[key]:null;},
    setItem:function(key,value){value=String(value);records[key]=value;queue(key,value,false);},
    removeItem:function(key){delete records[key];queue(key,null,true);}
  };
  ['silent','squishyCoins'].forEach(function(key){Object.defineProperty(cache,key,{get:function(){return cache.getItem(key)||undefined;},set:function(v){cache.setItem(key,v);}});});
  window.nativeCache=cache;window.loadNativeCache=load;
  // Local compatibility implementations; no network or browser storage.
  if(!window.structuredClone)window.structuredClone=function(v){return v==null?v:JSON.parse(JSON.stringify(v));};
  if(!Array.prototype.at)Object.defineProperty(Array.prototype,'at',{value:function(i){i=Math.trunc(i);return this[i<0?this.length+i:i];},configurable:true,writable:true});
  if(!Array.prototype.flat)Object.defineProperty(Array.prototype,'flat',{value:function(){return Array.prototype.concat.apply([],this);},configurable:true,writable:true});
  if(!String.prototype.replaceAll)Object.defineProperty(String.prototype,'replaceAll',{value:function(a,b){return this.split(a).join(b);},configurable:true,writable:true});
  if(!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(){while(this.firstChild)this.removeChild(this.firstChild);for(var i=0;i<arguments.length;i++)this.append(arguments[i]);};
})();
