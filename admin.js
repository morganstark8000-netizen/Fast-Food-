const IMG={pizza:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80',burger:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',patties:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',bhelpuri:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80',icecream:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80',kurkure:'https://images.unsplash.com/photo-1621806708923-525b9b8a8c8e?w=400&q=80',chips:'https://images.unsplash.com/photo-1566478989037-7f4d2b0f080b?w=400&q=80',drink:'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80',toffee:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80'};
const FALLBACK='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80';
const ITEMS=[
{id:'p1',cat:'pizza',name:'Cheese Pizza',desc:'Classic cheese overload',price:180,img:IMG.pizza,pages:['menu']},{id:'p2',cat:'pizza',name:'Veggie Pizza',desc:'Fresh vegetables & cheese',price:200,img:IMG.pizza,pages:['menu']},{id:'p3',cat:'pizza',name:'Paneer Pizza',desc:'Spicy paneer chunks',price:220,img:IMG.pizza,pages:['menu']},{id:'p4',cat:'pizza',name:'Margherita Pizza',desc:'Classic tomato & basil',price:160,img:IMG.pizza,pages:['menu']},
{id:'b1',cat:'burger',name:'Classic Burger',desc:'Veg patty classic sauce',price:99,img:IMG.burger,pages:['menu']},{id:'b2',cat:'burger',name:'Cheese Burger',desc:'Double cheese patty',price:120,img:IMG.burger,pages:['menu']},{id:'b3',cat:'burger',name:'Paneer Burger',desc:'Spicy paneer patty',price:130,img:IMG.burger,pages:['menu']},{id:'b4',cat:'burger',name:'Aloo Tikki Burger',desc:'Crispy aloo tikki',price:80,img:IMG.burger,pages:['menu']},
{id:'pt1',cat:'patties',name:'Triangle Patties',desc:'Classic crispy triangle',price:60,img:IMG.patties,pages:['menu']},{id:'pt2',cat:'patties',name:'Crispy Patties',desc:'Extra crunchy coating',price:70,img:IMG.patties,pages:['menu']},{id:'pt3',cat:'patties',name:'Aloo Matar Patties',desc:'Spicy aloo matar filling',price:65,img:IMG.patties,pages:['menu']},{id:'pt4',cat:'patties',name:'Paneer Patties',desc:'Creamy paneer filling',price:75,img:IMG.patties,pages:['menu']},
{id:'bh1',cat:'bhelpuri',name:'Classic Bhelpuri',desc:'Traditional puffed rice',price:50,img:IMG.bhelpuri,pages:['menu','snacks']},{id:'bh2',cat:'bhelpuri',name:'Sev Bhelpuri',desc:'Extra crunchy sev',price:55,img:IMG.bhelpuri,pages:['menu','snacks']},{id:'bh3',cat:'bhelpuri',name:'Dahi Bhelpuri',desc:'Creamy yogurt topping',price:60,img:IMG.bhelpuri,pages:['menu','snacks']},{id:'bh4',cat:'bhelpuri',name:'Spicy Bhelpuri',desc:'Extra green chutney',price:55,img:IMG.bhelpuri,pages:['menu','snacks']},
{id:'ic1',cat:'icecream',name:'Vanilla Cup',desc:'Classic vanilla flavor',price:70,img:IMG.icecream,pages:['menu']},{id:'ic2',cat:'icecream',name:'Chocolate Cone',desc:'Rich chocolate in cone',price:80,img:IMG.icecream,pages:['menu']},{id:'ic3',cat:'icecream',name:'Butterscotch',desc:'Crunchy butterscotch chips',price:75,img:IMG.icecream,pages:['menu']},{id:'ic4',cat:'icecream',name:'Kulfi',desc:'Traditional Indian kulfi',price:60,img:IMG.icecream,pages:['menu']},
{id:'k1',cat:'kurkure',name:'Curly Kurkure',desc:'Spicy curly',price:20,img:IMG.kurkure,pages:['snacks']},{id:'k2',cat:'kurkure',name:'Grill Kurkure',desc:'Smoky grill',price:20,img:IMG.kurkure,pages:['snacks']},{id:'k3',cat:'kurkure',name:'Tampta Kurkure',desc:'Extra tangy',price:20,img:IMG.kurkure,pages:['snacks']},{id:'k4',cat:'kurkure',name:'Angaar Kurkure',desc:'Fiery hot',price:25,img:IMG.kurkure,pages:['snacks']},{id:'k5',cat:'kurkure',name:'Masala Kurkure',desc:'Desi masala',price:20,img:IMG.kurkure,pages:['snacks']},{id:'k6',cat:'kurkure',name:'Cheese Kurkure',desc:'Cheesy crunch',price:25,img:IMG.kurkure,pages:['snacks']},
{id:'c1',cat:'chips',name:'Aloo Chips',desc:'Salted potato',price:20,img:IMG.chips,pages:['snacks']},{id:'c2',cat:'chips',name:'Masala Chips',desc:'Spiced mix',price:20,img:IMG.chips,pages:['snacks']},{id:'c3',cat:'chips',name:'Tomato Chips',desc:'Tangy tomato',price:20,img:IMG.chips,pages:['snacks']},{id:'c4',cat:'chips',name:'Banana Chips',desc:'Crispy banana',price:25,img:IMG.chips,pages:['snacks']},{id:'c5',cat:'chips',name:'Paneer Chips',desc:'Paneer crunch',price:30,img:IMG.chips,pages:['snacks']},{id:'c6',cat:'chips',name:'Chilli Chips',desc:'Hot chilli',price:20,img:IMG.chips,pages:['snacks']},
{id:'d1',cat:'drink',name:'Cola',desc:'Chilled cola',price:40,img:IMG.drink,pages:['snacks']},{id:'d2',cat:'drink',name:'Lemon Soda',desc:'Fresh lemon fizz',price:35,img:IMG.drink,pages:['snacks']},{id:'d3',cat:'drink',name:'Orange Soda',desc:'Orange fizz',price:35,img:IMG.drink,pages:['snacks']},{id:'d4',cat:'drink',name:'Mango Drink',desc:'Sweet mango',price:45,img:IMG.drink,pages:['snacks']},{id:'d5',cat:'drink',name:'Mineral Water',desc:'1L bottled',price:20,img:IMG.drink,pages:['snacks']},
{id:'t1',cat:'toffee',name:'Milk Toffee',desc:'Creamy milk toffee',price:10,img:IMG.toffee,pages:['snacks']},{id:'t2',cat:'toffee',name:'Choco Toffee',desc:'Chocolate toffee',price:10,img:IMG.toffee,pages:['snacks']},{id:'t3',cat:'toffee',name:'Butter Biscuit',desc:'Crunchy butter biscuit',price:20,img:IMG.toffee,pages:['snacks']},{id:'t4',cat:'toffee',name:'Choco Biscuit',desc:'Chocolate biscuit',price:25,img:IMG.toffee,pages:['snacks']}
];
const CATS={pizza:'Pizza',burger:'Burger',patties:'Patties',bhelpuri:'Bhelpuri',icecream:'Ice Cream',kurkure:'Kurkure',chips:'Chips',drink:'Cold Drinks',toffee:'Toffee & Biscuit'};
const STATUSES=['Placed','Accepted','Preparing','Out for Delivery','Delivered'];
const RIDERS=[{name:'Rahul Kumar',phone:'9876500011',vehicle:'Bike • UP85 AB 1234',rating:4.8},{name:'Amit Sharma',phone:'9876500022',vehicle:'Scooter • UP85 CD 5678',rating:4.9},{name:'Vijay Singh',phone:'9876500033',vehicle:'Bike • UP85 EF 9012',rating:4.7}];
const LS={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const money=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const catalog=()=>{const ov=LS.get('ov',{}),cu=LS.get('customItems',[]);return [...ITEMS,...cu].filter(i=>!(ov[i.id]&&ov[i.id].deleted)).map(i=>({...i,price:(ov[i.id]&&ov[i.id].price!=null)?ov[i.id].price:i.price,img:(ov[i.id]&&ov[i.id].img)||i.img,stock:(ov[i.id]&&ov[i.id].stock)||'in'}));};
const orders=()=>LS.get('orders',[]);
const setOrders=o=>{LS.set('orders',o);$('#navOrders').textContent=o.filter(x=>x.status!=='Delivered'&&x.status!=='Cancelled').length;};
const ledger=()=>LS.get('pointsLedger',[]);
const pointsFor=s=>s>=1000?20:s>=500?2:s>=200?1:0;
const grantsFor=ph=>ledger().filter(l=>l.phone===ph).reduce((s,l)=>s+l.pts,0);
const badge=s=>({'Placed':'b-placed','Accepted':'b-accepted','Preparing':'b-preparing','Out for Delivery':'b-out','Delivered':'b-delivered','Cancelled':'b-cancelled'}[s]||'b-placed');
const age=o=>{const t=o.ts||new Date(o.date).getTime()||Date.now();const m=Math.max(0,Math.round((Date.now()-t)/60000));return m<60?m+'m ago':Math.round(m/60)+'h ago';};
function toast(msg,type='ok'){const t=document.createElement('div');t.className='toast '+type;t.innerHTML=`<i class="fa-solid ${type==='err'?'fa-circle-exclamation':type==='info'?'fa-circle-info':'fa-circle-check'}"></i>${esc(msg)}`;$('#toasts').appendChild(t);setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(40px)';t.style.transition='.3s';setTimeout(()=>t.remove(),300)},2600);}
function fileToDataURL(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const max=700;let w=im.width,h=im.height;const s=Math.min(1,max/Math.max(w,h));w=Math.round(w*s);h=Math.round(h*s);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);cb(c.toDataURL('image/jpeg',.82));};im.src=r.result;};r.readAsDataURL(file);}
const settings=()=>LS.get('settings',{shop:'Ram Ji Fast Food',address:'Radha Krishna Puram, Shikohabad 283135',phone:'+91 98765 43210',open:'1:30 PM',close:'9:20 PM',radius:5,minOrder:0,cod:true,insta:'bhakti_saaagar',wa:'919876543210'});
function shopOpen(){const s=settings();const now=new Date();const parse=t=>{const m=t.match(/(\d+):(\d+)\s*(AM|PM)/i);if(!m)return null;let h=+m[1]%12;if(/pm/i.test(m[3]))h+=12;return h*60+ +m[2];};const o=parse(s.open),c=parse(s.close);if(o==null||c==null)return true;const n=now.getHours()*60+now.getMinutes();return n>=o&&n<=c;}
setInterval(()=>{const d=new Date();$('#clock').textContent=d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});const st=$('#shopStatus');const open=shopOpen();st.classList.toggle('closed',!open);st.innerHTML=`<i></i> Shop ${open?'Open':'Closed'}`;},1000);

const KEY='cmFtamkxMjM=';
function unlocked(){return localStorage.getItem('adminSession')==='1'}
function showApp(){$('#gate').hidden=true;$('#app').hidden=false;route();}
$('#eye').addEventListener('click',()=>{const p=$('#pw');p.type=p.type==='password'?'text':'password';$('#eye').innerHTML=p.type==='password'?'<i class="fa-solid fa-eye"></i>':'<i class="fa-solid fa-eye-slash"></i>';});
function tryUnlock(){if(btoa($('#pw').value)===KEY){localStorage.setItem('adminSession','1');$('#gateErr').textContent='';showApp();toast('Welcome back, Admin!');}else{$('#gateErr').textContent='Galat password. Dobara try karo.';$('#pw').value='';$('#pw').focus();}}
$('#unlock').addEventListener('click',tryUnlock);
$('#pw').addEventListener('keydown',e=>{if(e.key==='Enter')tryUnlock()});
$('#logout').addEventListener('click',()=>{localStorage.removeItem('adminSession');location.reload();});
$('#menuToggle').addEventListener('click',()=>$('#side').classList.toggle('open'));

const TITLES={dashboard:['Dashboard','Overview of your shop'],orders:['Orders','Manage & track every order'],menu:['Menu & Stock','Items, pricing and availability'],reports:['Reports','Auto-calculated from real orders'],settings:['Settings','Shop info, delivery & socials']};
function route(){const v=(location.hash||'#dashboard').slice(1).split('?')[0];const view=TITLES[v]?v:'dashboard';
document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav===view));
$('#pageTitle').textContent=TITLES[view][0];$('#pageSub').textContent=TITLES[view][1];$('#side').classList.remove('open');
$('#navOrders').textContent=orders().filter(x=>x.status!=='Delivered'&&x.status!=='Cancelled').length;
const c=$('#content');c.innerHTML='';void c.offsetWidth;
({dashboard:vDashboard,orders:vOrders,menu:vMenu,reports:vReports,settings:vSettings})[view]();}
window.addEventListener('hashchange',route);

function dayKey(t){return new Date(t).toDateString();}
function vDashboard(){
const os=orders(),cat=catalog();const live=os.filter(o=>o.status!=='Cancelled');
const rev=live.reduce((s,o)=>s+o.total,0);const pend=os.filter(o=>o.status!=='Delivered'&&o.status!=='Cancelled').length;
const tk=dayKey(Date.now()),yk=dayKey(Date.now()-864e5);
const tod=live.filter(o=>dayKey(o.ts||o.date)===tk),yes=live.filter(o=>dayKey(o.ts||o.date)===yk);
const dRev=tod.reduce((s,o)=>s+o.total,0)-yes.reduce((s,o)=>s+o.total,0);
const low=cat.filter(i=>i.stock==='out');const recent=os.slice(0,6);
$('#content').innerHTML=`
${low.length?`<div class="alert warn"><i class="fa-solid fa-triangle-exclamation"></i> ${low.length} item(s) out of stock: ${low.slice(0,4).map(i=>esc(i.name)).join(', ')}${low.length>4?'…':''} <a href="#menu" style="margin-left:auto;text-decoration:underline">Fix now</a></div>`:''}
<div class="stats">
<a class="stat c-orange" href="#orders"><div class="ic"><i class="fa-solid fa-receipt"></i></div><b>${os.length}</b><span>All Orders</span><small>${tod.length} today <span class="delta ${tod.length>=yes.length?'up':'down'}">${tod.length>=yes.length?'▲':'▼'} vs kal</span></small></a>
<a class="stat c-green" href="#reports"><div class="ic"><i class="fa-solid fa-indian-rupee-sign"></i></div><b>${money(rev)}</b><span>Revenue</span><small>${money(tod.reduce((s,o)=>s+o.total,0))} today <span class="delta ${dRev>=0?'up':'down'}">${dRev>=0?'▲':'▼'} ${money(Math.abs(dRev))}</span></small></a>
<a class="stat c-blue" href="#orders"><div class="ic"><i class="fa-solid fa-motorcycle"></i></div><b>${pend}</b><span>Delivery</span><small>pending orders</small></a>
<a class="stat c-amber" href="#menu"><div class="ic"><i class="fa-solid fa-boxes-stacked"></i></div><b>${cat.length}</b><span>Menu Items</span><small>${low.length} out of stock</small></a>
<a class="stat c-purple" href="#reports"><div class="ic"><i class="fa-solid fa-star"></i></div><b>${250+live.reduce((s,o)=>s+pointsFor(o.total),0)+ledger().reduce((s,l)=>s+l.pts,0)}</b><span>Loyalty Points</span><small>auto + admin grants</small></a>
</div>
<div class="grid-2">
<div class="panel"><div class="panel-head"><h3>Revenue • last 7 days</h3><div class="sp"><a class="btn ghost sm" href="#reports">Full report</a></div></div><div class="panel-body">${chartSVG(live)}</div></div>
<div class="panel"><div class="panel-head"><h3>Order status</h3></div><div class="panel-body"><div class="bars">${STATUSES.map(s=>{const n=os.filter(o=>o.status===s).length;const max=Math.max(1,...STATUSES.map(x=>os.filter(o=>o.status===x).length));return `<div class="bar-row"><span>${s}</span><div class="bar-track"><div class="bar-fill" style="width:${n/max*100}%"></div></div><b>${n}</b></div>`}).join('')}</div></div></div>
</div>
<div class="panel"><div class="panel-head"><h3>Recent orders</h3><div class="sp"><a class="btn ghost sm" href="#orders">View all</a></div></div>
${recent.length?`<div class="tbl-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Age</th><th>Status</th></tr></thead><tbody>${recent.map(o=>`<tr class="rowlink" data-open="${esc(o.id)}"><td><b class="money">${esc(o.id)}</b><div class="muted">${esc(o.date)}</div></td><td>${esc(o.name)}<div class="muted">${esc(o.phone)}</div></td><td class="money">${money(o.total)}</td><td class="muted">${age(o)}</td><td><span class="badge ${badge(o.status)}">${esc(o.status)}</span></td></tr>`).join('')}</tbody></table></div>`:`<div class="empty"><i class="fa-solid fa-receipt"></i>No orders yet. Place one from the website.</div>`}</div>`;
bindRowOpen();}
function chartSVG(os){const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);return{label:d.toLocaleDateString('en-IN',{weekday:'short'}),key:d.toDateString(),v:0}});
os.forEach(o=>{const k=dayKey(o.ts||o.date);const d=days.find(x=>x.key===k);if(d)d.v+=o.total});
const max=Math.max(100,...days.map(d=>d.v));const W=560,H=190,P=28;
const pts=days.map((d,i)=>[P+i*(W-2*P)/6,H-P-(d.v/max)*(H-2*P-14)]);
const line=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
const area=line+` L ${pts[6][0]} ${H-P} L ${pts[0][0]} ${H-P} Z`;
return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D94A0A" stop-opacity=".35"/><stop offset="1" stop-color="#FFB300" stop-opacity="0"/></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D94A0A"/><stop offset="1" stop-color="#FFB300"/></linearGradient></defs>
${[0,.25,.5,.75,1].map(t=>`<line x1="${P}" x2="${W-P}" y1="${H-P-t*(H-2*P-14)}" y2="${H-P-t*(H-2*P-14)}" stroke="#F0E0D0"/>`).join('')}
<path d="${area}" fill="url(#ga)"/><path d="${line}" fill="none" stroke="url(#gl)" stroke-width="3" stroke-linecap="round"/>
${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#fff" stroke="#D94A0A" stroke-width="2.5"/><text x="${p[0]}" y="${H-8}" text-anchor="middle" font-size="10" fill="#A1887F" font-family="Poppins">${days[i].label}</text>${days[i].v?`<text x="${p[0]}" y="${p[1]-10}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6D4C41" font-family="Poppins">₹${days[i].v}</text>`:''}`).join('')}</svg>
<div class="legend"><span><i style="background:linear-gradient(90deg,#D94A0A,#FFB300)"></i>Daily revenue</span><span>Peak ${money(max)}</span></div>`;}

let oFilter='all',oSort='new',oQ='';
function vOrders(){$('#content').innerHTML=`
<div class="panel"><div class="pipe" id="pipe"></div>
<div class="panel-head"><div class="search"><i class="fa-solid fa-magnifying-glass"></i><input id="oq" placeholder="Search ID, name or phone…" value="${esc(oQ)}"></div>
<select class="filter" id="os"><option value="new" ${oSort==='new'?'selected':''}>Newest</option><option value="old" ${oSort==='old'?'selected':''}>Oldest</option><option value="high" ${oSort==='high'?'selected':''}>Amount ↑</option><option value="low" ${oSort==='low'?'selected':''}>Amount ↓</option></select>
<div class="sp"><button class="btn ghost sm" id="oexp"><i class="fa-solid fa-file-csv"></i> Export</button></div></div><div id="olist"></div></div>`;
$('#oq').addEventListener('input',e=>{oQ=e.target.value;drawOrders()});
$('#os').addEventListener('change',e=>{oSort=e.target.value;drawOrders()});
$('#oexp').addEventListener('click',exportCSV);drawPipe();drawOrders();}
function drawPipe(){const os=orders();$('#pipe').innerHTML=[['all','All'],...STATUSES.map(s=>[s,s]),['Cancelled','Cancelled']].map(([v,l])=>`<button data-pf="${v}" class="${oFilter===v?'on':''}">${l} <b>${v==='all'?os.length:os.filter(o=>o.status===v).length}</b></button>`).join('');
document.querySelectorAll('[data-pf]').forEach(b=>b.addEventListener('click',()=>{oFilter=b.dataset.pf;drawPipe();drawOrders();}));}
function filteredOrders(){let l=orders();if(oFilter!=='all')l=l.filter(o=>o.status===oFilter);
if(oQ.trim()){const q=oQ.toLowerCase();l=l.filter(o=>o.id.toLowerCase().includes(q)||o.name.toLowerCase().includes(q)||o.phone.includes(q));}
const t=o=>o.ts||new Date(o.date).getTime()||0;
if(oSort==='new')l=[...l].sort((a,b)=>t(b)-t(a));if(oSort==='old')l=[...l].sort((a,b)=>t(a)-t(b));if(oSort==='high')l=[...l].sort((a,b)=>b.total-a.total);if(oSort==='low')l=[...l].sort((a,b)=>a.total-b.total);return l;}
function drawOrders(){const l=filteredOrders();
$('#olist').innerHTML=l.length?`<div class="tbl-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Age</th><th>Status</th><th>Quick</th><th>Update</th></tr></thead><tbody>
${l.map(o=>{const i=STATUSES.indexOf(o.status);const nxt=STATUSES[i+1];return `<tr><td class="rowlink" data-open="${esc(o.id)}"><b class="money">${esc(o.id)}</b><div class="muted">${esc(o.date)}</div></td><td>${esc(o.name)}<div class="muted">${esc(o.phone)}</div></td><td>${o.items.reduce((s,x)=>s+x.qty,0)}<div class="muted">${o.items.length} types</div></td><td class="money">${money(o.total)}</td><td class="muted">${age(o)}</td><td><span class="badge ${badge(o.status)}">${esc(o.status)}</span></td><td>${nxt&&o.status!=='Cancelled'?`<button class="btn green sm" data-adv="${esc(o.id)}"><i class="fa-solid fa-forward"></i> ${nxt.split(' ')[0]}</button>`:'—'}</td><td><select class="filter stsel" data-id="${esc(o.id)}">${[...STATUSES,'Cancelled'].map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select></td></tr>`}).join('')}
</tbody></table></div>`:`<div class="empty"><i class="fa-solid fa-filter-circle-xmark"></i>No orders match this filter.</div>`;
document.querySelectorAll('.stsel').forEach(s=>s.addEventListener('change',()=>{const os=orders();const o=os.find(x=>x.id===s.dataset.id);if(o){o.status=s.value;setOrders(os);toast(o.id+' → '+s.value);drawPipe();drawOrders();}}));
document.querySelectorAll('[data-adv]').forEach(b=>b.addEventListener('click',()=>{const os=orders();const o=os.find(x=>x.id===b.dataset.adv);const i=STATUSES.indexOf(o.status);if(i>=0&&i<STATUSES.length-1){o.status=STATUSES[i+1];setOrders(os);toast(o.id+' → '+o.status);drawPipe();drawOrders();}}));
bindRowOpen();}
function exportCSV(){const l=filteredOrders();const rows=[['Order ID','Date','Customer','Phone','Address','Pincode','Slot','Items','Total','Status','Rider']];
l.forEach(o=>rows.push([o.id,o.date,o.name,o.phone,o.address,o.pin,o.slot,o.items.map(i=>i.name+' x'+i.qty).join(' | '),o.total,o.status,o.rider?o.rider.name:'']));
const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='ramji-orders.csv';a.click();URL.revokeObjectURL(a.href);toast('CSV exported ('+l.length+')');}
function bindRowOpen(){document.querySelectorAll('[data-open]').forEach(el=>el.addEventListener('click',e=>{if(e.target.closest('select,button'))return;openOrder(el.dataset.open)}));}
function openOrder(id){const o=orders().find(x=>x.id===id);if(!o)return;const idx=STATUSES.indexOf(o.status);
$('#drawerTitle').textContent='Order '+o.id;
$('#drawerBody').innerHTML=`<span class="badge ${badge(o.status)}" style="margin-bottom:14px">${esc(o.status)}</span>
<div class="tl">${STATUSES.map((s,i)=>`<div class="tl-step ${o.status==='Cancelled'?'':i<idx?'done':i===idx?'now':''}"><div class="tl-dot"><i class="fa-solid ${i<idx?'fa-check':i===idx?'fa-circle-dot':'fa-minus'}"></i></div><div class="tl-txt"><b>${s}</b><small>${i<=idx&&o.status!=='Cancelled'?'completed':'pending'}</small></div></div>`).join('')}</div>
<div class="field"><label>Update status</label><select id="dStatus">${[...STATUSES,'Cancelled'].map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select></div>
<dl class="kv"><dt>Customer</dt><dd>${esc(o.name)}</dd><dt>Phone</dt><dd>${esc(o.phone)}</dd><dt>Address</dt><dd>${esc(o.address)}</dd><dt>Pincode</dt><dd>${esc(o.pin)}</dd><dt>Slot</dt><dd>${esc(o.slot)}</dd><dt>Placed</dt><dd>${esc(o.date)} (${age(o)})</dd><dt>Payment</dt><dd>COD</dd></dl>
<h4 style="margin:6px 0 8px;font-size:.9rem">Items</h4>
${o.items.map(i=>`<div class="itemline"><img class="thumb" src="${i.img}" onerror="this.onerror=null;this.src='${FALLBACK}'"><div class="g"><b>${esc(i.name)}</b><small>₹${i.price} × ${i.qty}</small></div><b class="money">${money(i.price*i.qty)}</b></div>`).join('')}
<div class="kv" style="margin-top:14px"><dt style="font-size:1rem">Total</dt><dd class="money" style="font-size:1.15rem">${money(o.total)}</dd></div>
<div class="field"><label>Assign rider</label><select id="dRider">${RIDERS.map(r=>`<option ${o.rider&&o.rider.name===r.name?'selected':''}>${r.name}</option>`).join('')}</select></div>
<div class="inline" style="margin-top:18px"><button class="btn red sm" id="dCancel"><i class="fa-solid fa-ban"></i> Cancel</button><button class="btn ghost sm" id="dDelete"><i class="fa-solid fa-trash"></i> Delete</button></div>`;
$('#dStatus').addEventListener('change',e=>{const os=orders();os.find(y=>y.id===id).status=e.target.value;setOrders(os);toast(id+' → '+e.target.value);openOrder(id);route();});
$('#dRider').addEventListener('change',e=>{const os=orders();os.find(y=>y.id===id).rider=RIDERS.find(r=>r.name===e.target.value);setOrders(os);toast('Rider assigned');openOrder(id);});
$('#dCancel').addEventListener('click',()=>{const os=orders();os.find(y=>y.id===id).status='Cancelled';setOrders(os);toast('Cancelled','err');openOrder(id);route();});
$('#dDelete').addEventListener('click',()=>{if(!confirm('Delete '+id+'?'))return;setOrders(orders().filter(y=>y.id!==id));closeDrawer();toast('Deleted','err');route();});
openDrawer();}
function openDrawer(){$('#drawer').classList.add('on');$('#scrim').classList.add('on');}
function closeDrawer(){$('#drawer').classList.remove('on');$('#scrim').classList.remove('on');}
$('#drawerClose').addEventListener('click',closeDrawer);$('#scrim').addEventListener('click',closeDrawer);

let mQ='',mCat='all',mStock='all',mView='grid';
function vMenu(){$('#content').innerHTML=`
<div class="panel"><div class="panel-head"><div class="search"><i class="fa-solid fa-magnifying-glass"></i><input id="mq" placeholder="Search item…" value="${esc(mQ)}"></div>
<select class="filter" id="mc"><option value="all">All categories</option>${Object.keys(CATS).map(c=>`<option value="${c}" ${mCat===c?'selected':''}>${CATS[c]}</option>`).join('')}</select>
<select class="filter" id="ms"><option value="all">All stock</option><option value="in" ${mStock==='in'?'selected':''}>In stock</option><option value="out" ${mStock==='out'?'selected':''}>Out of stock</option></select>
<div class="sp"><div class="seg"><button data-mv="grid" class="${mView==='grid'?'on':''}"><i class="fa-solid fa-grip"></i></button><button data-mv="table" class="${mView==='table'?'on':''}"><i class="fa-solid fa-list"></i></button></div><button class="btn primary sm" id="mAdd"><i class="fa-solid fa-plus"></i> Add item</button></div></div><div id="mlist"></div></div>`;
$('#mq').addEventListener('input',e=>{mQ=e.target.value;drawMenu()});$('#mc').addEventListener('change',e=>{mCat=e.target.value;drawMenu()});$('#ms').addEventListener('change',e=>{mStock=e.target.value;drawMenu()});
document.querySelectorAll('[data-mv]').forEach(b=>b.addEventListener('click',()=>{mView=b.dataset.mv;vMenu();}));
$('#mAdd').addEventListener('click',()=>itemModal());drawMenu();}
function menuFiltered(){let l=catalog();if(mCat!=='all')l=l.filter(i=>i.cat===mCat);if(mStock!=='all')l=l.filter(i=>i.stock===mStock);if(mQ.trim())l=l.filter(i=>i.name.toLowerCase().includes(mQ.toLowerCase()));return l;}
function drawMenu(){const l=menuFiltered();
if(!l.length){$('#mlist').innerHTML='<div class="empty"><i class="fa-solid fa-utensils"></i>No items match.</div>';return;}
if(mView==='grid'){$('#mlist').innerHTML=`<div class="mgrid">${l.map(i=>`<div class="mcard"><div class="im"><img src="${i.img}" onerror="this.onerror=null;this.src='${FALLBACK}'"><span class="st badge ${i.stock==='out'?'b-outstock':'b-in'}">${i.stock==='out'?'OUT':'IN'}</span></div><div class="bd"><b>${esc(i.name)}</b><small>${CATS[i.cat]||i.cat}</small><span class="pr">₹${i.price}</span><div class="ac"><button class="btn ${i.stock==='out'?'green':'amber'} sm" data-tog="${i.id}">${i.stock==='out'?'IN':'OUT'}</button><button class="btn ghost sm" data-edit="${i.id}"><i class="fa-solid fa-pen"></i></button><button class="btn red sm" data-del="${i.id}"><i class="fa-solid fa-trash"></i></button></div></div></div>`).join('')}</div>`;}
else{$('#mlist').innerHTML=`<div class="tbl-wrap"><table><thead><tr><th>Item</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>${l.map(i=>`<tr><td><div class="cellflex"><img class="thumb" src="${i.img}" onerror="this.onerror=null;this.src='${FALLBACK}'"><div><b>${esc(i.name)}</b><div class="muted">${esc(i.desc)}</div></div></div></td><td>${CATS[i.cat]||i.cat}</td><td><input type="number" min="1" class="filter pin" data-id="${i.id}" value="${i.price}" style="width:88px"></td><td><span class="badge ${i.stock==='out'?'b-outstock':'b-in'}">${i.stock==='out'?'OUT':'IN'}</span></td><td><div class="inline"><button class="btn ${i.stock==='out'?'green':'amber'} sm" data-tog="${i.id}">${i.stock==='out'?'Set IN':'Set OUT'}</button><button class="btn ghost sm" data-edit="${i.id}"><i class="fa-solid fa-pen"></i></button><button class="btn red sm" data-del="${i.id}"><i class="fa-solid fa-trash"></i></button></div></td></tr>`).join('')}</tbody></table></div>`;}
document.querySelectorAll('.pin').forEach(inp=>inp.addEventListener('change',()=>{const ov=LS.get('ov',{});ov[inp.dataset.id]={...(ov[inp.dataset.id]||{}),price:Math.max(1,+inp.value||1)};LS.set('ov',ov);toast('Price live');if(mView==='grid')drawMenu();}));
document.querySelectorAll('[data-tog]').forEach(b=>b.addEventListener('click',()=>{const ov=LS.get('ov',{});const cur=(ov[b.dataset.tog]&&ov[b.dataset.tog].stock)||'in';ov[b.dataset.tog]={...(ov[b.dataset.tog]||{}),stock:cur==='in'?'out':'in'};LS.set('ov',ov);toast('Stock '+(cur==='in'?'OUT':'IN'));drawMenu();}));
document.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>itemModal(b.dataset.edit)));
document.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=>{const it=catalog().find(i=>i.id===b.dataset.del);if(!confirm('Delete "'+it.name+'"?'))return;const ov=LS.get('ov',{});ov[b.dataset.del]={...(ov[b.dataset.del]||{}),deleted:true};LS.set('ov',ov);toast('Deleted','err');drawMenu();}));}
function itemModal(id){const it=id?catalog().find(i=>i.id===id):null;let pendImg=it?it.img:'';
$('#modalTitle').textContent=it?'Edit item':'Add new item';
$('#modalBody').innerHTML=`
<div class="imgbox"><img class="imgprev" id="fPrev" src="${pendImg||FALLBACK}" onerror="this.src='${FALLBACK}'"><div class="imgctl"><label class="uploadbtn"><i class="fa-solid fa-upload"></i> Upload from device<input type="file" id="fFile" accept="image/*" hidden></label><div class="field" style="margin:0"><label>Or image URL</label><input id="fImg" value="${esc(pendImg&&pendImg.startsWith('data:')?'':pendImg)}" placeholder="https://…"></div><button class="btn ghost sm" id="fClearImg"><i class="fa-solid fa-rotate-left"></i> Reset image</button></div></div>
<div class="field"><label>Item name</label><input id="fName" value="${it?esc(it.name):''}" placeholder="e.g. Tandoori Pizza"></div>
<div class="field"><label>Description</label><input id="fDesc" value="${it?esc(it.desc):''}" placeholder="Short tasty description"></div>
<div class="inline"><div class="field" style="flex:1"><label>Price ₹</label><input id="fPrice" type="number" min="1" value="${it?it.price:''}" placeholder="120"></div><div class="field" style="flex:1"><label>Category</label><select id="fCat">${Object.keys(CATS).map(c=>`<option value="${c}" ${it&&it.cat===c?'selected':''}>${CATS[c]}</option>`).join('')}</select></div></div>
<div class="field"><label>Show on</label><select id="fPage"><option value="menu" ${it&&it.pages.includes('menu')&&!it.pages.includes('snacks')?'selected':''}>Menu page</option><option value="snacks" ${it&&it.pages.includes('snacks')&&!it.pages.includes('menu')?'selected':''}>Snacks page</option><option value="both" ${it&&it.pages.length>1?'selected':''}>Both pages</option></select></div>
<button class="btn primary block" id="fSave"><i class="fa-solid fa-check"></i> ${it?'Save changes':'Add item'}</button>`;
$('#fFile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;fileToDataURL(f,d=>{pendImg=d;$('#fPrev').src=d;$('#fImg').value='';toast('Image ready — save karo');});});
$('#fImg').addEventListener('input',e=>{pendImg=e.target.value.trim();$('#fPrev').src=pendImg||FALLBACK;});
$('#fClearImg').addEventListener('click',()=>{pendImg=it?it.img:'';$('#fPrev').src=pendImg||FALLBACK;$('#fImg').value=pendImg&&!pendImg.startsWith('data:')?pendImg:'';});
$('#fSave').addEventListener('click',()=>{const name=$('#fName').value.trim(),price=+$('#fPrice').value,cat=$('#fCat').value,desc=$('#fDesc').value.trim()||'Fresh & tasty',img=pendImg||IMG[cat]||FALLBACK,pv=$('#fPage').value;
if(!name||!price){toast('Name & price required','err');return;}
const pages=pv==='both'?['menu','snacks']:pv==='snacks'?['snacks']:['menu'];
if(it){const ov=LS.get('ov',{});ov[it.id]={...(ov[it.id]||{}),price,img};LS.set('ov',ov);
const cu=LS.get('customItems',[]);const ci=cu.find(x=>x.id===it.id);if(ci){Object.assign(ci,{name,desc,cat,img,pages});LS.set('customItems',cu);}else{cu.push({id:it.id,name,desc,cat,img,pages,price});LS.set('customItems',cu);}toast('Item updated');}
else{const cu=LS.get('customItems',[]);cu.push({id:'x'+Date.now(),name,desc,price,cat,img,pages});LS.set('customItems',cu);toast('Item added — live');}
closeModal();drawMenu();});
openModal();}
$('#quickAdd').addEventListener('click',()=>{location.hash='#menu';setTimeout(()=>itemModal(),60)});
function openModal(){$('#modalWrap').classList.add('on')}function closeModal(){$('#modalWrap').classList.remove('on')}
$('#modalClose').addEventListener('click',closeModal);$('#modalWrap').addEventListener('click',e=>{if(e.target===$('#modalWrap'))closeModal()});

function vReports(){const os=orders().filter(o=>o.status!=='Cancelled');const rev=os.reduce((s,o)=>s+o.total,0);
const ic={};os.forEach(o=>o.items.forEach(i=>{ic[i.name]=(ic[i.name]||0)+i.qty}));const top=Object.entries(ic).sort((a,b)=>b[1]-a[1]).slice(0,6);const maxTop=Math.max(1,...top.map(t=>t[1]));
const cust={};os.forEach(o=>{const k=o.phone;cust[k]=cust[k]||{name:o.name,phone:o.phone,orders:0,spent:0,pts:0};cust[k].orders++;cust[k].spent+=o.total;cust[k].pts+=pointsFor(o.total)});
const cl=Object.values(cust).sort((a,b)=>b.spent-a.spent);const lg=ledger();
$('#content').innerHTML=`
<div class="stats"><div class="stat c-green"><div class="ic"><i class="fa-solid fa-indian-rupee-sign"></i></div><b>${money(rev)}</b><span>Total revenue</span></div><div class="stat c-orange"><div class="ic"><i class="fa-solid fa-receipt"></i></div><b>${os.length}</b><span>Orders</span></div><div class="stat c-blue"><div class="ic"><i class="fa-solid fa-scale-balanced"></i></div><b>${money(os.length?Math.round(rev/os.length):0)}</b><span>Avg order</span></div><div class="stat c-purple"><div class="ic"><i class="fa-solid fa-users"></i></div><b>${cl.length}</b><span>Customers</span></div></div>
<div class="grid-2"><div class="panel"><div class="panel-head"><h3>Revenue trend</h3></div><div class="panel-body">${chartSVG(os)}</div></div>
<div class="panel"><div class="panel-head"><h3>Top selling items</h3><div class="sp"><span class="muted">auto</span></div></div><div class="panel-body">${top.length?`<div class="bars">${top.map(([n,q])=>`<div class="bar-row"><span>${esc(n)}</span><div class="bar-track"><div class="bar-fill" style="width:${q/maxTop*100}%"></div></div><b>${q}</b></div>`).join('')}</div>`:'<div class="empty">No sales yet</div>'}</div></div></div>
<div class="panel"><div class="panel-head"><h3>Customers & loyalty</h3><div class="sp"><button class="btn primary sm" id="grantBtn"><i class="fa-solid fa-gift"></i> Grant points</button></div></div>
${cl.length?`<div class="tbl-wrap"><table><thead><tr><th>Customer</th><th>Phone</th><th>Orders</th><th>Spent</th><th>Auto pts</th><th>Admin pts</th><th>Balance</th><th></th></tr></thead><tbody>${cl.map(c=>`<tr><td><b>${esc(c.name)}</b></td><td class="muted">${esc(c.phone)}</td><td>${c.orders}</td><td class="money">${money(c.spent)}</td><td>${c.pts}</td><td>${grantsFor(c.phone)}</td><td><span class="badge b-preparing">${250+c.pts+grantsFor(c.phone)} pts</span></td><td><button class="btn amber sm" data-grant="${esc(c.phone)}" data-gname="${esc(c.name)}"><i class="fa-solid fa-plus"></i></button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty"><i class="fa-solid fa-users"></i>No customers yet</div>'}</div>
<div class="panel"><div class="panel-head"><h3>Points ledger (add-only, immutable)</h3></div>
${lg.length?`<div class="tbl-wrap"><table><thead><tr><th>When</th><th>Customer</th><th>Points</th><th>Reason</th><th>By</th></tr></thead><tbody>${lg.map(l=>`<tr><td class="muted">${esc(new Date(l.ts).toLocaleString())}</td><td>${esc(l.name)}<div class="muted">${esc(l.phone)}</div></td><td><b class="money">+${l.pts}</b></td><td>${esc(l.reason)}</td><td><span class="badge b-accepted">${esc(l.by)}</span></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty"><i class="fa-solid fa-star"></i>No admin grants yet. Points sirf add hote hain, edit/delete nahi.</div>'}</div>`;
$('#grantBtn').addEventListener('click',()=>grantModal());
document.querySelectorAll('[data-grant]').forEach(b=>b.addEventListener('click',()=>grantModal(b.dataset.grant,b.dataset.gname)));}
function grantModal(phone,name){$('#modalTitle').textContent='Grant loyalty points';
const cust={};orders().forEach(o=>{cust[o.phone]=o.name});
$('#modalBody').innerHTML=`<div class="alert info"><i class="fa-solid fa-lock"></i> Points sirf ADD hote hain. Ek baar diye gaye points edit/delete nahi ho sakte.</div>
<div class="field"><label>Customer</label><select id="gPhone">${Object.entries(cust).map(([p,n])=>`<option value="${p}" ${p===phone?'selected':''}>${esc(n)} • ${p}</option>`).join('')}</select></div>
<div class="field"><label>Points to grant</label><input id="gPts" type="number" min="1" value="10"></div>
<div class="field"><label>Reason</label><input id="gReason" placeholder="e.g. Festival bonus / complaint resolution"></div>
<button class="btn primary block" id="gSave"><i class="fa-solid fa-gift"></i> Grant points</button>`;
$('#gSave').addEventListener('click',()=>{const p=$('#gPhone').value,pts=+$('#gPts').value,reason=$('#gReason').value.trim()||'Admin bonus';
if(!p||!pts||pts<1){toast('Customer & positive points required','err');return;}
const lg=ledger();lg.unshift({id:'L'+Date.now(),phone:p,name:cust[p]||name||'',pts,reason,by:'admin',ts:Date.now()});LS.set('pointsLedger',lg);toast('+'+pts+' points granted');closeModal();vReports();});
openModal();}

function vSettings(){const s=settings();
$('#content').innerHTML=`
<div class="alert info"><i class="fa-solid fa-circle-info"></i> Ye settings customer site ke footer, Contact page aur Cart/Checkout delivery banner pe live dikhti hain. Min order se chhota cart block hota hai.</div>
<div class="grid-2"><div class="panel"><div class="panel-head"><h3>Shop information</h3></div><div class="panel-body">
<div class="field"><label>Shop name</label><input id="sShop" value="${esc(s.shop)}"></div><div class="field"><label>Address</label><input id="sAddr" value="${esc(s.address)}"></div><div class="field"><label>Phone</label><input id="sPhone" value="${esc(s.phone)}"></div>
<div class="inline"><div class="field" style="flex:1"><label>Opens</label><input id="sOpen" value="${esc(s.open)}"></div><div class="field" style="flex:1"><label>Closes</label><input id="sClose" value="${esc(s.close)}"></div></div></div></div>
<div class="panel"><div class="panel-head"><h3>Delivery & social</h3></div><div class="panel-body">
<div class="inline"><div class="field" style="flex:1"><label>Radius (km)</label><input id="sRad" type="number" min="1" value="${s.radius}"></div><div class="field" style="flex:1"><label>Min order ₹</label><input id="sMin" type="number" min="0" value="${s.minOrder}"></div></div>
<div class="field"><label>Cash on Delivery</label><div class="inline"><label class="switch"><input type="checkbox" id="sCod" ${s.cod?'checked':''}><span class="sl"></span></label><span class="muted">COD only recommended</span></div></div>
<div class="field"><label>Instagram handle</label><input id="sInsta" value="${esc(s.insta)}"></div><div class="field"><label>WhatsApp number (with code)</label><input id="sWa" value="${esc(s.wa)}"></div></div></div></div>
<div class="inline"><button class="btn primary" id="sSave"><i class="fa-solid fa-floppy-disk"></i> Save settings</button><button class="btn ghost" id="sReset"><i class="fa-solid fa-rotate-left"></i> Reset defaults</button></div>`;
$('#sSave').addEventListener('click',()=>{LS.set('settings',{shop:$('#sShop').value,address:$('#sAddr').value,phone:$('#sPhone').value,open:$('#sOpen').value,close:$('#sClose').value,radius:+$('#sRad').value,minOrder:+$('#sMin').value,cod:$('#sCod').checked,insta:$('#sInsta').value,wa:$('#sWa').value});toast('Settings saved — live on site');});
$('#sReset').addEventListener('click',()=>{localStorage.removeItem('settings');toast('Defaults restored','info');vSettings();});}

if(unlocked())showApp();else{$('#gate').hidden=false;$('#app').hidden=true;}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();closeModal();}});