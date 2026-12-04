document.addEventListener("DOMContentLoaded", () => {
  // Bestsellers
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS
    .filter(p => p.featured)
    .slice(0, 4)
    .map(productCard)
    .join("");

  // Category cards
  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map(cat => {
    const items = PRODUCTS.filter(p => p.category === cat);
    const sample = items[0];
    const count = items.length;
    return `
      <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${sample.hue}; --category-image:url('../${encodeURI(sample.image)}')">
        <span class="category-name">${cat}</span>
        <span class="category-count">${count} ${count === 1 ? "item" : "items"}</span>
      </a>`;
  }).join("");

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();
});