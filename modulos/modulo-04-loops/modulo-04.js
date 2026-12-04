/* ===================================================================
   MODULO-04.JS
   1) Botão "Executar": roda de verdade os dois loops do exemplo
      (um for e um while com acumulador)
   2) Botão "Gerar": valida o número digitado e usa um for pra
      montar a tabuada dele.

   escreverNoConsole() e limparConsole() vêm do console-simulado.js.
   =================================================================== */

const botaoExecutar = document.getElementById('botao-executar');
const botaoTestar = document.getElementById('botao-testar');
const campoNumero = document.getElementById('campo-numero');

// -------------------------------------------------------------
// 1) BOTÃO EXECUTAR
// -------------------------------------------------------------
if (botaoExecutar) {
  botaoExecutar.addEventListener('click', function () {
    limparConsole();

    // LOOP FOR: três partes separadas por ponto e vírgula.
    //   let i = 1   → começa o contador em 1
    //   i <= 5      → continua ENQUANTO isso for verdadeiro
    //   i++         → depois de cada volta, soma 1 ao contador
    for (let i = 1; i <= 5; i++) {
      escreverNoConsole('Contagem: ' + i);
    }

    // LOOP WHILE com ACUMULADOR.
    // "soma" começa em 0 e vai guardando o total a cada volta.
    let soma = 0;
    let n = 1;

    while (n <= 5) {
      soma = soma + n; // acumula: 0+1=1, 1+2=3, 3+3=6, 6+4=10, 10+5=15
      n++;             // SEM esta linha o loop seria infinito!
    }

    escreverNoConsole('Soma de 1 a 5: ' + soma);
  });
}

// -------------------------------------------------------------
// 2) LABORATÓRIO: tabuada
// -------------------------------------------------------------
function gerarTabuada() {
  limparConsole();

  const textoDigitado = campoNumero.value.trim();

  // VALIDAÇÃO 1: campo vazio?
  if (textoDigitado === '') {
    escreverNoConsole('digite um número primeiro :)');
    return;
  }

  const numero = Number(textoDigitado);

  // VALIDAÇÃO 2: Number.isInteger() só dá true para números inteiros.
  // Ele já cobre dois casos de uma vez: texto como "abc" (que vira NaN)
  // e decimais como 2.5.
  if (!Number.isInteger(numero)) {
    escreverNoConsole(`"${textoDigitado}" não é um número inteiro`);
    return;
  }

  // O loop for em ação: i vai de 1 até 10, e a cada volta
  // escrevemos uma linha da tabuada. Um loop no lugar de 10 linhas
  // escritas na mão!
  for (let i = 1; i <= 10; i++) {
    escreverNoConsole(`${numero} x ${i} = ${numero * i}`);
  }
}

if (botaoTestar) {
  botaoTestar.addEventListener('click', gerarTabuada);
}

// Enter dentro do campo também dispara a tabuada.
if (campoNumero) {
  campoNumero.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter') {
      gerarTabuada();
    }
  });
}
