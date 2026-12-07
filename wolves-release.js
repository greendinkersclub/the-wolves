function wolvesReleaseVersion(title){return /^THE WOLVES PICKLEBALL CLUB\s*[—–-]\s*V(\d+(?:\.\d+){1,3})\b/i.exec(String(title||''))?.[1]||null;}
function wolvesReleaseCompare(a,b){const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return Math.sign(d);}return 0;}
function wolvesReleaseClient(){
 const installed=wolvesReleaseVersion(document.title);
 if(!installed)return;
 let busy=false,last=0;
 const box=document.getElementById('wolves-release-panel'),label=document.getElementById('wolves-release-status'),button=document.getElementById('wolves-release-check'),reload=document.getElementById('wolves-release-reload');
 if(!box||!label||!button||!reload)return;
 label.textContent='Đang chạy V'+installed;
 function message(s){label.textContent='Đang chạy V'+installed+' · '+s;}
 async function check(manual){
  if(busy||(!manual&&Date.now()-last<120000)||document.hidden)return;
  if(!navigator.onLine){message('Ngoại tuyến, chưa kiểm tra được bản mới.');return;}
  busy=true;last=Date.now();button.disabled=true;if(manual)message('Đang kiểm tra máy chủ...');
  try{
   const url=new URL('./index.html',location.href);url.searchParams.set('_release_check',String(Date.now()));
   const res=await fetch(url.href,{cache:'no-store',credentials:'same-origin'});
   if(!res.ok)throw Error('HTTP '+res.status);
   const html=await res.text(),match=html.match(/<title>([^<]+)<\/title>/i),latest=wolvesReleaseVersion(match?.[1]);
   if(!latest)throw Error('Không đọc được phiên bản.');
   const cmp=wolvesReleaseCompare(latest,installed);
   message(cmp>0?'Có V'+latest+' mới. Lưu công việc rồi bấm Tải lại.':cmp===0?'Máy chủ cùng phiên bản.':'Máy chủ trả về bản thấp hơn; thử kiểm tra lại.');
  }catch{message('Chưa xác minh được bản trên máy chủ.');}
  finally{busy=false;button.disabled=false;}
 }
 button.addEventListener('click',()=>void check(true));
 reload.addEventListener('click',()=>{
  if(!confirm('Tải lại THE WOLVES? Hãy lưu hồ sơ, tỷ số hoặc biểu mẫu đang nhập trước khi tiếp tục.'))return;
  const url=new URL('./index.html',location.href);url.searchParams.set('refresh',String(Date.now()));location.replace(url.href);
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)void check(false);});
 window.addEventListener('pageshow',()=>void check(false));
 window.addEventListener('focus',()=>void check(false));
 window.addEventListener('online',()=>void check(false));
 void check(false);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",wolvesReleaseClient,{once:true});else wolvesReleaseClient();
