// ===== Cakes Data =====
const cakes = [
{name: 'Mango Tiramisu', price: 370, img: 'https://www.happyfoodstube.com/wp-content/uploads/2018/08/mango-tiramisu-image.jpg'},
{name: 'Nutella Tiramisu', price: 400, img: 'http://gateaux-et-delices.com/wp-content/uploads/2017/04/Nutellamisu.jpg'},
{name: 'Pistachio Tiramisu', price: 420, img: 'http://repicesall.com/wp-content/uploads/2025/04/image-188.png'},
{name: 'Oreo Tiramisu', price: 350, img: 'https://practicallyhomemade.com/wp-content/uploads/2025/03/oreo-tiramisu-hero2-724x1024.jpg'},
{name: 'Blueberry Tiramisu', price: 390, img: 'https://mydailybites.com/wp-content/uploads/2025/07/qauh9zx90ol2jxa5wahx.webp'},
{name: 'Caramel Tiramisu', price: 410, img: 'https://recipesradiant.com/wp-content/uploads/2024/12/Tiramisu-au-Caramel-Beurre-Sale.webp'},
{name: 'Red Velvet Tiramisu', price: 430, img: 'https://amazingoriental.com/wp-content/uploads/2021/12/red-velvet-tiramisu_330x218px.jpg'}
];

// ===== Display Cakes (items.html only) =====
const cakeListDiv = document.getElementById('cakeList');
if(cakeListDiv){
  cakes.forEach(c => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <img src='${c.img}' alt='${c.name}'>
      <h3>${c.name}</h3>
      <p>₹${c.price}</p>
      <button onclick="addToCart('${c.name}', ${c.price})">Add</button>
    `;
    cakeListDiv.appendChild(div);
  });
}

// ===== Cart System =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Add item to cart
function addToCart(name, price){
  cart.push({name, price});
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(name + ' added to cart!');
}

// Remove item from cart
function removeItem(i){
  cart.splice(i, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  displayCart();
}

// Display cart items (cart.html)
function displayCart(){
  const list = document.getElementById('cartItems');
  const totalElem = document.getElementById('total');
  if(!list || !totalElem) return;

  list.innerHTML = '';
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price;
    const li = document.createElement('li');
    li.innerHTML = `${item.name} - ₹${item.price} <button onclick="removeItem(${i})">X</button>`;
    list.appendChild(li);
  });

  totalElem.innerText = `Total: ₹${total}`;
}
function addReview(){
  const name = document.getElementById('rName').value;
  const rate = document.getElementById('rRate').value;
  const text = document.getElementById('rText').value;
  const box = document.getElementById('reviewBox');

  if(name === "" || text === ""){
    alert("Please fill all fields");
    return;
  }

  // Display review on page
  const div = document.createElement('div');
  div.style.margin = "15px 0";
  div.innerHTML = `<strong>${name}</strong> ${rate}<br>${text}<hr>`;
  box.appendChild(div);

  // Save review to document
  const reviewData =
    `Name: ${name}\nRating: ${rate}\nReview: ${text}\n----------------------\n`;

  const file = new Blob([reviewData], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(file);
  a.download = "reviews.txt";
  a.click();

  // Clear fields
  document.getElementById('rName').value = "";
  document.getElementById('rText').value = "";
}

// Download bill
function downloadBill(){
  let total = cart.reduce((sum, item) => sum + item.price, 0);
  let bill = 'Tiramisu Heaven Bill\n\n';
  cart.forEach(i => bill += `${i.name} - ₹${i.price}\n`);
  bill += `\nTotal: ₹${total}\n\nThank you!`;
  
  const file = new Blob([bill], {type:'text/plain'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = 'Tiramisu_Bill.txt';
  a.click();
}
// Display cart automatically on cart.html
window.addEventListener('DOMContentLoaded', displayCart);