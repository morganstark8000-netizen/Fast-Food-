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
const CAT_TITLE={pizza:'🍕 Pizza',burger:'🍔 Burger',patties:'🥟 Patties',bhelpuri:'🍜 Bhelpuri',icecream:'🍦 Ice Cream',kurkure:'🌶️ Kurkure',chips:'🥔 Chips',drink:'🥤 Cold Drinks',toffee:'🍬 Toffee & Biscuit'};
const CAT_ORDER=['pizza','burger','patties','bhelpuri','icecream','kurkure','chips','drink','toffee'];
const RIDERS=[{name:'Rahul Kumar',phone:'9876500011',vehicle:'Bike • UP85 AB 1234',rating:4.8},{name:'Amit Sharma',phone:'9876500022',vehicle:'Scooter • UP85 CD 5678',rating:4.9},{name:'Vijay Singh',phone:'9876500033',vehicle:'Bike • UP85 EF 9012',rating:4.7}];
const LS={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
const SETTINGS=()=>LS.get('settings',{shop:'Ram Ji Fast Food',address:'Radha Krishna Puram, Shikohabad 283135',phone:'+91 98765 43210',open:'1:30 PM',close:'9:20 PM',radius:5,minOrder:0,cod:true,insta:'bhakti_saaagar',wa:'919876543210'});
function currentPage(){return /snacks/i.test(location.pathname)?'snacks':'menu';}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function escRe(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function getCatalog(){const ov=LS.get('ov',{}),cu=LS.get('customItems',[]);return [...ITEMS,...cu].filter(i=>!(ov[i.id]&&ov[i.id].deleted)).map(i=>({...i,price:(ov[i.id]&&ov[i.id].price!=null)?ov[i.id].price:i.price,img:(ov[i.id]&&ov[i.id].img)||i.img,stock:(ov[i.id]&&ov[i.id].stock)||'in'}));}
const getOrders=()=>LS.get('orders',[]);
const pointsFor=s=>s>=1000?20:s>=500?2:s>=200?1:0;
const grantsFor=ph=>LS.get('pointsLedger',[]).filter(l=>l.phone===ph).reduce((s,l)=>s+l.pts,0);
function shopOpenNow(s){const parse=t=>{const m=String(t).match(/(\d+):(\d+)\s*(AM|PM)/i);if(!m)return null;let h=+m[1]%12;if(/pm/i.test(m[3]))h+=12;return h*60+ +m[2];};const o=parse(s.open),c=parse(s.close);if(o==null||c==null)return true;const n=new Date().getHours()*60+new Date().getMinutes();return n>=o&&n<=c;}

function cardHTML(it){const out=it.stock==='out';return `<div class="card${out?' out':''}" data-name="${esc(it.name.toLowerCase())}" data-desc="${esc(it.desc.toLowerCase())}"><div class="card-img-wrap"><img src="${it.img}" alt="${esc(it.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK}'"><div class="shine-effect"></div></div><div class="card-body"><h3>${esc(it.name)}</h3><p>${esc(it.desc)}</p><div class="price-row"><span class="price">₹${it.price}</span><button class="add-btn" data-id="${it.id}" ${out?'disabled':''}><i class="fa-solid fa-plus"></i></button></div></div></div>`;}
function viewCardHTML(it){return `<div class="card showcase" data-name="${esc(it.name.toLowerCase())}"><div class="card-img-wrap"><img src="${it.img}" alt="${esc(it.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK}'"><div class="shine-effect"></div></div><div class="card-body"><h3>${esc(it.name)}</h3><p>${esc(it.desc)}</p></div></div>`;}
const menuRoot=document.getElementById('menuRoot');let noRes=null;
function renderPage(){if(!menuRoot)return;const page=currentPage(),cat=getCatalog();let h='';CAT_ORDER.forEach(c=>{const list=cat.filter(i=>i.cat===c&&i.pages.includes(page));if(!list.length)return;h+=`<div class="category-section" data-category="${c}"><h2 class="category-title">${CAT_TITLE[c]||c}</h2><div class="cards-grid">${list.map(cardHTML).join('')}</div></div>`;});menuRoot.innerHTML=h;noRes=document.createElement('div');noRes.className='no-results';noRes.innerHTML=`<i class="fa-solid fa-magnifying-glass"></i><h3>Kuch nahi mila 😔</h3><p>Doosra naam try karo.</p><button class="btn-order" id="clearSearch">Clear Search</button>`;menuRoot.appendChild(noRes);noRes.querySelector('#clearSearch').addEventListener('click',()=>{const si=document.getElementById('menuSearch');if(si){si.value='';si.focus();}applyFilter('');renderSuggest('');});bindTilt();}
function renderSpecials(){const r=document.getElementById('specialsRoot');if(!r)return;const cat=getCatalog();r.innerHTML=['p1','b1','ic1','pt1'].map(id=>cat.find(i=>i.id===id)).filter(Boolean).map(viewCardHTML).join('');bindTilt();}
renderPage();renderSpecials();
function bindTilt(){document.querySelectorAll('.card,.tilt').forEach(el=>{if(el.dataset.tilt)return;el.dataset.tilt='1';const mv=e=>{const r=el.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(800px) rotateX(${(-py*8).toFixed(2)}deg) rotateY(${(px*8).toFixed(2)}deg) translateY(-8px) scale(1.02)`;};const rs=()=>{el.style.transform='';};el.addEventListener('pointermove',mv);el.addEventListener('pointerleave',rs);el.addEventListener('pointercancel',rs);});}
bindTilt();
const heroC=document.querySelector('.hero-slider-container'),heroW=document.querySelector('.slider-wrapper');
if(heroC&&heroW){heroC.addEventListener('pointermove',e=>{const r=heroC.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;heroW.style.setProperty('--hy',(px*6).toFixed(2)+'deg');heroW.style.setProperty('--hx',(-py*4).toFixed(2)+'deg');});heroC.addEventListener('pointerleave',()=>{heroW.style.setProperty('--hy','0deg');heroW.style.setProperty('--hx','0deg');});}
let currentSlide=0,slideInterval=null;const slides=document.querySelectorAll('.slide'),dots=document.querySelectorAll('.dot');
if(slides.length){const show=i=>{slides.forEach(s=>s.classList.remove('active'));dots.forEach(d=>d.classList.remove('active'));slides[i].classList.add('active');if(dots[i])dots[i].classList.add('active');currentSlide=i;};const next=()=>show((currentSlide+1)%slides.length);slideInterval=setInterval(next,4000);window.goToSlide=i=>{clearInterval(slideInterval);show(i);slideInterval=setInterval(next,4000);};}
const getCart=()=>LS.get('cart',[]);const saveCart=c=>{LS.set('cart',c);updateBadge();};
function updateBadge(){const n=getCart().reduce((s,i)=>s+i.qty,0);const b=document.getElementById('cartCount');if(b)b.textContent=n;}
document.addEventListener('click',e=>{const btn=e.target.closest('.add-btn');if(!btn||btn.disabled)return;const it=getCatalog().find(i=>i.id===btn.dataset.id);if(!it)return;if(it.stock==='out'){showNotification('Out of stock!');return;}const cart=getCart();const f=cart.find(c=>c.id===it.id);if(f)f.qty++;else cart.push({id:it.id,name:it.name,price:it.price,img:it.img,qty:1});saveCart(cart);btn.style.transform='scale(.8) rotate(180deg)';setTimeout(()=>btn.style.transform='',200);showNotification(it.name+' added!');if(document.getElementById('cartList'))renderCart();});
const searchInput=document.getElementById('menuSearch');let suggestBox=null,sugIdx=-1;
function applyFilter(t){if(!menuRoot)return;let any=false;menuRoot.querySelectorAll('.category-section').forEach(cat=>{const cn=cat.dataset.category;let vis=false;cat.querySelectorAll('.card').forEach(c=>{const ok=!t||(c.dataset.name||'').includes(t)||(c.dataset.desc||'').includes(t)||cn.includes(t);c.style.display=ok?'':'none';if(ok)vis=true;});cat.style.display=vis?'':'none';if(vis)any=true;});if(noRes)noRes.style.display=any?'none':'block';}
function highlight(n,t){if(!t)return esc(n);return esc(n).replace(new RegExp('('+escRe(esc(t))+')','ig'),'<mark>$1</mark>');}
function renderSuggest(t){if(!suggestBox)return;if(!t){suggestBox.innerHTML='';suggestBox.classList.remove('open');sugIdx=-1;return;}const cat=getCatalog().filter(i=>i.pages.includes(currentPage()));const st=cat.filter(i=>i.name.toLowerCase().startsWith(t));const co=cat.filter(i=>!i.name.toLowerCase().startsWith(t)&&(i.name.toLowerCase().includes(t)||i.cat.includes(t)||i.desc.toLowerCase().includes(t)));const m=[...st,...co].slice(0,8);if(!m.length){suggestBox.innerHTML='<div class="suggest-empty">Kuch nahi mila 😔</div>';suggestBox.classList.add('open');return;}suggestBox.innerHTML=m.map(i=>`<button class="suggest-item" data-id="${i.id}"><img src="${i.img}" onerror="this.onerror=null;this.src='${FALLBACK}'"><span><b>${highlight(i.name,t)}</b><small>${CAT_TITLE[i.cat]||i.cat} • ₹${i.price}</small></span></button>`).join('');suggestBox.classList.add('open');sugIdx=-1;}
function jumpToItem(id){const it=getCatalog().find(i=>i.id===id);if(!it||!menuRoot)return;renderSuggest('');const card=menuRoot.querySelector('.card[data-name="'+CSS.escape(it.name.toLowerCase())+'"]');if(card){card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.remove('flash');void card.offsetWidth;card.classList.add('flash');}}
if(searchInput){suggestBox=document.createElement('div');suggestBox.className='suggest-box';searchInput.parentNode.appendChild(suggestBox);searchInput.setAttribute('autocomplete','off');
searchInput.addEventListener('input',function(){const t=this.value.trim().toLowerCase();applyFilter(t);renderSuggest(t);});
searchInput.addEventListener('focus',function(){const t=this.value.trim().toLowerCase();if(t)renderSuggest(t);});
searchInput.addEventListener('keydown',function(e){const items=[...suggestBox.querySelectorAll('.suggest-item')];if(e.key==='ArrowDown'&&items.length){e.preventDefault();sugIdx=(sugIdx+1)%items.length;items.forEach((el,i)=>el.classList.toggle('active',i===sugIdx));}else if(e.key==='ArrowUp'&&items.length){e.preventDefault();sugIdx=(sugIdx-1+items.length)%items.length;items.forEach((el,i)=>el.classList.toggle('active',i===sugIdx));}else if(e.key==='Enter'){e.preventDefault();renderSuggest('');}else if(e.key==='Escape'){renderSuggest('');}});
searchInput.addEventListener('blur',()=>setTimeout(()=>renderSuggest(''),150));
suggestBox.addEventListener('mousedown',e=>{const it=e.target.closest('.suggest-item');if(it){e.preventDefault();jumpToItem(it.dataset.id);}});
document.addEventListener('click',e=>{if(suggestBox&&!e.target.closest('.search-section'))renderSuggest('');});}
function renderCart(){const list=document.getElementById('cartList');if(!list)return;const cart=getCart();const head=document.getElementById('cartHeadCount');const place=document.getElementById('placeOrderBtn');const n=cart.reduce((s,i)=>s+i.qty,0);if(head)head.textContent=n;
if(!cart.length){list.innerHTML=`<div class="cart-empty"><i class="fa-solid fa-cart-shopping"></i><h3>Your cart is empty</h3><a href="menu.html" class="btn-order" style="margin-top:15px;">Browse Menu</a></div>`;document.getElementById('priceItems').textContent='₹0';document.getElementById('priceTotal').textContent='₹0';if(place)place.style.display='none';const cs=document.getElementById('checkoutSection');if(cs)cs.style.display='none';return;}
if(place)place.style.display='block';let total=0;list.innerHTML=cart.map((it,idx)=>{total+=it.price*it.qty;return `<div class="cart-row"><img class="cart-thumb" src="${it.img}" onerror="this.onerror=null;this.src='${FALLBACK}'"><div class="cart-mid"><div class="cart-name">${esc(it.name)}</div><div class="cart-each">₹${it.price} each</div><div class="cart-qty"><button class="qty-btn" data-act="dec" data-idx="${idx}">−</button><span class="qty-num">${it.qty}</span><button class="qty-btn" data-act="inc" data-idx="${idx}">+</button></div></div><div class="cart-rightcol"><div class="cart-line">₹${it.price*it.qty}</div><button class="cart-remove" data-act="rem" data-idx="${idx}"><i class="fa-solid fa-trash"></i> Remove</button></div></div>`;}).join('');document.getElementById('priceItems').textContent='₹'+total;document.getElementById('priceTotal').textContent='₹'+total;}
document.addEventListener('click',e=>{const q=e.target.closest('.qty-btn,.cart-remove');if(!q)return;const idx=+q.dataset.idx,act=q.dataset.act,cart=getCart();if(act==='inc')cart[idx].qty++;if(act==='dec'){cart[idx].qty--;if(cart[idx].qty<=0)cart.splice(idx,1);}if(act==='rem')cart.splice(idx,1);saveCart(cart);renderCart();});
if(document.getElementById('cartList'))renderCart();
const placeBtn=document.getElementById('placeOrderBtn');
if(placeBtn){placeBtn.addEventListener('click',()=>{const cart=getCart();if(!cart.length){showNotification('Cart empty!');return;}const s=SETTINGS();const total=cart.reduce((x,i)=>x+i.price*i.qty,0);if(s.minOrder>0&&total<s.minOrder){showNotification('Min order ₹'+s.minOrder+' hai! Abhi ₹'+total);return;}const cs=document.getElementById('checkoutSection');cs.style.display='block';cs.scrollIntoView({behavior:'smooth'});});}
let lastOrderText='';
const checkoutForm=document.getElementById('checkoutForm');
if(checkoutForm){checkoutForm.addEventListener('submit',e=>{e.preventDefault();const phone=document.getElementById('phone').value,pin=document.getElementById('pincode').value;if(!/^\d{10}$/.test(phone)){alert('Phone 10 digit!');return;}if(!/^\d{6}$/.test(pin)){alert('Pincode 6 digit!');return;}const cart=getCart();if(!cart.length)return;const s=SETTINGS();const total=cart.reduce((x,i)=>x+i.price*i.qty,0);if(s.minOrder>0&&total<s.minOrder){alert('Min order ₹'+s.minOrder);return;}
const orderId='RJ-'+Math.floor(1000+Math.random()*9000);const name=document.getElementById('custName').value,addr=document.getElementById('address').value,slot=document.getElementById('slot').value;const rider=RIDERS[Math.floor(Math.random()*RIDERS.length)];const eta=15+Math.floor(Math.random()*20);
const order={id:orderId,name,phone,address:addr,pin,slot,items:cart,total,rider,eta,status:'Placed',date:new Date().toLocaleString(),ts:Date.now()};const os=getOrders();os.unshift(order);LS.set('orders',os);LS.set('savedAddr',{name,phone,address:addr,pin});
lastOrderText=`🍔 NEW ORDER!\nID: ${orderId}\nName: ${name}\nPhone: ${phone}\nAddress: ${addr}, Pin: ${pin}\nSlot: ${slot}\n\nItems:\n${cart.map(i=>`- ${i.name} x${i.qty} = ₹${i.price*i.qty}`).join('\n')}\n\nTotal: ₹${total} (COD)`;
if(navigator.clipboard)navigator.clipboard.writeText(lastOrderText).catch(()=>{});document.getElementById('orderIdShow').textContent=orderId;document.getElementById('modalOverlay').classList.add('show');localStorage.removeItem('cart');updateBadge();});}
function sendToInsta(){window.open('https://ig.me/m/'+SETTINGS().insta,'_blank');showNotification('Order copied! Insta pe paste karo.');}
function sendToWA(){window.open('https://wa.me/'+SETTINGS().wa+'?text='+encodeURIComponent(lastOrderText),'_blank');}
function closeModal(){document.getElementById('modalOverlay').classList.remove('show');renderCart();const cs=document.getElementById('checkoutSection');if(cs)cs.style.display='none';}
function renderOrders(){const root=document.getElementById('ordersRoot');if(!root)return;const os=getOrders();if(!os.length){root.innerHTML=`<div class="cart-empty"><i class="fa-solid fa-receipt"></i><h3>No orders yet</h3><a href="menu.html" class="btn-order" style="margin-top:15px;">Browse Menu</a></div>`;return;}
root.innerHTML=os.map(o=>`<div class="order-card"><div class="order-top"><div><span class="order-id">${esc(o.id)}</span><div class="order-date">${esc(o.date)}</div></div><span class="status-chip">${esc(o.status)} • ~${o.eta} min</span></div><div class="order-items">${o.items.map(i=>`<div class="order-item"><img class="order-thumb" src="${i.img}" onerror="this.onerror=null;this.src='${FALLBACK}'"><div><b>${esc(i.name)}</b><small>x${i.qty} • ₹${i.price*i.qty}</small></div></div>`).join('')}</div><div class="order-total">Total: ₹${o.total} (COD)</div><div class="delivery-card"><div class="delivery-avatar"><i class="fa-solid fa-motorcycle"></i></div><div class="delivery-info"><b>${esc(o.rider.name)}</b><small>${esc(o.rider.vehicle)} • ⭐ ${o.rider.rating}</small><small>📞 ${esc(o.rider.phone)}</small></div><a class="call-btn" href="tel:${esc(o.rider.phone)}"><i class="fa-solid fa-phone"></i> Call</a></div></div>`).join('');}
renderOrders();
const pointsVal=document.getElementById('pointsVal');
if(pointsVal){const sa=LS.get('savedAddr',null);const os=getOrders();let bal;if(sa&&sa.phone){const mine=os.filter(o=>o.phone===sa.phone);bal=250+mine.reduce((s,o)=>s+pointsFor(o.total),0)+grantsFor(sa.phone);}else{bal=250+os.reduce((s,o)=>s+pointsFor(o.total),0)+LS.get('pointsLedger',[]).reduce((s,l)=>s+l.pts,0);}pointsVal.textContent=bal;
const box=document.getElementById('savedAddrBox');if(box)box.innerHTML=sa?`<p><b>${esc(sa.name)}</b> • ${esc(sa.phone)}</p><p>${esc(sa.address)}, Pin ${esc(sa.pin)}</p>`:'<p>Koi saved address nahi.</p>';}
const logoutBtn=document.getElementById('logoutBtn');if(logoutBtn)logoutBtn.addEventListener('click',()=>{localStorage.removeItem('adminSession');showNotification('Logout!');setTimeout(()=>location.href='index.html',600);});

/* ===== THEME: footer + delivery bar ===== */
const footTheme=document.createElement('style');footTheme.id='footTheme';
footTheme.textContent=`
.del-bar{background:linear-gradient(90deg,#FFE8D0,#FFF3E0 55%,#FFE8D0);border-bottom:1px solid #F0E0D0;padding:12px 5%}
.del-in{max-width:1200px;margin:0 auto;display:flex;gap:12px;flex-wrap:wrap;justify-content:center;align-items:center}
.del-chip{display:inline-flex;gap:8px;align-items:center;background:#fff;border:1px solid #F0E0D0;border-radius:999px;padding:8px 15px;font-size:.82rem;font-weight:600;color:#6D4C41;box-shadow:0 2px 8px rgba(217,74,10,.08)}
.del-chip i{color:#D94A0A}.del-chip b{color:#2B1A12}
.del-chip.hot{background:linear-gradient(135deg,#D94A0A,#FF7043);color:#fff;border:none;padding:9px 20px;gap:10px;box-shadow:0 8px 22px rgba(217,74,10,.35);position:relative}
.del-chip.hot i,.del-chip.hot b{color:#fff}.del-chip.hot .lbl{opacity:.92;font-weight:600}.del-chip.hot b{font-size:1.2rem;font-weight:800;letter-spacing:.3px}
.del-chip.hot::after{content:'';position:absolute;inset:0;border-radius:999px;animation:rping 2.4s infinite}
@keyframes rping{0%{box-shadow:0 0 0 0 rgba(217,74,10,.35)}70%{box-shadow:0 0 0 12px rgba(217,74,10,0)}100%{box-shadow:0 0 0 0 rgba(217,74,10,0)}}
.del-chip.area b{max-width:280px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media(max-width:640px){.del-chip.area{display:none}}
footer.site-footer{display:block;margin-top:60px;padding:0;background:linear-gradient(180deg,#241511,#2B1A12 40%,#33201a);color:#fff;position:relative;overflow:hidden}
.site-footer::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,#D94A0A,#FFB300,#D94A0A)}
.site-footer::after{content:'';position:absolute;top:-120px;right:-80px;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(255,112,67,.22),transparent 70%);pointer-events:none}
.foot-grid{position:relative;max-width:1200px;margin:0 auto;padding:46px 5% 30px;display:grid;grid-template-columns:1.3fr 1fr 1fr 1.1fr;gap:34px}
@media(max-width:980px){.foot-grid{grid-template-columns:1fr 1fr}}
@media(max-width:620px){.foot-grid{grid-template-columns:1fr}}
.fb-logo{display:flex;gap:12px;align-items:center;margin-bottom:12px}
.fb-mark{width:46px;height:46px;border-radius:14px;background:linear-gradient(135deg,#D94A0A,#FFB300);display:flex;align-items:center;justify-content:center;font-size:1.3rem;color:#fff;box-shadow:0 10px 24px rgba(217,74,10,.4)}
.foot-brand b{font-size:1.3rem}.foot-brand p{color:#C9B2A6;font-size:.88rem;line-height:1.6;margin-bottom:16px}
.foot-social{display:flex;gap:10px}
.foot-social a{width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;color:#fff;transition:.25s}
.foot-social a:hover{background:linear-gradient(135deg,#D94A0A,#FF7043);transform:translateY(-3px);box-shadow:0 10px 20px rgba(217,74,10,.4)}
.foot-col h5,.foot-del h5{font-size:.72rem;letter-spacing:1.6px;text-transform:uppercase;color:#FFB300;margin-bottom:14px;font-weight:700}
.foot-line{display:flex;gap:10px;align-items:flex-start;margin-bottom:12px;font-size:.9rem;color:#E8D8CE;line-height:1.5}
.foot-line i{color:#FF7043;margin-top:3px;width:16px;text-align:center;flex-shrink:0}
.foot-line a{color:#E8D8CE}.foot-line a:hover{color:#FFB300}
.foot-hours b{font-size:1.15rem;color:#fff;display:block}
.foot-open{display:inline-flex;gap:7px;align-items:center;margin-top:10px;background:rgba(105,240,174,.12);border:1px solid rgba(105,240,174,.3);color:#B9F6CA;border-radius:99px;padding:5px 12px;font-size:.74rem;font-weight:700}
.foot-open.closed{background:rgba(255,82,82,.12);border-color:rgba(255,82,82,.35);color:#FF8A80}
.foot-open i{width:7px;height:7px;border-radius:50%;background:currentColor;animation:fbblink 1.6s infinite}
@keyframes fbblink{0%,100%{opacity:1}50%{opacity:.3}}
.foot-del{background:rgba(255,255,255,.05);border:1px solid rgba(255,179,0,.35);border-radius:18px;padding:20px;position:relative;overflow:hidden}
.foot-del::before{content:'';position:absolute;top:-40px;right:-40px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle,rgba(255,179,0,.25),transparent 70%)}
.radius-big{display:flex;align-items:baseline;gap:6px;margin:6px 0 4px;position:relative}
.radius-big b{font-size:2.6rem;font-weight:800;line-height:1;background:linear-gradient(135deg,#FFB300,#FF7043);-webkit-background-clip:text;background-clip:text;color:transparent}
.radius-big span{font-size:1rem;font-weight:700;color:#FFB300}
.foot-del small{color:#C9B2A6;font-size:.78rem;display:block;margin-bottom:12px;position:relative}
.foot-pills{display:flex;gap:8px;flex-wrap:wrap;position:relative}
.foot-pill{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:5px 12px;font-size:.74rem;font-weight:700;color:#E8D8CE}
.foot-pill.hot{background:linear-gradient(135deg,#D94A0A,#FF7043);border:none;color:#fff}
.foot-bottom{position:relative;border-top:1px solid rgba(255,255,255,.08);padding:16px 5%;text-align:center;color:#8d7268;font-size:.82rem;max-width:1200px;margin:0 auto}
`;document.head.appendChild(footTheme);

/* ===== SETTINGS SYNC ===== */
(function syncSettings(){const s=SETTINGS();const open=shopOpenNow(s);const tel=s.phone.replace(/[^\d+]/g,'');
document.querySelectorAll('.info-card').forEach(c=>{const ic=c.querySelector('i');const p=c.querySelector('p');if(!ic||!p)return;if(ic.classList.contains('fa-location-dot'))p.innerHTML=esc(s.address)+'<br><b>Delivery radius: '+s.radius+' km</b>';else if(ic.classList.contains('fa-phone'))p.textContent=s.phone;else if(ic.classList.contains('fa-clock'))p.innerHTML=esc(s.open)+' - '+esc(s.close)+'<br>Open all 7 days';});
if(!document.getElementById('delBar')){const header=document.querySelector('.sticky-header');if(header){const bar=document.createElement('div');bar.id='delBar';bar.className='del-bar';bar.innerHTML=`<div class="del-in"><span class="del-chip hot"><i class="fa-solid fa-motorcycle"></i><span class="lbl">Delivery Radius</span><b>${s.radius} km</b></span><span class="del-chip"><i class="fa-solid fa-indian-rupee-sign"></i> Min Order <b>₹${s.minOrder}</b></span><span class="del-chip"><i class="fa-solid fa-clock"></i> <b>${esc(s.open)} – ${esc(s.close)}</b></span><span class="del-chip area"><i class="fa-solid fa-location-dot"></i> <b>${esc(s.address)}</b></span></div>`;header.insertAdjacentElement('afterend',bar);}}
const foot=document.querySelector('footer');
if(foot){foot.classList.add('site-footer');foot.innerHTML=`
<div class="foot-grid">
  <div class="foot-brand">
    <div class="fb-logo"><div class="fb-mark"><i class="fa-solid fa-fire-flame-curved"></i></div><b>${esc(s.shop)}</b></div>
    <p>Serving warmth &amp; flavor since 2022. 100% pure veg, fresh daily, delivered hot to your door.</p>
    <div class="foot-social">
      <a href="https://instagram.com/${esc(s.insta)}" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
      <a href="https://wa.me/${esc(s.wa)}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
      <a href="tel:${esc(tel)}" aria-label="Call"><i class="fa-solid fa-phone"></i></a>
    </div>
  </div>
  <div class="foot-col">
    <h5>Find Us</h5>
    <div class="foot-line"><i class="fa-solid fa-location-dot"></i><span>${esc(s.address)}</span></div>
    <div class="foot-line"><i class="fa-solid fa-phone"></i><a href="tel:${esc(tel)}">${esc(s.phone)}</a></div>
    <div class="foot-line"><i class="fa-brands fa-instagram"></i><a href="https://instagram.com/${esc(s.insta)}" target="_blank" rel="noopener">@${esc(s.insta)}</a></div>
  </div>
  <div class="foot-col foot-hours">
    <h5>Opening Hours</h5>
    <b>${esc(s.open)} – ${esc(s.close)}</b>
    <div class="foot-line" style="margin-top:8px"><i class="fa-solid fa-calendar-day"></i><span>Open all 7 days</span></div>
    <span class="foot-open ${open?'':'closed'}"><i></i> ${open?'Open now':'Closed now'}</span>
  </div>
  <div class="foot-del">
    <h5>Delivery Area</h5>
    <div class="radius-big"><b>${s.radius}</b><span>km radius</span></div>
    <small>from ${esc(s.address)}</small>
    <div class="foot-pills"><span class="foot-pill hot">Min order ₹${s.minOrder}</span><span class="foot-pill">${s.cod?'COD only':'Prepaid'}</span><span class="foot-pill">~20-30 min</span></div>
  </div>
</div>
<div class="foot-bottom">© ${new Date().getFullYear()} ${esc(s.shop)}. All rights reserved. • Made with <i class="fa-solid fa-heart" style="color:#FF7043"></i> in Shikohabad</div>`;}})();

const dnav=document.querySelector('.desktop-nav');
if(dnav){const p=document.createElement('a');p.href='profile.html';p.textContent='Profile';if(/profile/i.test(location.pathname))p.className='active';dnav.appendChild(p);const a=document.createElement('a');a.href='admin.html';a.textContent='Admin';if(/admin/i.test(location.pathname))a.className='active';dnav.appendChild(a);}
const bn=document.createElement('nav');bn.className='bottom-nav';const path=location.pathname;
bn.innerHTML=[['index.html','fa-house','Home'],['menu.html','fa-utensils','Menu'],['snacks.html','fa-cookie-bite','Snacks'],['cart.html','fa-cart-shopping','Cart'],['profile.html','fa-user','Profile']].map(([h,ic,lb])=>{const act=path.endsWith(h)||(h==='index.html'&&(path.endsWith('/')||path.endsWith('/Fast-Food-/')));return `<a href="${h}" class="${act?'active':''}"><i class="fa-solid ${ic}"></i>${lb}</a>`;}).join('');document.body.appendChild(bn);
function showNotification(m){const n=document.createElement('div');n.textContent=m;n.style.cssText='position:fixed;bottom:80px;right:20px;background:#D94A0A;color:#fff;padding:15px 25px;border-radius:10px;box-shadow:0 5px 20px rgba(0,0,0,.2);z-index:9999;animation:slideIn .3s ease;';document.body.appendChild(n);setTimeout(()=>{n.style.animation='slideOut .3s ease';setTimeout(()=>n.remove(),300);},2000);}
const kf=document.createElement('style');kf.textContent='@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes slideOut{from{transform:translateX(0);opacity:1}to{transform:translateX(100%);opacity:0}}';document.head.appendChild(kf);
updateBadge();