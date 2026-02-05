/* ===============================
   CATEGORY FILTER (FIXED + WORKING)
================================ */
function filterMenu(category) {
  const items = document.querySelectorAll('.item');

  // Hide all items
  items.forEach(item => {
    item.classList.remove('show');
    item.style.display = 'none';
  });

  // Get category items
  const categoryItems = document.querySelectorAll('.item.' + category);

  if (categoryItems.length === 0) return;

  // Show category items
  categoryItems.forEach(item => {
    item.style.display = 'block';
  });

  // ⚠️ IMPORTANT: wait for browser paint, then scroll
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      categoryItems[0].scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      categoryItems.forEach(item => {
        item.classList.add('show');
      });
    });
  });

  // Active button
  document.querySelectorAll('.categories button').forEach(btn => {
    btn.classList.remove('active');
  });

  const activeBtn = [...document.querySelectorAll('.categories button')]
    .find(btn => btn.getAttribute('onclick')?.includes(category));

  if (activeBtn) activeBtn.classList.add('active');
}

/* ===============================
   PAGE LOAD → DEFAULT COCKTAIL
================================ */
window.addEventListener('DOMContentLoaded', () => {
  filterMenu('cocktail');
});

/* ===============================
   CATEGORY AUTO-CENTER (MOBILE)
================================ */
document.querySelectorAll('.categories button').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest'
    });
  });
});

/* ===============================
   CATEGORY SCROLL ARROWS
================================ */
function scrollCategories(dir) {
  const el = document.getElementById('categories');
  if (!el) return;
  el.scrollLeft += dir * 200;
}

/* ===============================
   TYPEWRITER EFFECT
================================ */
const phrases = [
  "Welcome to Froots",
  "Fresh fruits every day",
  "Healthy & natural food"
];

let p = 0, c = 0, del = false;
const text = document.getElementById('text');

function typeEffect() {
  if (!text) return;

  const current = phrases[p];

  if (!del) {
    text.textContent = current.slice(0, c++);
    if (c > current.length) setTimeout(() => del = true, 1000);
  } else {
    text.textContent = current.slice(0, c--);
    if (c === 0) {
      del = false;
      p = (p + 1) % phrases.length;
    }
  }

  setTimeout(typeEffect, del ? 60 : 100);
}
typeEffect();

/* ===============================
   INTERSECTION ANIMATION
================================ */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.item').forEach(item => observer.observe(item));

/* ===============================
   IMAGE LAZY LOADING
================================ */
document.querySelectorAll('.item img').forEach(img => {
  img.loading = 'lazy';
});
