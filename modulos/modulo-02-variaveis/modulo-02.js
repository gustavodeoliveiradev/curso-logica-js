/* ===================================================================
   MODULO-02.JS
   Dois comportamentos nesta página:
   1) Botão "Executar": roda o exemplo do bloco de código de verdade
   2) Botão "Testar": você digita um valor e o programa descobre o
      tipo dele, mostrando a "pegadinha" do texto vs número.
   =================================================================== */

const botaoExecutar = document.getElementById('botao-executar');
const botaoTestar = document.getElementById('botao-testar');
const campoValor = document.getElementById('campo-valor');
const consoleSaida = document.getElementById('console-saida');

// Função auxiliar: escreve uma linha no console simulado.
// Criar uma função pra isso evita repetir as mesmas 4 linhas
// (criar o <p>, dar a classe, colocar o texto, adicionar na tela)
// toda vez que precisamos mostrar algo.
function escreverNoConsole(texto) {
  const linha = document.createElement('p');
  linha.className = 'bloco-console__linha';
  linha.textContent = texto;
  consoleSaida.appendChild(linha);
}

function limparConsole() {
  consoleSaida.innerHTML = '';
}

// -------------------------------------------------------------
// 1) BOTÃO EXECUTAR
// Estas variáveis são as MESMAS do bloco de código mostrado na página.
// -------------------------------------------------------------
if (botaoExecutar) {
  botaoExecutar.addEventListener('click', function () {
    limparConsole();

    const nome = 'Ana';
    let pontos = 10;
    pontos = pontos + 5; // let permite trocar o valor
    const estudando = true;
    let nota; // criada sem valor: o JS dá o valor undefined

    // typeof devolve o tipo do valor, como texto.
    escreverNoConsole(`typeof nome      → ${typeof nome}`);
    escreverNoConsole(`typeof pontos    → ${typeof pontos}  (valor: ${pontos})`);
    escreverNoConsole(`typeof estudando → ${typeof estudando}`);
    escreverNoConsole(`typeof nota      → ${typeof nota}`);
  });
}

// -------------------------------------------------------------
// 2) LABORATÓRIO: descobrir o tipo do que foi digitado
// -------------------------------------------------------------

// Um campo de texto SEMPRE entrega o que foi digitado como string.
// Esta função "tenta adivinhar" o valor real, como um programa faria
// ao converter dados vindos de um formulário.
function interpretarValor(textoDigitado) {
  const texto = textoDigitado.trim(); // tira espaços do começo e do fim

  if (texto === 'true') return true;
  if (texto === 'false') return false;

  // Number('abc') dá NaN ("not a number"). isNaN() detecta isso.
  // Também checamos que o texto não está vazio, porque Number('') dá 0.
  if (texto !== '' && !isNaN(Number(texto))) return Number(texto);

  return texto; // se nada acima serviu, é texto mesmo
}

function testarValor() {
  limparConsole();

  const textoDigitado = campoValor.value;

  if (textoDigitado.trim() === '') {
    escreverNoConsole('digite alguma coisa primeiro :)');
    return; // "return" aqui encerra a função, sem executar o resto
  }

  const valorInterpretado = interpretarValor(textoDigitado);

  escreverNoConsole(`o campo entregou: "${textoDigitado}" (${typeof textoDigitado})`);
  escreverNoConsole(`interpretado como: ${valorInterpretado} (${typeof valorInterpretado})`);

  // A pegadinha: somar o texto bruto vs. somar o número convertido.
  // Number(texto) tenta converter o texto em número.
  const juntandoTextos = textoDigitado + 3;
  const somandoNumeros = Number(textoDigitado) + 3;

  escreverNoConsole(`"${textoDigitado}" + 3         → ${juntandoTextos}`);
  escreverNoConsole(`Number("${textoDigitado}") + 3 → ${somandoNumeros}`);
}

if (botaoTestar) {
  botaoTestar.addEventListener('click', testarValor);
}

// Permite apertar Enter dentro do campo, sem precisar clicar no botão.
if (campoValor) {
  campoValor.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter') {
      testarValor();
    }
  });
}
