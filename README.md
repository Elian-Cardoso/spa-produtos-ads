# Vitrine de Produtos - ADS

Este projeto foi desenvolvido para a disciplina de **Desenvolvimento de Aplicação Orientada a Componentes**.

A proposta foi criar uma aplicação em **JavaScript Vanilla**, sem uso de frameworks, consumindo os dados da **Fake Store API** e organizando o código em componentes com módulos ES6.

A aplicação funciona como uma **Single Page Application (SPA)**, ou seja, a navegação entre as seções acontece sem recarregar a página.

## Como funciona

Ao abrir o projeto, a aplicação faz uma requisição para a API e carrega os produtos automaticamente na tela.

Na parte superior, existe um menu com duas opções:

- **Produtos**: mostra todos os produtos vindos da API.
- **Favoritos**: mostra apenas os produtos que foram marcados como favoritos.

Cada produto é exibido em um card contendo:

- imagem;
- nome;
- categoria;
- preço;
- avaliação;
- botão para adicionar ou remover dos favoritos.

Os favoritos ficam salvos no **localStorage**, então mesmo atualizando a página os itens continuam armazenados no navegador.

Também foi implementado um campo de busca para filtrar produtos pelo nome e um filtro por categoria para facilitar a navegação.

Além disso, o projeto possui:

- indicador de carregamento enquanto a API está sendo consultada;
- layout responsivo para funcionar em diferentes tamanhos de tela;
- alternância entre tema claro e escuro, com a preferência salva no navegador.

## Como executar o projeto

Para executar o projeto, basta:

1. Baixar ou clonar os arquivos;
2. Abrir a pasta no **Visual Studio Code**;
3. Executar o arquivo `index.html` utilizando a extensão **Live Server**.

> O uso do Live Server é importante porque o projeto utiliza **módulos ES6** no JavaScript.

## API utilizada

A API utilizada foi:

https://fakestoreapi.com/products

## Consideração final

Neste trabalho procurei aplicar os principais conceitos vistos na disciplina, como componentização, consumo de API, manipulação do DOM, uso de módulos e persistência de dados com localStorage, mantendo a aplicação funcional, organizada e de fácil utilização.
