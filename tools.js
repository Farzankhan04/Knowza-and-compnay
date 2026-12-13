const R=n=>'\u20b9'+Math.round(n).toLocaleString('en-IN'),$=s=>document.querySelector(s),V=id=>+document.getElementById(id).value||0;
document.querySelectorAll('.tabs>.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tabs>.tab,.pnl').forEach(x=>{x.classList.remove('on');x.removeAttribute&&x.setAttribute('aria-selected','false')});t.classList.add('on');t.setAttribute('aria-selected','true');try{t.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}document.getElementById(t.dataset.p).classList.add('on');history.replaceState(null,'','#'+t.dataset.p)});
if(location.hash){const t=document.querySelector('.tab[data-p="'+location.hash.slice(1)+'"]');t&&t.click()}
const wl=m=>WA+encodeURIComponent(m);
/* INCOME TAX UI */
const TPN={ind:'Individual',huf:'HUF',aop:'AOP / BOI',ajp:'Artificial juridical person',firm:'Firm / LLP',dom:'Domestic company','for':'Foreign company',coop:'Co-operative society',loc:'Local authority'};let SEL=-1;
function gv(id){const e=document.getElementById(id);return e&&!e.closest('.hide')?(+e.value||0):0}
function gc(id){const e=document.getElementById(id);return !!(e&&!e.closest('.hide')&&e.checked)}
function readP(){const tp=$('#tp').value,P={tp};['sal','basic','hraRecv','rent','otherEx','pt','rent2','mun','hpInt','selfInt','biz','stcg111','l112a','lOth','stcgOth','intSav','intFD','div','othInc','win','vda','agri','d80c','d1b','d2','dself','dpar','d80e','d80g','dOth'].forEach(k=>P[k]=gv(k));
 P.res=$('#res').value=='r';P.age=+$('#age').value;P.metro=$('#metro').value=='m';P.parsen=gc('parsen');P.mmr=tp=='aop'&&($('#ashare').value=='i'||$('#amem').value=='y');P.turnHi=$('#dturn').value=='hi';P.bab=gc('dbab');P.bae=gc('cbae');P.book=gv('dbook');P.paid=gv('paid');return P}
function vis(){const tp=$('#tp').value;document.querySelectorAll('#incometax [data-for]').forEach(e=>e.classList.toggle('hide',!e.dataset.for.split(',').includes(tp)))}
function rows(a){return a.filter(x=>x).map(x=>`<div class="rw"><span>${x[0]}</span><b style="font-weight:${x[2]?600:400}">${(x[1]||0)<0?'- '+R(-x[1]):R(x[1]||0)}</b></div>`).join('')}
function taxCalc(){vis();const P=readP(),out=$('#tres');
 const inc=Math.abs(P.sal)+Math.abs(P.rent2)+Math.abs(P.biz)+P.stcg111+P.l112a+P.lOth+P.stcgOth+P.intSav+P.intFD+P.div+P.othInc+P.win+P.vda;
 if(!inc){out.innerHTML='<h3>Your result</h3><p style="margin-top:1rem;color:#8ea3bb">Enter your income to see the tax, regime comparison and a full breakdown.</p>';return}
 const sc=scen(P);let best=0;sc.forEach((s,i)=>{if(s.r.total<sc[best].r.total)best=i});const sel=SEL>=0&&SEL<sc.length?SEL:best,s=sc[sel],r=s.r,mx=Math.max(...sc.map(x=>x.r.total),1);
 const diff=sc.length>1?Math.abs(sc[0].r.total-sc[1].r.total):0,paid=P.paid,bal=s.r.total-paid;
 const cards=sc.map((x,i)=>`<button type="button" class="sc2 ${i==sel?'on':''}" data-i="${i}"><span>${x.name}${i==best&&sc.length>1?'<span class="win">Lowest</span>':''}</span><b>${R(x.r.total)}</b><div class="bar"><i style="width:${x.r.total/mx*100}%"></i></div></button>`).join('');
 const spec=r.s111+r.l112,sp0=P.stcg111+Math.max(0,P.l112a-125000)+P.lOth;
 const bd=rows([['Salary (after exemptions and standard deduction)',s.h.sal],['House property',s.h.hp],['Business / profession',s.h.biz],['Short-term gains (slab rate)',s.h.stcgO],['Other sources',s.h.oth],['Gross total income',s.h.gti,1],['Less: deductions',-s.d],['Taxable income (slab / normal rate)',r.N,1],sp0?['Capital gains at special rates',sp0]:0,(P.win+P.vda)?['Winnings and virtual digital assets',P.win+P.vda]:0,['Total income',r.T,1],
  ['Tax on normal income',r.nt],r.tcg?['Tax on capital gains',r.tcg]:0,r.tw?['Tax on winnings / VDA',r.tw]:0,r.reb?['Less: rebate under 87A',-r.reb]:0,r.mrl?['Less: marginal relief on rebate',-r.mrl]:0,r.su+r.msr?['Surcharge (after marginal relief)',r.su]:0,['Health and education cess (4%)',r.cess],s.matA?['MAT applies: 14% of book profit is higher',s.matA-0]:0,['Total tax',r.total,1],paid?['Taxes already paid',-paid]:0,[bal>=0?'Tax payable':'Refund due',Math.abs(bal),1]]);
 out.innerHTML=`<h3>${TPN[P.tp]}, tax year 2026-27</h3><div class="big2" style="margin:.8rem 0">${R(Math.min(...sc.map(x=>x.r.total)))}</div><p style="color:#a9bbd0;margin-bottom:1.2rem">${sc.length>1&&diff>=1?`<b style="color:#fff">${sc[best].name}</b> is lower by ${R(diff)}.`:'Estimated total tax including surcharge and cess.'} Effective rate ${(Math.min(...sc.map(x=>x.r.total))/Math.max(1,r.T)*100).toFixed(1)}% of total income.</p>${cards}<h3 style="margin:1.4rem 0 .4rem;font-size:1.05rem">Breakdown: ${s.name}</h3>${bd}<a class="btn" style="margin-top:1.4rem" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, I used the tax calculator for a '+TPN[P.tp]+' (estimated tax '+R(r.total)+') and need help with filing.')}">Get this filed by Knowza</a>`;
 out.querySelectorAll('.sc2').forEach(b=>b.onclick=()=>{SEL=+b.dataset.i;taxCalc()})}
const ic=document.getElementById('incometax');['input','change'].forEach(ev=>ic.addEventListener(ev,e=>{if(e.target.id=='tp')SEL=-1;taxCalc()}));
$('#jr').onclick=()=>$('#tres').scrollIntoView({behavior:'smooth',block:'start'});taxCalc();
/* GST */
function gstCalc(){const a=V('ga'),c=$('#gr').value=='c';$('#gcw').style.display=c?'block':'none';const r=c?V('gc'):+$('#gr').value,inc=$('#gm').value=='rm',ig=$('#gs').value=='ig';
 let b,t;if(inc){b=a/(1+r/100);t=a-b}else{b=a;t=a*r/100}
 const d=x=>'\u20b9'+x.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2}),row=(k,v,s)=>`<div class="rw"><span>${k}</span><b style="font-weight:${s?600:400}">${v}</b></div>`;
 $('#gres').innerHTML=`<h3>GST breakup</h3><div class="big2" style="margin:.8rem 0">${d(b+t)}</div>${row('Taxable value',d(b))}${ig?row('IGST @ '+r+'%',d(t)):row('CGST @ '+r/2+'%',d(t/2))+row('SGST @ '+r/2+'%',d(t/2))}${row('Total GST',d(t),1)}${row('Final amount',d(b+t),1)}<a class="btn" style="margin-top:1.4rem" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, I need help with GST registration / returns.')}">Need help with GST?</a>`}
document.querySelectorAll('#gst input,#gst select').forEach(e=>e.addEventListener('input',gstCalc));gstCalc();
/* COMPANY FINDER */
const Q=[["How many people will own the business?",["Just me","2 or 3 partners","More than 3 owners or investors"]],["How important is protecting your personal assets (limited liability)?",["Not a big concern","Very important"]],["Do you plan to raise outside funding?",["No","Yes, or maybe later"]],["How do you feel about yearly compliance?",["Keep it as minimal as possible","Fine with proper compliance"]]];let A=[];
function fq(){const i=A.length;if(i==Q.length)return fr();
 $('#fq').innerHTML=`<div class="dots">${Q.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div><h3 style="margin-top:1.4rem">${Q[i][0]}</h3><div class="qo">${Q[i][1].map((o,k)=>`<button data-k="${k}">${o}</button>`).join('')}</div>`;
 document.querySelectorAll('#fq button').forEach(b=>b.onclick=()=>{A.push(+b.dataset.k);fq()})}
function fr(){const [o,l,f,c]=A;let t,w,s;
 if(f==1||o==2){t='Private Limited Company';s='Private Ltd Company Incorporation';w='Investors and larger teams usually need the share structure, credibility and limited liability of a private limited company.'}
 else if(o==0){if(l==1){t='Private Limited Company';s='Private Ltd Company Incorporation';w='You want to protect personal assets and build a brand. A private limited company (or a One Person Company) separates you from the business.'}else{t='Proprietorship Firm';s='Proprietorship Firm Registration';w='For a solo owner who wants a quick start and minimal compliance, a proprietorship is the simplest route.'}}
 else if(l==1||c==1){t='LLP (Limited Liability Partnership)';s='Partnership & LLP Registration';w='Partners get limited liability with lighter compliance than a private limited company.'}
 else{t='Partnership Firm';s='Partnership & LLP Registration';w='A partnership deed and registration is the quickest way for 2 or 3 partners to start together with low compliance.'}
 $('#fq').innerHTML=`<div class="dots"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></div><p style="margin-top:1.4rem;color:#6a7d94">Our suggestion</p><h2 style="margin:.3rem 0 1rem">${t}</h2><p style="color:#41546b">${w}</p><div class="cta" style="margin-top:1.8rem"><a class="btn" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, the company finder suggested '+t+'. I would like to discuss '+s+'.')}">Talk to Imran about this</a><button class="btn o" style="color:#0c1626;box-shadow:inset 0 0 0 1px #3b78bd" id="rs">Start over</button></div><p class="nt">This is general guidance only. The best structure depends on your full situation, so confirm with a consultation.</p>`;
 $('#rs').onclick=()=>{A=[];fq()}}
fq();

/* DUE DATES */
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'],MS=MN.map(m=>m.slice(0,3));
const MR=[[7,'TDS / TCS payment','TDS'],[10,'GSTR-7 and GSTR-8 (GST TDS / TCS returns)','GST'],[11,'GSTR-1 (monthly filers)','GST'],[13,'GSTR-1 IFF and GSTR-5 / 6 (QRMP and ISD)','GST'],[15,'PF and ESI payment and returns','PF'],[20,'GSTR-3B (monthly filers)','GST'],[25,'GST PMT-06 payment (QRMP filers)','GST']];
const ADV={5:'1st instalment, 15%',8:'2nd instalment, 45%',11:'3rd instalment, 75%',2:'Final instalment, 100%'},TQ={0:'Q3 (Oct to Dec)',4:'Q4 (Jan to Mar)',6:'Q1 (Apr to Jun)',9:'Q2 (Jul to Sep)'};
const ONE=[['2026-12-31','Last date for belated / revised ITR, AY 2026-27','IT'],['2026-12-31','GSTR-9 / 9C annual return for FY 2025-26','GST'],['2027-03-31','Last day for tax-saving investments (old regime)','IT']];
const CL={GST:'GST',TDS:'TDS / TCS',IT:'Income Tax',PF:'PF / ESI'};let DF='all';
function events(){const n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate()),end=new Date(t0);end.setDate(end.getDate()+90);const ev=[];
 for(let k=0;k<5;k++){const d=new Date(n.getFullYear(),n.getMonth()+k,1),y=d.getFullYear(),m=d.getMonth(),pm=(m+11)%12,py=m?y:y-1;
  MR.forEach(r=>ev.push({d:new Date(y,m,r[0]),t:r[1]+' for '+MN[pm]+' '+py,c:r[2]}));
  if(ADV[m])ev.push({d:new Date(y,m,15),t:'Advance tax, '+ADV[m],c:'IT'});
  if(TQ[m]!==undefined)ev.push({d:new Date(y,m,m==4||m==6||m==9||m==0?31:30),t:'TDS / TCS quarterly return, '+TQ[m],c:'TDS'})}
 ONE.forEach(o=>ev.push({d:new Date(o[0]+'T00:00:00'),t:o[1],c:o[2]}));
 return ev.filter(e=>e.d>=t0&&e.d<=end).sort((a,b)=>a.d-b.d||a.t.localeCompare(b.t))}
function ics(e){const p=x=>String(x).padStart(2,'0'),f=d=>d.getFullYear()+p(d.getMonth()+1)+p(d.getDate()),n=new Date(e.d);n.setDate(n.getDate()+1);
 const b=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Knowza//Due dates//EN','BEGIN:VEVENT','UID:'+f(e.d)+Math.random().toString(36).slice(2)+'@knowza','DTSTAMP:'+f(new Date())+'T000000Z','DTSTART;VALUE=DATE:'+f(e.d),'DTEND;VALUE=DATE:'+f(n),'SUMMARY:'+e.t,'DESCRIPTION:Reminder from Knowza and Company. Confirm the date on the official portal.','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Due tomorrow','TRIGGER:-PT15H','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([b],{type:'text/calendar'}));a.download='due-date-reminder.ics';document.body.appendChild(a);a.click();a.remove()}
function dd(){const ev=events().filter(e=>DF=='all'||e.c==DF),t0=new Date();t0.setHours(0,0,0,0);let last='';
 $('#dfl').innerHTML=['all','GST','TDS','IT','PF'].map(k=>`<button class="tab ${DF==k?'on':''}" data-f="${k}">${k=='all'?'All':CL[k]}</button>`).join('');
 $('#dlist').innerHTML=ev.length?ev.map((e,i)=>{const h=e.d.getFullYear()+e.d.getMonth(),mh=MN[e.d.getMonth()]+' '+e.d.getFullYear(),df=Math.round((e.d-t0)/864e5),w=df==0?'Today':df==1?'Tomorrow':'In '+df+' days';
  const r=(mh!=last?`<div class="mh">${mh}</div>`:'')+`<div class="ev"><div class="dt"><b>${e.d.getDate()}</b><small>${MS[e.d.getMonth()]}</small></div><div><div>${e.t}</div><span class="cp">${CL[e.c]}</span> <small style="color:#6a7d94">${w}</small></div><button class="tab rm" data-i="${i}">Remind me</button></div>`;last=mh;return r}).join(''):'<p style="padding:1rem 0">No dates in this filter for the next 90 days.</p>';
 document.querySelectorAll('#dfl .tab').forEach(b=>b.onclick=()=>{DF=b.dataset.f;dd()});
 document.querySelectorAll('#dlist .rm').forEach(b=>b.onclick=()=>ics(ev[+b.dataset.i]))}
dd();

/* GST LATE FEE AND INTEREST */
(function(){const q=id=>document.getElementById(id),N=id=>+q(id).value||0,pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
 const ms=s=>{if(!s)return NaN;const a=s.split('-').map(Number);return Date.UTC(a[0],a[1]-1,a[2])},RR=n=>'\u20b9'+Math.round(n).toLocaleString('en-IN');
 q('lt_p').value=iso(new Date());
 function calc(){const r=q('lt_r').value,out=q('lt_res'),d=ms(q('lt_d').value),p=ms(q('lt_p').value);q('lt_tx').style.display=r=='3b'?'block':'none';
  if(isNaN(d)||isNaN(p)){out.innerHTML='<h3>Your result</h3><p style="margin-top:1rem;color:#8ea3bb">Enter the due date and the date of filing or payment to see the late fee and interest.</p>';return}
  const days=Math.round((p-d)/864e5);
  if(days<=0){out.innerHTML='<h3>No delay</h3><p style="margin-top:1rem;color:#a9bbd0">The return and payment are on or before the due date, so no late fee or interest applies.</p>';return}
  const nil=q('lt_n').checked,rate=nil?20:50,cap=nil?500:+q('lt_a').value,raw=days*rate,fee=Math.min(raw,cap),capped=raw>cap;
  let intr=0,rows='';
  if(r=='3b'){const nl=q('lt_n').checked,t=nl?0:N('lt_t'),b=nl?0:N('lt_b'),base=Math.max(0,t-b),i1=base*.18*days/365,i2=nl?0:N('lt_i')*.24*days/365;intr=Math.round(i1)+Math.round(i2);
   rows+=`<div class="rw"><span>Interest at 18% on ${RR(base)}</span><b style="font-weight:400">${RR(i1)}</b></div>`;if(i2)rows+=`<div class="rw"><span>Interest at 24% on ITC ${RR(N('lt_i'))}</span><b style="font-weight:400">${RR(i2)}</b></div>`}
  const total=fee+intr;
  out.innerHTML=`<h3>Estimated amount payable</h3><div class="big2" style="margin:.8rem 0">${RR(total)}</div><p style="color:#a9bbd0;margin-bottom:1.2rem">${days} day${days>1?'s':''} of delay.${capped?' Late fee has reached the maximum for this slab.':''}</p>
  <div class="rw"><span>Late fee (${RR(rate)} a day${capped?', capped':''})</span><b style="font-weight:600">${RR(fee)}</b></div><div class="rw"><span>&nbsp;&nbsp;CGST</span><b style="font-weight:400">${RR(fee/2)}</b></div><div class="rw"><span>&nbsp;&nbsp;SGST / UTGST</span><b style="font-weight:400">${RR(fee/2)}</b></div>
  ${r=='3b'?`<div class="rw" style="margin-top:.6rem"><span>Interest (rounded)</span><b style="font-weight:600">${RR(intr)}</b></div>${rows}`:'<div class="rw"><span>Interest</span><b style="font-weight:400">None for GSTR-1</b></div>'}
  <div class="rw"><span>Total</span><b>${RR(total)}</b></div><a class="btn" style="margin-top:1.4rem" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, I have a delayed GST return and need help filing it. The calculator shows about '+RR(total)+'.')}">Get help with late GST filing</a>`}
 q('lt_f').onclick=()=>{const m=q('lt_m').value;if(!m)return;const a=m.split('-').map(Number),day=q('lt_r').value=='3b'?20:11;q('lt_d').value=iso(new Date(a[0],a[1],day));calc()};
 const nl=()=>{const on=q('lt_n').checked;['lt_t','lt_b','lt_i'].forEach(id=>{const e=q(id);if(on){e.dataset.keep=e.value;e.value='0';e.disabled=true}else{e.disabled=false;e.value=e.dataset.keep!==undefined?e.dataset.keep:e.value;delete e.dataset.keep}})};
 q('lt_n').addEventListener('change',()=>{nl();calc()});
 document.getElementById('gstlate').addEventListener('input',calc);document.getElementById('gstlate').addEventListener('change',calc);calc();
 window.__ltcalc=calc})();

/* TDS RATE CALCULATOR (FY 2026-27, residents) */
(function(){const q=id=>document.getElementById(id),RR=n=>'\u20b9'+Math.round(n).toLocaleString('en-IN');
 const G=['Contractors and professionals','Rent and property','Commission and business benefits','Interest, dividend and funds','Payments to partners','Purchases, e-commerce and others'];
 const FM='Form 140 (earlier 26Q)',F141='Form 141 (earlier 26QB, 26QC, 26QD)';
 const L=[
 ['c',0,'194C','Contractor, sub-contractor, job work, manpower supply','Section 393(1), Table Sl. 6(i)',{i:1,o:2},{t:'c',s:3e4,a:1e5},FM,'1023 (individual or HUF payee) or 1024 (other payee)','1023 / 1024'],
 ['jp',0,'194J','Professional fees, director fees, royalty, non-compete fees','Section 393(1), Table Sl. 6(iii)',10,{t:'a',a:5e4},FM,'1027','1027'],
 ['jt',0,'194J','Technical services, call centre, film royalty','Section 393(1), Table Sl. 6(iii)',2,{t:'a',a:5e4},FM,'1026','1026'],
 ['m',0,'194M','Contractor or professional paid by an individual or HUF not under audit','Section 393(1)',2,{t:'a',a:5e6},F141,'1025','1025'],
 ['i2',1,'194-I(b)','Rent of land, building or furniture','Section 393(1), Table Sl. 2(ii)',10,{t:'m',a:5e4},FM,'1009','1009'],
 ['i1',1,'194-I(a)','Rent of plant, machinery or equipment','Section 393(1), Table Sl. 2(ii)',2,{t:'m',a:5e4},FM,'1008','1008'],
 ['ib',1,'194-IB','Rent paid by an individual or HUF not under audit','Section 393(1)',2,{t:'m',a:5e4},F141,'1007','1007'],
 ['ia',1,'194-IA','Purchase of immovable property (not agricultural land)','Section 393(1), Table Sl. 3(i)',1,{t:'s',a:5e6,ge:1},F141,'1010','1010'],
 ['h',2,'194H','Commission or brokerage (not insurance)','Section 393(1), Table Sl. 1(ii)',2,{t:'a',a:2e4},FM,'1006','1006'],
 ['r',2,'194R','Business benefit or perquisite (gifts, free trips etc.)','Section 393(1), Table Sl. 8(iv)',10,{t:'a',a:2e4},FM,'1033 (1034 where the benefit is in kind and tax is paid first)','1033'],
 ['aB',3,'194A','Interest from a bank, co-operative bank or post office','Section 393(1), Table Sl. 5(ii)',10,{t:'a',a:5e4},FM,'1021','1021'],
 ['aS',3,'194A','Bank or post office interest, payee is a senior citizen','Section 393(1), Table Sl. 5(ii)',10,{t:'a',a:1e5},FM,'1020','1020'],
 ['aO',3,'194A','Interest from any other payer (not a bank)','Section 393(1), Table Sl. 5(iii)',10,{t:'a',a:1e4},FM,'1022','1022'],
 ['d',3,'194','Dividend','Section 393(1), Table Sl. 7',10,{t:'a',a:1e4},FM,'1029','1029'],
 ['k',3,'194K','Income from mutual fund units','Section 393(1), Table Sl. 4(i)',10,{t:'a',a:1e4},FM,'1013','1013'],
 ['t',4,'194T','Salary, remuneration, bonus, commission or interest paid to a partner','Section 393(3), Table Sl. 7',10,{t:'a',a:2e4},FM,'1067','1067'],
 ['q',5,'194Q','Purchase of goods by a buyer with turnover above \u20b910 crore (on the amount above \u20b950 lakh a year)','Section 393(1), Table Sl. 8(ii)',.1,{t:'x',a:5e6},FM,'1031','1031'],
 ['o',5,'194O','E-commerce operator paying a seller (limit applies to individual or HUF sellers)','Section 393(1), Table Sl. 8(v)',.1,{t:'a',a:5e5},FM,'1035','1035'],
 ['s',5,'194S','Transfer of virtual digital assets (crypto), payer not a specified person','Section 393(1), Table Sl. 8(vi)',1,{t:'a',a:1e4},FM,'1037 (1038 in the in-kind cases)','1037'],
 ['b',5,'194B','Winnings from lottery, crossword, card games, gambling or betting','Section 393(3), Table Sl. 1',30,{t:'s',a:1e4},FM,'1058 (1059 where paid in kind and tax is paid first)','1058']];
 const sel=q('td_s');G.forEach((g,gi)=>{const og=document.createElement('optgroup');og.label=g;L.filter(x=>x[1]==gi).forEach(x=>{const o=new Option(x[3]+'  ('+x[4].replace('Section ','Sec. ')+'; code '+x[9]+')',x[0]);og.appendChild(o)});sel.appendChild(og)});
 const N=id=>+q(id).value||0,tl=(d,id)=>{const e=q(id);return e};
 function calc(){const x=L.find(r=>r[0]==sel.value),out=q('td_res'),a=N('td_a');q('td_pw').style.display=x[0]=='c'?'block':'none';q('td_mw').style.display=x[5]&&x[6].t=='m'?'block':'none';
  if(!a){out.innerHTML='<h3>Your result</h3><p style="margin-top:1rem;color:#8ea3bb">Choose the payment type and enter the amount to see the TDS rate and amount.</p>';return}
  const tot=Math.max(N('td_t'),a),prior=tot-a,th=x[6],mo=Math.max(1,N('td_m')||1);let rate=typeof x[5]=='object'?x[5][q('td_p').value]:x[5],noPan=q('td_n').value=='n';
  if(noPan)rate=(x[0]=='q'||x[0]=='o')?Math.max(rate,5):Math.max(rate,20);
  let applies=false,base=a,why='';
  if(th.t=='a'){applies=tot>th.a;if(applies&&prior<=th.a){base=tot;if(prior>0)why='The yearly limit is crossed with this payment, so TDS is due on the full amount paid so far.'}}
  else if(th.t=='c'){applies=a>th.s||tot>th.a;if(tot>th.a&&prior<=th.a&&prior>0){if(a<=th.s){base=tot;why='The yearly limit is crossed with this payment, so TDS is due on the full amount paid so far.'}else why='If earlier payments below the single-payment limit crossed the yearly limit and no TDS was deducted on them, TDS is also due on those now.'}}
  else if(th.t=='m'){applies=a/mo>th.a}
  else if(th.t=='s'){applies=th.ge?a>=th.a:a>th.a}
  else if(th.t=='x'){applies=tot>th.a;base=prior>=th.a?a:Math.max(0,tot-th.a)}
  const tds=applies?base*rate/100:0,lim=th.t=='c'?RR(th.s)+' a payment or '+RR(th.a)+' a year':th.t=='m'?RR(th.a)+' a month':th.t=='s'?RR(th.a)+' (single payment)':RR(th.a)+' a year';
  
  const rows=[['Section (Income-tax Act, 2025)',x[4]],['Payment code on the challan',x[8]],['Rate applied',rate+'%'+(noPan?' (no PAN)':'')],['Limit for TDS',lim],['TDS applies?',applies?'Yes':'No, below the limit'],applies&&base!=a?['Amount TDS is calculated on',RR(base)]:0,['TDS to deduct now',RR(tds),1],['Net amount payable to the payee',RR(a-tds),1],['Earlier section number, for reference',x[2]]];
  const due=applies?'<div class="rw"><span>Deposit the TDS by</span><b style="font-weight:400">7th of the next month (30 April for March)</b></div><div class="rw"><span>Reported in</span><b style="font-weight:400">'+x[7]+'</b></div>':'';
  out.innerHTML=`<h3>${x[3]}</h3><div class="big2" style="margin:.8rem 0">${RR(tds)}</div><p style="color:#a9bbd0;margin-bottom:1.2rem">${applies?(rate+'% TDS on '+RR(base)+'.'):'No TDS is required on this payment at the current limits.'} ${why}</p>${rows.filter(r=>r).map(r=>`<div class="rw"><span>${r[0]}</span><b style="font-weight:${r[2]?600:400}">${r[1]}</b></div>`).join('')}${due}<a class="btn" style="margin-top:1.4rem" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, I need help with TDS ('+x[4]+') compliance and returns.')}">Get help with TDS returns</a>`}
 const p=q('tds');p.addEventListener('input',calc);p.addEventListener('change',calc);calc()})();
/* WHICH ITR FORM */
(function(){const q=id=>document.getElementById(id),ck=id=>{const e=q(id);return !!(e&&!e.closest('.hide')&&e.checked)};
 const D={'ITR-1':['ITR-1 (Sahaj)','The simplest form for a resident individual with salary, pension, up to two house properties and interest income.'],'ITR-2':['ITR-2','For individuals and HUFs with no business or professional income, but with capital gains, foreign assets, higher income or other special items.'],'ITR-3':['ITR-3','For individuals and HUFs with business or professional income that is not covered by the presumptive scheme, or who are partners in a firm.'],'ITR-4':['ITR-4 (Sugam)','For residents with presumptive business or professional income under section 44AD, 44ADA or 44AE and total income up to \u20b950 lakh.'],'ITR-5':['ITR-5','For partnership firms, LLPs, AOPs and BOIs.'],'ITR-6':['ITR-6','For companies, other than those claiming exemption under section 11.'],'ITR-7':['ITR-7','For trusts, NGOs, institutions, political parties and persons filing under the special provisions (such as section 139(4A)).']};
 function calc(){const tp=q('if_t').value;document.querySelectorAll('#itrform [data-for]').forEach(e=>e.classList.toggle('hide',!e.dataset.for.split(',').includes(tp)));
  const res=q('if_res'),R=[],K=[];let f;const pers=tp=='ind'||tp=='huf',res_=q('if_r').value=='r',le=q('if_i').value=='l';
  const biz=ck('if_biz'),pre=ck('if_pre'),part=ck('if_part'),hp2=ck('if_hp2'),cg2=ck('if_cg2'),vda=ck('if_vda'),fr=ck('if_for'),dr=ck('if_dir'),un=ck('if_unl'),ag=ck('if_agr'),wn=ck('if_win'),ls=ck('if_loss');
  const common=[];if(!le)common.push('Total income is above \u20b950 lakh');if(!res_)common.push('You are a non-resident or RNOR');if(hp2)common.push('You have more than two house properties');if(cg2)common.push('You have capital gains beyond the small listed-equity limit');if(vda)common.push('You have crypto or virtual digital asset gains');if(fr)common.push('You have foreign income or assets');if(dr)common.push('You are a director in a company');if(un)common.push('You hold unlisted equity shares');if(ag)common.push('Agricultural income is above \u20b95,000');if(wn)common.push('You have lottery, race or game winnings');if(ls)common.push('You have losses to carry forward');
  if(pers){if(biz||part){f='ITR-3';R.push(biz?'You have business or professional income with books of account.':'Partners of a firm report their remuneration and interest as business income.')}
   else if(pre){const bl=common;if(!bl.length){f='ITR-4';R.push('Your business income is under the presumptive scheme and you meet the ITR-4 conditions.')}else{f='ITR-3';R.push('Presumptive income, but ITR-4 cannot be used because:');bl.forEach(x=>R.push('- '+x))}}
   else{if(tp=='ind'&&!common.length){f='ITR-1';R.push('Resident individual with total income up to \u20b950 lakh and only simple income items.')}else{f='ITR-2';if(tp=='huf')R.push('HUFs cannot use ITR-1.');common.forEach(x=>R.push(x))}}
   K.push('Directors and holders of unlisted shares cannot use ITR-1 or ITR-4.');K.push('ITR-1 and ITR-4 accept long-term gains on listed equity up to \u20b91.25 lakh only if there are no brought-forward losses.')}
  else if(tp=='firm'){if(pre&&le){f='ITR-4';R.push('A resident firm (not an LLP) using presumptive taxation with income up to \u20b950 lakh can use ITR-4.')}else{f='ITR-5';R.push('Partnership firms file ITR-5.')}}
  else if(tp=='llp'){f='ITR-5';R.push('LLPs file ITR-5, even with small income.')}
  else if(tp=='aop'){f='ITR-5';R.push('AOPs and BOIs file ITR-5.')}
  else if(tp=='co'){if(ck('if_s11')){f='ITR-7';R.push('Companies claiming exemption under section 11 file ITR-7.')}else{f='ITR-6';R.push('Companies file ITR-6.')}}
  else{f='ITR-7';R.push('Trusts, institutions and political parties file ITR-7.')}
  K.push('Check the due date for your form in the due dates calendar. Audit cases have a different date.');K.push('A return can be updated later using ITR-U within the allowed window.');
  res.innerHTML=`<h3>Suggested form</h3><div class="big2" style="margin:.8rem 0">${D[f][0]}</div><p style="color:#a9bbd0;margin-bottom:1.2rem">${D[f][1]}</p><h3 style="font-size:1.05rem;margin:.6rem 0 .4rem">Why this form</h3>${R.map(x=>`<div class="rw"><span>${x}</span><b></b></div>`).join('')}<h3 style="font-size:1.05rem;margin:1.2rem 0 .4rem">Keep in mind</h3>${K.map(x=>`<div class="rw"><span>${x}</span><b></b></div>`).join('')}<a class="btn" style="margin-top:1.4rem" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, the tool suggested '+D[f][0]+' for my return. I need help with filing.')}">Get help filing this return</a>`}
 const p=q('itrform');p.addEventListener('input',calc);p.addEventListener('change',calc);calc()})();
/* DOWNLOAD / SHARE FOR RESULTS */
(function(){
 const MAP={incometax:['tres','Income tax estimate, tax year 2026-27'],gst:['gres','GST calculation'],gstlate:['lt_res','GST late fee and interest'],tds:['td_res','TDS calculation, FY 2026-27'],itrform:['if_res','ITR form suggestion'],advtax:['at_out','Advance tax estimate, tax year 2026-27']};
 const clean=s=>String(s).replace(/\u20b9\s?/g,'Rs. ').replace(/[\u2013\u2014]/g,'-').replace(/\u2192/g,'->').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim();
 const vis=(el,root)=>{for(let e=el;e&&e!==root;e=e.parentElement){if(e.classList&&e.classList.contains('hide'))return false;if(e.style&&e.style.display==='none')return false}return true};
 const money=v=>'\u20b9'+Number(v).toLocaleString('en-IN');
 function collect(pid){const [rid,title]=MAP[pid],panel=document.getElementById(pid),rs=document.getElementById(rid),ins=[],res=[];
  panel.querySelectorAll('.card label').forEach(l=>{if(!vis(l,panel))return;const i=l.querySelector('input,select');if(!i)return;let lab=[...l.childNodes].filter(n=>n.nodeType==3).map(n=>n.textContent).join(' ').replace(/\s+/g,' ').trim();if(!lab)lab=l.textContent.trim();let v;
   if(i.type=='checkbox'){if(!i.checked)return;v='Yes'}else if(i.tagName=='SELECT')v=i.options[i.selectedIndex].text;else{v=i.value;if(v===''||v==='0')return;if(i.type=='number'&&(/\u20b9/.test(lab)||+v>=1000))v=money(v)}
   ins.push([lab.replace(/\s*\(\u20b9\)/,''),v])});
  [...rs.children].forEach(c=>{if(c.tagName=='H3')res.push({h:c.textContent});else if(c.classList.contains('big2'))res.push({big:c.textContent});else if(c.tagName=='P')res.push({p:c.textContent});else if(c.classList.contains('rw')){const s=c.querySelector('span'),b=c.querySelector('b');res.push({r:[s?s.textContent:'',b?b.textContent:'',b&&+getComputedStyle(b).fontWeight>=600]})}else if(c.classList.contains('sc2')){const s=c.querySelector('span'),b=c.querySelector('b');res.push({r:[s?s.textContent.replace('Lowest',' (lowest)'):'',b?b.textContent:'',false]})}});
  return{title,ins,res}}
 async function kzHeader(){const W=1190,H=250,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 try{await Promise.all([document.fonts.load('600 54px Cinzel'),document.fonts.load('italic 500 30px "Cormorant Garamond"')])}catch(e){}
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#050912');g.addColorStop(1,'#10294d');x.fillStyle=g;x.fillRect(0,0,W,H);
 const r=x.createRadialGradient(W*.8,0,10,W*.8,0,420);r.addColorStop(0,'rgba(59,120,189,.35)');r.addColorStop(1,'rgba(59,120,189,0)');x.fillStyle=r;x.fillRect(0,0,W,H);
 const im=await new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src='logo.png'});let lx=46;
 if(im){const h=90,w=h*im.width/im.height;x.drawImage(im,46,44,w,h);lx=46+w+22}
 const sp=(t,px,py,gap)=>{for(const ch of t){x.fillText(ch,px,py);px+=x.measureText(ch).width+gap}};
 x.fillStyle='#ffffff';x.font='600 45px Cinzel, Cardo, Georgia, serif';sp('KNOWZA',lx,92,10);
 x.fillStyle='#9db8d8';x.font='italic 500 26px "Cormorant Garamond", Georgia, serif';sp('and Company',lx+3,130,6);
 x.fillStyle='#cfe4f6';x.font='italic 25px Georgia, serif';x.fillText('Taxes sorted. Business growing.',46,206);
 x.textAlign='right';x.fillStyle='#dbe6f2';x.font='23px Arial, Helvetica, sans-serif';['65A, Lane no. 7, Pratap Nagar,','Mayur Vihar, Phase-1, Delhi - 110091','+91 92208 48705 (WhatsApp)','contactadvocateimran@gmail.com','Serving clients across India'].forEach((t,i)=>x.fillText(t,W-48,56+i*34));
 const u=atob(c.toDataURL('image/jpeg',.93).split(',')[1]);return{bin:u,w:W,h:H}}
 async function pdf(d){const hd=await kzHeader(),W=595,H=842,M=48,hh=W*hd.h/hd.w,pages=[],date=new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});let cur,y;
  const esc=s=>clean(s).replace(/[^\x20-\x7E]/g,'?').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
  const cw=c=>/[0-9]/.test(c)?556:' ,.:/-'.includes(c)?278:/[A-Z]/.test(c)?667:/[a-z]/.test(c)?500:556,tw=(s,z,b)=>[...clean(s)].reduce((a,c)=>a+cw(c),0)*z/1000*(b?1.08:1);
  const wrap=(s,z,max,b)=>{const o=[];let l='';for(const w of clean(s).split(' ')){const t=l?l+' '+w:w;if(tw(t,z,b)>max&&l){o.push(l);l=w}else l=t}if(l)o.push(l);return o.length?o:['']};
  const col=c=>c.join(' '),T=(x,yy,s,z,b,c)=>cur.push(`BT /F${b?2:1} ${z} Tf ${col(c||[.1,.15,.25])} rg ${x.toFixed(1)} ${yy.toFixed(1)} Td (${esc(s)}) Tj ET`),Rc=(x,yy,w,h,c)=>cur.push(`${col(c)} rg ${x} ${yy} ${w} ${h} re f`),Ln=(x1,y1,x2,y2,c)=>cur.push(`${col(c)} RG 0.6 w ${x1} ${y1} m ${x2} ${y2} l S`);
  const np=first=>{cur=[];pages.push(cur);if(first){cur.push('q '+W+' 0 0 '+hh.toFixed(1)+' 0 '+(H-hh).toFixed(1)+' cm /Im1 Do Q');y=H-hh-34}else y=H-M-6;
   Ln(M,50,W-M,50,[.8,.84,.9]);T(M,38,'Estimate for planning only. This is not tax or legal advice. Please verify before relying on it.',7.5,0,[.4,.45,.55]);T(M,27,'Knowza and Company | 65A, Lane no. 7, Pratap Nagar, Mayur Vihar, Phase-1, Delhi - 110091 | +91 92208 48705 | contactadvocateimran@gmail.com',6.8,0,[.4,.45,.55])};
  const need=h=>{if(y-h<66)np(false)};
  np(true);T(M,y,d.title,17,1,[.04,.08,.15]);T(W-M-tw(date,9),y+2,date,9,0,[.4,.45,.55]);y-=26;
  const sec=n=>{need(40);y-=6;T(M,y,n,11,1,[.23,.47,.74]);y-=5;Ln(M,y,W-M,y,[.8,.86,.93]);y-=15};
  if(d.ins.length){sec('Details entered');d.ins.forEach(r=>{const ls=wrap(r[0],9.5,300);const vs=wrap(r[1],9.5,W-M*2-320);const n=Math.max(ls.length,vs.length);need(n*13+4);ls.forEach((s,i)=>T(M,y-i*13,s,9.5,0,[.3,.36,.46]));vs.forEach((s,i)=>T(W-M-tw(s,9.5),y-i*13,s,9.5,0,[.1,.15,.25]));y-=n*13+4})}
  sec('Result');
  d.res.forEach(o=>{if(o.h){need(30);y-=4;T(M,y,o.h,11,1,[.1,.15,.25]);y-=18}else if(o.big){need(40);T(M,y-4,o.big,22,1,[.12,.36,.66]);y-=34}else if(o.p){wrap(o.p,9.5,W-M*2).forEach(s=>{need(14);T(M,y,s,9.5,0,[.3,.36,.46]);y-=13});y-=4}else if(o.r){const ls=wrap(o.r[0],9.5,o.r[1]?300:W-M*2,o.r[2]);const vs=o.r[1]?wrap(o.r[1],9.5,W-M*2-320,o.r[2]):[];const n=Math.max(ls.length,vs.length);need(n*13+4);ls.forEach((s,i)=>T(M,y-i*13,s,9.5,o.r[2],[.3,.36,.46]));vs.forEach((s,i)=>T(W-M-tw(s,9.5,o.r[2]),y-i*13,s,9.5,o.r[2],[.1,.15,.25]));y-=n*13;Ln(M,y-2,W-M,y-2,[.9,.92,.95]);y-=11}});
  const ob=[];const add=s=>ob.push(s);add('<</Type/Catalog/Pages 2 0 R>>');add('');add('<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>');add('<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>');add(`<</Type/XObject/Subtype/Image/Width ${hd.w}/Height ${hd.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${hd.bin.length}>>\nstream\n${hd.bin}\nendstream`);const kids=[];
  pages.forEach(p=>{const s=p.join('\n');add(`<</Length ${s.length}>>\nstream\n${s}\nendstream`);const c=ob.length;add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>/XObject<</Im1 5 0 R>>>>/Contents ${c} 0 R>>`);kids.push(ob.length+' 0 R')});
  ob[1]=`<</Type/Pages/Kids[${kids.join(' ')}]/Count ${kids.length}>>`;let o='%PDF-1.4\n';const off=[];ob.forEach((s,i)=>{off.push(o.length);o+=`${i+1} 0 obj\n${s}\nendobj\n`});const xr=o.length;
  o+=`xref\n0 ${ob.length+1}\n0000000000 65535 f \n`+off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${ob.length+1}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`;
  const u=new Uint8Array(o.length);for(let i=0;i<o.length;i++)u[i]=o.charCodeAt(i)&255;return new Blob([u],{type:'application/pdf'})}
 window.__kzpdf=pdf;window.__kzcollect=collect;
 const text=d=>clean('Knowza and Company - '+d.title)+'\n'+d.ins.map(r=>clean(r[0])+': '+clean(r[1])).join('\n')+'\n---\n'+d.res.map(o=>o.h?clean(o.h):o.big?clean(o.big):o.p?clean(o.p):o.r?clean(o.r[0])+(o.r[1]?': '+clean(o.r[1]):''):'').filter(Boolean).join('\n')+'\n(Estimate only. Knowza and Company, +91 92208 48705)';
 Object.keys(MAP).forEach(pid=>{const rs=document.getElementById(MAP[pid][0]);if(!rs)return;const w=document.createElement('div');w.className='rsw';rs.parentNode.insertBefore(w,rs);w.appendChild(rs);
  const bar=document.createElement('div');bar.className='act';bar.innerHTML='<button type="button" class="btn o a1">Download PDF</button><button type="button" class="btn o a2">Share</button><button type="button" class="btn o a3">WhatsApp</button>';w.appendChild(bar);
  const bs=[...bar.querySelectorAll('button')],upd=()=>{const on=!!rs.querySelector('.rw,.big2');bs.forEach(b=>b.disabled=!on)};new MutationObserver(upd).observe(rs,{childList:true,subtree:true});upd();
  const fname=()=>'knowza-'+pid+'-'+new Date().toISOString().slice(0,10)+'.pdf';
  bs[0].onclick=async()=>{const d=collect(pid),b=await pdf(d),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fname();document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)};
  bs[1].onclick=async()=>{const d=collect(pid),b=await pdf(d),f=new File([b],fname(),{type:'application/pdf'});try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:d.title,text:'Estimate from Knowza and Company'});else if(navigator.share)await navigator.share({title:d.title,text:text(d)});else bs[0].click()}catch(e){}};
  bs[2].onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(text(collect(pid))),'_blank','noopener')})})();

/* GST INVOICE MAKER (public) */
(function(){const q=id=>document.getElementById(id),K=window.KZ,rows=q('iv_rows');if(!rows||!K)return;
 q('iv_dt').value=K.today();
 function add(){const r=document.createElement('div');r.className='ivr';r.innerHTML='<label class="d">Description<input class="a" maxlength="100" autocomplete="off"></label><label>HSN / SAC<input class="b" maxlength="8" inputmode="numeric"></label><label>Qty<input class="c" type="number" min="0" step="any" value="1" inputmode="decimal"></label><label>Rate (&#8377;)<input class="e" type="number" min="0" inputmode="decimal" placeholder="0"></label><label>GST<select class="f"><option value="0">0%</option><option value="5">5%</option><option value="12">12%</option><option value="18" selected>18%</option><option value="28">28%</option><option value="40">40%</option></select></label><button type="button" class="x" aria-label="Remove item">&times;</button>';rows.appendChild(r);r.querySelector('.x').onclick=()=>{r.remove();upd()};upd();return r}
 const items=()=>[...rows.querySelectorAll('.ivr')].map(r=>({d:r.querySelector('.a').value.trim(),h:r.querySelector('.b').value.trim(),q:+r.querySelector('.c').value||0,r:+r.querySelector('.e').value||0,g:+r.querySelector('.f').value||0}));
 function calc(){const it=items(),inn=q('iv_ps').value=='in';let sub=0,tax=0;const by={};it.forEach(i=>{const v=i.q*i.r,t=v*i.g/100;sub+=v;tax+=t;if(i.g)by[i.g]=(by[i.g]||0)+t});return{it,inn,sub,tax,tot:sub+tax,by}}
 function upd(){rows.querySelectorAll('.x').forEach(b=>b.disabled=rows.children.length<2);const m=calc(),out=q('iv_res'),R=n=>'\u20b9'+K.fmt(Math.round(n*100)/100);
  if(!m.sub){out.innerHTML='<h3>Invoice total</h3><p style="margin-top:1rem;color:#8ea3bb">Add items with a quantity and rate to see the invoice total.</p>';return}
  const lines=Object.keys(m.by).map(g=>m.inn?`<div class="rw"><span>CGST @ ${g/2}%</span><b style="font-weight:400">${R(m.by[g]/2)}</b></div><div class="rw"><span>SGST @ ${g/2}%</span><b style="font-weight:400">${R(m.by[g]/2)}</b></div>`:`<div class="rw"><span>IGST @ ${g}%</span><b style="font-weight:400">${R(m.by[g])}</b></div>`).join('');
  out.innerHTML=`<h3>Invoice total</h3><div class="big2" style="margin:.8rem 0">${R(m.tot)}</div><div class="rw"><span>Taxable value</span><b style="font-weight:400">${R(m.sub)}</b></div>${lines}<div class="rw"><span>Total</span><b>${R(m.tot)}</b></div>`}
 q('iv_add').onclick=()=>add().querySelector('.a').focus();q('invoice').addEventListener('input',upd);q('invoice').addEventListener('change',upd);add();
 function spec(){const sn=q('iv_sn').value.trim(),bn=q('iv_bn').value.trim(),m=calc(),it=m.it.filter(i=>i.d||i.r);
  if(!sn||!bn||!it.length||it.some(i=>!i.d||i.r<=0||i.q<=0)){alert('Please fill the seller name, buyer name, and a description, quantity and rate for every item.');return null}
  const sg=q('iv_sg').value.trim().toUpperCase(),bg=q('iv_bg').value.trim().toUpperCase(),re=/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/;
  if((sg&&!re.test(sg))||(bg&&!re.test(bg))){alert('A GSTIN does not look right. Please check it or leave it blank.');return null}
  const all=sn+bn+q('iv_sa').value+q('iv_ba').value+q('iv_nt').value+it.map(i=>i.d).join('');if(/[^\x00-\xFF\u20b9\u2013\u2014\u2018\u2019\u201c\u201d]/.test(all)){alert('Please use English letters only. The PDF cannot show other scripts.');return null}
  const tot=[['Taxable value',K.rs(m.sub)]];Object.keys(m.by).forEach(g=>{if(m.inn)tot.push(['CGST @ '+g/2+'%',K.rs(m.by[g]/2)],['SGST @ '+g/2+'%',K.rs(m.by[g]/2)]);else tot.push(['IGST @ '+g+'%',K.rs(m.by[g])])});
  const no=q('iv_no').value.trim()||'INV-001';
  return{no,brand:false,seller:sn,sellerSub:[sg?'GSTIN: '+sg:'',q('iv_sa').value.replace(/\s+/g,' ').trim()].filter(Boolean).join('  |  '),title:m.tax?'TAX INVOICE':'INVOICE',meta:[['Invoice No.',no],['Date',K.long(q('iv_dt').value)],['Place of supply',m.inn?'Within the state':'Another state']],
   blocks:[{h:'Billed to',lines:[bn,q('iv_ba').value.trim(),bg?'GSTIN: '+bg:'']}],
   table:{cols:[{h:'No.',w:26},{h:'Description',w:157},{h:'HSN/SAC',w:56},{h:'Qty',w:36,a:'r'},{h:'Rate',w:66,a:'r'},{h:'GST',w:38,a:'r'},{h:'Amount',w:104,a:'r'}],rows:it.map((x,i)=>[i+1,x.d,x.h||'-',String(x.q),K.fmt(x.r),x.g+'%',K.fmt(x.q*x.r)])},
   totals:tot,band:['TOTAL',K.rs(m.tot)],words:K.words(m.tot),sections:[{h:'Notes',t:q('iv_nt').value}],sign:['Authorised signatory',sn],
   footer:['Created with the free GST invoice tool of Knowza and Company (+91 92208 48705).','This is a computer-generated invoice. Please verify GST rates and codes before use.']}}
 const nm=s=>'Invoice-'+s.no.replace(/[^A-Za-z0-9]+/g,'-')+'.pdf';
 q('iv_dl').onclick=async()=>{const s=spec();if(!s)return;try{await K.save(await K.build(s),nm(s))}catch(e){alert('Could not create the PDF. Please try again.')}};
 q('iv_sh').onclick=async()=>{const s=spec();if(!s)return;try{if(!(await K.save(await K.build(s),nm(s),true)))alert('Sharing files is not supported here. Please use Download PDF.')}catch(e){}};
 window.__iv={spec,build:K.build}})();

/* ADVANCE TAX CALCULATOR (tax year 2026-27) */
(function(){const root=document.getElementById('advtax'),host=document.getElementById('at_form');if(!root||!host||typeof scen!=='function')return;
 const RR=n=>'\u20b9'+Math.round(n).toLocaleString('en-IN');
 [...document.querySelectorAll('#incometax details.acc')].slice(0,7).forEach(d=>{const c=d.cloneNode(true);c.querySelectorAll('[id]').forEach(e=>e.id='at_'+e.id);host.appendChild(c)});
 const ALL='ind,huf,aop,ajp,firm,dom,for,coop,loc';
 const g1=host.querySelector('details.acc .g2');g1.insertAdjacentHTML('beforeend','<label data-for="'+ALL+'">Tax regime to use<select id="at_sel"></select></label>');
 document.getElementById('at_sel').innerHTML='<option value="-1">Lowest tax (recommended)</option>';const bz=document.getElementById('at_biz').closest('.g2');bz.insertAdjacentHTML('beforeend','<label class="chk" data-for="ind,huf,firm"><input type="checkbox" id="at_pre"> I declare this business income under the presumptive scheme (44AD / 44ADA)</label>');
 host.insertAdjacentHTML('beforeend','<details class="acc" data-for="'+ALL+'"><summary>8. TDS and TCS for the year</summary><div class="g2"><label>TDS and TCS expected for the year (&#8377;)<input id="at_paid" type="number" min="0" inputmode="decimal" placeholder="0"><small>Tax already deducted at source on salary, interest, rent etc.</small></label></div></details><details class="acc" data-for="'+ALL+'"><summary>9. Advance tax already paid</summary><div class="g2"><label>Paid from 1 April to 15 June (&#8377;)<input id="at_p1" type="number" min="0" inputmode="decimal" placeholder="0"></label><label>Paid from 16 June to 15 September (&#8377;)<input id="at_p2" type="number" min="0" inputmode="decimal" placeholder="0"></label><label>Paid from 16 September to 15 December (&#8377;)<input id="at_p3" type="number" min="0" inputmode="decimal" placeholder="0"></label><label>Paid from 16 December to 31 March (&#8377;)<input id="at_p4" type="number" min="0" inputmode="decimal" placeholder="0"></label><label>Months to pay the balance after 31 March (for 234B)<input id="at_m" type="number" min="0" max="12" inputmode="numeric" placeholder="e.g. 4"><small>From 1 April 2027 to the day you pay any balance tax. Optional.</small></label></div></details>');
 const $=id=>document.getElementById(id),gv=id=>{const e=$('at_'+id);return e&&!e.closest('.hide')?(+e.value||0):0},gc=id=>{const e=$('at_'+id);return !!(e&&!e.closest('.hide')&&e.checked)};
 const DATES=[['15 June 2026',15,new Date(2026,5,15),12,3],['15 September 2026',45,new Date(2026,8,15),36,3],['15 December 2026',75,new Date(2026,11,15),null,3],['15 March 2027',100,new Date(2027,2,15),null,1]];
 let selName='';
 function readP(){const tp=$('at_tp').value,P={tp};['sal','basic','hraRecv','rent','otherEx','pt','rent2','mun','hpInt','selfInt','biz','stcg111','l112a','lOth','stcgOth','intSav','intFD','div','othInc','win','vda','agri','d80c','d1b','d2','dself','dpar','d80e','d80g','dOth'].forEach(k=>P[k]=gv(k));
  P.res=$('at_res').value=='r';P.age=+$('at_age').value;P.metro=$('at_metro').value=='m';P.parsen=gc('parsen');P.mmr=tp=='aop'&&($('at_ashare').value=='i'||$('at_amem').value=='y');P.turnHi=$('at_dturn').value=='hi';P.bab=gc('dbab');P.bae=gc('cbae');P.book=gv('dbook');return P}
 function calc(){const tp=$('at_tp').value;root.querySelectorAll('[data-for]').forEach(e=>e.classList.toggle('hide',!e.dataset.for.split(',').includes(tp)));
  const out=$('at_out'),P=readP(),inc=Math.abs(P.sal)+Math.abs(P.rent2)+Math.abs(P.biz)+P.stcg111+P.l112a+P.lOth+P.stcgOth+P.intSav+P.intFD+P.div+P.othInc+P.win+P.vda;
  if(!inc){out.innerHTML='<h3>Your result</h3><p style="margin-top:1rem;color:#8ea3bb">Enter your income to see the advance tax and the due dates.</p>';return}
  const sc=scen(P);let best=0;sc.forEach((s,i)=>{if(s.r.total<sc[best].r.total)best=i});
  const sel=$('at_sel');const keep=selName;sel.innerHTML='<option value="-1">Lowest tax ('+sc[best].name+')</option>'+sc.map((s,i)=>'<option value="'+i+'">'+s.name+'</option>').join('');if(sc.some((s,i)=>String(i)===keep))sel.value=keep;else sel.value='-1';selName=sel.value;
  const idx=sel.value=='-1'?best:+sel.value,s=sc[idx],total=s.r.total,tds=gv('paid'),net=Math.max(0,total-tds);
  const pre=gc('pre'),hasBiz=P.biz!==0||pre,senior=P.tp=='ind'&&P.res&&P.age>=1&&!hasBiz,need=net>=1e4&&!senior;
  const per=[gv('p1'),gv('p2'),gv('p3'),gv('p4')],cum=[];per.reduce((a,v,i)=>{cum[i]=a+v;return a+v},0);
  const sched=pre?[DATES[3]]:DATES,now=new Date();now.setHours(0,0,0,0);
  let rows='',i234c=0,detail='';
  sched.forEach(d=>{const k=DATES.indexOf(d),target=net*d[1]/100,paidTo=cum[k],due=Math.max(0,target-(k?cum[k-1]:0)),state=d[2]<now?' (date passed)':'';
   rows+=`<div class="rw"><span>By ${d[0]}${state}<br><small style="color:#8ea3bb">${pre&&k==3?'Single instalment':d[1]+'% of the tax, cumulative'}</small></span><b style="font-weight:600">${need?RR(target):'Nil'}</b></div>`;
   if(need){const thr=d[3]!=null?net*d[3]/100:target,short=Math.max(0,target-paidTo),exempt=d[3]!=null&&paidTo>=thr,it=exempt?0:short*.01*d[4];i234c+=it;if(per.some(v=>v>0)||true)detail+=`<div class="rw"><span>Paid by ${d[0].replace(' 202',' 202')}: ${RR(paidTo)}<br><small style="color:#8ea3bb">Shortfall ${RR(exempt?0:short)}, interest for ${d[4]} month${d[4]>1?'s':''}</small></span><b style="font-weight:400">${RR(it)}</b></div>`}});
  const adv=cum[3],m=gv('m'),s234b=need&&adv<.9*net?(net-adv):0,i234b=s234b&&m?s234b*.01*m:0;
  const nextD=sched.find(d=>d[2]>=now),nxt=nextD?'<div class="rw"><span>Next due date</span><b style="font-weight:600">'+nextD[0]+' ('+Math.round((nextD[2]-now)/864e5)+' days)</b></div>':'<div class="rw"><span>Next due date</span><b style="font-weight:400">All dates for this tax year have passed</b></div>';
  const msg=senior?'You are a resident senior citizen with no business income, so advance tax is not required.':need?'Advance tax is required because the tax after TDS and TCS is '+RR(net)+', which is Rs 10,000 or more.':'Advance tax is not required, since the tax after TDS and TCS is below Rs 10,000.';
  out.innerHTML=`<h3>Advance tax, tax year 2026-27</h3><div class="big2" style="margin:.8rem 0">${senior||!need?'Nil':RR(net)}</div><p style="color:#a9bbd0;margin-bottom:1.2rem">${msg}</p>
  <div class="rw"><span>Estimated total tax (${s.name})</span><b style="font-weight:400">${RR(total)}</b></div><div class="rw"><span>Less: TDS and TCS</span><b style="font-weight:400">${RR(Math.min(tds,total))}</b></div><div class="rw"><span>Net tax payable in advance</span><b style="font-weight:600">${RR(net)}</b></div>
  <h3 style="font-size:1.05rem;margin:1.2rem 0 .4rem">Instalment schedule</h3>${rows}${nxt}
  ${need?`<h3 style="font-size:1.05rem;margin:1.2rem 0 .4rem">Interest if instalments are short</h3>${detail}<div class="rw"><span>Interest for deferment (section 425, earlier 234C)</span><b style="font-weight:600">${RR(i234c)}</b></div><div class="rw"><span>Interest for short payment (section 424, earlier 234B)${s234b?'<br><small style="color:#8ea3bb">Advance tax paid is below 90%. 1% a month on '+RR(s234b)+(m?'':', about '+RR(s234b*.01)+' a month')+'</small>':'<br><small style="color:#8ea3bb">Advance tax paid is 90% or more, or not required</small>'}</span><b style="font-weight:600">${m?RR(i234b):(s234b?'Enter months':RR(0))}</b></div>`:''}
  <p style="color:#8ea3bb;font-size:.85rem;margin-top:1rem">Presumptive taxpayers (44AD, 44ADA) pay 100% in one instalment by 15 March. Payments made by 31 March count as advance tax.</p>
  <a class="btn" style="margin-top:1.2rem" target="_blank" rel="noopener" href="${wl('Hello Knowza and Company, I used the advance tax calculator (net tax '+RR(net)+') and need help with paying advance tax.')}">Get help with advance tax</a>`}
 root.addEventListener('input',calc);root.addEventListener('change',e=>{if(e.target.id=='at_sel')selName=e.target.value;if(e.target.id=='at_tp')selName='';calc()});calc();
 window.__adv={calc};
})();
