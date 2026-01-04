const productsDiv = document.getElementById("products");
const search = document.getElementById("search");
const category = document.getElementById("category");

function showProducts(list){
 productsDiv.innerHTML="";
 list.forEach(p=>{
  let discount = Math.round(((p.oldPrice-p.price)/p.oldPrice)*100);
  productsDiv.innerHTML += `
  <div class="card">
    <img src="${p.image}">
    <h3>${p.name}</h3>
    <span class="badge">${p.condition}</span>
    <p><del>₹${p.oldPrice}</del> <b>₹${p.price}</b> <span class="off">${discount}% OFF</span></p>
    <button onclick="addToCart(${p.id})">Add to Cart</button>
  </div>`;
 });
}

showProducts(products);

search.onkeyup = ()=>{
 let val = search.value.toLowerCase();
 showProducts(products.filter(p=>p.name.toLowerCase().includes(val)));
};

category.onchange = ()=>{
 let val = category.value;
 showProducts(val==="all"?products:products.filter(p=>p.category===val));
};

function addToCart(id){
 let cart = JSON.parse(localStorage.getItem("cart")) || [];
 cart.push(products.find(p=>p.id===id));
 localStorage.setItem("cart",JSON.stringify(cart));
 document.getElementById("cart-count").innerText = cart.length;
 alert("Added to cart");
}

document.getElementById("cart-count").innerText =
(JSON.parse(localStorage.getItem("cart"))||[]).length;