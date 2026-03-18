const PRODUCTS = [
  { id: 1, name: 'Смартфон', price: 29999, category: 'electronics', emoji: '📱' },
  { id: 2, name: 'Ноутбук', price: 59999, category: 'electronics', emoji: '💻' },
  { id: 3, name: 'Футболка', price: 1999, category: 'clothing', emoji: '👕' },
  { id: 4, name: 'Джинсы', price: 3999, category: 'clothing', emoji: '👖' },
  { id: 5, name: 'Куртка', price: 7999, category: 'clothing', emoji: '🧥' },
  { id: 6, name: 'Книга "JavaScript"', price: 1499, category: 'books', emoji: '📚' },
  { id: 7, name: 'Книга "HTML/CSS"', price: 1299, category: 'books', emoji: '📘' },
  { id: 8, name: 'Наушники', price: 4999, category: 'electronics', emoji: '🎧' }
];

let cart = [];
let currentFilter = 'all';

function loadCart() {
  const savedCart = localStorage.getItem('shopCart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  } else {
    cart = [];
  }
  updateCartCount();
}

function saveCart() {
  localStorage.setItem('shopCart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cartCount = document.getElementById('cartCount');
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

function showNotification(message) {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.classList.add('show');
  
  setTimeout(() => {
    notification.classList.remove('show');
  }, 2000);
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (product) {
    cart.push(product);
    saveCart();
    showNotification(`✅ ${product.name} добавлен в корзину`);
    console.log('Товар добавлен:', product);
  }
}

function removeFromCart(index) {
  const removed = cart.splice(index, 1)[0];
  saveCart();
  showNotification(`❌ ${removed.name} удален из корзины`);
  if (document.getElementById('cartModal').classList.contains('show')) {
    renderCartItems(); 
  }
}

function clearCart() {
  if (cart.length > 0) {
    cart = [];
    saveCart();
    showNotification('🗑️ Корзина очищена');
    if (document.getElementById('cartModal').classList.contains('show')) {
      renderCartItems();
    }
  }
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

function renderCartItems() {
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  
  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="empty-cart">Корзина пуста</div>';
    cartTotal.textContent = 'Итого: 0 ₽';
  } else {
    let itemsHtml = '<ul>';
    cart.forEach((item, index) => {
      itemsHtml += `
        <li class="cart-item">
          <span>${item.emoji} ${item.name} - ${item.price} ₽</span>
          <button onclick="removeFromCart(${index})">✖</button>
        </li>
      `;
    });
    itemsHtml += '</ul>';
    cartItems.innerHTML = itemsHtml;
    cartTotal.textContent = `Итого: ${getCartTotal()} ₽`;
  }
}

function renderProducts() {
  const container = document.getElementById('productsContainer');
  if (!container) return;
  
  const filteredProducts = currentFilter === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === currentFilter);
  
  if (filteredProducts.length === 0) {
    container.innerHTML = '<div style="grid-column: 1/-1; text-align: center;">Нет товаров в этой категории</div>';
    return;
  }
  
  container.innerHTML = filteredProducts.map(product => `
    <div class="product-card">
      <div class="product-emoji">${product.emoji}</div>
      <h3 class="product-title">${product.name}</h3>
      <p class="product-price">${product.price} ₽</p>
      <button class="add-to-cart" onclick="addToCart(${product.id})">
        Добавить в корзину
      </button>
    </div>
  `).join('');
}

function filterProducts(category) {
  currentFilter = category;
  
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    if (btn.getAttribute('onclick')?.includes(`'${category}'`) || 
        btn.getAttribute('onclick')?.includes(`"${category}"`)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  renderProducts();
  console.log('Фильтр применен:', category);
}

function toggleCart() {
  const modal = document.getElementById('cartModal');
  if (modal.classList.contains('show')) {
    modal.classList.remove('show');
  } else {
    renderCartItems();
    modal.classList.add('show');
  }
}

function initApp() {
  console.log('🚀 Приложение запускается...');
  
  loadCart();
  
  renderProducts();
  
  filterProducts('all');
  
  document.getElementById('version').textContent = '1.0.0';
  document.getElementById('productsCount').textContent = PRODUCTS.length;
  
  console.log('✅ Приложение готово к работе');
}

window.onclick = function(event) {
  const modal = document.getElementById('cartModal');
  if (event.target === modal) {
    modal.classList.remove('show');
  }
};

document.addEventListener('DOMContentLoaded', initApp);