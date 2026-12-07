(function wolvesPwaClient(){
 let promptEvent=null;
 const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;});
 window.addEventListener('appinstalled',()=>{promptEvent=null;update();});
 function update(){const tool=document.getElementById('wolves-pwa-tools'),status=document.getElementById('wolves-net-status');if(tool)tool.hidden=standalone();if(status)status.hidden=navigator.onLine!==false;}
 function start(){
  const button=document.getElementById('wolves-install-button'),help=document.getElementById('wolves-install-help');
  function showHelp(){if(typeof help.showModal==='function'){if(!help.open)help.showModal();}else alert('Android: mở Chrome, menu ⋮ > Cài đặt ứng dụng / Thêm vào màn hình chính. iPhone: Safari > Chia sẻ > Thêm vào MH chính.');}
  if(button&&help)button.addEventListener('click',async()=>{if(standalone())return;if(promptEvent){const p=promptEvent;promptEvent=null;try{await p.prompt();await p.userChoice;}catch{showHelp();}return;}showHelp();});
  document.getElementById('wolves-help-close')?.addEventListener('click',()=>help.close());
  window.addEventListener('online',update);window.addEventListener('offline',update);window.matchMedia('(display-mode: standalone)').addEventListener?.('change',update);update();
  if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./wolves-sw.js',{scope:'./',updateViaCache:'none'}).catch(e=>console.warn('Wolves PWA worker:',e.message));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
