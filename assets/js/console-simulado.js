/* ===================================================================
   CONSOLE-SIMULADO.JS
   Funções para escrever no "console" falso que aparece nas páginas
   dos módulos (o quadradinho preto com texto verde).

   Vários módulos precisam disso, então fica aqui, num lugar só.
   Cada página de módulo precisa ter um elemento com id="console-saida".
   =================================================================== */

const consoleSaida = document.getElementById('console-saida');

// Escreve uma linha nova no console.
function escreverNoConsole(texto) {
  const linha = document.createElement('p');
  linha.className = 'bloco-console__linha';
  linha.textContent = texto;
  consoleSaida.appendChild(linha);
}

// Apaga tudo que estava escrito no console.
function limparConsole() {
  consoleSaida.innerHTML = '';
}
