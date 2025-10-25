// ========= BOOK DATA ============
const booksData = [
 {
 id: 1, title: "The Mind of Ainshtaine", author: "Matt Haig", price: 16.99, rental_price: 3.99, rating: 4.5, genre: "Fiction", cover: "images.jpg" , // <-- التعديل هنا
 },
 {
 id: 2, title: "Harry Potter", author: "James Clear", price: 18.99, rental_price: 4.50, rating: 4.8, genre: "Self-Help", cover: "download (2).jpg", // <-- التعديل هنا
 },
 {
 id: 3, title: "Animi", author: "Andy Weir", price: 19.99, rental_price: 4.99, rating: 4.7, genre: "Science Fiction", cover: "download (3).jpg", // <-- التعديل هنا
 },
 {
 id: 4, title: "The Pyramids", author: "Morgan Housel", price: 15.99, rental_price: 3.50, rating: 4.6, genre: "Finance", cover: "download (5).jpg", // <-- التعديل هنا
 },
 {
   id: 5, title: "Spider Man 2", author: "Tara Westover", price: 14.99, rental_price: 3.25, rating: 4.9, genre: "Memoir", cover: "download.jpg", // <-- التعديل هنا
},
 {
 id: 6, title: " Onyx Srtorm", author: "Delia Owens", price: 17.99, rental_price: 4.25, rating: 4.4, genre: "Fiction", cover: "images (1).jpg", // <-- التعديل هنا
 },
 {
   id: 7, title: "Lionel Messi", author: "Yuval Noah Harari", price: 20.99, rental_price: 5.00, rating: 4.8, genre: "History", cover: "Messi.jpg", // <-- التعديل هنا
  },
 {
 id: 8, title: "Booston Stories", author: "Alex Michaelides", price: 13.99, rental_price: 3.00, rating: 4.3, genre: "Thriller", cover: "images (1) copy.jpg", // <-- التعديل هنا
 },
 {
  id: 9, title: "ONYX Storm", author: "Michelle Obama", price: 22.99, rental_price: 5.50, rating: 4.9, genre: "Autobiography", cover: "images (1).jpg", // <-- التعديل هنا
 },
 {
  id: 10, title: "Journery of Brief", author: "Kristin Hannah", price: 18.99, rental_price: 4.50, rating: 4.6, genre: "Historical Fiction", cover: "A.jpg", // <-- التعديل هنا
 },
  {
  id: 11, title: "Tha Moom Africa", author: "Daniel Kahneman", price: 21.99, rental_price: 5.25, rating: 4.7, genre: "Psychology", cover: "images (2).jpg", // <-- التعديل هنا
 },
 {
  id: 12, title: "Animi Hugo 3", author: "Taylor Jenkins Reid", price: 16.99, rental_price: 3.99, rating: 4.8, genre: "Fiction", cover: "images (3).jpg", // <-- التعديل هنا
 },
];

let accountBalance = 125.5;
let userCart = [];

// ========= DOM ELEMENTS ==========
const booksGrid = document.getElementById('booksGrid');
const rentBooksGrid = document.getElementById('rentBooksGrid');
const cartBadge = document.getElementById('cartBadge');
const userBalance = document.getElementById('userBalance');
const subtotal = document.getElementById('subtotal');
const shipping = document.getElementById('shipping');
const total = document.getElementById('total');
const cartItems = document.getElementById('cartItems');
const emptyCart = document.getElementById('emptyCart');
const homePage = document.getElementById('homePage');
const rentPage = document.getElementById('rentPage');
const cartPage = document.getElementById('cartPage');
const continueShoppingLink = document.getElementById('continueShoppingLink');
const startShoppingBtn = document.getElementById('startShoppingBtn');
const backToHome = document.getElementById('backToHome');
const backToHomeFromRent = document.getElementById('backToHomeFromRent');
// Nav buttons
const cartBtn = document.getElementById('cartBtn');
const rentBtn = document.getElementById('rentBtn');
const allBtn = document.getElementById('allBtn');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileCart = document.getElementById('mobileCart');

// ========== UI: BOOKS & RENTAL =============
function createBookCard(book, isForRent=false) {
  const div = document.createElement('div');
  div.className = 'book-card';
  
  // --- التعديل الرئيسي هنا ---
  // استبدلنا الـ <div> الذي كان يحتوي على "📚"
  // بوسم <img> ليستخدم مسار الصورة
  div.innerHTML = `
    <img src="${book.cover}" alt="${book.title}" class="book-cover">
    <div class="book-details">
      <div class="book-title">${book.title}</div>
      <div class="book-author">${book.author}</div>
      <div class="book-price">$${isForRent ? book.rental_price.toFixed(2) : book.price.toFixed(2)}</div>
      <div class="book-rating">${'★'.repeat(Math.floor(book.rating)) + (book.rating%1>0.1?'½':'')}</div>
      ${isForRent ?
        `<div class="rental-period">
          <label>Duration: <select class="rental-duration" bookid="${book.id}">
            <option value="1">1 week</option>
            <option value="2">2 weeks</option>
            <option value="4">1 month</option>
          </select></label>
          <div class="rental-cost">Total: <span class="rental-total" bookid="${book.id}">$${book.rental_price.toFixed(2)}</span></div>
        </div>
        <button class="btn-card rent" onclick="rentBook(${book.id})">Rent Now</button>`
        :
        `<button class="btn-card" onclick="addToCart(${book.id})">Add to Cart</button>`}
    </div>
  `;
  return div;
}
// --- نهاية التعديل ---

function renderBooksGrid() {
  booksGrid.innerHTML = '';
  booksData.forEach(book => booksGrid.appendChild(createBookCard(book)));
}

function renderRentBooks() {
  rentBooksGrid.innerHTML = '';
  booksData.forEach(book => rentBooksGrid.appendChild(createBookCard(book, true)));
}

window.addToCart = function(id) {
  let book = booksData.find(b => b.id === id);
  if (!book) return;
  let found = userCart.find(item => item.id === id);
  if (found) found.qty += 1;
  else userCart.push({ ...book, qty: 1 });
  toast('Book added to cart');
  renderCartBadge();
};

window.rentBook = function(id) {
  toast('Book rented successfully!');
};

// ========== UI: BADGE ===========
function renderCartBadge() {
  cartBadge.textContent = userCart.reduce((sum,x)=>sum+x.qty, 0);
}

// ========== UI: CART ============
function renderCart() {
  if(userCart.length === 0) {
    cartItems.innerHTML = '';
    emptyCart.classList.remove('hidden');
    subtotal.textContent = '$0.00';
    total.textContent = '$0.00';
    return;
  }
  cartItems.innerHTML = '';
  emptyCart.classList.add('hidden');
  let sum = 0;
  userCart.forEach(item => {
    let row = document.createElement('div');
    row.className = 'cart-row';
    // ملاحظة: يمكنك أيضاً تغيير "📚" هنا إلى <img src="${item.cover}"> إذا أردت
    row.innerHTML = `<div class="row-cover">📚</div>
      <div class="row-title">${item.title}<span class="row-author">by ${item.author}</span></div>
      <div class="row-qty">
        <button class="btn-sm" onclick="changeQty(${item.id},-1)">-</button>
        <span class="qty">${item.qty}</span>
        <button class="btn-sm" onclick="changeQty(${item.id},1)">+</button>
      </div>
      <div class="row-price">$${(item.price*item.qty).toFixed(2)}</div>
      <button class="btn-sm remove" onclick="removeCart(${item.id})">✕</button>`;
    cartItems.appendChild(row);
    sum += (item.price*item.qty);
  });
  subtotal.textContent = `$${sum.toFixed(2)}`;
  let ship = 5;
  shipping.textContent = `$${ship.toFixed(2)}`;
  total.textContent = `$${(sum+ship).toFixed(2)}`;
}

window.changeQty = function(id,diff){
  let found = userCart.find(x=>x.id===id);
  if(!found) return;
  found.qty+=diff; 
  if(found.qty<=0) removeCart(id);
  renderCart();
  renderCartBadge();
}

window.removeCart = function(id){
  userCart = userCart.filter(x=>x.id!==id);
  renderCart();
  renderCartBadge();
}

// ========== UI: TOAST ===========
function toast(msg){
  let t = document.getElementById('toast'), m = document.getElementById('toastMessage');
  m.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 1800);
}

// ========== NAVIGATION & PAGES LOGIC ==========
function showPage(pageId){
  [homePage, rentPage, cartPage].forEach(p=>p.classList.add('hidden'));
  document.getElementById(pageId).classList.remove('hidden');
}

cartBtn.onclick = ()=>{ showPage('cartPage'); renderCart(); };
rentBtn.onclick = ()=>{ showPage('rentPage'); renderRentBooks(); };
mobileCart.onclick = ()=>{ showPage('cartPage'); renderCart(); };
backToHome.onclick = ()=>{ showPage('homePage'); };
continueShoppingLink.onclick = startShoppingBtn.onclick = ()=>{ showPage('homePage'); };
backToHomeFromRent.onclick = ()=>{ showPage('homePage'); };

// Hamburger menu
hamburger.onclick = ()=> { 
  mobileMenu.style.display = mobileMenu.style.display==='flex'?'none':'flex'; 
};

window.onclick = function(e){
  if(e.target!==hamburger && mobileMenu.style.display==='flex') {
    mobileMenu.style.display = 'none';
  }
};

mobileMenu.querySelectorAll('.mobile-link').forEach(link=>{
  link.onclick = ()=>{
    mobileMenu.style.display = 'none';
    if(link.dataset.action==='cart') cartBtn.onclick();
    else if(link.dataset.action==='rent') rentBtn.onclick();
    else showPage('homePage');
  };
});

// ========== INIT ============
document.addEventListener('DOMContentLoaded',()=>{
  renderBooksGrid();
  renderCartBadge();
  userBalance && (userBalance.textContent = `$${accountBalance.toFixed(2)}`);
});