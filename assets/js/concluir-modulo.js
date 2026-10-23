/* ===================================================================
   CONCLUIR-MODULO.JS
   Controla o botão "Marcar como concluído" de QUALQUER módulo.

   Em vez de cada módulo ter sua própria cópia desse código, todos
   usam este arquivo. Ele descobre qual módulo é lendo o atributo
   data-modulo do próprio botão no HTML:

       <button id="botao-concluir" data-modulo="modulo-02-variaveis">

   Esse princípio tem até nome: DRY ("Don't Repeat Yourself" =
   "não se repita"). Se a lógica está escrita em UM lugar só, corrigir
   um bug ali corrige em todos os módulos de uma vez.

   Depende do progresso.js (precisa ser carregado antes).
   =================================================================== */

const botaoConcluir = document.getElementById('botao-concluir');

if (botaoConcluir) {
  // .dataset.modulo lê o valor de data-modulo="..." do HTML.
  const slugDoModulo = botaoConcluir.dataset.modulo;

  // Ajusta texto e aparência do botão conforme o estado salvo.
  function atualizarBotaoConcluir() {
    if (moduloEstaConcluido(slugDoModulo)) {
      botaoConcluir.textContent = '✓ Módulo concluído';
      botaoConcluir.classList.add('botao--concluido');
    } else {
      botaoConcluir.textContent = 'Marcar como concluído';
      botaoConcluir.classList.remove('botao--concluido');
    }
  }

  // Ao carregar a página, o botão já mostra o estado salvo.
  atualizarBotaoConcluir();

  // A cada clique: se estava concluído, desmarca; senão, marca.
  botaoConcluir.addEventListener('click', function () {
    if (moduloEstaConcluido(slugDoModulo)) {
      desmarcarModulo(slugDoModulo);
    } else {
      marcarModuloComoConcluido(slugDoModulo);
    }
    atualizarBotaoConcluir();
  });
}
