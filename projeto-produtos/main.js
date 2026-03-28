import { Header } from './components/Header.js';
import { ListCards } from './components/ListCards.js';
import { Loading } from './components/Loading.js';
import { fetchProducts } from './api.js';
import { getFavorites, toggleFavorite, isFavorite } from './favorites.js';
import { navigateTo, getCurrentRoute } from './router.js';

const app = document.getElementById('app');

let allProducts = [];
let filteredProducts = [];
let currentSearch = '';
let currentCategory = 'Todas';

function getFilteredProducts(products) {
  return products.filter((product) => {
    const matchesSearch =
      product.titulo.toLowerCase().includes(currentSearch.toLowerCase()) ||
      product.descricao.toLowerCase().includes(currentSearch.toLowerCase());

    const matchesCategory =
      currentCategory === 'Todas' || product.categoria === currentCategory;

    return matchesSearch && matchesCategory;
  });
}

function getCategories(products) {
  const categories = [...new Set(products.map((p) => p.categoria))];
  return ['Todas', ...categories];
}

function renderProductsPage() {
  const categories = getCategories(allProducts);

  const content = `
    <main class="page active" id="products-page">
      <section class="controls">
        <input 
          type="text" 
          id="searchInput" 
          class="search-input" 
          placeholder="Buscar por nome ou descrição..."
          value="${currentSearch}"
        />
        
        <select id="categoryFilter" class="category-select">
          ${categories
            .map(
              (cat) =>
                `<option value="${cat}" ${currentCategory === cat ? 'selected' : ''}>${cat}</option>`
            )
            .join('')}
        </select>
      </section>

      <section id="productsList"></section>
    </main>
  `;

  document.getElementById('view').innerHTML = content;

  bindProductsEvents();
  updateProductsList();
}

function updateProductsList() {
  filteredProducts = getFilteredProducts(allProducts);

  const productsList = document.getElementById('productsList');

  if (!productsList) return;

  productsList.innerHTML = filteredProducts.length
    ? ListCards(filteredProducts, isFavorite)
    : `<p class="empty-message">Nenhum produto encontrado.</p>`;

  bindFavoriteButtons();
}

function renderFavoritesPage() {
  const favorites = getFavorites();

  const content = `
    <main class="page active" id="favorites-page">
      <section class="favorites-header">
        <h2>Meus Favoritos</h2>
      </section>

      <section>
        ${
          favorites.length
            ? ListCards(favorites, isFavorite)
            : `<p class="empty-message">Você ainda não favoritou nenhum produto.</p>`
        }
      </section>
    </main>
  `;

  document.getElementById('view').innerHTML = content;
  bindFavoriteButtons();
}

function renderAppShell() {
  app.innerHTML = `
    ${Header()}
    <div id="view"></div>
  `;

  bindHeaderEvents();
}

function renderRoute() {
  const route = getCurrentRoute();

  if (route === 'favorites') {
    renderFavoritesPage();
  } else {
    renderProductsPage();
  }
}

function bindHeaderEvents() {
  document.getElementById('nav-products').addEventListener('click', () => {
    navigateTo('products');
    renderRoute();
    updateActiveNav();
  });

  document.getElementById('nav-favorites').addEventListener('click', () => {
    navigateTo('favorites');
    renderRoute();
    updateActiveNav();
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

function bindProductsEvents() {
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      updateProductsList();
    });
  }

  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      currentCategory = e.target.value;
      updateProductsList();
    });
  }
}

function bindFavoriteButtons() {
  const buttons = document.querySelectorAll('.favorite-btn');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const productId = Number(button.dataset.id);
      const product =
        allProducts.find((p) => p.id === productId) ||
        getFavorites().find((p) => p.id === productId);

      if (product) {
        toggleFavorite(product);

        if (getCurrentRoute() === 'products') {
          updateProductsList();
          updateFavoritesCount();
        } else {
          renderRoute();
          updateActiveNav();
        }
      }
    });
  });
}

function updateFavoritesCount() {
  const favoritesCount = getFavorites().length;
  const favoritesCountElement = document.getElementById('favoritesCount');

  if (favoritesCountElement) {
    favoritesCountElement.textContent = favoritesCount;
  }
}

function updateActiveNav() {
  const route = getCurrentRoute();
  const productsBtn = document.getElementById('nav-products');
  const favoritesBtn = document.getElementById('nav-favorites');

  productsBtn.classList.toggle('active-nav', route === 'products');
  favoritesBtn.classList.toggle('active-nav', route === 'favorites');

  updateFavoritesCount();
}

async function init() {
  renderAppShell();

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  }

  document.getElementById('view').innerHTML = Loading();

  try {
    allProducts = await fetchProducts();
    renderRoute();
    updateActiveNav();
  } catch (error) {
    document.getElementById('view').innerHTML = `
      <div class="error-box">
        <h2>Erro ao carregar produtos</h2>
        <p>Tente novamente mais tarde.</p>
      </div>
    `;
    console.error(error);
  }
}

init();