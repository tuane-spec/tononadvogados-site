(function(){
 var WA="5511973937162";
 var b=document.querySelector('.burger'),n=document.querySelector('nav.main');
 if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open')})}
 document.querySelectorAll('form.lead-form').forEach(function(f){
  f.addEventListener('submit',function(e){
   e.preventDefault();
   var d=new FormData(f),err=f.querySelector('.err');
   var nome=(d.get('nome')||'').trim(),tel=(d.get('tel')||'').trim();
   if(!nome||!tel||!f.querySelector('[name=ok]').checked){err.style.display='block';return}
   err.style.display='none';
   var m='Olá! Meu nome é '+nome+'. Meu telefone: '+tel+'.';
   if(d.get('assunto'))m+='\nAssunto: '+d.get('assunto')+'.';
   if((d.get('msg')||'').trim())m+='\n'+d.get('msg').trim();
   track('formulario');window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener');
  });
 });
 var T=window.TPF||{};
 function track(k){try{if(typeof gtag!=='function')return;gtag('event',k==='formulario'?'generate_lead':k+'_click');
  if(T.ads&&T.labels&&T.labels[k])gtag('event','conversion',{send_to:T.ads+'/'+T.labels[k]})}catch(e){}}
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href')||'';if(h.indexOf('wa.me')>-1)track('whatsapp');else if(h.indexOf('tel:')===0)track('telefone')});
 function consent(v){try{if(typeof gtag==='function'){var s=v?'granted':'denied';gtag('consent','update',{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s})}}catch(e){}}
 var c=document.querySelector('.cookie');
 try{ if(c&&!localStorage.getItem('tpf_cookie')){c.style.display='flex'} }catch(e){ if(c)c.style.display='flex' }
 if(c){c.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var ok=b.getAttribute('data-c')==='1';c.style.display='none';try{localStorage.setItem('tpf_cookie',ok?'1':'0')}catch(e){}consent(ok)})})}
})();
