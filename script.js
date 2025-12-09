/* Data (from your instructions): names, prices per 100g, compositions & notes */
const products = [
  { id:1, name:"Salade César", price:13.5,
    comp:"Laitue • Poulet à l'ail • Tomates cerises • Oignons • Œuf • Sauce César maison",
    note:"Une salade classique, fraîche et riche en protéines." },

  { id:2, name:"Slayta GramFit", price:30,
    comp:"Laitue • Carottes • Concombre • Maïs • Fruits de saison • Amandes effilées • Corcorape",
    note:"Le mix parfait entre croquant, fraîcheur et vitamines." },

  { id:3, name:"Goffy Slayta", price:35,
    comp:"Épinards • Laitue • Concombre • Tomates cerises • Carottes râpées • Poulet grillé • Sauce légère",
    note:"Salade complète et équilibrée, idéale pour les sportifs." },

  { id:4, name:"Mouka PowerPlate", price:40,
    comp:"Poulet grillé • Légumes sautés • Riz complet",
    note:"Assiette protéinée et saine pour booster ton énergie." },

  { id:5, name:"Care ChikeRice", price:45,
    comp:"Poulet sauté au curry rouge • Riz • Épinards • Tomates cerises",
    note:"Un plat savoureux et légèrement épicé qui rassasie sans alourdir." },

  { id:6, name:"Omletta's Gram", price:25,
    comp:"Œufs • Épinards frais • Fromage blanc • Tomate • Huile d’olive • Herbes",
    note:"Une omelette healthy parfaite pour le déjeuner ou le dîner." }
];

let cart = []; // each item: {id, name, price, weight, lineTotal}

/* Helpers */
function q(selector){ return document.querySelector(selector); }
function qA(selector){ return document.querySelectorAll(selector); }

/* Render products */
function renderProducts(){
  const list = q("#product-list");
  list.innerHTML = "";
  products.forEach(p=>{
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${p.name}</h3>
      <div class="price">${p.price} DT / 100g</div>
      <div class="comp">${p.comp}</div>
      <div class="note small">🍃 ${p.note}</div>

      <div class="controls">
        <label class="small">Poids (g)</label>
        <input type="number" id="w-${p.id}" min="50" step="50" value="100" />
        <button class="btn primary" onclick="addToCart(${p.id})">3abi l9offa</button>
      </div>
    `;
    list.appendChild(card);
  });
}

/* Add to cart */
function addToCart(id){
  const p = products.find(x=>x.id===id);
  const weightEl = document.getElementById(`w-${id}`);
  const weight = parseInt(weightEl.value) || 100;
  const line = (p.price * weight) / 100; // price per 100g
  cart.push({ id:p.id, name:p.name, price:p.price, weight, lineTotal: line });
  renderCart();
}

/* Render cart (stays on same page) */
function renderCart(){
  const container = q("#cart-items");
  const summary = q("#cart-summary");
  container.innerHTML = "";

  if(cart.length === 0){
    container.innerHTML = `<p class="small">9oftk Fergha</p>`;
    summary.innerHTML = "";
    q("#order-btn").style.display = "none";
    return;
  }

  q("#order-btn").style.display = "block";

  let total = 0;
  cart.forEach((it, idx)=>{
    total += it.lineTotal;
    const row = document.createElement("div");
    row.className = "cart-line";
    row.innerHTML = `
      <div class="meta">
        <div class="title">${it.name}</div>
        <div class="sub">${it.weight} g — ${it.lineTotal.toFixed(2)} DT</div>
      </div>
      <div>
        <button class="btn secondary" onclick="removeCart(${idx})">Fassakh</button>
      </div>
    `;
    container.appendChild(row);
  });

  summary.innerHTML = `<div>Total : <strong>${total.toFixed(2)} DT</strong></div>`;
}

/* Remove item */
function removeCart(index){
  cart.splice(index,1);
  renderCart();
}

/* Clear cart */
function clearCart(){
  if(!confirm("Vider complètement la 9offa ?")) return;
  cart = [];
  renderCart();
}

/* Open order section (scroll to it) */
function openOrder(){
  if(cart.length === 0){ alert("9oftk Fergha — ajoute au moins un produit."); return; }
  window.location.hash = "#order";
  // show the invoice area hidden until confirmed (invoice shown below)
}

/* Toggle other city */
q("#cust-city")?.addEventListener?.("change", function(){
  const other = q("#cust-city-other"); // in some versions id differs; guard
});
/* but we used ids in HTML different; add event for dynamic show */
document.addEventListener("change", function(e){
  if(e.target && e.target.id === "cust-city"){
    const otherInput = q("#cust-city-other") || q("#cust-city-other") ; // fallback
    // our HTML uses id "cust-city-other"? In main file we used "cust-city-other"? ensure id match:
  }
});

/* Hook order form submit */
q("#order-form").addEventListener("submit", function(ev){
  ev.preventDefault();
  // gather customer info (IDs from HTML)
  const name = q("#cust-name")?.value || q("#name")?.value;
  const phone = q("#cust-phone")?.value || q("#phone")?.value;
  let city = (q("#cust-city")?.value) || (q("#cust-city")?.value);
  if(city === "Autre"){ const alt = q("#cust-city-other") || q("#cust-city-other"); if(alt) city = alt.value; }
  const address = q("#cust-address")?.value || q("#cust-address")?.value;

  // validate
  if(!name || !phone || !city || !address){ alert("Remplis tous les champs de livraison."); return; }

  // compute totals
  const subtotal = cart.reduce((s,it)=>s + it.lineTotal, 0);
  const delivery = 8;
  const total = subtotal + delivery;

  // build invoice HTML
  const inv = q("#invoice");
  inv.style.display = "block";
  inv.innerHTML = `
    <div class="invoice">
      <h3>Facture — GramFit Tounsi</h3>
      <p><strong>Client :</strong> ${name}</p>
      <p><strong>Téléphone :</strong> ${phone}</p>
      <p><strong>Adresse :</strong> ${address}, ${city}</p>
      <hr />
      <h4>Détails commande</h4>
      <ul>
        ${cart.map(it=>`<li>${it.name} — ${it.weight} g : ${it.lineTotal.toFixed(2)} DT</li>`).join("")}
      </ul>
      <p class="small"><strong>Sous-total :</strong> ${subtotal.toFixed(2)} DT</p>
      <p class="small"><strong>Frais de livraison :</strong> ${delivery.toFixed(2)} DT</p>
      <p class="small"><strong>Délai estimé :</strong> 3 jours</p>
      <h3>Total : ${total.toFixed(2)} DT</h3>
    </div>
  `;

  // after showing invoice you may keep cart or clear it — keep it but you can clear if desired
});

/* Init */
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts = renderProducts || function(){};
renderProducts();
renderCart();
