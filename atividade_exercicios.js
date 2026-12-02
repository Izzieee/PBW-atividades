// ============================================================================
// ATIVIDADE PBW — EXERCÍCIOS DE ARRAYS E OBJETOS EM JAVASCRIPT
// Resolução completa dos 10 exercícios.
// ============================================================================

// 1️⃣ Exercício 1 — Criando a estrutura
// Crie um array com 3 objetos representando alunos. Cada objeto deve ter as
// propriedades nome e idade. Depois, mostre o array completo no console.
console.log('=== Exercício 1 — Criando a estrutura ===');

var alunos1 = [
  { nome: 'João', idade: 20 },
  { nome: 'Maria', idade: 22 },
  { nome: 'Ana', idade: 19 }
];

console.log(alunos1);

// 2️⃣ Exercício 2 — Acessando dados específicos
// Crie um array com 3 objetos representando produtos, com as propriedades nome
// e preco. Mostre no console apenas o nome do primeiro produto e o preço do
// segundo produto.
console.log('=== Exercício 2 — Acessando dados específicos ===');

var produtos2 = [
  { nome: 'Notebook', preco: 2500 },
  { nome: 'Mouse', preco: 80 },
  { nome: 'Teclado', preco: 150 }
];

console.log('Nome do primeiro produto:', produtos2[0].nome);
console.log('Preço do segundo produto:', produtos2[1].preco);

// 3️⃣ Exercício 3 — Exibindo nomes com for
// Crie um array com 4 objetos representando alunos, contendo nome e turma. Use
// for para mostrar somente os nomes de todos os alunos.
console.log('=== Exercício 3 — Exibindo nomes com for ===');

var alunos3 = [
  { nome: 'Carlos', turma: 'A' },
  { nome: 'Fernanda', turma: 'B' },
  { nome: 'Lucas', turma: 'A' },
  { nome: 'Beatriz', turma: 'C' }
];

for (var i = 0; i < alunos3.length; i++) {
  console.log(alunos3[i].nome);
}

// 4️⃣ Exercício 4 — Exibindo duas propriedades
// Crie um array com 3 objetos representando filmes, contendo titulo e genero.
// Use for para mostrar uma frase como:
// Filme: Vingadores | Gênero: Ação
console.log('=== Exercício 4 — Exibindo duas propriedades ===');

var filmes4 = [
  { titulo: 'Vingadores', genero: 'Ação' },
  { titulo: 'Interestelar', genero: 'Ficção Científica' },
  { titulo: 'O Rei Leão', genero: 'Animação' }
];

for (var i = 0; i < filmes4.length; i++) {
  console.log('Filme: ' + filmes4[i].titulo + ' | Gênero: ' + filmes4[i].genero);
}

// 5️⃣ Exercício 5 — Alterando um valor
// Crie um array com 3 objetos representando produtos, com nome e preco. Depois,
// altere o preço do terceiro produto e mostre o array atualizado.
console.log('=== Exercício 5 — Alterando um valor ===');

var produtos5 = [
  { nome: 'Celular', preco: 1200 },
  { nome: 'Fone de ouvido', preco: 200 },
  { nome: 'Carregador', preco: 50 }
];

produtos5[2].preco = 65;

console.log(produtos5);

// 6️⃣ Exercício 6 — Cadastro de livros
// Crie um array com 4 objetos representando livros, contendo titulo, autor e
// paginas. Mostre no console apenas o título e o autor de cada livro.
console.log('=== Exercício 6 — Cadastro de livros ===');

var livros6 = [
  { titulo: 'Dom Casmurro', autor: 'Machado de Assis', paginas: 256 },
  { titulo: 'O Cortiço', autor: 'Aluísio Azevedo', paginas: 312 },
  { titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', paginas: 288 },
  { titulo: 'Iracema', autor: 'José de Alencar', paginas: 190 }
];

for (var i = 0; i < livros6.length; i++) {
  console.log('Título: ' + livros6[i].titulo + ' | Autor: ' + livros6[i].autor);
}

// 7️⃣ Exercício 7 — Somando valores
// Crie um array com 4 objetos representando produtos, contendo nome e preco.
// Use for para somar os preços de todos os produtos e mostrar o valor total no
// console.
console.log('=== Exercício 7 — Somando valores ===');

var produtos7 = [
  { nome: 'Arroz', preco: 5.50 },
  { nome: 'Feijão', preco: 4.20 },
  { nome: 'Açúcar', preco: 3.10 },
  { nome: 'Óleo', preco: 6.80 }
];

var total7 = 0;

for (var i = 0; i < produtos7.length; i++) {
  total7 = total7 + produtos7[i].preco;
}

console.log('Valor total: R$ ' + total7.toFixed(2));

// 8️⃣ Exercício 8 — Média das notas
// Crie um array com 4 objetos representando alunos, contendo nome e nota. Calcule
// a média das notas da turma e mostre o resultado no console.
console.log('=== Exercício 8 — Média das notas ===');

var alunos8 = [
  { nome: 'Pedro', nota: 8 },
  { nome: 'Sofia', nota: 6 },
  { nome: 'Rafael', nota: 9 },
  { nome: 'Larissa', nota: 7 }
];

var soma8 = 0;

for (var i = 0; i < alunos8.length; i++) {
  soma8 = soma8 + alunos8[i].nota;
}

var media8 = soma8 / alunos8.length;

console.log('Média da turma: ' + media8.toFixed(2));

// 9️⃣ Exercício 9 — Verificando condição
// Crie um array com 4 objetos representando alunos, contendo nome e nota. Use for
// para mostrar quais alunos ficaram aprovados (nota maior ou igual a 7).
console.log('=== Exercício 9 — Verificando condição ===');

var alunos9 = [
  { nome: 'Tiago', nota: 7 },
  { nome: 'Julia', nota: 5 },
  { nome: 'Marcelo', nota: 8 },
  { nome: 'Patrícia', nota: 4 }
];

for (var i = 0; i < alunos9.length; i++) {
  if (alunos9[i].nota >= 7) {
    console.log('Aprovado: ' + alunos9[i].nome + ' (nota ' + alunos9[i].nota + ')');
  }
}

// 🔟 Exercício 10 — Desafio final
// Crie um array com 5 objetos representando produtos. Cada produto deve ter:
// nome, preco e categoria.
// Depois faça o programa:
//   - mostrar todos os produtos no console;
//   - mostrar apenas o nome e o preço de cada produto;
//   - alterar o preço de um dos produtos;
//   - mostrar novamente a lista atualizada.
console.log('=== Exercício 10 — Desafio final ===');

var produtos10 = [
  { nome: 'Monitor', preco: 800, categoria: 'Eletrônicos' },
  { nome: 'Cadeira', preco: 450, categoria: 'Móveis' },
  { nome: 'Mesa', preco: 350, categoria: 'Móveis' },
  { nome: 'Impressora', preco: 600, categoria: 'Eletrônicos' },
  { nome: 'Escrivaninha', preco: 500, categoria: 'Móveis' }
];

console.log('Lista completa de produtos:');
console.log(produtos10);

console.log('Nome e preço de cada produto:');
for (var i = 0; i < produtos10.length; i++) {
  console.log('Nome: ' + produtos10[i].nome + ' | Preço: R$ ' + produtos10[i].preco.toFixed(2));
}

console.log('Alterando o preço do segundo produto (Cadeira)...');
produtos10[1].preco = 420;

console.log('Lista atualizada de produtos:');
console.log(produtos10);

console.log('=== Fim dos exercícios ===');
