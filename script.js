const data = {
  "CSE": [
    {id: 'cse-1', title:"Let Us C", author:"Yashavant Kanetkar", price:220, img:"images/Screenshot 2025-11-05 214052.png"},
    {id: 'cse-2', title:"Operating System Concepts", author:"Silberschatz", price:1250, img:"images/Screenshot 2025-11-05 214139.png"},
    {id: 'cse-3', title:"Database Management Systems", author:"Ramakrishnan", price:899, img:"images/Screenshot 2025-11-05 214245.png"}
  ],
  "CSE (AI)": [
    {id:'cseai-1', title:"Artificial Intelligence: A Modern Approach", author:"Russell & Norvig", price:1399, img:"images/Screenshot 2025-11-05 214320.png"},
    {id:'cseai-2', title:"Python Machine Learning", author:"Sebastian Raschka", price:899, img:"images/Screenshot 2025-11-05 214645.png"}
  ],
  "CSE (DS)": [
    {id:'cseds-1', title:"Introduction to Algorithms", author:"Cormen et al.", price:1599, img:"images/Screenshot 2025-11-05 214731.png"},
    {id:'cseds-2', title:"Data Structures & Algorithms in C++", author:"Adam Drozdek", price:799, img:"images/Screenshot 2025-11-05 214815.png"}
  ],
  "ECE": [
    {id:'ece-1', title:"Electronic Devices and Circuits", author:"Millman & Halkias", price:749, img:"images/Screenshot 2025-11-05 215017.png"},
    {id:'ece-2', title:"Digital Logic Design", author:"M. Morris Mano", price:499, img:"images/Screenshot 2025-11-05 215057.png"}
  ],
  "ME": [
    {id:'me-1', title:"Engineering Thermodynamics", author:"P.K. Nag", price:699, img:"images/Screenshot 2025-11-05 215203.png"},
    {id:'me-2', title:"Theory of Machines", author:"R.S. Khurmi", price:549, img:"images/Screenshot 2025-11-05 215248.png"}
  ],
  "Journal": [
    {id:'jour-1', title:"IEEE Transactions (Sample)", author:"IEEE", price:0, img:"images/Screenshot 2025-11-05 215416.png", note:"Subscription"},
    {id:'jour-2', title:"Elsevier Journal", author:"Elsevier", price:0, img:"https://ars.els-cdn.com/content/image/X24054526.jpg", note:"Research Papers"}
  ],
  "Novels": [
    {id:'novel-1', title:"The Alchemist", author:"Paulo Coelho", price:299, img:"https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg"},
    {id:'novel-2', title:"Atomic Habits", author:"James Clear", price:399, img:"images/Screenshot 2025-11-05 215504.png"},
    {id:'novel-3', title:"Wings of Fire", author:"A.P.J. Abdul Kalam", price:199, img:"images/Screenshot 2025-11-05 215554.png"}
  ],
  "Aptitude": [
    {id:'apt-1', title:"Quantitative Aptitude", author:"R.S. Aggarwal", price:399, img:"images/Screenshot 2025-11-05 215638.png"},
    {id:'apt-2', title:"Verbal & Nonverbal Reasoning", author:"R.S. Aggarwal", price:349, img:"images/Screenshot 2025-11-05 215721.png"}
  ]
};

const deptCovers = {
  "CSE": "images/Screenshot 2025-11-05 205120.png",
  "CSE (AI)": "images/Screenshot 2025-11-05 205249.png",
  "CSE (DS)": "images/Screenshot 2025-11-05 205330.png",
  "ECE": "images/Screenshot 2025-11-05 205441.png",
  "ME": "images/Screenshot 2025-11-05 205536.png",
  "Journal": "images/Screenshot 2025-11-05 205701.png",
  "Novels": "images/Screenshot 2025-11-05 213858.png",
  "Aptitude": "images/Screenshot 2025-11-05 213946.png"
};

const $ = q => document.querySelector(q);
const $$ = q => Array.from(document.querySelectorAll(q));

let cart = [];

function renderDepartments() {
  const deptNames = Object.keys(data);
  const deptButtons = $('#deptButtonsTop');
  const deptGrid = $('#deptGrid');
  deptButtons.innerHTML = '';
  deptGrid.innerHTML = '';

  deptNames.forEach(name => {
    const b = document.createElement('button');
    b.className = 'dept-btn';
    b.textContent = name;
    b.dataset.dept = name;
    b.onclick = () => openBooks(name);
    deptButtons.appendChild(b);

    const card = document.createElement('div');
    card.className = 'dept-card';

    const coverImg = deptCovers[name] || 'images/default_cover.png';

    card.innerHTML = `
      <img src="${coverImg}" alt="${name} cover" loading="lazy">
      <div class="dept-info">
        <h3>${name}</h3>
        <p class="muted">${data[name].length} recommended titles</p>
      </div>
    `;

    card.onclick = () => openBooks(name);
    deptGrid.appendChild(card);
  });
}

function openBooks(deptName){
  $$('.dept-btn').forEach(b => b.classList.toggle('active', b.dataset.dept === deptName));
  const bookGrid = $('#bookGrid');
  const titleEl = $('#booksTitle');
  bookGrid.innerHTML = '';
  const list = data[deptName] || [];
  titleEl.textContent = `${deptName} — Recommended Books`;

  list.forEach(b=>{
    const bc = document.createElement('div');
    bc.className = 'book-card';
    bc.innerHTML = `
      <img src="${b.img}" alt="${b.title}">
      <h4>${b.title}</h4>
      <p>${b.author}${b.note? ' · '+b.note : ''}</p>
      <div class="book-meta" style="margin-top:10px;">
        <div class="price">${b.price ? '₹'+b.price : 'Free'}</div>
        <button class="add-btn btn primary" data-id="${b.id}" aria-label="Add ${b.title} to cart" style="margin-top:8px;">Add</button>
      </div>
    `;
    bookGrid.appendChild(bc);
  });

  $('#books').style.display = 'block';
  setTimeout(()=>$('#books').scrollIntoView({behavior:'smooth'}),100);
}

function openDrawer(){
  $('#cartDrawer').classList.add('open');
  $('#drawerOverlay').classList.add('show');
  $('#cartDrawer').setAttribute('aria-hidden','false');
  $('#drawerOverlay').setAttribute('aria-hidden','false');
}
function closeDrawer(){
  $('#cartDrawer').classList.remove('open');
  $('#drawerOverlay').classList.remove('show');
  $('#cartDrawer').setAttribute('aria-hidden','true');
  $('#drawerOverlay').setAttribute('aria-hidden','true');
}

function refreshCartUI(){
  const itemsEl = $('#cartItems');
  itemsEl.innerHTML = '';
  let total = 0;
  cart.forEach((item, idx)=>{
    total += item.price || 0;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div style="flex:1">
        <h5 style="margin:0 0 6px;">${item.title}</h5>
        <p class="muted" style="margin:0;font-size:13px;">${item.author}</p>
      </div>
      <div style="text-align:right">
        <div style="font-weight:700">${item.price ? '₹'+item.price : 'Free'}</div>
        <button class="ghost" data-action="remove" data-idx="${idx}" style="margin-top:8px;border-radius:6px;padding:6px 8px;">Remove</button>
      </div>
    `;
    itemsEl.appendChild(div);
  });
  $('#cartCount').textContent = cart.length;
  $('#drawerCount').textContent = cart.length;
  $('#cartTotal').textContent = '₹' + total;
}

function addToCartById(id){
  for(const dept in data){
    const found = data[dept].find(b=>b.id===id);
    if(found){
      cart.push({...found});
      refreshCartUI();
      openDrawer();
      return;
    }
  }
}

function removeFromCart(idx){
  cart.splice(idx,1);
  refreshCartUI();
}
function clearCart(){
  cart = [];
  refreshCartUI();
}
function checkout(){
  closeDrawer();
  cart = [];
  refreshCartUI();
  $('#thankYouModal').style.display='grid';
  $('#thankYouModal').setAttribute('aria-hidden','false');
}

document.addEventListener('click',e=>{
  const t=e.target;

  if(t.closest('.add-btn')) addToCartById(t.dataset.id);
  if(t.closest('#openCartBtn')) openDrawer();
  if(t.closest('#closeCartBtn')) closeDrawer();
  if(t.closest('#drawerOverlay')) closeDrawer();

  if(t.closest('[data-action="remove"]')){
    removeFromCart(Number(t.dataset.idx));
  }

  if(t.closest('#checkoutBtn')) checkout();
  if(t.closest('#clearCartBtn')) clearCart();
  if(t.closest('#closeThankYou')) {
    $('#thankYouModal').style.display='none';
    $('#thankYouModal').setAttribute('aria-hidden','true');
  }
});

$('#exploreBtn').addEventListener('click', ()=>$('#departments').scrollIntoView({behavior:'smooth'}));
$('#aboutBtn').addEventListener('click', ()=>$('#about').scrollIntoView({behavior:'smooth'}));
$('#aboutLink').addEventListener('click', e=>{
  e.preventDefault();
  $('#about').scrollIntoView({behavior:'smooth'});
});
$('#backToDepts').addEventListener('click', ()=>{ $('#books').style.display='none'; $('#departments').scrollIntoView({behavior:'smooth'}); });

const menuBtn = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuBtn.addEventListener('click', () => {
  const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!expanded));
  navMenu.classList.toggle('open');
});

document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape'){
    closeDrawer();
    $('#thankYouModal').style.display='none';
    $('#thankYouModal').setAttribute('aria-hidden','true');
  }
});

renderDepartments();
refreshCartUI();
