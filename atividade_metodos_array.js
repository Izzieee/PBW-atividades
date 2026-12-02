// ============================================================================
// ATIVIDADE PBW — MÉTODOS DE ARRAY: forEach, map, filter e find
// Resolução completa dos 10 exercícios.
// ============================================================================

// 1️⃣ Exercício 1 — Percorrendo com forEach()
// Crie um array com 5 nomes e use forEach() para mostrar todos os nomes no console.
console.log('=== Exercício 1 — Percorrendo com forEach() ===');

var nomes1 = ['Ana', 'Bruno', 'Carla', 'Daniel', 'Elisa'];

nomes1.forEach(function (nome) {
  console.log(nome);
});

// 2️⃣ Exercício 2 — Multiplicando valores com map()
// Crie um array com 4 números e use map() para gerar um novo array com o dobro de cada número.
console.log('=== Exercício 2 — Multiplicando valores com map() ===');

var numeros2 = [2, 5, 8, 12];

var dobro2 = numeros2.map(function (numero) {
  return numero * 2;
});

console.log('Array original:', numeros2);
console.log('Array com o dobro:', dobro2);

// 3️⃣ Exercício 3 — Filtrando pares com filter()
// Crie um array com 8 números e use filter() para criar um novo array contendo apenas os números pares.
console.log('=== Exercício 3 — Filtrando pares com filter() ===');

var numeros3 = [1, 2, 3, 4, 5, 6, 7, 8];

var pares3 = numeros3.filter(function (numero) {
  return numero % 2 === 0;
});

console.log('Array original:', numeros3);
console.log('Números pares:', pares3);

// 4️⃣ Exercício 4 — Encontrando um valor com find()
// Crie um array com 6 números e use find() para encontrar o primeiro número maior que 20.
console.log('=== Exercício 4 — Encontrando um valor com find() ===');

var numeros4 = [10, 15, 25, 30, 5, 18];

var primeiroMaiorQue20 = numeros4.find(function (numero) {
  return numero > 20;
});

console.log('Array original:', numeros4);
console.log('Primeiro número maior que 20:', primeiroMaiorQue20);

// 5️⃣ Exercício 5 — Trabalhando com objetos e forEach()
// Crie um array com 4 objetos representando alunos, contendo nome e nota. Use forEach() para mostrar
// uma frase como: Ana tirou nota 8
console.log('=== Exercício 5 — Trabalhando com objetos e forEach() ===');

var alunos5 = [
  { nome: 'Ana', nota: 8 },
  { nome: 'Bruno', nota: 6 },
  { nome: 'Carla', nota: 9 },
  { nome: 'Daniel', nota: 7 }
];

alunos5.forEach(function (aluno) {
  console.log(aluno.nome + ' tirou nota ' + aluno.nota);
});

// 6️⃣ Exercício 6 — Extraindo nomes com map()
// Crie um array com 4 objetos representando produtos, contendo nome e preco. Use map() para criar um
// novo array contendo apenas os nomes dos produtos.
console.log('=== Exercício 6 — Extraindo nomes com map() ===');

var produtos6 = [
  { nome: 'Notebook', preco: 2500 },
  { nome: 'Mouse', preco: 80 },
  { nome: 'Teclado', preco: 150 },
  { nome: 'Monitor', preco: 800 }
];

var nomesProdutos6 = produtos6.map(function (produto) {
  return produto.nome;
});

console.log('Array de produtos:', produtos6);
console.log('Apenas os nomes:', nomesProdutos6);

// 7️⃣ Exercício 7 — Filtrando aprovados com filter()
// Crie um array com 5 objetos representando alunos, contendo nome e nota. Use filter() para criar um
// novo array com apenas os alunos aprovados, isto é, com nota maior ou igual a 7.
console.log('=== Exercício 7 — Filtrando aprovados com filter() ===');

var alunos7 = [
  { nome: 'Tiago', nota: 7 },
  { nome: 'Julia', nota: 5 },
  { nome: 'Marcelo', nota: 8 },
  { nome: 'Patricia', nota: 4 },
  { nome: 'Sofia', nota: 9 }
];

var aprovados7 = alunos7.filter(function (aluno) {
  return aluno.nota >= 7;
});

console.log('Array de alunos:', alunos7);
console.log('Alunos aprovados:', aprovados7);

// 8️⃣ Exercício 8 — Encontrando produto com find()
// Crie um array com 5 objetos representando produtos, contendo nome e preco. Use find() para localizar
// o primeiro produto com preço maior que 100.
console.log('=== Exercício 8 — Encontrando produto com find() ===');

var produtos8 = [
  { nome: 'Caneta', preco: 2 },
  { nome: 'Caderno', preco: 15 },
  { nome: 'Mochila', preco: 120 },
  { nome: 'Lapis', preco: 3 },
  { nome: 'Estojo', preco: 45 }
];

var produtoCaro = produtos8.find(function (produto) {
  return produto.preco > 100;
});

console.log('Array de produtos:', produtos8);
console.log('Primeiro produto com preço maior que 100:', produtoCaro);

// 9️⃣ Exercício 9 — Transformando notas com map()
// Crie um array com 5 notas e use map() para criar um novo array em que cada nota receba +1 ponto.
// Mostre o array original e o novo array.
console.log('=== Exercício 9 — Transformando notas com map() ===');

var notas9 = [7, 5, 8, 6, 9];

var notasAjustadas9 = notas9.map(function (nota) {
  return nota + 1;
});

console.log('Notas originais:', notas9);
console.log('Notas com +1 ponto:', notasAjustadas9);

// 🔟 Exercício 10 — Desafio final
// Crie um array com 5 objetos representando alunos. Cada aluno deve ter:
//   nome, nota e turma.
// Depois faça o programa:
//   - usar forEach() para mostrar todos os alunos;
//   - usar map() para criar um novo array apenas com os nomes;
//   - usar filter() para selecionar apenas os aprovados;
//   - usar find() para encontrar o primeiro aluno com nota maior que 8.
console.log('=== Exercício 10 — Desafio final ===');

var alunos10 = [
  { nome: 'Pedro', nota: 8, turma: 'A' },
  { nome: 'Larissa', nota: 9, turma: 'B' },
  { nome: 'Rafael', nota: 6, turma: 'A' },
  { nome: 'Fernanda', nota: 7, turma: 'C' },
  { nome: 'Carlos', nota: 5, turma: 'B' }
];

// 1) forEach() para mostrar todos os alunos
console.log('Todos os alunos:');
alunos10.forEach(function (aluno) {
  console.log('Nome: ' + aluno.nome + ' | Nota: ' + aluno.nota + ' | Turma: ' + aluno.turma);
});

// 2) map() para criar um novo array apenas com os nomes
var nomes10 = alunos10.map(function (aluno) {
  return aluno.nome;
});

console.log('Apenas os nomes:', nomes10);

// 3) filter() para selecionar apenas os aprovados (nota >= 7)
var aprovados10 = alunos10.filter(function (aluno) {
  return aluno.nota >= 7;
});

console.log('Alunos aprovados:', aprovados10);

// 4) find() para encontrar o primeiro aluno com nota maior que 8
var primeiroNotaMaiorQue8 = alunos10.find(function (aluno) {
  return aluno.nota > 8;
});

console.log('Primeiro aluno com nota maior que 8:', primeiroNotaMaiorQue8);

console.log('=== Fim dos exercícios ===');
