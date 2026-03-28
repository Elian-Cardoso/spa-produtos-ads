import { Card } from './Card.js';

export function ListCards(listaProdutos, isFavoriteFn) {
  return `
    <div class="container">
      ${listaProdutos.map((p) => Card(p, isFavoriteFn)).join('')}
    </div>
  `;
}