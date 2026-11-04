/* ===================================================================
   MODULO-03.JS
   1) Botão "Executar": roda a função classificarNota() com 3 notas
   2) Botão "Testar": você digita uma nota, o programa valida,
      classifica e mostra o resultado de cada comparação feita.

   escreverNoConsole() e limparConsole() vêm do console-simulado.js.
   =================================================================== */

const botaoExecutar = document.getElementById('botao-executar');
const botaoTestar = document.getElementById('botao-testar');
const campoNota = document.getElementById('campo-nota');

// Esta é a MESMA função mostrada no bloco de código da página.
// O JavaScript lê de cima pra baixo e PARA na primeira condição
// verdadeira: por isso a ordem dos testes importa.
function classificarNota(nota) {
  if (nota >= 7) {
    return 'Aprovado';
  } else if (nota >= 5) {
    return 'Recuperação';
  } else {
    return 'Reprovado';
  }
}

// -------------------------------------------------------------
// 1) BOTÃO EXECUTAR
// -------------------------------------------------------------
if (botaoExecutar) {
  botaoExecutar.addEventListener('click', function () {
    limparConsole();

    // Uma lista (array) com as notas de teste.
    const notas = [9, 6, 3];

    notas.forEach(function (nota) {
      escreverNoConsole(`classificarNota(${nota}) → ${classificarNota(nota)}`);
    });
  });
}

// -------------------------------------------------------------
// 2) LABORATÓRIO
// -------------------------------------------------------------
function testarNota() {
  limparConsole();

  // Quem digita no Brasil costuma usar vírgula (7,5), mas o JavaScript
  // só entende ponto (7.5). Trocamos uma pela outra antes de converter.
  const textoDigitado = campoNota.value.trim().replace(',', '.');

  // VALIDAÇÃO 1: o campo está vazio?
  if (textoDigitado === '') {
    escreverNoConsole('digite uma nota primeiro :)');
    return; // return encerra a função: nada abaixo roda
  }

  const nota = Number(textoDigitado);

  // VALIDAÇÃO 2: isNaN() pergunta "isso NÃO é um número?".
  // Number('abc') vira NaN (Not a Number), e o isNaN detecta isso.
  if (isNaN(nota)) {
    escreverNoConsole(`"${textoDigitado}" não é um número válido`);
    return;
  }

  // VALIDAÇÃO 3: operador lógico || (OU).
  // A nota é inválida se for menor que 0 OU maior que 10.
  if (nota < 0 || nota > 10) {
    escreverNoConsole(`nota ${nota} fora do intervalo (use de 0 a 10)`);
    return;
  }

  // Se passou por todas as validações, podemos classificar.
  escreverNoConsole(`nota >= 7 → ${nota >= 7}`);
  escreverNoConsole(`nota >= 5 → ${nota >= 5}`);
  escreverNoConsole(`resultado: ${classificarNota(nota)}`);
}

if (botaoTestar) {
  botaoTestar.addEventListener('click', testarNota);
}

// Enter dentro do campo também dispara o teste.
if (campoNota) {
  campoNota.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter') {
      testarNota();
    }
  });
}
