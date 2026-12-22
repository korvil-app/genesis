// prompts-mestres de genesis (espirito, fonte, criacao): ponte para a cabeca do alfa,
// dono unico de cerebro/memoria/mentalidade, sem duplicar memoria.
(function (global) {
  "use strict";
  var modo = { ia: "genesis", pasta: "prompts-mestres", dono: "alfa",
    comando: "K- alfa konector genesis prompts-mestres K-" };
  function executar(entrada) { return { modo: modo, entrada: entrada || {}, feito: true }; }
  var api = { modo: modo, executar: executar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilCabecaIA = global.KorvilCabecaIA || {};
  global.KorvilCabecaIA["genesis/prompts-mestres"] = api;
})(typeof window !== "undefined" ? window : globalThis);
