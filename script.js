// Decorative dot field in the hero, seeded so it is stable
(function(){
  var g=document.getElementById('d'),s=7,cols=['#4c72b0','#dd8452','#2e8b57','#9a9a2e','#8c2d5e'],h='';
  function r(){s=(s*9301+49297)%233280;return s/233280}
  for(var i=0;i<140;i++){var a=r()*6.283,d=Math.sqrt(r())*160;
    h+='<circle cx="'+(170+Math.cos(a)*d).toFixed(1)+'" cy="'+(170+Math.sin(a)*d).toFixed(1)+'" r="'+(1.5+r()*3).toFixed(1)+'" fill="'+cols[Math.floor(r()*5)]+'"/>';}
  g.innerHTML=h;
  
var P=[['Ikram'],['Tasneem'],['Murad'],['Rosa'],['Faran'],['Mubaraq'],['Asma','Founder & Director','Ethical AI Alliance'],['Dominiska'],['Islem']];
var EXTS=['jpg','jpeg','png','webp'];
var o='';
P.forEach(function(p){
  o+='<div class="person" data-name="'+p[0]+'"><div class="ph" aria-hidden="true">'+p[0][0]+'</div><b>'+p[0]+'</b>'+(p[2]?'<span>'+p[1]+'</span><span>'+p[2]+'</span>':'<span class="todo">Affiliation to be added</span>')+'</div>';
});
var team=document.getElementById('team');
team.innerHTML=o;

// Swap each avatar for fig/authors/<Name>.<ext> when a matching image exists
Array.prototype.forEach.call(team.children,function(card){
  var name=card.getAttribute('data-name'),ph=card.firstChild,urls=[];
  [name,name.toLowerCase()].filter(function(n,i,a){return a.indexOf(n)===i;}).forEach(function(n){
    EXTS.forEach(function(e){urls.push('fig/authors/'+encodeURIComponent(n)+'.'+e);});
  });
  (function next(i){
    if(i>=urls.length)return;               // no photo found: keep the avatar
    var im=new Image();
    im.className='ph';im.alt=name;
    im.onload=function(){ph.replaceWith(im);};
    im.onerror=function(){next(i+1);};
    im.src=urls[i];
  })(0);
});

try{var sv=localStorage.getItem('th');if(sv)document.documentElement.setAttribute('data-theme',sv)}catch(e){}
  document.getElementById('theme').onclick=function(){var d=document.documentElement,c=d.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),n=c==='dark'?'light':'dark';d.setAttribute('data-theme',n);try{localStorage.setItem('th',n)}catch(e){}};
})();
