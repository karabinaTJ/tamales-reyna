const products = [
  {id:1,name:'Tamal de carne en salsa roja',price:35,cat:'Tamales',emoji:'🫔'},
  {id:2,name:'Tamal de pollo en salsa verde',price:35,cat:'Tamales',emoji:'🫔'},
  {id:3,name:'Tamal de rajas con queso',price:35,cat:'Tamales',emoji:'🫔'},
  {id:4,name:'Tamal de elote',price:35,cat:'Tamales',emoji:'🌽'},
  {id:5,name:'Tamal de piña',price:35,cat:'Tamales dulces',emoji:'🍍'},
  {id:6,name:'Tamal de nuez',price:35,cat:'Tamales dulces',emoji:'🥜'},
  {id:7,name:'Tamal de fresa',price:35,cat:'Tamales dulces',emoji:'🍓'},
  {id:8,name:'Tamal preparado',price:60,cat:'Especialidades',emoji:'🫔'},
  {id:9,name:'Tamaelote',price:85,cat:'Especialidades',emoji:'🌽'},
  {id:10,name:'Tostielotes',price:85,cat:'Especialidades',emoji:'🌶️'},
  {id:11,name:'Elote chico (10 oz)',price:45,cat:'Elotes',emoji:'🌽'},
  {id:12,name:'Elote mediano (12 oz)',price:55,cat:'Elotes',emoji:'🌽'},
  {id:13,name:'Elote grande (16 oz)',price:85,cat:'Elotes',emoji:'🌽'},
  {id:14,name:'Frijoles puercos (½ litro)',price:55,cat:'Complementos',emoji:'🫘'},
  {id:15,name:'Champurrado chico',price:35,cat:'Bebidas',emoji:'☕'},
  {id:16,name:'Champurrado (½ litro)',price:55,cat:'Bebidas',emoji:'☕'},
  {id:17,name:'Champurrado (1 litro)',price:100,cat:'Bebidas',emoji:'☕'},
  {id:18,name:'Salsa verde',price:10,cat:'Complementos',emoji:'🥣'},
  {id:19,name:'Salsa de tortilla y aceite',price:15,cat:'Complementos',emoji:'🥣'}
];
let cart = {};
let activeCategory = 'Todos';
const categories = ['Todos', ...new Set(products.map(p=>p.cat))];
const $ = s => document.querySelector(s);
const money = n => '$' + n.toLocaleString('es-MX') + ' MXN';
function renderFilters(){ $('#filters').innerHTML = categories.map(c=>`<button class="filter ${c===activeCategory?'active':''}" data-cat="${c}">${c}</button>`).join(''); }
function renderProducts(){
  const visible = activeCategory==='Todos' ? products : products.filter(p=>p.cat===activeCategory);
  $('#products').innerHTML = visible.map(p=>`<article class="product-card"><div class="product-emoji">${p.emoji}</div><div class="product-info"><h3>${p.name}</h3><p>${p.cat}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="Agregar ${p.name}">+</button></div></div></article>`).join('');
}
function totals(){let count=0,total=0;for(const [id,qty] of Object.entries(cart)){const p=products.find(x=>x.id===Number(id));count+=qty;total+=p.price*qty;}return {count,total};}
function renderCart(){const entries=Object.entries(cart).filter(([,q])=>q>0);$('#cartItems').innerHTML=entries.length?entries.map(([id,qty])=>{const p=products.find(x=>x.id===Number(id));return `<div class="cart-line"><div><b>${p.name}</b><small>${money(p.price)} c/u</small></div><div class="qty-controls"><button data-qty="${id}" data-delta="-1" aria-label="Quitar uno">−</button><b>${qty}</b><button data-qty="${id}" data-delta="1" aria-label="Agregar uno">+</button></div></div>`}).join(''):'<p class="empty-cart">Todavía no agregas productos.</p>';const t=totals();$('#cartCount').textContent=t.count;$('#cartTotal').textContent=money(t.total);}
function openCart(){ $('#overlay').hidden=false;$('#cartPanel').classList.add('open');$('#cartPanel').setAttribute('aria-hidden','false'); }
function closeCart(){ $('#overlay').hidden=true;$('#cartPanel').classList.remove('open');$('#cartPanel').setAttribute('aria-hidden','true'); }
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200);}
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;activeCategory=b.dataset.cat;renderFilters();renderProducts();});
$('#products').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const id=b.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();toast('Producto agregado al pedido');});
$('#cartItems').addEventListener('click',e=>{const b=e.target.closest('[data-qty]');if(!b)return;const id=b.dataset.qty;cart[id]=(cart[id]||0)+Number(b.dataset.delta);if(cart[id]<=0)delete cart[id];renderCart();});
$('#cartButton').addEventListener('click',openCart);$('#closeCart').addEventListener('click',closeCart);$('#overlay').addEventListener('click',closeCart);
$('#checkoutForm').addEventListener('submit',e=>{e.preventDefault();const t=totals();if(!t.count){toast('Agrega al menos un producto');return;}const data=new FormData(e.currentTarget);const lines=Object.entries(cart).map(([id,q])=>`${q} × ${products.find(p=>p.id===Number(id)).name}`).join('\n');const summary=`RESUMEN DE PRUEBA – TAMALES REYNA\nNombre: ${data.get('name')}\nTeléfono: ${data.get('phone')}\nPago al recoger: ${data.get('payment')}\n\n${lines}\n\nTotal: ${money(t.total)}\n\nEste pedido todavía no se envía al negocio.`;window.alert(summary);});
renderFilters();renderProducts();renderCart();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));}
