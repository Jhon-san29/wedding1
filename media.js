/* =====================================================================
   GUIDE: MEDIA LOADER (shared by all 7 designs - normally you never edit this file)
   Nothing to run, nothing to list. Just put pictures in the folders with these FIXED NAMES:
   PHOTOS     photos/1.jpg  photos/2.jpg  photos/3.jpg ...  (numbers in order, no gaps; .jpg .jpeg .png .webp; 01.jpg style also works)
   WALLPAPER  background.png (or .jpg .jpeg .webp) in the photos folder or next to the HTML   (design 07)
   KPAY QR    QR/qr.png (or .jpg .jpeg .webp; the name kpay.png also works)                    (design 07)
   Photos are found one by one: 1, 2, 3 ... until a number is missing, so do not skip numbers.
   To allow more than 60 photos change MAXP below.
   ===================================================================== */
const MEDIA=(()=>{
 const MAXP=60,EXT=["jpg","jpeg","png","webp"];
 const M={photos:[],qr:"",bg:"",ready:null};
 const probe=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(s);i.onerror=()=>r("");i.src=s});
 const first=async list=>(await Promise.all(list.map(probe))).find(Boolean)||"";
 const num=(i,style)=>style?String(i).padStart(2,"0"):String(i);
 M.ready=(async()=>{
  const [bg,qr]=await Promise.all([
   first(["photos/","",].flatMap(d=>EXT.map(e=>d+"background."+e))),
   first(["QR/","qr/"].flatMap(d=>["qr","kpay"].flatMap(n=>EXT.map(e=>d+n+"."+e))))]);
  M.bg=bg;M.qr=qr;
  let style=0,list=[];
  for(let i=1;i<=MAXP;i++){
   let hit=await first(EXT.map(e=>"photos/"+num(i,style)+"."+e));
   if(!hit&&i==1&&!style){style=1;hit=await first(EXT.map(e=>"photos/"+num(i,style)+"."+e))}
   if(!hit)break;list.push(hit)}
  M.photos=list;
 })();
 return M})();
