/* REFILLANE app */
const ROOT = location.pathname.includes("/pages/") ? "../" : "";
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

/* Cart */
const cart = {
  read(){ try{ return JSON.parse(localStorage.getItem("refillane-cart")) || [] }catch{ return [] } },
  write(items){ localStorage.setItem("refillane-cart", JSON.stringify(items)); paintCartCount(); },
  add(item){
    const items = cart.read();
    const found = items.find(i => i.game===item.game && i.pack===item.pack && i.player===item.player);
    if(found) found.qty += 1; else items.push({...item, qty:1});
    cart.write(items);
  },
  count(){ return cart.read().reduce((a,i)=>a+i.qty,0) },
  total(){ return cart.read().reduce((a,i)=>a+i.price*i.qty,0) }
};
function paintCartCount(){ $$(".cart-count").forEach(el => el.textContent = cart.count()); }

let toastTimer;
function toast(msg){
  let el = $(".toast");
  if(!el){ el = document.createElement("div"); el.className="toast"; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove("show"), 2600);
}

/* Game cards */
function coverHTML(g){
  if(g.img) return `<img src="${ROOT}images/${g.img}" alt="${g.name}" loading="lazy">`;
  return `<div class="cover-art" style="background:${g.art[1]}"><span>${g.art[0]}</span></div>`;
}
function cardHTML(g){
  return `<article class="card" data-name="${g.name.toLowerCase()}" data-cat="${g.cat}">
    <a href="${ROOT}pages/top-up.html?game=${g.id}"><div class="cover">${g.hot?'<span class="tag">Popular</span>':''}${coverHTML(g)}</div></a>
    <div class="card-body">
      <h3>${g.name}</h3>
      <p class="card-meta">${g.currency} · Player ID</p>
      <div class="card-row">
        <p class="from">From<b>${money(g.from)}</b></p>
        <a class="mini-btn" href="${ROOT}pages/top-up.html?game=${g.id}">Top up</a>
      </div>
    </div>
  </article>`;
}
function renderGrid(el, games){
  el.innerHTML = games.length ? games.map(cardHTML).join("")
    : `<p class="empty">No game matches that search.</p>`;
}

/* Home + catalog filtering */
function initCatalog(){
  const grid = $("#gameGrid"); if(!grid) return;
  const limit = Number(grid.dataset.limit || GAMES.length);
  let cat = "all", query = "", sort = "popular";
  const searchInput = $("#gameSearch");
  const params = new URLSearchParams(location.search);
  if(params.get("q") && searchInput){ searchInput.value = params.get("q"); query = params.get("q").toLowerCase(); }
  function paint(){
    let list = GAMES.filter(g =>
      (cat==="all" || g.cat===cat) &&
      (g.name.toLowerCase().includes(query) || g.currency.toLowerCase().includes(query)));
    if(sort==="price-low") list = [...list].sort((a,b)=>a.from-b.from);
    if(sort==="price-high") list = [...list].sort((a,b)=>b.from-a.from);
    if(sort==="name") list = [...list].sort((a,b)=>a.name.localeCompare(b.name));
    if(sort==="popular") list = [...list].sort((a,b)=>(b.hot?1:0)-(a.hot?1:0));
    renderGrid(grid, list.slice(0, limit));
    const count = $("#gameCount");
    if(count) count.textContent = `${list.length} game${list.length===1?"":"s"}`;
  }
  $$(".chip").forEach(chip => chip.addEventListener("click", () => {
    $$(".chip").forEach(c=>c.classList.remove("on")); chip.classList.add("on");
    cat = chip.dataset.cat; paint();
  }));
  if(searchInput) searchInput.addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); paint(); });
  const sortSel = $("#sortSel");
  if(sortSel) sortSel.addEventListener("change", e => { sort = e.target.value; paint(); });
  paint();
}

/* Top-up page */
function initTopUp(){
  const root = $("#topup"); if(!root) return;
  const params = new URLSearchParams(location.search);
  let game = gameById(params.get("game"));
  let pack = game.packs[1] || game.packs[0];

  const select = $("#gameSelect");
  select.innerHTML = GAMES.map(g=>`<option value="${g.id}">${g.name}</option>`).join("");
  select.value = game.id;

  function paint(){
    $("#pickCover").innerHTML = coverHTML(game);
    $("#pickName").textContent = game.name;
    $("#pickMeta").textContent = `${game.currency} · delivered to your Player ID`;
    $("#packs").innerHTML = game.packs.map(([amount,price],i)=>`
      <button type="button" class="pack ${pack[0]===amount?"on":""}" data-i="${i}">
        <b>${amount.toLocaleString()}</b><span>${game.currency}</span>
        <span class="price">${money(price)}</span>
      </button>`).join("");
    $$("#packs .pack").forEach(btn => btn.addEventListener("click", () => {
      pack = game.packs[Number(btn.dataset.i)]; paint();
    }));
    $("#sumGame").textContent = game.name;
    $("#sumPack").textContent = `${pack[0].toLocaleString()} ${game.currency}`;
    $("#sumPrice").textContent = money(pack[1]);
    $("#sumTotal").textContent = money(pack[1]);
  }
  select.addEventListener("change", () => { game = gameById(select.value); pack = game.packs[1] || game.packs[0]; paint(); });
  $("#addCart").addEventListener("click", () => {
    const player = $("#playerId").value.trim();
    if(!player){ toast("Enter your Player ID first"); $("#playerId").focus(); return; }
    cart.add({game:game.id, pack:pack[0], price:pack[1], player});
    toast(`${game.name} added to cart`);
  });
  $("#buyNow").addEventListener("click", () => {
    const player = $("#playerId").value.trim();
    if(!player){ toast("Enter your Player ID first"); $("#playerId").focus(); return; }
    cart.add({game:game.id, pack:pack[0], price:pack[1], player});
    location.href = ROOT + "pages/checkout.html";
  });
  paint();
}

/* Cart page */
function initCart(){
  const list = $("#cartList"); if(!list) return;
  function paint(){
    const items = cart.read();
    if(!items.length){
      list.innerHTML = `<p class="empty">Your cart is empty.<br><br><a class="btn" href="${ROOT}pages/games.html">Browse games</a></p>`;
    } else {
      list.innerHTML = items.map((i,idx)=>{
        const g = gameById(i.game);
        return `<div class="cart-item">
          <div class="cover">${coverHTML(g)}</div>
          <div><h3>${g.name}</h3><p>${i.pack.toLocaleString()} ${g.currency} · ID ${i.player}</p>
          <button class="remove" data-remove="${idx}">Remove</button></div>
          <div class="qty"><button data-dec="${idx}" aria-label="Less">−</button><b>${i.qty}</b><button data-inc="${idx}" aria-label="More">+</button></div>
          <p class="item-price">${money(i.price*i.qty)}</p>
        </div>`;
      }).join("");
    }
    $("#cartSubtotal").textContent = money(cart.total());
    $("#cartTotal").textContent = money(cart.total());
    const checkoutBtn = $("#toCheckout");
    if(checkoutBtn) checkoutBtn.style.opacity = items.length ? "1" : ".45";
    $$("[data-inc]").forEach(b=>b.addEventListener("click",()=>{ const it=cart.read(); it[b.dataset.inc].qty++; cart.write(it); paint(); }));
    $$("[data-dec]").forEach(b=>b.addEventListener("click",()=>{ const it=cart.read(); const i=it[b.dataset.dec]; i.qty--; cart.write(it.filter(x=>x.qty>0)); paint(); }));
    $$("[data-remove]").forEach(b=>b.addEventListener("click",()=>{ const it=cart.read(); it.splice(b.dataset.remove,1); cart.write(it); paint(); }));
  }
  paint();
}

/* Checkout page */
function initCheckout(){
  const root = $("#checkout"); if(!root) return;
  const items = cart.read();
  $("#orderItems").innerHTML = items.length
    ? items.map(i=>{ const g=gameById(i.game);
        return `<div class="summary-row"><span>${g.name} · ${i.pack.toLocaleString()} ${g.currency} × ${i.qty}</span><b>${money(i.price*i.qty)}</b></div>`; }).join("")
    : `<p class="empty">Your cart is empty.</p>`;
  $("#orderTotal").textContent = money(cart.total());
  $("#placeOrder").addEventListener("click", () => {
    const email = $("#email").value.trim();
    if(!items.length){ toast("Your cart is empty"); return; }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ toast("Enter a valid email"); $("#email").focus(); return; }
    const orderNo = "RL-" + Math.floor(100000 + Math.random()*900000);
    localStorage.setItem("refillane-cart", "[]"); paintCartCount();
    root.innerHTML = `<div class="success">
      <div class="tick">✓</div>
      <h1>Order placed</h1>
      <p>Order <b>${orderNo}</b> is on its way. Your top-up goes to the Player ID in your cart, and the receipt goes to ${email}.</p>
      <a class="btn" href="${ROOT}pages/games.html">Top up another game</a>
    </div>`;
    window.scrollTo({top:0, behavior:"smooth"});
  });
}

/* Shared */
document.addEventListener("DOMContentLoaded", () => {
  paintCartCount();
  const menuBtn = $(".menu-btn"), nav = $("nav.main");
  if(menuBtn && nav) menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
  const heroSearch = $("#heroSearch");
  if(heroSearch) heroSearch.addEventListener("submit", e => {
    e.preventDefault();
    const q = $("#heroQuery").value.trim();
    location.href = ROOT + "pages/games.html" + (q ? "?q=" + encodeURIComponent(q) : "");
  });
  initCatalog(); initTopUp(); initCart(); initCheckout();
});
