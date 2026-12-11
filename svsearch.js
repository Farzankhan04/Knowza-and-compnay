/* Fuzzy search for the services page */
(function(){
const grid=document.querySelector('[data-sv="all"]'),box=document.getElementById('sq');if(!grid||!box)return;
const cards=[...grid.querySelectorAll('a.sc')];
const KW={'gst-registration-returns':'gst gstin gstr goods and services tax tax registration gst number gst return gst filing 3b gstr1 gstr3b invoice input tax credit itc e-way',
'income-tax-returns-refunds':'itr income tax tax return return filing refund tds refund tax filing salary form 16 capital gains e-filing efiling 26as ais',
'digital-signature-class-3-combo':'dsc digital signature class 3 token esign e-sign usb token tender e tender signing certificate encryption',
'private-ltd-company-incorporation':'company private limited pvt ltd pvt incorporation roc mca company registration firm registration opc one person company cin director shares',
'partnership-llp-registration':'partnership llp limited liability partnership deed partnership deed firm partners',
'society-trust-ngo-registrations':'society trust ngo non profit charity section 8 12a 80g charitable foundation association',
'msme-udyam-registration':'msme udyam udyog aadhar aadhaar small business sme loan subsidy registration certificate',
'iso-9001-2026-certification':'iso 9001 quality certification certificate quality management qms tender standard',
'ngo-darpan-csr-registration':'ngo darpan darpan csr csr-1 csr registration grants funding niti aayog',
'start-up-india-registration':'startup start up start-up dpiit recognition innovation funding tax exemption',
'import-export-license-iec-code':'iec import export importer exporter code dgft license licence trade foreign trade',
'shop-establishment-registration':'shop act shop establishment shops and establishment trade licence labour gumasta commercial',
'pf-esi-registration-filing':'pf esi epf esic provident fund employee employees payroll labour law uan',
'fssai-registration-annual-return':'fssai food food licence food license restaurant cloud kitchen caterer annual return d1 bakery sweets',
'proprietorship-firm-registration':'proprietorship sole proprietor sole proprietorship individual business single owner small shop',
'accounting-bookkeeping-services':'accounting accounts bookkeeping book keeping books tally ledger balance sheet profit and loss reconciliation mis'};
const tok=s=>String(s).toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean);
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=[],c=[];for(let j=0;j<=n;j++)p[j]=j;for(let i=1;i<=m;i++){c=[i];for(let j=1;j<=n;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));if(i>1&&j>1&&a[i-1]==b[j-2]&&a[i-2]==b[j-1])c[j]=Math.min(c[j],(p[j-2]||0)+1)}p=c}return p[n]}
function ts(q,t){if(q===t)return 1;if(t.startsWith(q))return q.length>1?.92:0;if(q.length>=3&&t.includes(q))return .78;if(q.length>=3){const k=q.length<=5?1:2,d=Math.min(lev(q,t),lev(q,t.slice(0,q.length)));if(d<=k)return Math.max(.55,.72-d*.1)}return 0}
const docs=cards.map(c=>{const h=c.getAttribute('href').replace('.html','');return{el:c,t:tok(c.querySelector('h3').textContent),k:tok(KW[h]||''),d:tok(c.querySelector('p').textContent+' '+c.querySelector('b').textContent)}});
const best=(q,arr)=>arr.reduce((m,t)=>Math.max(m,ts(q,t)),0);
function score(qs,d){let tot=0,all=true,any=false;qs.forEach(q=>{const a=Math.max(best(q,d.t)*1.0,best(q,d.k)*.85,best(q,d.d)*.55);if(a>=.5)any=true;else all=false;tot+=a});return{tot,all,any}}
const st=document.getElementById('sc'),ne=document.getElementById('sn'),cl=document.getElementById('sx');
function run(){const raw=box.value.trim();cl.hidden=!raw;ne.hidden=true;
 if(!raw){docs.forEach(d=>{d.el.hidden=false;d.el.style.order=''});st.textContent='';return}
 const qs=tok(raw);const sc=docs.map(d=>({d,s:score(qs,d)}));let hit=sc.filter(x=>x.s.all),relaxed=false;
 if(!hit.length){hit=sc.filter(x=>x.s.any);relaxed=true}
 hit.sort((a,b)=>b.s.tot-a.s.tot);const show=new Set(hit.map(x=>x.d));
 docs.forEach(d=>{const on=show.has(d);d.el.hidden=!on;if(on)d.el.classList.add('in')});hit.forEach((x,i)=>x.d.el.style.order=i);
 if(!hit.length){st.textContent='No service found for "'+raw+'".';ne.hidden=false;ne.querySelector('a').href='https://wa.me/919220848705?text='+encodeURIComponent('Hello Knowza and Company, I am looking for: '+raw);return}
 st.textContent=(relaxed?'Closest matches: ':'')+hit.length+(hit.length>1?' services':' service')+' found for "'+raw+'"'}
let tm;box.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(run,70)});
cl.onclick=()=>{box.value='';run();box.focus()};
document.querySelectorAll('.sch button').forEach(b=>b.onclick=()=>{box.value=b.dataset.q;run();box.focus()});
addEventListener('keydown',e=>{if(e.key=='/'&&document.activeElement!==box&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();box.focus()}else if(e.key=='Escape'&&document.activeElement===box&&box.value){box.value='';run()}});
const qp=new URLSearchParams(location.search).get('q');if(qp){box.value=qp;run()}
window.__sv={run};
})();
