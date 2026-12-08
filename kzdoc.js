/* Shared PDF builder for Knowza documents (quotation style) */
(function(){
const clean=s=>String(s==null?'':s).replace(/\u20b9\s?/g,'Rs. ').replace(/[\u2013\u2014]/g,'-').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/\u00a0/g,' ');
const esc=s=>clean(s).replace(/[^\x20-\x7E\xA0-\xFF]/g,'?').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
const cw=c=>/[0-9]/.test(c)?556:' ,.:/-'.includes(c)?278:c=='R'?722:/[A-Z]/.test(c)?667:/[a-z]/.test(c)?500:556,tw=(s,z,b)=>[...clean(s)].reduce((a,c)=>a+cw(c),0)*z/1000*(b?1.08:1);
const wrap=(s,z,max,b)=>{const o=[];for(const p of clean(s).split('\n')){let l='';for(const w of p.split(' ')){const t=l?l+' '+w:w;if(tw(t,z,b)>max&&l){o.push(l);l=w}else l=t}o.push(l)}return o};
const fmt=n=>Number(n).toLocaleString('en-IN',{minimumFractionDigits:Number.isInteger(+n)?0:2,maximumFractionDigits:2}),rs=n=>'Rs. '+fmt(n);
const O=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'],TN=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
const two=n=>n<20?O[n]:TN[Math.floor(n/10)]+(n%10?' '+O[n%10]:''),three=n=>(n>99?O[Math.floor(n/100)]+' Hundred'+(n%100?' ':''):'')+(n%100?two(n%100):'');
function words(n){n=Math.round(n*100)/100;let r=Math.floor(n),p=Math.round((n-r)*100),o=[];const cr=Math.floor(r/1e7);r%=1e7;const lk=Math.floor(r/1e5);r%=1e5;const th=Math.floor(r/1e3);r%=1e3;if(cr)o.push(three(cr)+' Crore');if(lk)o.push(two(lk)+' Lakh');if(th)o.push(two(th)+' Thousand');if(r)o.push(three(r));return 'Rupees '+(o.join(' ')||'Zero')+(p?' and '+two(p)+' Paise':'')+' Only'}
const pad=(n,l)=>String(n).padStart(l,'0');
const cnt=k=>{try{return +localStorage.getItem(k)||0}catch(e){return 0}},next=(k,pre)=>pre+'-'+new Date().getFullYear()+'-'+pad(cnt(k)+1,4),bump=(k)=>{try{localStorage.setItem(k,cnt(k)+1)}catch(e){}};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1,2)+'-'+pad(d.getDate(),2)},long=s=>(s?new Date(s+'T00:00:00'):new Date()).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
let SIG=null;
async function unlock(pass){try{const t=await(await fetch('sign.enc',{cache:'no-store'})).text(),raw=Uint8Array.from(atob(t.trim()),c=>c.charCodeAt(0)),km=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']),key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:raw.slice(0,16),iterations:150000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']),png=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(16,28)},key,raw.slice(28));
 const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(new Blob([png],{type:'image/png'}))});const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0);SIG={bin:atob(c.toDataURL('image/jpeg',.95).split(',')[1]),w:c.width,h:c.height};return true}catch(e){return false}}
async function ensureSig(inputPass){if(SIG)return true;let p=inputPass||'';if(!p){try{p=localStorage.getItem('kzsp')||''}catch(e){}}if(!p)return false;const ok=await unlock(p);if(ok){try{localStorage.setItem('kzsp',p)}catch(e){}}else{try{localStorage.removeItem('kzsp')}catch(e){}}return ok}
async function header(o){const W=1190,H=250,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 try{await Promise.all([document.fonts.load('600 54px Cinzel'),document.fonts.load('italic 500 30px "Cormorant Garamond"')])}catch(e){}
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#050912');g.addColorStop(1,'#10294d');x.fillStyle=g;x.fillRect(0,0,W,H);
 const r=x.createRadialGradient(W*.8,0,10,W*.8,0,420);r.addColorStop(0,'rgba(59,120,189,.35)');r.addColorStop(1,'rgba(59,120,189,0)');x.fillStyle=r;x.fillRect(0,0,W,H);
 const im=await new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src='logo.png'});let lx=46;
 if(im){const h=90,w=h*im.width/im.height;x.drawImage(im,46,44,w,h);lx=46+w+22}
 const sp=(t,px,py,gap)=>{for(const ch of t){x.fillText(ch,px,py);px+=x.measureText(ch).width+gap}};
 x.fillStyle='#ffffff';x.font='600 45px Cinzel, Cardo, Georgia, serif';sp('KNOWZA',lx,92,10);
 x.fillStyle='#9db8d8';x.font='italic 500 26px "Cormorant Garamond", Georgia, serif';sp('and Company',lx+3,130,6);
 x.fillStyle='#cfe4f6';x.font='italic 25px Georgia, serif';x.fillText('Taxes sorted. Business growing.',46,206);
 x.textAlign='right';x.fillStyle='#dbe6f2';x.font='23px Arial, Helvetica, sans-serif';const ls=['65A, Lane no. 7, Pratap Nagar,','Mayur Vihar, Phase-1, Delhi - 110091','+91 92208 48705 (WhatsApp)','contactadvocateimran@gmail.com'];if(!(o&&o.short))ls.push('Serving clients across India');ls.forEach((t,i)=>x.fillText(t,W-48,(o&&o.short?76:56)+i*34));
 return{bin:atob(c.toDataURL('image/jpeg',.93).split(',')[1]),w:W,h:H}}
async function build(sp){const W=595,H=842,M=44,pages=[],hd=sp.brand?await header({short:sp.short}):null,sg=sp.signed?SIG:null,hh=hd?W*hd.h/hd.w:0;let cur,y;
 const col=c=>c.join(' '),T=(x,yy,s,z,b,c)=>cur.push('BT /F'+(b?2:1)+' '+z+' Tf '+col(c||[.1,.15,.25])+' rg '+x.toFixed(1)+' '+yy.toFixed(1)+' Td ('+esc(s)+') Tj ET'),R=(x,yy,w,h,c)=>cur.push(col(c)+' rg '+x+' '+yy+' '+w+' '+h+' re f'),L=(a,b,c,e,k)=>cur.push(col(k)+' RG 0.6 w '+a+' '+b+' m '+c+' '+e+' l S'),TR=(xr,yy,s,z,b,c)=>T(xr-tw(s,z,b),yy,s,z,b,c);
 const np=first=>{cur=[];pages.push(cur);if(first){if(hd){cur.push('q '+W+' 0 0 '+hh.toFixed(1)+' 0 '+(H-hh).toFixed(1)+' cm /Im1 Do Q');y=H-hh-34}else{R(0,H-80,W,80,[.04,.08,.15]);T(M,H-42,sp.seller||'',19,1,[1,1,1]);T(M,H-62,sp.sellerSub||'',9,0,[.7,.8,.92]);y=H-80-34}}else{T(M,H-40,sp.title+' '+(sp.no||'')+' (continued)',9,0,[.4,.45,.55]);L(M,H-48,W-M,H-48,[.85,.88,.93]);y=H-74}};
 const need=h=>{if(y-h<80)np(false)};
 np(true);T(M,y,sp.title,22,1,[.04,.08,.15]);const mt=sp.meta||[];mt.forEach((m,i)=>TR(W-M,y+8-i*13,m[0]+': '+m[1],10,0,[.3,.36,.46]));y-=Math.max(18,mt.length*13-6);L(M,y,W-M,y,[.23,.47,.74]);y-=22;
 const bl=sp.blocks||[],cwid=(W-2*M-20)/Math.max(1,bl.length),ys=[];
 bl.forEach((b,i)=>{let yy=y;const x=M+i*(cwid+20);T(x,yy,b.h.toUpperCase(),8,1,[.45,.52,.62]);yy-=15;b.lines.filter(Boolean).forEach((ln,k)=>wrap(ln,k?9.5:12,cwid,k==0).forEach(s=>{T(x,yy,s,k?9.5:12,k==0,k?[.3,.36,.46]:[.04,.08,.15]);yy-=k?13:16}));ys.push(yy)});if(bl.length)y=Math.min(...ys)-10;
 const t=sp.table;if(t){const xs=[];let x=M+6;t.cols.forEach(c=>{xs.push(x);x+=c.w});
  const head=()=>{R(M,y-8,W-2*M,24,[.93,.96,.99]);t.cols.forEach((c,i)=>{c.a=='r'?TR(xs[i]+c.w-8,y,c.h,9,1,[.2,.28,.4]):T(xs[i],y,c.h,9,1,[.2,.28,.4])});y-=26};head();
  t.rows.forEach(r=>{const cells=t.cols.map((c,i)=>wrap(r[i]==null?'':r[i],10,c.w-12));const n=Math.max(...cells.map(c=>c.length));if(y-(n*13+14)<80){np(false);head()}
   cells.forEach((ls,i)=>ls.forEach((s,k)=>{t.cols[i].a=='r'?TR(xs[i]+t.cols[i].w-8,y-k*13,s,10,0,[.1,.15,.25]):T(xs[i],y-k*13,s,10,0,[.1,.15,.25])}));y-=n*13+3;L(M,y,W-M,y,[.9,.92,.95]);y-=13})}
 const mid=W-M-230,tot=a=>(a||[]).forEach(r=>{need(22);T(mid,y,r[0],10.5,!!r[2],[.3,.36,.46]);TR(W-M-10,y,r[1],10.5,!!r[2]);y-=18});need(110);y-=4;tot(sp.totals);
 if(sp.band){need(54);y-=12;R(mid-10,y-9,W-M-mid+10,28,[.04,.08,.15]);T(mid,y,sp.band[0],11,1,[1,1,1]);TR(W-M-10,y,sp.band[1],12.5,1,[1,1,1]);y-=36}tot(sp.totals2);
 if(sp.words){y-=4;wrap('Amount in words: '+sp.words,9.5,W-2*M).forEach(s=>{need(14);T(M,y,s,9.5,0,[.3,.36,.46]);y-=13});y-=8}
 (sp.sections||[]).forEach(s=>{if(!s.t||!s.t.trim())return;need(44);T(M,y,s.h.toUpperCase(),8,1,[.45,.52,.62]);y-=15;wrap(s.t,9.5,W-2*M).forEach(l=>{need(14);T(M,y,l,9.5,0,[.3,.36,.46]);y-=13});y-=8});
 if(sp.sign){const cx=W-M-85;need(sg?130:100);y-=14;if(sp.thanks)T(M,y,sp.thanks,10,0,[.3,.36,.46]);y-=44;if(sg){let w=132,h=w*sg.h/sg.w;if(h>40){h=40;w=h*sg.w/sg.h}cur.push('q '+w.toFixed(1)+' 0 0 '+h.toFixed(1)+' '+(cx-w/2).toFixed(1)+' '+(y+3).toFixed(1)+' cm /Im2 Do Q')}L(cx-85,y,cx+85,y,[.5,.55,.65]);y-=14;T(cx-tw(sp.sign[0],9.5,1)/2,y,sp.sign[0],9.5,1);y-=13;T(cx-tw(sp.sign[1]||'',9.5)/2,y,sp.sign[1]||'',9.5,0,[.3,.36,.46])}
 pages.forEach((p,i)=>{cur=p;L(M,52,W-M,52,[.8,.84,.9]);(sp.footer||[]).forEach((f,k)=>T(M,40-k*10,f,7,0,[.4,.45,.55]));TR(W-M,30,'Page '+(i+1)+' of '+pages.length,7,0,[.4,.45,.55])});
 const ob=[],add=s=>ob.push(s);add('<</Type/Catalog/Pages 2 0 R>>');add('');add('<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>');add('<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>');
 const xo=[];const img=(d,n)=>{add('<</Type/XObject/Subtype/Image/Width '+d.w+'/Height '+d.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+d.bin.length+'>>\nstream\n'+d.bin+'\nendstream');xo.push('/'+n+' '+ob.length+' 0 R')};if(hd)img(hd,'Im1');if(sg)img(sg,'Im2');const kids=[];
 pages.forEach(p=>{const s=p.join('\n');add('<</Length '+s.length+'>>\nstream\n'+s+'\nendstream');const c=ob.length;add('<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+W+' '+H+']/Resources<</Font<</F1 3 0 R/F2 4 0 R>>'+(xo.length?'/XObject<<'+xo.join(' ')+'>>':'')+'>>/Contents '+c+' 0 R>>');kids.push(ob.length+' 0 R')});
 ob[1]='<</Type/Pages/Kids['+kids.join(' ')+']/Count '+kids.length+'>>';let o='%PDF-1.4\n';const off=[];ob.forEach((s,i)=>{off.push(o.length);o+=(i+1)+' 0 obj\n'+s+'\nendobj\n'});const xr=o.length;
 o+='xref\n0 '+(ob.length+1)+'\n0000000000 65535 f \n'+off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<</Size '+(ob.length+1)+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF';
 const u=new Uint8Array(o.length);for(let i=0;i<o.length;i++)u[i]=o.charCodeAt(i)&255;return new Blob([u],{type:'application/pdf'})}
async function save(blob,name,share){if(share){const f=new File([blob],name,{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return true}return false}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);return true}
window.KZ={unlock,ensureSig,sigReady:()=>!!SIG,clean,tw,wrap,fmt,rs,words,next,bump,today,long,build,save,pad,esc};
})();
