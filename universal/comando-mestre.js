// Comando mestre do genesis: pedido para fazer de uma vez, comando mestre
// com as camadas do konector fazendo tudo junto, no minimo de pedidos.
(function (global) {
  "use strict";
  function comando(pedido) {
    return { pedido: pedido, deUmaVez: true,
      comando: "K- genesis konector sok alfa kor kbd kai K-" };
  }
  var api = { comando: comando };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilComandoMestre = api;
})(typeof window !== "undefined" ? window : globalThis);
