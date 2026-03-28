export function Header() {
  return `
    <header class="main-header">
      <div class="header-content">
        <div class="brand">
          <h1>Vitrine de Produtos</h1>
          <p>Desenvolvimento com JavaScript Vanilla</p>
        </div>

        <nav class="nav-actions">
          <button id="nav-products" class="nav-btn active-nav">Produtos</button>
          <button id="nav-favorites" class="nav-btn">
            Favoritos <span id="favoritesCount" class="badge">0</span>
          </button>
          <button id="themeToggle" class="theme-btn">Tema</button>
        </nav>
      </div>
    </header>
  `;
}