const IMG={pizza:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80',burger:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',patties:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',bhelpuri:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80',icecream:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80',kurkure:'https://images.unsplash.com/photo-1621806708923-525b9b8a8c8e?w=400&q=80',chips:'https://images.unsplash.com/photo-1566478989037-7f4d2b0f080b?w=400&q=80',drink:'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80',toffee:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80'};
const FALLBACK='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80';
const ITEMS=[
{id:'p1',cat:'pizza',name:'Cheese Pizza',desc:'Classic cheese overload',price:180,img:IMG.pizza,pages:['menu']},
{id:'p2',cat:'pizza',name:'Veggie Pizza',desc:'Fresh vegetables & cheese',price:200,img:IMG.pizza,pages:['menu']},
{id:'p3',cat:'pizza',name:'Paneer Pizza',desc:'Spicy paneer chunks',price:220,img:IMG.pizza,pages:['menu']},
{id:'p4',cat:'pizza',name:'Margherita Pizza',desc:'Classic tomato & basil',price:160,img:IMG.pizza,pages:['menu']},
{id:'b1',cat:'burger',name:'Classic Burger',desc:'Veg patty classic sauce',price:99,img:IMG.burger,pages:['menu']},
{id:'b2',cat:'burger',name:'Cheese Burger',desc:'Double cheese patty',price:120,img:IMG.burger,pages:['menu']},
{id:'b3',cat:'burger',name:'Paneer Burger',desc:'Spicy paneer patty',price:130,img:IMG.burger,pages:['menu']},
{id:'b4',cat:'burger',name:'Aloo Tikki Burger',desc:'Crispy aloo tikki',price:80,img:IMG.burger,pages:['menu']},
{id:'pt1',cat:'patties',name:'Triangle Patties',desc:'Classic crispy triangle',price:60,img:IMG.patties,pages:['menu']},
{id:'pt2',cat:'patties',name:'Crispy Patties',desc:'Extra crunchy coating',price:70,img:IMG.patties,pages:['menu']},
{id:'pt3',cat:'patties',name:'Aloo Matar Patties',desc:'Spicy aloo matar filling',price:65,img:IMG.patties,pages:['menu']},
{id:'pt4',cat:'patties',name:'Paneer Patties',desc:'Creamy paneer filling',price:75,img:IMG.patties,pages:['menu']},
{id:'bh1',cat:'bhelpuri',name:'Classic Bhelpuri',desc:'Traditional puffed rice',price:50,img:IMG.bhelpuri,pages:['menu','snacks']},
{id:'bh2',cat:'bhelpuri',name:'Sev Bhelpuri',desc:'Extra crunchy sev',price:55,img:IMG.bhelpuri,pages:['menu','snacks']},
{id:'bh3',cat:'bhelpuri',name:'Dahi Bhelpuri',desc:'Creamy yogurt topping',price:60,img:IMG.bhelpuri,pages:['menu','snacks']},
{id:'bh4',cat:'bhelpuri',name:'Spicy Bhelpuri',desc:'Extra green chutney',price:55,img:IMG.bhelpuri,pages:['menu','snacks']},
{id:'ic1',cat:'icecream',name:'Vanilla Cup',desc:'Classic vanilla flavor',price:70,img:IMG.icecream,pages:['menu']},
{id:'ic2',cat:'icecream',name:'Chocolate Cone',desc:'Rich chocolate in cone',price:80,img:IMG.icecream,pages:['menu']},
{id:'ic3',cat:'icecream',name:'Butterscotch',desc:'Crunchy butterscotch chips',price:75,img:IMG.icecream,pages:['menu']},
{id:'ic4',cat:'icecream',name:'Kulfi',desc:'Traditional Indian kulfi',price:60,img:IMG.icecream,pages:['menu']},
{id:'k1',cat:'kurkure',name:'Curly Kurkure',desc:'Spicy curly',price:20,img:IMG.kurkure,pages:['snacks']},
{id:'k2',cat:'kurkure',name:'Grill Kurkure',desc:'Smoky grill',price:20,img:IMG.kurkure,pages:['snacks']},
{id:'k3',cat:'kurkure',name:'Tampta Kurkure',desc:'Extra tangy',price:20,img:IMG.kurkure,pages:['snacks']},
{id:'k4',cat:'kurkure',name:'Angaar Kurkure',desc:'Fiery hot',price:25,img:IMG.kurkure,pages:['snacks']},
{id:'k5',cat:'kurkure',name:'Masala Kurkure',desc:'Desi masala',price:20,img:IMG.kurkure,pages:['snacks']},
{id:'k6',cat:'kurkure',name:'Cheese Kurkure',desc:'Cheesy crunch',price:25,img:IMG.kurkure,pages:['snacks']},
{id:'c1',cat:'chips',name:'Aloo Chips',desc:'Salted potato',price:20,img:IMG.chips,pages:['snacks']},
{id:'c2',cat:'chips',name:'Masala Chips',desc:'Spiced mix',price:20,img:IMG.chips,pages:['snacks']},
{id:'c3',cat:'chips',name:'Tomato Chips',desc:'Tangy tomato',price:20,img:IMG.chips,pages:['snacks']},
{id:'c4',cat:'chips',name:'Banana Chips',desc:'Crispy banana',price:25,img:IMG.chips,pages:['snacks']},
{id:'c5',cat:'chips',name:'Paneer Chips',desc:'Paneer crunch',price:30,img:IMG.chips,pages:['snacks']},
{id:'c6',cat:'chips',name:'Chilli Chips',desc:'Hot chilli',price:20,img:IMG.chips,pages:['snacks']},
{id:'d1',cat:'drink',name:'Cola',desc:'Chilled cola',price:40,img:IMG.drink,pages:['snacks']},
{id:'d2',cat:'drink',name:'Lemon Soda',desc:'Fresh lemon fizz',price:35,img:IMG.drink,pages:['snacks']},
{id:'d3',cat:'drink',name:'Orange Soda',desc:'Orange fizz',price:35,img:IMG.drink,pages:['snacks']},
{id:'d4',cat:'drink',name:'Mango Drink',desc:'Sweet mango',price:45,img:IMG.drink,pages:['snacks']},
{id:'d5',cat:'drink',name:'Mineral Water',desc:'1L bottled',price:20,img:IMG.drink,pages:['snacks']},
{id:'t1',cat:'toffee',name:'Milk Toffee',desc:'Creamy milk toffee',price:10,img:IMG.toffee,pages:['snacks']},
{id:'t2',cat:'toffee',name:'Choco Toffee',desc:'Chocolate toffee',price:10,img:IMG.toffee,pages:['snacks']},
{id:'t3',cat:'toffee',name:'Butter Biscuit',desc:'Crunchy butter biscuit',price:20,img:IMG.toffee,pages:['snacks']},
{id:'t4',cat:'toffee',name:'Choco Biscuit',desc:'Chocolate biscuit',price:25,img:IMG.toffee,pages:['snacks']}
];
const CAT_TITLE={pizza:'🍕 Pizza',burger:'🍔 Burger',patties:'🥟 Patties',bhelpuri:'🍜 Bhelpuri',icecream:'🍦 Ice Cream',kurkure:'🌶️ Kurkure',chips:'🥔 Chips',drink:'🥤 Cold Drinks',toffee:'🍬 Toffee & Biscuit'};
const CAT_ORDER=['pizza','burger','patties','bhelpuri','icecream','kurkure','chips','drink','toffee'];
const RIDERS=[{name:'Rahul Kumar',phone:'9876500011',vehicle:'Bike • RJ14 AB 1234',rating:4.8},{name:'Amit Sharma',phone:'9876500022',vehicle:'Scooter • RJ14 CD 5678',rating:4.9},{name:'Vijay Singh',phone:'9876500033',vehicle:'Bike • RJ14 EF 9012',rating:4.7}];

function cardHTML(it){return `<div class="card" data-name="${it.name.toLowerCase()}"><div class="card-img-wrap"><img src="${it.img}" alt="${it.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK}'"><div class="shine-effect"></div></div><div class="card-body"><h3>${it.name}</h3><p>${it.desc}</p><div class="price-row"><span class="price">₹${it.price}</span><button class="add-btn" data-id="${it.id}"><i class="fa-solid fa-plus"></i></button></div></div></div>`;}
function renderPage(page){const root=document.getElementById('menuRoot');if(!root)return;let h='';CAT_ORDER.forEach(cat=>{const list=ITEMS.filter(i=>i.cat===cat&&i.pages.includes(page));if(!list.length)return;h+=`<div class="category-section" data-category="${cat}"><h2 class="category-title">${CAT_TITLE[cat]}</h2><div class="cards-grid">${list.map(cardHTML).join('')}</div></div>`;});root.innerHTML=h;bindTilt();}
function renderSpecials(){const r=document.getElementById('specialsRoot');if(!r)return;r.innerHTML=['p1','b1','ic1'].map(id=>cardHTML(ITEMS.find(i=>i.id===id))).join('');bindTilt();}
renderPage('menu');renderPage('snacks');renderSpecials();

/* 3D TILT */
function bindTilt(){document.querySelectorAll('.card,.tilt').forEach(el=>{if(el.dataset.tilt)return;el.dataset.tilt='1';el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(800px) rotateX(${(-py*8).toFixed(2)}deg) rotateY(${(px*8).toFixed(2)}deg) translateY(-8px) scale(1.02)`;});el.addEventListener('pointerleave',()=>{el.style.transform='';});});}
bindTilt();
const heroC=document.querySelector('.hero-slider-container'),heroW=document.querySelector('.slider-wrapper');
if(heroC&&heroW){heroC.addEventListener('pointermove',e=>{const r=heroC.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;heroW.style.setProperty('--hy',(px*6).toFixed(2)+'deg');heroW.style.setProperty('--hx',(-py*4).toFixed(2)+'deg');});heroC.addEventListener('pointerleave',()=>{heroW.style.setProperty('--hy','0deg');heroW.style.setProperty('--hx','0deg');});}

/* SLIDER */
let currentSlide=0,slideInterval=null;const slides=document.querySelectorAll('.slide'),dots=document.querySelectorAll('.dot');
if(slides.length){const show=i=>{slides.forEach(s=>s.classList.remove('active'));dots.forEach(d=>d.classList.remove('active'));slides[i].classList.add('active');if(dots[i])dots[i].classList.add('active');currentSlide=i;};const next=()=>show((currentSlide+1)%slides.length);slideInterval=setInterval(next,4000);window.goToSlide=i=>{clearInterval(slideInterval);show(i);slideInterval=setInterval(next,4000);};}

/* CART */
const getCart=()=>JSON.parse(localStorage.getItem('cart'))||[];
const saveCart=c=>{localStorage.setItem('cart',JSON.stringify(c));updateBadge();};
function updateBadge(){const n=getCart().reduce((s,i)=>s+i.qty,0);const b=document.getElementById('cartCount');if(b)b.textContent=n;}
document.addEventListener('click',e=>{const btn=e.target.closest('.add-btn');if(!btn)return;const it=ITEMS.find(i=>i.id===btn.dataset.id);if(!it)return;const cart=getCart();const f=cart.find(c=>c.id===it.id);if(f)f.qty++;else cart.push({id:it.id,name:it.name,price:it.price,img:it.img,qty:1});saveCart(cart);btn.style.transform='scale(.8) rotate(180deg)';setTimeout(()=>btn.style.transform='',200);showNotification(it.name+' added to cart!');if(document.getElementById('cartList'))renderCart();});
const searchInput=document.getElementById('menuSearch');
if(searchInput){searchInput.addEventListener('input',function(){const t=this.value.toLowerCase();document.querySelectorAll('.category-section').forEach(cat=>{const cn=cat.dataset.category;let vis=false;cat.querySelectorAll('.card').forEach(c=>{const ok=c.dataset.name.includes(t)||cn.includes(t);c.style.display=ok?'block':'none';if(ok)vis=true;});cat.style.display=vis?'block':'none';});});}
function renderCart(){const list=document.getElementById('cartList');if(!list)return;const cart=getCart();const head=document.getElementById('cartHeadCount');const place=document.getElementById('placeOrderBtn');const n=cart.reduce((s,i)=>s+i.qty,0);if(head)head.textContent=n;
if(!cart.length){list.innerHTML=`<div class="cart-empty"><i class="fa-solid fa-cart-shopping"></i><h3>Your cart is empty</h3><p>Add items from the Menu</p><a href="menu.html" class="btn-order" style="margin-top:15px;">Browse Menu</a></div>`;document.getElementById('priceItems').textContent='₹0';document.getElementById('priceTotal').textContent='₹0';if(place)place.style.display='none';const cs=document.getElementById('checkoutSection');if(cs)cs.style.display='none';return;}
if(place)place.style.display='block';let total=0;list.innerHTML=cart.map((it,idx)=>{total+=it.price*it.qty;return `<div class="cart-row"><img class="cart-thumb" src="${it.img}" onerror="this.onerror=null;this.src='${FALLBACK}'"><div class="cart-mid"><div class="cart-name">${it.name}</div><div class="cart-each">₹${it.price} each</div><div class="cart-qty"><button class="qty-btn" data-act="dec" data-idx="${idx}">−</button><span class="qty-num">${it.qty}</span><button class="qty-btn" data-act="inc" data-idx="${idx}">+</button></div></div><div class="cart-rightcol"><div class="cart-line">₹${it.price*it.qty}</div><button class="cart-remove" data-act="rem" data-idx="${idx}"><i class="fa-solid fa-trash"></i> Remove</button></div></div>`;}).join('');document.getElementById('priceItems').textContent='₹'+total;document.getElementById('priceTotal').textContent='₹'+total;}
document.addEventListener('click',e=>{const q=e.target.closest('.qty-btn,.cart-remove');if(!q)return;const idx=+q.dataset.idx,act=q.dataset.act,cart=getCart();if(act==='inc')cart[idx].qty++;if(act==='dec'){cart[idx].qty--;if(cart[idx].qty<=0)cart.splice(idx,1);}if(act==='rem')cart.splice(idx,1);saveCart(cart);renderCart();});
if(document.getElementById('cartList'))renderCart();
const placeBtn=document.getElementById('placeOrderBtn');
if(placeBtn){placeBtn.addEventListener('click',()=>{if(!getCart().length){showNotification('Cart is empty!');return;}const cs=document.getElementById('checkoutSection');cs.style.display='block';cs.scrollIntoView({behavior:'smooth'});});}

/* CHECKOUT + SAVE ORDER + DELIVERY PARTNER */
let lastOrderText='';
const checkoutForm=document.getElementById('checkoutForm');
if(checkoutForm){checkoutForm.addEventListener('submit',e=>{e.preventDefault();
const phone=document.getElementById('phone').value,pin=document.getElementById('pincode').value;
if(!/^\d{10}$/.test(phone)){alert('Phone 10 digit hona chahiye!');return;}
if(!/^\d{6}$/.test(pin)){alert('Pincode 6 digit hona chahiye!');return;}
const cart=getCart();if(!cart.length){alert('Cart khaali hai!');return;}
const orderId='RJ-'+Math.floor(1000+Math.random()*9000);
const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
const name=document.getElementById('custName').value,addr=document.getElementById('address').value,slot=document.getElementById('slot').value;
const rider=RIDERS[Math.floor(Math.random()*RIDERS.length)];
const eta=15+Math.floor(Math.random()*20);
const order={id:orderId,name,phone,address:addr,pin,slot,items:cart,total,rider,eta,status:'On the way',date:new Date().toLocaleString()};
const orders=JSON.parse(localStorage.getItem('orders'))||[];orders.unshift(order);localStorage.setItem('orders',JSON.stringify(orders));
lastOrderText=`🍔 NEW ORDER!\nID: ${orderId}\nName: ${name}\nPhone: ${phone}\nAddress: ${addr}, Pin: ${pin}\nSlot: ${slot}\n\nItems:\n${cart.map(i=>`- ${i.name} x${i.qty} = ₹${i.price*i.qty}`).join('\n')}\n\nTotal: ₹${total} (COD)`;
if(navigator.clipboard)navigator.clipboard.writeText(lastOrderText).catch(()=>{});
document.getElementById('orderIdShow').textContent=orderId;
document.getElementById('modalOverlay').classList.add('show');
localStorage.removeItem('cart');updateBadge();});}
function sendToInsta(){window.open('https://ig.me/m/bhakti_saaagar','_blank');showNotification('Order copied! Instagram DM mein paste karo.');}
function sendToWA(){window.open('https://wa.me/919876543210?text='+encodeURIComponent(lastOrderText),'_blank');}
function closeModal(){document.getElementById('modalOverlay').classList.remove('show');renderCart();const cs=document.getElementById('checkoutSection');if(cs)cs.style.display='none';}

/* MY ORDERS + DELIVERY MAN */
function renderOrders(){const root=document.getElementById('ordersRoot');if(!root)return;const orders=JSON.parse(localStorage.getItem('orders'))||[];
if(!orders.length){root.innerHTML=`<div class="cart-empty"><i class="fa-solid fa-receipt"></i><h3>No orders yet</h3><p>Order something tasty!</p><a href="menu.html" class="btn-order" style="margin-top:15px;">Browse Menu</a></div>`;return;}
root.innerHTML=orders.map(o=>`<div class="order-card"><div class="order-top"><div><span class="order-id">${o.id}</span><div class="order-date">${o.date}</div></div><span class="status-chip">${o.status} • ~${o.eta} min</span></div><div class="order-items">${o.items.map(i=>`<div class="order-item"><img class="order-thumb" src="${i.img}" onerror="this.onerror=null;this.src='${FALLBACK}'"><div><b>${i.name}</b><small>x${i.qty} • ₹${i.price*i.qty}</small></div></div>`).join('')}</div><div class="order-total">Total: ₹${o.total} (COD)</div><div class="delivery-card"><div class="delivery-avatar"><i class="fa-solid fa-motorcycle"></i></div><div class="delivery-info"><b>${o.rider.name}</b><small>${o.rider.vehicle} • ⭐ ${o.rider.rating}</small><small>📞 ${o.rider.phone}</small></div><a class="call-btn" href="tel:${o.rider.phone}"><i class="fa-solid fa-phone"></i> Call</a></div></div>`).join('');}
renderOrders();

/* NOTIFICATION */
function showNotification(msg){const n=document.createElement('div');n.textContent=msg;n.style.cssText='position:fixed;bottom:20px;right:20px;background:#D94A0A;color:#fff;padding:15px 25px;border-radius:10px;box-shadow:0 5px 20px rgba(0,0,0,.2);z-index:9999;animation:slideIn .3s ease;';document.body.appendChild(n);setTimeout(()=>{n.style.animation='slideOut .3s ease';setTimeout(()=>n.remove(),300);},2000);}
const kf=document.createElement('style');kf.textContent='@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes slideOut{from{transform:translateX(0);opacity:1}to{transform:translateX(100%);opacity:0}}';document.head.appendChild(kf);
updateBadge();