export function Card(produto, isFavoriteFn) {
  const favorite = isFavoriteFn(produto.id);

  return `
    <div class="produto-card">
      <div class="img-container">
        <img src="${produto.imagem}" alt="${produto.titulo}">
      </div>

      <div class="card-content">
        <span class="category">${produto.categoria}</span>
        <h3>${produto.titulo}</h3>
        <p class="descricao">${produto.descricao}</p>
        <p class="price">${produto.preco.toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        })}</p>
        <p class="rating">⭐ ${produto.avaliacao.nota} (${produto.avaliacao.quantidade} avaliações)</p>

        <button 
          class="favorite-btn ${favorite ? 'favorited' : ''}" 
          data-id="${produto.id}"
        >
          ${favorite ? 'Remover dos Favoritos' : 'Favoritar'}
        </button>
      </div>
    </div>
  `;
}