 const PRODUCTS = [
  { id: 1, name: "Short Hair", category: "Wigs", price: 900, hue: 350, featured: true, description: "Beautiful short hair wig.", image: "images/Short-Hair.jpg" },
  { id: 2, name: "Electric Hot Comb", category: "Tools", price: 250, hue: 20, featured: false, description: "Electric hot comb for smooth styling.", image: "images/Electric-Hot-Comb.avif" },
  { id: 3, name: "Pink Clip-in Hair", category: "Extensions", price: 180, hue: 330, featured: false, description: "Pink clip-in hair extension.", image: "images/Pink clip in hair.webp" },
  { id: 4, name: "Hair Scrunchies", category: "Accessories", price: 40, hue: 300, featured: false, description: "Soft scrunchies for all hair types.", image: "images/Hair-Scrunchies.avif" },
  { id: 5, name: "Hot Comb", category: "Tools", price: 150, hue: 30, featured: false, description: "Classic hot comb.", image: "images/Hot Comb.webp" },
  { id: 6, name: "22-inch Body Wave Wig", category: "Wigs", price: 1200, hue: 25, featured: true, description: "22-inch body wave wig.", image: "images/22-inch-Body-Wave.avif" },
  { id: 7, name: "Pixie Cut Wig", category: "Wigs", price: 600, hue: 40, featured: false, description: "Short pixie cut wig.", image: "images/PIXIE CUT HAIR.jpg" },
  { id: 8, name: "Brown Hair", category: "Extensions", price: 700, hue: 28, featured: false, description: "Natural brown hair.", image: "images/brown hair.avif" },
  { id: 9, name: "Glueless Bob Wig", category: "Wigs", price: 850, hue: 200, featured: true, description: "Glueless bob wig, easy to wear.", image: "images/Glueless-Bob-Wig.avif" },
  { id: 10, name: "Frontal Wig", category: "Wigs", price: 1500, hue: 15, featured: true, description: "Brazilian frontal wig.", image: "images/Frontal-Wig.avif" },
  { id: 11, name: "Ponytail", category: "Extensions", price: 220, hue: 10, featured: false, description: "Easy drawstring ponytail.", image: "images/Ponytail.webp" }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">
        <img src="${encodeURI(p.image)}" alt="${p.name}">
      </div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">GHC ${p.price}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}