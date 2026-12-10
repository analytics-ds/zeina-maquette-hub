(function(){
  function place(){
    document.querySelectorAll('.zh-pin-js').forEach(function(p){p.remove()});
    document.querySelectorAll('[data-zpin]').forEach(function(e){
      var r=e.getBoundingClientRect(); if(!r.width&&!r.height)return; if(e.tagName!=='SECTION'&&getComputedStyle(e).position!=='fixed'){var rg=document.createRange();rg.selectNodeContents(e);var rs=rg.getClientRects();if(rs.length)r=rs[0];}
      var p=document.createElement('span');p.className='zh-pin zh-pin-js';p.textContent=e.getAttribute('data-zpin');
      var fixed=getComputedStyle(e).position==='fixed';
      p.style.position=fixed?'fixed':'absolute';
      var x=Math.max(4,r.left+(fixed?0:scrollX)-(e.tagName==='SECTION'?-16:34)), y=r.top+(fixed?0:scrollY)+(e.tagName==='SECTION'?16:2);
      if(fixed){y=r.top-14;x=12;}
      p.style.left=x+'px';p.style.top=y+'px';document.body.appendChild(p)});
  }
  if(innerWidth>=750)document.getElementById('zh-legend').classList.add('is-open');
  window.addEventListener('load',function(){place();setTimeout(place,800);setTimeout(place,2500)});
  window.addEventListener('resize',function(){clearTimeout(window.__zp);window.__zp=setTimeout(place,200)});
})();
