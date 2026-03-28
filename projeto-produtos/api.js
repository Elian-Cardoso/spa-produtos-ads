const traducoesProdutos = {
  1: {
    titulo: "Mochila Casual Fjallraven",
    descricao: "Sua mochila perfeita para o uso diário e caminhadas na floresta. Guarda seus itens com conforto e praticidade."
  },
  2: {
    titulo: "Camiseta Masculina Casual Slim",
    descricao: "Modelo ajustado ao corpo, ideal para uso casual e confortável no dia a dia."
  },
  3: {
    titulo: "Jaqueta Masculina de Algodão",
    descricao: "Jaqueta confortável para meia estação, feita em algodão com ótimo acabamento."
  },
  4: {
    titulo: "Camisa Masculina Casual Premium",
    descricao: "Camisa social casual com ótimo caimento, ideal para eventos ou trabalho."
  },
  5: {
    titulo: "Pulseira Feminina Dragão",
    descricao: "Pulseira elegante com detalhes inspirados em dragão, ideal para compor looks sofisticados."
  },
  6: {
    titulo: "Anel de Ouro Sólido",
    descricao: "Anel refinado com acabamento em ouro, ótimo para ocasiões especiais."
  },
  7: {
    titulo: "Anel Princesa com Pedras",
    descricao: "Anel feminino delicado com pedras decorativas, trazendo charme e elegância."
  },
  8: {
    titulo: "Brincos Banhados a Ouro",
    descricao: "Par de brincos modernos e sofisticados, perfeitos para diversas ocasiões."
  },
  9: {
    titulo: "HD Externo Portátil WD 2TB",
    descricao: "Armazenamento portátil de alta capacidade, ideal para backup de arquivos e uso diário."
  },
  10: {
    titulo: "SSD Interno SanDisk 1TB",
    descricao: "Unidade de armazenamento rápida e confiável para melhorar o desempenho do computador."
  },
  11: {
    titulo: "SSD Externo Portátil SanDisk",
    descricao: "Armazenamento externo compacto e veloz, ótimo para transportar arquivos com segurança."
  },
  12: {
    titulo: "Monitor Gamer 49 Polegadas",
    descricao: "Monitor ultrawide de alta performance, ideal para jogos e produtividade."
  },
  13: {
    titulo: "Acer Aspire 5 Notebook Gamer",
    descricao: "Notebook com ótimo desempenho para estudos, trabalho e jogos leves."
  },
  14: {
    titulo: "Samsung 49 Polegadas Curvo",
    descricao: "Monitor curvo grande, ideal para multitarefa, jogos e uso profissional."
  },
  15: {
    titulo: "Notebook Gamer ASUS TUF",
    descricao: "Notebook robusto com excelente desempenho para jogos e aplicações exigentes."
  },
  16: {
    titulo: "Jaqueta Feminina de Couro",
    descricao: "Jaqueta estilosa e moderna, ótima para compor looks urbanos e elegantes."
  },
  17: {
    titulo: "Casaco Feminino Inverno",
    descricao: "Casaco feminino confortável e quentinho, ideal para dias frios."
  },
  18: {
    titulo: "Blusa Feminina Casual",
    descricao: "Blusa leve e versátil para o dia a dia, com ótimo caimento."
  },
  19: {
    titulo: "Camiseta Feminina Manga Longa",
    descricao: "Peça confortável e elegante, ideal para meia estação."
  },
  20: {
    titulo: "Blusa Feminina Solta",
    descricao: "Blusa casual com modelagem solta, confortável e estilosa para várias ocasiões."
  }
};

function traduzirCategoria(categoria) {
  const categorias = {
    "men's clothing": "Roupas Masculinas",
    "women's clothing": "Roupas Femininas",
    "jewelery": "Joias",
    "electronics": "Eletrônicos"
  };

  return categorias[categoria] || categoria;
}

function adaptarProduto(produto) {
  const traducao = traducoesProdutos[produto.id] || {};

  return {
    id: produto.id,
    titulo: traducao.titulo || produto.title,
    descricao: traducao.descricao || produto.description,
    preco: produto.price,
    imagem: produto.image,
    categoria: traduzirCategoria(produto.category),
    avaliacao: {
      nota: produto.rating?.rate ?? 0,
      quantidade: produto.rating?.count ?? 0
    }
  };
}

export async function fetchProducts() {
  const response = await fetch('https://fakestoreapi.com/products');

  if (!response.ok) {
    throw new Error('Erro ao buscar produtos da API');
  }

  const data = await response.json();

  return data.map(adaptarProduto);
}