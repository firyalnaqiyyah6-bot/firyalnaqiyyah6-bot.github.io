
// Utilities
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];
const fmtIDR = n => 'Rp' + n.toLocaleString('id-ID');

// State
const state = {
  slide: 0,
  products: [
    {id:'p1', name:'Smartphone Nova ZX', price:2499000, img:'assets/img/slide1.svg', tag:'HP'},
    {id:'p2', name:'Laptop Aero 14', price:9999000, img:'assets/img/slide2.svg', tag:'Laptop'},
    {id:'p3', name:'TWS Bass+ Pro', price:499000, img:'assets/img/slide3.svg', tag:'Audio'},
    {id:'p4', name:'Smartwatch FitRound', price:799000, img:'assets/img/slide1.svg', tag:'Wearable'},
    {id:'p5', name:'Keyboard Mecha 87', price:699000, img:'assets/img/slide2.svg', tag:'Aksesori'},
    {id:'p6', name:'Mouse Wireless Pro', price:299000, img:'assets/img/slide3.svg', tag:'Aksesori'},
    {id:'p7', name:'Speaker BT 20W', price:559000, img:'assets/img/slide1.svg', tag:'Audio'},
    {id:'p8', name:'Kamera Action 4K', price:2199000, img:'assets/img/slide2.svg', tag:'Kamera'},
    {id:'p9', name:'Colokan Pintar WiFi', price:149000, img:'assets/img/slide3.svg', tag:'Smart Home'},
  ],
  cart: JSON.parse(localStorage.getItem('knq_cart')||'[]'),
};

function saveCart(){
  localStorage.setItem('knq_cart', JSON.stringify(state.cart));
  updateCartCount();
}

function addToCart(id, qty=1){
  const item = state.cart.find(i=>i.id===id);
  if(item){ item.qty += qty; }
  else {
    const product = state.products.find(p=>p.id===id);
    state.cart.push({id, name:product.name, price:product.price, img:product.img, qty});
  }
  saveCart();
  openCart();
  renderCart();
}

function removeFromCart(id){
  state.cart = state.cart.filter(i=>i.id!==id);
  saveCart();
  renderCart();
}

function changeQty(id, delta){
  const item = state.cart.find(i=>i.id===id);
  if(!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

function cartTotal(){
  return state.cart.reduce((sum,i)=>sum+i.price*i.qty,0);
}

function updateCartCount(){
  $('#cartCount').textContent = state.cart.reduce((s,i)=>s+i.qty,0);
}

function renderProducts(list = state.products){
  const grid = $('#productGrid');
  grid.innerHTML = '';
  list.forEach(p=>{
    const div = document.createElement('div');
    div.className = 'card product-card';
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <div class="muted">${p.tag}</div>
      <div class="row">
        <span class="money">${fmtIDR(p.price)}</span>
        <div class="actions">
          <div class="qty">
            <button aria-label="Kurangi" data-minus="${p.id}">-</button>
            <span id="qty-${p.id}">1</span>
            <button aria-label="Tambah" data-plus="${p.id}">+</button>
          </div>
          <button class="btn primary" data-add="${p.id}">Tambahkan</button>
        </div>
      </div>
    `;
    grid.appendChild(div);
  });

  // qty handlers
  grid.addEventListener('click', e=>{
    const plus = e.target.closest('[data-plus]');
    const minus = e.target.closest('[data-minus]');
    const add = e.target.closest('[data-add]');
    if(plus){
      const id = plus.getAttribute('data-plus');
      const el = $('#qty-'+id);
      el.textContent = (+el.textContent)+1;
    }
    if(minus){
      const id = minus.getAttribute('data-minus');
      const el = $('#qty-'+id);
      el.textContent = Math.max(1,(+el.textContent)-1);
    }
    if(add){
      const id = add.getAttribute('data-add');
      const qty = +$('#qty-'+id).textContent;
      addToCart(id, qty);
      $('#qty-'+id).textContent = 1;
    }
  }, {once:true});
}

function renderCart(){
  const wrap = $('#cartItems');
  wrap.innerHTML = '';
  state.cart.forEach(i=>{
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${i.img}" alt="${i.name}">
      <div>
        <div><strong>${i.name}</strong></div>
        <div class="muted">${fmtIDR(i.price)} × ${i.qty}</div>
        <div class="qty">
          <button data-cminus="${i.id}">-</button>
          <button data-cplus="${i.id}">+</button>
          <button class="icon-btn" data-remove="${i.id}" title="Hapus">🗑️</button>
        </div>
      </div>
      <div class="money">${fmtIDR(i.price*i.qty)}</div>
    `;
    wrap.appendChild(div);
  });
  $('#cartTotal').textContent = fmtIDR(cartTotal());

  wrap.onclick = (e)=>{
    const plus = e.target.closest('[data-cplus]');
    const minus = e.target.closest('[data-cminus]');
    const remove = e.target.closest('[data-remove]');
    if(plus){ changeQty(plus.getAttribute('data-cplus'), +1); }
    if(minus){ changeQty(minus.getAttribute('data-cminus'), -1); }
    if(remove){ removeFromCart(remove.getAttribute('data-remove')); }
  }
}

// Cart drawer
const drawer = $('#cartDrawer');
function openCart(){ drawer.classList.add('open'); }
function closeCart(){ drawer.classList.remove('open'); }

// Slider
function initSlider(){
  const slider = $('#slider');
  const slidesEl = slider.querySelector('.slides');
  const images = $$('.slides img', slider);
  const dots = $('#sliderDots');
  let idx = 0;
  function go(i){
    idx = (i+images.length)%images.length;
    slidesEl.style.transform = `translateX(-${idx*100}%)`;
    [...dots.children].forEach((d,k)=>d.classList.toggle('active',k===idx));
  }
  // dots
  images.forEach((_,i)=>{
    const b = document.createElement('button');
    if(i===0) b.classList.add('active');
    b.onclick = ()=>go(i);
    dots.appendChild(b);
  });
  $('.slide-control.prev', slider).onclick = ()=>go(idx-1);
  $('.slide-control.next', slider).onclick = ()=>go(idx+1);
  // auto play
  setInterval(()=>go(idx+1), 5000);
}

// Search
$('#searchInput').addEventListener('input', e=>{
  const q = e.target.value.toLowerCase().trim();
  const list = state.products.filter(p=> p.name.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q));
  renderProducts(list);
});

// Checkout
function renderCheckout(){
  const wrap = $('#checkoutItems');
  wrap.innerHTML='';
  if(state.cart.length===0){
    wrap.innerHTML = '<em>Keranjang kosong.</em>';
  }else{
    state.cart.forEach(i=>{
      const row = document.createElement('div');
      row.className='row';
      row.innerHTML = `<span>${i.name} × ${i.qty}</span><strong>${fmtIDR(i.price*i.qty)}</strong>`;
      wrap.appendChild(row);
    });
  }
  $('#checkoutTotal').textContent = fmtIDR(cartTotal());
}

$('#checkoutForm').addEventListener('submit', e=>{
  e.preventDefault();
  if(state.cart.length===0){ alert('Keranjang masih kosong.'); return; }
  const data = Object.fromEntries(new FormData(e.target).entries());
  const order = {
    id: 'KNQ' + Math.floor(100000 + Math.random()*900000),
    items: state.cart,
    total: cartTotal(),
    customer: data,
    createdAt: new Date().toISOString()
  };
  localStorage.setItem('knq_last_order', JSON.stringify(order));
  state.cart = [];
  saveCart();
  renderCart();
  renderCheckout();
  $('#checkoutForm').classList.add('hidden');
  $('#orderSuccess').classList.remove('hidden');
  $('#orderId').textContent = order.id;
  window.location.hash = '#checkout';
});

$('#backToShop').onclick = ()=>{ window.location.hash = '#produk'; };
$('#continueShopping').onclick = ()=>{
  $('#orderSuccess').classList.add('hidden');
  $('#checkoutForm').classList.remove('hidden');
  window.location.hash = '#produk';
};

// Nav buttons
$('#cartBtn').onclick = ()=>{ renderCart(); openCart(); };
$('#closeCart').onclick = closeCart;
$('#goCheckout').onclick = ()=>{ renderCheckout(); closeCart(); window.location.hash = '#checkout'; };
$('#toTop').onclick = (e)=>{ e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'}); };

// Audio toggle (user gesture to comply with autoplay policies)
const audioEl = $('#bg-audio');
$('#audioToggle').onclick = async ()=>{
  if(audioEl.paused){
    try{ await audioEl.play(); $('#audioToggle').textContent = '⏸️ Hentikan Backsound'; }
    catch(err){ alert('Tidak bisa memutar audio otomatis. Coba klik lagi.'); }
  }else{
    audioEl.pause(); $('#audioToggle').textContent = '🎵 Putar Backsound';
  }
};

// Init
window.addEventListener('DOMContentLoaded', ()=>{
  $('#year').textContent = new Date().getFullYear();
  initSlider();
  renderProducts();
  updateCartCount();
});
