let allProducts = [];

const container = document.getElementById('products');
const categorySelect = document.getElementById('categorySelect');

function displayProducts(products) {
  container.innerHTML = ''; // clear previous products
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p class="category">${product.category}</p>
      <p class="price">$${product.price}</p>
      <button>Add to Cart</button>
    `;
    container.appendChild(card);
  });
}

// Fetch products from backend
fetch('http://localhost:5000/api/products')
  .then(res => res.json())
  .then(products => {
    allProducts = products;
    displayProducts(allProducts);
  })
  .catch(err => console.error('Error loading products:', err));

// Filter products by category
categorySelect.addEventListener('change', () => {
  const selected = categorySelect.value;
  if (selected === 'All') {
    displayProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === selected);
    displayProducts(filtered);
  }
});
