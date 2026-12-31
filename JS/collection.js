document.addEventListener('DOMContentLoaded', () => {

  // 36 CULINARY GALLERY ITEMS
  const chefItems = [
    { id: 1, title: "Pan-Seared Wagyu & Truffle", category: "signature", filter: "signature", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80", desc: "A5 Japanese Wagyu with shaved black winter truffles & demi-glace." },
    { id: 2, title: "Artisanal Seafood Platter", category: "seafood", filter: "seafood", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80", desc: "King Crab legs, oysters, and poached langoustines on crushed ice." },
    { id: 3, title: "Deconstructed Raspberry Tart", category: "pastry", filter: "pastry", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80", desc: "Gold-leaf gelée, vanilla bean custard, and organic wild raspberries." },
    { id: 4, title: "Glazed Roasted Duck Breast", category: "meat", filter: "meat", img: "https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=800&q=80", desc: "Spiced honey glaze, candied kumquats, and parsnip silk." },
    { id: 5, title: "Minimalist Geometrics", category: "plating", filter: "plating", img: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&w=800&q=80", desc: "Avant-garde negative space technique with micro-herb garnishes." },
    { id: 6, title: "Precision Sear in Action", category: "kitchen", filter: "kitchen", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80", desc: "High-heat cast iron caramelization under chef supervision." },
    { id: 7, title: "Lobster Thermidor Modern", category: "seafood", filter: "seafood", img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80", desc: "Maine lobster tailored with Gruyère sabayon & cognac reduction." },
    { id: 8, title: "Dry-Aged Tomahawk Ribeye", category: "meat", filter: "meat", img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80", desc: "45-day dry-aged prime beef served over smoked rosemary." },
    { id: 9, title: "Chocolate Sphere Surprise", category: "pastry", filter: "pastry", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80", desc: "Dark Valrhona shell melted with warm espresso caramel." },
    { id: 10, title: "Botanical Garden Plating", category: "plating", filter: "plating", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80", desc: "Edible flowers, beet emulsions, and citrus oils." },
    { id: 11, title: "Flame Flambé Service", category: "kitchen", filter: "kitchen", img: "https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=800&q=80", desc: "Tableside flambé bringing theatrical intensity to dinner." },
    { id: 12, title: "Smoked Caviar Blinis", category: "signature", filter: "signature", img: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=800&q=80", desc: "Ossetra caviar served on buckwheat blinis with crème fraîche." },
    { id: 13, title: "Sous-Vide Lamb Rack", category: "meat", filter: "meat", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80", desc: "Herb-crusted lamb rack rendered at 54°C precision." },
    { id: 14, title: "Seared Chilean Sea Bass", category: "seafood", filter: "seafood", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80", desc: "Crispy skin sea bass resting on dashi broth with bok choy." },
    { id: 15, title: "Matcha Operations Tart", category: "pastry", filter: "pastry", img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80", desc: "Uji matcha mousse with white chocolate lattice finish." },
    { id: 16, title: "Monochrome Sauce Drops", category: "plating", filter: "plating", img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80", desc: "Symmetrical reduction drops forming concentric art." },
    { id: 17, title: "Plating Station Focus", category: "kitchen", filter: "kitchen", img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80", desc: "The quiet concentration before service pass-off." },
    { id: 18, title: "Foie Gras & Fig Compote", category: "signature", filter: "signature", img: "https://images.unsplash.com/photo-1515516969-d4008cc6241a?auto=format&fit=crop&w=800&q=80", desc: "Pan-seared duck liver paired with Mission fig reduction." },
    { id: 19, title: "Oysters Kilpatrick", category: "seafood", filter: "seafood", img: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=800&q=80", desc: "Fresh Pacific oysters grilled with smoky bacon crumble." },
    { id: 20, title: "Venison Tenderloin", category: "meat", filter: "meat", img: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=800&q=80", desc: "Wild venison served with juniper berry jus & roasted roots." },
    { id: 21, title: "Mango Passionfruit Pavlova", category: "pastry", filter: "pastry", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80", desc: "Light meringue, tropical gel, and fresh mint infusion." },
    { id: 22, title: "Zen Garden Plating", category: "plating", filter: "plating", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80", desc: "Asymmetrical balance inspired by Japanese rock gardens." },
    { id: 23, title: "Plating Tweezers Precision", category: "kitchen", filter: "kitchen", img: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=800&q=80", desc: "Micro-greens placed with culinary surgical precision." },
    { id: 24, title: "Truffle Risotto Sphere", category: "signature", filter: "signature", img: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=800&q=80", desc: "Carnaroli rice cooked in parmesan stock topped with truffle shavings." },
    { id: 25, title: "Octopus Carpaccio", category: "seafood", filter: "seafood", img: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80", desc: "Thinly sliced octopus dusted with smoked paprika & lemon pearls." },
    { id: 26, title: "Berkshire Pork Belly", category: "meat", filter: "meat", img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80", desc: "Crispy skin pork belly with apple cider reduction." },
    { id: 27, title: "Opera Cake Slice", category: "pastry", filter: "pastry", img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80", desc: "Almond sponge, coffee buttercream, and dark chocolate ganache." },
    { id: 28, title: "Brushstroke Sauce Canvas", category: "plating", filter: "plating", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80", desc: "Bold culinary strokes using balsamic glaze." },
    { id: 29, title: "Kitchen Pass Coordination", category: "kitchen", filter: "kitchen", img: "https://images.unsplash.com/photo-1512485694743-9cf159506172?auto=format&fit=crop&w=800&q=80", desc: "Final quality checks before dishes leave the kitchen pass." },
    { id: 30, title: "Golden Wagyu Slider", category: "signature", filter: "signature", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80", desc: "Wagyu patty encased in edible 24k gold leaf bun." },
    { id: 31, title: "Seared Jumbo Scallops", category: "seafood", filter: "seafood", img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80", desc: "Hokkaido scallops on cauliflower purée and chorizo crumble." },
    { id: 32, title: "Herb Crusted Veal Cutlet", category: "meat", filter: "meat", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80", desc: "Pan-fried tender veal with roasted heirloom tomatoes." },
    { id: 33, title: "Artisanal Soufflé", category: "pastry", filter: "pastry", img: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=800&q=80", desc: "Grand Marnier soufflé served immediately with vanilla bean pour." },
    { id: 34, title: "Architectural Tower Plating", category: "plating", filter: "plating", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80", desc: "Vertical elevation techniques maximizing visual presence." },
    { id: 35, title: "Kitchen Fire Management", category: "kitchen", filter: "kitchen", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80", desc: "Mastery over open-flame cooking stations." },
    { id: 36, title: "Grand Degustation Finale", category: "signature", filter: "signature", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80", desc: "12-course tasting menu final dessert assembly." }
  ];

  const grid = document.getElementById('galleryGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const countEl = document.getElementById('galleryCount');

  // RENDER GALLERY CARDS
  function renderGallery(filter = 'all') {
    grid.innerHTML = '';
    const filteredItems = filter === 'all' ? chefItems : chefItems.filter(item => item.filter === filter);
    
    countEl.textContent = `${filteredItems.length} COLLECTION PIECES`;

    filteredItems.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'tile-card';
      card.setAttribute('data-index', index);
      card.innerHTML = `
        <span class="tile-badge">${item.category}</span>
        <img src="${item.img}" alt="${item.title}" loading="lazy">
        <div class="tile-overlay">
          <h3 class="tile-title">${item.title}</h3>
          <p class="tile-desc">${item.desc}</p>
        </div>
      `;
      
      card.addEventListener('click', () => openLightbox(item));
      grid.appendChild(card);
    });
  }

  // FILTER CLICK HANDLERS
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.getAttribute('data-filter'));
    });
  });

  // LIGHTBOX HANDLERS
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbCat = document.getElementById('lightboxCategory');
  const lbClose = document.getElementById('lightboxClose');

  function openLightbox(item) {
    lbImg.src = item.img;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbCat.textContent = item.category.toUpperCase();
    lightbox.classList.add('active');
  }

  lbClose.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) lightbox.classList.remove('active'); });

  // INITIALIZE
  renderGallery();
});