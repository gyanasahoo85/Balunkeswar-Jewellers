// Basic interactivity: mobile nav, populate demo products, intersection reveal
document.addEventListener('DOMContentLoaded', function(){
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
    navToggle.classList.toggle('open');
  });

  // product demo data
  const products = [
    {title:'Traditional Gold Necklace', price:'₹ 95,000', desc:'22k gold, handcrafted design'},
    {title:'Diamond Solitaire Ring', price:'₹ 125,000', desc:'0.75 ct certified diamond'},
    {title:'Temple Jewellery Set', price:'₹ 150,000', desc:'Classic motifs, temple style'},
    {title:'Pearl & Gold Bracelet', price:'₹ 45,000', desc:'Freshwater pearls with 14k gold'},
    {title:'Minimal Gold Pendant', price:'₹ 18,500', desc:'Everyday elegance'},
    {title:'Classic Jhumka Earrings', price:'₹ 32,200', desc:'Lightweight & elegant'}
  ];
  const grid = document.getElementById('product-grid');
  products.forEach(p => {
    const card = document.createElement('article');
    card.className = 'card reveal';
    card.innerHTML = `
      <div class="product-image">${p.title.split(' ')[0]}</div>
      <h4 class="product-title">${p.title}</h4>
      <div class="price">${p.price}</div>
      <p style="color:var(--muted);margin-top:0.5rem">${p.desc}</p>
    `;
    grid.appendChild(card);
  });

  // simple reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, {threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
