
const products = [
  { name: "Manila", price: 700 },
  { name: "Gaba", price: 700 },
  { name: "Cake", price: 700 },
  { name: "Mandasi", price: 700 },
  { name: "Maring", price: 700 },
  { name: "Sugar", price: 700 },
  { name: "zigege", price: 700 },
  { name: "Tondido", price: 700 },
  { name: "zitumbuwa", price: 700 },
  { name: "Bread", price: 700 }
];

const container = document.getElementById("products");
const totalEl = document.getElementById("total");
const cartInput = document.getElementById("cartData");

let html = "";

products.forEach((p, i) => {
  html += `
    <div class="product">
      <input type="checkbox" class="item" data-i="${i}">
      <span class="name">${p.name}</span>
      <span class="price">MK ${p.price}</span>
      <input type="number" class="qty" min="1" value="1" data-q="${i}">
    </div>
  `;
});

container.innerHTML = html;

// calculate total
function updateTotal() {
  let total = 0;
  let cart = [];

  document.querySelectorAll(".item").forEach(cb => {
    if (cb.checked) {
      const i = cb.dataset.i;
      const qtyInput = document.querySelector(`.qty[data-q="${i}"]`);
      const qty = parseInt(qtyInput.value) || 1;
      const item = products[i];

      total += item.price * qty;

      cart.push({
        name: item.name,
        price: item.price,
        qty: qty
      });
    }
  });

  totalEl.textContent = total;
  cartInput.value = JSON.stringify(cart);
}

container.addEventListener("change", updateTotal);