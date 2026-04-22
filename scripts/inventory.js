
const products = [
  { name: "Manila", price: 700, remain: 100,expire: "2024-12-31" },
  { name: "Gaba", price: 700, remain: 100,expire: "2024-12-31" },
  { name: "Cake", price: 700, remain: 100,expire: "2024-12-31" },
  { name: "Mandasi", price: 700, remain: 100,expire: "2024-12-31" },
  { name: "Maring", price: 700, remain: 100,expire: "2024-12-31" },
  { name: "Sugar", price: 700, remain: 100,expire: "2024-12-31" },
  { name: "Tondido", price: 700, remain: 100,expire: "2024-12-31" },
  { name: "Zigege", price: 700, remain: 100,expire: "2024-12-31" },
  { name: "zitumbuwa", price: 700, remain: 100,expire: "2024-12-31" },
  { name: "Bread", price: 700, remain: 100,expire: "2024-12-31" },
  
];

const container = document.getElementById("products");
const totalEl = document.getElementById("total");
const cartInput = document.getElementById("cartData");

let html = "";

products.forEach((p, i) => {
  html += `
    <div class="product">
      <div class="item" data-i="${i}"></div>
      <span class="name">${p.name}</span>
      <span class="price">MK ${p.price}</span>
      <div class="qty">${parseInt(p.remain)}</div>
      <div class="expire">${p.expire}</div>
    </div>
  `;
});

container.innerHTML = html;
